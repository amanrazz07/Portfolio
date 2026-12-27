// Portfolio copy and project stacks from the original site (f7374e5).
export const email = 'arazz5349@gmail.com'
export const github = 'https://github.com/amanrazz07'
export const linkedin = 'https://www.linkedin.com/in/aman-kumar-btech/'
export const instagram = 'https://www.instagram.com/aman_razz07/'

export const sections = [
  ['hero', 'Home'], ['about', 'About'], ['experience', 'Experience'],
  ['skills', 'Skills'], ['projects', 'Projects'], ['contact', 'Contact'],
]

export const roles = ['Frontend Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Web Designer']

export const stats = [
  { value: '500+', label: 'Problems Solved' },
  { value: '10+', label: 'Projects Built' },
  { value: '2027', label: 'Graduating' },
]

export const features = [
  { title: 'UI Development', desc: 'Pixel-perfect, responsive interfaces with modern HTML & CSS.' },
  { title: 'Interactive Web', desc: 'Dynamic, engaging web experiences powered by vanilla JavaScript.' },
  { title: 'Responsive Design', desc: 'Mobile-first layouts that look great on every screen size.' },
  { title: 'Problem Solving', desc: '500+ DSA problems solved across multiple competitive platforms.' },
]

export const projects = [
  {
    title: 'SmartCart', image: '/smartcart.webp',
    subtitle: 'Quick Commerce Aggregator',
    description:
      'A production-grade quick-commerce aggregator that compares real-time product pricing across Blinkit, Zepto & Instamart — with pin-code-specific availability, a universal multi-platform cart, and Google-style auto-suggest search.',
    highlights: ['Real-time Scraping', 'Geo-fenced Pricing', 'Multi-platform Cart', 'Auto-suggest Search'],
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Express.js'],
    status: 'In Development',
    role: 'Full Stack',
  },
  {
    title: 'Secure Auth System', image: '/auth.webp',
    subtitle: 'Enterprise Login Architecture',
    description:
      'A production-ready Java web authentication system with BCrypt password hashing, SQL-injection-proof queries, MySQL persistence, and a premium glassmorphic UI — following enterprise-grade security practices.',
    highlights: ['BCrypt Hashing', 'SQL Injection Safe', 'Session Management', 'Glassmorphic UI'],
    tech: ['Java', 'MySQL', 'HTML', 'CSS', 'Servlets'],
    github: 'https://github.com/amanrazz07/Secure-Auth-System',
    status: 'Completed',
    role: 'Backend',
  },
  {
    title: 'AI Phishing Detection', image: '/phishing.webp',
    subtitle: 'ML Security System',
    description: 'An ML-trained system that classifies URLs as safe or phishing in real-time using feature extraction and a trained model pipeline.',
    highlights: ['Real-time URL Classification', 'Feature Extraction', 'Trained Model Pipeline'],
    tech: ['JavaScript', 'Python', 'ML'],
    github: 'https://github.com/amanrazz07/Ai_ML_Trained_Phishing_URL_Detection',
  },
  {
    title: 'Chess Game', image: '/chess.webp',
    subtitle: 'Interactive Board Game',
    description: 'A complete chess engine with full move validation, check/checkmate detection, castling, en passant, and an elegant board UI.',
    highlights: ['Move Validation', 'Check & Checkmate Detection', 'Castling', 'En Passant'],
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/amanrazz07/Chess-Game',
  },
  {
    title: 'To-Do List', image: '/todo.webp',
    subtitle: 'Task Manager',
    description: 'A full-stack task management app with CRUD operations, persistent storage, and a clean responsive interface.',
    highlights: ['CRUD Operations', 'Persistent Storage', 'Responsive Interface'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/amanrazz07/To-Do-List',
  },
  {
    title: 'Timetable App', image: '/timetable.webp',
    subtitle: 'Schedule Organizer',
    description: 'A web-based schedule organizer for managing class timetables with drag-drop interface and local persistence.',
    highlights: ['Class Scheduling', 'Drag and Drop', 'Local Persistence'],
    tech: ['HTML', 'JavaScript', 'CSS'],
    github: 'https://github.com/amanrazz07/timetable-app',
  },
]

export const timeline = [
  {
    title: 'B.Tech in Computer Science',
    org: 'Galgotias University, Greater Noida',
    period: '2023 — 2027',
    description: 'Pursuing B.Tech CSE with focus on DSA, Web Development, and Frontend Engineering.',
  },
  {
    title: 'LeetCode — Problem Solving',
    org: 'Competitive Programming',
    period: 'Ongoing',
    description: 'Solved 400+ problems covering Arrays, Strings, Trees, Graphs, Dynamic Programming, and more.',
    stats: [
      { value: '400+', label: 'Solved' },
      { value: '1550+', label: 'Rating' },
    ],
  },
  {
    title: 'CodeChef — 1★ Coder',
    org: 'Competitive Programming',
    period: 'Ongoing',
    description: 'Active competitive programmer with 10+ contests participated and multiple badges earned.',
    stat: { value: '1300', label: 'Rating' },
  },

  {
    title: 'Badges & Certifications',
    org: 'CodeChef',
    period: '2024 — 2026',
    description: 'Daily Streak Diamond Badge (100 days), Problem Solver Gold Badge (500+ problems), Contest Contender Bronze Badge (5+ contests).',
    badges: ['Diamond Streak', 'Gold Solver', 'Bronze Contender'],
  },

]
