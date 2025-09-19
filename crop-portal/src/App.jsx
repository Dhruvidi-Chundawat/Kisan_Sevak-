import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './component/navbar';
import Home from './pages/home';
import Login from './component/login';
import Register from './component/register';
import Guidelines from './pages/guideline';
import About from './pages/about';
import FAQ from './pages/faq';
import Dashboard from './pages/dashboard'; // Add this import
import './App.css';

// Custom hook to get URL parameters
function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function App() {
  const query = useQuery();
  const navigate = useNavigate();
  const location = useLocation();
  const [lang, setLang] = useState('en');

  // Set language from URL parameter or default to 'en'
  useEffect(() => {
    const urlLang = query.get('lang');
    if (urlLang && (urlLang === 'en' || urlLang === 'hi')) {
      setLang(urlLang);
    }
  }, [query]);

  // Toggle language function
  const toggleLanguage = () => {
    const newLang = lang === 'en' ? 'hi' : 'en';
    setLang(newLang);
    
    // Update URL with new language parameter
    const currentPath = location.pathname;
    const newUrl = `${currentPath}?lang=${newLang}`;
    
    navigate(`${currentPath}?lang=${newLang}`, { replace: true });
  };

  // Check if we're on dashboard page to hide navbar
  const isDashboard = location.pathname === '/dashboard';

  return (
    <div className="App">
      {!isDashboard && <Navbar lang={lang} toggleLanguage={toggleLanguage} />}
      <main className={isDashboard ? "" : "main-content"}>
        <div className={isDashboard ? "" : "page-wrapper"}>
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/faq" element={<FAQ lang={lang} />} />
            <Route path="/login" element={<Login lang={lang} />} />
            <Route path="/register" element={<Register lang={lang} />} />
            <Route path="/guidelines" element={<Guidelines lang={lang} />} />
            <Route path="/dashboard" element={<Dashboard lang={lang} />} />
            <Route path="*" element={<NotFound lang={lang} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

// 404 Not Found Component
function NotFound({ lang }) {
  const texts = {
    en: {
      title: "Page Not Found",
      message: "The page you're looking for doesn't exist.",
      backButton: "Go Back Home"
    },
    hi: {
      title: "पेज नहीं मिला",
      message: "जो पेज आप खोज रहे हैं वह मौजूद नहीं है।",
      backButton: "होम पर वापस जाएं"
    }
  };

  const t = texts[lang];

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">{t.title}</h2>
        <p className="not-found-message">{t.message}</p>
        <a href={`/?lang=${lang}`} className="not-found-button">
          {t.backButton}
        </a>
      </div>
    </div>
  );
}

export default App;
