/**
 * PORTFOLIO DATA CONFIGURATION
 * 
 * Instructions:
 * Replace the bracketed placeholders below (e.g., [Your Name], [your.email@example.com])
 * with your actual personal details.
 * 
 * If you do not have certain links or sections, you can leave them empty or update them
 * when ready. All content updates here will automatically reflect across the entire site.
 */

export interface ProjectItem {
  id: string;
  title: string;
  category?: "Full Stack" | "Frontend";
  summary: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentColor?: string;
  status?: string;
}

export interface SkillItem {
  name: string;
  category: "Frontend" | "Backend & Database" | "Authentication & Tools" | "Deployment" | "Frameworks & Libraries" | "Tools & Workflow";
  highlight?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string;
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    headline: string;
    shortBio: string;
    location: string;
    email: string;
    phone?: string;
    availability: {
      isAvailable: boolean;
      statusText: string;
      helperNote: string;
    };
    socialLinks: {
      github: string;
      linkedin: string;
      twitter?: string;
      email: string;
    };
  };
  about: {
    introHeading: string;
    bioParagraphs: string[];
    quickStats: { label: string; value: string }[];
    details: {
      location: string;
      education: string;
      careerGoals: string;
      languages: string;
    };
    principles: { title: string; description: string }[];
  };
  skills: {
    categories: ("Frontend" | "Backend & Database" | "Authentication & Tools" | "Deployment" | "Frameworks & Libraries" | "Tools & Workflow")[];
    items: SkillItem[];
  };
  projects: ProjectItem[];
  resume: {
    /**
     * File path for your resume PDF.
     * Place your actual resume PDF inside the "public" directory (e.g., public/resume.pdf)
     * and ensure `hasResumePdf` is set to true.
     */
    pdfPath: string;
    previewImagePath?: string;
    hasResumePdf: boolean;
    summary: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    certifications?: CertificationItem[];
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    location: string;
    formNotice: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Rabbi",
    role: "Full Stack Developer",
    headline: "Building modern, responsive, and performance-driven web experiences.",
    shortBio:
      "Motivated Full Stack Developer skilled in React.js, Next.js, JavaScript, TypeScript, Node.js, Express.js, and MongoDB. Eager to build scalable web applications, solve problems, and contribute to a professional development team.",
    location: "Jashore, Bangladesh",
    email: "mrrabbi522@gmail.com",
    phone: "+880 1601028576",
    availability: {
      isAvailable: true,
      statusText: "Available for select opportunities",
      helperNote: "Open for Full Stack Developer positions & collaborations",
    },
    socialLinks: {
      github: "https://github.com/rabbihossen124",
      linkedin: "https://www.linkedin.com/in/rabbi124/",
      twitter: "https://x.com/Rabbi397131",
      email: "mailto:mrrabbi522@gmail.com",
    },
  },

  about: {
    introHeading: "Focused on crafting scalable full-stack web solutions with precision & care.",
    bioParagraphs: [
      "Hi! I'm MD Rabbi, a Full Stack Developer dedicated to engineering reliable, accessible, and scalable web applications. I work across both frontend interfaces and backend APIs using React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "My development workflow emphasizes clean component architecture, semantic HTML, Tailwind CSS, robust TypeScript code, and secure authentication with JWT and BetterAuth.",
      "Whether building responsive user interfaces, designing RESTful APIs, or integrating full-stack e-commerce and ordering systems, I love building applications that deliver real value to users.",
    ],
    quickStats: [
      { label: "Core Focus", value: "Full Stack Web Apps" },
      { label: "Frontend", value: "React, Next.js & TypeScript" },
      { label: "Backend & DB", value: "Node.js, Express & MongoDB" },
      { label: "Status", value: "Open to Collaborations" },
    ],
    details: {
      location: "Jashore, Bangladesh",
      education: "Diploma in Computer Science & Technology (CST) at Satkhira Polytechnic Institute (8th Semester)",
      careerGoals: "Seeking Full Stack Developer opportunities and collaborations",
      languages: "Bengali (Native), English (Professional)",
    },
    principles: [
      {
        title: "Clean & Maintainable Code",
        description:
          "Well-structured, self-documenting code with clear typing, predictable state management, and separation of concerns.",
      },
      {
        title: "Accessibility & Semantics",
        description:
          "Built from the ground up with semantic HTML, keyboard-friendly navigation, and WCAG AA contrast compliance.",
      },
      {
        title: "Performance by Default",
        description:
          "Optimized assets, minimal bundle footprint, and efficient rendering cycles to ensure lightning-fast load times.",
      },
      {
        title: "Thoughtful User Experience",
        description:
          "Purposeful micro-interactions, responsive fluidity across all screens, and polished visual hierarchy.",
      },
    ],
  },

  skills: {
    categories: ["Frontend", "Backend & Database", "Authentication & Tools", "Deployment"],
    items: [
      // Frontend
      { name: "JavaScript (ES6+)", category: "Frontend", highlight: true },
      { name: "TypeScript", category: "Frontend", highlight: true },
      { name: "React.js", category: "Frontend", highlight: true },
      { name: "Next.js App Router", category: "Frontend", highlight: true },
      { name: "HTML5", category: "Frontend", highlight: true },
      { name: "Tailwind CSS", category: "Frontend", highlight: true },
      { name: "Responsive Design", category: "Frontend" },
      { name: "CSS Modules", category: "Frontend" },

      // Backend & Database
      { name: "Node.js", category: "Backend & Database", highlight: true },
      { name: "Express.js", category: "Backend & Database", highlight: true },
      { name: "MongoDB", category: "Backend & Database", highlight: true },
      { name: "RESTful APIs", category: "Backend & Database", highlight: true },

      // Authentication & Tools
      { name: "BetterAuth", category: "Authentication & Tools", highlight: true },
      { name: "JWT", category: "Authentication & Tools" },
      { name: "Git", category: "Authentication & Tools", highlight: true },
      { name: "GitHub", category: "Authentication & Tools", highlight: true },
      { name: "VS Code", category: "Authentication & Tools" },
      { name: "Browser DevTools", category: "Authentication & Tools" },

      // Deployment
      { name: "Vercel", category: "Deployment", highlight: true },
      { name: "Netlify", category: "Deployment", highlight: true },
    ],
  },

  projects: [
    {
      id: "project-1",
      title: "FitLog — Workout Library & Gym Companion",
      category: "Frontend",
      summary:
        "A dark-themed fitness companion and workout planner to browse lift libraries, create personalized routines, and track daily sets.",
      description:
        "Built with Next.js, React, and Tailwind CSS. Features an interactive library of 12 targeted lifts across major muscle groups, dedicated 'My Plan' builder, set logging, and a responsive dark interface.",
      tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
      imageUrl: "/projects/fitlog.png",
      demoUrl: "https://assiment-06.vercel.app/",
      githubUrl: "https://github.com/rabbihossen124/Assiment-06",
      featured: true,
      accentColor: "#ccff00",
      status: "Live Demo",
    },
    {
      id: "project-2",
      title: "DevStack — Interactive Tech Stack Builder",
      category: "Frontend",
      summary:
        "An interactive developer utility to explore web technologies, assemble customized project stacks, and manage dev toolchains in real time.",
      description:
        "Developed with React, Vite, and Tailwind CSS. Features instant technology filtering, dynamic stack addition with live toast alerts, conflict detection, and quick stack export.",
      tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      imageUrl: "/projects/devstack.png",
      demoUrl: "https://dev-stack-appliation.netlify.app/",
      githubUrl: "https://github.com/rabbihossen124",
      featured: true,
      accentColor: "#ec4899",
      status: "Live Demo",
    },
    {
      id: "project-3",
      title: "OrganicFood — Organic Food E-commerce Platform",
      category: "Full Stack",
      summary:
        "A full-stack organic food e-commerce platform with JWT authentication, role-based authorization, dynamic search & filtering, cart, checkout, and order management.",
      description:
        "Developed a full-stack organic food e-commerce platform with secure JWT-based authentication and role-based user authorization. Implemented dynamic product listings, product search and filtering, shopping cart, checkout system, customer order management, and responsive UI integrated via REST APIs.",
      tags: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
      imageUrl: "/projects/organicfood.jpg",
      demoUrl: "https://organicfood-rho.vercel.app/",
      githubUrl: "https://github.com/rabbihossen124/organic-client",
      featured: true,
      accentColor: "#10b981",
      status: "Live Demo",
    },
    {
      id: "project-4",
      title: "PizzaHub — Pizza Ordering Platform",
      category: "Full Stack",
      summary:
        "A modern full-stack pizza ordering platform featuring dynamic pizza menu, product details, shopping cart, online ordering, user dashboard, and order management.",
      description:
        "Developed a modern and responsive pizza ordering platform with secure user authentication using BetterAuth and JWT, dynamic pizza menu, product details, shopping cart, online ordering system, user dashboard, and order management across desktop and mobile devices.",
      tags: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "BetterAuth", "JWT"],
      imageUrl: "/projects/pizzahub.png",
      demoUrl: "https://pizzahub-orcin.vercel.app/",
      githubUrl: "https://github.com/rabbihossen124/PizzaHub",
      featured: true,
      accentColor: "#f43f5e",
      status: "Live Demo",
    },
    {
      id: "project-5",
      title: "Bechedaw.com — Community Buy & Sell Marketplace",
      category: "Full Stack",
      summary:
        "A full-stack pre-owned buy & sell marketplace with role-based dashboards (Buyer, Seller, Admin), Stripe checkout, listing moderation, wishlist, and an AI shopping assistant.",
      description:
        "Built a full-stack community marketplace for verified pre-owned goods using Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB. Implemented BetterAuth & JWT/JWKS authentication with role-based Buyer, Seller, and Admin dashboards, advanced search/filter/sort/pagination, wishlist, Stripe payments with server-side verification, order lifecycle tracking, verified reviews, and a Google Gemini AI shopping assistant.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "BetterAuth", "Stripe", "Gemini AI"],
      imageUrl: "/projects/bechedaw.png",
      demoUrl: "https://bechedawcom.vercel.app/",
      githubUrl: "https://github.com/rabbihossen124/Bechedaw",
      featured: true,
      accentColor: "#f97316",
      status: "Live Demo",
    },
  ],

  resume: {
    pdfPath: "/resume.pdf?v=2",
    previewImagePath: "/resume-preview.png",
    hasResumePdf: true,
    summary:
      "Motivated Full Stack Developer skilled in React.js, Next.js, JavaScript, TypeScript, Node.js, Express.js, and MongoDB. Eager to build scalable web applications, solve problems, and contribute to a professional development team.",
    experience: [],
    education: [
      {
        degree: "Diploma in Computer Science & Technology (CST)",
        institution: "Satkhira Polytechnic Institute",
        period: "2023 – Present (8th Semester)",
        details:
          "Studying Computer Science and Technology with a strong focus on Full Stack Web Development using React.js, Next.js App Router, TypeScript, Node.js, Express.js, MongoDB, and RESTful APIs.",
      },
    ],
    certifications: [],
  },

  contact: {
    heading: "Let's connect and build something exceptional.",
    subheading:
      "Have a project inquiry, an open position, or an exciting collaboration in mind? Feel free to send a message through the form or reach out directly.",
    email: "mrrabbi522@gmail.com",
    location: "Jashore, Bangladesh",
    formNotice:
      "Messages sent through this form are delivered directly to my email inbox via FormSubmit.",
  },
};
