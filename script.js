
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/* =========================================================
   GUSIRI KRISHNA KOWSHIK
   CINEMATIC INTERACTIVE SPACE PORTFOLIO
========================================================= */

const $ = (selector) => document.querySelector(selector);

const canvas = $("#space");
const meteorCanvas = $("#meteor-canvas");
const panel = $("#planet-panel");
const panelContent = $("#panel-content");
const flightOverlay = $("#flight-overlay");
const flightLabel = $("#flight-label");
const homeUI = $(".home-ui");
const heroCopy = $(".hero-copy");
const toast = $(".toast");

if (!canvas) {
    throw new Error("Canvas #space was not found. Check index.html.");
}

/* =========================================================
   PORTFOLIO INFORMATION
========================================================= */

const portfolio = {
    projects: [
        {
            name: "AttendIQ",
            category: "AI • FACE RECOGNITION • EDUCATION",
            description: "An intelligent attendance management system designed to make classroom attendance more efficient.",
            details: "AttendIQ explores face-recognition-based classroom attendance alongside an individual attendance workflow. Teachers can search for a student by name or roll number within their assigned section, select the correct student and confirm attendance.",
            features: [
                "Classroom attendance using face recognition.",
                "Individual attendance marking by authorized teachers.",
                "Student search scoped to the assigned section.",
                "Teacher-reviewed attendance workflow."
            ],
            technologies: ["Python", "AI", "Face Recognition", "Web Development"]
        },
        {
            name: "MINEGUARD",
            category: "IOT • MINING SAFETY",
            description: "A technology-oriented mining safety concept for iron-ore dumper haul roads.",
            details: "MINEGUARD focuses on improving safety awareness around iron-ore dumper haul roads through an IoT-oriented approach. The concept explores how connected technology can support safer mining operations.",
            features: [
                "Mining-road safety focus.",
                "IoT-oriented monitoring concept.",
                "Technology-assisted safety awareness.",
                "Designed around iron-ore dumper haul roads."
            ],
            technologies: ["IoT", "Sensors", "Safety Technology"]
        },
        {
            name: "HydroNest",
            category: "AI • SMART AGRICULTURE",
            description: "An AI-assisted hydroponics project concept.",
            details: "HydroNest explores the use of artificial intelligence and technology to support hydroponic growing systems. It represents an interest in applying emerging technologies to practical agricultural challenges.",
            features: [
                "Hydroponics-focused concept.",
                "AI-assisted approach.",
                "Technology for smart growing environments."
            ],
            technologies: ["Artificial Intelligence", "Smart Agriculture"]
        },
        {
            name: "SafeReturn Smart Classroom",
            category: "ANDROID • FIREBASE",
            description: "A smart classroom-oriented application concept.",
            details: "SafeReturn Smart Classroom explores an Android application supported by Firebase services. It demonstrates an interest in mobile application development and connected digital systems.",
            features: [
                "Android application concept.",
                "Firebase integration.",
                "Smart classroom-oriented workflow."
            ],
            technologies: ["Android", "Firebase", "Mobile Development"]
        },
        {
            name: "Smart Parking Allocation",
            category: "SMART SYSTEMS • AUTOMATION",
            description: "A smart parking allocation project concept.",
            details: "This project explores technology-assisted parking allocation, with the aim of making parking-space organization more convenient and efficient.",
            features: [
                "Smart parking allocation concept.",
                "Organized parking-space management.",
                "Technology-assisted parking workflow."
            ],
            technologies: ["Smart Systems", "Automation"]
        }
    ],

    skills: [
        { name: "Python", group: "Programming" },
        { name: "Java", group: "Programming" },
        { name: "C", group: "Programming" },
        { name: "C++", group: "Programming" },
        { name: "SQL", group: "Database" },
        { name: "HTML", group: "Web Development" },
        { name: "CSS", group: "Web Development" },
        { name: "JavaScript", group: "Web Development" },
        { name: "Data Structures", group: "Computer Science" },
        { name: "Machine Learning", group: "AI & Data Science" },
        { name: "LLM Fundamentals", group: "AI & Data Science" },
        { name: "Problem Solving", group: "Core Skills" },
        { name: "Excel", group: "Tools" },
        { name: "Power BI", group: "Tools" }
    ],

    education: [
        {
            title: "B.Tech — Computer Science and Engineering",
            subtitle: "Data Science",
            detail: "Pragati Engineering College, Surampalem",
            year: "2024 – Present",
            score: "CGPA: 8.9 / 10"
        },
        {
            title: "Intermediate",
            subtitle: "Higher Secondary Education",
            detail: "Academic qualification",
            year: "Completed",
            score: "95.9%"
        },
        {
            title: "Secondary School",
            subtitle: "10th Standard",
            detail: "School education",
            year: "Completed",
            score: "94%"
        }
    ],

    achievements: [
        {
            icon: "🏆",
            title: "E Datum 2K26",
            detail: "First place in Data Vishleshana."
        },
        {
            icon: "💻",
            title: "TCS CodeVita",
            detail: "Two accepted problems."
        },
        {
            icon: "🚀",
            title: "Brainovision Hackathon",
            detail: "Hackathon participation."
        },
        {
            icon: "⚡",
            title: "Hack With Hyderabad 3.0",
            detail: "Hackathon participation."
        },
        {
            icon: "🧠",
            title: "Smart India Hackathon",
            detail: "Hackathon participation."
        },
        {
            icon: "🌐",
            title: "Internal College Hackathons",
            detail: "Participated in college-level innovation events."
        },
        {
            icon: "🌱",
            title: "Greenary Club",
            detail: "Coordinator supporting student activities and sustainability initiatives."
        },
        {
            icon: "🤝",
            title: "Technical Collaboration",
            detail: "Workshops, team projects and knowledge-sharing activities."
        }
    ],

    certifications: [
        {
            title: "Claude Code 101",
            provider: "Anthropic Academy",
            symbol: "✦"
        },
        {
            title: "Claude Code in Action",
            provider: "Anthropic Academy",
            symbol: "✧"
        },
        {
            title: "Introduction to Model Context Protocol (MCP)",
            provider: "Anthropic Academy",
            symbol: "⌘"
        },
        {
            title: "Programming in Java",
            provider: "NPTEL",
            symbol: "☕"
        },
        {
            title: "Introduction to Quantum Computing: Quantum Algorithms and Qiskit",
            provider: "NPTEL",
            symbol: "◈"
        },
        {
            title: "Privacy and Security in Online Social Media",
            provider: "NPTEL",
            symbol: "⬡"
        }
    ]
};

/* =========================================================
   THREE.JS SCENE
========================================================= */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030510);
scene.fog = new THREE.FogExp2(0x030510, 0.0018);

const camera = new THREE.PerspectiveCamera(
    58,
    window.innerWidth / window.innerHeight,
    0.1,
    1500
);

camera.position.set(0, 8, 55);

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

/* =========================================================
   LIGHTING
========================================================= */

scene.add(new THREE.AmbientLight(0x7183bd, 1.05));

const centralLight = new THREE.PointLight(0x8bbcff, 3.5, 180);
centralLight.position.set(0, 5, -8);
scene.add(centralLight);

const blueLight = new THREE.PointLight(0x286cff, 2, 100);
blueLight.position.set(-25, 10, -20);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x9b58ff, 2, 100);
purpleLight.position.set(25, -10, -35);
scene.add(purpleLight);

/* =========================================================
   STAR FIELD
========================================================= */

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
const starColors = [];

const starPalette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0x83dfff),
    new THREE.Color(0x9c8cff),
    new THREE.Color(0xffd9aa)
];

for (let i = 0; i < 6500; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 280,
        (Math.random() - 0.5) * 400
    );

    const color = starPalette[
        Math.floor(Math.random() * starPalette.length)
    ];

    starColors.push(color.r, color.g, color.b);
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
);

starGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(starColors, 3)
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        size: 0.48,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: true
    })
);

scene.add(stars);

/* =========================================================
   GALAXY DUST
========================================================= */

const dustGeometry = new THREE.BufferGeometry();
const dustPositions = [];

for (let i = 0; i < 2200; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 12 + Math.random() * 55;

    dustPositions.push(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 14,
        -20 + Math.sin(angle) * radius
    );
}

dustGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(dustPositions, 3)
);

const galaxyDust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({
        color: 0x728aff,
        size: 0.32,
        transparent: true,
        opacity: 0.4
    })
);

scene.add(galaxyDust);

/* =========================================================
   PROCEDURAL PLANET TEXTURES
========================================================= */

function createPlanetTexture(baseColor, accentColor, type = "bands") {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;

    const ctx = c.getContext("2d");

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, c.width, c.height);

    if (type === "bands") {
        for (let i = 0; i < 90; i++) {
            const y = Math.random() * c.height;
            const h = 2 + Math.random() * 17;

            ctx.globalAlpha = 0.08 + Math.random() * 0.2;
            ctx.fillStyle = Math.random() > 0.5 ? accentColor : "#ffffff";
            ctx.fillRect(0, y, c.width, h);
        }
    } else if (type === "rocky") {
        for (let i = 0; i < 1600; i++) {
            const x = Math.random() * c.width;
            const y = Math.random() * c.height;
            const r = 1 + Math.random() * 15;

            ctx.globalAlpha = 0.04 + Math.random() * 0.16;
            ctx.fillStyle = Math.random() > 0.5 ? accentColor : "#ffffff";
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    } else {
        for (let i = 0; i < 600; i++) {
            const x = Math.random() * c.width;
            const y = Math.random() * c.height;
            const r = 2 + Math.random() * 10;

            ctx.globalAlpha = 0.04 + Math.random() * 0.2;
            ctx.fillStyle = accentColor;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    ctx.globalAlpha = 1;

    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    return texture;
}

/* =========================================================
   PLANET DEFINITIONS
========================================================= */

const planetDefinitions = [
    {
        id: "projects",
        name: "Projects",
        number: "01",
        color: 0x39d9ff,
        base: "#173d70",
        accent: "#68eaff",
        radius: 5.2,
        position: [-23, 2, -13],
        type: "bands",
        description: "Ideas transformed into technology."
    },
    {
        id: "skills",
        name: "Skills",
        number: "02",
        color: 0xffa15d,
        base: "#8a4022",
        accent: "#ffc078",
        radius: 4.6,
        position: [-12, -7, -34],
        type: "rocky",
        description: "The tools and knowledge I continue to develop."
    },
    {
        id: "education",
        name: "Education",
        number: "03",
        color: 0xa987ff,
        base: "#39276f",
        accent: "#b9a1ff",
        radius: 5,
        position: [12, 5, -42],
        type: "bands",
        description: "The journey behind my learning."
    },
    {
        id: "achievements",
        name: "Achievements",
        number: "04",
        color: 0xffd477,
        base: "#78501c",
        accent: "#ffe4a2",
        radius: 4.7,
        position: [27, -3, -17],
        type: "rocky",
        description: "Milestones, teamwork and innovation."
    },
    {
        id: "certifications",
        name: "Certifications",
        number: "05",
        color: 0x72f5c4,
        base: "#175c4c",
        accent: "#a2ffe0",
        radius: 4.4,
        position: [34, 7, -43],
        type: "clouds",
        description: "A collection of continuous learning."
    }
];

const planetObjects = [];
const planetMeshes = [];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const planetGroup = new THREE.Group();
scene.add(planetGroup);

/* =========================================================
   PLANET CREATION
========================================================= */

function createPlanet(definition) {
    const group = new THREE.Group();

    group.position.set(...definition.position);

    const texture = createPlanetTexture(
        definition.base,
        definition.accent,
        definition.type
    );

    const geometry = new THREE.SphereGeometry(
        definition.radius,
        96,
        96
    );

    const material = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.85,
        metalness: 0.08
    });

    const sphere = new THREE.Mesh(geometry, material);
    sphere.userData.planetId = definition.id;
    group.add(sphere);

    /* Atmospheric glow */
    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 1.13, 64, 64),
        new THREE.MeshBasicMaterial({
            color: definition.color,
            transparent: true,
            opacity: 0.105,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    group.add(atmosphere);

    /* Outer halo */
    const halo = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 1.28, 48, 48),
        new THREE.MeshBasicMaterial({
            color: definition.color,
            transparent: true,
            opacity: 0.025,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    group.add(halo);

    /* Orbit ring */
    const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(
            definition.radius * 1.55,
            0.018,
            8,
            150
        ),
        new THREE.MeshBasicMaterial({
            color: definition.color,
            transparent: true,
            opacity: 0.32
        })
    );

    orbit.rotation.x = Math.PI / 2.25;
    orbit.rotation.y = 0.25;
    group.add(orbit);

    /* Small orbiting moon */
    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 0.12, 24, 24),
        new THREE.MeshStandardMaterial({
            color: definition.color,
            emissive: definition.color,
            emissiveIntensity: 0.25,
            roughness: 0.6
        })
    );

    moon.position.set(definition.radius * 1.65, 0, 0);
    group.add(moon);

    /* Planet-specific light */
    const light = new THREE.PointLight(
        definition.color,
        1.1,
        definition.radius * 8
    );

    light.position.set(0, definition.radius * 1.4, 0);
    group.add(light);

    group.userData = {
        definition,
        sphere,
        atmosphere,
        orbit,
        moon,
        initialY: group.position.y
    };

    planetGroup.add(group);

    planetObjects.push(group);
    planetMeshes.push(sphere);
}

planetDefinitions.forEach(createPlanet);

/* =========================================================
   CENTRAL GALACTIC CORE
========================================================= */

const core = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 64, 64),
    new THREE.MeshBasicMaterial({
        color: 0x7a8dff
    })
);

core.position.set(0, 0, -20);
scene.add(core);

const coreGlow = new THREE.Mesh(
    new THREE.SphereGeometry(5, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0x4d55ff,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide
    })
);

coreGlow.position.copy(core.position);
scene.add(coreGlow);

/* =========================================================
   NEBULA CLOUDS
========================================================= */

function createNebulaTexture(color) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;

    const ctx = c.getContext("2d");

    const gradient = ctx.createRadialGradient(
        256, 256, 10,
        256, 256, 250
    );

    gradient.addColorStop(0, color);
    gradient.addColorStop(0.3, color);
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 70; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const radius = 20 + Math.random() * 80;

        const cloud = ctx.createRadialGradient(
            x, y, 1,
            x, y, radius
        );

        cloud.addColorStop(0, color);
        cloud.addColorStop(1, "rgba(0,0,0,0)");

        ctx.globalAlpha = 0.12;
        ctx.fillStyle = cloud;
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    ctx.globalAlpha = 1;

    return new THREE.CanvasTexture(c);
}

function addNebula(position, size, color, opacity) {
    const texture = createNebulaTexture(color);

    const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide
        })
    );

    plane.position.set(...position);
    plane.rotation.z = Math.random() * Math.PI;
    scene.add(plane);
}

addNebula([-38, 18, -65], 65, "#2546ff", 0.22);
addNebula([42, -12, -75], 70, "#813cff", 0.19);
addNebula([0, 24, -100], 80, "#1a8aff", 0.15);
addNebula([-5, -28, -60], 55, "#8a38d9", 0.13);

/* =========================================================
   CAMERA FLIGHT SYSTEM
========================================================= */

let activePlanet = null;
let flight = null;
let returnFlight = false;

const initialCameraPosition = new THREE.Vector3(0, 8, 55);
const initialCameraLookAt = new THREE.Vector3(0, 0, -15);

let currentLookAt = initialCameraLookAt.clone();

function smoothStep(t) {
    return t * t * (3 - 2 * t);
}

function startCameraFlight(definition) {
    if (flight) return;

    const group = planetObjects.find(
        p => p.userData.definition.id === definition.id
    );

    if (!group) return;

    activePlanet = definition;
    returnFlight = false;

    const target = group.position.clone();

    const direction = new THREE.Vector3(0.16, 0.10, 1).normalize();

    const destination = target.clone().add(
        direction.multiplyScalar(definition.radius * 4.1)
    );

    flight = {
        startPosition: camera.position.clone(),
        startLookAt: currentLookAt.clone(),
        endPosition: destination,
        endLookAt: target,
        started: performance.now(),
        duration: 2700,
        returning: false
    };

    flightLabel.textContent = `APPROACHING ${definition.name.toUpperCase()}`;

    flightOverlay.classList.add("active");
    heroCopy?.classList.add("hidden");

    document.querySelectorAll(".planet-nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.planet === definition.id
        );
    });

    showToast("DESTINATION LOCKED");
}

function returnToGalaxy() {
    if (flight || !activePlanet) return;

    returnFlight = true;

    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");

    const destination = initialCameraPosition.clone();

    flight = {
        startPosition: camera.position.clone(),
        startLookAt: currentLookAt.clone(),
        endPosition: destination,
        endLookAt: initialCameraLookAt.clone(),
        started: performance.now(),
        duration: 2100,
        returning: true
    };

    flightLabel.textContent = "RETURNING TO THE GALAXY";
    flightOverlay.classList.add("active");
}

function updateCameraFlight() {
    if (!flight) return;

    const elapsed = performance.now() - flight.started;
    const raw = Math.min(elapsed / flight.duration, 1);
    const t = smoothStep(raw);

    camera.position.lerpVectors(
        flight.startPosition,
        flight.endPosition,
        t
    );

    currentLookAt.lerpVectors(
        flight.startLookAt,
        flight.endLookAt,
        t
    );

    camera.lookAt(currentLookAt);

    if (raw >= 1) {
        const wasReturning = flight.returning;
        flight = null;

        flightOverlay.classList.remove("active");

        if (wasReturning) {
            activePlanet = null;
            returnFlight = false;

            heroCopy?.classList.remove("hidden");

            document.querySelectorAll(".planet-nav button").forEach(button => {
                button.classList.remove("active");
            });

            showToast("WELCOME BACK TO THE GALAXY");
        } else if (activePlanet) {
            showPlanetPanel(activePlanet);
        }
    }
}

/* =========================================================
   CONTENT HELPERS
========================================================= */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function cardDelay(index, start = 380) {
    return `${start + index * 110}ms`;
}

function headerMarkup(definition, title, intro) {
    return `
        <div class="panel-kicker reveal-item" style="--delay:0ms">
            GALACTIC ARCHIVE / ${definition.number}
        </div>

        <h2 class="reveal-item" style="--delay:130ms">
            ${title}
        </h2>

        <p class="panel-intro reveal-item" style="--delay:250ms">
            ${intro}
        </p>
    `;
}

/* =========================================================
   PROJECT GALLERY
========================================================= */

function renderProjects(definition) {
    const cards = portfolio.projects.map((project, index) => `
        <article
            class="project-card reveal-item"
            style="--delay:${cardDelay(index, 380)}"
            data-project="${index}"
            tabindex="0"
            role="button"
            aria-label="View ${escapeHTML(project.name)}"
        >
            <span class="project-number">PROJECT / 0${index + 1}</span>
            <h3>${escapeHTML(project.name)}</h3>
            <p>${escapeHTML(project.description)}</p>
            <span class="project-arrow">↗</span>
        </article>
    `).join("");

    return `
        ${headerMarkup(
            definition,
            'Ideas into <span>Reality.</span>',
            'Explore the technology concepts and projects I have worked on. Select a holographic project card to explore its story.'
        )}

        <div class="project-gallery">
            ${cards}
        </div>

        <p class="panel-intro reveal-item" style="--delay:1000ms;margin-top:22px">
            FIVE PROJECTS · BUILDING THROUGH CURIOSITY AND EXPERIMENTATION
        </p>
    `;
}

function showProjectDetail(index) {
    const project = portfolio.projects[index];
    if (!project) return;

    const tags = project.technologies.map(tag =>
        `<span>${escapeHTML(tag)}</span>`
    ).join("");

    const features = project.features.map(feature =>
        `<li>${escapeHTML(feature)}</li>`
    ).join("");

    panelContent.innerHTML = `
        <div class="detail-view">
            <button class="detail-back" id="detail-back">
                ← BACK TO PROJECTS
            </button>

            <div class="panel-kicker">PROJECT FILE / 0${index + 1}</div>

            <h2>${escapeHTML(project.name)}</h2>

            <p class="panel-intro">
                ${escapeHTML(project.category)}
            </p>

            <div class="content-card">
                <h3>THE CONCEPT</h3>
                <p>${escapeHTML(project.details)}</p>
            </div>

            <div class="detail-section">
                <h3>KEY FEATURES</h3>
                <ul>${features}</ul>
            </div>

            <div class="detail-section">
                <h3>TECHNOLOGY EXPLORATION</h3>
                <div class="detail-tags">${tags}</div>
            </div>
        </div>
    `;

    $("#detail-back").addEventListener("click", () => {
        panelContent.innerHTML = renderProjects(activePlanet);
    });
}

/* =========================================================
   SKILLS CONSTELLATION
========================================================= */

function renderSkills(definition) {
    const groups = {};

    portfolio.skills.forEach(skill => {
        if (!groups[skill.group]) groups[skill.group] = [];
        groups[skill.group].push(skill.name);
    });

    let delay = 360;

    const content = Object.entries(groups).map(([group, skills]) => {
        const skillTags = skills.map((skill, index) => `
            <span
                class="skill-orb"
                style="animation-delay:${delay + index * 65}ms"
            >
                ${escapeHTML(skill)}
            </span>
        `).join("");

        delay += 150;

        return `
            <div class="reveal-item" style="--delay:${delay}ms">
                <div class="panel-kicker">${escapeHTML(group)}</div>
                <div class="skill-grid">${skillTags}</div>
            </div>
        `;
    }).join("");

    return `
        ${headerMarkup(
            definition,
            'My Skill <span>Constellation.</span>',
            'A growing collection of programming languages, technical knowledge and tools that form my learning journey.'
        )}
        ${content}
    `;
}

/* =========================================================
   EDUCATION TIMELINE
========================================================= */

function renderEducation(definition) {
    const items = portfolio.education.map((item, index) => `
        <div class="timeline-item reveal-item" style="--delay:${cardDelay(index, 400)}">
            <div class="panel-kicker">${escapeHTML(item.year)}</div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.subtitle)}</p>
            <p>${escapeHTML(item.detail)}</p>
            <p style="color:#c4adff;margin-top:8px">
                ${escapeHTML(item.score)}
            </p>
        </div>
    `).join("");

    return `
        ${headerMarkup(
            definition,
            'The Journey of <span>Learning.</span>',
            'Every milestone represents a step forward in my academic and technical journey.'
        )}

        <div class="timeline">${items}</div>
    `;
}

/* =========================================================
   ACHIEVEMENT TROPHY CHAMBER
========================================================= */

function renderAchievements(definition) {
    const cards = portfolio.achievements.map((item, index) => `
        <article class="trophy-card reveal-item" style="--delay:${cardDelay(index, 400)}">
            <span class="trophy-icon">${item.icon}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.detail)}</p>
        </article>
    `).join("");

    return `
        ${headerMarkup(
            definition,
            'Moments of <span>Achievement.</span>',
            'Hackathons, recognition, collaboration and experiences that continue to shape my growth.'
        )}

        <div class="trophy-grid">${cards}</div>
    `;
}

/* =========================================================
   CERTIFICATION VAULT
========================================================= */

function renderCertifications(definition) {
    const cards = portfolio.certifications.map((certificate, index) => `
        <article class="certificate-card reveal-item" style="--delay:${cardDelay(index, 400)}">
            <div class="certificate-icon">${certificate.symbol}</div>

            <div>
                <h3>${escapeHTML(certificate.title)}</h3>
                <p>${escapeHTML(certificate.provider)}</p>
            </div>
        </article>
    `).join("");

    return `
        ${headerMarkup(
            definition,
            'The Certificate <span>Vault.</span>',
            'A collection of courses and learning experiences reflecting my interest in software development, AI and emerging technologies.'
        )}

        <div class="certificate-grid">${cards}</div>

        <p class="panel-intro reveal-item" style="--delay:1150ms;margin-top:22px">
            SIX RECORDED COURSE ENTRIES · CONTINUOUS LEARNING
        </p>
    `;
}

/* =========================================================
   PANEL DISPLAY
========================================================= */

function showPlanetPanel(definition) {
    if (!panel || !panelContent) return;

    const renderers = {
        projects: renderProjects,
        skills: renderSkills,
        education: renderEducation,
        achievements: renderAchievements,
        certifications: renderCertifications
    };

    const rendererFunction = renderers[definition.id];

    if (!rendererFunction) return;

    $("#panel-index").textContent =
        `PLANET ${definition.number} / 05`;

    panelContent.innerHTML = rendererFunction(definition);

    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");

    panelContent.scrollTop = 0;
}

/* =========================================================
   NAVIGATION
========================================================= */

document.querySelectorAll(".planet-nav button").forEach(button => {
    button.addEventListener("click", () => {
        const definition = planetDefinitions.find(
            planet => planet.id === button.dataset.planet
        );

        if (definition) startCameraFlight(definition);
    });
});

$("#explore-btn")?.addEventListener("click", () => {
    startCameraFlight(planetDefinitions[0]);
});

$("#close-panel")?.addEventListener("click", returnToGalaxy);

panelContent?.addEventListener("click", event => {
    const card = event.target.closest("[data-project]");
    if (!card) return;

    showProjectDetail(Number(card.dataset.project));
});

panelContent?.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest("[data-project]");
    if (!card) return;

    event.preventDefault();
    showProjectDetail(Number(card.dataset.project));
});

/* =========================================================
   PLANET CLICK RAYCASTING
========================================================= */

let pointerDown = false;
let dragged = false;
let previousMouseX = 0;
let previousMouseY = 0;

canvas.addEventListener("pointerdown", event => {
    pointerDown = true;
    dragged = false;
    previousMouseX = event.clientX;
    previousMouseY = event.clientY;
});

canvas.addEventListener("pointermove", event => {
    const dx = event.clientX - previousMouseX;
    const dy = event.clientY - previousMouseY;

    if (pointerDown && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
        dragged = true;

        if (!activePlanet && !flight) {
            planetGroup.rotation.y += dx * 0.002;
            planetGroup.rotation.x += dy * 0.001;

            planetGroup.rotation.x = THREE.MathUtils.clamp(
                planetGroup.rotation.x,
                -0.28,
                0.28
            );
        }
    }

    previousMouseX = event.clientX;
    previousMouseY = event.clientY;

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

canvas.addEventListener("pointerup", () => {
    pointerDown = false;
});

canvas.addEventListener("pointerleave", () => {
    pointerDown = false;
});

canvas.addEventListener("click", () => {
    if (dragged || activePlanet || flight) return;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(planetMeshes, false);

    if (hits.length) {
        const id = hits[0].object.userData.planetId;

        const definition = planetDefinitions.find(
            planet => planet.id === id
        );

        if (definition) startCameraFlight(definition);
    }
});

/* =========================================================
   SCROLL ZOOM
========================================================= */

let zoomTarget = camera.position.z;

canvas.addEventListener("wheel", event => {
    if (activePlanet || flight) return;

    zoomTarget += event.deltaY * 0.018;
    zoomTarget = THREE.MathUtils.clamp(zoomTarget, 28, 85);
}, { passive: true });

/* =========================================================
   METEOR CURSOR
========================================================= */

const meteorContext = meteorCanvas?.getContext("2d");
let meteorWidth = window.innerWidth;
let meteorHeight = window.innerHeight;

if (meteorCanvas) {
    meteorCanvas.width = meteorWidth * Math.min(window.devicePixelRatio, 2);
    meteorCanvas.height = meteorHeight * Math.min(window.devicePixelRatio, 2);
    meteorCanvas.style.width = `${meteorWidth}px`;
    meteorCanvas.style.height = `${meteorHeight}px`;

    meteorContext.scale(
        Math.min(window.devicePixelRatio, 2),
        Math.min(window.devicePixelRatio, 2)
    );
}

const cursorTrail = [];

window.addEventListener("pointermove", event => {
    cursorTrail.push({
        x: event.clientX,
        y: event.clientY,
        life: 1
    });

    if (cursorTrail.length > 28) cursorTrail.shift();
});

function drawMeteorTrail() {
    if (!meteorContext) return;

    meteorContext.clearRect(0, 0, meteorWidth, meteorHeight);

    for (let i = cursorTrail.length - 1; i >= 0; i--) {
        const point = cursorTrail[i];

        point.life -= 0.035;

        if (point.life <= 0) {
            cursorTrail.splice(i, 1);
            continue;
        }

        const alpha = point.life * 0.7;
        const radius = 1 + point.life * 4;

        meteorContext.beginPath();
        meteorContext.fillStyle = `rgba(103,234,255,${alpha})`;
        meteorContext.shadowBlur = 16;
        meteorContext.shadowColor = "#67eaff";

        meteorContext.arc(
            point.x,
            point.y,
            radius,
            0,
            Math.PI * 2
        );

        meteorContext.fill();
    }

    meteorContext.shadowBlur = 0;

    if (cursorTrail.length > 1) {
        meteorContext.beginPath();

        meteorContext.moveTo(
            cursorTrail[0].x,
            cursorTrail[0].y
        );

        for (let i = 1; i < cursorTrail.length; i++) {
            meteorContext.lineTo(
                cursorTrail[i].x,
                cursorTrail[i].y
            );
        }

        meteorContext.strokeStyle = "rgba(103,234,255,.35)";
        meteorContext.lineWidth = 2;
        meteorContext.shadowBlur = 15;
        meteorContext.shadowColor = "#67eaff";
        meteorContext.stroke();
        meteorContext.shadowBlur = 0;
    }
}

/* =========================================================
   TOAST
========================================================= */

let toastTimer;

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

showToast("DRAG TO ORBIT · SELECT A PLANET TO EXPLORE");

/* =========================================================
   REDUCED MOTION CONTROL
========================================================= */

let reducedMotion = false;

$("#motion-toggle")?.addEventListener("click", () => {
    reducedMotion = !reducedMotion;

    document.body.classList.toggle("reduce-motion", reducedMotion);

    const button = $("#motion-toggle");
    button.setAttribute("aria-pressed", String(reducedMotion));

    const label = button.querySelector(".motion-label");

    if (label) {
        label.textContent = reducedMotion ? "MOTION OFF" : "MOTION ON";
    }

    showToast(reducedMotion ? "REDUCED MOTION ENABLED" : "MOTION ENABLED");
});

/* =========================================================
   RESIZE
========================================================= */

function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    meteorWidth = width;
    meteorHeight = height;

    if (meteorCanvas && meteorContext) {
        const dpr = Math.min(window.devicePixelRatio, 2);

        meteorCanvas.width = width * dpr;
        meteorCanvas.height = height * dpr;
        meteorCanvas.style.width = `${width}px`;
        meteorCanvas.style.height = `${height}px`;

        meteorContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
}

window.addEventListener("resize", resize);

/* =========================================================
   ANIMATION LOOP
========================================================= */

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    /* Rotate the planets */
    planetObjects.forEach((group, index) => {
        const data = group.userData;

        data.sphere.rotation.y += reducedMotion ? 0.00015 : 0.0015;

        data.orbit.rotation.z += reducedMotion ? 0.0001 : 0.001;

        data.moon.position.x = Math.cos(elapsed * 0.7 + index) *
            data.definition.radius * 1.65;

        data.moon.position.z = Math.sin(elapsed * 0.7 + index) *
            data.definition.radius * 1.65;

        group.position.y =
            data.initialY +
            Math.sin(elapsed * 0.45 + index * 1.5) *
            (reducedMotion ? 0.04 : 0.22);
    });

    /* Galactic movement */
    stars.rotation.y += reducedMotion ? 0.000015 : 0.00008;
    galaxyDust.rotation.y += reducedMotion ? 0.00002 : 0.00012;

    core.rotation.y += reducedMotion ? 0.0002 : 0.001;

    const pulse = 1 + Math.sin(elapsed * 1.5) * 0.035;
    coreGlow.scale.setScalar(pulse);

    /* Smooth zoom */
    if (!activePlanet && !flight) {
        camera.position.z += (zoomTarget - camera.position.z) * 0.045;
    }

    /* Camera flight */
    updateCameraFlight();

    /* Camera drift */
    if (!flight && !activePlanet && !reducedMotion) {
        camera.position.y += Math.sin(elapsed * 0.25) * 0.001;
    }

    drawMeteorTrail();

    renderer.render(scene, camera);
}

animate();

/* =========================================================
   INITIAL STATE
========================================================= */

camera.lookAt(initialCameraLookAt);
currentLookAt.copy(initialCameraLookAt);

console.log("Gusiri Krishna Kowshik — Space Portfolio loaded.");
console.log("Five planets initialized.");
console.log("Six certification entries loaded.");
