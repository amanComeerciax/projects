export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'Fullstack' | '3D & AI' | 'Web Apps' | 'Mobile';
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    iconName: string;
    experience: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const PERSONAL_INFO = {
  name: "Mohammad Aman Memon",
  shortName: "Aman Memon",
  title: "Full Stack Developer & AI Software Engineer",
  tagline: "Specializing in modern web architecture, React, Next.js 14, high-concurrency systems, and cutting-edge AI integrations.",
  bio: "Full Stack Developer pursuing an Integrated Master of Computer Application (IMCA) at LJ University. Passionate about engineering high-performance web applications, scalable MERN architectures, multi-model AI routing, and immersive 3D user interfaces.",
  location: "Ahmedabad, India (Available Worldwide & Remote)",
  availability: "Available for Freelance, Collaborations & Full-Time Roles",
  email: "amanmemon0014@gmail.com",
  phone: "+91 9265588226",
  github: "https://github.com/amanComeerciax",
  linkedin: "https://www.linkedin.com/in/mohammad-aman-memon/",
  portfolio: "https://mohammadaman.in",
  twitter: "https://twitter.com",
  discord: "https://discord.com",
  resumeUrl: "https://www.mohammadaman.in/resume/Mo.Amaan_CV2%202.pdf",
  education: {
    degree: "Integrated Master of Computer Application (IMCA)",
    institution: "LJ University, Ahmedabad",
    period: "2021 – 2026"
  }
};

export const STATS = [
  { label: "Degree & Specialization", value: "IMCA" },
  { label: "Production Projects", value: "15+" },
  { label: "Primary Tech Stack", value: "MERN / Next" },
  { label: "Code & Contributions", value: "10k+" }
];

export const PROJECTS: Project[] = [
  {
    id: "pratiksha-cake",
    title: "Pratiksha Cake House",
    tagline: "Bakery & Cake Shop in Ahmedabad",
    description: "A modern website for Cake House Motera by Pratiksha, featuring an elegant design for a bakery and cake shop.",
    longDescription: "Pratiksha Cake House is an online presence for a premium bakery in Ahmedabad, featuring a beautifully designed interface to showcase their cakes, pastries, and bakery items.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://pratikshacake.vercel.app/",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Performance", value: "A+" }],
    keyFeatures: ["Modern UI", "Menu Showcase"]
  },
  {
    id: "f4-fitness",
    title: "F4 Fitness",
    tagline: "Ahmedabad's premier gym",
    description: "F4 Fitness is Ahmedabad's premier gym offering world-class equipment, expert trainers, and personalized fitness programs.",
    longDescription: "A dynamic website for F4 Fitness, showcasing their facilities, training programs, pricing, and expert trainers to help users transform their body and life.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://f4fitness.vercel.app/",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Lighthouse", value: "100" }],
    keyFeatures: ["Class Schedules", "Membership Plans"]
  },
  {
    id: "thecheesecakecorner",
    title: "The Cheesecake Corner",
    tagline: "E-commerce platform for bakery and cakes",
    description: "A modern web application for ordering cheesecakes and bakery items with a seamless user experience.",
    longDescription: "The Cheesecake Corner is an online storefront built with modern web technologies, providing customers with an easy-to-use interface to browse, customize, and order premium cheesecakes.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React.js", "Next.js", "Tailwind CSS"],
    liveUrl: "https://thechessecakecorner.vercel.app",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Performance", value: "A+" }],
    keyFeatures: ["Responsive Design", "E-commerce workflow"]
  },
  {
    id: "caffe-rho-nine",
    title: "Caffe Rho Nine",
    tagline: "Cafe and Coffee Shop Digital Experience",
    description: "An elegant landing page and ordering system for a modern coffee shop.",
    longDescription: "Caffe Rho Nine brings the coffee shop experience online, featuring a beautiful UI for browsing the menu, locating the cafe, and placing orders.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://caffe-rho-nine.vercel.app",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Lighthouse", value: "100" }],
    keyFeatures: ["Modern UI", "Menu Showcase"]
  },
  {
    id: "caffe-ag2i",
    title: "Caffe Ag2i",
    tagline: "Coffee shop platform",
    description: "A digital menu and storefront for Caffe Ag2i.",
    longDescription: "A beautifully designed application for a cafe, allowing customers to view products and learn about the brand.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://caffe-ag2i.vercel.app",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "airoplane",
    title: "Airoplane",
    tagline: "Flight booking and aviation platform",
    description: "A platform for exploring flights and aviation services.",
    longDescription: "Airoplane is a comprehensive platform for the aviation industry, featuring interactive UI elements and real-time data integrations.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS"],
    liveUrl: "https://airoplane.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "pirets",
    title: "Pirets",
    tagline: "Interactive web experience",
    description: "A creative and interactive web application.",
    longDescription: "Pirets showcases advanced web animations and interactive user interface techniques.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React", "Animations"],
    liveUrl: "https://pirets.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "aiupsellengine",
    title: "AI Upsell Engine",
    tagline: "Intelligent e-commerce upselling",
    description: "An AI-powered engine that analyzes user behavior to recommend upsell products.",
    longDescription: "AI Upsell Engine integrates with e-commerce platforms to provide real-time, AI-driven product recommendations that increase AOV (Average Order Value).",
    category: "3D & AI",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "OpenAI", "Node.js"],
    liveUrl: "https://aiupsellengine.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Conversion Lift", value: "+24%" }],
    keyFeatures: ["AI Recommendations", "Real-time Analytics"]
  },
  {
    id: "financeflow",
    title: "Finance Flow",
    tagline: "Financial analytics and management",
    description: "Comprehensive financial dashboard and tracking application.",
    longDescription: "Finance Flow helps users track their expenses, visualize data, and manage budgets through an intuitive dashboard interface.",
    category: "Fullstack",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Tailwind CSS", "Recharts"],
    liveUrl: "https://financeflow.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Data Processing", value: "Real-time" }],
    keyFeatures: ["Interactive Dashboards", "Expense Tracking"]
  },
  {
    id: "ragpdf",
    title: "RAG PDF",
    tagline: "Chat with your PDF documents",
    description: "An AI application that uses RAG to let you ask questions about your PDFs.",
    longDescription: "Upload any PDF document and instantly interact with it. Using Retrieval-Augmented Generation, RAG PDF provides accurate answers based on the document's content.",
    category: "3D & AI",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "LangChain", "OpenAI", "Pinecone"],
    liveUrl: "https://ragpdf.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [{ label: "Response Time", value: "< 2s" }],
    keyFeatures: ["PDF Parsing", "Semantic Search", "Vector Database"]
  },
  {
    id: "valo",
    title: "Valo",
    tagline: "Gaming statistics and analytics",
    description: "A platform for tracking player stats and performance metrics.",
    longDescription: "Valo provides gamers with in-depth analytics, match history, and performance trends to help them improve their gameplay.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "API Integration"],
    liveUrl: "https://valo.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "lumix",
    title: "Lumix",
    tagline: "Creative portfolio template",
    description: "A sleek, modern template for creative professionals.",
    longDescription: "Lumix is designed to showcase creative work with stunning visuals, smooth animations, and a focus on typography and layout.",
    category: "Web Apps",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React", "Framer Motion"],
    liveUrl: "https://lumix.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "pdfbot",
    title: "PDF Bot",
    tagline: "Automated PDF processing and AI chat",
    description: "Extract insights and summarize PDFs automatically.",
    longDescription: "PDF Bot simplifies document workflows by allowing users to quickly summarize long PDFs and extract key data points using AI.",
    category: "3D & AI",
    image: "https://images.unsplash.com/photo-1614064641913-a53b51c51806?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "OpenAI"],
    liveUrl: "https://pdfbot.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [],
    keyFeatures: ["Summarization", "Data Extraction"]
  },
  {
    id: "websitebuilder",
    title: "Website Builder",
    tagline: "No-code website generation",
    description: "Create websites instantly with a visual builder.",
    longDescription: "A platform that enables users to design and deploy websites without writing a single line of code, using a drag-and-drop interface.",
    category: "Fullstack",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://websitebuilder.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [],
    keyFeatures: ["Drag and Drop", "Live Preview"]
  },
  {
    id: "aman-website-three",
    title: "Aman Website Three",
    tagline: "Personal portfolio iteration",
    description: "An experimental 3D portfolio website.",
    longDescription: "This iteration of my personal website explores WebGL and 3D interactions to create a memorable user experience.",
    category: "3D & AI",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    techStack: ["React Three Fiber", "Three.js"],
    liveUrl: "https://aman-website-three.vercel.app",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: ["3D Models", "Interactive Canvas"]
  },
  {
    id: "astroworld",
    title: "Astro World",
    tagline: "Space exploration application",
    description: "An educational app about astronomy and the solar system.",
    longDescription: "Astro World provides users with interactive 3D models of planets and real-time data about space missions.",
    category: "3D & AI",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    techStack: ["Next.js", "Three.js"],
    liveUrl: "https://astroworld.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: false,
    metrics: [],
    keyFeatures: []
  },
  {
    id: "mytube",
    title: "MyTube",
    tagline: "Video streaming platform",
    description: "A full-stack video streaming and sharing application.",
    longDescription: "MyTube is a YouTube clone featuring video uploads, playback, comments, and user authentication.",
    category: "Fullstack",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop",
    techStack: ["MERN Stack", "Firebase"],
    liveUrl: "https://mytube.mohammadaman.in",
    githubUrl: "https://github.com/Memon-Mohammad-Aman",
    featured: true,
    metrics: [],
    keyFeatures: ["Video Streaming", "User Auth"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Full Stack & Web Engineering",
    description: "Developing modern, high-performance web applications",
    skills: [
      { name: "React.js / Next.js 14", level: 95, iconName: "Code2", experience: "4 yrs" },
      { name: "TypeScript / JavaScript", level: 92, iconName: "FileCode", experience: "4 yrs" },
      { name: "Tailwind CSS / Modern CSS", level: 96, iconName: "Palette", experience: "4 yrs" },
      { name: "Redux Toolkit / Zustand", level: 88, iconName: "Layers", experience: "3 yrs" },
      { name: "HTML5 / CSS3 / Responsive Design", level: 98, iconName: "PenTool", experience: "5 yrs" }
    ]
  },
  {
    category: "Backend & System Design",
    description: "Building scalable APIs, microservices, and databases",
    skills: [
      { name: "Node.js / Express.js", level: 90, iconName: "Server", experience: "4 yrs" },
      { name: "MongoDB / Mongoose", level: 88, iconName: "Database", experience: "3 yrs" },
      { name: "PostgreSQL / Prisma ORM", level: 82, iconName: "Network", experience: "2 yrs" },
      { name: "REST APIs & GraphQL", level: 90, iconName: "Cpu", experience: "4 yrs" },
      { name: "WebSockets & Socket.io", level: 85, iconName: "Zap", experience: "3 yrs" }
    ]
  },
  {
    category: "AI & 3D Web",
    description: "Integrating intelligent AI workflows and spatial WebGL elements",
    skills: [
      { name: "RAG & AI Integrations", level: 88, iconName: "Sparkles", experience: "2 yrs" },
      { name: "OpenAI API & LangChain", level: 86, iconName: "Cpu", experience: "2 yrs" },
      { name: "Three.js / React Three Fiber", level: 80, iconName: "Boxes", experience: "2 yrs" },
      { name: "WebRTC Communication", level: 82, iconName: "Network", experience: "2 yrs" },
      { name: "Framer Motion", level: 90, iconName: "Shapes", experience: "3 yrs" }
    ]
  },
  {
    category: "DevOps & Cloud Tools",
    description: "Deploying, scaling, and managing production environments",
    skills: [
      { name: "Git & GitHub Actions", level: 92, iconName: "GitBranch", experience: "4 yrs" },
      { name: "Docker Containerization", level: 80, iconName: "Container", experience: "2 yrs" },
      { name: "Vercel / Render / Cloudinary", level: 90, iconName: "Cloud", experience: "3 yrs" },
      { name: "Firebase & Authentication", level: 86, iconName: "Wrench", experience: "3 yrs" },
      { name: "System Design & Optimization", level: 85, iconName: "Gauge", experience: "3 yrs" }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer Trainee",
    company: "Commerciax Infotech Pvt. Ltd.",
    period: "2024 - Present",
    location: "Ahmedabad, India",
    description: "Engaged in enterprise web application development, building production frontend components, microservices APIs, and AI integrations.",
    achievements: [
      "Developed modular Next.js 14 App Router features that improved load speeds and client user engagement.",
      "Engineered backend RESTful endpoints with Node.js and MongoDB, enforcing strict data validation and JWT authentication.",
      "Collaborated with cross-functional teams to integrate AI models and real-time streaming architectures."
    ],
    technologies: ["Next.js 14", "React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    id: "exp-2",
    role: "Full Stack Software Developer (Projects)",
    company: "LJ University / Independent",
    period: "2021 - Present",
    location: "Ahmedabad, India",
    description: "Designed and built full-stack software products including AI Website Builders, Finance Management Tools, and Grocery Marketplaces.",
    achievements: [
      "Built an AI Website Builder routing multiple LLM providers to generate interactive Next.js interfaces on demand.",
      "Created a high-concurrency Finance Flow web application featuring dynamic SVG chart engines and spending analytics.",
      "Implemented WebRTC peer-to-peer video streaming integrated with Socket.io signaling servers."
    ],
    technologies: ["React.js", "Node.js", "WebRTC", "Socket.io", "OpenAI API", "Redux Toolkit", "PostgreSQL"]
  }
];
