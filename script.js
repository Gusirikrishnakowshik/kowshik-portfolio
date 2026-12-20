import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { EffectComposer } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/UnrealBloomPass.js";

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

const connectionDefinition = {
    id: "connect",
    name: "Connect With Me",
    number: "06",
    radius: 2.8
};

const socialProfiles = [
    {
        name: "GitHub",
        subtitle: "Explore my projects and code",
        icon: "⌘",
        color: "#ffffff",
        url: "https://github.com/Gusirikrishnakowshik"
    },
    {
        name: "LinkedIn",
        subtitle: "Let's connect professionally",
        icon: "in",
        color: "#60a5fa",
        url: "https://www.linkedin.com/in/gusiri-krishna-kowshik-a5a714374/"
    },
    {
        name: "LeetCode",
        subtitle: "My coding and problem-solving journey",
        icon: "</>",
        color: "#fbbf24",
        url: "https://leetcode.com/u/GusiriKrishnaKowshik_2006/"
    },
    {
        name: "HackerRank",
        subtitle: "Explore my programming profile",
        icon: "H",
        color: "#4ade80",
        url: "https://www.hackerrank.com/profile/24A31A44H7_"
    }
];

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02030b);
scene.fog = new THREE.FogExp2(0x030510, 0.00085);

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

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.65,
    0.65,
    0.22
);

composer.addPass(bloomPass);

scene.add(new THREE.HemisphereLight(0x9dbdff, 0x171326, 0.72));
scene.add(new THREE.AmbientLight(0x7183bd, 0.32));

const sunlight = new THREE.DirectionalLight(0xffe6c4, 2.2);
sunlight.position.set(-75, 42, 65);
scene.add(sunlight);

const centralLight = new THREE.PointLight(0x9bcaff, 5, 220);
centralLight.position.set(0, 5, -8);
scene.add(centralLight);

const blueLight = new THREE.PointLight(0x286cff, 2.8, 150);
blueLight.position.set(-30, 12, -25);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x9b58ff, 2.5, 150);
purpleLight.position.set(30, -12, -40);
scene.add(purpleLight);

const warmLight = new THREE.PointLight(0xffc68c, 1.4, 100);
warmLight.position.set(0, -15, -35);
scene.add(warmLight);

function hashNoise(x, y) {
    const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return value - Math.floor(value);
}

function smoothNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const a = hashNoise(ix, iy);
    const b = hashNoise(ix + 1, iy);
    const c = hashNoise(ix, iy + 1);
    const d = hashNoise(ix + 1, iy + 1);

    return THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(a, b, sx),
        THREE.MathUtils.lerp(c, d, sx),
        sy
    );
}

function fbm(x, y) {
    let value = 0;
    let amplitude = 0.5;
    let frequency = 1;

    for (let i = 0; i < 5; i++) {
        value += smoothNoise(x * frequency, y * frequency) * amplitude;
        frequency *= 2;
        amplitude *= 0.5;
    }

    return value;
}// ==========================================
// PROCEDURAL PLANET TEXTURE GENERATION
// ==========================================

function createSurfaceMaps(definition) {
    const size = 1024;
    const canvasTexture = document.createElement("canvas");
    canvasTexture.width = size;
    canvasTexture.height = size;

    const context = canvasTexture.getContext("2d");
    const imageData = context.createImageData(size, size);
    const pixels = imageData.data;

    const baseColor = new THREE.Color(definition.color);
    const secondaryColor = new THREE.Color(
        definition.secondaryColor || definition.color
    );

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const u = x / size;
            const v = y / size;

            const broad = fbm(u * 9, v * 9);
            const medium = fbm(u * 24, v * 24);
            const fine = fbm(u * 65, v * 65);

            let noise = broad * 0.55 + medium * 0.3 + fine * 0.15;

            if (definition.style === "bands") {
                const band = Math.sin(v * 85 + broad * 9) * 0.5 + 0.5;
                noise = band * 0.55 + noise * 0.45;
            }

            const color = baseColor.clone().lerp(
                secondaryColor,
                THREE.MathUtils.clamp(noise, 0, 1) * 0.8
            );

            const index = (y * size + x) * 4;
            pixels[index] = Math.round(color.r * 255);
            pixels[index + 1] = Math.round(color.g * 255);
            pixels[index + 2] = Math.round(color.b * 255);
            pixels[index + 3] = 255;
        }
    }

    context.putImageData(imageData, 0, 0);

    const colorTexture = new THREE.CanvasTexture(canvasTexture);
    colorTexture.colorSpace = THREE.SRGBColorSpace;
    colorTexture.wrapS = THREE.RepeatWrapping;
    colorTexture.wrapT = THREE.ClampToEdgeWrapping;
    colorTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = size;
    bumpCanvas.height = size;

    const bumpContext = bumpCanvas.getContext("2d");
    const bumpData = bumpContext.createImageData(size, size);

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const value = fbm(x / 45, y / 45);
            const shade = Math.round(value * 255);
            const index = (y * size + x) * 4;

            bumpData.data[index] = shade;
            bumpData.data[index + 1] = shade;
            bumpData.data[index + 2] = shade;
            bumpData.data[index + 3] = 255;
        }
    }

    bumpContext.putImageData(bumpData, 0, 0);

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    bumpTexture.wrapS = THREE.RepeatWrapping;
    bumpTexture.wrapT = THREE.ClampToEdgeWrapping;

    return { colorTexture, bumpTexture };
}

// ==========================================
// PLANET DEFINITIONS
// ==========================================

const planetDefinitions = [
    {
        id: "projects",
        name: "Projects",
        number: "01",
        subtitle: "Things I build",
        radius: 5.2,
        position: [-23, 2, -13],
        color: "#245fbd",
        secondaryColor: "#8bbce9",
        style: "bands",
        atmosphere: "#65baff",
        rotationSpeed: 0.0018
    },
    {
        id: "skills",
        name: "Skills",
        number: "02",
        subtitle: "My technical universe",
        radius: 4.6,
        position: [-12, -7, -34],
        color: "#b75c2e",
        secondaryColor: "#e5a65d",
        style: "rocky",
        atmosphere: "#ff9d5c",
        rotationSpeed: 0.0012
    },
    {
        id: "education",
        name: "Education",
        number: "03",
        subtitle: "My learning journey",
        radius: 5,
        position: [12, 5, -42],
        color: "#6540a8",
        secondaryColor: "#bd91e8",
        style: "bands",
        atmosphere: "#b58aff",
        rotationSpeed: 0.0015
    },
    {
        id: "achievements",
        name: "Achievements",
        number: "04",
        subtitle: "Milestones and recognition",
        radius: 4.7,
        position: [27, -3, -17],
        color: "#b58a36",
        secondaryColor: "#f0d18a",
        style: "rocky",
        atmosphere: "#ffd27b",
        rotationSpeed: 0.001
    },
    {
        id: "certifications",
        name: "Certifications",
        number: "05",
        subtitle: "Learning beyond classrooms",
        radius: 4.4,
        position: [34, 7, -43],
        color: "#286b50",
        secondaryColor: "#8bc9a4",
        style: "rocky",
        atmosphere: "#75e0ad",
        rotationSpeed: 0.0014
    }
];

// ==========================================
// PLANET CREATION
// ==========================================

const planets = [];
const planetMeshes = [];

function createPlanet(definition) {
    const group = new THREE.Group();

    group.position.set(...definition.position);
    group.userData.definition = definition;

    const geometry = new THREE.SphereGeometry(
        definition.radius,
        96,
        96
    );

    const maps = createSurfaceMaps(definition);

    const material = new THREE.MeshStandardMaterial({
        map: maps.colorTexture,
        bumpMap: maps.bumpTexture,
        bumpScale: definition.style === "rocky" ? 0.12 : 0.045,
        roughness: definition.style === "rocky" ? 0.94 : 0.82,
        metalness: 0.015
    });

    const planet = new THREE.Mesh(geometry, material);
    planet.rotation.z = 0.12;
    planet.userData.planetDefinition = definition;

    group.add(planet);
    planetMeshes.push(planet);

    // Atmospheric glow
    const atmosphereGeometry = new THREE.SphereGeometry(
        definition.radius * 1.075,
        64,
        64
    );

    const atmosphereMaterial = new THREE.MeshBasicMaterial({
        color: definition.atmosphere,
        transparent: true,
        opacity: 0.075,
        side: THREE.BackSide,
        depthWrite: false
    });

    const atmosphere = new THREE.Mesh(
        atmosphereGeometry,
        atmosphereMaterial
    );

    group.add(atmosphere);

    // Soft outer halo
    const haloMaterial = new THREE.MeshBasicMaterial({
        color: definition.atmosphere,
        transparent: true,
        opacity: 0.022,
        side: THREE.BackSide,
        depthWrite: false
    });

    const halo = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 1.16, 48, 48),
        haloMaterial
    );

    group.add(halo);

    // Small orbiting moon
    const moonOrbit = new THREE.Group();
    group.add(moonOrbit);

    const moonRadius = definition.radius * 0.105;

    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(moonRadius, 24, 24),
        new THREE.MeshStandardMaterial({
            color: 0xb9c2d5,
            roughness: 1,
            metalness: 0
        })
    );

    moon.position.set(
        definition.radius * 1.55,
        definition.radius * 0.18,
        0
    );

    moonOrbit.add(moon);

    const planetData = {
        definition,
        group,
        mesh: planet,
        atmosphere,
        moonOrbit,
        moon
    };

    planets.push(planetData);
    scene.add(group);

    return planetData;
}

planetDefinitions.forEach(createPlanet);

// ==========================================
// CENTRAL CONNECTION CORE
// ==========================================

const connectionGroup = new THREE.Group();
connectionGroup.position.set(0, 0, -8);

const connectionSphere = new THREE.Mesh(
    new THREE.SphereGeometry(connectionDefinition.radius, 64, 64),
    new THREE.MeshStandardMaterial({
        color: 0x8ba9d8,
        emissive: 0x142d68,
        emissiveIntensity: 0.45,
        roughness: 0.32,
        metalness: 0.55
    })
);

connectionGroup.add(connectionSphere);

const connectionGlow = new THREE.Mesh(
    new THREE.SphereGeometry(connectionDefinition.radius * 1.2, 48, 48),
    new THREE.MeshBasicMaterial({
        color: 0x78aaff,
        transparent: true,
        opacity: 0.07,
        side: THREE.BackSide,
        depthWrite: false
    })
);

connectionGroup.add(connectionGlow);
scene.add(connectionGroup);
// ==========================================
// REALISTIC SPIRAL GALAXY
// ==========================================

const galaxyDust = new THREE.Group();
scene.add(galaxyDust);

const galaxyStarCount = 14000;
const galaxyPositions = new Float32Array(galaxyStarCount * 3);
const galaxyColors = new Float32Array(galaxyStarCount * 3);
const galaxySizes = new Float32Array(galaxyStarCount);

const galaxyColorOptions = [
    new THREE.Color("#fff0d1"),
    new THREE.Color("#ffd19a"),
    new THREE.Color("#a8caff"),
    new THREE.Color("#b99aff"),
    new THREE.Color("#ffffff")
];

for (let i = 0; i < galaxyStarCount; i++) {
    const radius = Math.random() * 85;
    const arm = Math.floor(Math.random() * 4);
    const angle =
        arm * (Math.PI * 2 / 4) +
        radius * 0.115 +
        (Math.random() - 0.5) * 0.7;

    const spread = Math.pow(Math.random(), 1.5) * 7;

    galaxyPositions[i * 3] =
        Math.cos(angle) * radius +
        (Math.random() - 0.5) * spread;

    galaxyPositions[i * 3 + 1] =
        (Math.random() - 0.5) *
        (2 + radius * 0.055);

    galaxyPositions[i * 3 + 2] =
        Math.sin(angle) * radius +
        (Math.random() - 0.5) * spread;

    const color = galaxyColorOptions[
        Math.floor(Math.random() * galaxyColorOptions.length)
    ];

    galaxyColors[i * 3] = color.r;
    galaxyColors[i * 3 + 1] = color.g;
    galaxyColors[i * 3 + 2] = color.b;

    galaxySizes[i] = Math.random();
}

const galaxyGeometry = new THREE.BufferGeometry();

galaxyGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(galaxyPositions, 3)
);

galaxyGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(galaxyColors, 3)
);

galaxyGeometry.setAttribute(
    "size",
    new THREE.BufferAttribute(galaxySizes, 1)
);

const galaxyMaterial = new THREE.PointsMaterial({
    size: 0.19,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
});

const galaxyStars = new THREE.Points(
    galaxyGeometry,
    galaxyMaterial
);

galaxyDust.add(galaxyStars);

// ==========================================
// FINE GALACTIC DUST
// ==========================================

const dustCount = 10000;
const dustPositions = new Float32Array(dustCount * 3);
const dustColors = new Float32Array(dustCount * 3);

for (let i = 0; i < dustCount; i++) {
    const radius = Math.random() * 95;
    const angle =
        radius * 0.115 +
        Math.random() * Math.PI * 2;

    const spread = Math.random() * 9;

    dustPositions[i * 3] =
        Math.cos(angle) * radius +
        (Math.random() - 0.5) * spread;

    dustPositions[i * 3 + 1] =
        (Math.random() - 0.5) * 5;

    dustPositions[i * 3 + 2] =
        Math.sin(angle) * radius +
        (Math.random() - 0.5) * spread;

    const warmth = Math.max(0, 1 - radius / 95);

    dustColors[i * 3] = 0.35 + warmth * 0.45;
    dustColors[i * 3 + 1] = 0.28 + warmth * 0.2;
    dustColors[i * 3 + 2] = 0.65 + warmth * 0.25;
}

const dustGeometry = new THREE.BufferGeometry();

dustGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(dustPositions, 3)
);

dustGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(dustColors, 3)
);

const dustMaterial = new THREE.PointsMaterial({
    size: 0.32,
    vertexColors: true,
    transparent: true,
    opacity: 0.16,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
});

const galacticDustParticles = new THREE.Points(
    dustGeometry,
    dustMaterial
);

galaxyDust.add(galacticDustParticles);

// ==========================================
// BACKGROUND STAR FIELD
// ==========================================

const backgroundStarCount = 12000;
const backgroundPositions = new Float32Array(
    backgroundStarCount * 3
);

const backgroundColors = new Float32Array(
    backgroundStarCount * 3
);

for (let i = 0; i < backgroundStarCount; i++) {
    const radius = 150 + Math.random() * 450;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    backgroundPositions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

    backgroundPositions[i * 3 + 1] =
        radius * Math.cos(phi);

    backgroundPositions[i * 3 + 2] =
        radius * Math.sin(phi) * Math.sin(theta);

    const brightness = 0.55 + Math.random() * 0.45;

    backgroundColors[i * 3] = brightness;
    backgroundColors[i * 3 + 1] = brightness;
    backgroundColors[i * 3 + 2] = brightness;
}

const backgroundGeometry = new THREE.BufferGeometry();

backgroundGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(backgroundPositions, 3)
);

backgroundGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(backgroundColors, 3)
);

const backgroundMaterial = new THREE.PointsMaterial({
    size: 0.85,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
});

const backgroundStars = new THREE.Points(
    backgroundGeometry,
    backgroundMaterial
);

scene.add(backgroundStars);

// ==========================================
// NEBULA CLOUDS
// ==========================================

function createNebula(position, color, size, opacity) {
    const geometry = new THREE.SphereGeometry(size, 32, 32);

    const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        side: THREE.BackSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const nebula = new THREE.Mesh(geometry, material);

    nebula.position.set(
        position[0],
        position[1],
        position[2]
    );

    nebula.scale.set(1.5, 0.55, 1);
    scene.add(nebula);

    return nebula;
}

const nebulae = [
    createNebula([-55, 12, -65], 0x3158d8, 35, 0.035),
    createNebula([52, -15, -70], 0x873acb, 32, 0.04),
    createNebula([0, 32, -100], 0x245fa8, 42, 0.025),
    createNebula([70, 22, -20], 0x3c7da9, 25, 0.025),
    createNebula([-35, -25, -45], 0x9b4da8, 28, 0.025)
];

// ==========================================
// DISTANT GALACTIC CORE
// ==========================================

const coreGeometry = new THREE.SphereGeometry(8, 48, 48);

const coreMaterial = new THREE.MeshBasicMaterial({
    color: 0xffc58d,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const galaxyCore = new THREE.Mesh(
    coreGeometry,
    coreMaterial
);

galaxyCore.position.set(0, 0, -30);
galaxyCore.scale.set(1.8, 0.35, 1.8);
scene.add(galaxyCore);

// ==========================================
// GALACTIC CORE LIGHT
// ==========================================

const coreLight = new THREE.PointLight(
    0xffb76e,
    2.5,
    180
);

coreLight.position.set(0, 0, -30);
scene.add(coreLight);
// ==========================================
// CAMERA AND NAVIGATION STATE
// ==========================================

const clock = new THREE.Clock();

const cameraTarget = new THREE.Vector3(0, 0, -15);
const desiredCameraPosition = new THREE.Vector3(0, 8, 55);

let activePlanet = null;
let isFlying = false;
let flightStartTime = 0;
let flightDuration = 2700;

let flightStartPosition = new THREE.Vector3();
let flightEndPosition = new THREE.Vector3();

let flightStartTarget = new THREE.Vector3();
let flightEndTarget = new THREE.Vector3();

let cameraDistance = 55;
let minCameraDistance = 25;
let maxCameraDistance = 180;

let isDragging = false;
let previousPointer = { x: 0, y: 0 };

let orbitYaw = 0;
let orbitPitch = 0.12;

let autoRotate = true;
let motionEnabled = true;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const cameraOffset = new THREE.Vector3();

// ==========================================
// UI HELPERS
// ==========================================

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function setPanelVisible(visible) {
    if (!panel) return;

    panel.classList.toggle("visible", visible);
    panel.setAttribute("aria-hidden", String(!visible));
}

function setFlightOverlay(visible, label = "") {
    if (!flightOverlay) return;

    flightOverlay.classList.toggle("visible", visible);

    if (flightLabel) {
        flightLabel.textContent = label;
    }
}

// ==========================================
// CAMERA FLIGHT
// ==========================================

function startCameraFlight(planetData) {
    if (!planetData) return;

    const definition = planetData.definition;

    activePlanet = definition.id;
    isFlying = true;
    flightStartTime = performance.now();
    flightDuration = 2700;

    flightStartPosition.copy(camera.position);
    flightStartTarget.copy(cameraTarget);

    const planetPosition = planetData.group.position;

    const direction = new THREE.Vector3(0.15, 0.18, 1).normalize();

    const distance = definition.radius * 3.2;

    flightEndTarget.copy(planetPosition);

    flightEndPosition.copy(planetPosition).add(
        direction.multiplyScalar(distance)
    );

    setPanelVisible(false);
    setFlightOverlay(true, `TRAVELLING TO ${definition.name.toUpperCase()}`);

    if (heroCopy) {
        heroCopy.classList.add("hidden");
    }
}

function returnToGalaxy() {
    if (!activePlanet && !isFlying) return;

    isFlying = true;
    flightStartTime = performance.now();
    flightDuration = 2100;

    flightStartPosition.copy(camera.position);
    flightStartTarget.copy(cameraTarget);

    flightEndPosition.set(0, 8, 55);
    flightEndTarget.set(0, 0, -15);

    activePlanet = null;

    setPanelVisible(false);
    setFlightOverlay(true, "RETURNING TO THE GALAXY");

    if (heroCopy) {
        heroCopy.classList.remove("hidden");
    }
}

// ==========================================
// CAMERA FLIGHT ANIMATION
// ==========================================

function updateCameraFlight() {
    if (!isFlying) return;

    const elapsed = performance.now() - flightStartTime;
    const progress = Math.min(elapsed / flightDuration, 1);

    const eased =
        progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    camera.position.lerpVectors(
        flightStartPosition,
        flightEndPosition,
        eased
    );

    cameraTarget.lerpVectors(
        flightStartTarget,
        flightEndTarget,
        eased
    );

    camera.lookAt(cameraTarget);

    if (progress >= 1) {
        isFlying = false;
        setFlightOverlay(false);

        if (activePlanet) {
            const selected = planets.find(
                item => item.definition.id === activePlanet
            );

            if (selected) {
                openPlanetPanel(selected.definition.id);
            }
        }
    }
}

// ==========================================
// PLANET LOOKUP
// ==========================================

function findPlanet(id) {
    return planets.find(
        planet => planet.definition.id === id
    );
}

function visitPlanet(id) {
    if (id === "connect") {
        startConnectionFlight();
        return;
    }

    const planet = findPlanet(id);

    if (!planet) return;

    startCameraFlight(planet);
}

// ==========================================
// CONNECTION CORE FLIGHT
// ==========================================

function startConnectionFlight() {
    isFlying = true;
    activePlanet = "connect";

    flightStartTime = performance.now();
    flightDuration = 2400;

    flightStartPosition.copy(camera.position);
    flightStartTarget.copy(cameraTarget);

    flightEndTarget.copy(connectionGroup.position);

    flightEndPosition.copy(connectionGroup.position).add(
        new THREE.Vector3(0, 0.5, 10)
    );

    setPanelVisible(false);
    setFlightOverlay(true, "ENTERING COMMUNICATION CORE");

    if (heroCopy) {
        heroCopy.classList.add("hidden");
    }
}

// ==========================================
// POINTER RAYCASTING
// ==========================================

function updatePointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function getIntersectedPlanet(event) {
    updatePointerPosition(event);

    raycaster.setFromCamera(pointer, camera);

    const objects = [
        ...planetMeshes,
        connectionSphere
    ];

    const intersections = raycaster.intersectObjects(objects);

    if (!intersections.length) return null;

    const hit = intersections[0].object;

    if (hit === connectionSphere) {
        return "connect";
    }

    const definition = hit.userData.planetDefinition;

    return definition ? definition.id : null;
}

// ==========================================
// CAMERA ORBIT
// ==========================================

function updateOrbitCamera() {
    if (isFlying || activePlanet) return;

    const horizontalDistance =
        cameraDistance * Math.cos(orbitPitch);

    const x =
        Math.sin(orbitYaw) * horizontalDistance;

    const y =
        Math.sin(orbitPitch) * cameraDistance;

    const z =
        Math.cos(orbitYaw) * horizontalDistance;

    desiredCameraPosition.set(
        x,
        y + 8,
        z + 15
    );

    camera.position.lerp(
        desiredCameraPosition,
        0.12
    );

    camera.lookAt(cameraTarget);
}

// ==========================================
// MOUSE AND TOUCH CONTROLS
// ==========================================

canvas.addEventListener("pointerdown", event => {
    if (isFlying || activePlanet) return;

    isDragging = true;

    previousPointer.x = event.clientX;
    previousPointer.y = event.clientY;

    canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", event => {
    if (!isDragging || isFlying || activePlanet) return;

    const deltaX = event.clientX - previousPointer.x;
    const deltaY = event.clientY - previousPointer.y;

    previousPointer.x = event.clientX;
    previousPointer.y = event.clientY;

    orbitYaw -= deltaX * 0.004;
    orbitPitch += deltaY * 0.003;

    orbitPitch = THREE.MathUtils.clamp(
        orbitPitch,
        -1.15,
        1.15
    );
});

canvas.addEventListener("pointerup", () => {
    isDragging = false;
});

canvas.addEventListener("pointercancel", () => {
    isDragging = false;
});

canvas.addEventListener("wheel", event => {
    if (isFlying || activePlanet) return;

    event.preventDefault();

    cameraDistance += event.deltaY * 0.045;

    cameraDistance = THREE.MathUtils.clamp(
        cameraDistance,
        minCameraDistance,
        maxCameraDistance
    );
}, { passive: false });

// ==========================================
// PLANET CLICK INTERACTION
// ==========================================

canvas.addEventListener("click", event => {
    if (isDragging || isFlying) return;

    const selectedId = getIntersectedPlanet(event);

    if (selectedId) {
        visitPlanet(selectedId);
    }
});

// ==========================================
// NAVIGATION BUTTONS
// ==========================================

document.querySelectorAll(".planet-nav button").forEach(button => {
    button.addEventListener("click", () => {
        const id =
            button.dataset.planet ||
            button.dataset.target ||
            button.getAttribute("data-id");

        if (id) {
            visitPlanet(id);
        }
    });
});

// ==========================================
// RETURN BUTTON
// ==========================================

const closePanelButton = $("#close-panel");

if (closePanelButton) {
    closePanelButton.addEventListener(
        "click",
        returnToGalaxy
    );
}

const exploreButton = $("#explore-btn");

if (exploreButton) {
    exploreButton.addEventListener("click", () => {
        const firstPlanet = planets[0];

        if (firstPlanet) {
            startCameraFlight(firstPlanet);
        }
    });
}

// ==========================================
// MOTION TOGGLE
// ==========================================

const motionToggle = $("#motion-toggle");

if (motionToggle) {
    motionToggle.addEventListener("click", () => {
        motionEnabled = !motionEnabled;

        motionToggle.classList.toggle(
            "active",
            motionEnabled
        );

        showToast(
            motionEnabled
                ? "Motion enabled"
                : "Motion paused"
        );
    });
}
