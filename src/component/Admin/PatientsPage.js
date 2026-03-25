import React, { useEffect, useState } from "react";
import axios from "axios";

const PatientsPage = () => {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [prescription, setPrescription] = useState("");

  const [showEdit, setShowEdit] = useState(false);
  const [editData, setEditData] = useState({
    patientName: "",
    treatment: "",
    status: "pending",
    date: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get(
        "https://backend-yl1f.onrender.com/appointment",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const ongoing = res.data.filter(
        (item) => item.status === "pending"
      );

      setData(ongoing);

    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
  };

  const openEdit = (item) => {
    setSelectedId(item._id);

    setEditData({
      patientName: item.patientName,
      treatment: item.treatment,
      status: item.status,
      date: item.date ? item.date.substring(0, 10) : ""
    });

    setShowEdit(true);
  };

  const updatePatient = async () => {
    try {
      await axios.put(
        `https://backend-yl1f.onrender.com/appointment/${selectedId}`,
        editData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Updated ✅");
      setShowEdit(false);
      fetchPatients();

    } catch (err) {
      console.error(err);
    }
  };

  const markCompleted = async (id) => {
    await axios.put(
      `https://backend-yl1f.onrender.com/appointment/${id}`,
      { status: "completed" },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPatients();
  };

  const markRejected = async (id) => {
    await axios.put(
      `https://backend-yl1f.onrender.com/appointment/${id}`,
      { status: "rejected" },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchPatients();
  };

  const openPrescription = (item) => {
    setSelectedId(item._id);
    setPrescription(item.prescription || ""); 
    setShowModal(true);
  };

  const savePrescription = async () => {
    await axios.put(
      `https://backend-yl1f.onrender.com/appointment/${selectedId}`,
      { prescription },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("Prescription saved ✅");

    setShowModal(false);
    setPrescription("");
    fetchPatients();
  };

  return (
    <div className="container">

      <h4 className="text-success mb-4">
        Ongoing Patients
      </h4>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Treatment</th>
            <th>Date</th>
            <th>Actions</th>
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
                  <button
                    className="btn btn-sm btn-primary me-1"
                    onClick={() => openEdit(item)}
                  >
                    ✏️
                  </button>

                  <button
                    className="btn btn-sm btn-success me-1"
                    onClick={() => markCompleted(item._id)}
                  >
                    ✔
                  </button>

                  <button
                    className="btn btn-sm btn-danger me-1"
                    onClick={() => markRejected(item._id)}
                  >
                    ✖
                  </button>

                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => openPrescription(item)}
                  >
                    💊
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No ongoing patients
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showEdit && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Edit Patient</h5>
                <button className="btn-close" onClick={() => setShowEdit(false)}></button>
              </div>

              <div className="modal-body">

                <input
                  className="form-control mb-2"
                  value={editData.patientName}
                  onChange={(e) =>
                    setEditData({ ...editData, patientName: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  value={editData.treatment}
                  onChange={(e) =>
                    setEditData({ ...editData, treatment: e.target.value })
                  }
                />

                <input
                  type="date"
                  className="form-control mb-2"
                  value={editData.date}
                  onChange={(e) =>
                    setEditData({ ...editData, date: e.target.value })
                  }
                />

                <select
                  className="form-select"
                  value={editData.status}
                  onChange={(e) =>
                    setEditData({ ...editData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>

              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowEdit(false)}>
                  Cancel
                </button>

                <button className="btn btn-success" onClick={updatePatient}>
                  Update
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Prescription</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <div className="modal-body">

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Enter prescription..."
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                />

                {prescription && (
                  <small className="text-success">
                    Existing prescription loaded ✔
                  </small>
                )}

              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>

                <button className="btn btn-success" onClick={savePrescription}>
                  Save
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PatientsPage;