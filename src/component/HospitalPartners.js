import React from "react";

const HospitalPartners = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2>
            <i className="bi bi-hospital text-success"></i> Our Hospital Collaborations
          </h2>
          <p className="text-muted">
            MediCheck collaborates with trusted hospitals to provide
            high-quality healthcare, modern diagnostics, and expert
            medical professionals for patients.
          </p>
        </div>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtDckiDV1BEWQwyVzRpNIzLCA2QYJecKz6JQ&s"
                alt="Apollo Hospital"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5>Apollo Hospital</h5>
                <p className="text-muted">
                  MediCheck partners with Apollo Hospitals to provide
                  advanced diagnostics, expert doctors, and reliable
                  healthcare services.
                </p>
              </div>

            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSerPYKLS31GoB0Qtl3OGKCb1RoFyy9_SS1A&s"
                alt="KIMS Hospital"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5>KIMS Hospital</h5>
                <p className="text-muted">
                  Through our collaboration with KIMS Hospitals,
                  MediCheck offers patients access to modern
                  healthcare facilities and specialized treatments.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDnNfGdoEKE3-mgFDbDN2CedSzj5RCo8ttUw&s"
                alt="Yashoda Hospital"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5>Yashoda Hospital</h5>
                <p className="text-muted">
                  MediCheck collaborates with Yashoda Hospitals to
                  deliver high-quality treatments and experienced
                  medical professionals.
                </p>
              </div>

            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGp57WRsG0CVYtr2NMJENWDoNM9Pk3H-5fEg&s"
                alt="Care Hospital"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5>Care Hospital</h5>
                <p className="text-muted">
                  Our partnership with Care Hospitals ensures patients
                  receive trusted treatment with modern healthcare
                  technology and expert doctors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HospitalPartners;