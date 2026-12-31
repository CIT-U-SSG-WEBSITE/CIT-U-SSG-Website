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
  "Its impact has extended beyond campus, inspiring several universities and schools across Cebu to establish their own student leadership academies."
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
      description: "Expanding access to learning resources, academic mentorship, and student-led innovation.",
    },
    {
      title: "Environmental Care",
      description: "Championing campus and community sustainability, waste reduction, and ecological stewardship.",
    },
    {
      title: "Health and Safety",
      description: "Promoting physical well-being, mental health awareness, and safer student spaces.",
    },
    {
      title: "Socio-Economic Development",
      description: "Empowering communities through livelihood, civic engagement, and inclusive support initiatives.",
    },
  ],
};

export interface TlaTimelineItem {
  year: string;
  date: string;
  title: string;
  phase: string;
}

export const TLA_TIMELINE: TlaTimelineItem[] = [
  { year: "2026", date: "Oct 14–21", title: "Application Period", phase: "Recruitment" },
  { year: "2026", date: "Nov 14", title: "Ignition: MOA Signing and Orientation", phase: "Onboarding" },
  { year: "2026", date: "Nov 21", title: "Module 1: TetraMap", phase: "Formation" },
  { year: "2026", date: "Dec 12", title: "Module 2: Team Dynamics", phase: "Formation" },
  { year: "2027", date: "Jan 30", title: "Module 3: Principles of Public Speaking", phase: "Skill Building" },
  { year: "2027", date: "Feb 20", title: "Module 4: Sustainability Talks", phase: "Skill Building" },
  { year: "2027", date: "Feb 20", title: "Module 5: Fundamentals of Project Management", phase: "Skill Building" },
  { year: "2027", date: "Mar 20", title: "Micro-Module: Kumustahan and Project Consultation", phase: "Mentorship" },
  { year: "2027", date: "Apr 3", title: "Module 6: Project Presentation and Defense", phase: "Capstone" },
  { year: "2027", date: "Apr 4–May 7", title: "Project Implementation", phase: "Action" },
  { year: "2027", date: "May 8", title: "Graduation Ceremony", phase: "Culmination" },
];

export interface TlaProgramItem {
  tag: string;
  title: string;
  summary: string;
}

export const TLA_CORE_PROGRAMS: TlaProgramItem[] = [
  {
    tag: "Launch",
    title: "Ignition: MOA Signing and Orientation",
    summary:
      "Formal onboarding of Season 14 fellows through the Memorandum of Agreement signing, program orientation, and commitment to servant leadership.",
  },
  {
    tag: "Module 1",
    title: "TetraMap",
    summary:
      "Self-discovery and communication framework helping fellows understand diverse perspectives and collaborate effectively across teams.",
  },
  {
    tag: "Module 2",
    title: "Team Dynamics",
    summary:
      "Hands-on collaborative exercises that strengthen trust, shared accountability, and synergy among student leaders.",
  },
  {
    tag: "Module 3",
    title: "Principles of Public Speaking",
    summary:
      "Practical training on persuasive communication, stage presence, and articulating advocacies with clarity and confidence.",
  },
  {
    tag: "Module 4",
    title: "Sustainability Talks",
    summary:
      "Insightful sessions on regenerative thinking and sustainable solutions grounded in real community needs.",
  },
  {
    tag: "Module 5",
    title: "Fundamentals of Project Management",
    summary:
      "End-to-end project planning, resource management, risk assessment, and execution strategies for student-led initiatives.",
  },
  {
    tag: "Check-In",
    title: "Micro-Module: Kumustahan and Project Consultation",
    summary:
      "Guided mentorship and wellness check-in to refine project proposals and support fellows ahead of their defense.",
  },
  {
    tag: "Module 6",
    title: "Project Presentation and Defense",
    summary:
      "Fellows pitch and defend their Sustainable Solutions project proposals before panelists and mentors.",
  },
  {
    tag: "Fieldwork",
    title: "Project Implementation",
    summary:
      "Month-long execution of approved community and campus projects across the four Fields of Focus.",
  },
  {
    tag: "Culmination",
    title: "Graduation Ceremony",
    summary:
      "Celebration of Season 14 graduates who completed the academy’s formation modules and community project implementation.",
  },
];
