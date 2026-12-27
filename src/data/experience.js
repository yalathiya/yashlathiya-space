import { Code2, Database, FlaskConical, Layers, Receipt, Server } from 'lucide-react';

// Taken from the public copy of the resume. Keep the two in step.
export const skillGroups = [
  { name: "Languages", icon: Code2, items: ["C#", "SQL", "JavaScript", "Java"] },
  { name: "Backend", icon: Server, items: ["ASP.NET Core", ".NET Framework 4.8", "REST APIs", "Swagger", "JWT", "LINQ", "OrmLite"] },
  { name: "Databases", icon: Database, items: ["MySQL", "Redis", "Query tuning", "Indexing", "CTEs", "Data migration"] },
  { name: "Architecture", icon: Layers, items: ["OOP", "SOLID", "Clean architecture", "Dependency injection", "Async programming"] },
  { name: "Finance domain", icon: Receipt, items: ["TDS", "TCS", "GST", "Ledger posting", "Audit trails"] },
  { name: "Testing and tools", icon: FlaskConical, items: ["API test automation", "Unit testing", "Integration testing", "Prometheus", "Git"] }
];

export const experience = [
  {
    role: "Senior Full Stack Developer",
    company: "RKIT Software Pvt. Ltd.",
    period: "Nov 2026 – Present",
    points: [
      "Lead and mentor 3 junior full stack developers in monthly Agile sprints: estimate effort, assign tasks and review code.",
      "Own Miracle Cloud ERP modules end to end, from analysis and design to testing and deployment.",
      "Designed and built an API test automation platform in Python, where developers and QA test single APIs and chained operations with database checks."
    ]
  },
  {
    role: "Full Stack Developer",
    company: "RKIT Software Pvt. Ltd.",
    period: "July 2024 – Oct 2026",
    points: [
      "Built the TDS, TCS and salary TDS modules end to end, from threshold checks and automatic deduction to challans, returns and certificates.",
      "Built the Step Production module, from raw material issue to finished goods, with automatic ledger entries.",
      "Found slow MySQL queries through logs and cut run time by 5–6 seconds on large datasets with indexes, CTEs and better view algorithms.",
      "Designed MySQL schemas for transaction accuracy, and added Redis caching and REST APIs for frequent operations."
    ]
  },
  {
    role: "Full Stack Developer Intern",
    company: "RKIT Software Pvt. Ltd.",
    period: "Jan 2024 – June 2024",
    points: [
      "Built and deployed about 20 REST APIs for an e-wallet project, with JWT authentication, versioning, caching and middleware."
    ]
  }
];

export const education = {
  degree: "Bachelor of Engineering, Computer Engineering",
  school: "Government Engineering College, Rajkot",
  period: "Oct 2020 – May 2024",
  result: "CPI 8.99"
};
