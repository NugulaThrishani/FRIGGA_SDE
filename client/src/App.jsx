import { useEffect, useMemo, useState } from "react";
import { issuesApi } from "./api.js";

const emptyForm = {
  title: "",
  description: "",
  category: "Facilities",
  priority: "Medium",
  location: ""
};

function App() {
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [filters, setFilters] = useState({ status: "", category: "", search: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadIssues() {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (filters.status) params.set("status", filters.status);
      if (filters.category) params.set("category", filters.category);
      if (filters.search.trim()) params.set("search", filters.search.trim());
      setIssues(await issuesApi.list(params.size ? `?${params}` : ""));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIssues();
  }, [filters.status, filters.category]);

  const counts = useMemo(
    () => ({
      open: issues.filter((issue) => issue.status === "Open").length,
      progress: issues.filter((issue) => issue.status === "In Progress").length,
      resolved: issues.filter((issue) => issue.status === "Resolved").length
    }),
    [issues]
  );

  function updateForm(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitIssue(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await issuesApi.create(form);
      setForm(emptyForm);
      setNotice("Issue reported successfully.");
      await loadIssues();
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateIssue(id, updates) {
    setError("");
    try {
      await issuesApi.update(id, updates);
      await loadIssues();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteIssue(id) {
    if (!window.confirm("Delete this issue?")) return;
    setError("");
    try {
      await issuesApi.remove(id);
      setNotice("Issue deleted.");
      await loadIssues();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app-shell">
      <header>
        <div className="brand">
          <span className="brand-mark">CC</span>
          <div>
            <strong>Campus Connect</strong>
            <span>Issue reporting</span>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">Campus operations</p>
            <h1>Report. Track. Resolve.</h1>
            <p>Keep campus concerns visible and organized in one place.</p>
          </div>
          <div className="stats">
            <article><strong>{counts.open}</strong><span>Open</span></article>
            <article><strong>{counts.progress}</strong><span>In progress</span></article>
            <article><strong>{counts.resolved}</strong><span>Resolved</span></article>
          </div>
        </section>

        <div className="content-grid">
          <aside>
            <h2>Report an issue</h2>
            <form onSubmit={submitIssue}>
              <label>Title
                <input name="title" value={form.title} onChange={updateForm} minLength="5" maxLength="100" required />
              </label>
              <label>Description
                <textarea name="description" value={form.description} onChange={updateForm} minLength="10" maxLength="1000" required />
              </label>
              <div className="form-row">
                <label>Category
                  <select name="category" value={form.category} onChange={updateForm}>
                    {["Facilities", "Academics", "Technology", "Safety", "Other"].map((value) => <option key={value}>{value}</option>)}
                  </select>
                </label>
                <label>Priority
                  <select name="priority" value={form.priority} onChange={updateForm}>
                    {["Low", "Medium", "High", "Urgent"].map((value) => <option key={value}>{value}</option>)}
                  </select>
                </label>
              </div>
              <label>Location <span>(optional)</span>
                <input name="location" value={form.location} onChange={updateForm} maxLength="120" placeholder="Building or room" />
              </label>
              <button type="submit">Submit report</button>
            </form>
          </aside>

          <section className="issues-panel">
            <div className="panel-heading">
              <h2>Campus issues</h2>
              <span>{issues.length} results</span>
            </div>
            <div className="filters">
              <input
                aria-label="Search issues"
                value={filters.search}
                onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
                onKeyDown={(event) => event.key === "Enter" && loadIssues()}
                placeholder="Search issues..."
              />
              <select aria-label="Filter by status" value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
                <option value="">All statuses</option>
                {["Open", "In Progress", "Resolved"].map((value) => <option key={value}>{value}</option>)}
              </select>
              <select aria-label="Filter by category" value={filters.category} onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}>
                <option value="">All categories</option>
                {["Facilities", "Academics", "Technology", "Safety", "Other"].map((value) => <option key={value}>{value}</option>)}
              </select>
              <button type="button" className="search-button" onClick={loadIssues}>Search</button>
            </div>

            {error && <div className="message error" role="alert">{error}</div>}
            {notice && <div className="message success">{notice}</div>}
            {loading ? (
              <div className="empty">Loading issues...</div>
            ) : issues.length === 0 ? (
              <div className="empty">No issues match your filters.</div>
            ) : (
              <div className="issue-list">
                {issues.map((issue) => (
                  <article className="issue-card" key={issue._id}>
                    <div className="issue-main">
                      <div className="badges">
                        <span className={`badge category-${issue.category.toLowerCase()}`}>{issue.category}</span>
                        <span className={`badge priority priority-${issue.priority.toLowerCase()}`}>{issue.priority}</span>
                      </div>
                      <h3>{issue.title}</h3>
                      <p>{issue.description}</p>
                      {issue.location && <small>Location: {issue.location}</small>}
                    </div>
                    <div className="issue-actions">
                      <select aria-label={`Status for ${issue.title}`} value={issue.status} onChange={(event) => updateIssue(issue._id, { status: event.target.value })}>
                        {["Open", "In Progress", "Resolved"].map((value) => <option key={value}>{value}</option>)}
                      </select>
                      <select aria-label={`Priority for ${issue.title}`} value={issue.priority} onChange={(event) => updateIssue(issue._id, { priority: event.target.value })}>
                        {["Low", "Medium", "High", "Urgent"].map((value) => <option key={value}>{value}</option>)}
                      </select>
                      <button type="button" className="delete-button" onClick={() => deleteIssue(issue._id)}>Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
