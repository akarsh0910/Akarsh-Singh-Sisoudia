import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

function ProjectVisual({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`h-[400px] w-full overflow-hidden rounded-xl border border-gray-700 shadow-2xl md:w-1/2 ${project.color}`}>
      {project.image && !imageFailed && (
        <img
          src={project.image}
          alt={`${project.title} project screenshot`}
          onError={() => setImageFailed(true)}
          className="h-full w-full rounded-xl object-cover"
        />
      )}
    </div>
  );
}

export default function ProjectPage() {
  const { id } = useParams();

  const projectDetails = {
    taskflow: {
      title: "TaskFlow",
      subtitle: "Smart Job Scheduling Platform",
      description:
        "A full-stack job scheduling application that executes tasks immediately, after a delay, or on a recurring schedule, with a React dashboard to create and monitor jobs.",
      highlights: [
        "Built REST APIs with Java/Spring Boot, JWT authentication, and Spring Security RBAC.",
        "Integrated MySQL persistence via Hibernate/JPA, Maven for builds, and Docker for containerization.",
      ],
      tags: ["Java", "Spring Boot", "Hibernate/JPA", "MySQL", "JWT", "React", "Docker", "Maven"],
      image: "/projects/taskflow.png",
      github: "[TASKFLOW_GITHUB_URL]",
      liveUrl: "[TASKFLOW_LIVE_URL]",
      color: "bg-blue-900",
    },
    hackhub: {
      title: "HackHub",
      subtitle: "Event Management Platform",
      description:
        "A full-stack web application for creating and managing events with participant and volunteer registration, built during a 1,000-participant hackathon (5th place).",
      highlights: [
        "Implemented secure login using Firebase Authentication and stored event/user data in Firestore.",
        "Built role-based dashboards with full CRUD operations and real-time data-flow handling.",
      ],
      tags: ["Next.js", "React.js", "TypeScript", "Firebase", "Firestore"],
      image: "/projects/hackhub.png",
      github: "[HACKHUB_GITHUB_URL]",
      liveUrl: "[HACKHUB_LIVE_URL]",
      color: "bg-purple-900",
    },
    "multi-compiler": {
      title: "Multi-Compiler",
      subtitle: "Containerized Code Execution Platform",
      description:
        "A browser-based platform to write and run Java, Python, and JavaScript code using a Monaco editor and terminal interface.",
      highlights: [
        "Developed Node.js and Express.js backend services that execute code in isolated Docker containers.",
        "Streamed real-time terminal output over WebSocket with execution timers, output handling, and PDF export.",
      ],
      tags: ["React", "Node.js", "Express.js", "WebSocket", "Docker", "Monaco Editor"],
      image: "/projects/multi-compiler.png",
      github: "[MULTICOMPILER_GITHUB_URL]",
      liveUrl: "[MULTICOMPILER_LIVE_URL]",
      color: "bg-emerald-900",
    },
  };

  const project = projectDetails[id] || {
    title: "Project Not Found",
    subtitle: "",
    description: "This project case study is currently being updated.",
    highlights: [],
    tags: [],
    image: "",
    github: "",
    liveUrl: "",
    color: "bg-gray-800",
  };
  return (
    <div className="min-h-screen bg-[#f4f4f4] p-8 text-[#111] transition-colors duration-500 dark:bg-[#111] dark:text-[#f4f4f4] md:p-16">
      <Link to="/" className="mb-12 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white">
        ← Back to the doors
      </Link>
      
      <h1 className="text-5xl md:text-7xl font-bold mb-4">{project.title}</h1>
      <h2 className="mb-8 text-2xl text-gray-600 dark:text-gray-500 md:text-3xl">{project.subtitle}</h2>
      
      <div className="flex flex-col items-center gap-12 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-[#1a1a1a] md:flex-row">
        <div className="w-full md:w-1/2 space-y-6">
          <h3 className="text-3xl font-bold">Project Overview</h3>
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">{project.description}</p>
          {project.highlights.length > 0 && (
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-gray-600 dark:text-gray-400">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.github && !project.github.startsWith("[") && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#111] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                GitHub ↗
              </a>
            )}
            {project.liveUrl && !project.liveUrl.startsWith("[") && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-[#222]"
              >
                Live Demo ↗
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            {project.tags.map((tag, i) => (
              <span key={i} className="rounded-full border border-gray-300 bg-gray-100 px-5 py-2 text-sm font-medium dark:border-gray-700 dark:bg-[#222]">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <ProjectVisual key={project.image} project={project} />
      </div>
    </div>
  );
}