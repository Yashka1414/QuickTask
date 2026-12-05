
import { useEffect, useState } from "react";
import {
  getClients,
  addClient,
  updateClient,
  deleteClient
} from "../services/clientService";

function Clients({ onBack }) {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const loadClients = async () => {
    setClients(await getClients());
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleAdd = async () => {
    if (!name.trim() || !email.trim()) {
      alert("Name and email are required");
      return;
    }

    await addClient({ name, email, company });
    setName("");
    setEmail("");
    setCompany("");
    loadClients();
  };

  const handleEdit = async (client) => {
    const newName = prompt("Client name:", client.name);
    if (!newName || !newName.trim()) return;

    await updateClient(client.id, { name: newName.trim() });
    loadClients();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this client?")) return;
    await deleteClient(id);
    loadClients();
  };

  return (
    <div className="main">
      <button onClick={onBack}>← Dashboard</button>
      <h1>Clients</h1>

      <input placeholder="Client Name" value={name}
        onChange={e => setName(e.target.value)} />

      <input placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)} />

      <input placeholder="Company" value={company}
        onChange={e => setCompany(e.target.value)} />

      <button onClick={handleAdd}>+ Add Client</button>

      <h2>Client List</h2>

      {clients.map(client => (
        <div className="task-item" key={client.id}>
          <span>{client.name} | {client.email} | {client.company}</span>
          <button onClick={() => handleEdit(client)}>Edit</button>
          <button onClick={() => handleDelete(client.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Clients;
