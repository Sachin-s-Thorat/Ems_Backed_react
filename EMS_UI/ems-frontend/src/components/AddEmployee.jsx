import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaSave, FaTimes } from 'react-icons/fa';

function AddEmployee() {
  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    salary: "",
    photo: null
  });

  

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handlePhotoChange = (e) => {
    setEmployee({ ...employee, photo: e.target.files[0] });
  };

  const saveEmployee = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", employee.name);
    formData.append("department", employee.department);
    formData.append("salary", employee.salary);
    formData.append("photo", employee.photo);

    await axios.post("http://localhost:8080/api/employees", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    navigate("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="card shadow p-4" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-center mb-4 text-primary">Add Employee</h2>
        <form onSubmit={saveEmployee}>
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={employee.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Department</label>
            <input
              type="text"
              name="department"
              className="form-control"
              value={employee.department}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Salary</label>
            <input
              type="number"
              name="salary"
              className="form-control"
              value={employee.salary}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label>Select Photo</label>
            <input
              type="file"
              name="photo"
              className="form-control"
              onChange={handlePhotoChange}
              accept="image/*"
            />
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-success">
              <FaSave className="mb-1" /> Save
            </button>
            <Link to="/" className="btn btn-danger">
              <FaTimes className="mb-1" /> Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
