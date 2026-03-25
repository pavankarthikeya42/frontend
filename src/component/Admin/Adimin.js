import React from "react";
import { Outlet, useNavigate, NavLink } from "react-router";

const Adimin = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `btn w-100 mb-2 text-start d-flex align-items-center ${
      isActive ? "btn-success" : "btn-outline-success"
    }`;

  return (
    <div className="container-fluid">
      <div className="row">

        <div
          className="col-md-2 bg-light border-end p-3"
          style={{ minHeight: "100vh" }}
        >
          <h5 className="text-success fw-bold mb-4 text-center">
            <i className="bi bi-shield-lock me-2"></i>
            Admin Panel
          </h5>

          <NavLink to="/admin" end className={linkClass}>
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </NavLink>

          <NavLink to="/admin/users" className={linkClass}>
            <i className="bi bi-people me-2"></i>
            Users
          </NavLink>

          <NavLink to="/admin/doctors" className={linkClass}>
            <i className="bi bi-person-badge me-2"></i>
            Doctors
          </NavLink>

          <NavLink to="/admin/treatments" className={linkClass}>
            <i className="bi bi-capsule me-2"></i>
            Treatments
          </NavLink>

          <NavLink to="/admin/sub-treatments" className={linkClass}>
            <i className="bi bi-capsule-pill me-2"></i>
            Sub Treatments
          </NavLink>

          <NavLink to="/admin/locations" className={linkClass}>
            <i className="bi bi-geo-alt me-2"></i>
            Locations
          </NavLink>
        </div>

        <div className="col-md-10 d-flex flex-column">

          <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mt-3 mx-3 shadow-sm">
            <div>
              <h5 className="mb-1 text-success">
                <i className="bi bi-person-circle me-2"></i>
                Admin {user?.name || ""}
              </h5>
              <small className="text-muted">
                ID: {user?._id || "N/A"}
              </small>
            </div>

            <button
              className="btn btn-danger btn-sm"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>
              Logout
            </button>
          </div>

          <div
            className="flex-grow-1 m-3 border rounded bg-white p-4 shadow-sm"
            style={{
              overflowY: "auto",
              maxHeight: "calc(100vh - 140px)"
            }}
          >
            <Outlet />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Adimin;