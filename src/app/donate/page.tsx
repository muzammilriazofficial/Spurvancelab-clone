'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Link from 'next/link'
import '@/styles/donate.css'

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState(25)
  const [customAmount, setCustomAmount] = useState('')
  const [donationType, setDonationType] = useState('one-time')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDonate = () => {
    const amount = customAmount ? parseInt(customAmount) : selectedAmount
    const name = (document.getElementById('fullName') as HTMLInputElement)?.value.trim()
    const email = (document.getElementById('emailDonate') as HTMLInputElement)?.value.trim()
    
    if (!name || !email || !email.includes('@')) {
      alert("Please enter your full name and a valid email address.")
      return
    }
    
    setIsSubmitting(true)
    
    setTimeout(() => {
      alert(`✨ Thank you, ${name}!\n\nYou are contributing $${amount} USD as a ${donationType} donation.\n\nA receipt will be sent to ${email}. Your support directly fuels open-source engineering in Pakistan.`)
      setCustomAmount('')
      setIsSubmitting(false)
      
      // Reset form
      const form = document.getElementById('donationForm') as HTMLFormElement
      if (form) form.reset()
      setSelectedAmount(25)
      setDonationType('one-time')
    }, 500)
  }

  const amounts = [10, 25, 50, 100, 250, 500]

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="donate-hero-premium">
          <div className="hero-bg-premium"></div>
          <div className="hero-pattern-premium"></div>
          <div className="container">
            <div className="breadcrumb-premium">
              <Link href="/">Home</Link>
              <span className="separator">•</span>
              <span>Donate</span>
            </div>
            <div className="hero-content-premium">
              <div className="hero-badge-premium">
                <span className="badge-icon">❤️</span>
                <span>Support Open Source</span>
              </div>
              <h1 className="hero-title-premium">
                Fuel open source<br />
                <span className="gradient-text">innovation</span>
              </h1>
              <p className="hero-desc-premium">
                Your support helps us build critical infrastructure, maintain open-source projects, 
                and train the next generation of engineers in Pakistan.
              </p>
              <div className="hero-stats-premium">
                <div className="stat-premium">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Open source repos</span>
                </div>
                <div className="stat-premium">
                  <span className="stat-number">12k+</span>
                  <span className="stat-label">Developers reached</span>
                </div>
                <div className="stat-premium">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Internships funded</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          {/* Donation Section */}
          <div className="donation-wrapper-premium">
            <div className="donation-form-card-premium">
              <div className="form-header-premium">
                <span className="form-icon">💝</span>
                <h2>Make a contribution</h2>
                <p>One-time or recurring — every bit counts</p>
              </div>

              <div className="amount-section-premium">
                <label className="section-label-premium">Select amount</label>
                <div className="amount-grid-premium">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      className={`amount-btn-premium ${selectedAmount === amt && !customAmount ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedAmount(amt)
                        setCustomAmount('')
                      }}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <div className="custom-amount-premium">
                  <input
                    type="number"
                    placeholder="Enter custom amount (USD)"
                    min={1}
                    step={1}
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setSelectedAmount(0)
                    }}
                    className="custom-input-premium"
                  />
                </div>
              </div>

              <div className="donation-type-premium">
                <label className="radio-label-premium">
                  <input
                    type="radio"
                    name="frequency"
                    value="one-time"
                    checked={donationType === 'one-time'}
                    onChange={(e) => setDonationType(e.target.value)}
                  />
                  <span className="radio-custom"></span>
                  One-time
                </label>
                <label className="radio-label-premium">
                  <input
                    type="radio"
                    name="frequency"
                    value="monthly"
                    checked={donationType === 'monthly'}
                    onChange={(e) => setDonationType(e.target.value)}
                  />
                  <span className="radio-custom"></span>
                  Monthly recurring
                  <span className="recurring-badge">Support ongoing work</span>
                </label>
              </div>

              <div className="form-fields-premium" id="donationForm">
                <div className="input-group-premium">
                  <input type="text" id="fullName" placeholder="Full name" required />
                  <span className="input-icon">👤</span>
                </div>
                <div className="input-group-premium">
                  <input type="email" id="emailDonate" placeholder="Email address" required />
                  <span className="input-icon">📧</span>
                </div>
                <div className="input-group-premium">
                  <input type="text" placeholder="Company / Organization (optional)" />
                  <span className="input-icon">🏢</span>
                </div>
              </div>

              <button className="donate-btn-premium" onClick={handleDonate} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span>Donate now</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>

              <div className="secure-note-premium">
                <span className="lock-icon">🔒</span>
                <span>Secure payment via Stripe / PayPal • 100% encrypted</span>
              </div>

              <div className="trust-badges-premium">
                <span>✓ Tax deductible</span>
                <span>✓ Receipt provided</span>
                <span>✓ 100% transparency</span>
              </div>
            </div>

            {/* Impact Card */}
            <div className="impact-card-premium">
              <div className="impact-header-premium">
                <span className="impact-icon">🌱</span>
                <h3>Where your money goes</h3>
              </div>
              <p className="impact-description">
                100% of donations go toward open-source development, infrastructure, and community programs.
              </p>
              
              <div className="impact-stats-premium">
                <div className="impact-stat-premium">
                  <div className="stat-circle">
                    <span className="stat-number-large">50+</span>
                  </div>
                  <div className="stat-label">Open source<br />repositories maintained</div>
                </div>
                <div className="impact-stat-premium">
                  <div className="stat-circle">
                    <span className="stat-number-large">12k+</span>
                  </div>
                  <div className="stat-label">Developers reached<br />via courses & tools</div>
                </div>
                <div className="impact-stat-premium">
                  <div className="stat-circle">
                    <span className="stat-number-large">15+</span>
                  </div>
                  <div className="stat-label">Internships<br />funded this year</div>
                </div>
              </div>

              <div className="impact-divider"></div>

              <div className="tax-note-premium">
                <span className="tax-icon">💡</span>
                <div>
                  <strong>Fiscally sponsored project</strong>
                  <p>Donations are tax-deductible in the US/EU (receipt provided)</p>
                </div>
              </div>

              <div className="progress-bar-premium">
                <div className="progress-label">
                  <span>Annual fundraising goal</span>
                  <span>$85,000 raised of $150,000</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: '56.6%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Ways to Support */}
          <div className="support-ways-premium">
            <h3 className="support-title-premium">
              <span className="title-icon">🌟</span>
              Other ways to support
            </h3>
            <div className="support-grid-premium">
              <div className="support-card-premium">
                <div className="support-icon">💻</div>
                <h4>GitHub Sponsor</h4>
                <p>Sponsor our open source work directly on GitHub</p>
                <Link href="https://github.com/spurvancelabs" className="support-link">
                  Sponsor on GitHub →
                </Link>
              </div>
              <div className="support-card-premium">
                <div className="support-icon">🏦</div>
                <h4>Bank Transfer / Crypto</h4>
                <p>Contact us for wire details or crypto addresses</p>
                <Link href="/contact" className="support-link">
                  Request details →
                </Link>
              </div>
              <div className="support-card-premium">
                <div className="support-icon">🏢</div>
                <h4>Corporate Matching</h4>
                <p>Double your impact — many employers match donations</p>
                <Link href="/contact" className="support-link">
                  Learn more →
                </Link>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="donor-testimonials-premium">
            <h3 className="testimonials-title-premium">
              <span className="title-icon">💬</span>
              What our donors say
            </h3>
            <div className="testimonials-grid-premium">
              <div className="testimonial-donor-premium">
                <div className="donor-quote">"</div>
                <p>Supporting Spurvance Labs is investing in Pakistan's tech future. Their open source work is world-class."</p>
                <div className="donor-info">
                  <strong>Ali Raza</strong>
                  <span>Software Engineer, Microsoft</span>
                </div>
              </div>
              <div className="testimonial-donor-premium">
                <div className="donor-quote">"</div>
                <p>The transparency and impact of their programs made me a monthly donor. Highly recommended."</p>
                <div className="donor-info">
                  <strong>Sarah Khan</strong>
                  <span>Tech Lead, Google</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    </>
  )
}