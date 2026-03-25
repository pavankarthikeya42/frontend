import React from 'react'

const Treatments = () => {
    return (
        <div>
            <section className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-5">
                        <i className="bi bi-hospital text-success"></i> Treatments
                    </h2>
                    <div className="row text-center g-4">
                        <div className="col-md-3">
                            <div className="card shadow-sm p-4">
                                <i className="bi bi-heart-pulse text-success fs-1"></i>
                                <h5 className="mt-3">Full Body Checkup</h5>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card shadow-sm p-4">
                                <i className="bi bi-droplet text-success fs-1"></i>
                                <h5 className="mt-3">Blood Test</h5>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card shadow-sm p-4">
                                <i className="bi bi-heart text-success fs-1"></i>
                                <h5 className="mt-3">Heart Screening</h5>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="card shadow-sm p-4">
                                <i className="bi bi-activity text-success fs-1"></i>
                                <h5 className="mt-3">Diabetes Test</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Treatments
