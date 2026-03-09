export type Experience = {
  company: string;
  role: string;
  startDate: string;
  endDate: string | "Present";
  description: string[];
  technologies: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Amazon",
    role: "Software Developer Intern",
    startDate: "May 2025",
    endDate: "August 2025",
    description: [
      "Built a Kotlin-based translation pipeline for compliance artifacts such as risk assessments and inspection templates, enabling multilingual accessibility across 23 locales and regions and expanding global compliance coverage",
      "Architected and deployed cloud-native infrastructure using TypeScript and AWS CDK, provisioning Lambda functions, DynamoDB tables, and S3 buckets to automate data parsing and storage workflows",
      "Integrated AWS SNS and SQS messaging queues to decouple system components, ensuring reliable, high-throughput processing of 10,000+ compliance documents annually",
      "Validated system changes across alpha, beta, and gamma environments using CI/CD best practices, achieving 99% translation accuracy through a blend of automated pipelines and verified APIs",
    ],
    technologies: [
      "Kotlin",
      "Typescript",
      "AWS CDK",
      "AWS DynamoDB, S3, SNS, SQS",
    ],
  },
  {
    company: "CodePath",
    role: "Software Engineering Fellow",
    startDate: "May 2024",
    endDate: "Nov 2024",
    description: [
      "Provided technical support and mentorship to 200+ students in Python, improving confidence and interview skill proficiency by 20%.",
      "Mentored 10+ participants through weekly 1-on-1 sessions, achieving an average 10% improvement in technical assessment scores over 12 weeks.",
      "Led CodePath’s campus initiative at Calvin University, expanding enrollment and recruiting 5 new participants.",
    ],
    technologies: ["Python", "Mentorship", "Data Structures & Algorithms"],
  },
  {
    company: "PwC",
    role: "Consultant Extern",
    startDate: "June 2024",
    endDate: "July 2024",
    description: [
      "Collaborated with PwC program managers and Pink Space Theory board members to analyze donor engagement and funding challenges, developing strategies projected to increase funding by 10%.",
      "Researched 20+ comparable nonprofits and identified 10 key donors; recommended approaches projected to boost donor engagement by 15%.",
      "Presented findings to PwC leadership and Pink Space Theory’s board, highlighting 3 potential donors with an estimated $50,000 in funding opportunities.",
    ],
    technologies: ["Research", "Strategy", "Stakeholder Communication"],
  },
];
