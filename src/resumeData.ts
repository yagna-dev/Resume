export interface SkillRow {
  label: string;
  value: string;
}

export interface EducationEntry {
  institution: string;
  period: string;
  degree: string;
  score: string;
}

export interface ProjectEntry {
  title: string;
  tags: string[];
  year: string;
  liveLabel: string;
  liveUrl: string;
  githubUrl: string;
  bullets: string[];
}

export interface InternshipEntry {
  title: string;
  organization: string;
  period: string;
  certificateUrl?: string;
  bullets: string[];
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  verifyUrl?: string;
}

export interface ResumeData {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  linkedinLabel: string;
  linkedinUrl: string;
  githubLabel: string;
  githubUrl: string;
  leetcodeLabel: string;
  leetcodeUrl: string;
  portfolioLabel: string;
  portfolioUrl: string;
  summary: string;
  skills: SkillRow[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  internships: InternshipEntry[];
  certifications: {
    left: CertificationEntry[];
    right: CertificationEntry[];
  };
  achievements: string[];
}

export const resumeData: ResumeData = {
  name: 'BITRA YAGNA NARAYANA',
  role: 'SOFTWARE DEVELOPER',
  email: 'yagnanarayanabitra@gmail.com',
  phone: '+91 9000647366',
  location: 'Chirala, Andhra Pradesh',
  linkedinLabel: 'LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/yagnanarayna/',
  githubLabel: 'GitHub',
  githubUrl: 'https://github.com/yagna-dev',
  leetcodeLabel: 'LeetCode',
  leetcodeUrl: 'https://leetcode.com/u/24A31A05IB/',
  portfolioLabel: 'Portfolio',
  portfolioUrl: 'https://yagna-portfolio-omega.vercel.app/',
  summary:
    'Computer Science undergraduate specializing in React.js frontend development, JavaScript/TypeScript, and AI-powered application prototyping. Proven ability to ship responsive web and mobile apps—including TRINETRA AI, a 1st-place hackathon-winning multilingual scam detection tool built with Gemini API. Certified Salesforce Platform Developer I and Microsoft Fabric Data Engineer Associate with hands-on exposure to cloud workflows and data analytics.',
  skills: [
    {
      label: 'Languages:',
      value: 'Java, Python, C, JavaScript (ES6+), SQL',
    },
    {
      label: 'Web Technologies:',
      value: 'React.js, HTML5, CSS3, REST APIs',
    },
    {
      label: 'Core Concepts:',
      value: 'Data Structures & Algorithms, Object-Oriented Programming (OOPs), Operating Systems, RDBMS',
    },
    {
      label: 'Developer Tools:',
      value: 'Git, GitHub, Salesforce Developer Console, Alteryx Designer',
    },
  ],
  education: [
    {
      institution: 'Pragati Engineering College (Autonomous)',
      period: '2024 - 2028',
      degree: 'B.Tech in Computer Science & Engineering',
      score: 'CGPA: 8.38 / 10',
    },
    {
      institution: 'Kendriya Vidyalaya',
      period: '2022 - 2024',
      degree: 'Intermediate (CBSE)',
      score: '84.0%',
    },
  ],
  projects: [
    {
      title: 'TRINETRA AI',
      tags: ['React', 'TypeScript', 'Gemini API', 'Google AI Studio', 'Android APK'],
      year: '2026',
      liveLabel: 'APK',
      liveUrl: 'https://github.com/yagna-dev/TRINETRA-AI/releases/tag/v1.0.0',
      githubUrl: 'https://github.com/yagna-dev/TRINETRA-AI',
      bullets: [
        'Engineered a real-time AI-powered scam and risk detection app for Telugu, Tenglish, and English SMS/WhatsApp messages using Gemini API.',
        'Implemented automated message risk classification that triggers distinct audio alert sounds for high-risk fraud and phishing threats.',
        'Integrated multimodal screenshot and image analysis to inspect captured media and flag hidden scam indicators in real time.',
      ],
    },
    {
      title: 'AI Snake Game',
      tags: ['React.js', 'TypeScript', 'Vite', 'Vercel'],
      year: '2025',
      liveLabel: 'Live',
      liveUrl: 'https://ai-generated-snake-game-with-react-ten-puce.vercel.app/',
      githubUrl: 'https://github.com/yagna-dev/AI-generated-Snake-game-with-React',
      bullets: [
        'Developed an interactive web application featuring real-time collision detection logic and automated score tracking.',
        'Utilized modular component architecture and efficient React state management for fluid gameplay performance.',
      ],
    },
    {
      title: 'SkillSwap – Student Skill Exchange Platform',
      tags: ['React.js', 'JavaScript', 'HTML/CSS', 'Client-Side State', 'Vercel'],
      year: '2025',
      liveLabel: 'Live',
      liveUrl: 'https://skill-swap-student-skill-exchange.vercel.app/',
      githubUrl: 'https://github.com/yagna-dev/SkillSwap-Student-Skill-Exchange',
      bullets: [
        'Architected a collaborative peer-to-peer web application facilitating technical skill sharing among college students.',
        'Integrated dynamic search indexing and tag-based filtering to match users instantly by domain interests.',
      ],
    },
    {
      title: 'Placement Eligibility Filter',
      tags: ['React.js', 'JavaScript', 'Filtering Logic', 'Vercel'],
      year: '2025',
      liveLabel: 'Live',
      liveUrl: 'https://placement-eligibility-filter.vercel.app/',
      githubUrl: 'https://github.com/yagna-dev/placement-eligibility-filter-',
      bullets: [
        'Engineered a dynamic filtering web tool to evaluate student eligibility against customizable academic benchmarks.',
        'Implemented complex multi-criteria logical filters in React state, streamlining placement evaluation workflows.',
        'Designed a fully responsive UI delivering seamless interaction across desktop and mobile devices.',
      ],
    },
  ],
  internships: [
    {
      title: 'AI for Sustainability Virtual Internship',
      organization: '1M1B & IBM SkillsBuild',
      period: 'May - July 2025',
      certificateUrl:
        'https://drive.google.com/file/d/1stV8MwO0rCTlC7fipg5K6B7vYQ8T0lp1/view?usp=drivesdk',
      bullets: [
        'Applied artificial intelligence concepts to analyze and construct predictive models for environmental data metrics.',
      ],
    },
    {
      title: 'ServiceNow Virtual Internship Program',
      organization: 'ServiceNow',
      period: 'May - July 2025',
      certificateUrl:
        'https://drive.google.com/file/d/1LXIC4b24li3DPEv0q4sk795BSNFgwFRy/view?usp=drivesdk',
      bullets: [
        'Configured ITSM modules and explored automated enterprise cloud workflows on the ServiceNow platform.',
      ],
    },
    {
      title: 'Quantum Computing & AWS Cloud Cohort',
      organization: 'CSC India / AWS',
      period: 'May - July 2025',
      certificateUrl:
        'https://drive.google.com/file/d/1h62Av6MwOtzrJ4iFP8WB8gqYKDqaeeCg/view?usp=drivesdk',
      bullets: [
        'Studied core quantum algorithms and explored AWS cloud infrastructure for hosting scalable web applications.',
      ],
    },
  ],
  certifications: {
    left: [
      {
        name: 'Salesforce Platform Developer I',
        issuer: 'Salesforce (2026)',
        verifyUrl:
          'https://drive.google.com/file/d/1LcAeeARveVlBcz-RKdCGFyCPrpxG9rRU/view?usp=drivesdk',
      },
      {
        name: 'Alteryx Designer Advanced Certification',
        issuer: 'Alteryx (2026)',
        verifyUrl:
          'https://drive.google.com/file/d/1aqY3KmjUlE0bWabwAdjnFR5jGre2hAfr/view?usp=drivesdk',
      },
      {
        name: 'Nasscom RDBMS for Data Science',
        issuer: 'FutureSkills Prime (2026)',
        verifyUrl:
          'https://drive.google.com/file/d/1BYCWjJpzFdINV1uypEFHO3LscOYImp2R/view?usp=drivesdk',
      },
    ],
    right: [
      {
        name: 'Microsoft Certified: Fabric Data Engineer Associate',
        issuer: 'Microsoft (2026)',
        verifyUrl:
          'https://drive.google.com/file/d/1A024TWMrXy5onV6zHV5oG6owymy-128k/view?usp=drivesdk',
      },
      {
        name: 'Python for Data Science',
        issuer: 'NPTEL (2025)',
        verifyUrl:
          'https://drive.google.com/file/d/1RHK77jgwBBZuz_9f6ezIPaIgRvudyvRf/view?usp=drivesdk',
      },
      {
        name: 'Privacy & Security in Online Social Media',
        issuer: 'NPTEL (2026)',
        verifyUrl:
          'https://drive.google.com/file/d/1FB7FlTLLn9YEQspXVUlpr7C-4k_HwPES/view?usp=drivesdk',
      },
    ],
  },
  achievements: [
    '1st Place — KIET × 1M1B Hackathon (in collaboration with IBM, 2026): Designed and built TRINETRA AI during an 8-hour team hackathon sprint, delivering a real-time AI-powered scam and risk detection app.',
    'Technical Presenter & Problem Solver: Delivered a classroom seminar on "The Anatomy of a Successful Salesforce Capstone Project" to 60+ peers and actively practices Data Structures & Algorithms in Python on LeetCode and HackerRank.',
    '100-Day LeetCode Streak: Maintained a 100-day continuous coding streak on LeetCode, strengthening Data Structures & Algorithms and problem-solving consistency in Python.',
    '2nd Place — Video Editing Challenge (STRIDES Technical Fest): Secured 2nd place in the video editing competition at STRIDES, a national-level technical symposium.',
  ],
};

export function formatResumePlainText(data: ResumeData): string {
  const lines: string[] = [
    data.name,
    data.role,
    `${data.email} | ${data.phone} | ${data.location} | ${data.linkedinUrl} | ${data.githubUrl} | ${data.leetcodeUrl} | ${data.portfolioUrl}`,
    '',
    'PROFESSIONAL SUMMARY',
    data.summary,
    '',
    'TECHNICAL SKILLS',
    ...data.skills.map((skill) => `${skill.label} ${skill.value}`),
    '',
    'EDUCATION',
    ...data.education.flatMap((edu) => [
      `${edu.institution} (${edu.period})`,
      `${edu.degree} | ${edu.score}`,
    ]),
    '',
    'KEY PROJECTS',
    ...data.projects.flatMap((project) => [
      `${project.title} [${project.tags.join(', ')}] (${project.year}) | ${project.liveLabel}: ${project.liveUrl} | GitHub: ${project.githubUrl}`,
      ...project.bullets.map((bullet) => `- ${bullet}`),
    ]),
    '',
    'VIRTUAL INTERNSHIPS',
    ...data.internships.flatMap((item) => [
      `${item.title} | ${item.organization} (${item.period})${item.certificateUrl ? ` | Certificate: ${item.certificateUrl}` : ''}`,
      ...item.bullets.map((bullet) => `- ${bullet}`),
    ]),
    '',
    'CERTIFICATIONS',
    ...data.certifications.left.map((cert, idx) => {
      const right = data.certifications.right[idx];
      const leftText = `${cert.name} - ${cert.issuer}${cert.verifyUrl ? ` (Verify: ${cert.verifyUrl})` : ''}`;
      if (!right) {
        return leftText;
      }
      const rightText = `${right.name} - ${right.issuer}${right.verifyUrl ? ` (Verify: ${right.verifyUrl})` : ''}`;
      return `${leftText} | ${rightText}`;
    }),
    '',
    'ACHIEVEMENTS',
    ...data.achievements.map((item) => `- ${item}`),
  ];

  return lines.join('\n');
}
