import React, { useState } from "react";

function Admission() {
  const [ackMessage, setAckMessage] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    contact: "",
    grade: "",
    address: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAckMessage(true);
    setFormData({
      name: "",
      dob: "",
      email: "",
      contact: "",
      grade: "",
      address: ""
    });
    window.scrollTo({ top: 500, behavior: "smooth" });
  };

  return (
    <section id="admission" className="admission-section">
      <h2>Admission Form</h2>
      <form className="admission-form" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="dob">Date of Birth</label>
          <input type="date" id="dob" value={formData.dob} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="contact">Contact Number</label>
          <input type="tel" id="contact" value={formData.contact} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label htmlFor="grade">Grade Level Applying For</label>
          <select id="grade" value={formData.grade} onChange={handleChange} required>
            <option value="">Select Grade</option>
            <option>Grade 1</option>
            <option>Grade 2</option>
            <option>Grade 3</option>
            <option>Grade 4</option>
            <option>Grade 5</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="address">Address</label>
          <textarea id="address" rows="3" value={formData.address} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn-submit btn-primary">Submit Application</button>
      </form>

      {ackMessage && (
        <div className="ack-message">
          Thank you for applying. You will receive further information via email.
        </div>
      )}
    </section>
  );
}

export default Admission;
