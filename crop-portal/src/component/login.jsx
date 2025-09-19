import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./login.css";

const labels = {
  en: {
    heading: "Login",
    phoneNumber: "Phone Number",
    password: "Password",
    loginBtn: "Login",
    emptyPhoneNumber: "Please enter a valid Indian mobile number (10 digits starting with 6, 7, 8, or 9).",
    emptyPassword: "Please enter your password.",
    loginFailed: "Invalid phone number or password. Please try again.",
    loginSuccess: "Login successful! Welcome back.",
    newUserPrompt: "New User? ",
    registerHere: "Register Here",
  },
  hi: {
    heading: "लॉगिन",
    phoneNumber: "फोन नंबर",
    password: "पासवर्ड",
    loginBtn: "लॉगिन करें",
    emptyPhoneNumber: "कृपया वैध भारतीय मोबाइल नंबर दर्ज करें (6, 7, 8, या 9 से शुरू होने वाले 10 अंक)।",
    emptyPassword: "कृपया अपना पासवर्ड दर्ज करें।",
    loginFailed: "अमान्य फोन नंबर या पासवर्ड। कृपया पुनः प्रयास करें।",
    loginSuccess: "सफलतापूर्वक लॉगिन! वापसी में आपका स्वागत है।",
    newUserPrompt: "नया उपयोगकर्ता? ",
    registerHere: "यहाँ पंजीकरण करें",
  },
};

function Login({ lang = "en" }) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  
  const text = labels[lang];

  // Validate Indian mobile number format
  const isValidIndianMobile = (phone) => {
    // Indian mobile numbers: 10 digits starting with 6, 7, 8, or 9
    const indianMobileRegex = /^[6-9]\d{9}$/;
    return indianMobileRegex.test(phone);
  };

  const validateForm = () => {
    if (!phoneNumber || !isValidIndianMobile(phoneNumber)) {
      setError(text.emptyPhoneNumber);
      return false;
    }
    if (!password || password.trim() === "") {
      setError(text.emptyPassword);
      return false;
    }
    setError("");
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    // Prepare data for API
    const loginData = {
      phone_number: phoneNumber.trim(),
      password: password.trim(),
    };

    console.log("Sending login data:", loginData);

    try {
      const response = await axios.post("http://localhost:8000/login", loginData, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000
      });

      console.log("✅ Login Success:", response.data);
      
      // Handle successful login
      setMessage(text.loginSuccess);
      
      // Store user data/token if provided by API
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      if (response.data.user) {
        localStorage.setItem('userData', JSON.stringify(response.data.user));
      }

      // Clear form
      setPhoneNumber("");
      setPassword("");

      // Redirect to dashboard or home page after successful login
      // You can add navigation logic here
      // Example: navigate('/dashboard');
      
    } catch (err) {
      console.error("❌ Login Error:", err.response?.data);
      
      if (err.response?.status === 401) {
        setError("Invalid phone number or password. Please check your credentials.");
      } else if (err.response?.status === 422) {
        const errorDetails = err.response.data;
        let errorMsg = "Validation failed: ";
        
        if (errorDetails.detail) {
          if (Array.isArray(errorDetails.detail)) {
            errorMsg += errorDetails.detail.map(detail => 
              `${detail.loc ? detail.loc.join('.') : 'field'}: ${detail.msg}`
            ).join(', ');
          } else {
            errorMsg += JSON.stringify(errorDetails.detail);
          }
        } else {
          errorMsg += JSON.stringify(errorDetails);
        }
        setError(errorMsg);
      } else if (err.code === 'ECONNREFUSED') {
        setError("Cannot connect to server. Please check if the API server is running.");
      } else {
        setError(err.response?.data?.message || err.message || text.loginFailed);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="login-form-container">
        <form onSubmit={handleLogin} autoComplete="off">
          <h2>{text.heading}</h2>

          {message && <div className="success-message">{message}</div>}
          {error && <div className="error-message">{error}</div>}

          <label>{text.phoneNumber}:</label>
          <input
            type="text"
            name="phone_number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="9876543210"
            maxLength={10}
            pattern="[6-9]\d{9}"
            title="Enter a valid Indian mobile number starting with 6, 7, 8, or 9"
            required
          />
          <small style={{color: "#666", fontSize: "0.8em", display: "block", marginBottom: "15px"}}>
            Enter 10 digits starting with 6, 7, 8, or 9
          </small>

          <label>{text.password}:</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={text.password}
            required
          />
          <br />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : text.loginBtn}
          </button>

          <div style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
            {text.newUserPrompt}
            <Link to={`/register?lang=${lang}`} style={{ color: "#4caf50", textDecoration: "underline" }}>
              {text.registerHere}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
