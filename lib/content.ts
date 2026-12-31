/* All the text about Rebira lives here. Change facts in this file only. */

export const EMAIL = "rebiranegassa24@gmail.com";
export const GITHUB = "https://github.com/rebiraolin";
export const LINKEDIN = "https://www.linkedin.com/in/rebira-oli/";
export const CV = "/resume.pdf";

export const intro = {
  lead: "I'm a software engineer who works on backend systems, web applications and machine learning. I finished two internships in 2026 and lead the Django track at GDG On Campus AASTU.",
  status: "Final-year student in Addis Ababa, graduating June 2027",
  openTo: "Open to software and machine learning jobs, internships and master's programs.",
};

export type FigureName =
  | "review"
  | "birr"
  | "platform"
  | "answer"
  | "features";

export interface ProjectLink {
  href: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  when: string;
  text: string;
  /* The part worth remembering: a result, or what Rebira did. */
  point: string;
  tools: string;
  figure: FigureName;
  demo?: ProjectLink;
  code?: ProjectLink;
  /* Shown when there is no code to link yet. */
  note?: string;
}

const repo = (name: string): ProjectLink => ({
  href: `${GITHUB}/${name}`,
  label: "Code on GitHub",
});

/* Order: current work, then the strongest, then smaller pieces. */
export const projects: Project[] = [
  {
    id: "portal",
    title: "Multilingual Patient Portal",
    kind: "Final-year project, team of five",
    when: "In design, 2026 to 2027",
    text: "In one Addis Ababa study, only 62% of patients correctly knew their diagnosis when they left. We are designing a portal that explains a visit in English, Amharic or Afaan Oromo to people with diabetes or high blood pressure.",
    point:
      "AI drafts the explanation, but a clinician must approve it before the patient sees it. Medicine names, doses and dates are copied from the record, never written by AI.",
    tools: "Planned: React, PostgreSQL, HL7 FHIR, LLM with retrieval (RAG)",
    figure: "review",
    note: "In design, so there is no code yet",
  },
  {
    id: "fx",
    title: "Did the black market see the birr's fall coming?",
    kind: "Data analysis and machine learning",
    when: "2026",
    text: "For years a dollar had two prices in Ethiopia, the bank's and the black market's. I tested whether the black market warned before the bank's price jumped in 2017 and 2024.",
    point:
      "It showed how big the jump would be, but not when. Two AI models could not clearly beat a simple rule. A code review also caught an error in my first version, and I corrected it openly.",
    tools: "Python, pandas, scikit-learn, Streamlit",
    figure: "birr",
    demo: { href: "https://ethiopia-fx-analysis.streamlit.app", label: "Open the dashboard" },
    code: repo("ethiopia-fx-analysis"),
  },
  {
    id: "skills",
    title: "Skill Management System",
    kind: "MMCY internship, team of two",
    when: "Jul to Oct 2026",
    text: "A web platform that shows employees what a target role still needs and what to learn next. The training team sees which skills the whole company is short of.",
    point:
      "Skills are stored as a graph of 379 skills and what each one depends on, so the learning order makes sense. The demo needs no account.",
    tools: "React, FastAPI, Supabase, PostgreSQL, D3",
    figure: "platform",
    demo: { href: "https://skill-management-system-zeta.vercel.app", label: "Try the live demo" },
    code: repo("skill-management-system"),
  },
  {
    id: "gpt2",
    title: "What is inside GPT-2?",
    kind: "Machine learning, started at iCog Labs",
    when: "2026",
    text: "GPT-2 turns every word into 768 numbers that mix many ideas together. I trained a small network, a sparse autoencoder, to split them into separate features, then checked whether a person can read them.",
    point:
      "38% of its features follow one clear word, against 3.4% for a standard method. My first score, 97%, was misleading. I found out why, corrected it and tested again.",
    tools: "Python, PyTorch, Transformers",
    figure: "features",
    code: repo("gpt2-sparse-autoencoder"),
  },
  {
    id: "course",
    title: "AI Course Assistant",
    kind: "Software component design, team of six",
    when: "2026",
    text: "Answers students' questions from their own course PDFs and shows the page each answer came from. The search, the language model and the tools can each be swapped without changing the code.",
    point:
      "I built the part that writes the answers: it shows the page behind an answer, calls tools, and moves to another language model when one fails.",
    tools: "Python, FastAPI, Docker, PostgreSQL, Qdrant, Redis, MCP",
    figure: "answer",
    code: repo("course-assistant"),
  },
];

export const profile =
  "Two internships, a teaching role and university research, all alongside my degree.";

export interface Entry {
  when: string;
  title: string;
  place: string;
  text: string;
}

export const experience: Entry[] = [
  {
    when: "Nov 2026 to now",
    title: "Django Technical Lead",
    place: "GDG On Campus AASTU",
    text: "I lead this year's Django track and coordinate the student mentors who teach it. I was a Django Mentor from Nov 2025 to May 2026, and joined the community as a Node.js trainee before that.",
  },
  {
    when: "Sep 2025 to now",
    title: "Research Contributor",
    place: "Arsi University",
    text: "Collected field data and helped with data entry and qualitative coding for Dr. Reta Melaku Feyisa's ongoing study of Indigenous knowledge in adult education.",
  },
  {
    when: "Aug to Dec 2026",
    title: "AI/ML Engineer Intern",
    place: "iCog Labs",
    text: "Trained sparse autoencoders to study what happens inside GPT-2, and wrote the research report. Built an Amharic news classifier from scratch, and an MCP server and client that turn error logs into incident tickets. For the Mindplex team, I gave their AI agent a football skill and tested their mobile app, reporting sign-in and privacy bugs.",
  },
  {
    when: "Jul to Oct 2026",
    title: "Software Development Intern",
    place: "MMCY",
    text: "Worked full-time with one teammate to build and deploy the skill management platform, and presented prototypes to our supervisor.",
  },
];

export const volunteering: Entry[] = [
  {
    when: "Dec 2026 to now",
    title: "Technical Volunteer",
    place: "Heart Attack Ethiopia",
    text: "I support the technical side of the volunteer team that creates digital health content.",
  },
  {
    when: "May 2025",
    title: "Event Volunteer, AASTU Tech Fest",
    place: "GDG On Campus AASTU",
    text: "Volunteered at a campus event that brought students together with technology professionals and companies.",
  },
];

export const education: Entry[] = [
  {
    when: "2023 to Jun 2027",
    title: "B.Sc. in Software Engineering",
    place: "Addis Ababa Science and Technology University",
    text: "CGPA 3.64 out of 4.0. A+ for the industrial internship. Courses include Data Structures and Algorithms, Operating Systems, Introduction to AI, Introduction to Machine Learning and Research Methods.",
  },
  {
    when: "Oct 2026",
    title: "Machine Learning Specialization",
    place: "DeepLearning.AI and Stanford Online",
    text: "Supervised learning, neural networks, decision trees, clustering, recommender systems and reinforcement learning.",
  },
  {
    when: "2025",
    title: "Backend training",
    place: "ALX and GDG On Campus AASTU",
    text: "ALX Back-End Web Development in Python and Django, and the GDG Node.js track with a capstone project.",
  },
];

export const skills: { group: string; items: string }[] = [
  { group: "Languages", items: "Python, JavaScript, TypeScript, SQL" },
  {
    group: "Machine learning",
    items: "scikit-learn, PyTorch, NumPy, pandas, Streamlit",
  },
  {
    group: "Backend",
    items: "Django, Django REST Framework, FastAPI, Node.js, Express, PostgreSQL, MongoDB",
  },
  { group: "Frontend", items: "React, Next.js, Tailwind CSS" },
  { group: "Tools", items: "Git, GitHub Actions, Docker, Linux, pytest, Postman, Supabase" },
  { group: "Spoken", items: "English (IELTS 7.5), Amharic, Afaan Oromo" },
];
