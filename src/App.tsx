import './App.css'

function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="container headerInner">
          <div className="brand" aria-label="Premium CRNA Staffing">
            <div className="brandMark" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 5c8.9 0 16 7.1 16 16 0 7.2-4.6 13.4-11 15.6V43H19v-6.4C12.6 34.4 8 28.2 8 21 8 12.1 15.1 5 24 5Z"
                  className="brandFill"
                />
                <path
                  d="M19 22.5h10M19 17.5h10M19 27.5h7"
                  className="brandStroke"
                />
              </svg>
            </div>
            <span className="brandText">Premium CRNA Staffing</span>
          </div>
          <nav className="nav" aria-label="Primary">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#network">CRNA network</a>
            <a href="#testimonials">Testimonials</a>
          </nav>
          <div className="headerCtas">
            <a className="btn btnGhost" href="#get-started">
              Call Now
            </a>
            <a className="btn btnPrimary" href="#get-started">
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="heroSection">
          <div className="container heroGrid">
            <div className="heroCopy">
              <div className="eyebrow">Trusted by 100+ Healthcare Providers</div>
              <h1>Connecting Hospitals with Elite CRNA Professionals</h1>
              <p className="lead">
                Fast, reliable, and high-quality anesthesia staffing solutions
              </p>
              <div className="heroButtons">
                <a className="btn btnPrimary btnLg" href="#get-started">
                  Hire CRNAs
                </a>
                <a className="btn btnSecondary btnLg" href="#network">
                  Join as a CRNA
                </a>
              </div>
              <dl className="stats" aria-label="Key statistics">
                <div className="stat">
                  <dt>24-48h</dt>
                  <dd>Average Placement Time</dd>
                </div>
                <div className="stat">
                  <dt>500+</dt>
                  <dd>Verified CRNAs</dd>
                </div>
                <div className="stat">
                  <dt>98%</dt>
                  <dd>Client Satisfaction</dd>
                </div>
              </dl>
            </div>
            <div className="heroArt" aria-hidden="true">
              <div className="artCard">
                <div className="pulseDot"></div>
                <div className="artTitle">Placement status</div>
                <div className="artLine"></div>
                <div className="artRow">
                  <span className="pill pillOk">Matched</span>
                  <span className="pill pillOk">Credentialed</span>
                  <span className="pill pillWarn">Start date</span>
                </div>
                <div className="artMiniGrid">
                  <div className="miniCard" />
                  <div className="miniCard" />
                  <div className="miniCard" />
                  <div className="miniCard" />
                </div>
              </div>
              <div className="artGlow"></div>
            </div>
          </div>
        </section>

        <section className="section sectionMuted">
          <div className="container">
            <div className="sectionHead">
              <h2>Trusted by Leading Healthcare Providers</h2>
              <p>4.9/5 Average Rating</p>
            </div>
            <div className="logoRow" role="list" aria-label="Partner logos">
              {[
                'Hospital A',
                'Medical Center B',
                'Healthcare Group C',
                'Regional Hospital D',
                'Medical System E',
                'Health Network F',
              ].map((name) => (
                <div className="logoChip" role="listitem" key={name}>
                  <span className="logoMark" aria-hidden="true" />
                  <span className="logoText">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="sectionHead">
              <h2>Our Services</h2>
              <p>
                Comprehensive anesthesia staffing solutions designed for
                healthcare excellence
              </p>
            </div>
            <div className="cardGrid">
              <article className="card">
                <div className="iconBadge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 15.5c3.5-5 6-7 9-7s5.5 2 7 6.5"
                      className="icStroke"
                    />
                    <path
                      d="M7 18.5h10"
                      className="icStroke"
                    />
                  </svg>
                </div>
                <h3>Staffing Solutions</h3>
                <p>
                  Comprehensive CRNA staffing tailored to your facility&apos;s
                  unique needs and schedule requirements.
                </p>
              </article>
              <article className="card">
                <div className="iconBadge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7 7h10v10H7z" className="icStroke" />
                    <path d="M7 11h10" className="icStroke" />
                    <path d="M10 7v4" className="icStroke" />
                  </svg>
                </div>
                <h3>Temporary &amp; Permanent Placement</h3>
                <p>
                  Flexible options for short-term coverage or long-term team
                  additions with qualified professionals.
                </p>
              </article>
              <article className="card">
                <div className="iconBadge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3v6" className="icStroke" />
                    <path d="M12 15v6" className="icStroke" />
                    <path d="M5 12h14" className="icStroke" />
                    <path d="M7 7l10 10" className="icStroke" />
                  </svg>
                </div>
                <h3>Emergency Coverage</h3>
                <p>
                  24/7 rapid response staffing for urgent needs and last-minute
                  scheduling changes.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section sectionMuted" id="how">
          <div className="container">
            <div className="sectionHead">
              <h2>How It Works</h2>
              <p>Four simple steps to exceptional anesthesia coverage</p>
            </div>
            <ol className="steps">
              {[
                {
                  t: 'Request',
                  d: 'Submit your staffing requirements through our simple online form',
                },
                {
                  t: 'Match',
                  d: 'We identify qualified CRNAs who meet your specific criteria',
                },
                {
                  t: 'Confirm',
                  d: 'Review candidates and confirm your selection',
                },
                {
                  t: 'Start',
                  d: 'Your CRNA begins providing excellent patient care',
                },
              ].map((s, idx) => (
                <li className="step" key={s.t}>
                  <div className="stepNum" aria-hidden="true">
                    {idx + 1}
                  </div>
                  <div className="stepBody">
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="network">
          <div className="container">
            <div className="networkPanel">
              <div>
                <h2>Join Our Elite CRNA Network</h2>
                <p className="leadSmall">
                  Take control of your career with opportunities designed around
                  your goals
                </p>
                <div className="benefits">
                  {[
                    {
                      t: 'Flexible Schedule',
                      d: 'Choose assignments that fit your lifestyle and preferences',
                    },
                    {
                      t: 'Competitive Pay',
                      d: 'Industry-leading compensation packages and benefits',
                    },
                    {
                      t: 'Nationwide Opportunities',
                      d: 'Access to positions across the country in top facilities',
                    },
                  ].map((b) => (
                    <div className="benefit" key={b.t}>
                      <div className="check" aria-hidden="true" />
                      <div>
                        <h3>{b.t}</h3>
                        <p>{b.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="networkCta">
                <div className="networkCard">
                  <div className="networkTop">
                    <div className="avatarStack" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="networkMeta">
                      <div className="metaTitle">Open opportunities</div>
                      <div className="metaValue">Nationwide</div>
                    </div>
                  </div>
                  <div className="divider" />
                  <div className="networkStats">
                    <div>
                      <div className="miniLabel">Avg. start</div>
                      <div className="miniValue">24-48h</div>
                    </div>
                    <div>
                      <div className="miniLabel">Support</div>
                      <div className="miniValue">24/7</div>
                    </div>
                  </div>
                  <a className="btn btnPrimary btnLg full" href="#get-started">
                    Apply Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section sectionMuted">
          <div className="container">
            <div className="sectionHead">
              <h2>Why Choose Us</h2>
              <p>The trusted partner for healthcare staffing excellence</p>
            </div>
            <div className="featureGrid">
              {[
                { t: 'Fast Placement', s: '24-48 Hours', d: 'Rapid matching and placement process' },
                { t: 'Verified Professionals', s: '100% Credentialed', d: 'All CRNAs thoroughly vetted and certified' },
                { t: 'Competitive Pricing', s: 'Best Value', d: 'Transparent pricing with no hidden fees' },
                { t: '24/7 Support', s: 'Always Available', d: 'Dedicated support team around the clock' },
              ].map((f) => (
                <article className="feature" key={f.t}>
                  <h3>{f.t}</h3>
                  <div className="featureStat">{f.s}</div>
                  <p>{f.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="container">
            <div className="sectionHead">
              <h2>What Our Partners Say</h2>
              <p>Trusted by healthcare professionals and facilities nationwide</p>
            </div>
            <div className="testimonialGrid">
              {[
                {
                  q: 'Outstanding service. We had a critical staffing shortage and they placed a qualified CRNA within 36 hours. Absolutely professional and reliable.',
                  n: 'Dr. Sarah Mitchell',
                  r: 'Chief of Anesthesiology',
                  o: 'Regional Medical Center',
                  i: 'SM',
                },
                {
                  q: "Working with this agency has transformed my career. The flexibility and support they provide is unmatched. I've found the perfect work-life balance.",
                  n: 'Michael Chen, CRNA',
                  r: 'Certified Registered Nurse Anesthetist',
                  o: 'Independent Contractor',
                  i: 'MC',
                },
                {
                  q: "Their attention to detail in matching CRNAs to our facility's needs is impressive. Every placement has been excellent, and communication is always clear.",
                  n: 'Jennifer Rodriguez',
                  r: 'Director of Surgical Services',
                  o: 'University Hospital',
                  i: 'JR',
                },
              ].map((t) => (
                <figure className="testimonial" key={t.n}>
                  <blockquote>{t.q}</blockquote>
                  <figcaption>
                    <div className="initials" aria-hidden="true">
                      {t.i}
                    </div>
                    <div>
                      <div className="name">{t.n}</div>
                      <div className="role">{t.r}</div>
                      <div className="org">{t.o}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section ctaSection" id="get-started">
          <div className="container">
            <div className="ctaCard">
              <div>
                <h2>Need Anesthesia Coverage Today?</h2>
                <p>
                  Connect with qualified CRNAs in 24-48 hours. Our team is ready
                  to help you find the perfect match.
                </p>
              </div>
              <div className="ctaButtons">
                <a className="btn btnPrimary btnLg" href="#get-started">
                  Get Started
                </a>
                <a className="btn btnGhost btnLg" href="#get-started">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <div className="footerLeft">
            <div className="brand small">
              <div className="brandMark" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <path
                    d="M24 5c8.9 0 16 7.1 16 16 0 7.2-4.6 13.4-11 15.6V43H19v-6.4C12.6 34.4 8 28.2 8 21 8 12.1 15.1 5 24 5Z"
                    className="brandFill"
                  />
                  <path
                    d="M19 22.5h10M19 17.5h10M19 27.5h7"
                    className="brandStroke"
                  />
                </svg>
              </div>
              <span className="brandText">Premium CRNA Staffing</span>
            </div>
            <p className="footNote">
              Fast, reliable anesthesia staffing for hospitals and CRNAs.
            </p>
          </div>
          <div className="footerLinks" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#network">Join network</a>
            <a href="#get-started">Get started</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
