import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";

const infoItems = [
  { icon: <Mail size={22} strokeWidth={2} />, label: "Email", value: "jerrysgeorge2001@gmail.com", href: "mailto:jerrysgeorge2001@gmail.com" },
  { icon: <Phone size={22} strokeWidth={2} />, label: "Phone", value: "+91 6282587449", href: "tel:+916282587449" },
  { icon: <MapPin size={22} strokeWidth={2} />, label: "Location", value: "Kottayam, Kerala, India", href: null },
  { icon: <Linkedin size={22} strokeWidth={2} />, label: "LinkedIn", value: "linkedin.com/in/jerry-s-george", href: "https://linkedin.com/in/jerry-s-george" },
  { icon: <Github size={22} strokeWidth={2} />, label: "GitHub", value: "github.com/G0DZuK", href: "https://github.com/G0DZuK" },
];

export default function Contact() {
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink = `mailto:jerrysgeorge2001@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    setStatus("success");
    setTimeout(() => { window.location.href = mailtoLink; }, 1000);
    setTimeout(() => { setStatus(null); e.target.reset(); }, 4000);
  };

  return (
    <section className="contact reveal" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <div className="section-divider" />
          <p className="section-desc">
            I&apos;m currently open to freelance opportunities and full-time roles. Let&apos;s build something great together.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            {infoItems.map((item, i) => (
              <div className="info-item reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                {item.icon}
                <div>
                  <span>{item.label}</span>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith("mailto") || item.href.startsWith("tel") ? "_self" : "_blank"} rel="noopener noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="you@example.com" required />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" placeholder="How can I help?" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows="5" placeholder="Tell me about your project..." required />
              </div>
              <button type="submit" className="btn btn-primary btn-large">
                Send Message <Send size={18} strokeWidth={2} />
              </button>
            </form>
            {status === "success" && (
              <div className="form-message success">
                Thanks! Your message is ready to send. Opening your email app…
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
