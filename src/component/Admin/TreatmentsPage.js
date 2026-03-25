import React, { useEffect, useState } from "react";
import axios from "axios";

const TreatmentsPage = () => {
  const [treatments, setTreatments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    subTreatment: "",
    description: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTreatments();
  }, []);

  const fetchTreatments = async () => {
    try {
      const res = await axios.get("https://backend-yl1f.onrender.com/treatment");
      setTreatments(res.data);
    } catch (err) {
      console.error("FETCH ERROR:", err);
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
          `https://backend-yl1f.onrender.com/treatment/${editId}`,
          {
            name: formData.name,
            description: formData.description
          },
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
      } else {
        const tRes = await axios.post(
          "https://backend-yl1f.onrender.com/treatment",
          {
            name: formData.name,
            description: formData.description
          },
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        const treatmentId = tRes.data.data._id;

        if (formData.subTreatment) {
          await axios.post(
            "https://backend-yl1f.onrender.com/sub-treatment",
            {
              name: formData.subTreatment,
              treatment: treatmentId
            },
            {
              headers: { Authorization: `Bearer ${token}` }
            }
          );
        }
      }

      setFormData({ name: "", subTreatment: "", description: "" });
      setEditId(null);
      setShowModal(false);
      fetchTreatments();

    } catch (err) {
      console.error("SUBMIT ERROR:", err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      console.log("Deleting:", id);

      await axios.delete(
        `https://backend-yl1f.onrender.com/treatment/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Deleted successfully ✅");

      fetchTreatments();

    } catch (err) {
      console.error("DELETE ERROR:", err.response?.data || err.message);
      alert("Delete failed ❌");
    }
  };

  const handleEdit = (t) => {
    setFormData({
      name: t.name,
      subTreatment: "",
      description: t.description
    });

    setEditId(t._id);
    setShowModal(true);
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-4">
        <h4 className="text-success">
          <i className="bi bi-capsule me-2"></i>
          Treatments
        </h4>

        <button
          className="btn btn-success"
          onClick={() => {
            setShowModal(true);
            setEditId(null);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Treatment
        </button>
      </div>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Description</th>
            <th width="120">Actions</th>
          </tr>
        </thead>

        <tbody>
          {treatments.length > 0 ? (
            treatments.map((t, i) => (
              <tr key={t._id}>
                <td>{i + 1}</td>
                <td>{t.name}</td>
                <td>{t.description}</td>

                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(t)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(t._id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No treatments found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="modal d-block">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">
                  {editId ? "Edit Treatment" : "Add Treatment"}
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label> Treatment Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {!editId && (
                    <div className="mb-3">
                      <label> Sub Treatment</label>
                      <input
                        type="text"
                        className="form-control"
                        name="subTreatment"
                        value={formData.subTreatment}
                        onChange={handleChange}
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label>Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                    ></textarea>
                  </div>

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

export default TreatmentsPage;