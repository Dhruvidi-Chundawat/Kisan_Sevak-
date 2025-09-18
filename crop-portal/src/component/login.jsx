import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

const labels = {
  en: {
    heading: "Login",
    username: "Username",
    contact: "Contact Number",
    otpSend: "Send OTP",
    otpVerify: "OTP Verification",
    enterOtp: "Enter OTP",
    loginBtn: "Login",
    invalidContact: "Please enter a valid 10-digit contact number.",
    emptyUsername: "Please enter a username.",
    loginSuccess: "Login successful!",
    invalidOtp: "Invalid OTP. Please try again.",
    newUserPrompt: "New User? ",
    registerHere: "Register Here",
  },
  hi: {
    heading: "लॉगिन",
    username: "यूजर नाम",
    contact: "संपर्क नंबर",
    otpSend: "OTP भेजें",
    otpVerify: "OTP सत्यापन",
    enterOtp: "OTP दर्ज करें",
    loginBtn: "लॉगिन करें",
    invalidContact: "कृपया 10 अंकों वाला मान्य संपर्क नंबर दर्ज करें।",
    emptyUsername: "कृपया उपयोगकर्ता नाम दर्ज करें।",
    loginSuccess: "सफलतापूर्वक लॉगिन किया गया!",
    invalidOtp: "अमान्य OTP। कृपया पुनः प्रयास करें।",
    newUserPrompt: "नया उपयोगकर्ता? ",
    registerHere: "यहाँ पंजीकरण करें",
  },
};

function Login({ lang = "en" }) {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({ username: "", contact: "" });
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const text = labels[lang];

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const sendOtp = () => {
    if (userData.contact.length !== 10 || !/^\d{10}$/.test(userData.contact)) {
      alert(text.invalidContact);
      return;
    }
    if (userData.username.trim() === "") {
      alert(text.emptyUsername);
      return;
    }
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    alert(`OTP sent to ${userData.contact}: ${newOtp} (Simulation)`);
    setStep(2);
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      alert(text.loginSuccess);
    } else {
      alert(text.invalidOtp);
    }
  };

  return (
    <div className="page-container">
      <div className="login-form-container">
        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendOtp();
            }}
            autoComplete="off"
          >
            <h2>{text.heading}</h2>

            <label>{text.username}:</label>
            <input
              type="text"
              name="username"
              value={userData.username}
              onChange={handleChange}
              placeholder={text.username}
              required
            />
            <br />

            <label>{text.contact}:</label>
            <input
              type="text"
              name="contact"
              value={userData.contact}
              onChange={handleChange}
              placeholder={text.contact}
              maxLength={10}
              pattern="\d{10}"
              title="Please enter exactly 10 digits"
              required
            />
            <br />

            <button type="submit">{text.otpSend}</button>

            <div style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
              {text.newUserPrompt}
              <Link to={`/register?lang=${lang}`} style={{ color: "#4caf50", textDecoration: "underline" }}>
                {text.registerHere}
              </Link>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={verifyOtp}>
            <h2>{text.otpVerify}</h2>
            <label>{text.enterOtp}:</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder={text.enterOtp}
              required
            />
            <br />

            <button type="submit">{text.loginBtn}</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
