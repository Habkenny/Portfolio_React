import React, { useState, useEffect, useCallback } from "react";

/**
 * Navbar Component
 * Displays navigation menu with smooth scrolling and mobile responsiveness
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (e, targetId) => {
      e.preventDefault();
      const element = document.querySelector(targetId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        closeMenu();
      }
    },
    [closeMenu],
  );

  return (
    <nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      aria-label="Primary"
    >
      <div className="container">
        <a
          href="#main-content"
          className="navbar-brand"
          aria-label="Go to homepage"
          onClick={closeMenu}
          style={{
            fontWeight: 800,
            fontSize: "1.6rem",
            letterSpacing: "0.04em",
            background: "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Habeeb Kehinde
        </a>

        <div className="navbar-controls">
          <button
            className={`navbar-toggle ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="navbar-menu"
          >
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </button>
        </div>

        <div
          id="navbar-menu"
          className={`navbar-menu ${isOpen ? "active" : ""}`}
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, "#projects")}
                style={{ fontWeight: 600 }}
              >
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                style={{ fontWeight: 600 }}
              >
                About
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#skills"
                onClick={(e) => handleNavClick(e, "#skills")}
                style={{ fontWeight: 600 }}
              >
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#education"
                onClick={(e) => handleNavClick(e, "#education")}
                style={{ fontWeight: 600 }}
              >
                Education
              </a>
            </li>
            <li className="nav-item">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                style={{ fontWeight: 600 }}
              >
                Contact Me
              </a>
            </li>
            <li className="nav-item">
              <a
                href="https://habcvhtml.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cv"
                onClick={closeMenu}
                style={{
                  background:
                    "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  border: "none",
                }}
              >
                View CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  // Navbar is a standalone component with no required props
};

export default React.memo(Navbar);

