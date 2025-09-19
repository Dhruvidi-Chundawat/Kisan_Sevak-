import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    loginSuccess: "Login successful! Redirecting to dashboard...",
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
    loginSuccess: "सफलतापूर्वक लॉगिन! डैशबोर्ड पर रीडायरेक्ट कर रहे हैं...",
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
  
  const navigate = useNavigate();
  const text = labels[lang];

  const isValidIndianMobile = (phone) => {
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
    
    console.log("=== LOGIN FORM SUBMISSION ===");
    
    if (!validateForm()) {
      console.log("❌ Form validation failed");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    const loginData = {
      phone_number: phoneNumber.trim(),
      password: password.trim(),
    };

    console.log("📤 Sending login data:", loginData);

    try {
      const response = await axios.post("http://localhost:8000/login", loginData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 10000
      });

      console.log("✅ Login API Success:", response.data);
      
      // Handle successful login
      setMessage(text.loginSuccess);
      
      // Store the access token from API response
      if (response.data.access_token) {
        localStorage.setItem('authToken', response.data.access_token);
        localStorage.setItem('tokenType', response.data.token_type || 'bearer');
        console.log("🔐 Auth token stored:", response.data.access_token);
      }
      
      // Store user data
      const userData = response.data.user;
      const normalizedUserData = {
        ...userData,
        name: `${userData.first_name || ''} ${userData.middle_name || ''} ${userData.last_name || ''}`.trim() || 'User',
        email: userData.email || userData.phone_number || phoneNumber,
        phone_number: userData.phone_number || phoneNumber,
        first_name: userData.first_name || '',
        middle_name: userData.middle_name || '',
        last_name: userData.last_name || '',
        state: userData.state || '',
        district: userData.district || '',
        land_area: userData.land_area || '',
        id: userData.id || null
      };
      
      console.log("💾 Storing normalized user data:", normalizedUserData);
      localStorage.setItem('userData', JSON.stringify(normalizedUserData));

      // Clear form
      setPhoneNumber("");
      setPassword("");

      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        console.log("🚀 Redirecting to dashboard");
        navigate(`/dashboard?lang=${lang}`, { 
          state: { userData: normalizedUserData },
          replace: true 
        });
      }, 1500);
      
    } catch (err) {
      console.log("=== LOGIN ERROR DETAILS ===");
      console.error("❌ Full error:", err);
      console.error("❌ Error response:", err.response);
      
      if (err.response?.status === 401 || err.response?.status === 400) {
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
        setError("Cannot connect to server. Please check if the API server is running on localhost:8000");
      } else {
        setError(err.response?.data?.message || err.message || text.loginFailed);
      }
    } finally {
      setLoading(false);
    }
  };

  const testLoginAPI = async () => {
    const testData = {
      phone_number: "6333333333",
      password: "123456"
    };

    console.log("🧪 Testing login API with:", testData);
    
    try {
      const response = await axios.post("http://localhost:8000/login", testData, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      console.log("✅ Test Login Success:", response.data);
      alert("Test login API call successful!");
    } catch (error) {
      console.error("❌ Test Login Error:", error.response?.data);
      alert(`Test login failed: ${JSON.stringify(error.response?.data || error.message)}`);
    }
  };

  return (
    <div className="page-container">
      <div className="login-form-container">
        <form onSubmit={handleLogin} autoComplete="off">
          <h2>{text.heading}</h2>

          {message && (
            <div className="success-message">
              {message}
              <div className="redirect-indicator">
                <div className="spinner"></div>
              </div>
            </div>
          )}
          {error && <div className="error-message">{error}</div>}

          <button type="button" onClick={testLoginAPI} className="test-api-button">
            🧪 Test Login API
          </button>

          <label>{text.phoneNumber}:</label>
          <input
            type="text"
            name="phone_number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="6333333333"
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
            {loading ? (lang === 'en' ? 'Logging in...' : 'लॉगिन हो रहा है...') : text.loginBtn}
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
