import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrashAlt, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:8080/api/employees');
      setEmployees(response.data);
    } catch (err) {
      console.error('Error fetching employees:', err);
      setError('Failed to load employees. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    setDeletingId(id);
    setError(null);

    try {
      await axios.delete(`http://localhost:8080/api/employees/${id}`);
      setEmployees(prev => prev.filter(emp => emp.id !== id));
    } catch (err) {
      console.error('Error deleting employee:', err);
      setError('Failed to delete employee.');
      await fetchEmployees(); // Refresh to ensure sync
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (id) => {
    navigate(`/update/${id}`);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  if (loading) {
    return <div className="text-center py-4">Loading employees...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        {error}
        <button className="btn btn-sm btn-secondary ms-3" onClick={fetchEmployees}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <table className="table table-bordered text-center">
      <thead className="table-dark">
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Photo</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp, idx) => (
          <tr key={emp.id || `row-${idx}`}>
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.salary?.toLocaleString()}</td>
            <td>
              {emp.photo ? (
                <img
                  src={`data:image/jpeg;base64,${emp.photo}`}
                  alt="Employee"
                  style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                />
              ) : (
                <span>No Image</span>
              )}
            </td>
            <td>
              <button
                className="btn btn-sm btn-primary me-2"
                onClick={() => handleEdit(emp.id)}
              >
                <FaEdit />
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(emp.id)}
                disabled={deletingId === emp.id}
              >
                {deletingId === emp.id ? 'Deleting...' : <FaTrashAlt />}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeList;
