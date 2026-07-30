import SiteLayout from '../components/SiteLayout'

function ContactUsPage() {
  return (
    <SiteLayout>
      <main className="page-card-wrap">
        <section className="page-card">
          <h1>Contact Us</h1>
          <p>Need help or want to request a feature? Reach out to the library team.</p>
          <div className="page-contact-grid">
            <div>
              <h2>Email</h2>
              <p>support@librarymanagement.com</p>
            </div>
            <div>
              <h2>Phone</h2>
              <p>+91 5555501500</p>
            </div>
            <div>
              <h2>Address</h2>
              <p>Main Library Desk, Campus Center</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="page-footer">© 2026 - LibraryManagement. All rights reserved.</footer>
    </SiteLayout>
  )
}

export default ContactUsPage