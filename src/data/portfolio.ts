/**
 * Everything the site says about Govind. The projects are in projects.ts.
 * Change a fact here and every page follows.
 */

export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export const profile = {
  first: 'Govind',
  last: 'Raj',
  name: 'Govind Raj',
  role: 'Forward Deployed Engineering Enthusiast',
  intro:
    'I like building close to the people who will use the software. I make the tool, put it online, and keep fixing it once real work goes through it.',
  facts: 'Third-year B.Tech student in Computer Science (AI & ML) at KIIT, Bhubaneswar.',
  open: 'I am looking for a Forward Deployed Engineer internship.',
  place: 'Based in Bhubaneswar, India, and open to moving.',
  phone: '+91 93411 98702',
  email: 'contactgovindtech@gmail.com',
  linkedin: 'https://www.linkedin.com/in/govind-raj2607/',
  github: 'https://github.com/govindtech-official',
  portrait: {
    src: asset('portrait-720.webp'),
    srcSet: `${asset('portrait-420.webp')} 420w, ${asset('portrait-720.webp')} 720w, ${asset('portrait-1254.webp')} 1254w`,
    alt: 'Govind Raj in a blue denim jacket, looking at the camera',
  },
};

/** The same project, explained for three different people. */
export type Audience = 'recruiter' | 'engineer' | 'customer';

export const audiences: { id: Audience; name: string; gets: string }[] = [
  { id: 'recruiter', name: 'Recruiter', gets: 'What I built and how it went' },
  { id: 'engineer', name: 'Engineer', gets: 'How it works, what was hard' },
  { id: 'customer', name: 'Customer', gets: 'What it would do for you' },
];

export const experience = [
  {
    when: 'May to July 2026',
    title: 'EXSOLVIA',
    role: 'SDE Intern',
    text: 'I joined after working on the company website in February and March 2026, in Next.js, TypeScript and SCSS. I worked on the homepage, the hero animation and the styles of the admin panel.',
  },
];

export const education = [
  {
    when: '2024 to 2028',
    title: 'KIIT, Bhubaneswar',
    role: 'B.Tech, Computer Science and Engineering (AI & ML)',
    text: 'Kalinga Institute of Industrial Technology. Data structures and algorithms, databases, operating systems, computer networks and machine learning.',
  },
  {
    when: '2024 to now',
    title: 'IIT Patna',
    role: 'B.Sc., Computer Science and Data Analytics',
    text: 'Studied alongside the B.Tech.',
  },
];

/** Listed the way a film lists its crew: the job on the left, the names on the right. */
export const skills: { job: string; names: string[] }[] = [
  { job: 'Data', names: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firestore', 'Google Sheets'] },
  { job: 'Languages', names: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'Bash'] },
  { job: 'Web', names: ['Next.js', 'React', 'Node.js', 'HTML', 'CSS'] },
  { job: 'Connecting systems', names: ['REST APIs', 'Google Sheets API', 'OAuth 2.0', 'Postman'] },
  { job: 'AI', names: ['Prompt design', 'LangChain', 'OpenAI API'] },
  { job: 'Hosting', names: ['Cloudflare Workers', 'Vercel', 'Render', 'Netlify', 'Supabase', 'Firebase'] },
  { job: 'Every day', names: ['Git', 'Linux command line', 'Reading logs'] },
];

export const certificates: { by: string; name: string; when: string }[] = [
  { by: 'Oracle University', name: 'OCI 2025 Certified AI Foundations Associate', when: 'Nov 2025' },
  { by: 'Anthropic', name: 'AI Fluency for Students', when: 'Jun 2026' },
  { by: 'Salesforce Trailhead', name: 'Artificial Intelligence Fundamentals', when: '2026' },
  { by: 'InternsElite', name: 'Java and Android Development Training', when: 'Jul 2026' },
  { by: 'Deloitte, on Forage', name: 'Technology Job Simulation: Coding and Development', when: 'Nov 2025' },
  { by: 'IIT Patna', name: 'Foundation Level Credit Requirements, Computer Science and Data Analytics', when: 'Sep 2025' },
];

export const tookPart: { by: string; name: string; when: string }[] = [
  { by: 'HCL GUVI', name: 'India AI Impact Buildathon', when: 'Feb 2026' },
  { by: 'KIIT', name: 'Konverge Hackathon', when: 'Feb 2026' },
  { by: 'HCL GUVI', name: 'Become a 360° Web Developer Workshop', when: 'Mar 2026' },
  { by: 'Unstop', name: 'Tata Imagination Challenge', when: 'Nov 2026' },
];
