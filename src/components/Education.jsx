import React from "react";
import { motion } from "framer-motion";

/**
 * Education Component
 * Displays educational background and learning journey
 */
const Education = () => {
  return (
    <section
      id="education"
      className="education-section"
      aria-labelledby="education-heading"
      style={{ position: "relative", zIndex: 1, marginTop: "2rem" }}
    >
      <motion.div />
      {/* Floating badge */}
      <div
        style={{
          position: "absolute",
          top: "-1.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.6,
            type: "spring",
            stiffness: 200,
          }}
          style={{
            background: "linear-gradient(120deg, #0066cc 0%, #00a78e 100%)",
            color: "#fff",
            borderRadius: "2rem",
            padding: "0.5rem 1.5rem",
            fontWeight: 700,
            fontSize: "1.1rem",
            boxShadow: "0 2px 12px 0 rgba(0,102,204,0.2)",
            letterSpacing: "0.04em",
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
          }}
        >
          <i
            className="fas fa-graduation-cap"
            style={{ marginRight: "0.5rem" }}
            aria-hidden="true"
          ></i>
          Education
        </motion.div>
      </div>
      <div
        className="container"
        style={{
          backdropFilter: "blur(12px) saturate(180%)",
          background: "rgba(247, 248, 251, 0.95)",
          borderRadius: "1.7rem",
          boxShadow: "0 8px 32px 0 rgba(31, 58, 138, 0.12)",
          padding: "2.8rem 1.7rem 2.2rem 1.7rem",
          position: "relative",
          maxWidth: 900,
          margin: "0 auto",
        }}
      >
        {/* Subtle overlay for clarity */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "1.7rem",
            background:
              "linear-gradient(120deg, rgba(15,118,110,0.06) 0%, rgba(31,58,138,0.08) 100%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        {/* Animated accent divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            height: "6px",
            background: "linear-gradient(90deg, #0066cc 0%, #00a78e 100%)",
            borderRadius: "1.5rem",
            marginBottom: "2rem",
            position: "relative",
            zIndex: 1,
          }}
        />
        <h2
          id="education-heading"
          className="section-title"
          style={{
            color: "#0066cc",
            fontSize: "2.3rem",
            fontWeight: 900,
            marginBottom: 4,
            letterSpacing: "-0.01em",
            zIndex: 1,
            position: "relative",
          }}
        >
          Education
        </h2>
        <div
          style={{
            color: "#0066cc",
            fontWeight: 600,
            fontSize: "1.13rem",
            marginBottom: "2.2rem",
            textAlign: "center",
            zIndex: 1,
            position: "relative",
          }}
        >
          My learning journey, certifications, and achievements
        </div>
        <div
          className="education-content"
          style={{ zIndex: 1, position: "relative" }}
        >
          <AnimatedEducationCard />
        </div>
      </div>
    </section>
  );
};

// Animated card component for entry effect
const AnimatedEducationCard = React.memo(() => (
  <motion.div
    className="education-item"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    style={{
      background: "rgba(30,34,54,0.92)",
      border: "2px solid #10b981",
      boxShadow: "0 8px 32px 0 rgba(44,182,125,0.13)",
      borderRadius: "1.3rem",
      padding: "2.2rem 1.5rem 1.7rem 1.5rem",
      marginBottom: "1.7rem",
      position: "relative",
      overflow: "hidden",
      color: "#fff",
      fontSize: "1.13rem",
    }}
  >
    {/* All education sections must be wrapped in a single parent */}
    <>
      {/* Masynctech Coding School */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://yt3.googleusercontent.com/JQcTzmHMEf2lDJEPhobZ1FBrn-bte-hn1CYLv3x1vFzhmEY5iANySpl0D4Lj8h3kSR0hGx6qpXk=s160-c-k-c0x00ffffff-no-rj"
          alt="Masynctech Coding School"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "cover",
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            <a
              href="https://masynctech.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4f46e5", textDecoration: "none" }}
            >
              Masynctech Coding School
            </a>
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            Fullstack Development
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            MERN Stack Developer | React, Node.js & MongoDB Expert
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2026
          </div>
        </div>
      </div>

      {/* IBM JavaScript for Web Development */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
          alt="IBM Logo"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "contain",
            background: "#fff",
            padding: 6,
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            IBM SkillsBuild
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            JavaScript for Web Development
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            Completed IBM's JavaScript for Web Development course, covering
            ES6+, DOM manipulation, and modern web practices.
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2025
          </div>
          <a
            href="https://habkenny.github.io/Ibm_JS.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 6,
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
              borderRadius: "0.8rem",
              padding: "0.32rem 0.9rem",
              fontWeight: 700,
              fontSize: "0.97rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px 0 rgba(44,182,125,0.10)",
              transition: "background 0.2s",
            }}
          >
            Certificate ◻
          </a>
        </div>
      </div>

      {/* IBM Web Development */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
          alt="IBM Logo"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "contain",
            background: "#fff",
            padding: 6,
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            IBM SkillsBuild
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            Web Development Fundamentals
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            Comprehensive web development course covering HTML5, CSS3, and
            responsive design principles.
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2025
          </div>
          <a
            href="https://habkenny.github.io/IBM_Webdev.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 6,
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
              borderRadius: "0.8rem",
              padding: "0.32rem 0.9rem",
              fontWeight: 700,
              fontSize: "0.97rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px 0 rgba(44,182,125,0.10)",
              transition: "background 0.2s",
            }}
          >
            Certificate ◻
          </a>
        </div>
      </div>

      {/* IBM Developer for Web */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
          alt="IBM Logo"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "contain",
            background: "#fff",
            padding: 6,
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            IBM SkillsBuild
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            Developer for Web
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            Advanced web development certification covering modern frameworks,
            APIs, and full-stack development practices.
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2025
          </div>
          <a
            href="https://habkenny.github.io/IBM_dev_for_Web.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 6,
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
              borderRadius: "0.8rem",
              padding: "0.32rem 0.9rem",
              fontWeight: 700,
              fontSize: "0.97rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px 0 rgba(44,182,125,0.10)",
              transition: "background 0.2s",
            }}
          >
            Certificate ◻
          </a>
        </div>
      </div>

      {/* Sheffield Hallam University */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://www.shu.ac.uk/dist/img/logo-shu.svg"
          alt="Sheffield Hallam Univeristy, United Kingdom"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "cover",
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            <a
              href="https://www.shu.ac.uk/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4f46e5", textDecoration: "none" }}
            >
              Sheffield Hallam Univeristy, UK.
            </a>
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            MSc. Geographical Information System
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            ArcGIS | ArcMap |QGIS | ENVI | WebGIS | Python | JS
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2023
          </div>
          <a
            href="https://habkenny.github.io/MSc_Cert.jpg"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 6,
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
              borderRadius: "0.8rem",
              padding: "0.32rem 0.9rem",
              fontWeight: 700,
              fontSize: "0.97rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px 0 rgba(44,182,125,0.10)",
              transition: "background 0.2s",
            }}
          >
            Certificate ◻
          </a>
        </div>
      </div>
      {/* BSc Environmental Management, FUNAAB */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          marginBottom: 8,
        }}
      >
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.OOKyadFYq6BlEu7JUf6FcQAAAA?pid=Api&P=0&h=180"
          alt="Sheffield Hallam Univeristy, United Kingdom"
          style={{
            width: 56,
            height: 56,
            borderRadius: "1rem",
            objectFit: "cover",
            boxShadow: "0 2px 8px 0 rgba(127,90,240,0.10)",
          }}
        />
        <div style={{ flex: 1 }}>
          <h3
            style={{
              color: "#4f46e5",
              fontWeight: 800,
              fontSize: "1.22rem",
              marginBottom: 2,
              letterSpacing: "-0.01em",
            }}
          >
            <a
              href="https://funaab.edu.ng/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4f46e5", textDecoration: "none" }}
            >
              Federal University of Agriculture, Abeokuta (FUNAAB), Nigeria.
            </a>
          </h3>
          <div
            style={{ color: "#bfc9d1", fontWeight: 600, fontSize: "1.08rem" }}
          >
            BSc Environmental Management & Toxicology
          </div>
          <div
            style={{
              color: "#bfc9d1",
              fontWeight: 500,
              fontSize: "1.01rem",
              marginTop: 2,
            }}
          >
            Environmental Impact Assessment | Climate Change | ArcGIS | ArcMap
            |QGIS
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 70 }}>
          <div
            style={{ color: "#10b981", fontWeight: 800, fontSize: "1.09rem" }}
          >
            2013
          </div>
          <a
            href="https://habkenny.github.io/Kehinde_BScCert.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: 6,
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
              borderRadius: "0.8rem",
              padding: "0.32rem 0.9rem",
              fontWeight: 700,
              fontSize: "0.97rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px 0 rgba(44,182,125,0.10)",
              transition: "background 0.2s",
            }}
          >
            Certificate ◻
          </a>
        </div>
      </div>
    </>
  </motion.div>
));

export default React.memo(Education);
