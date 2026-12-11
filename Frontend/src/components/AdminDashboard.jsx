import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CSS/admin.css";
import { useNavigate } from "react-router-dom";
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    image: "",
  });

  const apiUrl = import.meta.env.VITE_API_URL;

  // Fetch users
  const fetchUsers = async () => {
    const res = await axios.get(`${apiUrl}/users`);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add user
  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password)
      return alert("Fill all fields!");

    await axios.post(`${apiUrl}/users`, form);
    setForm({ username: "", email: "", password: "", name: "", image: "" });
    fetchUsers();
  };

  // Delete user
  // Delete user
  const handleDelete = async (id, username) => {
    if (username.toLowerCase() === "admin") {
      alert("Admin user cannot be deleted!");
      return;
    }

    if (window.confirm("Are you sure you want to delete this user?")) {
      await axios.delete(`${apiUrl}/users/${id}`);
      fetchUsers();
    }
  };

  return (
    <div className="admin-page">
      <h2>Admin Dashboard</h2>
      <h5 onClick={() => navigate("/")}>Logout</h5>

      <form className="add-user-form" onSubmit={handleAddUser}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        <button type="submit">Add User</button>
      </form>

      <table className="user-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>ID</th>
            <th>Username</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>
                <img
                  src={u.image || "https://via.placeholder.com/50"}
                  alt="User"
                  width="50"
                />
              </td>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>••••••••</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(u.id, u.username)}
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
