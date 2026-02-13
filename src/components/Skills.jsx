import React from "react";
import { motion } from "framer-motion";

/**
 * Skills Component
 * Displays categorized developer skills with proficiency levels
 */
const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Technologies",
      skills: [
        { name: "HTML5", icon: "fa-html5", level: 95 },
        { name: "CSS3", icon: "fa-css3-alt", level: 90 },
        { name: "JavaScript", icon: "fa-js-square", level: 85 },
        { name: "React.js", icon: "fa-react", level: 80 },
      ],
    },
    {
      category: "Frameworks & Libraries",
      skills: [
        { name: "Bootstrap", icon: "fa-bootstrap", level: 88 },
        { name: "Tailwind CSS", icon: "fa-palette", level: 82 },
        { name: "Responsive Design", icon: "fa-mobile-alt", level: 92 },
        { name: "Animation (CSS & JS)", icon: "fa-film", level: 75 },
      ],
    },
    {
      category: "Development & Tools",
      skills: [
        { name: "Git & GitHub", icon: "fa-code-branch", level: 90 },
        { name: "VS Code", icon: "fa-code", level: 95 },
        { name: "Figma", icon: "fa-figma", level: 70 },
        { name: "Web Performance", icon: "fa-bolt", level: 78 },
      ],
    },
    {
      category: "Best Practices",
      skills: [
        {
          name: "Accessibility (WCAG)",
          icon: "fa-universal-access",
          level: 85,
        },
        { name: "SEO Optimization", icon: "fa-search", level: 80 },
        { name: "Clean Code", icon: "fa-check-square", level: 88 },
        { name: "Responsive & Mobile-First", icon: "fa-mobile-alt", level: 90 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-heading"
      style={{
        position: "relative",
        zIndex: 1,
        marginTop: "2rem",
        overflow: "hidden",
      }}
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
            "radial-gradient(circle at 60% 60%, var(--accent-tertiary) 0%, var(--accent-secondary) 60%, var(--bg-primary) 100%)",
          filter: "blur(80px)",
          opacity: 0.45,
        }}
      />
      {/* Floating badge */}
      <div
        style={{
          position: "absolute",
          top: "-1.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          width: "auto",
          maxWidth: "90%",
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
            background:
              "linear-gradient(120deg, var(--accent-tertiary) 0%, var(--accent-secondary) 100%)",
            color: "#fff",
            borderRadius: "2rem",
            padding: "0.5rem 1.25rem",
            fontWeight: 700,
            fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
            boxShadow: "0 2px 12px 0 var(--shadow-primary)",
            letterSpacing: "0.04em",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            whiteSpace: "nowrap",
          }}
        >
          <i
            className="fas fa-cog"
            aria-hidden="true"
            style={{ fontSize: "1rem" }}
          ></i>
          Skills
        </motion.div>
      </div>
      <div
        className="container modern-glass"
        style={{
          borderRadius: "1.7rem",
          boxShadow: "0 8px 32px 0 var(--shadow-secondary)",
          padding:
            "clamp(2rem, 5vw, 3rem) clamp(1rem, 3vw, 1.5rem) clamp(2rem, 4vw, 2.5rem)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Animated accent divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            height: "6px",
            background:
              "linear-gradient(90deg, var(--accent-tertiary) 0%, var(--accent-secondary) 100%)",
            borderRadius: "1.5rem",
            marginBottom: "2rem",
            position: "relative",
            zIndex: 1,
          }}
        />
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            id="skills-heading"
            className="section-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <i
              className="fas fa-cog"
              style={{ marginRight: "0.5rem" }}
              aria-hidden="true"
            ></i>
            Skills & Expertise
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            A comprehensive toolkit for building modern, accessible web
            experiences. My skillset covers frontend technologies, frameworks,
            tools, and best practices for professional results.
          </motion.p>
        </motion.div>
        <div className="skills-categories">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
            >
              <motion.h3
                className="category-title"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 + 0.1, duration: 0.6 }}
              >
                <i
                  className="fas fa-chevron-right"
                  style={{ marginRight: "0.5rem" }}
                  aria-hidden="true"
                ></i>
                {category.category}
              </motion.h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: catIndex * 0.1 + skillIndex * 0.05,
                      duration: 0.6,
                    }}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    }}
                    style={{
                      background: "rgba(255,255,255,0.98)",
                      borderRadius: "1.1rem",
                      boxShadow: "0 2px 12px 0 rgba(127,90,240,0.10)",
                      padding:
                        "clamp(0.9rem, 3vw, 1.2rem) clamp(0.8rem, 2.5vw, 1rem)",
                      marginBottom: "0.7rem",
                    }}
                  >
                    <motion.div
                      className="skill-header"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "clamp(0.5rem, 2vw, 0.7rem)",
                        flexWrap: "nowrap",
                      }}
                    >
                      <motion.i
                        className={`fas ${skill.icon}`}
                        whileHover={{ scale: 1.08 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 10,
                        }}
                        aria-label={`Skill: ${skill.name}`}
                        style={{
                          fontSize: "clamp(1.4rem, 4vw, 1.7rem)",
                          flexShrink: 0,
                        }}
                      ></motion.i>
                      <h4
                        className="skill-name"
                        style={{
                          fontWeight: 700,
                          fontSize: "clamp(0.95rem, 2.5vw, 1.08rem)",
                          margin: 0,
                          lineHeight: 1.3,
                          wordBreak: "break-word",
                          flex: 1,
                        }}
                      >
                        {skill.name}
                      </h4>
                    </motion.div>
                    <motion.div
                      className="skill-progress"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: catIndex * 0.1 + skillIndex * 0.05 + 0.2,
                        duration: 0.6,
                      }}
                      style={{ marginTop: "0.7rem" }}
                    >
                      <div
                        className="progress-bar"
                        style={{
                          background: "#e3e7ed",
                          borderRadius: "10px",
                          height: "clamp(10px, 2.5vw, 12px)",
                          flex: 1,
                          minWidth: 0,
                          overflow: "hidden",
                        }}
                      >
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: catIndex * 0.1 + skillIndex * 0.05 + 0.3,
                            duration: 1,
                            ease: "easeOut",
                          }}
                          style={{
                            height: "100%",
                            background:
                              "linear-gradient(90deg, var(--accent-tertiary) 0%, var(--accent-secondary) 100%)",
                            borderRadius: "10px",
                            boxShadow: "0 0 10px var(--accent-tertiary)",
                          }}
                        ></motion.div>
                      </div>
                      <motion.span
                        className="skill-level"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIndex * 0.1 + skillIndex * 0.05 + 0.5,
                          duration: 0.6,
                        }}
                        style={{
                          fontWeight: 700,
                          color: "var(--accent-tertiary)",
                          minWidth: "clamp(35px, 8vw, 40px)",
                          textAlign: "right",
                          fontSize: "clamp(0.85rem, 2.2vw, 0.95rem)",
                          marginLeft: "clamp(6px, 1.5vw, 8px)",
                          flexShrink: 0,
                        }}
                      >
                        {skill.level}%
                      </motion.span>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(Skills);
