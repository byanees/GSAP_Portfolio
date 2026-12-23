// Case studies from Anees' CV and his own write-ups of how each system works.
// Only facts he has stated; no invented metrics. Headline figures come from
// ./metrics so they stay in step with the rest of the site.

import { METRICS } from "./metrics";

export type Result = { value: string; label: string };

export type ProjectFacts = {
  slug: string;
  /** Real problem domain, shown as the card's category label. */
  domain: string;
  title: string;
  company: string;
  role: string;
  period: string;
  region?: string;
  featured?: boolean;
  summary: string;
  /** Search snippet, for when the summary runs past ~155 characters. */
  metaDescription?: string;
  /** The <title> and share card headline, when the card title is too short to
   *  say the stack and the domain a search would use. */
  seoTitle?: string;
  problem: string;
  built: string[];
  results: Result[];
  stack: string[];
};

/** The small working model that opens a case study or a note. */
export type ModelName = "agentic" | "rtp" | "scheduler" | "promote" | "bus" | "certificate" | "dashboards" | "redis" | "tlv";

/** What a case study needs to stand on the portfolio page. A project told
 *  inside a note (NOTE_PROJECTS) has none of it. */
export type CaseStudy = ProjectFacts & {
  /** Its id on the portfolio page: /portfolio#request-to-pay. */
  anchor: string;
  /** Its name in the menu and in the list beside the projects. */
  shortTitle: string;
  /** The one result that stands for it. */
  outcome: Result;
  model: ModelName;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "supervised-agentic-delivery",
    anchor: "agentic",
    shortTitle: "Supervised agentic delivery",
    outcome: { value: "40+", label: "production incidents handled under an 8-hour SLA" },
    model: "agentic",
    domain: "Agentic AI",
    title: "Supervised Agentic Delivery",
    seoTitle: "Supervised Agentic Delivery: LLM Agents on Production Code",
    company: "Systems Limited",
    role: "Full Stack Engineer",
    period: "2026 - Present",
    featured: true,
    summary:
      "Three mode agents, picked by the work item. The agent does everything I can undo; merges, migrations, and database writes stay with me. Runs in Cursor, Claude Code, or any other agent.",
    metaDescription:
      "Supervised agentic delivery: 3 mode agents picked by the work item, 5 MCP tools, and human-owned merges. Built in Cursor, portable to Claude Code.",
    problem:
      "During hypercare, from September to October 2026, I worked on 40+ production incidents under an 8-hour SLA. Fast fixes only count if nothing else breaks. The Cursor setup I had, long specialist agents under an orchestrator, loaded a lot into every chat, and its guardrails held only as well as that day's prompt.",
    built: [
      "Three mode agents, picked by the Azure DevOps work item: a prod bug, hotfix, or test verification goes to L3 mode, a user story to feature mode, and a Teams message with no work item yet to triage mode",
      "L3 mode reads the work item and every comment on it, reproduces the issue on a test host, writes the smallest fix it can, then checks what else the fix could touch (notifications, scheduled jobs, integrations, config) before opening a PR to the latest release branch",
      "Feature mode runs a gap analysis before any code and opens its PR to develop. Triage mode finds the root cause and drafts a bug work item, writes no code unless I ask, and hands off to L3 once I confirm",
      "Six skills as playbooks: bug fix, feature delivery, triage, GitFlow, PR and work item write-ups, and live library docs",
      "Five tools over MCP: Codegraph first for the codebase, Context7 for library docs, Figma, Bytebase, and Azure DevOps",
      "Rule files that load in every chat: the database is read-only by default, topic branches only, no merges, no migrations, a browser on four test hosts and nowhere else, and every work item comment stays a draft until I approve it",
      "It replaced the orchestrator and its specialist agents, which are now archived",
      "Nothing in it is tied to Cursor: the modes, skills, rules, and MCP tools are plain files in the repo, so the same setup runs in Claude Code or any agent that loads rules and calls tools over MCP",
    ],
    results: [
      { value: "3", label: "mode agents, picked by the work item, in place of an orchestrator" },
      { value: "5", label: "tools over MCP: Codegraph, Context7, Figma, Bytebase, Azure DevOps" },
      { value: "0", label: "merges, migrations, or database writes left to the agent" },
    ],
    stack: ["Cursor", "MCP", "LLM agents", "Azure DevOps", "Context7", ".NET 9", "Angular"],
  },
  {
    slug: "request-to-pay",
    anchor: "request-to-pay",
    shortTitle: "Request to Pay",
    outcome: { value: METRICS.merchants, label: "merchants adopted it" },
    model: "rtp",
    domain: "Payments",
    title: "Request to Pay over App and USSD",
    seoTitle: "Request to Pay: Idempotent Payments over App and USSD",
    company: "Axian Group",
    role: "Software Engineer, led Request to Pay delivery",
    period: "2024 - 2026",
    featured: true,
    summary:
      "Led delivery of Request to Pay: a merchant requests money from a customer, who can pay from a push notification or a USSD prompt, and can never pay twice.",
    problem:
      "Merchants needed to collect payments from customers on any phone, smartphone or not. Sending every request down two channels at once raised the obvious risk: a customer paying on both.",
    built: [
      "Built the merchant flow: enter the customer's MSISDN, confirm the name through a name-check API, set the amount, and send",
      "Delivered each request to the customer twice, as a push notification in the app and as a USSD prompt, so it also reaches phones without data",
      "Made payment idempotent: the first payment settles the request, and any second attempt, on either channel, gets an 'already paid' business exception",
      "Closed the USSD loop with a callback that updates the request record in the database once the USSD payment completes",
    ],
    results: [
      { value: METRICS.merchants, label: "merchants adopted Request to Pay" },
      { value: "Paid once", label: "whichever channel the customer uses" },
    ],
    stack: [".NET", "Microservices", "USSD", "Push notifications", "Idempotency"],
  },
  {
    slug: "bulk-push-notification-scheduler",
    anchor: "scheduler",
    shortTitle: "Bulk push scheduler",
    outcome: { value: METRICS.notificationsPerRun, label: `notifications per run, in ${METRICS.runMinutes} minutes` },
    model: "scheduler",
    domain: "Messaging at scale",
    title: "Bulk Push Notification Scheduler",
    seoTitle: "Sending 800k Push Notifications per Run in .NET",
    company: "Axian Group",
    role: "Software Engineer",
    period: "2024 - 2026",
    featured: true,
    summary:
      `Built the scheduler behind bulk push campaigns: ${METRICS.notificationsPerRun} notifications per run in ${METRICS.runMinutes} minutes, read in chunks and sent with controlled parallelism to Android (FCM) and Huawei devices.`,
    metaDescription:
      `A .NET scheduler that sends ${METRICS.notificationsPerRun} push notifications per run in ${METRICS.runMinutes} minutes: chunked reads, controlled parallelism, FCM and Huawei delivery.`,
    problem:
      "A campaign can target 800k or more MSISDNs. Loading that many recipients into memory at once would take the system down, and anything that fails to send still has to go out.",
    built: [
      "Back-office flow: the admin imports a file of MSISDNs and sets the notification's body, type, and send time",
      "A scheduler picks up unprocessed notifications, then reads the MSISDNs stored against each one",
      "Recipients are read in fixed-size chunks instead of all at once, since holding 800k+ records in memory is not safe",
      "A semaphore caps parallelism at 2, so two workers each process a chunk at a time",
      "Each worker looks up the device (FCM or Huawei) and the notification content, then delivers to the right platform",
      "Sent records are marked processed, and anything that failed is retried once every chunk has been delivered",
    ],
    results: [
      { value: METRICS.notificationsPerRun, label: "notifications per run" },
      { value: `${METRICS.runMinutes} min`, label: "to dispatch a full run" },
    ],
    stack: [".NET", "Schedulers", "Semaphore", "FCM", "HMS Push"],
  },
  {
    slug: "preprod-image-promotion",
    anchor: "promote",
    shortTitle: "Build once, promote",
    outcome: { value: "99%", label: "fewer deployment errors" },
    model: "promote",
    domain: "DevOps",
    title: "Build Once, Promote to Production",
    seoTitle: "Build Once, Promote to Production: Docker & Jenkins CI/CD",
    company: "Axian Group",
    role: "Backend lead, telco agent apps",
    period: "2025 - 2026",
    summary:
      "Automated CI/CD for the telco agent apps with Docker and Jenkins. The image signed off in UAT on PreProd is the exact image that goes to production, under a new tag, which cut deployment errors by 99%.",
    metaDescription:
      "Docker and Jenkins CI/CD for telco agent apps: the image signed off in UAT is the exact image promoted to production, cutting deployment errors by 99%.",
    problem:
      "Deployments were slow and error-prone, and issues that never appeared in testing were turning up at runtime in production.",
    built: [
      "Automated the build and release pipeline with Jenkins, packaging each service as a Docker image",
      "Kept PreProd as a replica of production, so UAT runs against the same setup the release will land on",
      "Once UAT is signed off on PreProd, the same image is rolled out to production under a new tag, with no rebuild in between",
      "Tightened image tagging so every release is traceable to the exact image that was tested",
    ],
    results: [
      { value: "99%", label: "fewer deployment errors" },
      { value: "Same image", label: "from PreProd UAT to production" },
    ],
    stack: ["Docker", "Jenkins", "CI/CD", ".NET"],
  },
  {
    slug: "otapp-bus-ticketing",
    anchor: "bus",
    shortTitle: "Bus ticketing",
    outcome: { value: "One app", label: "for route, seat, payment and ticket" },
    model: "bus",
    domain: "Third-party integration",
    title: "Bus Ticketing Inside the Mixx Tanzania App",
    seoTitle: "Bus Ticketing and Wallet Payments in the Mixx Tanzania App",
    company: "Axian Group",
    role: "Software Engineer",
    period: "2024 - 2026",
    region: "Tanzania",
    summary:
      "Built bus ticketing into the Mixx Tanzania wallet app: pick a route, a bus and a seat, pay from the Mixx wallet, and get the ticket by email.",
    problem:
      "Buying a bus ticket meant leaving the wallet app and paying somewhere else. The super app needed ticketing as a first-class service, paid from the balance the customer already had.",
    built: [
      "Route search: the customer picks a source and destination, and buses load with their departure times",
      "Seat selection: they choose a bus, see which seats are available, and pick one",
      "Passenger details, including email, contact number, and emergency contact",
      "Payment from the customer's Mixx wallet, after which the ticket is issued and its details are emailed to them",
    ],
    results: [
      { value: "In-app", label: "search, seat, payment and ticket without leaving the wallet" },
      { value: "Emailed", label: "ticket details as soon as it is issued" },
    ],
    stack: [".NET", "Microservices", "Third-party APIs"],
  },
  {
    slug: "qualification-certificate-workflow",
    anchor: "certificate",
    shortTitle: "Certificate workflow",
    outcome: { value: "3 roles", label: "one decision on record" },
    model: "certificate",
    domain: "Enterprise workflow",
    title: "Qualification Certificate Workflow",
    seoTitle: "Enterprise Approval Workflow on .NET and Angular",
    company: "Systems Limited",
    role: "Full Stack Engineer",
    period: "2026 - Present",
    summary:
      "Built the Qualification Certificate workflow end to end: an investor applies, an admin reviews, an approver decides, and an approved QC is reported to an external system and announced.",
    metaDescription:
      "An end-to-end Qualification Certificate workflow on .NET and Angular: investor applies, admin reviews, approver decides, and approvals sync externally.",
    problem:
      "A QC application passes through three roles and can be sent back more than once, but has to end the same way every time: a decision on record, and an issued certificate the external system knows about.",
    built: [
      "Multi-step investor application, covering eligibility for the QC and selection of company representatives",
      "Company representatives can later add card details on the company's behalf through HyperPay, and view the company dashboard",
      "Admin review: the admin can send the application back for corrections, and the investor corrects and resubmits it",
      "Approval: the approver can reject, return the application to the reviewer, or approve it with a comment",
      "On approval, the external system is informed and notifications go out that the QC has been issued",
      "Role-based access control for investors, representatives, admins, and approvers",
    ],
    results: [
      { value: "3 roles", label: "investor, admin reviewer, approver" },
      { value: "End to end", label: "application to issued certificate" },
    ],
    stack: [".NET 9", "ABP.io", "Angular", "DDD", "HyperPay"],
  },
];

/** Projects told inside a note instead of on the portfolio page, by the note's
 *  slug. The note shows their results, role, and diagram. */
export const NOTE_PROJECTS: Record<string, ProjectFacts> = {
  "redis-connection-pool-exhaustion": {
    slug: "redis-connection-multiplexing",
    domain: "Reliability",
    title: "Redis Connection Multiplexing",
    seoTitle: "Redis Connection Multiplexing in .NET for a Telco App",
    company: "Axian Group",
    role: "Software Engineer, Mixx Tanzania app",
    period: "2024 - 2026",
    region: "Tanzania",
    featured: true,
    summary:
      "In the Mixx Tanzania app, every Redis call was opening its own connection. At peak that went past the connection limit and caused downtime, so I replaced it with one shared, multiplexed connection.",
    metaDescription:
      "Every Redis call in the Mixx Tanzania app opened its own connection, hitting the limit at peak. One shared, multiplexed connection ended the downtime.",
    problem:
      "Each request created a new Redis connection. During peak traffic, with 600k+ concurrent sessions, the connection count went past the limit, causing timeouts, runtime errors, and downtime in the Mixx Tanzania app.",
    built: [
      "Traced the peak-time timeouts to connection handling: every Redis call opened a new connection instead of reusing one",
      "Replaced it with a single, long-lived multiplexed connection shared across the application, so concurrent commands are pipelined over the same connection",
      "Created that connection once for the application's lifetime instead of per request, so the connection count stays flat however busy it gets",
      "Eliminated the timeout errors during peak traffic and made the platform noticeably more stable",
    ],
    results: [
      { value: METRICS.concurrentSessions, label: "concurrent sessions without running out of connections" },
      { value: "Zero", label: "Redis timeout errors at peak after the change" },
    ],
    stack: [".NET", "Redis", "Connection multiplexing"],
  },
  "one-api-per-dashboard-short-ttl": {
    slug: "backend-aggregation-layer",
    domain: "Platform & analytics",
    title: "Investor and Admin Dashboards: One API per Dashboard",
    seoTitle: "One API per Dashboard: .NET Aggregation Layer with Caching",
    company: "Systems Limited",
    role: "Full Stack Engineer",
    period: "2026 - Present",
    summary:
      "Nine dashboards, 4 for investors and 5 for admins, draw their data from another system's APIs. I centralised those calls in our ABP.io backend, so each dashboard makes one call, with a short-TTL cache in front.",
    metaDescription:
      "Nine investor and admin dashboards, one API each: an ABP.io aggregation layer over another system's APIs, with a short-TTL cache in front.",
    problem:
      "The dashboard data lives in another system, exposed through its own APIs. Calling them from the frontend would mean several requests per dashboard, made straight from the browser.",
    built: [
      "Centralised the external system's API calls in our own ABP.io backend",
      "Exposed a single API per dashboard, so the frontend makes one call instead of many",
      "Added a caching layer with a short TTL, so repeat loads are fast and the data stays current",
      "Covered all 9 dashboards: 4 on the investor side and 5 on the admin side",
    ],
    results: [
      { value: "9", label: "dashboards: 4 investor, 5 admin" },
      { value: "1 call", label: "per dashboard from the frontend" },
    ],
    stack: [".NET 9", "ABP.io", "Caching", "Angular"],
  },
};
