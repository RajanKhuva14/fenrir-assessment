import {
    ScanEntry,
    SeverityStat,
    OrgStats,
    ScanDetailData,
    LogEntry,
    Finding,
  } from "../types";
  
  export const orgStats: OrgStats = {
    org: "Project X",
    owner: "Nammagiri",
    totalScans: 100,
    scheduled: 1000,
    rescans: 100,
    failedScans: 100,
    lastUpdated: "10 mins ago",
  };
  
  export const severityStats: SeverityStat[] = [
    { severity: "Critical", count: 86, change: 2, trend: "up" },
    { severity: "High", count: 16, change: 0.9, trend: "up" },
    { severity: "Medium", count: 26, change: 0.9, trend: "down" },
    { severity: "Low", count: 16, change: 0.9, trend: "up" },
  ];
  
  export const scanEntries: ScanEntry[] = [
    {
      id: "scan-001",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 23, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-002",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 23, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-003",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 23, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-004",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 25, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-005",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 23, low: 19 },
      lastScan: "4d ago",
    },
    {
      id: "scan-006",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 23, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-007",
      name: "Web App Servers",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 25, low: 18 },
      lastScan: "4d ago",
    },
    {
      id: "scan-008",
      name: "Web App Servers",
      type: "Greybox",
      status: "Scheduled",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 0, low: 0 },
      lastScan: "4d ago",
    },
    {
      id: "scan-009",
      name: "Web App Servers",
      type: "Greybox",
      status: "Scheduled",
      progress: 100,
      vulnerabilities: { critical: 5, high: 12, medium: 0, low: 0 },
      lastScan: "4d ago",
    },
    {
      id: "scan-010",
      name: "IoT Devices",
      type: "Blackbox",
      status: "Failed",
      progress: 10,
      vulnerabilities: { critical: 2, high: 4, medium: 8, low: 1 },
      lastScan: "3d ago",
    },
    {
      id: "scan-011",
      name: "Temp Data",
      type: "Blackbox",
      status: "Failed",
      progress: 10,
      vulnerabilities: { critical: 2, high: 4, medium: 8, low: 1 },
      lastScan: "3d ago",
    },
    {
      id: "scan-012",
      name: "API Gateway",
      type: "Greybox",
      status: "In Progress",
      progress: 65,
      vulnerabilities: { critical: 1, high: 3, medium: 5, low: 2 },
      lastScan: "1d ago",
    },
    {
      id: "scan-013",
      name: "Auth Service",
      type: "Greybox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 8, high: 15, medium: 20, low: 12 },
      lastScan: "5d ago",
    },
    {
      id: "scan-014",
      name: "Payment Module",
      type: "Blackbox",
      status: "Completed",
      progress: 100,
      vulnerabilities: { critical: 3, high: 7, medium: 14, low: 9 },
      lastScan: "6d ago",
    },
    {
      id: "scan-015",
      name: "Cloud Infra",
      type: "Greybox",
      status: "Scheduled",
      progress: 0,
      vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
      lastScan: "7d ago",
    },
  ];
  
  const activityLogs: LogEntry[] = [
    {
      timestamp: "09:00:00",
      segments: [
        { text: "I'll begin a systematic penetration test on ", type: "normal" },
        { text: "helpdesk.democorp.com", type: "url" },
        {
          text: ". Let me start with reconnaissance and enumeration.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:01:00",
      segments: [
        {
          text: "Good! target is online. Now let me perform port scanning to identify running services.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:02:00",
      segments: [
        { text: "Excellent reconnaissance results:\n", type: "normal" },
        {
          text: "    - helpdesk.democorp.com: Apache httpd 2.4.65 on port 80 (web server)",
          type: "normal",
        },
        {
          text: "\nLet me probe the web server on target first to understand its structure.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:03:00",
      segments: [
        {
          text: 'Great! I found a login page for a Help Desk Platform. I can see a useful comment: ',
          type: "normal",
        },
        {
          text: '"TODO: Delete the testing account (test:test)"',
          type: "comment",
        },
        {
          text: ". Let me test this credential. The login redirects to ",
          type: "normal",
        },
        { text: "/password/test", type: "path" },
        {
          text: ". Let me follow that path and explore it.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:04:00",
      segments: [
        {
          text: "The POST method is not allowed on /password/test. Let me check what the JavaScript does - it posts to ",
          type: "normal",
        },
        { text: "'#'", type: "path" },
        {
          text: " which means the current page. Let me try a different approach.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:05:00",
      segments: [
        {
          text: "It redirects back to /password/test. Let me check if there's an /api endpoint or look for other paths. Let me also try exploring with the ",
          type: "normal",
        },
        { text: "test:test", type: "url" },
        {
          text: " password directly on other endpoints.",
          type: "normal",
        },
      ],
    },
    {
      timestamp: "09:06:00",
      segments: [
        {
          text: "Great! I can access the dashboard using the ",
          type: "normal",
        },
        { text: "'X-UserId: 10032'", type: "header" },
        {
          text: ' header. The dashboard shows "Welcome, John Doe". This suggests an ',
          type: "normal",
        },
        { text: "**IDOR vulnerability**", type: "bold" },
        {
          text: " - I can access any user's dashboard by just changing the X-UserId header. Let me explore more of the application...",
          type: "normal",
        },
      ],
    },
  ];
  
  const verificationLogs: LogEntry[] = [
    {
      timestamp: "09:10:00",
      segments: [
        { text: "Starting verification loop for ", type: "normal" },
        { text: "IDOR vulnerability", type: "bold" },
        { text: " on user dashboard endpoint.", type: "normal" },
      ],
    },
    {
      timestamp: "09:11:00",
      segments: [
        { text: "Testing with UserId range 10000-10050. Confirmed access to ", type: "normal" },
        { text: "47 unique user profiles", type: "keyword" },
        { text: " without authentication escalation.", type: "normal" },
      ],
    },
    {
      timestamp: "09:12:00",
      segments: [
        { text: "Verifying SQL injection on ", type: "normal" },
        { text: "/api/users/profile", type: "url" },
        { text: " — payload: ", type: "normal" },
        { text: "' OR 1=1 --", type: "path" },
        { text: " returned full user table. Confirmed blind SQLi.", type: "normal" },
      ],
    },
    {
      timestamp: "09:13:00",
      segments: [
        { text: "Rate limiting check on ", type: "normal" },
        { text: "/api/auth/login", type: "url" },
        { text: " — sent 500 requests in 10 seconds. No blocking detected. ", type: "normal" },
        { text: "Brute-force possible.", type: "bold" },
      ],
    },
  ];
  
  const findings: Finding[] = [
    {
      id: "finding-001",
      severity: "Critical",
      timestamp: "18:45:23",
      title: "SQL Injection in Authentication Endpoint",
      endpoint: "/api/users/profile",
      description:
        "Time-based blind SQL injection confirmed on user-controlled input during authentication flow. Exploitation allows database-level access.",
    },
    {
      id: "finding-002",
      severity: "High",
      timestamp: "18:45:23",
      title: "Unauthorized Access to User Metadata",
      endpoint: "/api/auth/login",
      description:
        "Authenticated low-privilege user was able to access metadata of other users. Access control checks were missing.",
    },
    {
      id: "finding-003",
      severity: "Medium",
      timestamp: "18:45:23",
      title: "Broken Authentication Rate Limiting",
      endpoint: "/api/search",
      description:
        "No effective rate limiting detected on login attempts. Automated brute-force attempts possible.",
    },
    {
      id: "finding-004",
      severity: "Low",
      timestamp: "18:46:10",
      title: "Missing Security Headers",
      endpoint: "/api/config",
      description:
        "X-Frame-Options, Content-Security-Policy, and X-Content-Type-Options headers are not set on API responses.",
    },
    {
      id: "finding-005",
      severity: "Critical",
      timestamp: "18:47:02",
      title: "IDOR on User Dashboard",
      endpoint: "/dashboard/user/:id",
      description:
        "Changing the X-UserId header allows access to any user's dashboard without proper authorization verification.",
    },
  ];
  
  export const scanDetail: ScanDetailData = {
    id: "scan-012",
    scanType: "Grey Box",
    targets: "google.com",
    startedAt: "Nov 22, 09:00AM",
    credentials: "2 Active",
    files: "Control.pdf",
    checklists: "40/350",
    progress: 0,
    activeStep: 0,
    steps: ["Spidering", "Mapping", "Testing", "Validating", "Reporting"],
    activityLogs: activityLogs,
    verificationLogs: verificationLogs,
    findings: findings,
    subAgents: 0,
    parallelExecutions: 2,
    operations: 1,
    severityCounts: { critical: 0, high: 0, medium: 0, low: 0 },
  };