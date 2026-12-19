import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { after, before, test as integrationTest } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server";
import Issue from "../src/models/Issue.js";
import { createApp } from "../src/app.js";

test("Issue schema rejects a short title", async () => {
  const issue = new Issue({ title: "Bad", description: "This description is long enough." });
  const error = await issue.validate().catch((validationError) => validationError);
  assert.ok(error.errors.title);
});

test("Issue schema applies defaults", () => {
  const issue = new Issue({
    title: "Broken projector",
    description: "The classroom projector is not producing a display."
  });
  assert.equal(issue.category, "Other");
  assert.equal(issue.priority, "Medium");
  assert.equal(issue.status, "Open");
});

test("Issue schema accepts an urgent facility report", async () => {
  const issue = new Issue({
    title: "Water leak near library",
    description: "A water pipe is leaking outside the library entrance.",
    category: "Facilities",
    priority: "Urgent"
  });
  await issue.validate();
  assert.equal(issue.category, "Facilities");
});

let mongo;
let server;
let baseUrl;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  if (mongo) await mongo.stop();
});

integrationTest("complete issue workflow with a real MongoDB database", async () => {
  const createResponse = await fetch(`${baseUrl}/api/issues`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Library Wi-Fi outage",
      description: "The second-floor library network has not connected since morning.",
      category: "Technology",
      priority: "High",
      location: "Central Library, floor 2"
    })
  });
  assert.equal(createResponse.status, 201);
  const created = await createResponse.json();
  assert.equal(created.status, "Open");

  const searchResponse = await fetch(
    `${baseUrl}/api/issues?category=Technology&search=library`
  );
  assert.equal(searchResponse.status, 200);
  const searched = await searchResponse.json();
  assert.equal(searched.length, 1);
  assert.equal(searched[0]._id, created._id);

  const updateResponse = await fetch(`${baseUrl}/api/issues/${created._id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Resolved", priority: "Low" })
  });
  assert.equal(updateResponse.status, 200);
  const updated = await updateResponse.json();
  assert.equal(updated.status, "Resolved");
  assert.equal(updated.priority, "Low");

  const deleteResponse = await fetch(`${baseUrl}/api/issues/${created._id}`, {
    method: "DELETE"
  });
  assert.equal(deleteResponse.status, 204);

  const listResponse = await fetch(`${baseUrl}/api/issues`);
  const remaining = await listResponse.json();
  assert.equal(remaining.length, 0);
});
