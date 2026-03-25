import React, { useEffect, useState } from "react";
import axios from "axios";

const PatientHome = () => {
  const [lastCheckup, setLastCheckup] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    password: "",
    confirmPassword: ""
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };

      const lastRes = await axios.get(
        "https://backend-yl1f.onrender.com/last-checkup",
        { headers }
      );

      const historyRes = await axios.get(
        "https://backend-yl1f.onrender.com/history",
        { headers }
      );

      setLastCheckup(lastRes.data);
      setHistory(historyRes.data);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    try {
      if (passwordData.password !== passwordData.confirmPassword) {
        alert("Passwords do not match ❌");
        return;
      }

      if (passwordData.password.length < 6) {
        alert("Password must be at least 6 characters ❌");
        return;
      }

      await axios.put(
        `https://backend-yl1f.onrender.com/${user._id}`,
        { password: passwordData.password },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Password updated ✅");

      setShowPasswordModal(false);
      setPasswordData({ password: "", confirmPassword: "" });

    } catch (err) {
      console.error(err);
      alert("Update failed ❌");
    }
  };

  if (loading) {
    return <h5 className="text-center mt-5">Loading...</h5>;
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="text-success">
          <i className="bi bi-person-circle me-2"></i>
          Patient Dashboard
        </h4>

        <button
          className="btn btn-outline-success"
          onClick={() => setShowPasswordModal(true)}
        >
          🔐 Change Password
        </button>
      </div>

      <div className="card shadow-sm p-4 mb-4 border-0">

        <h5 className="text-success mb-3">
          <i className="bi bi-calendar-check me-2"></i>
          Current Appointment
        </h5>

        {lastCheckup ? (
          <div className="row">

            <div className="col-md-6">
              <p><strong>👨‍⚕️ Doctor:</strong><br />{lastCheckup.doctor?.name || "N/A"}</p>
              <p><strong>💊 Treatment:</strong><br />{lastCheckup.treatment || "N/A"}</p>
              <p><strong>📍 Location:</strong><br />{lastCheckup.location || "N/A"}</p>
            </div>

            <div className="col-md-6">
              <p>
                <strong>📅 Date:</strong><br />
                {lastCheckup.date
                  ? new Date(lastCheckup.date).toLocaleDateString()
                  : "Not assigned"}
              </p>

              <p>
                <strong>Status:</strong><br />
                <span className={`badge ${
                  lastCheckup.status === "completed"
                    ? "bg-success"
                    : lastCheckup.status === "rejected"
                    ? "bg-danger"
                    : "bg-warning"
                }`}>
                  {lastCheckup.status}
                </span>
              </p>

              <p>
                <strong>📝 Message:</strong><br />
                {lastCheckup.message || "No message"}
              </p>
            </div>

          </div>
        ) : (
          <p>No appointment found</p>
        )}
      </div>

      <div className="card shadow-sm p-4 border-0">

        <h5 className="text-success mb-3">
          <i className="bi bi-clock-history me-2"></i>
          Visit History
        </h5>

        {history.length > 0 ? (
          history.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between border-bottom py-2"
            >
              <div>
                <strong>{item.doctor?.name || "Doctor"}</strong>
                <div className="small text-muted">
                  {item.treatment}
                </div>
              </div>

              <div className="text-end">
                <div>
                  {item.date
                    ? new Date(item.date).toLocaleDateString()
                    : ""}
                </div>

                <span className="badge bg-secondary">
                  {item.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No history found</p>
        )}

      </div>

      {showPasswordModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Change Password</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowPasswordModal(false)}
                ></button>
              </div>

              <div className="modal-body">

                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="New Password"
                  value={passwordData.password}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, password: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                  }
                />

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowPasswordModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-success"
                  onClick={handlePasswordChange}
                >
                  Update
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PatientHome;