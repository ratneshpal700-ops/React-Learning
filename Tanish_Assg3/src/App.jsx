import { useState } from 'react'
import students from './students'
import './App.css'

function App() {
  const [showTable, setShowTable] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const studentsPerPage = 5
  const totalPages = Math.ceil(students.length / studentsPerPage)
  const startIndex = (currentPage - 1) * studentsPerPage
  const currentStudents = students.slice(startIndex, startIndex + studentsPerPage)

  function toggleTable() {
    setShowTable(!showTable)
    if (!showTable) setCurrentPage(1)
  }

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">ACADEMIC DIRECTORY</p>
        <h1>Student Records</h1>
        <p className="subtitle">A simple place to view student information.</p>
        <button className="show-btn" onClick={toggleTable}>
          {showTable ? 'Hide student data' : 'Show student data'}
        </button>
      </header>

      {showTable && (
        <section className="table-container">
          <div className="table-heading">
            <div>
              <h2>Student Information</h2>
              <p className="page-info">
                Showing {startIndex + 1}–{Math.min(startIndex + studentsPerPage, students.length)} of {students.length} students
              </p>
            </div>
            <span className="count-pill">{students.length} records</span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Grade</th>
                  <th>GPA</th>
                  <th>Major</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {currentStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="id-cell">{String(student.id).padStart(2, '0')}</td>
                    <td>
                      <div className="student-name">{student.name}</div>
                      <div className="student-email">{student.email}</div>
                    </td>
                    <td>{student.age}</td>
                    <td>{student.gender}</td>
                    <td><span className="grade">{student.grade}</span></td>
                    <td>{student.gpa.toFixed(2)}</td>
                    <td>{student.major}</td>
                    <td>
                      <span className={`status ${student.active ? 'active' : 'inactive'}`}>
                        <span className="status-dot" />
                        {student.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="pagination-note">Page {currentPage} of {totalPages}</span>
            <div className="pagination-actions">
              <button
                className="page-btn"
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
              >
                ← Previous
              </button>
              <button
                className="page-btn next-btn"
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === totalPages}
              >
                Next →
              </button>
            </div>
          </div>
        </section>
      )}

      {!showTable && (
        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h2>Your student list is ready</h2>
          <p>Select “Show student data” to view the records and try pagination.</p>
        </div>
      )}
    </main>
  )
}

export default App
