import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Typed from "typed.js";
import profileImg from "../Snapshots/HABEEB.JPG";

const Hero = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!typedRef.current || prefersReducedMotion) return;
    const typed = new Typed(typedRef.current, {
      strings: [
        "Frontend Developer",
        "React Specialist",
        "Backend Developer",
        "Fullstack Developer",
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1200,
      startDelay: 400,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section
      className="hero-section"
      id="hero"
      aria-labelledby="hero-heading"
      style={{ position: "relative", zIndex: 1, overflow: "hidden" }}
    >
      {/* Animated background gradient */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 60% 40%, #4f46e5 0%, #10b981 60%, #f6f8fa 100%)",
          filter: "blur(80px)",
          opacity: 0.5,
        }}
      />
      <div
        className="container modern-glass"
        style={{
          borderRadius: "2.5rem",
          boxShadow: "0 8px 32px 0 var(--shadow-secondary)",
          padding: "3.5rem 1.5rem 2.5rem 1.5rem",
          marginTop: "2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <motion.div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <motion.img
            src={profileImg}
            alt="Professional headshot of Habeeb Kehinde, Frontend Developer"
            className="profile-img"
            loading="eager"
            width="220"
            height="220"
            style={{
              boxShadow:
                "0 8px 32px 0 var(--shadow-primary), 0 1.5px 8px 0 var(--brand-teal-bg)",
              borderRadius: "50%",
              border: "4px solid #fff",
              background: "#fff",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
          />
        </motion.div>
        <motion.h1
          id="hero-heading"
          className="hero-title"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontWeight: 900,
            fontSize: "clamp(2.5rem, 6vw, 3.8rem)",
            textAlign: "center",
            marginBottom: "1.2rem",
            letterSpacing: "-0.01em",
            background: "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          <span className="visually-hidden">
            Habeeb Kehinde - Professional Portfolio
          </span>
          <span>I'm a </span>
          <span ref={typedRef} aria-live="polite" aria-atomic="true">
            digital experiences
          </span>
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            color: "#232946",
            fontWeight: 500,
            fontSize: "1.25rem",
            textAlign: "center",
            marginBottom: "1.5rem",
            lineHeight: 1.7,
          }}
        >
          I turn complex ideas into clear, responsive interfaces with{" "}
          <strong>React</strong>, <strong>TypeScript</strong>, and modern CSS.
          From first interaction to final detail, I build products that feel
          thoughtful, accessible, and easy to use.
        </motion.p>

        {/* Stats Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
            padding: "1.5rem",
            background: "rgba(255, 255, 255, 0.5)",
            borderRadius: "1rem",
            backdropFilter: "blur(10px)",
          }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ textAlign: "center", minWidth: "100px" }}
          >
            <div
              style={{ fontSize: "2rem", fontWeight: 800, color: "#4f46e5" }}
            >
              16+
            </div>
            <div
              style={{ fontSize: "0.9rem", color: "#232946", fontWeight: 600 }}
            >
              Projects
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ textAlign: "center", minWidth: "100px" }}
          >
            <div
              style={{ fontSize: "2rem", fontWeight: 800, color: "#10b981" }}
            >
              3+
            </div>
            <div
              style={{ fontSize: "0.9rem", color: "#232946", fontWeight: 600 }}
            >
              Years Exp.
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ textAlign: "center", minWidth: "100px" }}
          >
            <div
              style={{ fontSize: "2rem", fontWeight: 800, color: "#4f46e5" }}
            >
              15+
            </div>
            <div
              style={{ fontSize: "0.9rem", color: "#232946", fontWeight: 600 }}
            >
              Technologies
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{ textAlign: "center", minWidth: "100px" }}
          >
            <div
              style={{ fontSize: "2rem", fontWeight: 800, color: "#10b981" }}
            >
              100%
            </div>
            <div
              style={{ fontSize: "0.9rem", color: "#232946", fontWeight: 600 }}
            >
              Responsive
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-buttons"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.2rem",
            marginBottom: "2.2rem",
            flexWrap: "wrap",
          }}
        >
          <motion.a
            href="#projects"
            className="btn btn-primary"
            whileHover={{
              scale: 1.08,
              boxShadow: "0 8px 20px rgba(127, 90, 240, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="View my projects"
            style={{
              fontWeight: 700,
              fontSize: "1.1rem",
              background: "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
              color: "#fff",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.5rem",
              border: "none",
            }}
          >
            View Projects
          </motion.a>
          <motion.a
            href="https://habcvhtml.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            whileHover={{
              scale: 1.08,
              boxShadow: "0 8px 20px rgba(0,87,184,0.18)",
              background: "linear-gradient(120deg, #4f46e5 0%, #10b981 100%)",
              color: "#fff",
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="View Habeeb Kehinde's CV (opens in new tab)"
            style={{ fontWeight: 700, fontSize: "1.1rem" }}
          >
            View CV
          </motion.a>
          <motion.a
            href="#contact"
            className="btn btn-outline"
            whileHover={{
              scale: 1.08,
              boxShadow: "0 8px 20px rgba(0, 184, 148, 0.18)",
              background: "linear-gradient(120deg, #10b981 0%, #4f46e5 100%)",
              color: "#fff",
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Contact me"
            style={{ fontWeight: 700, fontSize: "1.1rem" }}
          >
            Contact Me
          </motion.a>
        </motion.div>
        <motion.nav
          className="social-links"
          aria-label="Social links"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}
        >
          <motion.a
            href="tel:+447769533756"
            aria-label="Call Habeeb Kehinde"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ fontSize: "2rem" }}
            title="Phone"
          >
            <i className="fas fa-phone" aria-hidden="true"></i>
          </motion.a>
          <motion.a
            href="https://wa.me/447769533756?text=Hi%20Habeeb%2C%20I%27d%20like%20to%20connect%20with%20you!"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Habeeb Kehinde"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ fontSize: "2rem" }}
            title="WhatsApp"
          >
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/habeeb-kehinde-b53740103/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile of Habeeb Kehinde"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ fontSize: "2rem" }}
            title="LinkedIn"
          >
            <i className="fab fa-linkedin" aria-hidden="true"></i>
          </motion.a>
          <motion.a
            href="https://github.com/Habkenny"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile of Habeeb Kehinde"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ fontSize: "2rem" }}
            title="GitHub"
          >
            <i className="fab fa-github" aria-hidden="true"></i>
          </motion.a>
        </motion.nav>
      </div>
    </section>
  );
};

export default Hero;
