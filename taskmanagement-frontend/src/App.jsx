
import { useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("Logging in...");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        { username, password }
      );

      localStorage.setItem("token", response.data.token);
      setIsLoggedIn(true);
      setMessage("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed!"
      );
    }
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        { username, email, password }
      );

      setMessage(
        typeof response.data === "string"
          ? response.data
          : "Registration successful!"
      );

      setPage("login");
      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed!"
      );
    }
  };

  // SHOW DASHBOARD AFTER LOGIN
  if (isLoggedIn) {
    return <Dashboard />;
  }

  return (
    <div className="login-container">

      {page === "login" ? (

        <form className="login-form" onSubmit={handleLogin}>
          <h1>Task Management</h1>
          <p>Welcome back! Please login.</p>

          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {message && <p>{message}</p>}

          <p className="register-text">
            Don't have an account?{" "}
            <a href="#" onClick={(e) => {
              e.preventDefault();
              setMessage("");
              setPage("register");
            }}>
              Register
            </a>
          </p>
        </form>

      ) : (

        <form className="login-form" onSubmit={handleRegister}>
          <h1>Create Account</h1>
          <p>Register to get started.</p>

          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>

          {message && <p>{message}</p>}

          <p className="register-text">
            Already have an account?{" "}
            <a href="#" onClick={(e) => {
              e.preventDefault();
              setMessage("");
              setPage("login");
            }}>
              Login
            </a>
          </p>
        </form>

      )}

    </div>
  );
}

export default App;
