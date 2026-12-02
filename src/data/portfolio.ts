export interface Publication {
  id: number;
  title: string;
  date: string;
  type: "Conference" | "Journal";
  venue: string;
  url?: string;
  linkLabel?: string;
  pdfUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  current?: boolean;
  summary: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const PROFILE = {
  name: "Amrita Rajvansh",
  monogram: "ANMT",
  photo: "/images/amrita-v2.jpg",
  tagline:
    "Prospective Ph.D. Scholar | Computer Science & Engineering (GATE & UGC-NET Qualified)",
  location: "Sanjay Nagar, Ghaziabad, U.P., India",
  email: "Amritarajbansh@gmail.com",
  linkedin: "https://www.linkedin.com/in/amrita-rajvansh-371a68425/",
  linkedinDisplay: "LinkedIn",
  scholar: "https://scholar.google.com/citations?user=AQ8SqEMAAAAJ",
  scholarDisplay: "Google Scholar",
  website: "https://amrita.yourdev.in",
  websiteDisplay: "amrita.yourdev.in",
  objective:
    "Computer Science and Engineering graduate and dual national-level test qualifier (GATE 2026 in CSE and UGC-NET 2026 for Ph.D. Admission) with strong foundations in core computing, artificial intelligence, Internet of Things (IoT), cybersecurity, and scalable web architectures. Seeking a Full-Time Ph.D. position in intelligent systems, AI-driven applications, and scalable computing.",
  eligibility: [
    {
      title: "GATE 2026 Qualified",
      detail: "Computer Science & Engineering (CS)",
    },
    {
      title: "UGC-NET 2026 Qualified",
      detail: "Computer Science & Applications (Ph.D. Admission)",
    },
  ],
  researchAreas: [
    "Artificial Intelligence & Generative AI",
    "Internet of Things (IoT)",
    "Intelligent Systems",
    "Cybersecurity",
    "Scalable Web Computing",
  ],
  metrics: [
    { label: "National Exams", value: "GATE + NET" },
    { label: "Publications", value: "04" },
    { label: "Key Projects", value: "02" },
    { label: "Students Trained", value: "1,000+" },
  ],
};

export const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    institution:
      "NITRA Technical Campus, Ghaziabad (Dr. A.P.J. Abdul Kalam Technical University)",
    period: "Nov 2021 – June 2025",
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 1,
    title:
      "Generative AI for Personalized Learning in Higher Education: A Proposed Framework, Opportunities, Challenges, and Future Directions",
    date: "2026",
    type: "Journal",
    venue:
      "Journal of Informatics Electrical and Electronics Engineering (JIEEE), Vol. 7, Issue 3, pp. 1–11 • DOI: 10.54060/a2zjournals.jieee.229",
    url: "https://jieee.a2zjournals.com/index.php/ieee/article/view/229",
    linkLabel: "Article Page",
    pdfUrl: "https://jieee.a2zjournals.com/index.php/ieee/article/download/229/176",
  },
  {
    id: 2,
    title: "A SMART MILK PAN: An IoT-Based Project",
    date: "May 2025",
    type: "Journal",
    venue:
      "International Journal of Innovative Research in Technology (IJIRT), Vol. 11, Issue 12, pp. 2308–2317",
    url: "https://ijirt.org/article?manuscript=177504",
    linkLabel: "Article Page",
    pdfUrl: "https://ijirt.org/publishedpaper/IJIRT177504_PAPER.pdf",
  },
  {
    id: 3,
    title: "A Review on Public Transport and Traffic System Using AI Techniques",
    date: "February 2025",
    type: "Conference",
    venue:
      'Multidisciplinary International Conference on "Sustainable Future: A Global Convergence of Business, Technology & Education"',
    url: "https://nitratextile.org/research-papers/",
    linkLabel: "NITRA Index",
  },
  {
    id: 4,
    title: "Need for Internet Security in Social Networks",
    date: "April 2024",
    type: "Conference",
    venue:
      "Proceedings of 2nd ISCMCTR-2024, MITS Gwalior • Bharti Publications (ISBN: 978-93-48059-79-6), pp. 255–259",
    url: "https://sites.google.com/mitsgwalior.in/iscmctr-2025",
    linkLabel: "Conference Site",
    pdfUrl: "/papers/Need_for_Internet_Security_in_Social_Networks_ISCMCTR_2024.pdf",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Web & Frontend Developer Intern",
    organization: "SarNit Infotech | Hybrid",
    period: "July 2025 – Present",
    current: true,
    summary:
      "Developed responsive, scalable full-stack web interfaces and institutional software modules using HTML5, CSS3, JavaScript, and Laravel, optimizing UI/UX and system reliability.",
  },
  {
    role: "Project Team Leader — Adobe Express Student Program",
    organization: "Adobe Express Outreach Initiative, Noida",
    period: "September 2024",
    summary:
      "Led digital creativity and generative AI literacy workshops, training over 1,000 students in AI-assisted content creation and coordinating outreach under 'Creativity for All'.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "IoT-Based Smart Milk Pan (Co-Leader)",
    category: "Embedded Systems & IoT",
    summary:
      "Engineered a sensor-integrated smart kitchen appliance supporting real-time temperature regulation and remote status monitoring via a mobile companion interface.",
  },
  {
    title: "NitraPrep: Exam Management & User Tracking System",
    category: "Full-Stack Web Systems",
    summary:
      "Built an automated examination monitoring system featuring real-time test state tracking (In Progress, Attempted), automated reminders, multi-device login detection, and fault logging.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming & Scripting",
    items: ["Python", "JavaScript", "PHP", "Dart"],
  },
  {
    id: "frameworks",
    label: "Web & App Frameworks",
    items: [
      "React.js",
      "Node.js",
      "Laravel",
      "Flutter",
      "HTML5",
      "CSS3",
      "WordPress",
    ],
  },
  {
    id: "systems",
    label: "Databases, Systems & Design",
    items: [
      "MySQL",
      "DBMS",
      "Linux",
      "Figma",
      "Canva",
      "Salesforce",
      "Technical Writing",
    ],
  },
];
