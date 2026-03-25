import React, { useState } from "react";
import { Outlet, useNavigate, NavLink } from "react-router";
import axios from "axios";

const Doctor = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [showProfile, setShowProfile] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    password: "",
    confirmPassword: ""
  });

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `btn w-100 mb-3 text-start ${
      isActive ? "btn-success" : "btn-outline-success"
    }`;

  const handleProfileUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      if (profileData.password) {
        if (profileData.password !== profileData.confirmPassword) {
          alert("Passwords do not match ❌");
          return;
        }

        if (profileData.password.length < 6) {
          alert("Password must be at least 6 characters ❌");
          return;
        }
      }

      const payload = {
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone
      };

      if (profileData.password) {
        payload.password = profileData.password;
      }

      const res = await axios.put(
        `https://backend-yl1f.onrender.com/${user._id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Profile updated ✅");

      setShowProfile(false);

      setProfileData({
        ...profileData,
        password: "",
        confirmPassword: ""
      });

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Update failed ❌");
    }
  };

  return (
    <div className="container-fluid">
      <div className="row vh-100">

        <div className="col-md-2 bg-light border-end p-3">

          <h5 className="text-success fw-bold mb-4">
            <i className="bi bi-hospital me-2"></i>
            Doctor Panel
          </h5>

          <NavLink to="/doctor" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/doctor/treatments" className={linkClass}>
            Treatments
          </NavLink>

          <NavLink to="/doctor/sub-treatments" className={linkClass}>
            Sub Treatments
          </NavLink>

          <NavLink to="/doctor/locations" className={linkClass}>
            Locations
          </NavLink>

          <NavLink to="/doctor/patients" className={linkClass}>
            Patients
          </NavLink>

          <NavLink to="/doctor/completed" className={linkClass}>
            Completed Patients
          </NavLink>

        </div>

        <div className="col-md-10 p-4">

          <div className="d-flex justify-content-between align-items-center border rounded p-3 mb-4 shadow-sm">

            <div>
              <h5 className="text-success">
                👨‍⚕️ Dr. {user?.name}
              </h5>
              <small>ID: {user?._id}</small>
            </div>

            <div className="d-flex gap-2">

              <button
                className="btn btn-outline-success"
                onClick={() => setShowProfile(true)}
              >
                ✏️ Edit Profile
              </button>

              <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          </div>

          <div className="border p-4 bg-white">
            <Outlet />
          </div>

        </div>

      </div>

      {showProfile && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Edit Profile</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowProfile(false)}
                ></button>
              </div>

              <div className="modal-body">

                <input
                  className="form-control mb-2"
                  placeholder="Name"
                  value={profileData.name}
                  onChange={(e) =>
                    setProfileData({ ...profileData, name: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  placeholder="Email"
                  value={profileData.email}
                  onChange={(e) =>
                    setProfileData({ ...profileData, email: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  placeholder="Phone"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData({ ...profileData, phone: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control mb-2"
                  placeholder="New Password (optional)"
                  value={profileData.password}
                  onChange={(e) =>
                    setProfileData({ ...profileData, password: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  value={profileData.confirmPassword}
                  onChange={(e) =>
                    setProfileData({
                      ...profileData,
                      confirmPassword: e.target.value
                    })
                  }
                />

                <small className="text-muted">
                  Leave password blank if you don’t want to change it
                </small>

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowProfile(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-success"
                  onClick={handleProfileUpdate}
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

export default Doctor;