import React, { useEffect, useState } from "react";
import axios from "axios";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("all");

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      console.log("TOKEN:", token);

      const res = await axios.get("https://backend-yl1f.onrender.com/all", {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log("USERS:", res.data);

      setUsers(res.data);

    } catch (err) {
      console.error("FETCH ERROR:", err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (!window.confirm("Delete this user?")) return;

      await axios.delete(`https://backend-yl1f.onrender.com/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("User deleted ✅");
      fetchUsers();

    } catch (err) {
      console.error("DELETE ERROR:", err.response?.data || err.message);
      alert("Delete failed ❌");
    }
  };

  const filteredUsers =
    filter === "all"
      ? users
      : users.filter((u) => u.type === filter);

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="text-success">
          <i className="bi bi-people me-2"></i>
          Users Management
        </h4>

        <select
          className="form-select w-auto"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="doctor">Doctors</option>
          <option value="patient">Patients</option>
        </select>
      </div>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th width="120">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u, i) => (
              <tr key={u._id}>
                <td>{i + 1}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>

                <td>
                  <span
                    className={`badge ${
                      u.type === "doctor"
                        ? "bg-warning"
                        : "bg-primary"
                    }`}
                  >
                    {u.type}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(u._id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
};

export default UsersPage;