import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Register from "./component/register.jsx";
import Login from "./component/login.jsx";

const navLabels = {
  en: {
    home: "Home",
    login: "Login",
    register: "Register",
    about: "About",
    languageLabel: "Language"
  },
  hi: {
    home: "होम",
    login: "लॉगिन",
    register: "रजिस्टर",
    about: "अबाउट",
    languageLabel: "भाषा"
  }
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const urlParams = new URLSearchParams(location.search);
  const initialLang = urlParams.get("lang") || "en";

  const [language, setLanguage] = useState(initialLang);

  useEffect(() => {
    navigate(`${location.pathname}?lang=${language}`, { replace: true });
  }, [language, navigate, location.pathname]);

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  const labels = navLabels[language];

  return (
    <>
      <nav
        style={{
          padding: "12px 30px",
          background: "#233e84",
          color: "white",
          fontFamily: "Arial, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <div>
          <Link to="/" style={{ color: "white", fontWeight: "600", textDecoration: "none", marginRight: "15px" }}>
            {labels.home}
          </Link>
          <Link to="/login" style={{ color: "white", fontWeight: "600", textDecoration: "none", marginRight: "15px" }}>
            {labels.login}
          </Link>
          <Link to="/register" style={{ color: "white", fontWeight: "600", textDecoration: "none", marginRight: "15px" }}>
            {labels.register}
          </Link>
          <Link to="/about" style={{ color: "white", fontWeight: "600", textDecoration: "none" }}>
            {labels.about}
          </Link>
        </div>
        <div>
          <label htmlFor="language-select" style={{ marginRight: "8px", fontWeight: "600" }}>
            {labels.languageLabel} / भाषा:
          </label>
          <select
            id="language-select"
            value={language}
            onChange={handleLanguageChange}
            style={{ borderRadius: "6px", border: "none", padding: "4px 8px" }}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>
      </nav>

      
        <Routes>
  <Route path="/" element={<Home lang={language} />} />
  <Route path="/login" element={<Login lang={language} />} />
  <Route path="/register" element={<Register lang={language} />} />
  <Route path="/about" element={<About lang={language} />} />
</Routes>

      
    </>
  );
}

export default App;
