'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import '@/styles/globals.css'

export default function CourseDetail() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const name = (form.elements.namedItem('studentName') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('studentEmail') as HTMLInputElement).value.trim()
    
    if (!name || !email || !email.includes('@')) {
      alert("Please provide full name and valid email address.")
      return
    }
    alert(`✅ Application submitted, ${name}! We'll send JazzCash payment instructions to ${email} within 24 hours. Check your WhatsApp as well.`)
    form.reset()
  }

  return (
    <>
      <Header />

      <main>
        <div className="container">
          <div className="hero">
            <div className="live-badge">🇵🇰 LIVE ON GOOGLE MEET · NEXT BATCH OPEN</div>
            <h1>Full Stack Web Dev <br />+ AI Engineering Bootcamp</h1>
            <p style={{ fontSize: '1.2rem', maxWidth: '720px', margin: '0 auto' }}>
              Urdu medium live bootcamp — React, Next.js, Node.js, AI Engineering, TypeScript, Docker. Build real projects, learn real skills.
            </p>
            <div className="hero-meta">
              <span>📅 3 Months</span>
              <span>🎥 Google Meet</span>
              <span>🇵🇰 Urdu Medium</span>
              <span>🎓 Certificate + Internship</span>
            </div>
            <div className="price-tag"><strong>Rs 20,000</strong> full payment &nbsp;|&nbsp; 3× Rs 7,000 installments</div>
          </div>
        </div>

        <div className="tech-ticker">
          <div className="ticker-content">
            <span>React</span> <span>Next.js</span> <span>Node.js</span> <span>TypeScript</span> <span>Tailwind</span> <span>MongoDB</span> <span>PostgreSQL</span> <span>Git</span> <span>Docker</span> <span>Vercel</span> <span>Supabase</span> <span>Stripe</span> <span>Prisma</span> <span>OpenAI</span>
            <span>React</span> <span>Next.js</span> <span>Node.js</span> <span>TypeScript</span> <span>Tailwind</span> <span>MongoDB</span> <span>PostgreSQL</span> <span>Git</span> <span>Docker</span> <span>Vercel</span> <span>Supabase</span> <span>Stripe</span> <span>Prisma</span> <span>OpenAI</span>
          </div>
        </div>

        <div className="container">
          <div className="schedule-grid">
            <div className="schedule-card">
              <h3>📘 Month 1 &amp; 2: Foundation &amp; Core</h3>
              <div className="day-row"><span>Monday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Tuesday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Wednesday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Thursday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Friday</span> OFF</div>
              <div className="day-row"><span>Saturday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Sunday</span> OFF</div>
            </div>
            <div className="schedule-card">
              <h3>⚡ Month 3: Advanced + AI Engineering</h3>
              <div className="day-row"><span>Monday – Saturday</span> ✓ 9-11 PM PKT</div>
              <div className="day-row"><span>Sunday</span> Extended 2h+ session</div>
              <p style={{ marginTop: '20px' }}>🎙️ All sessions recorded & shared within 24h · Lifetime access</p>
            </div>
          </div>

          <div className="curriculum">
            <h2>📚 Curriculum – 23 Modules / 3-Month Path</h2>
            <div className="module-grid">
              <div className="module-card"><strong>🌐 Module 00:</strong> Internet + Git/GitHub Setup (7 topics)</div>
              <div className="module-card"><strong>🏷️ Module 01:</strong> HTML (12 topics)</div>
              <div className="module-card"><strong>🎨 Module 02:</strong> CSS (14 topics)</div>
              <div className="module-card"><strong>💨 Module 03:</strong> Tailwind + Bootstrap (5 topics)</div>
              <div className="module-card"><strong>🎨 Module 13:</strong> Figma to Code / UI Engineering (6 topics)</div>
              <div className="module-card"><strong>⚙️ Module 04:</strong> Advanced JS (14 topics)</div>
              <div className="module-card"><strong>⚛️ Module 05:</strong> React JS (13 topics)</div>
              <div className="module-card"><strong>▲ Module 09:</strong> Next.js (9 topics)</div>
              <div className="module-card"><strong>🔷 Module 10:</strong> TypeScript (8 topics)</div>
              <div className="module-card"><strong>🌍 Module 16:</strong> i18n + React Query (3 topics)</div>
              <div className="module-card"><strong>☁️ Module 06:</strong> Supabase (8 topics)</div>
              <div className="module-card"><strong>🚀 Module 07:</strong> Express.js (10 topics)</div>
              <div className="module-card"><strong>🍃 Module 08:</strong> MongoDB + Mongoose (11 topics)</div>
              <div className="module-card"><strong>🗄️ Module 14:</strong> Prisma ORM (7 topics)</div>
              <div className="module-card"><strong>🤖 Module 15:</strong> Custom LLMs + AI Systems (9 topics)</div>
              <div className="module-card"><strong>🧩 Module 19:</strong> Google Stitch / UI+AI (4 topics)</div>
              <div className="module-card"><strong>🛠️ Module 12:</strong> AI Dev Tools (6 topics)</div>
              <div className="module-card"><strong>🚢 Module 11:</strong> Deployment (8 topics)</div>
              <div className="module-card"><strong>🐳 Module 17:</strong> Docker Basics (6 topics)</div>
              <div className="module-card"><strong>💳 Module 18:</strong> Stripe Payments (6 topics)</div>
              <div className="module-card"><strong>🏗️ Module 20:</strong> System Design for Juniors (5 topics)</div>
              <div className="module-card"><strong>⚡ Module 21:</strong> Performance Optimization (5 topics)</div>
              <div className="module-card"><strong>🏁 Module 22:</strong> Real World Project Architecture (5 topics)</div>
            </div>
            <p style={{ marginTop: '28px' }}>🎁 <strong>Bonus:</strong> Career guidance, mock interviews, resume reviews, LinkedIn optimization &amp; job placement assistance.</p>
          </div>

          <h2>🛠️ Real-World Projects You Will Build</h2>
          <div className="projects-grid">
            <div className="project-card"><strong>01 Portfolio + Blog CMS</strong><br />Dynamic content management system</div>
            <div className="project-card"><strong>02 E-Commerce Platform</strong><br />Cart, checkout, JazzCash/Stripe</div>
            <div className="project-card"><strong>03 Real-time Chat App</strong><br />WebSocket, rooms, notifications</div>
            <div className="project-card"><strong>04 Task Management Dashboard</strong><br />Kanban board, drag-and-drop</div>
            <div className="project-card"><strong>05 Full Stack SaaS App</strong><br />Subscription, admin panel, payments</div>
          </div>
          <p style={{ marginTop: '-20px', marginBottom: '40px' }}>✅ 40+ hands-on coding exercises + 5 major production-grade projects</p>

          <div className="instructor-card">
            <div style={{ flex: 1, textAlign: 'center' }}><span style={{ fontSize: '5rem' }}>👨‍🏫</span></div>
            <div style={{ flex: 3 }}>
              <h3>Muhammad Abdullah</h3>
              <p style={{ color: '#1e6f5c', fontWeight: 600 }}>Senior Full Stack Developer &amp; AI Engineer · 5+ Years</p>
              <p>Specializes in React, Next.js, Node.js, and AI integration. He teaches practical skills through real-world projects. Urdu medium instruction makes complex concepts crystal clear.</p>
            </div>
          </div>

          <h2>📌 Enroll Now – Secure Your Seat</h2>
          <div className="enroll-section">
            <div className="form-box">
              <h3>Enrollment Application</h3>
              <form id="bootcampEnrollForm" onSubmit={handleSubmit}>
                <input type="text" name="studentName" placeholder="Full name" required />
                <input type="email" name="studentEmail" placeholder="Email address" required />
                <input type="tel" name="studentPhone" placeholder="WhatsApp number" />
                <select name="paymentPlan">
                  <option value="full">Full Payment – Rs 20,000</option>
                  <option value="installment">Installment – 3 x Rs 7,000</option>
                </select>
                <textarea name="question" rows={2} placeholder="Any question? (optional)"></textarea>
                <button type="submit" className="btn-primary">Submit application →</button>
              </form>
              <p style={{ fontSize: '0.75rem', marginTop: '12px' }}>After submitting, you'll receive JazzCash details & next steps via email/WhatsApp.</p>
            </div>
            <div className="info-box">
              <h3>📱 Prefer WhatsApp?</h3>
              <a href="https://wa.me/923234567890" className="btn-wa">Message us directly →</a>
              <hr style={{ margin: '16px 0' }} />
              <h4>💸 JazzCash Details</h4>
              <p><strong>Account Title:</strong> Muhammad Adnan Khaver</p>
              <p><strong>JazzCash Number:</strong> 0333-4899190</p>
              <p><strong>Full Payment:</strong> Rs 20,000</p>
              <p><strong>Installment:</strong> First Rs 7,000 + 2 monthly payments</p>
              <p style={{ marginTop: '16px', fontSize: '0.9rem' }}>
                🔁 <strong>How to enroll:</strong> Fill form → Make payment → Attach screenshot in form confirmation → Receive Google Meet link before batch starts.
              </p>
            </div>
          </div>

          <div style={{ margin: '60px 0' }}>
            <h2>❓ Frequently Asked Questions</h2>
            <div className="faq-item"><strong>Is the course fully in Urdu?</strong><br />Yes, every live session and explanation is in Urdu / Hinglish for absolute clarity.</div>
            <div className="faq-item"><strong>What if I miss a live class?</strong><br />All Google Meet sessions are recorded and shared within 24h. You get lifetime access to all recordings.</div>
            <div className="faq-item"><strong>Is the internship guaranteed?</strong><br />Top-performing students receive a 1-month free internship at Spurvance Labs with a verifiable certificate.</div>
            <div className="faq-item"><strong>Can I pay in installments?</strong><br />Yes, 3 monthly payments of Rs 7,000. Select installment in the form.</div>
          </div>

          <div style={{ background: '#0f172a', borderRadius: '48px', textAlign: 'center', color: 'white', padding: '56px 20px', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '2rem' }}>Become a Full Stack Dev.</h2>
            <p>Rs 20,000 full · or 3 × Rs 7,000 installments · Google Meet · Urdu Medium</p>
            <a href="#bootcampEnrollForm" style={{ display: 'inline-block', background: '#e85d04', padding: '14px 36px', borderRadius: '60px', color: 'white', textDecoration: 'none', marginTop: '20px', fontWeight: 700 }}>Secure Your Seat →</a>
          </div>
        </div>
      </main>

      <footer style={{ background: '#0f172a', color: '#a0b3cc', padding: '48px 0', marginTop: '60px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '32px' }}>
            <div><strong>Spurvance Labs</strong><br />Open source · Remote first</div>
            <div><a href="mailto:info@spurvancelabs.com" style={{ color: '#a0b3cc' }}>info@spurvancelabs.com</a><br />+92 329 4171505</div>
            <div>© 2026 Spurvance Labs. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </>
  )
}