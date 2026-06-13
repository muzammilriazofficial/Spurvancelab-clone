'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import '@/styles/enroll.css'

const coursesCatalog = [
  { 
    id: 1, 
    title: "Kubernetes & Cloud Native Fundamentals", 
    description: "Master containers, orchestration, and production-grade K8s patterns with hands-on EKS and GKE labs.", 
    duration: "6 weeks", 
    level: "Intermediate", 
    price: "$299", 
    priceNum: 299,
    icon: "☸️",
    features: ["Lifetime access", "Hands-on labs", "Certificate", "Community access"],
    students: 1245,
    rating: 4.8
  },
  { 
    id: 2, 
    title: "LLM Engineering & RAG Systems", 
    description: "Build RAG pipelines, fine-tune open-source LLMs, deploy with vLLM and LangChain in production.", 
    duration: "8 weeks", 
    level: "Advanced", 
    price: "$399", 
    priceNum: 399,
    icon: "🧠",
    features: ["Lifetime access", "GPU credits", "Certificate", "1-on-1 mentorship"],
    students: 892,
    rating: 4.9
  },
  { 
    id: 3, 
    title: "Open Source Contribution Mastery", 
    description: "Git workflows, maintainer best practices, and how to contribute to CNCF, Apache, and real-world projects.", 
    duration: "5 weeks", 
    level: "Intermediate", 
    price: "$199", 
    priceNum: 199,
    icon: "🔓",
    features: ["Lifetime access", "PR reviews", "Certificate", "Contributor badge"],
    students: 2341,
    rating: 4.7
  },
  { 
    id: 4, 
    title: "DevSecOps Pipeline & Zero Trust", 
    description: "GitHub Actions, security scanning, policy-as-code, and zero-trust architecture with SPIFFE/SPIRE.", 
    duration: "7 weeks", 
    level: "Advanced", 
    price: "$349", 
    priceNum: 349,
    icon: "🛡️",
    features: ["Lifetime access", "Security tools", "Certificate", "Industry case studies"],
    students: 567,
    rating: 4.8
  },
  { 
    id: 5, 
    title: "Production AI/ML with MLOps", 
    description: "Feature stores, Kubeflow, MLflow, and scalable inference endpoints for production ML systems.", 
    duration: "9 weeks", 
    level: "Advanced", 
    price: "$449", 
    priceNum: 449,
    icon: "🤖",
    features: ["Lifetime access", "Cloud credits", "Certificate", "Portfolio project"],
    students: 723,
    rating: 4.9
  }
]

export default function Enroll() {
  const [selectedCourseId, setSelectedCourseId] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showDiscount, setShowDiscount] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    paymentMethod: 'card'
  })

  const selectedCourse = coursesCatalog.find(c => c.id === selectedCourseId)

  useEffect(() => {
    const timer = setTimeout(() => setShowDiscount(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const { name, email } = formData
    
    if (!name || !email || !email.includes('@')) {
      alert("Please enter your full name and a valid email address.")
      setIsSubmitting(false)
      return
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitted(true)
    setFormData({ name: '', email: '', country: '', paymentMethod: 'card' })
    setTimeout(() => setSubmitted(false), 5000)
    setIsSubmitting(false)
  }

  const discountedPrice = selectedCourse ? Math.round(selectedCourse.priceNum * 0.85) : 0

  return (
    <>
      <Header />

      <main className="enroll-main">
        <div className="enroll-container">
          {/* Left Column - Course Selection */}
          <div className="enroll-left">
            <div className="enroll-header">
              <div className="breadcrumb">
                <a href="/">Home</a>
                <span className="separator">›</span>
                <span>Enroll</span>
              </div>
              <h1>Choose your<br />learning path</h1>
              <p>Select a course and start your journey with industry experts</p>
            </div>

            <div className="courses-list">
              {coursesCatalog.map(course => (
                <div 
                  key={course.id}
                  className={`course-option ${selectedCourseId === course.id ? 'selected' : ''}`}
                  onClick={() => setSelectedCourseId(course.id)}
                >
                  <div className="course-option-icon">{course.icon}</div>
                  <div className="course-option-content">
                    <div className="course-option-header">
                      <h3>{course.title}</h3>
                      <span className="course-option-price">{course.price}</span>
                    </div>
                    <p className="course-option-desc">{course.description}</p>
                    <div className="course-option-meta">
                      <span>⏱️ {course.duration}</span>
                      <span>{course.level}</span>
                      <span>👥 {course.students}+ students</span>
                    </div>
                    <div className="course-option-rating">
                      <span className="stars">★</span>
                      <span className="rating-value">{course.rating}</span>
                      <span className="rating-label">(1.2k reviews)</span>
                    </div>
                  </div>
                  {selectedCourseId === course.id && (
                    <div className="selected-check">✓</div>
                  )}
                </div>
              ))}
            </div>

            <div className="guarantee-card">
              <div className="guarantee-icon">🎓</div>
              <div className="guarantee-content">
                <h4>30-day money-back guarantee</h4>
                <p>Not satisfied? Get a full refund within 30 days, no questions asked.</p>
              </div>
            </div>
          </div>

          {/* Right Column - Enrollment Form */}
          <div className="enroll-right">
            <div className="enroll-card">
              <div className="selected-course-preview">
                <div className="preview-header">
                  <span className="preview-icon">{selectedCourse?.icon}</span>
                  <div className="preview-info">
                    <h3>{selectedCourse?.title}</h3>
                    <p>{selectedCourse?.duration} • {selectedCourse?.level}</p>
                  </div>
                </div>
                <div className="preview-price">
                  {showDiscount && (
                    <div className="discount-badge">
                      <span>🎉 15% off!</span>
                    </div>
                  )}
                  <div className="price-container">
                    {showDiscount ? (
                      <>
                        <span className="original-price">{selectedCourse?.price}</span>
                        <span className="discounted-price">${discountedPrice}</span>
                      </>
                    ) : (
                      <span className="current-price">{selectedCourse?.price}</span>
                    )}
                  </div>
                </div>
              </div>

              {submitted && (
                <div className="success-toast">
                  <div className="toast-icon">✓</div>
                  <div className="toast-content">
                    <strong>Enrollment submitted!</strong>
                    <p>Check your email for confirmation and access details.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="enrollment-form">
                <div className="form-section">
                  <h4>Personal information</h4>
                  
                  <div className="form-group">
                    <label>Full name *</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required 
                      placeholder="e.g., Ali Raza"
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Email address *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                      placeholder="ali@example.com"
                      disabled={isSubmitting}
                    />
                    <span className="input-hint">We'll send course access and updates here</span>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Country</label>
                      <input 
                        type="text" 
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        placeholder="Pakistan / USA / etc"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="form-group">
                      <label>Payment method</label>
                      <select 
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                      >
                        <option value="card">💳 Credit / Debit card</option>
                        <option value="bank">🏦 Bank transfer</option>
                        <option value="paypal">💰 PayPal</option>
                        <option value="crypto">₿ Cryptocurrency</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h4>What's included</h4>
                  <div className="features-list">
                    {selectedCourse?.features.map((feature, idx) => (
                      <div key={idx} className="feature-item">
                        <span className="feature-check">✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-summary">
                  <div className="summary-row">
                    <span>Course price</span>
                    <span>{selectedCourse?.price}</span>
                  </div>
                  {showDiscount && (
                    <div className="summary-row discount">
                      <span>Early bird discount (15%)</span>
                      <span>-${Math.round((selectedCourse?.priceNum || 0) * 0.15)}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>${showDiscount ? discountedPrice : selectedCourse?.priceNum}</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="enroll-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span>Secure enrollment</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </>
                  )}
                </button>

                <div className="secure-badge">
                  <span className="lock-icon">🔒</span>
                  <span>Secure SSL encrypted checkout</span>
                </div>

                <div className="trust-badges">
                  <span>✓ 30-day refund</span>
                  <span>✓ Lifetime access</span>
                  <span>✓ Certificate included</span>
                </div>
              </form>
            </div>

            <div className="testimonial">
              <div className="testimonial-quote">"</div>
              <p>The Kubernetes course transformed my career. Got promoted within 3 months of completing!</p>
              <div className="testimonial-author">
                <strong>Sarah Ahmed</strong>
                <span>Senior DevOps Engineer, TechCorp</span>
              </div>
              <div className="testimonial-rating">
                <span>★★★★★</span>
                <span>5.0</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="enroll-footer">
        <div className="enroll-container">
          <div className="footer-content">
            <div className="footer-brand">
              <strong>Spurvance Labs</strong>
              <p>Open source • Remote first</p>
            </div>
            <div className="footer-links">
              <a href="mailto:info@spurvancelabs.com">info@spurvancelabs.com</a>
              <a href="https://wa.me/923294171505">+92 329 4171505</a>
            </div>
            <div className="footer-copyright">
              © 2026 Spurvance Labs. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}