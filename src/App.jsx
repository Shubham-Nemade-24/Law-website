import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <nav className="nav">
          <div className="logo">
            <img src="/Law-firm-logo.png" alt="LawFirm Pro" className="logo-img" />
            <span>LawFirm Pro</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#cases">Cases</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-background">
          <img src="/law_photo.avif" alt="Law Office" className="hero-bg-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1>Aiming To Provide High-Quality Legal Consultancy</h1>
          <p>We approach each problem with three essential elements: strategic thinking, creative solutions, and proven results that deliver justice for our clients.</p>
          <button className="cta-button">
            <span>Free Consultation</span>
            <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="practice-areas" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Practice Areas</h2>
            <p className="section-subtitle">Gain the insights, advice and tools to achieve your mission-critical priorities with our comprehensive legal services</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3>Car Accidents</h3>
              <p>Expert representation for vehicle accident cases. We fight for maximum compensation for medical bills, lost wages, and pain and suffering.</p>
              <button className="read-more-btn">Read More</button>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3>Business Contracts</h3>
              <p>Comprehensive contract drafting, review, and negotiation services to protect your business interests and ensure legal compliance.</p>
              <button className="read-more-btn">Read More</button>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3>Family Law</h3>
              <p>Compassionate legal guidance for divorce, custody, adoption, and other family matters during life's most challenging moments.</p>
              <button className="read-more-btn">Read More</button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <div className="section-header">
                <h2>About Our Law Firm</h2>
                <h3>We have more than 20 years of experience and have successfully resolved over 2,000 cases.</h3>
              </div>
              <p>Our dedicated team of legal professionals combines decades of experience with innovative approaches to deliver exceptional results. We understand that every case is unique and requires personalized attention to achieve the best possible outcome.</p>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">20+</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">2000+</div>
                  <div className="stat-label">Cases Resolved</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">98%</div>
                  <div className="stat-label">Success Rate</div>
                </div>
              </div>
              <button className="cta-button">More About Us</button>
            </div>
            <div className="about-image">
              <img src="/about_img.avif" alt="Professional Legal Team" className="about-img" />
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="how-we-help">
        <div className="container">
          <div className="section-header">
            <h2>How Can We Help?</h2>
            <p className="section-subtitle">We equip leaders from strategy through execution with comprehensive legal solutions</p>
          </div>
          
          <div className="help-grid">
            <div className="help-item">
              <div className="help-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3>Seeing Things Differently</h3>
              <p>Our unique perspective and innovative legal strategies help us find solutions others might miss, ensuring the best outcomes for our clients.</p>
            </div>
            
            <div className="help-item">
              <div className="help-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3>Freedom to Succeed</h3>
              <p>We remove legal obstacles and provide clear pathways forward, giving you the freedom to focus on what matters most to you.</p>
            </div>
            
            <div className="help-item">
              <div className="help-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3>For Businesses</h3>
              <p>Specialized corporate legal services that protect your business interests while enabling growth and innovation in today's competitive market.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Talk to us! We promise we can help you!</h2>
            <p>You can trust us to get you the justice you deserve. Our experienced team is ready to fight for your rights.</p>
            <button className="cta-button large">
              <span>Make an Appointment</span>
              <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="case-studies" id="cases">
        <div className="container">
          <div className="section-header">
            <h2>Case Studies</h2>
            <p className="section-subtitle">We equip leaders from strategy through case execution with proven results</p>
            <button className="view-all-btn">All Case Studies</button>
          </div>
          
          <div className="cases-grid">
            <div className="case-card">
              <div className="case-number">01</div>
              <h3>$2.5 Million in Document Review Settlement</h3>
              <p>Corporate Litigation</p>
              <div className="case-result">Won</div>
            </div>
            
            <div className="case-card">
              <div className="case-number">02</div>
              <h3>Comprehensive Legal Discovery Services</h3>
              <p>Class Action Defense</p>
              <div className="case-result">Won</div>
            </div>
            
            <div className="case-card">
              <div className="case-number">03</div>
              <h3>Liberia: Firing Back at Firestone</h3>
              <p>International Law</p>
              <div className="case-result">Won</div>
            </div>
            
            <div className="case-card">
              <div className="case-number">04</div>
              <h3>Wrongful Death: A Long Battle Won</h3>
              <p>Personal Injury</p>
              <div className="case-result">Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>REQUEST Free Consultation</h2>
              <p>Thanks for your interest. Ready to book an appointment with our legal experts?</p>
              <div className="contact-details">
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+91 8767847306</span>
                </div>
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>contact@lawfirmpro.com</span>
                </div>
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>123 Legal Street, Law City, LC 12345</span>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-row">
                  <input type="text" placeholder="Your Full Name" required />
                  <input type="email" placeholder="Your Email Address" required />
                </div>
                <div className="form-row">
                  <input type="tel" placeholder="Your Phone Number" required />
                  <select required>
                    <option value="">Select Service</option>
                    <option value="car-accident">Car Accident</option>
                    <option value="business-contract">Business Contract</option>
                    <option value="family-law">Family Law</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <textarea placeholder="Tell us about your legal matter..." required></textarea>
                <button type="submit" className="cta-button">
                  <span>Send Message</span>
                  <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <img src="/Law-firm-logo.png" alt="LawFirm Pro" className="footer-logo-img" />
                <span>LawFirm Pro</span>
              </div>
              <p>Professional legal services with over 20 years of experience. We fight for justice and deliver results.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#cases">Cases</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Car Accidents</a></li>
                <li><a href="#services">Business Contracts</a></li>
                <li><a href="#services">Family Law</a></li>
                <li><a href="#contact">Free Consultation</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul>
                <li>+91 8767847306</li>
                <li>shubhamnemade@lawfirmpro.com</li>
                <li>123 Legal Street, Law City</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 LawFirm Pro. All rights reserved. | Professional Legal Services</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App