import { useState } from "react";
import { useNavigate } from "react-router-dom";
import users from "../data/users.json";
import "../css/login.css";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {

        const user = users.find(
            (u) =>
                u.username === username &&
                u.password === password
        );

        if (!user) {
            alert("Invalid Username or Password");
            return;
        }

        // Save logged-in user
        localStorage.setItem("loggedUser", JSON.stringify(user));

        // Redirect based on role
        switch (user.role) {

            case "admin":
                navigate("/admin");
                break;

            case "faculty":
                navigate("/faculty");
                break;

            case "student":
                navigate("/student");
                break;

            default:
                alert("Invalid User Role");
        }

    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={login}>
                    Login
                </button>

            </div>

        </div>

    );

}

export default Login;