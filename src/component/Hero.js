import React from "react";
import { Link } from "react-router";
import Offers from "./Offers";
import Treatments from "./Treatments";
import HealthCare from "./HealthCare";
import Header from './Header';
import Footer from './Footer';

const Hero = () => {
  return (
    <>
      <Header />

      <section className="container-fluid px-0">
        <div
          id="heroCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://images.unsplash.com/photo-1584515933487-779824d29309"
                className="d-block w-100 hero-img"
                alt="Medical Checkup"
              />

              <div className="carousel-overlay"></div>

              <div className="carousel-caption">
                <h2>
                  <i className="bi bi-heart-pulse-fill text-success"></i>
                  {" "}Complete Health Checkup
                </h2>
                <p>Book your full body health checkup easily with MediCheck.</p>
                <Link to="/appointment" className="btn btn-success">
                  <i className="bi bi-calendar-check"></i> Book Appointment
                </Link>
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                className="d-block w-100 hero-img"
                alt="Doctors"
              />
              <div className="carousel-overlay"></div>
              <div className="carousel-caption">
                <h2>
                  <i className="bi bi-hospital text-success"></i>
                  {" "}Expert Doctors
                </h2>
                <p>Consult experienced doctors for the best treatment.</p>

                <Link to="/treatment" className="btn btn-success">
                  <i className="bi bi-person"></i> View Doctors
                </Link>
              </div>
            </div>
            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b"
                className="d-block w-100 hero-img"
                alt="Diagnostics"
              />
              <div className="carousel-overlay"></div>
              <div className="carousel-caption">
                <h2>
                  <i className="bi bi-activity text-success"></i>
                  {" "}Advanced Diagnostics
                </h2>

                <p>Modern technology for accurate health screening.</p>

                <Link to="/offers" className="btn btn-success">
                  <i className="bi bi-search-heart"></i> Learn More
                </Link>
              </div>
            </div>

          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </section>
      <Offers />
      <Treatments />
      <HealthCare />
      <Footer />
    </>
  );
};

export default Hero;