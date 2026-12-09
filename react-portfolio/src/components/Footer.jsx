import { Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#" className="footer-logo">
            J<span>G</span>.
          </a>
          <p className="footer-copy">
            &copy; {year} Jerry S George. QA &amp; Software Test Engineer. Built with passion for quality.
          </p>
          <div className="footer-social">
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
    </footer>
  );
}
