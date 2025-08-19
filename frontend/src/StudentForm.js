import React, { useState } from 'react';

function StudentForm() {
  const [student, setStudent] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!student.name || !student.email) return alert("All fields required!");

    await fetch('http://localhost:8080/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });

    window.location.reload(); // Refresh student list
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Student</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
        required
      />
      &nbsp;
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
        required
      />
      &nbsp;
      <button type="submit">Add</button>
    </form>
  );
}

export default StudentForm;
