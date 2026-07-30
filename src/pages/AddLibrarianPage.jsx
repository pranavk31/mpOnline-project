import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import SiteLayout from '../components/SiteLayout'

function AddLibrarianPage() {
  const navigate = useNavigate()
  const { librarians, addLibrarian } = useAdmin()
  const [fullName, setFullName] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [email, setEmail] = useState('')
  const [branch, setBranch] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!fullName.trim()) nextErrors.fullName = 'The Full Name field is required.'
    if (!employeeId.trim()) nextErrors.employeeId = 'The Employee ID field is required.'
    if (!email.trim()) nextErrors.email = 'The Email field is required.'
    if (!branch.trim()) nextErrors.branch = 'The Branch field is required.'

    const employeeIdExists = librarians.some(
      (librarian) => librarian.employeeId.toLowerCase() === employeeId.trim().toLowerCase(),
    )

    if (employeeIdExists) {
      nextErrors.employeeId = 'A librarian with this ID already exists.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addLibrarian({
      fullName: fullName.trim(),
      employeeId: employeeId.trim(),
      email: email.trim(),
      branch: branch.trim(),
    })

    navigate('/admin')
  }

  return (
    <SiteLayout>
      <main className="create-main">
        <div className="create-card">
          <div className="create-card-header">
            <h1 className="create-title">➕ Add New Librarian</h1>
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
                <label htmlFor="employeeId" className="form-label mb-1">
                  Employee ID
                </label>
                <input
                  id="employeeId"
                  type="text"
                  placeholder="e.g. LIB-2002"
                  value={employeeId}
                  onChange={(event) => setEmployeeId(event.target.value)}
                  className="form-control"
                />
                <div className={errors.employeeId ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.employeeId ?? 'The Employee ID field is required.'}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="email" className="form-label mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="librarian@library.edu"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="form-control"
                />
                <div className={errors.email ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.email ?? 'The Email field is required.'}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="branch" className="form-label mb-1">
                  Branch
                </label>
                <input
                  id="branch"
                  type="text"
                  placeholder="e.g. West Campus"
                  value={branch}
                  onChange={(event) => setBranch(event.target.value)}
                  className="form-control"
                />
                <div className={errors.branch ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.branch ?? 'The Branch field is required.'}
                </div>
              </div>

              <div className="create-actions">
                <button type="submit" className="btn btn-success">
                  ⊕ Add Librarian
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

export default AddLibrarianPage