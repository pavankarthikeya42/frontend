import React from "react";
import { Outlet, useNavigate } from "react-router";

const Patient = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="container-fluid">
      <div className="row vh-100">

        <div className="col-md-2 bg-light border-end p-3">

          <h5 className="text-success fw-bold mb-4">
            <i className="bi bi-person-heart me-2"></i>
            Patient Panel
          </h5>

          <button
            className="btn btn-outline-success w-100 mb-3 text-start"
            onClick={() => navigate("/patient")}
          >
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </button>

          <button
            className="btn btn-outline-success w-100 mb-3 text-start"
            onClick={() => navigate("/patient/history")}
          >
            <i className="bi bi-clock-history me-2"></i>
            History
          </button>

        </div>

        <div className="col-md-10 p-4">

          <div className="d-flex justify-content-between align-items-center border rounded p-3 mb-4 shadow-sm">

            <div>
              <h5 className="text-success mb-1">
                Welcome {user?.name || "Patient"} 👋
              </h5>
              <small className="text-muted">
                ID: {user?._id}
              </small>
            </div>

            <button
              className="btn btn-danger rounded-circle"
              onClick={handleLogout}
              style={{ width: "45px", height: "45px" }}
            >
              <i className="bi bi-box-arrow-right"></i>
            </button>

          </div>

          <div className="border rounded p-4 bg-white shadow-sm">
            <Outlet />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Patient;