import React, { useEffect, useState } from "react";
import axios from "axios";

const HospitalsPage = () => {
  const [hospitals, setHospitals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    address: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await axios.get("https://backend-yl1f.onrender.com/location");
      setHospitals(res.data);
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
      if (editId) {
        await axios.put(
          `https://backend-yl1f.onrender.com/location/${editId}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
      } else {
        await axios.post(
          "https://backend-yl1f.onrender.com/location",
          formData,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
      }

      setFormData({ name: "", address: "" });
      setEditId(null);
      setShowModal(false);
      fetchHospitals();

    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete hospital?")) return;

    try {
      await axios.delete(
        `https://backend-yl1f.onrender.com/location/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      fetchHospitals();

    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (h) => {
    setFormData({
      name: h.name,
      address: h.address
    });

    setEditId(h._id);
    setShowModal(true);
  };

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between mb-4">
        <h4 className="text-success">
          <i className="bi bi-hospital me-2"></i>
          Hospitals
        </h4>

        <button
          className="btn btn-success"
          onClick={() => {
            setShowModal(true);
            setEditId(null);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Hospital
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered shadow-sm">
          <thead className="table-success">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {hospitals.length > 0 ? (
              hospitals.map((h, i) => (
                <tr key={h._id}>
                  <td>{i + 1}</td>
                  <td>{h.name}</td>
                  <td>{h.address}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(h)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(h._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No hospitals found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5>{editId ? "Edit Hospital" : "Add Hospital"}</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Hospital Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    className="form-control"
                    placeholder="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  ></textarea>

                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn btn-success">
                    {editId ? "Update" : "Save"}
                  </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HospitalsPage;