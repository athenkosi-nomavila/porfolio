// All the text on the site lives here, so you can update it without touching the page layout.

export const profile = {
  name: "Athenkosi Nomavila",
  title: "Full-Stack Developer",
  tagline:
    "I build secure, reliable software for banking and beyond, and I care about keeping everyday people safe online.",
  email: "athenkosinomavila@gmail.com",
  github: "https://github.com/athenkosi-nomavila",
  linkedin: "https://www.linkedin.com/in/athenkosi-nomavila",
};

export const about = [
  "Three years of commercial experience building banking software. I helped build Absa Ghana's digital account-opening platform from inception to production, named 2nd runner-up for Absa's Bank Project of the Year, and built an AI-powered cybersecurity app that helps people spot scams.",
  "Outside banking, I deliver freelance websites and ship personal projects in Next.js, Laravel and Python. Having had a close call with a scam myself, I'm driven to protect everyday users from fraud and cyberattacks.",
];

export const skills = [
  { group: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "PHP", "SQL", "HTML & CSS"] },
  { group: "Frontend", items: ["Angular", "Ionic", "React", "Next.js", "Tailwind CSS", "Eleventy"] },
  { group: "Backend", items: ["Spring Boot", "REST APIs", "Microservices", "Laravel"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Firebase"] },
  { group: "AI", items: ["OpenAI API integration", "Prompt design and guardrails"] },
  { group: "Delivery", items: ["Jenkins", "OpenShift", "Docker", "Cloudflare", "Git and GitHub", "Jira", "Confluence"] },
];

export const experience = [
  {
    role: "Freelance Web Developer",
    company: "ATT Sporting Solutions (Pty) Ltd",
    dates: "Nov 2026 – Present",
    stack: "Eleventy, Tailwind CSS, JavaScript, Cloudflare",
    link: { label: "attsporting.co.za", href: "https://attsporting.co.za" },
    points: [
      "Designed and built the live website for a youth cricket development company and its two programmes, the Irish Cricket Academy and the Youth Test Series.",
      "Kept page content in structured data files, so text and contact details can change without touching templates.",
      "Set up Cloudflare hosting with a preview link for every pull request and automatic publishing on merge.",
    ],
  },
  {
    role: "Consultant Developer",
    company: "Khabane Majestic Consulting (placed at Absa)",
    dates: "Jul 2023 – Oct 2026",
    projects: [
      {
        name: "Absa Ghana: Corporate & Investment Banking online account opening",
        stack: "Java 21, Spring Boot, Angular, TypeScript, MongoDB, microservices, Jenkins, OpenShift",
        points: [
          "Helped take a fully digital account-opening platform from inception to production, replacing a paper-based, in-branch process. It has processed 150+ applications and was 2nd runner-up for Absa's Bank Project of the Year.",
          "Built document validation and integrated a third-party malware scanner, stopping suspicious uploads before they reached reviewers.",
          "Integrated Ghana's home affairs system for identity verification with live photo capture, so applicants no longer needed an in-person visit.",
          "Built automatic PDF generation so applicants could review and confirm their application before approval.",
          "Built the reviewer portal that Relationship Managers and senior staff now use daily to review documents, request information and approve applications remotely.",
        ],
      },
      {
        name: "Absa cybersecurity mobile app (pre-release)",
        stack: "Ionic, Angular, Firebase, Java, Spring Boot, OpenAI API",
        points: [
          "Built an AI chatbot that checks text, links and images for scams, with prompt guardrails that keep answers on cybersecurity and limit hallucination.",
          "Built an Android scanner that flags untrusted installed apps, steering stakeholders away from more invasive scanning.",
          "Built a scam-reporting flow that feeds Absa's content management portal, where the team reviews reports and replies to the user.",
        ],
      },
    ],
  },
  {
    role: "Technical Mentor and Bootcamp Volunteer",
    company: "WeThinkCode",
    dates: "May 2022 – Dec 2022",
    points: [
      "Mentored 8 first-year students through check-ins, workshops on topics they found hard, and one-on-ones on their progress and well-being.",
      "Helped select students, mentored bootcampers and reviewed group projects.",
    ],
  },
];

export const projects = [
  {
    name: "StudyBud",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    description:
      "A study app that turns uploaded notes into study notes, quizzes and spaced-repetition flashcards, with progress tracked by module. Everything is built except the hookup to a live AI API.",
    href: "https://github.com/athenkosi-nomavila/StudyBud",
  },
  {
    name: "Store",
    stack: ["Laravel", "PHP", "MySQL", "PHPUnit"],
    description:
      "A complete online store with search, categories and an admin area. Hardened against SQL injection, XSS, CSRF and malicious uploads, with each control documented and covered by tests.",
    href: "https://github.com/athenkosi-nomavila/store",
  },
  {
    name: "SecretsProtection",
    stack: ["Java"],
    description:
      "A demo of a timing attack that recovers a 6-digit 2FA code in at most 60 guesses, alongside the constant-time fix.",
    href: "https://github.com/athenkosi-nomavila/SecretsProtection-",
  },
];

// The earlier projects, each with a Loom walkthrough. Check each video matches its project.
export const earlierProjects = [
  {
    name: "CalCorner",
    description: "Scrapes cricket fixtures with JSDOM and adds them to Google Calendar through Google APIs.",
    loom: "https://www.loom.com/embed/9766a9278ac24dacbbd21cbf1a113f87?sid=9de22041-2f95-405d-b6fb-81056039b9e8",
  },
  {
    name: "SnapExchange",
    description: "A mobile currency converter that takes amounts by camera, text or voice.",
    loom: "https://www.loom.com/embed/19d66eb756724041b496459f667802ca?sid=ba357b58-3a65-4c66-bcdf-8660b2bbbfaf",
  },
  {
    name: "SmartCasa",
    description: "Opens a garage door through a Raspberry Pi, using reed switches to report whether it is open.",
    loom: "https://www.loom.com/embed/3c2f2ca01b4c40bbae6922d616a3895d?sid=8846f3bd-96fb-453e-9738-f663eda3cc04",
  },
  {
    name: "Load-Shedding Indicator",
    description: "A Raspberry Pi wired to the power supply that shows live power status on a web page.",
    loom: "https://www.loom.com/embed/21fdda05d04643ce86dc354c4f344e91",
  },
];
