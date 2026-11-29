import React, { useState } from "react";
import { FaExternalLinkAlt, FaLaptopCode, FaChevronDown } from "react-icons/fa";
import data from "../data/data.json";
import "./Projects.css";

interface Project {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  tags: string[];
  highlights: string[];
  technologies: string[];
  link: string;
  featured: boolean;
}

const hasLink = (link: string) => !!link && link !== "#";

const Projects: React.FC = () => {
  const [showMore, setShowMore] = useState(false);
  const projects: Project[] = data.projects;
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="projects-section" data-aos="fade-up">
      <div className="container">
        <div className="section-header">
          <FaLaptopCode className="section-icon" />
          <h2 className="section-title">Projects</h2>
          <div className="section-subtitle">
            AI, full-stack, backend and cloud work. Tags show where each project sits.
          </div>
        </div>

        <div className="projects-grid">
          {featured.map((project, index) => (
            <div key={project.id} className="flip-card" data-aos="zoom-in" data-aos-delay={index * 100}>
              <div className="flip-card-inner">
                {/* Front Side */}
                <div className="flip-card-front">
                  <div className="project-image">{project.emoji}</div>
                  <p className="title">{project.title}</p>
                  <p className="project-tagline">{project.tagline}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-category">{tag}</span>
                    ))}
                  </div>
                  <p className="hover-text">Hover to explore</p>
                </div>

                {/* Back Side */}
                <div className="flip-card-back">
                  <p className="title">{project.title}</p>
                  <ul className="highlights-list">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  <div className="skills-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="skill-badge">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {hasLink(project.link) && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        <FaExternalLinkAlt /> View Project
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {more.length > 0 && (
          <div className="more-projects">
            <button
              className="more-projects-toggle"
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
            >
              {showMore ? "Show fewer projects" : `More projects (${more.length})`}
              <FaChevronDown className={`more-chevron ${showMore ? "open" : ""}`} />
            </button>

            {showMore && (
              <ul className="more-projects-list">
                {more.map((project) => (
                  <li key={project.id} className="more-project-item">
                    <span className="more-project-emoji">{project.emoji}</span>
                    <div className="more-project-body">
                      <div className="more-project-title">{project.title}</div>
                      <div className="more-project-tagline">{project.tagline}</div>
                      <div className="more-project-meta">
                        {project.tags.map((tag) => (
                          <span key={tag} className="project-category">{tag}</span>
                        ))}
                        <span className="more-project-tech">
                          {project.technologies.slice(0, 5).join(" · ")}
                        </span>
                      </div>
                    </div>
                    {hasLink(project.link) && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="more-project-link"
                        aria-label={`Open ${project.title}`}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
