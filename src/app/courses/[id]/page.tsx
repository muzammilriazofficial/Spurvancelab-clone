'use client'

import { useParams } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import '@/styles/courses.css'

const coursesData = [
  { id: 1, title: "Kubernetes & Cloud Native Fundamentals", description: "Master containers, orchestration, and production-grade K8s patterns. Includes hands-on with EKS and GKE.", category: "cloud-native", duration: "6 weeks", level: "Intermediate", icon: "☸️", seatsOpen: true, slug: "kubernetes-cloud-native", heroIcon: "☸️", heroTitle: "Kubernetes & Cloud Native Fundamentals", heroDesc: "Master containers, orchestration, and production-grade K8s patterns. Hands-on with EKS and GKE deployment strategies.", price: "Rs 15,000", modules: ["Docker Deep Dive", "K8s Architecture", "Pods & Controllers", "Services & Networking", "Storage Management", "Security & RBAC", "Helm Charts", "EKS/GKE Deployment", "Monitoring & Logging", "Production Patterns"], projects: ["Deploy scalable webapp on EKS", "Helm chart for microservice", "K8s monitoring dashboard"], schedule: "Mon-Wed-Fri · 7-9 PM PKT" },
  { id: 2, title: "LLM Engineering & RAG Systems", description: "Build retrieval-augmented generation pipelines, fine-tune open-source LLMs, deploy with vLLM and LangChain.", category: "ai-ml", duration: "8 weeks", level: "Advanced", icon: "🧠", seatsOpen: false, slug: "llm-engineering", heroIcon: "🧠", heroTitle: "LLM Engineering & RAG Systems", heroDesc: "Build retrieval-augmented generation pipelines, fine-tune open-source LLMs, and deploy with vLLM and LangChain.", price: "Rs 25,000", modules: ["LLM Fundamentals", "RAG Architecture", "LangChain Framework", "Prompt Engineering", "Vector Databases", "Fine-tuning LLMs", "vLLM Deployment", "Evaluation & Testing", "Production Optimization"], projects: ["Custom RAG chatbot", "Fine-tuned domain LLM", "LLM API service"], schedule: "Tue-Thu-Sat · 8-10 PM PKT" },
  { id: 3, title: "Open Source Contribution Mastery", description: "Learn Git workflows, maintainer best practices, and how to contribute to CNCF, Apache, and real-world projects.", category: "opensource", duration: "5 weeks", level: "Intermediate", icon: "🔓", seatsOpen: false, slug: "opensource-contribution", heroIcon: "🔓", heroTitle: "Open Source Contribution Mastery", heroDesc: "Learn Git workflows, maintainer best practices, and contribute to CNCF, Apache, and real-world projects.", price: "Rs 8,000", modules: ["Git Advanced Workflows", "CNCF Projects", "Apache Ecosystem", "Maintainer Skills", "Documentation", "Testing Strategies", "Issue Triage"], projects: ["Contribute to Kubernetes", "Apache project PR", "Maintained OSS repo"], schedule: "Mon-Wed-Fri · 6-8 PM PKT" },
  { id: 4, title: "DevSecOps Pipeline & Zero Trust", description: "GitHub Actions, Tekton, security scanning, policy-as-code, and zero-trust architecture with SPIFFE/SPIRE.", category: "devsecops", duration: "7 weeks", level: "Advanced", icon: "🛡️", seatsOpen: false, slug: "devsecops", heroIcon: "🛡️", heroTitle: "DevSecOps Pipeline & Zero Trust", heroDesc: "GitHub Actions, Tekton, security scanning, policy-as-code, and zero-trust architecture with SPIFFE/SPIRE.", price: "Rs 18,000", modules: ["CI/CD Fundamentals", "GitHub Actions", "Tekton Pipelines", "Security Scanning", "Policy-as-Code", "SPIFFE/SPIRE", "Compliance Automation", "Incident Response"], projects: ["Secure CI/CD pipeline", "Policy engine", "Zero-trust deployment"], schedule: "Tue-Thu-Sat · 7-9 PM PKT" },
  { id: 5, title: "Production AI/ML with MLOps", description: "Feature stores, model monitoring, Kubeflow, and MLflow. Deploy scalable inference endpoints.", category: "ai-ml", duration: "9 weeks", level: "Advanced", icon: "🤖", seatsOpen: false, slug: "production-ai", heroIcon: "🤖", heroTitle: "Production AI/ML with MLOps", heroDesc: "Feature stores, model monitoring, Kubeflow, and MLflow. Deploy scalable inference endpoints.", price: "Rs 30,000", modules: ["MLOps Fundamentals", "Feature Stores", "Kubeflow Pipelines", "MLflow Tracking", "Model Serving", "Monitoring", "A/B Testing", "Scalability", "Cost Optimization"], projects: ["ML pipeline with Kubeflow", "Feature store implementation", "Scalable inference API"], schedule: "Mon-Wed-Fri · 8-10 PM PKT" },
  { id: 6, title: "Cloud Migration Strategies", description: "Lift & shift, re-platforming, and hybrid cloud architectures. Real case studies from enterprise migrations.", category: "cloud-native", duration: "5 weeks", level: "Intermediate", icon: "☁️", seatsOpen: false, slug: "cloud-migration", heroIcon: "☁️", heroTitle: "Cloud Migration Strategies", heroDesc: "Lift & shift, re-platforming, and hybrid cloud architectures. Real case studies from enterprise migrations.", price: "Rs 12,000", modules: ["Migration Patterns", "Hybrid Architectures", "Cost Optimization", "Enterprise Case Studies", "Security Considerations", "Testing & Validation"], projects: ["Migration plan document", "Hybrid deployment", "Cost analysis tool"], schedule: "Mon-Tue-Wed · 6-8 PM PKT" },
  { id: 7, title: "Cybersecurity for Engineers", description: "Zero-trust, threat modeling, secure SDLC, and hands-on with SIEM and SAST tools.", category: "devsecops", duration: "6 weeks", level: "Intermediate", icon: "🔐", seatsOpen: true, slug: "cybersecurity", heroIcon: "🔐", heroTitle: "Cybersecurity for Engineers", heroDesc: "Zero-trust, threat modeling, secure SDLC, and hands-on with SIEM and SAST tools.", price: "Rs 15,000", modules: ["Threat Modeling", "Secure SDLC", "SIEM Tools", "SAST/DAST", "Zero Trust Architecture", "Incident Response", "Compliance Frameworks"], projects: ["Security audit tool", "SIEM dashboard", "Threat model report"], schedule: "Tue-Thu-Sat · 6-8 PM PKT" },
  { id: 8, title: "Open Source Observability", description: "Build dashboards and alerts with Prometheus, Grafana, OpenTelemetry, and Loki — 100% open source stack.", category: "opensource", duration: "4 weeks", level: "Beginner", icon: "📊", seatsOpen: false, slug: "observability", heroIcon: "📊", heroTitle: "Open Source Observability", heroDesc: "Build dashboards and alerts with Prometheus, Grafana, OpenTelemetry, and Loki — 100% open source stack.", price: "Rs 10,000", modules: ["Prometheus Basics", "Grafana Dashboards", "OpenTelemetry", "Loki Logging", "Alerting Strategies", "Performance Metrics"], projects: ["Monitoring stack setup", "Custom dashboards", "Alert manager"], schedule: "Mon-Wed-Fri · 5-7 PM PKT" },
  { id: 9, title: "Full Stack Web Development", description: "Master React, Next.js, Node.js, databases, and deployment. Build real projects with modern web technologies.", category: "web-dev", duration: "12 weeks", level: "Beginner", icon: "💻", seatsOpen: true, slug: "fullstack-web-dev", heroIcon: "💻", heroTitle: "Full Stack Web Development", heroDesc: "Master React, Next.js, Node.js, databases, and deployment. Build real projects with modern web technologies.", price: "Rs 20,000", modules: ["HTML/CSS", "JavaScript", "React", "Next.js", "Node.js", "Databases", "Authentication", "Deployment", "Testing", "Performance"], projects: ["Portfolio website", "E-commerce app", "SaaS application"], schedule: "Mon-Sat · 9-11 PM PKT" }
]

interface Course {
  id: number; 
  title: string; 
  description: string; 
  category: string; 
  duration: string; 
  level: string; 
  icon: string; 
  seatsOpen: boolean; 
  slug: string; 
  heroIcon?: string; 
  heroTitle?: string; 
  heroDesc?: string; 
  price?: string; 
  modules?: string[]; 
  projects?: string[]; 
  schedule?: string;
}

export default function CourseDetail() {
  const params = useParams()
  const slug = params?.id as string
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const course = coursesData.find((c: Course) => c.slug === slug) as Course

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const form = e.target as HTMLFormElement
    const name = (form.elements.namedItem('studentName') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('studentEmail') as HTMLInputElement).value.trim()
    
    if (!name || !email || !email.includes('@')) {
      alert("Please provide full name and valid email address.")
      setIsSubmitting(false)
      return
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitted(true)
    form.reset()
    setTimeout(() => setSubmitted(false), 5000)
    setIsSubmitting(false)
  }

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const faqs = [
    { question: "Is the course fully in Urdu?", answer: "Yes, every live session and explanation is in Urdu / Hinglish for absolute clarity." },
    { question: "What if I miss a live class?", answer: "All Google Meet sessions are recorded and shared within 24h. You get lifetime access to all recordings." },
    { question: "Is the internship guaranteed?", answer: "Top-performing students receive a 1-month free internship at Spurvance Labs with a verifiable certificate." },
    { question: "Can I pay in installments?", answer: "Yes, flexible payment plans available. Select installment in the form." }
  ]

  if (!course) {
    return (
      <>
        <Header />
        <main className="not-found-premium">
          <div className="container">
            <div className="not-found-content">
              <span className="not-found-icon">🔍</span>
              <h1>Course Not Found</h1>
              <p>The course you're looking for doesn't exist or isn't currently available.</p>
              <Link href="/courses" className="back-btn">Browse all courses →</Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="course-hero-premium">
          <div className="hero-bg-premium"></div>
          <div className="container">
            <div className="breadcrumb-premium">
              <Link href="/">Home</Link>
              <span className="separator">›</span>
              <Link href="/courses">Courses</Link>
              <span className="separator">›</span>
              <span>{course.title.split(' ').slice(0, 2).join(' ')}</span>
            </div>
            
            <div className="hero-content-premium">
              <div className="hero-badge-premium">
                <span className="live-badge">🔴 LIVE ON GOOGLE MEET</span>
                <span className="batch-badge">🇵🇰 NEXT BATCH OPEN</span>
              </div>
              <h1 className="hero-title-premium">
                <span className="hero-icon">{course.heroIcon}</span>
                {course.heroTitle}
              </h1>
              <p className="hero-desc-premium">{course.heroDesc}</p>
              
              <div className="hero-meta-premium">
                <div className="meta-item-premium">
                  <span className="meta-icon">📅</span>
                  <span>{course.duration}</span>
                </div>
                <div className="meta-item-premium">
                  <span className="meta-icon">🎥</span>
                  <span>Google Meet</span>
                </div>
                <div className="meta-item-premium">
                  <span className="meta-icon">🇵🇰</span>
                  <span>Urdu Medium</span>
                </div>
                <div className="meta-item-premium">
                  <span className="meta-icon">🎓</span>
                  <span>Certificate + Internship</span>
                </div>
              </div>
              
              <div className="price-tag-premium">
                <span className="price-label">Investment</span>
                <span className="price-value">{course.price}</span>
                <span className="price-note">Full payment | Installment available</span>
              </div>
              
              <div className="hero-cta-premium">
                <button onClick={scrollToForm} className="cta-primary-premium">
                  Enroll Now
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </button>
                <a href="#curriculum" className="cta-secondary-premium">
                  View Curriculum
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Ticker */}
        <div className="tech-ticker-premium">
          <div className="ticker-wrapper">
            <div className="ticker-track">
              {course.modules?.map((mod: string, i: number) => (
                <span key={i} className="ticker-item">{mod}</span>
              ))}
              {course.modules?.map((mod: string, i: number) => (
                <span key={i + 100} className="ticker-item">{mod}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          {/* Schedule Grid */}
          <div className="schedule-grid-premium">
            <div className="schedule-card-premium">
              <div className="card-icon">📘</div>
              <h3>Course Schedule</h3>
              <div className="schedule-time">{course.schedule}</div>
              <div className="schedule-badge">✓ Live Interactive Sessions</div>
              <p className="schedule-note">🎙️ All sessions recorded & shared within 24h · Lifetime access</p>
            </div>
            <div className="schedule-card-premium">
              <div className="card-icon">⚡</div>
              <h3>Program Details</h3>
              <div className="info-row">
                <span className="info-label">Duration:</span>
                <span className="info-value">{course.duration}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Level:</span>
                <span className="info-value">{course.level}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Category:</span>
                <span className="info-value">{course.category.replace('-', ' ')}</span>
              </div>
              <p className="schedule-note">🎁 Hands-on projects + Certificate of completion</p>
            </div>
          </div>

          {/* Curriculum Section */}
          <div className="curriculum-section-premium" id="curriculum">
            <h2 className="section-title-premium">
              <span className="title-icon">📚</span>
              Curriculum – {course.modules?.length} Comprehensive Modules
            </h2>
            <div className="module-grid-premium">
              {course.modules?.map((mod: string, i: number) => (
                <div className="module-card-premium" key={i}>
                  <div className="module-number">{String(i + 1).padStart(2, '0')}</div>
                  <div className="module-name">{mod}</div>
                </div>
              ))}
            </div>
            <div className="bonus-card-premium">
              <span className="bonus-icon">🎁</span>
              <div>
                <strong>Bonus:</strong> Career guidance, mock interviews, resume reviews, LinkedIn optimization & job placement assistance.
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <h2 className="section-title-premium">
            <span className="title-icon">🛠️</span>
            Real-World Projects You Will Build
          </h2>
          <div className="projects-grid-premium">
            {course.projects?.map((proj: string, i: number) => (
              <div className="project-card-premium" key={i}>
                <div className="project-number">{String(i + 1).padStart(2, '0')}</div>
                <div className="project-content">
                  <h4>{proj}</h4>
                  <p>Hands-on project with source code</p>
                </div>
              </div>
            ))}
          </div>
          <div className="projects-count-premium">
            ✅ {course.projects?.length} major production-grade projects
          </div>

          {/* Instructor Card */}
          <div className="instructor-card-premium">
            <div className="instructor-avatar">
              <span>👨‍🏫</span>
            </div>
            <div className="instructor-info">
              <h3>Muhammad Abdullah</h3>
              <p className="instructor-title">Senior Full Stack Developer & AI Engineer · 5+ Years</p>
              <p className="instructor-bio">
                Specializes in {course.category.replace('-', ' ')} technologies. He teaches practical skills through real-world projects. 
                Urdu medium instruction makes complex concepts crystal clear.
              </p>
              <div className="instructor-stats">
                <span>⭐ 4.9 Rating</span>
                <span>👥 2,500+ Students</span>
                <span>🎯 98% Completion Rate</span>
              </div>
            </div>
          </div>

          {/* Enrollment Section */}
          <h2 className="section-title-premium">
            <span className="title-icon">📌</span>
            Enroll Now – Secure Your Seat
          </h2>
          <div className="enroll-section-premium" ref={formRef}>
            <div className="form-box-premium">
              <h3>Enrollment Application</h3>
              {submitted && (
                <div className="success-message-premium">
                  <span className="success-icon">✓</span>
                  <div>
                    <strong>Application submitted successfully!</strong>
                    <p>You'll receive JazzCash payment instructions within 24 hours.</p>
                  </div>
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <input type="text" name="studentName" placeholder="Full name" required disabled={isSubmitting} />
                <input type="email" name="studentEmail" placeholder="Email address" required disabled={isSubmitting} />
                <input type="tel" name="studentPhone" placeholder="WhatsApp number" disabled={isSubmitting} />
                <select name="paymentPlan" disabled={isSubmitting}>
                  <option value="full">{course.price?.replace('Rs ', '').replace(',000', ',000')} Full Payment</option>
                  <option value="installment">Installment – Flexible payments</option>
                </select>
                <textarea name="question" rows={2} placeholder="Any question? (optional)" disabled={isSubmitting}></textarea>
                <button type="submit" className="btn-primary-premium" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    'Submit application →'
                  )}
                </button>
              </form>
              <p className="form-note-premium">
                After submitting, you'll receive JazzCash details & next steps via email/WhatsApp.
              </p>
            </div>
            
            <div className="info-box-premium">
              <h3>📱 Prefer WhatsApp?</h3>
              <a href="https://wa.me/923294171505" className="btn-wa-premium">
                Message us directly →
              </a>
              <hr className="divider-premium" />
              <h4>💸 JazzCash Details</h4>
              <div className="payment-details">
                <p><strong>Account Title:</strong> Muhammad Adnan Khaver</p>
                <p><strong>JazzCash Number:</strong> 0333-4899190</p>
                <p><strong>Full Payment:</strong> {course.price}</p>
                <p><strong>Installment:</strong> Flexible payment plans available</p>
              </div>
              <div className="how-to-enroll-premium">
                <span className="how-icon">🔁</span>
                <div>
                  <strong>How to enroll:</strong>
                  <p>Fill form → Make payment → Attach screenshot in form confirmation → Receive Google Meet link before batch starts.</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="faq-section-premium">
            <h2 className="section-title-premium">
              <span className="title-icon">❓</span>
              Frequently Asked Questions
            </h2>
            <div className="faq-grid-premium">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className={`faq-item-premium ${activeFaq === index ? 'active' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <div className="faq-question-premium">
                    <span className="faq-icon">📌</span>
                    <strong>{faq.question}</strong>
                    <span className="faq-toggle">{activeFaq === index ? '−' : '+'}</span>
                  </div>
                  <div className="faq-answer-premium">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bottom-cta-premium">
            <h2>Enroll in {course.title.split(' ').slice(0, 2).join(' ')}</h2>
            <p>{course.price} · Google Meet · Urdu Medium · {course.duration}</p>
            <button onClick={scrollToForm} className="bottom-cta-btn-premium">
              Secure Your Seat →
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}