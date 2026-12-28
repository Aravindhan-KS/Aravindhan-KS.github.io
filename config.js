/**
 * Portfolio Configuration
 * Edit this file to customize your name, bio, projects, links, CV, Discord status, and stats.
 */
window.PORTFOLIO_CONFIG = {
  name: "Aravindhan S",
  subtitle:
    "Independent developer and designer focused on fast, tactile web experiences, clean systems, and thoughtful visual craft.",

  /**
   * Live Discord Status (Free Tier via Lanyard API — works on GitHub Pages!)
   * 1. Join the Lanyard Discord server (discord.gg/lanyard) with your Discord account.
   * 2. Paste your Discord User ID below (e.g. "123456789012345678").
   * Leave empty "" to use a random status from fallbackStatuses instead.
   */
  discordUserId: "716623608096489535",
  fallbackStatuses: [
    "Shipping small experiments on the web",
    "Tinkering with vector fields & shaders",
    "Caffeine-powered problem solving",
    "Reading docs & breaking things locally",
    "Currently offline — probably touching grass",
  ],

  aboutLead:
    "I build software that feels intentional—balancing technical performance with quiet, durable aesthetics.",
  aboutBody:
    "Currently exploring interactive web graphics, developer tools, and photography. Everything on this page is static HTML, CSS, and vanilla JS—engineered to deploy straight to GitHub Pages.",

  focus: [
    "Frontend Architecture",
    "Interactive Web Graphics",
    "Design Systems",
    "Performance & Accessibility",
  ],

  tools: [
    "TypeScript / JavaScript",
    "HTML5 Canvas & WebGL",
    "CSS Grid & Motion",
    "Git & GitHub Pages",
  ],

  email: "aravindhanks2005@example.com",

  /**
   * Place your CV PDF at ./assets/cv.pdf (or link to an external URL).
   */
  cvUrl: "./assets/cv.pdf",
  cvLabel: "View CV",

  socials: [
    { label: "GitHub", url: "https://github.com/Aravindhan-KS" },
    { label: "LinkedIn", url: "https://linkedin.com/in/aravindhan-ks" },
  ],

  projects: [
    {
      title: "Project One",
      year: "2026",
      tag: "Web App",
      description:
        "A fast, keyboard-first workspace tool built with zero external runtime dependencies.",
      url: "https://github.com/yourusername/project-one",
    },
    {
      title: "Project Two",
      year: "2025",
      tag: "Interactive",
      description:
        "Procedural canvas experiments exploring natural motion, grain, and tactile physics.",
      url: "https://github.com/yourusername/project-two",
    },
    {
      title: "Project Three",
      year: "2025",
      tag: "Open Source",
      description:
        "Lightweight CLI utility for optimizing static assets before deploying to GitHub Pages.",
      url: "https://github.com/yourusername/project-three",
    },
    {
      title: "Project Four",
      year: "2024",
      tag: "Photography",
      description:
        "Minimalist photo journal with EXIF metadata, responsive WebP delivery, and darkroom tones.",
      url: "https://github.com/yourusername/project-four",
    },
  ],

  /**
   * Previous Year Stats (displayed on stats.html)
   */
  statsYear: "2026 Year in Review",
  statsSubtitle:
    "A snapshot of code shipped, experiments built, and time spent learning over the past year.",
  statsOverview: [
    { label: "Commits Pushed", value: "842", note: "Across 14 repositories" },
    { label: "Projects Shipped", value: "9", note: "Web apps, tools & experiments" },
    { label: "Hours Coding", value: "1,120", note: "Tracked via editor" },
    { label: "Books & Papers", value: "18", note: "Systems, design & fiction" },
  ],
  statsBreakdown: [
    { label: "TypeScript / JavaScript", value: "48%", percent: 48 },
    { label: "Python", value: "24%", percent: 24 },
    { label: "HTML / CSS / Canvas", value: "18%", percent: 18 },
    { label: "Shell & Config", value: "10%", percent: 10 },
  ],
};
