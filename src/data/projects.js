// src/data/projects.js
// Project data and image imports for Projects.jsx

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
import ironforge from "../Snapshots/ironforge.jpg";
import VueSaaSAnalyticsDashbd from "../Snapshots/VueSaaSAnalyticsDashbd.png";

export const projects = [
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
    slug: "iron forge",
    title: "iron forge gym",
    description:
    "Train like a beast, look like a legend",
    image: ironforge,
    liveDemo: "https://gymrepos.netlify.app/",
    github: "https://github.com/Habkenny/GymRepo",
    technologies: [
      "React 19",
      "Vite",
     
    ],
    category: "Landing Page",
    year: "2026",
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
    technologies: ["Vue 3", "TypeScript", "Tailwind CSS", "NestJS", "Prisma"],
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
      "HTML5",
      "CSS3",
      "JavaScript",
      "UI/UX Design",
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
    github: "https://github.com/Habkenny/Saalify---Modern-E-Commerce-Platform",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Font Awesome",
      "PWA",
      "Dark Mode",
      "Responsive Design",
      "localStorage",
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
    technologies: [
      "HTML5",
      "CSS3",
      "Responsive Design",
      "JavaScript",
      "Bootstrap",
      "E-Commerce",
    ],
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
    technologies: [
      "HTML5",
      "CSS3",
      "Responsive Design",
      "Bootstrap",
      "JavaScript",
      "Animations",
    ],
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
      "HTML5",
      "JavaScript",
      "UI/UX Design",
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
      "UI/UX Design",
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
    liveDemo: "https://rokkers-foundation-charity.vercel.app/",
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
    technologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "LocalStorage API",
      "PWA",
      "Service Workers",
    ],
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
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "UI/UX Design",
    ],
    category: "Web App",
    year: "2023",
    featured: true,
  },
];
