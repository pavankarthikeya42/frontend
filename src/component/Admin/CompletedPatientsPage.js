import React, { useEffect, useState } from "react";
import axios from "axios";

const CompletedPatientsPage = () => {
  const [data, setData] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://backend-yl1f.onrender.com/appointment", 
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const completed = res.data.filter(
        (item) => item.status === "completed"
      );

      setData(completed);

    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
  };

  const moveToProgress = async (id) => {
    try {
      await axios.put(
        `https://backend-yl1f.onrender.com/appointment/${id}`,
        { status: "pending" }, 
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      fetchData();

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">

      <h4 className="text-success mb-4">
        <i className="bi bi-check-circle me-2"></i>
        Completed Patients
      </h4>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Treatment</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th> 
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((item, i) => (
              <tr key={item._id}>
                <td>{i + 1}</td>
                <td>{item.patientName}</td>
                <td>{item.doctor?.name}</td>
                <td>{item.treatment}</td>

                <td>
                  {item.date
                    ? new Date(item.date).toLocaleDateString()
                    : "Not set"}
                </td>

                <td>
                  <span className="badge bg-success">
                    Completed
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => moveToProgress(item._id)}
                  >
                    ↩ Move to Progress
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                No completed patients found
              </td>
            </tr>
          )}
        </tbody>
      </table>

    </div>
  );
};

export default CompletedPatientsPage;