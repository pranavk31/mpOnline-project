import { Link } from 'react-router-dom'
import { useBooks } from '../context/BooksContext'
import SiteLayout from '../components/SiteLayout'

function BooksPage() {
  const { books } = useBooks()

  return (
    <SiteLayout>
      <main className="books-main">
        <section className="books-container">
          <h1 className="books-title">📖 Books List</h1>

          <div className="table-responsive books-table-wrap">
            <table className="table table-striped mb-0 books-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>ISBN</th>
                  <th>Published Date</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.isbn}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.isbn}</td>
                    <td>{book.publishedDate}</td>
                    <td>
                      <span className="badge text-bg-success">{book.availability}</span>
                    </td>
                    <td>
                      <button type="button" className="btn btn-info text-white action-btn">
                        Details
                      </button>
                      <Link
                        to={`/books/edit/${encodeURIComponent(book.isbn)}`}
                        state={{ book }}
                        className="btn btn-warning action-btn"
                      >
                        Edit
                      </Link>
                      <button type="button" className="btn btn-danger action-btn">
                        Delete
                      </button>
                      <button type="button" className="btn btn-primary action-btn">
                        Borrow
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Link to="/books/create" className="btn btn-primary mt-3 px-4">
            + Add New Book
          </Link>
        </section>
      </main>

      <footer className="books-footer">© 2026 - LMSystem - Library Management System</footer>
    </SiteLayout>
  )
}

export default BooksPage
