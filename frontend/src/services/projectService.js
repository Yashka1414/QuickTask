
const API = "http://localhost:5000/api/projects";

export const getProjects = async () => {
  const res = await fetch(API);
  return res.json();
};

export const addProject = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateProject = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteProject = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE"
  });
  return res.json();
};
