import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'; // ✅ Correct path

function Header() {
  return (
    <nav className="navbar navbar-expand-lg px-4">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img src={logo} alt="Pawn Galaxy" style={{ height: '50px', marginRight: '10px' }} />
        <span>Pawn Galaxy</span>
      </Link>
      <div className="collapse navbar-collapse justify-content-end">
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/auction">Auctions</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/login">Login</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
