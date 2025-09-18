import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./component/navbar.jsx"; // Adjust path as per your project
import Home from "./pages/home.jsx";
import About from "./pages/about.jsx";
import Register from "./component/register.jsx";
import Login from "./component/login.jsx";
import Guideline from "./pages/guideline.jsx";
import FAQ from "./pages/faq.jsx";

const navLabels = {
  en: {
    home: "Home",
    about: "About",
    faq: "FAQ",
    guideline: "Guidelines",
    login: "Login",
    register: "Register",
    languageLabel: "Language",
  },
  hi: {
    home: "होम",
    about: "अबाउट",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    guideline: "निर्देश",
    login: "लॉगिन",
    register: "रजिस्टर",
    languageLabel: "भाषा",
  },
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract lang from URL or default to 'en'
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
      <Navbar labels={labels} language={language} onLanguageChange={handleLanguageChange} />

      <Routes>
        <Route path="/" element={<Home lang={language} />} />
        <Route path="/about" element={<About lang={language} />} />
        <Route path="/faq" element={<FAQ lang={language} />} />
        <Route path="/guideline" element={<Guideline lang={language} />} />
        <Route path="/login" element={<Login lang={language} />} />
        <Route path="/register" element={<Register lang={language} />} />
      </Routes>
    </>
  );
}

export default App;
