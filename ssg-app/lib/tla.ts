export const CIA_COMMISSION_ID = "84fb970e-9737-42bd-9672-7641d1572331";

export const TLA_SEASON = "Season 14";
export const TLA_ACADEMIC_YEAR = "A.Y. 2026–2027";

export const TLA_FACEBOOK_URL = "https://www.facebook.com/TechnologianLeadersAcademy";
export const TLA_EMAIL_OFFICIAL = "tla@cit.edu";
export const TLA_EMAIL_SEASON14 = "season14tla@gmail.com";

export const TLA_SLOGAN = "Don’t just be a Technologian, be a Technologian Leader!";

export const TLA_ABOUT = [
  "The Technologian Leaders Academy (TLA) is the premier leadership and character development program of Cebu Institute of Technology - University under the Supreme Student Government’s Commission on Internal Affairs (CIA), spanning one full academic year.",
  "Inspired by the Ramon Aboitiz Foundation Inc. (RAFI) Young Minds Academy Program, TLA equips aspiring Technologians with values-driven leadership, public speaking, sustainability literacy, and community project management skills.",
  "Its impact has extended beyond campus, inspiring several universities and schools across Cebu to establish their own student leadership academies.",
];

export const TLA_INSPIRED_SCHOOLS = [
  "Cebu Normal University (CNU)",
  "Cebu Technological University (CTU)",
  "Argao National High School",
  "University of San Carlos (USC)",
  "University of San Jose-Recoletos (USJ-R)",
];

export const TLA_VISION =
  "A university with competent, resilient, and accountable student leaders equipped with the necessary values and skills in terms of service.";

export const TLA_MISSION =
  "To inculcate values and improve the skills of Technologians through leadership and character development activities to become student leaders with passion, empathy, wisdom, and integrity in everything they do.";

export const TLA_GOALS = [
  "Fuel the passion of every interested Technologian to serve and lead.",
  "Instill the love for empathy, both towards others and oneself.",
  "Fostering a compassionate and nurturing environment where individuals can grow and flourish.",
  "Provide knowledge to further develop wisdom through activities and reflections.",
  "Embed the importance of honesty, accountability, and rectitude to produce Technologian leaders with integrity.",
];

export const TLA_THEME = {
  title: "Sustainable Solutions",
  description:
    "TLA Season 14 challenges fellows to design regenerative, community-centered projects that create lasting positive impact across four core fields of focus.",
  fieldsOfFocus: [
    {
      title: "Education and Research",
      description:
        "Expanding access to learning resources, academic mentorship, and student-led innovation.",
    },
    {
      title: "Environmental Care",
      description:
        "Championing campus and community sustainability, waste reduction, and ecological stewardship.",
    },
    {
      title: "Health and Safety",
      description:
        "Promoting physical well-being, mental health awareness, and safer student spaces.",
    },
    {
      title: "Socio-Economic Development",
      description:
        "Empowering communities through livelihood, civic engagement, and inclusive support initiatives.",
    },
  ],
};

export interface TlaJourneyItem {
  year: "2026" | "2027";
  date: string;
  phase: string;
  title: string;
  summary: string;
}

export const TLA_JOURNEY: TlaJourneyItem[] = [
  {
    year: "2026",
    date: "Oct 14–21",
    phase: "Recruitment",
    title: "Application Period",
    summary:
      "Call for aspiring Technologian student leaders to apply and join the Season 14 cohort.",
  },
  {
    year: "2026",
    date: "Nov 14",
    phase: "Onboarding",
    title: "Ignition: MOA Signing and Orientation",
    summary:
      "Formal onboarding of Season 14 fellows through the Memorandum of Agreement signing, program orientation, and commitment to servant leadership.",
  },
  {
    year: "2026",
    date: "Nov 21",
    phase: "Module 1",
    title: "TetraMap",
    summary:
      "Self-discovery and communication framework helping fellows understand diverse perspectives and collaborate effectively across teams.",
  },
  {
    year: "2026",
    date: "Dec 12",
    phase: "Module 2",
    title: "Team Dynamics",
    summary:
      "Hands-on collaborative exercises that strengthen trust, shared accountability, and synergy among student leaders.",
  },
  {
    year: "2027",
    date: "Jan 30",
    phase: "Module 3",
    title: "Principles of Public Speaking",
    summary:
      "Practical training on persuasive communication, stage presence, and articulating advocacies with clarity and confidence.",
  },
  {
    year: "2027",
    date: "Feb 20",
    phase: "Module 4",
    title: "Sustainability Talks",
    summary:
      "Insightful sessions on regenerative thinking and sustainable solutions grounded in real community needs.",
  },
  {
    year: "2027",
    date: "Feb 20",
    phase: "Module 5",
    title: "Fundamentals of Project Management",
    summary:
      "End-to-end project planning, resource management, risk assessment, and execution strategies for student-led initiatives.",
  },
  {
    year: "2027",
    date: "Mar 20",
    phase: "Micro-Module",
    title: "Kumustahan and Project Consultation",
    summary:
      "Guided mentorship and wellness check-in to refine project proposals and support fellows ahead of their defense.",
  },
  {
    year: "2027",
    date: "Apr 3",
    phase: "Module 6",
    title: "Project Presentation and Defense",
    summary:
      "Fellows pitch and defend their Sustainable Solutions project proposals before panelists and mentors.",
  },
  {
    year: "2027",
    date: "Apr 4–May 7",
    phase: "Implementation",
    title: "Project Implementation",
    summary:
      "Month-long execution of approved community and campus projects across the four Fields of Focus.",
  },
  {
    year: "2027",
    date: "May 8",
    phase: "Culmination",
    title: "Graduation Ceremony",
    summary:
      "Celebration of Season 14 graduates who completed the academy’s formation modules and community project implementation.",
  },
];

export interface TlaBrochureSpread {
  src: string;
  pageNumber: number;
  title: string;
  caption: string;
}

export const TLA_BROCHURE_SPREADS: TlaBrochureSpread[] = [
  {
    src: "/tla/brochure-cover.png",
    pageNumber: 1,
    title: "Official Cover",
    caption:
      "Technologian Leaders Academy Season 14 prospectus cover featuring CIT-U, SSG, and Commission on Internal Affairs seals.",
  },
  {
    src: "/tla/brochure-about.png",
    pageNumber: 2,
    title: "About TLA & Slogan",
    caption:
      "Overview of the one-year leadership and character development program inspired by RAFI’s Young Minds Academy.",
  },
  {
    src: "/tla/brochure-vision-mission.png",
    pageNumber: 3,
    title: "Vision, Mission & Goals",
    caption:
      "The five core objectives guiding Technologians toward service-oriented, empathetic, and accountable leadership.",
  },
  {
    src: "/tla/brochure-theme.png",
    pageNumber: 4,
    title: "Season 14 Theme",
    caption:
      "Sustainable Solutions — nurturing regenerative student projects across four community-focused pillars.",
  },
  {
    src: "/tla/brochure-events.png",
    pageNumber: 5,
    title: "Events for A.Y. 2026–2027",
    caption:
      "Highlights from Technologian Leaders Academy gatherings, workshops, and fellow engagements.",
  },
  {
    src: "/tla/brochure-timeline.png",
    pageNumber: 6,
    title: "Timeline of Activities",
    caption:
      "Full academic-year schedule from October 2026 recruitment through May 2027 graduation.",
  },
  {
    src: "/tla/brochure-page-07.png",
    pageNumber: 7,
    title: "Ignition, TetraMap & Team Dynamics",
    caption:
      "Core Events & Programs Part 1 — MOA Signing and Orientation, Module 1 (TetraMap), and Module 2 (Team Dynamics).",
  },
  {
    src: "/tla/brochure-page-08.png",
    pageNumber: 8,
    title: "Public Speaking & Sustainability Talks",
    caption:
      "Core Events & Programs Part 2 — Module 3 (Principles of Public Speaking) and Module 4 (Sustainability Talks).",
  },
  {
    src: "/tla/brochure-page-09.png",
    pageNumber: 9,
    title: "Project Management, Kumustahan & Defense",
    caption:
      "Core Events & Programs Part 3 — Module 5 (Project Management), Micro-Module (Kumustahan), and Module 6 (Project Defense).",
  },
  {
    src: "/tla/brochure-page-10.png",
    pageNumber: 10,
    title: "Implementation & Graduation",
    caption:
      "Core Events & Programs Part 4 — Project Implementation, Graduation Ceremony, and Season Graduates.",
  },
];
