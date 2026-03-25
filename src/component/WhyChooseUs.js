import React from "react";
import HospitalPartners from "./HospitalPartners";

const WhyChooseUs = () => {
    return (
        <>
            <section className="py-5 bg-light">
                <div className="container">

                    <div className="text-center mb-5">
                        <h2>
                            <i className="bi bi-shield-check text-success"></i> Why Choose Us
                        </h2>
                        <p className="text-muted">
                            We provide trusted healthcare services with modern technology
                            and experienced professionals.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-3 d-flex">
                            <div className="card border-0 shadow-sm text-center p-4 h-100 w-100">
                                <i className="bi bi-person-badge text-success fs-1"></i>
                                <h5 className="mt-3">Expert Doctors</h5>
                                <p className="text-muted">
                                    Our experienced doctors provide the best medical care
                                    for every patient.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex">
                            <div className="card border-0 shadow-sm text-center p-4 h-100 w-100">

                                <i className="bi bi-activity text-success fs-1"></i>

                                <h5 className="mt-3">Advanced Diagnostics</h5>

                                <p className="text-muted">
                                    Modern diagnostic equipment ensures accurate
                                    health reports.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex">
                            <div className="card border-0 shadow-sm text-center p-4 h-100 w-100">

                                <i className="bi bi-calendar-check text-success fs-1"></i>

                                <h5 className="mt-3">Easy Appointment</h5>

                                <p className="text-muted">
                                    Book appointments quickly with our simple
                                    online system.
                                </p>

                            </div>
                        </div>
                        <div className="col-md-3 d-flex">
                            <div className="card border-0 shadow-sm text-center p-4 h-100 w-100">

                                <i className="bi bi-heart-pulse text-success fs-1"></i>

                                <h5 className="mt-3">Trusted Care</h5>

                                <p className="text-muted">
                                    Thousands of patients trust MediCheck
                                    for quality healthcare services.
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <HospitalPartners />
        </>
    );
};

export default WhyChooseUs;