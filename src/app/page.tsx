import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Layers3,
  MonitorSmartphone,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { ScrollExperience } from "@/components/universe/ScrollExperience";

const process = [
  ["01", "Discover", "We learn about your business, audience and the opportunity ahead."],
  ["02", "Strategise", "We shape a clear direction, priorities and a practical plan."],
  ["03", "Create", "We design, develop and bring the experience to life."],
  ["04", "Grow", "We measure, refine and support what comes next."],
];

function WebsitePreview() {
  return (
    <div className="build-preview" aria-label="Animated preview of a website being assembled">
      <div className="preview-glow" />
      <div className="preview-window">
        <div className="preview-chrome">
          <div className="preview-dots"><i /><i /><i /></div>
          <div className="preview-address">obncreative.studio / your digital home</div>
          <span className="preview-live">LIVE BUILD</span>
        </div>
        <div className="preview-page">
          <div className="preview-nav build-part build-nav">
            <b>YOUR BRAND</b>
            <span>HOME</span><span>ABOUT</span><span>SERVICES</span>
            <i />
          </div>
          <div className="preview-hero build-part build-hero">
            <div className="preview-hero-copy">
              <small>BUILT AROUND YOUR BUSINESS</small>
              <strong>Make your<br />next move.</strong>
              <div className="preview-copy-line long" />
              <div className="preview-copy-line short" />
              <em>EXPLORE THE EXPERIENCE ↗</em>
            </div>
            <div className="preview-art">
              <div className="preview-art-orbit" />
              <div className="preview-art-panel" />
              <div className="preview-art-tile" />
            </div>
          </div>
          <div className="preview-cards build-part build-cards">
            <div><i /><b /><span /></div>
            <div><i /><b /><span /></div>
            <div><i /><b /><span /></div>
          </div>
          <div className="preview-footer build-part build-footer">
            <span>DESIGNED WITH PURPOSE</span><span>BUILT TO GROW ↗</span>
          </div>
        </div>
      </div>
      <div className="preview-caption">
        <span><i /> BUILDING A BETTER DIGITAL PRESENCE</span>
        <span>01 / 04 — STRUCTURE</span>
      </div>
      <div className="preview-float-chip chip-one"><Layers3 size={14} /> Layout assembled</div>
      <div className="preview-float-chip chip-two"><Sparkles size={14} /> Experience refined</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="OBN Creative home">
            <span className="brand-mark">O.</span>
            <span>OBN CREATIVE</span>
          </Link>
          <nav className="header-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Our approach</a>
          </nav>
          <a className="header-cta" href="#contact">
            Start a project <ArrowUpRight size={13} />
          </a>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">Independent digital creative studio</span>
            <h1 id="hero-title">
              We create
              <span>what&apos;s next.</span>
            </h1>
            <p className="hero-description">
              Thoughtful websites, stronger search visibility and connected
              digital experiences. We bring creativity, technology and strategy
              together to move your business forward.
            </p>
            <div className="hero-actions">
              <a href="#services" className="button-primary">
                Explore our services <ArrowDownRight size={15} />
              </a>
              <a href="#contact" className="button-secondary">Start a conversation</a>
            </div>
            <div className="hero-trust">
              <span><MonitorSmartphone size={14} /> Digital experiences</span>
              <span><Search size={14} /> Search & growth</span>
              <span><Target size={14} /> Clear strategy</span>
            </div>
          </div>
          <div className="hero-visual">
            <WebsitePreview />
          </div>
        </div>
        <a className="scroll-cue" href="#about">Scroll to explore <ArrowDownRight size={13} /></a>
      </section>

      <section className="intro-strip" id="about">
        <div className="container intro-inner">
          <p><strong>Ideas become experiences.</strong> Experiences create momentum.</p>
          <p>One connected approach to your digital world.</p>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The work behind the experience</span>
            <h2>Digital made with<br />intention.</h2>
            <p>
              Watch each digital discipline take shape. As you move through
              the story, the 3D environment assembles, transforms and clears
              the way for the next idea.
            </p>
          </div>
          <ScrollExperience />
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">A considered way forward</span>
            <h2>From possibility<br />to progress.</h2>
            <p>
              A clear process keeps good ideas moving. Every stage has a
              purpose, and every decision connects back to the bigger picture.
            </p>
          </div>
          <div className="process-grid">
            {process.map(([number, title, description]) => (
              <article className="process-step" key={number}>
                <span>{number} / THE PROCESS</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="container">
          <div className="cta-panel">
            <span className="eyebrow">Your next chapter starts here</span>
            <h2>Have an idea taking shape?</h2>
            <p>
              Tell us what you are building, changing or imagining. Let&apos;s
              explore the right digital direction for your business.
            </p>
            <a className="button-primary" href="https://www.obn.org.in" target="_blank" rel="noreferrer">
              Start a project <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">O.</span><span>OBN CREATIVE</span>
          </Link>
          <span>© {new Date().getFullYear()} OBN Creative. All rights reserved.</span>
          <div className="footer-links">
            <a href="https://www.obn.org.in" target="_blank" rel="noreferrer">Current website</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
