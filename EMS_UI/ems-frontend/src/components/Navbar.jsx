import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid">
        <span className="navbar-brand">EMS</span>
        <Link to="/add" className="btn btn-outline-light">Add Employee</Link>
      </div>
    </nav>
  );
}

export default Navbar;
