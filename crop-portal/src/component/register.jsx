import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir"
];

const labels = {
  en: {
    heading: "Register",
    firstName: "First Name",
    lastName: "Last Name", 
    phoneNumber: "Phone Number",
    password: "Password",
    confirmPassword: "Confirm Password",
    state: "State",
    district: "District",
    landArea: "Land Area (in acres)",
    registerBtn: "Register",
    emptyFirstName: "Please enter your first name.",
    emptyLastName: "Please enter your last name.",
    emptyPhoneNumber: "Please enter a valid Indian mobile number (10 digits starting with 6, 7, 8, or 9).",
    emptyPassword: "Please enter a password (minimum 6 characters).",
    emptyConfirmPassword: "Please confirm your password.",
    passwordMismatch: "Passwords do not match.",
    emptyState: "Please select your state.",
    emptyDistrict: "Please enter your district.",
    emptyLandArea: "Please enter your land area.",
    successMessage: "Registration successful! Redirecting to login...",
    errorMessage: "Registration failed. Please try again.",
    alreadyLogin: "Already have an account? ",
    loginHere: "Login Here",
    selectState: "Select your state",
    phoneHelper: "Enter 10 digits starting with 6, 7, 8, or 9"
  },
  hi: {
    heading: "पंजीकरण",
    firstName: "पहला नाम",
    lastName: "अंतिम नाम",
    phoneNumber: "फोन नंबर", 
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    state: "राज्य",
    district: "जिला",
    landArea: "भूमि क्षेत्रफल (एकड़ में)",
    registerBtn: "पंजीकरण करें",
    emptyFirstName: "कृपया अपना पहला नाम दर्ज करें।",
    emptyLastName: "कृपया अपना अंतिम नाम दर्ज करें।",
    emptyPhoneNumber: "कृपया वैध भारतीय मोबाइल नंबर दर्ज करें (6, 7, 8, या 9 से शुरू होने वाले 10 अंक)।",
    emptyPassword: "कृपया पासवर्ड दर्ज करें (कम से कम 6 अक्षर)।",
    emptyConfirmPassword: "कृपया अपने पासवर्ड की पुष्टि करें।",
    passwordMismatch: "पासवर्ड मेल नहीं खाते।",
    emptyState: "कृपया अपना राज्य चुनें।",
    emptyDistrict: "कृपया अपना जिला दर्ज करें।",
    emptyLandArea: "कृपया अपना भूमि क्षेत्रफल दर्ज करें।",
    successMessage: "पंजीकरण सफल हुआ! लॉगिन पर रीडायरेक्ट कर रहे हैं...",
    errorMessage: "पंजीकरण विफल रहा। कृपया पुनः प्रयास करें।",
    alreadyLogin: "पहले से खाता है? ",
    loginHere: "यहाँ लॉगिन करें",
    selectState: "अपना राज्य चुनें",
    phoneHelper: "6, 7, 8, या 9 से शुरू होने वाले 10 अंक दर्ज करें"
  },
};

function Register({ lang = "en" }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    password: "",
    confirmPassword: "",
    state: "",
    district: "",
    land_area: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [passwordsMatch, setPasswordsMatch] = useState(true);

  // Add useNavigate hook for redirection
  const navigate = useNavigate();
  const text = labels[lang];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));

    // Check password match in real-time
    if (name === 'confirmPassword' || name === 'password') {
      if (name === 'confirmPassword') {
        setPasswordsMatch(value === formData.password);
      } else {
        setPasswordsMatch(formData.confirmPassword === value);
      }
    }
  };

  // Validate Indian mobile number format
  const isValidIndianMobile = (phone) => {
    // Indian mobile numbers: 10 digits starting with 6, 7, 8, or 9
    const indianMobileRegex = /^[6-9]\d{9}$/;
    return indianMobileRegex.test(phone);
  };

  const validateForm = () => {
    if (!formData.first_name || formData.first_name.trim() === "") {
      setError(text.emptyFirstName);
      return false;
    }
    if (!formData.last_name || formData.last_name.trim() === "") {
      setError(text.emptyLastName);
      return false;
    }
    if (!formData.phone_number || !isValidIndianMobile(formData.phone_number)) {
      setError(text.emptyPhoneNumber);
      return false;
    }
    if (!formData.password || formData.password.trim().length < 6) {
      setError(text.emptyPassword);
      return false;
    }
    if (!formData.confirmPassword || formData.confirmPassword.trim() === "") {
      setError(text.emptyConfirmPassword);
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError(text.passwordMismatch);
      return false;
    }
    if (!formData.state || formData.state.trim() === "") {
      setError(text.emptyState);
      return false;
    }
    if (!formData.district || formData.district.trim() === "") {
      setError(text.emptyDistrict);
      return false;
    }
    if (!formData.land_area || formData.land_area.trim() === "" || isNaN(parseFloat(formData.land_area))) {
      setError("Please enter a valid land area in numbers.");
      return false;
    }
    
    setError("");
    return true;
  };

  // Test function to check API with known good data
  const testAPI = async () => {
    const testData = {
      first_name: "John",
      last_name: "Doe",
      phone_number: "9876543210",
      password: "test123456",
      state: "Gujarat",
      district: "Ahmedabad", 
      land_area: "5.5"
    };

    console.log("Testing API with:", testData);
    
    try {
      const response = await axios.post("http://localhost:8000/signup", testData, {
        headers: {
          'Content-Type': 'application/json',
        }
      });
      console.log("Test API Success:", response.data);
      alert("Test API call successful!");
    } catch (error) {
      console.error("Test API Error:", error.response?.data);
      alert(`Test API failed: ${JSON.stringify(error.response?.data)}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log("=== FORM SUBMISSION DEBUG ===");
    console.log("Raw form data:", formData);
    
    if (!validateForm()) {
      console.log("❌ Validation failed");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    // Prepare data exactly as API expects (excluding confirmPassword)
    const apiData = {
      first_name: formData.first_name.trim(),
      last_name: formData.last_name.trim(),
      phone_number: formData.phone_number.trim(),
      password: formData.password.trim(),
      state: formData.state.trim(),
      district: formData.district.trim(),
      land_area: formData.land_area.toString().trim()
    };

    console.log("📤 Sending to API:", apiData);
    console.log("📤 JSON stringified:", JSON.stringify(apiData));

    try {
      const response = await axios.post("http://localhost:8000/signup", apiData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 15000
      });
      
      console.log("✅ API Success:", response.data);
      console.log("✅ Status:", response.status);
      
      // Show success message
      setMessage(text.successMessage);
      
      // Clear form data
      setFormData({
        first_name: "",
        last_name: "",
        phone_number: "",
        password: "",
        confirmPassword: "",
        state: "",
        district: "",
        land_area: "",
      });
      setPasswordsMatch(true);
      
      // Redirect to login page after 2 seconds
      setTimeout(() => {
        navigate(`/login?lang=${lang}`);
      }, 2000);
      
    } catch (err) {
      console.log("=== ERROR DETAILS ===");
      console.error("❌ Full error:", err);
      console.error("❌ Error response:", err.response);
      console.error("❌ Error status:", err.response?.status);
      console.error("❌ Error data:", err.response?.data);
      
      if (err.response?.status === 422) {
        const errorDetails = err.response.data;
        console.error("🔍 422 Validation Details:", errorDetails);
        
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
        setError(err.response?.data?.message || err.message || text.errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page-container">
      <div className="register-form-container">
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
        
        {/* Add test button for debugging */}
        <button type="button" onClick={testAPI} className="test-api-button">
          🧪 Test API Connection
        </button>
        
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group">
            <label>{text.firstName}:</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder={text.firstName}
              required
            />
          </div>

          <div className="form-group">
            <label>{text.lastName}:</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder={text.lastName}
              required
            />
          </div>

          <div className="form-group">
            <label>{text.phoneNumber}:</label>
            <input
              type="text"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              placeholder="9876543210"
              maxLength={10}
              pattern="[6-9]\d{9}"
              title="Enter a valid Indian mobile number starting with 6, 7, 8, or 9"
              required
            />
            <div className="phone-helper">
              {text.phoneHelper}
            </div>
          </div>

          <div className="form-group">
            <label>{text.password}:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={text.password}
              minLength={6}
              required
            />
          </div>

          <div className="form-group">
            <label>{text.confirmPassword}:</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder={text.confirmPassword}
              minLength={6}
              className={!passwordsMatch && formData.confirmPassword !== "" ? "password-mismatch" : ""}
              required
            />
            {!passwordsMatch && formData.confirmPassword !== "" && (
              <div className="password-error">
                {text.passwordMismatch}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>{text.state}:</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              className="state-select"
            >
              <option value="">{text.selectState}</option>
              {indianStates.map((state, index) => (
                <option key={index} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>{text.district}:</label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder={text.district}
              required
            />
          </div>

          <div className="form-group">
            <label>{text.landArea}:</label>
            <input
              type="number"
              step="0.1"
              min="0"
              name="land_area"
              value={formData.land_area}
              onChange={handleChange}
              placeholder="5.5"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading || !passwordsMatch}
            className={`submit-button ${!passwordsMatch ? 'disabled' : ''}`}
          >
            {loading ? "Registering..." : text.registerBtn}
          </button>
        </form>

        <div className="form-footer">
          {text.alreadyLogin}
          <Link to={`/login?lang=${lang}`}>
            {text.loginHere}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
