import React from "react";
import "./Blog.css";

const articles = [
  {
    id: 1,
    title: "How I Built [Specific Project]: Technical Deep Dive",
    summary:
      "A behind-the-scenes look at the architecture, tools, and challenges of building [Specific Project].",
    date: "2026-02-09",
    slug: "technical-deep-dive",
    author: "Habeeb Kehinde",
    tags: ["React", "Architecture", "Case Study"],
  },
  {
    id: 2,
    title: "5 React Performance Mistakes I Fixed",
    summary:
      "Common pitfalls in React apps and how I resolved them for faster, smoother user experiences.",
    date: "2026-02-09",
    slug: "react-performance-mistakes",
    author: "Habeeb Kehinde",
    tags: ["React", "Performance", "Optimization"],
  },
  {
    id: 3,
    title: "Making Web Apps Accessible: Practical Guide",
    summary:
      "Actionable steps and real-world examples for improving accessibility in modern web apps.",
    date: "2026-02-09",
    slug: "web-accessibility-guide",
    author: "Habeeb Kehinde",
    tags: ["Accessibility", "Web", "Guide"],
  },
];

export default function Blog() {
  return (
    <section aria-labelledby="blog-title" className="blog-section">
      <h2 id="blog-title">Blog</h2>
      <ul className="blog-list">
        {articles.map((article) => (
          <li key={article.id} className="blog-article">
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <div className="blog-meta">
              <span className="blog-author">By {article.author}</span>
              <span className="blog-date"> | {article.date}</span>
              <span className="blog-tags">
                {article.tags.map((tag) => (
                  <span key={tag} className="blog-tag">
                    {tag}
                  </span>
                ))}
              </span>
            </div>
            <div className="blog-actions">
              <a
                href={`/blog/${article.slug}`}
                className="blog-link"
                aria-label={`Read full article: ${article.title}`}
              >
                View Full Article
              </a>
              <a
                href={`https://medium.com/@Habkenny/${article.slug}`}
                className="blog-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read on Medium: ${article.title}`}
              >
                Medium
              </a>
              <a
                href={`https://dev.to/habkenny/${article.slug}`}
                className="blog-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read on Dev.to: ${article.title}`}
              >
                Dev.to
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
