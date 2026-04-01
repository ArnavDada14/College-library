/*
  ╔══════════════════════════════════════════════════════════════════╗
  ║   FRCRCE Library — app.js                                           ║
  ║   Complete Application Logic                                     ║
  ║                                                                  ║
  ║   Sections:                                                      ║
  ║   1.  Mock Book Data (24 books)                                  ║
  ║   2.  localStorage Helpers                                       ║
  ║   3.  State & Init                                               ║
  ║   4.  Login / Auth                                               ║
  ║   5.  Navigation & Page Transitions                              ║
  ║   6.  Dashboard & Book Rendering                                 ║
  ║   7.  Search                                                     ║
  ║   8.  Category Filter & Sort                                     ║
  ║   9.  Book Detail Modal                                          ║
  ║   10. Cart Logic                                                 ║
  ║   11. Issued Books Logic                                         ║
  ║   12. Profile Page                                               ║
  ║   13. Receipt Generation                                         ║
  ║   14. Toast Notifications                                        ║
  ║   15. Theme Toggle                                               ║
  ║   16. Particles Canvas                                           ║
  ║   17. Misc Utilities                                             ║
  ╚══════════════════════════════════════════════════════════════════╝
*/

'use strict';

/* ═══════════════════════════════════════════════════════
   1. MOCK BOOK DATA — 24 books across 4 categories
   ═══════════════════════════════════════════════════════ */
const BOOKS = [
  /* ── Computer Science ── */
  {
    id: 'b001', title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson, Rivest & Stein', publisher: 'MIT Press',
    year: 2022, edition: '4th Edition', isbn: '978-0-262-04630-5',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 8, availableCopies: 5,
    color: 'linear-gradient(135deg, #C0032C 0%, #8B0020 100%)',
    icon: 'fa-diagram-project',
    description: 'The definitive reference for algorithms — covering sorting, searching, dynamic programming, graph algorithms, and NP-completeness with rigorous mathematical analysis.',
    featured: true, ebook: 'https://www.cs.princeton.edu/~wayne/kleinberg-tardos/'
  },
  {
    id: 'b002', title: 'Operating System Concepts',
    author: 'Abraham Silberschatz & Peter Galvin', publisher: 'Wiley',
    year: 2021, edition: '10th Edition', isbn: '978-1-119-45013-3',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 6, availableCopies: 2,
    color: 'linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)',
    icon: 'fa-gears',
    description: 'Comprehensive coverage of OS principles including process management, memory management, storage, file systems, I/O systems, protection, security, and distributed systems.',
    featured: true, ebook: 'https://www.os-book.com/'
  },
  {
    id: 'b003', title: 'Database Management Systems',
    author: 'Ramakrishnan & Gehrke', publisher: 'McGraw-Hill',
    year: 2020, edition: '3rd Edition', isbn: '978-0-07-246563-1',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 5, availableCopies: 0,
    color: 'linear-gradient(135deg, #047857 0%, #065F46 100%)',
    icon: 'fa-database',
    description: 'A thorough introduction to database systems covering relational model, SQL, query optimization, transactions, concurrency control, and modern NoSQL systems.',
    featured: false, ebook: 'https://www.db-book.com/'
  },
  {
    id: 'b004', title: 'Computer Networks',
    author: 'Andrew S. Tanenbaum', publisher: 'Pearson',
    year: 2021, edition: '6th Edition', isbn: '978-0-13-212695-3',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 7, availableCopies: 4,
    color: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
    icon: 'fa-network-wired',
    description: 'Comprehensive text on computer networking from physical layer through application layer protocols including HTTP, DNS, SMTP, TCP/IP, and network security.',
    featured: false, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b005', title: 'Design and Analysis of Algorithms',
    author: 'Anany Levitin', publisher: 'Pearson',
    year: 2019, edition: '3rd Edition', isbn: '978-0-13-231681-1',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 4, availableCopies: 3,
    color: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)',
    icon: 'fa-code-branch',
    description: 'Covers brute force, decrease-and-conquer, divide-and-conquer, transform-and-conquer, space-time tradeoffs, dynamic programming, greedy techniques, and NP-completeness.',
    featured: true, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b006', title: 'Compiler Design',
    author: 'Alfred V. Aho, Monica S. Lam', publisher: 'Pearson',
    year: 2006, edition: '2nd Edition', isbn: '978-0-321-48681-3',
    genre: 'Computer Science', category: 'cs',
    totalCopies: 3, availableCopies: 2,
    color: 'linear-gradient(135deg, #0F766E 0%, #0D4F4A 100%)',
    icon: 'fa-terminal',
    description: 'The "Dragon Book" — the canonical text on compiler construction covering lexical analysis, parsing, semantic analysis, intermediate code generation, optimization, and code generation.',
    featured: false, ebook: 'https://suif.stanford.edu/dragonbook/'
  },

  /* ── Electronics ── */
  {
    id: 'b007', title: 'Signals and Systems',
    author: 'Alan V. Oppenheim & Alan S. Willsky', publisher: 'Pearson',
    year: 2020, edition: '2nd Edition', isbn: '978-0-13-651175-6',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 6, availableCopies: 3,
    color: 'linear-gradient(135deg, #BE185D 0%, #9D174D 100%)',
    icon: 'fa-wave-square',
    description: 'A thorough, rigorous introduction to continuous-time and discrete-time signals and systems, Fourier analysis, Laplace transforms, Z-transforms, and sampling theory.',
    featured: true, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b008', title: 'VLSI Design',
    author: 'Neil H.E. Weste & David Money Harris', publisher: 'Pearson',
    year: 2021, edition: '4th Edition', isbn: '978-0-321-54774-3',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 4, availableCopies: 1,
    color: 'linear-gradient(135deg, #155E75 0%, #0E4059 100%)',
    icon: 'fa-microchip',
    description: 'Covers MOS transistor theory, CMOS logic design, sequential logic, interconnect, datapaths, memory arrays, chip I/O, and low power design for modern VLSI systems.',
    featured: false, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b009', title: 'Microprocessor Architecture',
    author: 'Barry B. Brey', publisher: 'Pearson',
    year: 2019, edition: '8th Edition', isbn: '978-0-13-273569-1',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 5, availableCopies: 5,
    color: 'linear-gradient(135deg, #6D28D9 0%, #4C1D95 100%)',
    icon: 'fa-cpu',
    description: 'Comprehensive guide to Intel microprocessors covering assembly language, memory interfacing, I/O interfacing, DMA, interrupts, bus architecture, and embedded system design.',
    featured: true, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b010', title: 'Analog Electronics',
    author: 'Donald A. Neamen', publisher: 'McGraw-Hill',
    year: 2018, edition: '4th Edition', isbn: '978-0-07-252362-5',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 6, availableCopies: 0,
    color: 'linear-gradient(135deg, #B45309 0%, #92400E 100%)',
    icon: 'fa-bolt',
    description: 'Covers semiconductor physics, BJT and MOSFET characteristics, biasing, small-signal models, multi-stage amplifiers, feedback, frequency response, and op-amp applications.',
    featured: false, ebook: 'https://www.mhprofessional.com/'
  },
  {
    id: 'b011', title: 'Digital Electronics & Logic Design',
    author: 'Morris Mano & Michael Ciletti', publisher: 'Pearson',
    year: 2020, edition: '5th Edition', isbn: '978-0-13-277420-1',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 8, availableCopies: 6,
    color: 'linear-gradient(135deg, #065F46 0%, #064E3B 100%)',
    icon: 'fa-toggle-on',
    description: 'Covers Boolean algebra, logic gates, combinational and sequential circuits, registers, counters, memory, PLDs, HDL-based design with VHDL and Verilog.',
    featured: false, ebook: 'https://www.pearsonhighered.com/'
  },
  {
    id: 'b012', title: 'Electromagnetic Field Theory',
    author: 'W.H. Hayt & J.A. Buck', publisher: 'McGraw-Hill',
    year: 2019, edition: '8th Edition', isbn: '978-0-07-338066-7',
    genre: 'Electronics', category: 'electronics',
    totalCopies: 4, availableCopies: 2,
    color: 'linear-gradient(135deg, #1E3A8A 0%, #1E2D6B 100%)',
    icon: 'fa-satellite',
    description: 'Comprehensive treatment of electric and magnetic fields, Maxwell\'s equations, transmission lines, waveguides, antennas, and electromagnetic wave propagation.',
    featured: false, ebook: 'https://www.mhprofessional.com/'
  },

  /* ── Mathematics ── */
  {
    id: 'b013', title: 'Discrete Mathematics & Its Applications',
    author: 'Kenneth H. Rosen', publisher: 'McGraw-Hill',
    year: 2022, edition: '8th Edition', isbn: '978-1-259-67651-2',
    genre: 'Mathematics', category: 'mathematics',
    totalCopies: 9, availableCopies: 7,
    color: 'linear-gradient(135deg, #C0032C 0%, #7B001E 100%)',
    icon: 'fa-infinity',
    description: 'The standard text for discrete maths covering logic, sets, relations, functions, algorithms, number theory, induction, counting, probability, graphs, trees, and Boolean algebra.',
    featured: true, ebook: 'https://www.mhprofessional.com/'
  },
  {
    id: 'b014', title: 'Linear Algebra and Its Applications',
    author: 'Gilbert Strang', publisher: 'Wellesley-Cambridge Press',
    year: 2021, edition: '5th Edition', isbn: '978-0-980-23270-0',
    genre: 'Mathematics', category: 'mathematics',
    totalCopies: 7, availableCopies: 4,
    color: 'linear-gradient(135deg, #0E7490 0%, #0C4A6E 100%)',
    icon: 'fa-table-cells',
    description: 'Gilbert Strang\'s celebrated introduction to linear algebra covering vectors, matrix operations, vector spaces, eigenvalues, singular value decomposition, and applications in ML.',
    featured: false, ebook: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/'
  },
  {
    id: 'b015', title: 'Probability & Statistics for Engineering',
    author: 'Jay L. Devore', publisher: 'Cengage',
    year: 2020, edition: '9th Edition', isbn: '978-1-305-25180-9',
    genre: 'Mathematics', category: 'mathematics',
    totalCopies: 5, availableCopies: 3,
    color: 'linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)',
    icon: 'fa-chart-bar',
    description: 'Covers probability theory, random variables, distributions, joint distributions, estimation, hypothesis testing, regression analysis, and ANOVA with engineering applications.',
    featured: false, ebook: 'https://www.cengage.com/'
  },
  {
    id: 'b016', title: 'Advanced Engineering Mathematics',
    author: 'Erwin Kreyszig', publisher: 'Wiley',
    year: 2019, edition: '10th Edition', isbn: '978-0-470-91361-1',
    genre: 'Mathematics', category: 'mathematics',
    totalCopies: 6, availableCopies: 2,
    color: 'linear-gradient(135deg, #065F46 0%, #022C22 100%)',
    icon: 'fa-square-root-variable',
    description: 'Comprehensive coverage of ODEs, linear algebra, Fourier analysis, PDEs, complex analysis, numerical methods, optimization, probability, and statistics for engineering students.',
    featured: true, ebook: 'https://www.wiley.com/'
  },
  {
    id: 'b017', title: 'Numerical Methods for Scientists',
    author: 'S.S. Shastry', publisher: 'PHI Learning',
    year: 2018, edition: '3rd Edition', isbn: '978-81-203-4863-5',
    genre: 'Mathematics', category: 'mathematics',
    totalCopies: 4, availableCopies: 4,
    color: 'linear-gradient(135deg, #9D174D 0%, #701A42 100%)',
    icon: 'fa-calculator',
    description: 'Numerical methods including interpolation, numerical differentiation and integration, solution of algebraic equations, ODEs, PDEs, and eigenvalue problems.',
    featured: false, ebook: 'https://www.phindia.com/'
  },

  /* ── General ── */
  {
    id: 'b018', title: 'Technical Communication',
    author: 'Mike Markel & Stuart Selber', publisher: 'Bedford/St. Martin\'s',
    year: 2021, edition: '13th Edition', isbn: '978-1-319-10521-7',
    genre: 'General', category: 'general',
    totalCopies: 10, availableCopies: 8,
    color: 'linear-gradient(135deg, #D4A853 0%, #B8882E 100%)',
    icon: 'fa-comments',
    description: 'Complete guide to technical writing covering document design, reports, proposals, specifications, presentations, and professional communication in engineering and science.',
    featured: true, ebook: 'https://www.macmillanlearning.com/'
  },
  {
    id: 'b019', title: 'Project Management Essentials',
    author: 'Harold Kerzner', publisher: 'Wiley',
    year: 2022, edition: '12th Edition', isbn: '978-1-118-02227-6',
    genre: 'General', category: 'general',
    totalCopies: 5, availableCopies: 3,
    color: 'linear-gradient(135deg, #374151 0%, #1F2937 100%)',
    icon: 'fa-diagram-project',
    description: 'Industry-standard guide covering project lifecycle, scope, schedule, cost, risk management, Agile methodologies, PMP certification prep, and real-world case studies.',
    featured: false, ebook: 'https://www.wiley.com/'
  },
  {
    id: 'b020', title: 'Ethics in Technology',
    author: 'Richard A. Spinello', publisher: 'Jones & Bartlett',
    year: 2020, edition: '5th Edition', isbn: '978-1-284-14849-0',
    genre: 'General', category: 'general',
    totalCopies: 4, availableCopies: 4,
    color: 'linear-gradient(135deg, #6B7280 0%, #374151 100%)',
    icon: 'fa-scale-balanced',
    description: 'Explores ethical issues in computing including intellectual property, privacy, security, AI ethics, social media responsibility, the digital divide, and professional codes of conduct.',
    featured: false, ebook: 'https://www.jblearning.com/'
  },
  {
    id: 'b021', title: 'Soft Skills for Engineers',
    author: 'Dr. K. Alex', publisher: 'PHI Learning',
    year: 2019, edition: '2nd Edition', isbn: '978-81-203-4957-1',
    genre: 'General', category: 'general',
    totalCopies: 8, availableCopies: 6,
    color: 'linear-gradient(135deg, #78350F 0%, #4B1C07 100%)',
    icon: 'fa-people-group',
    description: 'Covers verbal and non-verbal communication, group discussions, interviews, presentations, leadership, teamwork, time management, and career development for engineering graduates.',
    featured: false, ebook: 'https://www.phindia.com/'
  },

  /* ── Reference ── */
  {
    id: 'b022', title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt', publisher: 'Addison-Wesley',
    year: 2019, edition: '20th Anniversary', isbn: '978-0-13-595705-9',
    genre: 'Reference', category: 'reference',
    totalCopies: 3, availableCopies: 1,
    color: 'linear-gradient(135deg, #1F2937 0%, #0F172A 100%)',
    icon: 'fa-code',
    description: 'Career-changing guide to software craftsmanship covering DRY principle, orthogonality, tracer bullets, debugging, testing, career development, and working in teams.',
    featured: true, ebook: 'https://pragprog.com/titles/tpp20/'
  },
  {
    id: 'b023', title: 'Clean Code',
    author: 'Robert C. Martin', publisher: 'Prentice Hall',
    year: 2018, edition: '1st Edition', isbn: '978-0-13-235088-4',
    genre: 'Reference', category: 'reference',
    totalCopies: 4, availableCopies: 2,
    color: 'linear-gradient(135deg, #292524 0%, #1C1917 100%)',
    icon: 'fa-broom',
    description: 'Uncle Bob\'s timeless guide to writing readable, maintainable code — covering naming, functions, comments, formatting, objects, error handling, unit tests, and refactoring.',
    featured: false, ebook: 'https://www.informit.com/'
  },
  {
    id: 'b024', title: 'IEEE Reference Guide',
    author: 'IEEE Editorial Board', publisher: 'IEEE Press',
    year: 2023, edition: 'Annual Edition', isbn: '978-1-501-52437-3',
    genre: 'Reference', category: 'reference',
    totalCopies: 2, availableCopies: 2,
    color: 'linear-gradient(135deg, #164E63 0%, #0E3547 100%)',
    icon: 'fa-bookmark',
    description: 'The complete IEEE editorial style guide for researchers and students covering citations, references, manuscript preparation, figure formatting, and publication standards.',
    featured: false, ebook: 'https://www.ieee.org/'
  }
];

/* ═══════════════════════════════════════════════════════
   2. localStorage HELPERS
   ═══════════════════════════════════════════════════════ */
const LS = {
  get: (key, fallback = null) => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove: (key) => localStorage.removeItem(key)
};

const KEYS = {
  USER: 'ecs_lib_user',
  CART: 'ecs_lib_cart',
  ISSUED: 'ecs_lib_issued',
  WISHLIST: 'ecs_lib_wishlist',
  HISTORY: 'ecs_lib_history',
  PROFILE: 'ecs_lib_profile',
  THEME: 'ecs_lib_theme',
  PASSWORDS: 'ecs_lib_passwords'
};

/* ═══════════════════════════════════════════════════════
   3. STATE & INIT
   ═══════════════════════════════════════════════════════ */
let STATE = {
  user: null,
  cart: [],
  issued: [],
  wishlist: [],
  history: [],
  profile: {},
  passwords: {},
  currentCategory: 'all',
  currentSort: 'default',
  searchQuery: '',
  currentBookId: null,
  currentPage: 'dashboard',
  theme: 'dark'
};

document.addEventListener('DOMContentLoaded', init);

function init() {
  loadTheme();
  initParticles();

  // Ensure app shell is fully hidden (CSS handles display:none, JS adds app-visible)
  const shell = document.getElementById('app-shell');
  shell.classList.remove('app-visible');

  // Login page is position:fixed and always visible by default via CSS
  // No JS needed to show it — just manage the hide animation
  const loginPage = document.getElementById('page-login');
  loginPage.classList.remove('login-hidden');

  // Show hamburger on mobile (CSS media query handles desktop hiding)
  const hamburger = document.getElementById('hamburger');
  if (hamburger) hamburger.classList.remove('hidden');

  // Session restore: if user already logged in, bypass login screen
  const user = LS.get(KEYS.USER);
  if (user) {
    STATE.user = user;
    loadUserState();
    // Skip login animation for session restore — just hide login, show app
    loginPage.classList.add('login-hidden');
    setTimeout(() => {
      loginPage.style.display = 'none';
      shell.classList.add('app-visible');
      updateNavUser();
      renderDashboard();
    }, 50);
  }

  // Close dropdowns/menus when clicking outside
  document.addEventListener('click', handleOutsideClick);
}

function loadUserState() {
  STATE.cart = LS.get(KEYS.CART, []);
  STATE.issued = LS.get(KEYS.ISSUED, []);
  STATE.wishlist = LS.get(KEYS.WISHLIST, []);
  STATE.history = LS.get(KEYS.HISTORY, []);
  STATE.passwords = LS.get(KEYS.PASSWORDS, {});
  STATE.profile = LS.get(KEYS.PROFILE + '_' + STATE.user, {
    name: generateNameFromRoll(STATE.user),
    semester: '5',
    department: 'Electronics & Computer Science'
  });
}

function generateNameFromRoll(roll) {
  // Generate a plausible student name from roll number
  const names = ['Aryan Sharma', 'Priya Patel', 'Rahul Mehta', 'Sneha Singh',
    'Aditya Kumar', 'Neha Gupta', 'Vikram Nair', 'Divya Raj',
    'Rohan Verma', 'Ananya Sood', 'Karan Bajaj', 'Pooja Reddy'];
  const hash = roll.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return names[hash % names.length];
}

/* ═══════════════════════════════════════════════════════
   4. LOGIN / AUTH
   ═══════════════════════════════════════════════════════ */
function handleLogin() {
  const roll = document.getElementById('login-roll').value.trim();
  const pass = document.getElementById('login-pass').value.trim();
  const errEl = document.getElementById('login-error');
  const btnLoader = document.getElementById('btn-loader');
  const btnText = document.querySelector('.btn-text');
  const btnIcon = document.querySelector('.btn-icon');

  if (!roll || !pass) {
    showLoginError('Please enter both Roll Number and Password.');
    return;
  }

  // Show loading
  btnLoader.classList.remove('hidden');
  btnText.style.opacity = '0';
  btnIcon.classList.add('hidden');

  setTimeout(() => {
    // Check custom password if set
    const passwords = LS.get(KEYS.PASSWORDS, {});
    const storedPass = passwords[roll] || roll; // default: password === roll number

    if (pass === storedPass) {
      errEl.classList.add('hidden');
      LS.set(KEYS.USER, roll);
      STATE.user = roll;
      loadUserState();
      animateLoginSuccess();
    } else {
      btnLoader.classList.add('hidden');
      btnText.style.opacity = '1';
      btnIcon.classList.remove('hidden');
      showLoginError('Invalid credentials. Password must match your Roll Number.');
    }
  }, 900);
}

function showLoginError(msg) {
  const errEl = document.getElementById('login-error');
  document.getElementById('login-error-msg').textContent = msg;
  errEl.classList.remove('hidden');
  errEl.style.animation = 'none';
  requestAnimationFrame(() => { errEl.style.animation = ''; });
}

function animateLoginSuccess() {
  const loginPage = document.getElementById('page-login');
  const shell = document.getElementById('app-shell');

  // Add exit animation class to login
  loginPage.classList.add('login-hidden');

  // After animation, fully remove login and reveal app
  setTimeout(() => {
    loginPage.style.display = 'none';
    loginPage.classList.remove('page-active', 'login-hidden');

    // Reveal the app shell
    shell.classList.add('app-visible');
    shell.style.opacity = '0';
    requestAnimationFrame(() => {
      shell.style.transition = 'opacity 0.45s ease';
      shell.style.opacity = '1';
      setTimeout(() => { shell.style.transition = ''; }, 500);
    });

    updateNavUser();
    renderDashboard();
    showToast('success', `Welcome back! 🎓`, `Logged in as ${STATE.user}`);
  }, 480);
}

function showApp() {
  // Kept for compatibility — actual reveal now done in animateLoginSuccess / init
  const shell = document.getElementById('app-shell');
  shell.classList.add('app-visible');
}

function handleLogout() {
  const shell = document.getElementById('app-shell');

  // Fade out the app shell
  shell.style.opacity = '0';
  shell.style.transition = 'opacity 0.35s ease';

  setTimeout(() => {
    // Clear session
    LS.remove(KEYS.USER);
    STATE.user = null;
    STATE.cart = [];
    STATE.issued = [];
    STATE.wishlist = [];
    STATE.history = [];
    STATE.currentPage = 'dashboard';

    // Hide app shell completely
    shell.classList.remove('app-visible');
    shell.style.opacity = '';
    shell.style.transition = '';

    // Reset all page states so dashboard is shown next login
    ['page-dashboard','page-cart','page-profile'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('hidden');
        if (id === 'page-dashboard') el.classList.add('page-active');
        else el.classList.remove('page-active');
      }
    });
    document.getElementById('page-dashboard')?.classList.remove('hidden');
    document.getElementById('page-cart')?.classList.add('hidden');
    document.getElementById('page-profile')?.classList.add('hidden');

    // Show login page with fade-in
    const loginPage = document.getElementById('page-login');
    loginPage.style.display = '';
    loginPage.style.opacity = '0';
    loginPage.classList.add('page-active');
    loginPage.classList.remove('login-hidden');
    requestAnimationFrame(() => {
      loginPage.style.transition = 'opacity 0.4s ease';
      loginPage.style.opacity = '1';
      setTimeout(() => { loginPage.style.transition = ''; }, 450);
    });

    // Reset form
    document.getElementById('login-roll').value = '';
    document.getElementById('login-pass').value = '';
    document.getElementById('login-pass').type = 'password';
    document.getElementById('pass-eye').className = 'fas fa-eye';
    document.getElementById('login-error').classList.add('hidden');
    document.getElementById('btn-loader').classList.add('hidden');
    document.querySelector('.btn-text').style.opacity = '1';
    document.querySelector('.btn-icon').classList.remove('hidden');
    document.getElementById('user-menu').classList.add('hidden');
  }, 380);
}

function togglePassword() {
  const input = document.getElementById('login-pass');
  const icon = document.getElementById('pass-eye');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// Allow Enter key to login
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const loginPage = document.getElementById('page-login');
    if (!loginPage.classList.contains('hidden') && loginPage.style.display !== 'none') {
      handleLogin();
    }
  }
});

/* ═══════════════════════════════════════════════════════
   5. NAVIGATION & PAGE TRANSITIONS
   ═══════════════════════════════════════════════════════ */
function navigateTo(page) {
  if (STATE.currentPage === page) return;

  const pages = ['dashboard', 'cart', 'profile'];
  const appPages = {
    dashboard: 'page-dashboard',
    cart: 'page-cart',
    profile: 'page-profile'
  };

  // Hide current page
  const currentEl = document.getElementById(appPages[STATE.currentPage]);
  if (currentEl) {
    currentEl.style.opacity = '0';
    currentEl.style.transform = 'translateY(-8px)';
    currentEl.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => {
      currentEl.classList.add('hidden');
      currentEl.style.opacity = '';
      currentEl.style.transform = '';
      currentEl.style.transition = '';
    }, 250);
  }

  // Show new page
  setTimeout(() => {
    pages.forEach(p => {
      const el = document.getElementById(appPages[p]);
      if (el) el.classList.add('hidden');
    });

    const newEl = document.getElementById(appPages[page]);
    if (newEl) {
      newEl.classList.remove('hidden');
      newEl.style.opacity = '0';
      newEl.style.transform = 'translateY(10px)';
      requestAnimationFrame(() => {
        newEl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        newEl.style.opacity = '1';
        newEl.style.transform = 'translateY(0)';
        setTimeout(() => {
          newEl.style.transition = '';
        }, 350);
      });
    }

    STATE.currentPage = page;

    if (page === 'cart') renderCartPage();
    if (page === 'profile') renderProfilePage();
    if (page === 'dashboard') updateHeroStats();

    // Close mobile menu
    document.getElementById('mobile-menu').classList.add('hidden');
  }, 260);
}

/* ═══════════════════════════════════════════════════════
   6. DASHBOARD & BOOK RENDERING
   ═══════════════════════════════════════════════════════ */
function renderDashboard() {
  updateHeroGreeting();
  updateHeroStats();
  renderFeaturedBooks();
  renderBooksGrid(BOOKS);
}

function updateNavUser() {
  const initials = getInitials(STATE.user);
  document.getElementById('user-avatar').textContent = initials;
  document.getElementById('user-menu-avatar').textContent = initials;
  document.getElementById('user-menu-roll').textContent = STATE.user;
  document.getElementById('hero-roll').textContent = STATE.user;
}

function getInitials(roll) {
  if (!roll) return 'EL';
  return roll.substring(0, 2).toUpperCase();
}

function updateHeroGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good Morning,';
  if (hour >= 12 && hour < 17) greeting = 'Good Afternoon,';
  else if (hour >= 17) greeting = 'Good Evening,';
  document.getElementById('hero-greeting').textContent = greeting;
}

function updateHeroStats() {
  const issued = STATE.issued.length;
  const wishlist = STATE.wishlist.length;
  const statIssued = document.getElementById('stat-issued');
  const statWish = document.getElementById('stat-wishlist');
  if (statIssued) statIssued.textContent = issued;
  if (statWish) statWish.textContent = wishlist;
  updateCartBadge();
}

function updateCartBadge() {
  const count = STATE.cart.length;
  const badge = document.getElementById('cart-badge');
  const tabBadge = document.getElementById('tab-cart-count');
  const issuedBadge = document.getElementById('tab-issued-count');

  if (badge) {
    badge.textContent = count;
    count > 0 ? badge.classList.remove('hidden') : badge.classList.add('hidden');
  }
  if (tabBadge) tabBadge.textContent = count;
  if (issuedBadge) issuedBadge.textContent = STATE.issued.length;
}

/* Book cover color picker */
function getBookCover(book) {
  return book.color;
}

/* Availability badge */
function availBadge(book) {
  if (book.availableCopies === 0) return `<span class="bc-badge badge-issued">Issued Out</span>`;
  if (book.availableCopies <= 2) return `<span class="bc-badge badge-limited">${book.availableCopies} Left</span>`;
  return `<span class="bc-badge badge-available">Available</span>`;
}
function featAvailBadge(book) {
  if (book.availableCopies === 0) return `<span class="fc-badge badge-issued">Unavailable</span>`;
  if (book.availableCopies <= 2) return `<span class="fc-badge badge-limited">${book.availableCopies} Left</span>`;
  return `<span class="fc-badge badge-available">Available</span>`;
}

/* Check if book is in cart */
function isInCart(id) { return STATE.cart.some(b => b.id === id); }
function isIssued(id) { return STATE.issued.some(b => b.id === id); }

function renderFeaturedBooks() {
  const container = document.getElementById('featured-books');
  const featured = BOOKS.filter(b => b.featured);

  container.innerHTML = featured.map((book, i) => `
    <div class="featured-card" style="animation-delay:${i * 0.08}s" onclick="openBookModal('${book.id}')">
      <div class="fc-cover" style="background:${getBookCover(book)}">
        <i class="fas ${book.icon}" style="position:relative;z-index:1;font-size:32px;"></i>
        ${featAvailBadge(book)}
      </div>
      <div class="fc-body">
        <div class="fc-genre">${book.genre}</div>
        <div class="fc-title">${book.title}</div>
        <div class="fc-author">${book.author.split('&')[0].trim()}</div>
        <div class="fc-actions">
          ${isInCart(book.id) || isIssued(book.id)
            ? `<button class="btn-sm btn-ghost" onclick="event.stopPropagation(); openBookModal('${book.id}')"><i class="fas fa-eye"></i> View</button>`
            : `<button class="btn-sm btn-red" onclick="event.stopPropagation(); addToCart('${book.id}')"><i class="fas fa-cart-plus"></i> Add</button>`
          }
          <button class="btn-sm btn-ghost" onclick="event.stopPropagation(); openEbookById('${book.id}')"><i class="fas fa-book-open"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderBooksGrid(books) {
  const container = document.getElementById('books-grid');
  const countEl = document.getElementById('books-section-count');
  const titleEl = document.getElementById('books-section-title');

  if (countEl) countEl.textContent = `${books.length} book${books.length !== 1 ? 's' : ''} found`;

  if (books.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <i class="fas fa-book-open"></i>
        <p>No books found matching your search.</p>
      </div>`;
    return;
  }

  container.innerHTML = books.map((book, i) => `
    <div class="book-card" style="animation-delay:${Math.min(i * 0.06, 0.5)}s" onclick="openBookModal('${book.id}')">
      <div class="bc-cover" style="background:${getBookCover(book)}">
        <i class="fas ${book.icon}" style="position:relative;z-index:1;font-size:36px;"></i>
        ${availBadge(book)}
      </div>
      <div class="bc-body">
        <div class="bc-genre">${book.genre}</div>
        <div class="bc-title">${book.title}</div>
        <div class="bc-author"><i class="fas fa-user-pen" style="font-size:10px;color:var(--red-light);"></i> ${book.author.split('&')[0].trim()}</div>
        <div class="bc-isbn"><i class="fas fa-barcode" style="font-size:10px;"></i> ${book.isbn}</div>
        <div class="bc-actions">
          ${isIssued(book.id)
            ? `<button class="btn-sm btn-ghost" onclick="event.stopPropagation()"><i class="fas fa-check"></i> Issued</button>`
            : isInCart(book.id)
              ? `<button class="btn-sm btn-ghost" onclick="event.stopPropagation(); navigateTo('cart')"><i class="fas fa-shopping-cart"></i> In Cart</button>`
              : `<button class="btn-sm btn-red" onclick="event.stopPropagation(); addToCart('${book.id}')"><i class="fas fa-cart-plus"></i> Add to Cart</button>`
          }
          <button class="btn-sm btn-ghost" onclick="event.stopPropagation(); openEbookById('${book.id}')"><i class="fas fa-book-open"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════
   7. SEARCH
   ═══════════════════════════════════════════════════════ */
function handleSearch(query) {
  STATE.searchQuery = query.trim().toLowerCase();
  const clearBtn = document.getElementById('search-clear');
  const dropdown = document.getElementById('search-dropdown');

  if (clearBtn) {
    query ? clearBtn.classList.remove('hidden') : clearBtn.classList.add('hidden');
  }

  if (!STATE.searchQuery) {
    if (dropdown) dropdown.classList.add('hidden');
    applyFilters();
    return;
  }

  const results = BOOKS.filter(b =>
    b.title.toLowerCase().includes(STATE.searchQuery) ||
    b.author.toLowerCase().includes(STATE.searchQuery) ||
    b.genre.toLowerCase().includes(STATE.searchQuery) ||
    b.category.toLowerCase().includes(STATE.searchQuery) ||
    b.isbn.includes(STATE.searchQuery)
  ).slice(0, 6);

  // Show dropdown on navbar search
  if (dropdown) {
    if (results.length > 0) {
      dropdown.classList.remove('hidden');
      dropdown.innerHTML = results.map(b => `
        <div class="search-result-item" onclick="openBookModal('${b.id}'); clearSearch()">
          <div class="sri-cover" style="background:${getBookCover(b)}">
            <i class="fas ${b.icon}"></i>
          </div>
          <div class="sri-info">
            <div class="sri-title">${highlight(b.title, STATE.searchQuery)}</div>
            <div class="sri-author">${b.author.split('&')[0].trim()}</div>
          </div>
          <span class="sri-genre">${b.genre}</span>
        </div>
      `).join('');
    } else {
      dropdown.classList.remove('hidden');
      dropdown.innerHTML = `<div class="search-result-item" style="justify-content:center;color:var(--text-muted)">No results found</div>`;
    }
  }

  applyFilters();
}

function highlight(text, query) {
  if (!query) return text;
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, `<mark style="background:var(--red-glow);color:var(--red-light);border-radius:2px;padding:0 2px;">$1</mark>`);
}

function clearSearch() {
  const inp = document.getElementById('global-search');
  if (inp) inp.value = '';
  const mobileInp = document.querySelector('.mobile-search input');
  if (mobileInp) mobileInp.value = '';
  STATE.searchQuery = '';
  document.getElementById('search-clear')?.classList.add('hidden');
  document.getElementById('search-dropdown')?.classList.add('hidden');
  applyFilters();
}

/* ═══════════════════════════════════════════════════════
   8. CATEGORY FILTER & SORT
   ═══════════════════════════════════════════════════════ */
function filterCategory(cat, btn) {
  STATE.currentCategory = cat;

  // Update active chip
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip-active'));
  if (btn) btn.classList.add('chip-active');

  applyFilters();
}

function sortBooks(sortVal) {
  STATE.currentSort = sortVal;
  applyFilters();
}

function applyFilters() {
  let books = [...BOOKS];

  // Category filter
  if (STATE.currentCategory !== 'all') {
    books = books.filter(b => b.category === STATE.currentCategory);
  }

  // Search filter
  if (STATE.searchQuery) {
    books = books.filter(b =>
      b.title.toLowerCase().includes(STATE.searchQuery) ||
      b.author.toLowerCase().includes(STATE.searchQuery) ||
      b.genre.toLowerCase().includes(STATE.searchQuery) ||
      b.isbn.includes(STATE.searchQuery)
    );
  }

  // Sort
  switch (STATE.currentSort) {
    case 'title':
      books.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'author':
      books.sort((a, b) => a.author.localeCompare(b.author));
      break;
    case 'available':
      books.sort((a, b) => b.availableCopies - a.availableCopies);
      break;
  }

  // Update title
  const titleEl = document.getElementById('books-section-title');
  if (titleEl) {
    titleEl.textContent = STATE.currentCategory === 'all' ? 'All Books'
      : STATE.currentCategory === 'cs' ? 'Computer Science'
      : STATE.currentCategory === 'electronics' ? 'Electronics'
      : STATE.currentCategory === 'mathematics' ? 'Mathematics'
      : STATE.currentCategory === 'general' ? 'General'
      : 'Reference';
  }

  renderBooksGrid(books);
}

/* ═══════════════════════════════════════════════════════
   9. BOOK DETAIL MODAL
   ═══════════════════════════════════════════════════════ */
function openBookModal(id) {
  const book = BOOKS.find(b => b.id === id);
  if (!book) return;
  STATE.currentBookId = id;

  // Cover
  const cover = document.getElementById('modal-cover');
  cover.style.background = getBookCover(book);
  cover.innerHTML = `<div class="book-cover-inner"><i class="fas ${book.icon}" style="font-size:56px;color:rgba(255,255,255,0.9);"></i></div>`;

  // Details
  document.getElementById('modal-genre').textContent = book.genre;
  document.getElementById('modal-title').textContent = book.title;
  document.getElementById('modal-author').innerHTML = `<i class="fas fa-user-pen"></i> ${book.author}`;
  document.getElementById('modal-publisher').textContent = book.publisher;
  document.getElementById('modal-year').textContent = book.year;
  document.getElementById('modal-isbn').textContent = book.isbn;
  document.getElementById('modal-edition').textContent = book.edition;
  document.getElementById('modal-total').textContent = book.totalCopies;
  document.getElementById('modal-avail-copies').textContent = book.availableCopies;
  document.getElementById('modal-description').textContent = book.description;

  // Availability
  const availEl = document.getElementById('modal-availability');
  if (book.availableCopies > 0) {
    availEl.className = 'availability-badge avail-yes';
    availEl.innerHTML = `<i class="fas fa-circle"></i> ${book.availableCopies} Available`;
  } else {
    availEl.className = 'availability-badge avail-no';
    availEl.innerHTML = `<i class="fas fa-circle"></i> Not Available`;
  }

  // Cart button
  const cartBtn = document.getElementById('modal-cart-btn');
  const issueBtn = document.getElementById('modal-issue-btn');

  if (isIssued(id)) {
    cartBtn.innerHTML = `<i class="fas fa-check"></i> Already Issued`;
    cartBtn.disabled = true;
    cartBtn.style.opacity = '0.6';
    issueBtn.innerHTML = `<i class="fas fa-check"></i> Issued`;
    issueBtn.disabled = true;
    issueBtn.style.opacity = '0.6';
  } else if (isInCart(id)) {
    cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> In Cart`;
    cartBtn.style.background = 'rgba(192,3,44,0.3)';
    issueBtn.disabled = false;
    issueBtn.style.opacity = '1';
    issueBtn.innerHTML = `<i class="fas fa-book-open"></i> Issue Book`;
  } else {
    cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Add to Cart`;
    cartBtn.disabled = false;
    cartBtn.style.opacity = '1';
    cartBtn.style.background = '';
    issueBtn.disabled = false;
    issueBtn.style.opacity = '1';
    issueBtn.innerHTML = `<i class="fas fa-book-open"></i> Issue Book`;
  }

  // Wishlist button
  updateWishlistBtn(id);

  // PDF viewer
  document.getElementById('pdf-viewer-wrap').classList.add('hidden');

  // Show modal
  document.getElementById('modal-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeBookModal(e) {
  if (e && e.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.add('hidden');
  document.body.style.overflow = '';
  document.getElementById('pdf-viewer-wrap').classList.add('hidden');
  STATE.currentBookId = null;
}

function updateWishlistBtn(id) {
  const btn = document.getElementById('modal-wishlist-btn');
  const text = document.getElementById('wishlist-btn-text');
  if (!btn) return;
  if (STATE.wishlist.includes(id)) {
    btn.classList.add('btn-wishlist-active');
    text.textContent = 'Wishlisted';
    btn.querySelector('i').style.color = 'var(--red-light)';
  } else {
    btn.classList.remove('btn-wishlist-active');
    text.textContent = 'Add to Wishlist';
    btn.querySelector('i').style.color = '';
  }
}

function toggleWishlist() {
  const id = STATE.currentBookId;
  if (!id) return;
  const idx = STATE.wishlist.indexOf(id);
  if (idx === -1) {
    STATE.wishlist.push(id);
    showToast('info', 'Added to wishlist!', BOOKS.find(b => b.id === id)?.title);
  } else {
    STATE.wishlist.splice(idx, 1);
    showToast('info', 'Removed from wishlist', '');
  }
  LS.set(KEYS.WISHLIST, STATE.wishlist);
  updateWishlistBtn(id);
  updateHeroStats();
}

function addToCartFromModal() {
  const id = STATE.currentBookId;
  if (id) addToCart(id, true);
}

function issueFromModal() {
  const id = STATE.currentBookId;
  if (!id) return;
  const book = BOOKS.find(b => b.id === id);
  if (!book) return;

  if (book.availableCopies === 0) {
    showToast('error', 'Unavailable', 'No copies available right now.');
    return;
  }
  if (isIssued(id)) {
    showToast('warning', 'Already Issued', 'You\'ve already issued this book.');
    return;
  }

  // Remove from cart if present
  STATE.cart = STATE.cart.filter(b => b.id !== id);

  // Issue it
  const today = new Date();
  const due = new Date(today);
  due.setDate(due.getDate() + 14);

  const record = {
    id: book.id, title: book.title, author: book.author,
    genre: book.genre, color: book.color, icon: book.icon,
    issueDate: today.toISOString(), dueDate: due.toISOString()
  };

  STATE.issued.push(record);
  addToHistory(record, 'issued');
  LS.set(KEYS.ISSUED, STATE.issued);
  LS.set(KEYS.CART, STATE.cart);

  // Update book availability (in memory only)
  book.availableCopies = Math.max(0, book.availableCopies - 1);

  showToast('success', 'Book Issued!', `"${book.title}" issued. Due: ${formatDate(due)}`);
  updateHeroStats();
  closeBookModal();
  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
}

function openEbook() {
  const id = STATE.currentBookId;
  if (id) openEbookById(id, true);
}

function openEbookById(id, fromModal = false) {
  const book = BOOKS.find(b => b.id === id);
  if (!book) return;

  if (fromModal) {
    const wrap = document.getElementById('pdf-viewer-wrap');
    const iframe = document.getElementById('pdf-iframe');
    iframe.src = book.ebook || 'https://arxiv.org/pdf/2301.00001';
    wrap.classList.remove('hidden');
    wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    openBookModal(id);
    setTimeout(() => openEbook(), 300);
  }
}

function closeEbook() {
  document.getElementById('pdf-viewer-wrap').classList.add('hidden');
  document.getElementById('pdf-iframe').src = '';
}

/* ═══════════════════════════════════════════════════════
   10. CART LOGIC
   ═══════════════════════════════════════════════════════ */
function addToCart(id, fromModal = false) {
  const book = BOOKS.find(b => b.id === id);
  if (!book) return;

  if (book.availableCopies === 0) {
    showToast('error', 'Unavailable', 'No copies available right now.');
    return;
  }
  if (isInCart(id)) {
    showToast('warning', 'Already in cart', `"${book.title}" is already in your cart.`);
    return;
  }
  if (isIssued(id)) {
    showToast('warning', 'Already issued', 'You\'ve already issued this book.');
    return;
  }

  const today = new Date();
  const due = new Date(today);
  due.setDate(due.getDate() + 14);

  STATE.cart.push({
    id: book.id, title: book.title, author: book.author,
    genre: book.genre, color: book.color, icon: book.icon,
    addedDate: today.toISOString(), dueDate: due.toISOString()
  });

  LS.set(KEYS.CART, STATE.cart);
  updateCartBadge();
  showToast('success', 'Added to cart!', `"${book.title}" added to cart.`);

  if (fromModal) {
    document.getElementById('modal-cart-btn').innerHTML = `<i class="fas fa-shopping-cart"></i> In Cart`;
    document.getElementById('modal-cart-btn').style.background = 'rgba(192,3,44,0.3)';
  }

  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
}

function getFilteredBooks() {
  let books = [...BOOKS];
  if (STATE.currentCategory !== 'all') books = books.filter(b => b.category === STATE.currentCategory);
  if (STATE.searchQuery) {
    books = books.filter(b =>
      b.title.toLowerCase().includes(STATE.searchQuery) ||
      b.author.toLowerCase().includes(STATE.searchQuery) ||
      b.genre.toLowerCase().includes(STATE.searchQuery)
    );
  }
  return books;
}

function removeFromCart(id) {
  STATE.cart = STATE.cart.filter(b => b.id !== id);
  LS.set(KEYS.CART, STATE.cart);
  updateCartBadge();
  renderCartPage();
  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
  showToast('info', 'Removed from cart', '');
}

function clearCart() {
  if (!STATE.cart.length) return;
  STATE.cart = [];
  LS.set(KEYS.CART, STATE.cart);
  updateCartBadge();
  renderCartPage();
  showToast('info', 'Cart cleared', '');
}

function issueAllCart() {
  if (!STATE.cart.length) {
    showToast('warning', 'Cart is empty', 'Add books to cart first.');
    return;
  }

  const today = new Date();
  const due = new Date(today);
  due.setDate(due.getDate() + 14);

  const newIssued = STATE.cart.map(item => ({
    ...item, issueDate: today.toISOString(), dueDate: due.toISOString()
  }));

  newIssued.forEach(record => {
    const book = BOOKS.find(b => b.id === record.id);
    if (book) book.availableCopies = Math.max(0, book.availableCopies - 1);
    addToHistory(record, 'issued');
  });

  STATE.issued = [...STATE.issued, ...newIssued];
  STATE.cart = [];
  LS.set(KEYS.ISSUED, STATE.issued);
  LS.set(KEYS.CART, STATE.cart);
  updateCartBadge();
  updateHeroStats();
  renderCartPage();
  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
  showToast('success', `${newIssued.length} book${newIssued.length>1?'s':''} issued!`, `Due: ${formatDate(due)}`);
}

/* ═══════════════════════════════════════════════════════
   11. ISSUED BOOKS LOGIC
   ═══════════════════════════════════════════════════════ */
function returnBook(id) {
  const idx = STATE.issued.findIndex(b => b.id === id);
  if (idx === -1) return;
  const record = STATE.issued[idx];

  // Restore availability
  const book = BOOKS.find(b => b.id === id);
  if (book) book.availableCopies++;

  // Add to history as returned
  addToHistory(record, 'returned');

  STATE.issued.splice(idx, 1);
  LS.set(KEYS.ISSUED, STATE.issued);
  updateHeroStats();
  renderCartPage();
  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
  showToast('success', 'Book returned!', `"${record.title}" returned successfully.`);
}

/* ═══════════════════════════════════════════════════════
   CART PAGE RENDER
   ═══════════════════════════════════════════════════════ */
function renderCartPage() {
  updateCartBadge();
  renderCartSection();
  renderIssuedSection();
}

function renderCartSection() {
  const list = document.getElementById('cart-items-list');
  const emptyEl = document.getElementById('cart-empty');
  const summaryEl = document.getElementById('cart-summary');
  const countEl = document.getElementById('cart-count-text');

  if (!STATE.cart.length) {
    list.innerHTML = '';
    emptyEl.classList.remove('hidden');
    summaryEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  summaryEl.classList.remove('hidden');
  if (countEl) countEl.textContent = `${STATE.cart.length} book${STATE.cart.length !== 1 ? 's' : ''} in cart`;

  list.innerHTML = STATE.cart.map(item => {
    const due = new Date(item.dueDate);
    const isOverdue = due < new Date();
    return `
    <div class="cart-item" id="cart-item-${item.id}">
      <div class="cart-item-cover" style="background:${item.color}">
        <i class="fas ${item.icon}"></i>
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-author">${item.author.split('&')[0].trim()} &middot; ${item.genre}</div>
        <div class="cart-item-dates">
          <span class="cart-date"><i class="fas fa-calendar-plus"></i> Added: ${formatDate(new Date(item.addedDate))}</span>
          <span class="cart-date ${isOverdue ? 'due-overdue' : ''}"><i class="fas fa-calendar-check"></i> Due: ${formatDate(due)}</span>
        </div>
      </div>
      <div class="cart-item-actions">
        <button class="btn-primary btn-sm" onclick="issueOne('${item.id}')">
          <i class="fas fa-book-open"></i> Issue
        </button>
        <button class="btn-outline btn-sm" onclick="removeFromCart('${item.id}')">
          <i class="fas fa-trash"></i> Remove
        </button>
      </div>
    </div>`;
  }).join('');
}

function issueOne(id) {
  const item = STATE.cart.find(b => b.id === id);
  if (!item) return;

  const book = BOOKS.find(b => b.id === id);
  if (book) book.availableCopies = Math.max(0, book.availableCopies - 1);

  const today = new Date();
  const due = new Date(today);
  due.setDate(due.getDate() + 14);

  const record = { ...item, issueDate: today.toISOString(), dueDate: due.toISOString() };
  addToHistory(record, 'issued');
  STATE.issued.push(record);
  STATE.cart = STATE.cart.filter(b => b.id !== id);
  LS.set(KEYS.ISSUED, STATE.issued);
  LS.set(KEYS.CART, STATE.cart);
  updateCartBadge();
  updateHeroStats();
  renderCartPage();
  renderBooksGrid(getFilteredBooks());
  renderFeaturedBooks();
  showToast('success', 'Book Issued!', `"${item.title}" issued. Due: ${formatDate(due)}`);
}

function renderIssuedSection() {
  const list = document.getElementById('issued-items-list');
  const emptyEl = document.getElementById('issued-empty');

  if (!STATE.issued.length) {
    list.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }

  emptyEl.classList.add('hidden');

  list.innerHTML = STATE.issued.map(item => {
    const due = new Date(item.dueDate);
    const today = new Date();
    const daysLeft = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    const isOverdue = daysLeft < 0;
    return `
    <div class="cart-item" id="issued-item-${item.id}">
      <div class="cart-item-cover" style="background:${item.color}">
        <i class="fas ${item.icon}"></i>
      </div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-author">${item.author.split('&')[0].trim()} &middot; ${item.genre}</div>
        <div class="cart-item-dates">
          <span class="cart-date"><i class="fas fa-calendar-plus"></i> Issued: ${formatDate(new Date(item.issueDate))}</span>
          <span class="cart-date ${isOverdue ? 'due-overdue' : ''}">
            <i class="fas fa-calendar-check"></i> Due: ${formatDate(due)}
            ${isOverdue
              ? ` <span style="color:#EF4444;font-weight:700;">(${Math.abs(daysLeft)}d overdue)</span>`
              : ` <span style="color:#22C55E;">(${daysLeft}d left)</span>`
            }
          </span>
        </div>
      </div>
      <div class="cart-item-actions">
        <button class="btn-primary btn-sm" onclick="generateReceipt('${item.id}')">
          <i class="fas fa-receipt"></i> Receipt
        </button>
        <button class="btn-outline btn-sm" onclick="returnBook('${item.id}')">
          <i class="fas fa-rotate-left"></i> Return
        </button>
      </div>
    </div>`;
  }).join('');
}

let activeTab = 'cart';
function switchCartTab(tab) {
  activeTab = tab;
  const cartSection = document.getElementById('cart-section');
  const issuedSection = document.getElementById('issued-section');
  const tabCart = document.getElementById('tab-cart');
  const tabIssued = document.getElementById('tab-issued');

  if (tab === 'cart') {
    cartSection.classList.remove('hidden');
    issuedSection.classList.add('hidden');
    tabCart.classList.add('cart-tab-active');
    tabIssued.classList.remove('cart-tab-active');
    renderCartSection();
  } else {
    cartSection.classList.add('hidden');
    issuedSection.classList.remove('hidden');
    tabCart.classList.remove('cart-tab-active');
    tabIssued.classList.add('cart-tab-active');
    renderIssuedSection();
  }
}

/* ═══════════════════════════════════════════════════════
   12. PROFILE PAGE
   ═══════════════════════════════════════════════════════ */
function renderProfilePage() {
  const p = STATE.profile;
  const roll = STATE.user;
  const name = p.name || generateNameFromRoll(roll);
  const initials = getInitials(roll);

  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('profile-name').textContent = name;
  document.getElementById('profile-roll-display').textContent = roll;

  document.getElementById('pf-roll').value = roll;
  document.getElementById('pf-name').value = name;
  document.getElementById('pf-semester').value = p.semester || '5';

  // Stats
  document.getElementById('p-stat-issued').textContent = STATE.issued.length;
  document.getElementById('p-stat-history').textContent = STATE.history.length;
  document.getElementById('p-stat-wishlist').textContent = STATE.wishlist.length;

  renderProfileHistory();
}

function saveProfile() {
  const name = document.getElementById('pf-name').value.trim();
  const semester = document.getElementById('pf-semester').value;

  if (!name) { showToast('error', 'Name required', 'Please enter your name.'); return; }

  STATE.profile = { name, semester, department: 'Electronics & Computer Science' };
  LS.set(KEYS.PROFILE + '_' + STATE.user, STATE.profile);

  document.getElementById('profile-name').textContent = name;
  showToast('success', 'Profile saved!', 'Your information has been updated.');
}

function changePassword() {
  const curr = document.getElementById('pf-curr-pass').value;
  const newP = document.getElementById('pf-new-pass').value;
  const conf = document.getElementById('pf-confirm-pass').value;
  const msgEl = document.getElementById('pass-change-msg');

  const passwords = LS.get(KEYS.PASSWORDS, {});
  const currentPass = passwords[STATE.user] || STATE.user;

  msgEl.classList.remove('hidden', 'success', 'error');

  if (!curr || !newP || !conf) {
    msgEl.className = 'pass-change-msg error';
    msgEl.innerHTML = '<i class="fas fa-circle-xmark"></i> Please fill all fields.';
    return;
  }
  if (curr !== currentPass) {
    msgEl.className = 'pass-change-msg error';
    msgEl.innerHTML = '<i class="fas fa-circle-xmark"></i> Current password is incorrect.';
    return;
  }
  if (newP !== conf) {
    msgEl.className = 'pass-change-msg error';
    msgEl.innerHTML = '<i class="fas fa-circle-xmark"></i> New passwords do not match.';
    return;
  }
  if (newP.length < 4) {
    msgEl.className = 'pass-change-msg error';
    msgEl.innerHTML = '<i class="fas fa-circle-xmark"></i> Password must be at least 4 characters.';
    return;
  }

  passwords[STATE.user] = newP;
  LS.set(KEYS.PASSWORDS, passwords);

  msgEl.className = 'pass-change-msg success';
  msgEl.innerHTML = '<i class="fas fa-circle-check"></i> Password updated successfully!';
  document.getElementById('pf-curr-pass').value = '';
  document.getElementById('pf-new-pass').value = '';
  document.getElementById('pf-confirm-pass').value = '';
  showToast('success', 'Password updated!', 'Your new password is active.');
}

function renderProfileHistory() {
  const container = document.getElementById('profile-history-list');
  if (!STATE.history.length) {
    container.innerHTML = '<div class="history-empty">No borrowing history yet.</div>';
    return;
  }

  const recent = STATE.history.slice(-10).reverse();
  container.innerHTML = recent.map(item => `
    <div class="history-item">
      <div class="history-icon ${item.type === 'returned' ? 'hi-returned' : 'hi-issued'}">
        <i class="fas ${item.type === 'returned' ? 'fa-rotate-left' : 'fa-book-open'}"></i>
      </div>
      <div class="history-info">
        <div class="history-title">${item.title}</div>
        <div class="history-meta">${item.author?.split('&')[0].trim()} &middot; ${formatDate(new Date(item.date))}</div>
      </div>
      <span class="history-status ${item.type === 'returned' ? 'hs-returned' : 'hs-issued'}">
        ${item.type === 'returned' ? 'Returned' : 'Issued'}
      </span>
    </div>
  `).join('');
}

function addToHistory(record, type) {
  STATE.history.push({
    id: record.id, title: record.title, author: record.author,
    type, date: new Date().toISOString()
  });
  LS.set(KEYS.HISTORY, STATE.history);
}

/* ═══════════════════════════════════════════════════════
   13. RECEIPT GENERATION
   ═══════════════════════════════════════════════════════ */
function generateReceipt(id) {
  const item = STATE.issued.find(b => b.id === id);
  if (!item) {
    // Generate a receipt for entire issued list
    generateFullReceipt();
    return;
  }
  showReceiptModal([item]);
}

function generateFullReceipt() {
  showReceiptModal(STATE.issued);
}

function showReceiptModal(items) {
  const now = new Date();
  const roll = STATE.user;
  const name = STATE.profile?.name || generateNameFromRoll(roll);

  document.getElementById('receipt-date-display').textContent = `Generated: ${formatDate(now)} at ${formatTime(now)}`;
  document.getElementById('receipt-overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const body = document.getElementById('receipt-body');
  body.innerHTML = `
    <div class="receipt-student-info">
      <strong>${name}</strong>
      Roll Number: ${roll}<br/>
      Department: Electronics & Computer Science<br/>
      Semester: ${STATE.profile?.semester || '5'}<br/>
      Issue Date: ${formatDate(now)}
    </div>
    <div style="margin-bottom:12px;font-weight:700;font-size:14px;color:#333;">
      Books Issued (${items.length})
    </div>
    ${items.map((item, i) => `
      <div class="receipt-book-item">
        <div class="rbi-num">${i + 1}</div>
        <div class="rbi-info">
          <strong>${item.title}</strong>
          <span>${item.author?.split('&')[0].trim()} &middot; ${item.genre}</span><br/>
          <span>Issued: ${formatDate(new Date(item.issueDate))} &nbsp;|&nbsp; Due: ${formatDate(new Date(item.dueDate))}</span>
        </div>
      </div>
    `).join('')}
    <div style="margin-top:16px;padding:12px;background:#f8f8f8;border-radius:8px;font-size:12px;color:#666;">
      <strong>Library Rules:</strong> Books must be returned by the due date. Late returns incur a fine of ₹2 per day. 
      Books must be in good condition. Loss of book requires replacement of same/equivalent title.
    </div>
  `;
}

function closeReceipt() {
  document.getElementById('receipt-overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function printReceipt() {
  const receiptModal = document.getElementById('receipt-modal');
  const name = STATE.profile?.name || generateNameFromRoll(STATE.user);
  const w = window.open('', '_blank', 'width=600,height=700');
  w.document.write(`
    <!DOCTYPE html><html><head>
    <title>Library Receipt — ${STATE.user}</title>
    <style>
      body{font-family:Arial,sans-serif;max-width:500px;margin:30px auto;color:#111;}
      .rh{background:#C0032C;color:#fff;padding:20px;text-align:center;border-radius:8px 8px 0 0;}
      .rh h2{margin:8px 0 4px;}
      .si{background:#f5f5f5;border-radius:6px;padding:14px;margin:16px 0;}
      .si strong{display:block;font-size:16px;margin-bottom:4px;}
      .bi{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid #eee;}
      .num{width:24px;height:24px;background:#C0032C;color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;}
      .ft{margin-top:16px;padding-top:14px;border-top:2px dashed #ddd;font-size:11px;color:#888;text-align:center;}
    </style></head><body>
    <div class="rh">
      <div style="font-size:22px;margin-bottom:8px;">📚 FRCRCE Library</div>
      <h2>Book Issue Receipt</h2>
      <p style="font-size:13px;opacity:0.8;">Generated: ${formatDate(new Date())} at ${formatTime(new Date())}</p>
    </div>
    <div style="padding:20px;">
      ${document.getElementById('receipt-body').innerHTML}
    </div>
    <div class="ft">
      Fr. Conceicao Rodrigues College Of Engineering &mdash; Dept. of Electronics & Computer Science<br/>
      FRCRCE Library Management System v2.0 &mdash; Academic Year 2024–25
    </div>
    </body></html>
  `);
  w.document.close();
  setTimeout(() => { w.focus(); w.print(); }, 500);
}

/* ═══════════════════════════════════════════════════════
   14. TOAST NOTIFICATIONS
   ═══════════════════════════════════════════════════════ */
function showToast(type, title, message, duration = 3500) {
  const container = document.getElementById('toast-container');
  const icons = {
    success: 'fa-circle-check', error: 'fa-circle-xmark',
    info: 'fa-circle-info', warning: 'fa-triangle-exclamation'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${icons[type] || icons.info} toast-icon"></i>
    <div>
      <div style="font-weight:700;font-size:14px;">${title}</div>
      ${message ? `<div style="font-size:12px;opacity:0.85;margin-top:2px;">${message}</div>` : ''}
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

/* ═══════════════════════════════════════════════════════
   15. THEME TOGGLE
   ═══════════════════════════════════════════════════════ */
function loadTheme() {
  const saved = LS.get(KEYS.THEME, 'dark');
  STATE.theme = saved;
  if (saved === 'light') {
    document.getElementById('body').classList.remove('dark-mode');
    document.getElementById('body').classList.add('light-mode');
    updateThemeIcon('light');
  }
}

function toggleTheme() {
  const body = document.getElementById('body');
  if (STATE.theme === 'dark') {
    STATE.theme = 'light';
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    updateThemeIcon('light');
  } else {
    STATE.theme = 'dark';
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    updateThemeIcon('dark');
  }
  LS.set(KEYS.THEME, STATE.theme);
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('theme-icon');
  const mobileIcon = document.getElementById('mobile-theme-icon');
  if (icon) icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  if (mobileIcon) mobileIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

/* ═══════════════════════════════════════════════════════
   16. PARTICLES CANVAS (Login Background)
   ═══════════════════════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const PARTICLE_COUNT = 60;
  const particles = [];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
      this.color = Math.random() > 0.7 ? '#C0032C' : '#FFFFFF';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#C0032C';
          ctx.globalAlpha = (1 - dist / 120) * 0.08;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

/* ═══════════════════════════════════════════════════════
   17. MISC UTILITIES
   ═══════════════════════════════════════════════════════ */
function formatDate(date) {
  if (!date || !(date instanceof Date) || isNaN(date)) return '—';
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime(date) {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

/* Toggle User Menu */
function toggleUserMenu() {
  const menu = document.getElementById('user-menu');
  menu.classList.toggle('hidden');
}

function showNotifications() {
  const dot = document.getElementById('notif-dot');
  if (dot) dot.style.display = 'none';

  const overdue = STATE.issued.filter(item => new Date(item.dueDate) < new Date()).length;
  const dueSoon = STATE.issued.filter(item => {
    const due = new Date(item.dueDate);
    const today = new Date();
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff <= 3;
  }).length;

  if (overdue > 0) {
    showToast('error', `${overdue} book${overdue > 1 ? 's' : ''} overdue!`, 'Please return them immediately.');
  } else if (dueSoon > 0) {
    showToast('warning', `${dueSoon} book${dueSoon > 1 ? 's' : ''} due soon`, 'Return within 3 days to avoid fines.');
  } else if (STATE.issued.length > 0) {
    showToast('info', `${STATE.issued.length} book${STATE.issued.length > 1 ? 's' : ''} issued`, 'All books are within due date.');
  } else {
    showToast('info', 'No notifications', 'You\'re all caught up!');
  }
}

/* Mobile Menu */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
}

/* Handle outside click to close dropdowns */
function handleOutsideClick(e) {
  const userMenu = document.getElementById('user-menu');
  const avatarWrap = document.querySelector('.user-avatar-wrap');
  const searchDropdown = document.getElementById('search-dropdown');
  const searchWrapper = document.querySelector('.nav-search');

  if (userMenu && !userMenu.classList.contains('hidden') &&
      !avatarWrap?.contains(e.target)) {
    userMenu.classList.add('hidden');
  }

  if (searchDropdown && !searchDropdown.classList.contains('hidden') &&
      !searchWrapper?.contains(e.target)) {
    searchDropdown.classList.add('hidden');
  }
}

/* Nav brand click → dashboard */
document.addEventListener('DOMContentLoaded', () => {
  const brand = document.querySelector('.nav-brand');
  if (brand) brand.addEventListener('click', () => navigateTo('dashboard'));
});
