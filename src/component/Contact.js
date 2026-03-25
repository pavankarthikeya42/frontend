import React, { useState } from "react";
import { Link } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

const Contact = () => {

  const [rating, setRating] = useState(0);

  return (
    <>
      <Header />

      <div className="container my-5">

        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb bg-light p-3 rounded shadow-sm">

            <li className="breadcrumb-item">
              <Link to="/" className="text-success text-decoration-none">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>

            <li className="breadcrumb-item active fw-bold text-dark">
              <i className="bi bi-envelope me-1"></i> Contact Us
            </li>

          </ol>
        </nav>

        <h2 className="text-center fw-bold mb-5">
          <i className="bi bi-envelope-fill text-success me-2"></i>
          Contact Us
        </h2>

        <div className="row g-4">

          <div className="col-md-6 d-flex">
            <div className="card border-0 shadow-lg rounded-4 p-4 w-100">

              <h4 className="text-success mb-4">
                <i className="bi bi-chat-dots me-2"></i>Get In Touch
              </h4>

              <div className="d-flex mb-4">
                <i className="bi bi-geo-alt-fill text-success fs-3 me-3"></i>
                <div>
                  <h6 className="fw-bold">Address</h6>
                  <p className="mb-0">
                    Second Floor, Plot No.40 <br />
                    Vittal Rao Nagar, Madhapur <br />
                    Hyderabad, Telangana 500081
                  </p>
                </div>
              </div>

              <div className="d-flex mb-4">
                <i className="bi bi-telephone-fill text-success fs-3 me-3"></i>
                <div>
                  <h6 className="fw-bold">Reach Us</h6>
                  <p className="mb-0">084640 25086</p>
                </div>
              </div>

              <div className="d-flex">
                <i className="bi bi-clock-fill text-success fs-3 me-3"></i>
                <div>
                  <h6 className="fw-bold">Working Time</h6>
                  <p className="mb-0">24 / 7 Available</p>
                </div>
              </div>

            </div>
          </div>

          <div className="col-md-6 d-flex">
            <div className="card border-0 shadow-lg rounded-4 p-4 w-100">

              <h4 className="text-success mb-4">
                <i className="bi bi-send me-2"></i>Send Message
              </h4>

              <form>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Your Name"
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Your Email"
                />

                <input
                  type="tel"
                  className="form-control mb-3"
                  placeholder="Phone Number"
                />

                <button className="btn btn-success w-100">
                  <i className="bi bi-send-fill me-1"></i> Submit
                </button>
              </form>

            </div>
          </div>

        </div>

        <div className="row mt-5">
          <div className="col-md-8 mx-auto">
            <div className="card border-0 shadow-lg rounded-4 p-5 text-center">

              <h3 className="text-success mb-3">
                <i className="bi bi-star-fill me-2"></i>Your Experience
              </h3>

              <p className="mb-4">
                Rate your experience with us
              </p>

              <form>

                <div className="mb-4">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Your Name *"
                    required
                  />
                </div>

                <div className="border rounded-4 p-3 mb-4">
                  <p className="mb-2 fw-semibold text-success">
                    Select Rating
                  </p>

                  <div className="d-flex justify-content-center gap-3 fs-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        key={star}
                        className={`bi bi-star-fill ${star <= rating ? "text-warning" : "text-success"}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => setRating(star)}
                      ></i>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Tell us about your experience..."
                  ></textarea>
                </div>

                <button className="btn btn-success btn-lg w-100">
                  <i className="bi bi-check-circle me-1"></i> Submit Review
                </button>

              </form>

            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12">
            <div className="card border-0 shadow-lg rounded-4 p-3">

              <h4 className="text-success text-center mb-3">
                <i className="bi bi-geo-alt me-2"></i>Our Location
              </h4>

              <iframe
                src="https://maps.google.com/maps?q=Vittal%20Rao%20Nagar%20Madhapur%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="map"
                width="100%"
                height="280"
                style={{ borderRadius: "10px", border: "0" }}
              ></iframe>

            </div>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
};

export default Contact;