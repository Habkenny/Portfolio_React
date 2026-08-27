import React from "react";
import { motion } from "framer-motion";
import profileImg from "../Snapshots/HABEEB.JPG";

const About = () => (
  <section
    id="about"
    aria-labelledby="about-heading"
    className="about-section"
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "70vh",
      background: "none",
      margin: 0,
      padding: "3rem 1rem 5rem 1rem",
      position: "relative",
      zIndex: 1,
      overflow: "hidden",
    }}
  >
    {/* Animated blurred gradient background */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          position: "absolute",
          left: "-20%",
          top: "-30%",
          width: "140%",
          height: "140%",
          background:
            "radial-gradient(circle at 30% 30%, var(--brand-blue) 0%, var(--background-secondary) 60%, var(--background-secondary) 100%)",
          filter: "blur(60px)",
          opacity: 0.7,
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        style={{
          position: "absolute",
          right: "-15%",
          bottom: "-20%",
          width: "80%",
          height: "80%",
          background:
            "radial-gradient(circle at 70% 70%, var(--brand-teal) 0%, var(--background-secondary) 80%)",
          filter: "blur(60px)",
          opacity: 0.5,
        }}
      />
    </div>
    <motion.div
      className="about-card modern-glass"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      style={{
        maxWidth: 700,
        width: "100%",
        position: "relative",
        zIndex: 1,
        margin: "0 0.5rem",
        padding: "5rem 2.2rem 3.2rem 2.2rem",
      }}
    >
      {/* Floating badge */}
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
          position: "absolute",
          top: "-2.2rem",
          left: "50%",
          transform: "translateX(-50%)",
          background: "linear-gradient(120deg, #0066cc 0%, #00a78e 100%)",
          color: "#fff",
          borderRadius: "2rem",
          padding: "0.6rem 2rem",
          fontWeight: 700,
          fontSize: "1.1rem",
          boxShadow: "0 2px 12px 0 rgba(31,58,138,0.2)",
          letterSpacing: "0.04em",
          display: "flex",
          alignItems: "center",
          gap: "0.7rem",
          zIndex: 2,
        }}
      >
        <i
          className="fas fa-gem"
          style={{ marginRight: "0.5rem" }}
          aria-hidden="true"
        ></i>
        <span style={{ fontWeight: 700, fontSize: "1.13rem" }}>About Me</span>
      </motion.div>
      {/* Floating avatar with animated ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "2.2rem",
          position: "relative",
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 112,
            height: 112,
            borderRadius: "50%",
            background: "conic-gradient(from 0deg, #0066cc, #00a78e, #0066cc)",
            filter: "blur(2px)",
            transform: "translate(-50%, -50%)",
            zIndex: 1,
          }}
        />
        <img
          src={profileImg}
          alt="Habeeb Kehinde Avatar"
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            objectFit: "cover",
            boxShadow: "0 2px 12px 0 rgba(31,58,138,0.15)",
            border: "4px solid #0066cc",
            position: "relative",
            zIndex: 2,
          }}
        />
      </motion.div>
      {/* Short intro */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          color: "var(--text-primary)",
          fontWeight: 500,
          fontSize: "1.13rem",
          margin: "1.2rem 0 1.7rem 0",
          textAlign: "center",
          lineHeight: 1.8,
          letterSpacing: "0.01em",
        }}
      >
        Hi! I'm{" "}
        <span style={{ color: "#0066cc", fontWeight: 700 }}>
          Habeeb Kehinde
        </span>
        , a passionate frontend developer dedicated to crafting fast,
        accessible, and visually engaging web experiences. I specialize in
        React, modern CSS, and accessibility-first patterns. My goal is to turn
        ideas into delightful, high-performance products that users love.
      </motion.p>

      {/* Core values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2.2rem",
          margin: "1.5rem 0 2.2rem 0",
          flexWrap: "wrap",
        }}
      >
        <div
          className="about-value"
          style={{ background: "rgba(15,118,110,0.1)", color: "#00a78e" }}
        >
          <i
            className="fas fa-heart"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", marginRight: 8 }}
          ></i>
          Empathy-Driven Design
        </div>
        <div
          className="about-value"
          style={{ background: "rgba(31,58,138,0.1)", color: "#0066cc" }}
        >
          <i
            className="fas fa-rocket"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", marginRight: 8 }}
          ></i>
          Passionate About Performance
        </div>
        <div
          className="about-value"
          style={{ background: "rgba(15,118,110,0.1)", color: "#00a78e" }}
        >
          <i
            className="fas fa-universal-access"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", marginRight: 8 }}
          ></i>
          Accessibility First
        </div>
        <div
          className="about-value"
          style={{ background: "rgba(31,58,138,0.1)", color: "#0066cc" }}
        >
          <i
            className="fas fa-lightbulb"
            aria-hidden="true"
            style={{ fontSize: "1.5rem", marginRight: 8 }}
          ></i>
          Continuous Learning
        </div>
      </motion.div>
    </motion.div>
  </section>
);

export default React.memo(About);
