
const API = "http://localhost:5000/api/clients";

export const getClients = async () => {
  const res = await fetch(API);
  return res.json();
};

export const addClient = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateClient = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteClient = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });
  return res.json();
};
