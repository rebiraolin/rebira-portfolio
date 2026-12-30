/* All the text about Rebira lives here. Change facts in this file only. */

export const EMAIL = "rebiranegassa24@gmail.com";
export const GITHUB = "https://github.com/rebiraolin";
export const LINKEDIN = "https://www.linkedin.com/in/rebira-oli/";
export const CV = "/resume.pdf";

export type FigureName =
  | "path"
  | "amharic"
  | "review"
  | "contrastive"
  | "cancer";

export interface Project {
  title: string;
  kind: string;
  when: string;
  text: string;
  tools: string;
  figure?: FigureName;
  link?: { href: string; label: string };
  demo?: string;
  note?: string;
}

export const featured = {
  title: "Did the black market see the birr's fall coming?",
  kind: "Data analysis and machine learning, personal research",
  when: "2026",
  parts: [
    {
      label: "The question",
      text: "For years a dollar had two prices in Ethiopia, the bank's and the black market's. In 2017 and 2024 the bank's price suddenly jumped. I wanted to know whether the black market showed it first.",
    },
    {
      label: "What I found",
      text: "It showed how big the jump would be. In June 2024 the black market was at 115 birr, and two weeks after the July jump the bank was at 109. It did not show when. Two AI models could not clearly beat a simple rule, and neither warned in the week before.",
    },
    {
      label: "What I learned",
      text: "My first version claimed the model saw the change coming. A code review showed its answers looked at past days instead of future ones. I corrected it, tested it again and wrote the mistake into the project.",
    },
  ],
  tools: "Python, pandas, scikit-learn, Streamlit",
  link: {
    href: "https://github.com/rebiraolin/ethiopia-fx-analysis",
    label: "Read the code",
  },
  demo: "https://ethiopia-fx-analysis.streamlit.app",
};

export const projects: Project[] = [
  {
    title: "Skill Management System",
    kind: "Software, MMCY internship, team of two",
    when: "Jul to Oct 2026",
    text: "An internal platform that shows employees which skills they have, what a target role still needs, and what to learn next. It works on a graph of 379 skills and their prerequisites. Résumés are parsed into a profile that the employee checks before anything is saved.",
    tools: "React, FastAPI, Supabase, PostgreSQL, D3",
    figure: "path",
    demo: "https://skill-management-system-zeta.vercel.app",
    link: { href: "https://github.com/rebiraolin/skill-management-system", label: "Read the code" },
  },
  {
    title: "Amharic News Classifier",
    kind: "Machine learning",
    when: "2026",
    text: "A Naive Bayes classifier written from scratch in NumPy, including the Amharic tokenizer and every metric. It learned from about 40,000 articles and was tested on 10,102 it had not seen.",
    tools: "Python, NumPy",
    figure: "amharic",
    link: {
      href: "https://github.com/rebiraolin/amharic-naive-bayes",
      label: "Read the code",
    },
  },
  {
    title: "Multilingual Patient Portal",
    kind: "Final-year project, team of five",
    when: "2026 to 2027, in design",
    text: "In one Addis Ababa study, only 62% of patients correctly knew their diagnosis when they left. We are designing a portal for people with diabetes or high blood pressure. AI drafts a simple explanation of the visit, and a clinician must approve it before the patient can read, hear or print it. It will support English, Amharic and Afaan Oromo. Medicine names, doses and dates are copied from the record, never written by AI. We plan to test whether people understand these explanations better than a standard template.",
    tools: "Planned: React, PostgreSQL, HL7 FHIR, LLM with retrieval (RAG)",
    figure: "review",
  },
  {
    title: "Contrastive Learning on MNIST",
    kind: "Machine learning",
    when: "2026",
    text: "How well can a network learn to see digits without labels? I changed the temperature, the augmentation and the projection head one at a time, and compared the results.",
    tools: "PyTorch",
    figure: "contrastive",
    link: {
      href: "https://github.com/rebiraolin/contrastive-learning-mnist",
      label: "Read the code",
    },
  },
  {
    title: "Breast Cancer Classification",
    kind: "Machine learning, course project I led",
    when: "2026",
    text: "We compared six models on the Wisconsin dataset and judged them by the cancers they missed, not by accuracy alone. Logistic regression did best.",
    tools: "scikit-learn, Streamlit",
    figure: "cancer",
    link: {
      href: "https://github.com/rebiraolin/breast-cancer-diagnostic-ml",
      label: "Read the code",
    },
  },
];

export const smaller: Project[] = [
  {
    title: "DevPulse",
    kind: "Personal project",
    when: "2026",
    text: "An assistant that reads a server error log, decides which problems are serious, and opens tickets for them. I wrote both the MCP server and the client.",
    tools: "Python, Model Context Protocol, SQLite",
    link: {
      href: "https://github.com/rebiraolin/devpulse-mcp",
      label: "Read the code",
    },
  },
  {
    title: "Guade Study Buddy",
    kind: "Hackathon, team project",
    when: "2025",
    text: "The backend for an app where students find study sessions, form groups, share materials and chat in real time.",
    tools: "Node.js, Express, MongoDB, Socket.IO",
    link: {
      href: "https://github.com/rebiraolin/Guade_study-buddy_node",
      label: "Read the code",
    },
  },
];

export interface Entry {
  when: string;
  title: string;
  place: string;
  text: string;
}

export const experience: Entry[] = [
  {
    when: "Aug 2026 to now",
    title: "AI/ML Engineer Intern",
    place: "iCog Labs",
    text: "Built and presented the Amharic news classifier. Extended a Mindplex AI agent to answer questions about football clubs, using local models. Tested the Mindplex mobile app and reported sign-in and privacy issues.",
  },
  {
    when: "Nov 2026 to now",
    title: "Django Technical Lead",
    place: "GDG On Campus AASTU",
    text: "I lead this year's Django track and coordinate the student mentors who teach it. I was a Django Mentor from Nov 2025 to May 2026, and joined the community as a Node.js trainee before that.",
  },
  {
    when: "Jul to Oct 2026",
    title: "Software Developer Intern",
    place: "MMCY",
    text: "Worked full-time with one teammate to build and deploy the skill management platform, and presented prototypes to our supervisor.",
  },
  {
    when: "Sep 2025 to now",
    title: "Research Contributor",
    place: "Arsi University",
    text: "Collected field data and helped with data entry and qualitative coding for Dr. Reta Melaku Feyisa's ongoing study of Indigenous knowledge in adult education.",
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
  { group: "Tools", items: "Git, Docker, Linux, pytest, Postman, Supabase" },
  { group: "Spoken", items: "English (IELTS 7.5), Amharic, Afaan Oromo" },
];
