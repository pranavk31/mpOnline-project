import SiteLayout from '../components/SiteLayout'

function AboutUsPage() {
  return (
    <SiteLayout>
      <main className="page-card-wrap">
        <section className="page-card">
          <h1>About Us</h1>
          <p>LibraryManagement helps schools and libraries manage books and members in one place.</p>
          <div className="page-feature-row">
            <article>
              <h2>Vision</h2>
              <p>Build a simple, connected library experience for everyone.</p>
            </article>
            <article>
              <h2>Smart Tracking</h2>
              <p>Track books, students, and librarians with less effort.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="page-footer">© 2026 - LibraryManagement. All rights reserved.</footer>
    </SiteLayout>
  )
}

export default AboutUsPage