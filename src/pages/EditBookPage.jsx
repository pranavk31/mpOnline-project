import { Link, NavLink, useLocation, useParams } from 'react-router-dom'

function toDateInputValue(value) {
  if (!value) {
    return '2026-07-13'
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value
  }

  const [month, day, year] = value.split('/')
  if (!month || !day || !year) {
    return '2026-07-13'
  }

  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
}

function EditBookPage() {
  const location = useLocation()
  const { isbn } = useParams()
  const book = location.state?.book

  const titleValue = book?.title ?? 'jquery'
  const authorValue = book?.author ?? 'hunt'
  const isbnValue = book?.isbn ?? decodeURIComponent(isbn ?? '888-0201616224')
  const publishedDateValue = toDateInputValue(book?.publishedDate ?? '07/13/2026')

  return (
    <div className="lms-page create-page-shell">
      <nav className="navbar navbar-expand-lg lms-navbar">
        <div className="container-fluid px-3">
          <NavLink className="navbar-brand" to="/">
            LibraryManagement
          </NavLink>

          <div className="navbar-nav flex-row gap-3 ms-3 small">
            <NavLink className="nav-link" to="/books">
              Books
            </NavLink>
            <span className="nav-link">Students</span>
            <span className="nav-link">Librarians</span>
            <span className="nav-link">Login</span>
            <span className="nav-link">Logout</span>
          </div>
        </div>
      </nav>

      <main className="create-main">
        <div className="create-card edit-card">
          <div className="create-card-header">
            <h1 className="create-title">📝 Edit Book</h1>
          </div>

          <div className="create-card-body">
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="mb-3">
                <label htmlFor="editTitle" className="form-label mb-1">
                  Title
                </label>
                <input id="editTitle" type="text" defaultValue={titleValue} className="form-control" />
              </div>

              <div className="mb-3">
                <label htmlFor="editAuthor" className="form-label mb-1">
                  Author
                </label>
                <input id="editAuthor" type="text" defaultValue={authorValue} className="form-control" />
              </div>

              <div className="mb-3">
                <label htmlFor="editIsbn" className="form-label mb-1">
                  ISBN
                </label>
                <input id="editIsbn" type="text" defaultValue={isbnValue} className="form-control" />
              </div>

              <div className="mb-3">
                <label htmlFor="editPublishedDate" className="form-label mb-1">
                  Published Date
                </label>
                <input
                  id="editPublishedDate"
                  type="date"
                  defaultValue={publishedDateValue}
                  className="form-control"
                />
              </div>

              <div className="create-actions">
                <button type="submit" className="btn btn-primary">
                  💾 Save Changes
                </button>
                <Link to="/books" className="btn btn-secondary">
                  Ⓧ Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="create-footer">© 2026 - LibraryManagement. All rights reserved.</footer>
    </div>
  )
}

export default EditBookPage
