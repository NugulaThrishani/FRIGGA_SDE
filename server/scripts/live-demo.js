import "dotenv/config";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { createApp } from "../src/app.js";
import Issue from "../src/models/Issue.js";

const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());

await Issue.insertMany([
  {
    title: "Library Wi-Fi outage",
    description: "The second-floor library network has not connected since morning.",
    category: "Technology",
    priority: "High",
    status: "Open",
    location: "Central Library, floor 2"
  },
  {
    title: "Leaking water fountain",
    description: "Water is leaking continuously from the fountain near the science block.",
    category: "Facilities",
    priority: "Urgent",
    status: "In Progress",
    location: "Science Block"
  }
]);

const server = createApp().listen(5000, () => {
  console.log("Demo API listening on http://localhost:5000");
});

async function shutdown() {
  await new Promise((resolve) => server.close(resolve));
  await mongoose.disconnect();
  await mongo.stop();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
