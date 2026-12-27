export const blogPosts = [
  {
    id: "mysql-charset-collation-join",
    title: "Charset and Collation: The MySQL Join That Should Have Worked",
    excerpt: "One of our reports was missing records. The values looked identical in both tables, but HEX() showed the bytes were different.",
    date: "2026-10-13",
    readTime: "3 min read",
    tags: ["MySQL", "SQL", "Database Internals", "Debugging"],
    markdownFile: "mysql-charset-collation-join.md",
    published: true
  },
  {
    id: "mysql-replication-explained",
    title: "You've Said \"Master-Slave\" a Hundred Times. Here's What It Actually Means",
    excerpt: "I set up MySQL 8.4 replication with two servers on my local machine. Here's how binlogs, relay logs and GTIDs work underneath.",
    date: "2026-10-07",
    readTime: "3 min read",
    tags: ["MySQL", "Database Internals", "System Design", "Replication"],
    markdownFile: "mysql-replication-explained.md",
    published: true
  },
  {
    id: "stay-in-touch-with-what-you-love",
    title: "Stay in Touch With What Fascinates You",
    excerpt: "A senior engineer asked me about my area of interest, then asked why I wasn't in touch with it. That question stayed with me.",
    date: "2026-05-22",
    readTime: "2 min read",
    tags: ["Developer Life", "Concurrency", "Learning"],
    markdownFile: "stay-in-touch-with-what-you-love.md",
    published: true
  },
  {
    id: "introducing-side-kick",
    title: "Introducing Side-Kick: A Zero-Config API Sidecar Proxy in Go",
    excerpt: "Every backend service needs rate limiting, logging, metrics, health checks and request tracing. You shouldn't have to write that code.",
    date: "2026-04-01",
    readTime: "1 min read",
    tags: ["Go", "Open Source", "Backend", "Observability"],
    markdownFile: "introducing-side-kick.md",
    published: true
  },
  {
    id: "orms-fail-when-complexity-hit",
    title: "Unpopular Opinion: ORMs Fail When Complexity Hits",
    excerpt: "If you ever doubt whether a specific problem should be solved using Raw SQL or an ORM, trust me - Raw SQL will be the better option.",
    date: "2026-01-01",
    readTime: "2 min read",
    tags: ["Database Internals", "ORMs", "Performance"],
    markdownFile: "orms-fail-when-complexity-hit.md",
    published: true
  },
  {
    id: "Why_Netflix_Bet_on_CockroachDB",
    title: "Why Netflix Bet on CockroachDB (Technical Breakdown)",
    excerpt: "Are you using the right database for your application? Or relying on one you don't know well?",
    date: "2025-12-15",
    readTime: "2 min read",
    tags: ["System Design", "Database", "Performance", "Backend"],
    markdownFile: "Why_Netflix_Bet_on_CockroachDB.md",
    published: true
  },
  {
    id: "ai-agents-might-take-your-job",
    title: "LLMs won't take your job, but AI agents might",
    excerpt: "I recently explored the research paper “LLM-Based Agents for Software Engineering” - and what it outlines is not just a technical evolution, it’s an existential shift.",
    date: "2025-12-01",
    readTime: "2 min read",
    tags: ["AI", "AI Agents", "SDLC", "Software Engineer"],
    markdownFile: "ai-agents-might-take-your-job.md",
    published: true
  },
  {
    id: "Choosing_right_way_to_connect_server_and_client",
    title: "Choose the Right Way to Connect the Server & Frontend",
    excerpt: "Have you ever been stuck deciding the best way to connect your server with the frontend? Should you go for APIs, WebSockets, or something else?",
    date: "2025-02-01",
    readTime: "1 min read",
    tags: ["System Design", "Communication", "Performance", "Backend", "Server", "Frontend"],
    markdownFile: "Choose_Right_Way_Server_Frontend.md",
    published: true
  }
];
