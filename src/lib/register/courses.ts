// src/lib/register/courses.ts
export type CourseSlug =
  | 'fullstack-ai'
  | 'vlsi'
  | 'ui-ux'
  | 'autocad'
  | 'cybersecurity';

export interface SyllabusDayItem {
  day: string;
  title: string;
  topics: string[];
  lab: string;
  isExam?: boolean;
}

export interface SyllabusStage {
  id: string;
  stepNumber: number;
  title: string;
  dayRangeLabel: string;
  summaryPoints: string[];
  days: SyllabusDayItem[];
}

export interface CourseDefinition {
  slug: CourseSlug;
  dbCourseId: string;
  title: string;
  shortDescription: string;
  subtitle: string;
  durationBadge: string;
  modeBadge: string;
  illustrationType: 'fullstack' | 'vlsi' | 'uiux' | 'autocad' | 'cybersecurity';
  highlights: { label: string; value: string }[];
  stack: string[];
  stages: SyllabusStage[];
}

// Syllabus copy is kept to short phrases on purpose: one line per point.
export const COURSES_DATA: Record<CourseSlug, CourseDefinition> = {
  'fullstack-ai': {
    slug: 'fullstack-ai',
    dbCourseId: 'live-fullstack-ai',
    title: 'FullStack + AI',
    shortDescription: 'React, Node.js, Express and Supabase, live on AWS.',
    subtitle: 'Zero to a deployed app: 14 live days (1 hr/day), a 4-day project and a 10-day team hackathon.',
    durationBadge: '30 DAYS',
    modeBadge: 'ONLINE',
    illustrationType: 'fullstack',
    highlights: [
      { label: 'Total journey', value: '29 days' },
      { label: 'Format', value: '100% live, no recordings' },
      { label: 'Hackathon prize', value: 'Up to ₹10,000' },
    ],
    stack: ['React (Vite)', 'Node.js & Express', 'Supabase', 'Postman', 'Git & GitHub', 'AWS (EC2, S3, CloudFront)'],
    stages: [
      {
        id: 'fs-1',
        stepNumber: 1,
        title: 'Foundations & backend',
        dayRangeLabel: 'Days 1–7',
        summaryPoints: [
          'Client-server, Git, Supabase SQL & RLS, REST APIs',
          'Daily lab pushed to GitHub',
          'Mentor-marked exam on Day 7',
        ],
        days: [
          { day: '01', title: 'Full stack basics', topics: ['Client, server, HTTP, DNS, MERN', 'Node.js, npm, VS Code'], lab: 'Run a Node.js script, join GitHub' },
          { day: '02', title: 'Git', topics: ['Commits, branches, merge conflicts'], lab: 'Make 5 commits, fix a conflict' },
          { day: '03', title: 'GitHub', topics: ['Remotes, SSH, forks, PRs, READMEs'], lab: 'Open and merge a PR' },
          { day: '04', title: 'Supabase', topics: ['Tables, keys, joins, RLS'], lab: 'Design and seed a tasks schema' },
          { day: '05', title: 'Node.js & Express', topics: ['Routing, JSON, dotenv, MVC'], lab: 'Run a server with health checks' },
          { day: '06', title: 'REST APIs & Postman', topics: ['CRUD methods, status codes, validation'], lab: 'Build and test a CRUD API' },
          { day: '07', title: 'Express + Supabase', topics: ['Supabase CRUD, error handling, CORS'], lab: 'Supabase-backed API, then exam', isExam: true },
        ],
      },
      {
        id: 'fs-2',
        stepNumber: 2,
        title: 'Auth, React & AWS',
        dayRangeLabel: 'Days 8–14',
        summaryPoints: [
          'JWT auth, React Router, Context, Axios',
          'AWS EC2, S3/CloudFront, GitHub Actions',
          'Final training exam on Day 14',
        ],
        days: [
          { day: '08', title: 'Auth & security', topics: ['Supabase JWTs, Express middleware, RLS'], lab: 'Protect API routes' },
          { day: '09', title: 'React basics', topics: ['Vite, JSX, props, state, lists, Tailwind'], lab: 'Build a navbar, cards and a form' },
          { day: '10', title: 'Hooks, routing & forms', topics: ['useEffect, Context, protected routes'], lab: 'Login, signup and dashboard app' },
          { day: '11', title: 'Frontend to backend', topics: ['Axios with JWT, 401s, CORS'], lab: 'Connect every screen to the API' },
          { day: '12', title: 'Capstone build', topics: ['Task manager, Supabase Storage, PR cleanup'], lab: 'Push the finished capstone' },
          { day: '13', title: 'AWS deployment', topics: ['IAM, EC2, PM2, Nginx, S3, CloudFront/Amplify'], lab: 'Backend on EC2, frontend on S3' },
          { day: '14', title: 'Demo day', topics: ['HTTPS, Route 53, CI/CD'], lab: 'Present your live app, then exam', isExam: true },
        ],
      },
      {
        id: 'fs-3',
        stepNumber: 3,
        title: 'Minor project',
        dayRangeLabel: 'Days 15–19',
        summaryPoints: [
          '4-day solo build, live review on Day 19',
          'Minor Project Certificate',
        ],
        days: [
          { day: '15–19', title: 'Build + live review', topics: ['React, Express, Supabase, AWS'], lab: 'Submit and present on Day 19' },
        ],
      },
      {
        id: 'fs-4',
        stepNumber: 4,
        title: 'Team hackathon',
        dayRangeLabel: 'Days 20–29',
        summaryPoints: [
          '10-day major project with mentor screening',
          'Up to ₹10,000 stipend for the winning team',
        ],
        days: [
          { day: '20–29', title: 'Topic, 8-day build, screening', topics: ['Team architecture, AWS, written report'], lab: 'Live demo and final report' },
        ],
      },
    ],
  },

  vlsi: {
    slug: 'vlsi',
    dbCourseId: 'live-vlsi',
    title: 'VLSI',
    shortDescription: 'Physical design, from RTL to tape-out.',
    subtitle: 'RTL synthesis to tape-out: 14 live days, a 4-day project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'vlsi',
    highlights: [
      { label: 'Total journey', value: '30 days' },
      { label: 'Live sessions', value: '14 days, 1 hr/day' },
      { label: 'Exams', value: 'Days 7 & 14' },
    ],
    stack: ['Cadence Genus / Innovus', 'Synopsys DC / ICC2', 'Quantus / StarRC', 'Tempus / PrimeTime', 'LEF / Liberty / SDC', 'Tcl Scripting'],
    stages: [
      {
        id: 'vlsi-1',
        stepNumber: 1,
        title: 'RTL handoff to placement',
        dayRangeLabel: 'Days 1–7',
        summaryPoints: [
          'RTL-to-GDS, PDK/LEF/Liberty, synthesis, SDC, Tcl',
          'Floorplanning, PDN, placement congestion',
          'Mentor-marked exam on Day 7',
        ],
        days: [
          { day: '01', title: 'ASIC physical design', topics: ['RTL-to-GDS, handoffs, synthesis, tape-out'], lab: 'Draw the RTL-to-GDS flow' },
          { day: '02', title: 'Tech files & cell libraries', topics: ['PDK, LEF views, Liberty timing/PVT corners'], lab: 'Read sample LEF and Liberty files' },
          { day: '03', title: 'Synthesis & reports', topics: ['Genus/Design Compiler, area, cells, WNS, TNS'], lab: 'Pull area and timing from a report' },
          { day: '04', title: 'SDC & timing basics', topics: ['Clocks, uncertainty, I/O delays, false/multicycle paths'], lab: 'Classify constraints in an SDC file' },
          { day: '05', title: 'Tcl & flow automation', topics: ['Variables, lists, procs, EDA scripts'], lab: 'Modify and trace Tcl scripts' },
          { day: '06', title: 'Floorplan & power plan', topics: ['Utilization, macros, PDN rings/straps/rails'], lab: 'Calculate utilization, sketch a PDN' },
          { day: '07', title: 'Placement', topics: ['Global/detailed placement, congestion'], lab: 'Read a congestion map, then exam', isExam: true },
        ],
      },
      {
        id: 'vlsi-2',
        stepNumber: 2,
        title: 'Clock tree to tape-out',
        dayRangeLabel: 'Days 8–14',
        summaryPoints: [
          'CTS, setup/hold closure, routing, extraction',
          'MMMC sign-off, DRC/LVS/IR drop, ECO, DFT, GDSII',
          'Final exam on Day 14',
        ],
        days: [
          { day: '08', title: 'Clock-tree synthesis (CTS)', topics: ['Buffers, skew, insertion delay, latency, checks'], lab: 'Read a CTS report' },
          { day: '09', title: 'Setup/hold timing', topics: ['Data vs clock paths, slack, WNS/TNS, fixes'], lab: 'Trace critical setup and hold paths' },
          { day: '10', title: 'Routing & congestion', topics: ['Layers, vias, capacity, DRC, antenna rules'], lab: 'Classify congestion and DRC errors' },
          { day: '11', title: 'Extraction & STA', topics: ['Quantus/StarRC SPEF, Tempus/PrimeTime'], lab: 'Read SPEF and timing reports' },
          { day: '12', title: 'Timing sign-off', topics: ['MMMC, OCV/AOCV/POCV, CPPR'], lab: 'Review a sign-off summary' },
          { day: '13', title: 'Verification & reliability', topics: ['DRC, LVS, ERC, IR drop, electromigration'], lab: 'Classify PV and IR/EM findings' },
          { day: '14', title: 'ECO, DFT, low power & tape-out', topics: ['ECO, Scan/ATPG/MBIST, UPF, GDSII checklist'], lab: 'Tape-out checklist, then exam', isExam: true },
        ],
      },
      {
        id: 'vlsi-3',
        stepNumber: 3,
        title: 'Minor project',
        dayRangeLabel: 'Days 15–19',
        summaryPoints: [
          '4-day flow, SDC/synthesis and floorplan/PDN report',
          'Live mentor feedback on Day 19',
        ],
        days: [
          { day: '15–19', title: 'Flow diagram, worksheets, discussion', topics: ['Stage handoffs, sign-off summary'], lab: 'Submit worksheets, present on Day 19' },
        ],
      },
      {
        id: 'vlsi-4',
        stepNumber: 4,
        title: 'Team hackathon',
        dayRangeLabel: 'Days 20–30',
        summaryPoints: [
          '10-day case study: timing, floorplan/PDN or sign-off',
          'Technical report and live screening',
        ],
        days: [
          { day: '20–30', title: 'Case-study build, live screening', topics: ['Flow diagram, timing/PV analysis, sign-off checklist'], lab: 'Submit the report, present live' },
        ],
      },
    ],
  },

  'ui-ux': {
    slug: 'ui-ux',
    dbCourseId: 'live-ui-ux',
    title: 'UI/UX',
    shortDescription: 'From a user problem to a portfolio case study.',
    subtitle: 'User problem to portfolio: 14 live days, a 4-day project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'uiux',
    highlights: [
      { label: 'Total journey', value: '29 days' },
      { label: 'Format', value: '100% live, 1 hr/day' },
      { label: 'Hackathon prize', value: 'Up to ₹10,000' },
    ],
    stack: ['Figma', 'Auto Layout & Variants', 'Design Systems', 'Interactive Prototyping', 'Usability Testing', 'Case Study Portfolio'],
    stages: [
      {
        id: 'ux-1',
        stepNumber: 1,
        title: 'Research, flows & wireframes',
        dayRangeLabel: 'Days 1–7',
        summaryPoints: [
          'Design thinking, research, personas, journeys, IA',
          'Figma wireframes, exam on Day 7',
        ],
        days: [
          { day: '01', title: 'Intro to UI/UX', topics: ['UI vs UX, design thinking, product critique'], lab: 'Audit an app for UX friction' },
          { day: '02', title: 'Understanding users', topics: ['User-centered design, audiences, problem statements'], lab: 'Define users, write a problem statement' },
          { day: '03', title: 'User research', topics: ['Interviews, surveys, pain points'], lab: 'Draft research questions and findings' },
          { day: '04', title: 'Empathy maps & personas', topics: ['Goals, frustrations, behaviors'], lab: 'Create a persona and empathy map' },
          { day: '05', title: 'Journeys & task flows', topics: ['Journey maps, task flows, decision points'], lab: 'Map a full task flow' },
          { day: '06', title: 'Information architecture', topics: ['Content hierarchy, sitemaps, navigation'], lab: 'Create a sitemap and nav outline' },
          { day: '07', title: 'Figma basics & wireframes', topics: ['Frames, grids, shapes, text, low-fi wireframes'], lab: 'Wireframe core screens, then exam', isExam: true },
        ],
      },
      {
        id: 'ux-2',
        stepNumber: 2,
        title: 'Design systems & prototypes',
        dayRangeLabel: 'Days 8–14',
        summaryPoints: [
          'Auto Layout, usability tests, type & color, prototypes',
          'Case study presentation, exam on Day 14',
        ],
        days: [
          { day: '08', title: 'Components & Auto Layout', topics: ['Reusable components, constraints, responsive layout'], lab: 'Build a responsive screen' },
          { day: '09', title: 'Usability testing', topics: ['Test plans, observing users, feedback'], lab: 'Run a peer usability review' },
          { day: '10', title: 'Design iteration', topics: ['Prioritize findings, refine flows'], lab: 'Improve your wireframes' },
          { day: '11', title: 'Visual design', topics: ['Type, contrast, spacing, hierarchy'], lab: 'Style key screens in high fidelity' },
          { day: '12', title: 'Design systems', topics: ['Variants, styles, UI patterns'], lab: 'Build a button, input and card library' },
          { day: '13', title: 'Prototyping in Figma', topics: ['Smart transitions, overlays, user flows'], lab: 'Create a clickable prototype' },
          { day: '14', title: 'Portfolio presentation', topics: ['Case study storytelling, mentor critique'], lab: 'Present your case study, then exam', isExam: true },
        ],
      },
      {
        id: 'ux-3',
        stepNumber: 3,
        title: 'Minor project',
        dayRangeLabel: 'Days 15–19',
        summaryPoints: [
          '4-day design sprint, live review on Day 19',
          'Minor Project Certificate',
        ],
        days: [
          { day: '15–19', title: 'Design sprint + live review', topics: ['Research, wireframes, design system, prototype'], lab: 'Submit Figma file, present on Day 19' },
        ],
      },
      {
        id: 'ux-4',
        stepNumber: 4,
        title: 'Team hackathon',
        dayRangeLabel: 'Days 20–29',
        summaryPoints: [
          '10-day build: design system, prototype, case study',
          'Up to ₹10,000 stipend for the winning team',
        ],
        days: [
          { day: '20–29', title: 'Team design sprint, live screening', topics: ['Discovery, prototype, design system, report'], lab: 'Present live, submit the report' },
        ],
      },
    ],
  },

  autocad: {
    slug: 'autocad',
    dbCourseId: 'live-autocad',
    title: 'AutoCAD',
    shortDescription: '2D drafting, from first line to plotted sheet.',
    subtitle: 'Thirty live days: 15 of core 2D commands, a minor project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'autocad',
    highlights: [
      { label: 'Total journey', value: '30 days' },
      { label: 'Core training', value: '15 days live' },
      { label: 'Hackathon prize', value: 'Up to ₹10,000' },
    ],
    stack: ['AutoCAD 2D', '1 & 2-Letter Shortcuts', 'Layers & Lineweights', 'Dimensioning & Hatching', 'Dynamic Blocks', 'A3 Layouts & CTB Plotting'],
    stages: [
      {
        id: 'cad-1',
        stepNumber: 1,
        title: 'Geometry, modify tools & layers',
        dayRangeLabel: 'Days 1–7',
        summaryPoints: [
          '1- and 2-letter shortcuts from Day 1',
          'Wall layouts, symmetrical parts, layers',
          'Mentor-marked exam on Day 7',
        ],
        days: [
          { day: '01', title: 'Interface & setup', topics: ['UNITS, LIMITS, grid, Imperial/Metric'], lab: 'Set up a template and units' },
          { day: '02', title: 'Basic geometry 1', topics: ['LINE (L), CIRCLE (C), RECTANGLE (REC), OSNAP (F3)'], lab: 'Draft shapes and flanges to coordinates' },
          { day: '03', title: 'Basic geometry 2', topics: ['POLYLINE (PL), ARC (A), ELLIPSE (EL), POLYGON (POL)'], lab: 'Draw boundaries and curved profiles' },
          { day: '04', title: 'Modify tools 1', topics: ['MOVE (M), COPY (CO), ROTATE (RO), OFFSET (O), TRIM (TR), EXTEND (EX)'], lab: 'Build a wall layout' },
          { day: '05', title: 'Modify tools 2', topics: ['MIRROR (MI), STRETCH (S), ARRAY (AR), FILLET (F), SCALE (SC)'], lab: 'Symmetrical parts, repeating furniture' },
          { day: '06', title: 'Layers', topics: ['LAYER (LA), lineweights, colors, linetypes'], lab: 'Sort walls, doors and notes by layer' },
          { day: '07', title: 'Practice drill', topics: ['Commands from Days 1–6'], lab: 'Timed drafting, then exam', isExam: true },
        ],
      },
      {
        id: 'cad-2',
        stepNumber: 2,
        title: 'Annotation, blocks & plotting',
        dayRangeLabel: 'Days 8–15',
        summaryPoints: [
          'Dimensions, hatching, block libraries, area checks',
          'Paper Space, title blocks, CTB, PDF, Day 14 exam',
        ],
        days: [
          { day: '08', title: 'Annotation & text', topics: ['TEXT, MTEXT, TEXTSTYLE, MLEADER (MLD)'], lab: 'Label rooms, add specs' },
          { day: '09', title: 'Dimensioning', topics: ['DIMLINEAR, DIMALIGNED, DIMANGULAR, DIMSTYLE (D)'], lab: 'Add scaled dimensions' },
          { day: '10', title: 'Hatching & fill', topics: ['HATCH (H), GRADIENT, HATCHEDIT'], lab: 'Wall fills, section hatches, materials' },
          { day: '11', title: 'Blocks & libraries', topics: ['BLOCK (B), WBLOCK (W), INSERT (I), Tool Palettes'], lab: 'Build a door, window and bolt library' },
          { day: '12', title: 'Measurement', topics: ['MEASUREGEOM, DIST, AREA, PROPERTIES (PR)'], lab: 'Check room areas and perimeters' },
          { day: '13', title: 'Layouts & Paper Space', topics: ['Viewports (MV), Model vs Paper Space, scales'], lab: 'Set up an A4/A3 sheet with title block' },
          { day: '14', title: 'Plotting & publishing', topics: ['PLOT (Ctrl+P), CTB pen styles, PDF export'], lab: 'Publish a PDF set, then exam', isExam: true },
          { day: '15', title: 'Core skills assessment', topics: ['Timed drafting evaluation'], lab: 'Draft a floor plan or mechanical plate' },
        ],
      },
      {
        id: 'cad-3',
        stepNumber: 3,
        title: 'Minor project',
        dayRangeLabel: 'Days 16–20',
        summaryPoints: [
          '4-day A3 set: 1/2-BHK plan or part assembly',
          'Live review on Day 20, Minor Project Certificate',
        ],
        days: [
          { day: '16–20', title: 'CAD build + live review', topics: ['Layers, blocks, dimensions, A3 PDF'], lab: 'Submit PDF set, review on Day 20' },
        ],
      },
      {
        id: 'cad-4',
        stepNumber: 4,
        title: 'Team hackathon',
        dayRangeLabel: 'Days 21–30',
        summaryPoints: [
          '10-day multi-storey building or machine drawing set',
          'Print-ready PDF portfolio, up to ₹10,000 for winners',
        ],
        days: [
          { day: '21–30', title: 'Portfolio build, live screening', topics: ['Plans, elevations, sections, schedules, report'], lab: 'Present your portfolio on Day 30' },
        ],
      },
    ],
  },

  cybersecurity: {
    slug: 'cybersecurity',
    dbCourseId: 'live-cybersecurity',
    title: 'Cybersecurity & Web Security',
    shortDescription: 'Network and web security, then tools and CTF.',
    subtitle: 'Ethical hacking, recon and OWASP in 14 live days, then 16 days of security tools and CTF.',
    durationBadge: '30 DAYS',
    modeBadge: 'ONLINE',
    illustrationType: 'cybersecurity',
    highlights: [
      { label: 'Total journey', value: '30 days' },
      { label: 'Core training', value: '14 days live' },
      { label: 'Projects & CTF', value: '16 days, 8 builds' },
    ],
    stack: ['Linux Terminal', 'Nmap & OSINT', 'Burp Suite', 'TryHackMe', 'PortSwigger Labs', 'Python & JavaScript'],
    stages: [
      {
        id: 'sec-1',
        stepNumber: 1,
        title: 'Network security',
        dayRangeLabel: 'Days 1–7',
        summaryPoints: [
          'CIA triad, TCP/IP, Linux, HTTP, DNS/OSINT, Nmap',
          'Recon challenge on Day 7',
        ],
        days: [
          { day: '01', title: 'Cybersecurity basics', topics: ['Ethical hacking, CIA triad, pentest lifecycle'], lab: 'Map a pentest lifecycle and scope' },
          { day: '02', title: 'Networking', topics: ['IPs, ports, DNS, TCP/UDP, HTTP/HTTPS'], lab: 'Network diagnostics and packet flow' },
          { day: '03', title: 'Linux', topics: ['Terminal, permissions, users'], lab: 'TryHackMe Linux room' },
          { day: '04', title: 'How the web works', topics: ['HTTP, headers, cookies, sessions'], lab: 'TryHackMe HTTP lab' },
          { day: '05', title: 'DNS & passive recon', topics: ['DNS records, WHOIS, public OSINT'], lab: 'Passive recon worksheet' },
          { day: '06', title: 'Nmap scanning', topics: ['Host discovery, ports, service/OS fingerprints'], lab: 'Scan a host, analyze open services' },
          { day: '07', title: 'Recon challenge', topics: ['End-to-end recon, attack surface notes'], lab: 'Practical recon challenge', isExam: true },
        ],
      },
      {
        id: 'sec-2',
        stepNumber: 2,
        title: 'Web security: OWASP & Burp Suite',
        dayRangeLabel: 'Days 8–14',
        summaryPoints: [
          'Burp Suite, SQLi, XSS, auth flaws, IDOR, path traversal',
          'Security challenge and pentest report on Day 14',
        ],
        days: [
          { day: '08', title: 'OWASP Top 10', topics: ['OWASP Top 10, Burp Proxy/Repeater'], lab: 'Intercept and replay traffic in Burp' },
          { day: '09', title: 'SQL injection (SQLi)', topics: ['Unsafe queries, data extraction, auth bypass'], lab: 'PortSwigger SQLi labs' },
          { day: '10', title: 'Cross-site scripting (XSS)', topics: ['Reflected/stored XSS, DOM, output encoding'], lab: 'PortSwigger XSS labs' },
          { day: '11', title: 'Authentication flaws', topics: ['Login flaws, brute force, session hardening'], lab: 'PortSwigger authentication labs' },
          { day: '12', title: 'Access control & IDOR', topics: ['Privilege boundaries, insecure object references'], lab: 'PortSwigger access control labs' },
          { day: '13', title: 'Path traversal & uploads', topics: ['Directory traversal, file upload defenses'], lab: 'PortSwigger upload and traversal labs' },
          { day: '14', title: 'Challenge & pentest report', topics: ['Evidence, severity, remediation'], lab: 'Finish the challenge and report', isExam: true },
        ],
      },
      {
        id: 'sec-3',
        stepNumber: 3,
        title: 'Security tools & CTF',
        dayRangeLabel: 'Days 15–30',
        summaryPoints: [
          '7 Python/JS tools: file, cookie, log, EXIF, redirect, Git secret and header checks',
          'TryHackMe/PicoCTF labs: web, forensics, crypto',
        ],
        days: [
          { day: '15–30', title: '8 builds & Capture The Flag', topics: ['File monitor, secret scanner, EXIF, header auditor, CTF'], lab: 'Submit tools repo and CTF writeups' },
        ],
      },
    ],
  },
};

export const COURSE_LIST: CourseDefinition[] = Object.values(COURSES_DATA);
