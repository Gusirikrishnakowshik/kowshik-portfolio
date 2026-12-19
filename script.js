
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// ======================================================
// 1. INITIAL SETUP
// ======================================================

const mount = document.querySelector('#space');

if (!mount) {
  throw new Error('3D container #space was not found in index.html');
}

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050713, 0.008);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);

camera.position.set(0, 7, 28);

let renderer;

try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });
} catch (error) {
  console.error('WebGL initialization failed:', error);
  mount.innerHTML = '<div style="color:white;padding:30px;text-align:center">Your browser could not initialize the 3D universe. Please enable hardware acceleration or try another browser.</div>';
  throw error;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

mount.appendChild(renderer.domElement);

// ======================================================
// 2. LIGHTING
// ======================================================

scene.add(new THREE.AmbientLight(0x8094cb, 1.25));

const keyLight = new THREE.PointLight(0x9bdfff, 75, 100);
keyLight.position.set(-5, 8, 8);
scene.add(keyLight);

const violetLight = new THREE.PointLight(0x795cff, 45, 90);
violetLight.position.set(8, -3, -10);
scene.add(violetLight);

// ======================================================
// 3. STAR FIELD
// ======================================================

const starGeometry = new THREE.BufferGeometry();
const starCount = 4200;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
  const radius = 35 + Math.random() * 115;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);

  starPositions[i * 3] =
    radius * Math.sin(phi) * Math.cos(theta);

  starPositions[i * 3 + 1] =
    radius * Math.cos(phi);

  starPositions[i * 3 + 2] =
    radius * Math.sin(phi) * Math.sin(theta);
}

starGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({
    color: 0xd5e7ff,
    size: 0.105,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  })
);

scene.add(stars);

// ======================================================
// 4. NEBULA CLOUDS
// ======================================================

function makeNebula(color, position, scale, opacity) {
  const geo = new THREE.PlaneGeometry(22, 14);

  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const mesh = new THREE.Mesh(geo, mat);

  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.rotation.z = Math.random() * 2;

  scene.add(mesh);

  return mesh;
}

const nebulae = [
  makeNebula(0x5535b7, [-10, 1, -24], [1.5, 1.1, 1], 0.14),
  makeNebula(0x167d9c, [13, -5, -30], [1.7, 1.2, 1], 0.12),
  makeNebula(0x6a3caa, [1, 9, -38], [2, 1.1, 1], 0.1)
];

// ======================================================
// 5. CENTRAL GALAXY
// ======================================================

const universe = new THREE.Group();
scene.add(universe);

const sun = new THREE.Group();
universe.add(sun);

const core = new THREE.Mesh(
  new THREE.SphereGeometry(2.05, 64, 64),
  new THREE.MeshStandardMaterial({
    color: 0x6f85ff,
    emissive: 0x3549b8,
    emissiveIntensity: 1.25,
    roughness: 0.3,
    metalness: 0.12
  })
);

sun.add(core);

const halo = new THREE.Mesh(
  new THREE.SphereGeometry(2.55, 48, 48),
  new THREE.MeshBasicMaterial({
    color: 0x6caeff,
    transparent: true,
    opacity: 0.09,
    side: THREE.BackSide
  })
);

sun.add(halo);

const glow = new THREE.PointLight(0x7dbdff, 38, 42);
sun.add(glow);

// ======================================================
// 6. PLANET INFORMATION
// ======================================================

const planetInfo = {
  projects: {
    index: '01',
    name: 'Project Worlds',
    kicker: 'CREATION ARCHIVE',
    intro: 'Ideas become real when curiosity meets experimentation. Here are a few worlds I have been building.',
    color: 0xffa66e,
    radius: 1.22,
    pos: [-8, 1.1, -3],
    cards: [
      ['AttendIQ', 'An intelligent attendance concept using face recognition for classroom-wide attendance, with teacher-reviewed individual attendance and section-scoped student search.', ['Computer Vision', 'Attendance', 'Web Application']],
      ['MINEGUARD', 'An IoT-based mining safety concept focused on iron-ore dumper haul roads and safer mining operations.', ['IoT', 'Safety', 'Innovation']],
      ['HydroNest', 'An AI-assisted hydroponics kit concept exploring smarter growing and plant monitoring.', ['AI', 'Hydroponics', 'Sustainability']],
      ['SafeReturn Smart Classroom', 'An Android and Firebase-based smart classroom concept.', ['Android', 'Firebase']],
      ['Smart Parking Allocation', 'A project concept for improving parking-space allocation and availability.', ['Problem Solving', 'Smart Systems']]
    ]
  },

  skills: {
    index: '02',
    name: 'Skill Nebula',
    kicker: 'TECHNICAL CONSTELLATION',
    intro: 'A growing toolkit for turning data, logic and ideas into useful technology.',
    color: 0x71ddff,
    radius: 1.12,
    pos: [-3.8, -4.1, -8],
    cards: [
      ['Programming', 'Java · Python · C', ['Programming']],
      ['Web Development', 'HTML and foundational web development.', ['HTML', 'Web']],
      ['Data & Intelligence', 'Machine Learning, Data Science fundamentals and an interest in Artificial Intelligence.', ['Machine Learning', 'AI', 'Data Science']],
      ['Problem Solving', 'Data Structures and Algorithms (DSA).', ['DSA']],
      ['Productivity & Analytics', 'Excel and beginner-level Power BI.', ['Excel', 'Power BI']]
    ]
  },

  education: {
    index: '03',
    name: 'Education Orbit',
    kicker: 'LEARNING TRAJECTORY',
    intro: 'The academic path that is shaping my foundations in computing and data science.',
    color: 0xb49aff,
    radius: 1.28,
    pos: [4.3, 3.1, -7],
    cards: [
      ['B.Tech — CSE (Data Science)', 'Pragati Engineering College · Started 2024.', ['2024 — Present', 'Computer Science']],
      ['Intermediate', '95.9%', ['Academic score']],
      ['10th Standard', '94%', ['Academic score']]
    ]
  },

  achievements: {
    index: '04',
    name: 'Achievement Galaxy',
    kicker: 'MILESTONES & MOMENTS',
    intro: 'A record of challenges, competitions and communities that have helped me learn by doing.',
    color: 0xffd278,
    radius: 1.05,
    pos: [8, -2.5, -1],
    cards: [
      ['E Datum 2K26 — Data Vishleshana', 'Secured first place.', ['1st Place', 'Data']],
      ['TCS CodeVita', 'Solved and got 2 problems accepted.', ['Competitive Coding']],
      ['Hackathons', 'Participation in Smart India Hackathon, Brainovision Hackathon, Hack With Hyderabad 3.0 and internal college hackathons.', ['Innovation', 'Teamwork']],
      ['Greenary Club', 'Coordinator, contributing to student-led campus activities.', ['Coordination', 'Community']]
    ]
  },

  certifications: {
    index: '05',
    name: 'Knowledge Archive',
    kicker: 'CERTIFICATIONS & CONTINUOUS LEARNING',
    intro: 'Courses and certifications that reflect an ongoing commitment to learning beyond the classroom.',
    color: 0x7ce8bd,
    radius: 1.18,
    pos: [1, -0.4, 7],
    cards: [
      ['Programming in Java', 'NPTEL certification.', ['NPTEL', 'Java']],
      ['Introduction to Quantum Computing: Quantum Algorithms and Qiskit', 'NPTEL certification.', ['NPTEL', 'Quantum Computing', 'Qiskit']],
      ['Privacy and Security in Online Social Media', 'NPTEL certification.', ['NPTEL', 'Privacy', 'Security']]
    ]
  }
};

// ======================================================
// 7. CREATE PLANETS AND ORBITAL PATHS
// ======================================================

const planets = {};
const orbitLines = [];

Object.entries(planetInfo).forEach(([id, data], idx) => {

  const group = new THREE.Group();
  group.position.set(...data.pos);
  universe.add(group);

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius, 56, 56),
    new THREE.MeshStandardMaterial({
      color: data.color,
      roughness: 0.48,
      metalness: 0.12,
      emissive: data.color,
      emissiveIntensity: 0.12
    })
  );

  group.add(sphere);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(data.radius * 1.18, 48, 48),
    new THREE.MeshBasicMaterial({
      color: data.color,
      transparent: true,
      opacity: 0.13,
      side: THREE.BackSide
    })
  );

  group.add(atmosphere);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(data.radius * 1.55, 0.018, 8, 120),
    new THREE.MeshBasicMaterial({
      color: data.color,
      transparent: true,
      opacity: 0.55
    })
  );

  ring.rotation.x = Math.PI * 0.43 + idx * 0.12;
  ring.rotation.y = idx * 0.5;

  group.add(ring);

  // FIX: Convert flattened coordinates into THREE.Vector3 objects.
  const orbitGeo = new THREE.BufferGeometry();
  const pts = [];

  const orbitRadius = Math.sqrt(
    data.pos[0] ** 2 +
    data.pos[1] ** 2 +
    data.pos[2] ** 2
  );

  for (let i = 0; i <= 180; i++) {
    const a = i / 180 * Math.PI * 2;

    pts.push(
      Math.cos(a) * orbitRadius,
      Math.sin(a) * orbitRadius * 0.32,
      Math.sin(a) * orbitRadius * 0.8
    );
  }

  const orbitPoints = [];

  for (let i = 0; i < pts.length; i += 3) {
    orbitPoints.push(
      new THREE.Vector3(
        pts[i],
        pts[i + 1],
        pts[i + 2]
      )
    );
  }

  orbitGeo.setFromPoints(orbitPoints);

  const orbit = new THREE.Line(
    orbitGeo,
    new THREE.LineDashedMaterial({
      color: data.color,
      dashSize: 0.28,
      gapSize: 0.24,
      transparent: true,
      opacity: 0.3
    })
  );

  orbit.computeLineDistances();

  universe.add(orbit);
  orbitLines.push(orbit);

  group.userData.planetId = id;
  sphere.userData.planetId = id;

  planets[id] = {
    group,
    sphere,
    ring,
    data
  };
});

// ======================================================
// 8. DUST PARTICLES
// ======================================================

const dustGeo = new THREE.BufferGeometry();
const dustPts = [];

for (let i = 0; i < 900; i++) {
  const r = 5 + Math.random() * 17;
  const a = Math.random() * Math.PI * 2;

  dustPts.push(
    Math.cos(a) * r,
    (Math.random() - 0.5) * 10,
    Math.sin(a) * r
  );
}

// FIX: Convert flattened coordinates into THREE.Vector3 objects.
const dustPoints = [];

for (let i = 0; i < dustPts.length; i += 3) {
  dustPoints.push(
    new THREE.Vector3(
      dustPts[i],
      dustPts[i + 1],
      dustPts[i + 2]
    )
  );
}

dustGeo.setFromPoints(dustPoints);

const dust = new THREE.Points(
  dustGeo,
  new THREE.PointsMaterial({
    color: 0x9ccaff,
    size: 0.035,
    transparent: true,
    opacity: 0.55
  })
);

universe.add(dust);

// ======================================================
// 9. INTERACTION AND CAMERA CONTROLS
// ======================================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let downX = 0;
let downY = 0;
let dragging = false;
let dragged = false;
let selected = null;
let flight = null;
let reducedMotion = false;

const controls = {
  rotX: 0,
  rotY: 0,
  targetX: 0,
  targetY: 0
};

function setPointer(e) {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
}

renderer.domElement.addEventListener('pointerdown', e => {
  if (selected) return;

  dragging = true;
  dragged = false;

  downX = e.clientX;
  downY = e.clientY;

  renderer.domElement.setPointerCapture?.(e.pointerId);
});

renderer.domElement.addEventListener('pointermove', e => {
  if (dragging) {
    const dx = e.clientX - downX;
    const dy = e.clientY - downY;

    if (Math.abs(dx) + Math.abs(dy) > 5) {
      dragged = true;
    }

    controls.targetY += dx * 0.004;
    controls.targetX += dy * 0.003;

    downX = e.clientX;
    downY = e.clientY;
  }

  setPointer(e);
});

renderer.domElement.addEventListener('pointerup', () => {
  dragging = false;
});

renderer.domElement.addEventListener('pointercancel', () => {
  dragging = false;
});

renderer.domElement.addEventListener('click', e => {
  if (dragged || selected) return;

  setPointer(e);

  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(
    Object.values(planets).map(p => p.sphere)
  );

  if (hits.length) {
    travelTo(hits[0].object.userData.planetId);
  }
});

renderer.domElement.addEventListener('wheel', e => {
  if (selected) return;

  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z + e.deltaY * 0.012,
    17,
    43
  );
}, { passive: true });

// ======================================================
// 10. PORTFOLIO CONTENT PANELS
// ======================================================

function renderPanel(id) {
  const d = planetInfo[id];

  document.querySelector('#panel-index').textContent =
    `PLANET ${d.index} / 05`;

  document.querySelector('#panel-content').innerHTML = `
    <div class="panel-kicker">${d.kicker}</div>
    <h2>${d.name}</h2>
    <p class="panel-intro">${d.intro}</p>
    <div class="content-list">
      ${d.cards.map(c => `
        <article class="content-card">
          <h3>${c[0]}</h3>
          <p>${c[1]}</p>
          <div class="tag-row">
            ${c[2].map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

// ======================================================
// 11. CINEMATIC CAMERA FLIGHT
// ======================================================

function travelTo(id) {
  if (flight || selected) return;

  const p = planets[id];

  if (!p) return;

  selected = id;

  renderPanel(id);

  document.querySelector('#flight-label').textContent =
    `APPROACHING ${planetInfo[id].name.toUpperCase()}`;

  document.querySelector('#flight-overlay').classList.add('active');
  document.querySelector('#planet-hint').style.opacity = '0';
  document.querySelector('.hero-copy').style.opacity = '.12';
  document.querySelector('.planet-nav').style.opacity = '.12';

  const worldPos = new THREE.Vector3();

  p.group.getWorldPosition(worldPos);

  const direction = new THREE.Vector3()
    .subVectors(camera.position, worldPos)
    .normalize();

  const endPos = worldPos.clone().add(
    direction.multiplyScalar(planetInfo[id].radius * 4.7)
  );

  endPos.y += 0.45;

  flight = {
    start: performance.now(),
    duration: reducedMotion ? 50 : 1650,
    from: camera.position.clone(),
    to: endPos,
    lookFrom: new THREE.Vector3(0, 0, 0),
    lookTo: worldPos.clone(),
    target: p.group
  };
}

function returnToGalaxy() {
  if (!selected || flight) return;

  const id = selected;

  document.querySelector('#planet-panel').classList.remove('open');

  document.querySelector('#planet-panel').setAttribute(
    'aria-hidden',
    'true'
  );

  document.querySelector('#flight-label').textContent =
    'RETURNING TO GALACTIC VIEW';

  document.querySelector('#flight-overlay').classList.add('active');

  const target = new THREE.Vector3(0, 0, 0);

  flight = {
    start: performance.now(),
    duration: reducedMotion ? 50 : 1300,
    from: camera.position.clone(),
    to: new THREE.Vector3(0, 7, 28),
    lookFrom: planets[id].group.position.clone(),
    lookTo: target,
    returning: true
  };

  selected = null;
}

document.querySelector('#close-panel')
  .addEventListener('click', returnToGalaxy);

document.querySelector('#explore-btn')
  .addEventListener('click', () => {
    const first = Object.keys(planetInfo).find(id => {
      const p = planets[id].group.position;
      return p.x < 0;
    });

    travelTo(first || 'projects');
  });

document.querySelectorAll('.planet-nav button').forEach(b => {
  b.addEventListener('click', () => {
    travelTo(b.dataset.planet);
  });
});

document.querySelector('#motion-toggle')
  .addEventListener('click', () => {
    reducedMotion = !reducedMotion;

    document.body.classList.toggle('reduced', reducedMotion);

    document.querySelector('#motion-toggle').setAttribute(
      'aria-pressed',
      String(reducedMotion)
    );

    document.querySelector('.motion-label').textContent =
      reducedMotion ? 'REDUCED MOTION' : 'MOTION ON';
  });

// ======================================================
// 12. SHOOTING STAR CURSOR AND METEORS
// ======================================================

const meteorCanvas = document.querySelector('#meteor-canvas');

if (!meteorCanvas) {
  throw new Error('Meteor canvas #meteor-canvas was not found in index.html');
}

const ctx = meteorCanvas.getContext('2d');

if (!ctx) {
  throw new Error('Could not initialize the meteor canvas 2D context.');
}

let mouse = { x: -100, y: -100 };
const trail = [];
let meteors = [];

function resizeMeteor() {
  const ratio = window.devicePixelRatio || 1;

  meteorCanvas.width = window.innerWidth * ratio;
  meteorCanvas.height = window.innerHeight * ratio;

  meteorCanvas.style.width = window.innerWidth + 'px';
  meteorCanvas.style.height = window.innerHeight + 'px';

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeMeteor();

window.addEventListener('resize', resizeMeteor);

window.addEventListener('pointermove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  trail.push({
    x: mouse.x,
    y: mouse.y,
    life: 1
  });

  if (trail.length > 26) {
    trail.shift();
  }
});

function spawnMeteor() {
  if (meteors.length < 3 && Math.random() < 0.012) {
    meteors.push({
      x: Math.random() * window.innerWidth * 0.9 + window.innerWidth * 0.05,
      y: -30,
      vx: 3 + Math.random() * 3,
      vy: 3 + Math.random() * 2,
      life: 1
    });
  }
}

function drawMeteors() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (let i = trail.length - 1; i >= 0; i--) {
    const p = trail[i];

    p.life -= 0.045;

    if (p.life <= 0) {
      trail.splice(i, 1);
      continue;
    }

    const next = trail[i + 1] || p;

    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(next.x, next.y);

    ctx.strokeStyle = `rgba(130,220,255,${p.life * 0.55})`;
    ctx.lineWidth = 2 * p.life;
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#74dfff';

    ctx.stroke();

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.2 * p.life, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(220,250,255,${p.life})`;
    ctx.fill();
  }

  spawnMeteor();

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];

    m.x += m.vx;
    m.y += m.vy;
    m.life -= 0.006;

    const g = ctx.createLinearGradient(
      m.x - 55,
      m.y - 55,
      m.x,
      m.y
    );

    g.addColorStop(0, 'rgba(110,200,255,0)');
    g.addColorStop(1, `rgba(190,235,255,${m.life})`);

    ctx.strokeStyle = g;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(m.x - 55, m.y - 55);
    ctx.lineTo(m.x, m.y);
    ctx.stroke();

    if (m.life <= 0 || m.y > window.innerHeight + 50) {
      meteors.splice(i, 1);
    }
  }

  requestAnimationFrame(drawMeteors);
}

drawMeteors();

// ======================================================
// 13. ANIMATION LOOP
// ======================================================

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const t = clock.getElapsedTime();

  if (!reducedMotion) {
    stars.rotation.y += 0.00012;
    dust.rotation.y -= 0.00025;
    sun.rotation.y += 0.0018;
    core.rotation.x += 0.0005;

    nebulae.forEach((n, i) => {
      n.rotation.z += 0.00004 * (i + 1);
    });

    Object.values(planets).forEach((p, i) => {
      p.group.rotation.y += 0.0015 + i * 0.00025;
      p.ring.rotation.z += 0.0008;
    });

    universe.rotation.y +=
      (controls.targetY - universe.rotation.y) * 0.025;

    universe.rotation.x +=
      (controls.targetX - universe.rotation.x) * 0.025;
  }

  if (flight) {
    const elapsed = performance.now() - flight.start;
    const raw = Math.min(elapsed / flight.duration, 1);

    const eased = raw < 0.5
      ? 4 * raw * raw * raw
      : 1 - Math.pow(-2 * raw + 2, 3) / 2;

    camera.position.lerpVectors(
      flight.from,
      flight.to,
      eased
    );

    const look = new THREE.Vector3().lerpVectors(
      flight.lookFrom,
      flight.lookTo,
      eased
    );

    camera.lookAt(look);

    if (raw >= 1) {
      const returning = flight.returning;

      flight = null;

      document.querySelector('#flight-overlay')
        .classList.remove('active');

      if (returning) {
        camera.lookAt(0, 0, 0);

        document.querySelector('#planet-hint').style.opacity = '1';
        document.querySelector('.hero-copy').style.opacity = '1';
        document.querySelector('.planet-nav').style.opacity = '1';

        document.querySelector('#toast').classList.add('show');

        setTimeout(() => {
          document.querySelector('#toast').classList.remove('show');
        }, 2200);

      } else {
        document.querySelector('#planet-panel').classList.add('open');

        document.querySelector('#planet-panel').setAttribute(
          'aria-hidden',
          'false'
        );
      }
    }

  } else if (!selected) {
    camera.position.x += (0 - camera.position.x) * 0.008;
    camera.position.y += (7 - camera.position.y) * 0.008;

    camera.lookAt(0, 0, 0);
  }

  renderer.render(scene, camera);
}

// ======================================================
// 14. WINDOW RESIZE
// ======================================================

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});

// ======================================================
// 15. INITIAL MESSAGE
// ======================================================

const initialToast = document.querySelector('#toast');

initialToast.classList.add('show');

setTimeout(() => {
  initialToast.classList.remove('show');
}, 2800);

// START THE 3D UNIVERSE
animate();

console.log('3D portfolio initialized successfully.');
console.log('Planets created:', Object.keys(planets));
