/* =========================================
   DC DEV — Interactive Scripts & Animations
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Set Current Year in Footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================
  // 1. Preloader
  // =========================================
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add("hidden");
    }, 450);
  });

  // Fallback in case load event already fired
  setTimeout(() => {
    if (preloader) preloader.classList.add("hidden");
  }, 1200);

  // =========================================
  // 2. Typing Text Animation
  // =========================================
  const typingEl = document.getElementById("typing-text");
  const roles = [
    "Web Developer",
    "Discord Bot Developer",
    "Digital Creator"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 350;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // =========================================
  // 3. Navbar Scroll & Mobile Menu
  // =========================================
  const navbar = document.getElementById("navbar");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Active section highlight
    let currentSection = "";
    document.querySelectorAll("section[id]").forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }, { passive: true });

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // =========================================
  // 4. Scroll Reveal Observer
  // =========================================
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // =========================================
  // 5. Desktop Custom Cursor & Magnetic Buttons
  // =========================================
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (isFinePointer) {
    const cursorDot = document.getElementById("cursor-dot");
    const cursorOutline = document.getElementById("cursor-outline");

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    }, { passive: true });

    function animateCursor() {
      outlineX += (mouseX - outlineX) * 0.16;
      outlineY += (mouseY - outlineY) * 0.16;
      if (cursorOutline) {
        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;
      }
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover scale effect on interactive elements
    const hoverTargets = document.querySelectorAll("a, button, input, select, textarea, .glass-card");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });

    // Magnetic Button Effect
    const magneticEls = document.querySelectorAll(".magnetic");
    magneticEls.forEach((el) => {
      const strength = Number(el.dataset.strength) || 20;
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate(0px, 0px)";
      });
    });
  }

  // =========================================
  // 6. Lightweight Particle Canvas (Optimized for Low-End Mobile)
  // =========================================
  const canvas = document.getElementById("particle-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let width, height, particles;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 22 : 48; // Lightweight count for smooth Android performance

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.size = Math.random() * 1.8 + 0.8;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96, 165, 250, 0.55)";
        ctx.fill();
      }
    }

    function initParticles() {
      resizeCanvas();
      particles = Array.from({ length: particleCount }, () => new Particle());
    }

    function renderParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(139, 92, 246, ${0.14 * (1 - dist / 120)})`;
              ctx.lineWidth = 0.7;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      }
      requestAnimationFrame(renderParticles);
    }

    initParticles();
    renderParticles();
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  // =========================================
  // 7. Toast Helper & Interactive Actions
  // =========================================
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3400);
  }

  // Copy Discord Username
  function copyDiscord() {
    navigator.clipboard.writeText("dhrubo.prime").then(() => {
      showToast("Discord username 'dhrubo.prime' copied to clipboard!");
    }).catch(() => {
      showToast("Discord: dhrubo.prime");
    });
  }

  const copyDiscordBtn = document.getElementById("copy-discord-btn");
  const discordConnectBtn = document.getElementById("discord-connect-btn");
  if (copyDiscordBtn) copyDiscordBtn.addEventListener("click", copyDiscord);
  if (discordConnectBtn) discordConnectBtn.addEventListener("click", copyDiscord);

  // Project Placeholder Buttons (Pre-fills contact form smoothly)
  document.querySelectorAll(".project-link-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = btn.dataset.project;
      const type = btn.dataset.type;
      const messageInput = document.getElementById("message");
      if (messageInput) {
        messageInput.value = `Hi Dhrubo! I'd love to check out the ${type} for ${project}.`;
      }
      showToast(`${type} link for ${project} can be requested below!`);
    });
  });

  // Social Placeholder Buttons
  document.querySelectorAll(".placeholder-social").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const platform = btn.dataset.platform;
      showToast(`${platform} profile link placeholder — add your URL in index.html.`);
    });
  });

  // Contact Form Submission Handler
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      showToast(`Thanks ${name}! Your message is ready — feel free to also DM dhrubo.prime on Discord.`);
      contactForm.reset();
    });
  }
});
