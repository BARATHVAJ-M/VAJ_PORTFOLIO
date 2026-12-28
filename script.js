/* ============================================
   BARATHVAJ M — PORTFOLIO SCRIPTS
   Clean, Minimal Interactions & Project Architecture Showcase
   ============================================ */

const PROJECTS_DATA = {
    'modal-eunice': {
        meta: '01 · Autonomous Local AI · Android / Termux',
        title: 'Eunice — Autonomous Personal AI',
        problem: 'Cloud AI assistants transmit private personal context to external servers and fail completely without an internet connection.',
        solution: 'Executes 150+ specialized personal agents via voice and text completely locally on Android using Termux—delivering RAG memory and task automation with zero cloud dependency.',
        architecture: [
            {
                tier: 'Interface Layer',
                nodes: [
                    { icon: 'fas fa-microphone', name: 'Voice & Text Client', sub: 'Natural language user commands on Android' }
                ],
                edgeLabel: 'Local IPC · Android Termux Linux'
            },
            {
                tier: 'Intelligence & API Layer',
                nodes: [
                    { icon: 'fab fa-python', name: 'Python Core API', sub: 'Lightweight on-device router & execution engine' },
                    { icon: 'fas fa-brain', name: 'Embedded Qwen LLM + RAG', sub: 'Local reasoning & semantic context retrieval' }
                ],
                edgeLabel: 'State & Agent Dispatch'
            },
            {
                tier: 'Persistence & Agent Layer',
                nodes: [
                    { icon: 'fas fa-database', name: 'SQLite Memory', sub: 'Persistent user context & conversation history' },
                    { icon: 'fas fa-robot', name: '150+ Specialized Agents', sub: 'Offline task & system automation pipelines' }
                ]
            }
        ],
        tech: ['Python', 'Local Qwen LLM', 'RAG', 'SQLite', 'Termux (Android Linux)'],
        link: 'https://github.com/BARATHVAJ-M/Eunice-Personal-AI',
        linkLabel: 'View Repository'
    },
    'modal-spatialos': {
        meta: '02 · Spatial Computing · Feb 2026 – Apr 2026',
        title: 'SpatialOS',
        problem: 'Anchoring digital micro-apps into physical spaces requires real-time 2D-to-3D geometry orchestration and sub-second synchronization across web and mobile AR.',
        solution: 'Unifies an enterprise Next.js spatial control plane, a NestJS + PostgreSQL cloud brain supporting 100 concurrent updates with sub-second latency, and a high-framerate Flutter AR engine.',
        architecture: [
            {
                tier: 'Authoring & Control Plane (dashboard/)',
                nodes: [
                    { icon: 'fas fa-cubes', name: 'Next.js 16 Control Plane', sub: 'App Router · 2D-to-3D Spatial Visual Editor' }
                ],
                edgeLabel: 'Stateless JWT · Spatial Geometry Sync'
            },
            {
                tier: 'Cloud Brain (backend/)',
                nodes: [
                    { icon: 'fas fa-server', name: 'NestJS (TypeScript)', sub: '100 concurrent state updates · sub-second latency' },
                    { icon: 'fas fa-database', name: 'PostgreSQL + Prisma', sub: 'Spatial coordinates, scenes & auth persistence' }
                ],
                edgeLabel: 'Real-Time Spatial Payload'
            },
            {
                tier: 'Edge AR Engine (user_app/)',
                nodes: [
                    { icon: 'fas fa-mobile-screen', name: 'Flutter Mobile AR Engine', sub: 'Dart · High-framerate physical-world overlay' }
                ]
            }
        ],
        tech: ['Next.js 16', 'NestJS (TypeScript)', 'Flutter (Dart)', 'PostgreSQL', 'Prisma', 'JWT'],
        link: 'https://github.com/BARATHVAJ-M/Spatialos',
        linkLabel: 'View Repository'
    },
    'modal-farmii': {
        meta: '03 · Agri-Tech Supply Chain · SIH 2024',
        title: 'FARMII',
        problem: 'Middlemen reduce farmer earnings while fragmented post-harvest logistics across rural regions cause delays and 15%+ operational overhead.',
        solution: 'Connects farmers directly with 50 local distribution hubs through dedicated Farmer & Hub Manager React SPAs, GPS-guided pickups, and dual-inventory tracking—cutting logistics overhead by 15%.',
        architecture: [
            {
                tier: 'Client SPAs',
                nodes: [
                    { icon: 'fab fa-react', name: 'Farmer React SPA', sub: 'Listing, GPS farm tagging & camera verification' },
                    { icon: 'fab fa-react', name: 'Hub Manager React SPA', sub: 'Hub intake, pricing & sales analytics charts' }
                ],
                edgeLabel: 'Token Auth · RBAC · Rate-Limited REST'
            },
            {
                tier: 'API & Business Logic',
                nodes: [
                    { icon: 'fab fa-node-js', name: 'Node.js & Express.js API', sub: '14 REST controllers · route & pricing logic' }
                ],
                edgeLabel: 'Mongoose Queries · Geospatial Routing'
            },
            {
                tier: 'Data & Logistics Layer',
                nodes: [
                    { icon: 'fas fa-leaf', name: 'MongoDB NoSQL', sub: 'Dual-inventory & 50-hub state records' },
                    { icon: 'fas fa-location-dot', name: 'GPS Route Engine', sub: 'Pickup route optimization (-15% overhead)' }
                ]
            }
        ],
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'GPS Routing', 'REST APIs'],
        link: 'https://github.com/BARATHVAJ-M/farmii',
        linkLabel: 'View Repository'
    },
    'modal-legal': {
        meta: '04 · Legal Tech AI · 8 Microservices',
        title: 'Legal AI Analyser (Legal AI Simplifier)',
        problem: 'Contracts and legal petitions contain archaic jargon, hidden liability clauses, and English-only barriers that prevent everyday citizens from understanding their obligations.',
        solution: 'Provides 8 decoupled legal comprehension services—Auto-Summary, Clause Extraction, Risk Detection, Obligation Tracking, Compliance Check, Simplification, Regional Translation, and RAG Chat.',
        architecture: [
            {
                tier: 'Client Layer',
                nodes: [
                    { icon: 'fab fa-react', name: 'React UI Dashboard', sub: 'PDF/Doc upload, risk view & regional voice output' }
                ],
                edgeLabel: 'REST HTTP · Document ID Isolation'
            },
            {
                tier: 'API Gateway & Microservices',
                nodes: [
                    { icon: 'fas fa-bolt', name: 'FastAPI Router', sub: 'Pydantic validation & async gateway' },
                    { icon: 'fas fa-brain', name: '8 Legal Services Layer', sub: 'Summary · Clauses · Risks · Obligations · Compliance · Simplify · Translate · RAG' }
                ],
                edgeLabel: 'ORM State · Blob PDF · Semantic Vector Search'
            },
            {
                tier: 'Data, Blob & Vector Layer',
                nodes: [
                    { icon: 'fas fa-database', name: 'SQLAlchemy ORM', sub: 'SQLite / PostgreSQL metadata' },
                    { icon: 'fas fa-file-pdf', name: 'Object Storage', sub: 'S3 / Local uploaded PDFs' },
                    { icon: 'fas fa-magnifying-glass', name: 'Qdrant Vector DB', sub: 'RAG semantic retrieval (LangChain)' }
                ]
            }
        ],
        tech: ['Python 3.11+', 'FastAPI', 'React', 'SQLAlchemy', 'PostgreSQL / SQLite', 'Qdrant Vector DB', 'LangChain'],
        link: 'https://github.com/mamadhajoslina200630-crypto/Legal-Documentation-AI',
        linkLabel: 'View Repository'
    },
    'modal-anomalix': {
        meta: '05 · FinTech Security · ML Risk Engine',
        title: 'Anomalix — Credit Card Fraud Detection',
        problem: 'Banking operators need millisecond fraud probability scoring paired with strict access control, manual analyst overrides, and compliance-ready audit reporting.',
        solution: 'Evaluates spatial distance coordinates and temporal transaction features through a pre-trained CatBoost model in milliseconds—backed by JWT lockout, IP audit trails, CSV batch scoring, and PDF/Excel reports.',
        architecture: [
            {
                tier: 'Security & Portal Layer',
                nodes: [
                    { icon: 'fas fa-lock', name: 'Operator Portal', sub: 'JWT Auth · bcrypt · 5-attempt session lockout' }
                ],
                edgeLabel: 'Authenticated Evaluation · Single or Batch CSV'
            },
            {
                tier: 'Predictive Engine (FastAPI + Uvicorn)',
                nodes: [
                    { icon: 'fas fa-bolt', name: 'Feature Extractor', sub: 'Raw params · spatial coordinates · temporal features' },
                    { icon: 'fas fa-shield-halved', name: 'CatBoost Risk Model', sub: 'Millisecond fraud probability scoring' }
                ],
                edgeLabel: 'Risk Score + Operator IP Logging'
            },
            {
                tier: 'Control, Audit & Compliance Layer',
                nodes: [
                    { icon: 'fas fa-sliders', name: 'Decision Controls', sub: 'Approve · Decline · Hold · Escalate' },
                    { icon: 'fas fa-clipboard-list', name: 'Audit Logger', sub: 'Timestamp & Operator IP tracking' },
                    { icon: 'fas fa-file-export', name: 'Compliance Exports', sub: 'Individual PDF & batch Excel reports' }
                ]
            }
        ],
        tech: ['Python', 'FastAPI', 'Uvicorn', 'CatBoost', 'JWT & bcrypt', 'CSV / PDF / Excel Reports'],
        link: 'https://github.com/Gunashri04/Anomalix-Credit-Card-Fraud-Detection',
        linkLabel: 'View Repository'
    },
    'modal-pm': {
        meta: '06 · Internship Project · Jun 2025 – Jul 2025',
        title: 'Project Management System',
        problem: 'Cross-functional teams lose productivity when sprint task progress, defect reporting, and dashboard visibility are fragmented across separate tools.',
        solution: 'Delivered 5 interactive React.js modules with Tailwind CSS and Node.js during the AdroIT Technologies internship—boosting issue-tracking efficiency by 35%, cutting task time by 20%, and reducing reported bugs by 30%.',
        architecture: [
            {
                tier: 'Presentation Layer',
                nodes: [
                    { icon: 'fab fa-react', name: 'React.js + Tailwind UI', sub: '5 interactive task & bug report modules (10+ users)' }
                ],
                edgeLabel: 'REST API Calls'
            },
            {
                tier: 'Application Layer',
                nodes: [
                    { icon: 'fab fa-node-js', name: 'Node.js Backend', sub: 'Task workflows, status sync & defect routing' }
                ],
                edgeLabel: 'Structured Metrics & State'
            },
            {
                tier: 'Outcomes & Modules',
                nodes: [
                    { icon: 'fas fa-chart-line', name: 'Dashboard Module', sub: '+35% issue-tracking efficiency' },
                    { icon: 'fas fa-bug', name: 'Bug Tracking Module', sub: '15 critical fixes · -30% user bugs' }
                ]
            }
        ],
        tech: ['React.js', 'Node.js', 'Tailwind CSS', 'REST APIs'],
        link: 'https://github.com/Gunashri04/Project-Management-System',
        linkLabel: 'View Repository'
    },
    'modal-homelab': {
        meta: '07 · Personal Infrastructure · In Progress',
        title: 'Homelab — Phone into 24/7 Linux Server',
        problem: 'Running continuous personal automation and lightweight self-hosted utilities usually depends on dedicated, power-hungry server hardware or paid cloud VMs.',
        solution: 'Transforms a smartphone into an always-on 24/7 Linux home server capable of hosting local scripts and executing continuous background user automations.',
        architecture: [
            {
                tier: 'Hardware Layer',
                nodes: [
                    { icon: 'fas fa-mobile-screen', name: 'Repurposed Smartphone', sub: '24/7 low-power ARM compute node' }
                ],
                edgeLabel: 'OS Runtime Layer'
            },
            {
                tier: 'Server & Scheduler Layer',
                nodes: [
                    { icon: 'fab fa-linux', name: '24/7 Linux Environment', sub: 'Always-on daemon & service host' }
                ],
                edgeLabel: 'Cron / Event Triggers'
            },
            {
                tier: 'Automation Layer',
                nodes: [
                    { icon: 'fas fa-gears', name: 'User Automation Workflows', sub: 'Continuous background tasks & local services' }
                ]
            }
        ],
        tech: ['Linux', 'ARM Mobile Hardware', 'Shell & Python Automation', 'Self-Hosting'],
        link: 'https://github.com/BARATHVAJ-M',
        linkLabel: 'Visit GitHub'
    },
    'modal-trip': {
        meta: '08 · Full-Stack Web · Travel Tech',
        title: 'Tripper AI',
        problem: 'Manual trip package booking lacks integrated user identity verification and automated real-time reservation confirmations.',
        solution: 'Streamlines end-to-end travel package reservations with secure authentication, OTP verification, and automated email notification workflows.',
        architecture: [
            {
                tier: 'Client Layer',
                nodes: [
                    { icon: 'fas fa-globe', name: 'Travel Booking Portal', sub: 'Trip package discovery & booking flow' }
                ],
                edgeLabel: 'Auth + OTP Verification'
            },
            {
                tier: 'Core Application Layer',
                nodes: [
                    { icon: 'fas fa-shield-halved', name: 'OTP & Auth Service', sub: 'Verified user session & reservation validation' },
                    { icon: 'fas fa-plane', name: 'Booking Engine', sub: 'Package selection & itinerary confirmation' }
                ],
                edgeLabel: 'Event Notification Trigger'
            },
            {
                tier: 'Messaging Layer',
                nodes: [
                    { icon: 'fas fa-envelope', name: 'Automated Email Service', sub: 'Real-time booking & OTP email updates' }
                ]
            }
        ],
        tech: ['Full Stack', 'AI', 'OTP Authentication', 'Automated Email'],
        link: 'https://github.com/BARATHVAJ-M/TripperAI',
        linkLabel: 'View Repository'
    },
    'modal-hirelink': {
        meta: '09 · Dual-Sided Marketplace · Mobile & Backend',
        title: 'HireLink',
        problem: 'Blue-collar workers and local employers lack a fast, location-aware platform to connect and hire for daily jobs reliably.',
        solution: 'Delivers a dual-sided mobile marketplace built with Flutter MVVM and a Clean Architecture Node.js backend using MongoDB geospatial matching ($nearSphere).',
        architecture: [
            {
                tier: 'Mobile Presentation Layer',
                nodes: [
                    { icon: 'fas fa-mobile-screen', name: 'Flutter App (Feature-First MVVM)', sub: 'Dual-sided flows for Workers & Employers' }
                ],
                edgeLabel: 'REST API Requests'
            },
            {
                tier: 'Domain & API Layer',
                nodes: [
                    { icon: 'fab fa-node-js', name: 'Node.js Clean Architecture', sub: 'Domain-driven repositories & job matching logic' }
                ],
                edgeLabel: 'Geospatial Query ($nearSphere)'
            },
            {
                tier: 'Geospatial Data Layer',
                nodes: [
                    { icon: 'fas fa-location-dot', name: 'MongoDB Geospatial Store', sub: 'Instant proximity-based worker-employer matching' }
                ]
            }
        ],
        tech: ['Flutter (Dart)', 'Node.js', 'MongoDB ($nearSphere)', 'Clean Architecture', 'REST API'],
        link: 'https://github.com/BARATHVAJ-M/hirelink_platform-',
        linkLabel: 'View Repository'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 600,
            easing: 'ease-out',
            once: true,
            offset: 60
        });
    }

    initNavigation();
    initBackToTop();
    initModals();
    initSectionBackgrounds();
    initCompanionBot();
});

/* ============== NAVIGATION ============== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 24) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    }, { passive: true });

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || !targetId.startsWith('#')) return;

            e.preventDefault();
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 68,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollPos = window.scrollY + 120;

    let currentSection = '';
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
}

/* ============== BACK TO TOP ============== */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============== PROJECT ARCHITECTURE MODAL ============== */
function initModals() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });

    window.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'project-modal') {
            closeProjectModal();
        }
    });
}

function openModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    const modal = document.getElementById('project-modal');
    if (!data || !modal) return;

    document.getElementById('modal-project-meta').textContent = data.meta;
    document.getElementById('modal-project-title').textContent = data.title;
    document.getElementById('modal-project-problem').textContent = data.problem;
    document.getElementById('modal-project-solution').textContent = data.solution;

    const flowEl = document.getElementById('modal-project-dataflow');
    flowEl.innerHTML = data.architecture
        .map((layer) => {
            const nodesHtml = layer.nodes
                .map(
                    (node) => `
                    <div class="arch-node">
                        <div class="arch-node-head">
                            <i class="${node.icon}"></i>
                            <span>${node.name}</span>
                        </div>
                        <span class="arch-node-sub">${node.sub}</span>
                    </div>`
                )
                .join('');

            const tierHtml = `
                <div class="arch-tier">
                    <span class="arch-tier-label">${layer.tier}</span>
                    <div class="arch-nodes">${nodesHtml}</div>
                </div>`;

            const connectorHtml = layer.edgeLabel
                ? `<div class="arch-connector">
                        <span class="arch-connector-pill">
                            <i class="fas fa-arrow-down"></i> ${layer.edgeLabel}
                        </span>
                   </div>`
                : '';

            return tierHtml + connectorHtml;
        })
        .join('');

    const techEl = document.getElementById('modal-project-tech');
    techEl.innerHTML = data.tech.map(item => `<span class="pill">${item}</span>`).join('');

    const linkEl = document.getElementById('modal-project-link');
    linkEl.href = data.link;
    document.getElementById('modal-project-link-label').textContent = data.linkLabel;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}


/* ============== LEFT-TO-RIGHT SECTION BACKGROUND STREAMS ============== */
function initSectionBackgrounds() {
    const sections = document.querySelectorAll('[data-bg-icons]');
    const speeds = ['slow', '', 'fast'];

    sections.forEach((section) => {
        const raw = section.getAttribute('data-bg-icons');
        if (!raw) return;
        const icons = raw.split(',').map((s) => s.trim()).filter(Boolean);
        if (!icons.length) return;

        const stream = document.createElement('div');
        stream.className = 'bg-stream';
        stream.setAttribute('aria-hidden', 'true');

        for (let r = 0; r < 3; r++) {
            const track = document.createElement('div');
            track.className = `bg-track ${speeds[r]}`.trim();

            const seq = [];
            for (let repeat = 0; repeat < 4; repeat++) {
                icons.forEach((iconClass, idx) => {
                    const rotated = icons[(idx + r) % icons.length];
                    seq.push(`<i class="${rotated}"></i>`);
                });
            }
            // Duplicate half for seamless -50% -> 0% left-to-right loop
            const markup = seq.join('');
            track.innerHTML = markup + markup;
            stream.appendChild(track);
        }

        section.prepend(stream);
    });
}

/* ============== SINGLE LANDING & DESIGN-SHIFTING COMPANION BOT ============== */
function buildCompanionBotSvg() {
    const gears = {
        space: `
            <circle cx="44" cy="11" r="3.5" fill="#1d1d1f"/>
            <line x1="44" y1="14" x2="44" y2="23" stroke="#1d1d1f" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="44" cy="40" r="23" fill="none" stroke="#1d1d1f" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.45"/>
        `,
        thinker: `
            <circle cx="33" cy="18" r="2.6" fill="#1d1d1f"/>
            <circle cx="55" cy="18" r="2.6" fill="#1d1d1f"/>
            <line x1="33" y1="20" x2="36" y2="25" stroke="#1d1d1f" stroke-width="2"/>
            <line x1="55" y1="20" x2="52" y2="25" stroke="#1d1d1f" stroke-width="2"/>
        `,
        code: `
            <rect x="31" y="15" width="26" height="9" rx="4" fill="#1d1d1f"/>
            <circle cx="38" cy="19.5" r="1.4" fill="#ffffff"/>
            <circle cx="44" cy="19.5" r="1.4" fill="#ffffff"/>
            <circle cx="50" cy="19.5" r="1.4" fill="#ffffff"/>
        `,
        builder: `
            <path d="M24 30 C24 17, 64 17, 64 30 Z" fill="#1d1d1f"/>
            <rect x="41" y="14" width="6" height="6" rx="2" fill="#1d1d1f"/>
        `,
        rover: `
            <line x1="31" y1="14" x2="36" y2="25" stroke="#1d1d1f" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="57" y1="14" x2="52" y2="25" stroke="#1d1d1f" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="30.5" cy="13.5" r="2.7" fill="#1d1d1f"/>
            <circle cx="57.5" cy="13.5" r="2.7" fill="#1d1d1f"/>
        `,
        verifier: `
            <path d="M35 18 L44 11 L53 18 L50 25 L38 25 Z" fill="#1d1d1f"/>
            <circle cx="44" cy="18.5" r="2" fill="#ffffff"/>
        `,
        champion: `
            <path d="M31 25 L35 14 L44 20 L53 14 L57 25 Z" fill="#1d1d1f"/>
        `,
        creative: `
            <path d="M19 42 C19 19, 69 19, 69 42" fill="none" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/>
            <rect x="16" y="36" width="5" height="13" rx="2.5" fill="#1d1d1f"/>
            <rect x="67" y="36" width="5" height="13" rx="2.5" fill="#1d1d1f"/>
        `,
        scholar: `
            <polygon points="44,11 65,19 44,26 23,19" fill="#1d1d1f"/>
            <line x1="61" y1="20" x2="61" y2="30" stroke="#1d1d1f" stroke-width="1.8"/>
            <circle cx="61" cy="31" r="1.8" fill="#1d1d1f"/>
        `,
        comms: `
            <path d="M34 15 Q44 8 54 15" fill="none" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round"/>
            <path d="M38 19 Q44 14 50 19" fill="none" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round"/>
            <circle cx="44" cy="22.5" r="2.2" fill="#1d1d1f"/>
        `
    };

    const gearLayers = Object.entries(gears)
        .map(([key, markup]) => `<g class="bot-gear${key === 'space' ? ' is-active' : ''}" data-gear="${key}">${markup}</g>`)
        .join('');

    return `
        <div class="bot-hi-bubble">Hi!</div>
        <div class="companion-bot-body">
            <svg viewBox="0 0 88 88" aria-hidden="true">
                <!-- Backpack Jet Unit (Twin Side Pods + Thruster Nozzles) -->
                <g class="bot-backpack">
                    <rect x="16" y="29" width="56" height="25" rx="9" fill="#2c2c2e"/>
                    <rect x="13" y="31" width="11" height="27" rx="5.5" fill="#1d1d1f"/>
                    <rect x="64" y="31" width="11" height="27" rx="5.5" fill="#1d1d1f"/>
                    <circle cx="18.5" cy="40" r="1.5" fill="#f5f5f7" opacity="0.65"/>
                    <circle cx="69.5" cy="40" r="1.5" fill="#f5f5f7" opacity="0.65"/>
                    <!-- Left & Right Booster Nozzles -->
                    <rect x="15" y="57" width="7" height="5" rx="2" fill="#1d1d1f"/>
                    <rect x="66" y="57" width="7" height="5" rx="2" fill="#1d1d1f"/>
                    <!-- Booster Flames (active during landing & fast travel) -->
                    <g class="bot-boosters">
                        <g class="bot-booster-flame">
                            <polygon points="15.5,62 21.5,62 18.5,82" fill="#1d1d1f"/>
                            <polygon points="17,62 20,62 18.5,74" fill="#f5f5f7"/>
                        </g>
                        <g class="bot-booster-flame">
                            <polygon points="66.5,62 72.5,62 69.5,82" fill="#1d1d1f"/>
                            <polygon points="68,62 71,62 69.5,74" fill="#f5f5f7"/>
                        </g>
                    </g>
                </g>

                <!-- Partially hidden shoulders/torso tucked behind card -->
                <path d="M22 86 C22 61, 66 61, 66 86 Z" fill="#1d1d1f"/>
                <rect x="29" y="64" width="30" height="16" rx="8" fill="#2c2c2e" opacity="0.25"/>

                <!-- Head & Morphing Gear Group -->
                <g class="bot-head-group">
                    ${gearLayers}
                    <rect class="bot-shell" x="22" y="24" width="44" height="36" rx="16" fill="#1d1d1f"/>
                    <rect x="27" y="30" width="34" height="22" rx="10" fill="#f5f5f7"/>
                    <circle cx="37" cy="41" r="5" fill="#ffffff" stroke="#1d1d1f" stroke-width="1"/>
                    <circle class="bot-eye-pupil" cx="37" cy="41" r="2.6" fill="#1d1d1f"/>
                    <circle cx="51" cy="41" r="5" fill="#ffffff" stroke="#1d1d1f" stroke-width="1"/>
                    <circle class="bot-eye-pupil" cx="51" cy="41" r="2.6" fill="#1d1d1f"/>
                </g>

                <!-- Left mini hand resting on card rim -->
                <circle cx="24" cy="60" r="4.5" fill="#1d1d1f" stroke="#ffffff" stroke-width="1.5"/>

                <!-- Right mini hand (waves "Hi!" after booster landing) -->
                <g class="bot-hand-right">
                    <line x1="60" y1="59" x2="65" y2="59" stroke="#1d1d1f" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="65" cy="59" r="4.5" fill="#1d1d1f" stroke="#ffffff" stroke-width="1.5"/>
                </g>
            </svg>
        </div>
    `;
}

function initCompanionBot() {
    const sections = Array.from(document.querySelectorAll('[data-bot]'));
    if (!sections.length) return;

    const botEl = document.createElement('div');
    botEl.id = 'companion-bot';
    botEl.className = 'companion-bot';
    botEl.setAttribute('aria-hidden', 'true');
    botEl.innerHTML = buildCompanionBotSvg();
    document.body.appendChild(botEl);

    const headEl = botEl.querySelector('.bot-head-group');
    const pupils = botEl.querySelectorAll('.bot-eye-pupil');
    const gearEls = botEl.querySelectorAll('.bot-gear');
    const shellEl = botEl.querySelector('.bot-shell');

    const shellShapes = {
        space: 16,
        thinker: 18,
        code: 10,
        builder: 12,
        rover: 14,
        verifier: 16,
        champion: 13,
        creative: 18,
        scholar: 14,
        comms: 17
    };

    let activeSection = sections[0];
    let activeGear = activeSection.getAttribute('data-bot') || 'space';

    function getDockTarget(section) {
        const botSize = botEl.offsetWidth || 86;
        if (section.id === 'home') {
            const portrait = section.querySelector('.profile-img');
            if (portrait) {
                const r = portrait.getBoundingClientRect();
                return {
                    x: r.right - botSize * 0.56,
                    y: r.top - botSize * 0.42,
                    tilt: 14
                };
            }
        }

        const cards = Array.from(section.querySelectorAll('.card'));
        // Pick the topmost visible card inside viewport so bot always peeks behind a visible card
        const visibleCard = cards.find((c) => c.getBoundingClientRect().top >= 78) || cards[0];
        if (visibleCard) {
            const r = visibleCard.getBoundingClientRect();
            const isMid = ['skills', 'achievements'].includes(section.id);
            const rightInset = isMid ? Math.min(r.width * 0.24, 160) : 34;
            return {
                x: Math.min(window.innerWidth - botSize - 12, r.right - botSize - rightInset),
                y: r.top - botSize * 0.62,
                tilt: 0
            };
        }

        return { x: window.innerWidth - botSize - 32, y: 120, tilt: 0 };
    }

    function pickActiveSection() {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            return sections[sections.length - 1];
        }

        const probeY = window.innerHeight * 0.38;
        let chosen = sections[0];

        for (const sec of sections) {
            const r = sec.getBoundingClientRect();
            if (r.top <= probeY && r.bottom >= 100) {
                chosen = sec;
            }
        }
        return chosen;
    }

    function shiftBotDesign(gearKey) {
        if (gearKey === activeGear) return;
        activeGear = gearKey;

        gearEls.forEach((g) => {
            g.classList.toggle('is-active', g.getAttribute('data-gear') === gearKey);
        });

        if (shellEl && shellShapes[gearKey]) {
            shellEl.setAttribute('rx', String(shellShapes[gearKey]));
        }

        botEl.classList.remove('is-morphing');
        void botEl.offsetWidth;
        botEl.classList.add('is-morphing');
    }

    function triggerTouchdown() {
        botEl.classList.remove('is-touchdown');
        void botEl.offsetWidth;
        botEl.classList.add('is-touchdown');
        setTimeout(() => botEl.classList.remove('is-touchdown'), 500);
    }

    function catmullRom(p0, p1, p2, p3, t) {
        const t2 = t * t;
        const t3 = t2 * t;
        return 0.5 * (
            (2 * p1) +
            (-p0 + p2) * t +
            (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
            (-p0 + 3 * p1 - 3 * p2 + p3) * t3
        );
    }

    function evalOrbitPoint(t, target) {
        const botSize = botEl.offsetWidth || 86;
        const portrait = sections[0].querySelector('.profile-img');
        const pr = portrait ? portrait.getBoundingClientRect() : {
            left: window.innerWidth / 2 - 82,
            right: window.innerWidth / 2 + 82,
            top: 136,
            height: 164
        };

        // Waypoints: Off-screen left -> sweep up-left -> arc around right -> hover above pad -> Hero dock
        const pts = [
            { x: -100, y: pr.top + pr.height * 0.48 },
            { x: Math.max(18, pr.left - 64), y: Math.max(70, pr.top - 74) },
            { x: Math.min(window.innerWidth - botSize - 18, pr.right + 48), y: pr.top + pr.height * 0.12 },
            { x: target.x + 8, y: target.y - 44 },
            { x: target.x, y: target.y }
        ];

        const segCount = pts.length - 1;
        const scaled = Math.min(segCount - 0.0001, Math.max(0, t * segCount));
        const idx = Math.floor(scaled);
        const localT = scaled - idx;

        const p0 = pts[Math.max(0, idx - 1)];
        const p1 = pts[idx];
        const p2 = pts[Math.min(segCount, idx + 1)];
        const p3 = pts[Math.min(segCount, idx + 2)];

        return {
            x: catmullRom(p0.x, p1.x, p2.x, p3.x, localT),
            y: catmullRom(p0.y, p1.y, p2.y, p3.y, localT)
        };
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const initial = getDockTarget(activeSection);
    let currentX = reducedMotion ? initial.x : -100;
    let currentY = reducedMotion ? initial.y : initial.y + 80;
    let currentTilt = initial.tilt;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let introState = reducedMotion ? 'docked' : 'orbit';
    let orbitStart = null;
    const ORBIT_DURATION = 1850;

    let sectionFlight = null;
    const SECTION_FLIGHT_MS = 540;

    botEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${currentTilt}deg)`;
    requestAnimationFrame(() => {
        botEl.classList.add('is-ready');
        if (!reducedMotion) {
            botEl.classList.add('is-orbiting', 'is-boosting');
        }
    });

    function tick(now) {
        const nextSection = pickActiveSection();

        // If user scrolls away during intro orbit, cleanly hand off to section flight
        if (introState === 'orbit' && window.scrollY > 120) {
            introState = 'docked';
            botEl.classList.remove('is-orbiting', 'is-boosting');
        }

        if (introState === 'orbit') {
            if (orbitStart === null) orbitStart = now;
            const rawT = Math.min(1, (now - orbitStart) / ORBIT_DURATION);
            // Smooth ease-in-out
            const easedT = rawT < 0.5
                ? 2 * rawT * rawT
                : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

            const target = getDockTarget(sections[0]);
            const pos = evalOrbitPoint(easedT, target);
            const prevX = currentX;
            currentX = pos.x;
            currentY = pos.y;

            const velX = currentX - prevX;
            const desiredTilt = rawT > 0.85
                ? target.tilt
                : Math.max(-22, Math.min(22, velX * 1.6));
            currentTilt += (desiredTilt - currentTilt) * 0.25;

            // Tuck behind Hero portrait right before touchdown
            if (rawT >= 0.84) {
                botEl.classList.remove('is-orbiting');
            }

            if (rawT >= 1) {
                introState = 'wave';
                botEl.classList.remove('is-orbiting', 'is-boosting');
                triggerTouchdown();
                botEl.classList.add('is-waving');
                setTimeout(() => {
                    botEl.classList.remove('is-waving');
                    if (introState === 'wave') introState = 'docked';
                }, 1400);
            }
        } else {
            if (nextSection !== activeSection) {
                activeSection = nextSection;
                shiftBotDesign(activeSection.getAttribute('data-bot') || 'space');
                botEl.classList.remove('is-waving');

                // Launch parabolic backpack-booster flight to new section
                sectionFlight = {
                    startX: currentX,
                    startY: currentY,
                    startTime: now
                };
                botEl.classList.add('is-boosting');
            }

            const target = getDockTarget(activeSection);

            if (sectionFlight) {
                const p = Math.min(1, (now - sectionFlight.startTime) / SECTION_FLIGHT_MS);
                const ease = 1 - Math.pow(1 - p, 3);
                const arcLift = Math.sin(p * Math.PI) * 36;

                const prevX = currentX;
                currentX = sectionFlight.startX + (target.x - sectionFlight.startX) * ease;
                currentY = sectionFlight.startY + (target.y - sectionFlight.startY) * ease - arcLift;

                const velX = currentX - prevX;
                const desiredTilt = target.tilt + Math.max(-14, Math.min(14, velX * 0.55));
                currentTilt += (desiredTilt - currentTilt) * 0.25;

                if (p >= 1) {
                    sectionFlight = null;
                    botEl.classList.remove('is-boosting');
                    triggerTouchdown();
                }
            } else {
                const prevX = currentX;
                currentX += (target.x - currentX) * 0.42;
                currentY += (target.y - currentY) * 0.42;
                const velX = currentX - prevX;
                const desiredTilt = target.tilt + Math.max(-8, Math.min(8, velX * 0.35));
                currentTilt += (desiredTilt - currentTilt) * 0.25;
            }
        }

        botEl.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${currentTilt.toFixed(2)}deg)`;

        // Continuous eye tracking toward cursor
        const botSize = botEl.offsetWidth || 86;
        const centerX = currentX + botSize / 2;
        const centerY = currentY + botSize / 2;
        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        const angle = Math.atan2(dy, dx);
        const distNorm = Math.min(1, Math.hypot(dx, dy) / 260);
        const px = Math.cos(angle) * 2.1 * distNorm;
        const py = Math.sin(angle) * 2.1 * distNorm;

        pupils.forEach((pupil) => {
            pupil.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`;
        });

        if (headEl) {
            const headTilt = Math.max(-7, Math.min(7, (dx / 320) * 7));
            headEl.style.transform = `rotate(${headTilt.toFixed(2)}deg)`;
        }

        requestAnimationFrame(tick);
    }

    window.addEventListener(
        'mousemove',
        (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        },
        { passive: true }
    );

    requestAnimationFrame(tick);
}
