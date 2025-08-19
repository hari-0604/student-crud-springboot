import React, { useEffect, useState } from 'react';
import axios from 'axios';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get('http://localhost:8080/api/students');
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div>
      <h1>Student Management</h1>
      <StudentForm onAdd={handleAddStudent} />
      <StudentList students={students} />
    </div>
  );
}

export default App;
