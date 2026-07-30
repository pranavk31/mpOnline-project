import { Link } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import SiteLayout from '../components/SiteLayout'

function AdminDashboardPage() {
  const { students, librarians } = useAdmin()

  return (
    <SiteLayout>
      <main className="admin-main">
        <section className="admin-container">
          <div className="admin-hero">
            <p className="admin-kicker">Admin tools</p>
            <h1 className="admin-title">Manage students and librarians</h1>
            <p className="admin-text">
              Keep the library roster updated with the same card-based layout used across the rest of the app.
            </p>
          </div>

          <div className="admin-stats-grid">
            <article className="admin-stat-card">
              <span className="admin-stat-label">Students</span>
              <strong className="admin-stat-value">{students.length}</strong>
              <Link to="/admin/students/create" className="btn btn-primary btn-lg px-4 admin-action">
                + Add Student
              </Link>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-label">Librarians</span>
              <strong className="admin-stat-value">{librarians.length}</strong>
              <Link to="/admin/librarians/create" className="btn btn-success btn-lg px-4 admin-action">
                + Add Librarian
              </Link>
            </article>
          </div>

          <div className="admin-list-grid">
            <section className="admin-list-card">
              <div className="admin-list-header">
                <h2>Recent Students</h2>
                <Link to="/admin/students/create">Create new</Link>
              </div>
              <ul className="admin-list">
                {students.map((student) => (
                  <li key={student.studentId}>
                    <strong>{student.fullName}</strong>
                    <span>{student.studentId}</span>
                    <span>{student.department}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="admin-list-card">
              <div className="admin-list-header">
                <h2>Recent Librarians</h2>
                <Link to="/admin/librarians/create">Create new</Link>
              </div>
              <ul className="admin-list">
                {librarians.map((librarian) => (
                  <li key={librarian.employeeId}>
                    <strong>{librarian.fullName}</strong>
                    <span>{librarian.employeeId}</span>
                    <span>{librarian.branch}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </main>

      <footer className="admin-footer">© 2026 - Library Management System</footer>
    </SiteLayout>
  )
}

export default AdminDashboardPage