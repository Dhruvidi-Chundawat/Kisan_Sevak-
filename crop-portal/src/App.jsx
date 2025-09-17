import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Personalised from "./pages/Personalised";

function App() {
  const [farmerName, setFarmerName] = useState("");

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setFarmerName={setFarmerName} />} />
        <Route
          path="/personalised"
          element={<Personalised farmerName={farmerName} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
