// src/lib/register/courses.ts
import type { PaymentPlanKey, ProgramTierKey } from '@/types/database';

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
  eyebrow: string;
  subtitle: string;
  durationBadge: string;
  modeBadge: string;
  illustrationType: 'fullstack' | 'vlsi' | 'uiux' | 'autocad' | 'cybersecurity';
  startingPriceInr: number;
  depositInr: number;
  highlights: { label: string; value: string }[];
  stack: string[];
  stages: SyllabusStage[];
}

export const COURSES_DATA: Record<CourseSlug, CourseDefinition> = {
  'fullstack-ai': {
    slug: 'fullstack-ai',
    dbCourseId: 'live-fullstack-ai',
    title: 'FullStack + AI',
    shortDescription:
      'Build a full stack app with React, Node.js, Express and Supabase, deployed live on AWS.',
    eyebrow: 'LIVE PROGRAM · FULL STACK SYLLABUS',
    subtitle:
      'Fourteen live days (1 hour/day) from zero to a deployed app, then a 4-day minor project and a 10-day team hackathon.',
    durationBadge: '30 DAYS',
    modeBadge: 'ONLINE',
    illustrationType: 'fullstack',
    startingPriceInr: 8500,
    depositInr: 1000,
    highlights: [
      { label: 'Total Journey', value: '29 Days' },
      { label: 'Format', value: '100% Live · No Recordings' },
      { label: 'Hackathon Prize', value: 'Up to ₹10,000 Stipend' },
    ],
    stack: ['React (Vite)', 'Node.js & Express', 'Supabase', 'Postman', 'Git & GitHub', 'AWS (EC2, S3, CloudFront)'],
    stages: [
      {
        id: 'fs-1',
        stepNumber: 1,
        title: 'Live training — Foundations & Backend',
        dayRangeLabel: 'DAYS 1 TO 7',
        summaryPoints: [
          'Client-server architecture, Git/GitHub workflows, Supabase SQL & RLS, and Express REST APIs',
          'Every day ends with a working lab commit pushed to GitHub',
          'Week 1 Exam at the end of Day 7 marked by your mentor',
        ],
        days: [
          { day: '01', title: 'Introduction to Full Stack', topics: ['Client, server, HTTP, DNS, MERN with Supabase', 'Node.js, npm, VS Code & terminal setup'], lab: 'Install tools, run first Node.js script, create GitHub account.' },
          { day: '02', title: 'Git Fundamentals', topics: ['Repository, staging, commits, branches, merge conflict resolution'], lab: 'Create local repo, 5 commits, branch, merge & fix conflict.' },
          { day: '03', title: 'GitHub and Git Push', topics: ['Remotes, SSH vs HTTPS, forks, pull requests & READMEs'], lab: 'Push Day 2 repo to GitHub, open and merge a PR.' },
          { day: '04', title: 'Databases with Supabase', topics: ['SQL tables, keys, joins, Supabase SQL Editor & RLS'], lab: 'Design users/tasks schema and seed sample data.' },
          { day: '05', title: 'Node.js and Express Server', topics: ['Express routing, JSON responses, dotenv, MVC folders'], lab: 'Build running Express server with health-check routes.' },
          { day: '06', title: 'REST APIs and Postman', topics: ['GET/POST/PUT/DELETE, status codes, validation & Postman tests'], lab: 'Build in-memory CRUD APIs and test in Postman.' },
          { day: '07', title: 'Connecting Express to Supabase + Week 1 Exam', topics: ['@supabase/supabase-js CRUD, async error middleware & CORS'], lab: 'Full Supabase-backed CRUD API + Week 1 Exam.', isExam: true },
        ],
      },
      {
        id: 'fs-2',
        stepNumber: 2,
        title: 'Live training — Auth, React & AWS Deployment',
        dayRangeLabel: 'DAYS 8 TO 14',
        summaryPoints: [
          'Supabase JWT authentication, React Router, Context API & Axios integration',
          'Production cloud hosting on AWS EC2, S3/CloudFront & GitHub Actions CI/CD',
          'Week 2 Final Training Exam at the end of Day 14',
        ],
        days: [
          { day: '08', title: 'Authentication and Security', topics: ['Supabase Auth JWTs, Express bearer middleware & RLS'], lab: 'Protected API routes verified in Postman.' },
          { day: '09', title: 'React Fundamentals', topics: ['Vite setup, JSX, props, useState, lists & Tailwind CSS'], lab: 'Build navbar, cards, and form UI components.' },
          { day: '10', title: 'React Hooks, Routing and Forms', topics: ['useEffect, Context API, React Router protected routes'], lab: 'Multi-page login, signup & dashboard app.' },
          { day: '11', title: 'Frontend-Backend Integration', topics: ['Axios/fetch with JWT headers, 401 handling & CORS'], lab: 'Connect every screen to Express backend.' },
          { day: '12', title: 'Capstone Project Build', topics: ['End-to-end Task Manager app, Supabase Storage & PR cleanup'], lab: 'Feature-complete capstone pushed to GitHub.' },
          { day: '13', title: 'AWS Cloud Deployment', topics: ['IAM, EC2 Ubuntu + PM2 + Nginx, S3 & CloudFront/Amplify'], lab: 'Deploy backend on EC2 and frontend on S3/CloudFront.' },
          { day: '14', title: 'Deployment Wrap-up, Demo & Week 2 Exam', topics: ['HTTPS, Route 53, GitHub Actions CI/CD & Demo Day'], lab: 'Present live deployed app + Week 2 Exam.', isExam: true },
        ],
      },
      {
        id: 'fs-3',
        stepNumber: 3,
        title: 'Minor project & live discussion',
        dayRangeLabel: 'DAYS 15 TO 19',
        summaryPoints: [
          '4-day independent full-stack build (Days 15–18) + live class review on Day 19',
          'Minor Project Certificate issued upon completion',
        ],
        days: [
          { day: '15–19', title: '4-Day Build + Day 19 Live Review', topics: ['Full-stack React + Express + Supabase + AWS deployment'], lab: 'Submit live project & present in Day 19 class.' },
        ],
      },
      {
        id: 'fs-4',
        stepNumber: 4,
        title: 'Major project — 10-day team hackathon',
        dayRangeLabel: 'DAYS 20 TO 29',
        summaryPoints: [
          'Batch-wide 10-day team hackathon with live mentor screening',
          'Up to ₹10,000 stipend awarded to the winning team',
        ],
        days: [
          { day: '20–29', title: 'Topic Reveal, 8-Day Team Build & Day 10 Screening', topics: ['Team architecture, AWS deployment & written project report'], lab: 'Live demo screening & final report submission.' },
        ],
      },
    ],
  },

  vlsi: {
    slug: 'vlsi',
    dbCourseId: 'live-vlsi',
    title: 'VLSI',
    shortDescription: 'Live, practical training in VLSI Physical Design, taught by the Lenienttree team.',
    eyebrow: 'LIVE PROGRAM · CHIP DESIGN SYLLABUS',
    subtitle:
      'Fourteen live days from RTL synthesis to tape-out, then a 4-day minor project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'vlsi',
    startingPriceInr: 8500,
    depositInr: 1000,
    highlights: [
      { label: 'Total Journey', value: '30 Days' },
      { label: 'Live Sessions', value: '14 Days · 1 hr/day' },
      { label: 'Assessments', value: 'Day 7 & Day 14 Exams' },
    ],
    stack: ['Cadence Genus / Innovus', 'Synopsys DC / ICC2', 'Quantus / StarRC', 'Tempus / PrimeTime', 'LEF / Liberty / SDC', 'Tcl Scripting'],
    stages: [
      {
        id: 'vlsi-1',
        stepNumber: 1,
        title: 'Live training — From RTL handoff to placement',
        dayRangeLabel: 'DAYS 1 TO 7',
        summaryPoints: [
          'RTL-to-GDS stages, PDK/LEF/Liberty files, synthesis, SDC constraints & Tcl automation',
          'Floorplanning, Power Distribution Network (PDN), and placement congestion analysis',
          'Week 1 Exam at the end of Day 7 marked by your mentor',
        ],
        days: [
          { day: '01', title: 'Introduction to ASIC Physical Design', topics: ['RTL-to-GDS stages, handoffs, synthesis & tape-out overview'], lab: 'Draw and label complete RTL-to-GDS flow.' },
          { day: '02', title: 'Technology Files and Standard-Cell Libraries', topics: ['PDK overview, LEF physical views, Liberty timing/PVT corners'], lab: 'Inspect sample LEF and Liberty excerpts.' },
          { day: '03', title: 'Synthesis Flow and Reports', topics: ['Genus / Design Compiler elaboration, area, cell count, WNS & TNS'], lab: 'Extract area and timing metrics from synthesis report.' },
          { day: '04', title: 'SDC Constraints and Timing Basics', topics: ['Clock definitions, uncertainty, I/O delays, false & multicycle paths'], lab: 'Classify constraints in a sample SDC file.' },
          { day: '05', title: 'Tcl and Physical-Design Flow Automation', topics: ['Tcl variables, lists, procs & EDA tool script structure'], lab: 'Modify and trace Tcl automation scripts.' },
          { day: '06', title: 'Floorplanning and Power Planning', topics: ['Core/die utilization, macro placement, PDN rings/straps/rails'], lab: 'Calculate utilization and prepare conceptual PDN.' },
          { day: '07', title: 'Placement and Week 1 Exam', topics: ['Global & detailed placement, congestion optimization'], lab: 'Interpret placement congestion view + Week 1 Exam.', isExam: true },
        ],
      },
      {
        id: 'vlsi-2',
        stepNumber: 2,
        title: 'Live training — From clock tree to tape-out',
        dayRangeLabel: 'DAYS 8 TO 14',
        summaryPoints: [
          'Clock-Tree Synthesis (CTS), setup/hold closure, global/detailed routing & parasitic extraction',
          'MMMC sign-off STA, DRC/LVS/IR-drop verification, ECO, DFT & GDSII stream-out',
          'Week 2 Final Exam at the end of Day 14',
        ],
        days: [
          { day: '08', title: 'Clock-Tree Synthesis (CTS)', topics: ['Clock buffers, skew, insertion delay, latency & post-CTS checks'], lab: 'Interpret CTS summary report.' },
          { day: '09', title: 'Setup/Hold Timing and Optimization', topics: ['Data vs clock paths, slack, WNS/TNS & timing fixes'], lab: 'Trace critical setup and hold timing paths.' },
          { day: '10', title: 'Routing and Congestion', topics: ['Layers, vias, routing capacity, DRC & antenna rules'], lab: 'Classify routing congestion & DRC violations.' },
          { day: '11', title: 'Parasitic Extraction and STA', topics: ['Quantus/StarRC SPEF extraction & Tempus/PrimeTime STA'], lab: 'Inspect SPEF excerpts and timing-report path details.' },
          { day: '12', title: 'Advanced Timing Sign-Off', topics: ['MMMC corners, OCV/AOCV/POCV & CPPR sign-off closure'], lab: 'Review sign-off timing summary.' },
          { day: '13', title: 'Physical Verification and Reliability', topics: ['DRC, LVS, ERC, IR drop & electromigration (EM)'], lab: 'Classify PV findings and IR/EM indicators.' },
          { day: '14', title: 'ECO, DFT, Low Power and Tape-Out + Week 2 Exam', topics: ['ECO fixes, Scan/ATPG/MBIST, UPF & GDSII sign-off checklist'], lab: 'Prepare final tape-out checklist + Week 2 Exam.', isExam: true },
        ],
      },
      {
        id: 'vlsi-3',
        stepNumber: 3,
        title: 'Minor project — Flow and report analysis',
        dayRangeLabel: 'DAYS 15 TO 19',
        summaryPoints: [
          '4-day ASIC physical-design flow diagram, SDC/synthesis analysis & floorplan/PDN report',
          'Live mentor discussion & feedback on Day 19',
        ],
        days: [
          { day: '15–19', title: 'Flow Diagram, Report Worksheets & Day 19 Discussion', topics: ['End-to-end stage handoffs & sign-off verification summary'], lab: 'Submit annotated worksheets & present on Day 19.' },
        ],
      },
      {
        id: 'vlsi-4',
        stepNumber: 4,
        title: 'Major project — 10-day team hackathon',
        dayRangeLabel: 'DAYS 20 TO 30',
        summaryPoints: [
          'Team physical-design case study (timing closure, floorplanning/PDN, or sign-off review)',
          'Consolidated technical report & live screening presentation',
        ],
        days: [
          { day: '20–30', title: 'Team Case-Study Build & Live Screening', topics: ['Stage-wise flow diagram, annotated timing/PV analysis & sign-off checklist'], lab: 'Submit consolidated report & present live.' },
        ],
      },
    ],
  },

  'ui-ux': {
    slug: 'ui-ux',
    dbCourseId: 'live-ui-ux',
    title: 'UI/UX',
    shortDescription: 'Live, practical training in UI/UX design, taught by the Lenienttree team.',
    eyebrow: 'LIVE PROGRAM · DESIGN SYLLABUS',
    subtitle:
      'Fourteen live days from a user problem to a portfolio case study, then a 4-day minor project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'uiux',
    startingPriceInr: 8500,
    depositInr: 1000,
    highlights: [
      { label: 'Total Journey', value: '29 Days' },
      { label: 'Format', value: '100% Live · 1 hr/day' },
      { label: 'Hackathon Prize', value: 'Up to ₹10,000 Stipend' },
    ],
    stack: ['Figma', 'Auto Layout & Variants', 'Design Systems', 'Interactive Prototyping', 'Usability Testing', 'Case Study Portfolio'],
    stages: [
      {
        id: 'ux-1',
        stepNumber: 1,
        title: 'Live training — Research, UX Flows & Wireframing',
        dayRangeLabel: 'DAYS 1 TO 7',
        summaryPoints: [
          'Design thinking, user research, personas, empathy maps, user journeys & information architecture',
          'Low-fidelity wireframing in Figma + Week 1 Exam on Day 7',
        ],
        days: [
          { day: '01', title: 'Introduction to UI/UX Design', topics: ['UI vs UX, design thinking & real-world product critique'], lab: 'Audit an app/website for UX strengths and friction.' },
          { day: '02', title: 'Understanding Users', topics: ['User-centered design, target audiences & problem statements'], lab: 'Define user group and write clear problem statement.' },
          { day: '03', title: 'User Research', topics: ['Interviews, surveys & synthesizing user pain points'], lab: 'Draft research questions and sample findings.' },
          { day: '04', title: 'Empathy Maps & User Personas', topics: ['Goals, frustrations, behaviors & persona mapping'], lab: 'Create a user persona and empathy map.' },
          { day: '05', title: 'User Journeys & Task Flows', topics: ['End-to-end journey maps, task flows & decision points'], lab: 'Map complete user task flow.' },
          { day: '06', title: 'Information Architecture', topics: ['Content hierarchy, sitemaps & navigation structure'], lab: 'Create product sitemap and navigation outline.' },
          { day: '07', title: 'Figma Basics & Wireframing + Week 1 Exam', topics: ['Frames, grids, shapes, text & low-fidelity wireframes'], lab: 'Wireframe core screens + Week 1 Exam.', isExam: true },
        ],
      },
      {
        id: 'ux-2',
        stepNumber: 2,
        title: 'Live training — Auto Layout, Design Systems & Prototyping',
        dayRangeLabel: 'DAYS 8 TO 14',
        summaryPoints: [
          'Responsive Auto Layout, usability testing, visual typography/color systems & clickable prototypes',
          'Portfolio case study presentation + Week 2 Exam on Day 14',
        ],
        days: [
          { day: '08', title: 'Layouts, Components & Auto Layout', topics: ['Reusable components, constraints & responsive Auto Layout'], lab: 'Build responsive screen with Auto Layout components.' },
          { day: '09', title: 'Usability Testing', topics: ['Moderated test plans, observing users & actionable feedback'], lab: 'Run peer usability review on wireframes.' },
          { day: '10', title: 'Design Iteration', topics: ['Prioritizing usability findings & refining flows'], lab: 'Iterate wireframes based on test feedback.' },
          { day: '11', title: 'Visual Design Fundamentals', topics: ['Typography, color contrast, spacing & visual hierarchy'], lab: 'Apply high-fidelity visual style to key screens.' },
          { day: '12', title: 'Design Systems & Reusable Components', topics: ['Component variants, color/text styles & UI patterns'], lab: 'Build reusable button, input, and card library.' },
          { day: '13', title: 'Interactive Prototyping in Figma', topics: ['Smart transitions, overlays & end-to-end user flows'], lab: 'Create clickable Figma prototype.' },
          { day: '14', title: 'Final Project & Portfolio Presentation + Week 2 Exam', topics: ['Case study storytelling & mentor critique'], lab: 'Present prototype & case study + Week 2 Exam.', isExam: true },
        ],
      },
      {
        id: 'ux-3',
        stepNumber: 3,
        title: 'Minor project & live discussion',
        dayRangeLabel: 'DAYS 15 TO 19',
        summaryPoints: [
          '4-day end-to-end product design sprint (Days 15–18) + live review on Day 19',
          'Minor Project Certificate issued upon completion',
        ],
        days: [
          { day: '15–19', title: '4-Day Design Sprint + Day 19 Live Review', topics: ['Research, wireframes, design system & clickable prototype'], lab: 'Submit Figma file & present on Day 19.' },
        ],
      },
      {
        id: 'ux-4',
        stepNumber: 4,
        title: 'Major project — 10-day team hackathon',
        dayRangeLabel: 'DAYS 20 TO 29',
        summaryPoints: [
          '10-day team hackathon building a complete design system, prototype & case study report',
          'Up to ₹10,000 stipend for the winning team',
        ],
        days: [
          { day: '20–29', title: 'Team Product Design Sprint & Live Screening', topics: ['Problem discovery, Figma prototype, design system & written report'], lab: 'Live screening presentation & report submission.' },
        ],
      },
    ],
  },

  autocad: {
    slug: 'autocad',
    dbCourseId: 'live-autocad',
    title: 'AutoCAD',
    shortDescription: 'Live, practical training in AutoCAD 2D drafting, taught by the Lenienttree team.',
    eyebrow: 'LIVE PROGRAM · 2D DRAFTING & DESIGN SYLLABUS',
    subtitle:
      'Thirty days, all live. Fifteen days of core 2D commands with 1- and 2-letter shortcuts, followed by a minor project and a 10-day team hackathon.',
    durationBadge: 'LIVE COURSE',
    modeBadge: 'ONLINE',
    illustrationType: 'autocad',
    startingPriceInr: 8500,
    depositInr: 1000,
    highlights: [
      { label: 'Total Journey', value: '30 Days' },
      { label: 'Core Training', value: '15 Days Live' },
      { label: 'Hackathon Prize', value: 'Up to ₹10,000 Stipend' },
    ],
    stack: ['AutoCAD 2D', '1 & 2-Letter Shortcuts', 'Layers & Lineweights', 'Dimensioning & Hatching', 'Dynamic Blocks', 'A3 Layouts & CTB Plotting'],
    stages: [
      {
        id: 'cad-1',
        stepNumber: 1,
        title: 'Live training — Core Geometry, Modify Tools & Layers',
        dayRangeLabel: 'DAYS 1 TO 7',
        summaryPoints: [
          'Keyboard-first 2D drafting using 1- and 2-letter shortcuts from Day 1 (L, C, REC, PL, TR, EX, MI, AR, LA)',
          'Architectural wall layouts, symmetrical components & multi-layer organization',
          'Week 1 Exam at the end of Day 7 marked by your mentor',
        ],
        days: [
          { day: '01', title: 'Interface & Setup', topics: ['UNITS, LIMITS, workspace grid & Imperial/Metric setup'], lab: 'Configure drawing template and units.' },
          { day: '02', title: 'Basic Geometry, Part 1', topics: ['LINE (L), CIRCLE (C), RECTANGLE (REC), OSNAP (F3)'], lab: 'Draft geometric shapes and flanges with exact coordinates.' },
          { day: '03', title: 'Basic Geometry, Part 2', topics: ['POLYLINE (PL), ARC (A), ELLIPSE (EL), POLYGON (POL)'], lab: 'Create continuous boundary and curved profiles.' },
          { day: '04', title: 'Modify Tools, Part 1', topics: ['MOVE (M), COPY (CO), ROTATE (RO), OFFSET (O), TRIM (TR), EXTEND (EX)'], lab: 'Construct architectural wall layout.' },
          { day: '05', title: 'Modify Tools, Part 2', topics: ['MIRROR (MI), STRETCH (S), ARRAY (AR), FILLET (F), SCALE (SC)'], lab: 'Create symmetrical components & repeating furniture layouts.' },
          { day: '06', title: 'Layer Management', topics: ['LAYER (LA), lineweights, colors & linetypes'], lab: 'Organize walls, doors, and annotations onto property layers.' },
          { day: '07', title: 'Mid-Term Mini Practice + Week 1 Exam', topics: ['Integrated commands from Days 1 to 6'], lab: 'Timed drafting exercise + Week 1 Exam.', isExam: true },
        ],
      },
      {
        id: 'cad-2',
        stepNumber: 2,
        title: 'Live training — Annotations, Blocks, Paper Space & Plotting',
        dayRangeLabel: 'DAYS 8 TO 15',
        summaryPoints: [
          'Technical dimensioning, section hatching, reusable block libraries & area auditing',
          'A4/A3 Paper Space viewports, title blocks, CTB pen styles & PDF publishing + Week 2 Exam',
        ],
        days: [
          { day: '08', title: 'Annotation & Text', topics: ['TEXT, MTEXT, TEXTSTYLE, MLEADER (MLD)'], lab: 'Add room labels and technical specifications.' },
          { day: '09', title: 'Dimensioning', topics: ['DIMLINEAR, DIMALIGNED, DIMANGULAR, DIMSTYLE (D)'], lab: 'Apply scaled architectural/mechanical dimensions.' },
          { day: '10', title: 'Hatching & Fill', topics: ['HATCH (H), GRADIENT, HATCHEDIT'], lab: 'Add wall fills, section hatches & material patterns.' },
          { day: '11', title: 'Blocks & Libraries', topics: ['BLOCK (B), WBLOCK (W), INSERT (I), Tool Palettes'], lab: 'Build reusable door, window, and bolt symbol library.' },
          { day: '12', title: 'Utility & Measurement', topics: ['MEASUREGEOM, DIST, AREA, PROPERTIES (PR)'], lab: 'Audit room areas and perimeter lengths.' },
          { day: '13', title: 'Layouts & Paper Space', topics: ['Viewports (MV), Model vs Paper Space, viewport scales'], lab: 'Set up scaled A4/A3 sheet with title block.' },
          { day: '14', title: 'Plotting & Publishing + Week 2 Exam', topics: ['PLOT (Ctrl+P), CTB pen styles & scaled PDF export'], lab: 'Publish monochrome/color PDF package + Week 2 Exam.', isExam: true },
          { day: '15', title: 'Core Skills Assessment', topics: ['Comprehensive timed drafting evaluation'], lab: 'Draft complete single-room floor plan or mechanical plate.' },
        ],
      },
      {
        id: 'cad-3',
        stepNumber: 3,
        title: 'Minor project — Scaled A3 drawing set',
        dayRangeLabel: 'DAYS 16 TO 20',
        summaryPoints: [
          '4-day build (Days 16–19): 1-BHK/2-BHK floor plan or detailed part assembly with title block',
          'Live class review on Day 20 + Minor Project Certificate',
        ],
        days: [
          { day: '16–20', title: '4-Day CAD Build + Day 20 Live Review', topics: ['Layers, blocks, dimensions & scaled A3 PDF export'], lab: 'Submit scaled PDF set & review live on Day 20.' },
        ],
      },
      {
        id: 'cad-4',
        stepNumber: 4,
        title: 'Major project — 10-day team hackathon',
        dayRangeLabel: 'DAYS 21 TO 30',
        summaryPoints: [
          'Multi-storey architectural package or complex machine drawing set with CTB plotting',
          'Print-ready multi-sheet PDF portfolio + up to ₹10,000 stipend for winners',
        ],
        days: [
          { day: '21–30', title: 'Multi-Sheet Portfolio Hackathon & Live Screening', topics: ['Floor plans, elevations, sections, schedules & project report'], lab: 'Present multi-sheet PDF portfolio live on Day 30.' },
        ],
      },
    ],
  },

  cybersecurity: {
    slug: 'cybersecurity',
    dbCourseId: 'live-cybersecurity',
    title: 'Cybersecurity & Web Security',
    shortDescription: 'Fourteen live days of network and web security, then sixteen days of security projects and CTF.',
    eyebrow: 'LIVE PROGRAM · SECURITY SYLLABUS',
    subtitle:
      'Fourteen live days of ethical hacking, network recon, and OWASP web vulnerabilities on TryHackMe & PortSwigger, followed by 16 days of security tool projects and CTF.',
    durationBadge: '30 DAYS',
    modeBadge: 'ONLINE',
    illustrationType: 'cybersecurity',
    startingPriceInr: 8500,
    depositInr: 1000,
    highlights: [
      { label: 'Total Journey', value: '30 Days' },
      { label: 'Core Training', value: '14 Days Live' },
      { label: 'Projects & CTF', value: '16 Days · 8 Builds' },
    ],
    stack: ['Linux Terminal', 'Nmap & OSINT', 'Burp Suite', 'TryHackMe', 'PortSwigger Labs', 'Python & JavaScript'],
    stages: [
      {
        id: 'sec-1',
        stepNumber: 1,
        title: 'Phase 1 — Foundations and network security',
        dayRangeLabel: 'DAYS 1 TO 7',
        summaryPoints: [
          'CIA triad, TCP/IP, Linux permissions, HTTP internals, DNS/OSINT & Nmap scanning',
          'Guided Reconnaissance Challenge on Day 7',
        ],
        days: [
          { day: '01', title: 'Cybersecurity Fundamentals', topics: ['Ethical hacking boundaries, CIA triad & pentest lifecycle'], lab: 'Pentest lifecycle & scope mapping exercise.' },
          { day: '02', title: 'Networking Fundamentals', topics: ['IPs, ports, DNS, TCP/UDP, HTTP/HTTPS & diagnostics'], lab: 'Network diagnostic & packet flow lab.' },
          { day: '03', title: 'Linux Fundamentals, Part 1', topics: ['Terminal navigation, permissions & user management'], lab: 'TryHackMe Linux fundamentals room.' },
          { day: '04', title: 'How the Web Works', topics: ['HTTP requests/responses, headers, cookies & sessions'], lab: 'TryHackMe HTTP & web mechanics lab.' },
          { day: '05', title: 'DNS & Passive Reconnaissance', topics: ['DNS records, WHOIS & responsible public OSINT'], lab: 'Passive domain reconnaissance worksheet.' },
          { day: '06', title: 'Nmap Scanning', topics: ['Host discovery, port scans, service & OS fingerprinting'], lab: 'Scan target host and analyze open services.' },
          { day: '07', title: 'Guided Reconnaissance Challenge', topics: ['End-to-end initial recon & attack surface documentation'], lab: 'Practical Reconnaissance Challenge.', isExam: true },
        ],
      },
      {
        id: 'sec-2',
        stepNumber: 2,
        title: 'Phase 2 — Web application security (OWASP & Burp Suite)',
        dayRangeLabel: 'DAYS 8 TO 14',
        summaryPoints: [
          'Burp Suite Proxy/Repeater, SQL Injection, XSS, Authentication flaws, IDOR & Path Traversal',
          'Web Security Challenge & Written Penetration Testing Report on Day 14',
        ],
        days: [
          { day: '08', title: 'Web Security & OWASP Top 10', topics: ['OWASP Top 10 & Burp Suite Proxy/Repeater basics'], lab: 'Intercept and replay HTTP traffic in Burp Suite.' },
          { day: '09', title: 'SQL Injection (SQLi)', topics: ['Unsafe queries, data extraction & auth bypass'], lab: 'PortSwigger SQLi vulnerability labs.' },
          { day: '10', title: 'Cross-Site Scripting (XSS)', topics: ['Reflected/stored XSS, DOM impact & output encoding'], lab: 'PortSwigger XSS exploitation & defense labs.' },
          { day: '11', title: 'Authentication Vulnerabilities', topics: ['Login logic flaws, brute-force & session hardening'], lab: 'PortSwigger authentication labs.' },
          { day: '12', title: 'Access Control & IDOR', topics: ['Privilege boundaries & Insecure Direct Object References'], lab: 'PortSwigger IDOR & access control labs.' },
          { day: '13', title: 'Path Traversal & File Uploads', topics: ['Directory traversal & arbitrary file upload mitigations'], lab: 'PortSwigger file upload & traversal labs.' },
          { day: '14', title: 'Web Security Challenge & Pentest Report', topics: ['Vulnerability evidence, severity rationale & remediation'], lab: 'Complete Web Security Challenge & Pentest Report.', isExam: true },
        ],
      },
      {
        id: 'sec-3',
        stepNumber: 3,
        title: 'Phase 3 — 8 Security Tool Projects & CTF',
        dayRangeLabel: 'DAYS 15 TO 30',
        summaryPoints: [
          'Build 7 Python/JS security tools (File Integrity Monitor, Cookie Analyzer, Log Reconstructor, EXIF Checker, Redirect Tracer, Git Secret Hunter, Header Translator)',
          'Dedicated TryHackMe / PicoCTF flag-hunting labs across web, forensics & crypto',
        ],
        days: [
          { day: '15–30', title: '8 Hands-On Security Builds & Capture The Flag (CTF)', topics: ['SHA-256 file monitor, Git secret scanner, EXIF extractor, HTTP header auditor & CTF labs'], lab: 'Submit security tools repository & CTF writeups.' },
        ],
      },
    ],
  },
};

export const COURSE_LIST: CourseDefinition[] = Object.values(COURSES_DATA);

// Backwards-compatible COURSE_CATALOG for any existing consumers
export const COURSE_CATALOG = COURSE_LIST.map((c) => ({
  slug: c.slug,
  program_category: 'live-classes' as const,
  title: c.title,
  eyebrow: c.eyebrow,
  subtitle: c.subtitle,
  duration_label: c.durationBadge,
  schedule_summary: `${c.highlights[0]?.value || '30 Days'} · ${c.highlights[1]?.value || 'Live'}`,
  starting_price_inr: c.startingPriceInr,
  is_available: true,
  coming_soon_label: '',
  highlights: c.highlights.map((h) => `${h.label}: ${h.value}`),
  curriculum_phases: c.stages.map((s) => ({
    phase: s.title,
    days: s.dayRangeLabel,
    summary: s.summaryPoints.join(' · '),
  })),
}));

export interface TierConfig {
  key: ProgramTierKey;
  name: string;
  tag: string;
  basePriceInr: number;
  depositInr: number;
  inherit?: string;
  perks: string[];
  highlighted?: boolean;
}

export const LIVE_CLASS_TIERS: TierConfig[] = [
  {
    key: 'sprout',
    name: 'Sprout',
    tag: 'Standard',
    basePriceInr: 8500,
    depositInr: 1000,
    perks: [
      'All live training sessions + daily mentor-reviewed labs',
      'Weekly exams, minor project & 10-day team hackathon',
      'Recognised Lenienttree Academy certification',
    ],
  },
  {
    key: 'sapling',
    name: 'Sapling',
    tag: 'Most Popular',
    basePriceInr: 11500,
    depositInr: 1000,
    inherit: 'Sprout',
    highlighted: true,
    perks: [
      'Attend five Lenienttree hackathons a year',
      'Priority 1-on-1 project & portfolio reviews',
    ],
  },
  {
    key: 'tree',
    name: 'Tree',
    tag: 'Complete',
    basePriceInr: 14500,
    depositInr: 1000,
    inherit: 'Sapling',
    perks: [
      'Lenienttree merchandise kit: notebook, tote & bottle',
      'Direct Prototype Track & internship referral evaluation',
    ],
  },
];

export const PAYMENT_PLANS: {
  key: PaymentPlanKey;
  title: string;
  badge: string;
  description: string;
  discountInr: number;
}[] = [
  {
    key: 'full',
    title: 'One-Time Full Payment',
    badge: 'Save ₹500 Instant Waiver',
    description: 'Pay the complete course fee now with a ₹500 instant waiver and zero pending balance.',
    discountInr: 500,
  },
  {
    key: 'installment',
    title: 'Hold Seat for ₹1,000 (Pay in Parts)',
    badge: 'Flexible Split',
    description: 'Pay ₹1,000 today to hold your seat in the batch and pay the remaining balance before classes begin.',
    discountInr: 0,
  },
];

export function calculatePlanBreakdown(tierKey: ProgramTierKey, planKey: PaymentPlanKey) {
  const tier = LIVE_CLASS_TIERS.find((t) => t.key === tierKey) || LIVE_CLASS_TIERS[0];
  const plan = PAYMENT_PLANS.find((p) => p.key === planKey) || PAYMENT_PLANS[0];

  if (plan.key === 'full') {
    const totalFee = Math.max(0, tier.basePriceInr - plan.discountInr);
    return {
      tier,
      plan,
      basePriceInr: tier.basePriceInr,
      discountInr: plan.discountInr,
      totalFeeInr: totalFee,
      payableNowInr: totalFee,
      balanceDueInr: 0,
    };
  }

  const payableNow = tier.depositInr; // ₹1,000 seat hold matching screenshot step 03
  const balanceDue = Math.max(0, tier.basePriceInr - payableNow);
  return {
    tier,
    plan,
    basePriceInr: tier.basePriceInr,
    discountInr: 0,
    totalFeeInr: tier.basePriceInr,
    payableNowInr: payableNow,
    balanceDueInr: balanceDue,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
