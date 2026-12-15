import { ListChecks, Wrench, Code, Layers, Building2 } from "lucide-react";

const categories = [
  {
    icon: <ListChecks size={22} strokeWidth={2} />,
    title: "QA & Testing",
    tags: ["Manual Testing", "Automation Testing", "Functional Testing", "Regression Testing", "Smoke Testing", "Test Case Design", "Bug/Defect Reporting", "API Testing", "Performance Testing", "Agile / Scrum"],
  },
  {
    icon: <Wrench size={22} strokeWidth={2} />,
    title: "Tools",
    tags: ["Selenium WebDriver", "Playwright", "Cucumber (BDD)", "Postman", "JMeter", "Jira", "Jenkins CI/CD", "Git & GitHub", "Maven"],
  },
  {
    icon: <Code size={22} strokeWidth={2} />,
    title: "Programming",
    tags: ["Java", "Python", "JavaScript", "PHP", "C++", "C", "HTML5", "CSS3", "SQL"],
  },
  {
    icon: <Layers size={22} strokeWidth={2} />,
    title: "Frameworks & DB",
    tags: ["React", "Django", "MySQL", "SQLite", "REST APIs", "Page Object Model"],
  },
  {
    icon: <Building2 size={22} strokeWidth={2} />,
    title: "Domain",
    tags: ["HRMS", "ERP Systems", "SDLC / STLC", "Web Applications"],
  },
];

export default function Skills() {
  return (
    <section className="skills reveal" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <div className="section-divider" />
          <p className="section-desc">
            A comprehensive toolkit for ensuring software quality from design to deployment.
          </p>
        </div>
        <div className="skills-grid">
          {categories.map((cat, i) => (
            <div className="skill-category reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="skill-cat-header">
                {cat.icon}
                <span>{cat.title}</span>
              </div>
              <div className="skill-tags">
                {cat.tags.map((tag, j) => (
                  <span className="skill-tag" key={j}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
