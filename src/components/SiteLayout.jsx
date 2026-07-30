import { NavLink } from 'react-router-dom'

function SiteLayout({ children }) {
  return (
    <div className="lms-page site-shell">
      <nav className="navbar navbar-expand-lg lms-navbar site-navbar">
        <div className="container-fluid px-3">
          <NavLink className="navbar-brand fw-semibold" to="/">
            <span className="brand-chip" aria-hidden="true"></span>
            LibraryManagement
          </NavLink>

          <button
            className="navbar-toggler border border-secondary"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#siteNav"
            aria-controls="siteNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="siteNav">
            <ul className="navbar-nav gap-lg-2">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin">
                  Admin Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/books">
                  Books
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about-us">
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact-us">
                  Contact Us
                </NavLink>
              </li>
              <li className="nav-item">
                <span className="nav-link">Login</span>
              </li>
              <li className="nav-item">
                <span className="nav-link">Logout</span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {children}
    </div>
  )
}

export default SiteLayout