'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'
import '@/styles/contact.css'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    
    const form = e.target as HTMLFormElement
    const name = (form.elements.namedItem('fullName') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('emailContact') as HTMLInputElement).value.trim()
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim()
    const inquiryType = (form.elements.namedItem('inquiryType') as HTMLSelectElement).value
    
    if (!name || !email || !message) {
      setErrorMessage("Please fill all required fields (name, email, message).")
      setIsSubmitting(false)
      return
    }
    if (!email.includes('@')) {
      setErrorMessage("Enter a valid email address.")
      setIsSubmitting(false)
      return
    }

    const { error } = await createClient()
      .from('contact_messages')
      .insert({
        name,
        email,
        message,
        inquiry_type: inquiryType
      })

    if (error) {
      console.error(error)
      setErrorMessage(error.message)
      setIsSubmitting(false)
      return
    }

    await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        message,
        inquiryType
      })
    })

    setSubmitted(true)
    form.reset()
    setTimeout(() => setSubmitted(false), 5000)
    setIsSubmitting(false)
  }

  return (
    <>
      <Header />

      <main>
        <section className="contact-hero">
          <div className="container">
            <div className="breadcrumb">
              <a href="/">Home</a> / <span>Contact</span>
            </div>
            <h1>Let's build something<br />great together</h1>
            <p className="hero-desc">
              Reach out for partnerships, engineering support, or open-source collaborations. 
              We'll respond within 24 hours.
            </p>
          </div>
        </section>

        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">📧</div>
                <h3>Email us</h3>
                <a href="mailto:info@spurvancelabs.com">info@spurvancelabs.com</a>
                <a href="mailto:sales@spurvancelabs.com">sales@spurvancelabs.com</a>
                <a href="mailto:careers@spurvancelabs.com">careers@spurvancelabs.com</a>
              </div>
              
              <div className="info-card">
                <div className="info-icon">📞</div>
                <h3>Phone / WhatsApp</h3>
                <a href="https://wa.me/923294171505" target="_blank" rel="noopener noreferrer">
                  +92 329 4171505
                </a>
                <p style={{ marginTop: '8px' }}>Mon–Fri, 9am–6pm (PKT)</p>
              </div>
              
              <div className="info-card">
                <div className="info-icon">🌐</div>
                <h3>Community & Social</h3>
                <div className="social-links">
                  <a href="https://github.com/spurvancelabs" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href="https://linkedin.com/company/spurvancelabs" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href="https://twitter.com/spurvancelabs" target="_blank" rel="noopener noreferrer">
                    X (Twitter)
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <h3>Send a message</h3>
              
              {submitted && (
                <div className="success-message">
                  ✓ Message sent! We'll respond within 24 hours.
                </div>
              )}
              
              {errorMessage && (
                <div className="error-message">
                  ⚠️ {errorMessage}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full name *</label>
                  <input 
                    type="text" 
                    name="fullName" 
                    required 
                    placeholder="Ahmed Raza" 
                    disabled={isSubmitting} 
                  />
                </div>
                
                <div className="form-group">
                  <label>Email address *</label>
                  <input 
                    type="email" 
                    name="emailContact" 
                    required 
                    placeholder="hello@company.com" 
                    disabled={isSubmitting} 
                  />
                </div>
                
                <div className="form-group">
                  <label>What's this regarding?</label>
                  <select name="inquiryType" disabled={isSubmitting}>
                    <option value="general">General inquiry</option>
                    <option value="enterprise">Enterprise / consulting</option>
                    <option value="support">Technical support</option>
                    <option value="opensource">Open source collaboration</option>
                    <option value="careers">Careers / joining</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Message *</label>
                  <textarea 
                    name="message" 
                    required 
                    rows={5} 
                    placeholder="Tell us about your project or question..." 
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="submit-btn" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send message →'}
                </button>
                
                <div className="note">
                  We'll never share your info. By submitting, you agree to our privacy policy.
                </div>
              </form>
            </div>
          </div>

          <div className="office-section">
            <div className="office-address">
              <h3>📍 Islamabad (HQ)</h3>
              <p>Innovation Hub, 3rd Floor, G-10 Markaz, Islamabad, Pakistan</p>
              <p><strong>🌍 Remote-first:</strong> Team members across Lahore, Karachi, and global timezones.</p>
              <p>✉️ For official correspondence: <strong>legal@spurvancelabs.com</strong></p>
            </div>
            <div className="map-placeholder" aria-label="Map showing Spurvance Labs office location">
              🗺️ Interactive map — Satellite view of our innovation hub
            </div>
          </div>

          <div className="contact-cta">
            <h3>Looking for open source support?</h3>
            <p>Join our Discord or open an issue on GitHub — we're happy to help the community.</p>
            <a 
              href="https://github.com/spurvancelabs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-link"
            >
              → Explore our open source repositories
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}