import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import SiteLayout from '../components/SiteLayout'

function AddStudentPage() {
  const navigate = useNavigate()
  const { students, addStudent } = useAdmin()
  const [fullName, setFullName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!fullName.trim()) nextErrors.fullName = 'The Full Name field is required.'
    if (!studentId.trim()) nextErrors.studentId = 'The Student ID field is required.'
    if (!email.trim()) nextErrors.email = 'The Email field is required.'
    if (!department.trim()) nextErrors.department = 'The Department field is required.'

    const studentIdExists = students.some(
      (student) => student.studentId.toLowerCase() === studentId.trim().toLowerCase(),
    )

    if (studentIdExists) {
      nextErrors.studentId = 'A student with this ID already exists.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addStudent({
      fullName: fullName.trim(),
      studentId: studentId.trim(),
      email: email.trim(),
      department: department.trim(),
    })

    navigate('/admin')
  }

  return (
    <SiteLayout>
      <main className="create-main">
        <div className="create-card">
          <div className="create-card-header">
            <h1 className="create-title">➕ Add New Student</h1>
          </div>

          <div className="create-card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label htmlFor="fullName" className="form-label mb-1">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="form-control"
                />
                <div className={errors.fullName ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.fullName ?? 'The Full Name field is required.'}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="studentId" className="form-label mb-1">
                  Student ID
                </label>
                <input
                  id="studentId"
                  type="text"
                  placeholder="e.g. STU-1002"
                  value={studentId}
                  onChange={(event) => setStudentId(event.target.value)}
                  className="form-control"
                />
                <div className={errors.studentId ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.studentId ?? 'The Student ID field is required.'}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="email" className="form-label mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="student@library.edu"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="form-control"
                />
                <div className={errors.email ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.email ?? 'The Email field is required.'}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="department" className="form-label mb-1">
                  Department
                </label>
                <input
                  id="department"
                  type="text"
                  placeholder="e.g. Information Science"
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                  className="form-control"
                />
                <div className={errors.department ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.department ?? 'The Department field is required.'}
                </div>
              </div>

              <div className="create-actions">
                <button type="submit" className="btn btn-primary">
                  ⊕ Add Student
                </button>
                <Link to="/admin" className="btn btn-secondary">
                  Ⓧ Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="create-footer">© 2026 - LibraryManagement. All rights reserved.</footer>
    </SiteLayout>
  )
}

export default AddStudentPage