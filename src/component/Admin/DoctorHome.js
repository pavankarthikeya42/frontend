import React, { useEffect, useState } from "react";
import axios from "axios";

const DoctorHome = () => {
  const [data, setData] = useState({
    treatments: 0,
    patients: 0,
    ongoing: 0
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };

      const treatmentRes = await axios.get("https://backend-yl1f.onrender.com/treatment", { headers });
      const appointmentRes = await axios.get("https://backend-yl1f.onrender.com/appointment", { headers });

      const treatments = treatmentRes.data.length;

      const patientsSet = new Set(
        appointmentRes.data.map((a) => a.patient)
      );

      const ongoing = appointmentRes.data.filter(
        (a) => a.status === "pending"
      ).length;

      setData({
        treatments,
        patients: patientsSet.size,
        ongoing
      });

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      <h4 className="mb-4 text-success">Dashboard Overview</h4>

      <div className="row">

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <i className="bi bi-capsule-pill text-success fs-1 mb-2"></i>
            <h5>Total Treatments</h5>
            <h3 className="text-success">{data.treatments}</h3>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <i className="bi bi-people text-primary fs-1 mb-2"></i>
            <h5>Total Patients</h5>
            <h3 className="text-primary">{data.patients}</h3>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 text-center p-4">
            <i className="bi bi-heart-pulse text-danger fs-1 mb-2"></i>
            <h5>Ongoing Patients</h5>
            <h3 className="text-danger">{data.ongoing}</h3>
          </div>
        </div>

      </div>

    </div>
  );
};

export default DoctorHome;