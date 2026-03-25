import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

const Treatment = () => {
  const [treatments, setTreatments] = useState([]);
  const [subTreatments, setSubTreatments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [locations, setLocations] = useState([]);

  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [selectedSub, setSelectedSub] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    location: "",
    message: ""
  });

  useEffect(() => {
    fetchTreatments();
    fetchLocations();
  }, []);

  const fetchTreatments = async () => {
    const res = await axios.get("https://backend-yl1f.onrender.com/treatment");
    setTreatments(res.data);
  };

  const fetchSubTreatments = async (id) => {
    const res = await axios.get("https://backend-yl1f.onrender.com/sub-treatment");
    setSubTreatments(res.data.filter(s => s.treatment?._id === id));
  };

  const fetchDoctors = async () => {
    const res = await axios.get("https://backend-yl1f.onrender.com/doctors");
    setDoctors(res.data);
  };

  const fetchLocations = async () => {
    const res = await axios.get("https://backend-yl1f.onrender.com/location");
    setLocations(res.data);
  };

  const selectTreatment = (t) => {
    setSelectedTreatment(t);
    setSelectedSub(null);
    setSelectedDoctor(null);
    fetchSubTreatments(t._id);
  };

  const selectSub = (s) => {
    setSelectedSub(s);
    fetchDoctors();
  };

  const selectDoctor = (d) => {
    setSelectedDoctor(d);
    setShowModal(true);
  };

  const handleBooking = async () => {
    try {
      if (!formData.name || !formData.email || !formData.phone || !formData.password) {
        return alert("All fields required ❌");
      }

      if (formData.password !== formData.confirmPassword) {
        return alert("Passwords do not match ❌");
      }

      if (!formData.location) {
        return alert("Select location ❌");
      }

      try {
        await axios.post("https://backend-yl1f.onrender.com/register", {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          type: "patient"
        });
      } catch (err) {
        if (err.response?.data?.message !== "User already exists") {
          throw err;
        }
      }

      await axios.post("https://backend-yl1f.onrender.com/appointment", {
        patientName: formData.name,
        patientNumber: formData.phone,
        location: formData.location,
        message: formData.message,
        treatment: selectedTreatment?.name,
        subTreatment: selectedSub?.name,
        doctor: selectedDoctor?._id,
        status: "pending"
      });

      alert("Account + Appointment Booked ✅");

      setShowModal(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        location: "",
        message: ""
      });

    } catch (err) {
      console.error(err);
      alert("Booking failed ❌");
    }
  };

  return (
    <>
      <Header />

      <div className="container my-5">

        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb bg-light p-3 rounded shadow-sm">

            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-success">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>

            <li className="breadcrumb-item">
              <Link to="/treatment" className="text-decoration-none text-success">
                <i className="bi bi-hospital me-1"></i> Treatment
              </Link>
            </li>

            <li className="breadcrumb-item active text-dark">
              <i className="bi bi-calendar-check me-1"></i> Book Appointment
            </li>

          </ol>
        </nav>

        <div className="row g-4">

          <div className="col-lg-5">
            <div className="card shadow p-4">
              <h4 className="text-success text-center mb-3">
                <i className="bi bi-stars me-2"></i>Our Benefits
              </h4>

              <div className="row">
                {[
                  "Expert Doctors",
                  "24/7 Support",
                  "Top Hospitals",
                  "Safe Treatment",
                  "Advanced Care",
                  "Affordable Cost"
                ].map((text, i) => (
                  <div className="col-6 text-center mb-3" key={i}>
                    <div className="border p-3 rounded h-100">
                      <i className="bi bi-check-circle text-success fs-4"></i>
                      <p className="mb-0 mt-2">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card shadow p-4">

              <h5 className="mb-3 text-success">
                <i className="bi bi-arrow-down-circle me-2"></i>
                Select Treatment → Sub → Doctor
              </h5>

              <div className="row g-3 mb-4">
                {treatments.map((t) => (
                  <div className="col-md-4 col-lg-3" key={t._id}>
                    <div
                      className={`card text-center shadow-sm h-100 ${selectedTreatment?._id === t._id ? "border-success bg-light" : ""}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => selectTreatment(t)}
                    >
                      <div className="card-body">
                        <i className="bi bi-capsule-pill fs-1 text-success"></i>
                        <h6 className="mt-2 fw-bold">{t.name}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTreatment && (
                <div className="row g-3 mb-4">
                  {subTreatments.map((s) => (
                    <div className="col-md-4" key={s._id}>
                      <div
                        className={`card text-center shadow-sm ${selectedSub?._id === s._id ? "border-primary bg-light" : ""}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => selectSub(s)}
                      >
                        <div className="card-body">
                          <i className="bi bi-heart-pulse fs-2 text-primary"></i>
                          <h6 className="mt-2">{s.name}</h6>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedSub && (
                <div className="row g-3">
                  {doctors.map((d) => (
                    <div className="col-md-6" key={d._id}>
                      <div className="card p-3 d-flex justify-content-between align-items-center shadow-sm flex-row">
                        <span>
                          <i className="bi bi-person-circle me-2 text-success"></i>
                          {d.name}
                        </span>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => selectDoctor(d)}
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>

        {showModal && (
          <div className="modal d-block">
            <div className="modal-dialog">
              <div className="modal-content">

                <div className="modal-header">
                  <h5>
                    <i className="bi bi-person-plus me-2"></i>Register & Book
                  </h5>
                  <button className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>

                <div className="modal-body">

                  <input className="form-control mb-2" placeholder="Full Name"
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />

                  <input className="form-control mb-2" placeholder="Email"
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />

                  <input className="form-control mb-2" placeholder="Phone"
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />

                  <input type="password" className="form-control mb-2" placeholder="Password"
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />

                  <input type="password" className="form-control mb-2" placeholder="Confirm Password"
                    onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />

                  <select className="form-select mb-2"
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                  >
                    <option value="">Select Location</option>
                    {locations.map(l => (
                      <option key={l._id}>{l.name}</option>
                    ))}
                  </select>

                  <textarea className="form-control"
                    placeholder="Message"
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  />

                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>

                  <button className="btn btn-success" onClick={handleBooking}>
                    Confirm Booking
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>

      <Footer />
    </>
  );
};

export default Treatment;