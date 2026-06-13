import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import '@/styles/about.css'

export default function About() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="about-hero-premium">
          <div className="hero-bg-premium"></div>
          <div className="hero-orb-premium"></div>
          <div className="hero-orb-premium second"></div>
          <div className="container">
            <div className="breadcrumb-premium">
              <Link href="/">Home</Link>
              <span className="separator">◆</span>
              <span>About</span>
            </div>
            <h1 className="hero-title-premium">
              Building the open-source<br />
              <span className="gradient-text">future from Pakistan</span>
            </h1>
            <p className="hero-desc-premium">
              We are engineers, architects, and open-source contributors on a mission to put Pakistan 
              on the global map of secure, cloud-native, and AI-driven infrastructure.
            </p>
            <div className="hero-scroll-premium">
              <span className="scroll-text">Discover our story</span>
              <span className="scroll-arrow">↓</span>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <div className="mission-section-premium">
          <div className="container">
            <div className="mission-grid-premium">
              <div className="mission-content-premium">
                <div className="section-badge-premium">OUR MISSION</div>
                <h2 className="mission-title-premium">
                  Engineering for impact,<br />
                  <span className="highlight">not just code.</span>
                </h2>
                <div className="mission-text-premium">
                  <p>Spurvance Labs was founded to bridge the gap between exceptional Pakistani engineering talent and world-class product development. We don't just build software — we build resilient, open systems that power enterprises, startups, and digital public infrastructure.</p>
                  <p>With a remote-first culture and deep roots in Lahore & Islamabad, our team contributes to major open-source projects while delivering enterprise-grade reliability. From zero-trust security to LLM integration, we are shaping the next generation of digital Pakistan.</p>
                  <p>We believe that sustainable tech comes from transparency, collaboration, and rigorous engineering. Every line of code we write either becomes open source or is built on open foundations.</p>
                </div>
                <div className="mission-quote-premium">
                  <span className="quote-icon">"</span>
                  <p>We're not just building software — we're building an ecosystem where Pakistani engineers can compete and collaborate globally.</p>
                  <cite>— Founder's Note</cite>
                </div>
              </div>
              <div className="mission-stats-premium">
                <div className="stat-card-premium">
                  <div className="stat-number-premium">50+</div>
                  <div className="stat-label-premium">Open source repositories & tools</div>
                  <div className="stat-trend">↑ 200% YoY</div>
                </div>
                <div className="stat-card-premium">
                  <div className="stat-number-premium">99.99%</div>
                  <div className="stat-label-premium">Uptime across critical systems</div>
                  <div className="stat-trend">Enterprise grade</div>
                </div>
                <div className="stat-card-premium">
                  <div className="stat-number-premium">SOC 2</div>
                  <div className="stat-label-premium">Type II certified — Security first</div>
                  <div className="stat-trend">Audited annually</div>
                </div>
                <div className="stat-card-premium">
                  <div className="stat-number-premium">4+</div>
                  <div className="stat-label-premium">Years of distributed engineering excellence</div>
                  <div className="stat-trend">And growing</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="values-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <div className="section-badge-premium">CORE VALUES</div>
              <h2 className="section-title-premium">The principles we live by</h2>
              <p className="section-sub-premium">Openness, excellence, and radical responsibility define our culture.</p>
            </div>
            <div className="values-grid-premium">
              <div className="value-card-premium">
                <div className="value-icon-premium">🔓</div>
                <div className="value-glow-premium"></div>
                <h3>Open Source First</h3>
                <p>Whenever possible, we build in public, contribute upstream, and share knowledge freely to elevate the whole ecosystem.</p>
                <div className="value-link-premium">Learn more →</div>
              </div>
              <div className="value-card-premium">
                <div className="value-icon-premium">⚡</div>
                <div className="value-glow-premium"></div>
                <h3>Cloud Native DNA</h3>
                <p>Kubernetes, serverless, and infrastructure-as-code — we treat operations as an engineering discipline.</p>
                <div className="value-link-premium">Learn more →</div>
              </div>
              <div className="value-card-premium">
                <div className="value-icon-premium">🛡️</div>
                <div className="value-glow-premium"></div>
                <h3>Security by Design</h3>
                <p>Zero-trust architecture, automated audits, and end-to-end encryption are baked in, never bolted on.</p>
                <div className="value-link-premium">Learn more →</div>
              </div>
              <div className="value-card-premium">
                <div className="value-icon-premium">🌍</div>
                <div className="value-glow-premium"></div>
                <h3>Global from Day One</h3>
                <p>We serve clients across US, Europe, and MENA while proudly engineering from Pakistan.</p>
                <div className="value-link-premium">Learn more →</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="timeline-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <div className="section-badge-premium">OUR JOURNEY</div>
              <h2 className="section-title-premium">The path to excellence</h2>
            </div>
            <div className="timeline-premium">
              <div className="timeline-item-premium">
                <div className="timeline-year">2022</div>
                <div className="timeline-content">
                  <h4>Founded with a vision</h4>
                  <p>Spurvance Labs began as a small team of engineers passionate about open source and cloud-native technologies.</p>
                </div>
              </div>
              <div className="timeline-item-premium">
                <div className="timeline-year">2023</div>
                <div className="timeline-content">
                  <h4>First enterprise clients</h4>
                  <p>Secured partnerships with US and European enterprises, delivering cloud migration and DevSecOps solutions.</p>
                </div>
              </div>
              <div className="timeline-item-premium">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h4>SOC 2 Certification</h4>
                  <p>Achieved SOC 2 Type II compliance, establishing trust and security at enterprise scale.</p>
                </div>
              </div>
              <div className="timeline-item-premium">
                <div className="timeline-year">2025</div>
                <div className="timeline-content">
                  <h4>Global expansion</h4>
                  <p>Grew to 50+ open source repositories, trained 12,000+ developers, and expanded to international markets.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="team-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <div className="section-badge-premium">MEET THE TEAM</div>
              <h2 className="section-title-premium">Core leadership & engineering</h2>
              <p className="section-sub-premium">A lean, high-trust team of builders, backed by open-source contributors worldwide.</p>
            </div>
            <div className="team-grid-premium">
              <div className="team-card-premium">
                <div className="team-avatar-premium">
                  <span>👩‍💻</span>
                  <div className="team-status"></div>
                </div>
                <h3 className="team-name-premium">Sara Tariq</h3>
                <div className="team-role-premium">CTO, Cloud Infrastructure</div>
                <div className="team-social-premium">
                  <Link href="#">in</Link>
                  <Link href="#">gh</Link>
                  <Link href="#">tw</Link>
                </div>
              </div>
              <div className="team-card-premium">
                <div className="team-avatar-premium">
                  <span>👨‍🔧</span>
                  <div className="team-status"></div>
                </div>
                <h3 className="team-name-premium">Bilal Ahmed</h3>
                <div className="team-role-premium">Head of AI/ML</div>
                <div className="team-social-premium">
                  <Link href="#">in</Link>
                  <Link href="#">gh</Link>
                  <Link href="#">tw</Link>
                </div>
              </div>
              <div className="team-card-premium">
                <div className="team-avatar-premium">
                  <span>🧠</span>
                  <div className="team-status"></div>
                </div>
                <h3 className="team-name-premium">Omar Raza</h3>
                <div className="team-role-premium">Open Source Program Manager</div>
                <div className="team-social-premium">
                  <Link href="#">in</Link>
                  <Link href="#">gh</Link>
                  <Link href="#">tw</Link>
                </div>
              </div>
              <div className="team-card-premium">
                <div className="team-avatar-premium">
                  <span>🔐</span>
                  <div className="team-status"></div>
                </div>
                <h3 className="team-name-premium">Zara Hussain</h3>
                <div className="team-role-premium">Security & SRE Lead</div>
                <div className="team-social-premium">
                  <Link href="#">in</Link>
                  <Link href="#">gh</Link>
                  <Link href="#">tw</Link>
                </div>
              </div>
            </div>
            <p className="team-footer-premium">
              + a distributed crew of engineers, designers, and researchers across 4 cities.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="about-cta-premium">
          <div className="container">
            <div className="cta-card-premium">
              <div className="cta-bg-premium"></div>
              <div className="cta-content-premium">
                <h3>Join the journey — build with purpose</h3>
                <p>Whether you're an open-source contributor, a future client, or a partner, we'd love to connect.</p>
                <div className="cta-buttons-premium">
                  <Link href="/contact" className="cta-primary-about">
                    Talk to our team
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Link>
                  <Link href="/careers" className="cta-secondary-about">
                    View open positions
                  </Link>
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