import React, { useState } from "react";
import './register.css';

const labels = {
  en: {
    heading: "Registration",
    firstName: "First Name",
    middleName: "Middle Name",
    lastName: "Last Name",
    contact: "Contact Number",
    area: "Area of Land (in hectares)",
    selectState: "Select State",
    district: "District",
    submit: "Submit",
    password: "Password",
    confirmPassword: "Confirm Password",
    placeholder: {
      firstName: "First Name",
      middleName: "Middle Name",
      lastName: "Last Name",
      contact: "Contact",
      area: "Land Area",
      district: "Your District"
    },
    passwordMismatch: "Passwords do not match"
  },
  hi: {
    heading: "पंजीकरण",
    firstName: "पहला नाम",
    middleName: "मध्य नाम",
    lastName: "अंतिम नाम",
    contact: "संपर्क नंबर",
    area: "भूमि का क्षेत्र (हेक्टेयर में)",
    selectState: "राज्य चुनें",
    district: "जिला",
    submit: "सबमिट करें",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    placeholder: {
      firstName: "पहला नाम",
      middleName: "मध्य नाम",
      lastName: "अंतिम नाम",
      contact: "संपर्क",
      area: "भूमि क्षेत्र",
      district: "अपना जिला"
    },
    passwordMismatch: "पासवर्ड मेल नहीं खाते"
  }
};

const statesOfIndia = {
  en: [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
    "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ],
  hi: [
    "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़",
    "गोवा", "गुजरात", "हरियाणा", "हिमाचल प्रदेश", "जम्मू और कश्मीर",
    "झारखंड", "कर्नाटक", "केरल", "मध्य प्रदेश", "महाराष्ट्र",
    "मणिपुर", "मेघालय", "मिजोरम", "नागालैंड", "ओडिशा", "पंजाब",
    "राजस्थान", "सिक्किम", "तमिलनाडु", "तेलंगाना", "त्रिपुरा",
    "उत्तर प्रदेश", "उत्तराखंड", "पश्चिम बंगाल"
  ]
};

function Register({ lang = "en" }) {
  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    contact: "",
    area: "",
    state: "",
    district: "",
    password: "",
    confirmPassword: ""
  });
  const [showPwdError, setShowPwdError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (name === "password" || name === "confirmPassword") {
      setShowPwdError(
        form.confirmPassword && name === "password" && value !== form.confirmPassword ||
        name === "confirmPassword" && value !== form.password 
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName.trim()) {
      alert(lang === "hi" ? "पहला नाम आवश्यक है" : "First name is required");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setShowPwdError(true);
      return;
    }
    alert(lang === "hi" ? "फॉर्म सबमिट किया गया!" : "Form submitted!");
    setShowPwdError(false);
  };

  const text = labels[lang];
  const stateOptions = statesOfIndia[lang] || statesOfIndia.en;

  const disableSubmit =
    !form.firstName.trim() ||
    form.password !== form.confirmPassword ||
    !form.password ||
    !form.confirmPassword;

  return (
    <div className="page-container">
      <div className="register-form-container">
        <form onSubmit={handleSubmit} autoComplete="off">
          <h2>{text.heading}</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1 }}>
              <label>{text.firstName}*:</label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder={text.placeholder.firstName}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label>{text.middleName}:</label>
              <input
                type="text"
                name="middleName"
                value={form.middleName}
                onChange={handleChange}
                placeholder={text.placeholder.middleName}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label>{text.lastName}:</label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder={text.placeholder.lastName}
              />
            </div>
          </div>

          <label>{text.contact}:</label>
          <input
            type="text"
            name="contact"
            value={form.contact}
            onChange={handleChange}
            placeholder={text.placeholder.contact}
            required
          /><br />

          <label>{text.area}:</label>
          <input
            type="text"
            name="area"
            value={form.area}
            onChange={handleChange}
            placeholder={text.placeholder.area}
            required
          /><br />

          <label>{text.selectState}:</label>
          <select
            name="state"
            value={form.state}
            onChange={handleChange}
            required
          >
            <option value="">{text.selectState}</option>
            {stateOptions.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select><br />

          <label>{text.district}:</label>
          <input
            type="text"
            name="district"
            value={form.district}
            onChange={handleChange}
            placeholder={text.placeholder.district}
            required
          /><br />

          <label>{text.password}:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          /><br />

          <label>{text.confirmPassword}:</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            style={
              showPwdError
                ? { border: "2px solid red", outline: "none" }
                : undefined
            }
          />
          {showPwdError && (
            <div style={{ color: "red", marginTop: 0 }}>
              {text.passwordMismatch}
            </div>
          )}
          <br />

          <button type="submit" disabled={disableSubmit}>
            {text.submit}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
