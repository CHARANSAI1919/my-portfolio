export const personalInfo = {
  name: "N. Charan Sai",
  title: "AI Engineer",
  email: "charansai@example.com", // Placeholder
  phone: "+91 1234567890", // Placeholder
  location: "Chennai, Tamil Nadu",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
  resume: "/resume.pdf", // Placeholder
  typingRoles: [
    "AI Engineer",
    "Machine Learning Developer",
    "Agentic AI & RAG Enthusiast",
    "Full Stack AI Builder",
    "Research-Oriented Problem Solver",
  ],
  bio: "AI Engineer with hands-on experience in Machine Learning, LLM-based systems, Agentic AI workflows, Retrieval-Augmented Generation, and scalable AI pipelines. Passionate about building intelligent systems that solve real-world problems.",
  about: "I am a B.Tech Computer Science student at SRM Institute of Science and Technology with a CGPA of 9.26. I specialize in AI systems, Machine Learning, Agentic AI, LLM orchestration, and Retrieval-Augmented Generation. I enjoy building intelligent applications that combine research, scalability, and real-world impact.",
  interests: [
    "autonomous agents",
    "transformer models",
    "vector databases",
    "computer vision",
    "RAG pipelines",
    "full-stack AI products",
  ],
};

export const stats = [
  { label: "CGPA", value: "9.26" },
  { label: "DRDO Internships", value: "2" },
  { label: "Research Papers", value: "1" },
  { label: "Hackathon Finalist", value: "1" },
  { label: "Technical Skills", value: "50+" },
  { label: "AI Projects", value: "10+" },
];

export const education = [
  {
    institution: "SRM Institute of Science and Technology, Kattankulathur",
    degree: "B.Tech in Computer Science and Engineering (CORE)",
    duration: "2023 - 2027",
    score: "CGPA: 9.26",
    courses: ["Data Structures and Algorithms", "Operating Systems", "DBMS", "Object-Oriented Programming"],
  },
  {
    institution: "Narayana Junior College",
    degree: "PCM Stream",
    duration: "2020 - 2022",
    score: "Percentage: 96.6%",
  },
];

export const experience = [
  {
    company: "DRDO Hyderabad",
    role: "AI/ML Intern (Transformers)",
    duration: "Jun 2025 - Sep 2025",
    description: [
      "Worked on transformer-based deep learning models for defense applications.",
      "Implemented and optimized AI/ML solutions using Python and modern ML frameworks.",
      "Collaborated with scientists on research, model development, and data analysis.",
      "Applied self-attention and encoder-decoder architectures to real-world defense problems.",
    ],
  },
  {
    company: "DRDL Hyderabad",
    role: "AI/ML Intern (ANN & CNN)",
    duration: "Dec 2024 - Jan 2025",
    description: [
      "Built a YOLOv7-based AI model to detect humans in thermal images.",
      "Preprocessed and fine-tuned thermal image datasets.",
      "Improved surveillance and security performance in low-light and night-time environments.",
      "Worked with CNNs, image preprocessing, and real-time inference.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "AI Document Assistant",
    category: "LLM / RAG",
    description: "Built an intelligent document chatbot capable of answering questions from PDFs using LangChain and RAG.",
    longDescription: "Implemented multi-step reasoning, prompt chaining, and memory for a scalable production-oriented pipeline.",
    tech: ["LangChain", "Python", "Vector Databases", "RAG", "LLMs"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Kidney Stone Detection",
    category: "Computer Vision",
    description: "Developed an AI model to detect kidney stones in ultrasound images using YOLOv8.",
    longDescription: "Compared YOLOv8 and Faster R-CNN, trained on annotated medical datasets with data augmentation.",
    tech: ["YOLOv8", "PyTorch", "OpenCV", "Medical Imaging"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Thermal Human Detection",
    category: "Computer Vision",
    description: "Built a human detection system using thermal imagery and YOLOv7.",
    longDescription: "Trained on infrared datasets and optimized for low visibility in surveillance and defense.",
    tech: ["YOLOv7", "Computer Vision", "OpenCV", "Deep Learning"],
    link: "#",
    github: "#",
  },
];

export const skillCategories = [
  {
    name: "Programming Languages",
    skills: ["Python", "JavaScript", "SQL", "Bash", "Java", "C++", "MATLAB", "C"],
  },
  {
    name: "AI & Machine Learning",
    skills: ["TensorFlow", "PyTorch", "OpenCV", "Deep Learning", "Transformers", "NLP", "SpaCy", "NumPy", "Pandas"],
  },
  {
    name: "Agentic AI & LLM",
    skills: ["LangChain", "LangGraph", "AutoGen", "Prompt Engineering", "RAG", "LLM Orchestration", "Autonomous Agents"],
  },
  {
    name: "AI Systems & Engineering",
    skills: ["Vector Databases", "FAISS", "Qdrant", "API Integration", "JSON", "YAML"],
  },
  {
    name: "Web & Database",
    skills: ["HTML", "CSS", "JavaScript", "Flask", "MySQL"],
  },
  {
    name: "Cloud & Tools",
    skills: ["Oracle Cloud", "Git", "GitHub"],
  },
];

export const certifications = [
  "SAP Generative AI Developer",
  "Oracle Certified Foundations Associate",
  "MongoDB Associate Developer",
  "Machine Learning (NPTEL)",
  "Image Processing Onramp – MATLAB",
  "HackerRank Problem Solving (Intermediate)",
];

export const achievements = [
  "Finalist in TechXcelerate, national-level hackathon at BITS Pilani Hyderabad.",
  "Published research paper on kidney stone detection using YOLOv8.",
  "Completed dual internships at DRDO.",
  "Received merit scholarship in B.Tech.",
];

export const extracurriculars = [
  { title: "NCC", detail: "Leading Cadet" },
  { title: "AARUUSH", detail: "Committee Head" },
  { title: "Sports", detail: "Athletics" },
];
