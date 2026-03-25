import React, { useEffect, useState } from "react";
import axios from "axios";

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [showAddDoctor, setShowAddDoctor] = useState(false);

  const [doctorForm, setDoctorForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "" 
  });

  const [formData, setFormData] = useState({
    patientName: "",
    treatment: "",
    status: "pending"
  });

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const headers = { Authorization: `Bearer ${token}` };

      const userRes = await axios.get("https://backend-yl1f.onrender.com/all", { headers });
      const appRes = await axios.get("https://backend-yl1f.onrender.com/appointment/all", { headers });

      const doctorsOnly = userRes.data.filter((u) => u.type === "doctor");

      setDoctors(doctorsOnly);
      setAppointments(appRes.data);

    } catch (err) {
      console.error("FETCH ERROR:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const getPatientsByDoctor = (doctorId) => {
    return appointments.filter(
      (a) => a.doctor?._id?.toString() === doctorId.toString()
    );
  };

  const handleAddDoctor = async () => {
    try {
      await axios.post(
        "https://backend-yl1f.onrender.com/register",
        {
          ...doctorForm,
          type: "doctor"
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert(
        doctorForm.password
          ? "Doctor added ✅"
          : "Doctor added (default password: 123456) ✅"
      );

      setShowAddDoctor(false);
      setDoctorForm({
        name: "",
        email: "",
        phone: "",
        password: ""
      });

      fetchData();

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed ❌");
    }
  };

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Delete doctor?")) return;

    try {
      await axios.delete(`https://backend-yl1f.onrender.com/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchData();

    } catch (err) {
      console.error("DELETE ERROR:", err.response?.data || err.message);
    }
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setFormData({
      patientName: p.patientName,
      treatment: p.treatment,
      status: p.status
    });
    setShowModal(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `https://backend-yl1f.onrender.com/appointment/${editId}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Updated ✅");
      setShowModal(false);
      fetchData();

    } catch (err) {
      console.error("UPDATE ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Update failed ❌");
    }
  };

  const markCompleted = async (id) => {
    try {
      await axios.put(
        `https://backend-yl1f.onrender.com/appointment/${id}`,
        { status: "completed" },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const markRejected = async (id) => {
    try {
      await axios.put(
        `https://backend-yl1f.onrender.com/appointment/${id}`,
        { status: "rejected" },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between mb-3">
        <h4 className="text-success">Doctors & Patients</h4>

        <button
          className="btn btn-success"
          onClick={() => setShowAddDoctor(true)}
        >
          ➕ Add Doctor
        </button>
      </div>

      <div className="row">
        {doctors.map((doc) => {
          const patients = getPatientsByDoctor(doc._id);

          return (
            <div key={doc._id} className="col-lg-6 mb-3">
              <div className="card shadow-sm">

                <div className="card-header bg-warning d-flex justify-content-between">
                  <span>
                    {doc.name}
                    <span className="badge bg-dark ms-2">{patients.length}</span>
                  </span>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteDoctor(doc._id)}
                  >
                    🗑
                  </button>
                </div>

                <div className="card-body">
                  {patients.length > 0 ? (
                    <table className="table table-sm">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Treatment</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>

                      <tbody>
                        {patients.map((p) => (
                          <tr key={p._id}>
                            <td>{p.patientName}</td>
                            <td>{p.treatment}</td>

                            <td>
                              <span className={`badge ${
                                p.status === "completed"
                                  ? "bg-success"
                                  : p.status === "rejected"
                                  ? "bg-danger"
                                  : p.status === "approved"
                                  ? "bg-primary"
                                  : "bg-warning"
                              }`}>
                                {p.status}
                              </span>
                            </td>

                            <td>
                              <button
                                className="btn btn-sm btn-primary me-1"
                                onClick={() => handleEdit(p)}
                              >
                                ✏️
                              </button>

                              {p.status !== "completed" && (
                                <>
                                  <button
                                    className="btn btn-sm btn-success me-1"
                                    onClick={() => markCompleted(p._id)}
                                  >
                                    ✔
                                  </button>

                                  <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => markRejected(p._id)}
                                  >
                                    ✖
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  ) : (
                    <p>No patients</p>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Edit Patient</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  value={formData.patientName}
                  onChange={(e) =>
                    setFormData({ ...formData, patientName: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  value={formData.treatment}
                  onChange={(e) =>
                    setFormData({ ...formData, treatment: e.target.value })
                  }
                />

                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>

                <button className="btn btn-success" onClick={handleUpdate}>
                  Update
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {showAddDoctor && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>Add Doctor</h5>
                <button className="btn-close" onClick={() => setShowAddDoctor(false)}></button>
              </div>

              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Name"
                  value={doctorForm.name}
                  onChange={(e) =>
                    setDoctorForm({ ...doctorForm, name: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  placeholder="Email"
                  value={doctorForm.email}
                  onChange={(e) =>
                    setDoctorForm({ ...doctorForm, email: e.target.value })
                  }
                />

                <input
                  className="form-control mb-2"
                  placeholder="Phone"
                  value={doctorForm.phone}
                  onChange={(e) =>
                    setDoctorForm({ ...doctorForm, phone: e.target.value })
                  }
                />

                <input
                  className="form-control"
                  placeholder="Password (optional)"
                  value={doctorForm.password}
                  onChange={(e) =>
                    setDoctorForm({ ...doctorForm, password: e.target.value })
                  }
                />
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAddDoctor(false)}>
                  Cancel
                </button>

                <button className="btn btn-success" onClick={handleAddDoctor}>
                  Add Doctor
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DoctorsPage;