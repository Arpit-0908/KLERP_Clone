import React, { useState } from "react";
import axios from "axios";
import "./CSS/register.css";

const Register = () => {
  const apiUrl = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const [error, setError] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError({ ...error, [e.target.name]: false });
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    let newError = {};

    // Validation
    for (let key in formData) {
      if (!formData[key].trim()) newError[key] = "This field is required!";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newError.email = "Invalid email format!";
    }

    if (formData.password.length < 6) {
      newError.password = "Password must be at least 6 characters!";
    }

    if (formData.password !== formData.confirmPassword) {
      newError.confirmPassword = "Passwords do not match!";
    }

    if (Object.keys(newError).length > 0) {
      setError(newError);
      return;
    }

    try {
      // Check for duplicates in mock DB
      const existingUsers = await axios.get(`${apiUrl}/users`);
      const alreadyExists = existingUsers.data.find(
        (user) =>
          user.username === formData.username.trim().toLowerCase() ||
          user.email === formData.email.trim().toLowerCase()
      );

      if (alreadyExists) {
        if (alreadyExists.username === formData.username.trim().toLowerCase()) {
          newError.username = "Username already exists!";
        }
        if (alreadyExists.email === formData.email.trim().toLowerCase()) {
          newError.email = "Email already registered!";
        }
        setError(newError);
        return;
      }

      // Save new user to json-server
      const response = await axios.post(`${apiUrl}/users`, {
        username: formData.username.trim().toLowerCase(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        name: formData.name.trim(),
      });

      setMessage(`🎉 Registration Successful! Your ID is ${response.data.id}`);
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        name: "",
      });
      setError({});
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="register-container">
      <h2 className="register-heading">Register</h2>
      {message && <p className="success-message">{message}</p>}
      <form className="register-form" onSubmit={handleRegisterSubmit}>
        <div className="input-group username-group">
          <label className="input-label">Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={`input-field ${error.username ? "error-input" : ""}`}
            required
          />
          {error.username && <p className="error-text">{error.username}</p>}
        </div>

        <div className="input-group name-group">
          <label className="input-label">Full Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`input-field ${error.name ? "error-input" : ""}`}
            required
          />
          {error.name && <p className="error-text">{error.name}</p>}
        </div>

        <div className="input-group email-group">
          <label className="input-label">Email ID:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${error.email ? "error-input" : ""}`}
            required
          />
          {error.email && <p className="error-text">{error.email}</p>}
        </div>

        <div className="input-group password-group">
          <label className="input-label">Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`input-field ${error.password ? "error-input" : ""}`}
            required
          />
          {error.password && <p className="error-text">{error.password}</p>}
        </div>

        <div className="input-group confirm-password-group">
          <label className="input-label">Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`input-field ${
              error.confirmPassword ? "error-input" : ""
            }`}
            required
          />
          {error.confirmPassword && (
            <p className="error-text">{error.confirmPassword}</p>
          )}
        </div>

        <button className="register-button" type="submit">
          Register
        </button>
      </form>
      <p className="login-link">
        Have Account - <a href="/">Login</a>
      </p>
    </div>
  );
};

export default Register;
