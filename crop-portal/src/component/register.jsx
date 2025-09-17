import React, { useState } from "react";
import './register.css';

function Register() {
  const statesOfIndia = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", 
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
  ];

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
    // submit logic
    alert("Form submitted!");
  };

  return (
    <div className="register-form-container">
      <form onSubmit={handleSubmit}>
        <h2>पंजीकरण / Registration</h2>
        <label>नाम / Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="अपना नाम / Your Name"
          required
        /><br />

        <label>संपर्क नंबर / Contact Number:</label>
        <input
          type="text"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="संपर्क / Contact"
          required
        /><br />

        <label>भूमि का क्षेत्र (हेक्टेयर में) / Area of Land (in hectares):</label>
        <input
          type="text"
          name="area"
          value={form.area}
          onChange={handleChange}
          placeholder="भूमि क्षेत्र / Land Area"
          required
        /><br />

        <label>पता / Address:</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="अपना पता / Your Address"
          required
        /><br />

        <label>राज्य चुनें / Select State:</label>
        <select
          name="state"
          value={form.state}
          onChange={handleChange}
          required
        >
          <option value="">राज्य चुनें / Select State</option>
          {statesOfIndia.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select><br />

        <button type="submit">सबमिट करें / Submit</button>
      </form>
    </div>
  );
}

export default Register;
