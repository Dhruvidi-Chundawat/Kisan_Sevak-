

import React, { useState } from "react";
import "../styles/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  const [language, setLanguage] = useState("English");

  return (
    <nav className="navbar">
      <div className="logo">किसान पोर्टल</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><a href="#about">About</a></li>
        <li><a href="#help">Help</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
      <select
        className="language-dropdown"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option>English</option>
        <option>Hindi</option>
      </select>
    </nav>
  );
}

export default Navbar;
