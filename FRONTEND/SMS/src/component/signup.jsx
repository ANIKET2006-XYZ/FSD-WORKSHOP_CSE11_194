import { useState } from "react";
import "./signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    // Clear previous messages
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3003/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: password
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("User registered successfully!");

        setName("");
        setEmail("");
        setPassword("");

        setTimeout(() => {
          window.location.href = "/users";
        }, 1000);
      } else {
        setError(data.message);
      }
    } catch {
      setError("Failed to connect to server");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">

        <h1>Sign Up</h1>
        <p>Create your account</p>

        <form onSubmit={handleSignup}>

          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Sign Up
          </button>

        </form>

        {/* Success message */}
        {message && (
          <p className="signup-message">
            {message}
          </p>
        )}

        {/* Error message */}
        {error && (
          <p className="signup-error">
            {error}
          </p>
        )}

      </div>
    </div>
  );
}

export default Signup;