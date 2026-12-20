import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, skills, projects, experience, education, certifications, principles } from './data.js';
import './styles.css';

const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact']
];

const home = (id = 'home') => `#${id}`;
const Tags = ({ items }) => <div className="tags">{items.map(s => <span key={s}>{s}</span>)}</div>;
const Eyebrow = ({ children }) => <p className="eyebrow"><span /> {children}</p>;

function ResumeLink({ children, className }) {
  return <a className={className} href={profile.resume} download="Dheeraj_M_Katwe_Resume.pdf">{children}</a>;
}

function Hero() {
  const lines = [
    <> <b>const</b> developer = <span className="plain">{'{'}</span></>,
    <>  name: <em>'Dheeraj M Katwe'</em>,</>,
    <>  role: <em>'Aspiring Java Full Stack'</em>,</>,
    <>  support: <em>'6 months'</em>,</>,
    <>  frontend: [<em>'React.js'</em>],</>,
    <>  backend: [<em>'Java', 'Spring Boot'</em>],</>,
    <>  database: <em>'MySQL'</em>,</>,
    <>  focus: <em>'Full-stack &amp; Cloud'</em></>,
    <>{'};'} <span className="cursor" /></>
  ];

  return (
    <section id="home" className="hero">
      <div className="shell hero-grid">
        <div className="hero-text">
          <Eyebrow>HELLO, WORLD! <span className="label-line" /></Eyebrow>
          <h1>Hi, I'm Dheeraj <span className="hero-last">M Katwe<span className="accent">.</span></span></h1>
          <p className="hero-role">Aspiring <span className="accent">Java</span> Full Stack Developer</p>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href={home('projects')}>Explore my projects <span>↗</span></a>
            <ResumeLink className="button secondary">Download resume <span>↓</span></ResumeLink>
          </div>
          <div className="hero-meta">
            <a href={profile.locationUrl} target="_blank" rel="noopener noreferrer" title="View Hubballi on Google Maps">⌖ {profile.location} ↗</a>
            <span className="meta-dot" />
            <a href={home('contact')}>Let's connect →</a>
            {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
          </div>
          <p className="muted">{profile.availability}</p>
        </div>
        <div className="hero-visual">
          <div className="code-card">
            <div className="code-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span>developer.js</span>
              <span>JS</span>
            </div>
            <div className="code-body">
              {lines.map((x, i) => (
                <div className="line" key={i}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  <code>{x}</code>
                </div>
              ))}
            </div>
            <div className="code-footer">
              <span><i /> Ready to build</span>
              <span>UTF-8 &nbsp; JavaScript</span>
            </div>
          </div>
          <div className="floating-stack">
            {['Java', 'Spring Boot', 'React.js', 'MySQL'].map(s => <span key={s}>{s}</span>)}
          </div>
        </div>
      </div>
      <div className="shell stat-grid">
        <div><strong>6<span> mos</span></strong><small>Technical support experience</small></div>
        <div><strong>01<span> /</span></strong><small>Full Stack portfolio project</small></div>
        <div><strong>B.E.</strong><small>AI &amp; Machine Learning</small></div>
        <div><strong>Java<span> Stack</span></strong><small>Spring Boot, React &amp; MySQL</small></div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <section id="about" className="section">
        <div className="shell">
          <Eyebrow>01 / ABOUT</Eyebrow>
          <div className="about-grid">
            <div>
              <h2>Building solutions that <em>make a difference.</em></h2>
              <p className="section-copy">{profile.about}</p>
              <p className="section-copy">{profile.summaryDetails}</p>
              <a className="text-link" href={home('experience')}>Explore my journey ↗</a>
            </div>
            <div className="panel facts">
              <span className="eyebrow">PROFILE / AT A GLANCE</span>
              <dl>
                {[
                  ['Based in', 'Hubballi, Karnataka, India'],
                  ['Specialization', 'Java Full Stack (Spring Boot & React)'],
                  ['Experience', '6 months technical support'],
                  ['Education', 'B.E. — AI & ML (7.9 / 10)']
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="fact-note"><span className="accent">{'</>'}</span> Turning ideas into useful software.</div>
            </div>
          </div>
          <div className="principles-grid">
            {principles.map((p, i) => (
              <div className="mini-panel" key={p.title}>
                <span className="accent">0{i + 1} /</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section section-alt">
        <div className="shell">
          <Eyebrow>02 / TECHNICAL SKILLS</Eyebrow>
          <div className="section-heading">
            <h2>My technical <em>toolkit.</em></h2>
            <p className="section-copy">Skills and tools applied through hands-on full-stack application development, database integration, API testing, containerization, and cloud deployment.</p>
          </div>
          <div className="skills-grid">
            {skills.map(s => (
              <article className="panel skill-card" key={s.label}>
                <div className="skill-top">
                  <span className="skill-icon">{s.icon}</span>
                  <span className="mono muted">{s.number}</span>
                </div>
                <h3>{s.label}</h3>
                <Tags items={s.items} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="shell">
          <Eyebrow>03 / EXPERIENCE</Eyebrow>
          <h2>My professional <em>journey.</em></h2>
          <div className="timeline">
            {experience.map((e, i) => (
              <article className="panel timeline-card" key={e.title}>
                <span className="timeline-dot" />
                <div className="timeline-heading">
                  <div>
                    <span className="mono accent">{e.time}</span>
                    <h3>{e.title}</h3>
                    <p className="muted">{e.place}</p>
                  </div>
                  <span className="timeline-index">0{i + 1}</span>
                </div>
                <ul className="feature-list">
                  {e.points.map(p => <li key={p}>{p}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section section-alt">
        <div className="shell">
          <Eyebrow>04 / PROJECTS</Eyebrow>
          <div className="section-heading">
            <h2>Featured <em>project.</em></h2>
            <p className="section-copy">Hands-on full-stack application development, REST API integration, testing, and cloud deployment.</p>
          </div>
          {projects.map(p => (
            <article className="panel project-card" key={p.slug}>
              <div className="project-info">
                <div className="project-kicker">
                  <span>{p.number} / {p.category}</span>
                  <span>{p.time}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="feature-list">
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <Tags items={p.stack} />
                <div className="hero-actions">
                  {p.demo && <a className="button primary small" href={p.demo} target="_blank" rel="noopener noreferrer">Live Portfolio ↗</a>}
                  {p.github && <a className="button secondary small" href={p.github} target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <div className="shell">
          <Eyebrow>05 / EDUCATION</Eyebrow>
          <h2>Academic <em>background.</em></h2>
          <div className="education-grid">
            {education.map(e => (
              <article className="panel education-card" key={e.title}>
                <span className="skill-icon">◇</span>
                <span className="mono accent">{e.time}</span>
                <h3>{e.title}</h3>
                <p>{e.institution}</p>
                <div className="gpa">GPA <strong>{e.gpa}</strong></div>
              </article>
            ))}
          </div>
          <div className="cert-heading">
            <Eyebrow>06 / CERTIFICATIONS</Eyebrow>
            <h2>Professional <em>learning.</em></h2>
          </div>
          <div className="education-grid">
            {certifications.map(c => (
              <article className="panel cert-card" key={c.title}>
                <span className="skill-icon">✦</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.org}</p>
                  {c.url && <a className="text-link" href={c.url}>View certificate ↗</a>}
                </div>
              </article>
            ))}
          </div>
          <div className="resume-banner" id="resume">
            <div>
              <span className="eyebrow">RESUME / PDF</span>
              <h3>Interested in my professional profile?</h3>
              <p>Explore my experience, technical skills, projects and education in one document.</p>
            </div>
            <div className="hero-actions">
              <ResumeLink className="button primary">Download PDF ↓</ResumeLink>
              <a className="button secondary" href={profile.resume} target="_blank" rel="noopener">View resume ↗</a>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}

function Contact() {
  const [busy, setBusy] = useState(false),
    [status, setStatus] = useState(''),
    [error, setError] = useState(false),
    [copied, setCopied] = useState(false),
    [copyStatus, setCopyStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Copy is unavailable. Select the email address manually.');
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return;
    for (const k of ['name', 'email', 'subject', 'message']) data[k] = data[k].trim();
    if (data.name.length < 2 || data.subject.length < 3 || data.message.length < 10) {
      setError(true);
      setStatus('Please check the form fields.');
      return;
    }
    setBusy(true);
    setError(false);
    setStatus('');
    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || (import.meta.env.DEV ? '/api/contact' : 'https://formspree.io/f/moedzbzj');
      if (endpoint === '/api/contact') {
        let mode = 'mailto';
        try {
          const res = await fetch('/api/contact/config');
          if (res.ok) mode = (await res.json()).mode;
        } catch {}
        if (mode !== 'inbox') {
          location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;
          setStatus('Email draft opened in your mail app. Please send it there.');
          return;
        }
      }
      const payload = endpoint.includes('formspree.io')
        ? { name: data.name, email: data.email, subject: data.subject, message: data.message, _gotcha: data.website }
        : data;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(res.status === 429 ? 'Too many requests. Please try again later.' : 'Unable to submit. Please email me directly.');
      const result = await res.json().catch(() => null);
      setStatus(
        endpoint.includes('formspree.io')
          ? 'Thank you! Your message has been sent directly to my email inbox.'
          : result?.formspree === 'accepted'
            ? 'Thank you! Your message has been saved and sent directly to my email inbox.'
            : 'Thank you! Your message has been saved to the portfolio inbox.'
      );
      form.reset();
    } catch (err) {
      setError(true);
      setStatus(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="shell contact-grid">
        <div>
          <Eyebrow>07 / CONTACT</Eyebrow>
          <h2>Let's build something <em>together.</em></h2>
          <p className="section-copy">Interested in my work? I'm happy to connect with software development teams, recruiters and businesses.</p>
          <div className="contact-method">
            <span className="contact-icon">@</span>
            <div>
              <small>EMAIL ME</small>
              <a href={'mailto:' + profile.email}>{profile.email}</a>
            </div>
            <button className="icon-btn" type="button" onClick={copy} aria-label="Copy email address" title="Copy email">
              {copied ? '✓' : '⧉'}
            </button>
          </div>
          <div className="contact-method">
            <span className="contact-icon">☎</span>
            <div>
              <small>PHONE</small>
              <a href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</a>
            </div>
          </div>
          <div className="contact-method">
            <span className="contact-icon">⌖</span>
            <div>
              <small>LOCATION</small>
              <a href={profile.locationUrl} target="_blank" rel="noopener noreferrer" title="Open Hubballi on Google Maps">{profile.location} ↗</a>
            </div>
          </div>
          {profile.github && (
            <div className="contact-method">
              <span className="contact-icon">⇄</span>
              <div>
                <small>GITHUB</small>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/dheerajmkatwe/portfolio ↗</a>
              </div>
            </div>
          )}
          <p className="muted" role="status">{copyStatus}</p>
        </div>
        <form className="panel contact-form" onSubmit={submit}>
          <div className="contact-form-head">
            <h3>Send a message</h3>
            <span className="delivery-badge" title="Messages submitted here are delivered directly to my email inbox">
              <span className="delivery-dot" aria-hidden="true" />
              <span><strong>Live</strong> · Direct Email Delivery</span>
            </span>
          </div>
          <p className="muted">Have a job opportunity, project idea, or question? Send me a message directly.</p>
          <div className="form-row">
            <label>Full name<input name="name" required minLength={2} maxLength={100} placeholder="Your name" autoComplete="name" /></label>
            <label>Email address<input type="email" name="email" required maxLength={254} placeholder="you@example.com" autoComplete="email" /></label>
          </div>
          <label>Subject<input name="subject" required minLength={3} maxLength={150} placeholder="Job opportunity, project, or hello" /></label>
          <label>Message<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell me what you have in mind..." /></label>
          <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button className="button primary" type="submit" disabled={busy}>{busy ? 'Sending...' : 'Send message'} <span aria-hidden="true">↗</span></button>
          {status && <p className={'form-status' + (error ? ' error' : '')} role="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}

function readRoute() {
  const hash = location.hash.slice(1);
  return nav.some(([id]) => id === hash) || hash === 'resume' ? hash : 'home';
}

function App() {
  const [route, setRoute] = useState(readRoute),
    [menu, setMenu] = useState(false),
    [dark, setDark] = useState(() => {
      try {
        return localStorage.getItem('portfolio-theme') !== 'light';
      } catch {
        return true;
      }
    }),
    [progress, setProgress] = useState(0),
    [active, setActive] = useState('home');

  useEffect(() => {
    const update = () => {
      setRoute(readRoute());
      setMenu(false);
    };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    } catch {}
  }, [dark]);

  useEffect(() => {
    document.title = 'Dheeraj M Katwe | ' + profile.title;
    document.querySelector('meta[name="description"]').content = profile.intro;
    const frame = requestAnimationFrame(() => {
      document.getElementById(route)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);

  useEffect(() => {
    function scroll() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
      let current = 'home';
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    }
    function key(e) {
      if (e.key === 'Escape') setMenu(false);
    }
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('keydown', key);
    scroll();
    return () => {
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('keydown', key);
    };
  }, [route]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <div className="progress" style={{ width: `${progress}%` }} />
      <header className="header">
        <div className="shell nav">
          <a className="brand" href={home()} onClick={() => setMenu(false)}><span className="brand-mark">{'</>'}</span><span>dheeraj<span className="accent">.dev</span></span></a>
          <button className="mobile-toggle icon-btn" type="button" onClick={() => setMenu(v => !v)} aria-expanded={menu} aria-controls="navigation" aria-label="Toggle navigation">☰</button>
          <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">
            {nav.map(([id, label]) => (
              <a key={id} href={home(id)} className={active === id ? 'active' : ''} onClick={() => setMenu(false)}>{label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <button type="button" className="icon-btn" onClick={() => setDark(v => !v)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
              {dark ? '☀' : '☾'}
            </button>
            <ResumeLink className="button small secondary nav-resume">Resume <span aria-hidden="true">↓</span></ResumeLink>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}><Home /></main>
      <footer className="footer">
        <div className="shell footer-inner">
          <div>
            <a className="brand" href={home()}><span className="brand-mark">{'</>'}</span>dheeraj<span className="accent">.dev</span></a>
            <p>Building practical digital solutions.</p>
          </div>
          <div className="footer-links">
            <a href={home('experience')}>Experience</a>
            <a href={home('projects')}>Projects</a>
            <a href={home('contact')}>Contact</a>
            <ResumeLink>Resume</ResumeLink>
            {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
            <a href={'mailto:' + profile.email}>Email</a>
          </div>
          <p className="copyright">© {new Date().getFullYear()} Dheeraj M Katwe.</p>
        </div>
      </footer>
      {progress > 12 && (
        <button className="back-top icon-btn" type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="Back to top">↑</button>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
