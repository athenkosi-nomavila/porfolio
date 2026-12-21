// All the text on the site lives here, so you can update it without touching the page layout.

export const profile = {
  name: "Athenkosi Nomavila",
  title: "Full-Stack Developer",
  label: "Full-stack developer · Java, Spring Boot, Angular",
  headline:
    "Hi, I'm Athenkosi. I make reliable web and mobile apps, from bank platforms to small business websites.",
  intro:
    "For three years at Absa, I helped build a digital account-opening platform in Ghana. It has processed more than 150 applications and was named 2nd runner-up for Absa's Bank Project of the Year. Now I'm freelancing and open to my next full-time role.",
  email: "athenkosinomavila@gmail.com",
  github: "https://github.com/athenkosi-nomavila",
  linkedin: "https://www.linkedin.com/in/athenkosi-nomavila",
  // Put your CV PDF in /public and set its path here (e.g. "/Athenkosi-Nomavila-CV.pdf") to show the "My CV" button.
  cv: null,
};

// The "Selected work" section near the top of the page.
export const selectedWork = {
  featured: {
    label: "Absa Ghana · Consultant developer, 2023 – 2026",
    title: "Digital account opening for corporate banking",
    description:
      "Replaced paper, in-branch applications with one online flow. I built upload checks with malware scanning, identity checks with live photo capture, PDF generation, and the portal staff use to approve applications.",
    facts: [
      { term: "Result", detail: "150+ applications, Project of the Year finalist" },
      { term: "Stack", detail: "Java 21, Spring Boot, Angular, MongoDB, OpenShift" },
    ],
  },
  others: [
    {
      label: "Absa · Pre-release",
      title: "AI scam checker",
      description:
        "A mobile app where people send a message, link or screenshot and learn whether it's a scam, then report it to Absa.",
      stack: "Ionic · Angular · Firebase · OpenAI",
    },
    {
      label: "Freelance · Live",
      title: "ATT Sporting Solutions",
      description: "Designed and built the website for a youth cricket company and its two programmes.",
      link: { label: "Visit attsporting.co.za", href: "https://attsporting.co.za" },
    },
  ],
};

// Not shown on the site right now (the redesign has no Skills section). Kept here in case it comes back.
export const skills = [
  { group: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "PHP", "SQL", "HTML & CSS"] },
  { group: "Frontend", items: ["Angular", "Ionic", "React", "Next.js", "Tailwind CSS", "Eleventy"] },
  { group: "Backend", items: ["Spring Boot", "REST APIs", "Microservices", "Laravel"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase", "Firebase"] },
  { group: "AI", items: ["OpenAI API integration", "Prompt design and guardrails"] },
  { group: "Delivery", items: ["Jenkins", "OpenShift", "Docker", "Cloudflare", "Git and GitHub", "Jira", "Confluence"] },
];

// Side projects. Add a screenshot by putting it in /public/projects and setting image, e.g. "/projects/studybud.png".
export const projects = [
  {
    name: "StudyBud",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    description:
      "Turns uploaded notes into quizzes and spaced-repetition flashcards.",
    href: "https://github.com/athenkosi-nomavila/StudyBud",
    image: null,
  },
  {
    name: "Store",
    stack: ["Laravel", "PHP", "MySQL", "PHPUnit"],
    description:
      "An online shop with every security control documented and tested.",
    href: "https://github.com/athenkosi-nomavila/store",
    image: null,
  },
  {
    name: "SecretsProtection",
    stack: ["Java"],
    description:
      "A timing attack that cracks a 2FA code in 60 guesses, and the fix.",
    href: "https://github.com/athenkosi-nomavila/SecretsProtection-",
    image: null,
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
