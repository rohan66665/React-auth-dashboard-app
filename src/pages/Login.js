// src/pages/Login.js
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // install axios: npm install axios

const Login = () => {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Replace with your backend login endpoint
      const res = await axios.post("http://localhost:8000/api/login", { email });
      dispatch(login({ user: res.data.user, token: res.data.token }));


      // Assume response contains user info
      dispatch(login(res.data));
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login error. Please check credentials or server.");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;