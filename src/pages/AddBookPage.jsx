import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useBooks } from '../context/BooksContext'

function AddBookPage() {
  const navigate = useNavigate()
  const { addBook, books } = useBooks()
  const [title, setTitle] = useState('jquery')
  const [author, setAuthor] = useState('')
  const [isbn, setIsbn] = useState('')
  const [publishedDate, setPublishedDate] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!title.trim()) {
      nextErrors.title = 'The Title field is required.'
    }
    if (!author.trim()) {
      nextErrors.author = 'The Author field is required.'
    }
    if (!isbn.trim()) {
      nextErrors.isbn = 'The ISBN field is required.'
    }
    if (!publishedDate) {
      nextErrors.publishedDate = 'The Published Date field is required.'
    }

    const isbnExists = books.some((book) => book.isbn.toLowerCase() === isbn.trim().toLowerCase())
    if (isbnExists) {
      nextErrors.isbn = 'A book with this ISBN already exists.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addBook({
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim(),
      publishedDate,
      availability: 'Available',
    })

    navigate('/books')
  }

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
        <div className="create-card">
          <div className="create-card-header">
            <h1 className="create-title">📖 Add New Book</h1>
          </div>

          <div className="create-card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label htmlFor="title" className="form-label mb-1">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="form-control"
                />
                <div className={errors.title ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.title ?? 'The Title field is required.'}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="author" className="form-label mb-1">
                  Author
                </label>
                <input
                  id="author"
                  type="text"
                  placeholder="Enter author's name"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  className="form-control"
                />
                <div className={errors.author ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.author ?? 'The Author field is required.'}
                </div>
              </div>

              <div className="mb-2">
                <label htmlFor="isbn" className="form-label mb-1">
                  ISBN
                </label>
                <input
                  id="isbn"
                  type="text"
                  placeholder="e.g. 978-1234567890"
                  value={isbn}
                  onChange={(event) => setIsbn(event.target.value)}
                  className="form-control"
                />
                <div className={errors.isbn ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.isbn ?? 'The ISBN field is required.'}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="publishedDate" className="form-label mb-1">
                  Published Date
                </label>
                <input
                  id="publishedDate"
                  type="date"
                  value={publishedDate}
                  onChange={(event) => setPublishedDate(event.target.value)}
                  className="form-control"
                />
                <div className={errors.publishedDate ? 'invalid-demo' : 'invalid-demo invalid-demo-hidden'}>
                  {errors.publishedDate ?? 'The Published Date field is required.'}
                </div>
              </div>

              <div className="create-actions">
                <button type="submit" className="btn btn-primary">
                  ⊕ Add Book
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

export default AddBookPage
