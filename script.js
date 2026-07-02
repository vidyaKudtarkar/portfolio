document.addEventListener('DOMContentLoaded', () => {
  initializeTheme();
  initializeNav();
  renderProjects();
  initializeReveal();
  initializeModal();
  initializeTyping();
  initializeScrollProgress();
  initializeScrollSpy();
  initializeTilt();
  initializeCopyEmail();
  setYear();
});

function initializeTheme() {
  const root = document.documentElement;
  const toggleButton = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || (prefersDark ? 'dark' : 'light');
  setTheme(initial);

  toggleButton?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = theme === 'dark' ? '🌙' : '🌞';
    const el = document.querySelector('#theme-toggle .icon');
    if (el) el.textContent = icon;
  }
}

function initializeNav() {
  const nav = document.getElementById('primary-navigation');
  const toggle = document.getElementById('nav-toggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.setAttribute('data-open', String(!expanded));
  });

  // Close nav on link click (mobile)
  nav.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.setAttribute('data-open', 'false');
    }
  });
}

function renderProjects() {
  const projects = [
    {
      title: 'Leaderboard & Promotional UI Components',
      description:
        'Developed a high-performance leaderboard application for a gaming campaign that displayed real-time player rankings, scores, and rewards. The application handled large datasets while providing a smooth and responsive user experience.',
      tech: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'REST APIs', 'Git']
    },
    {
      title: 'Static Zone Automation & CSV-driven UI',
      description:
        'Automated PSD-to-HTML conversion flow and CSV-driven population to reduce manual turnaround time.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'REST APIs']
    },
    {
      title: 'Learn & Earn Quiz Platform',
      description:
        'A web-based quiz platform that allows users to participate in interactive quizzes, earn rewards, and track their progress. The application was designed to provide a fast, engaging, and mobile-friendly experience.',
      tech: ['JavaScript', 'LocalStorage', 'Accessibility']
    },
    {
      title: 'PSD to HTML: Responsive Landing Pages',
      description:
        'Pixel-perfect, responsive pages from PSD using HTML5, CSS3, Bootstrap, Sass/Less.',
      tech: ['HTML5', 'CSS3', 'Bootstrap', 'Sass/Less']
    },
    {
      title: 'PSD-to-HTML Automation Portal',
      description:
        'An internal automation tool designed to reduce the manual effort involved in converting PSD design files into HTML templates. The application simplified repetitive development tasks and improved consistency across generated layouts.',
      tech: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Python Integration', 'REST APIs']
    },

    {
      title: 'Player Scoreboard Dashboard (Full-Stack CRUD Application)',
      description:
        'Player Scoreboard Dashboard is a full-stack web application that enables users to manage player records through complete CRUD (Create, Read, Update, Delete) operations. The application provides a clean, responsive interface for tracking player scores, rankings, and statistics while demonstrating modern full-stack development practices.',
      tech: ['React', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'Context API', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'Git', 'GitHub', 'REST APIs']
    },
  ];

  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = '';
  projects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-tilt', 'true');
    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <ul class="chip-list" aria-label="Technologies">
        ${project.tech.map((t) => `<li>${t}</li>`).join('')}
      </ul>
    `;
    grid.appendChild(card);
  });
}

function initializeReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initializeModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!(modal instanceof HTMLDialogElement) || !closeBtn) return;

  closeBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    const isInDialog = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!isInDialog) modal.close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.open) modal.close();
  });
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  if (!(modal instanceof HTMLDialogElement)) return;
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (title) title.textContent = project.title;
  if (body) body.innerHTML = `<p>${project.description}</p>`;

  modal.showModal();
}

function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initializeTyping() {
  const el = document.getElementById('typing');
  if (!el) return;
  const phrases = ['accessible UIs', 'responsive layouts', 'reusable components', 'fast frontends'];
  let idx = 0;
  let letter = 0;
  let deleting = false;

  function tick() {
    const word = phrases[idx];
    letter += deleting ? -1 : 1;
    el.textContent = word.slice(0, letter);
    if (!deleting && letter === word.length) {
      deleting = true;
      setTimeout(tick, 1000);
      return;
    }
    if (deleting && letter === 0) {
      deleting = false;
      idx = (idx + 1) % phrases.length;
    }
    const delay = deleting ? 45 : 90;
    setTimeout(tick, delay);
  }
  tick();
}

function initializeScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initializeScrollSpy() {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  if (!links.length) return;
  const sectionById = new Map(
    links
      .filter((a) => a.hash)
      .map((a) => [a.hash, document.querySelector(a.hash)])
      .filter(([, el]) => el)
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = '#' + entry.target.id;
        const link = links.find((l) => l.hash === id);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0.01 }
  );
  sectionById.forEach((el) => observer.observe(el));
}

function initializeTilt() {
  const cards = document.querySelectorAll('.project-card[data-tilt="true"]');
  const maxTilt = 8; // degrees
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const percentX = (e.clientX - rect.left) / rect.width;
      const percentY = (e.clientY - rect.top) / rect.height;
      const tiltX = (0.5 - percentY) * maxTilt;
      const tiltY = (percentX - 0.5) * maxTilt;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initializeCopyEmail() {
  const btn = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const email = btn.getAttribute('data-email') || '';
    try {
      await navigator.clipboard.writeText(email);
      if (status) status.textContent = 'Copied!';
      setTimeout(() => status && (status.textContent = ''), 1500);
    } catch (e) {
      if (status) status.textContent = 'Copy failed';
      setTimeout(() => status && (status.textContent = ''), 1500);
    }
  });
}

