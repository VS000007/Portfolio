/**
 * ============================================================================
 *  VARNIT SHARMA — PORTFOLIO DATA (EASY TO EDIT!)
 *  --------------------------------------------------------------------------
 *  Edit any text, GitHub links, college info, projects, or skills right here.
 *  Every change automatically updates both the walking world AND the
 *  interactive pop-up cards when a recruiter clicks a section!
 * ============================================================================
 */

export const PROFILE = {
  greeting: 'नमस्ते',
  name: 'Varnit Sharma',
  title: 'CSE (AI) • 2nd Year Student',
  tagline: 'Exploring Artificial Intelligence, Systems & Interactive Web Craft.',
  location: 'India',
  links: {
    github: 'https://github.com/your-github-username',
    linkedin: 'https://linkedin.com/in/your-linkedin-username',
    email: 'mailto:varnit@example.com',
    resume: '#', // Replace with your Google Drive / PDF resume link
  },
};

// Continuous Open-World Road Chapters — Varnit physically walks from Stop 01 → 06!
export const STORY_CHAPTERS = [
  {
    id: 'intro',
    badge: '01',
    label: 'About Me',
    hindi: 'परिचय',
    color: '#d85537',
    landmark: 'Village Gate',
    signText: 'START',
    bg: '/art/bg_village.jpg',
    dialogue:
      "Namaste! I'm Varnit Sharma — a 2nd year CSE (AI) student. Walk with me down this road as we pass my college, workshop, skills, and more. Click any card to inspect details!",
    ctaLabel: 'Open Personal Profile',
    highlights: [
      '2nd Year B.Tech CSE (Artificial Intelligence)',
      'Builder of AI models & interactive web apps',
      'Click "Open Personal Profile" for full bio',
    ],
    details: {
      kind: 'about',
      subtitle: 'Who I Am & How I Work',
      bio: 'I am a curious, discipline-driven Computer Science & Artificial Intelligence student who loves turning ideas into working systems—combining strong algorithmic thinking with clean, engaging user interfaces.',
      cards: [
        {
          title: 'Current Focus',
          tag: 'AI & SYSTEMS',
          accent: '#d85537',
          desc: 'Strengthening Data Structures, Machine Learning foundations, Python automation, and full-stack React web development.',
        },
        {
          title: 'Builder Mindset',
          tag: 'APPROACH',
          accent: '#e5a430',
          desc: 'I learn by shipping real projects—breaking hard problems down, testing quickly, and polishing both logic and visuals.',
        },
        {
          title: 'Interests Beyond Code',
          tag: 'PERSONAL',
          accent: '#469e54',
          desc: 'Replace this with your hobbies, favorite games, clubs, sports, or books anytime in portfolioData.js!',
        },
        {
          title: 'Open To Opportunities',
          tag: 'AVAILABILITY',
          accent: '#3c99d4',
          desc: 'Always excited for internships, hackathons, research collaborations, and creative software teams.',
        },
      ],
    },
  },
  {
    id: 'education',
    badge: '02',
    label: 'Institution',
    hindi: 'शिक्षा व संस्थान',
    color: '#e5a430',
    landmark: 'Academy Pavilion',
    signText: 'COLLEGE',
    bg: '/art/bg_academy.jpg',
    dialogue:
      'Passing by my institution! Studying Computer Science & Artificial Intelligence gives me strong fundamentals in math, algorithms, and core engineering.',
    ctaLabel: 'View Academics & College',
    highlights: [
      'Your College / University Name (edit anytime)',
      'B.Tech CSE (AI) • 2nd Year (2024 – 2028)',
      'Core: DSA, OOP, DBMS, OS & AI Math',
    ],
    details: {
      kind: 'education',
      subtitle: 'Institution, Degree & Academic Record',
      cards: [
        {
          period: '2024 – 2028 (Current: 2nd Year)',
          institution: 'Your College / University Name',
          degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence)',
          score: 'CGPA: X.XX / 10.0',
          accent: '#e5a430',
          points: [
            'Relevant Coursework: Data Structures & Algorithms, OOP, DBMS, Computer Architecture, Discrete Math & Linear Algebra.',
            'Active in coding clubs, AI study circles, or campus hackathons (add your specifics here).',
          ],
        },
        {
          period: '2022 – 2024',
          institution: 'Your Senior Secondary School Name',
          degree: 'Class XII (PCM + Computer Science)',
          score: 'Score: XX.X%',
          accent: '#469e54',
          points: [
            'Strong foundation in Physics, Mathematics, and Programming fundamentals.',
            'Add awards, olympiads, or leadership roles here.',
          ],
        },
      ],
    },
  },
  {
    id: 'projects',
    badge: '03',
    label: 'Projects',
    hindi: 'गिटहब प्रोजेक्ट्स',
    color: '#3c99d4',
    landmark: 'Open-Source GitHub Hub',
    signText: 'GITHUB',
    bg: '/art/bg_github.jpg',
    dialogue:
      'Here is my workshop! Click the button to drop down my GitHub project cards—every repo, tech stack, and live demo link lives right inside.',
    ctaLabel: 'Drop GitHub Project Cards',
    highlights: [
      'AI / Machine Learning Experiments',
      'Full-Stack & Interactive 3D Web Builds',
      'Click to open GitHub Project Cards ↓',
    ],
    details: {
      kind: 'projects',
      subtitle: 'Featured GitHub Repositories & Active Builds (Easily Editable)',
      githubProfile: 'https://github.com/your-github-username',
      cards: [
        {
          title: 'AI Study / Assistant Project',
          status: 'ACTIVE BUILD',
          accent: '#3c99d4',
          description:
            'Replace with your real AI/ML project! Explain the problem it solves, dataset/model used, and measurable impact.',
          tech: ['Python', 'PyTorch', 'FastAPI', 'React'],
          stars: 'Repo Placeholder',
          githubUrl: 'https://github.com/your-github-username/project-1',
          liveUrl: '',
        },
        {
          title: 'Interactive 3D Portfolio World',
          status: 'LIVE',
          accent: '#d85537',
          description:
            'This cel-shaded interactive portfolio combining a rotating 3D miniature globe, animated character guide, and smooth parallax storytelling.',
          tech: ['React', 'Three.js', 'Vite', 'CSS Animation'],
          stars: 'Portfolio Build',
          githubUrl: 'https://github.com/your-github-username/portfolio',
          liveUrl: 'http://localhost:5173/',
        },
        {
          title: 'Computer Vision / Data Tool',
          status: 'COMING SOON',
          accent: '#469e54',
          description:
            'Placeholder slot for your next OpenCV, NLP, or full-stack GitHub repository. Edit this card right inside portfolioData.js.',
          tech: ['Python', 'OpenCV', 'NumPy', 'Streamlit'],
          stars: 'Editable Slot',
          githubUrl: 'https://github.com/your-github-username/project-3',
          liveUrl: '',
        },
        {
          title: 'Hackathon / Web App Build',
          status: 'COMING SOON',
          accent: '#e5a430',
          description:
            'Another ready-to-fill project slot showcasing APIs, databases, or team hackathon achievements.',
          tech: ['JavaScript', 'Node.js', 'MongoDB', 'Git'],
          stars: 'Editable Slot',
          githubUrl: 'https://github.com/your-github-username/project-4',
          liveUrl: '',
        },
      ],
    },
  },
  {
    id: 'skills',
    badge: '04',
    label: 'Skills',
    hindi: 'तकनीकी कौशल',
    color: '#469e54',
    landmark: 'AI & Tech Campus',
    signText: 'SKILLS',
    bg: '/art/bg_techlab.jpg',
    dialogue:
      'Every journey needs reliable tools! Click to inspect my programming languages, AI/ML stack, web technologies, and proficiency levels.',
    ctaLabel: 'Open Skill Deck',
    highlights: [
      'Languages: Python, C/C++, JavaScript',
      'AI / ML: NumPy, Pandas, Scikit-learn',
      'Web & Tools: React, Three.js, Git, Linux',
    ],
    details: {
      kind: 'skills',
      subtitle: 'Working Tech Stack & Core Strengths',
      cards: [
        {
          group: 'Languages',
          accent: '#469e54',
          skills: [
            { name: 'Python', level: 88 },
            { name: 'C / C++', level: 80 },
            { name: 'JavaScript (ES6+)', level: 82 },
          ],
        },
        {
          group: 'AI & Data Science',
          accent: '#3c99d4',
          skills: [
            { name: 'NumPy / Pandas', level: 78 },
            { name: 'Machine Learning Basics', level: 72 },
            { name: 'Prompting & LLM APIs', level: 85 },
          ],
        },
        {
          group: 'Web & Engineering',
          accent: '#d85537',
          skills: [
            { name: 'React / Vite', level: 80 },
            { name: 'Three.js / UI Motion', level: 74 },
            { name: 'Git / GitHub / Linux', level: 82 },
          ],
        },
      ],
    },
  },
  {
    id: 'experience',
    badge: '05',
    label: 'Experience',
    hindi: 'अनुभव व सफर',
    color: '#7c5fd4',
    landmark: 'Milestone Bridge',
    signText: 'JOURNEY',
    bg: '/art/bg_workshop.jpg',
    dialogue:
      'Crossing the Milestone Bridge! Here are my hackathons, hands-on engineering growth, coding practice, and achievements along the road.',
    ctaLabel: 'Open Experience Cards',
    highlights: [
      'Hackathons & College Tech Events',
      'Open-Source & Self-Driven AI Builds',
      'Click to explore full timeline cards',
    ],
    details: {
      kind: 'experience',
      subtitle: 'Hands-On Experience, Hackathons & Milestones',
      cards: [
        {
          role: 'Independent AI & Web Developer',
          org: 'Personal Projects & GitHub',
          period: '2024 – Present',
          accent: '#7c5fd4',
          points: [
            'Building interactive web experiences and applied AI experiments from scratch.',
            'Learning clean architecture, version control, and deployment workflows.',
          ],
        },
        {
          role: 'Hackathon / Tech Club Slot',
          org: 'Your College / Event Name',
          period: 'Edit Date Here',
          accent: '#e5a430',
          points: [
            'Add your hackathon participation, wins, open-source PRs, or internship role here.',
            'Mention technologies used and concrete outcomes.',
          ],
        },
        {
          role: 'DSA & Problem Solving',
          org: 'LeetCode / CodeChef / GeeksforGeeks',
          period: 'Ongoing',
          accent: '#469e54',
          points: [
            'Update with your solved count, contest rating, or profile link anytime.',
          ],
        },
      ],
    },
  },
  {
    id: 'connect',
    badge: '06',
    label: 'Connect',
    hindi: 'संपर्क करें',
    color: '#d95367',
    landmark: 'Village Square',
    signText: 'CONNECT',
    bg: '/art/bg_village.jpg',
    dialogue:
      "We've reached the sunlit square! Thank you for walking through my portfolio. Let's connect for internships, hackathons, or exciting AI collaborations!",
    ctaLabel: 'Open Contact Links',
    highlights: [
      'GitHub • LinkedIn • Email',
      'Resume PDF Download Slot',
      'Open to internships & collaborations',
    ],
    details: {
      kind: 'connect',
      subtitle: 'Reach Out & Explore My Active Links',
      cards: [
        {
          label: 'GitHub',
          handle: '@your-github-username',
          desc: 'Browse my source code, commits, and AI experiments.',
          href: 'https://github.com/your-github-username',
          accent: '#1e2828',
        },
        {
          label: 'LinkedIn',
          handle: 'Varnit Sharma',
          desc: 'Connect for internships, research, and collaborations.',
          href: 'https://linkedin.com/in/your-linkedin-username',
          accent: '#2c78b8',
        },
        {
          label: 'Email',
          handle: 'varnit@example.com',
          desc: 'Direct message for projects, opportunities, or feedback.',
          href: 'mailto:varnit@example.com',
          accent: '#d85537',
        },
        {
          label: 'Resume PDF',
          handle: 'Download / View CV',
          desc: 'Attach your Google Drive or PDF resume link in portfolioData.js.',
          href: '#',
          accent: '#e5a430',
        },
      ],
    },
  },
];

export const PLANET_ZONES = STORY_CHAPTERS;
