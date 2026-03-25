import React from "react";
import { Link } from "react-router";
import CountUp from "react-countup";
import Experience from "./Experience";
import WhyChooseUs from "./WhyChooseUs";

const HealthCare = () => {
  return (
    <>
      <section className="healthcare-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2>
                <i className="bi bi-heart-pulse text-success"></i> Health Care Products
              </h2>
              <p>
                MediCheck provides advanced healthcare products designed
                to improve diagnostics and patient monitoring.
              </p>
              <Link to="/products" className="btn btn-success">
                <i className="bi bi-cart"></i> View Products
              </Link>
            </div>
            <div className="col-md-6 image-layout">
              <div className="image-box image-one">

                <img
                  src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88"
                  alt="healthcare"
                />
                <div className="counter-badge">

                  <h4>
                    <CountUp end={5000} duration={3} />+
                  </h4>

                  <small>Trusted By</small>

                </div>
              </div>
              <div className="image-box image-two">

                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVtwqqlNL_Lu6pta_X3ScrXodTv2A985cuhw&s"
                  alt="doctor"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Experience />
      <WhyChooseUs/>
    </>
  );
};

export default HealthCare;