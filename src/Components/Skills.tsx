import React, { useState, useEffect } from "react";
import { 
  FaCode, 
  FaPython, 
  FaJava, 
  FaJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaAngular,
  FaReact,
  FaDatabase,
  FaDocker, 
  FaGitAlt, 
  FaJenkins,
  FaAws,
  FaLinux,
  FaServer, 
  FaRobot,
  FaBrain,
  FaSearch,
  FaChartLine,
  FaCogs,
  FaNodeJs,
  FaFileCode,
  FaExchangeAlt,
  FaProjectDiagram,
  FaCloud,
  FaGoogle,
  FaTasks,
  FaUsers,
  FaCrown,
  FaHeart,
  FaHandshake,
  FaLightbulb,
  FaComments
} from "react-icons/fa";
import { 
  SiTypescript,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiPostman,
  SiGo,
  SiSupabase,
  SiFirebase,
  SiCplusplus,
  SiNextdotjs,
  SiVuedotjs,
  SiRedux,
  SiElectron,
  SiFastapi,
  SiFlask,
  SiExpress,
  SiGraphql,
  SiRedis,
  SiSqlite,
  SiAmazondynamodb,
  SiKubernetes,
  SiTerraform,
  SiGithubactions,
  SiGrafana,
  SiApache,
  SiPm2,
  SiLangchain,
  SiSqlalchemy,
  SiJsonwebtokens,
  SiBox
} from "react-icons/si";
import "./Skills.css";

interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: Skill[];
}

const Skills: React.FC = () => {
  const [visibleCategories, setVisibleCategories] = useState<number[]>([]);

  const getIconColor = (skillName: string): string => {
    const colors: { [key: string]: string } = {
      // Languages
      'Python': '#3776ab', 'Go': '#00add8', 'JavaScript': '#f7df1e', 'TypeScript': '#3178c6',
      'SQL': '#336791', 'Java': '#ed8b00', 'C++': '#00599c', 'Bash': '#4eaa25',

      // AI & LLM
      'RAG': '#45b7d1', 'MCP': '#8b5cf6', 'ADK': '#4285f4', 'LLM APIs': '#06b6d4',
      'LangChain': '#1c9c8c', 'LangGraph': '#2f9e8f', 'Embeddings': '#dda0dd', 'Vector Search': '#96ceb4',
      'Agentic Workflows': '#4ecdc4', 'Guardrails': '#f59e0b', 'Prompt Engineering': '#ec4899',
      'LoRA': '#ff6b6b', 'Knowledge Graphs': '#0ea5e9',

      // Frontend
      'React': '#61dafb', 'Next.js': '#9ca3af', 'Angular': '#dd0031', 'Vue.js': '#42b883', 'Redux': '#764abc',
      'Electron': '#47848f', 'HTML5': '#e34f26', 'CSS3': '#1572b6', 'SEO': '#22c55e', 'Web Performance': '#f59e0b',

      // Backend & APIs
      'FastAPI': '#009688', 'Flask': '#9ca3af', 'Node.js': '#339933', 'Express.js': '#9ca3af', 'REST APIs': '#61dafb',
      'GraphQL': '#e10098', 'gRPC': '#2dd4bf', 'WebSockets': '#f97316', 'Microservices': '#9c27b0',
      'Distributed Systems': '#6366f1', 'OAuth2': '#eb5424', 'SAML SSO': '#0ea5e9', 'JWT': '#d63aff',
      'RBAC': '#f59e0b', 'SMTP': '#ef4444',

      // Cloud & DevOps
      'AWS': '#ff9900', 'GCP': '#4285f4', 'Azure': '#0078d4', 'Docker': '#2496ed', 'Kubernetes': '#326ce5',
      'Terraform': '#844fba', 'Linux': '#fcc624', 'Jenkins': '#d33833', 'Azure DevOps': '#0078d4',
      'GitHub Actions': '#2088ff', 'CI/CD': '#4caf50', 'Grafana': '#f46800', 'MLOps': '#a855f7',
      'Apache': '#d22128', 'PM2': '#2b037a',

      // Databases & Tools
      'PostgreSQL': '#336791', 'MySQL': '#4479a1', 'SQLite': '#0f80cc', 'MongoDB': '#47a248',
      'DynamoDB': '#4053d6', 'Redis': '#dc382d', 'Supabase': '#3ecf8e', 'Firebase': '#ffca28',
      'SQLAlchemy': '#d71f00', 'Git': '#f05032', 'Postman': '#ff6c37', 'Box API': '#0061d5',

      // Leadership & Soft Skills
      'Leadership': '#ff6b35', 'Mindful Resilience': '#e74c3c', 'Team Collaboration': '#3498db',
      'Problem Solving': '#f39c12', 'Communication': '#9b59b6', 'Adaptability': '#1abc9c'
    };

    return colors[skillName] || '#ff8c42';
  };

  const skillsData: SkillCategory[] = [
    {
      title: "Programming Languages",
      icon: FaCode,
      skills: [
        { name: "Python", icon: FaPython },
        { name: "Go", icon: SiGo },
        { name: "JavaScript", icon: FaJs },
        { name: "TypeScript", icon: SiTypescript },
        { name: "SQL", icon: FaDatabase },
        { name: "Java", icon: FaJava },
        { name: "C++", icon: SiCplusplus },
        { name: "Bash", icon: FaLinux },
      ],
    },
    {
      title: "AI & LLM Engineering",
      icon: FaRobot,
      skills: [
        { name: "RAG", icon: FaSearch },
        { name: "MCP", icon: FaCogs },
        { name: "ADK", icon: FaRobot },
        { name: "LLM APIs", icon: FaBrain },
        { name: "LangChain", icon: SiLangchain },
        { name: "LangGraph", icon: FaProjectDiagram },
        { name: "Embeddings", icon: FaBrain },
        { name: "Vector Search", icon: FaSearch },
        { name: "Agentic Workflows", icon: FaRobot },
        { name: "Guardrails", icon: FaCogs },
        { name: "Prompt Engineering", icon: FaBrain },
        { name: "LoRA", icon: FaChartLine },
        { name: "Knowledge Graphs", icon: FaProjectDiagram },
      ],
    },
    {
      title: "Frontend & Web",
      icon: FaReact,
      skills: [
        { name: "React", icon: FaReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "Angular", icon: FaAngular },
        { name: "Vue.js", icon: SiVuedotjs },
        { name: "Redux", icon: SiRedux },
        { name: "Electron", icon: SiElectron },
        { name: "HTML5", icon: FaHtml5 },
        { name: "CSS3", icon: FaCss3Alt },
        { name: "SEO", icon: FaSearch },
        { name: "Web Performance", icon: FaChartLine },
      ],
    },
    {
      title: "Backend & APIs",
      icon: FaServer,
      skills: [
        { name: "FastAPI", icon: SiFastapi },
        { name: "Flask", icon: SiFlask },
        { name: "Node.js", icon: FaNodeJs },
        { name: "Express.js", icon: SiExpress },
        { name: "REST APIs", icon: FaExchangeAlt },
        { name: "GraphQL", icon: SiGraphql },
        { name: "gRPC", icon: FaExchangeAlt },
        { name: "WebSockets", icon: FaExchangeAlt },
        { name: "Microservices", icon: FaProjectDiagram },
        { name: "Distributed Systems", icon: FaProjectDiagram },
        { name: "OAuth2", icon: FaCogs },
        { name: "SAML SSO", icon: FaCogs },
        { name: "JWT", icon: SiJsonwebtokens },
        { name: "RBAC", icon: FaUsers },
        { name: "SMTP", icon: FaFileCode },
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: FaCloud,
      skills: [
        { name: "AWS", icon: FaAws },
        { name: "GCP", icon: FaGoogle },
        { name: "Azure", icon: FaCloud },
        { name: "Docker", icon: FaDocker },
        { name: "Kubernetes", icon: SiKubernetes },
        { name: "Terraform", icon: SiTerraform },
        { name: "Linux", icon: FaLinux },
        { name: "Jenkins", icon: FaJenkins },
        { name: "Azure DevOps", icon: FaServer },
        { name: "GitHub Actions", icon: SiGithubactions },
        { name: "CI/CD", icon: FaTasks },
        { name: "Grafana", icon: SiGrafana },
        { name: "MLOps", icon: FaChartLine },
        { name: "Apache", icon: SiApache },
        { name: "PM2", icon: SiPm2 },
      ],
    },
    {
      title: "Databases & Tools",
      icon: FaDatabase,
      skills: [
        { name: "PostgreSQL", icon: SiPostgresql },
        { name: "MySQL", icon: SiMysql },
        { name: "SQLite", icon: SiSqlite },
        { name: "MongoDB", icon: SiMongodb },
        { name: "DynamoDB", icon: SiAmazondynamodb },
        { name: "Redis", icon: SiRedis },
        { name: "Supabase", icon: SiSupabase },
        { name: "Firebase", icon: SiFirebase },
        { name: "SQLAlchemy", icon: SiSqlalchemy },
        { name: "Git", icon: FaGitAlt },
        { name: "Postman", icon: SiPostman },
        { name: "Box API", icon: SiBox },
      ],
    },
    {
      title: "Leadership & Soft Skills",
      icon: FaUsers,
      skills: [
        { name: "Leadership", icon: FaCrown },
        { name: "Mindful Resilience", icon: FaHeart },
        { name: "Team Collaboration", icon: FaHandshake },
        { name: "Problem Solving", icon: FaLightbulb },
        { name: "Communication", icon: FaComments },
        { name: "Adaptability", icon: FaExchangeAlt },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCategories(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const categoryElements = document.querySelectorAll('.skills-category');
    categoryElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills-section" data-aos="fade-up">
      <div className="section-header">
        <FaCogs className="section-icon" />
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="section-subtitle">Technical Skills & Professional Competencies</div>
      </div>
      
      <div className="skills-grid">
        {skillsData.map((category, categoryIndex) => {
          const CategoryIcon = category.icon;
          const isVisible = visibleCategories.includes(categoryIndex);
          
          return (
            <div 
              key={categoryIndex}
              className={`skills-category ${isVisible ? 'animate' : ''} ${categoryIndex === 6 ? 'skill-card-7' : ''}`}
              data-index={categoryIndex}
              style={{
                animationDelay: `${categoryIndex * 0.2}s`
              }}
            >
              <h3 className="category-title">
                <CategoryIcon className="category-icon" />
                {category.title}
              </h3>
              
              <ul className="skills-list">
                {category.skills.map((skill, skillIndex) => {
                  const SkillIcon = skill.icon;
                  
                  return (
                    <li 
                      key={skillIndex}
                      className="skill-item"
                      style={{
                        animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s`
                      }}
                    >
                      <div 
                        className="skill-icon-wrapper"
                        style={{ color: getIconColor(skill.name) }}
                      >
                        <SkillIcon className="skill-icon" />
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
