export const email = 'arazz5349@gmail.com'
export const github = 'https://github.com/amanrazz07'

export const sections = [
  ['hero', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['experience', 'Journey'],
]

export const projects = [
  {
    name: 'FloraScan', field: 'Computer vision', image: '/florascan.webp',
    summary: 'Upload a leaf photo to identify signs of disease and see how to care for the plant.',
    detail: 'I compared MobileNetV2, ResNet50 and a custom CNN across 38 PlantVillage classes. The app shows the five most likely matches with confidence scores, so you can see where the models are uncertain.',
    stack: ['TensorFlow', 'FastAPI', 'React'],
    repo: 'Plant-Disease-Detection', live: 'https://plant-disease-detection-eosin.vercel.app/',
  },
  {
    name: 'SmartCart', field: 'Commerce · In development', image: '/smartcart.webp',
    summary: 'Compare grocery prices and delivery times across quick-commerce platforms in one search.',
    detail: 'SmartCart ranks offers by price, discount, delivery speed and reliability. The prototype uses simulated listings and PIN codes to model local availability. Price history and alerts help shoppers decide when to buy.',
    stack: ['React', 'Node.js', 'MongoDB'],
  },
  {
    name: 'Secure Auth', field: 'Backend engineering', image: '/auth.webp',
    summary: 'A Java authentication system that handles sign-up, login and user sessions.',
    detail: 'I built the account flow with Java servlets and JDBC. Passwords are stored as salted BCrypt hashes. Parameterized database queries and temporary lockouts after repeated failed sign-ins protect the login flow.',
    stack: ['Java', 'MySQL', 'BCrypt'], repo: 'Secure-Auth-System',
  },
  {
    name: 'PrepPeak', field: 'Education', image: '/preppeak.webp',
    summary: 'A 24-week study planner with daily challenges and a practice bank for the SBI PO exam.',
    detail: 'PrepPeak keeps notes, bookmarks and test scores in the browser. Students can review missed questions by topic and download a standalone copy to keep studying offline.',
    stack: ['JavaScript', 'HTML', 'Node.js'], repo: 'PrepPeak', live: 'https://preppeak-seven.vercel.app/',
  },
]

export const moreWork = [
  ['Phishing URL detection', 'Ai_ML_Trained_Phishing_URL_Detection'],
  ['Chess game', 'Chess-Game'], ['Habit tracker', 'Habit-Tracker'],
  ['Timetable app', 'timetable-app'], ['To-do list', 'To-Do-List'],
]

export const timeline = [
  ['2023 – 2027', 'B.Tech in Computer Science Engineering', 'Galgotias University · Greater Noida',
    'Studying algorithms, databases and computer networks. I’m also a member of the university’s Cybersecurity Club.'],
  ['Apr – Jun 2024', 'Android Development Intern', 'EduSkills · Virtual internship',
    'Explored Android application development through a program supported by Google for Developers.'],
  ['Jul – Sep 2025', 'Networking & Cloud Intern', 'EduSkills · AICTE virtual internship',
    'Studied how computer networks connect applications and how cloud services support them.'],
  ['2025 – 2026', 'Hackathon participant', 'Smart India Hackathon · GDG Hackathon',
    'Took part in Smart India Hackathon in 2025 and the GDG Hackathon in 2026.'],
]

export const credentials = [
  ['LeetCode', '400+ problems solved', 'Arrays, trees, graphs and dynamic programming', 'https://leetcode.com/amanrazz07/'],
  ['CodeChef', 'Diamond streak', '100 consecutive days of practice'],
  ['CodeChef', 'Gold problem solver', '500+ problems solved'],
  ['CodeChef', 'Bronze contest contender', '5+ contests completed'],
]
