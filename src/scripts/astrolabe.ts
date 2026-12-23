  import * as THREE from 'three';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

  /* =====================================================================
     Editorial data
     ===================================================================== */

  type StationKey = 'writetrace' | 'moviemind' | 'resumeforge' | 'deepshield' | 'about' | 'hireme';
  type PresetKey = 'overview' | 'lab' | StationKey;
  type AccentKey = 'cobalt' | 'brass' | 'sage' | 'terracotta';

  interface LinkData {
    label: string;
    url: string;
    external?: boolean;
    primary?: boolean;
  }

  interface StationData {
    num: string;
    kicker: string;
    title: string;
    subtitle: string;
    description: string;
    accent: AccentKey;
    highlights: string[];
    tags: string[];
    links: LinkData[];
    email?: string;
  }

  const STATION_ORDER: StationKey[] = ['writetrace', 'moviemind', 'resumeforge', 'deepshield', 'about', 'hireme'];

  const STATIONS: Record<StationKey, StationData> = {
    writetrace: {
      num: '01',
      kicker: 'Project 01 · ML writing forensics',
      title: 'WriteTrace',
      subtitle: 'Explainable stylometric and cadence analysis for human vs. LLM prose.',
      description:
        'WriteTrace inspects sentence-length burstiness, lexical entropy, punctuation rhythm and syntactic variance instead of relying on an opaque score, so every prediction arrives with interpretable evidence.',
      accent: 'cobalt',
      highlights: [
        '24+ interpretable stylometric and cadence features per passage',
        'Calibrated probability output with sentence-level signal attribution',
        'Built for calm, transparent academic and editorial review workflows',
      ],
      tags: ['Python', 'FastAPI', 'scikit-learn', 'Astro', 'NLP'],
      links: [
        { label: 'Live demo', url: 'https://writetrace-nine.vercel.app', external: true, primary: true },
        { label: 'GitHub', url: 'https://github.com/lapsecoder/WriteTrace', external: true },
      ],
    },
    moviemind: {
      num: '02',
      kicker: 'Project 02 · Evidence-backed recommender',
      title: 'MovieMind',
      subtitle: 'Hybrid semantic film discovery with transparent reasoning.',
      description:
        'MovieMind combines TF-IDF narrative similarity with metadata weighting, so every recommended film explains exactly why it matches your mood, pacing and thematic preferences.',
      accent: 'brass',
      highlights: [
        'Combines plot semantics, cast and director signals with tone vectors',
        'Shows human-readable evidence tags beside every recommendation',
        'Fast, client-responsive filtering with no filler or dark patterns',
      ],
      tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'RecSys'],
      links: [
        { label: 'Live demo', url: 'https://movie-mind-liart.vercel.app', external: true, primary: true },
        { label: 'GitHub', url: 'https://github.com/lapsecoder/MovieMind', external: true },
      ],
    },
    resumeforge: {
      num: '03',
      kicker: 'Project 03 · Privacy-first AI platform',
      title: 'ResumeForge',
      subtitle: 'Local-first ATS skill alignment and structured resume diagnostics.',
      description:
        'ResumeForge reads a resume and a target role, then surfaces compatibility, missing skills and concrete next steps without storing sensitive documents on third-party servers.',
      accent: 'sage',
      highlights: [
        'Privacy-preserving parsing with zero document retention',
        'Hybrid deterministic plus semantic skill matching',
        'Clean, distraction-free feedback for early-career builders',
      ],
      tags: ['Next.js', 'TypeScript', 'FastAPI', 'scikit-learn', 'MiniLM'],
      links: [
        { label: 'Live demo', url: 'https://resume-forge-one-zeta.vercel.app', external: true, primary: true },
        { label: 'GitHub', url: 'https://github.com/lapsecoder/ResumeForge', external: true },
      ],
    },
    deepshield: {
      num: '04',
      kicker: 'Project 04 · AI image forensics',
      title: 'DeepShield',
      subtitle: 'Local AI image detector with visual diagnostics and benchmark results.',
      description:
        'DeepShield combines two pretrained detectors over the whole image, then adds a sensitivity heatmap, frequency spectrum, compression differences and regional scores so a verdict can be inspected rather than trusted blindly.',
      accent: 'sage',
      highlights: [
        '96.25% binary accuracy on the 400-image mixed benchmark',
        '94.0% on 100 real and 100 StyleGAN portraits, with inconclusive results reported honestly',
        'Runs hosted on Vercel or fully local on CPU with checksum-verified ONNX weights',
      ],
      tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'ONNX Runtime', 'Pillow'],
      links: [
        { label: 'Live demo', url: 'https://deepshield-lapsecoder.vercel.app', external: true, primary: true },
        { label: 'GitHub', url: 'https://github.com/lapsecoder/DeepShield', external: true },
      ],
    },
    about: {
      num: '05',
      kicker: 'Waypoint 05 · Student first, builder always',
      title: 'Mohammed Ayaan Ahmed',
      subtitle: 'Diploma in Computer Science & AIML — Bangalore, India.',
      description:
        'I am a Diploma in CS and AIML student focused on clear interfaces, honest ML results and projects that solve small problems well. Good engineering should feel calm, inspectable and purposeful.',
      accent: 'brass',
      highlights: [
        'Calm engineering: readable pipelines and calibrated probabilities over hype',
        'End-to-end ownership from raw data exploration to accessible interfaces',
        'Core toolkit: Python, scikit-learn, pandas, NumPy, Astro and Three.js',
      ],
      tags: ['Diploma CS (AIML)', 'Python', 'scikit-learn', 'Astro', 'Three.js'],
      email: 'ayaanmsrit@gmail.com',
      links: [
        { label: 'GitHub', url: 'https://github.com/lapsecoder', external: true, primary: true },
        {
          label: 'LinkedIn',
          url: 'https://www.linkedin.com/in/mohammed-ayaan-ahmed-8556122b5',
          external: true,
        },
        { label: 'Email', url: 'mailto:ayaanmsrit@gmail.com' },
      ],
    },
    hireme: {
      num: '06',
      kicker: 'Waypoint 06 · Availability & contact',
      title: 'Hire Me & Collaborate',
      subtitle: 'Open for ML internships, Python data tooling and clean web builds.',
      description:
        'Looking for an intern or collaborator who cares about model interpretability, clean code structure and thoughtful UI polish? Reach out directly: a simple process, clear communication and reliable delivery.',
      accent: 'terracotta',
      highlights: [
        'Bangalore, India · open to remote and hybrid internships',
        'Typical response time within 24 hours',
        'Clear scope, honest estimates and inspectable work',
      ],
      tags: ['ML internships', 'Python tooling', 'Frontend & 3D web', 'Bangalore / Remote'],
      email: 'ayaanmsrit@gmail.com',
      links: [
        { label: 'Hire Me page', url: '/hire-me', primary: true },
        { label: 'Email', url: 'mailto:ayaanmsrit@gmail.com' },
      ],
    },
  };

  /* =====================================================================
     Scene
     ===================================================================== */

  export function mountAstrolabe(stage: HTMLElement): () => void {
    if (stage.dataset.mounted === 'true') return () => {};
    stage.dataset.mounted = 'true';

    const canvas = stage.querySelector<HTMLCanvasElement>('[data-astrolabe-canvas]');
    const labelsLayer = stage.querySelector<HTMLElement>('[data-astrolabe-labels]');
    const fallbackText = stage.querySelector<HTMLElement>('[data-astrolabe-fallback-text]');
    const inspector = stage.querySelector<HTMLElement>('[data-inspector]');
    const inspectorBadge = stage.querySelector<HTMLElement>('[data-inspector-badge]');
    const inspectorKicker = stage.querySelector<HTMLElement>('[data-inspector-kicker]');
    const inspectorTitle = stage.querySelector<HTMLElement>('[data-inspector-title]');
    const inspectorBody = stage.querySelector<HTMLElement>('[data-inspector-body]');
    const inspectorFoot = stage.querySelector<HTMLElement>('[data-inspector-foot]');
    const inspectorStep = stage.querySelector<HTMLElement>('[data-inspector-step]');
    const inspectorPrev = stage.querySelector<HTMLButtonElement>('[data-inspector-prev]');
    const inspectorNext = stage.querySelector<HTMLButtonElement>('[data-inspector-next]');
    const inspectorClose = stage.querySelector<HTMLButtonElement>('[data-inspector-close]');
    const toastEl = stage.querySelector<HTMLElement>('[data-toast]');
    const orbitToggle = stage.querySelector<HTMLButtonElement>('[data-orbit-toggle]');
    const orbitIcon = stage.querySelector<HTMLElement>('[data-orbit-icon]');
    const orbitLabel = stage.querySelector<HTMLElement>('[data-orbit-label]');
    const themeToggle = stage.querySelector<HTMLButtonElement>('[data-theme-toggle]');
    const themeIcon = stage.querySelector<HTMLElement>('[data-theme-icon]');
    const themeLabel = stage.querySelector<HTMLElement>('[data-theme-label]');
    const fullscreenToggle = stage.querySelector<HTMLButtonElement>('[data-fullscreen-toggle]');
    const fullscreenIcon = stage.querySelector<HTMLElement>('[data-fullscreen-icon]');
    const fullscreenLabel = stage.querySelector<HTMLElement>('[data-fullscreen-label]');
    const resetBtn = stage.querySelector<HTMLButtonElement>('[data-reset]');
    const yhatEl = stage.querySelector<HTMLElement>('[data-yhat]');
    const formulaEl = stage.querySelector<HTMLElement>('[data-formula]');
    const hiddenEls = Array.from(stage.querySelectorAll<HTMLElement>('[data-h]'));
    const labInputs = Array.from(stage.querySelectorAll<HTMLInputElement>('[data-lab-input]'));
    const labValues = Array.from(stage.querySelectorAll<HTMLElement>('[data-lab-value]'));

    if (!canvas || !labelsLayer || !inspector || !inspectorBody) return () => {};

    /* ---------- WebGL support ---------- */
    function supportsWebGL() {
      try {
        const probe = document.createElement('canvas');
        return Boolean(
          window.WebGLRenderingContext &&
            (probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    }

    if (!supportsWebGL()) {
      stage.classList.add('is-fallback');
      if (fallbackText) {
        fallbackText.textContent =
          'This browser does not support WebGL, so the 3D astrolabe is unavailable. The interactive Thinking Lab below still works.';
      }
      return () => {};
    }

    /* ---------- Site tokens, with the editorial palette as fallback ---------- */
    const rootStyle = getComputedStyle(document.documentElement);
    const token = (name: string, fallback: string) => rootStyle.getPropertyValue(name).trim() || fallback;

    const PALETTE = {
      paper: token('--paper', '#f6f2e9'),
      card: token('--card', '#fffdf8'),
      ink: token('--ink', '#18181b'),
      inkSoft: token('--ink-soft', '#4c463c'),
      line: token('--line', '#e3dccf'),
      brass: '#b47b2b',
      cobalt: '#1d4ed8',
      terracotta: '#c2410c',
      sage: '#15803d',
      slate: '#27272a',
      ivory: '#fdfbf7',
    };

    interface Theme {
      name: string;
      bg: string;
      fog: string;
      slate: string;
      brass: string;
      ivory: string;
      cobalt: string;
      terracotta: string;
      sage: string;
      gridMain: string;
      gridSub: string;
      envIntensity: number;
    }

    const THEMES: Record<'paper' | 'dark', Theme> = {
      paper: {
        name: 'Warm Paper',
        bg: '#faf7f1',
        fog: '#faf7f1',
        slate: PALETTE.slate,
        brass: PALETTE.brass,
        ivory: PALETTE.ivory,
        cobalt: PALETTE.cobalt,
        terracotta: PALETTE.terracotta,
        sage: PALETTE.sage,
        gridMain: '#d9d1c2',
        gridSub: '#e9e2d5',
        envIntensity: 0.72,
      },
      dark: {
        name: 'Night Ink',
        bg: '#0c0f17',
        fog: '#0c0f17',
        slate: '#94a3b8',
        brass: '#e09f3e',
        ivory: '#1e293b',
        cobalt: '#38bdf8',
        terracotta: '#fb923c',
        sage: '#4ade80',
        gridMain: '#263044',
        gridSub: '#171e2c',
        envIntensity: 1,
      },
    };

    let isDark = stage.classList.contains('is-dark');
    let activeTheme: Theme = isDark ? THEMES.dark : THEMES.paper;

    const ACCENT_KEYS: Record<AccentKey, 'cobalt' | 'brass' | 'sage' | 'terracotta'> = {
      cobalt: 'cobalt',
      brass: 'brass',
      sage: 'sage',
      terracotta: 'terracotta',
    };

    const getAccentColor = (accent: AccentKey) =>
      String(activeTheme[ACCENT_KEYS[accent]] ?? activeTheme.cobalt);

    /* ---------- Renderer ---------- */
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(stage.clientWidth || 640, stage.clientHeight || 420, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.03;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(activeTheme.bg);
    scene.fog = new THREE.FogExp2(activeTheme.fog, 0.015);

    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 160);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.target.set(0, 0.5, 0);

    // Allow wheel zoom only when Ctrl/Cmd is held or in fullscreen/theater mode
    // so normal page scrolling never gets trapped inside the 3D canvas.
    let lastZoomHint = 0;
    const onCanvasWheel = (event: WheelEvent) => {
      const isExpanded =
        Boolean(document.fullscreenElement) || stage.classList.contains('is-theater');
      if (event.ctrlKey || event.metaKey || isExpanded) {
        controls.enableZoom = true;
        return;
      }
      controls.enableZoom = false;
      const now = performance.now();
      if (now - lastZoomHint > 2800 && Math.abs(event.deltaY) > 12) {
        lastZoomHint = now;
        showToast('Hold Ctrl / ⌘ + scroll to zoom (or use Full screen)');
      }
    };
    const onCanvasWheelEnd = () => {
      const isExpanded =
        Boolean(document.fullscreenElement) || stage.classList.contains('is-theater');
      if (!isExpanded) controls.enableZoom = false;
    };
    canvas.addEventListener('wheel', onCanvasWheel, { passive: true, capture: true });
    window.addEventListener('keyup', onCanvasWheelEnd, { passive: true });

    /* ---------- Studio environment ---------- */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = activeTheme.envIntensity;
    pmrem.dispose();

    /* ---------- Lighting ---------- */
    const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xd8cfc0, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8eb, 1.9);
    keyLight.position.set(9, 16, 11);
    keyLight.castShadow = true;
    const shadowSize = stage.clientWidth < 720 ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 46;
    const shadowExtent = 12;
    keyLight.shadow.camera.left = -shadowExtent;
    keyLight.shadow.camera.right = shadowExtent;
    keyLight.shadow.camera.top = shadowExtent;
    keyLight.shadow.camera.bottom = -shadowExtent;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe0ecff, 0.8);
    rimLight.position.set(-10, 6, -9);
    scene.add(rimLight);

    /* ---------- Drafting-paper floor ---------- */
    const FLOOR_Y = -3.73;
    const floorGroup = new THREE.Group();
    floorGroup.position.y = FLOOR_Y;
    scene.add(floorGroup);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 44),
      new THREE.ShadowMaterial({ opacity: 0.1 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    floorGroup.add(shadowPlane);

    const floorRingMat = new THREE.MeshBasicMaterial({
      color: activeTheme.gridMain,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });

    [1.4, 2.8, 4.5, 6.55, 8.8, 11.5].forEach((radius) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.013, radius + 0.013, 128), floorRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.004;
      floorGroup.add(ring);
    });

    const radialMat = new THREE.LineBasicMaterial({
      color: activeTheme.gridSub,
      transparent: true,
      opacity: 0.75,
    });

    for (let i = 0; i < 16; i += 1) {
      const angle = (i / 16) * Math.PI * 2;
      const points = [
        new THREE.Vector3(Math.cos(angle) * 1.4, 0.004, Math.sin(angle) * 1.4),
        new THREE.Vector3(Math.cos(angle) * 11.5, 0.004, Math.sin(angle) * 11.5),
      ];
      floorGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), radialMat));
    }

    /* ---------- Ambient dust ---------- */
    const dustCount = stage.clientWidth < 720 ? 90 : 160;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const radius = 2.5 + Math.random() * 13;
      const theta = Math.random() * Math.PI * 2;
      dustPositions[i * 3] = Math.cos(theta) * radius;
      dustPositions[i * 3 + 1] = -2.8 + Math.random() * 9.5;
      dustPositions[i * 3 + 2] = Math.sin(theta) * radius;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: activeTheme.brass,
      size: 0.04,
      transparent: true,
      opacity: 0.32,
    });
    const ambientDust = new THREE.Points(dustGeo, dustMat);
    scene.add(ambientDust);

    /* ---------- Shared materials ---------- */
    const slateMat = new THREE.MeshStandardMaterial({
      color: activeTheme.slate,
      metalness: 0.42,
      roughness: 0.46,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: activeTheme.brass,
      emissive: activeTheme.brass,
      emissiveIntensity: 0.03,
      metalness: 0.78,
      roughness: 0.28,
    });

    const ivoryCeramicMat = new THREE.MeshStandardMaterial({
      color: activeTheme.ivory,
      metalness: 0.06,
      roughness: 0.38,
    });

    /* =====================================================================
       Outer astrolabe frame: 360° meridian cradle, counter-rotating gimbals
       ===================================================================== */
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.y = 0.55;
    scene.add(astrolabeGroup);

    const meridianRing = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.048, 24, 180), slateMat);
    meridianRing.castShadow = true;
    astrolabeGroup.add(meridianRing);

    [3.85, -3.85].forEach((yPos) => {
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 24), brassMat);
      collar.position.y = yPos;
      astrolabeGroup.add(collar);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 20), slateMat);
      finial.position.y = yPos + (yPos > 0 ? 0.11 : -0.11);
      astrolabeGroup.add(finial);
    });

    const pedestalColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.12, 0.3, 24), slateMat);
    pedestalColumn.position.y = -4.02;
    pedestalColumn.castShadow = true;
    astrolabeGroup.add(pedestalColumn);

    const pedestalTierTop = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.66, 0.08, 40), brassMat);
    pedestalTierTop.position.y = -4.16;
    pedestalTierTop.castShadow = true;
    pedestalTierTop.receiveShadow = true;
    astrolabeGroup.add(pedestalTierTop);

    const pedestalTierBase = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.94, 0.09, 48), slateMat);
    pedestalTierBase.position.y = -4.23;
    pedestalTierBase.castShadow = true;
    pedestalTierBase.receiveShadow = true;
    astrolabeGroup.add(pedestalTierBase);

    function createEngravedGimbalRing(
      radius: number,
      tubeRadius: number,
      material: THREE.Material,
      tickCount: number,
      tickMaterial: THREE.Material
    ) {
      const ringGroup = new THREE.Group();
      const torus = new THREE.Mesh(new THREE.TorusGeometry(radius, tubeRadius, 22, 160), material);
      torus.castShadow = true;
      ringGroup.add(torus);

      const tickGeo = new THREE.BoxGeometry(0.018, 0.11, 0.03);
      for (let i = 0; i < tickCount; i += 1) {
        const angle = (i / tickCount) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        const tick = new THREE.Mesh(tickGeo, tickMaterial);
        tick.scale.y = isMajor ? 1.45 : 0.85;
        tick.position.set(
          Math.cos(angle) * (radius + tubeRadius * 0.72),
          Math.sin(angle) * (radius + tubeRadius * 0.72),
          0
        );
        tick.rotation.z = angle - Math.PI / 2;
        ringGroup.add(tick);
      }
      return ringGroup;
    }

    const gimbalOuter = createEngravedGimbalRing(3.48, 0.038, brassMat, 48, slateMat);
    const gimbalMiddle = createEngravedGimbalRing(3.05, 0.03, slateMat, 36, brassMat);
    const gimbalInner = createEngravedGimbalRing(2.62, 0.024, brassMat, 24, slateMat);
    astrolabeGroup.add(gimbalOuter, gimbalMiddle, gimbalInner);

    /* =====================================================================
       Neural lattice: 3 → 4 → 1
       ===================================================================== */
    const neuralCoreGroup = new THREE.Group();
    neuralCoreGroup.position.y = 0.55;
    scene.add(neuralCoreGroup);

    interface WorldLabel {
      el: HTMLElement;
      target: THREE.Object3D;
      offsetY: number;
    }

    const worldLabels: WorldLabel[] = [];
    const interactiveTargets: THREE.Object3D[] = [];

    function createNeuronLabel(text: string, isOutput = false) {
      const el = document.createElement('div');
      el.className = `astro-label astro-label--neuron${isOutput ? ' is-output' : ''}`;
      el.innerHTML = `<span class="astro-label-name">${text}</span><span class="astro-label-val">0.00</span>`;
      labelsLayer.appendChild(el);
      return el;
    }

    function createStationLabel(title: string, subtitle: string, key: StationKey) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'astro-label astro-label--station';
      btn.innerHTML = `<span class="astro-label-title">${title}</span><span class="astro-label-sub">${subtitle}</span>`;
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        setCameraPreset(key);
      });
      labelsLayer.appendChild(btn);
      return btn;
    }

    const inputPositions = [
      new THREE.Vector3(-1.45, 0.95, 0.65),
      new THREE.Vector3(-1.65, 0, -0.55),
      new THREE.Vector3(-1.45, -0.95, 0.65),
    ];

    const hiddenPositions = [
      new THREE.Vector3(0, 1.28, 0),
      new THREE.Vector3(0, 0, 1.28),
      new THREE.Vector3(0, -1.28, 0),
      new THREE.Vector3(0, 0, -1.28),
    ];

    const outputPosition = new THREE.Vector3(0.95, 0, 0);

    interface Neuron {
      id: string;
      layer: 'input' | 'hidden' | 'output';
      index: number;
      holder: THREE.Group;
      mesh: THREE.Mesh;
      cage: THREE.Mesh;
      pos: THREE.Vector3;
      labelEl: HTMLElement;
      isOutput: boolean;
    }

    interface Synapse {
      from: Neuron;
      to: Neuron;
      weight: number;
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      pulseMesh: THREE.Mesh;
      phase: number;
    }

    const neurons: Neuron[] = [];
    const synapses: Synapse[] = [];

    const inputNeurons: Neuron[] = [];
    const hiddenNeurons: Neuron[] = [];
    let outputNeuron: Neuron | null = null;

    function createNeuronNode(
      id: string,
      layer: Neuron['layer'],
      index: number,
      pos: THREE.Vector3,
      labelText: string
    ): Neuron {
      const holder = new THREE.Group();
      holder.position.copy(pos);
      neuralCoreGroup.add(holder);

      const isInput = layer === 'input';
      const isHidden = layer === 'hidden';
      const isOutput = layer === 'output';

      let geometry: THREE.BufferGeometry;
      if (isInput) geometry = new THREE.TetrahedronGeometry(0.24, 0);
      else if (isHidden) geometry = new THREE.TorusKnotGeometry(0.14, 0.042, 64, 12, 2, 3);
      else geometry = new THREE.OctahedronGeometry(0.34, 0);

      const material = new THREE.MeshPhysicalMaterial({
        color: activeTheme.cobalt,
        emissive: activeTheme.cobalt,
        emissiveIntensity: 0.08,
        roughness: 0.24,
        metalness: 0.14,
        transmission: 0.22,
        thickness: 0.5,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      if (isInput) mesh.rotation.z = -Math.PI / 4;
      holder.add(mesh);

      let cageGeometry: THREE.BufferGeometry;
      if (isInput) cageGeometry = new THREE.ConeGeometry(0.26, 0.36, 3);
      else if (isHidden) cageGeometry = new THREE.TorusGeometry(0.26, 0.012, 10, 48);
      else cageGeometry = new THREE.IcosahedronGeometry(0.42, 0);

      const cageMaterial = new THREE.MeshBasicMaterial({
        color: activeTheme.slate,
        wireframe: true,
        transparent: true,
        opacity: 0.38,
      });
      const cage = new THREE.Mesh(cageGeometry, cageMaterial);
      if (isInput) cage.rotation.z = -Math.PI / 2;
      holder.add(cage);

      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(isOutput ? 0.56 : 0.38, 16, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { type: 'neuron', neuronId: id };
      holder.add(hitMesh);
      interactiveTargets.push(hitMesh);

      const labelEl = createNeuronLabel(labelText, isOutput);
      const neuron: Neuron = { id, layer, index, holder, mesh, cage, pos, labelEl, isOutput };
      neurons.push(neuron);
      worldLabels.push({ el: labelEl, target: holder, offsetY: isOutput ? 0.55 : 0.36 });
      return neuron;
    }

    inputPositions.forEach((position, index) => {
      inputNeurons.push(createNeuronNode(`x${index + 1}`, 'input', index, position, `x${index + 1}`));
    });

    hiddenPositions.forEach((position, index) => {
      hiddenNeurons.push(createNeuronNode(`h${index + 1}`, 'hidden', index, position, `h${index + 1}`));
    });

    outputNeuron = createNeuronNode('yhat', 'output', 0, outputPosition, 'ŷ');

    function createSynapticFilament(from: Neuron, to: Neuron, weight: number) {
      const start = from.pos.clone();
      const end = to.pos.clone();
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      mid.addScaledVector(mid.clone().normalize(), 0.24);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tubeRadius = 0.009 + Math.abs(weight) * 0.014;
      const tubeGeometry = new THREE.TubeGeometry(curve, 28, tubeRadius, 8, false);

      const color = weight >= 0 ? activeTheme.cobalt : activeTheme.terracotta;
      const tubeMaterial = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.38 + Math.abs(weight) * 0.24,
      });
      const mesh = new THREE.Mesh(tubeGeometry, tubeMaterial);
      neuralCoreGroup.add(mesh);

      const pulseMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.044, 12, 12),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 })
      );
      neuralCoreGroup.add(pulseMesh);

      synapses.push({ from, to, weight, curve, mesh, pulseMesh, phase: Math.random() });
    }

    // Weights for the 3 → 4 → 1 feed-forward pass.
    const W1 = [
      [0.85, -0.55, 0.65],
      [-0.6, 0.9, 0.45],
      [0.5, 0.4, -0.85],
      [0.75, 0.7, 0.55],
    ];
    const b1 = [0.1, -0.08, 0.12, -0.05];
    const W2 = [0.92, -0.78, 0.68, 0.88];
    const b2 = 0.05;

    for (let hidden = 0; hidden < 4; hidden += 1) {
      for (let input = 0; input < 3; input += 1) {
        createSynapticFilament(inputNeurons[input], hiddenNeurons[hidden], W1[hidden][input]);
      }
    }
    for (let hidden = 0; hidden < 4; hidden += 1) {
      createSynapticFilament(hiddenNeurons[hidden], outputNeuron, W2[hidden]);
    }

    /* =====================================================================
       Five orbiting sculptures on the 360° ecliptic ring
       ===================================================================== */
    const ECLIPTIC_RADIUS = 6.55;

    const eclipticTrack = new THREE.Mesh(
      new THREE.TorusGeometry(ECLIPTIC_RADIUS, 0.018, 16, 200),
      new THREE.MeshBasicMaterial({ color: activeTheme.brass, transparent: true, opacity: 0.5 })
    );
    eclipticTrack.rotation.x = Math.PI / 2;
    eclipticTrack.position.y = 0.55;
    scene.add(eclipticTrack);

    interface Satellite {
      pivot: THREE.Group;
      holder: THREE.Group;
      sculptureGroup: THREE.Group;
      hoverHalo: THREE.Mesh;
      animParts: Record<string, any>;
      accentMat: THREE.MeshPhysicalMaterial;
      glassMat: THREE.MeshPhysicalMaterial;
      accent: AccentKey;
      isOrbiting: boolean;
    }

    const satellites: Record<string, Satellite> = {};
    let focusedSatelliteKey: StationKey | null = null;
    let hoveredSatelliteKey: StationKey | null = null;

    function createBespokeSatellite(
      key: StationKey,
      initialAngle: number,
      title: string,
      subtitle: string,
      accent: AccentKey
    ) {
      const pivot = new THREE.Group();
      pivot.position.y = 0.55;
      pivot.rotation.y = initialAngle;
      scene.add(pivot);

      const holder = new THREE.Group();
      holder.position.set(ECLIPTIC_RADIUS, 0, 0);
      pivot.add(holder);

      const accentColor = getAccentColor(accent);

      const accentMat = new THREE.MeshPhysicalMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.08,
        roughness: 0.25,
        metalness: 0.22,
        transmission: 0.18,
        thickness: 0.4,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: activeTheme.ivory,
        emissive: accentColor,
        emissiveIntensity: 0.04,
        roughness: 0.18,
        metalness: 0.06,
        transmission: 0.58,
        transparent: true,
        opacity: 0.86,
      });

      const hoverHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.86, 0.94, 72),
        new THREE.MeshBasicMaterial({
          color: accentColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.3,
        })
      );
      hoverHalo.rotation.x = Math.PI / 2;
      hoverHalo.position.y = -0.84;
      holder.add(hoverHalo);

      const sculptureGroup = new THREE.Group();
      holder.add(sculptureGroup);

      const animParts: Record<string, any> = {};

      if (key === 'writetrace') {
        const nibGroup = new THREE.Group();
        const tineShape = new THREE.Shape();
        tineShape.moveTo(0, -0.78);
        tineShape.lineTo(-0.34, -0.15);
        tineShape.lineTo(-0.22, 0.62);
        tineShape.lineTo(-0.03, 0.62);
        tineShape.lineTo(-0.02, -0.78);
        tineShape.closePath();

        const extrudeOptions = {
          depth: 0.04,
          bevelEnabled: true,
          bevelThickness: 0.012,
          bevelSize: 0.012,
          bevelSegments: 2,
        };

        const leftTine = new THREE.Mesh(new THREE.ExtrudeGeometry(tineShape, extrudeOptions), slateMat);
        leftTine.position.z = -0.02;
        leftTine.castShadow = true;
        nibGroup.add(leftTine);

        const rightTine = leftTine.clone();
        rightTine.scale.x = -1;
        nibGroup.add(rightTine);

        const breatherRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 12, 36), brassMat);
        breatherRing.position.set(0, -0.14, 0.035);
        nibGroup.add(breatherRing);

        const nibCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.14, 24), brassMat);
        nibCollar.position.set(0, 0.68, 0);
        nibGroup.add(nibCollar);
        sculptureGroup.add(nibGroup);

        const opticalPrism = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.96, 3), glassMat);
        opticalPrism.position.set(0, 0.05, 0.24);
        sculptureGroup.add(opticalPrism);

        const helixGroup = new THREE.Group();
        helixGroup.position.set(0, 0.05, 0.24);
        for (let step = 0; step < 14; step += 1) {
          const t = (step / 13) * 2 - 1;
          const angle = t * Math.PI * 1.8;
          const y = t * 0.42;
          const radius = 0.15;

          const dotA = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), accentMat);
          dotA.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
          helixGroup.add(dotA);

          const dotB = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), brassMat);
          dotB.position.set(-Math.cos(angle) * radius, y, -Math.sin(angle) * radius);
          helixGroup.add(dotB);

          if (step % 2 === 0) {
            const rung = new THREE.Mesh(new THREE.BoxGeometry(radius * 2, 0.012, 0.012), accentMat);
            rung.position.set(0, y, 0);
            rung.rotation.y = -angle;
            helixGroup.add(rung);
          }
        }
        sculptureGroup.add(helixGroup);
        animParts.helixGroup = helixGroup;

        const scanBeam = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.024, 0.44), accentMat);
        scanBeam.position.set(0, 0.05, 0.24);
        sculptureGroup.add(scanBeam);
        animParts.scanBeam = scanBeam;
      } else if (key === 'moviemind') {
        sculptureGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.055, 16, 64), slateMat));
        sculptureGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.02, 12, 64), brassMat));

        const centralLens = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), accentMat);
        centralLens.scale.z = 0.45;
        sculptureGroup.add(centralLens);

        const blades: THREE.Mesh[] = [];
        for (let blade = 0; blade < 8; blade += 1) {
          const angle = (blade / 8) * Math.PI * 2;
          const bladePivot = new THREE.Group();
          bladePivot.rotation.z = angle;

          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.32, 0.13, 0.02),
            blade % 2 === 0 ? slateMat : brassMat
          );
          mesh.position.set(0.32, 0.09, blade % 2 === 0 ? 0.02 : -0.02);
          mesh.rotation.z = 0.42;
          bladePivot.add(mesh);

          sculptureGroup.add(bladePivot);
          blades.push(mesh);
        }
        animParts.blades = blades;

        [-0.36, 0.36].forEach((zOffset, index) => {
          const reel = new THREE.Mesh(
            new THREE.TorusGeometry(0.46, 0.018, 10, 48),
            index === 0 ? brassMat : slateMat
          );
          reel.position.z = zOffset;
          sculptureGroup.add(reel);

          for (let sprocketIndex = 0; sprocketIndex < 10; sprocketIndex += 1) {
            const angle = (sprocketIndex / 10) * Math.PI * 2;
            const sprocket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.03), brassMat);
            sprocket.position.set(Math.cos(angle) * 0.46, Math.sin(angle) * 0.46, zOffset);
            sprocket.rotation.z = angle;
            sculptureGroup.add(sprocket);
          }
        });

        const starGroup = new THREE.Group();
        const starCoords = [
          new THREE.Vector3(0.78, 0.46, 0.25),
          new THREE.Vector3(-0.82, 0.32, -0.22),
          new THREE.Vector3(0.55, -0.68, -0.28),
          new THREE.Vector3(-0.62, -0.58, 0.32),
        ];

        starCoords.forEach((point, index) => {
          const star = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.075, 0),
            index % 2 === 0 ? accentMat : slateMat
          );
          star.position.copy(point);
          starGroup.add(star);

          const lineGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), point]);
          const lineMaterial = new THREE.LineBasicMaterial({
            color: index % 2 === 0 ? accentColor : activeTheme.slate,
            transparent: true,
            opacity: 0.55,
          });
          starGroup.add(new THREE.Line(lineGeometry, lineMaterial));
        });

        sculptureGroup.add(starGroup);
        animParts.starGroup = starGroup;
      } else if (key === 'resumeforge') {
        const docsGroup = new THREE.Group();
        docsGroup.rotation.set(0.18, -0.32, 0.06);

        const barWidths = [
          [0.34, 0.26, 0.38],
          [0.28, 0.36, 0.22],
          [0.4, 0.3, 0.34],
        ];

        [-0.22, 0, 0.22].forEach((zLayer, layerIndex) => {
          const plate = new THREE.Mesh(
            new THREE.BoxGeometry(0.56, 0.74, 0.024),
            layerIndex === 1 ? glassMat : ivoryCeramicMat
          );
          plate.position.set(layerIndex * 0.04 - 0.04, layerIndex * 0.03 - 0.03, zLayer);
          plate.castShadow = true;
          docsGroup.add(plate);

          barWidths[layerIndex].forEach((barWidth, barIndex) => {
            const bar = new THREE.Mesh(
              new THREE.BoxGeometry(barWidth, 0.042, 0.032),
              barIndex === 0 ? brassMat : accentMat
            );
            bar.position.set(
              layerIndex * 0.04 - 0.04 - 0.2 + barWidth * 0.5,
              layerIndex * 0.03 - 0.03 + 0.16 - barIndex * 0.16,
              zLayer + 0.012
            );
            docsGroup.add(bar);
          });
        });
        sculptureGroup.add(docsGroup);

        const shieldCage = new THREE.Group();
        for (let hex = 0; hex < 3; hex += 1) {
          const hexRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.022, 8, 6), hex === 1 ? brassMat : accentMat);
          hexRing.rotation.set(hex * 0.95, hex * 1.15, hex * 0.5);
          shieldCage.add(hexRing);
        }
        sculptureGroup.add(shieldCage);
        animParts.shieldCage = shieldCage;
      } else if (key === 'about') {
        for (let step = 0; step < 3; step += 1) {
          const width = 0.92 - step * 0.18;
          const slab = new THREE.Mesh(
            new THREE.CylinderGeometry(width * 0.55, width * 0.62, 0.09, 8),
            step === 1 ? brassMat : slateMat
          );
          slab.position.y = -0.66 + step * 0.09;
          slab.castShadow = true;
          sculptureGroup.add(slab);
        }

        const axisRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 1.05, 16), slateMat);
        axisRod.position.y = -0.05;
        sculptureGroup.add(axisRod);

        const spiralGroup = new THREE.Group();
        const stepCount = 10;
        for (let step = 0; step < stepCount; step += 1) {
          const angle = (step / stepCount) * Math.PI * 2.3;
          const y = -0.36 + step * 0.072;
          const block = new THREE.Mesh(
            new THREE.BoxGeometry(0.26, 0.048, 0.11),
            step % 3 === 0 ? brassMat : step % 2 === 0 ? ivoryCeramicMat : slateMat
          );
          block.position.set(Math.cos(angle) * 0.22, y, Math.sin(angle) * 0.22);
          block.rotation.y = -angle;
          spiralGroup.add(block);
        }
        sculptureGroup.add(spiralGroup);

        const compassCrown = new THREE.Group();
        compassCrown.position.y = 0.56;
        const compassRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.018, 12, 48), brassMat);
        compassRing.rotation.x = Math.PI / 2;
        compassCrown.add(compassRing);

        const needleNorth = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 4), brassMat);
        needleNorth.rotation.z = -Math.PI / 2;
        needleNorth.position.x = 0.12;
        compassCrown.add(needleNorth);

        const needleSouth = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 4), slateMat);
        needleSouth.rotation.z = Math.PI / 2;
        needleSouth.position.x = -0.12;
        compassCrown.add(needleSouth);

        sculptureGroup.add(compassCrown);
        animParts.compassCrown = compassCrown;
      } else if (key === 'hireme') {
        [-1, 1].forEach((direction) => {
          const dishGroup = new THREE.Group();
          dishGroup.position.x = direction * 0.56;
          dishGroup.rotation.z = direction * (Math.PI / 2);

          const dishMaterial = slateMat.clone();
          dishMaterial.side = THREE.DoubleSide;

          const dish = new THREE.Mesh(
            new THREE.SphereGeometry(0.46, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42),
            dishMaterial
          );
          dishGroup.add(dish);

          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.02, 12, 48), brassMat);
          rim.rotation.x = Math.PI / 2;
          rim.position.y = 0.11;
          dishGroup.add(rim);

          sculptureGroup.add(dishGroup);
        });

        const messageCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), brassMat);
        messageCore.scale.set(1.25, 0.85, 0.65);
        sculptureGroup.add(messageCore);
        animParts.messageCore = messageCore;

        const pulseRings: Array<{ mesh: THREE.Mesh; phase: number }> = [];
        for (let ring = 0; ring < 3; ring += 1) {
          const pulseRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.28, 0.014, 10, 48),
            new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.72 })
          );
          pulseRing.rotation.y = Math.PI / 2;
          sculptureGroup.add(pulseRing);
          pulseRings.push({ mesh: pulseRing, phase: ring / 3 });
        }
        animParts.pulseRings = pulseRings;
      } else if (key === 'deepshield') {
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), accentMat);
        sculptureGroup.add(core);
        animParts.core = core;

        const shield = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.64, 1),
          new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.55 })
        );
        shield.scale.set(1, 1.15, 0.6);
        sculptureGroup.add(shield);
        animParts.shield = shield;

        const spectrum = new THREE.Group();
        for (let i = 0; i < 24; i += 1) {
          const a = (i / 24) * Math.PI * 2;
          const barHeight = 0.05 + Math.abs(Math.sin(i * 0.9)) * 0.16;
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(0.012, barHeight, 0.012),
            i % 3 === 0 ? brassMat : slateMat
          );
          bar.position.set(Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0);
          bar.rotation.z = a - Math.PI / 2;
          spectrum.add(bar);
        }
        sculptureGroup.add(spectrum);
        animParts.spectrum = spectrum;

        const scan = new THREE.Mesh(
          new THREE.PlaneGeometry(1.5, 1.5),
          new THREE.MeshBasicMaterial({
            color: accentColor,
            transparent: true,
            opacity: 0.1,
            side: THREE.DoubleSide,
          })
        );
        sculptureGroup.add(scan);
        animParts.scan = scan;

        const nodes = new THREE.Group();
        [
          [0.7, 0.3, 0.2],
          [-0.6, -0.4, 0.3],
          [0.2, -0.7, -0.2],
        ].forEach(([x, y, z], i) => {
          const node = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.065, 0),
            i % 2 === 0 ? brassMat : accentMat
          );
          node.position.set(x, y, z);
          nodes.add(node);
        });
        sculptureGroup.add(nodes);
        animParts.nodes = nodes;
      }

      const hitSphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.18, 16, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitSphere.userData = { type: 'satellite', satelliteKey: key };
      holder.add(hitSphere);
      interactiveTargets.push(hitSphere);

      const labelEl = createStationLabel(title, subtitle, key);
      worldLabels.push({ el: labelEl, target: holder, offsetY: 1.18 });

      satellites[key] = {
        pivot,
        holder,
        sculptureGroup,
        hoverHalo,
        animParts,
        accentMat,
        glassMat,
        accent,
        isOrbiting: true,
      };
    }

    const STEP_ANGLE = (Math.PI * 2) / 6;
    createBespokeSatellite('writetrace', 0.25, '01 · WriteTrace', 'ML writing forensics', 'cobalt');
    createBespokeSatellite('moviemind', 0.25 + STEP_ANGLE, '02 · MovieMind', 'Evidence-backed recs', 'brass');
    createBespokeSatellite('resumeforge', 0.25 + STEP_ANGLE * 2, '03 · ResumeForge', 'Privacy-first AI fit', 'sage');
    createBespokeSatellite('deepshield', 0.25 + STEP_ANGLE * 3, '04 · DeepShield', 'AI image forensics', 'sage');
    createBespokeSatellite('about', 0.25 + STEP_ANGLE * 4, '05 · About', 'Student first, builder', 'brass');
    createBespokeSatellite('hireme', 0.25 + STEP_ANGLE * 5, '06 · Hire Me', 'ayaanmsrit@gmail.com', 'terracotta');

    /* =====================================================================
       Neural math and readout
       ===================================================================== */
    const nnState = {
      x: [0.6, -0.4, 0.8],
      z1: [0, 0, 0, 0],
      h: [0, 0, 0, 0],
      z2: 0,
      yhat: 0,
    };

    let selectedNeuronId: string | null = null;
    let hoveredNeuronId: string | null = null;

    const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));
    const formatSigned = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(2)}`;
    let activationMode: 'tanh' | 'sigmoid' = 'tanh';
    const hiddenActivation = (z: number) => (activationMode === 'tanh' ? Math.tanh(z) : sigmoid(z));

    function computeForwardPass() {
      for (let hidden = 0; hidden < 4; hidden += 1) {
        let sum = b1[hidden];
        for (let input = 0; input < 3; input += 1) sum += W1[hidden][input] * nnState.x[input];
        nnState.z1[hidden] = sum;
        nnState.h[hidden] = hiddenActivation(sum);
      }
      let logit = b2;
      for (let hidden = 0; hidden < 4; hidden += 1) logit += W2[hidden] * nnState.h[hidden];
      nnState.z2 = logit;
      nnState.yhat = sigmoid(logit);
    }

    function updateNeuralVisuals() {
      computeForwardPass();

      hiddenEls.forEach((el, index) => {
        el.textContent = formatSigned(nnState.h[index]);
      });
      if (yhatEl) yhatEl.textContent = nnState.yhat.toFixed(2);

      labInputs.forEach((input, index) => {
        input.value = String(nnState.x[index]);
      });
      labValues.forEach((el, index) => {
        el.textContent = formatSigned(nnState.x[index]);
      });

      inputNeurons.forEach((neuron, index) => {
        const value = nnState.x[index];
        const color = value >= 0 ? activeTheme.cobalt : activeTheme.terracotta;
        const material = neuron.mesh.material as THREE.MeshPhysicalMaterial;
        material.color.set(color);
        material.emissive.set(color);
        material.emissiveIntensity = isDark
          ? 0.35 + Math.abs(value) * 0.65
          : 0.08 + Math.abs(value) * 0.08;
        neuron.holder.scale.setScalar(0.85 + Math.abs(value) * 0.35);
        const valueEl = neuron.labelEl.querySelector('.astro-label-val');
        if (valueEl) valueEl.textContent = formatSigned(value);
      });

      hiddenNeurons.forEach((neuron, index) => {
        const value = nnState.h[index];
        const color = value >= 0 ? activeTheme.cobalt : activeTheme.terracotta;
        const material = neuron.mesh.material as THREE.MeshPhysicalMaterial;
        material.color.set(color);
        material.emissive.set(color);
        material.emissiveIntensity = isDark
          ? 0.35 + Math.abs(value) * 0.75
          : 0.08 + Math.abs(value) * 0.1;
        neuron.holder.scale.setScalar(0.82 + Math.abs(value) * 0.45);
        const valueEl = neuron.labelEl.querySelector('.astro-label-val');
        if (valueEl) valueEl.textContent = formatSigned(value);
      });

      if (outputNeuron) {
        const material = outputNeuron.mesh.material as THREE.MeshPhysicalMaterial;
        material.color.set(activeTheme.brass);
        material.emissive.set(activeTheme.brass);
        material.emissiveIntensity = isDark ? 0.42 + nnState.yhat * 0.95 : 0.12 + nnState.yhat * 0.2;
        outputNeuron.holder.scale.setScalar(0.88 + nnState.yhat * 0.55);
        const valueEl = outputNeuron.labelEl.querySelector('.astro-label-val');
        if (valueEl) valueEl.textContent = nnState.yhat.toFixed(2);
      }

      synapses.forEach((synapse) => {
        const color = synapse.weight >= 0 ? activeTheme.cobalt : activeTheme.terracotta;
        (synapse.mesh.material as THREE.MeshBasicMaterial).color.set(color);
        (synapse.pulseMesh.material as THREE.MeshBasicMaterial).color.set(color);

        const focusId = selectedNeuronId ?? hoveredNeuronId;
        if (focusId) {
          const connected = synapse.from.id === focusId || synapse.to.id === focusId;
          (synapse.mesh.material as THREE.MeshBasicMaterial).opacity = connected ? 0.92 : 0.1;
        } else {
          (synapse.mesh.material as THREE.MeshBasicMaterial).opacity = 0.36 + Math.abs(synapse.weight) * 0.25;
        }
      });

      if (selectedNeuronId) updateSelectedNeuronFormula(selectedNeuronId);
    }

    function updateSelectedNeuronFormula(neuronId: string) {
      if (!formulaEl) return;
      if (neuronId.startsWith('x')) {
        const index = Number(neuronId[1]) - 1;
        formulaEl.textContent = `x${index + 1} = ${formatSigned(nnState.x[index])}`;
      } else if (neuronId.startsWith('h')) {
        const index = Number(neuronId[1]) - 1;
        formulaEl.textContent = `h${index + 1} = ${activationMode}(${nnState.z1[index].toFixed(2)}) = ${formatSigned(
          nnState.h[index]
        )}`;
      } else {
        formulaEl.textContent = `ŷ = sigmoid(${nnState.z2.toFixed(2)}) = ${nnState.yhat.toFixed(3)}`;
      }
    }

    /* ---------- Wire the existing Thinking Lab sliders ---------- */
    const externalSliders = Array.from(document.querySelectorAll<HTMLInputElement>('[data-input]'));

    function syncInputsFromSliders() {
      if (!externalSliders.length) return;
      nnState.x = externalSliders.map((slider) => Number(slider.value));
      updateNeuralVisuals();
    }

    const onExternalInput = () => syncInputsFromSliders();
    externalSliders.forEach((slider) => slider.addEventListener('input', onExternalInput));

    const onActivationChange = (event: Event) => {
      const detail = (event as CustomEvent<{ activation?: 'tanh' | 'sigmoid' }>).detail;
      if (detail?.activation === 'tanh' || detail?.activation === 'sigmoid') {
        activationMode = detail.activation;
        updateNeuralVisuals();
      }
    };
    window.addEventListener('lab:activationchange', onActivationChange);

    const onPresetSelect = (event: Event) => {
      const detail = (event as CustomEvent<{ preset?: PresetKey }>).detail;
      if (detail?.preset) {
        setCameraPreset(detail.preset);
      }
    };
    window.addEventListener('lab:flypreset', onPresetSelect);

    const onLabInput = (event: Event) => {
      const input = event.currentTarget as HTMLInputElement;
      const index = Number(input.dataset.labInput);
      const value = Number(input.value);
      nnState.x[index] = value;

      const external = externalSliders[index];
      if (external) {
        external.value = String(value);
        external.dispatchEvent(new Event('input', { bubbles: true }));
      } else {
        updateNeuralVisuals();
      }
    };
    labInputs.forEach((input) => input.addEventListener('input', onLabInput));

    syncInputsFromSliders();
    updateNeuralVisuals();

    /* =====================================================================
       Camera presets, inspector and clipboard
       ===================================================================== */
    const cameraFlight = {
      active: false,
      elapsed: 0,
      duration: 1.05,
      startPos: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
      startLook: new THREE.Vector3(),
      endLook: new THREE.Vector3(),
    };

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reduceMotionQuery.matches;
    let autoMotion = !reducedMotion;
    let isOrreryOrbiting = autoMotion;

    const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function startCameraFlight(goalPosition: THREE.Vector3, goalTarget: THREE.Vector3) {
      cameraFlight.startPos.copy(camera.position);
      cameraFlight.startLook.copy(controls.target);
      cameraFlight.endPos.copy(goalPosition);
      cameraFlight.endLook.copy(goalTarget);
      cameraFlight.elapsed = 0;
      cameraFlight.duration = reducedMotion ? 0.001 : 1.05;
      cameraFlight.active = true;
      controls.enabled = false;
    }

    function stageAspect() {
      const width = stage.clientWidth || 640;
      const height = stage.clientHeight || 420;
      return Math.max(0.4, width / height);
    }

    function overviewPosition() {
      const aspect = stageAspect();
      const fitRadius = 7.05;
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const distanceV = fitRadius / Math.tan(verticalFov / 2);
      const distanceH = fitRadius / (Math.tan(verticalFov / 2) * aspect);
      const distance = Math.max(distanceV, distanceH) * 0.94;
      return new THREE.Vector3(0, distance * 0.37, distance * 0.93);
    }

    const presetButtons = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-preset]'));

    function setActivePreset(presetKey: PresetKey) {
      presetButtons.forEach((button) => {
        const active = button.dataset.preset === presetKey;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    function unpauseAllSatellites() {
      focusedSatelliteKey = null;
      Object.values(satellites).forEach((satellite) => {
        satellite.isOrbiting = true;
      });
    }

    inspector.inert = true;

    function openInspector() {
      inspector.inert = false;
      inspector.classList.add('is-open');
      inspector.setAttribute('aria-hidden', 'false');
      inspector.focus({ preventScroll: true });
    }

    function closeInspector(returnFocus = false) {
      inspector.classList.remove('is-open');
      inspector.setAttribute('aria-hidden', 'true');
      inspector.inert = true;
      selectedNeuronId = null;
      updateNeuralVisuals();
      unpauseAllSatellites();
      if (returnFocus) stage.focus({ preventScroll: true });
    }

    function setCameraPreset(presetKey: PresetKey) {
      setActivePreset(presetKey);
      selectedNeuronId = null;
      updateNeuralVisuals();
      unpauseAllSatellites();

      if (presetKey === 'overview') {
        startCameraFlight(overviewPosition(), new THREE.Vector3(0, 0.5, 0));
        closeInspector();
      } else if (presetKey === 'lab') {
        const z = stageAspect() < 1 ? 7.4 : 5.4;
        startCameraFlight(new THREE.Vector3(0, 1.35, z), new THREE.Vector3(0, 0.55, 0));
        closeInspector();
      } else if (satellites[presetKey]) {
        focusedSatelliteKey = presetKey;
        satellites[presetKey].isOrbiting = false;

        const worldPosition = new THREE.Vector3();
        satellites[presetKey].holder.getWorldPosition(worldPosition);
        const radialOut = worldPosition.clone().setY(0).normalize();
        const focusDistance = stage.clientWidth < 640 ? 4.6 : 3.6;

        const goalPosition = worldPosition
          .clone()
          .addScaledVector(radialOut, focusDistance)
          .add(new THREE.Vector3(0, 1.15, 0));

        startCameraFlight(goalPosition, worldPosition);
        openStation(presetKey);
      }
    }

    function accentStyle(accent: AccentKey) {
      return getAccentColor(accent);
    }

    function stationLinks(links: LinkData[]) {
      return links
        .map((link) => {
          const target = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a class="astro-link${link.primary ? ' astro-link--primary' : ''}" href="${link.url}"${target}>${link.label}</a>`;
        })
        .join('');
    }

    function openStation(key: StationKey) {
      const data = STATIONS[key];
      const accent = accentStyle(data.accent);
      const index = STATION_ORDER.indexOf(key);

      if (inspectorBadge) {
        inspectorBadge.textContent = data.num;
        inspectorBadge.style.background = accent;
        inspectorBadge.style.color = '#fdfbf7';
      }
      if (inspectorKicker) {
        inspectorKicker.textContent = data.kicker;
        inspectorKicker.style.color = accent;
      }
      if (inspectorTitle) inspectorTitle.textContent = data.title;

      const emailBlock = data.email
        ? `<div class="astro-copy-row">
             <a class="astro-copy-email" href="mailto:${data.email}">${data.email}</a>
             <button type="button" class="astro-copy-btn" data-copy="${data.email}">Copy</button>
           </div>`
        : '';

      inspectorBody.innerHTML = `
        <p class="astro-insp-sub">${data.subtitle}</p>
        <p class="astro-insp-copy">${data.description}</p>
        ${emailBlock}
        <p class="astro-insp-label" style="color:${accent}">Architecture &amp; highlights</p>
        ${data.highlights.map((item) => `<div class="astro-highlight">${item}</div>`).join('')}
        <p class="astro-insp-label">Stack &amp; focus</p>
        <div class="astro-tags">${data.tags.map((tag) => `<span class="astro-tag">${tag}</span>`).join('')}</div>
        <div class="astro-links">${stationLinks(data.links)}</div>
      `;

      if (inspectorFoot) inspectorFoot.hidden = false;
      if (inspectorStep) inspectorStep.textContent = `Station ${index + 1} / ${STATION_ORDER.length}`;
      if (inspectorPrev) {
        inspectorPrev.onclick = () =>
          setCameraPreset(STATION_ORDER[(index - 1 + STATION_ORDER.length) % STATION_ORDER.length]);
      }
      if (inspectorNext) {
        inspectorNext.onclick = () => setCameraPreset(STATION_ORDER[(index + 1) % STATION_ORDER.length]);
      }

      openInspector();
    }

    function openNeuron(neuronId: string) {
      const accent = neuronId === 'yhat' ? activeTheme.brass : activeTheme.cobalt;
      const shortId = neuronId === 'yhat' ? 'ŷ' : neuronId;

      if (inspectorBadge) {
        inspectorBadge.textContent = shortId;
        inspectorBadge.style.background = accent;
        inspectorBadge.style.color = '#fdfbf7';
      }
      if (inspectorKicker) inspectorKicker.style.color = accent;
      if (inspectorFoot) inspectorFoot.hidden = true;

      if (neuronId.startsWith('x')) {
        const index = Number(neuronId[1]) - 1;
        const names = ['signal_alpha', 'context_beta', 'structure_gamma'];
        if (inspectorKicker) inspectorKicker.textContent = 'Thinking Lab · input sensor prism';
        if (inspectorTitle) inspectorTitle.textContent = `x${index + 1} · ${names[index]}`;
        inspectorBody.innerHTML = `
          <p class="astro-insp-copy">Input sensor prisms feed normalized continuous signals in [-1, +1] forward into all four hidden tanh resonators.</p>
          <div class="astro-math">
            <div>value = <strong>${formatSigned(nnState.x[index])}</strong></div>
            <div>outgoing weights = ${W1.map((row) => formatSigned(row[index])).join(', ')}</div>
          </div>
          <button type="button" class="astro-insp-action" data-pulse>Propagate signal pulse</button>
        `;
      } else if (neuronId.startsWith('h')) {
        const index = Number(neuronId[1]) - 1;
        if (inspectorKicker) inspectorKicker.textContent = 'Thinking Lab · hidden tanh resonator';
        if (inspectorTitle) inspectorTitle.textContent = `Hidden unit h${index + 1}`;
        inspectorBody.innerHTML = `
          <p class="astro-insp-copy">A weighted sum of the three input prisms plus bias, squashed into (-1, +1) by the hyperbolic tangent.</p>
          <div class="astro-math">
            <div>z₁ = Σ(wᵢ·xᵢ) + b = <strong>${nnState.z1[index].toFixed(3)}</strong></div>
            <div>h = tanh(${nnState.z1[index].toFixed(3)}) = <strong>${formatSigned(nnState.h[index])}</strong></div>
            <div>output weight v${index + 1} = <strong>${formatSigned(W2[index])}</strong></div>
          </div>
          <button type="button" class="astro-insp-action" data-pulse>Propagate signal pulse</button>
        `;
      } else {
        if (inspectorKicker) inspectorKicker.textContent = 'Thinking Lab · sigmoid decision crystal';
        if (inspectorTitle) inspectorTitle.textContent = 'Calibrated output ŷ';
        inspectorBody.innerHTML = `
          <p class="astro-insp-copy">Aggregates all four tanh resonators and maps the logit through σ(z) = 1 / (1 + e⁻ᶻ) into a calibrated probability in (0, 1).</p>
          <div class="astro-math">
            <div>logit z₂ = Σ(vⱼ·hⱼ) + c = <strong>${nnState.z2.toFixed(3)}</strong></div>
            <div>ŷ = sigmoid(${nnState.z2.toFixed(3)}) = <strong>${nnState.yhat.toFixed(4)}</strong></div>
          </div>
          <button type="button" class="astro-insp-action" data-pulse>Propagate signal pulse</button>
        `;
      }

      openInspector();
      updateNeuralVisuals();
    }

    /* ---------- Toast + clipboard ---------- */
    let toastTimeout = 0;

    function showToast(message: string) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add('is-visible');
      window.clearTimeout(toastTimeout);
      toastTimeout = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
    }

    async function copyText(text: string) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text}`);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          showToast(`Copied ${text}`);
        } catch {
          showToast(text);
        }
        document.body.removeChild(textarea);
      }
    }

    inspectorBody.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const copyButton = target.closest<HTMLElement>('[data-copy]');
      if (copyButton?.dataset.copy) {
        void copyText(copyButton.dataset.copy);
        return;
      }
      if (target.closest('[data-pulse]')) {
        pulseStart = pulseClock;
        stage.classList.add('is-pulsing');
        updateNeuralVisuals();
      }
    });

    /* =====================================================================
       Pointer interaction
       ===================================================================== */
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDown = { x: 0, y: 0 };

    function updatePointer(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    canvas.addEventListener('pointermove', (event) => {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveTargets, false);
      canvas.style.cursor = hits.length ? 'pointer' : 'grab';

      const satelliteHit = hits.find((hit) => hit.object.userData.type === 'satellite');
      hoveredSatelliteKey = satelliteHit ? (satelliteHit.object.userData.satelliteKey as StationKey) : null;

      if (!selectedNeuronId) {
        const neuronHit = hits.find((hit) => hit.object.userData.type === 'neuron');
        const nextHovered = neuronHit ? (neuronHit.object.userData.neuronId as string) : null;
        if (nextHovered !== hoveredNeuronId) {
          hoveredNeuronId = nextHovered;
          updateNeuralVisuals();
        }
      }
    });

    canvas.addEventListener('pointerdown', (event) => {
      pointerDown = { x: event.clientX, y: event.clientY };
      cameraFlight.active = false;
      controls.enabled = true;
    });

    canvas.addEventListener('pointerup', (event) => {
      if (Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 6) return;

      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveTargets, false);
      if (!hits.length) return;

      const data = hits[0].object.userData;
      if (data.type === 'neuron') {
        selectedNeuronId = data.neuronId as string;
        updateNeuralVisuals();
        openNeuron(selectedNeuronId);
      } else if (data.type === 'satellite') {
        setCameraPreset(data.satelliteKey as StationKey);
      }
    });

    /* =====================================================================
       Keyboard + buttons
       ===================================================================== */
    const KEY_PRESETS: Record<string, PresetKey> = {
      '1': 'overview',
      '2': 'lab',
      '3': 'writetrace',
      '4': 'moviemind',
      '5': 'resumeforge',
      '6': 'deepshield',
      '7': 'about',
      '8': 'hireme',
    };

    stage.addEventListener('keydown', (event) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (target.tagName === 'BUTTON' && event.key === ' ') return;

      const key = event.key.toLowerCase();
      if (event.key === 'Escape') {
        if (stage.classList.contains('is-theater')) {
          leaveTheater();
          renderFullscreenButton();
        }
        closeInspector(true);
      } else if (key === ' ') {
        event.preventDefault();
        toggleOrbit();
      } else if (key === 'r') {
        setCameraPreset('overview');
      } else if (key === 't') {
        setTheme(!isDark);
      } else if (key === 'f') {
        void toggleFullscreen();
      } else {
        const preset = KEY_PRESETS[key];
        if (preset) setCameraPreset(preset);
      }
    });

    const PAUSE_ICON = '<svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><rect x="1.5" y="1" width="2.5" height="8" rx="1"/><rect x="6" y="1" width="2.5" height="8" rx="1"/></svg>';
    const PLAY_ICON = '<svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M2 1.2v7.6a.5.5 0 0 0 .77.42l6-3.8a.5.5 0 0 0 0-.84l-6-3.8A.5.5 0 0 0 2 1.2Z"/></svg>';
    const MOON_ICON = '<svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M13.6 9.6A6.1 6.1 0 0 1 6.4 2.4a6.1 6.1 0 1 0 7.2 7.2Z"/></svg>';
    const SUN_ICON = '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M13 3l-1.4 1.4M4.4 11.6 3 13"/></svg>';
    const EXPAND_ICON = '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5l-4 4M2.5 13.5l4-4"/></svg>';
    const COMPRESS_ICON = '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M6.5 2.5v4h-4M9.5 13.5v-4h4M2.5 6.5l4-4M13.5 9.5l-4 4"/></svg>';

    function renderOrbitButton() {
      if (orbitIcon) orbitIcon.innerHTML = isOrreryOrbiting ? PAUSE_ICON : PLAY_ICON;
      if (orbitLabel) orbitLabel.textContent = isOrreryOrbiting ? 'Orbiting' : 'Paused';
      orbitToggle?.setAttribute('aria-pressed', String(isOrreryOrbiting));
    }

    function toggleOrbit() {
      isOrreryOrbiting = !isOrreryOrbiting;
      autoMotion = isOrreryOrbiting;
      renderOrbitButton();
    }

    function renderThemeButton() {
      if (themeIcon) themeIcon.innerHTML = isDark ? SUN_ICON : MOON_ICON;
      if (themeLabel) themeLabel.textContent = isDark ? 'Paper' : 'Night Ink';
      themeToggle?.setAttribute('aria-pressed', String(isDark));
    }

    function applyTheme(theme: Theme) {
      activeTheme = theme;
      scene.background = new THREE.Color(theme.bg);
      if (scene.fog instanceof THREE.FogExp2) scene.fog.color.set(theme.fog);
      scene.environmentIntensity = theme.envIntensity;

      slateMat.color.set(theme.slate);
      brassMat.color.set(theme.brass);
      brassMat.emissive.set(theme.brass);
      brassMat.emissiveIntensity = isDark ? 0.14 : 0.03;
      ivoryCeramicMat.color.set(theme.ivory);

      floorRingMat.color.set(theme.gridMain);
      radialMat.color.set(theme.gridSub);
      dustMat.color.set(theme.brass);
      (eclipticTrack.material as THREE.MeshBasicMaterial).color.set(theme.brass);

      Object.values(satellites).forEach((satellite) => {
        const accent = getAccentColor(satellite.accent);
        satellite.accentMat.color.set(accent);
        satellite.accentMat.emissive.set(accent);
        satellite.accentMat.emissiveIntensity = isDark ? 0.36 : 0.08;
        satellite.glassMat.color.set(theme.ivory);
        satellite.glassMat.emissive.set(accent);
        (satellite.hoverHalo.material as THREE.MeshBasicMaterial).color.set(accent);
      });

      neurons.forEach((neuron) => {
        (neuron.cage.material as THREE.MeshBasicMaterial).color.set(theme.slate);
      });

      updateNeuralVisuals();
    }

    function setTheme(dark: boolean) {
      isDark = dark;
      stage.classList.toggle('is-dark', isDark);
      applyTheme(isDark ? THEMES.dark : THEMES.paper);
      renderThemeButton();
    }

    type FullscreenDocument = Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    type FullscreenElement = HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    const fullscreenDoc = document as FullscreenDocument;
    const fullscreenStage = stage as FullscreenElement;

    function isFullscreenActive() {
      return (
        document.fullscreenElement === stage ||
        fullscreenDoc.webkitFullscreenElement === stage ||
        stage.classList.contains('is-theater')
      );
    }

    function renderFullscreenButton() {
      const active = isFullscreenActive();
      if (fullscreenIcon) fullscreenIcon.innerHTML = active ? COMPRESS_ICON : EXPAND_ICON;
      if (fullscreenLabel) fullscreenLabel.textContent = active ? 'Exit' : 'Full screen';
      fullscreenToggle?.setAttribute('aria-pressed', String(active));
      fullscreenToggle?.classList.toggle('is-active', active);
      fullscreenToggle?.setAttribute('title', active ? 'Exit full screen (F)' : 'Full screen (F)');
    }

    function enterTheater() {
      stage.classList.add('is-theater');
      document.documentElement.classList.add('astrolabe-lock');
    }

    function leaveTheater() {
      stage.classList.remove('is-theater');
      document.documentElement.classList.remove('astrolabe-lock');
    }

    let fullscreenFallbackTimer = 0;

    function clearFullscreenFallback() {
      window.clearTimeout(fullscreenFallbackTimer);
      fullscreenFallbackTimer = 0;
    }

    async function toggleFullscreen() {
      if (isFullscreenActive()) {
        clearFullscreenFallback();
        try {
          if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen();
          else if (fullscreenDoc.webkitFullscreenElement && fullscreenDoc.webkitExitFullscreen) {
            await fullscreenDoc.webkitExitFullscreen();
          }
        } catch {
          /* the browser may already have exited */
        }
        leaveTheater();
      } else {
        const request = fullscreenStage.requestFullscreen
          ? fullscreenStage.requestFullscreen()
          : fullscreenStage.webkitRequestFullscreen
            ? fullscreenStage.webkitRequestFullscreen()
            : null;

        if (request) {
          void Promise.resolve(request).catch(() => {
            enterTheater();
            renderFullscreenButton();
          });

          // Some embedded or headless browsers never settle the request,
          // so fall back to the CSS theater mode if native fullscreen stalls.
          clearFullscreenFallback();
          fullscreenFallbackTimer = window.setTimeout(() => {
            if (document.fullscreenElement !== stage && fullscreenDoc.webkitFullscreenElement !== stage) {
              enterTheater();
              renderFullscreenButton();
            }
          }, 900);
        } else {
          enterTheater();
        }
      }
      renderFullscreenButton();
    }

    const onFullscreenChange = () => {
      if (document.fullscreenElement === stage || fullscreenDoc.webkitFullscreenElement === stage) {
        clearFullscreenFallback();
        leaveTheater();
      }
      renderFullscreenButton();
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);

    orbitToggle?.addEventListener('click', toggleOrbit);
    themeToggle?.addEventListener('click', () => setTheme(!isDark));
    fullscreenToggle?.addEventListener('click', () => {
      void toggleFullscreen();
    });
    resetBtn?.addEventListener('click', () => setCameraPreset('overview'));
    presetButtons.forEach((button) => {
      button.addEventListener('click', () => setCameraPreset(button.dataset.preset as PresetKey));
    });
    inspectorClose?.addEventListener('click', () => closeInspector(true));

    reduceMotionQuery.addEventListener('change', (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        isOrreryOrbiting = false;
        autoMotion = false;
        renderOrbitButton();
      }
    });

    renderOrbitButton();
    renderThemeButton();
    renderFullscreenButton();
    if (isDark) applyTheme(activeTheme);

    /* =====================================================================
       Responsive sizing + visibility
       ===================================================================== */
    function resize() {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();
    camera.position.copy(overviewPosition());
    controls.update();

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(stage);

    /* =====================================================================
       Animation loop
       ===================================================================== */
    const projected = new THREE.Vector3();
    let animClock = 0;
    let pulseClock = 0;
    let pulseStart = -10;
    let lastTime = performance.now();
    let disposed = false;

    function animate() {
      if (disposed) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible || document.hidden) return;

      if (autoMotion) animClock += delta;
      pulseClock += delta;
      const time = animClock;

      // Counter-rotating gimbals
      gimbalOuter.rotation.z = time * 0.14;
      gimbalOuter.rotation.x = 0.35 + Math.sin(time * 0.3) * 0.08;
      gimbalMiddle.rotation.y = -time * 0.21;
      gimbalMiddle.rotation.z = 0.25 + Math.cos(time * 0.25) * 0.1;
      gimbalInner.rotation.x = time * 0.28;
      gimbalInner.rotation.y = -0.3 + Math.sin(time * 0.35) * 0.12;

      // Living neural core
      neuralCoreGroup.position.y = 0.55 + Math.sin(time * 1.15) * 0.07;
      inputNeurons.forEach((neuron, index) => {
        neuron.mesh.rotation.y = time * 0.55 + index;
      });
      hiddenNeurons.forEach((neuron, index) => {
        neuron.mesh.rotation.x = time * 0.65 + index;
        neuron.mesh.rotation.y = time * 0.85;
      });
      if (outputNeuron) {
        outputNeuron.mesh.rotation.y = time * (0.65 + nnState.yhat * 1.15);
        outputNeuron.cage.rotation.x = -time * 0.45;
        outputNeuron.cage.rotation.z = time * 0.35;
      }

      // Synaptic pulses
      const waveAge = pulseClock - pulseStart;
      if (waveAge >= 1.65 && stage.classList.contains('is-pulsing')) stage.classList.remove('is-pulsing');
      const baseSpeed = 0.28 + nnState.yhat * 0.35;

      synapses.forEach((synapse) => {
        let t: number;
        if (waveAge >= 0 && waveAge < 1.65) {
          const firstLayer = synapse.from.layer === 'input';
          const local = firstLayer ? waveAge / 0.8 : (waveAge - 0.72) / 0.8;
          t = Math.max(0, Math.min(1, local));
          synapse.pulseMesh.scale.setScalar(local >= 0 && local <= 1 ? 1.65 : 0.01);
        } else {
          const speed = baseSpeed + Math.abs(synapse.weight) * 0.22;
          t = (time * speed + synapse.phase) % 1;
          synapse.pulseMesh.scale.setScalar(0.95);
        }
        const point = synapse.curve.getPoint(t);
        synapse.pulseMesh.position.copy(point);
      });

      // Orbiting sculptures
      Object.entries(satellites).forEach(([key, satellite], index) => {
        if (isOrreryOrbiting && satellite.isOrbiting) {
          satellite.pivot.rotation.y += 0.002;
        }
        satellite.sculptureGroup.rotation.y = time * 0.42 + index * 1.1;
        satellite.holder.position.y = Math.sin(time * 1.3 + index * 1.4) * 0.14;

        const highlighted = hoveredSatelliteKey === key || focusedSatelliteKey === key;
        const targetOpacity = highlighted ? 0.78 : 0.3;
        const haloMaterial = satellite.hoverHalo.material as THREE.MeshBasicMaterial;
        haloMaterial.opacity += (targetOpacity - haloMaterial.opacity) * 0.12;

        const parts = satellite.animParts;
        if (key === 'writetrace') {
          if (parts.helixGroup) parts.helixGroup.rotation.y = time * 1.2;
          if (parts.scanBeam) parts.scanBeam.position.y = 0.05 + Math.sin(time * 2.4) * 0.42;
        } else if (key === 'moviemind') {
          if (parts.starGroup) parts.starGroup.rotation.y = -time * 0.75;
          if (parts.blades) {
            const aperture = 0.38 + Math.sin(time * 1.8) * 0.14;
            parts.blades.forEach((blade: THREE.Mesh) => {
              blade.rotation.z = aperture;
            });
          }
        } else if (key === 'resumeforge') {
          if (parts.shieldCage) {
            parts.shieldCage.rotation.x = time * 0.55;
            parts.shieldCage.rotation.z = -time * 0.45;
          }
        } else if (key === 'about') {
          if (parts.compassCrown) parts.compassCrown.rotation.y = Math.sin(time * 1.4) * 0.55;
        } else if (key === 'hireme') {
          if (parts.messageCore) parts.messageCore.rotation.y = time * 1.1;
          if (parts.pulseRings) {
            parts.pulseRings.forEach((ring: { mesh: THREE.Mesh; phase: number }) => {
              const cycle = (time * 0.55 + ring.phase) % 1;
              const scale = 0.75 + cycle * 1.55;
              ring.mesh.scale.set(scale, scale, 1);
              (ring.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - cycle) * 0.72;
            });
          }
        } else if (key === 'deepshield') {
          if (parts.core) parts.core.rotation.y = time * 1.4;
          if (parts.shield) {
            parts.shield.rotation.y = time * 0.6;
            parts.shield.rotation.x = Math.sin(time * 0.8) * 0.25;
          }
          if (parts.spectrum) parts.spectrum.rotation.z = -time * 0.4;
          if (parts.scan) parts.scan.position.y = Math.sin(time * 1.6) * 0.5;
          if (parts.nodes) parts.nodes.rotation.y = -time * 0.9;
        }
      });

      ambientDust.rotation.y = time * 0.02;

      // Cubic-eased camera flight
      if (cameraFlight.active) {
        cameraFlight.elapsed += delta;
        const raw = Math.min(cameraFlight.elapsed / cameraFlight.duration, 1);
        const eased = easeInOutCubic(raw);
        camera.position.lerpVectors(cameraFlight.startPos, cameraFlight.endPos, eased);
        controls.target.lerpVectors(cameraFlight.startLook, cameraFlight.endLook, eased);
        if (raw >= 1) {
          cameraFlight.active = false;
          controls.enabled = true;
        }
      }

      controls.update();

      // Project labels into the stage's 2D space
      const stageWidth = stage.clientWidth;
      const stageHeight = stage.clientHeight;

      worldLabels.forEach((item) => {
        item.target.getWorldPosition(projected);
        projected.y += item.offsetY;
        projected.project(camera);

        const behind = projected.z > 1;
        if (behind) {
          item.el.style.opacity = '0';
          item.el.style.pointerEvents = 'none';
          return;
        }

        const x = (projected.x * 0.5 + 0.5) * stageWidth;
        const y = (-projected.y * 0.5 + 0.5) * stageHeight;
        // Fade labels slightly when they drift behind HUD chrome (top controls / dock)
        const inTopHud = y < 56 || (y < 140 && x > stageWidth - 360) || (y < 190 && x < 240);
        const inBottomHud = y > stageHeight - 58;
        const outOfBounds = x < -20 || x > stageWidth + 20;
        const isStation = item.el.classList.contains('astro-label--station');
        item.el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        if (outOfBounds || inBottomHud) {
          item.el.style.opacity = '0';
          if (isStation) item.el.style.pointerEvents = 'none';
        } else if (inTopHud) {
          item.el.style.opacity = '0.22';
          if (isStation) item.el.style.pointerEvents = 'none';
        } else {
          item.el.style.opacity = '1';
          if (isStation) item.el.style.pointerEvents = 'auto';
        }
      });

      renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);
    stage.classList.add('is-ready');

    /* =====================================================================
       Dispose
       ===================================================================== */
    function dispose() {
      if (disposed) return;
      disposed = true;

      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      controls.dispose();
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
      clearFullscreenFallback();
      leaveTheater();

      externalSliders.forEach((slider) => slider.removeEventListener('input', onExternalInput));
      labInputs.forEach((input) => input.removeEventListener('input', onLabInput));
      window.removeEventListener('lab:activationchange', onActivationChange);
      window.removeEventListener('lab:flypreset', onPresetSelect);
      canvas.removeEventListener('wheel', onCanvasWheel, { capture: true } as EventListenerOptions);
      window.removeEventListener('keyup', onCanvasWheelEnd);

      scene.traverse((object) => {
        const meshLike = object as THREE.Mesh & { material?: THREE.Material | THREE.Material[] };
        if (meshLike.geometry) meshLike.geometry.dispose();
        const material = meshLike.material;
        if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
        else material?.dispose();
      });

      envTarget.dispose();
      roomEnv.dispose();
      renderer.dispose();

      labelsLayer.replaceChildren();
      stage.classList.remove('is-ready');
    }

    return dispose;
  }
