'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useState, useEffect, useRef } from 'react'
import '@/styles/internships.css'

export default function Internships() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [selectedRole, setSelectedRole] = useState('')
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const form = e.target as HTMLFormElement
    const name = (form.elements.namedItem('internName') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('internEmail') as HTMLInputElement).value.trim()
    const role = (form.elements.namedItem('internRole') as HTMLSelectElement).value
    const reason = (form.elements.namedItem('internReason') as HTMLTextAreaElement).value.trim()
    
    if (!name || !email || !role || !reason) {
      alert("Please fill all required fields (name, email, role, and reason).")
      setIsSubmitting(false)
      return
    }
    if (!email.includes('@')) {
      alert("Enter a valid email address.")
      setIsSubmitting(false)
      return
    }
    
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true)
      form.reset()
      setSelectedRole('')
      setTimeout(() => setSubmitted(false), 5000)
      setIsSubmitting(false)
    }, 1000)
  }

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const faqs = [
    {
      question: "Is the internship paid?",
      answer: "Yes, all internships include a competitive monthly stipend plus reimbursement for any work-related expenses such as internet and hardware if needed."
    },
    {
      question: "Can I apply if I'm a freshman or self-taught?",
      answer: "Absolutely. We value skills and passion over degrees. Show us your projects, GitHub contributions, or any work that demonstrates your abilities."
    },
    {
      question: "Do I need to be based in Pakistan?",
      answer: "Preference is given to Pakistan-based talent, but exceptional remote candidates from other regions are welcome to apply."
    },
    {
      question: "Will I get a full-time offer after internship?",
      answer: "High performers often receive return offers. Currently, 60% of our junior engineers started as interns with us."
    },
    {
      question: "What is the typical duration of internship?",
      answer: "Internships typically last 3-6 months, with flexible start dates and the possibility of extension based on performance."
    }
  ]

  const roles = [
    {
      title: "Software Engineering Intern (Cloud/Backend)",
      location: "📍 Remote (PK timezone)",
      commitment: "⚡ Full-time / part-time",
      tech: "🛠️ Go, Python, K8s, AWS",
      description: "Build and scale cloud infrastructure, work on distributed systems, and contribute to open source projects."
    },
    {
      title: "AI/ML Engineering Intern",
      location: "📍 Remote",
      commitment: "⚡ 3-6 months",
      tech: "🧠 LLMs, PyTorch, RAG, LangChain",
      description: "Develop AI-powered features, fine-tune models, and build RAG pipelines for real-world applications."
    },
    {
      title: "Frontend / Open Source UI Intern",
      location: "📍 Remote",
      commitment: "⚡ flexible hours",
      tech: "🎨 React, Next.js, Tailwind, TypeScript",
      description: "Build beautiful, performant user interfaces and contribute to our open source design system."
    },
    {
      title: "DevOps & SRE Intern",
      location: "📍 Remote (Pakistan)",
      commitment: "⚡ 4 months",
      tech: "🔧 Terraform, Prometheus, CI/CD, Kubernetes",
      description: "Automate infrastructure, improve observability, and build deployment pipelines."
    }
  ]

  return (
    <>
      <Header />

      <main>
        {/* Hero Section with Animated Background */}
        <section className="intern-hero-premium">
          <div className="hero-bg-premium"></div>
          <div className="hero-particles-premium">
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
          </div>
          <div className="container">
            <div className="breadcrumb-premium">
              <a href="/">Home</a>
              <span className="separator">✦</span>
              <span>Internships</span>
            </div>
            <h1 className="hero-title-premium">
              Launch your<br />
              <span className="gradient-text">engineering career</span>
            </h1>
            <p className="hero-desc-premium">
              Paid, remote-friendly internships where you contribute to open-source, cloud infrastructure, 
              and AI products — not mock projects.
            </p>
            <div className="hero-cta-premium">
              <button onClick={scrollToForm} className="cta-primary-premium">
                Apply now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
              <a href="#roles" className="cta-secondary-premium">
                View open roles
              </a>
            </div>
            <div className="hero-stats-premium">
              <div className="stat-premium">
                <span className="stat-number-premium">95%</span>
                <span className="stat-label-premium">Intern satisfaction</span>
              </div>
              <div className="stat-premium">
                <span className="stat-number-premium">60%</span>
                <span className="stat-label-premium">Full-time conversion</span>
              </div>
              <div className="stat-premium">
                <span className="stat-number-premium">50+</span>
                <span className="stat-label-premium">Interns trained</span>
              </div>
            </div>
          </div>
        </section>

        {/* Why Section */}
        <div className="why-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">Why choose us</span>
              <h2 className="section-title-premium">Intern like an engineer,<br />not a trainee</h2>
              <p className="section-sub-premium">We treat interns like junior engineers. You'll ship code, review PRs, and own features with mentorship from industry veterans.</p>
            </div>
            <div className="benefits-grid-premium">
              <div className="benefit-card-premium">
                <div className="benefit-icon-premium">💰</div>
                <h3>Competitive stipend</h3>
                <p>Monthly stipend + performance bonuses. Remote stipend for hardware/internet if needed.</p>
                <div className="benefit-glow"></div>
              </div>
              <div className="benefit-card-premium">
                <div className="benefit-icon-premium">🧑‍💻</div>
                <h3>Real-world impact</h3>
                <p>Work on production-grade code used by enterprises and open source communities.</p>
                <div className="benefit-glow"></div>
              </div>
              <div className="benefit-card-premium">
                <div className="benefit-icon-premium">🎓</div>
                <h3>Learning budget</h3>
                <p>Access to cloud certifications, courses, and conferences — fully sponsored.</p>
                <div className="benefit-glow"></div>
              </div>
              <div className="benefit-card-premium">
                <div className="benefit-icon-premium">🌍</div>
                <h3>Remote-first culture</h3>
                <p>Join from anywhere in Pakistan or internationally. Flexible hours, async collaboration.</p>
                <div className="benefit-glow"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Roles Section */}
        <div className="roles-section-premium" id="roles">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">Open positions</span>
              <h2 className="section-title-premium">Find your perfect role</h2>
              <p className="section-sub-premium">Rolling applications — typically 3-6 months duration, with potential for full-time conversion.</p>
            </div>
            <div className="roles-grid-premium">
              {roles.map((role, index) => (
                <div key={index} className="role-card-premium">
                  <div className="role-badge-premium">Open for applications</div>
                  <h3 className="role-title-premium">{role.title}</h3>
                  <p className="role-description-premium">{role.description}</p>
                  <div className="role-meta-premium">
                    <span>{role.location}</span>
                    <span>{role.commitment}</span>
                    <span>{role.tech}</span>
                  </div>
                  <button onClick={scrollToForm} className="role-apply-btn-premium">
                    Apply now
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Application Form Section */}
        <div className="apply-section-premium" id="apply" ref={formRef}>
          <div className="container">
            <div className="form-wrapper-premium">
              <div className="form-header-premium">
                <div className="form-icon-premium">📝</div>
                <h2>Start your journey with us</h2>
                <p>Tell us about yourself and what excites you. We read every application carefully.</p>
              </div>
              
              {submitted && (
                <div className="success-message-premium">
                  <div className="success-icon">✓</div>
                  <div className="success-content">
                    <h4>Application submitted successfully!</h4>
                    <p>Our talent team will review your application and get back to you within 5-7 business days.</p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="internship-form-premium">
                <div className="form-row-premium">
                  <div className="form-group-premium">
                    <label>Full name *</label>
                    <input type="text" name="internName" required placeholder="Ayesha Khan" disabled={isSubmitting} />
                  </div>
                  <div className="form-group-premium">
                    <label>Email address *</label>
                    <input type="email" name="internEmail" required placeholder="ayesha@university.edu" disabled={isSubmitting} />
                  </div>
                </div>
                
                <div className="form-row-premium">
                  <div className="form-group-premium">
                    <label>Which role are you applying for? *</label>
                    <select name="internRole" required value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} disabled={isSubmitting}>
                      <option value="">Select role</option>
                      <option>Software Engineering Intern (Cloud/Backend)</option>
                      <option>AI/ML Engineering Intern</option>
                      <option>Frontend / Open Source UI Intern</option>
                      <option>DevOps & SRE Intern</option>
                    </select>
                  </div>
                  <div className="form-group-premium">
                    <label>GitHub / Portfolio / LinkedIn (URL)</label>
                    <input type="url" name="internPortfolio" placeholder="https://github.com/yourusername" disabled={isSubmitting} />
                  </div>
                </div>
                
                <div className="form-group-premium">
                  <label>Why do you want to intern with us? *</label>
                  <textarea name="internReason" rows={4} placeholder="Share your interest in open source, cloud, or AI... What projects have you worked on? What excites you about our work?" required disabled={isSubmitting}></textarea>
                </div>
                
                <div className="form-row-premium">
                  <div className="form-group-premium">
                    <label>Earliest start date</label>
                    <input type="text" placeholder="e.g., July 2026 or immediate" disabled={isSubmitting} />
                  </div>
                  <div className="form-group-premium">
                    <label>Current university/year (optional)</label>
                    <input type="text" placeholder="e.g., NUST - 3rd year" disabled={isSubmitting} />
                  </div>
                </div>
                
                <button type="submit" className="submit-btn-premium" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner-premium"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit application
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </>
                  )}
                </button>
                <div className="form-note-premium">
                  We'll respond within 5–7 business days. No agencies, please.
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">Got questions?</span>
              <h2 className="section-title-premium">Frequently asked questions</h2>
              <p className="section-sub-premium">Everything you need to know about interning at Spurvance Labs</p>
            </div>
            <div className="faq-grid-premium">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faq-item-premium ${activeFaq === index ? 'active' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <div className="faq-question-premium">
                    <span className="faq-icon">🔹</span>
                    <h3>{faq.question}</h3>
                    <span className="faq-toggle">{activeFaq === index ? '−' : '+'}</span>
                  </div>
                  <div className="faq-answer-premium">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bottom-cta-premium">
          <div className="container">
            <div className="cta-card-bottom-premium">
              <h3>Ready to build the future?</h3>
              <p>Join a team that values innovation, collaboration, and continuous learning.</p>
              <button onClick={scrollToForm} className="cta-bottom-btn">
                Apply for internship
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}