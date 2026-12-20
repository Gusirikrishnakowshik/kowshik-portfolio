
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { EffectComposer } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/UnrealBloomPass.js";

/* =========================================================
   GUSIRI KRISHNA KOWSHIK
   CINEMATIC SPACE PORTFOLIO
   SIX DESTINATIONS — CENTRAL CONNECTION CORE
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
   CENTRAL CORE — SOCIAL PROFILES
========================================================= */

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

/* =========================================================
   THREE.JS INITIALIZATION
========================================================= */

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

/* =========================================================
   CINEMATIC BLOOM
========================================================= */

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.65,
    0.65,
    0.22
);

composer.addPass(bloomPass);

/* =========================================================
   LIGHTING
========================================================= */

scene.add(new THREE.AmbientLight(0x7183bd, 0.75));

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

/* =========================================================
   SEEDED PROCEDURAL TEXTURE HELPERS
========================================================= */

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
}

/* =========================================================
   REALISTIC PLANET SURFACE TEXTURES
========================================================= */

function createSurfaceMaps(definition) {
    const width = 1024;
    const height = 512;

    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = width;
    colorCanvas.height = height;

    const colorContext = colorCanvas.getContext("2d");
    const image = colorContext.createImageData(width, height);

    const base = new THREE.Color(definition.base);
    const accent = new THREE.Color(definition.accent);
    const dark = new THREE.Color(definition.shadow);

    const baseRGB = [base.r, base.g, base.b];
    const accentRGB = [accent.r, accent.g, accent.b];
    const darkRGB = [dark.r, dark.g, dark.b];

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const u = x / width;
            const v = y / height;

            const n = fbm(u * 12, v * 8);
            const detail = fbm(u * 48, v * 30);

            let shade;

            if (definition.type === "bands") {
                const band = Math.sin(
                    v * 95 + n * 9 + Math.sin(v * 17) * 2
                );

                const storms = Math.sin(u * 18 + n * 15) * 0.12;
                shade = 0.45 + band * 0.18 + storms + n * 0.4;
            } else {
                shade = 0.28 + n * 0.65 + detail * 0.25;
            }

            shade = THREE.MathUtils.clamp(shade, 0, 1);

            const mix = THREE.MathUtils.smoothstep(shade, 0.15, 0.85);

            let r = THREE.MathUtils.lerp(darkRGB[0], baseRGB[0], mix);
            let g = THREE.MathUtils.lerp(darkRGB[1], baseRGB[1], mix);
            let b = THREE.MathUtils.lerp(darkRGB[2], baseRGB[2], mix);

            const highlight = Math.max(0, detail - 0.58) * 0.7;

            r = THREE.MathUtils.lerp(r, accentRGB[0], highlight);
            g = THREE.MathUtils.lerp(g, accentRGB[1], highlight);
            b = THREE.MathUtils.lerp(b, accentRGB[2], highlight);

            const index = (y * width + x) * 4;

            image.data[index] = Math.round(r * 255);
            image.data[index + 1] = Math.round(g * 255);
            image.data[index + 2] = Math.round(b * 255);
            image.data[index + 3] = 255;
        }
    }

    colorContext.putImageData(image, 0, 0);

    if (definition.type === "bands") {
        for (let i = 0; i < 12; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const rx = 15 + Math.random() * 65;
            const ry = 5 + Math.random() * 15;

            const gradient = colorContext.createRadialGradient(
                x, y, 2, x, y, rx
            );

            gradient.addColorStop(0, "rgba(255,255,255,0.28)");
            gradient.addColorStop(1, "rgba(255,255,255,0)");

            colorContext.fillStyle = gradient;
            colorContext.beginPath();
            colorContext.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
            colorContext.fill();
        }
    }

    if (definition.type === "rocky") {
        for (let i = 0; i < 180; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const radius = 2 + Math.random() * 11;

            const crater = colorContext.createRadialGradient(
                x - radius * 0.25,
                y - radius * 0.25,
                radius * 0.1,
                x,
                y,
                radius
            );

            crater.addColorStop(0, "rgba(0,0,0,0.25)");
            crater.addColorStop(0.65, "rgba(255,255,255,0.12)");
            crater.addColorStop(1, "rgba(0,0,0,0.2)");

            colorContext.fillStyle = crater;
            colorContext.beginPath();
            colorContext.arc(x, y, radius, 0, Math.PI * 2);
            colorContext.fill();
        }
    }

    const colorTexture = new THREE.CanvasTexture(colorCanvas);
    colorTexture.colorSpace = THREE.SRGBColorSpace;
    colorTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    colorTexture.wrapS = THREE.RepeatWrapping;

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = width;
    bumpCanvas.height = height;

    const bumpContext = bumpCanvas.getContext("2d");
    const bumpImage = bumpContext.createImageData(width, height);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const noise = fbm(x / 55, y / 45);
            const detail = fbm(x / 12, y / 12);
            const value = Math.round(
                THREE.MathUtils.clamp(noise * 0.7 + detail * 0.3, 0, 1) * 255
            );

            const index = (y * width + x) * 4;

            bumpImage.data[index] = value;
            bumpImage.data[index + 1] = value;
            bumpImage.data[index + 2] = value;
            bumpImage.data[index + 3] = 255;
        }
    }

    bumpContext.putImageData(bumpImage, 0, 0);

    const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
    bumpTexture.wrapS = THREE.RepeatWrapping;
    bumpTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    return { colorTexture, bumpTexture };
}

/* =========================================================
   STAR FIELD
========================================================= */

const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
const starColors = [];
const starSizes = [];

const starPalette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0x83dfff),
    new THREE.Color(0x9c8cff),
    new THREE.Color(0xffd9aa),
    new THREE.Color(0x75aaff)
];

for (let i = 0; i < 10500; i++) {
    starPositions.push(
        (Math.random() - 0.5) * 1600,
        (Math.random() - 0.5) * 900,
        (Math.random() - 0.5) * 1600
    );

    const color = starPalette[
        Math.floor(Math.random() * starPalette.length)
    ];

    starColors.push(color.r, color.g, color.b);
    starSizes.push(0.5 + Math.random() * 1.5);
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
        size: 0.55,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        sizeAttenuation: true,
        depthWrite: false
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
            sizeAttenuation: true,
            depthWrite: false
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

for (let i = 0; i < 4000; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 12 + Math.random() * 70;

    dustPositions.push(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 22,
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
        color: 0x8197ff,
        size: 0.36,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    })
);

scene.add(galaxyDust);

/* =========================================================
   NEBULA CLOUD TEXTURE
========================================================= */

function createNebulaTexture(color) {
    const size = 512;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;

    const ctx = c.getContext("2d");

    const image = ctx.createImageData(size, size);
    const rgb = new THREE.Color(color);

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const dx = (x - size / 2) / (size / 2);
            const dy = (y - size / 2) / (size / 2);
            const distance = Math.sqrt(dx * dx + dy * dy);

            const cloud = fbm(x / 45, y / 45);
            const wisps = fbm(x / 15, y / 20);
            const falloff = Math.max(0, 1 - distance);

            const alpha = Math.pow(falloff, 1.8) *
                Math.max(0, cloud * 0.75 + wisps * 0.5 - 0.32);

            const index = (y * size + x) * 4;

            image.data[index] = Math.round(rgb.r * 255);
            image.data[index + 1] = Math.round(rgb.g * 255);
            image.data[index + 2] = Math.round(rgb.b * 255);
            image.data[index + 3] = Math.round(
                THREE.MathUtils.clamp(alpha * 230, 0, 150)
            );
        }
    }

    ctx.putImageData(image, 0, 0);

    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
}

const nebulaObjects = [];

function addNebula(position, size, color, opacity, rotation = 0) {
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
    plane.rotation.set(
        Math.random() * 0.3,
        Math.random() * 0.3,
        rotation
    );

    scene.add(plane);
    nebulaObjects.push(plane);
}

addNebula([-38, 18, -65], 85, "#2546ff", 0.75, 0.3);
addNebula([42, -12, -75], 90, "#813cff", 0.7, -0.5);
addNebula([0, 24, -100], 110, "#1a8aff", 0.65, 0.7);
addNebula([-5, -28, -60], 75, "#8a38d9", 0.6, -0.3);
addNebula([65, 30, -120], 100, "#263dff", 0.45, 0.9);
addNebula([-70, -25, -130], 110, "#8a38d9", 0.45, -0.7);

/* =========================================================
   PLANET DEFINITIONS
========================================================= */

const planetDefinitions = [
    {
        id: "projects",
        name: "Projects",
        number: "01",
        color: 0x39d9ff,
        base: "#244e86",
        accent: "#8beaff",
        shadow: "#10213e",
        radius: 5.2,
        position: [-23, 2, -13],
        type: "bands",
        atmosphere: 0x62cfff
    },
    {
        id: "skills",
        name: "Skills",
        number: "02",
        color: 0xffa15d,
        base: "#92502c",
        accent: "#ffc078",
        shadow: "#3d2018",
        radius: 4.6,
        position: [-12, -7, -34],
        type: "rocky",
        atmosphere: 0xffa56c
    },
    {
        id: "education",
        name: "Education",
        number: "03",
        color: 0xa987ff,
        base: "#493b86",
        accent: "#c5b5ff",
        shadow: "#1b153c",
        radius: 5,
        position: [12, 5, -42],
        type: "bands",
        atmosphere: 0xb39aff
    },
    {
        id: "achievements",
        name: "Achievements",
        number: "04",
        color: 0xffd477,
        base: "#805b2b",
        accent: "#ffe4a2",
        shadow: "#382313",
        radius: 4.7,
        position: [27, -3, -17],
        type: "rocky",
        atmosphere: 0xffd477
    },
    {
        id: "certifications",
        name: "Certifications",
        number: "05",
        color: 0x72f5c4,
        base: "#236b59",
        accent: "#a2ffe0",
        shadow: "#10382f",
        radius: 4.4,
        position: [34, 7, -43],
        type: "rocky",
        atmosphere: 0x72f5c4
    }
];

const planetObjects = [];
const planetMeshes = [];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const planetGroup = new THREE.Group();
scene.add(planetGroup);

/* =========================================================
   PLANET ATMOSPHERE SHADER
========================================================= */

function createAtmosphere(radius, color, intensity = 1) {
    return new THREE.Mesh(
        new THREE.SphereGeometry(radius, 64, 64),
        new THREE.ShaderMaterial({
            uniforms: {
                glowColor: { value: new THREE.Color(color) },
                glowPower: { value: 3.2 },
                glowIntensity: { value: intensity }
            },
            vertexShader: `
                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                    vNormal = normalize(normalMatrix * normal);
                    vViewPosition = -mvPosition.xyz;
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,
            fragmentShader: `
                uniform vec3 glowColor;
                uniform float glowPower;
                uniform float glowIntensity;

                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                    float intensity = pow(
                        1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0),
                        glowPower
                    );

                    gl_FragColor = vec4(
                        glowColor,
                        intensity * glowIntensity
                    );
                }
            `,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false
        })
    );
}

/* =========================================================
   PLANET CREATION
========================================================= */

function createPlanet(definition) {
    const group = new THREE.Group();
    group.position.set(...definition.position);

    const maps = createSurfaceMaps(definition);

    const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius, 128, 128),
        new THREE.MeshStandardMaterial({
            map: maps.colorTexture,
            bumpMap: maps.bumpTexture,
            bumpScale: definition.type === "rocky" ? 0.12 : 0.045,
            roughness: definition.type === "rocky" ? 0.92 : 0.72,
            metalness: 0.04
        })
    );

    sphere.userData.planetId = definition.id;
    group.add(sphere);

    const atmosphere = createAtmosphere(
        definition.radius * 1.12,
        definition.atmosphere,
        1.05
    );

    group.add(atmosphere);

    const outerGlow = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 1.3, 48, 48),
        new THREE.MeshBasicMaterial({
            color: definition.color,
            transparent: true,
            opacity: 0.035,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    group.add(outerGlow);

    if (definition.id === "projects" || definition.id === "achievements") {
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(
                definition.radius * 1.55,
                0.035,
                8,
                180
            ),
            new THREE.MeshBasicMaterial({
                color: definition.color,
                transparent: true,
                opacity: 0.55,
                side: THREE.DoubleSide
            })
        );

        ring.rotation.x = Math.PI / 2.25;
        ring.rotation.y = 0.15;
        group.add(ring);
    }

    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 0.12, 32, 32),
        new THREE.MeshStandardMaterial({
            color: definition.color,
            emissive: definition.color,
            emissiveIntensity: 0.3,
            roughness: 0.6
        })
    );

    group.add(moon);

    group.userData = {
        definition,
        sphere,
        moon,
        initialY: group.position.y
    };

    planetGroup.add(group);
    planetObjects.push(group);
    planetMeshes.push(sphere);
}

planetDefinitions.forEach(createPlanet);
