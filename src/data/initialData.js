export const initialMembers = [
  {
    id: "m1",
    name: "Shash",
    email: "vaasu.bansal.22cse@bmu.edu.in",
    department: "TECH",
    performanceRate: 50,
    activeTasks: 1,
    score: 1,
    avatar: "S",
    avatarBg: "bg-orange-500",
    tasks: [
      { id: "SYN96", title: "design the UI/UX", category: "DESIGN", status: "PENDING", date: "6/24/2026" },
      { id: "SYN88", title: "make a poster for bworth", category: "GENERAL", status: "COMPLETE", date: "6/18/2026" }
    ]
  },
  {
    id: "m2",
    name: "Kanan",
    email: "kanan@synchronous.com",
    department: "DIGITAL MARKETING",
    performanceRate: 41,
    activeTasks: 17,
    score: 12,
    avatar: "K",
    avatarBg: "bg-amber-600",
    tasks: [
      { id: "SYN228", title: "BUY NEW CLOTHES", category: "GENERAL", status: "PENDING", date: "7/17/2026" },
      { id: "SYN193", title: "boxes display", category: "GENERAL", status: "PENDING", date: "7/9/2026" },
      { id: "SYN192", title: "new clothes", category: "GENERAL", status: "PENDING", date: "7/9/2026" },
      { id: "SYN95", title: "fast fashion", category: "DESIGN", status: "PENDING", date: "6/24/2026" }
    ]
  },
  {
    id: "m3",
    name: "Komal",
    email: "komal@synchronous.com",
    department: "DIGITAL MARKETING",
    performanceRate: 66,
    activeTasks: 11,
    score: 21,
    avatar: "K",
    avatarBg: "bg-red-500",
    tasks: [
      { id: "SYN94", title: "monday nuggets", category: "DESIGN", status: "PENDING", date: "6/24/2026" },
      { id: "SYN93", title: "sovra collection", category: "DESIGN", status: "PENDING", date: "6/24/2026" },
      { id: "SYN92", title: "Fast deliveries every hour", category: "DESIGN", status: "PENDING", date: "6/24/2026" },
      { id: "SYN2", title: "Synchronous Website Advertisement", category: "DESIGN", status: "COMPLETE", date: "6/22/2026" }
    ]
  },
  {
    id: "m4",
    name: "Harshit",
    email: "harshit@synchronous.com",
    department: "DIGITAL MARKETING",
    performanceRate: 25,
    activeTasks: 3,
    score: 1,
    avatar: "H",
    avatarBg: "bg-orange-600",
    tasks: [
      { id: "SYN45", title: "Intelexa Ai Video Campaign", category: "CONTENT", status: "PENDING", date: "6/18/2026" },
      { id: "SYN46", title: "Office Behind-the-Scenes Reel", category: "CONTENT", status: "PENDING", date: "6/11/2026" }
    ]
  },
  {
    id: "m5",
    name: "Vaishnavi",
    email: "vaishnavi@synchronous.com",
    department: "DIGITAL MARKETING",
    performanceRate: 84,
    activeTasks: 5,
    score: 27,
    avatar: "V",
    avatarBg: "bg-rose-500",
    tasks: [
      { id: "SYN35", title: "BoxFox Grab Quality Promo", category: "DESIGN", status: "PENDING", date: "6/15/2026" },
      { id: "SYN42", title: "Closet rush Freshness so real", category: "DESIGN", status: "PENDING", date: "6/16/2026" }
    ]
  },
  {
    id: "m6",
    name: "Vaasu",
    email: "vaasu@synchronous.com",
    department: "TECH",
    performanceRate: 100,
    activeTasks: 0,
    score: 2,
    avatar: "V",
    avatarBg: "bg-emerald-600",
    tasks: [
      { id: "SYN10", title: "Full System Audit & Automation", category: "TECH", status: "COMPLETE", date: "6/20/2026" }
    ]
  },
  {
    id: "m7",
    name: "Aman",
    email: "aman@synchronous.com",
    department: "OPERATIONS",
    performanceRate: 0,
    activeTasks: 1,
    score: 0,
    avatar: "A",
    avatarBg: "bg-purple-600",
    tasks: [
      { id: "SYN105", title: "Inventory & Studio Equipment Audit", category: "GENERAL", status: "PENDING", date: "6/28/2026" }
    ]
  }
];

export const initialTasks = [
  {
    id: "SYN-T1",
    code: "SYN96",
    title: "Intelexa Ai",
    assignee: "Harshit",
    column: "PENDING",
    priority: "MEDIUM",
    category: "CONTENT",
    platform: "INSTAGRAM",
    type: "REEL",
    scheduledDate: "18-06-2026",
    scheduledTime: "11:00 AM",
    editStatus: "EDITING IN PROCESS",
    reviewStatus: "PENDING",
    statusBadge: "POSTED",
    rawAssetUrl: "https://drive.google.com/raw-asset-1",
    finalOutputUrl: "",
    adminNotes: "Ensure high tempo beat synced with frame cutoffs.",
    chats: [
      { sender: "Admin", text: "Please review raw footage", time: "10:30 AM" }
    ]
  },
  {
    id: "SYN-T2",
    code: "SYN46",
    title: "Office Behind-the-Scenes",
    assignee: "Harshit",
    column: "PENDING",
    priority: "MEDIUM",
    category: "CONTENT",
    platform: "INSTAGRAM",
    type: "REEL",
    scheduledDate: "11-06-2026",
    scheduledTime: "7:00 PM",
    editStatus: "EDITING IN PROCESS",
    reviewStatus: "PENDING",
    statusBadge: "POSTED",
    rawAssetUrl: "https://drive.google.com/raw-asset-2",
    finalOutputUrl: "",
    adminNotes: "Check color grading under office fluorescent lights.",
    chats: []
  },
  {
    id: "SYN-T3",
    code: "SYN95",
    title: "Brands featuring post",
    assignee: "Kanan",
    column: "PENDING",
    priority: "HIGH",
    category: "DESIGN",
    platform: "INSTAGRAM",
    type: "STATIC POST",
    scheduledDate: "15-06-2026",
    scheduledTime: "11:00 AM",
    editStatus: "IN QUEUE",
    reviewStatus: "PENDING",
    statusBadge: "PENDING",
    rawAssetUrl: "https://drive.google.com/raw-asset-3",
    finalOutputUrl: "",
    adminNotes: "Wait for client signoff on brand colors.",
    chats: []
  },
  {
    id: "SYN-T4",
    code: "SYN193",
    title: "Boxes display & Packaging 3D",
    assignee: "Kanan",
    column: "WORKING",
    priority: "HIGH",
    category: "DESIGN",
    platform: "YOUTUBE",
    type: "3D RENDER",
    scheduledDate: "19-06-2026",
    scheduledTime: "2:00 PM",
    editStatus: "RENDERING",
    reviewStatus: "IN REVIEW",
    statusBadge: "IN PROGRESS",
    rawAssetUrl: "https://drive.google.com/raw-asset-4",
    finalOutputUrl: "https://drive.google.com/output-4",
    adminNotes: "Lighting on the cardboard looks ultra realistic, keep going.",
    chats: [
      { sender: "Kanan", text: "Render is 70% complete", time: "12:15 PM" }
    ]
  },
  {
    id: "SYN-T5",
    code: "SYN88",
    title: "make a poster for bworth",
    assignee: "Shash",
    column: "COMPLETED",
    priority: "LOW",
    category: "GENERAL",
    platform: "LINKEDIN",
    type: "STATIC POST",
    scheduledDate: "18-06-2026",
    scheduledTime: "TBA",
    editStatus: "COMPLETED",
    reviewStatus: "APPROVED",
    statusBadge: "COMPLETE",
    rawAssetUrl: "https://drive.google.com/raw-asset-5",
    finalOutputUrl: "https://drive.google.com/output-5",
    adminNotes: "Task approved by Admin.",
    chats: [
      { sender: "Admin", text: "Approved! Great typography choice.", time: "4:00 PM" }
    ]
  },
  {
    id: "SYN-T6",
    code: "SYN0",
    title: "Reasons Your Sales Team Isn't Converting Leads",
    assignee: "Kanan",
    column: "COMPLETED",
    priority: "MEDIUM",
    category: "DESIGN",
    platform: "INSTAGRAM",
    type: "STATIC POST",
    scheduledDate: "15-06-2026",
    scheduledTime: "11:00 AM",
    editStatus: "COMPLETED",
    reviewStatus: "APPROVED",
    statusBadge: "POSTED",
    rawAssetUrl: "https://drive.google.com/raw-asset-6",
    finalOutputUrl: "https://drive.google.com/output-6",
    adminNotes: "Excellent engagement metrics received within 24 hours.",
    chats: []
  }
];

export const initialPosts = [
  {
    id: "p1",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "BoxFox",
    contentId: "SYN35",
    title: "Grab quality, deliver impact",
    time: "11:00 AM",
    type: "STATIC POST",
    assignedTo: "Vaishnavi",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn35"
  },
  {
    id: "p2",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "Bworth",
    contentId: "SYN1",
    title: "Last Time",
    time: "11:00 AM",
    type: "CROUSAL",
    assignedTo: "Kanan",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn1"
  },
  {
    id: "p3",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "Closet rush",
    contentId: "SYN9",
    title: "HYGIENE",
    time: "11:00 AM",
    type: "CROUSAL",
    assignedTo: "Kanan",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn9"
  },
  {
    id: "p4",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "EyeLoveYou",
    contentId: "SYN15",
    title: "See the World Differently",
    time: "11:00 AM",
    type: "STATIC POST",
    assignedTo: "Kanan",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn15"
  },
  {
    id: "p5",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "Rym",
    contentId: "SYN13",
    title: "weigh bridge ai",
    time: "11:00 AM",
    type: "CROUSAL",
    assignedTo: "Komal",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn13"
  },
  {
    id: "p6",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "Synchronous",
    contentId: "SYN21",
    title: "Your Brand Beyond your Imagination",
    time: "11:00 AM",
    type: "STATIC POST",
    assignedTo: "Komal",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn21"
  },
  {
    id: "p7",
    date: "15-06-2026",
    dayLabel: "MONDAY, 15-06-2026",
    badge: "JUNE-26",
    company: "Vegavruddhi",
    contentId: "SYN0",
    title: "Reasons Your Sales Team Isn't Converting...",
    time: "11:00 AM",
    type: "STATIC POST",
    assignedTo: "Kanan",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn0"
  },
  {
    id: "p8",
    date: "16-06-2026",
    dayLabel: "TUESDAY, 16-06-2026",
    badge: "JUNE-26",
    company: "Closet rush",
    contentId: "SYN42",
    title: "Freshness so real",
    time: "12:00 PM",
    type: "STATIC POST",
    assignedTo: "Vaishnavi",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn42"
  },
  {
    id: "p9",
    date: "16-06-2026",
    dayLabel: "TUESDAY, 16-06-2026",
    badge: "JUNE-26",
    company: "Synchronous",
    contentId: "SYN16",
    title: "Content, strategy, and growth—all in sync",
    time: "12:00 PM",
    type: "STATIC POST",
    assignedTo: "Kanan",
    status: "POSTED",
    liveLink: "https://instagram.com/p/syn16"
  }
];

export const initialTimeOff = [
  {
    id: "to1",
    user: "VAASU",
    from: "9/10/2026",
    to: "9/14/2026",
    days: 5,
    reason: "medical reason",
    status: "REJECTED"
  },
  {
    id: "to2",
    user: "KANAN",
    from: "7/01/2026",
    to: "7/03/2026",
    days: 3,
    reason: "family occasion",
    status: "PENDING"
  },
  {
    id: "to3",
    user: "KOMAL",
    from: "6/20/2026",
    to: "6/21/2026",
    days: 2,
    reason: "college exam schedule",
    status: "APPROVED"
  }
];

export const initialReels = [
  {
    id: "r1",
    index: 1,
    title: "Nike Air Max - Unleashed Potential",
    category: "AI AND AUTOMATION",
    featured: true,
    videoLink: "https://synchronous.digital/reels/nike-air-max",
    description: "A high-octane conceptual advertisement showcasing procedural generative physics and dynamic product rotation."
  },
  {
    id: "r2",
    index: 1,
    title: "SaaS Platform - Operational Efficiency",
    category: "SOCIAL MEDIA",
    featured: true,
    videoLink: "https://synchronous.digital/reels/saas-ops",
    description: "Dynamic micro-video demonstrating multi-tenant real-time dashboard analytics with kinetic typographic pacing."
  },
  {
    id: "r3",
    index: 1,
    title: "The Silent Canvas",
    category: "SEO OPTIMIZATION",
    featured: false,
    videoLink: "https://synchronous.digital/reels/silent-canvas",
    description: "Minimalist brand narrative emphasizing visual focus and clean whitespace architectures."
  },
  {
    id: "r4",
    index: 2,
    title: "Coca Cola - Shared Happiness",
    category: "AI AND AUTOMATION",
    featured: false,
    videoLink: "https://synchronous.digital/reels/coca-cola",
    description: "Emotional brand commercial featuring AI-augmented volumetric crowd reactions."
  },
  {
    id: "r5",
    index: 2,
    title: "Synchronous Build - HQ Tour",
    category: "SOCIAL MEDIA",
    featured: false,
    videoLink: "https://synchronous.digital/reels/hq-tour",
    description: "An insider walkthrough of our creative workstation setups and high-speed editing suites."
  }
];

export const initialClients = [
  {
    id: "c1",
    name: "SEEME1",
    type: "CUSTOM WEB APP",
    status: "IN PREP",
    executionLevel: 20,
    estCompletion: "EST. TBD",
    budget: "$120,000",
    lead: "Shash",
    due: "18 Aug 2026"
  },
  {
    id: "c2",
    name: "D - Enterprise Ecosystem",
    type: "ENTERPRISE DIGITAL ECOSYSTEM",
    status: "IN PREP",
    executionLevel: 25,
    estCompletion: "EST. TBD",
    budget: "$350,000",
    lead: "Vaasu",
    due: "15 Sep 2026"
  },
  {
    id: "c3",
    name: "Orbit Studio Redesign",
    type: "BRANDING & PRODUCT DESIGN",
    status: "ACTIVE",
    executionLevel: 75,
    estCompletion: "15 JULY 2026",
    budget: "$85,000",
    lead: "Kanan",
    due: "15 Jul 2026"
  },
  {
    id: "c4",
    name: "Northwind Pricing Engine",
    type: "FINTECH CLOUD BACKEND",
    status: "ACTIVE",
    executionLevel: 60,
    estCompletion: "30 AUG 2026",
    budget: "$190,000",
    lead: "Vaishnavi",
    due: "30 Aug 2026"
  },
  {
    id: "c5",
    name: "BoxFox Global Identity",
    type: "E-COMMERCE GROWTH PLATFORM",
    status: "ACTIVE",
    executionLevel: 88,
    estCompletion: "22 JUNE 2026",
    budget: "$145,000",
    lead: "Vaishnavi",
    due: "22 Jun 2026"
  },
  {
    id: "c6",
    name: "Closet Rush Mobile Store",
    type: "REACT NATIVE HYPER-COMMERCE",
    status: "ACTIVE",
    executionLevel: 45,
    estCompletion: "10 OCT 2026",
    budget: "$64,000",
    lead: "Komal",
    due: "10 Oct 2026"
  }
];

export const initialAttendance = [
  { id: "att1", name: "Shash", department: "TECH", status: "ABSENT", checkIn: "-", notes: "No check-in recorded" },
  { id: "att2", name: "Kanan", department: "DIGITAL MARKETING", status: "ABSENT", checkIn: "-", notes: "On field shoot" },
  { id: "att3", name: "Komal", department: "DIGITAL MARKETING", status: "ABSENT", checkIn: "-", notes: "Offline" },
  { id: "att4", name: "Harshit", department: "DIGITAL MARKETING", status: "ABSENT", checkIn: "-", notes: "Offline" },
  { id: "att5", name: "Vaishnavi", department: "DIGITAL MARKETING", status: "ABSENT", checkIn: "-", notes: "Offline" },
  { id: "att6", name: "Vaasu", department: "TECH", status: "ABSENT", checkIn: "-", notes: "Medical leave requested" },
  { id: "att7", name: "Aman", department: "OPERATIONS", status: "ABSENT", checkIn: "-", notes: "Offline" },
  { id: "att8", name: "Riya", department: "CONTENT", status: "ABSENT", checkIn: "-", notes: "Offline" }
];

export const initialAiInsights = [
  {
    id: "ai1",
    member: "SHASH",
    avatar: "S",
    status: "Nominal",
    text: "Status Nominal: Steady operational output. Maintaining standard efficiency on frontend task queue."
  },
  {
    id: "ai2",
    member: "KANAN",
    avatar: "K",
    status: "Attention",
    text: "Observation: Increasing backlog detected (17 active tasks). Recommend tactical redistribution of low-priority design cards."
  },
  {
    id: "ai3",
    member: "VAISHNAVI",
    avatar: "V",
    status: "Peak",
    text: "High Velocity: 84% performance rate reached. Prime candidate for advanced client brand campaigns this week."
  }
];
