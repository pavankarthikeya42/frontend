import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [data, setData] = useState({
    users: 0,
    doctors: 0,
    treatments: 0,
    completed: 0,
    hospitals: 0
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const userRes = await axios.get("https://backend-yl1f.onrender.com/all", { headers });
      const treatRes = await axios.get("https://backend-yl1f.onrender.com/treatment");
      const appRes = await axios.get("https://backend-yl1f.onrender.com/appointment/all", { headers });
      const locRes = await axios.get("https://backend-yl1f.onrender.com/location");

      console.log("USERS:", userRes.data);
      console.log("APPOINTMENTS:", appRes.data);

      const users = userRes.data.length;
      const doctors = userRes.data.filter(u => u.type === "doctor").length;
      const completed = appRes.data.filter(a => a.status === "completed").length;

      setData({
        users,
        doctors,
        treatments: treatRes.data.length,
        completed,
        hospitals: locRes.data.length
      });

    } catch (err) {
      console.error("DASHBOARD ERROR:", err.response?.data || err.message);
    }
  };

  return (
    <div className="container-fluid">
      <h4 className="mb-4 text-success">
        <i className="bi bi-speedometer2 me-2"></i>
        Admin Dashboard
      </h4>

      <div className="row">

        <Card title="Users" value={data.users} icon="bi-people" color="primary" />
        <Card title="Doctors" value={data.doctors} icon="bi-person-badge" color="warning" />
        <Card title="Treatments" value={data.treatments} icon="bi-capsule" color="success" />
        <Card title="Completed Patients" value={data.completed} icon="bi-heart-pulse" color="danger" />
        <Card title="Hospitals" value={data.hospitals} icon="bi-hospital" color="dark" />

      </div>
    </div>
  );
};

const Card = ({ title, value, icon, color }) => (
  <div className="col-lg-3 col-md-6 mb-3">
    <div className={`card text-center shadow-sm border-${color}`}>
      <div className="card-body">
        <i className={`bi ${icon} fs-1 text-${color}`}></i>
        <h6 className="mt-2">{title}</h6>
        <h3>{value}</h3>
      </div>
    </div>
  </div>
);

export default AdminDashboard;