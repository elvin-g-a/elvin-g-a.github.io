/**
 * SGX PORTAFOLIO ESPACIAL — APLICACIÓN MODULAR EN JAVASCRIPT NATIVO
 * Archivo único editable a mano: configuración superior, audio Web Audio API,
 * escena 3D PBR (Three.js a 60 FPS) e interfaz responsiva.
 */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/* ============================================================================
   1. CONFIGURACIÓN EDITABLE (MODELOS 3D LOCALES, MEDIOS, TEXTOS Y GALERÍA)
   Edita aquí enlaces, modelos, textos o piezas de galería sin tocar el motor.
   ============================================================================ */

const ASSETS = {
  overlayHorizontal: './assets/overlays/viewport-horizontal.webp',
  overlayTilingHorizontal: './assets/overlays/tiling-horizontal.webp',
  overlayVertical: './assets/overlays/viewport-vertical.webp',
  starryskyHorizontal: './assets/overlays/starrysky_horizontal.webp',
  starryskyVertical: './assets/overlays/starrysky_vertical.webp',
  charBodyHorizontal: './assets/overlays/hchr_body.webp',
  charBodyVertical: './assets/overlays/vchr_body.webp',
  charHandRHorizontal: {
    idle: './assets/overlays/hchr_handr/hchr_handr_idle.png',
    a: './assets/overlays/hchr_handr/hchr_handr_a.webp',
    b: './assets/overlays/hchr_handr/hchr_handr_b.webp'
  },
  charHandLHorizontal: {
    center: './assets/overlays/hchr_handl/hchr_handl_center.png',
    up: './assets/overlays/hchr_handl/hchr_handl_up.png',
    diag_ru: './assets/overlays/hchr_handl/hchr_handl_diag_ru.png',
    right: './assets/overlays/hchr_handl/hchr_handl_right.png',
    diag_rd: './assets/overlays/hchr_handl/hchr_handl_diag_rd.png',
    down: './assets/overlays/hchr_handl/hchr_handl_down.png',
    diag_ld: './assets/overlays/hchr_handl/hchr_handl_diag_ld.png',
    left: './assets/overlays/hchr_handl/hchr_handl_left.png',
    diag_lu: './assets/overlays/hchr_handl/hchr_handl_diag_lu.png'
  },
  charHandRVertical: {
    idle: './assets/overlays/vchr_handr/vchr_handr_idle.png',
    a: './assets/overlays/vchr_handr/vchr_handr_a.webp',
    b: './assets/overlays/vchr_handr/vchr_handr_b.webp'
  },
  charHandLVertical: {
    center: './assets/overlays/vchr_handl/vchr_handl_center.png',
    up: './assets/overlays/vchr_handl/vchr_handl_up.png',
    diag_ru: './assets/overlays/vchr_handl/vchr_handl_diag_ru.png',
    right: './assets/overlays/vchr_handl/vchr_handl_right.png',
    diag_rd: './assets/overlays/vchr_handl/vchr_handl_diag_rd.png',
    down: './assets/overlays/vchr_handl/vchr_handl_down.png',
    diag_ld: './assets/overlays/vchr_handl/vchr_handl_diag_ld.png',
    left: './assets/overlays/vchr_handl/vchr_handl_left.png',
    diag_lu: './assets/overlays/vchr_handl/vchr_handl_diag_lu.png'
  },
  introGif: './assets/intro/bienvenidos.gif',
  gamesCover: './assets/juegos/mazescape_icon.png',
  bioPhoto: './assets/biografia/foto.jpg',
  mainTrack: './assets/music/maintrack.mp3'
};

/**
 * Catálogo de los 5 planetas interactivos organizados en sistema solar.
 * Introducción (Saturno) ocupa el centro y los demás orbitan a su alrededor.
 * Nombres de sección: Introduccion, Juegos, Galeria, Biografia, Contactos.
 */
const PLANETS = [
  {
    id: 'planeta-introduccion',
    section: 'Introduccion',
    name: 'Introducción',
    loreTitle: 'Planeta Introducción',
    loreDescription:
      'Colocado en el mismo centro, esta planeta sirve como ambassador del Sistema Andradema entero. Visitantes llegan a este planeta primero para conocer de que se trata el sistema.',
    color: '#D8C39D',
    radius: 0.75,
    orbitRadius: 0,
    orbitAngle: 0,
    orbitSpeed: 0,
    hasRings: false,
    chapterNumber: 1,
    modelUrl: './assets/models/saturn.glb'
  },
  {
    id: 'planeta-juegos',
    section: 'Juegos',
    name: 'Juegos',
    loreTitle: 'Planeta Juegos',
    loreDescription:
      'Este planeta es el centro de entretenimiento en todo el Sistema Andradema. Operando 24/7, aquí la diversión nunca se acaba.',
    color: '#4A90E2',
    radius: 0.67,
    orbitRadius: 2.22,
    orbitAngle: -Math.PI * 0.18,
    orbitSpeed: -0.052,
    hasRings: false,
    chapterNumber: 2,
    modelUrl: './assets/models/earth.glb'
  },
  {
    id: 'planeta-galeria',
    section: 'Galeria',
    name: 'Galería',
    loreTitle: 'Planeta Galería',
    loreDescription:
      'Todo arte en el Sistema Andradema se coloca en exhibición en este planeta. Las mejores obras se transmiten a naves cerca de su órbita para disfrutar desde lejos.',
    color: '#A0A0A0',
    radius: 0.55,
    orbitRadius: 1.50,
    orbitAngle: -Math.PI * 0.78,
    orbitSpeed: -0.075,
    hasRings: false,
    chapterNumber: 3,
    modelUrl: './assets/models/moon.glb'
  },
  {
    id: 'planeta-biografia',
    section: 'Biografia',
    name: 'Biografía',
    loreTitle: 'Planeta Biografía',
    loreDescription:
      'Un archivo inmenso de la historia del Sistema Andradema. Para naves cercanas, se transmite una breve descripción de quien hizo todo esto possible.',
    color: '#41729F',
    radius: 0.50,
    orbitRadius: 2.94,
    orbitAngle: Math.PI * 0.78,
    orbitSpeed: -0.038,
    hasRings: false,
    chapterNumber: 4,
    modelUrl: './assets/models/neptune.glb'
  },
  {
    id: 'planeta-contactos',
    section: 'Contactos',
    name: 'Contactos',
    loreTitle: 'Planeta Contactos',
    loreDescription:
      'El planeta más congelado es hogar a la base de comunicaciones en el Sistema Andradema. También, aquí se sirven las mejores piraguas del universo.',
    color: '#E06D53',
    radius: 0.45,
    orbitRadius: 3.66,
    orbitAngle: Math.PI * 0.18,
    orbitSpeed: -0.028,
    hasRings: false,
    chapterNumber: 5,
    modelUrl: './assets/models/mars.glb'
  }
];

/** Modelos 3D flotando en el espacio alrededor del sistema planetario (I.F) */
const FLOATING_PROPS = [
  {
    id: 'prop-mantecado',
    name: 'Mantecado',
    loreDescription:
      'Creado en Atlantic University, PR (2018-2022). Dulce referescante para dias calurosos, o dias frios si eres atrevido.',
    color: '#F7D08A',
    modelUrl: './assets/models/mantecado.glb',
    soundIndex: 2
  },
  {
    id: 'prop-hacha',
    name: 'Hacha',
    loreDescription:
      'Creado en Atlantic University, PR (2018-2022). Esta cubierto en un óxido rojo... ¿Verdad?',
    color: '#D96459',
    modelUrl: './assets/models/hacha.glb',
    soundIndex: 3
  },
  {
    id: 'prop-barril',
    name: 'Barril',
    loreDescription:
      'Creado en Atlantic University, PR (2018-2022). Un contenedor multi-uso y arma confiable para los gorilas.',
    color: '#B07D4F',
    modelUrl: './assets/models/barril.glb',
    soundIndex: 4
  },
  {
    id: 'prop-anvil',
    name: 'Anvil',
    loreDescription:
      'Creado en Atlantic University, PR (2018-2022). Refinador ideal tanto para armas como comedia.',
    color: '#8A9BB8',
    modelUrl: './assets/models/anvil.glb',
    soundIndex: 5
  }
];

const PORTFOLIO_CONTENT = {
  Introduccion: {
    heading: '¡Bienvenidos!',
    body: 'Soy Elvin G. Andrades. Resuelvo la falta de impacto visual en plataformas digitales a través de SGX.Showcase y SGX.System, creando conceptos y visuales optimizados en 2D y 3D que convierten proyectos visualmente estáticos en experiencias inmersivas inolvidables.',
    gifAlt: 'Animación de bienvenida de Elvin G. Andrades'
  },
  Juegos: {
    heading: 'Mazescape',
    coverAlt: 'Portada de Mazescape',
    body: 'Te encuentras atrapado en un laberinto con monstruos. Tienes que pelear para escapar, ¿pero podrás hacerlo a tiempo?',
    ctaLabel: 'Juega Mazescape Ahora',
    ctaUrl: 'https://ale-studio.itch.io/mazescape'
  },
  Biografia: {
    body: 'Elvin G. Andrades es un diseñador con talento excepcional en las artes digitales y una pasión tremenda para completar. Él especializa en el diseño de personajes, texturas y UV para modelos 3D, y diseños gráficos tales como logos e interfaces de usuario (UI). Recientemente, el artista fue ingresado en la compañía de Spatialgineers en el rango de Initiate después de haber completado los SGX Trials, su programa interno con el propósito de entrenar reclutas nuevos.',
    photoAlt: 'Fotografía de Elvin G. Andrades'
  },
  Contactos: {
    paragraphs: [
      '¿Quieres apoyo para tu proyecto? ¿Tienes preguntas? ¿Quieres seguirme en redes sociales?',
      'Envía un mensaje o chequea cómo voy en proyectos actuales. ¡Espero verte pronto!'
    ],
    email: 'elvingandrades@gmail.com',
    instagramHandle: '@elvinga.sgx',
    instagramUrl: 'https://www.instagram.com/elvinga.sgx'
  },
  Galeria: {
    description: 'Archivo visual de arte conceptual y diseño de interfaz. Selecciona cualquier obra para verla ampliada en pantalla.'
  }
};

const GALLERY_FILTER_ALL = 'todo';

const GALLERY_CATEGORIES = [
  {
    id: 'arte-mazescape',
    label: 'Arte de Mazescape',
    description: 'Diseño conceptual de niveles, criaturas, personajes y armas.'
  },
  {
    id: 'otros-proyectos',
    label: 'Otros Proyectos',
    description: 'Hojas de diseño de personajes, paletas cromáticas y expresión.'
  }
];

const GALLERY_ARTWORKS = [
  {
    id: 'concept-art-laberinto',
    title: 'Concepto de Laberinto',
    src: './assets/gallery/concept_art_concepto_laberinto.png',
    thumb: './assets/gallery/thumbs/concept_art_concepto_laberinto.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'concept-art-cerberus-turnaround',
    title: 'Concepto Cerberus Turnaround',
    src: './assets/gallery/concept_art_cerberus_turnaround.png',
    thumb: './assets/gallery/thumbs/concept_art_cerberus_turnaround.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'concept-art-maze-protag-turnaround',
    title: 'Concepto Progatonista Turnaround',
    src: './assets/gallery/concept_art_maze_protag_turnaround.png',
    thumb: './assets/gallery/thumbs/concept_art_maze_protag_turnaround.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'concept-art-mace-turnaround',
    title: 'Concepto Maza Turnaround',
    src: './assets/gallery/concept_art_mace_turnaround.png',
    thumb: './assets/gallery/thumbs/concept_art_mace_turnaround.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'concept-art-sword-turnaround',
    title: 'Concepto Espada Turnaround',
    src: './assets/gallery/concept_art_sword_turnaround.png',
    thumb: './assets/gallery/thumbs/concept_art_sword_turnaround.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'concept-art-machete-turnaround',
    title: 'Concepto Machete Turnaround',
    src: './assets/gallery/concept_art_machete_turnaround.png',
    thumb: './assets/gallery/thumbs/concept_art_machete_turnaround.webp',
    category: 'arte-mazescape'
  },
  {
    id: 'hud-elements-elvin-character-design',
    title: 'Diseño de Personaje - Clara',
    src: './assets/gallery/hud_elements_Elvin_Andrades_Character_Design.webp',
    thumb: './assets/gallery/thumbs/hud_elements_Elvin_Andrades_Character_Design.webp',
    category: 'otros-proyectos'
  },
  {
    id: 'hud-elements-portfolio-ashley',
    title: 'Diseño de Personaje - Ashley',
    src: './assets/gallery/hud_elements_Portfolio_-_Ashley.webp',
    thumb: './assets/gallery/thumbs/hud_elements_Portfolio_-_Ashley.webp',
    category: 'otros-proyectos'
  },
  {
    id: 'hud-elements-sir-cronus-concept',
    title: 'Diseño de Personaje - Sir Cronus',
    src: './assets/gallery/hud_elements_Sir_Cronus_Concept.webp',
    thumb: './assets/gallery/thumbs/hud_elements_Sir_Cronus_Concept.webp',
    category: 'otros-proyectos'
  },
  {
    id: 'concept-art-cyborg-octopus',
    title: 'Diseño de Personaje - Cyborg Octopus',
    src: './assets/gallery/concept_art_cyborg_octopus.png',
    thumb: './assets/gallery/concept_art_cyborg_octopus.png',
    category: 'otros-proyectos'
  }
];

/* ============================================================================
   2. CONSULTAS RESPONSIVAS DE VIEWPORT (4 FORMATOS + MÓVIL COMPACTO)
   ============================================================================ */

const MEDIA_QUERIES = {
  vertical: '(orientation: portrait)',
  mobileOnly: '(max-width: 639px) and (orientation: portrait)',
  tabletLandscape:
    '(orientation: landscape) and (min-width: 640px) and (max-width: 1368px) and (min-height: 501px), (orientation: landscape) and (min-height: 501px) and (hover: none) and (pointer: coarse)',
  desktopOrTabletLandscape:
    '(orientation: landscape) and (min-width: 640px) and (min-height: 501px), (orientation: landscape) and (min-width: 640px) and (hover: hover) and (pointer: fine)',
  mobileOrTabletDevice:
    '(orientation: portrait), (orientation: landscape) and (max-width: 1368px), (orientation: landscape) and (max-height: 500px), (hover: none) and (pointer: coarse)'
};

/** Geometría centralizada del arte CRT (horizontal 3840x1080 y vertical 2760x1920) */
const CRT_METRICS = {
  horizontal: {
    width: 3840,
    height: 1080,
    centerFrameWidth: 1920,
    glassLeft: 1125,
    glassRight: 2714,
    glassTop: 129,
    glassBottomLayout: 810,
    glassBottomHit: 926,
    safeLeft: 1165,
    safeRight: 2660,
    charLeft: 1848,
    charRight: 1991,
    charTop: 816,
    handRCrop: { x: 1840, y: 920, w: 400, h: 160 }
  },
  vertical: {
    width: 2760,
    height: 1920,
    centerFrameWidth: 1080,
    glassLeft: 981,
    glassRight: 1778,
    glassTop: 165,
    glassBottomLayout: 1620,
    glassBottomHit: 1754,
    safeLeft: 1010,
    safeRight: 1745,
    charLeft: 1308,
    charRight: 1451,
    charTop: 1656,
    handRCrop: { x: 1300, y: 1760, w: 400, h: 160 }
  }
};

const mqVertical = window.matchMedia(MEDIA_QUERIES.vertical);
const mqMobileOnly = window.matchMedia(MEDIA_QUERIES.mobileOnly);
const mqTabletLandscape = window.matchMedia(MEDIA_QUERIES.tabletLandscape);
const mqDesktopOrTabletLandscape = window.matchMedia(MEDIA_QUERIES.desktopOrTabletLandscape);
const mqMobileOrTabletDevice = window.matchMedia(MEDIA_QUERIES.mobileOrTabletDevice);
const mqDesktopComputer = window.matchMedia(
  '(min-width: 1024px) and (min-height: 501px) and (hover: hover) and (pointer: fine)'
);

const PANEL_SLUGS = {
  Introduccion: 'introduccion',
  Juegos: 'juegos',
  Galeria: 'galeria',
  Biografia: 'biografia',
  Contactos: 'contactos'
};

function getViewportFlags() {
  const isVertical = mqVertical.matches;
  return {
    isVertical,
    isMobileOnly: isVertical && mqMobileOnly.matches,
    isTabletLandscape: !isVertical && mqTabletLandscape.matches,
    isDesktopOrTabletLandscape: !isVertical && mqDesktopOrTabletLandscape.matches,
    isMobileOrTabletDevice: mqMobileOrTabletDevice.matches
  };
}

function getViewportMode(viewport = state.viewport, vh = window.innerHeight) {
  if (viewport.isVertical) {
    return viewport.isMobileOnly ? 'mobile-portrait' : 'tablet-portrait';
  }
  if (vh <= 500) {
    return 'mobile-landscape';
  }
  if (viewport.isTabletLandscape) {
    return 'tablet-landscape';
  }
  return 'desktop-landscape';
}

function isDesktopComputerMode() {
  return getViewportMode() === 'desktop-landscape' || mqDesktopComputer.matches;
}

function computeCrtGlassBounds(vw, vh, viewport = state.viewport) {
  const safeVw = Math.max(vw || window.innerWidth || 1, 1);
  const safeVh = Math.max(vh || window.innerHeight || 1, 1);
  const isVertical = viewport.isVertical;
  const m = isVertical ? CRT_METRICS.vertical : CRT_METRICS.horizontal;
  const scale = Math.min(safeVw / m.centerFrameWidth, safeVh / m.height);

  const overlayWidth = m.width * scale;
  const overlayHeight = m.height * scale;
  const frameWidth = m.centerFrameWidth * scale;
  const overlayLeft = (safeVw - overlayWidth) * 0.5;
  const overlayTop = (safeVh - overlayHeight) * 0.5;

  const rawLeft = overlayLeft + m.glassLeft * scale;
  const rawRight = overlayLeft + m.glassRight * scale;
  const rawTop = overlayTop + m.glassTop * scale;
  const rawBottom = overlayTop + m.glassBottomHit * scale;

  const left = Math.max(0, rawLeft);
  const right = Math.min(safeVw, rawRight);
  const top = Math.max(0, rawTop);
  const bottom = Math.min(safeVh, rawBottom);

  const width = Math.max(160, right - left);
  const height = Math.max(140, bottom - top);
  const charTopPx = overlayTop + m.charTop * scale;
  const charClearance = Math.max(0, Math.round(bottom - charTopPx));

  const clipTop = Math.max(0, overlayTop);
  const clipBottom = Math.max(0, safeVh - (overlayTop + overlayHeight));
  const clipLeft = isVertical ? Math.max(0, overlayLeft) : 0;
  const clipRight = isVertical ? Math.max(0, safeVw - (overlayLeft + overlayWidth)) : 0;

  return {
    left,
    top,
    right,
    bottom,
    width,
    height,
    scale,
    overlayLeft,
    overlayTop,
    overlayWidth,
    overlayHeight,
    frameWidth,
    overlayOffsetX: overlayLeft,
    clipTop,
    clipRight,
    clipBottom,
    clipLeft,
    charClearance,
    charLeftPx: overlayLeft + m.charLeft * scale,
    charRightPx: overlayLeft + m.charRight * scale,
    clippedLeft: rawLeft < 0,
    clippedRight: rawRight > safeVw
  };
}

/* ============================================================================
   3. MOTOR DE SONIDO (EFECTOS WEB AUDIO API + MÚSICA DE FONDO EN LOOP)
   ============================================================================ */

class AudioFX {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isMuted = false;
    this.volume = 0.65;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  playClick() {
    if (this.isMuted || !this.ensureContext() || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);

      gain.gain.setValueAtTime(0.08 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch (err) {
      console.debug('AudioFX playClick omitido:', err);
    }
  }

  playPlanetResonance(chapterIndex = 1) {
    if (this.isMuted || !this.ensureContext() || !this.ctx || !this.masterGain) return;
    try {
      const pentatonicScale = [261.63, 311.13, 349.23, 392.0, 466.16, 523.25];
      const baseFreq = pentatonicScale[Math.abs(chapterIndex) % pentatonicScale.length];
      const now = this.ctx.currentTime;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(baseFreq, now);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(baseFreq * 2, now);

      gain.gain.setValueAtTime(0.12 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.2);
      osc2.stop(now + 1.2);
    } catch (err) {
      console.debug('AudioFX playPlanetResonance omitido:', err);
    }
  }
}

const audioFX = new AudioFX();

class BackgroundMusic {
  constructor(src, volume = 1.0) {
    this.audio = new Audio(src);
    this.audio.loop = true;
    this.audio.preload = 'auto';
    this.audio.volume = volume;
    this.audio.muted = audioFX.isMuted;
    this.unlockBound = false;
    this.handleUnlock = this.handleUnlock.bind(this);
  }

  bindUnlockListeners() {
    if (this.unlockBound) return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this.handleUnlock, { passive: true });
    window.addEventListener('touchend', this.handleUnlock, { passive: true });
    window.addEventListener('click', this.handleUnlock, { passive: true });
    window.addEventListener('keydown', this.handleUnlock);
  }

  unbindUnlockListeners() {
    if (!this.unlockBound) return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this.handleUnlock);
    window.removeEventListener('touchend', this.handleUnlock);
    window.removeEventListener('click', this.handleUnlock);
    window.removeEventListener('keydown', this.handleUnlock);
  }

  handleUnlock(event) {
    if (audioFX.isMuted) return;
    if (event.type === 'pointerdown' && event.target instanceof Element && event.target.closest('#audio-mute-btn')) {
      return;
    }
    if (event.type === 'keydown' && event.code === 'KeyM') {
      return;
    }
    this.tryPlay();
  }

  tryPlay() {
    if (audioFX.isMuted) return;
    this.audio.muted = false;
    const playPromise = this.audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          this.unbindUnlockListeners();
        })
        .catch(() => {
          // El navegador bloqueó el autoplay con sonido: arrancará en la primera interacción
          this.bindUnlockListeners();
        });
    } else {
      this.unbindUnlockListeners();
    }
  }

  setMuted(muted) {
    this.audio.muted = muted;
    if (!muted && this.audio.paused) {
      this.tryPlay();
    }
  }
}

const bgMusic = new BackgroundMusic(ASSETS.mainTrack, 1.0);

/* ============================================================================
   4. ESTADO CENTRAL Y REFERENCIAS DEL DOM
   ============================================================================ */

const state = {
  selectedPlanet: null,
  selectedProp: null,
  isPanelMinimized: true,
  hoveredTargetId: null,
  hoveredTargetType: null,
  activeGalleryFilter: GALLERY_FILTER_ALL,
  galleryCarouselIndex: 0,
  galleryFilterScrollLeft: 0,
  activeArtwork: null,
  viewport: getViewportFlags(),
  overlayModeKey: '',
  handLDir: 'center',
  webglUnavailable: false,
  lastFocusedBeforeDrawer: null,
  lastFocusedBeforeLightbox: null,
  lastPointerType: 'mouse'
};

const dom = {
  starryskyOverlay: document.getElementById('starrysky-overlay'),
  activeSkyImg: null,
  canvasContainer: document.getElementById('space-canvas'),
  crtOverlay: document.getElementById('crt-overlay'),
  audioMuteBtn: document.getElementById('audio-mute-btn'),
  quickPlanetNav: document.getElementById('quick-planet-nav'),
  homeHint: document.getElementById('home-hint'),
  homeHintBtn: document.getElementById('home-hint-btn'),
  sceneStatus: document.getElementById('scene-status'),
  sceneStatusText: document.getElementById('scene-status-text'),
  sceneRetryBtn: document.getElementById('scene-retry-btn'),
  planetTooltip: document.getElementById('planet-tooltip'),
  panelStage: document.getElementById('crt-panel-stage'),
  drawer: document.getElementById('planet-drawer'),
  drawerTitle: document.getElementById('drawer-title'),
  drawerSubtitle: document.getElementById('drawer-subtitle'),
  drawerToggleSizeBtn: document.getElementById('drawer-toggle-size-btn'),
  drawerCloseBtn: document.getElementById('drawer-close-btn'),
  planetTabs: document.getElementById('planet-tabs'),
  drawerBody: document.getElementById('drawer-body'),
  crtLoreBlock: document.getElementById('crt-lore-block'),
  crtLoreTitle: document.getElementById('crt-lore-title'),
  crtLoreDesc: document.getElementById('crt-lore-desc'),
  lightbox: document.getElementById('artwork-lightbox'),
  lightboxMeta: document.getElementById('lightbox-meta'),
  lightboxTitle: document.getElementById('lightbox-title'),
  lightboxCategory: document.getElementById('lightbox-category'),
  lightboxCounter: document.getElementById('lightbox-counter'),
  lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
  lightboxPrevBtn: document.getElementById('lightbox-prev-btn'),
  lightboxNextBtn: document.getElementById('lightbox-next-btn'),
  lightboxStatus: document.getElementById('lightbox-status'),
  lightboxImage: document.getElementById('lightbox-image')
};

const planetTabButtons = new Map();
const handLLayers = new Map();
const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ============================================================================
   5. RENDERIZADOR DE OVERLAY ANIMADO WEBP, SPRITES HCHR Y PAREDES CONTINUAS
   Evita reconstruir el <img> animado al abrir/cerrar planetas para no reiniciar frames.
   ============================================================================ */

function setHandLDirection(dir) {
  const nextDir = ASSETS.charHandLHorizontal[dir] ? dir : 'center';
  if (state.handLDir === nextDir && handLLayers.size > 0) {
    return;
  }
  state.handLDir = nextDir;
  handLLayers.forEach((img, key) => {
    img.classList.toggle('is-active', key === nextDir);
  });
}

function createHandRController() {
  const DEFAULT_FRAME_MS = 100;
  const FALLBACK_CYCLE_MS = 400;
  const CONFIGS = {
    horizontal: {
      crop: CRT_METRICS.horizontal.handRCrop,
      assets: ASSETS.charHandRHorizontal
    },
    vertical: {
      crop: CRT_METRICS.vertical.handRCrop,
      assets: ASSETS.charHandRVertical
    }
  };

  const cache = {
    horizontal: {
      a: { frames: null },
      b: { frames: null }
    },
    vertical: {
      a: { frames: null },
      b: { frames: null }
    }
  };

  const preloadedVariants = new Set();
  let activeVariant = 'horizontal';
  let idleImg = null;
  let actionCanvas = null;
  let actionCtx = null;
  let actionFallbackImg = null;
  let isPlaying = false;
  let playToken = 0;
  let frameTimer = 0;

  const showIdle = () => {
    isPlaying = false;
    if (idleImg) idleImg.classList.add('is-active');
    if (actionCanvas) actionCanvas.classList.remove('is-active');
    if (actionFallbackImg) actionFallbackImg.classList.remove('is-active');
    if (actionCtx && actionCanvas) {
      actionCtx.clearRect(0, 0, actionCanvas.width, actionCanvas.height);
    }
  };

  const reset = () => {
    playToken += 1;
    clearTimeout(frameTimer);
    frameTimer = 0;
    showIdle();
  };

  const preloadAction = async (variant, key) => {
    const cfg = CONFIGS[variant];
    const url = cfg?.assets?.[key];
    if (!url || !('ImageDecoder' in window)) return;

    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const data = await response.arrayBuffer();
      const decoder = new window.ImageDecoder({
        data,
        type: 'image/webp',
        preferAnimation: true
      });
      await decoder.tracks.ready;

      const track = decoder.tracks.selectedTrack;
      const frameCount = Math.max(1, track?.frameCount || 1);
      const frames = [];

      for (let i = 0; i < frameCount; i += 1) {
        const decoded = await decoder.decode({ frameIndex: i, completeFramesOnly: true });
        const videoFrame = decoded.image;
        const bitmap = await createImageBitmap(
          videoFrame,
          cfg.crop.x,
          cfg.crop.y,
          cfg.crop.w,
          cfg.crop.h
        );
        const durationMs = Math.max(
          20,
          Math.round((videoFrame.duration || DEFAULT_FRAME_MS * 1000) / 1000)
        );
        videoFrame.close();
        frames.push({ bitmap, durationMs });
      }

      decoder.close();
      cache[variant][key].frames = frames;
    } catch (err) {
      console.debug(`handR preload fallback (${variant}/${key}):`, err);
    }
  };

  const ensurePreloaded = (variant) => {
    const safeVariant = variant === 'vertical' ? 'vertical' : 'horizontal';
    if (preloadedVariants.has(safeVariant)) return;
    preloadedVariants.add(safeVariant);
    preloadAction(safeVariant, 'a');
    preloadAction(safeVariant, 'b');
  };

  reducedMotionMq.addEventListener('change', () => {
    if (reducedMotionMq.matches) {
      reset();
    }
  });

  const getCropSize = (variant) => {
    const cfg = CONFIGS[variant] || CONFIGS.horizontal;
    return { width: cfg.crop.w, height: cfg.crop.h };
  };

  const bindElements = (variant, nextIdleImg, nextActionCanvas, nextActionFallbackImg) => {
    activeVariant = variant === 'vertical' ? 'vertical' : 'horizontal';
    ensurePreloaded(activeVariant);
    idleImg = nextIdleImg;
    actionCanvas = nextActionCanvas instanceof HTMLCanvasElement ? nextActionCanvas : null;
    actionCtx = actionCanvas ? actionCanvas.getContext('2d') : null;
    actionFallbackImg = nextActionFallbackImg instanceof HTMLImageElement ? nextActionFallbackImg : null;
    if (actionCtx) {
      actionCtx.imageSmoothingEnabled = false;
    }
    if (!isPlaying) {
      showIdle();
    }
  };

  const clearBindings = () => {
    idleImg = null;
    actionCanvas = null;
    actionCtx = null;
    actionFallbackImg = null;
  };

  const play = (key) => {
    const variant = state.viewport.isVertical ? 'vertical' : 'horizontal';
    const cfg = CONFIGS[variant];
    if (
      (key !== 'a' && key !== 'b') ||
      activeVariant !== variant ||
      reducedMotionMq.matches ||
      !idleImg ||
      (!actionCanvas && !actionFallbackImg)
    ) {
      return;
    }

    ensurePreloaded(variant);

    const token = ++playToken;
    clearTimeout(frameTimer);
    frameTimer = 0;
    isPlaying = true;

    const entry = cache[variant][key];
    if (actionCanvas && actionCtx && entry.frames && entry.frames.length > 0) {
      if (actionFallbackImg) actionFallbackImg.classList.remove('is-active');
      idleImg.classList.remove('is-active');
      actionCanvas.classList.add('is-active');

      const renderStep = (index) => {
        if (token !== playToken || !actionCtx || activeVariant !== variant) return;
        const frame = entry.frames[index];
        actionCtx.clearRect(0, 0, cfg.crop.w, cfg.crop.h);
        actionCtx.drawImage(frame.bitmap, 0, 0);

        frameTimer = window.setTimeout(() => {
          if (token !== playToken) return;
          if (index + 1 < entry.frames.length) {
            renderStep(index + 1);
          } else {
            showIdle();
          }
        }, frame.durationMs);
      };

      renderStep(0);
      return;
    }

    if (actionFallbackImg) {
      if (actionCanvas) actionCanvas.classList.remove('is-active');
      const nextSrc = cfg.assets[key];
      const baseAbs = new URL(nextSrc, window.location.href).href;
      // Fuerza reinicio de ciclo WebP animado sin usar blob: (compatible con CSP estricta de embeds)
      actionFallbackImg.src = '';
      actionFallbackImg.src = `${baseAbs}?play=${token}`;
      idleImg.classList.remove('is-active');
      actionFallbackImg.classList.add('is-active');
      frameTimer = window.setTimeout(() => {
        if (token !== playToken) return;
        showIdle();
      }, FALLBACK_CYCLE_MS);
      return;
    }

    showIdle();
  };

  const dispose = () => {
    reset();
    Object.values(cache).forEach((variantEntry) => {
      Object.values(variantEntry).forEach((actionEntry) => {
        if (Array.isArray(actionEntry.frames)) {
          actionEntry.frames.forEach((f) => f.bitmap?.close());
          actionEntry.frames = null;
        }
      });
    });
    preloadedVariants.clear();
  };

  return {
    getCropSize,
    bindElements,
    clearBindings,
    play,
    reset,
    dispose
  };
}

const handRController = createHandRController();

function createOverlayImg(src, className, decoding = 'async', eagerDecode = false) {
  const img = document.createElement('img');
  img.alt = '';
  img.draggable = false;
  img.decoding = decoding;
  img.className = className;
  img.src = src;
  if (eagerDecode && typeof img.decode === 'function') {
    img.decode().catch(() => {});
  }
  return img;
}

function buildOverlayFrame(variant) {
  const isVertical = variant === 'vertical';
  const baseSrc = isVertical ? ASSETS.overlayVertical : ASSETS.overlayHorizontal;
  const bodySrc = isVertical ? ASSETS.charBodyVertical : ASSETS.charBodyHorizontal;
  const handLAssets = isVertical ? ASSETS.charHandLVertical : ASSETS.charHandLHorizontal;
  const handRAssets = isVertical ? ASSETS.charHandRVertical : ASSETS.charHandRHorizontal;
  const cropSize = handRController.getCropSize(variant);

  const frame = document.createElement('div');
  frame.className = 'crt-frame';

  const baseImg = createOverlayImg(baseSrc, 'crt-overlay-img', 'sync', true);
  frame.appendChild(baseImg);

  Object.entries(handLAssets).forEach(([dir, src]) => {
    const handLImg = createOverlayImg(
      src,
      `crt-overlay-layer crt-handl-layer${dir === state.handLDir ? ' is-active' : ''}`,
      'sync',
      true
    );
    handLLayers.set(dir, handLImg);
    frame.appendChild(handLImg);
  });

  const handRIdleImg = createOverlayImg(
    handRAssets.idle,
    'crt-overlay-layer crt-handr-idle is-active',
    'sync',
    true
  );

  let handRCanvasEl = null;
  if ('ImageDecoder' in window) {
    handRCanvasEl = document.createElement('canvas');
    handRCanvasEl.width = cropSize.width;
    handRCanvasEl.height = cropSize.height;
    handRCanvasEl.className = `crt-overlay-layer crt-handr-action crt-handr-crop--${variant}`;
  }

  const handRFallbackImg = createOverlayImg(
    handRAssets.idle,
    'crt-overlay-layer crt-handr-action crt-handr-action--fallback',
    'sync',
    true
  );

  handRController.bindElements(variant, handRIdleImg, handRCanvasEl, handRFallbackImg);

  const bodyImg = createOverlayImg(bodySrc, 'crt-overlay-layer', 'sync', true);
  if (handRCanvasEl) {
    frame.append(handRIdleImg, handRFallbackImg, handRCanvasEl, bodyImg);
  } else {
    frame.append(handRIdleImg, handRFallbackImg, bodyImg);
  }

  return frame;
}

function mountOverlayTracks(variant) {
  const skySrc = variant === 'vertical' ? ASSETS.starryskyVertical : ASSETS.starryskyHorizontal;

  if (dom.starryskyOverlay) {
    const skyBand = document.createElement('div');
    skyBand.className = 'sky-band';
    const skyImg = createOverlayImg(skySrc, 'sky-overlay-img', 'async', false);
    dom.activeSkyImg = skyImg;
    skyBand.appendChild(skyImg);
    dom.starryskyOverlay.appendChild(skyBand);
  }

  const band = document.createElement('div');
  band.className = `crt-band crt-band--${variant}`;

  if (variant === 'horizontal') {
    const leftTiling = document.createElement('div');
    leftTiling.className = 'crt-tiling-side crt-tiling-side--left';
    const frame = buildOverlayFrame(variant);
    const rightTiling = document.createElement('div');
    rightTiling.className = 'crt-tiling-side crt-tiling-side--right';
    band.append(leftTiling, frame, rightTiling);
  } else {
    const frame = buildOverlayFrame(variant);
    band.appendChild(frame);
  }

  dom.crtOverlay.appendChild(band);
}

function syncCrtGlassBounds() {
  const vw = dom.crtOverlay?.clientWidth || window.innerWidth;
  const vh = dom.crtOverlay?.clientHeight || window.innerHeight;
  const bounds = computeCrtGlassBounds(vw, vh, state.viewport);
  const mode = getViewportMode(state.viewport, vh);

  state.crtBounds = bounds;
  state.viewportMode = mode;

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--crt-left', `${bounds.left.toFixed(2)}px`);
  rootStyle.setProperty('--crt-top', `${bounds.top.toFixed(2)}px`);
  rootStyle.setProperty('--crt-width', `${bounds.width.toFixed(2)}px`);
  rootStyle.setProperty('--crt-height', `${bounds.height.toFixed(2)}px`);
  rootStyle.setProperty('--crt-inset-left', `${Math.max(0, bounds.left).toFixed(2)}px`);
  rootStyle.setProperty('--crt-inset-top', `${Math.max(0, bounds.top).toFixed(2)}px`);
  rootStyle.setProperty('--crt-inset-right', `${Math.max(0, vw - bounds.right).toFixed(2)}px`);
  rootStyle.setProperty('--crt-inset-bottom', `${Math.max(0, vh - bounds.bottom).toFixed(2)}px`);
  rootStyle.setProperty('--crt-char-clearance', `${bounds.charClearance}px`);
  rootStyle.setProperty('--crt-overlay-w', `${bounds.overlayWidth.toFixed(2)}px`);
  rootStyle.setProperty('--crt-overlay-h', `${bounds.overlayHeight.toFixed(2)}px`);
  rootStyle.setProperty('--crt-overlay-left', `${bounds.overlayLeft.toFixed(2)}px`);
  rootStyle.setProperty('--crt-overlay-top', `${bounds.overlayTop.toFixed(2)}px`);
  rootStyle.setProperty('--crt-frame-w', `${bounds.frameWidth.toFixed(2)}px`);
  rootStyle.setProperty('--crt-band-clip-top', `${bounds.clipTop.toFixed(2)}px`);
  rootStyle.setProperty('--crt-band-clip-right', `${bounds.clipRight.toFixed(2)}px`);
  rootStyle.setProperty('--crt-band-clip-bottom', `${bounds.clipBottom.toFixed(2)}px`);
  rootStyle.setProperty('--crt-band-clip-left', `${bounds.clipLeft.toFixed(2)}px`);

  document.documentElement.dataset.viewportMode = mode;
  if (dom.panelStage) {
    dom.panelStage.dataset.viewportMode = mode;
  }

  return bounds;
}

function renderOverlay() {
  const { isVertical } = state.viewport;
  const variant = isVertical ? 'vertical' : 'horizontal';

  if (state.overlayModeKey !== variant) {
    state.overlayModeKey = variant;
    handLLayers.clear();
    handRController.clearBindings();
    dom.crtOverlay.innerHTML = '';
    if (dom.starryskyOverlay) {
      dom.starryskyOverlay.innerHTML = '';
      dom.activeSkyImg = null;
    }

    mountOverlayTracks(variant);
  }
}

/* ============================================================================
   6. INTERFAZ DEL PANEL PLANETARIO, PESTAÑAS Y VISOR LIGHTBOX
   ============================================================================ */

function createExpandIconSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const paths = [
    'M15 3h6v6',
    'M9 21H3v-6',
    'M21 3l-7 7',
    'M3 21l7-7'
  ];
  paths.forEach((d) => {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  });
  return svg;
}

function createChevronIconSvg(direction = 'left') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', direction === 'right' ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6');
  svg.appendChild(path);
  return svg;
}

function buildPlanetTabs() {
  dom.planetTabs.innerHTML = '';
  planetTabButtons.clear();

  PLANETS.forEach((planet) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'planet-tab-btn';
    btn.textContent = planet.name;
    btn.dataset.planetId = planet.id;
    btn.addEventListener('click', () => selectPlanet(planet, { minimized: false }));
    planetTabButtons.set(planet.id, btn);
    dom.planetTabs.appendChild(btn);
  });

  // Traduce rueda vertical a desplazamiento horizontal en pestañas desbordadas
  dom.planetTabs.addEventListener(
    'wheel',
    (event) => {
      if (dom.planetTabs.scrollWidth <= dom.planetTabs.clientWidth) return;
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        dom.planetTabs.scrollLeft += event.deltaY;
      }
    },
    { passive: false }
  );
}

function buildQuickPlanetNav() {
  if (!dom.quickPlanetNav) return;
  dom.quickPlanetNav.innerHTML = '';

  PLANETS.forEach((planet) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quick-planet-btn';
    btn.textContent = `${planet.chapterNumber}. ${planet.name}`;
    btn.addEventListener('click', () =>
      selectPlanet(planet, { focusDrawer: true, minimized: true })
    );
    dom.quickPlanetNav.appendChild(btn);
  });
}

function syncMuteButton() {
  if (!dom.audioMuteBtn) return;
  const muted = audioFX.isMuted;
  dom.audioMuteBtn.classList.toggle('is-muted', muted);
  dom.audioMuteBtn.setAttribute('aria-pressed', String(muted));
  const label = muted ? 'Activar sonido (tecla M)' : 'Silenciar sonido (tecla M)';
  dom.audioMuteBtn.setAttribute('aria-label', label);
  dom.audioMuteBtn.title = muted ? 'Activar sonido (M)' : 'Silenciar sonido (M)';
}

function handleToggleMute() {
  const muted = audioFX.toggleMute();
  bgMusic.setMuted(muted);
  syncMuteButton();
  if (!muted) {
    audioFX.playClick();
  }
  handRController.play(muted ? 'b' : 'a');
}

function syncHomeHint() {
  if (!dom.homeHint || !dom.homeHintBtn) return;
  const shouldHide =
    state.selectedPlanet !== null || state.selectedProp !== null || state.webglUnavailable;
  dom.homeHint.hidden = shouldHide;
  dom.homeHintBtn.textContent = '¡Bienvenidos! Elige un planeta para comenzar.';
}

function syncPlanetTabsLayout() {
  const isScrollable = state.viewport.isMobileOrTabletDevice;
  dom.planetTabs.classList.toggle('planet-tabs--scrollable', isScrollable);
  dom.planetTabs.classList.toggle('planet-tabs--desktop', !isScrollable);

  planetTabButtons.forEach((btn, id) => {
    const isActive = state.selectedPlanet?.id === id;
    btn.classList.toggle('is-active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function revealActivePlanetTab() {
  if (!state.selectedPlanet) return;
  const container = dom.planetTabs;
  const activeTab = planetTabButtons.get(state.selectedPlanet.id);
  if (!container || !activeTab) return;
  if (container.scrollWidth <= container.clientWidth) return;

  const tabLeft = activeTab.offsetLeft;
  const tabRight = tabLeft + activeTab.offsetWidth;
  const viewLeft = container.scrollLeft;
  const viewRight = viewLeft + container.clientWidth;
  const edgePadding = 12;

  if (tabLeft - edgePadding < viewLeft) {
    container.scrollTo({ left: Math.max(0, tabLeft - edgePadding), behavior: 'smooth' });
  } else if (tabRight + edgePadding > viewRight) {
    container.scrollTo({
      left: Math.min(
        container.scrollWidth - container.clientWidth,
        tabRight - container.clientWidth + edgePadding
      ),
      behavior: 'smooth'
    });
  }
}

function attachImageFallback(img, fallbackText, hideOnFail = false) {
  img.addEventListener('error', () => {
    if (hideOnFail) {
      const parent = img.parentElement;
      img.remove();
      if (parent && parent.children.length === 0) {
        parent.remove();
      }
      return;
    }
    const fallback = document.createElement('div');
    fallback.className = 'media-fallback';
    fallback.textContent = fallbackText;
    img.replaceWith(fallback);
  });
}

function isMobilePortraitMode(mode = state.viewportMode || getViewportMode()) {
  return mode === 'mobile-portrait';
}

function isGalleryCarouselMode() {
  return true;
}

function isMobileViewportMode(mode = state.viewportMode || getViewportMode()) {
  return mode === 'mobile-portrait' || mode === 'mobile-landscape';
}

function renderIntroduccionContent(container) {
  const copy = PORTFOLIO_CONTENT.Introduccion;
  const isLandscapeFit = !state.viewport.isVertical;

  if (isLandscapeFit) {
    const wrapper = document.createElement('div');
    wrapper.className = 'chapter-content intro-landscape';

    const header = document.createElement('div');
    header.className = 'intro-landscape-header';

    const h3 = document.createElement('h3');
    h3.className = 'chapter-heading';
    h3.textContent = copy.heading;

    const p = document.createElement('p');
    p.className = 'chapter-copy';
    p.textContent = copy.body;

    header.append(h3, p);

    const stage = document.createElement('div');
    stage.className = 'intro-gif-stage';

    const inner = document.createElement('div');
    inner.className = 'intro-gif-stage-inner';

    const img = document.createElement('img');
    img.src = ASSETS.introGif;
    img.alt = copy.gifAlt;
    img.width = 240;
    img.height = 476;
    img.referrerPolicy = 'no-referrer';
    img.className = 'mii-gif--landscape';
    attachImageFallback(img, copy.gifAlt, true);

    inner.appendChild(img);
    stage.appendChild(inner);
    wrapper.append(header, stage);
    container.appendChild(wrapper);
    return;
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'chapter-content chapter-stack';

  const textBlock = document.createElement('div');
  textBlock.className = 'chapter-stack chapter-stack--tight';

  const h3 = document.createElement('h3');
  h3.className = 'chapter-heading';
  h3.textContent = copy.heading;

  const p = document.createElement('p');
  p.className = 'chapter-copy';
  p.textContent = copy.body;

  textBlock.append(h3, p);

  const gifWrap = document.createElement('div');
  gifWrap.className = 'media-center media-center--padded';

  const img = document.createElement('img');
  img.src = ASSETS.introGif;
  img.alt = copy.gifAlt;
  img.width = 240;
  img.height = 476;
  img.referrerPolicy = 'no-referrer';
  img.className = 'mii-gif--portrait';
  attachImageFallback(img, copy.gifAlt, true);

  gifWrap.appendChild(img);
  wrapper.append(textBlock, gifWrap);
  container.appendChild(wrapper);
}

function renderJuegosContent(container) {
  const copy = PORTFOLIO_CONTENT.Juegos;
  const wrapper = document.createElement('div');
  wrapper.className = 'chapter-content chapter-stack';

  const h3 = document.createElement('h3');
  h3.className = 'chapter-heading';
  h3.textContent = copy.heading;

  const coverWrap = document.createElement('div');
  coverWrap.className = 'media-center';

  const img = document.createElement('img');
  img.src = ASSETS.gamesCover;
  img.alt = copy.coverAlt;
  img.width = 252;
  img.height = 200;
  img.referrerPolicy = 'no-referrer';
  img.className = 'games-cover-img';
  attachImageFallback(img, copy.coverAlt, true);

  coverWrap.appendChild(img);

  const p = document.createElement('p');
  p.className = 'chapter-copy';
  p.textContent = copy.body;

  const cta = document.createElement('a');
  cta.href = copy.ctaUrl;
  cta.target = '_blank';
  cta.rel = 'noopener noreferrer';
  cta.className = 'primary-cta primary-cta--games';
  cta.textContent = copy.ctaLabel;
  cta.addEventListener('click', () => {
    audioFX.playClick();
    handRController.play('a');
  });

  wrapper.append(h3, coverWrap, p, cta);
  container.appendChild(wrapper);
}

function renderBiografiaContent(container) {
  const copy = PORTFOLIO_CONTENT.Biografia;
  const wrapper = document.createElement('div');
  wrapper.className = 'chapter-content chapter-stack';

  const p = document.createElement('p');
  p.className = 'chapter-copy';
  p.textContent = copy.body;

  const photoWrap = document.createElement('div');
  photoWrap.className = 'media-center media-center--padded';

  const photoImg = document.createElement('img');
  photoImg.src = ASSETS.bioPhoto;
  photoImg.alt = copy.photoAlt;
  photoImg.width = 379;
  photoImg.height = 379;
  photoImg.referrerPolicy = 'no-referrer';
  photoImg.className = 'bio-photo-img';
  attachImageFallback(photoImg, copy.photoAlt, true);

  photoWrap.appendChild(photoImg);

  wrapper.append(p, photoWrap);
  container.appendChild(wrapper);
}

function renderContactosContent(container) {
  const copy = PORTFOLIO_CONTENT.Contactos;
  const wrapper = document.createElement('div');
  wrapper.className = 'chapter-content chapter-stack';

  const introBlock = document.createElement('div');
  introBlock.className = 'contact-intro';
  copy.paragraphs.forEach((line) => {
    const p = document.createElement('p');
    p.className = 'chapter-copy';
    p.textContent = line;
    introBlock.appendChild(p);
  });

  const list = document.createElement('div');
  list.className = 'contact-list';

  // Gmail accionable (mailto:) + botón copiar al portapapeles con confirmación
  const gmailItem = document.createElement('div');
  gmailItem.className = 'contact-item contact-item--action';

  const gmailLabel = document.createElement('div');
  gmailLabel.className = 'contact-label';
  gmailLabel.textContent = 'Gmail:';

  const gmailRow = document.createElement('div');
  gmailRow.className = 'contact-email-row';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'copy-email-btn';
  copyBtn.textContent = 'Copiar correo';
  copyBtn.setAttribute('aria-label', `Copiar correo ${copy.email}`);

  const copyFeedback = document.createElement('div');
  copyFeedback.className = 'copy-feedback';
  copyFeedback.setAttribute('role', 'status');
  copyFeedback.setAttribute('aria-live', 'polite');

  let copyFeedbackTimer = 0;
  copyBtn.addEventListener('click', async () => {
    audioFX.playClick();
    handRController.play('a');
    let copied = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(copy.email);
        copied = true;
      }
    } catch (err) {
      console.debug('Clipboard API no disponible, usando respaldo:', err);
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = copy.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.top = '0';
        helper.style.left = '0';
        helper.style.width = '1px';
        helper.style.height = '1px';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        helper.remove();
      } catch (err) {
        console.debug('Respaldo execCommand copy falló:', err);
      }
    }

    clearTimeout(copyFeedbackTimer);
    copyFeedback.textContent = copied ? '¡Correo copiado!' : 'Selecciona el correo para copiarlo.';
    copyFeedbackTimer = window.setTimeout(() => {
      copyFeedback.textContent = '';
    }, 2600);
  });

  if (!isDesktopComputerMode()) {
    const gmailLink = document.createElement('a');
    gmailLink.href = `mailto:${copy.email}`;
    gmailLink.className = 'contact-email';
    gmailLink.textContent = copy.email;
    gmailLink.addEventListener('click', () => {
      audioFX.playClick();
      handRController.play('a');
    });
    gmailRow.append(gmailLink, copyBtn);
  } else {
  const emailText = document.createElement('span');
  emailText.className = 'contact-email-text';
  emailText.textContent = copy.email;
  gmailRow.append(emailText, copyBtn);
}
  gmailItem.append(gmailLabel, gmailRow, copyFeedback);

  // Instagram con enlace directo
  const igItem = document.createElement('div');
  igItem.className = 'contact-item contact-item--action';

  const igLabel = document.createElement('div');
  igLabel.className = 'contact-label';
  igLabel.textContent = 'Instagram:';

  const igLink = document.createElement('a');
  igLink.href = copy.instagramUrl;
  igLink.target = '_blank';
  igLink.rel = 'noopener noreferrer';
  igLink.className = 'primary-cta';
  igLink.textContent = copy.instagramHandle;
  igLink.addEventListener('click', () => {
    audioFX.playClick();
    handRController.play('a');
  });

  igItem.append(igLabel, igLink);
  list.append(gmailItem, igItem);

  wrapper.append(introBlock, list);
  container.appendChild(wrapper);
}

function renderGaleriaContent(container) {
  const copy = PORTFOLIO_CONTENT.Galeria;
  const wrapper = document.createElement('div');
  wrapper.className = 'chapter-content gallery-wrapper';

  // Tarjeta introductoria (omite <h3> vacío si no hay título definido)
  const introCard = document.createElement('div');
  introCard.className = 'gallery-intro-card';

  if (copy.heading) {
    const introTitle = document.createElement('h3');
    introTitle.className = 'gallery-intro-title';
    introTitle.textContent = copy.heading;
    introCard.appendChild(introTitle);
  }

  const introDesc = document.createElement('p');
  introDesc.className = 'gallery-intro-copy';
  introDesc.textContent = copy.description;
  introCard.appendChild(introDesc);

  // Filtros de categoría
  const filterBar = document.createElement('div');
  filterBar.className = 'gallery-filters';
  filterBar.setAttribute('role', 'group');
  filterBar.setAttribute('aria-label', 'Filtrar galería por categoría');

  const filterTabs = [
    { id: GALLERY_FILTER_ALL, label: 'Todo' },
    ...GALLERY_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label }))
  ];

  let suppressFilterClick = false;
  let filterDragState = null;

  filterTabs.forEach((tab) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-filter-btn';
    const isActive = state.activeGalleryFilter === tab.id;
    if (isActive) {
      btn.classList.add('is-active');
    }
    btn.setAttribute('aria-pressed', String(isActive));
    btn.textContent = tab.label;
    btn.addEventListener('click', () => {
      if (suppressFilterClick) {
        suppressFilterClick = false;
        return;
      }
      if (state.activeGalleryFilter === tab.id) return;
      state.galleryFilterScrollLeft = filterBar.scrollLeft;
      state.activeGalleryFilter = tab.id;
      state.galleryCarouselIndex = 0;
      audioFX.playClick();
      handRController.play('a');
      renderDrawerBody();
    });
    filterBar.appendChild(btn);
  });

  filterBar.addEventListener('scroll', () => {
    state.galleryFilterScrollLeft = filterBar.scrollLeft;
  });

  filterBar.addEventListener(
    'wheel',
    (event) => {
      if (filterBar.scrollWidth <= filterBar.clientWidth) return;
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        filterBar.scrollLeft += event.deltaY;
      }
    },
    { passive: false }
  );

  filterBar.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (filterBar.scrollWidth <= filterBar.clientWidth) return;
    filterDragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: filterBar.scrollLeft,
      moved: false
    };
  });

  filterBar.addEventListener('pointermove', (event) => {
    if (!filterDragState || event.pointerId !== filterDragState.pointerId) return;
    const dx = event.clientX - filterDragState.startX;
    if (!filterDragState.moved && Math.abs(dx) > 6) {
      filterDragState.moved = true;
      suppressFilterClick = true;
    }
    if (filterDragState.moved) {
      filterBar.scrollLeft = filterDragState.startScrollLeft - dx;
    }
  });

  const endFilterDrag = (event) => {
    if (!filterDragState || event.pointerId !== filterDragState.pointerId) return;
    const wasMoved = filterDragState.moved;
    filterDragState = null;
    if (wasMoved) {
      window.setTimeout(() => {
        suppressFilterClick = false;
      }, 0);
    }
  };
  filterBar.addEventListener('pointerup', endFilterDrag);
  filterBar.addEventListener('pointercancel', endFilterDrag);

  requestAnimationFrame(() => {
    if (!filterBar.isConnected) return;
    if (state.galleryFilterScrollLeft > 0) {
      filterBar.scrollLeft = state.galleryFilterScrollLeft;
    }
    const activeBtn = filterBar.querySelector('.gallery-filter-btn.is-active');
    if (activeBtn && filterBar.scrollWidth > filterBar.clientWidth) {
      activeBtn.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      state.galleryFilterScrollLeft = filterBar.scrollLeft;
    }
  });

  const visibleCategories = GALLERY_CATEGORIES.filter(
    (cat) => state.activeGalleryFilter === GALLERY_FILTER_ALL || cat.id === state.activeGalleryFilter
  );

  // En vertical (móvil y tableta): carrusel sin scroll (1 obra visible a la vez + swipe + Anterior/Siguiente)
  if (isGalleryCarouselMode()) {
    wrapper.classList.add('gallery-wrapper--carousel');

    const carouselItems = [];
    visibleCategories.forEach((category) => {
      GALLERY_ARTWORKS.filter((art) => art.category === category.id).forEach((artwork) => {
        carouselItems.push({ artwork, categoryLabel: category.label });
      });
    });

    if (carouselItems.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'gallery-empty';
      empty.textContent = 'No hay obras en esta categoría todavía.';
      wrapper.append(introCard, filterBar, empty);
      container.appendChild(wrapper);
      return;
    }

    if (state.galleryCarouselIndex >= carouselItems.length || state.galleryCarouselIndex < 0) {
      state.galleryCarouselIndex = 0;
    }

    const carousel = document.createElement('section');
    carousel.className = 'gallery-carousel';
    carousel.setAttribute('aria-roledescription', 'carrusel');
    carousel.setAttribute('aria-label', 'Carrusel de obras de la galería');

    const metaBar = document.createElement('div');
    metaBar.className = 'gallery-carousel-meta';

    const categoryEl = document.createElement('span');
    categoryEl.className = 'gallery-carousel-category';

    const counterEl = document.createElement('span');
    counterEl.className = 'gallery-carousel-counter';
    counterEl.setAttribute('aria-live', 'polite');

    metaBar.append(categoryEl, counterEl);

    const stage = document.createElement('div');
    stage.className = 'gallery-carousel-stage';

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'artwork-card artwork-card--carousel';

    const thumbBox = document.createElement('div');
    thumbBox.className = 'artwork-thumb-box';

    const thumbInner = document.createElement('div');
    thumbInner.className = 'artwork-thumb-box-inner';

    const expandBadge = document.createElement('span');
    expandBadge.className = 'artwork-expand-icon';
    expandBadge.appendChild(createExpandIconSvg());

    thumbBox.append(thumbInner, expandBadge);

    const footer = document.createElement('div');
    footer.className = 'artwork-card-footer';

    const artTitle = document.createElement('div');
    artTitle.className = 'artwork-card-title';
    footer.appendChild(artTitle);

    card.append(thumbBox, footer);
    stage.appendChild(card);

    const controls = document.createElement('div');
    controls.className = 'gallery-carousel-controls';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'gallery-carousel-btn gallery-carousel-btn--prev';
    prevBtn.setAttribute('aria-label', 'Obra anterior');
    prevBtn.title = 'Obra anterior';

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'gallery-carousel-btn gallery-carousel-btn--next';
    nextBtn.setAttribute('aria-label', 'Siguiente obra');
    nextBtn.title = 'Siguiente obra';

    const multipleSlides = carouselItems.length > 1;
    prevBtn.disabled = !multipleSlides;
    nextBtn.disabled = !multipleSlides;

    controls.append(prevBtn, nextBtn);

    let activeSlideArtwork = null;
    let suppressNextCardClick = false;
    let swipeStart = null;

    const renderSlide = () => {
      const current = carouselItems[state.galleryCarouselIndex];
      activeSlideArtwork = current.artwork;

      categoryEl.textContent = current.categoryLabel;
      counterEl.textContent = `${state.galleryCarouselIndex + 1} / ${carouselItems.length}`;
      artTitle.textContent = current.artwork.title;
      card.setAttribute(
        'aria-label',
        `Ampliar ${current.artwork.title} (${state.galleryCarouselIndex + 1} de ${carouselItems.length})`
      );

      thumbInner.innerHTML = '';
      const img = document.createElement('img');
      img.src = current.artwork.thumb || current.artwork.src;
      img.alt = current.artwork.title;
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.className = 'artwork-thumb-img';
      let triedFullFallback = !current.artwork.thumb || current.artwork.thumb === current.artwork.src;
      img.addEventListener('error', () => {
        if (!triedFullFallback) {
          triedFullFallback = true;
          img.src = current.artwork.src;
          return;
        }
        const fallback = document.createElement('div');
        fallback.className = 'media-fallback';
        fallback.textContent = current.artwork.title;
        img.replaceWith(fallback);
      });
      thumbInner.appendChild(img);
    };

    const stepCarousel = (delta) => {
      if (carouselItems.length <= 1) return;
      state.galleryCarouselIndex =
        (state.galleryCarouselIndex + delta + carouselItems.length) % carouselItems.length;
      audioFX.playClick();
      handRController.play('a');
      renderSlide();
    };

    prevBtn.addEventListener('click', () => stepCarousel(-1));
    nextBtn.addEventListener('click', () => stepCarousel(1));

    card.addEventListener('click', () => {
      if (suppressNextCardClick) {
        suppressNextCardClick = false;
        return;
      }
      if (activeSlideArtwork) {
        openLightbox(activeSlideArtwork, card);
      }
    });

    stage.addEventListener('pointerdown', (event) => {
      if (carouselItems.length <= 1) return;
      swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });

    stage.addEventListener('pointerup', (event) => {
      if (!swipeStart || event.pointerId !== swipeStart.id) return;
      const dx = event.clientX - swipeStart.x;
      const dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        suppressNextCardClick = true;
        setTimeout(() => {
          suppressNextCardClick = false;
        }, 0);
        stepCarousel(dx < 0 ? 1 : -1);
      }
    });

    stage.addEventListener('pointercancel', () => {
      swipeStart = null;
    });

    const isTwoColumn = !state.viewport.isVertical;
    if (isTwoColumn) {
      wrapper.classList.add('gallery-wrapper--two-col');
      const leftCol = document.createElement('div');
      leftCol.className = 'gallery-two-col-left';
      leftCol.append(introCard, filterBar, controls);
      carousel.append(metaBar, stage);

      renderSlide();
      wrapper.append(leftCol, carousel);
    } else {
      carousel.append(metaBar, stage, controls);

      renderSlide();
      wrapper.append(introCard, filterBar, carousel);
    }

    container.appendChild(wrapper);
    return;
  }

  // Escritorio, tableta y móvil horizontal: rejilla por secciones con scroll vertical
  const sectionsContainer = document.createElement('div');
  sectionsContainer.className = 'gallery-sections';

  visibleCategories.forEach((category) => {
    const items = GALLERY_ARTWORKS.filter((art) => art.category === category.id);

    const section = document.createElement('section');
    section.className = 'gallery-section';

    const header = document.createElement('div');
    header.className = 'gallery-section-header';

    const topRow = document.createElement('div');
    topRow.className = 'gallery-section-top';

    const title = document.createElement('h4');
    title.className = 'gallery-section-title';
    title.textContent = category.label;

    const count = document.createElement('span');
    count.className = 'gallery-section-count';
    count.textContent = `${items.length} ${items.length === 1 ? 'archivo' : 'archivos'}`;

    topRow.append(title, count);

    const desc = document.createElement('p');
    desc.className = 'gallery-section-desc';
    desc.textContent = category.description;

    header.append(topRow, desc);
    section.appendChild(header);

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'gallery-empty';
      empty.textContent = 'No hay obras en esta categoría todavía.';
      section.appendChild(empty);
      sectionsContainer.appendChild(section);
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    items.forEach((artwork) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'artwork-card';
      card.addEventListener('click', () => openLightbox(artwork, card));

      const thumbBox = document.createElement('div');
      thumbBox.className = 'artwork-thumb-box';

      const img = document.createElement('img');
      img.src = artwork.thumb || artwork.src;
      img.alt = artwork.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.className = 'artwork-thumb-img';
      let triedFullFallback = !artwork.thumb || artwork.thumb === artwork.src;
      img.addEventListener('error', () => {
        if (!triedFullFallback) {
          triedFullFallback = true;
          img.src = artwork.src;
          return;
        }
        const fallback = document.createElement('div');
        fallback.className = 'media-fallback';
        fallback.textContent = artwork.title;
        img.replaceWith(fallback);
      });

      const expandBadge = document.createElement('span');
      expandBadge.className = 'artwork-expand-icon';
      expandBadge.appendChild(createExpandIconSvg());

      thumbBox.append(img, expandBadge);

      const footer = document.createElement('div');
      footer.className = 'artwork-card-footer';

      const artTitle = document.createElement('div');
      artTitle.className = 'artwork-card-title';
      artTitle.textContent = artwork.title;

      footer.appendChild(artTitle);
      card.append(thumbBox, footer);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    sectionsContainer.appendChild(section);
  });

  wrapper.append(introCard, filterBar, sectionsContainer);
  container.appendChild(wrapper);
}

const ADAPTIVE_TAB_SELECTOR =
  '.quick-planet-btn, .home-hint-btn, .scene-retry-btn, .planet-tab-btn, .copy-email-btn, .primary-cta, .gallery-filter-btn, .gallery-intro-card';
let adaptiveButtonRaf = 0;

function syncAdaptiveButtonTextures() {
  document.querySelectorAll(ADAPTIVE_TAB_SELECTOR).forEach((el) => {
    const width = el.getBoundingClientRect().width;
    if (!width) return;
    const isExLong = width > 512;
    const isLong = !isExLong && width > 256;
    el.classList.toggle('is-tab-exlong', isExLong);
    el.classList.toggle('is-tab-long', isLong);
  });
}

function scheduleAdaptiveButtonTextures() {
  if (adaptiveButtonRaf) return;
  adaptiveButtonRaf = requestAnimationFrame(() => {
    adaptiveButtonRaf = 0;
    syncAdaptiveButtonTextures();
  });
}

function renderDrawerBody() {
  const planet = state.selectedPlanet;
  if (!planet) return;

  const isContactos = planet.section === 'Contactos';
  const isIntroLandscape =
    planet.section === 'Introduccion' && !state.viewport.isVertical;
  const isNoScrollBody = planet.section === 'Galeria' && isGalleryCarouselMode();

  dom.drawerBody.className = 'drawer-body';
  if (isContactos) dom.drawerBody.classList.add('drawer-body--contactos');
  if (isIntroLandscape) dom.drawerBody.classList.add('drawer-body--intro-landscape');
  if (isNoScrollBody) dom.drawerBody.classList.add('drawer-body--mobile-noscroll');

  dom.drawerBody.innerHTML = '';

  switch (planet.section) {
    case 'Introduccion':
      renderIntroduccionContent(dom.drawerBody);
      break;
    case 'Juegos':
      renderJuegosContent(dom.drawerBody);
      break;
    case 'Galeria':
      renderGaleriaContent(dom.drawerBody);
      break;
    case 'Biografia':
      renderBiografiaContent(dom.drawerBody);
      break;
    case 'Contactos':
      renderContactosContent(dom.drawerBody);
      break;
  }

  scheduleAdaptiveButtonTextures();
}

let activeSpaceScene = null;

function syncDrawerShell() {
  const planet = state.selectedPlanet;
  const prop = state.selectedProp;
  syncCrtGlassBounds();

  if (!planet && !prop) {
    if (dom.panelStage) {
      dom.panelStage.hidden = true;
      dom.panelStage.classList.remove('is-minimized');
      delete dom.panelStage.dataset.panel;
    }
    dom.drawer.hidden = true;
    dom.drawer.classList.remove('is-minimized', 'is-prop-only');
    delete dom.drawer.dataset.panel;
    if (dom.drawerToggleSizeBtn) {
      dom.drawerToggleSizeBtn.hidden = true;
    }
    if (dom.crtLoreBlock) {
      dom.crtLoreBlock.hidden = true;
    }
    syncHomeHint();
    renderOverlay();
    return;
  }

  if (prop) {
    if (dom.panelStage) {
      dom.panelStage.hidden = false;
      dom.panelStage.classList.add('is-minimized');
      dom.panelStage.dataset.panel = 'prop';
    }
    dom.drawer.hidden = false;
    dom.drawer.dataset.panel = 'prop';
    for (const slug of Object.values(PANEL_SLUGS)) {
      dom.drawer.classList.toggle(`planet-drawer--${slug}`, false);
    }
    dom.drawer.classList.add('is-minimized', 'is-prop-only');
    dom.drawer.classList.toggle('planet-drawer--portrait', state.viewport.isVertical);
    dom.drawer.classList.toggle(
      'planet-drawer--mobile-portrait',
      state.viewport.isVertical && state.viewport.isMobileOnly
    );

    if (dom.drawerToggleSizeBtn) {
      dom.drawerToggleSizeBtn.hidden = true;
    }
    dom.drawerTitle.textContent = prop.name;
    dom.drawerSubtitle.hidden = true;

    if (dom.crtLoreBlock && dom.crtLoreTitle && dom.crtLoreDesc) {
      dom.crtLoreTitle.textContent = prop.name;
      dom.crtLoreDesc.textContent = prop.loreDescription;
      dom.crtLoreBlock.hidden = false;
    }

    syncHomeHint();
    renderOverlay();
    return;
  }

  const panelSlug = PANEL_SLUGS[planet.section] || String(planet.section).toLowerCase();
  const minimized = Boolean(state.isPanelMinimized);

  if (dom.panelStage) {
    dom.panelStage.hidden = false;
    dom.panelStage.classList.toggle('is-minimized', minimized);
    dom.panelStage.dataset.panel = panelSlug;
  }
  dom.drawer.hidden = false;
  dom.drawer.dataset.panel = panelSlug;

  for (const slug of Object.values(PANEL_SLUGS)) {
    dom.drawer.classList.toggle(`planet-drawer--${slug}`, panelSlug === slug);
  }
  dom.drawer.classList.remove('is-prop-only');
  dom.drawer.classList.toggle('is-minimized', minimized);
  dom.drawer.classList.toggle('planet-drawer--portrait', state.viewport.isVertical);
  dom.drawer.classList.toggle(
    'planet-drawer--mobile-portrait',
    state.viewport.isVertical && state.viewport.isMobileOnly
  );

  dom.drawerTitle.textContent = planet.name;
  const hasSubtitle = Boolean(planet.subtitle && String(planet.subtitle).trim());
  dom.drawerSubtitle.textContent = hasSubtitle ? planet.subtitle : '';
  dom.drawerSubtitle.hidden = !hasSubtitle;

  if (dom.drawerToggleSizeBtn) {
    dom.drawerToggleSizeBtn.hidden = false;
    dom.drawerToggleSizeBtn.classList.toggle('is-minimized', minimized);
    dom.drawerToggleSizeBtn.classList.toggle('is-expanded', !minimized);
    const label = minimized ? 'Expandir panel de información' : 'Minimizar panel y ver planeta';
    dom.drawerToggleSizeBtn.setAttribute('aria-label', label);
    dom.drawerToggleSizeBtn.title = minimized ? 'Más información' : 'Ver planeta';
  }

  if (dom.crtLoreBlock && dom.crtLoreTitle && dom.crtLoreDesc) {
    if (minimized) {
      dom.crtLoreTitle.textContent = planet.loreTitle || planet.name;
      dom.crtLoreDesc.textContent = planet.loreDescription || '';
      dom.crtLoreBlock.hidden = false;
    } else {
      dom.crtLoreBlock.hidden = true;
    }
  }

  syncHomeHint();
  syncPlanetTabsLayout();
  renderOverlay();
  scheduleAdaptiveButtonTextures();
}

function selectPlanet(planet, { focusDrawer = false, minimized = true } = {}) {
  const wasClosed = state.selectedPlanet === null && state.selectedProp === null;
  const changed = state.selectedPlanet?.id !== planet.id;
  if (wasClosed && document.activeElement instanceof HTMLElement) {
    state.lastFocusedBeforeDrawer = document.activeElement;
  }
  state.selectedProp = null;
  state.selectedPlanet = planet;
  state.isPanelMinimized = minimized;
  activeSpaceScene?.resetPropZoom();
  activeSpaceScene?.resetPlanetOrbitOverride();
  audioFX.playPlanetResonance(planet.chapterNumber);
  handRController.play('a');
  syncDrawerShell();
  if (changed) {
    renderDrawerBody();
    dom.drawerBody.scrollTop = 0;
  }
  requestAnimationFrame(() => {
    if (!state.isPanelMinimized) {
      revealActivePlanetTab();
    }
    if (focusDrawer && dom.drawerTitle) {
      dom.drawerTitle.focus({ preventScroll: true });
    }
  });
}

function togglePanelMinimized() {
  if (!state.selectedPlanet) return;
  state.isPanelMinimized = !state.isPanelMinimized;
  if (!state.isPanelMinimized) {
    activeSpaceScene?.resetPlanetOrbitOverride();
  }
  audioFX.playClick();
  handRController.play(state.isPanelMinimized ? 'b' : 'a');
  syncDrawerShell();
  if (!state.isPanelMinimized) {
    requestAnimationFrame(() => {
      revealActivePlanetTab();
    });
  }
}

function selectFloatingProp(prop) {
  if (!prop) return;
  const wasClosed = state.selectedPlanet === null && state.selectedProp === null;
  if (wasClosed && document.activeElement instanceof HTMLElement) {
    state.lastFocusedBeforeDrawer = document.activeElement;
  }
  state.selectedPlanet = null;
  state.selectedProp = prop;
  state.isPanelMinimized = true;
  activeSpaceScene?.resetPropZoom();
  activeSpaceScene?.resetPlanetOrbitOverride();
  audioFX.playPlanetResonance(prop.soundIndex || 2);
  handRController.play('a');
  syncDrawerShell();
}

function clearSelection(playSound = false, { restoreFocus = false } = {}) {
  const hadSelection = state.selectedPlanet !== null || state.selectedProp !== null;
  state.selectedPlanet = null;
  state.selectedProp = null;
  state.isPanelMinimized = true;
  activeSpaceScene?.resetPropZoom();
  activeSpaceScene?.resetHomeCameraToDefault();
  if (hadSelection) {
    if (playSound) audioFX.playClick();
    handRController.play('b');
  }
  syncDrawerShell();
  if (restoreFocus && state.lastFocusedBeforeDrawer?.isConnected) {
    state.lastFocusedBeforeDrawer.focus({ preventScroll: true });
  }
  state.lastFocusedBeforeDrawer = null;
}

const clearPlanetSelection = clearSelection;

function getVisibleGalleryArtworks() {
  if (state.activeGalleryFilter === GALLERY_FILTER_ALL) {
    return GALLERY_ARTWORKS;
  }
  return GALLERY_ARTWORKS.filter((art) => art.category === state.activeGalleryFilter);
}

let lightboxLoadToken = 0;

function renderLightboxArtwork(artwork) {
  const visible = getVisibleGalleryArtworks();
  const idx = visible.findIndex((item) => item.id === artwork.id);
  const catObj = GALLERY_CATEGORIES.find((c) => c.id === artwork.category);

  dom.lightboxTitle.textContent = artwork.title;
  dom.lightboxCategory.textContent = catObj ? catObj.label : 'Galería';

  if (dom.lightboxCounter) {
    if (visible.length > 1 && idx >= 0) {
      dom.lightboxCounter.textContent = `${idx + 1} / ${visible.length}`;
      dom.lightboxCounter.hidden = false;
    } else {
      dom.lightboxCounter.hidden = true;
    }
  }

  const showNav = visible.length > 1;
  if (dom.lightboxPrevBtn) dom.lightboxPrevBtn.hidden = !showNav;
  if (dom.lightboxNextBtn) dom.lightboxNextBtn.hidden = !showNav;

  const token = ++lightboxLoadToken;
  dom.lightboxImage.hidden = true;
  if (dom.lightboxStatus) {
    dom.lightboxStatus.textContent = 'Cargando obra...';
    dom.lightboxStatus.hidden = false;
  }

  dom.lightboxImage.onload = () => {
    if (token !== lightboxLoadToken) return;
    if (dom.lightboxStatus) dom.lightboxStatus.hidden = true;
    dom.lightboxImage.hidden = false;
  };

  dom.lightboxImage.onerror = () => {
    if (token !== lightboxLoadToken) return;
    dom.lightboxImage.hidden = true;
    if (dom.lightboxStatus) {
      dom.lightboxStatus.textContent = `No se pudo cargar «${artwork.title}».`;
      dom.lightboxStatus.hidden = false;
    }
  };

  dom.lightboxImage.alt = artwork.title;
  dom.lightboxImage.src = artwork.src;
  if (dom.lightboxImage.complete && dom.lightboxImage.naturalWidth > 0) {
    dom.lightboxImage.onload();
  }
}

function openLightbox(artwork, triggerEl = null) {
  state.lastFocusedBeforeLightbox =
    triggerEl instanceof HTMLElement
      ? triggerEl
      : document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
  state.activeArtwork = artwork;
  dom.lightbox.hidden = false;
  renderLightboxArtwork(artwork);
  audioFX.playClick();
  handRController.play('a');
  requestAnimationFrame(() => {
    dom.lightboxCloseBtn?.focus({ preventScroll: true });
  });
}

function stepLightbox(direction) {
  if (!state.activeArtwork) return;
  const visible = getVisibleGalleryArtworks();
  if (visible.length <= 1) return;
  const currentIdx = visible.findIndex((item) => item.id === state.activeArtwork.id);
  const baseIdx = currentIdx >= 0 ? currentIdx : 0;
  const nextIdx = (baseIdx + direction + visible.length) % visible.length;
  state.activeArtwork = visible[nextIdx];
  renderLightboxArtwork(state.activeArtwork);
  audioFX.playClick();
  handRController.play('a');
}

function closeLightbox() {
  if (!state.activeArtwork) return;
  lightboxLoadToken += 1;
  state.activeArtwork = null;
  dom.lightbox.hidden = true;
  dom.lightboxImage.onload = null;
  dom.lightboxImage.onerror = null;
  dom.lightboxImage.removeAttribute('src');
  if (dom.lightboxStatus) dom.lightboxStatus.hidden = true;
  audioFX.playClick();
  handRController.play('b');
  if (state.lastFocusedBeforeLightbox?.isConnected) {
    state.lastFocusedBeforeLightbox.focus({ preventScroll: true });
  }
  state.lastFocusedBeforeLightbox = null;
}

/* ============================================================================
   7. MOTOR 3D THREE.JS (PBR, ROOM ENVIRONMENT, MESHOPT GLB, 60 FPS ZERO-GC)
   ============================================================================ */

function initSpaceScene() {
  const container = dom.canvasContainer;
  if (!container) return;

  THREE.Cache.enabled = true;

  const getSafeDimensions = () => {
    const rawW = container.clientWidth || window.innerWidth || document.documentElement.clientWidth || 1280;
    const rawH = container.clientHeight || window.innerHeight || document.documentElement.clientHeight || 720;
    return {
      width: Math.max(Math.round(rawW), 1),
      height: Math.max(Math.round(rawH), 1)
    };
  };

  const { width, height } = getSafeDimensions();

  // Escena y atmósfera espacial acogedora (fondo transparente para conservar #0A1128 y #starrysky-overlay)
  const scene = new THREE.Scene();
  scene.background = null;
  scene.fog = new THREE.FogExp2(0x0A1128, 0.012);

  // Cámara de referencia fija (Home) + cámara animada en vivo
  const HOME_CAM_POS = new THREE.Vector3(0, 2.55, 5.2);
  const HOME_LOOK_TARGET = new THREE.Vector3(0, 0.65, -2.5);

  const homeCamera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
  homeCamera.position.copy(HOME_CAM_POS);
  homeCamera.lookAt(HOME_LOOK_TARGET);
  homeCamera.updateProjectionMatrix();
  homeCamera.updateMatrixWorld(true);

  const _homeRight = new THREE.Vector3();
  const _homeUp = new THREE.Vector3();
  const _homeBack = new THREE.Vector3();
  homeCamera.matrixWorld.extractBasis(_homeRight, _homeUp, _homeBack);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
  camera.position.copy(HOME_CAM_POS);
  camera.lookAt(HOME_LOOK_TARGET);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);

  // Vectores y parámetros para zoom/paralaje sincronizado y órbita 360 (Zero-GC)
  const HOME_CAM_DIST = HOME_CAM_POS.distanceTo(HOME_LOOK_TARGET);
  const MOBILE_PORTRAIT_HOME_ZOOM_FACTOR = 0.62;
  const TABLET_PORTRAIT_HOME_ZOOM_FACTOR = 0.52;
  const SKY_ZOOM_PARALLAX = 0.45;
  const SKY_PAN_PARALLAX = 0.70;
  const DEFAULT_HOME_CAM_POS = HOME_CAM_POS.clone();
  const DEFAULT_HOME_LOOK_TARGET = HOME_LOOK_TARGET.clone();
  const currentCamPos = HOME_CAM_POS.clone();
  const currentLookTarget = HOME_LOOK_TARGET.clone();
  const _desiredCamPos = HOME_CAM_POS.clone();
  const _desiredLookTarget = HOME_LOOK_TARGET.clone();
  const _axisWorldPos = new THREE.Vector3();
  const _camSpacePos = new THREE.Vector3();
  const _orbitPos = new THREE.Vector3();
  const _projectedPos = new THREE.Vector3();
  const _orbitOrigin = new THREE.Vector3();
  const _orbitOffset = new THREE.Vector3();
  const _propFocusPos = new THREE.Vector3();
  const _camWorldUp = new THREE.Vector3(0, 1, 0);
  const _orbitRight = new THREE.Vector3();
  const _orbitUp = new THREE.Vector3();
  const _orbitBack = new THREE.Vector3();
  const _defaultHomeSpherical = new THREE.Spherical();
  let crtHomeScreenX = 0.5;
  let crtHomeScreenY = 0.48;
  let activeHomeDepth = HOME_CAM_DIST;
  let currentSkyOriginX = 50;
  let currentSkyOriginY = 50;
  let currentSkyPanX = 0;
  let currentSkyPanY = 0;
  let lastStyledSkyEl = null;
  let lastSkyOriginStr = '';
  let lastSkyScaleStr = '';

  const _tooltipWorld = new THREE.Vector3();
  const _tooltipProj = new THREE.Vector3();

  const updateSceneStatusBanner = (text, { isError = false, showRetry = false } = {}) => {
    if (!dom.sceneStatus || !dom.sceneStatusText) return;
    if (!text) {
      dom.sceneStatus.hidden = true;
      dom.sceneStatus.classList.remove('is-error');
      if (dom.sceneRetryBtn) dom.sceneRetryBtn.hidden = true;
      return;
    }
    dom.sceneStatusText.textContent = text;
    dom.sceneStatus.classList.toggle('is-error', isError);
    dom.sceneStatus.hidden = false;
    if (dom.sceneRetryBtn) {
      dom.sceneRetryBtn.hidden = !showRetry;
      if (showRetry) scheduleAdaptiveButtonTextures();
    }
  };

  // Detección de WebGL por software (SwiftShader / llvmpipe / WARP)
  const isSoftwareGl = (() => {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch (err) {
      console.debug('Detección de GPU WebGL falló:', err);
      return false;
    }
  })();

  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
      depth: true
    });
  } catch (primaryErr) {
    console.warn('WebGLRenderer principal falló, intentando respaldo:', primaryErr);
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true });
    } catch (fallbackErr) {
      console.error('WebGL no disponible en este dispositivo:', fallbackErr);
      state.webglUnavailable = true;
      dom.quickPlanetNav?.classList.add('is-forced');
      syncHomeHint();
      updateSceneStatusBanner(
        'La vista 3D no está disponible aquí. Usa los capítulos de arriba para explorar.',
        { isError: true, showRetry: false }
      );
      return null;
    }
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, true);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  let contextLost = false;

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // Entorno PBR de estudio (RoomEnvironment a intensidad 0.5)
  try {
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environmentIntensity = 0.5;
    roomEnv.dispose();
    pmremGenerator.dispose();
  } catch (envErr) {
    console.warn('Respaldo de entorno PBR activo:', envErr);
  }

  // Iluminación equilibrada (calibrada a la mitad para preservar texturas planetarias)
  scene.add(new THREE.AmbientLight(0x8fa8ff, 0.19));

  const keyLight = new THREE.DirectionalLight(0xdef8ff, 0.925);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  scene.add(new THREE.HemisphereLight(0x51E6C4, 0x5E53CC, 0.36));

  const rimLight = new THREE.DirectionalLight(0x5E53CC, 0.675);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  // Campo estelar espacial procedural (1400 partículas en 360° alrededor del sistema)
  const starCount = 1400;
  const starGeo = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const colCyan = new THREE.Color(0x51E6C4);
  const colPurple = new THREE.Color(0x5E53CC);
  const colWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    const radius = 24 + Math.random() * 54;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    starPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    starPositions[i3 + 2] = radius * Math.cos(phi);

    const pick = Math.random();
    const color = pick < 0.45 ? colCyan : pick < 0.85 ? colPurple : colWhite;
    starColors[i3] = color.r;
    starColors[i3 + 1] = color.g;
    starColors[i3 + 2] = color.b;
  }

  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    fog: false
  });
  const starfieldGroup = new THREE.Group();
  starfieldGroup.add(new THREE.Points(starGeo, starMat));
  scene.add(starfieldGroup);

  // Sistema solar de 5 planetas (Introducción en el centro + 4 órbitas wireframe)
  const MAX_ORBIT_RADIUS = Math.max(...PLANETS.map((planet) => planet.orbitRadius), 1);
  const ORBIT_SEGMENTS = 128;
  const ORBIT_BASE_OPACITY = 0.26;
  const ORBIT_HOVER_OPACITY = 0.58;
  const ORBIT_SELECT_OPACITY = 0.74;
  const ORBIT_ACCENT_COLOR = new THREE.Color(0x51E6C4);

  const solarSystemGroup = new THREE.Group();
  scene.add(solarSystemGroup);

  const orbitCircleGeo = (() => {
    const positions = new Float32Array(ORBIT_SEGMENTS * 3);
    for (let i = 0; i < ORBIT_SEGMENTS; i++) {
      const theta = (i / ORBIT_SEGMENTS) * Math.PI * 2;
      positions[i * 3] = Math.cos(theta);
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  })();

  const planetItems = [];
  const planetById = new Map();
  const hitTargets = [];
  const gltfLoader = new GLTFLoader();
  gltfLoader.setCrossOrigin('anonymous');
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);

  const loadPlanetModel = (url, retriesLeft = 2) =>
    new Promise((resolve, reject) => {
      gltfLoader.load(url, resolve, undefined, (err) => {
        if (retriesLeft > 0) {
          window.setTimeout(() => {
            loadPlanetModel(url, retriesLeft - 1).then(resolve, reject);
          }, 900);
        } else {
          reject(err);
        }
      });
    });

  const modelLoadState = new Map();

  const refreshModelLoadBanner = () => {
    if (contextLost) return;
    let loadedCount = 0;
    let loadingCount = 0;
    let errorCount = 0;

    modelLoadState.forEach((status) => {
      if (status === 'loaded') loadedCount += 1;
      else if (status === 'loading') loadingCount += 1;
      else if (status === 'error') errorCount += 1;
    });

    const total = PLANETS.length;
    if (loadingCount > 0) {
      updateSceneStatusBanner(`Cargando planetas (${loadedCount}/${total})...`, {
        isError: false,
        showRetry: false
      });
    } else if (errorCount > 0) {
      const label =
        errorCount === 1
          ? 'No se pudo cargar 1 modelo 3D.'
          : `No se pudieron cargar ${errorCount} modelos 3D.`;
      updateSceneStatusBanner(label, { isError: true, showRetry: true });
    } else {
      updateSceneStatusBanner('');
    }
  };

  const startPlanetModelLoad = (item) => {
    const { planet, group, defaultRotAxis, placeholderMesh, placeholderGeo, placeholderMat } = item;
    if (item.modelLoaded || modelLoadState.get(planet.id) === 'loading') return;

    modelLoadState.set(planet.id, 'loading');
    refreshModelLoadBanner();

    loadPlanetModel(planet.modelUrl)
      .then((gltf) => {
        if (item.modelLoaded) return;
        item.modelLoaded = true;
        defaultRotAxis.remove(placeholderMesh);
        placeholderGeo.dispose();
        placeholderMat.dispose();

        const modelScene = gltf.scene;
        modelScene.updateMatrixWorld(true);

        const authoredAxis = modelScene.getObjectByName('rotation_axis');
        if (authoredAxis) {
          authoredAxis.scale.set(1, 1, 1);
          modelScene.updateMatrixWorld(true);

          const siblingNodes = [...modelScene.children].filter((child) => child !== authoredAxis);
          siblingNodes.forEach((child) => authoredAxis.attach(child));

          group.remove(defaultRotAxis);
          group.add(modelScene);
          item.rotAxis = authoredAxis;
        } else {
          defaultRotAxis.add(modelScene);
          item.rotAxis = defaultRotAxis;
        }

        modelScene.scale.setScalar(planet.radius);
        modelScene.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = !isSoftwareGl;
            node.receiveShadow = !isSoftwareGl;
          }
        });

        modelLoadState.set(planet.id, 'loaded');
        refreshModelLoadBanner();
      })
      .catch((error) => {
        console.warn(`No se pudo cargar el modelo 3D de ${planet.name}:`, error);
        modelLoadState.set(planet.id, 'error');
        refreshModelLoadBanner();
      });
  };

  if (dom.sceneRetryBtn) {
    dom.sceneRetryBtn.addEventListener('click', () => {
      audioFX.playClick();
      planetItems.forEach((item) => {
        if (modelLoadState.get(item.planet.id) === 'error') {
          startPlanetModelLoad(item);
        }
      });
    });
  }

  // Modelos flotantes en el espacio alrededor del sistema (posiciones al azar visibles en CRT)
  const propItems = [];
  const propById = new Map();
  const quadrantPool = [
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1]
  ];
  for (let i = quadrantPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quadrantPool[i], quadrantPool[j]] = [quadrantPool[j], quadrantPool[i]];
  }

  const startPropModelLoad = (item) => {
    const { prop, rotAxis, placeholderMesh, placeholderGeo, placeholderMat } = item;
    if (item.modelLoaded) return;

    loadPlanetModel(prop.modelUrl)
      .then((gltf) => {
        if (item.modelLoaded) return;
        item.modelLoaded = true;
        rotAxis.remove(placeholderMesh);
        placeholderGeo.dispose();
        placeholderMat.dispose();

        const modelScene = gltf.scene;
        modelScene.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(modelScene);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const normScale = (item.visualRadius * 2.0) / maxDim;

        const normPivot = new THREE.Group();
        modelScene.position.sub(center);
        normPivot.scale.setScalar(normScale);
        normPivot.add(modelScene);
        rotAxis.add(normPivot);

        modelScene.traverse((node) => {
          if (node.isMesh) {
            node.castShadow = !isSoftwareGl;
            node.receiveShadow = !isSoftwareGl;
          }
        });
      })
      .catch((error) => {
        console.warn(`No se pudo cargar el modelo 3D de ${prop.name}:`, error);
      });
  };

  FLOATING_PROPS.forEach((prop, idx) => {
    const group = new THREE.Group();
    const visualRadius = 0.56;

    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(visualRadius * 1.45, 14, 14),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false
      })
    );
    hitMesh.userData = { prop };
    group.add(hitMesh);
    hitTargets.push(hitMesh);

    const rotAxis = new THREE.Group();
    rotAxis.rotation.set(
      (Math.random() - 0.5) * 0.5,
      Math.random() * Math.PI * 2,
      (Math.random() - 0.5) * 0.4
    );
    group.add(rotAxis);

    const placeholderGeo = new THREE.OctahedronGeometry(visualRadius * 0.72, 1);
    const placeholderMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(prop.color),
      roughness: 0.45,
      metalness: 0.2
    });
    const placeholderMesh = new THREE.Mesh(placeholderGeo, placeholderMat);
    rotAxis.add(placeholderMesh);

    scene.add(group);

    const [qx, qy] = quadrantPool[idx % quadrantPool.length];
    const seed = {
      qx,
      qy,
      uFactor: 0.54 + Math.random() * 0.34,
      vFactor: 0.44 + Math.random() * 0.40,
      zOffset: -1.4 + Math.random() * 2.4,
      bobPhase: Math.random() * Math.PI * 2,
      bobSpeed: 0.65 + Math.random() * 0.45,
      spinSpeed: (idx % 2 === 0 ? 1 : -1) * (0.28 + Math.random() * 0.18)
    };

    const item = {
      group,
      hitMesh,
      rotAxis,
      placeholderMesh,
      placeholderGeo,
      placeholderMat,
      modelLoaded: false,
      prop,
      visualRadius,
      seed,
      basePosition: new THREE.Vector3(),
      baseScale: 1.0
    };
    propItems.push(item);
    propById.set(prop.id, item);

    startPropModelLoad(item);
  });

  PLANETS.forEach((planet) => {
    const group = new THREE.Group();

    // Esfera de colisión invisible para raycasting rápido y preciso
    const hitRadius = planet.radius * (planet.hasRings ? 1.45 : 1.38);
    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(hitRadius, 16, 16),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false
      })
    );
    hitMesh.userData = { planet };
    group.add(hitMesh);
    hitTargets.push(hitMesh);

    // Eje rotacional por defecto y esfera PBR mientras descarga el modelo GLB
    const defaultRotAxis = new THREE.Group();
    defaultRotAxis.name = 'rotation_axis';
    group.add(defaultRotAxis);

    const placeholderGeo = new THREE.SphereGeometry(planet.radius, 28, 28);
    const placeholderMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(planet.color),
      roughness: 0.45,
      metalness: 0.1
    });
    const placeholderMesh = new THREE.Mesh(placeholderGeo, placeholderMat);
    defaultRotAxis.add(placeholderMesh);

    scene.add(group);

    let orbitLine = null;
    let orbitMaterial = null;
    if (planet.orbitRadius > 0) {
      const orbitColor = ORBIT_ACCENT_COLOR.clone().lerp(new THREE.Color(planet.color), 0.25);
      orbitMaterial = new THREE.LineBasicMaterial({
        color: orbitColor,
        transparent: true,
        opacity: ORBIT_BASE_OPACITY,
        depthWrite: false,
        fog: false
      });
      orbitLine = new THREE.LineLoop(orbitCircleGeo, orbitMaterial);
      orbitLine.scale.setScalar(planet.orbitRadius);
      orbitLine.renderOrder = -1;
      solarSystemGroup.add(orbitLine);
    }

    const item = {
      group,
      hitMesh,
      rotAxis: defaultRotAxis,
      defaultRotAxis,
      placeholderMesh,
      placeholderGeo,
      placeholderMat,
      modelLoaded: false,
      planet,
      orbitLine,
      orbitMaterial,
      orbitAngle: planet.orbitAngle || 0,
      baseScale: 1.0
    };
    planetItems.push(item);
    planetById.set(planet.id, item);

    startPlanetModelLoad(item);
  });

  // Posicionamiento orbital sincronizado con el cristal CRT en cada formato
  const PLANE_DEPTH = 8.0;
  let orbitLayoutScale = 1.0;
  let orbitTimeScale = reducedMotionMq.matches ? 0 : 1;

  const syncPlanetOrbitPositions = () => {
    planetItems.forEach((item) => {
      const r = item.planet.orbitRadius * orbitLayoutScale;
      if (r > 0) {
        _orbitPos.set(
          Math.cos(item.orbitAngle) * r,
          0,
          Math.sin(item.orbitAngle) * r
        );
      } else {
        _orbitPos.set(0, 0, 0);
      }
      _orbitPos.applyMatrix4(solarSystemGroup.matrixWorld);
      item.group.position.copy(_orbitPos);
    });
  };

  const applyScreenCenteredOrbit = (
    orbitOrigin,
    camPosOut,
    lookTargetOut,
    spherical,
    targetScreenX,
    targetScreenY,
    fovDeg,
    aspect
  ) => {
    _orbitOffset.setFromSpherical(spherical);
    const dist = Math.max(_orbitOffset.length(), 0.25);
    _orbitBack.copy(_orbitOffset).divideScalar(dist);
    _orbitRight.crossVectors(_camWorldUp, _orbitBack);
    if (_orbitRight.lengthSq() < 1e-6) {
      _orbitRight.set(1, 0, 0);
    } else {
      _orbitRight.normalize();
    }
    _orbitUp.crossVectors(_orbitBack, _orbitRight).normalize();

    const halfH = dist * Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
    const halfW = halfH * aspect;
    const ndcX = targetScreenX * 2 - 1;
    const ndcY = 1 - targetScreenY * 2;

    lookTargetOut
      .copy(orbitOrigin)
      .addScaledVector(_orbitRight, -ndcX * halfW)
      .addScaledVector(_orbitUp, -ndcY * halfH);
    camPosOut.copy(lookTargetOut).add(_orbitOffset);
  };

  const updateStaticPlanetLayout = () => {
    const { width: vw, height: vh } = getSafeDimensions();
    const safeAspect = Number.isFinite(camera.aspect) && camera.aspect > 0 ? camera.aspect : vw / vh;
    const { isVertical, isMobileOnly } = state.viewport;
    const isTabletPortrait = isVertical && !isMobileOnly;

    const targetFov = isVertical ? 52 : 42;
    if (homeCamera.fov !== targetFov) {
      homeCamera.fov = targetFov;
    }
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
    homeCamera.aspect = safeAspect;
    homeCamera.updateProjectionMatrix();
    homeCamera.updateMatrixWorld(true);

    const halfHeight = PLANE_DEPTH * Math.tan(THREE.MathUtils.degToRad(homeCamera.fov * 0.5));
    const halfWidth = halfHeight * safeAspect;

    const m = isVertical ? CRT_METRICS.vertical : CRT_METRICS.horizontal;
    const overlayScale = Math.min(vw / m.centerFrameWidth, vh / m.height);
    const overlayLeft = (vw - m.width * overlayScale) * 0.5;
    const overlayTop = (vh - m.height * overlayScale) * 0.5;

    const glassLeftPx = Math.max(isVertical ? 10 : 24, overlayLeft + m.glassLeft * overlayScale);
    const glassRightPx = Math.min(vw - (isVertical ? 10 : 24), overlayLeft + m.glassRight * overlayScale);
    const glassTopPx = overlayTop + m.glassTop * overlayScale;
    const glassBottomPx = overlayTop + m.glassBottomLayout * overlayScale;

    const centerPxX = (glassLeftPx + glassRightPx) * 0.5;
    const centerPxY = (glassTopPx + glassBottomPx) * 0.5;
    const tiltRad = isVertical ? (isTabletPortrait ? 1.18 : 1.08) : 0.44;
    const rollRad = 0;

    const centerFracX = centerPxX / vw;
    const centerFracY = centerPxY / vh;
    crtHomeScreenX = centerFracX;
    crtHomeScreenY = centerFracY;

    const ndcX = centerFracX * 2 - 1;
    const ndcY = 1 - centerFracY * 2;

    _camSpacePos.set(ndcX * halfWidth, ndcY * halfHeight, -PLANE_DEPTH);
    _camSpacePos.applyMatrix4(homeCamera.matrixWorld);
    solarSystemGroup.position.copy(_camSpacePos);

    solarSystemGroup.quaternion.copy(homeCamera.quaternion);
    if (rollRad !== 0) {
      solarSystemGroup.rotateZ(rollRad);
    }
    solarSystemGroup.rotateX(tiltRad);
    solarSystemGroup.updateMatrixWorld(true);

    const sinTilt = Math.sin(tiltRad);
    const cosRoll = Math.cos(rollRad);
    const sinRoll = Math.sin(rollRad);
    const unitHalfW = Math.hypot(cosRoll, sinTilt * sinRoll);
    const unitHalfH = Math.hypot(sinRoll, sinTilt * cosRoll);

    // En vertical (tableta y móvil), acercamos la cámara estándar manteniendo el centro exacto del cuadro CRT
    const homeZoomFactor = isTabletPortrait
      ? TABLET_PORTRAIT_HOME_ZOOM_FACTOR
      : isVertical
        ? MOBILE_PORTRAIT_HOME_ZOOM_FACTOR
        : 1.0;
    const effectiveDepth = PLANE_DEPTH * homeZoomFactor;
    const effHalfHeight = effectiveDepth * Math.tan(THREE.MathUtils.degToRad(homeCamera.fov * 0.5));
    const effHalfWidth = effHalfHeight * safeAspect;

    const effUsableHalfW = Math.max((((glassRightPx - glassLeftPx) * 0.5) / vw) * (effHalfWidth * 2), 0.45);
    const effUsableHalfH = Math.max((((glassBottomPx - glassTopPx) * 0.5) / vh) * (effHalfHeight * 2), 0.45);
    const effPlanetPad = isTabletPortrait
      ? Math.max(0.08, effUsableHalfW * 0.10)
      : isVertical
        ? Math.max(0.10, Math.min(0.18, effUsableHalfW * 0.12))
        : 0.46;
    const availHalfW = Math.max(effUsableHalfW - effPlanetPad, 0.30);
    const availHalfH = Math.max(effUsableHalfH - effPlanetPad, 0.30);

    orbitLayoutScale = THREE.MathUtils.clamp(
      Math.min(
        availHalfW / (MAX_ORBIT_RADIUS * unitHalfW),
        availHalfH / (MAX_ORBIT_RADIUS * unitHalfH)
      ),
      0.16,
      1.08
    );

    const basePlanetScale = isTabletPortrait
      ? THREE.MathUtils.clamp(orbitLayoutScale * 1.16, 0.24, 0.46)
      : isVertical
        ? THREE.MathUtils.clamp(orbitLayoutScale * 0.96, 0.20, 0.40)
        : THREE.MathUtils.clamp(orbitLayoutScale * 0.72, 0.46, 0.70);

    planetItems.forEach((item) => {
      if (item.orbitLine) {
        item.orbitLine.scale.setScalar(item.planet.orbitRadius * orbitLayoutScale);
      }
      item.baseScale = basePlanetScale;
      const activeFactor = state.selectedPlanet?.id === item.planet.id ? 1.14 : 1.0;
      item.group.scale.setScalar(basePlanetScale * activeFactor);
    });

    // Sincroniza pose estándar Home con saturn.glb centrado en el cuadro translucente del CRT
    activeHomeDepth = effectiveDepth;
    _defaultHomeSpherical.setFromVector3(_orbitOffset.copy(_homeBack).multiplyScalar(effectiveDepth));
    applyScreenCenteredOrbit(
      solarSystemGroup.position,
      DEFAULT_HOME_CAM_POS,
      DEFAULT_HOME_LOOK_TARGET,
      _defaultHomeSpherical,
      crtHomeScreenX,
      crtHomeScreenY,
      camera.fov,
      safeAspect
    );

    starfieldGroup.position.copy(solarSystemGroup.position);

    // Coloca los 4 modelos flotantes en sus posiciones aleatorias visibles dentro del CRT
    const propSpanW = Math.max(effUsableHalfW * 0.80, 0.50);
    const propSpanH = Math.max(effUsableHalfH * 0.76, 0.50);
    const propScale = isVertical
      ? THREE.MathUtils.clamp(basePlanetScale * 0.82, 0.18, 0.36)
      : THREE.MathUtils.clamp(basePlanetScale * 0.72, 0.34, 0.52);

    propItems.forEach((item) => {
      const { qx, qy, uFactor, vFactor, zOffset } = item.seed;
      const depthAtZ = Math.max(effectiveDepth - zOffset, 2.2);
      const depthRatio = depthAtZ / effectiveDepth;
      const clampedZOffset = effectiveDepth - depthAtZ;

      let px = qx * uFactor * propSpanW * depthRatio;
      const py = qy * vFactor * propSpanH * depthRatio;
      // En inferior del CRT, apartamos lateralmente para no quedar detrás del personaje central
      if (qy < 0 && Math.abs(px) < propSpanW * 0.34 * depthRatio) {
        px = (px >= 0 ? 1 : -1) * propSpanW * 0.44 * depthRatio;
      }

      item.basePosition
        .copy(solarSystemGroup.position)
        .addScaledVector(_homeRight, px)
        .addScaledVector(_homeUp, py)
        .addScaledVector(_homeBack, clampedZOffset);
      item.group.position.copy(item.basePosition);
      item.baseScale = propScale;
      item.group.scale.setScalar(propScale);
    });

    syncPlanetOrbitPositions();
  };

  updateStaticPlanetLayout();
  currentCamPos.copy(DEFAULT_HOME_CAM_POS);
  currentLookTarget.copy(DEFAULT_HOME_LOOK_TARGET);
  camera.position.copy(currentCamPos);
  camera.lookAt(currentLookTarget);

  // Estado interactivo de cámara 360° y zoom de modelos flotantes (I.A, I.G)
  const PROP_ZOOM_MIN = 0.40;
  const PROP_ZOOM_MAX = 2.40;
  const camControl = {
    mode: 'default', // 'default' | 'home-orbit' | 'planet-orbit' | 'prop-orbit'
    isDragging: false,
    hasDragged: false,
    downX: 0,
    downY: 0,
    lastX: 0,
    lastY: 0,
    pointerId: null,
    propZoomFactor: 1.0,
    spherical: new THREE.Spherical(),
    lookOffset: new THREE.Vector3()
  };

  const DRAG_THRESHOLD_PX = 6;

  // Raycasting acotado exclusivamente al cristal transparente del CRT (excluye silueta frontal)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-9999, -9999);
  let pointerInGlass = false;

  const isPointerInsideCrtGlass = (localX, localY, rectWidth, rectHeight) => {
    const safeRectW = Math.max(rectWidth, 1);
    const safeRectH = Math.max(rectHeight, 1);
    const m = state.viewport.isVertical ? CRT_METRICS.vertical : CRT_METRICS.horizontal;
    const scale = Math.min(safeRectW / m.centerFrameWidth, safeRectH / m.height);
    const overlayOffsetX = (safeRectW - m.width * scale) * 0.5;
    const overlayOffsetY = (safeRectH - m.height * scale) * 0.5;

    const inCharacterSilhouette =
      localX >= m.charLeft * scale + overlayOffsetX &&
      localX <= m.charRight * scale + overlayOffsetX &&
      localY >= m.charTop * scale + overlayOffsetY;

    return (
      !inCharacterSilhouette &&
      localX >= Math.max(0, m.glassLeft * scale + overlayOffsetX) &&
      localX <= Math.min(safeRectW, m.glassRight * scale + overlayOffsetX) &&
      localY >= Math.max(0, m.glassTop * scale + overlayOffsetY) &&
      localY <= Math.min(safeRectH, m.glassBottomHit * scale + overlayOffsetY)
    );
  };

  const updatePointer = (event) => {
    state.lastPointerType = event.pointerType || 'mouse';
    const rect = container.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    pointerInGlass = isPointerInsideCrtGlass(localX, localY, rect.width, rect.height);
    pointer.x = (localX / Math.max(rect.width, 1)) * 2 - 1;
    pointer.y = -(localY / Math.max(rect.height, 1)) * 2 + 1;
  };

  const activeTouchPointers = new Map();
  let lastPinchDist = 0;
  let isPinching = false;

  const getPinchDistance = () => {
    if (activeTouchPointers.size < 2) return 0;
    const pts = [...activeTouchPointers.values()];
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  };

  const handleCanvasWheel = (event) => {
    if (!state.selectedProp || state.activeArtwork) return;
    event.preventDefault();
    const unitScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;
    const delta = event.deltaY * unitScale;
    if (!delta) return;
    const zoomFactorStep = Math.exp(
      Math.sign(delta) * Math.min(Math.abs(delta), 160) * 0.0022
    );
    camControl.propZoomFactor = THREE.MathUtils.clamp(
      camControl.propZoomFactor * zoomFactorStep,
      PROP_ZOOM_MIN,
      PROP_ZOOM_MAX
    );
  };

  container.addEventListener('wheel', handleCanvasWheel, { passive: false });

  container.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') {
      activeTouchPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (activeTouchPointers.size >= 2) {
        if (state.selectedProp && !state.activeArtwork) {
          isPinching = true;
          lastPinchDist = getPinchDistance();
          camControl.isDragging = false;
          camControl.hasDragged = false;
          camControl.pointerId = null;
          container.classList.remove('is-dragging');
        }
        return;
      }
      isPinching = false;
      lastPinchDist = 0;
    }

    if (event.pointerType === 'mouse' && event.button !== 0) return;
    updatePointer(event);

    if (!pointerInGlass) {
      return;
    }

    const canOrbit =
      state.selectedProp !== null ||
      state.selectedPlanet === null ||
      state.isPanelMinimized;

    camControl.isDragging = canOrbit;
    camControl.hasDragged = false;
    camControl.downX = event.clientX;
    camControl.downY = event.clientY;
    camControl.lastX = event.clientX;
    camControl.lastY = event.clientY;
    camControl.pointerId = event.pointerId;
  });

  const handleCanvasPointerMove = (event) => {
    if (event.pointerType === 'touch' && activeTouchPointers.has(event.pointerId)) {
      activeTouchPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (activeTouchPointers.size === 2 && state.selectedProp && !state.activeArtwork) {
        const dist = getPinchDistance();
        if (lastPinchDist > 8 && dist > 8) {
          camControl.propZoomFactor = THREE.MathUtils.clamp(
            camControl.propZoomFactor * (lastPinchDist / dist),
            PROP_ZOOM_MIN,
            PROP_ZOOM_MAX
          );
        }
        lastPinchDist = dist;
        isPinching = true;
        return;
      }
    }

    if (event.target === container || container.contains(event.target)) {
      updatePointer(event);
    }

    if (camControl.pointerId !== event.pointerId) return;

    const dxTotal = event.clientX - camControl.downX;
    const dyTotal = event.clientY - camControl.downY;

    if (camControl.isDragging && !camControl.hasDragged && Math.hypot(dxTotal, dyTotal) >= DRAG_THRESHOLD_PX) {
      camControl.hasDragged = true;
      container.classList.add('is-dragging');
      camControl.mode = state.selectedProp
        ? 'prop-orbit'
        : state.selectedPlanet
          ? 'planet-orbit'
          : 'home-orbit';
      camControl.lookOffset.set(0, 0, 0);
      _orbitOffset.copy(currentCamPos).sub(currentLookTarget);
      camControl.spherical.setFromVector3(_orbitOffset);
    }

    if (camControl.hasDragged && camControl.isDragging) {
      const dx = event.clientX - camControl.lastX;
      const dy = event.clientY - camControl.lastY;
      camControl.lastX = event.clientX;
      camControl.lastY = event.clientY;

      const { width: vw, height: vh } = getSafeDimensions();
      const rotSpeed = (Math.PI * 2.1) / Math.max(Math.min(vw, vh), 320);

      camControl.spherical.theta -= dx * rotSpeed;
      camControl.spherical.phi = THREE.MathUtils.clamp(
        camControl.spherical.phi - dy * rotSpeed,
        0.08,
        Math.PI - 0.08
      );
    }
  };

  window.addEventListener('pointermove', handleCanvasPointerMove);

  const handleCanvasPointerRelease = (event) => {
    let suppressTapFromPinch = false;
    if (event.pointerType === 'touch') {
      activeTouchPointers.delete(event.pointerId);
      if (isPinching) {
        suppressTapFromPinch = true;
      }
      if (activeTouchPointers.size < 2) {
        lastPinchDist = 0;
        if (activeTouchPointers.size === 0) {
          isPinching = false;
        }
      }
    }

    if (camControl.pointerId !== event.pointerId) return;

    const wasDrag = camControl.hasDragged;
    camControl.isDragging = false;
    camControl.hasDragged = false;
    camControl.pointerId = null;
    container.classList.remove('is-dragging');

    if (wasDrag || suppressTapFromPinch) return;
    if (event.type === 'pointercancel') return;

    updatePointer(event);
    if (!pointerInGlass) return;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(hitTargets, false);

    if (intersects.length > 0) {
      const hitData = intersects[0].object.userData;
      if (hitData.planet) {
        selectPlanet(hitData.planet, { minimized: true });
      } else if (hitData.prop) {
        selectFloatingProp(hitData.prop);
      }
    }
  };

  window.addEventListener('pointerup', handleCanvasPointerRelease);
  window.addEventListener('pointercancel', handleCanvasPointerRelease);

  // Bucle de renderizado a 60 FPS (pausa en pestaña oculta o contexto GPU perdido)
  const clock = new THREE.Clock();
  const CAM_ZOOM_LAMBDA = 4.8;
  const SPIN_RAD_PER_SEC = (Math.PI * 2) / 40; // 1 vuelta completa cada 40 segundos
  let rafId = 0;
  let softwareTimerId = 0;
  let isLoopScheduled = false;

  const cancelScheduledFrame = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (softwareTimerId) {
      clearTimeout(softwareTimerId);
      softwareTimerId = 0;
    }
    isLoopScheduled = false;
  };

  const afterDraw = (callback) => {
    const gl = renderer.getContext();
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (document.hidden || contextLost) {
          if (sync) gl.deleteSync(sync);
          isLoopScheduled = false;
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          softwareTimerId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          softwareTimerId = window.setTimeout(callback, 80);
        }
      };
      softwareTimerId = window.setTimeout(poll, 5);
    } else {
      softwareTimerId = window.setTimeout(callback, 80);
    }
  };

  const scheduleNextFrame = () => {
    if (document.hidden || contextLost || isLoopScheduled) return;
    isLoopScheduled = true;
    if (isSoftwareGl) {
      afterDraw(renderLoop);
    } else {
      rafId = requestAnimationFrame(renderLoop);
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelScheduledFrame();
    } else if (!contextLost) {
      clock.getDelta();
      scheduleNextFrame();
    }
  });

  renderer.domElement.addEventListener(
    'webglcontextlost',
    (event) => {
      event.preventDefault();
      contextLost = true;
      cancelScheduledFrame();
      updateSceneStatusBanner('Contexto gráfico pausado. Recuperando escena 3D...', {
        isError: true,
        showRetry: false
      });
    },
    false
  );

  renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      contextLost = false;
      clock.getDelta();
      refreshModelLoadBanner();
      scheduleNextFrame();
    },
    false
  );

  let lastTooltipKey = '';

  const hidePlanetTooltip = () => {
    if (!dom.planetTooltip || dom.planetTooltip.hidden) return;
    dom.planetTooltip.hidden = true;
    lastTooltipKey = '';
  };

  container.addEventListener('pointerleave', () => {
    pointerInGlass = false;
    state.hoveredTargetId = null;
    state.hoveredTargetType = null;
    container.classList.remove('is-hovering');
    hidePlanetTooltip();
  });

  const renderLoop = () => {
    isLoopScheduled = false;
    rafId = 0;
    softwareTimerId = 0;

    if (document.hidden || contextLost) return;

    const rawDelta = clock.getDelta();
    const delta = Number.isFinite(rawDelta) ? Math.min(Math.max(rawDelta, 0), 0.1) : 0.016;
    const elapsed = clock.elapsedTime;

    // Rotación dextrorsa + traslación orbital continua (ambas se pausan con reduced-motion)
    const reduceMotion = reducedMotionMq.matches;
    const targetOrbitTimeScale = reduceMotion ? 0 : 1;
    orbitTimeScale = THREE.MathUtils.damp(orbitTimeScale, targetOrbitTimeScale, 5.5, delta);

    planetItems.forEach((item) => {
      const { group, rotAxis, planet, baseScale, orbitMaterial } = item;

      if (rotAxis && !reduceMotion) {
        rotAxis.rotateY(-SPIN_RAD_PER_SEC * delta);
      }

      if (planet.orbitRadius > 0 && orbitTimeScale > 0.0005) {
        item.orbitAngle += planet.orbitSpeed * orbitTimeScale * delta;
      }

      const isSelected = state.selectedPlanet?.id === planet.id;
      const isHovered = state.hoveredTargetType === 'planet' && state.hoveredTargetId === planet.id;
      const safeBase = Number.isFinite(baseScale) && baseScale > 0 ? baseScale : 1.0;
      const targetScale = safeBase * (isSelected ? 1.14 : isHovered ? 1.08 : 1.0);
      const nextScale =
        Number.isFinite(group.scale.x) && group.scale.x > 0
          ? THREE.MathUtils.damp(group.scale.x, targetScale, 6, delta)
          : targetScale;

      group.scale.setScalar(nextScale);

      if (orbitMaterial) {
        const targetOrbitOpacity = isSelected
          ? ORBIT_SELECT_OPACITY
          : isHovered
            ? ORBIT_HOVER_OPACITY
            : ORBIT_BASE_OPACITY;
        orbitMaterial.opacity = THREE.MathUtils.damp(orbitMaterial.opacity, targetOrbitOpacity, 7, delta);
      }
    });

    propItems.forEach((item) => {
      const { group, rotAxis, prop, baseScale, seed, basePosition } = item;
      if (!reduceMotion) {
        rotAxis.rotateY(seed.spinSpeed * delta);
        const bobOffset = Math.sin(elapsed * seed.bobSpeed + seed.bobPhase) * 0.05;
        group.position.copy(basePosition).addScaledVector(_homeUp, bobOffset);
      } else {
        group.position.copy(basePosition);
      }

      const isSelected = state.selectedProp?.id === prop.id;
      const isHovered = state.hoveredTargetType === 'prop' && state.hoveredTargetId === prop.id;
      const safeBase = Number.isFinite(baseScale) && baseScale > 0 ? baseScale : 1.0;
      const targetScale = safeBase * (isSelected ? 1.18 : isHovered ? 1.10 : 1.0);
      const nextScale =
        Number.isFinite(group.scale.x) && group.scale.x > 0
          ? THREE.MathUtils.damp(group.scale.x, targetScale, 6, delta)
          : targetScale;
      group.scale.setScalar(nextScale);
    });

    syncPlanetOrbitPositions();

    // Encuadre cinematográfico hacia planeta, modelo flotante, u órbita manual 360°
    const selectedItem = state.selectedPlanet ? planetById.get(state.selectedPlanet.id) : null;
    const selectedPropItem = state.selectedProp ? propById.get(state.selectedProp.id) : null;
    let skyTargetPanX = 0;
    let skyTargetPanY = 0;
    let skyOriginTargetX = 50;
    let skyOriginTargetY = 50;

    if (selectedPropItem) {
      // Modelo flotante en el espacio: mismos controles de encuadre y órbita 360° que los planetas
      selectedPropItem.group.updateMatrixWorld(true);
      selectedPropItem.rotAxis.getWorldPosition(_propFocusPos);

      const { width: vw, height: vh } = getSafeDimensions();
      const aspect = Number.isFinite(camera.aspect) && camera.aspect > 0 ? camera.aspect : vw / vh;
      const crtBounds = computeCrtGlassBounds(vw, vh, state.viewport);
      const { isVertical, isMobileOnly } = state.viewport;

      const glassCenterX = (crtBounds.left + crtBounds.right) * 0.5;
      const usableHeight = Math.max(120, crtBounds.height - (isVertical ? crtBounds.charClearance : 0));
      const glassCenterY = crtBounds.top + usableHeight * (isVertical ? 0.48 : 0.48);
      const halfGlassFracX = Math.max((crtBounds.width * 0.5) / vw, 0.14);

      const targetScreenX = THREE.MathUtils.clamp(glassCenterX / vw, 0.25, 0.75);
      const targetScreenY = THREE.MathUtils.clamp(glassCenterY / vh, 0.34, 0.54);

      const activePropScale =
        (Number.isFinite(selectedPropItem.baseScale) ? selectedPropItem.baseScale : 1.0) * 1.18;
      const propWorldRadius = selectedPropItem.visualRadius * activePropScale;
      const maxVertScreenRadius = isVertical ? (isMobileOnly ? 0.18 : 0.20) : 0.22;
      const maxHorizScreenRadius = Math.max(0.14, halfGlassFracX * 0.52);

      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const minHalfHVert = propWorldRadius / (2 * maxVertScreenRadius);
      const minHalfHHoriz = propWorldRadius / (2 * maxHorizScreenRadius * aspect);
      const baseZoomDist = THREE.MathUtils.clamp(
        Math.max(minHalfHVert / tanHalfFov, minHalfHHoriz / tanHalfFov),
        0.85,
        3.2
      );
      const zoomDist = THREE.MathUtils.clamp(
        baseZoomDist * camControl.propZoomFactor,
        0.38,
        6.5
      );

      if (camControl.mode === 'prop-orbit') {
        camControl.spherical.radius = THREE.MathUtils.damp(
          camControl.spherical.radius,
          zoomDist,
          CAM_ZOOM_LAMBDA,
          delta
        );
        applyScreenCenteredOrbit(
          _propFocusPos,
          _desiredCamPos,
          _desiredLookTarget,
          camControl.spherical,
          targetScreenX,
          targetScreenY,
          camera.fov,
          aspect
        );
      } else {
        const halfH = zoomDist * tanHalfFov;
        const halfW = halfH * aspect;
        const ndcX = targetScreenX * 2 - 1;
        const ndcY = 1 - targetScreenY * 2;

        _desiredLookTarget
          .copy(_propFocusPos)
          .addScaledVector(_homeRight, -ndcX * halfW)
          .addScaledVector(_homeUp, -ndcY * halfH);
        _desiredCamPos.copy(_desiredLookTarget).addScaledVector(_homeBack, zoomDist);
      }
    } else if (selectedItem && camControl.mode === 'planet-orbit') {
      // Órbita libre del planeta con panel minimizado activo (centrada dentro del cuadro CRT)
      selectedItem.group.updateMatrixWorld(true);
      selectedItem.rotAxis.getWorldPosition(_axisWorldPos);
      const { width: vw, height: vh } = getSafeDimensions();
      const aspect = Number.isFinite(camera.aspect) && camera.aspect > 0 ? camera.aspect : vw / vh;
      const crtBounds = computeCrtGlassBounds(vw, vh, state.viewport);
      const { isVertical } = state.viewport;
      const glassCenterX = (crtBounds.left + crtBounds.right) * 0.5;
      const usableH = Math.max(120, crtBounds.height - (isVertical ? crtBounds.charClearance : 0));
      const glassCenterY = crtBounds.top + usableH * (isVertical ? 0.48 : 0.50);
      const targetScreenX = THREE.MathUtils.clamp(glassCenterX / vw, 0.25, 0.75);
      const targetScreenY = THREE.MathUtils.clamp(glassCenterY / vh, 0.34, 0.54);
      applyScreenCenteredOrbit(
        _axisWorldPos,
        _desiredCamPos,
        _desiredLookTarget,
        camControl.spherical,
        targetScreenX,
        targetScreenY,
        camera.fov,
        aspect
      );
    } else if (selectedItem) {
      selectedItem.group.updateMatrixWorld(true);
      selectedItem.rotAxis.getWorldPosition(_axisWorldPos);

      const { width: vw, height: vh } = getSafeDimensions();
      const aspect = Number.isFinite(camera.aspect) && camera.aspect > 0 ? camera.aspect : vw / vh;
      const activeScale = (Number.isFinite(selectedItem.baseScale) ? selectedItem.baseScale : 1.0) * 1.14;
      const sphereWorldRadius = selectedItem.planet.radius * activeScale;
      const vertWorldRadius = sphereWorldRadius * 1.1;
      const horizWorldRadius = selectedItem.planet.hasRings
        ? sphereWorldRadius * 1.58
        : sphereWorldRadius * 1.08;

      const { isVertical, isMobileOnly, isTabletLandscape } = state.viewport;
      let targetScreenX;
      let targetScreenY;
      let maxVertScreenRadius;
      let maxHorizScreenRadius;
      let maxZoomDist = 7.0;

      const crtBounds = computeCrtGlassBounds(vw, vh, state.viewport);

      if (isVertical || state.isPanelMinimized) {
        // Panel minimizado o vertical: encuadramos centrado en la zona visible del cristal CRT
        const glassCenterX = (crtBounds.left + crtBounds.right) * 0.5;
        const usableH = Math.max(120, crtBounds.height - (isVertical ? crtBounds.charClearance : 0));
        const glassCenterY = crtBounds.top + usableH * (isVertical ? 0.48 : 0.50);
        const halfGlassFracX = Math.max((crtBounds.width * 0.5) / vw, 0.14);

        targetScreenX = THREE.MathUtils.clamp(glassCenterX / vw, 0.25, 0.75);
        targetScreenY = THREE.MathUtils.clamp(glassCenterY / vh, 0.34, 0.54);
        maxVertScreenRadius = isVertical ? (isMobileOnly ? 0.21 : 0.23) : 0.26;
        maxHorizScreenRadius = Math.max(0.14, halfGlassFracX * 0.58);
        maxZoomDist = isVertical ? (isMobileOnly ? 5.6 : 5.2) : 6.6;
      } else {
        const m = CRT_METRICS.horizontal;
        const overlayScale = crtBounds.scale;
        const overlayOffsetX = crtBounds.overlayOffsetX;
        const crtSafeLeftPx = Math.max(crtBounds.left + 12, m.safeLeft * overlayScale + overlayOffsetX);
        const crtSafeRightPx = Math.min(crtBounds.right - 12, m.safeRight * overlayScale + overlayOffsetX);

        const leftSafe = THREE.MathUtils.clamp(crtSafeLeftPx / vw, 0.04, 0.80);
        const rightSafe = THREE.MathUtils.clamp(crtSafeRightPx / vw, leftSafe + 0.14, 0.94);

        targetScreenX = THREE.MathUtils.lerp(leftSafe, rightSafe, 0.5);
        targetScreenY = THREE.MathUtils.clamp(
          (crtBounds.top + crtBounds.height * 0.5) / vh,
          0.42,
          0.54
        );
        maxVertScreenRadius = vh <= 500 ? 0.22 : 0.25;
        maxHorizScreenRadius = Math.max(
          0.12,
          Math.min(targetScreenX - leftSafe, rightSafe - targetScreenX) * 0.88
        );
        maxZoomDist = 7.0;
      }

      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
      const minHalfHVert = vertWorldRadius / (2 * maxVertScreenRadius);
      const minHalfHHoriz = horizWorldRadius / (2 * maxHorizScreenRadius * aspect);
      const zoomDist = Math.min(
        Math.max(minHalfHVert / tanHalfFov, minHalfHHoriz / tanHalfFov, 1.85),
        maxZoomDist
      );

      const halfH = zoomDist * tanHalfFov;
      const halfW = halfH * aspect;
      const ndcX = targetScreenX * 2 - 1;
      const ndcY = 1 - targetScreenY * 2;

      _desiredLookTarget
        .copy(_axisWorldPos)
        .addScaledVector(_homeRight, -ndcX * halfW)
        .addScaledVector(_homeUp, -ndcY * halfH);

      _desiredCamPos.copy(_desiredLookTarget).addScaledVector(_homeBack, zoomDist);

      const frameWidth = crtBounds.frameWidth;
      const frameHeight = crtBounds.overlayHeight;
      const skyHomeOffsetX = vw * 0.5 - frameWidth * 0.5;
      const skyHomeOffsetY = vh * 0.5 - frameHeight * 0.5;

      _projectedPos.copy(_axisWorldPos).project(homeCamera);
      const homeScreenFracX = (_projectedPos.x + 1) * 0.5;
      const homeScreenFracY = (1 - _projectedPos.y) * 0.5;
      const homePlanetFracX = THREE.MathUtils.clamp(
        (homeScreenFracX * vw - skyHomeOffsetX) / Math.max(frameWidth, 1),
        0.05,
        0.95
      );
      const homePlanetFracY = THREE.MathUtils.clamp(
        (homeScreenFracY * vh - skyHomeOffsetY) / Math.max(frameHeight, 1),
        0.05,
        0.95
      );
      const framedPlanetFracX = (targetScreenX * vw - skyHomeOffsetX) / Math.max(frameWidth, 1);
      const framedPlanetFracY = (targetScreenY * vh - skyHomeOffsetY) / Math.max(frameHeight, 1);

      skyOriginTargetX = homePlanetFracX * 100;
      skyOriginTargetY = homePlanetFracY * 100;
      skyTargetPanX = (framedPlanetFracX - homePlanetFracX) * 100 * SKY_PAN_PARALLAX;
      skyTargetPanY = (framedPlanetFracY - homePlanetFracY) * 100 * SKY_PAN_PARALLAX;
    } else if (camControl.mode === 'home-orbit') {
      // Órbita manual 360° centrada en el cuadro translucente del overlay con saturn.glb como origen
      const { width: vw, height: vh } = getSafeDimensions();
      const aspect = Number.isFinite(camera.aspect) && camera.aspect > 0 ? camera.aspect : vw / vh;
      camControl.spherical.radius = activeHomeDepth;
      applyScreenCenteredOrbit(
        solarSystemGroup.position,
        _desiredCamPos,
        _desiredLookTarget,
        camControl.spherical,
        crtHomeScreenX,
        crtHomeScreenY,
        camera.fov,
        aspect
      );
    } else {
      _desiredCamPos.copy(DEFAULT_HOME_CAM_POS);
      _desiredLookTarget.copy(DEFAULT_HOME_LOOK_TARGET);
    }

    const activeLambda = camControl.hasDragged ? 18.0 : CAM_ZOOM_LAMBDA;
    currentCamPos.x = THREE.MathUtils.damp(currentCamPos.x, _desiredCamPos.x, activeLambda, delta);
    currentCamPos.y = THREE.MathUtils.damp(currentCamPos.y, _desiredCamPos.y, activeLambda, delta);
    currentCamPos.z = THREE.MathUtils.damp(currentCamPos.z, _desiredCamPos.z, activeLambda, delta);

    currentLookTarget.x = THREE.MathUtils.damp(currentLookTarget.x, _desiredLookTarget.x, activeLambda, delta);
    currentLookTarget.y = THREE.MathUtils.damp(currentLookTarget.y, _desiredLookTarget.y, activeLambda, delta);
    currentLookTarget.z = THREE.MathUtils.damp(currentLookTarget.z, _desiredLookTarget.z, activeLambda, delta);

    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookTarget);

    // Escala, posición y punto de origen del cielo estrellado sincronizados con la cámara
    const skyImgEl = dom.activeSkyImg;
    if (skyImgEl) {
      if (skyImgEl !== lastStyledSkyEl) {
        lastStyledSkyEl = skyImgEl;
        lastSkyOriginStr = '';
        lastSkyScaleStr = '';
      }

      if (reducedMotionMq.matches) {
        if (lastSkyOriginStr !== '50% 50%') {
          lastSkyOriginStr = '50% 50%';
          skyImgEl.style.transformOrigin = lastSkyOriginStr;
        }
        if (lastSkyScaleStr !== 'translate3d(0%, 0%, 0) scale(1)') {
          lastSkyScaleStr = 'translate3d(0%, 0%, 0) scale(1)';
          skyImgEl.style.transform = lastSkyScaleStr;
        }
      } else {
        const targetOriginX = skyOriginTargetX;
        const targetOriginY = skyOriginTargetY;

        currentSkyOriginX = THREE.MathUtils.damp(
          currentSkyOriginX,
          targetOriginX,
          CAM_ZOOM_LAMBDA,
          delta
        );
        currentSkyOriginY = THREE.MathUtils.damp(
          currentSkyOriginY,
          targetOriginY,
          CAM_ZOOM_LAMBDA,
          delta
        );
        currentSkyPanX = THREE.MathUtils.damp(
          currentSkyPanX,
          skyTargetPanX,
          CAM_ZOOM_LAMBDA,
          delta
        );
        currentSkyPanY = THREE.MathUtils.damp(
          currentSkyPanY,
          skyTargetPanY,
          CAM_ZOOM_LAMBDA,
          delta
        );

        const currentDist = Math.max(currentCamPos.distanceTo(currentLookTarget), 0.1);
        const rawZoomRatio = HOME_CAM_DIST / currentDist;
        const skyScale = Math.max(1, 1 + (rawZoomRatio - 1) * SKY_ZOOM_PARALLAX);

        const overhangLeft = currentSkyOriginX * (skyScale - 1);
        const overhangRight = (100 - currentSkyOriginX) * (skyScale - 1);
        const overhangTop = currentSkyOriginY * (skyScale - 1);
        const overhangBottom = (100 - currentSkyOriginY) * (skyScale - 1);

        const clampedPanX = THREE.MathUtils.clamp(currentSkyPanX, -overhangRight, overhangLeft);
        const clampedPanY = THREE.MathUtils.clamp(currentSkyPanY, -overhangBottom, overhangTop);

        const originStr = `${currentSkyOriginX.toFixed(2)}% ${currentSkyOriginY.toFixed(2)}%`;
        const transformStr = `translate3d(${clampedPanX.toFixed(2)}%, ${clampedPanY.toFixed(2)}%, 0) scale(${skyScale.toFixed(4)})`;

        if (originStr !== lastSkyOriginStr) {
          lastSkyOriginStr = originStr;
          skyImgEl.style.transformOrigin = originStr;
        }
        if (transformStr !== lastSkyScaleStr) {
          lastSkyScaleStr = transformStr;
          skyImgEl.style.transform = transformStr;
        }
      }
    }

    // Detección hover y etiqueta flotante con el nombre del planeta o modelo dentro del CRT
    if (!camControl.hasDragged && pointerInGlass && pointer.x > -2) {
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(hitTargets, false);

      if (intersects.length > 0) {
        const hitData = intersects[0].object.userData;
        const nextType = hitData.planet ? 'planet' : hitData.prop ? 'prop' : null;
        const nextId = hitData.planet?.id || hitData.prop?.id || null;
        if (nextId && (nextId !== state.hoveredTargetId || nextType !== state.hoveredTargetType)) {
          state.hoveredTargetId = nextId;
          state.hoveredTargetType = nextType;
          container.classList.add('is-hovering');
        }
      } else if (state.hoveredTargetId !== null) {
        state.hoveredTargetId = null;
        state.hoveredTargetType = null;
        container.classList.remove('is-hovering');
      }
    } else if (state.hoveredTargetId !== null) {
      state.hoveredTargetId = null;
      state.hoveredTargetType = null;
      container.classList.remove('is-hovering');
    }

    if (
      dom.planetTooltip &&
      !camControl.hasDragged &&
      state.hoveredTargetId &&
      state.lastPointerType !== 'touch' &&
      !state.activeArtwork
    ) {
      const hoveredItem =
        state.hoveredTargetType === 'prop'
          ? propById.get(state.hoveredTargetId)
          : planetById.get(state.hoveredTargetId);
      if (hoveredItem) {
        hoveredItem.group.updateMatrixWorld(true);
        hoveredItem.rotAxis.getWorldPosition(_tooltipWorld);
        const radiusRef =
          state.hoveredTargetType === 'prop'
            ? hoveredItem.visualRadius
            : hoveredItem.planet.radius;
        const lift = radiusRef * hoveredItem.group.scale.y * 1.15;
        _tooltipWorld.addScaledVector(_homeUp, lift);
        _tooltipProj.copy(_tooltipWorld).project(camera);

        const { width: vw, height: vh } = getSafeDimensions();
        const pxX = THREE.MathUtils.clamp(((_tooltipProj.x + 1) * 0.5) * vw, 72, vw - 72);
        const pxY = THREE.MathUtils.clamp(((1 - _tooltipProj.y) * 0.5) * vh - 12, 48, vh - 40);
        const label =
          state.hoveredTargetType === 'prop'
            ? hoveredItem.prop.name
            : `${hoveredItem.planet.chapterNumber}. ${hoveredItem.planet.name}`;
        if (dom.planetTooltip.textContent !== label) {
          dom.planetTooltip.textContent = label;
        }
        dom.planetTooltip.hidden = false;
        const tipKey = `${Math.round(pxX)},${Math.round(pxY)}`;
        if (tipKey !== lastTooltipKey) {
          lastTooltipKey = tipKey;
          dom.planetTooltip.style.transform = `translate3d(${Math.round(pxX)}px, ${Math.round(pxY)}px, 0) translate(-50%, -100%)`;
        }
      } else {
        hidePlanetTooltip();
      }
    } else {
      hidePlanetTooltip();
    }

    renderer.render(scene, camera);
    scheduleNextFrame();
  };

  scheduleNextFrame();

  // Sincronización ante cambio de tamaño u orientación (agrupada en rAF)
  let resizeRafId = 0;
  const performResize = () => {
    resizeRafId = 0;
    const rawW = container.clientWidth || window.innerWidth;
    const rawH = container.clientHeight || window.innerHeight;
    if (!rawW || !rawH) return;
    const w = Math.round(rawW);
    const h = Math.round(rawH);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, true);
    updateStaticPlanetLayout();
  };

  const handleResize = () => {
    if (resizeRafId) return;
    resizeRafId = requestAnimationFrame(performResize);
  };

  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);

  const resetPropZoom = () => {
    camControl.propZoomFactor = 1.0;
  };

  const stepPropZoom = (direction) => {
    if (!state.selectedProp) return;
    const step = direction > 0 ? 0.85 : 1 / 0.85;
    camControl.propZoomFactor = THREE.MathUtils.clamp(
      camControl.propZoomFactor * step,
      PROP_ZOOM_MIN,
      PROP_ZOOM_MAX
    );
  };

  const resetHomeCameraToDefault = () => {
    camControl.mode = 'default';
    camControl.isDragging = false;
    camControl.hasDragged = false;
    camControl.propZoomFactor = 1.0;
    camControl.lookOffset.set(0, 0, 0);
    container.classList.remove('is-dragging');
  };

  const resetPlanetOrbitOverride = () => {
    if (
      camControl.mode === 'planet-orbit' ||
      camControl.mode === 'prop-orbit' ||
      camControl.mode === 'home-orbit'
    ) {
      camControl.mode = 'default';
    }
    camControl.lookOffset.set(0, 0, 0);
  };

  const dispose = () => {
    cancelScheduledFrame();
    if (resizeRafId) {
      cancelAnimationFrame(resizeRafId);
      resizeRafId = 0;
    }
    resizeObserver.disconnect();
    container.removeEventListener('wheel', handleCanvasWheel);
    window.removeEventListener('pointermove', handleCanvasPointerMove);
    window.removeEventListener('pointerup', handleCanvasPointerRelease);
    window.removeEventListener('pointercancel', handleCanvasPointerRelease);
    starGeo.dispose();
    starMat.dispose();
    orbitCircleGeo.dispose();
    planetItems.forEach((item) => {
      item.hitMesh.geometry.dispose();
      item.hitMesh.material.dispose();
      item.orbitMaterial?.dispose();
      if (!item.modelLoaded) {
        item.placeholderGeo.dispose();
        item.placeholderMat.dispose();
      }
    });
    propItems.forEach((item) => {
      item.hitMesh.geometry.dispose();
      item.hitMesh.material.dispose();
      if (!item.modelLoaded) {
        item.placeholderGeo.dispose();
        item.placeholderMat.dispose();
      }
    });
    scene.environment?.dispose();
    renderer.dispose();
  };

  return {
    handleResize,
    dispose,
    resetHomeCameraToDefault,
    resetPlanetOrbitOverride,
    resetPropZoom,
    stepPropZoom
  };
}

/* ============================================================================
   8. CONTROL DIRECCIONAL DE HCHR_HANDL POR VELOCIDAD DE POINTERMOVE
   ============================================================================ */

function initHandLPointerTracking() {
  const OCTANT_DIRECTIONS = {
    '0': 'right',
    '1': 'diag_rd',
    '2': 'down',
    '3': 'diag_ld',
    '4': 'left',
    '-4': 'left',
    '-3': 'diag_lu',
    '-2': 'up',
    '-1': 'diag_ru'
  };

  let lastX = 0;
  let lastY = 0;
  let hasLast = false;
  let vx = 0;
  let vy = 0;
  let activePointerId = null;
  let idleTimer = 0;
  let lastPointerEventMs = 0;

  const resetHandL = () => {
    clearTimeout(idleTimer);
    idleTimer = 0;
    hasLast = false;
    activePointerId = null;
    vx = 0;
    vy = 0;
    setHandLDirection('center');
  };

  const scheduleCenterReturn = () => {
    clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => {
      vx = 0;
      vy = 0;
      setHandLDirection('center');
    }, 115);
  };

  const processDelta = (clientX, clientY, pointerType) => {
    if (!hasLast) {
      lastX = clientX;
      lastY = clientY;
      hasLast = true;
      return;
    }

    const dx = clientX - lastX;
    const dy = clientY - lastY;
    lastX = clientX;
    lastY = clientY;

    if (Math.hypot(dx, dy) > 400) {
      vx = 0;
      vy = 0;
      return;
    }

    if (dx === 0 && dy === 0) return;

    vx = vx * 0.50 + dx * 0.50;
    vy = vy * 0.50 + dy * 0.50;

    const speed = Math.hypot(vx, vy);
    const deadzone = pointerType === 'touch' ? 0.70 : 0.45;

    if (speed >= deadzone) {
      const deg = Math.atan2(vy, vx) * (180 / Math.PI);
      const octant = String(Math.round(deg / 45));
      const nextDir = OCTANT_DIRECTIONS[octant] || 'center';
      setHandLDirection(nextDir);
    }

    scheduleCenterReturn();
  };

  window.addEventListener(
    'pointerdown',
    (event) => {
      if (reducedMotionMq.matches) return;
      if (
        event.pointerType === 'touch' &&
        event.target instanceof Element &&
        event.target.closest('.drawer-body, .planet-tabs, .lightbox')
      ) {
        return;
      }

      activePointerId = event.pointerType === 'mouse' ? null : event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      hasLast = true;
      vx = 0;
      vy = 0;
      lastPointerEventMs = performance.now();
    },
    { passive: true }
  );

  window.addEventListener(
    'pointermove',
    (event) => {
      if (reducedMotionMq.matches) {
        if (state.handLDir !== 'center') {
          resetHandL();
        }
        return;
      }

      if (event.pointerType === 'touch') {
        if (
          event.target instanceof Element &&
          event.target.closest('.drawer-body, .planet-tabs, .lightbox') &&
          activePointerId === null
        ) {
          return;
        }
        if (activePointerId !== null && event.pointerId !== activePointerId) {
          return;
        }
      }

      lastPointerEventMs = performance.now();
      const samples =
        typeof event.getCoalescedEvents === 'function' ? event.getCoalescedEvents() : null;
      if (samples && samples.length > 0) {
        const lastSample = samples[samples.length - 1];
        processDelta(lastSample.clientX, lastSample.clientY, event.pointerType || 'mouse');
      } else {
        processDelta(event.clientX, event.clientY, event.pointerType || 'mouse');
      }
    },
    { passive: true }
  );

  // Respaldo mousemove para embeds / WebViews donde pointermove puede filtrarse
  window.addEventListener(
    'mousemove',
    (event) => {
      if (reducedMotionMq.matches) return;
      if (performance.now() - lastPointerEventMs < 24) return;
      processDelta(event.clientX, event.clientY, 'mouse');
    },
    { passive: true }
  );

  const handlePointerRelease = (event) => {
    if (event.pointerType === 'mouse') return;
    if (activePointerId === null || event.pointerId === activePointerId) {
      resetHandL();
    }
  };

  window.addEventListener('pointerup', handlePointerRelease, { passive: true });
  window.addEventListener('pointercancel', handlePointerRelease, { passive: true });
  window.addEventListener('blur', resetHandL);
  document.addEventListener('mouseleave', resetHandL);
  document.documentElement.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') {
      resetHandL();
    }
  });
  reducedMotionMq.addEventListener('change', () => {
    if (reducedMotionMq.matches) {
      resetHandL();
    }
  });

  return { resetHandL };
}

/* ============================================================================
   9. EVENTOS GLOBALES, ATAJOS DE TECLADO Y ARRANQUE
   ============================================================================ */

function trapLightboxFocus(event) {
  if (event.key !== 'Tab' || !state.activeArtwork) return;
  const focusables = [...dom.lightbox.querySelectorAll('button:not([hidden]):not([disabled])')];
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey) {
    if (document.activeElement === first || !dom.lightbox.contains(document.activeElement)) {
      event.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last || !dom.lightbox.contains(document.activeElement)) {
    event.preventDefault();
    first.focus();
  }
}

function bootstrap() {
  buildPlanetTabs();
  buildQuickPlanetNav();
  syncMuteButton();
  bgMusic.tryPlay();
  syncHomeHint();
  syncCrtGlassBounds();
  renderOverlay();

  const spaceScene = initSpaceScene();
  activeSpaceScene = spaceScene;
  const handLController = initHandLPointerTracking();

  scheduleAdaptiveButtonTextures();
  document.fonts?.ready?.then(scheduleAdaptiveButtonTextures);

  // Controles de audio y pista de bienvenida
  dom.audioMuteBtn?.addEventListener('click', handleToggleMute);
  dom.homeHintBtn?.addEventListener('click', () => {
    selectPlanet(PLANETS[0], { focusDrawer: true, minimized: true });
  });

  // Botones de minimizar/expandir panel, cerrar y Lightbox
  dom.drawerToggleSizeBtn?.addEventListener('click', togglePanelMinimized);
  dom.drawerCloseBtn.addEventListener('click', () =>
    clearSelection(true, { restoreFocus: true })
  );
  dom.lightbox.addEventListener('click', closeLightbox);
  dom.lightboxMeta.addEventListener('click', (event) => event.stopPropagation());
  dom.lightboxImage.addEventListener('click', (event) => event.stopPropagation());
  dom.lightboxStatus?.addEventListener('click', (event) => event.stopPropagation());
  dom.lightboxCloseBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    closeLightbox();
  });
  dom.lightboxPrevBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    stepLightbox(-1);
  });
  dom.lightboxNextBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    stepLightbox(1);
  });

  // Sincronización de viewport (orientación y redimensionamiento agrupados en rAF)
  let responsiveRaf = 0;

  const performResponsiveSync = () => {
    responsiveRaf = 0;
    const prevIsVertical = state.viewport.isVertical;
    const prevIsMobilePortrait = isMobilePortraitMode();
    const prevIsGalleryCarousel = isGalleryCarouselMode();
    const prevIsDesktopComputer = isDesktopComputerMode();
    state.viewport = getViewportFlags();

    if (prevIsVertical !== state.viewport.isVertical) {
      handLController.resetHandL();
      handRController.reset();
    }

    syncHomeHint();
    renderOverlay();
    syncDrawerShell();

    const nowMobilePortrait = isMobilePortraitMode();
    const nowGalleryCarousel = isGalleryCarouselMode();
    const nowDesktopComputer = isDesktopComputerMode();
    const shouldRerenderIntro =
      state.selectedPlanet?.section === 'Introduccion' &&
      (prevIsVertical !== state.viewport.isVertical ||
        prevIsMobilePortrait !== nowMobilePortrait);
    const shouldRerenderGaleria =
      state.selectedPlanet?.section === 'Galeria' &&
      (prevIsGalleryCarousel !== nowGalleryCarousel ||
        prevIsVertical !== state.viewport.isVertical);
    const shouldRerenderContactos =
      state.selectedPlanet?.section === 'Contactos' &&
      prevIsDesktopComputer !== nowDesktopComputer;
    const shouldRerenderMobilePortraitSwitch =
      state.selectedPlanet !== null && prevIsMobilePortrait !== nowMobilePortrait;

    if (
      shouldRerenderIntro ||
      shouldRerenderGaleria ||
      shouldRerenderContactos ||
      shouldRerenderMobilePortraitSwitch
    ) {
      renderDrawerBody();
    }

    scheduleAdaptiveButtonTextures();
    spaceScene?.handleResize();
  };

  const scheduleResponsiveSync = () => {
    if (responsiveRaf) return;
    responsiveRaf = requestAnimationFrame(performResponsiveSync);
  };

  [
    mqVertical,
    mqMobileOnly,
    mqTabletLandscape,
    mqDesktopOrTabletLandscape,
    mqMobileOrTabletDevice,
    mqDesktopComputer
  ].forEach((mq) => mq.addEventListener('change', scheduleResponsiveSync));

  window.addEventListener('resize', scheduleResponsiveSync);
  window.addEventListener('orientationchange', scheduleResponsiveSync);
  window.visualViewport?.addEventListener('resize', scheduleResponsiveSync);
  const rootResizeObserver = new ResizeObserver(scheduleResponsiveSync);
  rootResizeObserver.observe(document.documentElement);

  // Atajos de teclado globales: 1–5 (capítulos), +/- (zoom en modelos), M (silenciar), flechas en Lightbox, Escape
  window.addEventListener('keydown', (event) => {
    const target = event.target;
    const tagName = target?.tagName;
    if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') return;

    if (state.activeArtwork) {
      trapLightboxFocus(event);
      if (event.code === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (event.code === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
        return;
      }
      if (event.code === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
    }

    // Evita scroll indeseado solo en el escenario raíz; nunca bloquea botones ni .drawer-body
    if (
      ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code) &&
      (target === document.body || target === dom.canvasContainer)
    ) {
      event.preventDefault();
    }

    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (state.selectedProp && !state.activeArtwork) {
      if (
        event.key === '+' ||
        event.key === '=' ||
        event.code === 'Equal' ||
        event.code === 'NumpadAdd'
      ) {
        event.preventDefault();
        spaceScene?.stepPropZoom(1);
        return;
      }
      if (
        event.key === '-' ||
        event.key === '_' ||
        event.code === 'Minus' ||
        event.code === 'NumpadSubtract'
      ) {
        event.preventDefault();
        spaceScene?.stepPropZoom(-1);
        return;
      }
    }

    if (event.code === 'KeyM') {
      event.preventDefault();
      handleToggleMute();
      return;
    }

    if (/^Digit[1-5]$/.test(event.code) && !state.activeArtwork) {
      const idx = Number(event.code.charAt(5)) - 1;
      const targetPlanet = PLANETS[idx];
      if (targetPlanet) {
        event.preventDefault();
        selectPlanet(targetPlanet, { focusDrawer: true, minimized: true });
      }
      return;
    }

    if (event.code === 'Escape' && (state.selectedPlanet || state.selectedProp)) {
      event.preventDefault();
      clearSelection(false, { restoreFocus: true });
    }
  });

  window.addEventListener('pagehide', () => {
    handRController.dispose();
    spaceScene?.dispose();
  });
}

bootstrap();
