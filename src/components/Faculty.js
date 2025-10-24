import React, { useState } from "react";

function Faculty() {
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    bio: "",
    image: ""
  });
  const [editingIndex, setEditingIndex] = useState(-1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingIndex >= 0) {
      const updated = [...teachers];
      updated[editingIndex] = formData;
      setTeachers(updated);
      setEditingIndex(-1);
    } else {
      setTeachers([...teachers, formData]);
    }
    setFormData({ name: "", subject: "", bio: "", image: "" });
  };

  const handleEdit = (index) => {
    setFormData(teachers[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    setTeachers(teachers.filter((_, i) => i !== index));
  };

  return (
    <section id="faculty" className="faculty-section">
      <h2>Our Faculty</h2>
      
      <form className="faculty-form" onSubmit={handleSubmit}>
        <input id="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input id="subject" placeholder="Subject(s) Taught" value={formData.subject} onChange={handleChange} required />
        <textarea id="bio" placeholder="Brief Bio" value={formData.bio} onChange={handleChange} rows="3" required />
        <input id="image" placeholder="Image URL (optional)" value={formData.image} onChange={handleChange} />
        <button type="submit">{editingIndex >= 0 ? "Update" : "Add Teacher"}</button>
      </form>

      <div className="faculty-cards">
        {teachers.map((t, i) => (
          <div key={i} className="faculty-card card">
            {t.image && <img src={t.image} alt={t.name} />}
            <h4>{t.name}</h4>
            <h5>{t.subject}</h5>
            <p>{t.bio}</p>
            <div className="actions">
              <button onClick={() => handleEdit(i)}>Edit</button>
              <button onClick={() => handleDelete(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Faculty;
