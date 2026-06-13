export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-company">
            <h4>Spurvance Labs</h4>
            <p>Spurvance Labs builds secure, privacy-focused software and open-source technology for modern infrastructure, communication, and cybersecurity.</p>
            <div style={{ marginTop: '12px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <span className="keyword" style={{ background: '#e2e8f0' }}>Open Source</span>
              <span className="keyword" style={{ background: '#e2e8f0' }}>Remote First</span>
            </div>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
            <a href="/donate">Donate</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href="mailto:info@spurvancelabs.com">info@spurvancelabs.com</a>
            <a href="mailto:sales@spurvancelabs.com">sales@spurvancelabs.com</a>
            <a href="https://wa.me/923294171505">+92 329 4171505</a>
          </div>
          <div className="footer-col newsletter">
            <h4>Stay updated</h4>
            <p style={{ fontSize: '0.85rem', marginBottom: '12px' }}>Product updates, open-source releases, and security research.</p>
            <NewsletterForm />
            <p style={{ fontSize: '0.7rem', marginTop: '12px', color: '#5f6c80' }}>No spam, unsubscribe anytime.</p>
          </div>
        </div>
        <div className="copyright">
          © 2026 Spurvance Labs. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

function NewsletterForm() {
  return (
    <div className="news-form">
      <input type="email" placeholder="Your email address" id="newsEmail" />
      <button id="subscribeBtn">Subscribe</button>
    </div>
  )
}