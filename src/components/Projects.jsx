import React, { useMemo, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver.js";

import SaalifyImg from "../Snapshots/SaalifyImg.png";
import RokkersImg from "../Snapshots/RokkersPics.png";
import TodoImg from "../Snapshots/TODO_List.png";
import TaskFlowImg from "../Snapshots/TaskFlow.png";
import ShopEaseImg from "../Snapshots/ShopEase.png";
import PhdImg from "../Snapshots/PHd.png";
import FliprlyImg from "../Snapshots/Fliprly.png";
import BirthdayImg from "../Snapshots/BirthdayMessGe.png";
import habtech_blog from "../Snapshots/habtech_blog.png";
import RealEstateECommerce from "../Snapshots/RealEstateECommerce.png";
import JobBoard from "../Snapshots/JobBoard.png";
import taskManager from "../Snapshots/taskManager.png";
import IRI from "../Snapshots/IRI.png";
import DataSync from "../Snapshots/DataSync.png";
import MSKMARYAMNikaah from "../Snapshots/MSKMARYAMNikaah.png";
import WeddingCard from "../Snapshots/WeddingCard.png";
import VueSaaSAnalyticsDashbd from "../Snapshots/VueSaaSAnalyticsDashbd.png";

const ProjectCard = ({ project, baseUrl, onImageError, hasError }) => {
  const [cardRef, isVisible] = useIntersectionObserver({ threshold: 0.15 });
  const isFeatured = project.featured;
  const cardInnerRef = useRef(null);

  return (
    <motion.article
      ref={cardRef}
      className={`project-card modern-glass ${isVisible ? "visible" : ""} ${isFeatured ? "featured-project" : ""}`}
      role="listitem"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "relative",
        borderImage: "var(--gradient-primary) 1",
      }}
    >
      <div ref={cardInnerRef} className="card-tilt-inner">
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
            <motion.img
              src={project.image}
              alt={`${project.title} - ${project.category}`}
              className="project-image"
              loading="lazy"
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
};

// Technology list is now auto-generated from projects

const Projects = () => {
  const baseUrl = useMemo(() => import.meta.env.BASE_URL || "/", []);
  const [imageErrors, setImageErrors] = useState({});
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortOption, setSortOption] = useState("featured");

  // Restore handleImageError function
  const handleImageError = (slug) => {
    setImageErrors((prev) => ({ ...prev, [slug]: true }));
  };

  const projects = useMemo(
    () => [
      // Featured project
      {
        slug: "job-board",
        title: "Job Board Website",
        description:
          "Modern job board platform connecting job seekers with top companies. Features advanced search, filtering, and responsive design for seamless browsing across devices",
        image: JobBoard,
        liveDemo: "https://habkenny.github.io/JobBoardWebsite/",
        github: "https://github.com/Habkenny/JobBoardWebsite",
        technologies: [
          "React 19",
          "Tailwind CSS",
          "React Router",
          "Lucide React",
          "Vite",
          "TanStack Query",
          "React Hot Toast",
        ],
        category: "Web App",
        year: "2026",
        featured: true,
      },
      {
        slug: "msk-maryam-wedding",
        title: "The Blessed Union",
        description:
          "Elegant wedding website celebrating a special union. Features event details, photo gallery, RSVP system, and countdown timer with beautiful animations and modern design",
        image: MSKMARYAMNikaah,
        liveDemo: "https://msk-maryam-wedding.vercel.app/",
        github: "https://github.com/Habkenny/MSKNikaahPage",
        technologies: [
          "React 19",
          "Vite",
          "React Router",
          "Framer Motion",
          "Bootstrap 5",
        ],
        category: "Landing Page",
        year: "2025",
        featured: true,
      },
      {
        slug: "MSKMWeddingCard",
        title: "Wedding Invitation Card",
        description:
          "Beautiful digital wedding invitation with elegant design and smooth animations. Features event information, venue details, and interactive elements for a memorable experience",
        image: WeddingCard,
        liveDemo: "https://mskmweddingcard.netlify.app/",
        github: "https://github.com/Habkenny/MSKMWeddingCard",
        technologies: ["HTML5", "CSS3"],
        category: "Landing Page",
        year: "2025",
        featured: true,
      },
      {
        slug: "VueSaaSAnalyticsDashboard",
        title: "Vue SaaS Analytics Dashboard",
        description:
          "Professional analytics dashboard for SaaS platforms. Features interactive data visualizations, real-time metrics, and customizable dashboards with responsive design for monitoring key business insights",
        image: VueSaaSAnalyticsDashbd,
        liveDemo: "https://vue-saa-s-analytics-dashboard.vercel.app/",
        github: "https://github.com/Habkenny/VueSaaSAnalyticsDashboard",
        technologies: [
          "Vue 3",
          "TypeScript",
          "Tailwind CSS",
          "NestJS",
          "Prisma",
        ],
        category: "Dashboard",
        year: "2025",
        featured: true,
      },
      {
        slug: "real-estate",
        title: "Real Estate E-Commerce",
        description:
          "Comprehensive real estate platform for property listings, searches, and management. Features advanced filtering, property details, and responsive design for optimal viewing experience",
        image: RealEstateECommerce,
        liveDemo: "https://real-estate-ecommerce-grid.vercel.app/",
        github: "https://github.com/Habkenny/RealEstateEcommerceGrid",
        technologies: [
          "React 18",
          "Vite",
          "Tailwind CSS",
          "D3.js",
          "Framer Motion",
          "Vitest",
        ],
        category: "E-Commerce",
        year: "2025",
        featured: true,
      },
      {
        slug: "iri",
        title: "IRI Platform",
        description:
          "Integrated resource information platform built with TypeScript. Features data management, interactive dashboards, and Bootstrap components for a professional user experience",
        image: IRI,
        liveDemo: "https://iri-website.vercel.app/",
        github: "https://github.com/Habkenny/iri-website",
        technologies: [
          "React",
          "TypeScript",
          "Bootstrap",
          "JavaScript",
          "Responsive Design",
        ],
        category: "Web App",
        year: "2025",
        featured: true,
      },
      {
        slug: "datasync",
        title: "DataSync Pro",
        description:
          "B2B SaaS landing page showcasing data synchronization solutions. Features smooth animations, modern design, and compelling call-to-action elements for business clients",
        image: DataSync,
        liveDemo: "https://b2-b-saa-s-landing-page-conversion.vercel.app/",
        github: "https://github.com/Habkenny/B2BSaaSLandingPageConversionLab",
        technologies: ["React", "TypeScript", "Vite", "ESLint"],
        category: "Landing Page",
        year: "2025",
        featured: true,
      },
      {
        slug: "saalify",
        title: "Saalify",
        description:
          "Freelance services marketplace connecting clients with skilled professionals. Features service listings, user profiles, search functionality, and responsive design",
        image: SaalifyImg,
        liveDemo: "https://saalify-modern-e-commerce-platform.vercel.app/",
        github:
          "https://github.com/Habkenny/Saalify---Modern-E-Commerce-Platform",
        technologies: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Font Awesome",
          "PWA",
          "Dark Mode",
        ],
        category: "E-Commerce",
        year: "2024",
        featured: true,
      },
      {
        slug: "shopease",
        title: "ShopEase",
        description:
          "Full-featured e-commerce platform with product catalog, shopping cart, and checkout system. Includes form validation, local storage, and responsive design for all devices",
        image: ShopEaseImg,
        liveDemo: "https://shopeasecommerc.netlify.app/",
        github: "https://github.com/Habkenny/E_Commerce_LP",
        technologies: ["HTML5", "CSS3", "Responsive Design"],
        category: "E-Commerce",
        year: "2024",
        featured: true,
      },
      {
        slug: "taskflow",
        title: "TaskFlow",
        description:
          "Sophisticated task management application with workflow automation features. Includes task prioritization, progress tracking, and intuitive drag-and-drop interface",
        image: TaskFlowImg,
        liveDemo: "https://taskflowlp.netlify.app/",
        github: "https://github.com/Habkenny/TaskFlow_Landing_Page",
        technologies: ["HTML5", "CSS3", "Responsive Design"],
        category: "Landing Page",
        year: "2024",
        featured: true,
      },
      {
        slug: "habtech-blog",
        title: "HabTech Blog",
        description:
          "Developer blog platform featuring technical articles, tutorials, and insights. Built with SEO optimization, responsive design, and clean reading experience",
        image: habtech_blog,
        liveDemo: "https://habkenny.github.io/BlogAppWithCursorAI/",
        github: "https://github.com/Habkenny/BlogAppWithCursorAI",
        technologies: [
          "React 18",
          "Vite",
          "React Markdown",
          "CSS3",
          "localStorage",
        ],
        category: "Web App",
        year: "2024",
        featured: true,
      },
      {
        slug: "task-manager",
        title: "Task Manager",
        description:
          "Streamlined task management app with priority levels, categories, and local storage persistence. Features clean UI, task filtering, and completion tracking",
        image: taskManager,
        liveDemo: "https://habkenny.github.io/TaskMAnagerApp/",
        github: "https://github.com/Habkenny/TaskMAnagerApp",
        technologies: ["React 18", "Vite", "CSS3", "localStorage"],
        category: "Web App",
        year: "2024",
        featured: true,
      },
      {
        slug: "fliprly",
        title: "Fliprly",
        description:
          "Social media-inspired content sharing platform with interactive flip cards. Features dynamic content display, smooth animations, and engaging user interactions",
        image: FliprlyImg,
        liveDemo: "https://habkenny.github.io/Flrpy_LP_demo/",
        github: "https://github.com/Habkenny/Fliprly",
        technologies: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Bootstrap",
          "Responsive Design",
        ],
        category: "Landing Page",
        year: "2024",
        featured: true,
      },
      {
        slug: "rokkers",
        title: "Rokkers",
        description:
          "Music and entertainment community platform featuring artist profiles, event listings, and media galleries. Built with responsive design and modern web technologies",
        image: RokkersImg,
        liveDemo: "https://habkenny.github.io/Rokkers_Foundation_Charity/",
        github: "https://github.com/Habkenny/Rokkers_Foundation_Charity",
        technologies: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Bootstrap",
          "Responsive Design",
          "SEO",
        ],
        category: "Web App",
        year: "2024",
        featured: true,
      },
      {
        slug: "phd",
        title: "PHd Project",
        description:
          "Academic research and educational resource platform for PhD students and researchers. Features document management, resource libraries, and collaborative tools",
        image: PhdImg,
        liveDemo: "https://habkenny.github.io/PhD-Application-Form/",
        github: "https://github.com/Habkenny/PhD-Application-Form",
        technologies: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Form Validation",
          "Responsive Design",
        ],
        category: "Web App",
        year: "2024",
        featured: true,
      },
      {
        slug: "todo-list",
        title: "TODO List App",
        description:
          "Simple yet powerful TODO list application with local storage persistence. Features task creation, editing, deletion, and completion tracking with clean interface",
        image: TodoImg,
        liveDemo: "https://habkenny.github.io/Habtech-To_Do_List/",
        github: "https://github.com/Habkenny/Habtech-To_Do_List",
        technologies: ["JavaScript", "HTML5", "CSS3", "LocalStorage API"],
        category: "Web App",
        year: "2023",
        featured: true,
      },
      {
        slug: "birthday-message",
        title: "Birthday Message Generator",
        description:
          "Creative birthday message generator with customization options. Features personalized templates, interactive design elements, and shareable birthday greetings",
        image: BirthdayImg,
        liveDemo: "https://habkenny.github.io/Birthday_Card_Generator/",
        github: "https://github.com/Habkenny/Birthday_Card_Generator",
        technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
        category: "Web App",
        year: "2023",
        featured: true,
      },
    ],
    [],
  );

  // Auto-generate technology list from projects
  const allTechnologies = useMemo(() => {
    const techs = new Set();
    projects.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
    return Array.from(techs).sort();
  }, [projects]);

  // Sorting logic
  const sortedProjects = useMemo(() => {
    const sorted = [...projects];
    switch (sortOption) {
      case "featured":
        return sorted.sort(
          (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
        );
      case "newest":
        return sorted.sort((a, b) => parseInt(b.year) - parseInt(a.year));
      case "oldest":
        return sorted.sort((a, b) => parseInt(a.year) - parseInt(b.year));
      case "name":
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  }, [projects, sortOption]);

  // Filtering logic
  const filteredProjects = useMemo(() => {
    let filtered = sortedProjects;

    // Filter by technology
    if (activeFilter !== "All") {
      filtered = filtered.filter((p) => p.technologies.includes(activeFilter));
    }

    return filtered;
  }, [sortedProjects, activeFilter]);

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

        {/* Sort Controls */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "1.5rem",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <label
              htmlFor="sort-select"
              style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}
            >
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              aria-label="Sort projects"
              style={{
                padding: "0.65rem 1rem",
                borderRadius: "0.5rem",
                border: "2px solid var(--border-color, rgba(255,255,255,0.1))",
                background: "var(--background-secondary, rgba(0,0,0,0.3))",
                color: "var(--text-primary, #fff)",
                fontSize: "0.95rem",
                cursor: "pointer",
                outline: "none",
              }}
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Project Count */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            fontWeight: 500,
          }}
        >
          {activeFilter !== "All" ? (
            <span>
              Showing <strong>{filteredProjects.length}</strong> of{" "}
              <strong>{projects.length}</strong> projects
            </span>
          ) : (
            <span>
              <strong>{projects.length}</strong> projects total
            </span>
          )}
        </div>

        {/* Filter buttons for accessibility and filtering */}
        <motion.nav
          aria-label="Filter projects by technology"
          style={{
            marginBottom: "2rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
          }}
        >
          <button
            className={`filter-btn${activeFilter === "All" ? " active" : ""}`}
            aria-pressed={activeFilter === "All"}
            tabIndex={0}
            onClick={() => setActiveFilter("All")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setActiveFilter("All");
            }}
          >
            All
          </button>
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              className={`filter-btn${activeFilter === tech ? " active" : ""}`}
              aria-pressed={activeFilter === tech}
              tabIndex={0}
              onClick={() => setActiveFilter(tech)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveFilter(tech);
              }}
            >
              {tech}
            </button>
          ))}
        </motion.nav>

        <div className="projects-grid" role="list" aria-label="Project List">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={`${project.slug}-${project.title}`}
              project={project}
              baseUrl={baseUrl}
              onImageError={handleImageError}
              hasError={imageErrors[project.slug]}
              aria-label={`Project: ${project.title}`}
            />
          ))}
        </div>
        <div
          style={{
            textAlign: "center",
            marginTop: "2.5rem",
            color: "var(--text-secondary)",
            fontSize: "1.08rem",
          }}
        >
          Interested in more? Visit my{" "}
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
