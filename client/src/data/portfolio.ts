export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  doi?: string;
  image: string;
};

import { managedAsset } from "@/lib/managedAssets";

export const cvDownloadUrl = managedAsset("/manus-storage/Aneela_Zameer_Jaafery_CV_e9cf1e4b.docx");

export const profile = {
  name: "Aneela Zameer Jaafery, Ph.D.",
  shortName: "Aneela Zameer Jaafery",
  role: "Dean (Research) & Full Professor",
  department: "Department of Computer & Information Sciences",
  institution: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
  location: "Islamabad, Pakistan",
  portrait: managedAsset("/manus-storage/academic-woman-profile-icon_4e291f87.png"),
  banner: managedAsset("/manus-storage/academic-portfolio-banner_0eae217a.png"),
};

export const publications: Publication[] = [
  {
    title: "FAS-XAI-ZDA: Explainable deep neural networks for zero-day attack detection leveraging feature attention scores",
    authors: "Asima Akber Abbasi, Aneela Zameer, Muhammad Asif Zahoor Raja",
    venue: "Applied Soft Computing, 115137",
    year: "2026",
    doi: "https://doi.org/10.1016/j.asoc.2026.115137",
    image: "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "A survey on recent recurrent neural networks based intrusion detection systems",
    authors: "Aneela Zameer, Asima Akber Abbasi, Ijaz Hussain, Earum Mushtaq, and colleagues",
    venue: "Applied Soft Computing, 114761",
    year: "2026",
    image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "A hybrid deep learning framework with metaheuristic feature selection for short-term wind power forecast",
    authors: "Saira Mudassar, Aneela Zameer, Muhammad Asif Zahoor Raja",
    venue: "Expert Systems with Applications",
    year: "2026",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "Acute myeloid leukemia classification using ReLViT and detection with YOLO enhanced by adversarial networks",
    authors: "Madiha Hameed, Aneela Zameer, Muhammad Asif Zahoor Raja, and colleagues",
    venue: "Scientific Reports, 15, 32798",
    year: "2025",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "Design of deep learning networks for nonlinear delay differential systems for Stuxnet virus spread",
    authors: "Muhammad Junaid Ali Asif Raja, Zaheer Masood, Ijaz Hussain, Aneela Zameer, and colleagues",
    venue: "Applied Soft Computing, 175, 113091",
    year: "2025",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=720&q=80",
  },
  {
    title: "Multi-objective optimization of a PWR core loading pattern by backtracking search algorithm",
    authors: "Rubina Nasir, Aneela Zameer, Syed M. Mirza, Nasir M. Mirza",
    venue: "Annals of Nuclear Energy, 209, 110843",
    year: "2024",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=720&q=80",
  },
];

export type Project = {
  slug: string;
  title: string;
  body: string;
  image: string;
  tags: string[];
  overview: string;
  focusAreas: string[];
  methods: string[];
  contribution: string;
};

export const projects: Project[] = [
  {
    slug: "intelligent-computational-systems",
    title: "Intelligent computational systems",
    body: "Research on neural, evolutionary, and hybrid computing methods that make complex physical and engineered systems more tractable, interpretable, and reliable.",
    image: managedAsset("/manus-storage/research-workplace-humanity_1012c449.png"),
    tags: ["Deep learning", "Optimization", "Computational intelligence"],
    overview: "This research strand develops intelligent computational approaches for systems where physical complexity, nonlinear behaviour, and uncertainty call for more adaptable analytical tools.",
    focusAreas: ["Neural and evolutionary computing", "Nonlinear and hybrid dynamical systems", "Interpretable optimisation and model design"],
    methods: ["Mathematical modelling", "Machine learning and deep learning", "Evolutionary optimisation", "Computational experiments"],
    contribution: "The project supports dependable modelling and decision-making in engineered and scientific systems, while keeping interpretability and practical relevance at the centre.",
  },
  {
    slug: "piezoelectric-transducers-smart-devices",
    title: "Piezoelectric transducers and smart devices",
    body: "Design, modelling, and optimisation of transducers, actuators, and sensors using novel computational mechanisms and data-driven strategies.",
    image: managedAsset("/manus-storage/research-language-power_c0bf740e.png"),
    tags: ["Piezoelectricity", "Sensors", "Modelling"],
    overview: "This line of enquiry combines the physics of smart materials with advanced computational methods to improve the design and optimisation of transducers, actuators, and sensing devices.",
    focusAreas: ["Piezoelectric material behaviour", "Smart sensors and actuators", "Design optimisation for engineered devices"],
    methods: ["Physical system modelling", "Computational optimisation", "Data-driven parameter estimation", "Performance simulation"],
    contribution: "The work provides a rigorous pathway from device-level models to design choices that can improve sensitivity, performance, and engineering applicability.",
  },
  {
    slug: "secure-dependable-ai",
    title: "Secure and dependable AI",
    body: "Machine learning research for anomaly detection, network security, medical image analysis, and robust decision support in high-consequence contexts.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
    tags: ["Cybersecurity", "XAI", "Health AI"],
    overview: "This research investigates machine learning systems for high-consequence settings, where reliability, security, transparent reasoning, and robust decision support are essential.",
    focusAreas: ["Anomaly and intrusion detection", "Explainable artificial intelligence", "Medical image analysis", "Robust decision support"],
    methods: ["Deep learning", "Feature attention and explainability", "Adversarial robustness", "Performance evaluation on complex data"],
    contribution: "The project advances methods that help practitioners identify risks, interpret AI-supported results, and use intelligent systems with greater confidence.",
  },
];

export const teaching = [
  {
    heading: "Doctoral supervision",
    institution: "PIEAS",
    body: "Supervised seven PhD graduates now serving across academia and research organizations, co-supervised one further PhD graduate, and currently supervises three doctoral researchers.",
  },
  {
    heading: "Master’s laboratory supervision",
    institution: "Department of Computer & Information Sciences, PIEAS",
    body: "Research-led supervision of Master’s students in laboratory and computational projects, supporting problem formulation, experimental design, simulation, data analysis, technical reporting, and research presentation.",
  },
  {
    heading: "Computational intelligence and AI",
    institution: "Department of Computer & Information Sciences, PIEAS",
    body: "Advanced teaching and research mentoring in artificial intelligence, neural networks, evolutionary computation, machine learning, and mathematical modelling.",
  },
  {
    heading: "Research methodology and scholarly writing",
    institution: "PIEAS research community",
    body: "Support for rigorous problem formulation, reproducible computational experiments, publication development, and research ethics in engineering and computing.",
  },
  {
    heading: "Academic evaluation and mentorship",
    institution: "National and international collaborations",
    body: "Academic evaluation for doctoral and master's theses across institutions in Italy, Malaysia, and Pakistan, with continued mentorship for emerging researchers.",
  },
];

export type DoctoralResearcher = {
  name: string;
  role: string;
  institution: string;
  researchAreas: string[];
  supervision: "PhD researcher" | "Co-supervised PhD researcher";
};

export const doctoralResearchers: DoctoralResearcher[] = [
  { name: "Dr. Ammara Mehmood", role: "Lecturer", institution: "RMIT University, Melbourne, Australia", researchAreas: ["Computational intelligence", "System modelling", "Parameter estimation"], supervision: "PhD researcher" },
  { name: "Dr. Farah Shahid", role: "Lecturer", institution: "University College Birmingham, United Kingdom", researchAreas: ["Renewable-energy forecasting", "Deep learning", "Wind-power prediction"], supervision: "PhD researcher" },
  { name: "Dr. Anabia Sohail", role: "Assistant Professor; postdoctoral appointment listed in the CV", institution: "Air University; Khalifa University, United Arab Emirates", researchAreas: ["Medical image analysis", "Deep learning", "Cancer histopathology"], supervision: "PhD researcher" },
  { name: "Dr. Sidra Naz", role: "Postdoctoral researcher", institution: "Old Dominion University, Norfolk, Virginia, United States", researchAreas: ["Piezoelectric transducers", "Evolutionary optimisation", "Intelligent computing"], supervision: "PhD researcher" },
  { name: "Dr. Earum Mushtaq", role: "Assistant Professor", institution: "Air University, Pakistan", researchAreas: ["Intrusion detection", "Deep learning", "Cybersecurity"], supervision: "PhD researcher" },
  { name: "Dr. Madiha Hameed", role: "Position not specified in the supplied CV", institution: "University of Gujrat, Pakistan", researchAreas: ["Medical image analysis", "Skin cancer detection", "Deep learning"], supervision: "PhD researcher" },
  { name: "Dr. Asima Akber Abbasi", role: "Position not specified in the supplied CV", institution: "NESCOM, Pakistan", researchAreas: ["Explainable AI", "Zero-day attack detection", "Network security"], supervision: "PhD researcher" },
  { name: "Dr. Saira Mudassar", role: "Current position not specified in the supplied CV", institution: "Institution not specified in the supplied CV", researchAreas: ["Wind-power forecasting", "Deep learning", "Environmental modelling"], supervision: "PhD researcher" },
  { name: "Dr. Noman Yousaf", role: "Position not specified in the supplied CV", institution: "Air University, Pakistan", researchAreas: ["Computational heuristics", "Differential equations", "Genetic algorithms"], supervision: "Co-supervised PhD researcher" },
];

export const academicPositions = [
  ["Mar 2025 – present", "Dean (Research)"],
  ["Jul 2017 – present", "Full Professor, Deputy Chief Scientist since 2019 — PIEAS, Islamabad"],
  ["Feb 2020 – Sep 2022", "Head of Computer & Information Sciences — PIEAS, Islamabad"],
  ["Dec 2009 – Jun 2017", "Associate Professor, Computer & Information Sciences — PIEAS, Islamabad"],
  ["Jun 2008 – May 2009", "Guest Researcher — University of Glasgow, United Kingdom"],
  ["May 2007 – May 2008", "Postdoctoral Researcher — University of Glasgow, United Kingdom"],
];

export const degrees = [
  "Ph.D., Department of Physics, University of the West of Scotland, United Kingdom, 2005",
  "M.S., Nuclear Engineering, Quaid-i-Azam University, Islamabad, Pakistan",
  "M.Sc., Physics, Quaid-i-Azam University, Islamabad, Pakistan",
  "B.Sc., Science, Punjab University, Lahore, Pakistan",
];
