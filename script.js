
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/* =========================================================
   GUSIRI KRISHNA KOWSHIK
   CINEMATIC 3D SPACE PORTFOLIO
   360 DEGREE GALAXY EXPLORATION EDITION
========================================================= */

const $ = selector => document.querySelector(selector);

const canvas = $("#space");
const meteorCanvas = $("#meteor-canvas");
const panel = $("#planet-panel");
const panelContent = $("#panel-content");
const flightOverlay = $("#flight-overlay");
const flightLabel = $("#flight-label");
const heroCopy = $(".hero-copy");
const toast = $(".toast");

if (!canvas) {
    throw new Error("Canvas #space not found. Check index.html.");
}

/* =========================================================
   PORTFOLIO DATA
========================================================= */

const portfolio = {
    projects: [
        {
            name: "AttendIQ",
            category: "AI • FACE RECOGNITION • EDUCATION",
            description: "An intelligent attendance management system.",
            details: "AttendIQ explores face-recognition-based classroom attendance alongside individual attendance. Authorized teachers can search for a student by name or roll number within their assigned section, select the correct student and confirm attendance.",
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
            description: "A mining safety concept for iron-ore dumper haul roads.",
            details: "MINEGUARD explores an IoT-oriented approach to improving safety awareness around iron-ore dumper haul roads.",
            features: [
                "Mining-road safety focus.",
                "IoT-oriented monitoring concept.",
                "Technology-assisted safety awareness."
            ],
            technologies: ["IoT", "Sensors", "Safety Technology"]
        },
        {
            name: "HydroNest",
            category: "AI • SMART AGRICULTURE",
            description: "An AI-assisted hydroponics project concept.",
            details: "HydroNest explores artificial intelligence and technology to support hydroponic growing systems.",
            features: [
                "Hydroponics-focused concept.",
                "AI-assisted approach.",
                "Smart growing environments."
            ],
            technologies: ["Artificial Intelligence", "Smart Agriculture"]
        },
        {
            name: "SafeReturn Smart Classroom",
            category: "ANDROID • FIREBASE",
            description: "A smart classroom-oriented application concept.",
            details: "SafeReturn Smart Classroom explores an Android application supported by Firebase services.",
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
            description: "A technology-assisted parking allocation concept.",
            details: "This project explores smart parking allocation to make parking-space organization more convenient and efficient.",
            features: [
                "Smart parking allocation.",
                "Organized parking-space management.",
                "Technology-assisted workflow."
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
        { icon: "🏆", title: "E Datum 2K26", detail: "First place in Data Vishleshana." },
        { icon: "💻", title: "TCS CodeVita", detail: "Two accepted problems." },
        { icon: "🚀", title: "Brainovision Hackathon", detail: "Hackathon participation." },
        { icon: "⚡", title: "Hack With Hyderabad 3.0", detail: "Hackathon participation." },
        { icon: "🧠", title: "Smart India Hackathon", detail: "Hackathon participation." },
        { icon: "🌐", title: "Internal College Hackathons", detail: "College-level innovation events." },
        { icon: "🌱", title: "Greenary Club", detail: "Coordinator supporting student activities and sustainability." },
        { icon: "🤝", title: "Technical Collaboration", detail: "Workshops, team projects and knowledge-sharing activities." }
    ],

    certifications: [
        { title: "Claude Code 101", provider: "Anthropic Academy", symbol: "✦" },
        { title: "Claude Code in Action", provider: "Anthropic Academy", symbol: "✧" },
        { title: "Introduction to Model Context Protocol (MCP)", provider: "Anthropic Academy", symbol: "⌘" },
        { title: "Programming in Java", provider: "NPTEL", symbol: "☕" },
        { title: "Introduction to Quantum Computing: Quantum Algorithms and Qiskit", provider: "NPTEL", symbol: "◈" },
        { title: "Privacy and Security in Online Social Media", provider: "NPTEL", symbol: "⬡" }
    ]
};

/* =========================================================
   THREE.JS INITIALIZATION
========================================================= */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030510);
scene.fog = new THREE.FogExp2(0x030510, 0.0018);

const camera = new THREE.PerspectiveCamera(
    58,
    window.innerWidth / window.innerHeight,
    0.1,
    100000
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

for (let i = 0; i < 8500; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 1200,
        (Math.random() - 0.5) * 650,
        (Math.random() - 0.5) * 1200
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
   DISTANT STAR LAYERS
========================================================= */

const distantLayers = [];

function createDistantLayer(count, spread, size, color, opacity) {
    const geometry = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < count; i++) {
        positions.push(
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread,
            (Math.random() - 0.5) * spread
        );
    }

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    const points = new THREE.Points(
        geometry,
        new THREE.PointsMaterial({
            color,
            size,
            transparent: true,
            opacity,
            sizeAttenuation: true
        })
    );

    scene.add(points);
    distantLayers.push(points);
}

createDistantLayer(1800, 1800, 0.65, 0x9abaff, 0.75);
createDistantLayer(2200, 3500, 0.8, 0x7777ff, 0.55);
createDistantLayer(2600, 6500, 1, 0x8dbaff, 0.4);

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
    } else {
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
        type: "bands"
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
        type: "rocky"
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
        type: "bands"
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
        type: "rocky"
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
        type: "rocky"
    }
];

const planetObjects = [];
const planetMeshes = [];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const planetGroup = new THREE.Group();
scene.add(planetGroup);

/* =========================================================
   CREATE PLANETS
========================================================= */

function createPlanet(definition) {
    const group = new THREE.Group();
    group.position.set(...definition.position);

    const texture = createPlanetTexture(
        definition.base,
        definition.accent,
        definition.type
    );

    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius, 96, 96),
        new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.85,
            metalness: 0.08
        })
    );

    sphere.userData.planetId = definition.id;
    group.add(sphere);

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
    group.add(orbit);

    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 0.12, 24, 24),
        new THREE.MeshStandardMaterial({
            color: definition.color,
            emissive: definition.color,
            emissiveIntensity: 0.25
        })
    );

    group.add(moon);

    group.userData = {
        definition,
        sphere,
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
    new THREE.MeshBasicMaterial({ color: 0x7a8dff })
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
   NEBULA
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

    return new THREE.CanvasTexture(c);
}

function addNebula(position, size, color, opacity) {
    const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(size, size),
        new THREE.MeshBasicMaterial({
            map: createNebulaTexture(color),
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
   360 DEGREE CAMERA ORBIT + CONTINUOUS ZOOM
========================================================= */

let activePlanet = null;
let flight = null;

const initialLookAt = new THREE.Vector3(0, 0, -15);
const currentLookAt = initialLookAt.clone();

const initialOffset = camera.position.clone().sub(initialLookAt);
const initialSpherical = new THREE.Spherical().setFromVector3(initialOffset);

let orbitTheta = initialSpherical.theta;
let orbitPhi = initialSpherical.phi;

let targetTheta = orbitTheta;
let targetPhi = orbitPhi;

let zoomDistance = initialSpherical.radius;
let zoomTarget = zoomDistance;

const MIN_ZOOM_DISTANCE = 0.8;
const ZOOM_SENSITIVITY = 0.0015;
const ORBIT_SENSITIVITY = 0.005;

/* =========================================================
   FREE CAMERA MOVEMENT
========================================================= */

function updateFreeZoom() {
    if (activePlanet || flight) return;

    zoomDistance += (zoomTarget - zoomDistance) * 0.075;

    orbitTheta += (targetTheta - orbitTheta) * 0.12;
    orbitPhi += (targetPhi - orbitPhi) * 0.12;

    const offset = new THREE.Vector3().setFromSphericalCoords(
        zoomDistance,
        orbitPhi,
        orbitTheta
    );

    camera.position.copy(currentLookAt).add(offset);
    camera.lookAt(currentLookAt);
}

/* =========================================================
   INFINITE-FEELING EXPONENTIAL ZOOM
========================================================= */

canvas.addEventListener("wheel", event => {
    if (activePlanet || flight) return;

    event.preventDefault();

    const zoomFactor = Math.exp(
        event.deltaY * ZOOM_SENSITIVITY
    );

    zoomTarget *= zoomFactor;

    zoomTarget = Math.max(
        MIN_ZOOM_DISTANCE,
        zoomTarget
    );

}, { passive: false });

/* =========================================================
   CAMERA FLIGHT
========================================================= */

function smoothStep(t) {
    return t * t * (3 - 2 * t);
}

function startCameraFlight(definition) {
    if (flight || activePlanet) return;

    const group = planetObjects.find(
        p => p.userData.definition.id === definition.id
    );

    if (!group) return;

    activePlanet = definition;

    const target = new THREE.Vector3();
    group.getWorldPosition(target);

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

    flightLabel.textContent =
        `APPROACHING ${definition.name.toUpperCase()}`;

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

    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");

    flight = {
        startPosition: camera.position.clone(),
        startLookAt: currentLookAt.clone(),
        endPosition: new THREE.Vector3(0, 8, 55),
        endLookAt: initialLookAt.clone(),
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

            currentLookAt.copy(initialLookAt);

            const returnOffset = camera.position.clone().sub(initialLookAt);

            const returnSpherical = new THREE.Spherical()
                .setFromVector3(returnOffset);

            orbitTheta = returnSpherical.theta;
            orbitPhi = returnSpherical.phi;

            targetTheta = orbitTheta;
            targetPhi = orbitPhi;

            zoomDistance = returnSpherical.radius;
            zoomTarget = zoomDistance;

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
   HTML HELPERS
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
            'Explore the projects and technology concepts I have worked on. Select a holographic project card to discover more.'
        )}

        <div class="project-gallery">${cards}</div>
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
                <h3>TECHNOLOGIES</h3>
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
        const skillTags = skills.map(skill => `
            <span class="skill-orb">${escapeHTML(skill)}</span>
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
            'Programming languages, technical knowledge and tools that form my learning journey.'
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
   ACHIEVEMENT CHAMBER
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
   CERTIFICATE VAULT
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
            'A collection of learning experiences reflecting my interest in software development, AI and emerging technologies.'
        )}

        <div class="certificate-grid">${cards}</div>

        <p class="panel-intro reveal-item" style="--delay:1150ms;margin-top:22px">
            SIX RECORDED COURSE ENTRIES · CONTINUOUS LEARNING
        </p>
    `;
}

/* =========================================================
   SHOW PLANET PANEL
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
   NAVIGATION BUTTONS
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

/* Project card interaction */

panelContent?.addEventListener("click", event => {
    const card = event.target.closest("[data-project]");
    if (card) showProjectDetail(Number(card.dataset.project));
});

panelContent?.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;

    const card = event.target.closest("[data-project]");
    if (!card) return;

    event.preventDefault();
    showProjectDetail(Number(card.dataset.project));
});

/* =========================================================
   TRUE 360 DEGREE CAMERA ORBIT
========================================================= */

let pointerDown = false;
let dragged = false;

let previousMouseX = 0;
let previousMouseY = 0;

let pointerStartX = 0;
let pointerStartY = 0;

canvas.style.touchAction = "none";

canvas.addEventListener("pointerdown", event => {
    if (activePlanet || flight) return;

    pointerDown = true;
    dragged = false;

    previousMouseX = event.clientX;
    previousMouseY = event.clientY;

    pointerStartX = event.clientX;
    pointerStartY = event.clientY;

    if (canvas.setPointerCapture) {
        canvas.setPointerCapture(event.pointerId);
    }
});

canvas.addEventListener("pointermove", event => {
    const dx = event.clientX - previousMouseX;
    const dy = event.clientY - previousMouseY;

    if (pointerDown && !activePlanet && !flight) {
        const totalMovement = Math.hypot(
            event.clientX - pointerStartX,
            event.clientY - pointerStartY
        );

        if (totalMovement > 5) {
            dragged = true;

            // Unlimited horizontal rotation
            targetTheta -= dx * ORBIT_SENSITIVITY;

            // Vertical camera orbit
            targetPhi += dy * ORBIT_SENSITIVITY;

            // Prevent camera flipping at the poles
            targetPhi = THREE.MathUtils.clamp(
                targetPhi,
                0.02,
                Math.PI - 0.02
            );
        }
    }

    previousMouseX = event.clientX;
    previousMouseY = event.clientY;

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

function stopOrbitPointer(event) {
    pointerDown = false;

    if (
        event &&
        canvas.hasPointerCapture &&
        canvas.hasPointerCapture(event.pointerId)
    ) {
        canvas.releasePointerCapture(event.pointerId);
    }
}

canvas.addEventListener("pointerup", stopOrbitPointer);
canvas.addEventListener("pointercancel", stopOrbitPointer);

canvas.addEventListener("lostpointercapture", () => {
    pointerDown = false;
});

canvas.addEventListener("click", event => {
    if (dragged || activePlanet || flight) return;

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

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
   METEOR CURSOR
========================================================= */

const meteorContext = meteorCanvas?.getContext("2d");

let meteorWidth = window.innerWidth;
let meteorHeight = window.innerHeight;

const cursorTrail = [];

function resizeMeteorCanvas() {
    if (!meteorCanvas || !meteorContext) return;

    const dpr = Math.min(window.devicePixelRatio, 2);

    meteorWidth = window.innerWidth;
    meteorHeight = window.innerHeight;

    meteorCanvas.width = meteorWidth * dpr;
    meteorCanvas.height = meteorHeight * dpr;

    meteorCanvas.style.width = `${meteorWidth}px`;
    meteorCanvas.style.height = `${meteorHeight}px`;

    meteorContext.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeMeteorCanvas();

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
        meteorContext.moveTo(cursorTrail[0].x, cursorTrail[0].y);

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

showToast("DRAG TO ORBIT · SCROLL TO EXPLORE SPACE");

/* =========================================================
   MOTION TOGGLE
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

    showToast(
        reducedMotion ? "REDUCED MOTION ENABLED" : "MOTION ENABLED"
    );
});

/* =========================================================
   RESIZE
========================================================= */

function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    resizeMeteorCanvas();
}

window.addEventListener("resize", resize);

/* =========================================================
   ANIMATION LOOP
========================================================= */

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    planetObjects.forEach((group, index) => {
        const data = group.userData;

        data.sphere.rotation.y += reducedMotion ? 0.00015 : 0.0015;
        data.orbit.rotation.z += reducedMotion ? 0.0001 : 0.001;

        data.moon.position.set(
            Math.cos(elapsed * 0.7 + index) * data.definition.radius * 1.65,
            0,
            Math.sin(elapsed * 0.7 + index) * data.definition.radius * 1.65
        );

        group.position.y =
            data.initialY +
            Math.sin(elapsed * 0.45 + index * 1.5) *
            (reducedMotion ? 0.04 : 0.22);
    });

    stars.rotation.y += reducedMotion ? 0.000015 : 0.00008;
    galaxyDust.rotation.y += reducedMotion ? 0.00002 : 0.00012;

    distantLayers.forEach((layer, index) => {
        layer.rotation.y += (index + 1) * 0.000006;
    });

    core.rotation.y += reducedMotion ? 0.0002 : 0.001;

    const pulse = 1 + Math.sin(elapsed * 1.5) * 0.035;
    coreGlow.scale.setScalar(pulse);

    updateFreeZoom();
    updateCameraFlight();
    drawMeteorTrail();

    renderer.render(scene, camera);
}

/* =========================================================
   START
========================================================= */

camera.lookAt(initialLookAt);
currentLookAt.copy(initialLookAt);

animate();

console.log("Space portfolio initialized.");
console.log("Five planets loaded.");
console.log("Six certification entries loaded.");
console.log("360-degree camera orbit enabled.");
console.log("Continuous exponential zoom enabled.");
