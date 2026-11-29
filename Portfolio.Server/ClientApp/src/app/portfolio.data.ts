export const profile = {
  name: 'Dheeraj M Katwe', title: 'Full Stack .NET Developer', email: 'dheerajmkatwe@gmail.com', phone: '+91 9113565802', location: 'Hubballi, Karnataka, India', experience: '1.5 years',
  github: '', linkedin: '', resume: 'assets/resume/Dheeraj_M_Katwe_Resume.pdf', availability: '',
  intro: 'I build practical, user-focused web applications with C#, ASP.NET Core, Angular and modern database technologies.',
  about: 'I am a full-stack developer based in Hubballi, Karnataka, with 1.5 years of freelance experience developing web applications for small businesses. My work spans Angular interfaces, ASP.NET Core Web APIs, PostgreSQL and real-time data workflows. My background in AI & Machine Learning and technical support strengthens my analytical thinking, troubleshooting and communication.'
};
export const skills = [
  { number:'01', label:'Languages', icon:'{ }', items:['C#','SQL'] },
  { number:'02', label:'Frontend', icon:'</>', items:['Angular','HTML5','CSS3','React (client project)'] },
  { number:'03', label:'Backend & APIs', icon:'↔', items:['ASP.NET Core Web API','.NET 10','REST APIs'] },
  { number:'04', label:'Data & storage', icon:'▤', items:['PostgreSQL','Entity Framework Core','Supabase'] },
  { number:'05', label:'Development tools', icon:'⌘', items:['Git','GitHub','Visual Studio 2026','Postman'] },
  { number:'06', label:'Containerization', icon:'▦', items:['Docker','Docker Compose'] }
];
export interface Project { slug:string; number:string; title:string; category:string; description:string; problem:string; solution:string; features:string[]; stack:string[]; architecture:string[]; workflow:string[]; github:string; demo:string; screenshot:string; }
export const projects: Project[] = [
  { slug:'farmhouse-booking', number:'01', title:'Farmhouse Booking & Management System', category:'Booking / Operations', description:'A centralized application for reservation scheduling, payment tracking and financial reporting.', problem:'A farmhouse business needs to organize reservations by date and time slot while tracking advance payments, installments and outstanding balances.', solution:'Built an Angular booking calendar backed by ASP.NET Core Web APIs and PostgreSQL. Entity Framework Core handles data access and Docker Compose supports local database development.', features:['Interactive booking calendar','Date and time-slot reservations','Advance payments and installments','Outstanding balance tracking','Income and expense reports','CSV export'], stack:['Angular','C#','ASP.NET Core','PostgreSQL','EF Core','Docker'], architecture:['Angular','ASP.NET Core Web API','Entity Framework Core','PostgreSQL'], workflow:['Select a booking date and time slot.','Record advance payments or installments.','Track the outstanding balance.','Review income and expenses or export CSV.'], github:'', demo:'', screenshot:'' },
  { slug:'payment-diary', number:'02', title:'J G Habib Payment Diary', category:'Payments / Real-time', description:'A keyboard-first payment collection and reconciliation application with real-time multi-device updates.', problem:'A client needs to record daily collections efficiently and verify payment records against bank statements across multiple devices.', solution:'Built and maintained a React and Supabase application with customer search, fast keyboard entry, daily payment IDs, verification checkmarks and Supabase Realtime synchronization.', features:['Keyboard-first payment entry','Instant customer search','Automatic customer contact details','Enter-to-save','Daily payment IDs','Bank verification checkmarks','Filtered collection totals','Real-time updates across devices'], stack:['React','Supabase','Supabase Realtime'], architecture:['React','Supabase','Supabase Realtime','Multiple devices'], workflow:['Search for a customer.','Enter a payment and save using Enter.','Review daily collections and payment IDs.','Verify entries against bank statements.'], github:'', demo:'', screenshot:'' }
];
export const experience = [
  { title:'Freelance Full-Stack Developer', time:'1.5 years', place:'Hubballi, India', points:['Developed practical web applications for small businesses.','Built Angular and React interfaces and ASP.NET Core Web APIs.','Implemented payment tracking, reporting and real-time data synchronization.','Worked with PostgreSQL, Entity Framework Core and Docker Compose.'] },
  { title:'Technical Support Engineer', time:'Feb 2022 – Jul 2022', place:'', points:['Troubleshot technical and application-related issues.','Assisted users with software usage, configuration and technical queries.','Identified root causes and documented solutions.','Developed communication, problem-solving and customer-support skills.'] }
];
export const education = [
  { title:'B.E. — Artificial Intelligence & Machine Learning', institution:'G M Institute of Technology, Davangere', time:'Jan 2023 – Jun 2025', gpa:'7.9 / 10' },
  { title:'Diploma — Computer Science & Engineering', institution:'Government Polytechnic Hubli', time:'Jun 2018 – Nov 2021', gpa:'8.3 / 10' }
];
export const certifications = [ {title:'Machine Learning Internship',org:'Karunadu Technologies Pvt. Ltd.',url:''}, {title:'Full Stack Developer',org:'Sookshmas E-Learning Private Limited Company',url:''} ];
export const principles = [ {title:'Clean, maintainable code',text:'Readable, reusable and structured implementations.'}, {title:'Problem-first thinking',text:'Understand the business requirement before choosing the solution.'}, {title:'User-focused development',text:'Simplify workflows and make interfaces easier to use.'}, {title:'Continuous improvement',text:'Learn, debug and refine development practices.'} ];
