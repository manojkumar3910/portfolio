export const personal = {
  name: "Manoj Kumar D",
  title: "Full Stack Developer",
  location: "Chennai, Tamil Nadu",
  phone: "+91 6380773081",
  email: "manojkumar773081@gmail.com",
  linkedin: "https://linkedin.com/in/manojkumar3910",
  github: "https://github.com/manojkumar3910",
  summary:
    "Full Stack Developer with hands-on experience building production-grade applications across healthcare, transportation, and AI domains. Skilled in Java, Spring Boot, React.js, and cloud-native delivery.",
};

export const experience = [
  {
    role: "Java Full Stack Developer Intern",
    company: "Cognizant Technology Solutions",
    location: "Chennai, Tamil Nadu",
    period: "Jan 2026 – Present",
    bullets: [
      "Build enterprise web applications using Spring Boot and React.js within an Agile delivery model.",
      "Design and consume RESTful APIs with Spring Boot and MySQL; containerize with Docker and deploy on AWS.",
      "Maintain code quality through Git branching strategies and structured code review practices.",
    ],
    tags: ["Java", "Spring Boot", "React.js", "MySQL", "Docker", "AWS", "Git"],
  },
  {
    role: "Data Science & Backend Developer Intern",
    company: "Chennai Unified Metropolitan Transport Authority (CUMTA)",
    location: "Chennai, Tamil Nadu",
    period: "Jun 2024 – Aug 2024",
    bullets: [
      "Processed Tiruvannamalai bus depot data using Python and Pandas to extract operational insights.",
      "Built and deployed an AI-powered vehicle count dashboard on Tableau Public for real-time fleet visibility.",
      "Developed a Flask REST API integrating PostgreSQL and MongoDB, containerized with Docker.",
    ],
    tags: ["Python", "Pandas", "Tableau", "Flask", "PostgreSQL", "MongoDB", "Docker"],
  },
];

export const projects = [
  {
    name: "BedMaster – Hospital Bed Orchestration System",
    year: "2025",
    category: "Full-Stack Healthcare Application",
    github: "https://github.com/manojkumar3910/bed-master",
    description:
      "Full-stack patient flow management system automating hospital bed lifecycle — from admission and discharge through EVS cleaning and reassignment.",
    highlights: [
      "Smart bed-matching with clinical routing (ICU, isolation rooms) and gender-based ward segregation.",
      "Automated 'Golden Loop' — nurse discharge instantly triggers EVS notifications, reducing turnaround time.",
      "HIPAA-compliant access control via Spring Security and JWT; optimistic concurrency prevents double-booking.",
    ],
    stack: ["React.js", "Spring Boot", "PostgreSQL", "MySQL", "JWT", "Spring Security", "Docker"],
    color: "from-blue-600 to-cyan-500",
  },
  {
    name: "Smart Parking System – AI-Based Vehicle Detection",
    year: "Apr 2025",
    category: "Full-Stack AI Application",
    github: "https://github.com/manojkumar3910/parking_dashboard",
    description:
      "AI-powered system automating vehicle entry, slot tracking, and billing using computer vision.",
    highlights: [
      "YOLO + OpenCV pipeline for real-time vehicle type and license plate detection.",
      "Admin and user dashboards for live slot status and revenue analytics.",
    ],
    stack: ["Next.js", "Node.js", "MongoDB Atlas", "YOLO", "OpenCV"],
    color: "from-violet-600 to-purple-500",
  },
  {
    name: "QR-Based Pavilion Tracking System",
    year: "Jan 2025",
    category: "Event Management Application",
    github: "https://github.com/manojkumar3910/vfm-website",
    description:
      "Real-time QR-based tracking system managing 15,000+ attendees across 14 zones at the Diamond Jubilee Jamboree.",
    highlights: [
      "Dynamic zone access control — entry blocked or unblocked based on live occupancy data.",
      "Real-time crowd flow visualizations to prevent overcrowding and optimize venue management.",
    ],
    stack: ["Next.js", "MongoDB"],
    color: "from-emerald-600 to-teal-500",
  },
  {
    name: "Work Assigner",
    year: "2024",
    category: "Task Management Application",
    github: "https://github.com/manojkumar3910/work_assigner",
    description:
      "Task management system with role-based access control for admin and employee workflows.",
    highlights: [
      "Full task lifecycle — create, assign, track, and complete with deadline warnings.",
      "Toast notifications and responsive card UI built with vanilla HTML, CSS, and JavaScript.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    color: "from-orange-600 to-amber-500",
  },
];

export const skills = {
  "Languages": ["Java", "Python", "SQL", "JavaScript", "HTML", "CSS"],
  "Frameworks & Libraries": ["Spring Boot", "React.js", "Bootstrap"],
  "Databases": ["MongoDB", "MySQL"],
  "Cloud & DevOps": ["Docker", "Git", "GitHub"],
  "Data & BI": ["Tableau", "Pandas"],
  "AI / Computer Vision": ["YOLO", "OpenCV"],
};

export const education = [
  {
    degree: "B.Tech – Information Technology",
    institution: "Sri Sai Ram Institute of Technology",
    period: "Jun 2022 – Present",
    score: "GPA 7.93 / 10",
  },
  {
    degree: "12th Std – Computer Science",
    institution: "St. Mark's Mat. Hr. Sec. School",
    period: "Jun 2020 – May 2022",
    score: "82.3%",
  },
  {
    degree: "10th Std – State Board",
    institution: "St. Mark's Mat. Hr. Sec. School",
    period: "Jun 2019 – May 2020",
    score: "67.4%",
  },
];

export const certifications = [
  { name: "MongoDB Basics Certification", issuer: "MongoDB" },
  { name: "Big Data Computing", issuer: "NPTEL (Swayam)" },
  { name: "Cloud Computing", issuer: "NPTEL (Swayam)" },
];

export const volunteering = [
  {
    role: "Student Volunteer – Global Development Village",
    org: "Bharath Scouts & Guides | Trichy",
    period: "Jan 2025",
    bullets: [
      "Facilitated SDG-aligned workshops on sustainability, peacebuilding, and health leadership at the Diamond Jubilee Jamboree.",
      "Engaged 100+ youth delegates in interactive community awareness sessions.",
    ],
  },
  {
    role: "NSS Volunteer – Special Camp & Community Service",
    org: "Sri Sai Ram Institute of Technology | Chennai",
    period: "Apr 2024",
    bullets: [
      "Led medical camps and village cleaning drives in Pazhanthandalam, serving 200+ residents.",
      "Coordinated volunteer logistics and schedules for seamless execution of community service activities.",
    ],
  },
];
