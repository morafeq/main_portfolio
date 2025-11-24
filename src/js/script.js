// Project data
const projects = [
  {
    id: 1,
    title: "A User-Centered App for Managing Sensory Overload",
    subtitle: "OFF",
    description: "OFF is a smart mobile app designed to help users manage sensory overload through calming features, personalized support, and seamless interaction. The app's goal is to create a stress-free, user-centered experience that adapts to individual needs.",
    tags: ["UX/UI Design", "Mobile Development", "Flutter", "Figma"],
    color: "from-purple-600/20 to-pink-600/20",
    image: "src/assets/off/off_home_icon.png",
    filename: "off"
  },
  {
    id: 2,
    title: "Platform for Handyman Services",
    subtitle: "HelloBak",
    description: "HelloBak is a Dutch logistics startup specializing in delivering bulky or heavy goods from local wholesale and hardware markets. I redesigned and rebuilt HelloBak's web application to improve usability for drivers and staff, streamline logistics workflows, and enhance the delivery experience.",
    tags: ["UX/UI Design", "Front-End Development", "React.JS", "Figma", "Agile-Scrumrd"],
    color: "from-blue-600/20 to-cyan-600/20",
    image: "src/assets/hellobak/cover_card_image.png",
    filename: "hellobak"
  },
  {
    id: 3,
    title: "SEAMLESS AI SUPPORT - CTOUCH Displays Assistant",
    subtitle: "CTOUCH",
    description: "A collaborative project with CTOUCH to design a non-intrusive AI assistant for interactive displays. The goal was to make help feel human, contextual, and seamless, enhancing how teachers and professionals interact with touch screens during presentations or lessons",
    tags: ["AI Design", "User Research", "Prototyping", "Figma","Miro"],
    color: "from-green-600/20 to-emerald-600/20",
    image: "src/assets/C_touch/ai.png",
    filename: "ctouch"
  }
];

// Skills data
const uxSkills = [
  { name: "User Research", icon: "🔍" },
  { name: "Wireframing", icon: "📐" },
  { name: "Prototyping", icon: "⚡" },
  { name: "Visual Design", icon: "🎨" },
  { name: "Interaction Design", icon: "✨" },
  { name: "Design Systems", icon: "🎯" },
  { name: "Accessibility", icon: "👁️" },
];

const frontendSkills = [
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🖌️" },
  { name: "JavaScript", icon: "⚙️" },
  { name: "React", icon: "⚛️" },
  { name: "Tailwind", icon: "🎨" },
  { name: "Responsive Design", icon: "📱" },
  { name: "Git", icon: "🔀" },
];

// Services data
const services = [
  {
    title: "Web Design",
    description: "I design and build responsive, user-focused websites with clean layouts and intuitive navigation.",
    icon: "🌐",
    modalIntro: "Strong foundation in web technologies (HTML, CSS, JavaScript , React js) and modern frontend frameworks, ensuring responsive and high-performing websites.",
    details: [
      "I build responsive and accessible websites for all devices.",
      "I implement user-centered layouts and visual hierarchies.",
      "I use best SEO and performance optimization practices.",
      "I ensure consistent branding and design systems across pages.",
    ],
  },
  {
    title: "Mobile App",
    description: "I specialize in Android mobile app development, focusing on creating intuitive and responsive Android applications.",
    icon: "📱",
    modalIntro: "I specialize in Android mobile app development, with hands-on experience designing and building Android-first experiences that adapt to different screen sizes and devices.",
    details: [
      "I develop user interfaces for Android mobile platforms.",
      "I create adaptive layouts and smooth transitions for Android devices.",
      "I test usability specifically on Android platforms.",
      "I optimize for Android accessibility and performance.",
    ],
  },
  {
    title: "UI/UX Design",
    description: "I design thoughtful user interfaces and experiences that balance aesthetics with usability.",
    icon: "🎨",
    modalIntro: "I craft intuitive experiences that connect visual design with user needs to achieve clarity and satisfaction.",
    details: [
      "I create wireframes, prototypes, and design systems.",
      "I conduct user testing to improve usability.",
      "I align designs with brand and product goals.",
      "I ensure consistent, accessible experiences across platforms.",
    ],
  },
];

// Social links
const socialLinks = [
  {
    name: "LinkedIn",
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>`,
    url: "https://www.linkedin.com/in/mohammed-r-a639361a2"
  },
  {
    name: "GitHub",
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
    </svg>`,
    url: "https://github.com/morafeq"
  },
  {
    name: "Instagram",
    icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>`,
    url: "https://www.instagram.com/accounts/login/?hl=en"
  }
];

// Mobile menu toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('close-mobile-menu');

  if (!menuBtn || !mobileMenu) return;

  const menuLinks = mobileMenu.querySelectorAll('a');

  const toggleMenu = () => {
    mobileMenu.classList.toggle('hidden');
    document.body.style.overflow = mobileMenu.classList.contains('hidden') ? '' : 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // Remove existing event listeners by cloning and replacing
  const newMenuBtn = menuBtn.cloneNode(true);
  menuBtn.parentNode.replaceChild(newMenuBtn, menuBtn);
  newMenuBtn.addEventListener('click', toggleMenu);

  if (closeBtn) {
    const newCloseBtn = closeBtn.cloneNode(true);
    closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
    newCloseBtn.addEventListener('click', closeMenu);
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// Render projects
function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects.map((project, index) => `
    <a href="projects/${project.filename}.html" class="project-card fade-in-up group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer block bg-[#1a1a1a] border border-white/10 hover:border-white/30 transition-all duration-300">
      <!-- Image Section (Top) -->
      <div class="relative overflow-hidden bg-[#0a0a0a]">
        <img src="${project.image}" alt="${project.title}" class="project-image w-full h-auto block">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none"></div>
        
        <!-- Arrow Icon (Top Right) -->
        <div class="absolute top-4 right-4 z-10">
          <div class="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center group-hover:scale-125 group-hover:rotate-45 transition-all duration-300">
            <svg class="w-4 h-4 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M7 17L17 7M17 7H7M17 7V17"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Content Section (Bottom) -->
      <div class="flex-1 p-6 bg-[#1a1a1a] flex flex-col">
        <h3 class="text-3xl sm:text-4xl font-bold text-white mb-3 leading-none tracking-tight">
          ${project.title}
        </h3>

        <!-- Tags -->
        <div class="flex flex-wrap gap-2 mb-3">
          ${project.tags.map(tag => `
            <span class="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-white/30 text-white/80 backdrop-blur-sm bg-white/5">
              ${tag}
            </span>
          `).join('')}
        </div>
        
        <p class="text-white/80 text-base mb-2 tracking-wide font-medium">
          ${project.subtitle}
        </p>

        <p class="text-white/60 text-sm leading-relaxed">
          ${project.description}
        </p>
      </div>

      <!-- Hover Border Effect -->
      <div class="absolute inset-0 border-2 border-white/0 rounded-2xl group-hover:border-white/20 transition-all duration-500 pointer-events-none"></div>
    </a>
  `).join('');
}

// Render skills
function renderSkills() {
  const uxSkillsContainer = document.getElementById('ux-skills');
  const frontendSkillsContainer = document.getElementById('frontend-skills');

  if (uxSkillsContainer) {
    uxSkillsContainer.innerHTML = uxSkills.map(skill => `
      <div class="skill-card fade-in-scale group relative h-32 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex flex-col items-center justify-center">
        <div class="text-3xl mb-3">${skill.icon}</div>
        <div class="text-white/80 text-xs font-medium tracking-wide leading-tight">${skill.name}</div>
      </div>
    `).join('');
  }

  if (frontendSkillsContainer) {
    frontendSkillsContainer.innerHTML = frontendSkills.map(skill => `
      <div class="skill-card fade-in-scale group relative h-32 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex flex-col items-center justify-center">
        <div class="text-3xl mb-3">${skill.icon}</div>
        <div class="text-white/80 text-xs font-medium tracking-wide leading-tight">${skill.name}</div>
      </div>
    `).join('');
  }
}

// Render services
function renderServices() {
  const servicesContainer = document.getElementById('services');
  if (!servicesContainer) return;

  servicesContainer.innerHTML = services.map((service, index) => `
    <div class="service-card fade-in-up group relative h-full bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:bg-white/10 transition-all duration-500">
      <div class="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">${service.icon}</div>
      <h4 class="text-xl font-bold text-white/90 mb-3 tracking-tight">${service.title}</h4>
      <p class="text-white/60 text-sm leading-relaxed">${service.description}</p>
      <button class="service-modal-btn mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white/80 text-sm uppercase tracking-wider inline-flex items-center gap-2" data-service-index="${index}">
        Learn More 
        <svg class="w-4 h-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
      </button>
    </div>
  `).join('');

  // Add click handlers to service modal buttons
  const modalButtons = document.querySelectorAll('.service-modal-btn');
  modalButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const serviceIndex = parseInt(button.getAttribute('data-service-index'));
      openServiceModal(serviceIndex);
    });
  });
}

// Open service modal
function openServiceModal(serviceIndex) {
  const service = services[serviceIndex];
  if (!service) return;

  const modal = document.getElementById('service-modal');
  const modalContent = document.getElementById('service-modal-content');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="flex justify-between items-start mb-6">
      <div class="flex items-center gap-4">
        <div class="text-5xl">${service.icon}</div>
        <h3 class="text-3xl font-bold text-white/90 tracking-tight">${service.title}</h3>
      </div>
      <button id="close-service-modal" class="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
        <svg class="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
    <p class="text-white/70 text-lg mb-6 leading-relaxed">${service.modalIntro}</p>
    <div class="space-y-3">
      ${service.details.map(detail => `
        <div class="flex items-start gap-3">
          <svg class="w-5 h-5 text-white/60 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M5 13l4 4L19 7"></path>
          </svg>
          <p class="text-white/70 text-sm leading-relaxed">${detail}</p>
        </div>
      `).join('')}
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Add close button handler
  const closeBtn = document.getElementById('close-service-modal');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeServiceModal);
  }
}

// Close service modal
function closeServiceModal() {
  const modal = document.getElementById('service-modal');
  if (!modal) return;

  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Initialize service modal
function initServiceModal() {
  const modal = document.getElementById('service-modal');
  if (!modal) return;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeServiceModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeServiceModal();
    }
  });
}

// Render social links
function renderSocialLinks() {
  const socialLinksContainer = document.getElementById('social-links');
  if (!socialLinksContainer) return;

  socialLinksContainer.innerHTML = socialLinks.map(social => `
    <a href="${social.url}" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white hover:border-white/30 transition-all duration-300 hover:scale-110" aria-label="${social.name}">
      ${social.icon}
    </a>
  `).join('');
}

// Canvas background animation
function initCanvasBackground() {
  const canvas = document.getElementById('canvas-background');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let particles = [];
  let time = 0;

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  };

  const initParticles = () => {
    particles = [];
    const particleCount = 40;
    // Colorful palette
    const colors = [
      { r: 99, g: 102, b: 241 },    // Indigo
      { r: 59, g: 130, b: 246 },    // Blue
      { r: 139, g: 92, b: 246 },    // Purple
      { r: 236, g: 72, b: 153 },    // Pink
      { r: 6, g: 182, b: 212 },     // Cyan
      { r: 34, g: 197, b: 94 },     // Green
      { r: 251, g: 146, b: 60 },    // Orange
      { r: 239, g: 68, b: 68 },     // Red
      { r: 168, g: 85, b: 247 },    // Violet
      { r: 14, g: 165, b: 233 },    // Sky Blue
      { r: 255, g: 255, b: 255 },   // White
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseX: Math.random() * canvas.width,
        baseY: Math.random() * canvas.height,
        size: Math.random() * 6 + 3,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        angle: Math.random() * Math.PI * 2,
        color: color,
      });
    }
  };

  const handleMouseMove = (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
  };

  const createNoiseTexture = () => {
    const noiseCanvas = document.createElement('canvas');
    noiseCanvas.width = 200;
    noiseCanvas.height = 200;
    const noiseCtx = noiseCanvas.getContext('2d');
    const imageData = noiseCtx.createImageData(200, 200);
    
    for (let i = 0; i < imageData.data.length; i += 4) {
      const noise = Math.random() * 20;
      imageData.data[i] = noise;
      imageData.data[i + 1] = noise;
      imageData.data[i + 2] = noise;
      imageData.data[i + 3] = 15;
    }
    
    noiseCtx.putImageData(imageData, 0, 0);
    return noiseCanvas;
  };

  const drawLiquidBlob = (x, y, radius, color, opacity) => {
    const dx = mouse.x - x;
    const dy = mouse.y - y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const influence = Math.max(0, 1 - distance / 500);
    
    const displaceX = dx * influence * 0.15;
    const displaceY = dy * influence * 0.15;
    
    const gradient = ctx.createRadialGradient(
      x + displaceX, y + displaceY, 0,
      x + displaceX, y + displaceY, radius
    );
    gradient.addColorStop(0, `${color}${Math.floor(opacity * 255).toString(16).padStart(2, '0')}`);
    gradient.addColorStop(1, `${color}00`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x + displaceX, y + displaceY, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const animate = () => {
    time += 0.005;
    
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0a0a0a');
    gradient.addColorStop(1, '#1a1a1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw multiple colorful blobs
    const blobColors = ['#6366f1', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'];
    blobColors.forEach((color, index) => {
      drawLiquidBlob(
        canvas.width * (0.3 + index * 0.2) + Math.cos(time * (0.5 + index * 0.2)) * 100,
        canvas.height * (0.4 + index * 0.15) + Math.sin(time * (0.3 + index * 0.15)) * 80,
        300 + index * 50,
        color,
        0.03
      );
    });

    particles.forEach((particle) => {
      const dx = mouse.x - particle.x;
      const dy = mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 200) {
        const force = (200 - distance) / 200;
        const angle = Math.atan2(dy, dx);
        particle.x -= Math.cos(angle) * force * 2;
        particle.y -= Math.sin(angle) * force * 2;
      }
      
      particle.x += (particle.baseX - particle.x) * 0.02;
      particle.y += (particle.baseY - particle.y) * 0.02;
      
      particle.baseX += particle.speedX;
      particle.baseY += particle.speedY;
      
      if (particle.baseX < 0) particle.baseX = canvas.width;
      if (particle.baseX > canvas.width) particle.baseX = 0;
      if (particle.baseY < 0) particle.baseY = canvas.height;
      if (particle.baseY > canvas.height) particle.baseY = 0;
      
      // Create a pulsing opacity effect
      const opacity = 0.2 + Math.sin(time + particle.angle) * 0.15;
      
      // Enhanced glow effect with multiple layers
      const glowRadius = particle.size * 3; // Extend glow 3x the bubble size
      
      // Outer glow layer (largest, most transparent)
      const outerGradient = ctx.createRadialGradient(
        particle.x, particle.y, particle.size * 0.5,
        particle.x, particle.y, glowRadius
      );
      outerGradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity * 0.3})`);
      outerGradient.addColorStop(0.5, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity * 0.15})`);
      outerGradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);
      
      ctx.fillStyle = outerGradient;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Middle glow layer
      const middleGradient = ctx.createRadialGradient(
        particle.x, particle.y, particle.size * 0.3,
        particle.x, particle.y, particle.size * 2
      );
      middleGradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity * 0.6})`);
      middleGradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);
      
      ctx.fillStyle = middleGradient;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
      ctx.fill();
      
      // Core bubble with shadow/blur effect
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity})`;
      
      const coreGradient = ctx.createRadialGradient(
        particle.x, particle.y, 0,
        particle.x, particle.y, particle.size
      );
      coreGradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity})`);
      coreGradient.addColorStop(0.7, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${opacity * 0.8})`);
      coreGradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);
      
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    const noiseTexture = createNoiseTexture();
    ctx.globalAlpha = 0.03;
    ctx.drawImage(noiseTexture, 0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1.0;

    animationFrameId = requestAnimationFrame(animate);
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', handleMouseMove);

  animate();

  return () => {
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('mousemove', handleMouseMove);
    cancelAnimationFrame(animationFrameId);
  };
}

// Scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once animated, we can unobserve to improve performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animation classes
  const animationClasses = [
    '.fade-in-up',
    '.fade-in-down',
    '.fade-in-left',
    '.fade-in-right',
    '.fade-in-scale',
    '.slide-in-left',
    '.slide-in-right',
    '.zoom-in',
    '.rotate-in'
  ];

  animationClasses.forEach(className => {
    document.querySelectorAll(className).forEach((el, index) => {
      // Add staggered delay for grid items
      if (el.closest('.grid') || el.closest('[class*="grid"]')) {
        const delay = (index % 3) * 0.1; // Stagger by 0.1s for every 3 items
        el.style.transitionDelay = `${delay}s`;
      }
      observer.observe(el);
    });
  });

  // Parallax effect for decorative elements
  initParallaxEffects();
}

// Parallax scroll effects
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll('.parallax-slow, .parallax-fast');
  
  const handleScroll = () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(el => {
      const speed = el.classList.contains('parallax-fast') ? 0.5 : 0.3;
      const yPos = -(scrolled * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// Set current year
function setCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// Render header (for project pages)
function renderHeader() {
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer) return;

  // Determine if we're on a project page (check if path includes 'projects' or if we're in projects folder)
  const currentPath = window.location.pathname || window.location.href;
  const isProjectPage = currentPath.includes('projects') || currentPath.includes('/projects/') || document.querySelector('.project-section');
  const homePath = isProjectPage ? '../index.html' : 'index.html';
  const headerPosition = isProjectPage ? 'fixed' : 'absolute';
  const headerBg = isProjectPage ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : '';

  headerContainer.innerHTML = `
    <header class="${headerPosition} top-0 left-0 right-0 flex items-center justify-between px-6 sm:px-10 py-6 z-50 ${headerBg}">
      <!-- Logo/Name - Left -->
      <a href="${homePath}#home" class="text-white/90 text-xl sm:text-2xl font-bold uppercase tracking-wide cursor-pointer hover:text-white transition-colors duration-200">
        Mohammed R.
      </a>

      <!-- Desktop Navigation - Center -->
      <nav class="hidden md:flex items-center justify-center gap-8 absolute left-1/2 transform -translate-x-1/2" aria-label="Main navigation">
        <a href="${homePath}#home" class="text-white/90 text-sm uppercase tracking-wide hover:text-white transition-all duration-200" aria-label="Home">HOME</a>
        <a href="${homePath}#projects" class="text-white/90 text-sm uppercase tracking-wide hover:text-white transition-all duration-200" aria-label="Projects">PROJECTS</a>
        <a href="${homePath}#about" class="text-white/90 text-sm uppercase tracking-wide hover:text-white transition-all duration-200" aria-label="About">ABOUT</a>
      </nav>

      <!-- Right Section -->
      <div class="flex justify-end items-center">
        <!-- Desktop Button -->
        <a href="${homePath}#contact" class="hidden md:inline-block border border-white/50 rounded-full py-1.5 px-4 text-xs uppercase tracking-wide text-white/90 hover:border-white hover:text-white transition-all duration-200 ease-in-out" aria-label="Available for UX/UI projects">
          OPEN FOR Work
        </a>

        <!-- Mobile Menu Button (Hamburger) -->
        <button id="mobile-menu-btn" class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50 relative cursor-pointer" aria-label="Toggle menu">
          <span class="w-6 h-0.5 bg-white/90 rounded-full transition-all duration-300"></span>
          <span class="w-6 h-0.5 bg-white/90 rounded-full transition-all duration-300"></span>
          <span class="w-6 h-0.5 bg-white/90 rounded-full transition-all duration-300"></span>
        </button>
      </div>
    </header>

    <!-- Mobile Menu -->
    <div id="mobile-menu" class="fixed inset-0 bg-black/95 backdrop-blur-lg z-50 md:hidden hidden">
      <div class="flex items-center justify-between px-6 pt-8 absolute top-0 left-0 right-0 z-20">
        <button id="close-mobile-menu" type="button" class="w-10 h-10 flex items-center justify-center text-white/90 hover:text-white transition-colors" aria-label="Close menu" title="Close menu">
          <svg class="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <nav class="flex flex-col items-center justify-center h-full gap-8" aria-label="Mobile navigation">
        <a href="${homePath}#home" class="text-white/90 text-2xl uppercase tracking-wide hover:text-white transition-all duration-200 text-center">HOME</a>
        <a href="${homePath}#projects" class="text-white/90 text-2xl uppercase tracking-wide hover:text-white transition-all duration-200 text-center">PROJECTS</a>
        <a href="${homePath}#about" class="text-white/90 text-2xl uppercase tracking-wide hover:text-white transition-all duration-200 text-center">ABOUT</a>
        <a href="${homePath}#contact" class="border-2 border-white/50 rounded-full py-3 px-8 text-sm uppercase tracking-wide text-white/90 hover:border-white hover:bg-white hover:text-black transition-all duration-200 text-center">OPEN FOR Work</a>
      </nav>
    </div>
  `;

  // Re-initialize mobile menu after rendering
  initMobileMenu();
}

// Render footer (for project pages)
function renderFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (!footerContainer) return;

  // Determine if we're on a project page
  const currentPath = window.location.pathname || window.location.href;
  const isProjectPage = currentPath.includes('projects') || currentPath.includes('/projects/') || document.querySelector('.project-section');
  const homePath = isProjectPage ? '../index.html' : 'index.html';

  footerContainer.innerHTML = `
    <footer id="contact" class="relative bg-gradient-to-b from-[#0a0a0a] to-[#000000] border-t border-white/10">
      <div class="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-12">
        <!-- Main Footer Content -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <!-- Brand Section -->
          <div class="text-center md:text-left">
            <h3 class="text-2xl font-bold text-white/90 mb-4 tracking-tight">
              Mohammed R.
            </h3>
            <p class="text-white/60 text-sm leading-relaxed mb-6">
              UX/UI Designer & Frontend Developer crafting beautiful digital experiences.
            </p>
            
            <!-- Social Links -->
            <div class="flex gap-4 justify-center md:justify-start" id="social-links">
              <!-- Social links will be inserted here by JavaScript -->
            </div>
          </div>

          <!-- Quick Links -->
          <div class="text-center md:text-left">
            <h4 class="text-lg font-semibold text-white/90 mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul class="space-y-3">
              <li><a href="${homePath}#home" class="text-white/60 text-sm hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"><span class="w-0 h-px bg-white group-hover:w-4 transition-all duration-300"></span>Home</a></li>
              <li><a href="${homePath}#projects" class="text-white/60 text-sm hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"><span class="w-0 h-px bg-white group-hover:w-4 transition-all duration-300"></span>Projects</a></li>
              <li><a href="${homePath}#about" class="text-white/60 text-sm hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"><span class="w-0 h-px bg-white group-hover:w-4 transition-all duration-300"></span>About</a></li>
              <li><a href="${homePath}#contact" class="text-white/60 text-sm hover:text-white transition-colors duration-300 inline-flex items-center gap-2 group"><span class="w-0 h-px bg-white group-hover:w-4 transition-all duration-300"></span>Contact</a></li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div class="text-center md:text-left">
            <h4 class="text-lg font-semibold text-white/90 mb-4 uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul class="space-y-4">
              <li class="flex items-start gap-3 text-white/60 text-sm justify-center md:justify-start">
                <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <a href="mailto:msa.rafeq@gmail.com" class="hover:text-white transition-colors">msa.rafeq@gmail.com</a>
              </li>
              <li class="flex items-start gap-3 text-white/60 text-sm justify-center md:justify-start">
                <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <a href="tel:+31687562519" class="hover:text-white transition-colors">+31 6875 62 519</a>
              </li>
              <li class="flex items-start gap-3 text-white/60 text-sm justify-center md:justify-start">
                <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span>Eindhoven, Netherlands</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-white/10 pt-8">
          <div class="flex justify-center items-center">
            <p class="text-white/50 text-sm text-center">
              © <span id="current-year"></span> Mohammed R. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <!-- Decorative Elements -->
      <div class="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>
    </footer>
  `;

  // Render social links and set year after footer is rendered
  renderSocialLinks();
  setCurrentYear();
}

// Export canvas initialization for use in project detail pages
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initCanvasBackground };
}

// Handle header scroll effect and scroll progress
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  const heroSection = document.getElementById('home');
  const scrollProgress = document.getElementById('scroll-progress');
  
  if (!header || !heroSection) return;
  
  const handleScroll = () => {
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    const scrollPosition = window.scrollY;
    
    // Header scroll effect
    if (scrollPosition > heroBottom - 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Scroll progress indicator
    if (scrollProgress) {
      const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollPosition / windowHeight) * 100;
      scrollProgress.style.width = `${Math.min(scrolled, 100)}%`;
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Check initial state
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  renderProjects();
  renderSkills();
  renderServices();
  renderSocialLinks();
  initCanvasBackground();
  initServiceModal();
  initHeaderScroll();
  setCurrentYear();
  // Render header and footer for project pages
  renderHeader();
  renderFooter();
  // Initialize scroll animations after all content is rendered
  // Use setTimeout to ensure DOM is fully updated
  setTimeout(() => {
    initScrollAnimations();
  }, 100);
});

