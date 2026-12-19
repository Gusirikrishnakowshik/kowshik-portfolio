import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const canvas = document.querySelector("#space");

if (!canvas) {
  throw new Error('Canvas element "#space" was not found.');
}

// --------------------------------------------------
// PORTFOLIO INFORMATION
// --------------------------------------------------

const portfolio = {
  name: "Gusiri Krishna Kowshik",

  planets: [
    {
      id: "projects",
      name: "Projects",
      subtitle: "Things I have built",
      color: 0x39bfff,
      position: [-24, 3, -8],
      radius: 5.2,
      description: "My project universe",
      items: [
        {
          title: "AttendIQ",
          description:
            "An intelligent attendance management concept using face recognition, classroom-wide attendance, and teacher-reviewed individual attendance."
        },
        {
          title: "MINEGUARD",
          description:
            "An IoT-based mining safety concept focused on iron-ore dumper haul roads."
        },
        {
          title: "HydroNest",
          description:
            "An AI-assisted hydroponics concept for smarter plant growth."
        },
        {
          title: "SafeReturn Smart Classroom",
          description:
            "An Android and Firebase-based smart classroom solution."
        },
        {
          title: "Smart Parking Allocation",
          description:
            "A smart parking allocation concept."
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
      description: "My technical skill set",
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
      description: "My educational background",
      items: [
        {
          title: "B.Tech – CSE (Data Science)",
          description: "Pragati Engineering College · Started in 2024."
        },
        {
          title: "Intermediate",
          description: "95.9%"
        },
        {
          title: "10th Standard",
          description: "94%"
        }
      ]
    },

    {
      id: "achievements",
      name: "Achievements",
      subtitle: "Milestones and recognition",
      color: 0xffd84a,
      position: [29, -3, -15],
      radius: 4.8,
      description: "My achievements",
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
          description:
            "Smart India Hackathon, Brainovision Hackathon, Hack With Hyderabad 3.0 and internal college hackathons."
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
      description: "My certifications",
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

// --------------------------------------------------
// THREE.JS SCENE
// --------------------------------------------------

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02030b);
scene.fog = new THREE.FogExp2(0x02030b, 0.0018);

const camera = new THREE.PerspectiveCamera(
  60,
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
renderer.toneMappingExposure = 1.25;

// --------------------------------------------------
// LIGHTING
// --------------------------------------------------

scene.add(new THREE.AmbientLight(0x6476aa, 0.55));

const sunLight = new THREE.PointLight(0xffd6a0, 1800, 400);
sunLight.position.set(0, 12, 8);
scene.add(sunLight);

const blueLight = new THREE.PointLight(0x367cff, 500, 250);
blueLight.position.set(-35, 20, -35);
scene.add(blueLight);

const purpleLight = new THREE.PointLight(0x9c55ff, 600, 250);
purpleLight.position.set(35, -10, -40);
scene.add(purpleLight);

// --------------------------------------------------
// STAR FIELD
// --------------------------------------------------

function createStars(count, spread, size, opacity) {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size,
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
  createStars(12000, 900, 0.55, 0.9),
  createStars(6000, 650, 0.9, 0.7),
  createStars(1800, 450, 1.5, 0.85)
];

// --------------------------------------------------
// PROCEDURAL NEBULA
// --------------------------------------------------

function createNebula(color, x, y, z, scale, opacity) {
  const geometry = new THREE.PlaneGeometry(1, 1);

  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const nebula = new THREE.Mesh(geometry, material);
  nebula.position.set(x, y, z);
  nebula.scale.set(scale, scale * 0.55, 1);
  scene.add(nebula);

  return nebula;
}

const nebulaLayers = [
  createNebula(0x352078, -30, 12, -100, 110, 0.16),
  createNebula(0x123b8a, 35, -15, -130, 140, 0.13),
  createNebula(0x7b236e, 0, 35, -160, 160, 0.10),
  createNebula(0x174f78, -65, -30, -140, 100, 0.12)
];

// --------------------------------------------------
// PROCEDURAL PLANET TEXTURES
// --------------------------------------------------

function createPlanetTexture(baseColor, seed = 1) {
  const width = 2048;
  const height = 1024;

  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = width;
  textureCanvas.height = height;

  const context = textureCanvas.getContext("2d");

  const image = context.createImageData(width, height);
  const data = image.data;

  const base = new THREE.Color(baseColor);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const wave1 = Math.sin(
        (x * 0.008 + y * 0.004 + seed) * 2
      );

      const wave2 = Math.sin(
        (x * 0.017 - y * 0.009 + seed * 3) * 3
      );

      const wave3 = Math.sin(
        (x * 0.003 + y * 0.014 + seed * 5) * 4
      );

      const noise = Math.random() * 0.25;

      const variation =
        0.72 +
        wave1 * 0.10 +
        wave2 * 0.07 +
        wave3 * 0.06 +
        noise;

      const index = (y * width + x) * 4;

      data[index] = Math.min(255, base.r * 255 * variation);
      data[index + 1] = Math.min(255, base.g * 255 * variation);
      data[index + 2] = Math.min(255, base.b * 255 * variation);
      data[index + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  return texture;
}

// --------------------------------------------------
// PLANET MATERIALS
// --------------------------------------------------

function createPlanetMaterial(color, seed) {
  const texture = createPlanetTexture(color, seed);

  return new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.88,
    metalness: 0.02
  });
}
// --------------------------------------------------
// PLANET CREATION
// --------------------------------------------------

const planetMeshes = [];
const planetGroups = [];

function createAtmosphere(radius, color, opacity) {
  const geometry = new THREE.SphereGeometry(
    radius * 1.08,
    96,
    96
  );

  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  return new THREE.Mesh(geometry, material);
}

function createPlanetRing(radius, color) {
  const geometry = new THREE.RingGeometry(
    radius * 1.35,
    radius * 2.05,
    160
  );

  const material = new THREE.MeshStandardMaterial({
    color,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.72,
    roughness: 0.8,
    metalness: 0.2
  });

  const ring = new THREE.Mesh(geometry, material);
  ring.rotation.x = Math.PI / 2.4;

  return ring;
}

function createPlanet(info, index) {
  const group = new THREE.Group();

  group.position.set(
    info.position[0],
    info.position[1],
    info.position[2]
  );

  scene.add(group);

  const geometry = new THREE.SphereGeometry(
    info.radius,
    128,
    128
  );

  const material = createPlanetMaterial(
    info.color,
    index + 1
  );

  const planet = new THREE.Mesh(geometry, material);

  planet.rotation.z = 0.08;
  group.add(planet);

  // Atmosphere
  const atmosphere = createAtmosphere(
    info.radius,
    info.color,
    0.18
  );

  group.add(atmosphere);

  // Second atmospheric glow
  const outerGlow = createAtmosphere(
    info.radius * 1.1,
    info.color,
    0.07
  );

  group.add(outerGlow);

  // Rings for selected planets
  if (index === 1 || index === 3 || index === 4) {
    const ring = createPlanetRing(
      info.radius,
      info.color
    );

    group.add(ring);
  }

  // Small orbiting moon
  if (index === 0 || index === 2 || index === 4) {
    const moonGeometry = new THREE.SphereGeometry(
      info.radius * 0.16,
      32,
      32
    );

    const moonMaterial = new THREE.MeshStandardMaterial({
      color: 0xb9bdca,
      roughness: 1
    });

    const moon = new THREE.Mesh(
      moonGeometry,
      moonMaterial
    );

    moon.position.set(
      info.radius * 1.8,
      info.radius * 0.3,
      0
    );

    group.add(moon);

    moon.userData.orbitRadius = info.radius * 1.8;
    moon.userData.orbitSpeed = 0.5 + index * 0.15;
    moon.userData.orbitAngle = Math.random() * Math.PI * 2;
    moon.userData.isMoon = true;
  }

  planet.userData.planetInfo = info;
  planet.userData.isPlanet = true;

  planetMeshes.push(planet);
  planetGroups.push(group);

  return group;
}

portfolio.planets.forEach((planet, index) => {
  createPlanet(planet, index);
});

// --------------------------------------------------
// ORBIT PATHS
// --------------------------------------------------

function createOrbit(info) {
  const points = [];

  const radius = Math.sqrt(
    info.position[0] * info.position[0] +
    info.position[2] * info.position[2]
  );

  for (let i = 0; i <= 180; i++) {
    const angle = (i / 180) * Math.PI * 2;

    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        info.position[1] * 0.15,
        Math.sin(angle) * radius
      )
    );
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(
    points
  );

  const material = new THREE.LineBasicMaterial({
    color: info.color,
    transparent: true,
    opacity: 0.18
  });

  const orbit = new THREE.Line(geometry, material);

  scene.add(orbit);
}

portfolio.planets.forEach(createOrbit);

// --------------------------------------------------
// CENTRAL GALACTIC STAR
// --------------------------------------------------

const centralGeometry = new THREE.SphereGeometry(
  3.8,
  64,
  64
);

const centralMaterial = new THREE.MeshBasicMaterial({
  color: 0xffd49a
});

const centralStar = new THREE.Mesh(
  centralGeometry,
  centralMaterial
);

centralStar.position.set(0, 0, -12);
scene.add(centralStar);

const centralGlow = new THREE.PointLight(
  0xffa94d,
  2500,
  180
);

centralGlow.position.copy(centralStar.position);
scene.add(centralGlow);

// --------------------------------------------------
// DISTANT GALAXY PARTICLES
// --------------------------------------------------

function createGalaxyDust() {
  const count = 9000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colorA = new THREE.Color(0x6b45ff);
  const colorB = new THREE.Color(0x29a8ff);
  const colorC = new THREE.Color(0xff69c8);

  for (let i = 0; i < count; i++) {
    const radius = 25 + Math.random() * 120;
    const angle = Math.random() * Math.PI * 2;

    const arm = Math.floor(Math.random() * 4);
    const spiral = angle + arm * Math.PI / 2;

    const spread = (Math.random() - 0.5) * 18;

    positions[i * 3] =
      Math.cos(spiral) * radius + spread;

    positions[i * 3 + 1] =
      (Math.random() - 0.5) * 28;

    positions[i * 3 + 2] =
      Math.sin(spiral) * radius + spread;

    const colorChoice = Math.random();

    const color =
      colorChoice < 0.33
        ? colorA
        : colorChoice < 0.66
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
    size: 0.7,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const dust = new THREE.Points(geometry, material);

  scene.add(dust);

  return dust;
}

const galaxyDust = createGalaxyDust();

// --------------------------------------------------
// PLANET INFORMATION PANEL
// --------------------------------------------------

const panel = document.querySelector("#planet-panel");
const panelIndex = document.querySelector("#panel-index");
const panelContent = document.querySelector("#panel-content");
const closePanel = document.querySelector("#close-panel");

const heroCopy = document.querySelector(".hero-copy");
const planetHint = document.querySelector("#planet-hint");
const flightOverlay = document.querySelector("#flight-overlay");
const flightLabel = document.querySelector("#flight-label");

let activePlanet = null;

function showPlanetPanel(info) {
  if (!panel || !panelContent) return;

  activePlanet = info;

  if (panelIndex) {
    panelIndex.textContent = info.name;
  }

  panelContent.innerHTML = `
    <h2>${info.name}</h2>
    <p>${info.description}</p>

    <div class="planet-items">
      ${info.items.map((item, index) => `
        <article class="planet-item">
          <span class="item-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `;

  panel.classList.add("active");
  panel.setAttribute("aria-hidden", "false");

  if (heroCopy) {
    heroCopy.classList.add("hidden");
  }

  if (planetHint) {
    planetHint.style.opacity = "0";
  }
}

// --------------------------------------------------
// CAMERA FLIGHT ANIMATION
// --------------------------------------------------

const clock = new THREE.Clock();

const cameraTarget = new THREE.Vector3(0, 0, 0);

let flying = false;
let flightStart = 0;
let flightDuration = 2.4;

let startCameraPosition = new THREE.Vector3();
let endCameraPosition = new THREE.Vector3();

let startTargetPosition = new THREE.Vector3();
let endTargetPosition = new THREE.Vector3();

let returnFlight = false;

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

function startCameraFlight(info) {
  const target = new THREE.Vector3(...info.position);

  startCameraPosition.copy(camera.position);
  startTargetPosition.copy(cameraTarget);

  const direction = new THREE.Vector3(0.2, 0.15, 1);

  endCameraPosition.copy(
    target.clone().add(
      direction.multiplyScalar(info.radius * 3.2)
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
    flightLabel.textContent = `TRAVELLING TO ${info.name.toUpperCase()}`;
  }

  const navButtons = document.querySelectorAll(
    ".planet-nav button"
  );

  navButtons.forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.planet === info.id
    );
  });

  if (panel) {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
  }
}

function returnToGalaxy() {
  startCameraPosition.copy(camera.position);
  startTargetPosition.copy(cameraTarget);

  endCameraPosition.set(0, 8, 55);
  endTargetPosition.set(0, 0, 0);

  flying = true;
  returnFlight = true;
  flightStart = clock.elapsedTime;

  if (panel) {
    panel.classList.remove("active");
    panel.setAttribute("aria-hidden", "true");
  }

  if (heroCopy) {
    heroCopy.classList.remove("hidden");
  }

  if (flightOverlay) {
    flightOverlay.classList.remove("active");
  }

  if (planetHint) {
    planetHint.style.opacity = "1";
  }

  activePlanet = null;

  document.querySelectorAll(".planet-nav button").forEach(
    button => button.classList.remove("selected")
  );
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
// --------------------------------------------------
// PLANET CLICK DETECTION
// --------------------------------------------------

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let pointerDown = false;
let pointerStartX = 0;
let pointerStartY = 0;
let dragged = false;

function selectPlanet(info) {
  if (flying) return;

  startCameraFlight(info);
}

function handlePointerDown(event) {
  pointerDown = true;
  dragged = false;

  pointerStartX = event.clientX;
  pointerStartY = event.clientY;
}

function handlePointerMove(event) {
  if (
    pointerDown &&
    (
      Math.abs(event.clientX - pointerStartX) > 6 ||
      Math.abs(event.clientY - pointerStartY) > 6
    )
  ) {
    dragged = true;
  }

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

function handlePointerUp() {
  pointerDown = false;
}

function handleCanvasClick(event) {
  if (dragged || flying) return;

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersections = raycaster.intersectObjects(
    planetMeshes,
    false
  );

  if (intersections.length > 0) {
    const info = intersections[0].object.userData.planetInfo;

    if (info) {
      selectPlanet(info);
    }
  }
}

canvas.addEventListener("pointerdown", handlePointerDown);
window.addEventListener("pointermove", handlePointerMove);
window.addEventListener("pointerup", handlePointerUp);
canvas.addEventListener("click", handleCanvasClick);

// --------------------------------------------------
// PLANET NAVIGATION BUTTONS
// --------------------------------------------------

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

// --------------------------------------------------
// RETURN BUTTON
// --------------------------------------------------

if (closePanel) {
  closePanel.addEventListener("click", returnToGalaxy);
}

const exploreButton = document.querySelector("#explore-btn");

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    if (portfolio.planets.length > 0) {
      selectPlanet(portfolio.planets[0]);
    }
  });
}

// --------------------------------------------------
// MOUSE WHEEL CAMERA ZOOM
// --------------------------------------------------

let zoomVelocity = 0;

window.addEventListener(
  "wheel",
  event => {
    if (flying || activePlanet) return;

    zoomVelocity += event.deltaY * 0.002;
    zoomVelocity = THREE.MathUtils.clamp(
      zoomVelocity,
      -2,
      2
    );
  },
  { passive: true }
);

// --------------------------------------------------
// DRAG CAMERA ROTATION
// --------------------------------------------------

let dragging = false;
let previousMouseX = 0;
let previousMouseY = 0;

canvas.addEventListener("pointerdown", event => {
  dragging = true;
  previousMouseX = event.clientX;
  previousMouseY = event.clientY;
});

window.addEventListener("pointerup", () => {
  dragging = false;
});

window.addEventListener("pointermove", event => {
  if (!dragging || flying || activePlanet) return;

  const deltaX = event.clientX - previousMouseX;
  const deltaY = event.clientY - previousMouseY;

  previousMouseX = event.clientX;
  previousMouseY = event.clientY;

  camera.position.x -= deltaX * 0.035;
  camera.position.y += deltaY * 0.035;

  camera.lookAt(cameraTarget);
});

// --------------------------------------------------
// SHOOTING STAR CURSOR
// --------------------------------------------------

let meteorCanvas = document.querySelector("#meteor-canvas");

if (!meteorCanvas) {
  meteorCanvas = document.createElement("canvas");
  meteorCanvas.id = "meteor-canvas";

  Object.assign(meteorCanvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999"
  });

  document.body.appendChild(meteorCanvas);
}

const meteorContext = meteorCanvas.getContext("2d");

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

let smoothX = cursorX;
let smoothY = cursorY;

const cursorTrail = [];

const MAX_TRAIL = 45;

window.addEventListener("pointermove", event => {
  cursorX = event.clientX;
  cursorY = event.clientY;
});

function resizeMeteorCanvas() {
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
  smoothX += (cursorX - smoothX) * 0.35;
  smoothY += (cursorY - smoothY) * 0.35;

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

    point.life *= 0.96;

    const progress = i / cursorTrail.length;

    meteorContext.beginPath();

    meteorContext.fillStyle =
      `rgba(110, 190, 255, ${progress * point.life * 0.7})`;

    meteorContext.arc(
      point.x,
      point.y,
      1 + progress * 5,
      0,
      Math.PI * 2
    );

    meteorContext.fill();
  }

  // Bright cursor head
  meteorContext.save();

  meteorContext.shadowBlur = 25;
  meteorContext.shadowColor = "#65caff";

  const gradient = meteorContext.createRadialGradient(
    smoothX,
    smoothY,
    0,
    smoothX,
    smoothY,
    15
  );

  gradient.addColorStop(0, "white");
  gradient.addColorStop(0.3, "#9be5ff");
  gradient.addColorStop(1, "rgba(40, 130, 255, 0)");

  meteorContext.fillStyle = gradient;

  meteorContext.beginPath();

  meteorContext.arc(
    smoothX,
    smoothY,
    15,
    0,
    Math.PI * 2
  );

  meteorContext.fill();

  meteorContext.restore();
}

// --------------------------------------------------
// RANDOM METEORS
// --------------------------------------------------

const meteors = [];

function createMeteor() {
  const meteor = {
    x: Math.random() * window.innerWidth,
    y: -30,
    vx: 7 + Math.random() * 8,
    vy: 5 + Math.random() * 7,
    life: 1,
    length: 70 + Math.random() * 100
  };

  meteors.push(meteor);
}

function updateMeteors(delta) {
  if (Math.random() < 0.012) {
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

    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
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

// --------------------------------------------------
// ANIMATION LOOP
// --------------------------------------------------

let animationTime = 0;

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  animationTime += delta;

  // Rotate stars
  starLayers.forEach((stars, index) => {
    stars.rotation.y += delta * (0.003 + index * 0.001);
    stars.rotation.x += delta * 0.0005;
  });

  // Rotate galaxy dust
  galaxyDust.rotation.y += delta * 0.012;
  galaxyDust.rotation.z += delta * 0.002;

  // Animate nebula
  nebulaLayers.forEach((nebula, index) => {
    nebula.rotation.z =
      Math.sin(animationTime * 0.08 + index) * 0.08;

    nebula.material.opacity =
      0.09 + Math.sin(animationTime * 0.3 + index) * 0.025;
  });

  // Rotate central star
  centralStar.rotation.y += delta * 0.15;

  // Rotate planets and their moons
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

  // Smooth zoom
  if (!flying && !activePlanet) {
    camera.position.z += zoomVelocity;
    zoomVelocity *= 0.88;

    camera.position.z = THREE.MathUtils.clamp(
      camera.position.z,
      22,
      110
    );

    camera.lookAt(cameraTarget);
  }

  updateCameraFlight();

  drawShootingCursor();
  updateMeteors(delta);

  renderer.render(scene, camera);
}

animate();

// --------------------------------------------------
// RESPONSIVE RESIZE
// --------------------------------------------------

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );
});

// --------------------------------------------------
// MOTION CONTROL
// --------------------------------------------------

const motionToggle = document.querySelector("#motion-toggle");

if (motionToggle) {
  motionToggle.addEventListener("click", () => {
    const paused = motionToggle.classList.toggle("paused");

    const motionLabel = motionToggle.querySelector(
      ".motion-label"
    );

    if (motionLabel) {
      motionLabel.textContent = paused
        ? "Resume Motion"
        : "Pause Motion";
    }

    if (paused) {
      renderer.setAnimationLoop(null);
    } else {
      animate();
    }
  });
}

// --------------------------------------------------
// INITIAL STATUS
// --------------------------------------------------

const toast = document.querySelector("#toast");

if (toast) {
  toast.textContent = "Welcome to my universe";
  toast.classList.add("visible");

  setTimeout(() => {
    toast.classList.remove("visible");
  }, 3500);
}

console.log("Kowshik's 3D Portfolio initialized successfully.");
