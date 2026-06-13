import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import '@/styles/services.css'

export default function Services() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="services-hero-premium">
          <div className="hero-bg-premium"></div>
          <div className="hero-particles-premium">
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
            <div className="particle-premium"></div>
          </div>
          <div className="container">
            <div className="breadcrumb-premium">
              <Link href="/">Home</Link>
              <span className="separator">✦</span>
              <span>Services</span>
            </div>
            <h1 className="hero-title-premium">
              Engineering solutions that scale<br />
              <span className="gradient-text">— from concept to production</span>
            </h1>
            <p className="hero-desc-premium">
              We partner with enterprises, startups, and public sector to deliver cloud-native infrastructure, 
              AI integration, and world-class development teams.
            </p>
            <div className="hero-cta-premium">
              <Link href="/contact" className="cta-primary-premium">
                Start a project
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>
              <Link href="#services" className="cta-secondary-premium">
                Explore services
              </Link>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <div className="process-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">HOW WE PARTNER</span>
              <h2 className="section-title-premium">From strategy to 24/7 operations</h2>
              <p className="section-sub-premium">A proven methodology that ensures successful delivery every time</p>
            </div>
            <div className="process-steps-premium">
              <div className="step-premium">
                <div className="step-number-premium">01</div>
                <div className="step-content-premium">
                  <h3>Discovery & audit</h3>
                  <p>Deep-dive into your architecture, team, and business goals to identify opportunities and challenges.</p>
                </div>
              </div>
              <div className="step-premium">
                <div className="step-number-premium">02</div>
                <div className="step-content-premium">
                  <h3>Delivery roadmap</h3>
                  <p>Agile sprints, transparent milestones, and weekly reviews to keep everyone aligned.</p>
                </div>
              </div>
              <div className="step-premium">
                <div className="step-number-premium">03</div>
                <div className="step-content-premium">
                  <h3>Build & integrate</h3>
                  <p>Production-ready code, infrastructure as code, and comprehensive knowledge transfer.</p>
                </div>
              </div>
              <div className="step-premium">
                <div className="step-number-premium">04</div>
                <div className="step-content-premium">
                  <h3>Optimize & scale</h3>
                  <p>Ongoing SRE, cost optimization, and continuous evolution of your systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Services */}
        <div className="detailed-services-premium" id="services">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">WHAT WE OFFER</span>
              <h2 className="section-title-premium">Comprehensive engineering services</h2>
              <p className="section-sub-premium">Tailored solutions for every stage of your digital journey</p>
            </div>

            <div className="service-block-premium">
              <div className="service-icon-premium">🏛️</div>
              <div className="service-content-premium">
                <h3>Enterprise Consulting</h3>
                <p>Strategic technology roadmaps, architecture reviews, and digital transformation planning for organizations at any scale. We help you align technical decisions with long-term business goals, reduce technical debt, and adopt modern engineering practices.</p>
                <div className="keyword-list-premium">
                  <span className="keyword-premium">Architecture Review</span>
                  <span className="keyword-premium">Tech Strategy</span>
                  <span className="keyword-premium">Digital Transformation</span>
                  <span className="keyword-premium">Legacy Modernization</span>
                </div>
              </div>
              <div className="service-visual-premium">
                <span className="visual-icon">📐</span>
                <span className="visual-label">Strategy-first</span>
              </div>
            </div>

            <div className="service-block-premium reverse">
              <div className="service-icon-premium">⚙️</div>
              <div className="service-content-premium">
                <h3>Custom Development</h3>
                <p>Full-stack engineering teams that ship production code. From MVPs to enterprise platforms, we build what you need — with modern stacks (Go, Rust, TypeScript, Python), scalable APIs, and battle-tested DevOps. We embed or build dedicated squads.</p>
                <div className="keyword-list-premium">
                  <span className="keyword-premium">Full-Stack Teams</span>
                  <span className="keyword-premium">DevOps & SRE</span>
                  <span className="keyword-premium">QA & Testing</span>
                  <span className="keyword-premium">API Design</span>
                </div>
              </div>
              <div className="service-visual-premium">
                <span className="visual-icon">🛠️</span>
                <span className="visual-label">Ship faster</span>
              </div>
            </div>

            <div className="service-block-premium">
              <div className="service-icon-premium">☁️</div>
              <div className="service-content-premium">
                <h3>Cloud Migration</h3>
                <p>Seamless migration from on-premise to cloud with zero downtime. Multi-cloud strategies and cost optimization included. We handle lift & shift, re-platforming, or full re-architecture — with proven runbooks and infrastructure-as-code.</p>
                <div className="keyword-list-premium">
                  <span className="keyword-premium">Lift & Shift</span>
                  <span className="keyword-premium">Re-platforming</span>
                  <span className="keyword-premium">Cost Optimization</span>
                  <span className="keyword-premium">AWS/Azure/GCP</span>
                </div>
              </div>
              <div className="service-visual-premium">
                <span className="visual-icon">📦→☁️</span>
                <span className="visual-label">Zero downtime</span>
              </div>
            </div>

            <div className="service-block-premium reverse">
              <div className="service-icon-premium">🧠</div>
              <div className="service-content-premium">
                <h3>AI Integration</h3>
                <p>Integrate LLMs, computer vision, and predictive analytics into your existing products without rebuilding from scratch. We build RAG pipelines, fine-tune open-source models, and deploy at the edge or cloud with MLOps best practices.</p>
                <div className="keyword-list-premium">
                  <span className="keyword-premium">LLM Integration</span>
                  <span className="keyword-premium">Computer Vision</span>
                  <span className="keyword-premium">MLOps</span>
                  <span className="keyword-premium">Generative AI</span>
                </div>
              </div>
              <div className="service-visual-premium">
                <span className="visual-icon">🤖</span>
                <span className="visual-label">Production AI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Section */}
        <div className="trust-section-premium">
          <div className="container">
            <div className="trust-card-premium">
              <div className="trust-header-premium">
                <span className="section-tag-premium dark">WHY ENTERPRISES TRUST US</span>
                <h2 className="trust-title-premium">Engineering excellence baked into every engagement</h2>
              </div>
              <div className="trust-grid-premium">
                <div className="trust-item-premium">
                  <div className="trust-icon-premium">🔓</div>
                  <h4>Open source first</h4>
                  <p>No vendor lock-in</p>
                </div>
                <div className="trust-item-premium">
                  <div className="trust-icon-premium">⚡</div>
                  <h4>99.99% SLA</h4>
                  <p>Resilient infra</p>
                </div>
                <div className="trust-item-premium">
                  <div className="trust-icon-premium">🛡️</div>
                  <h4>SOC 2 Type II</h4>
                  <p>Security by design</p>
                </div>
                <div className="trust-item-premium">
                  <div className="trust-icon-premium">🌍</div>
                  <h4>Pakistan-built</h4>
                  <p>Global delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="testimonials-section-premium">
          <div className="container">
            <div className="section-header-premium">
              <span className="section-tag-premium">CLIENT SUCCESS</span>
              <h2 className="section-title-premium">What our clients say</h2>
            </div>
            <div className="testimonials-grid-premium">
              <div className="testimonial-card-premium">
                <div className="testimonial-quote-premium">"</div>
                <p>Spurvance Labs transformed our cloud infrastructure. Their team's expertise in Kubernetes and AWS saved us 40% on operational costs.</p>
                <div className="testimonial-author-premium">
                  <strong>Sarah Ahmed</strong>
                  <span>CTO, TechCorp</span>
                </div>
              </div>
              <div className="testimonial-card-premium">
                <div className="testimonial-quote-premium">"</div>
                <p>The AI integration they delivered exceeded our expectations. Our customer support efficiency improved by 60% within 3 months.</p>
                <div className="testimonial-author-premium">
                  <strong>Usman Raza</strong>
                  <span>Product Lead, InnovateAI</span>
                </div>
              </div>
              <div className="testimonial-card-premium">
                <div className="testimonial-quote-premium">"</div>
                <p>True partners in our digital transformation journey. Their open source first approach gave us complete control over our stack.</p>
                <div className="testimonial-author-premium">
                  <strong>Fatima Khan</strong>
                  <span>VP Engineering, ScaleUp</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="cta-section-premium">
          <div className="container">
            <div className="cta-card-premium">
              <div className="cta-glow-premium"></div>
              <div className="cta-content-premium">
                <h3>Ready to accelerate your engineering?</h3>
                <p>Talk to our solutions architects — no pressure, just honest technical advice.</p>
                <div className="cta-buttons-premium">
                  <Link href="/contact" className="cta-primary-large-premium">
                    Schedule a consultation
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Link>
                  <Link href="/contact" className="cta-secondary-premium">
                    Contact sales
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