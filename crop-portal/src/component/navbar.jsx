import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ lang, toggleLanguage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsLanguageDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const leftNavItems = {
    en: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Guidelines', path: '/guidelines' },
    ],
    hi: [
      { name: 'होम', path: '/' },
      { name: 'हमारे बारे में', path: '/about' },
      { name: 'सवाल जवाब', path: '/faq' },
      { name: 'दिशानिर्देश', path: '/guidelines' },
    ]
  };

  const rightNavItems = {
    en: [
      { name: 'Login', path: '/login' },
    ],
    hi: [
      { name: 'लॉगिन', path: '/login' },
    ]
  };

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' }
  ];

  const currentLanguage = languages.find(l => l.code === lang);

  const handleLanguageChange = (langCode) => {
    if (langCode !== lang) {
      toggleLanguage();
    }
    setIsLanguageDropdownOpen(false);
  };

  return (
    <nav 
      className="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.95) 0%, rgba(76, 175, 80, 0.95) 100%)',
        backdropFilter: 'blur(15px)',
        zIndex: 99999,
        padding: '0.8rem 0',
        boxShadow: '0 4px 25px rgba(46, 125, 50, 0.3)',
        height: '80px',
        display: 'block',
        visibility: 'visible'
      }}
    >
      <div 
        className="navbar-container"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '100%'
        }}
      >
        {/* Left side - Navigation links */}
        <ul 
          className={`navbar-nav-left ${isMenuOpen ? 'active' : ''}`}
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: '1.5rem',
            alignItems: 'center',
            margin: 0,
            padding: 0
          }}
        >
          {leftNavItems[lang].map((item, index) => (
            <li key={index} style={{ position: 'relative' }}>
              <Link 
                to={`${item.path}?lang=${lang}`}
                className={location.pathname === item.path ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: '500',
                  padding: '0.7rem 1.2rem',
                  borderRadius: '25px',
                  transition: 'all 0.3s ease',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side - Language dropdown and Login */}
        <div 
          className="navbar-right"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}
        >
          {/* Language Dropdown */}
          <div 
            className="language-dropdown"
            style={{ position: 'relative' }}
            ref={dropdownRef}
          >
            <button 
              onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
              className="language-toggle-dropdown"
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                color: 'white',
                padding: '0.6rem 1.2rem',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.9rem',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                minWidth: '120px',
                justifyContent: 'space-between'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{currentLanguage.flag}</span>
                <span>{currentLanguage.name}</span>
              </span>
              <span 
                style={{ 
                  fontSize: '0.7rem',
                  transition: 'transform 0.3s ease',
                  transform: isLanguageDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              >
                ▼
              </span>
            </button>

            {/* Dropdown Menu */}
            {isLanguageDropdownOpen && (
              <div 
                className="language-dropdown-menu"
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '0.5rem',
                  background: 'white',
                  borderRadius: '15px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  overflow: 'hidden',
                  minWidth: '150px',
                  zIndex: 1000,
                  animation: 'dropdownSlideIn 0.2s ease'
                }}
              >
                {languages.map((language) => (
                  <button
                    key={language.code}
                    onClick={() => handleLanguageChange(language.code)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      border: 'none',
                      background: lang === language.code ? '#f0f8f0' : 'white',
                      color: lang === language.code ? '#2e7d32' : '#333',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontWeight: lang === language.code ? '600' : '500'
                    }}
                    onMouseEnter={(e) => {
                      if (lang !== language.code) {
                        e.target.style.background = '#f8f9fa';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = lang === language.code ? '#f0f8f0' : 'white';
                    }}
                  >
                    <span>{language.flag}</span>
                    <span>{language.name}</span>
                    {lang === language.code && (
                      <span style={{ marginLeft: 'auto', color: '#4caf50' }}>✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Login Link */}
          {rightNavItems[lang].map((item, index) => (
            <Link 
              key={index}
              to={`${item.path}?lang=${lang}`}
              className={location.pathname === item.path ? 'active' : ''}
              style={{
                color: 'white',
                textDecoration: 'none',
                fontWeight: '600',
                padding: '0.7rem 1.5rem',
                borderRadius: '25px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                transition: 'all 0.3s ease',
                display: 'block'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`navbar-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: 'none',
            flexDirection: 'column',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            padding: '8px',
            borderRadius: '8px'
          }}
        >
          <span style={{ 
            width: '25px', 
            height: '3px', 
            backgroundColor: 'white', 
            margin: '3px 0', 
            borderRadius: '2px',
            transition: 'all 0.3s ease'
          }}></span>
          <span style={{ 
            width: '25px', 
            height: '3px', 
            backgroundColor: 'white', 
            margin: '3px 0', 
            borderRadius: '2px',
            transition: 'all 0.3s ease'
          }}></span>
          <span style={{ 
            width: '25px', 
            height: '3px', 
            backgroundColor: 'white', 
            margin: '3px 0', 
            borderRadius: '2px',
            transition: 'all 0.3s ease'
          }}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}
        style={{
          position: 'fixed',
          top: '80px',
          left: isMenuOpen ? '0' : '-100%',
          width: '100%',
          background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.98) 0%, rgba(76, 175, 80, 0.98) 100%)',
          padding: '2rem 0',
          transition: 'left 0.3s ease',
          boxShadow: '0 10px 30px rgba(46, 125, 50, 0.3)',
          zIndex: 99998
        }}
      >
        <div style={{ padding: '0 20px' }}>
          {/* Mobile Left Navigation */}
          <div style={{ marginBottom: '2rem' }}>
            {leftNavItems[lang].map((item, index) => (
              <Link 
                key={index}
                to={`${item.path}?lang=${lang}`}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: 'block',
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: '500',
                  padding: '1rem',
                  borderRadius: '10px',
                  margin: '0.5rem 0',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Right Navigation */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1rem',
            alignItems: 'center'
          }}>
            {/* Mobile Language Selector */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => {
                    handleLanguageChange(language.code);
                    setIsMenuOpen(false);
                  }}
                  style={{
                    background: lang === language.code ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.2)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    color: 'white',
                    padding: '0.8rem 1.5rem',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>{language.flag}</span>
                  <span>{language.name}</span>
                </button>
              ))}
            </div>

            {rightNavItems[lang].map((item, index) => (
              <Link 
                key={index}
                to={`${item.path}?lang=${lang}`}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: '600',
                  padding: '0.8rem 2rem',
                  borderRadius: '25px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  display: 'block',
                  textAlign: 'center'
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
