
import React, { useState } from "react";
import "./App.css";
import initialData from "./student.json";

function App() {

  const [students, setStudents] = useState(initialData);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  });

  // Handle input events
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // Handle submit event
  const handleSubmit = (event) => {
    event.preventDefault();

    const newStudent = {
      id: Date.now(),
      ...formData
    };

    setStudents([...students, newStudent]);

    setFormData({
      name: "",
      email: "",
      course: ""
    });
  };

  // Delete student
  const handleDelete = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Student Information System</h2>
        <span>Student Management System</span>
      </nav>

      <main className="main">

        
<div className="welcome">

  <p className="welcome-tag">WELCOME TO MY WEBSITE</p>

  <h1>
    Hello Everyone!
    <br />
    Welcome to Student Information System
  </h1>

  <p className="intro">
    Hi, I'm Ratnesh Pal, the creator of this website.
    I'm happy to welcome you here!
  </p>

  <p className="message">
    This platform is designed to collect and manage
    student information in an easy and organized way.
    If you are visiting for the first time, please
    fill out the registration form and submit your
    details to become part of our student community.
  </p>

  <p className="call">
    Your Details Matter! Add Your Information Below.
  </p>

</div>


        <div className="dashboard">

          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>{students.length}</h1>
            <p>Registered students</p>
          </div>

          <div className="stat-card">
            <h3>Available Courses</h3>
            <h1>3</h1>
            <p>PGDM, MBA, BBA</p>
          </div>

        </div>

        <div className="content">

          <section className="form-section">
            <h2>Add New Student</h2>

            <form onSubmit={handleSubmit}>

              <label>Student Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter student name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Select Course</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">Choose Course</option>
                <option value="PGDM">PGDM</option>
                <option value="MBA">MBA</option>
                <option value="BBA">BBA</option>
              </select>

              <button type="submit">
                + Add Student
              </button>

            </form>
          </section>

          <section className="table-section">
            <h2>Student Records</h2>

            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student, index) => (
                  <tr key={student.id}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <span className="course">
                        {student.course}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </section>

        </div>

        <footer>
          Student Information System
        </footer>

      </main>
    </div>
  );
}

export default App;
