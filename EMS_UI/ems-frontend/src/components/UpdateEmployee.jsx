import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const UpdateEmployee = () => {
  const { id } = useParams(); // get employee id from URL
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: '',
    department: '',
    salary: '',
    photo: null,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/employees/${id}`);
        const { name, department, salary, photo } = res.data;
        setEmployee({ name, department, salary, photo: null });
        if (photo) {
          setPreviewImage(`data:image/jpeg;base64,${photo}`);
        }
      } catch (err) {
        setError('Failed to fetch employee.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setEmployee((prev) => ({ ...prev, photo: file }));

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const formData = new FormData();
    formData.append('name', employee.name);
    formData.append('department', employee.department);
    formData.append('salary', employee.salary);
    if (employee.photo) {
      formData.append('photo', employee.photo);
    }

    try {
      await axios.put(`http://localhost:8080/api/employees/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Employee updated successfully!');
      navigate('/');
    } catch (err) {
      console.error('Update failed:', err);
      setError('Failed to update employee.');
    }
  };

  if (loading) return <div className="text-center py-4">Loading...</div>;

  return (
    <div className="container">
      <h3 className="text-center mb-4">Update Employee</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Department</label>
          <input
            type="text"
            name="department"
            value={employee.department}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Photo (optional)</label>
          <input type="file" name="photo" onChange={handlePhotoChange} className="form-control" />
          {previewImage && (
            <img
              src={previewImage}
              alt="Preview"
              className="mt-3"
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
          )}
        </div>

        <button type="submit" className="btn btn-success">
          Update Employee
        </button>
      </form>
    </div>
  );
};

export default UpdateEmployee;
