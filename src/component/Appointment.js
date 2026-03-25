import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from './Header';
import Footer from './Footer';

const Appointment = () => {
  const [formData, setFormData] = useState({
    treatment: "",
    subTreatment: "",
    location: "",
    doctor: "",
    patientName: "",
    patientNumber: "",
    email: "",
    password: "",
    message: ""
  });

  const [treatments, setTreatments] = useState([]);
  const [subTreatments, setSubTreatments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tRes, sRes, lRes, dRes] = await Promise.all([
        axios.get("https://backend-yl1f.onrender.com/treatment"),
        axios.get("https://backend-yl1f.onrender.com/sub-treatment"),
        axios.get("https://backend-yl1f.onrender.com/location"),
        axios.get("https://backend-yl1f.onrender.com/doctors")
      ]);

      setTreatments(tRes.data);
      setSubTreatments(sRes.data);
      setLocations(lRes.data);
      setDoctors(dRes.data);

    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://backend-yl1f.onrender.com/register", {
        name: formData.patientName,
        email: formData.email,
        phone: formData.patientNumber,
        password: formData.password,
        type: "patient"
      });

      await axios.post("https://backend-yl1f.onrender.com/appointment", {
        treatment: formData.treatment,
        subTreatment: formData.subTreatment,
        location: formData.location,
        doctor: formData.doctor,
        patientName: formData.patientName,
        patientNumber: formData.patientNumber,
        message: formData.message,
        status: "pending"
      });

      alert("Account created + Appointment booked ✅");

      setFormData({
        treatment: "",
        subTreatment: "",
        location: "",
        doctor: "",
        patientName: "",
        patientNumber: "",
        email: "",
        password: "",
        message: ""
      });

    } catch (err) {
      console.error(err.response?.data || err.message);

      if (err.response?.data?.message === "User already exists") {
        alert("User already exists → Booking appointment only");

        await axios.post("https://backend-yl1f.onrender.com/appointment", {
          ...formData,
          status: "pending"
        });

      } else {
        alert("Error ❌");
      }
    }
  };

  return (
    <>
      <Header />
      <div className="container my-5">

        <h2 className="text-center text-success fw-bold mb-5">
          Book Appointment
        </h2>

        <div className="row g-4">

          <div className="col-lg-5">
            <div className="card shadow p-4">
              <h4 className="text-success text-center mb-3">Our Benefits</h4>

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
                    <div className="border p-3 rounded">
                      <p className="mb-0">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card shadow p-4">

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      className="form-control"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Treatment</option>
                      {treatments.map(t => (
                        <option key={t._id}>{t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="subTreatment"
                      value={formData.subTreatment}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Sub Treatment</option>
                      {subTreatments.map(s => (
                        <option key={s._id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Doctor</option>
                      {doctors.map(d => (
                        <option key={d._id} value={d._id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <select
                      className="form-select"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                    >
                      <option value="">Location</option>
                      {locations.map(l => (
                        <option key={l._id}>{l.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <input
                      className="form-control"
                      name="patientName"
                      placeholder="Full Name"
                      value={formData.patientName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      className="form-control"
                      name="patientNumber"
                      placeholder="Phone"
                      value={formData.patientNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      className="form-control"
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                <button className="btn btn-success w-100 mt-4">
                  Register & Book Appointment
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>

  );
};

export default Appointment;