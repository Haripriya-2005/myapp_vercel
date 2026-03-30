import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignInPage = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault(); // prevent double submission

    try {
      const res = await axios.post(
        "http://localhost:8080/api/users/signin",
        {
          username: username.trim(),
          password: password.trim(),
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 200 && res.data) {
        alert("Login Successful!"); // only prints once
        setUsername(res.data);  
        console.log(username)         // save logged-in user object
        navigate("/bl");             // redirect to BookLibrary
      }
    } catch (err) {
      alert(err.response?.data || "Login failed!"); // only triggers on backend error
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>User Login</h2>
      <form onSubmit={handleSignIn}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br />
        <button type="submit" style={{ marginTop: "20px", padding: "10px 20px" }}>
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignInPage;