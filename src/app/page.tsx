import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ScrollExperience } from "@/components/universe/ScrollExperience";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Distinctive digital homes, thoughtful e-commerce experiences and custom platforms built around the way your business works.",
  },
  {
    number: "02",
    title: "SEO & Organic Growth",
    description:
      "A stronger search presence through technical foundations, useful content, local visibility and measurable organic strategy.",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description:
      "Focused campaigns across search and social that connect the right message with the right audience.",
  },
  {
    number: "04",
    title: "App Development",
    description:
      "Purposeful mobile and web applications designed to make everyday digital experiences simpler and more connected.",
  },
  {
    number: "05",
    title: "Digital Strategy",
    description:
      "Clear direction across technology, customer experience and growth priorities—turning ambitious ideas into practical roadmaps.",
  },
];

const process = [
  ["01", "Discover", "We learn about your business, audience and the opportunity ahead."],
  ["02", "Strategise", "We shape a clear direction, priorities and a practical plan."],
  ["03", "Create", "We design, develop and bring the experience to life."],
  ["04", "Grow", "We measure, refine and support what comes next."],
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="OBN Creative home">
          <span className="brand-mark">O.</span>
          <span>OBN CREATIVE</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#process">Our approach</a>
        </nav>
        <a className="header-cta" href="#contact">Start a project <ArrowUpRight size={13} /></a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" />
        <div className="orb-stage" aria-hidden="true">
          <div className="orb-halo" />
          <div className="orbit orbit-three" />
          <div className="orbit orbit-two" />
          <div className="orbit" />
          <div className="orb-core" />
          <span className="orb-dot one" />
          <span className="orb-dot two" />
          <span className="orb-label">One connected universe</span>
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Independent digital creative studio</span>
            <h1 id="hero-title">
              We create
              <span>what&apos;s next.</span>
            </h1>
            <p className="hero-description">
              From the first idea to the next stage of growth, we bring
              technology, creativity and strategy together to move your
              business beyond digital.
            </p>
            <div className="hero-actions">
              <a href="#services" className="button-primary">
                Explore our universe <ArrowDownRight size={15} />
              </a>
              <a href="#contact" className="button-secondary">Start a conversation</a>
            </div>
            <p className="hero-note">Web · Search · Marketing · Applications · Strategy</p>
          </div>
        </div>
        <div className="scroll-cue">Scroll to explore</div>
        <ScrollExperience />
      </section>

      <section className="intro-strip" id="about">
        <div className="container">
          <p><strong>Ideas become experiences.</strong> Experiences create momentum.</p>
          <p>One connected approach to your digital world.</p>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The universe of OBN</span>
            <h2>Everything connected.<br />Every detail intentional.</h2>
            <p>
              Digital progress rarely comes from one isolated piece. We bring
              the right disciplines together to create a more coherent
              experience for your customers and your business.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-index">{service.number} / OBN SERVICE</span>
                <span className="service-arrow"><ArrowUpRight size={19} /></span>
                <div className="service-orbit" aria-hidden="true" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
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
            <a className="button-primary" href="mailto:hello@obn.org.in">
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
