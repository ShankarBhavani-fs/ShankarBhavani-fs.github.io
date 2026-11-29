import React, { useEffect, useState, useCallback } from "react";
import {
  FaBriefcase,
  FaRocket,
  FaCogs,
  FaCode,
  FaServer,
  FaUniversity,
  FaLaptopCode,
  FaDatabase,
  FaGitAlt,
  FaBuilding,
} from "react-icons/fa";
import "./Experience.css";

interface Achievement {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  impact: string;
}

interface ExperienceItem {
  id: number;
  company: string;
  logo: React.ComponentType<{ className?: string }>;
  position: string;
  duration: string;
  location: string;
  type: "full-time" | "internship" | "part-time";
  description: string;
  achievements: Achievement[];
  technologies: string[];
}

const Experience: React.FC = () => {
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);

  const experienceDataRaw: ExperienceItem[] = [
    {
      id: 1,
      company: "University of Illinois at Chicago",
      logo: FaUniversity,
      position: "Full Stack Developer",
      duration: "May 2025 – Present",
      location: "Chicago, IL",
      type: "part-time",
      description:
        "Build, deploy and support production applications for the UIC College of Engineering (6+ departments), including the student hiring platforms and an internal developer project-management platform.",
      achievements: [
        {
          icon: FaRocket,
          title: "Batch Hiring Automation",
          description:
            "Replaced an Outlook-and-spreadsheet process with batched MySQL processing in the hiring apps",
          impact: "200+ applications: ~1 month → 1,000 in ~5 seconds",
        },
        {
          icon: FaLaptopCode,
          title: "Hiring Platform at Scale",
          description:
            "Owned 7+ stage hiring workflows with SAML SSO and role-based access for HR, managers and faculty",
          impact: "~5,000-student pool · 300+ hires supported",
        },
      ],
      technologies: ["React", "TypeScript", "Node.js", "Express.js", "MySQL", "Next.js", "SAML SSO", "Box API", "PM2", "Apache"],
    },
    {
      id: 2,
      company: "Bosch Rexroth USA",
      logo: FaBuilding,
      position: "Graduate Summer Intern",
      duration: "Jun 2025 – Aug 2025",
      location: "Hoffman Estates, IL",
      type: "internship",
      description:
        "Built Python automation integrations on the Rexroth EAL SDK, an inventory application and a rule-based expert system for industrial data.",
      achievements: [
        {
          icon: FaCogs,
          title: "Rule-Based Expert System",
          description:
            "Prototype that ingests MQTT / OPC UA data from ctrlX DATA LAYER and recommends experiments or flags anomalies, with a full audit trace",
          impact: "Passed expert review on 10+ experiment types",
        },
        {
          icon: FaDatabase,
          title: "Hardware Inventory App",
          description:
            "Desktop app (React, Node.js, SQLite) with Kanban-style device tracking for the Hoffman Estates site",
          impact: "30+ products · 500+ devices tracked",
        },
      ],
      technologies: ["Python", "Rexroth EAL SDK", "React", "Node.js", "SQLite", "MQTT", "OPC UA", "JSON/YAML"],
    },
    {
      id: 3,
      company: "Bosch Global Software Technologies",
      logo: FaBuilding,
      position: "Senior Software Engineer",
      duration: "Dec 2023 – Aug 2024",
      location: "Bangalore, India",
      type: "full-time",
      description:
        "Owned Go microservices (Task Manager, Storage, Network) for a Linux-based industrial automation platform, and mentored junior developers.",
      achievements: [
        {
          icon: FaRocket,
          title: "Task Manager Performance",
          description:
            "Concurrency, polling and synchronization improvements to the Go service and its Angular UI",
          impact: "15% faster processing · ~4 s lower update latency",
        },
        {
          icon: FaServer,
          title: "API Latency",
          description:
            "Query optimization, N+1 elimination and caching across 30+ SQL-backed REST endpoints",
          impact: "~200 ms → 140–150 ms (25–30% faster)",
        },
      ],
      technologies: ["Go", "gRPC", "Protocol Buffers", "Angular", "TypeScript", "SQL", "Jenkins", "Azure Pipelines", "Docker"],
    },
    {
      id: 4,
      company: "Bosch Global Software Technologies",
      logo: FaBuilding,
      position: "Software Engineer",
      duration: "Apr 2021 – Dec 2023",
      location: "Bangalore, India",
      type: "full-time",
      description:
        "Helped lead an automated application-validation platform for the ctrlX WORLD industrial app store, covering security, resource and license checks.",
      achievements: [
        {
          icon: FaCogs,
          title: "Automated App Validation",
          description:
            "Rule-driven Go framework (30+ artifact checks, 50+ base rules) replacing manual validation",
          impact: "~4 days → 5 hours per validation",
        },
        {
          icon: FaRocket,
          title: "Validation at Scale",
          description:
            "Delivered to Bosch teams in Germany and Italy, and made the final sign-off call on each app",
          impact: "100+ apps validated · 50+ onboarded · 30+ users",
        },
      ],
      technologies: ["Go", "SQLite", "Angular", "React", "TypeScript", "Electron", "Snap", "WebSockets", "REST APIs"],
    },
    {
      id: 5,
      company: "Accenture",
      logo: FaBuilding,
      position: "Associate Software Engineer",
      duration: "Jan 2021 – Apr 2021",
      location: "India",
      type: "full-time",
      description:
        "Started professional career as Associate Software Engineer, working on software development projects and gaining foundational industry experience.",
      achievements: [
        {
          icon: FaCode,
          title: "Software Development",
          description: "Worked on various software development projects",
          impact: "Built strong foundation in programming",
        },
        {
          icon: FaGitAlt,
          title: "Version Control",
          description: "Learned industry best practices for code management",
          impact: "Established professional development workflow",
        },
      ],
      technologies: ["Java", "Python", "JavaScript", "Git", "SQL", "HTML5", "CSS3"],
    },
  ];

  // Oldest -> Newest
  const experienceData = [...experienceDataRaw].reverse();

  const handleExperienceClick = (exp: ExperienceItem) => {
    setSelectedExperience(exp);
  };

  const closeModal = useCallback(() => {
    setSelectedExperience(null);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedExperience) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [selectedExperience]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeModal]);

  return (
    <>
    <section id="experience" className="experience-section" data-aos="fade-up">
      <div className="experience-container">
        <div className="section-header">
          <FaBriefcase className="section-icon" />
          <h2 className="section-title">Professional Experience</h2>
          <div className="section-subtitle">Career Journey & Achievements</div>
        </div>

        <div className="experience-timeline-years">
          {experienceData.map((exp) => {
            const CompanyLogo = exp.logo;
            const isCurrent = exp.duration.includes("Present");

            return (
              <div
                key={exp.id}
                className={`year-item ${isCurrent ? "current" : ""}`}
                onClick={() => handleExperienceClick(exp)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleExperienceClick(exp)}
              >
                <div className="year-marker">
                  <div className="year-dot">
                    <CompanyLogo className="year-icon" />
                  </div>
                  <div className="year-connector" />
                </div>

                <div className="year-info-compact">
                  <div className="company-position-box">
                    <div className="company-name">{exp.company}</div>
                    <div className="position-name">{exp.position}</div>
                  </div>
                  {isCurrent && <div className="current-indicator">●</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

      {selectedExperience && (
          <div
            className="experience-modal-overlay"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedExperience.company} – ${selectedExperience.position}`}
          >
            <div className="experience-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal} aria-label="Close">
                ×
              </button>

              <div className="modal-header">
                <div className="modal-logo">
                  {(() => {
                    const Logo = selectedExperience.logo; // ✅ fix: capitalize component variable
                    return <Logo className="modal-logo-icon" />;
                  })()}
                </div>
                <div className="modal-company-info">
                  <h2 className="modal-company">{selectedExperience.company}</h2>
                  <div className="modal-position">{selectedExperience.position}</div>
                  <div className="modal-meta">
                    <span className="modal-duration">{selectedExperience.duration}</span>
                    <span className="modal-location">{selectedExperience.location}</span>
                    <span className={`modal-type ${selectedExperience.type}`}>
                      {selectedExperience.type === "part-time"
                        ? "PART-TIME"
                        : selectedExperience.type.replace("-", " ").toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="modal-description">
                <h3>Role Description</h3>
                <p>{selectedExperience.description}</p>
              </div>

              <div className="modal-achievements">
                <h3>Key Achievements</h3>
                <div className="modal-achievements-grid">
                  {selectedExperience.achievements.map((achievement, idx) => {
                    const AchievementIcon = achievement.icon;
                    return (
                      <div key={idx} className="modal-achievement-card">
                        <div className="modal-achievement-icon">
                          <AchievementIcon className="modal-achievement-icon-svg" />
                        </div>
                        <div className="modal-achievement-content">
                          <h4 className="modal-achievement-title">{achievement.title}</h4>
                          <p className="modal-achievement-description">{achievement.description}</p>
                          <div className="modal-achievement-impact">{achievement.impact}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="modal-technologies">
                <h3>Technologies & Skills Used</h3>
                <div className="modal-tech-grid">
                  {selectedExperience.technologies.map((tech, idx) => (
                    <span key={idx} className="modal-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
    </>
  );
};

export default Experience;
