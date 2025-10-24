import React from "react";

function Subjects() {
  const subjects = [
    { name: "English", description: "Develops communication, grammar, and creative writing skills." },
    { name: "Mathematics", description: "Enhances logical thinking, problem-solving, and analytical abilities." },
    { name: "Science", description: "Encourages curiosity and practical understanding of the world." },
    { name: "Computer Studies", description: "Introduces coding, digital literacy, and technology concepts." },
    { name: "Social Studies", description: "Builds awareness of history, geography, and cultures." },
    { name: "Islamiat", description: "Promotes moral values and spiritual growth." },
  ];

  return (
    <section id="subjects" className="container py-5">
      <h2 className="text-center mb-4">Subjects Offered</h2>
      <p className="text-center text-muted">
        Our curriculum covers a wide range of subjects designed to develop knowledge, skills, and creativity in students.
      </p>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Subject</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subj, i) => (
              <tr key={i}>
                <td>{subj.name}</td>
                <td>{subj.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Subjects;
