import React from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Student Management</h1>
      <StudentForm />
      <hr />
      <StudentList />
    </div>
  );
}

export default App;
