// LinkedIn recommendations, copied as written, in the order they hang on the
// home page.

export type Recommendation = {
  name: string;
  role: string;
  /** The line under the name on the card, where `role` runs long. */
  title?: string;
  relationship: string;
  date: string;
  text: string;
  /** The sentence marked on the open card. Word for word from `text`. */
  highlight: string;
  /** Type size on the open card, so a short one fills it and a long one fits. */
  size: number;
};

export const RECOMMENDATIONS: Recommendation[] = [
  {
    name: "Umair Tahir",
    role: "Software Engineer",
    relationship: "Worked on the same team",
    date: "Jan 2026",
    text: "I had the pleasure of working with Muhammad Anees and can confidently say he is an excellent developer and a dependable team member. He is technically sound, quick to grasp complex concepts, and often demonstrates knowledge beyond his core responsibilities. Anees always gets the job done with professionalism and dedication.\n\nHis communication skills are strong, making collaboration smooth and effective. He is approachable, friendly, and always willing to help others.",
    highlight:
      "He is technically sound, quick to grasp complex concepts, and often demonstrates knowledge beyond his core responsibilities.",
    size: 22.2,
  },
  {
    name: "Salman Nadeem",
    role: "DevOps Engineer",
    relationship: "Worked on the same team",
    date: "Jan 2026",
    text: "Working with Anees was an absolute pleasure. He brings strong expertise to everything he does and consistently looks for innovative ways to improve outcomes. Muhammad is highly cooperative and works exceptionally well with cross-functional teams, making collaboration both smooth and productive. His professionalism, teamwork, and forward-thinking mindset make him a valuable asset to any organization.",
    highlight:
      "He brings strong expertise to everything he does and consistently looks for innovative ways to improve outcomes.",
    size: 25.5,
  },
  {
    name: "Aatis Sajid",
    role: "System Analyst · FinTech & Mobile Money",
    title: "System Analyst",
    relationship: "Worked on the same team",
    date: "Jan 2026",
    text: "I worked with Anees for over a year on multiple telecom projects, and he's an excellent backend engineer with a strong grip on .NET and backend architecture. He led the Agent App backend end-to-end and played a key role in delivering the YAS Tanzania and YAS Togo systems. Reliable, technically strong, and great to work with.",
    highlight:
      "He led the Agent App backend end-to-end and played a key role in delivering the YAS Tanzania and YAS Togo systems.",
    size: 26,
  },
  {
    name: "Arooba Mazhar",
    role: "Senior Marketing Manager I, LantroTech",
    title: "Managed me at LantroTech",
    relationship: "Managed Anees directly",
    date: "Oct 2024",
    text: "As a marketing manager, I worked closely with Anees during his summer internship at Lantrotech as a web development intern. While students in internships are usually in a learning phase, Anees stood out as a very quick learner who effectively applied the concepts he learned in university.\n\nAnees demonstrated exceptional competence in front-end technologies, including HTML, CSS, and JavaScript. His ability to create functional, user-friendly web interfaces greatly enhanced our projects. One of his notable contributions was developing a payment gateway system for our international client, which he worked on alongside our senior web developer.\n\nOverall, Anees's contributions were invaluable, and I highly recommend him for any web development role.",
    highlight:
      "Anees stood out as a very quick learner who effectively applied the concepts he learned in university.",
    size: 19,
  },
  {
    name: "Ammad Abdul Ghafoor",
    role: "Quality Assurance Engineer",
    relationship: "Worked on the same team",
    date: "Jan 2026",
    text: "I had the opportunity to work with him on a project. He is a professional and supportive colleague with a strong grip on his skills and a great team-player mindset. It was a pleasure working with him.",
    highlight:
      "He is a professional and supportive colleague with a strong grip on his skills and a great team-player mindset.",
    size: 26,
  },
];
