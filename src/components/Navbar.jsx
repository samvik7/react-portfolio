import React from 'react';
import { Link } from 'react-router-dom'; 
function Navbar() {
  return (
    <nav className="navbar bg-dark navbar-expand-lg fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand text-white ps-3" to="/">My Portfolio</Link>
        <div className="d-flex">
          <Link className="text-white nav-link" to="/">About Me</Link>
          <Link className="text-white nav-link ms-3" to="/projects">Projects</Link>
          <Link className="text-white nav-link ms-3" to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
