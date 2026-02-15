import { useState } from "react";
import "./login.css";

export default function Login({ onLogin, onSwitch }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error();

      onLogin(data);
    } catch {
      setError("Wrong username or password");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Login</h2>
        {error && <p className="login-error">{error}</p>}

        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>

        <p>
          New user?{" "}
          <span style={{ color: "blue", cursor: "pointer" }} onClick={onSwitch}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
