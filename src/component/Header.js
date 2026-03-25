import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg shadow-sm sticky-top bg-white">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-heart-pulse-fill text-success"></i> MediCheck
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="bi bi-house-door text-success"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/treatment">
                <i className="bi bi-hospital text-success"></i> Treatment
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/appointment">
                <i className="bi bi-calendar-check text-success"></i> Book Appointment
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/offers">
                <i className="bi bi-tag text-success"></i> Offers
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                <i className="bi bi-envelope text-success"></i> Contact Us
              </Link>
            </li>
          </ul>
          <Link className="btn btn-success" to="/login">
            <i className="bi bi-box-arrow-in-right"></i> Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;