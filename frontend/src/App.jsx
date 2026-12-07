
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.DEV
  ? (import.meta.env.VITE_API_URL || "http://localhost:5000")
  : "";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    severity: "LOW",
  });

  // Fetch incidents from the backend
  const fetchIncidents = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/incidents`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch incidents");
      }

      setIncidents(data.incidents);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  // Create a new incident
  const handleCreate = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setNotice("");

      const response = await fetch(`${API_URL}/api/incidents`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to create incident");
      }

      setForm({
        title: "",
        description: "",
        severity: "LOW",
      });

      setNotice("Incident created successfully.");
      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Update incident status
  const handleStatusChange = async (id, status) => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/incidents/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update incident");
      }

      setNotice("Incident status updated.");
      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete an incident
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this incident?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/incidents/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete incident");
      }

      setNotice("Incident deleted successfully.");
      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  // Dashboard statistics
  const total = incidents.length;
  const open = incidents.filter((item) => item.status === "OPEN").length;
  const inProgress = incidents.filter(
    (item) => item.status === "IN_PROGRESS"
  ).length;
  const resolved = incidents.filter(
    (item) => item.status === "RESOLVED"
  ).length;
  const critical = incidents.filter(
    (item) => item.severity === "CRITICAL"
  ).length;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">I</div>
          <div>
            <h2>IncidentOps</h2>
            <span>Operations Center</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav>
          <a className="nav-link active" href="#dashboard">
            <span>▦</span> Dashboard
          </a>
          <a className="nav-link" href="#incidents">
            <span>◈</span> Incidents
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="status-dot"></div>
          <div>
            <strong>System Online</strong>
            <span>Local environment</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Overview</span>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-right">
            <span className="live-indicator">
              <span className="status-dot"></span>
              Live workspace
            </span>
            <div className="avatar">YO</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">INCIDENT MANAGEMENT</p>
            <h2>Operational Overview</h2>
            <p>
              Monitor, manage and resolve application incidents from one place.
            </p>
          </div>
          <div className="date-label">
            <span>◆</span> Incident tracking enabled
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Incidents</span>
              <span className="stat-icon blue">▦</span>
            </div>
            <h3>{total}</h3>
            <p>All recorded incidents</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Open</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h3>{open}</h3>
            <p>Awaiting action</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>In Progress</span>
              <span className="stat-icon purple">↻</span>
            </div>
            <h3>{inProgress}</h3>
            <p>Currently being handled</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Resolved</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h3>{resolved}</h3>
            <p>Successfully resolved</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel incident-panel" id="incidents">
            <div className="panel-heading">
              <div>
                <h2>Recent Incidents</h2>
                <p>View and manage reported incidents.</p>
              </div>
              <span className="count-badge">{total} records</span>
            </div>

            {critical > 0 && (
              <div className="critical-alert">
                <span>!</span>
                {critical} critical incident(s) require attention.
              </div>
            )}

            {error && <div className="message error">{error}</div>}
            {notice && <div className="message success">{notice}</div>}

            {loading ? (
              <div className="empty-state">Loading incidents...</div>
            ) : incidents.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">◈</div>
                <h3>No incidents found</h3>
                <p>Create your first incident using the form.</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>INCIDENT</th>
                      <th>SEVERITY</th>
                      <th>STATUS</th>
                      <th>CREATED</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {incidents.map((incident) => (
                      <tr key={incident.id}>
                        <td>
                          <strong>{incident.title}</strong>
                          <span className="incident-id">
                            INC-{String(incident.id).padStart(4, "0")}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`severity ${incident.severity.toLowerCase()}`}
                          >
                            {incident.severity}
                          </span>
                        </td>
                        <td>
                          <select
                            className="status-select"
                            value={incident.status}
                            onChange={(event) =>
                              handleStatusChange(
                                incident.id,
                                event.target.value
                              )
                            }
                          >
                            <option value="OPEN">Open</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="RESOLVED">Resolved</option>
                          </select>
                        </td>
                        <td>
                          {new Date(incident.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <button
                            className="delete-button"
                            onClick={() => handleDelete(incident.id)}
                            title="Delete incident"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="panel create-panel">
            <div className="panel-heading">
              <div>
                <h2>Report Incident</h2>
                <p>Create a new incident record.</p>
              </div>
              <span className="form-icon">＋</span>
            </div>

            <form onSubmit={handleCreate}>
              <label htmlFor="title">Incident Title</label>
              <input
                id="title"
                type="text"
                placeholder="e.g. API service unavailable"
                value={form.title}
                onChange={(event) =>
                  setForm({ ...form, title: event.target.value })
                }
                required
                maxLength={150}
              />

              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                placeholder="Describe the incident..."
                rows="4"
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
              />

              <label htmlFor="severity">Severity Level</label>
              <select
                id="severity"
                value={form.severity}
                onChange={(event) =>
                  setForm({ ...form, severity: event.target.value })
                }
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>

              <button className="submit-button" type="submit" disabled={submitting}>
                {submitting ? "Creating..." : "＋  Create Incident"}
              </button>
            </form>

            <div className="form-note">
              <span>ⓘ</span>
              Incident records are stored in your MySQL database.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
