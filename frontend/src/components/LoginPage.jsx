import { useState } from "react";
import api from "../api";
import "./LoginPage.css";

function LoginPage({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await api.post("/auth/login", { username, password });
            localStorage.setItem("token", res.data.token);
            onLogin();
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>

            <input
                className="login-input"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                className="login-input"
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-button" onClick={login}>
                Login
            </button>
            <details className="default-credentails">
                <summary>
                    Default Credentials
                </summary>
                <p>Username : admin</p>
                <p>Password : admin@123</p>
            </details>
        </div>
    );
}

export default LoginPage;
