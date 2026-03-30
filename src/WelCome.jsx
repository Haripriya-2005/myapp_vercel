import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  const handleRole = (role) => {
    if (role === "admin") {
      navigate("/h"); // Redirect to Admin dashboard
    } else if (role === "reader") {
      navigate("/user"); // Redirect to Reader/User login
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        paddingTop: "100px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Welcome to Digital Library</h1>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Please select your role:
      </p>
      <button
        onClick={() => handleRole("admin")}
        style={{
          marginRight: "20px",
          padding: "10px 30px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Admin
      </button>
      <button
        onClick={() => handleRole("reader")}
        style={{
          padding: "10px 30px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Reader / User
      </button>
    </div>
  );
};

export default Welcome;