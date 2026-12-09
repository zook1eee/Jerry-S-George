import { CheckCircle2 } from "lucide-react";

const jobs = [
  {
    badge: "Current",
    role: "Jr. Software Tester",
    company: "Progbiz Pvt Ltd",
    date: "July 2026 – Present",
    location: "Kottayam, Kerala, India",
    bullets: [
      "Perform Manual and Automation Testing for HRMS and ERP applications, ensuring functional accuracy and system reliability.",
      "Design and execute detailed test cases covering functional, regression, and smoke testing scenarios.",
      "Automate web application workflows using Playwright with JavaScript to improve test coverage and reduce manual effort.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="experience reveal" id="experience">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Professional <span>Experience</span></h2>
          <div className="section-divider" />
        </div>
        <div className="timeline">
          {jobs.map((job, i) => (
            <div className="timeline-item reveal" key={i} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-badge">{job.badge}</span>
                <h3>{job.role}</h3>
                <span className="timeline-company">{job.company}</span>
                <span className="timeline-date">{job.date}</span>
                <ul className="timeline-list">
                  {job.bullets.map((b, j) => (
                    <li key={j}>
                      <CheckCircle2 size={14} strokeWidth={2} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
