// VIPUL JOSHI - PORTFOLIO DATA
const portfolioData = {
    
    hero: {
        name: "Vipul Joshi",
        title: "Computer Science Student & Developer",
        description: "BTech CSE student at Graphic Era Hill University | Google Student Ambassador | Building innovative web solutions with passion and dedication",
        profileImage: "assets/images/profile.jpg"
    },

    about: {
        subtitle: "CSE Student & Google Student Ambassador",
        description: [
            "I'm a passionate Computer Science student at Graphic Era Hill University, Bhimtal Campus, currently pursuing my BTech with a CGPA of 7.60. As a Google Student Ambassador, I represent my college and actively promote Google initiatives and technology events on campus.",
            "With hands-on experience in full-stack web development, I specialize in creating responsive, user-friendly applications using Node.js, Express.js, HTML, CSS, and JavaScript. I've successfully built and deployed multiple real-world projects including EdTech platforms, interactive games, and attendance management systems.",
            "I thrive in collaborative environments and have participated in 2 inter-campus hackathons, where I built innovative solutions under tight deadlines. I'm continuously learning new technologies and strengthening my foundation in C, C++, and modern web development practices. My goal is to create impactful solutions that solve real-world problems."
        ],
        stats: {
            experienceYears: 1,
            projectsCompleted: 3,
            happyClients: 2
        },
        image: "assets/images/about.jpg"
    },

    skills: [
        // Programming Languages
        {
            name: "C Programming",
            level: 85,
            category: "Programming",
            icon: "💻"
        },
        {
            name: "C++",
            level: 85,
            category: "Programming",
            icon: "⚡"
        },
        // Frontend Development
        {
            name: "HTML5",
            level: 90,
            category: "Frontend",
            icon: "🌐"
        },
        {
            name: "CSS3",
            level: 90,
            category: "Frontend",
            icon: "🎨"
        },
        {
            name: "JavaScript",
            level: 80,
            category: "Frontend",
            icon: "⚡"
        },
        {
            name: "Responsive Design",
            level: 85,
            category: "Frontend",
            icon: "📱"
        },
        // Backend Development
        {
            name: "Node.js",
            level: 75,
            category: "Backend",
            icon: "🟢"
        },
        {
            name: "Express.js",
            level: 75,
            category: "Backend",
            icon: "🚀"
        },
        {
            name: "REST APIs",
            level: 70,
            category: "Backend",
            icon: "🔌"
        },
        // Database & Cloud
        {
            name: "Firebase",
            level: 70,
            category: "Database",
            icon: "🔥"
        },
        // Tools & Platforms
        {
            name: "Git & GitHub",
            level: 85,
            category: "Tools",
            icon: "🔧"
        },
        {
            name: "VS Code",
            level: 90,
            category: "Tools",
            icon: "📝"
        },
        {
            name: "Vercel Deployment",
            level: 80,
            category: "Tools",
            icon: "▲"
        }
    ],

    projects: [
        {
            title: "Alumora - EdTech Platform",
            description: "A comprehensive EdTech prototype platform designed to revolutionize mentor-student interactions. Features include dynamic profile pages for both mentors and students, real-time chat interface for seamless communication, event management system for workshops and sessions, and user authentication with secure routing. Built a robust Node.js and Express.js backend handling authentication, API routing, and data management. The responsive frontend improves user accessibility by 40% across all devices. Successfully deployed on Vercel for easy team collaboration and public access.",
            technologies: ["Node.js", "Express.js", "HTML5", "CSS3", "JavaScript", "REST API", "Vercel"],
            githubLink: "https://github.com/Shauryasingh011/alumora",
            featured: true
        },
        {
            title: "LadderVerse - Interactive Game",
            description: "An engaging browser-based Snakes & Ladders game supporting multiple play modes including 2-4 player multiplayer and intelligent bot mode. Features smooth dice rolling animations, dynamic board rendering, audio feedback system, and fully responsive UI that works seamlessly across all devices. Implemented modular JavaScript architecture with separate files for different player modes, reducing code duplication by 60% and enhancing scalability. The game includes real-time turn management, score tracking, and victory animations. Deployed on Vercel with cross-device playability, significantly boosting engagement among student users.",
            technologies: ["HTML5", "CSS3", "JavaScript", "Canvas API", "Animations", "Vercel"],
            githubLink: "https://github.com/hridyansh5492/ladderverse",
            featured: true
        },
        {
            title: "GE Punch - Attendance Tracker",
            description: "A comprehensive faculty attendance management system featuring punch-in/punch-out functionality with timestamp tracking, interactive dashboard with real-time visualizations, weekly and monthly attendance summaries with export options, automated notifications for irregular attendance patterns, and role-based access control. Integrated Firebase Authentication for secure user management and Firebase Realtime Database for instant data synchronization, reducing manual attendance errors by 50%. The system includes admin panel for oversight, individual faculty dashboards, and generates detailed reports. Designed with clean, intuitive UI and lightweight client-side logic ensuring fast performance and high adoption rate within the project team.",
            technologies: ["HTML5", "CSS3", "JavaScript", "Firebase Auth", "Firebase Database", "Chart.js", "Vercel"],
            githubLink: "https://github.com/vipuljoshi0001/gepunch",
            featured: true
        }
    ],

    contact: {
        description: "I'm always excited to collaborate on innovative projects and explore new opportunities in web development and software engineering. Whether you have a project idea, want to discuss technology, or just want to connect, feel free to reach out. I typically respond within 24 hours!",
        details: [
            {
                icon: "📧",
                label: "Email",
                value: "joshivipul048@gmail.com",
                link: "mailto:joshivipul048@gmail.com"
            },
            {
                icon: "📱",
                label: "Phone",
                value: "+91 8279767707",
                link: "tel:+918279767707"
            },
            {
                icon: "📍",
                label: "Location",
                value: "Haldwani, Uttarakhand, India",
                link: null
            },
            {
                icon: "🎓",
                label: "University",
                value: "Graphic Era Hill University",
                link: null
            }
        ],
        social: [
            {
                name: "GitHub",
                icon: "github",
                url: "https://github.com/vipuljoshi0001"  // ✏️ UPDATE THIS
            },
            {
                name: "LinkedIn",
                icon: "linkedin",
                url: "https://www.linkedin.com/in/vipul-joshi"  // ✏️ UPDATE THIS
            },
            {
                name: "Email",
                icon: "email",
                url: "mailto:joshivipul048@gmail.com"
            }
        ]
    }
};

window.portfolioData = portfolioData;