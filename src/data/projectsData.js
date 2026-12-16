export const projectCategories = [
  {
    id: "fullstack",
    number: "01",
    title: "Full Stack Development",
    doorLabel: "FULL STACK",
    tagline:
      "Complete applications, backend systems, APIs, databases, and authentication.",
    summary: [
      "End-to-end full-stack architectures with relational & NoSQL databases",
      "Real-time systems, distributed job scheduling & market engines",
      "Secure JWT/Firebase authentication & RESTful API design",
    ],
    projects: [
      {
        title: "HackHub / Evently",
        priority: "High",
        tech: ["Next.js", "React", "Firebase", "Tailwind"],
        description:
          "A web-based event management platform that helps organizers create and manage events while allowing participants and volunteers to register through a single platform. It simplifies event coordination and keeps everything organized.",
        highlights: [
          "Tech Stack: Next.js, React.js, TypeScript, Tailwind CSS, Firebase.",
          "Database: Firebase Firestore for storing event details, user information, registrations, and volunteer records.",
          "Real-World Impact: Simplifies event management through role-based dashboards, organized registrations, and centralized event information.",
        ],
        liveUrl: "https://hackhub-64a0b.web.app/",
        githubUrl: "",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Distributed Job Scheduler (TaskFlow)",
        priority: "High",
        tech: ["Java", "Spring Boot", "MySQL", "React", "JWT"],
        description:
          "A distributed job scheduler designed to handle complex task scheduling and execution across multiple nodes.",
        highlights: [
          "Scheduling and Execution Approach: Implements a distributed algorithm for efficient task scheduling and execution.",
          "Backend or Persistence Detail: Utilizes MySQL for persistent storage of job information and execution logs.",
          "Dashboard or Authentication Feature: Includes a web-based dashboard for monitoring job status and user authentication.",
        ],
        liveUrl: "",
        githubUrl: "https://github.com/akarsh0910/distributed-job-scheduler.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "LMSR Prediction Market",
        priority: "High",
        tech: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Redis"],
        description:
          "A prediction market platform that utilizes the LMSR (Logarithmic Market Scoring Rule) mechanism to facilitate trading and forecasting in a decentralized manner.",
        highlights: [
          "Market or Pricing-Engine Detail: Implements the LMSR mechanism for dynamic pricing and market formation.",
          "API or Database Implementation Detail: Provides a RESTful API for interacting with the prediction market and utilizes PostgreSQL for data persistence.",
          "Caching or Performance Outcome: Employs Redis for caching frequently accessed market data, improving response times and overall performance.",
        ],
        liveUrl: "",
        githubUrl: "https://github.com/akarsh0910/LMSR-Algorithm.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Secure Task API",
        priority: "Medium",
        tech: ["Backend", "REST API", "Authentication"],
        description:
          "A secure API for managing and executing tasks with robust authentication and authorization mechanisms.",
        highlights: [
          "Authentication or Authorization Detail: Implements JWT-based authentication for secure API access.",
          "Core API Capability: Provides endpoints for creating, updating, and deleting tasks with proper validation.",
          "Reliability or Testing Detail: Includes comprehensive error handling and unit tests to ensure API stability.",
        ],
        liveUrl: "https://secure-task-api-omega.vercel.app/",
        githubUrl: "https://github.com/akarsh0910/Secure-Task-API.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Task Manager",
        priority: "Medium",
        tech: ["Full Stack", "Task Management"],
        description:
          "A comprehensive task management solution with a modern UI and robust backend functionality.",
        highlights: [
          "Core Task-Management Workflow: Implements a complete lifecycle for task creation, assignment, and completion.",
          "Frontend or Backend Implementation Detail: Utilizes React for the frontend and Node.js with Express for the backend.",
          "Notable User-Facing Feature: Includes real-time collaboration capabilities for team members to work together on tasks.",
        ],
        liveUrl: "https://gentle-renewal-production.up.railway.app",
        githubUrl: "https://github.com/akarsh0910/Task-Manager.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Sales Card Management",
        priority: "Medium",
        tech: ["Web Development", "Database"],
        description:
          "A solution for managing sales cards with a focus on efficient data handling and user experience.",
        highlights: [
          "Core Data-Management Workflow: Implements a streamlined process for creating, updating, and deleting sales cards.",
          "Database or Validation Detail: Utilizes a robust database schema with validation rules to ensure data integrity.",
          "Notable User-Facing Feature: Provides a intuitive interface for users to easily search and filter sales cards.",
        ],
        liveUrl: "https://sales-card-4c69f.web.app",
        githubUrl: "https://github.com/akarsh0910/sales-card-management.git",
        imageUrl: "",
        previewComponent: null,
      },
    ],
  },
  {
    id: "web",
    number: "02",
    title: "Web Development",
    doorLabel: "WEB DEV",
    tagline:
      "Websites, frontend applications, interactive tools, and UI implementations.",
    summary: [
      "Real-time browser-based developer tools & WebSocket streaming",
      "Interactive UI/UX engineering with modern React & Vite",
      "Voice-enabled & gamified browser web applications",
    ],
    projects: [
      {
        title: "Multi-Compiler",
        priority: "High",
        tech: ["React", "Vite", "Node.js", "Express", "WebSocket"],
        description:
          "A real-time multi-compiler solution for modern web development workflows.",
        highlights: [
          "Supported Languages and Execution Workflow: Supports compilation for multiple languages with a unified execution pipeline.",
          "Real-time Output or Editor Detail: Provides real-time feedback and editing capabilities for developers.",
          "Reliability or UX Feature: Ensures high availability and a seamless user experience with robust error handling.",
        ],
        liveUrl: "multi-compiler-kappa.vercel.app",
        githubUrl: "https://github.com/akarsh0910/Multi-Compiler.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Portfolio Website",
        priority: "High",
        tech: ["React", "Web Technologies"],
        description:
          "A modern portfolio website showcasing my work and skills as a web developer.",
        highlights: [
          "Notable Interaction or Visual Feature: Implements smooth animations and transitions for an engaging user experience.",
          "Responsive Implementation Detail: Ensures the website is fully responsive across all device sizes.",
          "Accessibility or Performance Detail: Optimized for performance and includes accessibility features for inclusive design.",
        ],
        liveUrl: "",
        githubUrl: "https://github.com/akarsh0910/Portfolio.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Voice Recognition Calculator",
        priority: "Medium",
        tech: ["Web Development", "Voice Recognition"],
        description:
          "A web-based calculator that utilizes voice input for mathematical operations.",
        highlights: [
          "Voice-Input Capability: Allows users to perform calculations using voice commands.",
          "Calculation or Browser API Detail: Integrates with browser APIs for seamless voice recognition and processing.",
          "User Feedback or Accessibility Feature: Provides audible and visual feedback to enhance the user experience.",
        ],
        liveUrl: "voice-recognition-calculator.vercel.app",
        githubUrl: "https://github.com/akarsh0910/voice-recognition-calculator.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "BODMAS Game",
        priority: "Medium",
        tech: ["JavaScript", "Web Development"],
        description:
          "A fun and educational game for practicing the order of operations (BODMAS).",
        highlights: [
          "Core Gameplay Mechanic: Players solve math problems following the BODMAS rule.",
          "Difficulty or Scoring Feature: Offers multiple difficulty levels and a scoring system to track progress.",
          "Notable UI or Interaction Detail: Features a clean, intuitive interface with engaging animations.",
        ],
        liveUrl: "",
        githubUrl: "https://github.com/akarsh0910/bodmas-game.git",
        imageUrl: "",
        previewComponent: null,
      },
    ],
  },
  {
    id: "ai-ml",
    number: "03",
    title: "AI / ML",
    doorLabel: "AI / ML",
    tagline:
      "Machine learning, data science, computer vision, Python, and AI-powered applications.",
    summary: [
      "Real-time computer vision & deep learning facial recognition pipelines",
      "Unsupervised ML customer segmentation & predictive analytics",
      "Exploratory data science & algorithmic problem-solving in Python/Java",
    ],
    projects: [
      {
        title: "AI Face Recognition Attendance",
        priority: "High",
        tech: ["Python", "OpenCV", "DeepFace"],
        description:
          "An AI-powered attendance system that uses facial recognition for accurate and efficient student tracking.",
        highlights: [
          "Face-Detection or Recognition Approach: Utilizes advanced computer vision techniques for precise face detection and recognition.",
          "Attendance-Recording Workflow: Automates the process of recording and managing attendance data.",
          "Performance or Accuracy Detail: Achieves high accuracy rates in various lighting conditions and environments.",
        ],
        liveUrl: "",
        githubUrl: "",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "E-commerce Customer Segmentation",
        priority: "High",
        tech: ["Python", "Pandas", "Machine Learning"],
        description:
          "An AI-driven solution for segmenting e-commerce customers based on their behavior and preferences.",
        highlights: [
          "Data Preparation Approach: Implements robust data cleaning and feature engineering techniques.",
          "Segmentation Model or Method: Employs unsupervised learning algorithms for customer clustering.",
          "Analytical Finding or Outcome: Delivers actionable insights for targeted marketing strategies.",
        ],
        liveUrl: "",
        githubUrl: "https://github.com/akarsh0910/ecommerce-customer-segmentation.git",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Data Science & Analytics Projects",
        priority: "Medium",
        tech: ["Python", "NumPy", "Pandas", "Matplotlib"],
        description:
          "A collection of data science and analytics projects showcasing expertise in exploratory data analysis and statistical modeling.",
        highlights: [
          "Dataset or Analysis Focus: Explores real-world datasets to derive meaningful insights.",
          "Data-Cleaning or Visualization Detail: Employs rigorous data preprocessing and visualization techniques.",
          "Analytical Result: Presents comprehensive findings and visualizations to support data-driven decision-making.",
        ],
        liveUrl: "",
        githubUrl: "",
        imageUrl: "",
        previewComponent: null,
      },
      {
        title: "Other Python/Java Programs",
        priority: "Low",
        tech: ["Python", "Java", "DSA"],
        description:
          "A collection of other Python and Java programs demonstrating programming skills and problem-solving abilities.",
        highlights: [
          "Notable Algorithm or Data Structure: Implements efficient algorithms and data structures for optimal performance.",
          "Representative Program: Includes a sample program showcasing key programming concepts.",
          "Test or Implementation Detail: Features comprehensive testing and documentation for code quality assurance.",
        ],
        liveUrl: "",
        githubUrl: "",
        imageUrl: "",
        previewComponent: null,
      },
    ],
  },
];
