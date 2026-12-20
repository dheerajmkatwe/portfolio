export const profile = {
  name: 'Dheeraj M Katwe',
  title: 'Aspiring Java Full Stack Developer',
  email: 'dheerajmkatwe@gmail.com',
  phone: '+91 9113565802',
  location: 'Hubballi, Karnataka, India',
  locationUrl: 'https://www.google.com/maps/place/Hubballi,+Karnataka/@15.3647083,75.1239547,13z',
  portfolio: 'https://dheerajmkatwe.github.io/portfolio/',
  github: 'https://github.com/dheerajmkatwe/portfolio',
  linkedin: '',
  resume: import.meta.env.BASE_URL + 'assets/resume/Dheeraj_M_Katwe_Resume.pdf',
  availability: 'Seeking an entry-level software development opportunity to apply technical knowledge and grow professionally.',
  intro: 'Aspiring Java Full Stack Developer with a Bachelor’s degree in Artificial Intelligence and Machine Learning and six months of professional experience as a Technical Support Engineer. Currently developing skills in Core Java, Spring Boot, React.js, MySQL and RESTful API development.',
  about: 'Aspiring Java Full Stack Developer with a Bachelor’s degree in Artificial Intelligence and Machine Learning and six months of professional experience as a Technical Support Engineer. Currently developing skills in Core Java, Spring Boot, React.js, MySQL and RESTful API development.',
  summaryDetails: 'Hands-on experience in full-stack application development, database integration, API testing, containerization and cloud deployment through a personal portfolio project. Seeking an entry-level software development opportunity to apply technical knowledge and grow professionally.',
  family: 'Supported daily operations in the family-owned Shamiyana and Event Services business after graduation from 2025 – 2026 (Present) & actively upskilling in Java Full Stack Development to pursue a career in the IT industry.'
};

export const skills = [
  { number: '01', label: 'Languages', icon: '{ }', items: ['Java (Basics)', 'JavaScript (Basics)', 'SQL (Basics)'] },
  { number: '02', label: 'Frontend', icon: '</>', items: ['HTML5', 'CSS3', 'React.js'] },
  { number: '03', label: 'Backend', icon: '↔', items: ['Spring Boot', 'Spring MVC', 'RESTful APIs'] },
  { number: '04', label: 'Database & Data Access', icon: '▤', items: ['MySQL', 'JDBC', 'Hibernate', 'Spring Data JPA'] },
  { number: '05', label: 'Version Control', icon: '⇄', items: ['Git', 'GitHub'] },
  { number: '06', label: 'Development Tools', icon: '⌘', items: ['Google Antigravity', 'Maven', 'Vite', 'Postman'] },
  { number: '07', label: 'Testing', icon: '✓', items: ['Manual Testing', 'API Testing'] },
  { number: '08', label: 'Containerization', icon: '▦', items: ['Docker', 'Docker Compose (Basics)'] },
  { number: '09', label: 'Deployment Tools & CI/CD', icon: '▲', items: ['GitHub Pages', 'GitHub Actions', 'Railway (Basics)'] },
  { number: '10', label: 'Integration', icon: '⊕', items: ['Formspree'] },
  { number: '11', label: 'Core Concepts', icon: '◇', items: ['OOP', 'DSA', 'DBMS', 'SDLC', 'Agile', 'Debugging', 'Problem-Solving'] }
];

export const projects = [
  {
    slug: 'personal-portfolio',
    number: '01',
    title: 'Personal Portfolio Website — Java Full Stack',
    time: 'December 2026',
    category: 'Full Stack / Web Application',
    description: 'A responsive personal portfolio website built with React and Spring Boot, featuring MySQL contact persistence, Formspree email notifications, Postman-tested REST APIs, and automated cloud deployment.',
    features: [
      'Developed a responsive personal portfolio website showcasing professional experience, technical skills, education and certifications.',
      'Implemented Spring Boot REST APIs and integrated MySQL using JDBC, Hibernate and Spring Data JPA for contact message storage.',
      'Integrated Formspree for email notifications and performed GET and POST API testing using Postman.',
      'Deployed the frontend using GitHub Pages and GitHub Actions, and successfully tested backend and MySQL cloud deployment on Railway.'
    ],
    stack: [
      'Java',
      'Spring Boot',
      'React.js',
      'HTML5',
      'CSS3',
      'JavaScript',
      'MySQL',
      'JDBC',
      'Hibernate',
      'Spring Data JPA',
      'REST APIs',
      'Maven',
      'Docker',
      'Git',
      'GitHub'
    ],
    github: 'https://github.com/dheerajmkatwe/portfolio',
    demo: 'https://dheerajmkatwe.github.io/portfolio/'
  }
];

export const experience = [
  {
    title: 'MIS & Technical Executive (Contract)',
    time: '14 December 2026 – Present',
    place: 'Hubballi Diesel Loco Shed (UBL) · South Western Railway',
    points: ['Support day-to-day MIS reporting in the loco shed control room.']
  },
  {
    title: 'Family Business Experience – Shamiyana & Event Services',
    time: '2025 – 2026 (Present)',
    place: 'Family-Owned Business',
    points: [profile.family]
  },
  {
    title: 'Technical Support Engineer',
    time: 'Feb 2022 – Jul 2022',
    place: 'Aargees Business Solution · Hubballi, India',
    points: [
      'Troubleshot and resolved technical and application-related issues.',
      'Assisted users with software usage, configuration, and technical queries.',
      'Identified root causes and provided appropriate solutions.',
      'Developed strong problem-solving, communication, and customer-support skills.',
      'Documented technical issues, troubleshooting procedures, and resolutions for future reference.'
    ]
  }
];

export const education = [
  {
    title: 'Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning',
    institution: 'G M Institute Of Technology, Davangere',
    time: 'Jan 2023 – Jun 2025',
    gpa: '7.9 / 10'
  },
  {
    title: 'Diploma in Computer Science & Engineering',
    institution: 'Government Polytechnic Hubli, Hubli',
    time: 'Jun 2018 – Nov 2021',
    gpa: '8.3 / 10'
  }
];

export const certifications = [
  {
    title: 'Full Stack Developer',
    org: 'Sookshmas E-Learning Private Limited Company',
    url: ''
  }
];

export const principles = [
  { title: 'Clean, maintainable code', text: 'Readable, reusable and structured implementations.' },
  { title: 'Problem-first thinking', text: 'Understand the business requirement before choosing the solution.' },
  { title: 'User-focused development', text: 'Simplify workflows and make interfaces easier to use.' },
  { title: 'Continuous improvement', text: 'Learn, debug and refine development practices.' }
];
