import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-dark text-light border-top">
      <div className="container py-4">
        <div className="row">
          <div className="col-md-3">
            <h4>
              <i className="bi bi-info-circle text-success"></i> About Us
            </h4>
            <p className="text-light">
              MediCheck is a trusted healthcare platform that provides easy
              medical checkups, appointment booking, and reliable health
              services for patients.
            </p>
          </div>
          <div className="col-md-3">
            <h4>
              <i className="bi bi-hospital text-success"></i> Treatments
            </h4>
            <ul className="list-unstyled">
              <li>
                <Link className="text-light text-decoration-none" to="/treatment">
                  <i className="bi bi-heart-pulse text-success"></i> General Health Checkup
                </Link>
              </li>
              <li>
                <Link className="text-light text-decoration-none" to="/treatment">
                  <i className="bi bi-droplet text-success"></i> Blood Test & Diagnostics
                </Link>
              </li>
              <li>
                <Link className="text-light text-decoration-none" to="/treatment">
                  <i className="bi bi-heart text-success"></i> Heart Health Screening
                </Link>
              </li>
              <li>
                <Link className="text-light text-decoration-none" to="/treatment">
                  <i className="bi bi-activity text-success"></i> Diabetes Checkup
                </Link>
              </li>
              <li>
                <Link className="text-light text-decoration-none" to="/treatment">
                  <i className="bi bi-clipboard2-pulse text-success"></i> Full Body Health Package
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h4>
              <i className="bi bi-geo-alt text-success"></i> Address
            </h4>
            <p className="text-light">
              MediCheck Healthcare Center <br />
              Hyderabad, Telangana <br />
              India
            </p>
          </div>
          <div className="col-md-3">
            <h4>
              <i className="bi bi-envelope text-success"></i> Contact Us
            </h4>

            <p className="text-light">
              <i className="bi bi-envelope-fill text-success"></i> support@medicheck.com
            </p>

            <p className="text-light">
              <i className="bi bi-telephone-fill text-success"></i> +91 9876543210
            </p>
          </div>

        </div>


        <div className="row border-top pt-3 mt-3">

          <div className="col-md-6">
            <p className="mb-0">
              <i className="bi bi-c-circle text-success"></i> 2026 Copyright
            </p>
          </div>

          <div className="col-md-6 text-end">
            <strong>
              <i className="bi bi-heart-pulse-fill text-success"></i> MediCheck
            </strong>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;