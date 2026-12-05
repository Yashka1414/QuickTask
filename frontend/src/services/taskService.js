
const API = "http://localhost:5000/api/tasks";

export const getTasks = async () => {
  const res = await fetch(API);
  return res.json();
};

export const addTask = async (title) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  return res.json();
};

export const updateTask = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteTask = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });
  return res.json();
};

