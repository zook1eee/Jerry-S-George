import { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";

const roles = [
  "QA & Software Test Engineer",
  "Manual & Automation Testing",
  "Playwright • Selenium • Cucumber",
  "API Testing • Performance Testing",
  "Java • Python • JavaScript • React",
  "Ensuring Quality at Every Step",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let speed;

    if (isDeleting) {
      setText(currentRole.substring(0, charIndex - 1));
      setCharIndex(charIndex - 1);
      speed = 40;
    } else {
      setText(currentRole.substring(0, charIndex + 1));
      setCharIndex(charIndex + 1);
      speed = 100;
    }

    let nextDelay = speed;
    if (!isDeleting && charIndex === currentRole.length) {
      setIsDeleting(true);
      nextDelay = 1500;
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
      nextDelay = 500;
    }

    timerRef.current = setTimeout(() => {}, nextDelay);
    return () => clearTimeout(timerRef.current);
  }, [charIndex, isDeleting, roleIndex]);

  // Initialize typing after mount
  useEffect(() => {
    timerRef.current = setTimeout(() => setCharIndex(1), 800);
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for Freelance & Full-Time Opportunities
        </div>
        <h1 className="hero-title">
          Hi, I&apos;m <span className="gradient-text">Jerry S George</span>
        </h1>
        <div className="hero-typing">{text}</div>
        <p className="hero-subtitle">
          Quality Assurance &amp; Software Test Engineer specializing in Manual &amp; Automation Testing,
          API Testing, and Web Application Testing across the SDLC/STLC.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">2+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat">
            <span className="stat-number">5+</span>
            <span className="stat-label">Testing Tools</span>
          </div>
          <div className="stat">
            <span className="stat-number">2+</span>
            <span className="stat-label">Major Projects</span>
          </div>
        </div>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary btn-large">
            View My Work <ArrowRight size={18} strokeWidth={2} />
          </a>
          <a href="#contact" className="btn btn-outline btn-large">
            Let&apos;s Talk
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="code-card">
          <div className="code-header">
            <div className="code-dots">
              <div className="dot red" />
              <div className="dot yellow" />
              <div className="dot green" />
            </div>
            <div className="code-lang">playwright.config.js</div>
          </div>
          <div className="code-body">
            <div className="code-line"><span className="code-key">import</span> {"{"} <span className="code-key">test</span>, <span className="code-key">expect</span> {"}"} <span className="code-key">from</span> <span className="code-string">'@playwright/test'</span>;</div>
            <div className="code-line test-fn"><span className="code-key">test</span>(<span className="code-string">'HRMS Login Flow'</span>, <span className="code-key">async</span> ({"{"} <span className="code-key">page</span> {"}"}) =&gt; {"{"}</div>
            <div className="code-line indent"><span className="code-key">await</span> page.goto(<span className="code-string">'/login'</span>);</div>
            <div className="code-line indent"><span className="code-key">await</span> page.fill(<span className="code-string">'[data-testid="email"]'</span>, <span className="code-string">'user@example.com'</span>);</div>
            <div className="code-line indent"><span className="code-key">await</span> page.click(<span className="code-string">'button[type="submit"]'</span>);</div>
            <div className="code-line indent"><span className="code-key">await</span> expect(page).<span className="code-func">toHaveURL</span>(<span className="code-string">'/dashboard'</span>);</div>
            <div className="code-line test-fn-end">{"}"});</div>
          </div>
        </div>
      </div>
    </section>
  );
}
