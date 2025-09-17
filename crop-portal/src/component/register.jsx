import React, { useState } from "react";
import './register.css';

const labels = {
  en: {
    heading: "Registration",
    name: "Name",
    contact: "Contact Number",
    area: "Area of Land (in hectares)",
    address: "Address",
    selectState: "Select State",
    submit: "Submit",
    placeholder: {
      name: "Your Name",
      contact: "Contact",
      area: "Land Area",
      address: "Your Address"
    }
  },
  hi: {
    heading: "पंजीकरण",
    name: "नाम",
    contact: "संपर्क नंबर",
    area: "भूमि का क्षेत्र (हेक्टेयर में)",
    address: "पता",
    selectState: "राज्य चुनें",
    submit: "सबमिट करें",
    placeholder: {
      name: "अपना नाम",
      contact: "संपर्क",
      area: "भूमि क्षेत्र",
      address: "अपना पता"
    }
  }
};

const statesOfIndia = {
  en: [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
  ],
  hi: [
    "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़",
    "गोवा", "गुजरात", "हरियाणा", "हिमाचल प्रदेश", "झारखंड", "कर्नाटक",
    "केरल", "मध्य प्रदेश", "महाराष्ट्र", "मणिपुर", "मेघालय", "मिजोरम",
    "नागालैंड", "ओडिशा", "पंजाब", "राजस्थान", "सिक्किम", "तमिलनाडु", "तेलंगाना",
    "त्रिपुरा", "उत्तर प्रदेश", "उत्तराखंड", "पश्चिम बंगाल", "दिल्ली"
  ]
};

function Register({ lang = "en" }) {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    area: "",
    address: "",
    state: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(lang === "hi" ? "फॉर्म सबमिट किया गया!" : "Form submitted!");
  };

  const text = labels[lang];
  const stateOptions = statesOfIndia[lang] || statesOfIndia.en;

  return (
    <div className="register-form-container">
      <form onSubmit={handleSubmit}>
        <h2>{text.heading}</h2>

        <label>{text.name}:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder={text.placeholder.name}
          required
        /><br />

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

        <label>{text.address}:</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder={text.placeholder.address}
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
            <option key={state} value={state}>{state}</option>
          ))}
        </select><br />

        <button type="submit">{text.submit}</button>
      </form>
    </div>
  );
}

export default Register;
