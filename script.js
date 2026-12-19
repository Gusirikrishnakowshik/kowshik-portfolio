
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/* =========================================================
   GUSIRI KRISHNA KOWSHIK — CINEMATIC SPACE PORTFOLIO
   COMPLETE REPLACEMENT SCRIPT
   ========================================================= */

const canvas = document.querySelector("#space");

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error('The element "#space" must be a canvas.');
}

const $ = (selector) => document.querySelector(selector);

const panel = $("#planet-panel");
const panelIndex = $("#panel-index");
const panelContent = $("#panel-content");
const closePanel = $("#close-panel");
const heroCopy = $(".hero-copy");
const planetHint = $("#planet-hint");
const flightOverlay = $("#flight-overlay");
const flightLabel = $("#flight-label");
const toast = $("#toast");
const motionToggle = $("#motion-toggle");
const exploreButton = $("#explore-btn");
const meteorCanvas = $("#meteor-canvas");
const meteorContext = meteorCanvas?.getContext("2d");

/* =========================================================
   PORTFOLIO INFORMATION
   ========================================================= */

const portfolio = {
  planets: [
    {
      id: "projects",
      name: "Projects",
      subtitle: "Things I have built",
      color: 0x39bfff,
      position: [-24, 3, -8],
      radius: 5.2,
      description: "Ideas transformed into experiments, concepts and technology-driven solutions.",
      items: [
        {
          title: "AttendIQ",
          description: "An intelligent attendance management concept using face recognition, classroom-wide attendance and teacher-reviewed individual attendance. Individual student searches are scoped to the assigned section."
        },
        {
          title: "MINEGUARD",
          description: "An IoT-based mining safety concept focused on iron-ore dumper haul roads."
        },
        {
          title: "HydroNest",
          description: "An AI-assisted hydroponics concept for smarter plant growth."
        },
        {
          title: "SafeReturn Smart Classroom",
          description: "An Android and Firebase-based smart classroom solution."
        },
        {
          title: "Smart Parking Allocation",
          description: "A smart parking allocation concept designed to improve parking management."
        }
      ]
    },
    {
      id: "skills",
      name: "Skills",
      subtitle: "My technical abilities",
      color: 0xffa43b,
      position: [-12, -5, -35],
      radius: 4.5,
      description: "The technologies and concepts I explore and use while learning and building.",
      items: [
        { title: "Programming", description: "Java, Python and C." },
        { title: "Web Development", description: "HTML and web fundamentals." },
        { title: "Computer Science", description: "Data Structures and Algorithms." },
        { title: "Data Science", description: "Machine Learning and data analysis." },
        { title: "Tools", description: "Excel and beginner-level Power BI." }
      ]
    },
    {
      id: "education",
      name: "Education",
      subtitle: "My academic journey",
      color: 0x8b72ff,
      position: [13, 5, -43],
      radius: 5,
      description: "My academic journey and educational milestones.",
      items: [
        {
          title: "B.Tech – CSE (Data Science)",
          description: "Pragati Engineering College · Started in 2024."
        },
        { title: "Intermediate", description: "95.9%." },
        { title: "10th Standard", description: "94%." }
      ]
    },
    {
      id: "achievements",
      name: "Achievements",
      subtitle: "Milestones and recognition",
      color: 0xffd84a,
      position: [29, -3, -15],
      radius: 4.8,
      description: "Experiences, competitions and milestones along my journey.",
      items: [
        {
          title: "E Datum 2K26 – Data Vishleshana",
          description: "First Place."
        },
        {
          title: "TCS CodeVita",
          description: "Two problems accepted."
        },
        {
          title: "Hackathons",
          description: "Smart India Hackathon, Brainovision Hackathon, Hack With Hyderabad 3.0 and internal college hackathons."
        },
        {
          title: "Greenary Club",
          description: "Coordinator."
        }
      ]
    },
    {
      id: "certifications",
      name: "Certifications",
      subtitle: "Learning and certifications",
      color: 0x48e5b5,
      position: [37, 7, -48],
      radius: 4.3,
      description: "Courses and certifications that support my continuous learning.",
      items: [
        {
          title: "NPTEL Programming in Java",
          description: "Programming in Java certification."
        },
        {
          title: "Introduction to Quantum Computing",
          description: "Quantum Algorithms and Qiskit."
        },
        {
          title: "Privacy and Security in Online Social Media",
          description: "Certification."
        }
      ]
    }
  ]
};

/* =========================================================
   THREE.JS SCENE
   ========================================================= */

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02030b);
scene.fog = new THREE.FogExp2(0x02030b, 0.00055);

const camera = new THREE.PerspectiveCamera(
  58,
  window.innerWidth / window.innerHeight,
  0.1,
  1800
);

camera.position.set(0, 8, 55);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: "high-performance"
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

/* =========================================================
   LIGHTING
   ========================================================= */

scene.add(new THREE.AmbientLight(0x6677aa, 0.8));

const sunLight = new THREE.PointLight(0xffd5a0, 1800, 500, 1.6);
sunLight.position.set(0, 12, 8);
scene.add(sunLight);

const blueLight = new THREE.PointLight(0x367cff, 850, 320, 1.5);
blueLight.position.set(-35, 20, -35);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x9c55ff, 850, 350, 1.5);
purpleLight.position.set(35, -10, -40);
scene.add(purpleLight);

/* =========================================================
   RANDOM GENERATOR
   ========================================================= */

function seededRandom(seed) {
  let value = seed >>> 0;

  return function () {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

/* =========================================================
   STAR FIELD
   ========================================================= */

function createStars(count, spread, size, opacity, seed) {
  const random = seededRandom(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - 0.5) * spread;
    positions[i * 3 + 1] = (random() - 0.5) * spread;
    positions[i * 3 + 2] = (random() - 0.5) * spread;

    const brightness = 0.65 + random() * 0.35;

    colors[i * 3] = brightness * (0.75 + random() * 0.25);
    colors[i * 3 + 1] = brightness * (0.8 + random() * 0.2);
    colors[i * 3 + 2] = brightness;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size,
    vertexColors: true,
    transparent: true,
    opacity,
    sizeAttenuation: true,
    depthWrite: false
  });

  const stars = new THREE.Points(geometry, material);
  scene.add(stars);

  return stars;
}

const starLayers = [
  createStars(16000, 1100, 0.55, 0.9, 11),
  createStars(7000, 800, 0.9, 0.75, 22),
  createStars(2200, 500, 1.5, 0.9, 33)
];

/* =========================================================
   NEBULA CLOUDS — SOFT TRANSPARENT TEXTURES
   ========================================================= */

function createNebulaTexture(colorA, colorB, seed) {
  const size = 512;
  const random = seededRandom(seed);

  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;

  const ctx = c.getContext("2d");

  // Keep the canvas fully transparent initially.
  ctx.clearRect(0, 0, size, size);

  // Build overlapping soft cloud formations.
  for (let i = 0; i < 180; i++) {
    const x = random() * size;
    const y = random() * size;
    const radius = 25 + random() * 115;

    const gradient = ctx.createRadialGradient(
      x, y, 0,
      x, y, radius
    );

    const useFirst = random() > 0.5;

    gradient.addColorStop(
      0,
      useFirst
        ? colorA
        : colorB
    );

    gradient.addColorStop(
      0.3,
      useFirst
        ? "rgba(100,120,255,0.12)"
        : "rgba(180,100,255,0.12)"
    );

    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

function createNebula(
  x,
  y,
  z,
  scale,
  colorA,
  colorB,
  rotation,
  seed
) {
  const texture = createNebulaTexture(colorA, colorB, seed);

  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const cloud = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    material
  );

  cloud.position.set(x, y, z);
  cloud.scale.set(scale, scale * 0.7, 1);
  cloud.rotation.z = rotation;

  scene.add(cloud);

  return cloud;
}

const nebulaLayers = [
  createNebula(-40, 18, -110, 145,
    "rgba(100,50,220,0.10)",
    "rgba(40,100,220,0.08)", 0.3, 101),

  createNebula(42, -15, -145, 175,
    "rgba(30,130,255,0.10)",
    "rgba(70,50,200,0.08)", -0.4, 202),

  createNebula(0, 38, -175, 190,
    "rgba(180,55,180,0.09)",
    "rgba(90,40,180,0.08)", 0.2, 303),

  createNebula(-70, -30, -150, 120,
    "rgba(30,180,200,0.08)",
    "rgba(30,80,180,0.07)", -0.2, 404)
];

/* =========================================================
   PROCEDURAL PLANET TEXTURES
   ========================================================= */

function createPlanetTexture(baseColor, seed) {
  const width = 1024;
  const height = 512;
  const random = seededRandom(seed);

  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = width;
  textureCanvas.height = height;

  const ctx = textureCanvas.getContext("2d");
  const image = ctx.createImageData(width, height);
  const data = image.data;

  const base = new THREE.Color(baseColor);

  const offsetA = random() * 20;
  const offsetB = random() * 20;
  const offsetC = random() * 20;

  for (let y = 0; y < height; y++) {
    const v = y / height;

    for (let x = 0; x < width; x++) {
      const u = x / width;

      const n1 =
        Math.sin(u * 22 + offsetA) *
        Math.cos(v * 15 + offsetB);

      const n2 =
        Math.sin(u * 57 + v * 31 + offsetB) *
        Math.cos(v * 42 - u * 19);

      const n3 =
        Math.sin(u * 115 + offsetC) *
        Math.cos(v * 91 + offsetA);

      const n4 =
        Math.sin(u * 260 + v * 210 + offsetB) *
        Math.cos(v * 180 - u * 120);

      const terrain =
        n1 * 0.38 +
        n2 * 0.26 +
        n3 * 0.16 +
        n4 * 0.08 +
        (random() - 0.5) * 0.22;

      const polar = Math.abs(v - 0.5) * 2;
      const shade = 0.65 + terrain * 0.5 - polar * 0.09;

      const index = (y * width + x) * 4;

      data[index] = Math.max(
        0,
        Math.min(255, base.r * 255 * shade)
      );

      data[index + 1] = Math.max(
        0,
        Math.min(255, base.g * 255 * shade)
      );

      data[index + 2] = Math.max(
        0,
        Math.min(255, base.b * 255 * shade)
      );

      data[index + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);

  // Fine surface details.
  for (let i = 0; i < 180; i++) {
    const x = random() * width;
    const y = random() * height;
    const length = 5 + random() * 65;

    ctx.strokeStyle = random() > 0.5
      ? "rgba(255,255,255,0.035)"
      : "rgba(0,0,0,0.045)";

    ctx.lineWidth = 1 + random() * 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + length, y + (random() - 0.5) * 12);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  return texture;
}

/* =========================================================
   ATMOSPHERE
   ========================================================= */

function createAtmosphere(radius, color) {
  const geometry = new THREE.SphereGeometry(
    radius * 1.12,
    96,
    96
  );

  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: {
        value: new THREE.Color(color)
      }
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
      varying vec3 vNormal;
      varying vec3 vViewPosition;

      void main() {
        vec3 viewDirection = normalize(vViewPosition);

        float intensity = pow(
          1.0 - max(dot(normalize(vNormal), viewDirection), 0.0),
          2.4
        );

        gl_FragColor = vec4(
          glowColor,
          intensity * 0.65
        );
      }
    `,

    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false
  });

  return new THREE.Mesh(geometry, material);
}

/* =========================================================
   PLANET RINGS
   ========================================================= */

function createPlanetRing(radius, color) {
  const geometry = new THREE.RingGeometry(
    radius * 1.35,
    radius * 2.05,
    180
  );

  const material = new THREE.MeshStandardMaterial({
    color,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.68,
    roughness: 0.9,
    metalness: 0.25
  });

  const ring = new THREE.Mesh(geometry, material);
  ring.rotation.x = Math.PI / 2.35;
  ring.rotation.y = 0.12;

  return ring;
}

/* =========================================================
   PLANET CREATION
   ========================================================= */

const planetMeshes = [];
const planetGroups = [];

function createPlanet(info, index) {
  const group = new THREE.Group();

  group.position.set(...info.position);
  scene.add(group);

  const geometry = new THREE.SphereGeometry(
    info.radius,
    128,
    128
  );

  const texture = createPlanetTexture(
    info.color,
    index + 100
  );

  const material = new THREE.MeshStandardMaterial({
    map: texture,
    bumpMap: texture,
    bumpScale: 0.12,
    roughness: 0.88,
    metalness: 0.025
  });

  const planet = new THREE.Mesh(geometry, material);
  planet.rotation.z = 0.08;
  group.add(planet);

  group.add(createAtmosphere(info.radius, info.color));

  const outerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(info.radius * 1.19, 64, 64),
    new THREE.MeshBasicMaterial({
      color: info.color,
      transparent: true,
      opacity: 0.035,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  group.add(outerGlow);

  if ([1, 3, 4].includes(index)) {
    group.add(createPlanetRing(info.radius, info.color));
  }

  if ([0, 2, 4].includes(index)) {
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(info.radius * 0.16, 48, 48),
      new THREE.MeshStandardMaterial({
        color: 0xb9bdca,
        roughness: 1
      })
    );

    moon.userData.orbitRadius = info.radius * 1.8;
    moon.userData.orbitSpeed = 0.35 + index * 0.1;
    moon.userData.orbitAngle = Math.random() * Math.PI * 2;
    moon.userData.isMoon = true;

    moon.position.set(
      moon.userData.orbitRadius,
      info.radius * 0.3,
      0
    );

    group.add(moon);
  }

  planet.userData.planetInfo = info;

  planetMeshes.push(planet);
  planetGroups.push(group);
}

portfolio.planets.forEach(createPlanet);

/* =========================================================
   ORBIT PATHS
   ========================================================= */

function createOrbit(info) {
  const points = [];

  const radius = Math.sqrt(
    info.position[0] ** 2 +
    info.position[2] ** 2
  );

  for (let i = 0; i <= 240; i++) {
    const angle = (i / 240) * Math.PI * 2;

    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        info.position[1] * 0.15,
        Math.sin(angle) * radius
      )
    );
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  const material = new THREE.LineBasicMaterial({
    color: info.color,
    transparent: true,
    opacity: 0.2
  });

  const orbit = new THREE.Line(geometry, material);
  scene.add(orbit);
}

portfolio.planets.forEach(createOrbit);

/* =========================================================
   CENTRAL GALACTIC CORE
   ========================================================= */

const centralStar = new THREE.Mesh(
  new THREE.SphereGeometry(3.8, 96, 96),
  new THREE.MeshBasicMaterial({
    color: 0xffd49a
  })
);

centralStar.position.set(0, 0, -12);
scene.add(centralStar);

const centralGlow = new THREE.PointLight(
  0xffa94d,
  2500,
  220
);

centralGlow.position.copy(centralStar.position);
scene.add(centralGlow);

const coreCanvas = document.createElement("canvas");
coreCanvas.width = 256;
coreCanvas.height = 256;

const coreCtx = coreCanvas.getContext("2d");

const coreGradient = coreCtx.createRadialGradient(
  128, 128, 0,
  128, 128, 128
);

coreGradient.addColorStop(0, "rgba(255,245,220,0.9)");
coreGradient.addColorStop(0.15, "rgba(255,190,100,0.55)");
coreGradient.addColorStop(0.4, "rgba(255,110,50,0.2)");
coreGradient.addColorStop(1, "rgba(255,80,20,0)");

coreCtx.fillStyle = coreGradient;
coreCtx.fillRect(0, 0, 256, 256);

const coreSprite = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(coreCanvas),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
);

coreSprite.position.copy(centralStar.position);
coreSprite.scale.set(35, 35, 1);
scene.add(coreSprite);

/* =========================================================
   GALAXY DUST
   ========================================================= */

function createGalaxyDust() {
  const count = 12000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const random = seededRandom(456);

  const colorA = new THREE.Color(0x6b45ff);
  const colorB = new THREE.Color(0x29a8ff);
  const colorC = new THREE.Color(0xff69c8);

  for (let i = 0; i < count; i++) {
    const radius = 22 + random() * 125;
    const angle = random() * Math.PI * 2;
    const arm = Math.floor(random() * 4);

    const spiral = angle + arm * Math.PI / 2;
    const spread = (random() - 0.5) * 18;

    positions[i * 3] =
      Math.cos(spiral) * radius + spread;

    positions[i * 3 + 1] =
      (random() - 0.5) * 28;

    positions[i * 3 + 2] =
      Math.sin(spiral) * radius + spread;

    const choice = random();

    const color = choice < 0.33
      ? colorA
      : choice < 0.66
        ? colorB
        : colorC;

    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  const material = new THREE.PointsMaterial({
    size: 0.8,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const dust = new THREE.Points(geometry, material);
  scene.add(dust);

  return dust;
}

const galaxyDust = createGalaxyDust();

/* =========================================================
   PLANET INFORMATION PANEL
   ========================================================= */

let activePlanet = null;

function showPlanetPanel(info) {
  if (!panel || !panelContent) return;

  activePlanet = info;

  const index = portfolio.planets.indexOf(info) + 1;

  if (panelIndex) {
    panelIndex.textContent =
      `PLANET ${String(index).padStart(2, "0")} / 05`;
  }

  panelContent.innerHTML = `
    <div class="panel-kicker">${info.subtitle.toUpperCase()}</div>

    <h2>${info.name}</h2>

    <p class="panel-intro">${info.description}</p>

    <div class="content-list">
      ${info.items.map((item, itemIndex) => `
        <article class="content-card">
          <h3>
            <span style="color:#8cecff;font-family:monospace;margin-right:8px">
              ${String(itemIndex + 1).padStart(2, "0")}
            </span>
            ${item.title}
          </h3>

          <p>${item.description}</p>
        </article>
      `).join("")}
    </div>
  `;

  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");

  if (heroCopy) {
    heroCopy.classList.add("hidden");
  }

  if (planetHint) {
    planetHint.style.opacity = "0";
  }
}

/* =========================================================
   CAMERA FLIGHT SYSTEM
   ========================================================= */

const clock = new THREE.Clock();
const cameraTarget = new THREE.Vector3(0, 0, 0);

let flying = false;
let flightStart = 0;
const flightDuration = 2.6;

const startCameraPosition = new THREE.Vector3();
const endCameraPosition = new THREE.Vector3();

const startTargetPosition = new THREE.Vector3();
const endTargetPosition = new THREE.Vector3();

let returnFlight = false;

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function startCameraFlight(info) {
  if (flying) return;

  // CRITICAL FIX:
  // Save the selected planet before starting the camera flight.
  // The flight completion function needs this value to open the panel.
  activePlanet = info;

  const target = new THREE.Vector3(...info.position);

  startCameraPosition.copy(camera.position);
  startTargetPosition.copy(cameraTarget);

  const direction = new THREE.Vector3(0.18, 0.16, 1).normalize();

  endCameraPosition.copy(
    target.clone().add(
      direction.multiplyScalar(info.radius * 3.3)
    )
  );

  endTargetPosition.copy(target);

  flying = true;
  returnFlight = false;
  flightStart = clock.elapsedTime;

  if (flightOverlay) {
    flightOverlay.classList.add("active");
  }

  if (flightLabel) {
    flightLabel.textContent =
      `TRAVELLING TO ${info.name.toUpperCase()}`;
  }

  document.querySelectorAll(".planet-nav button").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.planet === info.id
    );
  });

  if (panel) {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }
}

function returnToGalaxy() {
  if (flying) return;

  startCameraPosition.copy(camera.position);
  startTargetPosition.copy(cameraTarget);

  endCameraPosition.set(0, 8, 55);
  endTargetPosition.set(0, 0, 0);

  flying = true;
  returnFlight = true;
  flightStart = clock.elapsedTime;

  if (panel) {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }

  if (heroCopy) {
    heroCopy.classList.remove("hidden");
  }

  if (flightOverlay) {
    flightOverlay.classList.add("active");
  }

  if (flightLabel) {
    flightLabel.textContent = "RETURNING TO THE GALAXY";
  }

  if (planetHint) {
    planetHint.style.opacity = "1";
  }

  activePlanet = null;

  document.querySelectorAll(".planet-nav button").forEach(button => {
    button.classList.remove("selected");
  });
}

function updateCameraFlight() {
  if (!flying) return;

  const elapsed = clock.elapsedTime - flightStart;
  const progress = Math.min(elapsed / flightDuration, 1);
  const eased = easeInOutCubic(progress);

  camera.position.lerpVectors(
    startCameraPosition,
    endCameraPosition,
    eased
  );

  cameraTarget.lerpVectors(
    startTargetPosition,
    endTargetPosition,
    eased
  );

  camera.lookAt(cameraTarget);

  if (progress >= 1) {
    flying = false;

    if (flightOverlay) {
      flightOverlay.classList.remove("active");
    }

    if (!returnFlight && activePlanet) {
      showPlanetPanel(activePlanet);
    }
  }
}

/* =========================================================
   PLANET SELECTION AND RAYCASTING
   ========================================================= */

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let pointerDown = false;
let dragged = false;

let pointerStartX = 0;
let pointerStartY = 0;

let previousMouseX = 0;
let previousMouseY = 0;

function selectPlanet(info) {
  if (!info || flying || activePlanet) return;

  startCameraFlight(info);
}

function handlePointerDown(event) {
  if (event.button !== undefined && event.button !== 0) return;

  pointerDown = true;
  dragged = false;

  pointerStartX = event.clientX;
  pointerStartY = event.clientY;

  previousMouseX = event.clientX;
  previousMouseY = event.clientY;
}

function handlePointerMove(event) {
  cursorX = event.clientX;
  cursorY = event.clientY;

  if (!pointerDown) return;

  const dx = event.clientX - pointerStartX;
  const dy = event.clientY - pointerStartY;

  if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
    dragged = true;
  }

  if (dragged && !flying && !activePlanet) {
    rotateCamera(event);
  }
}

function handlePointerUp() {
  pointerDown = false;
}

function handleCanvasClick(event) {
  if (dragged || flying || activePlanet) return;

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const hits = raycaster.intersectObjects(planetMeshes, false);

  if (hits.length > 0) {
    const info = hits[0].object.userData.planetInfo;

    if (info) {
      selectPlanet(info);
    }
  }
}

canvas.addEventListener("pointerdown", handlePointerDown);
window.addEventListener("pointermove", handlePointerMove);
window.addEventListener("pointerup", handlePointerUp);
window.addEventListener("pointercancel", handlePointerUp);
canvas.addEventListener("click", handleCanvasClick);

/* =========================================================
   DRAG TO ROTATE THE UNIVERSE
   ========================================================= */

let orbitYaw = 0;
let orbitPitch = 0;

// Start orbit values from the initial camera position.
{
  const initialOffset = camera.position.clone().sub(cameraTarget);
  const initialSpherical = new THREE.Spherical().setFromVector3(initialOffset);

  orbitYaw = initialSpherical.theta;
  orbitPitch = Math.PI / 2 - initialSpherical.phi;
}

function rotateCamera(event) {
  const dx = event.clientX - previousMouseX;
  const dy = event.clientY - previousMouseY;

  previousMouseX = event.clientX;
  previousMouseY = event.clientY;

  orbitYaw -= dx * 0.004;
  orbitPitch += dy * 0.003;

  orbitPitch = THREE.MathUtils.clamp(
    orbitPitch,
    -0.75,
    0.75
  );

  const offset = camera.position.clone().sub(cameraTarget);
  const spherical = new THREE.Spherical().setFromVector3(offset);

  spherical.theta = orbitYaw;
  spherical.phi = Math.PI / 2 - orbitPitch;

  spherical.phi = THREE.MathUtils.clamp(
    spherical.phi,
    0.35,
    Math.PI - 0.35
  );

  offset.setFromSpherical(spherical);

  camera.position.copy(cameraTarget).add(offset);
  camera.lookAt(cameraTarget);
}

/* =========================================================
   PLANET NAVIGATION BUTTONS
   ========================================================= */

document.querySelectorAll(".planet-nav button").forEach(button => {
  button.addEventListener("click", () => {
    const info = portfolio.planets.find(
      planet => planet.id === button.dataset.planet
    );

    if (info) {
      selectPlanet(info);
    }
  });
});

if (closePanel) {
  closePanel.addEventListener("click", returnToGalaxy);
}

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    selectPlanet(portfolio.planets[0]);
  });
}

/* =========================================================
   MOUSE WHEEL / TRACKPAD ZOOM
   ========================================================= */

let zoomVelocity = 0;

window.addEventListener("wheel", event => {
  if (flying || activePlanet) return;

  zoomVelocity += event.deltaY * 0.002;
  zoomVelocity = THREE.MathUtils.clamp(zoomVelocity, -2, 2);
}, { passive: true });

/* =========================================================
   SHOOTING-STAR CURSOR
   ========================================================= */

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

let smoothX = cursorX;
let smoothY = cursorY;

const cursorTrail = [];
const MAX_TRAIL = 65;

function resizeMeteorCanvas() {
  if (!meteorCanvas || !meteorContext) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  meteorCanvas.width = window.innerWidth * ratio;
  meteorCanvas.height = window.innerHeight * ratio;

  meteorCanvas.style.width = `${window.innerWidth}px`;
  meteorCanvas.style.height = `${window.innerHeight}px`;

  meteorContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeMeteorCanvas();
window.addEventListener("resize", resizeMeteorCanvas);

function drawShootingCursor() {
  if (!meteorContext) return;

  smoothX += (cursorX - smoothX) * 0.4;
  smoothY += (cursorY - smoothY) * 0.4;

  cursorTrail.push({
    x: smoothX,
    y: smoothY,
    life: 1
  });

  if (cursorTrail.length > MAX_TRAIL) {
    cursorTrail.shift();
  }

  meteorContext.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  for (let i = 0; i < cursorTrail.length; i++) {
    const point = cursorTrail[i];

    point.life *= 0.965;

    const progress = i / cursorTrail.length;

    meteorContext.beginPath();

    meteorContext.fillStyle =
      `rgba(100,190,255,${progress * point.life * 0.7})`;

    meteorContext.arc(
      point.x,
      point.y,
      1 + progress * 5,
      0,
      Math.PI * 2
    );

    meteorContext.fill();
  }

  meteorContext.save();

  meteorContext.shadowBlur = 32;
  meteorContext.shadowColor = "#65caff";

  const gradient = meteorContext.createRadialGradient(
    smoothX,
    smoothY,
    0,
    smoothX,
    smoothY,
    20
  );

  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.2, "rgba(155,230,255,0.95)");
  gradient.addColorStop(0.55, "rgba(65,160,255,0.35)");
  gradient.addColorStop(1, "rgba(40,130,255,0)");

  meteorContext.fillStyle = gradient;
  meteorContext.beginPath();
  meteorContext.arc(smoothX, smoothY, 20, 0, Math.PI * 2);
  meteorContext.fill();

  meteorContext.restore();
}

/* =========================================================
   RANDOM METEORS
   ========================================================= */

const meteors = [];

function createMeteor() {
  meteors.push({
    x: Math.random() * window.innerWidth,
    y: -40,
    vx: 7 + Math.random() * 8,
    vy: 5 + Math.random() * 7,
    life: 1,
    length: 80 + Math.random() * 110
  });
}

function updateMeteors(delta) {
  if (!meteorContext) return;

  if (Math.random() < 0.009) {
    createMeteor();
  }

  for (let i = meteors.length - 1; i >= 0; i--) {
    const meteor = meteors[i];

    meteor.x += meteor.vx * delta * 60;
    meteor.y += meteor.vy * delta * 60;
    meteor.life -= delta * 0.25;

    const gradient = meteorContext.createLinearGradient(
      meteor.x,
      meteor.y,
      meteor.x - meteor.length,
      meteor.y - meteor.length * 0.6
    );

    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.25, "rgba(130,210,255,0.6)");
    gradient.addColorStop(1, "rgba(90,150,255,0)");

    meteorContext.beginPath();
    meteorContext.strokeStyle = gradient;
    meteorContext.lineWidth = 2.5;
    meteorContext.moveTo(meteor.x, meteor.y);

    meteorContext.lineTo(
      meteor.x - meteor.length,
      meteor.y - meteor.length * 0.6
    );

    meteorContext.stroke();

    if (
      meteor.life <= 0 ||
      meteor.x > window.innerWidth + 200 ||
      meteor.y > window.innerHeight + 200
    ) {
      meteors.splice(i, 1);
    }
  }
}

/* =========================================================
   TOAST MESSAGE
   ========================================================= */

let toastTimer = null;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =========================================================
   ANIMATION LOOP
   ========================================================= */

let animationTime = 0;
let motionEnabled = true;

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  animationTime += delta;

  if (motionEnabled) {
    // Background stars.
    starLayers.forEach((stars, index) => {
      stars.rotation.y += delta * (0.003 + index * 0.001);
      stars.rotation.x += delta * 0.0005;
    });

    // Galaxy movement.
    galaxyDust.rotation.y += delta * 0.012;
    galaxyDust.rotation.z += delta * 0.002;

    // Nebula planes deliberately do not rotate.
    // Their transparent textures prevent square-shaped edges.

    centralStar.rotation.y += delta * 0.15;

    // Planets and their moons.
    planetGroups.forEach((group, index) => {
      group.children.forEach(child => {
        if (child.userData.isMoon) {
          child.userData.orbitAngle +=
            delta * child.userData.orbitSpeed;

          child.position.x =
            Math.cos(child.userData.orbitAngle) *
            child.userData.orbitRadius;

          child.position.z =
            Math.sin(child.userData.orbitAngle) *
            child.userData.orbitRadius;
        }
      });

      const planet = planetMeshes[index];

      planet.rotation.y += delta * (0.08 + index * 0.015);

      group.position.y =
        portfolio.planets[index].position[1] +
        Math.sin(animationTime * 0.45 + index) * 0.25;
    });

    galaxyDust.material.opacity =
      0.62 + Math.sin(animationTime * 0.5) * 0.08;

    updateMeteors(delta);
  }

  // Zoom.
  if (!flying && !activePlanet) {
    camera.position.z += zoomVelocity;
    zoomVelocity *= 0.88;

    const offset = camera.position.clone().sub(cameraTarget);
    const distance = offset.length();

    if (distance < 22) {
      offset.setLength(22);
    } else if (distance > 115) {
      offset.setLength(115);
    }

    camera.position.copy(cameraTarget).add(offset);
    camera.lookAt(cameraTarget);
  }

  updateCameraFlight();
  drawShootingCursor();

  renderer.render(scene, camera);
}

animate();

/* =========================================================
   RESPONSIVE RESIZE
   ========================================================= */

function resizeScene() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  resizeMeteorCanvas();
}

window.addEventListener("resize", resizeScene);

/* =========================================================
   REDUCED MOTION CONTROL
   ========================================================= */

if (motionToggle) {
  motionToggle.addEventListener("click", () => {
    motionEnabled = !motionEnabled;

    document.body.classList.toggle(
      "reduced",
      !motionEnabled
    );

    motionToggle.setAttribute(
      "aria-pressed",
      String(!motionEnabled)
    );

    const label = motionToggle.querySelector(".motion-label");

    if (label) {
      label.textContent = motionEnabled
        ? "MOTION ON"
        : "MOTION OFF";
    }

    showToast(
      motionEnabled
        ? "MOTION ENABLED"
        : "REDUCED MOTION ENABLED"
    );
  });
}

/* =========================================================
   INITIALIZATION
   ========================================================= */

showToast("DRAG TO ORBIT · SCROLL TO ZOOM");

console.log("Kowshik's 3D portfolio initialized successfully.");
console.log("Five planets created:", planetMeshes.length);
