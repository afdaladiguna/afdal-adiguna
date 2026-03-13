import {
    faReact, faNodeJs, faPython, faDocker, faGitAlt, faLinux, faGolang, faJs, faCss3, faPhp, faWordpress
} from "@fortawesome/free-brands-svg-icons";
import {
    faDatabase, faLeaf, faBolt, faN, faPlug, faProjectDiagram, faInfinity, faServer, faCloud, faCode
} from "@fortawesome/free-solid-svg-icons";

// Placeholder content data - replace with your actual information

export const personalInfo = {
    name: "Muhammad Afdal Adiguna",
    role: "Software Engineer",
    tagline: "Delivering end-to-end web solutions with a focus on data-driven systems and operational efficiency",
    email: "m.afdal.adiguna@gmail.com",
    github: "https://github.com/afdaladiguna",
    linkedin: "https://www.linkedin.com/in/afdaladiguna",
    bio: `A Software Engineer with experience delivering end-to-end web solutions, from business requirement analysis and system design to development and production deployment. Strong interest in data-driven systems, with a focus on transforming data into reliable applications that support operational efficiency and business decision-making. Experienced in collaborating with cross-functional teams to deliver scalable and maintainable solutions.`,
    stats: [
        { label: "Years Experience", value: "2+" },
        { label: "Projects Delivered", value: "10+" },
        { label: "Tech Stack", value: "12+" },
    ],
};

// Skills grouped by category with Font Awesome icons
export interface Skill {
    name: string;
    icon: [string, string]; // [prefix, name] e.g., ["fab", "react"]
}

export interface SkillCategory {
    title: string;
    items: Skill[];
}

export const skillCategories: Record<string, SkillCategory> = {
    backend: {
        title: "Backend",
        items: [
            { name: "Go", icon: ["fab", "golang"] },
            { name: "Node.js", icon: ["fab", "node-js"] },
            { name: "Express.js", icon: ["fab", "node-js"] }, // Using node icon for express
            { name: "PHP", icon: ["fab", "php"] },
            { name: "Python", icon: ["fab", "python"] },
            { name: "REST API", icon: ["fas", "plug"] },
        ],
    },
    frontend: {
        title: "Frontend & Mobile",
        items: [
            { name: "React", icon: ["fab", "react"] },
            { name: "Next.js", icon: ["fas", "n"] },
            { name: "TypeScript", icon: ["fab", "js"] }, // TS often uses JS icon or code icon
            { name: "Flutter", icon: ["fas", "mobile-screen"] }, // Using generic mobile icon for Flutter if brand not avail in this subset
            { name: "TailwindCSS", icon: ["fab", "css3"] },
        ],
    },
    database: {
        title: "Database & Data",
        items: [
            { name: "MySQL", icon: ["fas", "database"] },
            { name: "MongoDB", icon: ["fas", "leaf"] },
            { name: "Data Analysis", icon: ["fas", "chart-bar"] },
            { name: "Data Engineering", icon: ["fas", "server"] },
        ],
    },
    tools: {
        title: "Tools & Cloud",
        items: [
            { name: "GCP", icon: ["fab", "google"] },
            { name: "Git", icon: ["fab", "git-alt"] },
            { name: "CI/CD", icon: ["fas", "infinity"] },
            { name: "Docker", icon: ["fab", "docker"] },
        ],
    },
};

export interface Project {
    id: string;
    title: string;
    description: string;
    keyFeatures: string[];
    techStack: string[];
    image?: string;
    githubUrl?: string;
    liveUrl?: string;
    featured?: boolean;
}

export const projects: Project[] = [
    {
        id: "1",
        title: "HRIS Management System",
        description: "End-to-end HRIS that digitizes employee requests, approval workflows, and official document generation, streamlining HR operations and reducing manual processing.",
        keyFeatures: [
            "Automated approval flow based on predefined approval lines and organizational structure",
            "Online digital approval process allowing direct review and approval",
            "Official document generation automation",
        ],
        techStack: ["Next.js", "Go", "MySQL", "TypeScript", "REST API"],
        featured: true,
    },
    {
        id: "2",
        title: "Central Inventory Management System",
        description: "Centralized inventory management system replacing paper-based stock tracking, enabling real-time stock recording and faster reporting across multiple project sites.",
        keyFeatures: [
            "Centralized inventory database and dynamic stock management per project site",
            "Real-time stock-in and stock-out recording",
            "Up-to-date inventory visibility across locations"
        ],
        techStack: ["React", "Express", "MongoDB", "Node.js"],
        featured: true,
    },
    {
        id: "3",
        title: "Procurement E-Bidding System",
        description: "E-bidding system automating RFQ submissions and price comparisons for faster, transparent, and data-driven vendor selection.",
        keyFeatures: [
            "Online vendor RFQ and negotiation process via generated links",
            "Automated price comparison and cost analysis",
            "Calculation of average pricing, negotiated prices, and cost savings"
        ],
        techStack: ["Next.js", "MySQL", "Node.js"],
        featured: true,
    },
    {
        id: "4",
        title: "HSE Environment Management System",
        description: "Centralized system for managing environmental reports and compliance documents with automated dashboards and exports.",
        keyFeatures: [
            "Direct environmental data input from project sites",
            "Automated dashboards for environmental monitoring",
            "Compliance reporting and document generation"
        ],
        techStack: ["Internal Tool", "Data Visualization"],
    },
    {
        id: "5",
        title: "IT Internal Management System",
        description: "Internal IT management system to support IT operations, including ticketing, activity tracking, and project monitoring.",
        keyFeatures: [
            "Centralized IT ticketing system for support requests",
            "IT activity and project tracking dashboards",
            "Exportable reports for management"
        ],
        techStack: ["Web Development", "Internal Tool"],
    },
    {
        id: "6",
        title: "Email Gateway Service",
        description: "Centralized email gateway service supporting system-wide notifications across internal applications.",
        keyFeatures: [
            "Centralized email service for transactional emails",
            "Integrated notification delivery across multiple internal systems",
            "Reliable communication infrastructure"
        ],
        techStack: ["Python", "SMTP", "Microservices"],
    },
    {
        id: "7",
        title: "OCR Prototype (R&D)",
        description: "R&D initiative to extract structured data from PDF documents and convert it into JSON format for system integration.",
        keyFeatures: [
            "PDF document text extraction into structured JSON",
            "Data processing prototype for automation integration",
            "Pattern recognition for specific document types"
        ],
        techStack: ["Python", "OCR", "Data Processing"],
    },
    {
        id: "8",
        title: "StuntCare",
        description: "Mobile application focused on stunting prevention, providing nutrition calculations and health education.",
        keyFeatures: [
            "Child nutrition and stunting risk calculation",
            "Health articles and educational content",
            "Consultation features with nutritionists"
        ],
        techStack: ["Flutter", "Mobile Development", "Healthcare"],
    },
    {
        id: "9",
        title: "News Management System",
        description: "Internal communication platform enabling structured publishing and management of company news.",
        keyFeatures: [
            "Internal news publishing content management",
            "Centralized repository for announcements",
            "Employee engagement features"
        ],
        techStack: ["Web Development", "CMS"],
    },
    {
        id: "10",
        title: "Company Profile Website",
        description: "Customizable company profile website with CMS for easy content updates and SEO optimization.",
        keyFeatures: [
            "Custom CMS for managing profile content",
            "SEO-friendly structure for search visibility",
            "Responsive design for all devices"
        ],
        techStack: ["Next.js", "SEO", "CMS"],
    },
];

export interface Experience {
    id: string;
    position: string;
    company: string;
    companyDescription: string;
    duration: string;
    responsibilities: string[];
    techStack: string[];
}

export const experiences: Experience[] = [
    {
        id: "1",
        position: "IT Application & Development Support",
        company: "PT Mineral Alam Abadi",
        companyDescription: "Mining and resources company based in Jakarta.",
        duration: "Jun 2025 - Present",
        responsibilities: [
            "Designed and developed internal web applications to support business operations",
            "Streamlined internal workflows and data consistency through process automation",
            "Performed ETL processes transforming Excel data into structured SQL databases",
            "Collaborated with cross-functional teams to deliver reliable solutions"
        ],
        techStack: ["Web Development", "ETL", "SQL", "Process Automation"],
    },
    {
        id: "2",
        position: "Full Stack Developer (Freelance)",
        company: "Codenito.id",
        companyDescription: "Software development services.",
        duration: "Mar 2025 - Jun 2025",
        responsibilities: [
            "Implemented user-facing features and refined UI components in a Flutter-based mobile app",
            "Diagnosed and fixed recurring bugs to reduce crash rates",
            "Improved usability and aligned development with product requirements"
        ],
        techStack: ["Flutter", "Mobile Development", "Debugging"],
    },
    {
        id: "3",
        position: "Full Stack Developer (Freelance)",
        company: "GoDentist (PT Periksa Gigi Indonesia)",
        companyDescription: "Healthcare technology provider.",
        duration: "Mar 2025 - Jun 2025",
        responsibilities: [
            "Designed and engineered scalable web applications tailored to business requirements",
            "Delivered reliable performance and maintainable application architecture",
            "Collaborated in Agile sprints, stand-ups, and code reviews"
        ],
        techStack: ["Full Stack", "Agile", "Web Applications"],
    },
    {
        id: "4",
        position: "Cloud Computing Apprentice",
        company: "Bangkit Academy by Google, GoTo, Traveloka",
        companyDescription: "Career readiness program led by Google.",
        duration: "Mar 2025 - Jun 2025",
        responsibilities: [
            "Gained hands-on experience in Google Cloud Platform (GCP)",
            "Developed and deployed a product-based application (Capstone Project)",
            "Achieved Top 50 out of 647 teams",
            "Recognized as Best Presenter during final judging session"
        ],
        techStack: ["GCP", "Cloud Computing", "Deployment"],
    },
    {
        id: "5",
        position: "General Support Unit (Internship)",
        company: "Telkom Indonesia",
        companyDescription: "State-owned telecommunications enterprise.",
        duration: "Jun 2024 - Jul 2024",
        responsibilities: [
            "Proposed and implemented digital improvements for internal processes",
            "Built a news management system for content publishing and archiving",
            "Improved efficiency for internal communication channels"
        ],
        techStack: ["Web Development", "Internal Systems"],
    },
    {
        id: "6",
        position: "Data Analyst (Internship)",
        company: "Bank Indonesia",
        companyDescription: "Central Bank of Indonesia.",
        duration: "Feb 2024 - May 2024",
        responsibilities: [
            "Collected, cleaned, and structured large financial and economic datasets",
            "Designed interactive dashboards and visual reports in Power BI",
            "Enabled data-driven decision making for management through visual analytics"
        ],
        techStack: ["Excel", "Power BI", "Data Analysis"],
    },
];

// Education
export interface Education {
    id: string;
    degree: string;
    institution: string;
    location: string;
    duration: string;
    description?: string;
    gpa?: string;
}

export const education: Education[] = [
    {
        id: "1",
        degree: "Bachelor of Informatics Engineering",
        institution: "Universitas Muslim Indonesia",
        location: "Makassar, Indonesia",
        duration: "Aug 2021 - Jun 2025",
        description: "Awardee Beasiswa Mahasiswa Berprestasi Regional (2021-2025). 3rd Winner of Makassar Hackathon 2024.",
        gpa: "3.86/4.00",
    },
];

// Organization Experience
export interface Organization {
    id: string;
    role: string;
    organization: string;
    duration: string;
    description: string[];
}

export const organizations: Organization[] = [
    {
        id: "1",
        role: "Core Team & Technical Division Coordinator",
        organization: "Google Developer Student Clubs - UMI",
        duration: "Aug 2022 - Jul 2024",
        description: [
            "Led curriculum development for workshops and seminars on Google technologies",
            "Speaker at various events sharing insights on tech trends and cloud computing",
            "Actively volunteered at annual events organized by GDG Makassar"
        ]
    }
];

// Certificates
export interface Certificate {
    id: string;
    name: string;
    issuer: string;
    date: string;
    credentialUrl?: string;
    credentialId?: string;
}

export const certificates: Certificate[] = [
    {
        id: "1",
        name: "Cloud Computing Foundations",
        issuer: "Google Cloud",
        date: "2025",
        credentialUrl: "#",
    },
    {
        id: "2",
        name: "Backend Application",
        issuer: "Dicoding",
        date: "2023",
        credentialUrl: "#",
    },
    {
        id: "3",
        name: "The Web Developer Bootcamp",
        issuer: "Udemy",
        date: "2023",
        credentialUrl: "#",
    },
];

export const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];
