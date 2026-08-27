import PropTypes from "prop-types";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver.js";

import { projects } from "../data/projects.js";

const ProjectCard = React.memo(
  ({ project, onImageError, hasError, compact = false, ...rest }) => {
    const [cardRef, isVisible] = useIntersectionObserver({ threshold: 0.15 });
    const isFeatured = project.featured;

    return (
      <motion.article
        ref={cardRef}
        {...rest}
        className={`project-card modern-glass ${compact ? "project-card-compact" : ""} ${isVisible ? "visible" : ""} ${isFeatured ? "featured-project" : ""}`}
        role="listitem"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            // Optionally open live demo or details
            if (project.liveDemo) window.open(project.liveDemo, "_blank");
          }
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "relative",
          borderImage: "var(--gradient-primary) 1",
        }}
      >
        <div className="card-tilt-inner">
          {isFeatured && (
            <div className="featured-badge" title="Featured Project">
              <i
                className="fas fa-star"
                style={{ marginRight: 4 }}
                aria-hidden="true"
              ></i>
              <span style={{ fontWeight: 700 }}>Featured</span>
            </div>
          )}
          <motion.div
            className="project-image-container enhanced-shadow"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.3 }}
          >
            {!hasError ? (
              <>
                {!project.image ? (
                  <div className="image-skeleton" />
                ) : (
                  <motion.img
                    src={project.image}
                    alt={`${project.title} - ${project.category}`}
                    className="project-image"
                    loading={compact ? "lazy" : "eager"}
                    decoding="async"
                    fetchpriority="low"
                    onError={() => onImageError(project.slug)}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      boxShadow: "0 8px 32px 0 var(--shadow-primary)",
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                  />
                )}
              </>
            ) : (
              <div
                className="project-image-placeholder"
                role="img"
                aria-label="Project image unavailable"
              >
                [Image]
              </div>
            )}
            <motion.div
              className="project-image-overlay"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {project.liveDemo && (
                <motion.a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-quick-link gradient-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`View live demo of ${project.title}`}
                >
                  <i
                    className="fas fa-play"
                    style={{ marginRight: "0.4rem" }}
                    aria-hidden="true"
                  ></i>
                  View Demo
                </motion.a>
              )}
            </motion.div>
          </motion.div>

          <motion.h3
            className="project-title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {project.title}
          </motion.h3>
          <motion.p
            className="project-description"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {project.description}
          </motion.p>

          <motion.div
            className="project-meta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            style={{
              display: "flex",
              gap: "0.75rem",
              marginBottom: "0.75rem",
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
            }}
          >
            <span
              title="Category"
              style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
            >
              <i className="fas fa-folder" aria-hidden="true"></i>{" "}
              {project.category}
            </span>
            <span
              title="Year"
              style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
            >
              <i className="fas fa-calendar" aria-hidden="true"></i>{" "}
              {project.year}
            </span>
            <span
              title="Technologies"
              style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
            >
              <i className="fas fa-code" aria-hidden="true"></i>{" "}
              {project.technologies.length} tech
              {project.technologies.length !== 1 ? "s" : ""}
            </span>
          </motion.div>

          <motion.div
            className="project-technologies"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="tech-tags">
              {project.technologies.map((tech, idx) => (
                <motion.span
                  key={tech}
                  className="tech-tag animated-tag"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.1 + idx * 0.07,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 400,
                    damping: 18,
                  }}
                  whileHover={{
                    scale: 1.13,
                    background: "var(--gradient-secondary)",
                  }}
                  aria-label={`Technology: ${tech}`}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="project-links"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {project.liveDemo && (
              <motion.a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary gradient-btn"
                whileHover={{
                  scale: 1.08,
                  background: "var(--gradient-secondary)",
                }}
                whileTap={{ scale: 0.95 }}
                aria-label={`View live demo of ${project.title}`}
              >
                <i
                  className="fas fa-eye"
                  style={{ marginRight: "0.4rem" }}
                  aria-hidden="true"
                ></i>
                Live Demo
              </motion.a>
            )}
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary gradient-btn"
                whileHover={{
                  scale: 1.08,
                  background: "var(--gradient-primary)",
                }}
                whileTap={{ scale: 0.95 }}
                aria-label={`View source code of ${project.title} on GitHub`}
              >
                <i
                  className="fas fa-code"
                  style={{ marginRight: "0.4rem" }}
                  aria-hidden="true"
                ></i>
                View Code
              </motion.a>
            )}
          </motion.div>
        </div>
      </motion.article>
    );
  },
);

ProjectCard.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.any.isRequired,
    liveDemo: PropTypes.string,
    github: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    category: PropTypes.string.isRequired,
    year: PropTypes.string.isRequired,
    featured: PropTypes.bool,
  }).isRequired,
  onImageError: PropTypes.func.isRequired,
  hasError: PropTypes.bool,
  compact: PropTypes.bool,
};

const Projects = () => {
  const [imageErrors, setImageErrors] = useState({});
  const [archiveFilter, setArchiveFilter] = useState("All");

  // Restore handleImageError function
  const handleImageError = (slug) => {
    setImageErrors((prev) => ({ ...prev, [slug]: true }));
  };

  const selectedProjects = projects.slice(0, 6);
  const archiveProjects = projects.slice(6);
  const categories = [
    "All",
    ...new Set(archiveProjects.map((project) => project.category)),
  ];
  const filteredArchiveProjects = archiveProjects.filter(
    (project) => archiveFilter === "All" || project.category === archiveFilter,
  );

  const renderProject = (project, compact = false) => (
    <ProjectCard
      key={`${project.slug}-${project.title}`}
      project={project}
      onImageError={handleImageError}
      hasError={imageErrors[project.slug]}
      compact={compact}
      aria-label={`Project: ${project.title}`}
    />
  );

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
      aria-label="Projects Section"
      style={{ position: "relative", zIndex: 1, marginTop: "2rem" }}
      tabIndex={-1}
    >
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
            background: "var(--gradient-primary)",
            color: "#fff",
            borderRadius: "2rem",
            padding: "0.5rem 1.5rem",
            fontWeight: 700,
            fontSize: "1.1rem",
            boxShadow: "0 2px 12px 0 var(--shadow-primary)",
            letterSpacing: "0.04em",
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
          }}
        >
          <i
            className="fas fa-briefcase"
            style={{ marginRight: "0.5rem" }}
            aria-hidden="true"
          ></i>
          Portfolio
        </motion.div>
      </div>
      <div
        className="container"
        style={{
          backdropFilter: "blur(10px) saturate(160%)",
          background: "var(--background-glass)",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px 0 var(--shadow-secondary)",
          padding: "2.5rem 1.5rem",
          position: "relative",
        }}
      >
        {/* Animated accent divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            height: "5px",
            background: "var(--gradient-primary)",
            borderRadius: "1.5rem",
            marginBottom: "1.5rem",
          }}
        />
        <h2 id="projects-heading" className="section-title">
          Projects
        </h2>
        <div className="section-subtitle" style={{ marginBottom: "2.2rem" }}>
          A selection of my best work, demonstrating expertise in modern web
          development, UI/UX, and problem solving. Each project is crafted with
          attention to detail and a focus on delivering real value.
        </div>

        <div className="projects-context" aria-label="Project selection summary">
          <span>Selected work</span>
          <span>{selectedProjects.length.toString().padStart(2, "0")} projects</span>
        </div>

        <div className="projects-grid" role="list" aria-label="Project List">
          {selectedProjects.map((project) => renderProject(project))}
        </div>
        <div className="archive-heading">
          <div>
            <span className="archive-kicker">The full archive</span>
            <h3>More work, more ways to build.</h3>
          </div>
          <span>{archiveProjects.length.toString().padStart(2, "0")} projects</span>
        </div>
        <div className="archive-filters" aria-label="Filter project archive">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`archive-filter ${archiveFilter === category ? "active" : ""}`}
              aria-pressed={archiveFilter === category}
              onClick={() => setArchiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="projects-grid archive-grid" role="list" aria-label="Project Archive">
          {filteredArchiveProjects.map((project) => renderProject(project, true))}
        </div>
        <div
          style={{
            textAlign: "center",
            marginTop: "2.5rem",
            color: "var(--text-secondary)",
            fontSize: "1.08rem",
          }}
        >
          Explore the code behind these projects on my{" "}
          <a
            href="https://github.com/Habkenny"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--brand-blue)",
              textDecoration: "underline",
              fontWeight: 600,
            }}
          >
            GitHub
          </a>{" "}
          for additional projects and open source work.
        </div>
      </div>
    </section>
  );
};

export default Projects;
