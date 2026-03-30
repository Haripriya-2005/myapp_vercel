import React from "react";
import { useNavigate } from "react-router-dom";

const UserWelcome = () => {
  const navigate = useNavigate();

  const handleChoice = (choice) => {
    if (choice === "signup") {
      navigate("/signup"); // Redirect to Sign Up page
    } else if (choice === "signin") {
      navigate("/signin"); // Redirect to Sign In page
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
        Please choose an option:
      </p>
      <button
        onClick={() => handleChoice("signup")}
        style={{
          marginRight: "20px",
          padding: "10px 30px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Sign Up
      </button>
      <button
        onClick={() => handleChoice("signin")}
        style={{
          padding: "10px 30px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Sign In
      </button>
    </div>
  );
};

export default UserWelcome;