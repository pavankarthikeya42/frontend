import React from "react";
import CountUp from "react-countup";

function Experience() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <h2 className="text-center mb-5">
          <i className="bi bi-award text-success"></i> Our Experience
        </h2>

        <div className="row text-center">

          <div className="col-md-3">
            <i className="bi bi-calendar-check text-success fs-1"></i>
            <h2 className="mt-2">
              <CountUp end={10} duration={3} />+
            </h2>
            <p>Years Experience</p>
          </div>

          <div className="col-md-3">
            <i className="bi bi-people text-success fs-1"></i>
            <h2 className="mt-2">
              <CountUp end={5000} duration={3} />+
            </h2>
            <p>Patients Treated</p>
          </div>

          <div className="col-md-3">
            <i className="bi bi-person-badge text-success fs-1"></i>
            <h2 className="mt-2">
              <CountUp end={50} duration={3} />+
            </h2>
            <p>Expert Doctors</p>
          </div>

          <div className="col-md-3">
            <i className="bi bi-hospital text-success fs-1"></i>
            <h2 className="mt-2">
              <CountUp end={20} duration={3} />+
            </h2>
            <p>Medical Services</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;