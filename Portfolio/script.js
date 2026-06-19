// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize Lucide Icons
  lucide.createIcons();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('open')) {
      icon.setAttribute('data-lucide', 'x');
    } else {
      icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
  });

  // Close mobile menu when a link is clicked
  const navLinksList = navLinks.querySelectorAll('a');
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      icon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // Typing Text Animation
  const typedTextSpan = document.getElementById('typed-text');
  const textArray = ["creative web designs.", "responsive interfaces.", "interactive layouts.", "high-performance web apps."];
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000;
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, typingSpeed + 500);
    }
  }

  if (typedTextSpan) {
    setTimeout(type, 1000);
  }

  // Active Link on Scroll
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // Projects Dataset
  const projects = [
    {
      title: "Restaurant Platform",
      category: "startup",
      desc: "A full-featured restaurant management and ordering website. Simplifies menu booking, order placement, table reservation, and receipt tracking for culinary businesses.",
      tags: ["HTML", "Bootstrap", "JavaScript", "SQL"],
      live: "https://github.com/RaidaZannat/RestaurantProject",
      code: "https://github.com/RaidaZannat/RestaurantProject",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Premium Web Showcase",
      category: "oss",
      desc: "A beautiful design suite featuring interactive layouts, customized styles, responsive layouts, and modern front-end components.",
      tags: ["HTML", "Tailwind CSS", "JavaScript"],
      live: "https://github.com/RaidaZannat/WebProject",
      code: "https://github.com/RaidaZannat/WebProject",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80"
    }
  ];

  // Render Project Cards
  const projectsGrid = document.getElementById('projects-grid');
  
  function renderProjects(filterValue = 'all') {
    projectsGrid.innerHTML = '';
    
    const filteredProjects = projects.filter(project => {
      return filterValue === 'all' || project.category === filterValue;
    });

    filteredProjects.forEach(project => {
      const card = document.createElement('div');
      card.className = `project-card glass-panel reveal active`;
      card.setAttribute('data-category', project.category);
      
      card.innerHTML = `
        <div class="project-image-box">
          <img src="${project.image}" alt="${project.title}" class="project-img">
          <span class="project-tag">${project.category.toUpperCase()}</span>
        </div>
        <div class="project-info">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.desc}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="p-tag">${tag}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-link live">
              Live Demo <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
            </a>
            <a href="${project.code}" target="_blank" rel="noopener noreferrer" class="project-link code">
              Source Code <i data-lucide="github" style="width: 14px; height: 14px;"></i>
            </a>
          </div>
        </div>
      `;
      
      projectsGrid.appendChild(card);
    });
    
    // Refresh Icons on injected elements
    lucide.createIcons();
  }

  // Filter Buttons Handler
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      renderProjects(filterValue);
    });
  });

  // Initial render
  renderProjects();



  // Resume Download Simulation/Window Print
  const resumeBtnNav = document.getElementById('resume-btn-nav');
  const handleResumeClick = (e) => {
    e.preventDefault();
    // Open print view styled cleanly for printer layout, or download mock
    window.print();
  };

  if (resumeBtnNav) {
    resumeBtnNav.addEventListener('click', handleResumeClick);
  }

  // Contact Form Submission Handler
  const contactForm = document.getElementById('contact-form');
  const alertSuccess = document.getElementById('alert-success');
  const alertError = document.getElementById('alert-error');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear alerts
      alertSuccess.style.display = 'none';
      alertError.style.display = 'none';
      
      // Show loading state
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="animate-spin" style="width: 18px; height: 18px; animation: spin 1.5s linear infinite;"></i> Routing...`;
      lucide.createIcons();
      
      // Simulate API submit delay
      setTimeout(() => {
        const emailVal = document.getElementById('email').value;
        
        // Random validation/success state for simulation
        if (emailVal.includes('@')) {
          alertSuccess.style.display = 'block';
          contactForm.reset();
        } else {
          alertError.style.display = 'block';
        }
        
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        lucide.createIcons();
      }, 1500);
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
});

// CSS spin animation helper injected style if not present
const styleHelper = document.createElement('style');
styleHelper.innerHTML = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
`;
document.head.appendChild(styleHelper);
