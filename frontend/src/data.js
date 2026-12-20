export const profile = {
  name: 'Dheeraj M Katwe',
  title: 'MIS & Technical Executive',
  email: 'dheerajmkatwe@gmail.com',
  phone: '+91 9113565802',
  location: 'Hubballi, Karnataka, India',
  locationUrl: 'https://www.google.com/maps/place/Hubballi,+Karnataka/@15.3647083,75.1239547,13z',
  portfolio: 'https://dheerajmkatwe.github.io/portfolio/',
  github: 'https://github.com/dheerajmkatwe/portfolio',
  linkedin: '',
  resume: import.meta.env.BASE_URL + 'assets/resume/Dheeraj_M_Katwe_Resume.pdf',
  intro: 'I work on contract in the control room at Hubballi Diesel Loco Shed (UBL), South Western Railway. My work focuses on locomotive records and MIS reporting.',
  about: 'Before joining the shed, I spent six months at Aargees Business Solution in Hubballi. I helped users with software issues, checked settings and documented the steps that resolved each problem.',
  summaryDetails: 'I studied Computer Science and Engineering at Government Polytechnic Hubli and later earned a B.E. in Artificial Intelligence and Machine Learning from G M Institute of Technology, Davangere.'
};

export const experience = [
  {
    title: profile.title,
    time: '14 December 2026 – Present',
    place: 'Hubballi Diesel Loco Shed (UBL) · South Western Railway · Hubballi, Karnataka',
    type: 'Contract',
    points: [
      'Maintain locomotive records for the shed control room and support routine MIS reporting.',
      'Learn how the shed uses SLAM (Software for Locomotive Asset Management) to track locomotive visits.'
    ]
  },
  {
    title: 'Family Business Support',
    time: '2025 – Present',
    place: 'Shamiyana & Event Services · Family business',
    points: ['Help with day-to-day operations in our family’s event services business.']
  },
  {
    title: 'Technical Support Engineer',
    time: 'Feb 2022 – Jul 2022',
    place: 'Aargees Business Solution · Hubballi, India',
    points: [
      'Troubleshot application issues and identified their causes.',
      'Guided users through software setup and answered questions about configuration.',
      'Documented reported issues, troubleshooting steps and resolutions for future reference.'
    ]
  }
];

export const skills = [
  { number: '01', label: 'Railway MIS', icon: '▤', items: ['Control room reporting', 'Locomotive records', 'SLAM (learning)'] },
  { number: '02', label: 'Technical support', icon: '⚙', items: ['Application support', 'Troubleshooting', 'Software configuration'] },
  { number: '03', label: 'User support', icon: '↔', items: ['User guidance', 'Issue documentation', 'Resolution notes'] }
];

export const projects = [
  {
    slug: 'personal-portfolio',
    number: '01',
    title: 'Personal Portfolio Website',
    time: 'December 2026',
    category: 'Personal website',
    description: 'My portfolio brings together my railway role, technical support experience and education. Visitors can read my résumé online, save a PDF or contact me directly.',
    github: profile.github,
    demo: profile.portfolio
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

