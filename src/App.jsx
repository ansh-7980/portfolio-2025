import { ArrowDownRight, ArrowUpRight, Apple, BriefcaseBusiness, Check, Code2, ExternalLink, Menu, Play, Smartphone, Sparkles, X } from 'lucide-react';
import { useState } from 'react';

const liveApps = [
  { name: 'Pintaggo', platform: 'Google Play', description: 'A travel companion for saving places and building a personal location library.', url: 'https://play.google.com/store/apps/details?id=com.pintaggo.android&hl=en_IN', tone: 'peach', initial: 'P', screenshot: 'https://play-lh.googleusercontent.com/HC4aTjaNm7RBV8m5MuRkDIt2Zt0h9rcS-8o5WKojgLPEWYUavQ4oYoJFcBRTev9zR4gvybr2qD5Y6ZrGr0GyJQ=w1052-h592-rw', screenshotShape: 'landscape' },
  { name: 'Sasa Rides', platform: 'Google Play', description: 'A rider app with real-time Google Maps routing, ride tracking, and Cashfree payments.', url: 'https://play.google.com/store/apps/details?id=com.sasa.user.android', tone: 'mint', initial: 'S', screenshot: 'https://play-lh.googleusercontent.com/l-DsrCIzBV5x6MLqXY8XHb1yVxqEEkedm5H2pLvfvp1QcCXGjX_RW53tXmhcueH9yiGXgLG0amqjC1NywXKcjA=w1052-h592-rw', screenshotShape: 'landscape' },
  { name: 'Sasa Drive', platform: 'Google Play', description: 'The driver companion for the SASA ride-booking platform, built with React Native CLI.', url: 'https://play.google.com/store/apps/details?id=com.sasa.driver.android', tone: 'violet', initial: 'S' },
  { name: 'PPS', platform: 'Google Play', description: 'A React Native CLI e-commerce app for the Popseekl platform.', url: 'https://play.google.com/store/apps/details?id=com.popseekl', tone: 'sky', initial: 'P' },
  { name: 'GNGM Sleep & Relax', platform: 'App Store', description: 'A sleep-habit app with calming sounds, guided routines, breathing, and a custom bedtime arc.', url: 'https://apps.apple.com/pl/app/gngm-sleep-relax/id6751865597', tone: 'coral', initial: 'G', screenshot: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d4/65/ad/d465adb5-3cbc-bade-3464-b61f1bdcea74/Phone-EN-1.jpg/314x680bb.webp', screenshotShape: 'portrait' },
  { name: 'Chiro Ring', platform: 'App Store', description: 'A Bluetooth smart-ring companion that surfaces live wellness metrics such as HRV and SpO₂.', url: 'https://apps.apple.com/us/app/chiro-ring/id6752985942', tone: 'gold', initial: 'C', screenshot: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/89/cb/ce/89cbce1c-92fc-b7b1-5b01-81ac3c9fc75c/panel-01.png/314x680bb.webp', screenshotShape: 'portrait' },
];

const services = [
  ['Product UI', 'Thoughtful, responsive React Native interfaces that feel native on both platforms.'],
  ['API integrations', 'Reliable connections to your backend, payments, maps, auth, and third-party services.'],
  ['App delivery', 'Release-ready builds, store submissions, fixes, and improvements after launch.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const contactEmail = 'anshsharma7980@gmail.com';
  const contactLink = `mailto:${contactEmail}?subject=React%20Native%20project%20inquiry`;

  return (
    <main>
      <nav className="nav-shell">
        <a className="wordmark" href="#top" aria-label="Ansh Sharma home">ansh<span>.</span></a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#services" onClick={closeMenu}>What I do</a>
          <a href="#contact" onClick={closeMenu}>Let&apos;s work together</a>
        </div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for freelance &amp; contract work</p>
          <h1>Mobile apps that feel <em>right</em> in people&apos;s hands.</h1>
          <p className="hero-description">I&apos;m Ansh, a React Native developer with 3+ years of experience turning product ideas into polished iOS and Android apps.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore live apps <ArrowDownRight size={18} /></a>
            <a className="text-link" href={contactLink}>Start a conversation <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract mobile interface illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="phone phone-back"><div className="phone-screen screen-back"><span /></div></div>
          <div className="phone phone-front"><div className="phone-screen">
            <div className="dynamic-island" /><div className="app-header"><span>Thursday</span><b>24</b></div>
            <div className="wave-card"><i /><i /><i /><i /><i /><i /></div>
            <div className="app-lines"><span /><span /><span /></div><div className="app-row"><div /><span /><b /></div><div className="app-row"><div /><span /><b /></div>
          </div></div>
          <div className="floating-tag tag-top"><Sparkles size={15} /> iOS + Android</div>
          <div className="floating-tag tag-bottom"><Check size={15} /> Built to ship</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Core expertise"><span>React Native</span><i /> <span>Cross-platform</span><i /> <span>End-to-end delivery</span><i /> <span>Ongoing support</span></section>

      <section className="section work-section" id="work">
        <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Apps you can try today.</h2></div><p>From the first interaction to the App Store and Google Play release, these are products I&apos;ve helped bring to life.</p></div>
        <div className="app-grid">
          {liveApps.map((app, index) => (
            <a className={`app-card ${app.tone}`} href={app.url} target="_blank" rel="noreferrer" key={app.name}>
              <div className="card-topline"><span>0{index + 1}</span><ExternalLink size={18} /></div><div className="app-visual">{app.screenshot ? <img className={`app-screenshot ${app.screenshotShape ?? ''}`} src={app.screenshot} alt={`${app.name} app screenshot`} loading="lazy" /> : <div className="app-icon">{app.initial}</div>}</div>
              <div className="card-copy"><span className="platform">{app.platform === 'App Store' ? <Apple size={13} /> : <Play size={13} fill="currentColor" />} {app.platform}</span><h3>{app.name}</h3><p>{app.description}</p></div>
              <span className="card-link">View live app <ArrowUpRight size={16} /></span>
            </a>
          ))}
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="services-intro"><p className="eyebrow">How I can help</p><h2>From a rough idea to a reliable release.</h2><p>I partner with founders, teams, and agencies that need an experienced mobile developer who can move a product forward.</p><div className="availability"><span /> Taking on short- and long-term projects</div></div>
        <div className="service-list">{services.map(([title, detail], index) => <article className="service" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div><Code2 size={22} /></article>)}</div>
      </section>

      <section className="contact-section" id="contact"><div><p className="eyebrow"><span /> Open to new projects</p><h2>Have a mobile product in mind?</h2><p>Whether you need an extra pair of hands or someone to own the mobile build, I&apos;d love to hear what you&apos;re working on.</p><a className="email-link" href={contactLink}>{contactEmail} <ArrowUpRight size={17} /></a></div><a className="button button-light" href={contactLink}>Let&apos;s work together <BriefcaseBusiness size={18} /></a></section>

      <footer><a className="wordmark" href="#top">ansh<span>.</span></a><p>React Native developer · Available worldwide</p><a href="#work">View live apps <Smartphone size={15} /></a></footer>
    </main>
  );
}

export default App;
