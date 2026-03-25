import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import Header from './Header';
import Footer from './Footer';

const NewUser = () => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    password: "",
    type: "patient"
  };

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      alert("Phone must be 10 digits ❌");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://backend-yl1f.onrender.com/register",
        formData
      );

      alert(res.data.message || "Registration Successful ✅");

      handleReset();

    } catch (err) {
      console.error("REGISTER ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  return (
    <>
      <Header />
      <section className="d-flex align-items-center justify-content-center vh-100 bg-light">
        <div className="container">
          <div className="row shadow rounded overflow-hidden">

            <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-white">
              <img
                src="https://cdn.pixabay.com/photo/2016/11/29/09/32/analysis-1868728_1280.jpg"
                alt="register"
                className="img-fluid p-4"
              />
            </div>

            <div className="col-md-6 bg-white p-5">
              <h3 className="text-center mb-4 text-success fw-bold">
                <i className="bi bi-person-plus-fill me-2"></i>
                Create Account
              </h3>

              <form onSubmit={handleSubmit}>

                <div className="mb-3 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-person-fill text-success"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                  />
                </div>

                <div className="mb-3 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-envelope-fill text-success"></i>
                  </span>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                  />
                </div>

                <div className="mb-3 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-telephone-fill text-success"></i>
                  </span>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit Phone"
                    maxLength="10"
                    required
                  />
                </div>

                <div className="mb-3 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock-fill text-success"></i>
                  </span>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password (min 6 chars)"
                    required
                  />
                </div>

                <div className="mb-4 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-person-badge-fill text-success"></i>
                  </span>
                  <select
                    className="form-select"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                  >
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                  </select>
                </div>

                <div className="d-flex mb-4">
                  <button
                    type="reset"
                    className="btn btn-outline-success w-50 rounded-0 rounded-start"
                    onClick={handleReset}
                    disabled={loading}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Reset
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success w-50 rounded-0 rounded-end"
                    disabled={loading}
                  >
                    {loading ? "Registering..." : "Register"}
                  </button>
                </div>

                <div className="d-flex justify-content-center">
                  <div className="d-flex w-75 border border-success rounded overflow-hidden">

                    <Link
                      to="/forget"
                      className="btn btn-outline-success w-50 rounded-0 border-end"
                    >
                      Forget
                    </Link>

                    <Link
                      to="/login"
                      className="btn btn-success w-50 rounded-0"
                    >
                      Login
                    </Link>

                  </div>
                </div>

              </form>
            </div>

          </div>
        </div>
      </section>
      <Footer />
    </>

  );
};

export default NewUser;