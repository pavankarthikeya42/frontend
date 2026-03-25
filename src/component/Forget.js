import React, { useState } from "react";
import { Link } from "react-router";
import Header from './Header';
import Footer from './Footer';

const Forget = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
  };

  const handleClear = () => {
    setEmail("");
  };

  return (
    <>
      <Header />
      <section className="login-section d-flex align-items-center justify-content-center">
        <div className="container">
          <div className="row login-card shadow">
            <div className="col-md-6 d-flex align-items-center justify-content-center p-4">
              <img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600"
                alt="forget"
                className="img-fluid login-image"
              />
            </div>
            <div className="col-md-6 p-5">
              <h3 className="text-center mb-4 text-success fw-bold">
                <i className="bi bi-key-fill me-2"></i>
                Forgot Password
              </h3>

              <p className="text-center text-muted mb-4">
                Enter your email to receive a reset link
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope-fill text-success"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="login-btn-group mb-3">
                  <button
                    type="button"
                    className="btn-reset"
                    onClick={handleClear}
                  >
                    Clear
                  </button>

                  <button type="submit" className="btn-login">
                    Send Link
                  </button>
                </div>
                <p className="text-center mt-3">
                  Remember password?{" "}
                  <Link to="/login" className="text-success fw-bold text-decoration-none">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>

  );
};

export default Forget;