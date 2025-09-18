import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';

function Navbar({ labels, language, onLanguageChange }) {
  const location = useLocation();
  const [active, setActive] = useState(location.pathname);

  const navLinksLeft = [
    { to: '/', label: labels.home },
    { to: '/about', label: labels.about },
    { to: '/faq', label: labels.faq },
    { to: '/guideline', label: labels.guideline },
  ];

  const navLinksRight = [
    { to: '/login', label: labels.login },
  ];

  const handleClick = (to) => {
    setActive(to);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        {navLinksLeft.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`nav-link ${active === to ? 'active' : ''}`}
            onClick={() => handleClick(to)}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="navbar-right">
        <label htmlFor="language-select" className="lang-label">
          {labels.languageLabel} / भाषा:
        </label>
        <select
          id="language-select"
          className="lang-select"
          value={language}
          onChange={onLanguageChange}
          aria-label="Select Language"
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>

        {navLinksRight.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`nav-link right-link ${active === to ? 'active' : ''}`}
            onClick={() => handleClick(to)}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
