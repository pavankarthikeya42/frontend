import React, { useEffect, useState } from "react";
import axios from "axios";

const SubTreatmentsPage = () => {
  const [subTreatments, setSubTreatments] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    treatment: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const sRes = await axios.get("https://backend-yl1f.onrender.com/sub-treatment");
      const tRes = await axios.get("https://backend-yl1f.onrender.com/treatment");

      setSubTreatments(sRes.data);
      setTreatments(tRes.data);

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
          `https://backend-yl1f.onrender.com/sub-treatment/${editId}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
      } else {
        await axios.post(
          "https://backend-yl1f.onrender.com/sub-treatment",
          formData,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
      }

      setFormData({ name: "", treatment: "" });
      setEditId(null);
      setShowModal(false);
      fetchData();

    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://backend-yl1f.onrender.com/sub-treatment/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      treatment: item.treatment?._id
    });

    setEditId(item._id);
    setShowModal(true);
  };

  return (
    <div className="container">

      <div className="d-flex justify-content-between mb-4">
        <h4 className="text-success">Sub Treatments</h4>

        <button
          className="btn btn-success"
          onClick={() => {
            setShowModal(true);
            setEditId(null);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Sub Treatment
        </button>
      </div>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Sub Treatment</th>
            <th>Treatment</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {subTreatments.length > 0 ? (
            subTreatments.map((s, i) => (
              <tr key={s._id}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.treatment?.name}</td>

                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(s)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(s._id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No sub treatments found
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
                  {editId ? "Edit Sub Treatment" : "Add Sub Treatment"}
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label>Sub Treatment Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label>Select Treatment</label>
                    <select
                      className="form-select"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select</option>
                      {treatments.map((t) => (
                        <option key={t._id} value={t._id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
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

export default SubTreatmentsPage;