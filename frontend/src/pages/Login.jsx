
import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (email.trim() !== "admin@clientops.com" ||
        password !== "admin123") {
      return alert("Invalid email or password");
    }

    onLogin();
  };

  return (
    <div className="main" style={{ maxWidth: 420, margin: "100px auto" }}>
      <section className="task-panel">
        <h1>ClientOps Login</h1>
        <p className="subtitle">Sign in to manage your operations</p>
        <form onSubmit={submit}>
          <input type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} required />
          <button type="submit">Login</button>
        </form>
        <p>Demo: admin@clientops.com</p>
        <p>Password: admin123</p>
      </section>
    </div>
  );
}

export default Login;
