import { Certificate, BadgeCheck, Award, BookOpen } from "lucide-react";

const certs = [
  {
    icon: <Certificate size={24} strokeWidth={2} />,
    title: "AI-Powered Software Testing",
    issuer: "Entri Elevate",
    date: "Oct 2025 – July 2026 | Grade: A (91/100)",
    desc: "Manual & Automation Testing (Selenium, Java), API Testing, Performance Testing, POM, Maven.",
  },
  {
    icon: <BadgeCheck size={24} strokeWidth={2} />,
    title: "NSDC Certified",
    issuer: "Software Testing",
    date: "National Skill Development Corporation",
    desc: "Government-recognized certification in Software Testing.",
  },
  {
    icon: <Award size={24} strokeWidth={2} />,
    title: "Illinoid Certified Software Tester",
    issuer: "Illinoid",
    date: "Professional Software Testing Certification",
    desc: "Industry-recognized software testing credential.",
  },
  {
    icon: <BookOpen size={24} strokeWidth={2} />,
    title: "Big Data Computing",
    issuer: "NPTEL",
    date: "8-Week Certification",
    desc: "NPTEL certification in Big Data Computing technologies.",
  },
];

export default function Certifications() {
  return (
    <section className="certifications reveal" id="certifications">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certifications <span>&amp; Achievements</span></h2>
          <div className="section-divider" />
        </div>
        <div className="certs-grid">
          {certs.map((c, i) => (
            <div className="cert-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="cert-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <span className="cert-issuer">{c.issuer}</span>
              <span className="cert-date">{c.date}</span>
              <p className="cert-desc">{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="achievements-note reveal" style={{ transitionDelay: "0.3s" }}>
          <h4>
            <i className="fa-solid fa-quote-right" /> Publications &amp; Achievements
          </h4>
          <ul>
            <li>Published research paper on Computer Assisted Learning — IJETMS, Vol-06, Issue-05 (2022).</li>
            <li>Co-authored research paper on Green Computing — IJARTET, Vol-8, Special Issue 1 (2021).</li>
            <li>MCA Graduate — CGPA: 8.02 | BCA Graduate — CGPA: 7.48 (Kristu Jyoti College, MG University)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
