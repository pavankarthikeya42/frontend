import React from 'react'

const Offers = () => {
    return (
        <div>
            <section className="offers-section py-4">
                <div className="container">
                    <h3 className="text-center mb-4">
                        <i className="bi bi-tag-fill text-success"></i> Special Health Offers
                    </h3>
                    <div className="offers-wrapper">
                        <div className="offers-track">
                            <div className="offer-card">
                                <i className="bi bi-heart-pulse text-success"></i> Full Body Checkup - 30% Off
                            </div>
                            <div className="offer-card">
                                <i className="bi bi-droplet text-success"></i> Blood Test Package - ₹999
                            </div>
                            <div className="offer-card">
                                <i className="bi bi-heart text-success"></i> Heart Screening - 20% Off
                            </div>
                            <div className="offer-card">
                                <i className="bi bi-activity text-success"></i> Diabetes Test Package - ₹799
                            </div>
                            <div className="offer-card">
                                <i className="bi bi-hospital text-success"></i> Free Doctor Consultation
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Offers
