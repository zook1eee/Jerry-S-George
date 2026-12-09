import { UserTie, BugSlash, Linkedin, Github, Mail, MapPin, Envelope, Phone, Calendar } from "lucide-react";

export default function About() {
  return (
    <section className="about reveal" id="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="section-divider" />
          <p className="section-desc">
            I&apos;m a dedicated QA Engineer passionate about building quality into every stage of the software development lifecycle.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-image">
            <div className="profile-frame">
              <div className="profile-placeholder">
                <i className="fa-solid fa-user-tie" style={{ fontSize: 64 }} />
              </div>
            </div>
            <div className="about-badge">
              <i className="fa-solid fa-bug-slash" />
              <span>Bug Hunter & Quality Advocate</span>
            </div>
          </div>
          <div className="about-text">
            <h3>Quality Assurance / Software Test Engineer</h3>
            <p className="lead">
              I&apos;m <strong>Jerry S George</strong>, a QA Engineer based in Kottayam, Kerala, India. I ensure functional accuracy and system reliability across HRMS and ERP applications through comprehensive Manual and Automation Testing.
            </p>
            <p>
              Currently automating web application workflows using <strong>Playwright with JavaScript</strong>, with hands-on experience in <strong>Selenium WebDriver</strong>, <strong>Cucumber (BDD)</strong>, <strong>Postman</strong> (API Testing), and <strong>JMeter</strong> (Performance Testing). I&apos;m an MCA graduate (2025) with a strong programming foundation in Java and Python.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <MapPin size={20} strokeWidth={2} />
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">Kottayam, Kerala, India</span>
                </div>
              </div>
              <div className="detail-item">
                <Mail size={20} strokeWidth={2} />
                <div>
                  <span className="detail-label">Email</span>
                  <span className="detail-value">jerrysgeorge2001@gmail.com</span>
                </div>
              </div>
              <div className="detail-item">
                <Phone size={20} strokeWidth={2} />
                <div>
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">+91 6282587449</span>
                </div>
              </div>
              <div className="detail-item">
                <Calendar size={20} strokeWidth={2} />
                <div>
                  <span className="detail-label">Available</span>
                  <span className="detail-value">For Hire</span>
                </div>
              </div>
            </div>
            <div className="about-social">
              <a href="https://linkedin.com/in/jerry-s-george" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-linkedin" />
              </a>
              <a href="https://github.com/G0DZuK" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-github" />
              </a>
              <a href="mailto:jerrysgeorge2001@gmail.com">
                <i className="fa-solid fa-envelope" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
