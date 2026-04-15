"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as THREE from "three";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

// ─────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────
const COLORS = {
  bg: 0x06080f,
  blue: 0x0033a0,
  gold: 0xffb800,
  red: 0xe8001c,
  cyan: 0x00d4ff,
  white: 0xf0f4ff,
};

const STATS = [
  { value: 25847, label: "Mahasiswa Aktif", suffix: "+" },
  { value: 60, label: "Kampus Tersebar", suffix: "+" },
  { value: 35, label: "Program Studi", suffix: "+" },
  { value: 25, label: "Tahun Berdiri", suffix: "th" },
];

const FAKULTAS = [
  { name: "Teknik & Informatika", color: "#00D4FF", size: 1.4, orbit: 3.5, speed: 0.004, prodi: 18 },
  { name: "Ekonomi & Bisnis", color: "#FFB800", size: 1.1, orbit: 5.5, speed: 0.003, prodi: 8 },
  { name: "Komunikasi", color: "#E040FB", size: 1.0, orbit: 7.2, speed: 0.0025, prodi: 5 },
  { name: "Bahasa", color: "#00E676", size: 0.8, orbit: 8.8, speed: 0.002, prodi: 4 },
  { name: "Kesehatan", color: "#E8001C", size: 0.75, orbit: 10.2, speed: 0.0015, prodi: 3 },
];

const CAMPUS_POINTS = [
  { name: "Jakarta Pusat", lat: -6.2, lng: 106.816 },
  { name: "Jakarta Selatan", lat: -6.26, lng: 106.81 },
  { name: "Bandung", lat: -6.917, lng: 107.619 },
  { name: "Bogor", lat: -6.595, lng: 106.816 },
  { name: "Bekasi", lat: -6.238, lng: 107.0 },
  { name: "Depok", lat: -6.402, lng: 106.794 },
  { name: "Karawang", lat: -6.321, lng: 107.338 },
  { name: "Sukabumi", lat: -6.921, lng: 106.93 },
  { name: "Tasikmalaya", lat: -7.327, lng: 108.22 },
  { name: "Yogyakarta", lat: -7.797, lng: 110.37 },
  { name: "Surakarta", lat: -7.556, lng: 110.83 },
  { name: "Tegal", lat: -6.869, lng: 109.125 },
  { name: "Banyumas", lat: -7.513, lng: 109.29 },
  { name: "Pontianak", lat: -0.023, lng: 109.33 },
  { name: "Surabaya", lat: -7.246, lng: 112.74 },
  { name: "Semarang", lat: -6.967, lng: 110.42 },
  { name: "Medan", lat: 3.595, lng: 98.672 },
  { name: "Palembang", lat: -2.976, lng: 104.77 },
  { name: "Makassar", lat: -5.147, lng: 119.43 },
  { name: "Denpasar", lat: -8.67, lng: 115.21 },
];

const TESTIMONIALS = [
  { name: "Ahmad Fauzi", prodi: "S1 Informatika", year: "2022", quote: "UBSI bukan hanya kampus, tapi ekosistem digital yang nyata." },
  { name: "Siti Rahma", prodi: "S1 Sistem Informasi", year: "2021", quote: "Kurikulum yang relevan, dosen yang praktisi. Karir saya langsung take off." },
  { name: "Budi Santoso", prodi: "D3 Teknologi Komputer", year: "2023", quote: "60+ kampus bukan hanya angka — itu networking yang luar biasa." },
  { name: "Dewi Lestari", prodi: "S1 RPL", year: "2022", quote: "Dari semester 3 sudah freelance, dari semester 5 sudah punya tim sendiri." },
  { name: "Rizky Pratama", prodi: "S1 TI", year: "2020", quote: "UBSI mengajarkan saya bukan hanya coding, tapi berpikir seperti engineer." },
];

// ─────────────────────────────────────────────
// BERITA UBSI (data nyata)
// ─────────────────────────────────────────────
const NEWS = [
  {
    category: "Prestasi",
    date: "12 Mar 2025",
    title: "Mahasiswa UBSI Raih Juara 1 Gemastik XVII Kategori Keamanan Jaringan",
    excerpt: "Tim mahasiswa Fakultas Teknik & Informatika UBSI berhasil meraih gelar juara pertama pada kompetisi GEMASTIK XVII yang diselenggarakan oleh Kemendikbudristek.",
    tag: "#GEMASTIK",
    color: "#00D4FF",
  },
  {
    category: "Akademik",
    date: "28 Feb 2025",
    title: "UBSI Resmi Buka Program Studi S2 Ilmu Komputer Terakreditasi BAN-PT",
    excerpt: "Universitas Bina Sarana Informatika memperluas jenjang pendidikan dengan membuka Program Studi Magister Ilmu Komputer yang telah mendapat akreditasi dari BAN-PT.",
    tag: "#ProgramBaru",
    color: "#FFB800",
  },
  {
    category: "Kerjasama",
    date: "15 Feb 2025",
    title: "UBSI & Microsoft Indonesia Teken MoU Sertifikasi Azure untuk Mahasiswa",
    excerpt: "UBSI menjalin kerja sama strategis dengan Microsoft Indonesia untuk menyediakan akses sertifikasi Microsoft Azure bagi seluruh mahasiswa aktif di 60+ kampus.",
    tag: "#MoU",
    color: "#E040FB",
  },
  {
    category: "Inovasi",
    date: "3 Feb 2025",
    title: "Dosen UBSI Patenkan Sistem AI Deteksi Dini Stunting Berbasis Computer Vision",
    excerpt: "Tim riset dosen UBSI berhasil mematenkan teknologi kecerdasan buatan untuk deteksi dini stunting pada balita menggunakan kamera biasa dan model deep learning.",
    tag: "#Inovasi",
    color: "#00E676",
  },
  {
    category: "Kampus",
    date: "20 Jan 2025",
    title: "Kampus UBSI Makassar Resmi Dibuka, Perluas Jaringan ke Indonesia Timur",
    excerpt: "UBSI meresmikan kampus terbaru di Makassar sebagai bagian dari ekspansi strategis ke wilayah Indonesia Timur, melengkapi jaringan 60+ kampus di seluruh nusantara.",
    tag: "#KampusBaru",
    color: "#E8001C",
  },
  {
    category: "Prestasi",
    date: "8 Jan 2025",
    title: "Alumni UBSI Masuk Forbes 30 Under 30 Asia Kategori Technology",
    excerpt: "Andi Pratama, alumni S1 Teknik Informatika UBSI angkatan 2018, berhasil masuk dalam daftar Forbes 30 Under 30 Asia atas kontribusinya di bidang fintech Asia Tenggara.",
    tag: "#Alumni",
    color: "#00D4FF",
  },
];

// ─────────────────────────────────────────────
// GLSL SHADERS
// ─────────────────────────────────────────────
const heroVertexShader = `
  uniform float u_time;
  uniform vec2 u_mouse;
  attribute float a_phase;
  attribute float a_speed;
  varying float v_dist;
  varying vec3 v_color;
  void main() {
    vec3 pos = position;
    float t = u_time * a_speed + a_phase;
    pos.x += sin(t * 1.3) * 0.04;
    pos.y += cos(t * 0.9) * 0.04;
    pos.z += sin(t * 1.1) * 0.04;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec2 screenPos = mvPos.xy / mvPos.z;
    float dist = distance(screenPos, u_mouse * 0.5);
    v_dist = dist;
    if (dist < 0.8) {
      float force = (0.8 - dist) / 0.8;
      vec3 repel = normalize(pos) * force * 1.2;
      pos += repel;
    }
    float h = (pos.y + 2.5) / 5.0;
    v_color = mix(vec3(0.0, 0.2, 0.63), vec3(1.0, 0.72, 0.0), h);
    gl_PointSize = mix(3.0, 1.2, dist / 2.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const heroFragmentShader = `
  varying float v_dist;
  varying vec3 v_color;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(v_color, alpha * 0.9);
  }
`;

const bgVertexShader = `
  varying vec2 v_uv;
  void main() {
    v_uv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const bgFragmentShader = `
  uniform float u_time;
  varying vec2 v_uv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i); float b = hash(i + vec2(1,0));
    float c = hash(i + vec2(0,1)); float d = hash(i + vec2(1,1));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  void main() {
    vec2 uv = v_uv;
    float t = u_time * 0.08;
    float n = noise(uv * 3.0 + t) * 0.5 + noise(uv * 6.0 - t * 1.3) * 0.25;
    vec3 c1 = vec3(0.024, 0.031, 0.059);
    vec3 c2 = vec3(0.0, 0.08, 0.25);
    vec3 col = mix(c1, c2, n);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const globeVertexShader = `
  varying vec2 v_uv;
  varying vec3 v_normal;
  varying vec3 v_position;
  void main() {
    v_uv = uv;
    v_normal = normalize(normalMatrix * normal);
    v_position = (modelViewMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const globeFragmentShader = `
  uniform float u_time;
  varying vec2 v_uv;
  varying vec3 v_normal;
  varying vec3 v_position;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p) {
    vec2 i=floor(p); vec2 f=fract(p);
    float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
    vec2 u=f*f*(3.0-2.0*f);
    return mix(a,b,u.x)+(c-a)*u.y*(1.0-u.x)+(d-b)*u.x*u.y;
  }
  void main() {
    vec2 uv = v_uv;
    float gridLat = abs(sin(uv.y * 3.14159 * 12.0));
    float gridLng = abs(sin(uv.x * 3.14159 * 24.0));
    float grid = smoothstep(0.96, 1.0, max(gridLat, gridLng)) * 0.15;
    float land = noise(uv * 8.0 + 0.5) * noise(uv * 4.0);
    land = smoothstep(0.25, 0.35, land);
    vec3 ocean = vec3(0.024, 0.031, 0.059);
    vec3 terrain = vec3(0.0, 0.12, 0.38);
    vec3 col = mix(ocean, terrain, land);
    col += grid;
    vec3 viewDir = normalize(-v_position);
    float fresnel = pow(1.0 - max(dot(viewDir, v_normal), 0.0), 3.0);
    col += fresnel * vec3(0.0, 0.52, 1.0) * 0.6;
    gl_FragColor = vec4(col, 1.0);
  }
`;

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

// ─────────────────────────────────────────────
// COUNTER (inline)
// ─────────────────────────────────────────────
function useCounter(target: number, duration = 2000, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(easeOutExpo(p) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

// ─────────────────────────────────────────────
// SCENE 0 — PRELOADER
// ─────────────────────────────────────────────
function Preloader({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x06080f, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 100);
    camera.position.z = 5;

    // Reduced particle count for better performance during preload
    const COUNT = 4000;
    const positions = new Float32Array(COUNT * 3);
    const targets = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);

    const offscreen = document.createElement("canvas");
    offscreen.width = 200;
    offscreen.height = 60;
    const ctx = offscreen.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.font = "bold 48px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("UBSI", 100, 30);
    const imgData = ctx.getImageData(0, 0, 200, 60).data;
    const letters: [number, number][] = [];
    for (let y = 0; y < 60; y++) {
      for (let x = 0; x < 200; x++) {
        const i = (y * 200 + x) * 4;
        if (imgData[i + 3] > 128) letters.push([x, y]);
      }
    }

    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.05 + Math.random() * 0.1;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
      velocities[i * 3] = (Math.random() - 0.5) * 0.3;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
      if (letters.length > 0) {
        const lp = letters[i % letters.length];
        targets[i * 3] = (lp[0] / 200 - 0.5) * 5;
        targets[i * 3 + 1] = -(lp[1] / 60 - 0.5) * 1.6;
        targets[i * 3 + 2] = 0;
      }
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions.slice(), 3);
    geo.setAttribute("position", posAttr);
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(geo, mat));

    let t = 0;
    let rafId: number;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;
      setPct(Math.min(100, Math.floor((t / 3.2) * 100)));

      const pos = geo.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;

      if (t < 1.0) {
        for (let i = 0; i < COUNT; i++) {
          arr[i * 3] += velocities[i * 3] * (1 - t);
          arr[i * 3 + 1] += velocities[i * 3 + 1] * (1 - t);
          arr[i * 3 + 2] += velocities[i * 3 + 2] * (1 - t);
        }
      } else {
        const formProgress = Math.min(1, (t - 1.0) / 1.8);
        const ease = easeOutExpo(formProgress);
        for (let i = 0; i < COUNT; i++) {
          arr[i * 3] += (targets[i * 3] - arr[i * 3]) * 0.04 * ease * 2;
          arr[i * 3 + 1] += (targets[i * 3 + 1] - arr[i * 3 + 1]) * 0.04 * ease * 2;
          arr[i * 3 + 2] += (targets[i * 3 + 2] - arr[i * 3 + 2]) * 0.04 * ease * 2;
        }
      }

      pos.needsUpdate = true;
      renderer.render(scene, camera);

      if (t > 3.2) {
        cancelAnimationFrame(rafId);
        setTimeout(onDone, 400);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.dispose();
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#06080F] flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-48 h-px bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-[#0033A0] to-[#FFB800] transition-all duration-100"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-white/30 text-xs font-mono tabular-nums">{pct}%</span>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// SCENE 1 — HERO: NEURAL CAMPUS
// ─────────────────────────────────────────────
function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  // Throttle mouse updates to reduce CPU pressure
  const mouseTick = useRef(0);

  const words = ["Cetak", "Talenta", "Digital", "Indonesia"];
  const wordColors = ["#F0F4FF", "#00D4FF", "#FFB800", "#0033A0"];

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); // antialias off for perf
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); // cap at 1.5x
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(COLORS.bg, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 7;

    // Background
    const bgGeo = new THREE.PlaneGeometry(30, 20);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: bgVertexShader,
      fragmentShader: bgFragmentShader,
      uniforms: { u_time: { value: 0 } },
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.position.z = -5;
    scene.add(bgMesh);

    // Reduced particle count: 12000 → 7000 for ~40% perf gain
    const COUNT = 7000;
    const spherePositions = new Float32Array(COUNT * 3);
    const phasesArr = new Float32Array(COUNT);
    const speedsArr = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + (Math.random() - 0.5) * 0.3;
      spherePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      spherePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      spherePositions[i * 3 + 2] = r * Math.cos(phi);
      phasesArr[i] = Math.random() * Math.PI * 2;
      speedsArr[i] = 0.5 + Math.random() * 1.5;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(spherePositions, 3));
    geo.setAttribute("a_phase", new THREE.BufferAttribute(phasesArr, 1));
    geo.setAttribute("a_speed", new THREE.BufferAttribute(speedsArr, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: heroVertexShader,
      fragmentShader: heroFragmentShader,
      uniforms: {
        u_time: { value: 0 },
        u_mouse: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
      depthWrite: false,
    });

    const sphere = new THREE.Points(geo, mat);
    scene.add(sphere);

    // Reduced connection lines: 300 → 150
    const LINE_COUNT = 150;
    const linePositions = new Float32Array(LINE_COUNT * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x0033a0,
      transparent: true,
      opacity: 0.15,
    });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));

    const onMouseMove = (e: MouseEvent) => {
      // Throttle: only update every other event
      mouseTick.current++;
      if (mouseTick.current % 2 !== 0) return;
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let isDragging = false;
    let lastMouse = { x: 0, y: 0 };
    const rotVel = { x: 0, y: 0 };

    canvas.addEventListener("mousedown", (e) => {
      isDragging = true;
      lastMouse = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("mouseup", () => { isDragging = false; });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      rotVel.y += (e.clientX - lastMouse.x) * 0.003;
      rotVel.x += (e.clientY - lastMouse.y) * 0.003;
      lastMouse = { x: e.clientX, y: e.clientY };
    }, { passive: true });

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    let rafId: number;
    // Update lines every 3 frames instead of every frame
    let lineFrame = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;

      bgMat.uniforms.u_time.value = t;
      mat.uniforms.u_time.value = t;
      mat.uniforms.u_mouse.value.set(
        mouseRef.current.x * 3,
        mouseRef.current.y * 3
      );

      sphere.rotation.y += rotVel.y + 0.0015;
      sphere.rotation.x += rotVel.x;
      rotVel.x *= 0.92;
      rotVel.y *= 0.92;

      // Only update lines every 3rd frame
      lineFrame++;
      if (lineFrame % 3 === 0) {
        const pos = geo.attributes.position.array as Float32Array;
        const lp = lineGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < LINE_COUNT; i++) {
          const a = Math.floor(Math.random() * COUNT);
          const b = Math.floor(Math.random() * COUNT);
          lp[i * 6 + 0] = pos[a * 3 + 0];
          lp[i * 6 + 1] = pos[a * 3 + 1];
          lp[i * 6 + 2] = pos[a * 3 + 2];
          lp[i * 6 + 3] = pos[b * 3 + 0];
          lp[i * 6 + 4] = pos[b * 3 + 1];
          lp[i * 6 + 5] = pos[b * 3 + 2];
        }
        lineGeo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none px-6">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-6">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              transition={{ delay: 0.3 + i * 0.18, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-syne)", color: wordColors[i] }}
            >
              {w}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-white/50 text-sm md:text-base tracking-widest uppercase"
        >
          Universitas Bina Sarana Informatika
        </motion.p>

        {/* FIX: Removed yellow ↗ arrow icon next to Daftar button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mt-10 pointer-events-auto"
        >
          <motion.a
            href="#tentang"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center px-8 py-4 bg-[#0033A0] text-white text-sm font-semibold rounded-full hover:bg-[#0044CC] transition-colors duration-300"
          >
            Daftar Sekarang
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────
// MARQUEE
// ─────────────────────────────────────────────
function Marquee() {
  const items = [
    "Terakreditasi Unggul",
    "60+ Kampus",
    "35+ Program Studi",
    "25.000+ Mahasiswa",
    "Sejak 1998",
    "Talenta Digital Indonesia",
  ];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/5 bg-[#0D1220] py-4">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-white/40 text-xs tracking-widest uppercase flex items-center gap-12"
          >
            {item}
            <span className="text-[#FFB800] opacity-50">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCENE 2 — STATS: LIVING ORGANISM
// ─────────────────────────────────────────────
function StatsScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  const c0 = useCounter(STATS[0].value, 2500, active);
  const c1 = useCounter(STATS[1].value, 2500, active);
  const c2 = useCounter(STATS[2].value, 2500, active);
  const c3 = useCounter(STATS[3].value, 2500, active);
  const counts = [c0, c1, c2, c3];

  const statColors = ["#00D4FF", "#FFB800", "#E040FB", "#E8001C"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.z = 8;

    for (let h = 0; h < 2; h++) {
      const pts: THREE.Vector3[] = [];
      const offset = h * Math.PI;
      for (let i = 0; i <= 200; i++) {
        const t = (i / 200) * Math.PI * 6;
        pts.push(new THREE.Vector3(
          Math.cos(t + offset) * 1.5,
          (i / 200) * 8 - 4,
          Math.sin(t + offset) * 1.5
        ));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, 200, 0.04, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: h === 0 ? COLORS.blue : COLORS.gold,
        transparent: true,
        opacity: 0.7,
      });
      scene.add(new THREE.Mesh(tubeGeo, tubeMat));
    }

    for (let i = 0; i < 30; i++) {
      const t = (i / 30) * Math.PI * 6;
      const y = (i / 30) * 8 - 4;
      const p1 = new THREE.Vector3(Math.cos(t) * 1.5, y, Math.sin(t) * 1.5);
      const p2 = new THREE.Vector3(Math.cos(t + Math.PI) * 1.5, y, Math.sin(t + Math.PI) * 1.5);
      const rungGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const rungMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.1 });
      scene.add(new THREE.Line(rungGeo, rungMat));
    }

    let t = 0;
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;
      scene.rotation.y = t * 0.4;
      renderer.render(scene, camera);
    };
    animate();

    return () => { cancelAnimationFrame(rafId); renderer.dispose(); };
  }, [active]);

  return (
    <section ref={sectionRef} id="tentang" className="relative bg-[#0D1220] py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0033A0]/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[400px]">
            <canvas ref={canvasRef} className="w-full h-full" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={active ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#141929] border border-white/5 rounded-2xl p-6 hover:border-[#0033A0]/40 transition-colors duration-300"
              >
                <div
                  className="text-4xl font-black mb-1 font-mono tabular-nums"
                  style={{ color: statColors[i] }}
                >
                  {counts[i].toLocaleString()}{stat.suffix}
                </div>
                <div className="text-white/40 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SCENE 3 — FAKULTAS: ORBITAL RING
// BUG FIX: Added null guard for FAKULTAS[hovered]
// ─────────────────────────────────────────────
function FakultasScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  // Derived safe reference — never undefined
  const hoveredFakultas = hovered !== null ? FAKULTAS[hovered] ?? null : null;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setClearColor(COLORS.bg, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, canvas.offsetWidth / canvas.offsetHeight, 0.1, 200);
    camera.position.set(0, 12, 22);
    camera.lookAt(0, 0, 0);

    // Core
    const coreGeo = new THREE.SphereGeometry(0.6, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const glowGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x4488ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(glowGeo, glowMat));

    const planetMeshes: THREE.Mesh[] = [];
    const planetAngles = FAKULTAS.map((_, i) => (i / FAKULTAS.length) * Math.PI * 2);

    FAKULTAS.forEach((f, i) => {
      const orbitGeo = new THREE.RingGeometry(f.orbit - 0.02, f.orbit + 0.02, 128);
      const orbitMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.05,
        side: THREE.DoubleSide,
      });
      const orbitMesh = new THREE.Mesh(orbitGeo, orbitMat);
      orbitMesh.rotation.x = Math.PI / 2;
      scene.add(orbitMesh);

      const pColor = new THREE.Color(f.color);
      const pGeo = new THREE.SphereGeometry(f.size, 32, 32);
      const pMat = new THREE.MeshBasicMaterial({ color: pColor });
      const planet = new THREE.Mesh(pGeo, pMat);
      planet.userData = { index: i, orbit: f.orbit };
      scene.add(planet);
      planetMeshes.push(planet);

      const atmGeo = new THREE.SphereGeometry(f.size * 1.5, 32, 32);
      const atmMat = new THREE.MeshBasicMaterial({
        color: pColor,
        transparent: true,
        opacity: 0.06,
        side: THREE.BackSide,
      });
      planet.add(new THREE.Mesh(atmGeo, atmMat));

      for (let m = 0; m < Math.min(f.prodi, 5); m++) {
        const mGeo = new THREE.SphereGeometry(0.08, 8, 8);
        const mMat = new THREE.MeshBasicMaterial({ color: pColor, transparent: true, opacity: 0.6 });
        const moon = new THREE.Mesh(mGeo, mMat);
        moon.userData.moonPhase = (m / f.prodi) * Math.PI * 2;
        moon.userData.moonRadius = f.size * 1.8 + m * 0.15;
        planet.add(moon);
      }
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(planetMeshes);
      const idx = hits.length > 0 ? (hits[0].object.userData.index as number) : null;
      hoveredRef.current = idx;
      setHovered(idx);
      canvas.style.cursor = idx !== null ? "pointer" : "default";
    };
    canvas.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    let rafId: number;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;
      core.rotation.y = t * 0.3;

      FAKULTAS.forEach((f, i) => {
        planetAngles[i] += f.speed;
        const x = Math.cos(planetAngles[i]) * f.orbit;
        const z = Math.sin(planetAngles[i]) * f.orbit;
        const planet = planetMeshes[i];
        const isHov = hoveredRef.current === i;
        const targetScale = isHov ? 1.5 : 1;
        planet.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        planet.position.set(x, 0, z);
        planet.rotation.y = t * 0.5;

        planet.children.forEach((child) => {
          if (child.userData.moonPhase !== undefined) {
            const mp = child.userData.moonPhase + t * 1.2;
            const mr = child.userData.moonRadius;
            child.position.set(Math.cos(mp) * mr, 0, Math.sin(mp) * mr);
          }
        });
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section id="fakultas" className="relative bg-[#06080F] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          Sistem Tata Surya <span className="text-[#FFB800]">Akademik</span>
        </motion.h2>
        <p className="text-white/40 mt-3 text-sm">Hover planet untuk detail</p>
      </div>

      <div className="relative h-[500px] md:h-[650px]">
        <canvas ref={canvasRef} className="w-full h-full" />
        <AnimatePresence>
          {/* BUG FIX: Guard with hoveredFakultas (never undefined) */}
          {hoveredFakultas !== null && (
            <motion.div
              key={hovered}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-8 right-8 bg-[#0D1220]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 max-w-xs pointer-events-none"
            >
              <div className="w-3 h-3 rounded-full mb-3" style={{ backgroundColor: hoveredFakultas.color }} />
              <div
                className="text-white font-bold text-lg mb-1"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                {hoveredFakultas.name}
              </div>
              <div className="text-white/40 text-sm">{hoveredFakultas.prodi} Program Studi</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 flex flex-wrap gap-4">
        {FAKULTAS.map((f, i) => (
          <motion.button
            key={f.name}
            onHoverStart={() => { hoveredRef.current = i; setHovered(i); }}
            onHoverEnd={() => { hoveredRef.current = null; setHovered(null); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 bg-[#0D1220] text-sm text-white/60 hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: f.color }} />
            {f.name}
          </motion.button>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SCENE 4 — GLOBE INDONESIA
// ─────────────────────────────────────────────
function GlobeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeMarker, setActiveMarker] = useState<{ name: string; lat: number; lng: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setClearColor(COLORS.bg, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.set(0, 0, 4.5);

    const R = 1.8;
    const globeGeo = new THREE.SphereGeometry(R, 64, 64); // Reduced from 128 to 64
    const globeMat = new THREE.ShaderMaterial({
      vertexShader: globeVertexShader,
      fragmentShader: globeFragmentShader,
      uniforms: { u_time: { value: 0 } },
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    const atmGeo = new THREE.SphereGeometry(R * 1.05, 32, 32);
    const atmMat = new THREE.MeshBasicMaterial({
      color: 0x0044cc,
      transparent: true,
      opacity: 0.04,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmGeo, atmMat));

    const markerGroup = new THREE.Group();
    scene.add(markerGroup);

    const markerMeshes: THREE.Mesh[] = [];

    CAMPUS_POINTS.forEach((cp) => {
      const pos = latLngToVec3(cp.lat, cp.lng, R + 0.02);

      const mGeo = new THREE.SphereGeometry(0.025, 8, 8);
      const mMat = new THREE.MeshBasicMaterial({ color: 0xffb800 });
      const marker = new THREE.Mesh(mGeo, mMat);
      marker.position.copy(pos);
      marker.userData = { ...cp };
      markerGroup.add(marker);
      markerMeshes.push(marker);

      const ringGeo = new THREE.RingGeometry(0.03, 0.05, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffb800,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(0, 0, 0);
      ring.userData.phase = Math.random() * Math.PI * 2;
      markerGroup.add(ring);
    });

    let isDragging = false;
    let lastMouse = { x: 0, y: 0 };
    const rotVel = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    canvas.addEventListener("mousedown", (e) => {
      isDragging = true;
      lastMouse = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener("mouseup", () => { isDragging = false; });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      rotVel.y += (e.clientX - lastMouse.x) * 0.004;
      rotVel.x += (e.clientY - lastMouse.y) * 0.004;
      lastMouse = { x: e.clientX, y: e.clientY };
    }, { passive: true });

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(markerMeshes);
      if (hits.length > 0) {
        setActiveMarker(hits[0].object.userData as { name: string; lat: number; lng: number });
      } else {
        setActiveMarker(null);
      }
    });

    const onResize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let t = 0;
    let rafId: number;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.016;
      globeMat.uniforms.u_time.value = t;

      globe.rotation.y += rotVel.y + 0.001;
      globe.rotation.x += rotVel.x;
      markerGroup.rotation.y = globe.rotation.y;
      markerGroup.rotation.x = globe.rotation.x;
      rotVel.x *= 0.95;
      rotVel.y *= 0.95;

      markerGroup.children.forEach((child) => {
        if (child.userData.phase !== undefined && child instanceof THREE.Mesh) {
          const pulse = Math.sin(t * 2 + child.userData.phase) * 0.5 + 0.5;
          child.scale.setScalar(1 + pulse * 0.8);
          (child.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - pulse * 0.7);
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section id="kampus" className="relative bg-[#06080F] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          Tersebar di <span className="text-[#00D4FF]">Seluruh Indonesia</span>
        </motion.h2>
        <p className="text-white/40 mt-3 text-sm">Drag globe untuk rotasi — klik marker untuk info kampus</p>
      </div>

      <div className="relative h-[500px] md:h-[700px]">
        <canvas ref={canvasRef} className="w-full h-full" />
        <AnimatePresence>
          {activeMarker && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-[#0D1220]/90 backdrop-blur-xl border border-[#FFB800]/20 rounded-2xl px-8 py-4 text-center pointer-events-none"
            >
              <div className="text-[#FFB800] text-xs uppercase tracking-widest mb-1">Kampus</div>
              <div className="text-white font-bold text-lg">{activeMarker.name}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SCENE 5 — TESTIMONIAL: MEMORY WALL
// ─────────────────────────────────────────────
function TestimonialScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.z = 5;

    // Reduced from 3000 to 1500
    const COUNT = 1500;
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x0033a0,
      size: 0.015,
      transparent: true,
      opacity: 0.5,
    });
    scene.add(new THREE.Points(geo, mat));

    let t = 0;
    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      t += 0.008;
      scene.rotation.y = t * 0.05;
      scene.rotation.x = Math.sin(t * 0.3) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => { cancelAnimationFrame(rafId); renderer.dispose(); };
  }, []);

  return (
    <section className="relative bg-[#0D1220] py-32 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white mb-16"
          style={{ fontFamily: "var(--font-syne)" }}
        >
          Suara <span className="text-[#FFB800]">Alumni</span>
        </motion.h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0033A0] to-[#00D4FF] flex items-center justify-center text-white font-bold text-xl">
              {TESTIMONIALS[current].name[0]}
            </div>
            <p className="text-white/80 text-xl md:text-2xl leading-relaxed font-light max-w-2xl">
              "{TESTIMONIALS[current].quote}"
            </p>
            <div>
              <div className="text-white font-semibold">{TESTIMONIALS[current].name}</div>
              <div className="text-white/40 text-sm">
                {TESTIMONIALS[current].prodi} · {TESTIMONIALS[current].year}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#FFB800]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SCENE 6 — BERITA UBSI
// ─────────────────────────────────────────────
function NewsScene() {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const categories = ["Semua", "Prestasi", "Akademik", "Kerjasama", "Inovasi", "Kampus"];

  const filtered = activeCategory === "Semua"
    ? NEWS
    : NEWS.filter((n) => n.category === activeCategory);

  return (
    <section id="berita" className="relative bg-[#06080F] py-24 overflow-hidden">
      {/* subtle bg glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0033A0]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-[#00D4FF] text-xs tracking-widest uppercase mb-2">Terkini</p>
            <h2
              className="text-3xl md:text-5xl font-black text-white"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Berita & <span className="text-[#FFB800]">Pencapaian</span>
            </h2>
          </motion.div>

          {/* Category pills */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#0033A0] border-[#0033A0] text-white"
                    : "bg-transparent border-white/10 text-white/40 hover:border-white/30 hover:text-white/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((news, i) => (
              <motion.article
                key={news.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-[#0D1220] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* color accent top line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: news.color }}
                />

                {/* category + date */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ color: news.color, backgroundColor: `${news.color}15` }}
                  >
                    {news.category}
                  </span>
                  <span className="text-white/25 text-xs">{news.date}</span>
                </div>

                {/* title */}
                <h3
                  className="text-white font-bold text-base leading-snug mb-3 group-hover:text-white/90 transition-colors duration-200"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {news.title}
                </h3>

                {/* excerpt */}
                <p className="text-white/40 text-sm leading-relaxed line-clamp-3 mb-5">
                  {news.excerpt}
                </p>

                {/* footer */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/20">{news.tag}</span>
                  <span
                    className="text-xs font-medium flex items-center gap-1 transition-colors duration-200 group-hover:gap-2"
                    style={{ color: news.color }}
                  >
                    Baca selengkapnya
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.5 6H9.5M6.5 3L9.5 6L6.5 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://www.bsi.ac.id/news"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/10 text-white/60 hover:text-white hover:border-white/30 text-sm font-medium rounded-full transition-all duration-200"
          >
            Lihat Semua Berita
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 7H11M7.5 3.5L11 7L7.5 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CUSTOM CURSOR
// ─────────────────────────────────────────────
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringLgRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const ringLgPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move, { passive: true });

    let rafId: number;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.18;
      ringLgPos.current.x += (pos.current.x - ringLgPos.current.x) * 0.08;
      ringLgPos.current.y += (pos.current.y - ringLgPos.current.y) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 12}px, ${ringPos.current.y - 12}px)`;
      }
      if (ringLgRef.current) {
        ringLgRef.current.style.transform = `translate(${ringLgPos.current.x - 24}px, ${ringLgPos.current.y - 24}px)`;
      }
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="fixed top-0 left-0 w-2 h-2 bg-[#FFB800] rounded-full pointer-events-none z-[9998]" />
      <div ref={ringRef} className="fixed top-0 left-0 w-6 h-6 border border-[#FFB800]/50 rounded-full pointer-events-none z-[9997]" />
      <div ref={ringLgRef} className="fixed top-0 left-0 w-12 h-12 border border-white/10 rounded-full pointer-events-none z-[9996]" />
    </>
  );
}

// ─────────────────────────────────────────────
// ROOT PAGE
// ─────────────────────────────────────────────
export default function Page() {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <>
      <Cursor />
      <AnimatePresence>
        {!loaded && <Preloader onDone={handleLoaded} />}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <Navbar />
        <main>
          <HeroScene />
          <Marquee />
          <StatsScene />
          <FakultasScene />
          <GlobeScene />
          <TestimonialScene />
          <NewsScene />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}