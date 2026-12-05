
import { useEffect, useState } from "react";
import {
  getProjects, addProject, updateProject, deleteProject
} from "../services/projectService";

function Projects({ onBack }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");

  const load = async () => setProjects(await getProjects());

  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!name.trim() || !client.trim()) return alert("Fill all fields");
    await addProject({ name, client });
    setName("");
    setClient("");
    load();
  };

  const handleEdit = async (p) => {
    const value = prompt("Project name:", p.name);
    if (!value?.trim()) return;
    await updateProject(p.id, { name: value.trim() });
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete project?")) return;
    await deleteProject(id);
    load();
  };

  return (
    <main className="main">
      <button onClick={onBack}>← Dashboard</button>
      <h1>Projects</h1>
      <input placeholder="Project Name" value={name}
        onChange={e => setName(e.target.value)} />
      <input placeholder="Client Name" value={client}
        onChange={e => setClient(e.target.value)} />
      <button onClick={handleAdd}>+ Add Project</button>

      <h2>Project List</h2>
      {projects.map(p => (
        <div className="task-item" key={p.id}>
          <span>{p.name} | {p.client} | {p.status}</span>
          <button onClick={() => handleEdit(p)}>Edit</button>
          <button onClick={() => handleDelete(p.id)}>Delete</button>
        </div>
      ))}
    </main>
  );
}

export default Projects;
