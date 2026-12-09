import { ArrowUpRightFromSquare } from "lucide-react";

const projects = [
  {
    badge: "Automation",
    title: "DemoQA Selenium Automation Framework",
    desc: "POM-structured Selenium WebDriver automation framework in Java with Maven, automating 10 functional modules of the DemoQA application.",
    tech: ["Java", "Selenium WebDriver", "TestNG", "Maven", "POM"],
    link: "https://github.com/G0DZuK/DemoQA-Selenium-Automation",
  },
  {
    badge: "ML & QA",
    title: "Phishing Website Detection System",
    desc: "ML-based phishing detection achieving 95% classification accuracy, with a responsive React/Django UI and full regression testing.",
    tech: ["Python", "Machine Learning", "React", "Django", "SQLite"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="projects reveal" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="section-divider" />
          <p className="section-desc">
            Hands-on QA &amp; development projects showcasing my testing and automation capabilities.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="project-image">
                <div className="project-badge">{p.badge}</div>
                <div className="project-overlay">
                  <div className="overlay-content">
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="project-tech">
                      {p.tech.map((t, j) => (
                        <span key={j}>{t}</span>
                      ))}
                    </div>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link">
                      View Details <ArrowUpRightFromSquare size={16} strokeWidth={2} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
