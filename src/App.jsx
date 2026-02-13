import React from "react";
import {
  ErrorBoundary,
  Navbar,
  Hero,
  Projects,
  About,
  Skills,
  Education,
  Contact,
  Footer,
  ScrollToTop,
  Blog,
} from "./components";
import TechStackCarousel from "./components/TechStackCarousel.jsx";

/**
 * Main App Component
 * Renders the complete portfolio layout with error boundary protection
 */
function App() {
  return (
    <ErrorBoundary>
      <div className="app">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <div className="section-fade">
            <Hero />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <Projects />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <About />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <TechStackCarousel />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <Skills />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <Education />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <Blog />
          </div>
          <hr className="section-divider" />
          <div className="section-fade">
            <Contact />
          </div>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </ErrorBoundary>
  );
}

export default App;
