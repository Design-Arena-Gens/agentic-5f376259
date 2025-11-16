function IconCheck() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      {/* Nav */}
      <header className="nav">
        <div className="container nav-inner">
          <div className="brand">
            <img src="/logo.svg" alt="Cyber Cafe Nigeria" width="28" height="28" />
            <span>Cyber Cafe Nigeria</span>
          </div>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#locations">Locations</a>
            <a href="#contact" className="btn btn-outline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Fast, Reliable Cyber Cafe in Nigeria</h1>
            <p>High?speed internet, professional printing & scanning, secure browsing, and comfortable co?working. Power backup and fibre connectivity for uninterrupted work and play.</p>
            <div className="cta-row">
              <a href="#pricing" className="btn btn-primary">View Pricing</a>
              <a href="#locations" className="btn btn-ghost">Find a Location</a>
            </div>
            <div className="hero-badges">
              <span>Up to 200 Mbps</span>
              <span>Card & Transfer Accepted</span>
              <span>GST & Receipt Provided</span>
            </div>
          </div>
          <div className="hero-card">
            <div className="glass">
              <h3>Today?s Highlights</h3>
              <ul className="checklist">
                <li><IconCheck /> Stable fibre internet</li>
                <li><IconCheck /> 24/7 power backup</li>
                <li><IconCheck /> Air?conditioned workspace</li>
                <li><IconCheck /> Gaming PCs available</li>
              </ul>
              <a href="#contact" className="btn btn-block">Book a PC</a>
            </div>
          </div>
        </div>
        <div className="hero-bg" aria-hidden="true" />
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="container">
          <h2 className="section-title">Everything you need in one place</h2>
          <p className="section-subtitle">Work, study, print, scan, browse, and game with enterprise?grade reliability.</p>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">?</div>
              <h3>High?Speed Internet</h3>
              <p>Dedicated fibre and redundant LTE for consistent speeds up to 200 Mbps.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">???</div>
              <h3>Printing & Scanning</h3>
              <p>Laser printing, colour printing, scanning, and lamination with pro quality.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">???</div>
              <h3>Secure & Private</h3>
              <p>Browser sandboxing, automatic cache wipes, and optional VPN on request.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">??</div>
              <h3>Gaming Ready</h3>
              <p>Modern GPUs, low?latency LAN, and ergonomic setups for smooth gameplay.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">??</div>
              <h3>Power Backup</h3>
              <p>Inverters and generators ensure your session keeps running during outages.</p>
            </div>
            <div className="feature">
              <div className="feature-icon">??</div>
              <h3>Co?Working Vibes</h3>
              <p>Quiet zones, meeting table, and refreshments to keep you productive.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section section-alt" id="pricing">
        <div className="container">
          <h2 className="section-title">Simple, affordable pricing</h2>
          <div className="pricing-grid">
            <div className="price-card">
              <h3>Browse</h3>
              <p className="price">?300<span>/hour</span></p>
              <ul className="checklist small">
                <li><IconCheck /> Fast PC with headset</li>
                <li><IconCheck /> Secure browsing</li>
                <li><IconCheck /> Free assistance</li>
              </ul>
              <a href="#contact" className="btn btn-block">Start Session</a>
            </div>
            <div className="price-card highlight">
              <h3>Workstation</h3>
              <p className="price">?1,500<span>/day</span></p>
              <ul className="checklist small">
                <li><IconCheck /> Reserved desk</li>
                <li><IconCheck /> Power backup</li>
                <li><IconCheck /> Priority support</li>
              </ul>
              <a href="#contact" className="btn btn-block btn-primary">Reserve Desk</a>
            </div>
            <div className="price-card">
              <h3>Gaming</h3>
              <p className="price">?500<span>/hour</span></p>
              <ul className="checklist small">
                <li><IconCheck /> Modern GPU rigs</li>
                <li><IconCheck /> Low?latency LAN</li>
                <li><IconCheck /> Controllers available</li>
              </ul>
              <a href="#contact" className="btn btn-block">Book Now</a>
            </div>
          </div>
          <p className="fine">Printing from ?100/page (B&W), ?200/page (colour). Lamination & scanning available.</p>
        </div>
      </section>

      {/* Locations */}
      <section className="section" id="locations">
        <div className="container">
          <h2 className="section-title">Visit us</h2>
          <div className="locations">
            <div className="location">
              <h3>Lagos ? Ikeja</h3>
              <p>12 Isaac John St, GRA Ikeja, Lagos</p>
              <p>Mon?Sat: 8am?8pm ? Sun: 10am?6pm</p>
            </div>
            <div className="location">
              <h3>Abuja ? Wuse 2</h3>
              <p>54 Aminu Kano Cres, Wuse 2, Abuja</p>
              <p>Mon?Sat: 8am?8pm ? Sun: 10am?6pm</p>
            </div>
            <div className="location">
              <h3>Port Harcourt ? GRA</h3>
              <p>7 Tombia Ext, GRA Phase 2, PH</p>
              <p>Mon?Sat: 8am?8pm ? Sun: 10am?6pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section section-alt" id="contact">
        <div className="container">
          <h2 className="section-title">Get in touch</h2>
          <div className="contact">
            <div>
              <p>Questions, bulk bookings, or partnerships? We?d love to hear from you.</p>
              <p><strong>Phone:</strong> 0800?CYBER?NG ? <strong>WhatsApp:</strong> +234 800 000 0000</p>
              <p><strong>Email:</strong> <a href="mailto:hello@cybercafe.ng">hello@cybercafe.ng</a></p>
            </div>
            <a className="btn btn-primary" href="mailto:hello@cybercafe.ng?subject=Enquiry%20from%20Website">Email Us</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>? {new Date().getFullYear()} Cyber Cafe Nigeria</span>
          <div className="foot-links">
            <a href="#pricing">Pricing</a>
            <a href="#locations">Locations</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
