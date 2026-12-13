import jobPortal from '../assets/images/Job-Portal.png';
import aiContent from '../assets/images/AI-Content-Assistant.png';
import eCommerce from '../assets/images/e-commerce.png'
export const projectsData = [
  {
    id: 1,
    name: "Job Portal Platform",

    description:
      "Developed a full-stack job portal where recruiters can manage job listings and candidates can apply for jobs and track application statuses. Implemented JWT-based authentication and role-based authorization for Recruiter and Candidate users.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication"
    ],

    screenshot: jobPortal,

    githubUrl: "https://github.com/sourabhchalke/JOB-PORTAL",

    liveUrl: "https://job-portal-frontend-ten-coral.vercel.app/"
  },

  {
    id: 2,
    name: "AI Content Assistant",

    description:
      "Built a full-stack AI writing assistant with five features: email generation, text summarization, rewriting, job description generation, and interview question generation. Integrated Google Gemini API using a modular prompt-based architecture.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "Vite"
    ],

    screenshot: aiContent,

    githubUrl: "https://github.com/sourabhchalke/AI-Developer/tree/main/LLM/ai-content-assistant",

    liveUrl: "https://ai-developer-ivory.vercel.app/"
  },

  {
    id: 3,
    name: "E-Commerce Application",

    description:
      "Developed a full-stack e-commerce platform featuring user authentication, product listings, shopping cart, and admin dashboard. Integrated Razorpay payment gateway with order verification and used React Context API for global state management.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Razorpay",
      "Mongoose"
    ],

    screenshot: eCommerce,

    githubUrl: "https://github.com/sourabhchalke/E-COMMERCE-APP",

    liveUrl: "https://e-commerce-app-frontend-vert.vercel.app/"
  },
  
];
