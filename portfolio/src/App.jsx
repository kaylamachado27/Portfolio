import { useState, useEffect } from 'react';
import PDFViewer from './components/PDFViewer';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Remove hash from URL
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    // Prevent browser scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Force scroll to top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  console.log('App render, menuOpen:', menuOpen);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <a href="#" className="logo">Kayla Machado</a>
          <button
            className="menu-toggle"
            onClick={(e) => {
              e.preventDefault();
              console.log('Menu clicked, before:', menuOpen);
              setMenuOpen(prev => {
                console.log('Setting menuOpen to:', !prev);
                return !prev;
              });
            }}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#internship" onClick={() => setMenuOpen(false)}>Internship</a>
            <a href="#startup" onClick={() => setMenuOpen(false)}>Startup</a>
            <a href="#product" onClick={() => setMenuOpen(false)}>R&D Project</a>
            <a href="#seminar" onClick={() => setMenuOpen(false)}>Seminar</a>
            <a href="#certificates" onClick={() => setMenuOpen(false)}>Certificates</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contacts</a>
            <a
              href="/assets/Kayla Machado - Resume.pdf"
              className="download-btn nav-download"
              download
            >
              Download CV
            </a>
          </nav>
          <a
            href="/assets/Kayla Machado - Resume.pdf"
            className="download-btn desktop-download"
            download
          >
            Download CV
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="about">
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-subtitle">Food Innovation & Product Development Portfolio</p>
            <h1 className="hero-title">Kayla Machado</h1>
            <p className="hero-description">4th-year Dietetics & Nutrition student</p>
            <a
              href="/assets/Kayla Machado - Resume.pdf"
              className="download-btn"
              download
            >
              Download CV
            </a>
          </div>
          <div className="hero-visual">
            <div className="hero-image-container">
              <img
                src="/assets/Kayla_Machado_-_Foto_fundo_branco-removebg-preview.png"
                alt="Kayla Machado"
                className="hero-photo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ITAU Section */}
      <section className="section ftaj-section" id="internship">
        <div className="ftaj-content">
          <div className="section-header">
            <h2 className="section-title">ITAU Internship at Beatriz Ângelo Hospital</h2>
            <p className="section-subtitle">
              Hospital Catering - food safety monitoring + plant-based project implementation in real institutional settings.
            </p>
          </div>

          <div className="ftaj-cards">
            <div className="ftaj-card">
              <img src="/assets/foto_c_constanca.jpg" alt="Plant-based project" className="ftaj-card-img" />
              <div className="ftaj-card-content">
                <h4>Plant-based project implementation</h4>
                <p>Shadowing & Assisting Chef–Dietitian Constança dos Santos.</p>
                <p className="ftaj-stat">2 hospital units & 2 institutional events with themed vegan coffee breaks</p>
              </div>
            </div>

            <div className="ftaj-card">
              <img src="/assets/haccp.jpg" alt="HACCP" className="ftaj-card-img" />
              <div className="ftaj-card-content">
                <h4>HACCP monitoring & verification</h4>
                <p className="ftaj-stat">3 temperature control & 5 daily checklists & 1 monthly audit</p>
              </div>
            </div>

            <div className="ftaj-card">
              <img src="/assets/cozinha_hospital.jpg" alt="Hospital production" className="ftaj-card-img" />
              <div className="ftaj-card-content">
                <h4>Hospital production under service pressure + internal training</h4>
                <p className="ftaj-stat">4 sessions • 14 topics • groups of 1–8 staff</p>
              </div>
            </div>
          </div>

          <div className="ftaj-hygiene">
            <h3>Personal Hygiene Essentials Box Initiative</h3>
            <p>Unexpected hygiene needs at work can be stressful and disrupt performance so I created a box with essential hygiene items (pads, tampons, deodorant) for occasional staff need.</p>
          </div>

          <div className="ftaj-feedback">
            <h3>Feedback from Internship Coordinator</h3>
            <div className="quote-box">
              <p>
                "Thank you from me and from all of us, because you did really well and you promoted interesting initiatives, such as the little box with hygiene products, as well as your availability for the training sessions and for the OSH topic, where you went around speaking with people and asking them about their footwear."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* USolutions Section */}
      <section className="section usolutions-section" id="startup">
        <div className="usolutions-content">
          <div className="section-header">
            <h2 className="section-title">U!Innovate - Climate Neutrality & Startup</h2>
          </div>

          <div className="logos-grid">
            <img src="/assets/image.png" alt="U!REKA" className="partner-logo" />
            <img src="/assets/image1.png" alt="Climate KIC" className="partner-logo" />
            <img src="/assets/funded_by_EU.png" alt="Funded by the European Union" className="partner-logo" />
            <img src="/assets/image2.png" alt="Escola Superior de Saúde de Lisboa" className="partner-logo" />
            <img src="/assets/image3.png" alt="ISKL" className="partner-logo" />
            <img src="/assets/image4.png" alt="Politécnico de Lisboa" className="partner-logo" />
            <img src="/assets/image5.png" alt="U!Innovate" className="partner-logo" />
          </div>
        </div>
      </section>

      {/* USolutions Gallery */}
      <section className="section usolutions-gallery-section">
        <div className="usolutions-gallery-content">
          <div className="usolutions-gallery-grid">
            <div className="usolutions-gallery-item">
              <img
                src="/assets/foto_com_mentores.jpg"
                alt="Team with mentors"
                className="usolutions-gallery-img"
              />
              <p>Learned from startup mentors through business advice and Q&A discussions.</p>
            </div>
            <div className="usolutions-gallery-item">
              <img
                src="/assets/foto_com_Marina.jpg"
                alt="With Marina"
                className="usolutions-gallery-img"
              />
              <p>Learned startup & innovation basics, business model pitching, and investor readiness (Portugal/EU funding).</p>
            </div>
            <div className="usolutions-gallery-item">
              <img
                src="/assets/foto_de_todos.jpg"
                alt="Full team"
                className="usolutions-gallery-img full"
              />
              <p>Worked with an international cohort on climate-neutral innovation challenges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MERS Section */}
      <section className="section mers-section">
        <div className="mers-content">
          <div className="section-header">
            <h2 className="section-title">MetroFlow Energy Recory System (MERS)</h2>
          </div>

          <div className="mers-grid">
            <img
              src="/assets/MERS_ppt.jpg"
              alt="MERS Project"
              className="mers-image"
            />
            <div className="mers-text">
              <div className="mers-item">
                <h4>Problem</h4>
                <p>Metro systems consume continuous electricity, while the airflow created by trains in tunnels is wasted kinetic energy, keeping public transport dependent often on carbon-intensive power.</p>
              </div>
              <div className="mers-item">
                <h4>Solution</h4>
                <p>Installing tunnel-ready microturbines to capture train-induced airflow and convert it into local renewable electricity, stored in tunnel-side batteries and shared with the metro operator (with surplus sold to the grid).</p>
              </div>
              <div className="mers-item">
                <h4>Result</h4>
                <p>2nd place in the U!Innovate Winter School pitch.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VEGAN 3 Section */}
      <section className="section vegan-section" id="product">
        <div className="vegan-content">
          <div className="section-header">
            <h2 className="section-title">VEGN-3: Chia Pudding + Strawberry Jam (Omega-3 Fortified)</h2>
          </div>

          <div className="vegan-problem-solution">
            <div className="vegan-item">
              <h4>Problem</h4>
              <p>Plant-based consumers tend to have lower DHA/EPA intake, and most omega-3 sources are marine-based plus the market has limited omega-3–enriched chia pudding options.</p>
            </div>
            <div className="vegan-item">
              <h4>Solution</h4>
              <p>A convenient chia pudding designed to deliver 100% of the recommended daily intake of n-3 fatty acids, using microalgae oil in a practical, sustainable packaging (two compartments; PLA).</p>
            </div>
          </div>

          <div className="pdf-grid">
            <div className="pdf-section">
              <PDFViewer
                file="/assets/Chia_Pudding_n3_Food_Technology_Project.pdf"
                title="Food Technology & Innovation (Product Development)"
              />
              <ul className="pdf-description">
                <li>Defined the product concept + target (young people and plant-based consumers).</li>
                <li>Designed the product format and packaging system (two sealed compartments; PLA; separate lids).</li>
                <li>Positioned the core technical differentiator: omega-3 fortification from microalgae oil.</li>
                <li>Mapped the market gap and benchmarked existing chia puddings.</li>
              </ul>
            </div>
            <div className="pdf-section">
              <PDFViewer
                file="/assets/Mrketing VEGN-3 (1).pdf"
                title="Food & Nutrition Marketing"
              />
              <ul className="pdf-description">
                <li>Built the value proposition around functional benefits + convenience + sensory appeal.</li>
                <li>Defined target segments (health-conscious, sustainability-oriented adults; urban markets).</li>
                <li>Created a launch strategy: supermarkets/health stores/online + tastings/discounts + partnerships (health professionals, influencers, vegan communities).</li>
                <li>Set measurable goals and KPIs (e.g., digital reach/engagement, unit sales, retail presence, repurchase rate).</li>
                <li>Structured costs and marketing budget assumptions.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Seminar Section */}
      <section className="section seminar-section" id="seminar">
        <div className="seminar-content">
          <div className="section-header">
            <h2 className="section-title">Food and Nutrition Policy Seminar</h2>
          </div>

          <div className="seminar-intro">
            <h3>Deconstructing the Present, Building the Future (Lisbon School of Health Technology, ESTeSL)</h3>
            <p className="seminar-description">A one-day event on food and nutrition policy, bringing together students and speakers to discuss current challenges and future directions.</p>
          </div>

          <div className="seminar-main-grid">
            <div className="seminar-images">
              <img src="/assets/Seminario foto do debate 1.png" alt="Seminar presentation" className="seminar-img" />
              <img src="/assets/Seminario foto de grupo 1.png" alt="Seminar group photo" className="seminar-img" />
            </div>
            <div className="seminar-role">
              <h3>My Role</h3>
              <ul>
                <li><strong>Seminar organization</strong> (class project): Contributed to planning and coordination as part of a course-wide team.</li>
                <li><strong>Feedback collection</strong>: Designed and deployed Google Forms to gather attendee feedback and improve future editions.</li>
                <li><strong>Session moderator</strong>: "Restrictions on Advertising Unhealthy Foods to Children Under 16."</li>
                <li><strong>Co-author</strong>: Policy analysis on food affordability/access in Portugal in the context of the CAP (poster + slide deck).</li>
              </ul>
            </div>
          </div>

          <div className="seminar-deliverables">
            <div className="deliverable-item">
              <h4>Poster</h4>
              <PDFViewer
                file="/assets/Mesa 2 Poster Seminário 2 PAN.pdf"
                title=""
                allowDownload={true}
              />
            </div>
            <div className="deliverable-item">
              <h4>Slide Deck</h4>
              <PDFViewer
                file="/assets/Mesa 2 PPT2 Seminário PAN.pdf"
                title=""
              />
            </div>
          </div>

          <p className="seminar-footer-text">
            CAP influences what gets produced, how it's priced, and what ends up on our plates, this work maps the drivers, trade-offs, and policy levers.
          </p>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="section certificates-section" id="certificates">
        <div className="certificates-content">
          <div className="section-header">
            <h2 className="section-title">New Product Development & Food Innovation</h2>
          </div>

          <div className="certificates-grid">
            <div className="certificate-item">
              <PDFViewer
                file="/assets/dos Passos Machado_Kayla Ramona_Certificate_NPD Process.pptx.pdf"
                title=""
                hideControls={true}
              />
              <p className="certificate-description">
                This course provided a structured understanding of the New Product Development (NPD) process, from early idea generation to market launch.
              </p>
            </div>

            <div className="certificate-item">
              <PDFViewer
                file="/assets/dos Passos Machado_Kayla Ramona_Certificate_Navigating.pptx.pdf"
                title=""
                hideControls={true}
              />
              <p className="certificate-description">
                This course focused on integrating food safety considerations into innovation and product development contexts.
              </p>
            </div>

            <div className="certificate-item">
              <PDFViewer
                file="/assets/dos Passos Machado_Kayla Ramona _Certificate_Sensory.pptx.pdf"
                title=""
                hideControls={true}
              />
              <p className="certificate-description">
                This course explored sensory evaluation as the gold standard for product testing and its role in guiding decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-content">
          <h2 className="section-title" style={{ color: 'var(--color-white)', marginBottom: '2rem' }}>Contact Me</h2>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <a href="mailto:krpmachado@gmail.com">krpmachado@gmail.com</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Linkedin:</span>
              <a href="https://www.linkedin.com/in/kayla-machado-926551242" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/kayla-machado-926551242
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone number:</span>
              <a href="tel:+351962035951">+351 962 035 951</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
