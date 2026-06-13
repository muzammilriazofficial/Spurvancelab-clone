'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import '@/styles/courses.css'

const coursesData = [
  { id: 1, title: "Kubernetes & Cloud Native Fundamentals", description: "Master containers, orchestration, and production-grade K8s patterns. Includes hands-on with EKS and GKE.", category: "cloud-native", duration: "6 weeks", level: "Intermediate", icon: "☸️", seatsOpen: true, slug: "kubernetes-cloud-native", featured: true },
  { id: 2, title: "LLM Engineering & RAG Systems", description: "Build retrieval-augmented generation pipelines, fine-tune open-source LLMs, deploy with vLLM and LangChain.", category: "ai-ml", duration: "8 weeks", level: "Advanced", icon: "🧠", seatsOpen: false, slug: "llm-engineering", featured: true },
  { id: 3, title: "Open Source Contribution Mastery", description: "Learn Git workflows, maintainer best practices, and how to contribute to CNCF, Apache, and real-world projects.", category: "opensource", duration: "5 weeks", level: "Intermediate", icon: "🔓", seatsOpen: false, slug: "opensource-contribution", featured: false },
  { id: 4, title: "DevSecOps Pipeline & Zero Trust", description: "GitHub Actions, Tekton, security scanning, policy-as-code, and zero-trust architecture with SPIFFE/SPIRE.", category: "devsecops", duration: "7 weeks", level: "Advanced", icon: "🛡️", seatsOpen: false, slug: "devsecops", featured: false },
  { id: 5, title: "Production AI/ML with MLOps", description: "Feature stores, model monitoring, Kubeflow, and MLflow. Deploy scalable inference endpoints.", category: "ai-ml", duration: "9 weeks", level: "Advanced", icon: "🤖", seatsOpen: false, slug: "production-ai", featured: false },
  { id: 6, title: "Cloud Migration Strategies", description: "Lift & shift, re-platforming, and hybrid cloud architectures. Real case studies from enterprise migrations.", category: "cloud-native", duration: "5 weeks", level: "Intermediate", icon: "☁️", seatsOpen: false, slug: "cloud-migration", featured: false },
  { id: 7, title: "Cybersecurity for Engineers", description: "Zero-trust, threat modeling, secure SDLC, and hands-on with SIEM and SAST tools.", category: "devsecops", duration: "6 weeks", level: "Intermediate", icon: "🔐", seatsOpen: true, slug: "cybersecurity", featured: false },
  { id: 8, title: "Open Source Observability", description: "Build dashboards and alerts with Prometheus, Grafana, OpenTelemetry, and Loki — 100% open source stack.", category: "opensource", duration: "4 weeks", level: "Beginner", icon: "📊", seatsOpen: false, slug: "observability", featured: false },
  { id: 9, title: "Full Stack Web Development", description: "Master React, Next.js, Node.js, databases, and deployment. Build real projects with modern web technologies.", category: "web-dev", duration: "12 weeks", level: "Beginner", icon: "💻", seatsOpen: true, slug: "fullstack-web-dev", featured: true }
]

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [isScrolled, setIsScrolled] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filtered = activeCategory === 'all' 
    ? coursesData 
    : coursesData.filter(c => c.category === activeCategory)

  const categoryLabels: Record<string, string> = {
    'all': 'All Courses',
    'web-dev': 'Web Development',
    'cloud-native': 'Cloud Native',
    'ai-ml': 'AI & Machine Learning',
    'opensource': 'Open Source',
    'devsecops': 'DevSecOps'
  }

  const getLevelColor = (level: string) => {
    switch(level.toLowerCase()) {
      case 'beginner': return '#2c9c84'
      case 'intermediate': return '#e85d04'
      case 'advanced': return '#c7254e'
      default: return '#1e6f5c'
    }
  }

  return (
    <>
      <Header />

      <main>
        {/* Hero Section with Animated Background */}
        <section className="courses-hero-premium">
          <div className="hero-bg-gradient"></div>
          <div className="hero-particles">
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
            <div className="particle"></div>
          </div>
          <div className="container">
            <div className="breadcrumb-premium">
              <a href="/">Home</a>
              <span className="separator">✦</span>
              <span>Courses</span>
            </div>
            <h1 className="hero-title-premium">
              Master the future of
              <span className="gradient-text"> engineering</span>
            </h1>
            <p className="hero-desc-premium">
              Learn open-source, cloud-native, AI/ML, and cybersecurity directly from industry practitioners.
              Self-paced, project-based, and aligned with enterprise best practices.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">12+</span>
                <span className="stat-label">Expert-led courses</span>
              </div>
              <div className="stat">
                <span className="stat-number">2k+</span>
                <span className="stat-label">Active learners</span>
              </div>
              <div className="stat">
                <span className="stat-number">96%</span>
                <span className="stat-label">Satisfaction rate</span>
              </div>
            </div>
            <div className="filter-tabs-premium">
              {['all', 'web-dev', 'cloud-native', 'ai-ml', 'opensource', 'devsecops'].map((cat) => (
                <button 
                  key={cat}
                  className={`filter-btn-premium ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {categoryLabels[cat]}
                  {activeCategory === cat && <span className="active-indicator"></span>}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <div className="courses-section-premium">
          <div className="container">
            {filtered.length === 0 ? (
              <div className="empty-message-premium">
                <div className="empty-icon">🔍</div>
                <h3>No courses found</h3>
                <p>We couldn't find any courses matching this category.</p>
                <button onClick={() => setActiveCategory('all')} className="reset-btn-premium">
                  Browse all courses
                </button>
              </div>
            ) : (
              <>
                <div className="courses-header-premium">
                  <div className="results-count">
                    <span className="count-badge">{filtered.length}</span>
                    <span className="count-text">{filtered.length === 1 ? 'Course' : 'Courses'} available</span>
                  </div>
                  <div className="view-toggle">
                    <button className="view-btn active">Grid</button>
                    <button className="view-btn">List</button>
                  </div>
                </div>
                
                <div className="courses-grid-premium">
                  {filtered.map((course, index) => (
                    <Link 
                      href={course.seatsOpen ? `/courses/${course.slug}` : '#'} 
                      key={course.id}
                      className={`course-link-premium ${!course.seatsOpen ? 'disabled' : ''}`}
                      onMouseEnter={() => setHoveredCard(course.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <div className={`course-card-premium ${!course.seatsOpen ? 'closed' : ''} ${course.featured ? 'featured' : ''}`}>
                        <div className="card-glow"></div>
                        
                        {course.featured && (
                          <div className="featured-badge">
                            ⭐ Featured
                          </div>
                        )}
                        
                        <div className="card-header">
                          <div className="course-icon-premium">
                            {course.icon}
                          </div>
                          <div className="course-level-premium" style={{ backgroundColor: getLevelColor(course.level) }}>
                            {course.level}
                          </div>
                        </div>
                        
                        <h3 className="course-title-premium">{course.title}</h3>
                        <p className="course-desc-premium">{course.description}</p>
                        
                        <div className="course-meta-premium">
                          <div className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10"/>
                              <polyline points="12 6 12 12 16 14"/>
                            </svg>
                            <span>{course.duration}</span>
                          </div>
                          <div className="meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                            </svg>
                            <span>{course.level}</span>
                          </div>
                        </div>
                        
                        <div className={`enroll-btn-premium ${course.seatsOpen ? 'open' : 'closed'}`}>
                          {course.seatsOpen ? (
                            <>
                              <span>Enroll now</span>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                              </svg>
                            </>
                          ) : (
                            <>
                              <span>Join waitlist</span>
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="12" y1="8" x2="12" y2="16"/>
                                <line x1="8" y1="12" x2="16" y2="12"/>
                              </svg>
                            </>
                          )}
                        </div>
                        
                        {!course.seatsOpen && (
                          <div className="waitlist-overlay">
                            <span>Limited seats • Next batch coming soon</span>
                          </div>
                        )}
                        
                        <div className="card-shine"></div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Premium CTA Section */}
        <div className="cta-section-premium">
          <div className="container">
            <div className="cta-card-premium">
              <div className="cta-glow"></div>
              <div className="cta-content">
                <h2>Ready to level up your team?</h2>
                <p>Get custom training programs tailored to your organization's needs.</p>
                <div className="cta-buttons">
                  <Link href="/contact" className="cta-primary">
                    Request corporate training
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Link>
                  <Link href="/contact" className="cta-secondary">
                    Schedule a call
                  </Link>
                </div>
              </div>
              <div className="cta-stats">
                <div className="stat-item">
                  <span className="stat-value">50+</span>
                  <span className="stat-label">Enterprise clients</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">100%</span>
                  <span className="stat-label">Money-back guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}