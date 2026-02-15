// MAIN JAVASCRIPT

document.addEventListener('DOMContentLoaded', function() {
    if (typeof portfolioData === 'undefined') {
        console.error('Data not loaded!');
        return;
    }
    
    populateHeroSection();
    populateAboutSection();
    populateSkillsSection();
    populateProjectsSection();
    populateContactSection();
    initializeNavigation();
    initializeContactForm();
    setCurrentYear();
});

function populateHeroSection() {
    const { hero } = portfolioData;
    document.getElementById('heroName').textContent = hero.name;
    document.getElementById('heroTitle').textContent = hero.title;
    document.getElementById('heroDescription').textContent = hero.description;
    
    const heroImage = document.getElementById('heroImage');
    if (heroImage && hero.profileImage) {
        heroImage.src = hero.profileImage;
        heroImage.alt = hero.name;
    }
}

function populateAboutSection() {
    const { about } = portfolioData;
    
    document.getElementById('aboutSubtitle').textContent = about.subtitle;
    
    const descriptionContainer = document.getElementById('aboutDescription');
    descriptionContainer.innerHTML = '';
    about.description.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        descriptionContainer.appendChild(p);
    });
    
    animateCounter('experienceYears', about.stats.experienceYears);
    animateCounter('projectsCompleted', about.stats.projectsCompleted);
    animateCounter('happyClients', about.stats.happyClients);
    
    const aboutImage = document.querySelector('.about-image img');
    if (aboutImage && about.image) {
        aboutImage.src = about.image;
    }
}

function animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const duration = 2000;
    const increment = targetValue / (duration / 16);
    let currentValue = 0;
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            element.textContent = targetValue + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentValue);
        }
    }, 16);
}

function populateSkillsSection() {
    const { skills } = portfolioData;
    const skillsGrid = document.getElementById('skillsGrid');
    
    if (!skillsGrid) return;
    
    skillsGrid.innerHTML = '';
    
    skills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card animate-stagger';
        
        skillCard.innerHTML = `
            <span class="skill-category">${skill.category}</span>
            <div class="skill-header">
                <span class="skill-icon">${skill.icon}</span>
                <h3 class="skill-name">${skill.name}</h3>
                <span class="skill-level">${skill.level}%</span>
            </div>
            <div class="skill-progress">
                <div class="skill-progress-bar" data-level="${skill.level}"></div>
            </div>
        `;
        
        skillsGrid.appendChild(skillCard);
    });
}

function populateProjectsSection() {
    const { projects } = portfolioData;
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card animate-stagger';
        
        // Make entire card clickable
        projectCard.style.cursor = 'pointer';
        projectCard.addEventListener('click', () => {
            window.open(project.githubLink, '_blank');
        });
        
        const techTags = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        projectCard.innerHTML = `
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${techTags}
                </div>
                <div class="project-links">
                    <a href="${project.githubLink}" target="_blank" class="project-link github" onclick="event.stopPropagation()">
                        View on GitHub
                    </a>
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

function populateContactSection() {
    const { contact } = portfolioData;
    
    document.getElementById('contactDescription').textContent = contact.description;
    
    const contactDetails = document.getElementById('contactDetails');
    if (contactDetails) {
        contactDetails.innerHTML = '';
        
        contact.details.forEach(detail => {
            const detailItem = document.createElement('div');
            detailItem.className = 'contact-item';
            
            const link = detail.link ? `<a href="${detail.link}">` : '<div>';
            const closeLink = detail.link ? '</a>' : '</div>';
            
            detailItem.innerHTML = `
                ${link}
                    <span class="contact-icon">${detail.icon}</span>
                    <div class="contact-detail-content">
                        <span class="label">${detail.label}</span>
                        <span class="value">${detail.value}</span>
                    </div>
                ${closeLink}
            `;
            
            contactDetails.appendChild(detailItem);
        });
    }
    
    const socialLinks = document.getElementById('socialLinks');
    if (socialLinks) {
        socialLinks.innerHTML = '';
        
        contact.social.forEach(social => {
            const link = document.createElement('a');
            link.href = social.url;
            link.className = `social-link ${social.icon}`;
            link.target = '_blank';
            link.title = social.name;
            
            socialLinks.appendChild(link);
        });
    }
    
    document.getElementById('footerName').textContent = portfolioData.hero.name;
}

function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message, ' + portfolioData.hero.name + ' will get back to you soon! 🎉');
        form.reset();
    });
}

function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}