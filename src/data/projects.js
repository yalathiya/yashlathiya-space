import { Activity, ArrowLeftRight, Gauge, Network, Radio, ShieldCheck } from 'lucide-react';

// icon is the large picture on the card; extraIcons are the smaller ones beside it.
export const projects = [
  {
    id: "side-kick",
    name: "Side-Kick",
    icon: Network,
    extraIcons: [ShieldCheck, Gauge, Activity],
    description: "A zero-config API sidecar proxy written in Go. It runs in front of a backend service and adds rate limiting, request tracing, structured logs and metrics without changes to the service's code.",
    highlights: [
      "Token bucket rate limiting per IP address",
      "Prometheus metrics and a health endpoint",
      "Live dashboard for traffic, latency and status codes",
      "Unit and integration tests, including concurrency safety"
    ],
    techStack: ["Go", "Chi", "Prometheus"],
    github: "https://github.com/yalathiya/Side-Kick",
    articleUrl: null,
    featured: true
  },
  {
    id: "server-client-communication",
    name: "Server-Client Communication Strategies",
    icon: ArrowLeftRight,
    extraIcons: [Radio, Network],
    description: "Examples of the ways a server and a frontend can exchange data, with an article that compares them and helps you choose.",
    highlights: [
      "REST APIs, MVC, WebSocket and Server-Sent Events",
      "Polling, pushing and Web Workers"
    ],
    techStack: ["REST", "WebSocket", "SSE", "JavaScript"],
    github: "https://github.com/yalathiya/Server-Client-Communication-Strategies",
    articleUrl: "https://medium.com/@yash_l/the-right-approach-to-connect-server-frontend-api-websocket-sse-more-45e15e010430",
    featured: true
  }
];
