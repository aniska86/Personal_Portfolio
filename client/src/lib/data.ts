import { Experience, Skill, Education, Project, ProfileData } from "@shared/schema";

export const profileData: ProfileData = {
  name: "Aniska Johnson",
  title: "Customer Service Professional & IT Support Specialist",
  summary: "Experienced customer service professional with over 10 years of success in banking and finance, specializing in client relationship building, problem-solving, and technical troubleshooting. Skilled in adapting to new technologies, streamlining workflows, and providing efficient solutions to meet customer needs.",
  location: "Ontario, Canada",
  email: "aniskajohnson261@hotmail.com",
  phone: "(905) 718-0432",
  languages: ["English"],
  yearsExperience: 10,
  projectsCompleted: 25,
  linkedinUrl: "http://www.linkedin.com/in/aniskajohnson",
  twitterUrl: "https://twitter.com/aniskajohnson",
  githubUrl: "https://github.com/aniskajohnson",
  instagramUrl: "https://instagram.com/aniskajohnson"
};

export const experiences: Experience[] = [
  {
    id: "1",
    title: "CRCC Customer Service Representative",
    company: "Canadian Tire Financial Services",
    location: "Welland, ON",
    duration: "May 2025 - Present",
    description: "Delivered exceptional customer service by resolving complex technical issues and ensuring customer satisfaction. Diagnosed and resolved software, hardware and connectivity issues, leveraging technical expertise to improve efficiency.",
    skills: ["Technical Troubleshooting", "Customer Service", "Problem Solving"],
    current: true
  },
  {
    id: "2",
    title: "Advisor II",
    company: "Concentrix",
    location: "Toronto, ON",
    duration: "January 2024 - April 2024",
    description: "Provided technical support for hardware, software and network issues, ensuring timely solutions while maintaining high service standards. Assisted customers with technical inquiries, billing concerns, and connectivity issues.",
    skills: ["Technical Support", "Hardware/Software Support", "Customer Relations"],
    current: false
  },
  {
    id: "3",
    title: "Branch Sales Administrator",
    company: "Bank of The Bahamas Ltd.",
    location: "Nassau, Bahamas",
    duration: "December 2019 - January 2021",
    description: "Recognized as a top performing sales officer, exceeding goals through innovative sales strategies. Exceeded sales goal by successfully booking a mortgage switch loan $600,000 in just 3 months through target research.",
    skills: ["Sales Strategy", "Client Engagement", "Financial Services"],
    current: false
  },
  {
    id: "4",
    title: "Accounts Receivables Officer",
    company: "Bakers Bay Club",
    location: "Abaco, Bahamas",
    duration: "May 2019 - October 2019",
    description: "Provided timely financial reports that led to business improvement and drop in company costs. Implemented an alphabetized electronic filing system for the safekeeping of financial records.",
    skills: ["Financial Reporting", "Records Management", "Process Improvement"],
    current: false
  }
];

export const skills: Skill[] = [
  { name: "Technical Troubleshooting", level: 95, endorsements: 28, category: "technical" },
  { name: "Customer Service", level: 98, endorsements: 35, category: "technical" },
  { name: "Hardware/Software Support", level: 90, endorsements: 22, category: "technical" },
  { name: "CRM Tools", level: 85, endorsements: 18, category: "technical" },
  { name: "Communication", level: 96, endorsements: 42, category: "soft" },
  { name: "Problem Solving", level: 94, endorsements: 38, category: "soft" },
  { name: "Conflict Resolution", level: 88, endorsements: 25, category: "soft" },
  { name: "Team Collaboration", level: 92, endorsements: 30, category: "soft" }
];

export const tools = [
  "Salesforce", "Zoho CRM", "Microsoft 365", "Google Workspace", 
  "Remote Desktop", "Windows OS", "Mac OS", "Help Desk Support", "Cloud Platforms", "Financial Software"
];

export const education: Education[] = [
  {
    id: "1",
    degree: "Bachelor of Business Administration: Computer Information Systems",
    school: "University of the Bahamas",
    duration: "Expected: December 2024",
    description: "Partial Completion - Specializing in Computer Information Systems",
    type: "degree"
  },
  {
    id: "2",
    degree: "Secondary School Diploma",
    school: "Government High School",
    duration: "August 2000 - June 2003",
    description: "Completed secondary education in Nassau, Bahamas",
    type: "degree"
  },
  {
    id: "3",
    degree: "Google IT Support Professional Certificate",
    school: "Google",
    duration: "Issued: April 2024",
    description: "Comprehensive IT support and troubleshooting certification",
    type: "certification"
  },
  {
    id: "4",
    degree: "Junior IT Analyst Program",
    school: "NPower Canada",
    duration: "January 2024 - March 2024",
    description: "Intensive IT analyst training program in Toronto, ON",
    type: "degree"
  },
  {
    id: "5",
    degree: "Women's Cyber Squad Training",
    school: "Costi Language and Skills Training Services",
    duration: "December 2024",
    description: "Specialized cybersecurity training program",
    type: "certification"
  },
  {
    id: "6",
    degree: "H&R Block Income Tax Course",
    school: "H&R Block",
    duration: "Expected: December 2025",
    description: "Professional income tax preparation and filing certification",
    type: "certification"
  }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Technical Support Excellence Program",
    description: "Delivered exceptional customer service by resolving complex technical issues and ensuring customer satisfaction. Implemented systematic troubleshooting processes that improved efficiency.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    tags: ["Technical Support", "Customer Service", "Process Improvement"],
    date: "2024-2025"
  },
  {
    id: "2",
    title: "Mortgage Sales Achievement",
    description: "Successfully exceeded sales goals by securing a $600,000 mortgage switch loan within 3 months through strategic target research and innovative sales approaches.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    tags: ["Sales Strategy", "Financial Services", "Target Research"],
    date: "2020"
  },
  {
    id: "3",
    title: "Electronic Filing System Implementation",
    description: "Developed and implemented an alphabetized electronic filing system for financial records safekeeping, leading to improved organization and cost reduction.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    tags: ["Records Management", "Process Optimization", "Digital Transformation"],
    date: "2019"
  },
  {
    id: "4",
    title: "IT Support Certification Journey",
    description: "Completed comprehensive IT training programs including Google IT Support Professional Certificate and specialized cybersecurity training to enhance technical expertise.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    tags: ["Professional Development", "IT Certification", "Continuous Learning"],
    date: "2024"
  }
];
