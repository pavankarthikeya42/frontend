import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import Header from './Header';
import Footer from './Footer';

const Login = () => {
  const navigate = useNavigate();

  const initialState = {
    email: "",
    password: ""
  };

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://backend-yl1f.onrender.com/login",
        formData
      );

      if (res.status === 200 && res.data.user) {
        const user = res.data.user;
        const token = res.data.token;

        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);

        if (user.type === "doctor") {
          navigate("/doctor");
        } else if (user.type === "admin") {
          navigate("/admin");
        } else {
          navigate("/patient");
        }
      } else {
        alert("Invalid login ❌");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed ❌");
    }
  };

  const handleReset = () => {
    setFormData({
      email: "",
      password: ""
    });
  };

  return (
    <>
      <Header />
      <section className="d-flex align-items-center justify-content-center vh-100 bg-light">
        <div className="container">
          <div className="row shadow rounded overflow-hidden">

            <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-white">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9vAuLGXnmzBSNFd4ljG_XEqNTvtSzHke4vQ&s"
                alt="medical"
                className="img-fluid p-4"
              />
            </div>

            <div className="col-md-6 bg-white p-5">
              <h3 className="text-center mb-4 text-success fw-bold">
                <i className="bi bi-person-circle me-2"></i>
                Login
              </h3>

              <form onSubmit={handleSubmit}>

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

                <div className="mb-4 input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock-fill text-success"></i>
                  </span>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                  />
                </div>

                <div className="d-flex mb-4">
                  <button
                    type="button"
                    className="btn btn-outline-success w-50 rounded-0 rounded-start"
                    onClick={handleReset}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Reset
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success w-50 rounded-0 rounded-end"
                  >
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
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
                      to="/newuser"
                      className="btn btn-success w-50 rounded-0"
                    >
                      New User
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

export default Login;