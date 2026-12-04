export const FULLSTACK_CONCEPTS = [
  {
    title: "SSR, CSR, SSG & ISR",
    content:
      "How and where HTML is generated—in the browser, at build time, or on the server per request—directly impacting SEO, Time to First Byte (TTFB), and initial load speed.",
  },
  {
    title: "Client State vs. Server State",
    content:
      "Separating local UI state (modals, theme toggles) from asynchronous remote data that requires caching, deduplication, optimistic updates, and background revalidation.",
  },
  {
    title: "RESTful APIs, GraphQL & WebSockets",
    content:
      "Communication contracts defining how clients request, mutate, and subscribe to live data from backend services using HTTP methods, schemas, or persistent bi-directional connections.",
  },
  {
    title: "Middleware & Rate Limiting",
    content:
      "Request-response pipeline interceptors that handle logging, payload validation, centralized error formatting, and IP/user throttling before requests reach core business logic.",
  },
  {
    title: "Authentication & Authorization",
    content:
      "Verifying user identity and enforcing role-based permissions across frontend routes and backend endpoints using JWTs, HTTP-only cookies, OAuth 2.0, and RBAC.",
  },
  {
    title: "CORS, CSRF & XSS Protection",
    content:
      "Browser security policies and defensive patterns—such as Same-Origin rules, Content Security Policies, input sanitization, and SameSite cookies—that prevent unauthorized requests and script injection.",
  },
  {
    title: "Relational vs. NoSQL & Database Indexing",
    content:
      "Structuring schemas for ACID integrity or flexible scale, resolving N+1 query bottlenecks, and using B-Tree or composite indexes to eliminate slow full-table scans.",
  },
  {
    title: "Distributed Caching with Redis",
    content:
      "Storing frequently accessed read data in memory using cache-aside patterns and TTL expiration to reduce primary database load and deliver sub-millisecond responses.",
  },
  {
    title: "Docker, Reverse Proxies & CI/CD",
    content:
      "Packaging services into reproducible containers, routing traffic with SSL termination through reverse proxies like Nginx, and automating testing and deployment pipelines.",
  },
];