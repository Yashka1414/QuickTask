
import { useEffect, useState } from "react";
import TaskList from "../components/TaskList";
import {
  getTasks, addTask, updateTask, deleteTask
} from "../services/taskService";
import { getClients } from "../services/clientService";
import { getProjects } from "../services/projectService";

function Dashboard({ onOpenClients, onOpenProjects, onOpenEmployees }) {
  const [tasks, setTasks] = useState([]);
  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [t, c, p] = await Promise.all([
        getTasks(), getClients(), getProjects()
      ]);
      setTasks(t);
      setClients(c);
      setProjects(p);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addTask(title.trim());
    setTitle("");
    loadData();
  };

  const handleEdit = async (task) => {
    const value = prompt("Edit task:", task.title);
    if (!value?.trim()) return;

    await updateTask(task.id, { title: value.trim() });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;

    await deleteTask(id);
    loadData();
  };

  const activeProjects = projects.filter(
    p => p.status?.toLowerCase() === "active"
  ).length;

  const pendingTasks = tasks.filter(
    t => t.status?.toLowerCase() === "pending"
  ).length;

  const completedTasks = tasks.filter(
    t => ["completed", "done"].includes(t.status?.toLowerCase())
  ).length;

  const statusSummary = tasks.reduce((summary, task) => {
    const status = task.status || "Not specified";
    summary[status] = (summary[status] || 0) + 1;
    return summary;
  }, {});

  const statusColors = ["purple", "blue", "green", "orange"];

  return (
    <div className="workspace">

      <aside className="workspace-sidebar">
        <div className="workspace-brand">
          <span className="brand-symbol">◆</span>
          <span>ClientOps</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="workspace-nav">
          <button className="nav-link selected">
            <span>▦</span> Overview
          </button>
          <button className="nav-link" onClick={onOpenClients}>
            <span>♙</span> Clients
          </button>
          <button className="nav-link" onClick={onOpenProjects}>
            <span>▣</span> Projects
          </button>
          <button className="nav-link" onClick={() =>
            document.getElementById("task-section")?.scrollIntoView({
              behavior: "smooth"
            })
          }>
            <span>✓</span> Tasks
          </button>
          <button className="nav-link" onClick={onOpenEmployees}>
            <span>♧</span> Employees
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">⚙</div>
          <div>
            <strong>ClientOps</strong>
            <small>Management Workspace</small>
          </div>
        </div>
      </aside>

      <main className="workspace-main">

        <header className="workspace-header">
          <div>
            <span className="eyebrow">WORKSPACE / OVERVIEW</span>
            <h1>Good to see you, Admin</h1>
            <p>Here's what's happening in your workspace.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Workspace Admin</small>
            </div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="banner-label">YOUR WORKSPACE</span>
            <h2>Manage everything in one place.</h2>
            <p>Keep your clients, projects and team organised.</p>
          </div>
          <div className="banner-art">✦</div>
        </section>

        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Workspace overview</h2>
              <p>Your current business activity</p>
            </div>
            <span className="live-indicator">● Live data</span>
          </div>

          <div className="overview-grid">
            <div className="overview-card">
              <div className="overview-card-top">
                <span className="overview-icon violet">♙</span>
                <span className="card-tag">CLIENTS</span>
              </div>
              <h3>{loading ? "—" : clients.length}</h3>
              <p>Total clients</p>
            </div>

            <div className="overview-card">
              <div className="overview-card-top">
                <span className="overview-icon blue">▣</span>
                <span className="card-tag">PROJECTS</span>
              </div>
              <h3>{loading ? "—" : activeProjects}</h3>
              <p>Active projects</p>
            </div>

            <div className="overview-card">
              <div className="overview-card-top">
                <span className="overview-icon green">✓</span>
                <span className="card-tag">TASKS</span>
              </div>
              <h3>{loading ? "—" : tasks.length}</h3>
              <p>Total tasks</p>
            </div>

            <div className="overview-card">
              <div className="overview-card-top">
                <span className="overview-icon orange">◷</span>
                <span className="card-tag">PENDING</span>
              </div>
              <h3>{loading ? "—" : pendingTasks}</h3>
              <p>Tasks awaiting action</p>
            </div>
          </div>
        </section>

        <div className="workspace-grid">

          <section className="content-panel">
            <div className="section-heading">
              <div>
                <h2>Project overview</h2>
                <p>Your current projects</p>
              </div>
              <button className="text-action" onClick={onOpenProjects}>
                View all →
              </button>
            </div>

            {projects.length === 0 ? (
              <div className="empty-state">
                <span>▣</span>
                <strong>No projects yet</strong>
                <p>Your projects will appear here.</p>
              </div>
            ) : (
              <div className="project-list">
                {projects.slice(0, 4).map((project, index) => (
                  <div className="project-row" key={project.id}>
                    <div className="project-initial">
                      {(project.name || project.title || "P")
                        .charAt(0).toUpperCase()}
                    </div>
                    <div className="project-info">
                      <strong>
                        {project.name || project.title || `Project ${index + 1}`}
                      </strong>
                      <small>Project workspace</small>
                    </div>
                    <span className={`status-pill ${
                      project.status?.toLowerCase() === "active"
                        ? "status-active" : "status-neutral"
                    }`}>
                      {project.status || "Not set"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="content-panel">
            <div className="section-heading">
              <div>
                <h2>Task breakdown</h2>
                <p>Current task statuses</p>
              </div>
              <span className="chart-symbol">◒</span>
            </div>

            {tasks.length === 0 ? (
              <div className="empty-state">
                <span>✓</span>
                <strong>No task activity</strong>
                <p>Add a task to see its status here.</p>
              </div>
            ) : (
              <div className="status-list">
                {Object.entries(statusSummary).map(([status, count], index) => (
                  <div className="status-row" key={status}>
                    <div className="status-label">
                      <span className={`status-dot ${statusColors[index % 4]}`} />
                      <span>{status}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="status-track">
                      <div
                        className={`status-fill ${statusColors[index % 4]}`}
                        style={{
                          width: `${(count / tasks.length) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="completion-note">
              <span>Completed tasks</span>
              <strong>{completedTasks} / {tasks.length}</strong>
            </div>
          </section>
        </div>

        <section className="content-panel task-panel-new" id="task-section">
          <div className="section-heading">
            <div>
              <h2>Task management</h2>
              <p>Create and manage your daily work</p>
            </div>
            <span className="task-count">{tasks.length} tasks</span>
          </div>

          <form className="new-task-form" onSubmit={handleAdd}>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter a new task..."
            />
            <button type="submit">+ Create task</button>
          </form>

          <TaskList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>

        <footer className="workspace-footer">
          ClientOps · Client & Project Management Workspace
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
