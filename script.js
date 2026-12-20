
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { EffectComposer } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/postprocessing/UnrealBloomPass.js";

/* =========================================================
   GUSIRI KRISHNA KOWSHIK
   CINEMATIC SPACE PORTFOLIO
   REALISTIC GALAXY + INNOVATION LAB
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
   CONNECTION CORE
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
scene.fog = new THREE.FogExp2(0x030510, 0.00065);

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
   CINEMATIC POST PROCESSING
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

scene.add(new THREE.AmbientLight(0x7183bd, 0.65));

const centralLight = new THREE.PointLight(0x9bcaff, 5, 220);
centralLight.position.set(0, 5, -8);
scene.add(centralLight);

const blueLight = new THREE.PointLight(0x286cff, 3, 180);
blueLight.position.set(-30, 12, -25);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x9b58ff, 2.5, 180);
purpleLight.position.set(30, -12, -40);
scene.add(purpleLight);

const warmLight = new THREE.PointLight(0xffc68c, 1.6, 120);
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

function makeCanvasTexture(canvasElement, colorSpace = false) {
    const texture = new THREE.CanvasTexture(canvasElement);

    if (colorSpace) texture.colorSpace = THREE.SRGBColorSpace;

    texture.wrapS = THREE.RepeatWrapping;
    texture.anisotropy = Math.min(
        renderer.capabilities.getMaxAnisotropy(),
        8
    );

    return texture;
}

/* =========================================================
   PLANET SURFACE MAPS
========================================================= */

function createSurfaceMaps(definition) {
    const width = 1024;
    const height = 512;

    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = width;
    colorCanvas.height = height;

    const ctx = colorCanvas.getContext("2d");
    const image = ctx.createImageData(width, height);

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
            const fine = fbm(u * 110, v * 70);

            let shade;

            if (definition.type === "bands") {
                const band = Math.sin(
                    v * 95 + n * 9 + Math.sin(v * 17) * 2
                );

                const storms = Math.sin(u * 18 + n * 15) * 0.12;
                const turbulence = Math.sin(u * 42 + v * 14 + n * 8) * 0.08;

                shade = 0.45 + band * 0.18 + storms + turbulence + n * 0.4;
            } else {
                shade = 0.25 + n * 0.58 + detail * 0.28 + fine * 0.12;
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

    ctx.putImageData(image, 0, 0);

    if (definition.type === "bands") {
        for (let i = 0; i < 18; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const rx = 15 + Math.random() * 65;
            const ry = 5 + Math.random() * 15;

            const gradient = ctx.createRadialGradient(x, y, 2, x, y, rx);

            gradient.addColorStop(0, "rgba(255,255,255,0.28)");
            gradient.addColorStop(1, "rgba(255,255,255,0)");

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    if (definition.type === "rocky") {
        for (let i = 0; i < 220; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const radius = 2 + Math.random() * 11;

            const crater = ctx.createRadialGradient(
                x - radius * 0.25,
                y - radius * 0.25,
                radius * 0.1,
                x,
                y,
                radius
            );

            crater.addColorStop(0, "rgba(0,0,0,0.3)");
            crater.addColorStop(0.65, "rgba(255,255,255,0.12)");
            crater.addColorStop(1, "rgba(0,0,0,0.2)");

            ctx.fillStyle = crater;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    const colorTexture = makeCanvasTexture(colorCanvas, true);

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = 512;
    bumpCanvas.height = 256;

    const bumpCtx = bumpCanvas.getContext("2d");
    const bumpImage = bumpCtx.createImageData(512, 256);

    for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 512; x++) {
            const noise = fbm(x / 55, y / 45);
            const detail = fbm(x / 12, y / 12);

            const value = Math.round(
                THREE.MathUtils.clamp(noise * 0.7 + detail * 0.3, 0, 1) * 255
            );

            const index = (y * 512 + x) * 4;

            bumpImage.data[index] = value;
            bumpImage.data[index + 1] = value;
            bumpImage.data[index + 2] = value;
            bumpImage.data[index + 3] = 255;
        }
    }

    bumpCtx.putImageData(bumpImage, 0, 0);

    return {
        colorTexture,
        bumpTexture: makeCanvasTexture(bumpCanvas)
    };
}

/* =========================================================
   PROCEDURAL CLOUD LAYERS
========================================================= */

function createCloudTexture() {
    const width = 512;
    const height = 256;

    const cloudCanvas = document.createElement("canvas");
    cloudCanvas.width = width;
    cloudCanvas.height = height;

    const ctx = cloudCanvas.getContext("2d");
    const image = ctx.createImageData(width, height);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const broad = fbm(x / 42, y / 34);
            const detail = fbm(x / 13, y / 11);
            const wisps = fbm(x / 7, y / 8);

            const density = broad * 0.55 + detail * 0.3 + wisps * 0.15;
            const alpha = THREE.MathUtils.smoothstep(density, 0.43, 0.72);

            const index = (y * width + x) * 4;

            image.data[index] = 225;
            image.data[index + 1] = 238;
            image.data[index + 2] = 255;
            image.data[index + 3] = Math.round(alpha * 145);
        }
    }

    ctx.putImageData(image, 0, 0);

    return makeCanvasTexture(cloudCanvas, true);
}

const sharedCloudTexture = createCloudTexture();

/* =========================================================
   PLANET RING TEXTURE
========================================================= */

function createRingTexture(color) {
    const width = 512;
    const height = 128;

    const ringCanvas = document.createElement("canvas");
    ringCanvas.width = width;
    ringCanvas.height = height;

    const ctx = ringCanvas.getContext("2d");

    const base = new THREE.Color(color);

    for (let y = 0; y < height; y++) {
        const radial = y / height;
        const band = Math.sin(radial * 95) * 0.5 + 0.5;
        const fineBand = Math.sin(radial * 250) * 0.5 + 0.5;

        const opacity = THREE.MathUtils.clamp(
            0.12 + band * 0.35 + fineBand * 0.2,
            0.05,
            0.72
        );

        ctx.fillStyle = `rgba(
            ${Math.round(base.r * 255)},
            ${Math.round(base.g * 255)},
            ${Math.round(base.b * 255)},
            ${opacity}
        )`;

        ctx.fillRect(0, y, width, 1);
    }

    return makeCanvasTexture(ringCanvas, true);
}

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
   NEBULA CLOUDS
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

    return makeCanvasTexture(c, true);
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
        atmosphere: 0x62cfff,
        clouds: true,
        rings: true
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
        atmosphere: 0xffa56c,
        clouds: false,
        rings: false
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
        atmosphere: 0xb39aff,
        clouds: true,
        rings: false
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
        atmosphere: 0xffd477,
        clouds: false,
        rings: true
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
        atmosphere: 0x72f5c4,
        clouds: false,
        rings: false
    }
];

const planetObjects = [];
const planetMeshes = [];
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const planetGroup = new THREE.Group();
scene.add(planetGroup);

/* =========================================================
   ATMOSPHERIC RIM SHADER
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
   LAYERED PLANETARY RINGS
========================================================= */

function createPlanetRings(definition) {
    const group = new THREE.Group();
    const radius = definition.radius;

    const ringTexture = createRingTexture(definition.color);

    const layers = [
        {
            inner: radius * 1.25,
            outer: radius * 1.42,
            opacity: 0.42
        },
        {
            inner: radius * 1.45,
            outer: radius * 1.72,
            opacity: 0.65
        },
        {
            inner: radius * 1.76,
            outer: radius * 1.88,
            opacity: 0.28
        }
    ];

    layers.forEach(layer => {
        const ring = new THREE.Mesh(
            new THREE.RingGeometry(layer.inner, layer.outer, 192),
            new THREE.MeshBasicMaterial({
                map: ringTexture,
                color: definition.accent,
                transparent: true,
                opacity: layer.opacity,
                side: THREE.DoubleSide,
                depthWrite: false
            })
        );

        ring.rotation.x = -Math.PI / 2.35;
        ring.rotation.y = 0.12;
        group.add(ring);
    });

    group.rotation.z = 0.16;

    return group;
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

    let cloudLayer = null;

    if (definition.clouds) {
        cloudLayer = new THREE.Mesh(
            new THREE.SphereGeometry(definition.radius * 1.012, 96, 96),
            new THREE.MeshStandardMaterial({
                map: sharedCloudTexture,
                transparent: true,
                opacity: 0.24,
                roughness: 1,
                metalness: 0,
                depthWrite: false,
                blending: THREE.NormalBlending
            })
        );

        group.add(cloudLayer);
    }

    let rings = null;

    if (definition.rings) {
        rings = createPlanetRings(definition);
        group.add(rings);
    }

    const moon = new THREE.Mesh(
        new THREE.SphereGeometry(definition.radius * 0.12, 40, 40),
        new THREE.MeshStandardMaterial({
            color: definition.accent,
            emissive: definition.color,
            emissiveIntensity: 0.16,
            roughness: 0.88,
            metalness: 0.02
        })
    );

    group.add(moon);

    group.userData = {
        definition,
        sphere,
        moon,
        cloudLayer,
        rings,
        initialY: group.position.y,
        moonAngle: Math.random() * Math.PI * 2
    };

    planetGroup.add(group);
    planetObjects.push(group);
    planetMeshes.push(sphere);
}

planetDefinitions.forEach(createPlanet);

/* =========================================================
   CENTRAL GALACTIC CORE
========================================================= */

const coreGroup = new THREE.Group();
coreGroup.position.set(0, 0, -20);
scene.add(coreGroup);

const core = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 96, 96),
    new THREE.MeshBasicMaterial({ color: 0xc3d7ff })
);

core.userData.destination = "connect";
coreGroup.add(core);

const coreGlow = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 64, 64),
    new THREE.MeshBasicMaterial({
        color: 0x555fff,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false
    })
);

coreGroup.add(coreGlow);

const innerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(3.7, 64, 64),
    new THREE.MeshBasicMaterial({
        color: 0x9cbdff,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        depthWrite: false
    })
);

coreGroup.add(innerGlow);

const accretionRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(5.8, 0.32, 12, 160),
    new THREE.MeshBasicMaterial({
        color: 0x667cff,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
    })
);

accretionRing1.rotation.x = 1.25;
coreGroup.add(accretionRing1);

const accretionRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(7.4, 0.12, 8, 180),
    new THREE.MeshBasicMaterial({
        color: 0x9b6cff,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    })
);

accretionRing2.rotation.x = 1.15;
accretionRing2.rotation.y = 0.15;
coreGroup.add(accretionRing2);

/* =========================================================
   CAMERA ORBIT AND ZOOM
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

const MIN_ZOOM_DISTANCE = 25;
const MAX_ZOOM_DISTANCE = 180;
const ZOOM_SENSITIVITY = 0.0012;
const ORBIT_SENSITIVITY = 0.005;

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

canvas.addEventListener("wheel", event => {
    if (activePlanet || flight) return;

    event.preventDefault();

    zoomTarget *= Math.exp(event.deltaY * ZOOM_SENSITIVITY);

    zoomTarget = THREE.MathUtils.clamp(
        zoomTarget,
        MIN_ZOOM_DISTANCE,
        MAX_ZOOM_DISTANCE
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

    const isCentralCore = definition.id === "connect";

    const group = isCentralCore
        ? coreGroup
        : planetObjects.find(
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

    if (flightLabel) {
        flightLabel.textContent = `APPROACHING ${definition.name.toUpperCase()}`;
    }

    flightOverlay?.classList.add("active");
    heroCopy?.classList.add("hidden");

    document.querySelectorAll(".planet-nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.planet === definition.id
        );
    });

    showToast(
        isCentralCore
            ? "CONNECTION CORE DETECTED"
            : "DESTINATION LOCKED"
    );
}

function returnToGalaxy() {
    if (flight || !activePlanet) return;

    panel?.classList.remove("open");
    panel?.setAttribute("aria-hidden", "true");

    flight = {
        startPosition: camera.position.clone(),
        startLookAt: currentLookAt.clone(),
        endPosition: new THREE.Vector3(0, 8, 55),
        endLookAt: initialLookAt.clone(),
        started: performance.now(),
        duration: 2100,
        returning: true
    };

    if (flightLabel) {
        flightLabel.textContent = "RETURNING TO THE GALAXY";
    }

    flightOverlay?.classList.add("active");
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

        flightOverlay?.classList.remove("active");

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
   INNOVATION LAB — PROJECT SHOWCASE
========================================================= */

function renderProjects(definition) {
    const projects = portfolio.projects;

    if (!projects.length) {
        return `<div class="project-lab"><p>No projects to display yet.</p></div>`;
    }

    const featured = projects[0];

    const otherProjects = projects.slice(1).map((project, index) => `
        <button
            class="project-lab-card reveal-item"
            type="button"
            data-project="${index + 1}"
            style="--card-delay:${(index + 1) * 80}ms"
        >
            <span class="project-lab-card-index">
                ${(index + 2).toString().padStart(2, "0")}
            </span>

            <span class="project-lab-card-arrow">↗</span>

            <span class="project-lab-card-category">
                ${escapeHTML(project.category)}
            </span>

            <h3>${escapeHTML(project.name)}</h3>
            <p>${escapeHTML(project.description)}</p>

            <span class="project-lab-card-action">
                EXPLORE PROJECT <span>↗</span>
            </span>
        </button>
    `).join("");

    return `
        <div class="project-lab">

            <div class="project-lab-heading reveal-item">
                <span class="panel-kicker">01 / INNOVATION LAB</span>
                <h2>Ideas into <span>Innovation.</span></h2>
                <p>
                    A collection of technology-driven projects,
                    experiments and concepts.
                </p>
            </div>

            <button
                class="project-lab-hero reveal-item"
                type="button"
                data-project="0"
            >
                <div class="project-lab-hero-content">

                    <span class="project-lab-feature-label">
                        ✦ FEATURED PROJECT
                    </span>

                    <span class="project-lab-hero-number">
                        PROJECT 01 / FLAGSHIP
                    </span>

                    <h3>${escapeHTML(featured.name)}</h3>
                    <p>${escapeHTML(featured.description)}</p>

                    <div class="project-lab-feature-tags">
                        <span>CLASSROOM ATTENDANCE</span>
                        <span>INDIVIDUAL ATTENDANCE</span>
                        <span>AI-ASSISTED WORKFLOW</span>
                    </div>

                    <span class="project-lab-explore">
                        EXPLORE PROJECT <span>↗</span>
                    </span>

                </div>

                <div class="project-lab-visual" aria-hidden="true">
                    <div class="project-lab-orbit orbit-one"></div>
                    <div class="project-lab-orbit orbit-two"></div>
                    <div class="project-lab-orbit orbit-three"></div>
                    <div class="project-lab-core">AI</div>
                    <span class="project-lab-node node-one">FACE</span>
                    <span class="project-lab-node node-two">DATA</span>
                    <span class="project-lab-node node-three">SYNC</span>
                </div>
            </button>

            <div class="project-lab-section-heading">
                <span>02 / THE COLLECTION</span>
                <span>${(projects.length - 1).toString().padStart(2, "0")} EXPERIMENTS</span>
            </div>

            <div class="project-lab-grid">
                ${otherProjects}
            </div>

            <div class="project-lab-footer">
                <span>RESEARCH · DESIGN · DEVELOPMENT</span>
                <span>END OF COLLECTION</span>
            </div>

        </div>
    `;
}

/* =========================================================
   PROJECT DETAIL VIEW
========================================================= */

function showProjectDetail(index) {
    const project = portfolio.projects[index];

    if (!project || !panelContent) return;

    const features = (project.features || []).map(feature => `
        <div class="project-detail-feature">
            <span class="project-detail-check">✦</span>
            <p>${escapeHTML(feature)}</p>
        </div>
    `).join("");

    const technologies = (project.technologies || []).map(technology => `
        <span class="detail-tag">${escapeHTML(technology)}</span>
    `).join("");

    panelContent.innerHTML = `
        <div class="detail-view project-detail-view">

            <button class="detail-back" type="button" id="project-back">
                ← BACK TO PROJECTS
            </button>

            <div class="project-detail-hero">

                <span class="panel-kicker">
                    PROJECT ${(index + 1).toString().padStart(2, "0")}
                    / ${index === 0 ? "FEATURED" : "CONCEPT"}
                </span>

                <span class="project-detail-category">
                    ${escapeHTML(project.category)}
                </span>

                <h2>${escapeHTML(project.name)}</h2>
                <p>${escapeHTML(project.description)}</p>

            </div>

            <section class="project-detail-section">
                <span class="panel-kicker">01 / OVERVIEW</span>
                <h3>About this project</h3>
                <p>${escapeHTML(project.details || project.description)}</p>
            </section>

            ${features ? `
                <section class="project-detail-section">
                    <span class="panel-kicker">02 / CAPABILITIES</span>
                    <h3>Key features</h3>

                    <div class="project-detail-features">
                        ${features}
                    </div>
                </section>
            ` : ""}

            <section class="project-detail-section">
                <span class="panel-kicker">03 / TECHNOLOGY</span>
                <h3>Technology stack</h3>

                <div class="detail-tags">
                    ${technologies}
                </div>
            </section>

            <div class="project-detail-end">
                END OF PROJECT FILE
            </div>

        </div>
    `;

    $("#project-back")?.addEventListener("click", () => {
        panelContent.innerHTML = renderProjects(planetDefinitions[0]);
        panelContent.scrollTop = 0;
    });

    panelContent.scrollTop = 0;
}

/* =========================================================
   SKILLS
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
   EDUCATION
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
   ACHIEVEMENTS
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
   CERTIFICATIONS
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
   CONNECT WITH ME
========================================================= */

function renderConnect(definition) {
    const cards = socialProfiles.map((profile, index) => `
        <a
            class="social-profile-card reveal-item"
            href="${escapeHTML(profile.url)}"
            target="_blank"
            rel="noopener noreferrer"
            style="
                --delay:${cardDelay(index, 400)};
                --social-color:${profile.color};
            "
        >
            <span class="social-profile-icon">
                ${escapeHTML(profile.icon)}
            </span>

            <div class="social-profile-info">
                <h3>${escapeHTML(profile.name)}</h3>
                <p>${escapeHTML(profile.subtitle)}</p>
            </div>

            <span class="social-profile-arrow">↗</span>
        </a>
    `).join("");

    return `
        ${headerMarkup(
            definition,
            'Beyond the <span>Galaxy.</span>',
            'Every connection opens a new possibility. Explore my digital profiles and connect with me.'
        )}

        <div class="social-profile-grid">
            ${cards}
        </div>

        <div class="content-card reveal-item" style="--delay:900ms;margin-top:28px">
            <h3>LET'S BUILD SOMETHING EXTRAORDINARY</h3>
            <p>
                Interested in technology, innovation, coding or collaboration?
                Find me across these platforms and let's connect.
            </p>
        </div>
    `;
}

/* =========================================================
   PLANET PANEL
========================================================= */

function showPlanetPanel(definition) {
    if (!panel || !panelContent) return;

    const renderers = {
        projects: renderProjects,
        skills: renderSkills,
        education: renderEducation,
        achievements: renderAchievements,
        certifications: renderCertifications,
        connect: renderConnect
    };

    const rendererFunction = renderers[definition.id];
    if (!rendererFunction) return;

    const panelIndex = $("#panel-index");

    if (panelIndex) {
        panelIndex.textContent =
            definition.id === "connect"
                ? "GALACTIC CORE / 06"
                : `PLANET ${definition.number} / 05`;
    }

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

    if (card) {
        showProjectDetail(Number(card.dataset.project));
    }
});

/* =========================================================
   360 DEGREE ORBIT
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

    canvas.setPointerCapture?.(event.pointerId);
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

            targetTheta -= dx * ORBIT_SENSITIVITY;

            targetPhi = THREE.MathUtils.clamp(
                targetPhi + dy * ORBIT_SENSITIVITY,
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
        canvas.hasPointerCapture?.(event.pointerId)
    ) {
        canvas.releasePointerCapture(event.pointerId);
    }
}

canvas.addEventListener("pointerup", stopOrbitPointer);
canvas.addEventListener("pointercancel", stopOrbitPointer);

canvas.addEventListener("lostpointercapture", () => {
    pointerDown = false;
});

/* =========================================================
   PLANET AND CORE CLICK DETECTION
========================================================= */

canvas.addEventListener("click", event => {
    if (dragged || activePlanet || flight) {
        dragged = false;
        return;
    }

    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const clickableObjects = [...planetMeshes, core];

    const hits = raycaster.intersectObjects(
        clickableObjects,
        false
    );

    if (!hits.length) return;

    const clickedObject = hits[0].object;

    if (clickedObject === core) {
        startCameraFlight(connectionDefinition);
        return;
    }

    const id = clickedObject.userData.planetId;

    const definition = planetDefinitions.find(
        planet => planet.id === id
    );

    if (definition) startCameraFlight(definition);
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

let reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.body.classList.toggle("reduce-motion", reducedMotion);

const motionButton = $("#motion-toggle");

if (motionButton) {
    motionButton.setAttribute("aria-pressed", String(reducedMotion));

    const label = motionButton.querySelector(".motion-label");

    if (label) {
        label.textContent = reducedMotion ? "MOTION OFF" : "MOTION ON";
    }
}

motionButton?.addEventListener("click", () => {
    reducedMotion = !reducedMotion;

    document.body.classList.toggle("reduce-motion", reducedMotion);
    motionButton.setAttribute("aria-pressed", String(reducedMotion));

    const label = motionButton.querySelector(".motion-label");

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
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    composer.setSize(width, height);

    const pixelRatio = Math.min(window.devicePixelRatio, 1.75);

    renderer.setPixelRatio(pixelRatio);
    composer.setPixelRatio(pixelRatio);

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

        if (data.cloudLayer) {
            data.cloudLayer.rotation.y += reducedMotion ? 0.0001 : 0.0019;
        }

        if (data.rings) {
            data.rings.rotation.z += reducedMotion ? 0.00001 : 0.00008;
        }

        data.moonAngle += reducedMotion ? 0.0005 : 0.004;

        data.moon.position.set(
            Math.cos(data.moonAngle) * data.definition.radius * 1.65,
            Math.sin(data.moonAngle * 0.5) * data.definition.radius * 0.18,
            Math.sin(data.moonAngle) * data.definition.radius * 1.65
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

    nebulaObjects.forEach((nebula, index) => {
        nebula.rotation.z += reducedMotion
            ? 0.000002
            : 0.000008 * (index % 2 ? 1 : -1);
    });

    core.rotation.y += reducedMotion ? 0.0002 : 0.001;

    accretionRing1.rotation.z += reducedMotion ? 0.0001 : 0.0005;
    accretionRing2.rotation.z -= reducedMotion ? 0.00008 : 0.00035;

    const pulse = 1 + Math.sin(elapsed * 1.5) * 0.045;

    coreGlow.scale.setScalar(pulse);
    innerGlow.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.025);

    updateFreeZoom();
    updateCameraFlight();
    drawMeteorTrail();

    composer.render();
}

/* =========================================================
   START
========================================================= */

camera.lookAt(initialLookAt);
currentLookAt.copy(initialLookAt);

animate();

console.log("Cinematic space portfolio initialized.");
console.log("Five enhanced planets loaded.");
console.log("Planetary cloud layers enabled.");
console.log("Layered planetary rings enabled.");
console.log("Central Connect With Me core loaded.");
console.log("Four social profiles connected.");
console.log("Innovation Lab initialized.");
console.log("Procedural surface maps enabled.");
console.log("Atmospheric shaders enabled.");
console.log("Nebula cloud layers enabled.");
console.log("Cinematic bloom enabled.");
