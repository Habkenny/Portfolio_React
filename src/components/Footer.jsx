import React from "react";

/**
 * Footer Component
 * Displays footer information and copyright
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="footer"
      role="contentinfo"
      style={{
        backdropFilter: "blur(10px) saturate(160%)",
        background: "var(--background-glass)",
        borderTop: "1.5px solid var(--background-secondary)",
        boxShadow: "0 -8px 32px 0 var(--shadow-secondary)",
      }}
    >
      <div className="container">
        <div className="footer-content">
          <p
            className="footer-copyright"
            style={{ fontWeight: 600, letterSpacing: "0.01em" }}
            aria-label="Copyright notice"
          >
            <i
              className="fas fa-copyright"
              style={{ marginRight: 4 }}
              aria-hidden="true"
            ></i>
            {currentYear} Habeeb Kehinde. All rights reserved.
          </p>

          <nav className="footer-links" aria-label="Footer navigation">
            <a
              href="https://github.com/Habkenny"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              style={{ color: "var(--brand-blue)", fontWeight: 600 }}
            >
              <i
                className="fab fa-github"
                style={{ marginRight: 4 }}
                aria-hidden="true"
              ></i>
              GitHub
            </a>
            <span className="footer-separator" aria-hidden="true">
              •
            </span>
            <a
              href="https://www.linkedin.com/in/habeeb-kehinde-b53740103/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              style={{ color: "var(--brand-teal)", fontWeight: 600 }}
            >
              <i
                className="fab fa-linkedin"
                style={{ marginRight: 4 }}
                aria-hidden="true"
              ></i>
              LinkedIn
            </a>
            <span className="footer-separator" aria-hidden="true">
              •
            </span>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Back to top of page"
              style={{ color: "var(--text-primary)", fontWeight: 600 }}
            >
              <i
                className="fas fa-arrow-up"
                style={{ marginRight: 4 }}
                aria-hidden="true"
              ></i>
              Back to Top
            </a>
          </nav>

          <p
            className="footer-tagline"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Technology stack"
          >
            <i
              className="fas fa-star"
              style={{ marginRight: 4 }}
              aria-hidden="true"
            ></i>
            Built with React & Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  // Footer is a standalone component with no required props
};

export default React.memo(Footer);
