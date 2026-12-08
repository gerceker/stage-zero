import * as THREE from "three";

/* ---------- Boya dokuları / livery textures ----------
   Silindirin u koordinatı gövdenin çevresini dolaşır (u=0 → +z, sağa doğru artar),
   v koordinatı alttan (0) üste (1) gider. Desenler metre cinsinden çizilir. */

const cache = new Map<string, THREE.Texture>();

function canvasFor(h: number, d: number, pxPerM: number) {
  const circ = Math.PI * d;
  const c = document.createElement("canvas");
  c.width = Math.min(2048, Math.round(circ * pxPerM));
  c.height = Math.min(2048, Math.round(h * pxPerM));
  const ctx = c.getContext("2d")!;
  const sx = c.width, sy = c.height / h; // u → px, m → px
  // y: metre (alttan) → piksel (üstten)
  const Y = (m: number) => c.height - m * sy;
  return { c, ctx, sx, sy, Y };
}

export function liveryTexture(livery: string | undefined, h: number, d: number, color?: string, bands?: [number, number, string][]): THREE.Texture | null {
  if (!livery && !color && !bands?.length) return null;
  const key = `${livery}-${h}-${d}-${color}-${JSON.stringify(bands ?? [])}`;
  if (cache.has(key)) return cache.get(key)!;
  const W = color ?? "#eef1f6", B = "#15181f";
  const { c, ctx, sx, sy, Y } = canvasFor(h, d, livery === "sic" ? 34 : 22);
  ctx.fillStyle = W;
  ctx.fillRect(0, 0, c.width, c.height);
  (bands ?? []).forEach(([m0, m1, col]) => { ctx.fillStyle = col; ctx.fillRect(0, Y(m1), c.width, (m1 - m0) * sy); });
  const quad = (u0: number, u1: number, m0: number, m1: number, color = B) => {
    ctx.fillStyle = color;
    ctx.fillRect(u0 * sx, Y(m1), (u1 - u0) * sx, (m1 - m0) * sy);
  };
  const hline = (m: number, color = "#aab2bf") => { ctx.fillStyle = color; ctx.fillRect(0, Y(m), c.width, Math.max(1, sy * 0.08)); };
  const vtext = (text: string, u: number, m: number, size: number, color: string, spacing = 0.25) => {
    ctx.save();
    ctx.translate(u * sx, Y(m));
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = color;
    ctx.font = `700 ${size * sy}px Inter, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${spacing * sy}px`;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };
  const stacked = (letters: string, u: number, mTop: number, size: number, color: string) => {
    ctx.fillStyle = color;
    ctx.font = `700 ${size * sy}px Inter, Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    [...letters].forEach((ch, i) => ctx.fillText(ch, u * sx, Y(mTop - i * size * 1.05)));
  };
  const flag = (u: number, m: number, wM: number, hM: number) => {
    const x = u * sx - (wM * sy) / 2, y = Y(m + hM), w = wM * sy, hh = hM * sy;
    ctx.fillStyle = "#fff"; ctx.fillRect(x, y, w, hh);
    ctx.fillStyle = "#b31942";
    for (let i = 0; i < 7; i++) ctx.fillRect(x, y + (i * 2 * hh) / 13, w, hh / 13);
    ctx.fillStyle = "#0a3161"; ctx.fillRect(x, y, w * 0.4, (hh * 7) / 13);
  };

  switch (livery) {
    case "sic":
      // Dönüş deseni: alt ve üst bantlarda karşılıklı siyah çeyrekler / roll pattern
      quad(0, 0.25, 0, 9); quad(0.5, 0.75, 0, 9);
      quad(0.25, 0.5, h - 4.6, h); quad(0.75, 1, h - 4.6, h);
      hline(h - 4.6);
      stacked("USA", 0.875, 7.2, 1.9, "#b31942");
      stacked("USA", 0.375, 7.2, 1.9, "#b31942");
      flag(0.875, h - 8.2, 2.4, 1.3);
      vtext("UNITED STATES", 0.875, h - 17, 1.8, B);
      break;
    case "sic-base":
      quad(0, 0.25, 0, h); quad(0.5, 0.75, 0, h);
      break;
    case "interstage":
      ctx.fillStyle = "#dfe3ea"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#b9c0cc";
      for (let i = 0; i < 48; i++) ctx.fillRect((i / 48) * c.width, 0, Math.max(1, c.width / 600), c.height);
      hline(0.15); hline(h - 0.15);
      break;
    case "sii":
      hline(h - 1.2); hline(1.0);
      break;
    case "sivb":
      quad(0, 1, h - 3.2, h - 1.6);
      break;
    case "sivb-aft":
      quad(0.82, 0.92, h * 0.15, h * 0.85);
      break;
    case "iu":
      ctx.fillStyle = "#c2c8d2"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#5d6470";
      for (let i = 0; i < 40; i++) ctx.fillRect((i / 40) * c.width + 3, c.height * 0.3, c.width / 120, c.height * 0.4);
      break;
    case "sla":
      ctx.fillStyle = "#cfd5de";
      for (let i = 0; i < 4; i++) ctx.fillRect((i / 4) * c.width, 0, 2, c.height);
      break;
    case "sm":
      ctx.fillStyle = "#e3e7ee"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#c3c9d3";
      for (let i = 0; i < 6; i++) ctx.fillRect((i / 6) * c.width, 0, 2, c.height);
      break;
    default:
      break;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
}

/* ---------- Alev / flame shader ---------- */
export function makeFlameMaterial(inner: string, outer: string, strength: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uInner: { value: new THREE.Color(inner) },
      uOuter: { value: new THREE.Color(outer) },
      uStrength: { value: strength },
      uFade: { value: 1 }
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uInner; uniform vec3 uOuter; uniform float uStrength; uniform float uFade;
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        float t = 1.0 - vUv.y;                       // 0 = lüle / nozzle, 1 = alevin ucu / tail
        float rim = pow(abs(dot(vN, vV)), 1.4);      // kenarlar yumuşak / soft edges
        float shock = 0.82 + 0.18 * sin(t * 34.0 - uTime * 42.0); // şok elmasları / shock diamonds
        float flick = 0.9 + 0.1 * sin(uTime * 61.0 + vUv.x * 12.0);
        float a = pow(1.0 - t, 1.15) * rim * shock * flick * uFade;
        vec3 col = mix(uInner, uOuter, smoothstep(0.0, 0.55, t));
        gl_FragColor = vec4(col * a * uStrength, clamp(a, 0.0, 1.0));
      }`
  });
}

/* ---------- Duman parçacıkları / smoke particle shader ---------- */
export function makeSmokeMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uScale: { value: 500 } },
    vertexShader: /* glsl */ `
      attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
      uniform float uScale;
      varying float vAlpha; varying vec3 vColor;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = min(aSize * uScale / -mv.z, 900.0);
        vAlpha = aAlpha; vColor = aColor;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying float vAlpha; varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.05, d) * vAlpha;
        // hafif gölgelendirme / slight shading for volume
        float shade = 0.82 + 0.18 * (0.5 - p.y);
        gl_FragColor = vec4(vColor * shade, a);
      }`
  });
}

/* ---------- Atmosfer parıltısı / atmosphere glow ---------- */
export function makeAtmosphereMaterial(color = "#5aa0ff") {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    uniforms: { uColor: { value: new THREE.Color(color) } },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
      void main() {
        float i = pow(0.75 - dot(vN, vV), 3.0);
        gl_FragColor = vec4(uColor * i * 1.6, i);
      }`
  });
}

/* ---------- Gökyüzü kubbesi / sky dome ---------- */
export function makeSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { uTop: { value: new THREE.Color("#2f6fd0") }, uHorizon: { value: new THREE.Color("#a9d0f5") } },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop; uniform vec3 uHorizon; varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 1.4 + 0.15, 0.0, 1.0);
        gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.7)), 1.0);
      }`
  });
}
