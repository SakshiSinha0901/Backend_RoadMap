/* ============================================================
   6-MONTH BACKEND DEVELOPER ROADMAP
   Data + Interactivity
   Personalized for Sakshi Sinha
   ============================================================ */

const roadmap = [
  {
    month: 1,
    label: "Month 1",
    phase: "Core backend foundation",
    dailySplit: "3 hrs tech + 1 hr DSA",
    goal: "First production REST API",
    techs: ["Node.js (deep dive)", "Express.js", "REST API design", "HTTP protocol", "npm ecosystem", "Postman"],
    weeks: [
      {
        num: 1,
        title: "Node.js internals — how it actually works",
        dsa: "DSA: arrays & strings (bridge theory to code)",
        days: [
          { name: "Mon", task: "Event loop, call stack, callback queue — draw the diagram yourself without referencing anything" },
          { name: "Tue", task: "CommonJS modules, require(), module.exports — build 3 custom modules from scratch" },
          { name: "Wed", task: "fs module — read, write, append files. Build a basic structured file logger" },
          { name: "Thu", task: "Promises vs async/await — rewrite callback code step by step into async/await" },
          { name: "Fri", task: "npm — package.json, scripts, devDependencies vs dependencies. Set up nodemon for dev" }
        ],
        deliverable: "A Node.js file logger that reads input, processes it, and writes structured output — no Express yet.",
        dsaNote: "Arrays — two sum, max subarray, rotate array. Apply your existing array knowledge in C++ but now also implement in JS. 5 problems this week.",
        warning: null
      },
      {
        num: 2,
        title: "Express.js — routing, middleware, request/response cycle",
        dsa: "DSA: strings + char arrays",
        days: [
          { name: "Mon", task: "Express setup, first server, route handlers — GET / POST / PUT / DELETE for a todo resource" },
          { name: "Tue", task: "Route parameters, query strings, req.body — full CRUD for a todo list in memory" },
          { name: "Wed", task: "Middleware — built-in (express.json), third-party (morgan), custom middleware chain" },
          { name: "Thu", task: "Router — split routes into separate files. Organize by resource: users, items, appointments" },
          { name: "Fri", task: "Error middleware — centralized error handler at the bottom of all routes. Test with Postman." }
        ],
        deliverable: "In-memory CRUD API for a simple resource with proper routing, middleware, and error handling.",
        dsaNote: "Strings — anagram check, palindrome, longest substring without repeat. Your char array knowledge maps perfectly here. 5 problems.",
        warning: null
      },
      {
        num: 3,
        title: "REST API design principles",
        dsa: "DSA: recursion applied to real code",
        days: [
          { name: "Mon", task: "HTTP status codes — 200/201/400/401/403/404/500 — when to use each, understand not just memorize" },
          { name: "Tue", task: "REST conventions — naming resources, nested routes /doctors/:id/appointments, versioning /api/v1/" },
          { name: "Wed", task: "Input validation — express-validator. Sanitize data, reject bad inputs, return clear error messages" },
          { name: "Thu", task: "Response structure — consistent JSON shape: { success, data, message, error } across all routes" },
          { name: "Fri", task: "Environment config — .env, dotenv, never hardcode secrets. Add .env to .gitignore immediately." }
        ],
        deliverable: "Refactor Week 2 API to follow proper REST conventions with validated inputs and consistent JSON responses.",
        dsaNote: "Recursion — factorial, fibonacci, flatten nested array, binary search recursive version. Your existing recursion theory gets converted to working code. 5 problems.",
        warning: null
      },
      {
        num: 4,
        title: "Upgrade your Doctor Appointment project with a proper backend",
        dsa: "DSA: revision + 2 timed mock problems",
        days: [
          { name: "Mon", task: "Redesign the Doctor Appointment API — map all endpoints needed before writing a single line of code" },
          { name: "Tue", task: "Build the appointments router with full CRUD and proper input validation on every route" },
          { name: "Wed", task: "Add triage logic as middleware — emergency vs regular priority as a chainable middleware function" },
          { name: "Thu", task: "Centralized error handling + environment config + complete Postman collection for all routes" },
          { name: "Fri", task: "Test all routes, fix edge cases, push to GitHub with a proper README and setup instructions" }
        ],
        deliverable: "Refactored Doctor Appointment backend — production-structured Express API, pushed to GitHub, documented in README.",
        dsaNote: "Revision day — revisit all 15 problems from Weeks 1–3. Solve 2 unseen medium problems timed at 30 min each. Log what you got stuck on.",
        warning: "Month 1 checkpoint: If you cannot build an Express route, add middleware, and explain the event loop without notes — do NOT move to Month 2. Spend 3 extra days here. Moving forward with gaps compounds into bigger problems."
      }
    ]
  },

  {
    month: 2,
    label: "Month 2",
    phase: "Databases — SQL mastery + NoSQL",
    dailySplit: "3 hrs DB work + 1 hr DSA",
    goal: "API with real persistent database",
    techs: ["PostgreSQL", "Advanced SQL", "MongoDB", "Sequelize ORM", "Mongoose ODM", "Database design patterns"],
    weeks: [
      {
        num: 5,
        title: "PostgreSQL — SQL you actually need for backend roles",
        dsa: "DSA: LinkedList — code what you know in theory",
        days: [
          { name: "Mon", task: "Install PostgreSQL + pgAdmin. Create DB, tables, constraints — do this from the terminal, not just GUI" },
          { name: "Tue", task: "JOINs — INNER, LEFT, RIGHT, FULL. Write 10 join queries on your appointment data" },
          { name: "Wed", task: "Indexes — what they are, when to add them, use EXPLAIN ANALYZE to measure actual query cost" },
          { name: "Thu", task: "Transactions — BEGIN, COMMIT, ROLLBACK. Understand ACID with a real transfer example" },
          { name: "Fri", task: "Database normalization — 1NF to 3NF. Redesign your appointment schema properly." }
        ],
        deliverable: "Normalized appointment database schema in PostgreSQL with indexes and 10 meaningful queries written and tested.",
        dsaNote: "LinkedList — implement singly linked list in C++ from scratch: insert, delete, reverse, detect cycle. Your pointer knowledge is the foundation. Write the code — not just theory. 5 problems.",
        warning: null
      },
      {
        num: 6,
        title: "Connect PostgreSQL to Express — real persistence",
        dsa: "DSA: LinkedList medium problems",
        days: [
          { name: "Mon", task: "node-postgres (pg) library — connect Express to PostgreSQL, set up a connection pool properly" },
          { name: "Tue", task: "Parameterized queries — prevent SQL injection from the start, never concatenate user input into SQL" },
          { name: "Wed", task: "Replace in-memory storage with real DB queries in your Doctor Appointment API" },
          { name: "Thu", task: "DB error handling — connection failures, constraint violations, proper error messages back to client" },
          { name: "Fri", task: "Sequelize ORM — models, migrations, define associations (one-to-many: doctor has many appointments)" }
        ],
        deliverable: "Doctor Appointment API now reads and writes to real PostgreSQL — data survives a server restart.",
        dsaNote: "LinkedList medium problems — merge two sorted lists, remove nth node from end, find middle, palindrome linked list. 5 problems. Do NOT look at hints for the first 20 minutes.",
        warning: null
      },
      {
        num: 7,
        title: "MongoDB — when and why to use NoSQL",
        dsa: "DSA: recursion on trees (introduction)",
        days: [
          { name: "Mon", task: "MongoDB install + MongoDB Compass. Understand documents vs rows, collections vs tables fundamentally" },
          { name: "Tue", task: "CRUD in MongoDB shell — insertOne, find with filters, updateOne, deleteOne with conditions" },
          { name: "Wed", task: "Aggregation pipeline — $match, $group, $sort, $project. Build 5 analytics queries on appointment data" },
          { name: "Thu", task: "Mongoose ODM — Schema definition, Model, built-in validation, pre/post hooks" },
          { name: "Fri", task: "Rebuild Lost & Found backend with MongoDB + Mongoose (items, reports, status tracking)" }
        ],
        deliverable: "Lost & Found backend rebuilt with MongoDB — items, reports, and image metadata stored as documents.",
        dsaNote: "Introduction to trees via recursion — tree height, count nodes, inorder/preorder traversal. Your recursion from Month 1 makes DFS natural. 4 problems.",
        warning: null
      },
      {
        num: 8,
        title: "Database design mastery + choosing SQL vs NoSQL",
        dsa: "DSA: revision + timed mock",
        days: [
          { name: "Mon", task: "Design patterns — one-to-many, many-to-many, embedding vs referencing in MongoDB with real tradeoffs" },
          { name: "Tue", task: "When SQL, when MongoDB — write your own decision framework with examples. Not someone else's." },
          { name: "Wed", task: "Database migrations — why they matter, how to manage schema changes without losing production data" },
          { name: "Thu", task: "Query optimization — slow queries, the N+1 problem, eager loading in Sequelize with examples" },
          { name: "Fri", task: "Portfolio update — both projects now have real databases. Update GitHub README with schema diagrams." }
        ],
        deliverable: "Both projects on GitHub with real DB backends, documented schemas, and clear README explaining tech choices.",
        dsaNote: "Timed mock — solve 2 medium problems (30 min each, no hints). Review all LinkedList + recursion problems from Weeks 5–7. Log confidence rating for each pattern.",
        warning: "Month 2 checkpoint: Can you write a JOIN query, explain the N+1 problem, and connect Express to a database without referencing tutorials? If no — stay here. If yes — Month 3 builds directly on your Express knowledge."
      }
    ]
  },

  {
    month: 3,
    label: "Month 3",
    phase: "Authentication + Security + Middleware",
    dailySplit: "3 hrs security + 1 hr DSA",
    goal: "Complete auth system in your project",
    techs: ["JWT", "OAuth 2.0 basics", "bcrypt", "Passport.js", "Helmet.js", "Winston (logging)", "express-rate-limit"],
    weeks: [
      {
        num: 9,
        title: "JWT — the backbone of modern API auth",
        dsa: "DSA: stacks and queues",
        days: [
          { name: "Mon", task: "How JWT works — header.payload.signature. Decode one on jwt.io and understand every part" },
          { name: "Tue", task: "Sign a JWT on login, verify it on protected routes — implement from scratch with jsonwebtoken" },
          { name: "Wed", task: "Auth middleware — protect routes, extract user from token, attach user to req.user" },
          { name: "Thu", task: "Refresh tokens — why access tokens expire, implement refresh token rotation correctly" },
          { name: "Fri", task: "Role-based access control — admin vs patient vs doctor roles in your appointment system" }
        ],
        deliverable: "Doctor Appointment API has login/register + protected routes + role-based access control using JWT.",
        dsaNote: "Stacks — implement stack, valid parentheses, next greater element, min stack. Queue — implement queue using stacks. Your pointer knowledge helps implementing from scratch. 5 problems.",
        warning: null
      },
      {
        num: 10,
        title: "Password security + input validation done right",
        dsa: "DSA: binary search patterns",
        days: [
          { name: "Mon", task: "bcrypt — why you never store plain passwords, what salt rounds do, hash + compare workflow" },
          { name: "Tue", task: "express-validator — validate email format, password strength, required fields on every single route" },
          { name: "Wed", task: "SQL injection — write a deliberately vulnerable query, exploit it, then fix it with parameterized queries" },
          { name: "Thu", task: "XSS — what it is, how input sanitization and output encoding prevent it in your responses" },
          { name: "Fri", task: "CORS — configure properly, understand origin whitelisting, handle preflight OPTIONS requests" }
        ],
        deliverable: "All routes have input validation. Passwords are hashed with bcrypt. SQL injection is impossible. CORS is configured correctly.",
        dsaNote: "Binary search — classic implementation, search in rotated array, find first/last position, binary search on answer (aggressive cows). 5 problems. This pattern appears most in company OAs.",
        warning: null
      },
      {
        num: 11,
        title: "Professional middleware architecture — logging + error handling",
        dsa: "DSA: two pointers + sliding window",
        days: [
          { name: "Mon", task: "Winston logger — log levels (info/warn/error), write to file and console simultaneously, structured JSON logs" },
          { name: "Tue", task: "Global error handler — catch all unhandled errors, format consistently, never leak stack traces to clients" },
          { name: "Wed", task: "express-rate-limit — prevent brute force attacks on login routes, 429 status, custom messages" },
          { name: "Thu", task: "Helmet.js — set security headers automatically. Understand what each header actually does." },
          { name: "Fri", task: "Request ID middleware — attach a unique UUID to every request for complete tracing in logs" }
        ],
        deliverable: "API has structured logging, rate limiting on auth routes, security headers via Helmet, and a clean centralized error handler.",
        dsaNote: "Two pointers — pair sum, remove duplicates, container with most water. Sliding window — max sum subarray of size k, longest substring without repeat. 5 problems.",
        warning: null
      },
      {
        num: 12,
        title: "OAuth 2.0 + Passport.js + full security audit",
        dsa: "DSA: revision + interview simulation",
        days: [
          { name: "Mon", task: "OAuth 2.0 flow — authorization code flow. Understand step by step what Google login actually does." },
          { name: "Tue", task: "Passport.js — local strategy first, then add Google OAuth strategy alongside it" },
          { name: "Wed", task: "Add Google login to Doctor Appointment project. Test full flow: Google → callback → JWT issued." },
          { name: "Thu", task: "Security audit — go through OWASP Top 10 list, check your codebase against each vulnerability" },
          { name: "Fri", task: "Swagger/OpenAPI — write complete API documentation for all endpoints with request/response schemas" }
        ],
        deliverable: "Project has local + Google OAuth login, rate limiting, logging, security headers — a secure, professional API.",
        dsaNote: "Timed mock — 2 medium problems (30 min each). Review stacks, queues, binary search, two pointers. Any pattern below 3/5 confidence — drill 3 more problems in it before Month 4.",
        warning: "Month 3 checkpoint: Can you implement JWT auth from scratch, explain what bcrypt does and why, and handle errors globally without tutorials? These are standard backend interview questions. If not solid — one more week here before moving on."
      }
    ]
  },

  {
    month: 4,
    label: "Month 4",
    phase: "Performance + Caching + Architecture",
    dailySplit: "2.5 hrs tech + 1.5 hr DSA",
    goal: "Scalable, cacheable API + system design basics",
    techs: ["Redis", "Caching strategies", "RabbitMQ basics", "Bull queue", "API pagination", "Swagger/OpenAPI", "System design concepts"],
    weeks: [
      {
        num: 13,
        title: "Redis — caching that actually matters",
        dsa: "DSA: trees (DFS + BFS)",
        days: [
          { name: "Mon", task: "What Redis is — in-memory key-value store. Data types: string, hash, list, set, sorted set with examples" },
          { name: "Tue", task: "Connect Redis to Express using ioredis. Cache a slow DB query — measure before/after response time" },
          { name: "Wed", task: "Cache invalidation strategies — TTL, event-based, write-through. Understand the real tradeoffs." },
          { name: "Thu", task: "Redis for session storage — replace in-memory sessions with Redis-backed persistent sessions" },
          { name: "Fri", task: "Redis pub/sub basics — real-time messaging between services, understanding the producer-consumer model" }
        ],
        deliverable: "Doctor Appointment API caches frequently-read doctor availability in Redis. Measure and document the response time improvement.",
        dsaNote: "Trees — DFS (inorder, preorder, postorder), BFS (level order), max depth, path sum. Your recursion from Month 1 makes DFS natural. BFS uses queue — which you built in Month 3. 6 problems.",
        warning: null
      },
      {
        num: 14,
        title: "Message queues + async processing",
        dsa: "DSA: graphs — BFS + DFS",
        days: [
          { name: "Mon", task: "Why message queues exist — decouple services, handle traffic spikes, retry failed jobs reliably" },
          { name: "Tue", task: "RabbitMQ setup — producer, consumer, queue, exchange. Understand each component individually." },
          { name: "Wed", task: "Build: appointment confirmation email queued via RabbitMQ (use nodemailer as the consumer)" },
          { name: "Thu", task: "Bull queue — simpler Redis-based alternative. Job retries, delays, priority queues with real code" },
          { name: "Fri", task: "Use Bull to process Lost & Found image uploads asynchronously instead of blocking the HTTP request" }
        ],
        deliverable: "Email notifications for appointments go through a queue — API responds instantly, email processes in background.",
        dsaNote: "Graphs — represent as adjacency list, BFS (shortest path in unweighted), DFS (connected components, cycle detection). Number of islands, clone graph, course schedule. 5 problems. Start now — freshers lose marks here.",
        warning: null
      },
      {
        num: 15,
        title: "API design mastery — pagination, filtering, versioning, docs",
        dsa: "DSA: graph intermediate",
        days: [
          { name: "Mon", task: "Pagination — offset vs cursor-based. Implement both, understand when cursor-based is the better choice" },
          { name: "Tue", task: "Filtering and sorting — ?status=emergency&sort=date&order=asc — build a generic query builder" },
          { name: "Wed", task: "API versioning — /api/v1/ vs header-based. Implement v1 and v2 of one endpoint simultaneously" },
          { name: "Thu", task: "Complete Swagger/OpenAPI docs — document every endpoint with request bodies and response schemas" },
          { name: "Fri", task: "Postman collections — organize all API tests into a shareable collection, add it to your GitHub" }
        ],
        deliverable: "Full Swagger documentation for your Doctor Appointment API — accessible at /api-docs — ready to share with recruiters.",
        dsaNote: "Dijkstra's shortest path (conceptual + implementation), topological sort, detect cycle in directed graph. 4 problems. Focus on problem setup and approach, not just copying code.",
        warning: null
      },
      {
        num: 16,
        title: "System design fundamentals — think like a backend engineer",
        dsa: "DSA: full revision + interview simulation",
        days: [
          { name: "Mon", task: "Scalability concepts — vertical vs horizontal scaling, stateless design, when each approach applies" },
          { name: "Tue", task: "Load balancing — round robin, least connections. Why every backend engineer must understand this." },
          { name: "Wed", task: "CAP theorem — Consistency, Availability, Partition tolerance. Which does MongoDB sacrifice? PostgreSQL?" },
          { name: "Thu", task: "Design a URL shortener like Bit.ly — walk through schema, API design, caching layer, scalability plan" },
          { name: "Fri", task: "Design your Doctor Appointment system at 1 million users. What breaks? What do you add and why?" }
        ],
        deliverable: "Written system design document for both your projects at scale — 2 pages each, posted on GitHub.",
        dsaNote: "Full timed mock — 3 problems in 90 minutes (1 easy, 2 medium). Review all graph + tree problems. Can you identify the pattern within 5 minutes of reading? That is the honest test.",
        warning: "Month 4 checkpoint: Redis caching, queue-based async processing, and system design basics are interview questions at ServiceNow, Philips, and Amazon. If these feel vague — do not skip them. One more week here is better than having gaps in Month 5."
      }
    ]
  },

  {
    month: 5,
    label: "Month 5",
    phase: "Cloud + DevOps + Deployment",
    dailySplit: "2.5 hrs cloud + 1.5 hr DSA",
    goal: "Live deployed app on cloud infrastructure",
    techs: ["Docker", "AWS EC2", "AWS S3", "AWS RDS", "GitHub Actions", "Nginx", "PM2", "Jest (testing)"],
    weeks: [
      {
        num: 17,
        title: "Docker — containerize everything",
        dsa: "DSA: dynamic programming 1D",
        days: [
          { name: "Mon", task: "What Docker solves — the 'it works on my machine' problem. Images vs containers. Install Docker." },
          { name: "Tue", task: "Write a Dockerfile for your Node.js API — base image, COPY, npm install, EXPOSE, CMD" },
          { name: "Wed", task: "docker-compose — run Node.js + PostgreSQL + Redis together with a single command" },
          { name: "Thu", task: "Multi-stage Dockerfile — smaller production image, separate dev and prod environment configs" },
          { name: "Fri", task: "Push your image to Docker Hub. Pull it on another machine and run it. Confirm it works." }
        ],
        deliverable: "Doctor Appointment project runs entirely via docker-compose — one command starts Node.js, PostgreSQL, and Redis.",
        dsaNote: "DP 1D — climbing stairs, house robber, coin change, longest increasing subsequence. Understand the recurrence relation before coding. Implement both memoization and tabulation. 5 problems.",
        warning: null
      },
      {
        num: 18,
        title: "AWS — deploy your first real cloud application",
        dsa: "DSA: DP 2D basics",
        days: [
          { name: "Mon", task: "AWS Free Tier setup — EC2 (t2.micro), understand regions, security groups, key pairs, IAM basics" },
          { name: "Tue", task: "Deploy your Docker container to EC2 — SSH in, install Docker, pull image, run with env vars" },
          { name: "Wed", task: "AWS S3 — store uploaded images from Lost & Found. Use pre-signed URLs for secure client access." },
          { name: "Thu", task: "AWS RDS — managed PostgreSQL. Point your API at RDS instead of local DB. Connection strings." },
          { name: "Fri", task: "Nginx — reverse proxy on EC2. Route /api to Node.js, understand SSL termination concept." }
        ],
        deliverable: "Doctor Appointment API is live on a public URL via AWS EC2 + RDS + S3. Add the live link to your resume.",
        dsaNote: "DP 2D — unique paths, minimum path sum, edit distance (conceptual). 0/1 Knapsack full implementation. 4 problems. If 1D DP is not solid — spend this week on 1D instead. Depth over breadth.",
        warning: null
      },
      {
        num: 19,
        title: "CI/CD — automate your deployment pipeline",
        dsa: "DSA: greedy problems",
        days: [
          { name: "Mon", task: "GitHub Actions — understand workflows, jobs, steps, runners, triggers (on push to main branch)" },
          { name: "Tue", task: "Write a workflow: on push → run tests → build Docker image → push to Docker Hub automatically" },
          { name: "Wed", task: "Add deployment step — SSH into EC2, pull new image, restart container automatically on every push" },
          { name: "Thu", task: "Jest — write unit tests for your API routes and middleware. Aim for 60%+ test coverage." },
          { name: "Fri", task: "PM2 — process manager for Node.js. Auto-restart on crash, cluster mode, centralized log management" }
        ],
        deliverable: "Push to main on GitHub automatically tests and deploys to EC2. Zero manual deployment steps required.",
        dsaNote: "Greedy — activity selection, fractional knapsack, jump game, gas station. Understand the greedy choice property — why does locally optimal lead to globally optimal here? 5 problems.",
        warning: null
      },
      {
        num: 20,
        title: "Production hardening + monitoring",
        dsa: "DSA: final revision + timed mock set",
        days: [
          { name: "Mon", task: "Environment management — dev/staging/prod configs, secrets management with AWS Secrets Manager" },
          { name: "Tue", task: "Health check endpoint — /health returns server status, DB connection status, Redis status" },
          { name: "Wed", task: "Monitoring basics — CloudWatch logs from EC2. Set an alarm on error rate spike to your email." },
          { name: "Thu", task: "Load testing — use k6 or Artillery to simulate 100 concurrent users. Find where the API breaks." },
          { name: "Fri", task: "Portfolio cleanup — both projects have live URLs, Docker, CI/CD, and complete documentation" }
        ],
        deliverable: "Production-grade deployed app with CI/CD, health checks, monitoring alerts, and load test results documented in README.",
        dsaNote: "Full timed mock — 3 problems in 90 min. Review DP + greedy. Can you solve a medium problem you have never seen in 35 minutes? That is the honest benchmark.",
        warning: "Month 5 checkpoint: A live deployed project with CI/CD makes you more credible than 90% of freshers who apply. Do not skip deployment — recruiters check GitHub links. If your project is not live, it does not fully count."
      }
    ]
  },

  {
    month: 6,
    label: "Month 6",
    phase: "Interview mode + portfolio final",
    dailySplit: "1.5 hrs project + 2.5 hr interview prep",
    goal: "Interview-ready, job applications live",
    techs: ["Microservices concepts", "API gateway", "TypeScript basics", "Interview system design", "Mock interviews", "Resume + applications"],
    weeks: [
      {
        num: 21,
        title: "Microservices + TypeScript — future-proof your backend",
        dsa: "DSA: backtracking",
        days: [
          { name: "Mon", task: "Microservices vs monolith — when to split, REST vs event-driven communication, real tradeoffs" },
          { name: "Tue", task: "API gateway pattern — single entry point, routing to services, authentication at the gateway level" },
          { name: "Wed", task: "TypeScript basics — types, interfaces, enums. Convert one Express route file to TypeScript today." },
          { name: "Thu", task: "TypeScript + Express — typed request/response objects, typed middleware, typed Mongoose models" },
          { name: "Fri", task: "Split Doctor Appointment into 2 micro-services: auth-service + appointment-service (architecture + code)" }
        ],
        deliverable: "TypeScript conversion of core routes + written microservices architecture diagram posted on GitHub.",
        dsaNote: "Backtracking — N-queens, subsets, permutations, combination sum. Understand the decision tree mentally before writing code. 5 problems. This is the last new pattern — everything else is revision from here.",
        warning: null
      },
      {
        num: 22,
        title: "Build your capstone project — one thing that shows everything",
        dsa: "DSA: company-specific OA practice",
        days: [
          { name: "Mon", task: "Design a Job Board API (post jobs, apply, track status, notifications) — full schema design first" },
          { name: "Tue", task: "Build: Auth + PostgreSQL + Redis caching for job listings. Proper roles: employer vs applicant." },
          { name: "Wed", task: "Build: Application submission endpoint + Bull queue for automated email notifications" },
          { name: "Thu", task: "Build: Admin panel routes + role-based access control + complete Swagger documentation" },
          { name: "Fri", task: "Deploy to AWS with CI/CD pipeline. Write system design doc. Add to resume and LinkedIn today." }
        ],
        deliverable: "Third project — a Job Board API using every skill from 5 months. This is your strongest portfolio piece.",
        dsaNote: "LeetCode company-specific filters — ServiceNow, Amazon, Philips tagged problems. Solve 10 problems you have never seen before. Track: pattern identified correctly? Time taken? Confidence rating?",
        warning: null
      },
      {
        num: 23,
        title: "Interview preparation — backend concepts + system design rounds",
        dsa: "DSA: mock interviews daily",
        days: [
          { name: "Mon", task: "Top 30 backend interview questions — answer each in writing first, then practice saying them out loud" },
          { name: "Tue", task: "System design practice — design Twitter feed, design a notification service, design rate limiter" },
          { name: "Wed", task: "Behavioral questions — STAR method: project ownership, debugging challenge, learning from failure" },
          { name: "Thu", task: "Mock interview #1 — find a peer, do a timed 45-min DSA + explanation round. Record yourself." },
          { name: "Fri", task: "Review the recording — what did you say correctly? Where did you hesitate? What needs fixing?" }
        ],
        deliverable: "Written answers to 30 backend interview questions. 1 completed mock interview recorded and reviewed.",
        dsaNote: "Daily 45-min timed problem (1 medium). No hints for first 25 minutes. Explain your approach out loud as you solve — this trains interview communication at the same time.",
        warning: null
      },
      {
        num: 24,
        title: "Apply + final polish + never stop building",
        dsa: "DSA: final mock + error log review",
        days: [
          { name: "Mon", task: "Resume update — add all 3 projects with live links, tech stack, and 2-line impact descriptions" },
          { name: "Tue", task: "LinkedIn optimization — headline, about section, skills, all 3 projects, open to work badge" },
          { name: "Wed", task: "Apply to 10 companies — ServiceNow, Philips, Adobe, Walmart, strong startups. Personalize each." },
          { name: "Thu", task: "Mock interview #2 — full round: DSA + system design + behavioral. Treat it exactly like a real interview." },
          { name: "Fri", task: "Review error log from all 6 months — what patterns gave the most trouble? Drill those one final time." }
        ],
        deliverable: "3 deployed projects on GitHub + updated resume + 10 applications submitted + LeetCode profile showing 100+ problems solved.",
        dsaNote: "Final benchmark — solve 3 problems from your weakest pattern, timed, no hints, explain out loud. Clear 2/3 in time = interview ready. If not — 2 more weeks of targeted drilling before applying.",
        warning: "Final reality check: Most freshers apply with 0 deployed projects, no documentation, and theory-only knowledge. You will have 3 live projects, CI/CD, cloud deployment, authentication, caching, and message queues. That is a fundamentally different profile. Apply with confidence."
      }
    ]
  }
];

/* ============================================================
   RENDER ENGINE
   ============================================================ */

let activeMonth = 0;

function renderNav() {
  const nav = document.getElementById('monthNav');
  nav.innerHTML = roadmap.map((m, i) => `
    <button
      class="month-btn ${i === activeMonth ? 'active' : ''}"
      onclick="switchMonth(${i})"
    >${m.label} — ${m.phase}</button>
  `).join('');
}

function renderMonth(idx) {
  const m = roadmap[idx];
  const view = document.getElementById('monthView');

  view.innerHTML = `
    <div class="month-meta">
      <div class="meta-card">
        <div class="meta-label">Phase</div>
        <div class="meta-val">${m.phase}</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">Daily split</div>
        <div class="meta-val">${m.dailySplit}</div>
      </div>
      <div class="meta-card">
        <div class="meta-label">Month goal</div>
        <div class="meta-val">${m.goal}</div>
      </div>
    </div>

    <div class="tech-section-label">Technologies this month</div>
    <div class="tech-tags">
      ${m.techs.map(t => `<span class="tech-tag">${t}</span>`).join('')}
    </div>

    ${m.weeks.map((w, wi) => renderWeek(w, wi)).join('')}
  `;

  view.style.animation = 'none';
  requestAnimationFrame(() => { view.style.animation = ''; });
}

function renderWeek(w, wi) {
  const weekId = `week-${w.num}`;
  return `
    <div class="week-block">
      <div class="week-header" id="header-${weekId}" onclick="toggleWeek('${weekId}')">
        <span class="week-num-badge">Week ${w.num}</span>
        <span class="week-title-text">${w.title}</span>
        <span class="week-dsa-badge">${w.dsa}</span>
        <span class="week-toggle">+</span>
      </div>
      <div class="week-body" id="body-${weekId}">
        <div class="day-grid">
          ${w.days.map(d => `
            <div class="day-cell">
              <div class="day-name">${d.name}</div>
              <div class="day-task">${d.task}</div>
            </div>
          `).join('')}
        </div>
        <div class="deliverable">${w.deliverable}</div>
        <div class="dsa-strip">${w.dsaNote}</div>
        ${w.warning ? `<div class="warning-strip">${w.warning}</div>` : ''}
      </div>
    </div>
  `;
}

function toggleWeek(weekId) {
  const header = document.getElementById(`header-${weekId}`);
  const body   = document.getElementById(`body-${weekId}`);
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  header.classList.toggle('open', !isOpen);
}

function switchMonth(idx) {
  activeMonth = idx;
  renderNav();
  renderMonth(idx);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderMonth(activeMonth);
});
