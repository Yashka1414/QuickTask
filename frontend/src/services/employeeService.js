
const API = "http://localhost:5000/api/employees";

export const getEmployees = async () =>
  (await fetch(API)).json();

export const addEmployee = async (employee) =>
  (await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  })).json();

export const updateEmployee = async (id, employee) =>
  (await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  })).json();

export const deleteEmployee = async (id) =>
  (await fetch(`${API}/${id}`, {
    method: "DELETE",
  })).json();
