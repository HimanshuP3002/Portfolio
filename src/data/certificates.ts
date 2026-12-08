
import type {
    Certificate,
    CertificateCategory,
    CertificateCategoryItem,
} from "@/types/certificates";

export const certificateCategories: CertificateCategoryItem[] = [
    { id: "all", label: "All Credentials" },
    { id: "certification", label: "Certifications" },
    { id: "programming", label: "Programming" },
    { id: "workshop", label: "Workshops" },
    { id: "achievement", label: "Achievements" },
];

export const certificateCategoryLabels: Record<
    CertificateCategory,
    string
> = {
    certification: "Certification",
    programming: "Programming",
    workshop: "Workshop",
    achievement: "Achievement",
};

export const certificates: Certificate[] = [
    {
        id: "ms-cit",
        title: "Maharashtra State Certificate in Information Technology",
        shortName: "MS-CIT",

        category: "certification",
        icon: "computer",
        color: "#60A5FA",

        description:
            "Foundational learning in information technology, digital literacy and essential computer applications.",

        skills: [
            "Computer Fundamentals",
            "Digital Literacy",
            "Office Applications",
            "Information Technology",
        ],

        image: {
            src: "/images/certificates/ms-cit.webp",
            alt: "MS-CIT certificate",
            available: false,
        },
    },

    {
        id: "python-workshop",
        title: "Python Programming Workshop",
        shortName: "Python Workshop",

        category: "workshop",
        icon: "python",
        color: "#FBBF24",

        description:
            "Technical workshop focused on exploring Python programming and practical software development concepts.",

        skills: [
            "Python",
            "Programming Logic",
            "Problem Solving",
        ],

        image: {
            src: "/images/certificates/python-workshop.webp",
            alt: "Python workshop certificate",
            available: false,
        },
    },

    {
        id: "java",
        title: "Java Programming",
        shortName: "Java",

        category: "programming",
        icon: "java",
        color: "#FB923C",

        description:
            "Learning Java programming fundamentals, object-oriented concepts and application development principles.",

        skills: [
            "Java",
            "Object-Oriented Programming",
            "Programming Fundamentals",
        ],

        image: {
            src: "/images/certificates/java.webp",
            alt: "Java programming certificate",
            available: false,
        },
    },

    {
        id: "advanced-java",
        title: "Advanced Java Programming",
        shortName: "Advanced Java",

        category: "programming",
        icon: "java",
        color: "#F87171",

        description:
            "Exploring advanced Java programming concepts and structured software application development.",

        skills: [
            "Java",
            "Advanced Programming",
            "Application Development",
        ],

        image: {
            src: "/images/certificates/advanced-java.webp",
            alt: "Advanced Java certificate",
            available: false,
        },
    },

    {
        id: "dbms",
        title: "Database Management Systems",
        shortName: "DBMS",

        category: "programming",
        icon: "database",
        color: "#22D3EE",

        description:
            "Learning database management principles, structured data organization and relational database concepts.",

        skills: [
            "DBMS",
            "SQL",
            "Database Design",
            "Data Management",
        ],

        image: {
            src: "/images/certificates/dbms.webp",
            alt: "DBMS certificate",
            available: false,
        },
    },

    {
        id: "cpp",
        title: "C++ Programming",
        shortName: "C++",

        category: "programming",
        icon: "code",
        color: "#60A5FA",

        description:
            "Developing programming foundations using C++ and exploring structured and object-oriented programming concepts.",

        skills: [
            "C++",
            "Object-Oriented Programming",
            "Programming Logic",
        ],

        image: {
            src: "/images/certificates/cpp.webp",
            alt: "C++ programming certificate",
            available: false,
        },
    },

    {
        id: "innovision-2024",
        title: "Innovision 2024 State Level Project Competition",
        shortName: "Innovision 2024",

        category: "achievement",
        icon: "trophy",
        color: "#A78BFA",

        issuedDate: "2024",

        description:
            "Participation in a state-level project competition, exploring technical innovation, project presentation and practical problem solving.",

        skills: [
            "Technical Innovation",
            "Project Presentation",
            "Problem Solving",
            "Teamwork",
        ],

        image: {
            src: "/images/certificates/innovision-2024.webp",
            alt: "Innovision 2024 participation certificate",
            available: false,
        },
    },
];
