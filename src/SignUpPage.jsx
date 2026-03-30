import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async () => {
    try {
      await axios.post("http://localhost:8080/api/users/signup", {
        username,
        email,
        password,
      });
      alert("Registration successful! Please login.");
      navigate("/signin");
    } catch (err) {
      alert(err.response?.data || "Registration failed!");
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>User Registration</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button
        onClick={handleSignUp}
        style={{ marginTop: "20px", padding: "10px 20px" }}
      >
        Sign Up
      </button>
    </div>
  );
};

export default SignUpPage;