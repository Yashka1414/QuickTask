
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Projects from "./pages/project";
import Employees from "./pages/Employees.tsx";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  if (page === "clients") {
    return <Clients onBack={() => setPage("dashboard")} />;
  }

  if (page === "projects") {
    return <Projects onBack={() => setPage("dashboard")} />;
  }

  if (page === "employees") {
    return <Employees onBack={() => setPage("dashboard")} />;
  }

  return (
    <Dashboard
      onOpenClients={() => setPage("clients")}
      onOpenProjects={() => setPage("projects")}
      onOpenEmployees={() => setPage("employees")}
    />
  );
}

export default App;
