import { useState } from "react";
import "./login.css";

export default function Register({ onSwitch }) {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [msg, setMsg] = useState("");

const handleRegister = async () => {
    try {
    const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    setMsg("Registered successfully! You can login.");
    setTimeout(() => onSwitch(), 1500);
    } catch (err) {
    setMsg(err.message || "Registration failed");
    }
};

return (
    <div className="login-wrapper">
    <div className="login-box">
        <h2>Register</h2>
        {msg && <p className="login-error">{msg}</p>}

        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

        <button type="button" onClick={handleRegister}>
    Register
</button>


        <p>
        Already have an account?{" "}
        <span style={{ color: "blue", cursor: "pointer" }} onClick={onSwitch}>
            Login
        </span>
        </p>
    </div>
    </div>
);
}
