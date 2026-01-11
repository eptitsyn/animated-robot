/**
 * Profile Configuration
 * Update these fields with your personal information
 */

export const profileData = {
  // Personal Information
  firstName: "Your First",
  lastName: "Name",
  title: "AI Researcher & ML Engineer",
  bio: "Exploring the intersection of deep learning, neural architectures, and practical machine learning systems. Passionate about building intelligent solutions that push the boundaries of what's possible.",
  
  // Profile Photo - Replace with your image URL
  photoUrl: "/images/profile-placeholder.jpg",
  photoAlt: "Profile photo",

  // Contact Information
  contacts: {
    email: "your.email@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://twitter.com/yourhandle",
  },

  // Work Experience
  experience: [
    {
      id: 1,
      title: "Senior ML Engineer",
      company: "Tech Company",
      duration: "2022 - Present",
      description: "Leading machine learning initiatives and building production systems.",
      highlights: [
        "Architected ML pipeline processing 1M+ predictions daily",
        "Improved model accuracy by 15% through novel optimization techniques",
        "Mentored 5+ junior engineers on ML best practices",
      ],
    },
    {
      id: 2,
      title: "ML Research Scientist",
      company: "Research Institute",
      duration: "2020 - 2022",
      description: "Conducted cutting-edge research in deep learning and neural architectures.",
      highlights: [
        "Published 8 papers in top-tier conferences (NeurIPS, ICML, ICLR)",
        "Developed novel transformer variant achieving SOTA on 3 benchmarks",
        "Open-sourced interpretability framework with 2K+ GitHub stars",
      ],
    },
    {
      id: 3,
      title: "AI Engineer",
      company: "Startup",
      duration: "2019 - 2020",
      description: "Built end-to-end ML solutions for production environments.",
      highlights: [
        "Deployed 5+ ML models in production serving millions of users",
        "Reduced inference latency by 60% through model optimization",
        "Established ML best practices and documentation",
      ],
    },
  ],

  // Featured Projects
  projects: [
    {
      id: 1,
      title: "Advanced Neural Architecture",
      description:
        "Developed a novel transformer-based architecture achieving state-of-the-art results on multiple benchmarks. Focused on efficiency and interpretability.",
      tags: ["PyTorch", "Transformers", "Research"],
      link: "#",
    },
    {
      id: 2,
      title: "Production ML Pipeline",
      description:
        "Built end-to-end machine learning infrastructure handling millions of predictions daily. Optimized for latency and reliability.",
      tags: ["Python", "Kubernetes", "Engineering"],
      link: "#",
    },
    {
      id: 3,
      title: "Interpretable AI Framework",
      description:
        "Open-source framework for building interpretable machine learning models. Enables researchers to understand model decisions.",
      tags: ["Open Source", "Python", "Interpretability"],
      link: "#",
    },
  ],

  // Skills
  skills: {
    technical: [
      "Deep Learning",
      "PyTorch",
      "TensorFlow",
      "Transformers",
      "Computer Vision",
      "NLP",
      "Reinforcement Learning",
    ],
    engineering: [
      "Python",
      "CUDA",
      "Kubernetes",
      "Docker",
      "MLOps",
      "Distributed Systems",
      "API Design",
    ],
    research: [
      "Paper Writing",
      "Experimental Design",
      "Statistical Analysis",
      "Literature Review",
      "Peer Review",
    ],
  },

  // Education
  education: [
    {
      id: 1,
      degree: "Ph.D. in Computer Science",
      institution: "University Name",
      year: "2019",
      focus: "Deep Learning and Neural Networks",
    },
    {
      id: 2,
      degree: "M.S. in Machine Learning",
      institution: "University Name",
      year: "2016",
      focus: "Applied Machine Learning",
    },
    {
      id: 3,
      degree: "B.S. in Computer Science",
      institution: "University Name",
      year: "2014",
      focus: "Computer Science",
    },
  ],
};
