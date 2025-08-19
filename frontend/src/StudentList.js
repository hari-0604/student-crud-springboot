import React, { useEffect, useState } from 'react';

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/students')
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/api/students/${id}`, {
      method: 'DELETE',
    });
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 ? (
        <p>No students yet.</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              {student.name} - {student.email}
              &nbsp;
              <button onClick={() => handleDelete(student.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentList;
