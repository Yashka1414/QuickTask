
import { useEffect, useState } from "react";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "../services/employeeService";

interface Employee {
  id: string | number;
  name: string;
  email: string;
  role: string;
}

interface SampleUser {
  firstName: string;
  lastName: string;
  email: string;
  company: {
    title: string;
  };
}

interface EmployeesProps {
  onBack: () => void;
}

function Employees({ onBack }: EmployeesProps) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("");

  const load = async (): Promise<void> => {
    const data = await getEmployees();
    setEmployees(data as Employee[]);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (): Promise<void> => {
    if (!name.trim() || !email.trim() || !role.trim())
      return alert("Please fill all fields");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return alert("Enter a valid email");

    await addEmployee({ name, email, role });

    setName("");
    setEmail("");
    setRole("");

    load();
  };

  const importSample = async (): Promise<void> => {
    try {
      const res = await fetch("https://dummyjson.com/users?limit=5");
      const data: { users: SampleUser[] } = await res.json();

      for (const user of data.users) {
        await addEmployee({
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          role: user.company.title
        });
      }

      load();
      alert("Sample employees imported");
    } catch {
      alert("Could not connect to sample API");
    }
  };

  const handleEdit = async (employee: Employee): Promise<void> => {
    const value = prompt("Employee name:", employee.name);

    if (!value?.trim()) return;

    await updateEmployee(employee.id, {
      name: value.trim()
    });

    load();
  };

  const handleDelete = async (
    id: string | number
  ): Promise<void> => {
    if (!confirm("Delete employee?")) return;

    await deleteEmployee(id);
    load();
  };

  return (
    <main className="main">
      <button onClick={onBack}>← Dashboard</button>

      <h1>Employees</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button onClick={handleAdd}>+ Add Employee</button>
      <button onClick={importSample}>Import Sample Employees</button>

      <h2>Employee List</h2>

      {employees.map((e) => (
        <div className="task-item" key={e.id}>
          <span>{e.name} | {e.email} | {e.role}</span>

          <button onClick={() => handleEdit(e)}>Edit</button>
          <button onClick={() => handleDelete(e.id)}>Delete</button>
        </div>
      ))}
    </main>
  );
}

export default Employees;
