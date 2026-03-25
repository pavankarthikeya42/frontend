import React from "react";
import { useNavigate } from "react-router";
import Header from './Header';
import Footer from './Footer';

const Offer = () => {

  const navigate = useNavigate();

  const bookNow = () => {
    navigate("/appointment");
  };

  return (
    <>
      <Header />
      <div className="container my-5">
        <div className="text-center mb-5">
          <h2 className="text-success fw-bold">
            <i className="bi bi-gift-fill me-2"></i>
            Special Medical Offers
          </h2>
          <p className="text-muted">
            Discover exclusive healthcare offers and save on consultations,
            diagnostics and treatments.
          </p>
        </div>
        <div className="card border-0 shadow-lg p-4 mb-5 bg-light">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h4 className="text-success fw-bold">
                Free Consultation Week
              </h4>
              <p className="text-muted">
                Get a free consultation with top specialists for a limited time.
              </p>
              <button className="btn btn-success" onClick={bookNow}>
                Book Appointment
              </button>
            </div>

            <div className="col-md-4 text-center">
              <i className="bi bi-hospital text-success fs-1"></i>
            </div>
          </div>
        </div>
        <h4 className="text-success mb-4">Health Checkup Offers</h4>
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="offer-card card border-0 shadow-sm p-3 h-100">
              <span className="badge bg-danger position-absolute top-0 end-0 m-3">
                30% OFF
              </span>
              <div className="text-center">
                <i className="bi bi-activity text-success fs-1"></i>
                <h5 className="mt-3">Full Body Checkup</h5>
                <p className="text-muted">
                  Complete health screening with lab tests.
                </p>
                <button className="btn btn-success btn-sm" onClick={bookNow}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="offer-card card border-0 shadow-sm p-3 h-100">
              <span className="badge bg-danger position-absolute top-0 end-0 m-3">
                25% OFF
              </span>
              <div className="text-center">
                <i className="bi bi-heart-fill text-success fs-1"></i>
                <h5 className="mt-3">Heart Checkup</h5>
                <p className="text-muted">
                  ECG and cardiologist consultation package.
                </p>
                <button className="btn btn-success btn-sm" onClick={bookNow}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="offer-card card border-0 shadow-sm p-3 h-100">
              <span className="badge bg-danger position-absolute top-0 end-0 m-3">
                20% OFF
              </span>
              <div className="text-center">
                <i className="bi bi-droplet-fill text-success fs-1"></i>
                <h5 className="mt-3">Blood Test Package</h5>
                <p className="text-muted">
                  Comprehensive blood screening tests.
                </p>
                <button className="btn btn-success btn-sm" onClick={bookNow}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
        <h4 className="text-success mb-4">Specialist Consultation</h4>
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="offer-card card border-0 shadow-sm p-3 h-100">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                40% OFF
              </span>
              <div className="text-center">
                <i className="bi bi-bandaid-fill text-success fs-1"></i>
                <h5 className="mt-3">Orthopedic Consultation</h5>
                <p className="text-muted">
                  Bone and joint specialist consultation.
                </p>
                <button className="btn btn-success btn-sm" onClick={bookNow}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="offer-card card border-0 shadow-sm p-3 h-100">
              <span className="badge bg-warning text-dark position-absolute top-0 end-0 m-3">
                35% OFF
              </span>
              <div className="text-center">
                <i className="bi bi-tooth-fill text-success fs-1"></i>
                <h5 className="mt-3">Dental Consultation</h5>
                <p className="text-muted">
                  Professional dental checkup.
                </p>
                <button className="btn btn-success btn-sm" onClick={bookNow}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-5 mb-4">
          <h3 className="text-success fw-bold">
            Why Choose Us
          </h3>
          <p className="text-muted">
            Our healthcare partners include top hospitals and specialists
            ensuring safe and affordable treatment.
          </p>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <i className="bi bi-heart-pulse-fill fs-1 text-success"></i>
                  <h5 className="mt-3">Heart Health</h5>
                  <p>Premium Cardiology Package</p>
                </div>
                <div className="flip-card-back">
                  <h5>30% OFF</h5>
                  <p>Complete heart screening with specialist consultation.</p>
                  <button className="btn btn-light btn-sm" onClick={bookNow}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <i className="bi bi-activity fs-1 text-success"></i>
                  <h5 className="mt-3">Full Body Check</h5>
                  <p>Complete Screening</p>
                </div>
                <div className="flip-card-back">
                  <h5>25% OFF</h5>
                  <p>Advanced diagnostics and health evaluation.</p>
                  <button className="btn btn-light btn-sm" onClick={bookNow}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <i className="bi bi-capsule-pill fs-1 text-success"></i>
                  <h5 className="mt-3">General Health</h5>
                  <p>Preventive Package</p>
                </div>
                <div className="flip-card-back">
                  <h5>20% OFF</h5>
                  <p>Preventive healthcare tests for early detection.</p>
                  <button className="btn btn-light btn-sm" onClick={bookNow}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Offer;