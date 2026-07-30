import { Link } from 'react-router-dom'
import SiteLayout from '../components/SiteLayout'

function HomePage() {
  return (
    <SiteLayout>
      <main className="home-main">
        <section className="hero-wrap">
          <h1 className="hero-title">
            <span className="hero-subtitle" role="img" aria-label="stack icon">
              🗂️
            </span>
            Library Management System
          </h1>
          <p className="hero-text">Manage your library&apos;s books and borrow records efficiently.</p>

          <div className="feature-row">
            <article className="feature-card">
              <h2>🛠️ Admin Dashboard</h2>
              <p>Manage students and librarians from a dedicated admin workspace.</p>
              <Link to="/admin" className="btn btn-dark btn-lg px-4">
                Open Dashboard
              </Link>
            </article>

            <article className="feature-card">
              <h2>📖 Books</h2>
              <p>View, add, edit, and manage the library&apos;s book collection.</p>
              <Link to="/books" className="btn btn-primary btn-lg px-4">
                Manage Books
              </Link>
            </article>
          </div>
        </section>
      </main>

      <footer className="home-footer">© 2026 - Library Management System</footer>
    </SiteLayout>
  )
}

export default HomePage
