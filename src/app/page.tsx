// app/page.js
'use client'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PremiumGlassBackground from '@/components/PremiumGlassBackground'
import InteractiveSmoke from '@/components/InteractiveSmoke'
import { useState, useEffect, useRef } from 'react'
import '@/styles/home.css'

const phrases = [
  'Engineering Excellence,',
  'At Every Layer',
  'Built for Scale',
  'Secure by Design',
]

function RotatingHeading() {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[index]
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayed === current) {
          setTimeout(() => setDeleting(true), 1800)
          return
        }
        setDisplayed(current.slice(0, displayed.length + 1))
      } else {
        if (displayed === '') {
          setDeleting(false)
          setIndex((i) => (i + 1) % phrases.length)
          return
        }
        setDisplayed(current.slice(0, displayed.length - 1))
      }
    }, deleting ? 40 : 70)
    return () => clearTimeout(timeout)
  }, [displayed, deleting, index])

  return (
    <h2 className="section-title" style={{ display: 'inline-block', minHeight: '1.2em' }}>
      <span style={{ borderRight: '2px solid #e85d04', paddingRight: 4 }}>{displayed}</span>
    </h2>
  )
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    let start = 0
    const duration = 1600
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target])

  return (
    <div ref={ref} className="metric">
      {count === target && target === 99.99 ? '99.99' : count}
      {suffix}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero Section with Glass Background */}
      <section className="hero">
        <PremiumGlassBackground />
        <InteractiveSmoke />

        <div className="hero-content">

          <div className="container">
            <div className="tagline">BUILDING DIGITAL PAKISTAN</div>
            <h1>Engineering<br />The Future</h1>
            <div className="sub">
              Open-source infrastructure, enterprise solutions, and world-class engineering talent — all built in Pakistan, for the world.
            </div>
          </div>

        </div>
        <div className="button-group">
            <button className="btn-explorer" >Explore Now</button>
            <button className="btn-secondary" >Watch Demo</button>
          </div>
      </section>

      {/* Rest of your content */}
      <div className="ticker-wrap">
        <div className="ticker">
          <span>OPEN SOURCE</span> <span>CLOUD NATIVE</span> <span>AI/ML</span> <span>DEVOPS</span> <span>CYBERSECURITY</span>
          <span>OPEN SOURCE</span> <span>CLOUD NATIVE</span> <span>AI/ML</span> <span>DEVOPS</span> <span>CYBERSECURITY</span>
          <span>OPEN SOURCE</span> <span>CLOUD NATIVE</span> <span>AI/ML</span> <span>DEVOPS</span> <span>CYBERSECURITY</span>
        </div>
      </div>

      <div className="container">
        <div style={{ marginTop: '96px', textAlign: 'center' }}>
          <RotatingHeading />
          <p className="section-sub">Metrics that define our commitment to quality and innovation.</p>
        </div>

        <div className="cap-grid">
          <div className="cap-card">
            <AnimatedCounter target={50} suffix="+" />
            <div className="cap-title">Active Repositories</div>
            <div className="cap-desc">Open Source First — We believe in building in the open.</div>
          </div>
          <div className="cap-card">
            <AnimatedCounter target={99} suffix=".99%" />
            <div className="cap-title">Uptime SLA</div>
            <div className="cap-desc">Cloud Native Architecture — Kubernetes-native, microservices-based solutions.</div>
          </div>
          <div className="cap-card">
            <div className="metric">SOC 2</div>
            <div className="cap-title">Type II Certified</div>
            <div className="cap-desc">Security by Design — Zero-trust architecture and auditing.</div>
          </div>
          <div className="cap-card">
            <AnimatedCounter target={10} suffix="x" />
            <div className="cap-title">Faster Inference</div>
            <div className="cap-desc">AI & Machine Learning — Production-grade ML pipelines and AI systems.</div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '80px' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ color: '#0f172a', fontWeight: "400", letterSpacing: "-0.03em", fontSize: "3rem" }}>Services</h2>
          <div className="section-sub">What We Do — end-to-end engineering services you can rely on.</div>
        </div>
        <div className="services-grid">
          <div className="service-item">
            <div className="service-number">01</div>
            <h3>Enterprise Consulting</h3>
            <div className="service-desc">Strategic technology roadmaps, architecture reviews, and digital transformation planning for organizations at any scale.</div>
            <div className="keyword-group">
              <span className="keyword">Architecture Review</span>
              <span className="keyword">Tech Strategy</span>
              <span className="keyword">Digital Transformation</span>
            </div>
          </div>
          <div className="service-item">
            <div className="service-number">02</div>
            <h3>Custom Development</h3>
            <div className="service-desc">Full-stack engineering teams that ship production code. From MVPs to enterprise platforms, we build what you need.</div>
            <div className="keyword-group">
              <span className="keyword">Full-Stack Teams</span>
              <span className="keyword">DevOps & SRE</span>
              <span className="keyword">QA & Testing</span>
            </div>
          </div>
          <div className="service-item">
            <div className="service-number">03</div>
            <h3>Cloud Migration</h3>
            <div className="service-desc">Seamless migration from on-premise to cloud with zero downtime. Multi-cloud strategies and cost optimization included.</div>
            <div className="keyword-group">
              <span className="keyword">Lift & Shift</span>
              <span className="keyword">Re-platforming</span>
              <span className="keyword">Cost Optimization</span>
            </div>
          </div>
          <div className="service-item">
            <div className="service-number">04</div>
            <h3>AI Integration</h3>
            <div className="service-desc">Integrate LLMs, computer vision, and predictive analytics into your existing products without rebuilding from scratch.</div>
            <div className="keyword-group">
              <span className="keyword">LLM Integration</span>
              <span className="keyword">Computer Vision</span>
              <span className="keyword">MLOps</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="cta-banner">
          <h2>Ready to Build Something Great?</h2>
          <p>Whether you need a full engineering team or technical solution.</p>
          <a href="./contact" className="cta-button">Schedule a Call →</a>
        </div>
      </div>

      <Footer />


    </>
  )
}