import React, { useEffect, useState } from "react";
import axios from "axios";

const LocationsPage = () => {
  const [locations, setLocations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    address: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await axios.get("https://backend-yl1f.onrender.com/location");
      setLocations(res.data);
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
      fetchLocations();

    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://backend-yl1f.onrender.com/location/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchLocations();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (loc) => {
    setFormData({
      name: loc.name,
      address: loc.address
    });

    setEditId(loc._id);
    setShowModal(true);
  };

  return (
    <div className="container">

      <div className="d-flex justify-content-between mb-4">
        <h4 className="text-success">Locations</h4>

        <button
          className="btn btn-success"
          onClick={() => {
            setShowModal(true);
            setEditId(null);
          }}
        >
          <i className="bi bi-plus-circle me-1"></i>
          Add Location
        </button>
      </div>

      <table className="table table-bordered shadow-sm">
        <thead className="table-success">
          <tr>
            <th>#</th>
            <th>Location</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {locations.length > 0 ? (
            locations.map((loc, i) => (
              <tr key={loc._id}>
                <td>{i + 1}</td>
                <td>{loc.name}</td>
                <td>{loc.address}</td>

                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(loc)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(loc._id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No locations found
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
                  {editId ? "Edit Location" : "Add Location"}
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">

                  <div className="mb-3">
                    <label>Location Name</label>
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
                    <label>Address</label>
                    <textarea
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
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

export default LocationsPage;