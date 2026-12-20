/* MADRID TERRITORIO WAIQ · 3D stage
   The logo's three orbits, built as real 3D circles that project exactly onto the 2D mark when seen
   front-on. Scrolling splits them into the three technologies (Web3 block chain, IA neural network,
   quantum Bloch sphere) and rejoins them as the logo. One draw call, one shader. */
import * as THREE from '../../vendor/three.module.min.js';

const stage = document.getElementById('stage');
const canvas = document.getElementById('gl');
const W = window.WAIQ || { p: 0, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches };

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
} catch (e) { renderer = null; }

if (renderer) start();

function start() {
  stage.classList.add('has-gl');
  const small = Math.min(innerWidth, innerHeight) < 700 || (navigator.hardwareConcurrency || 8) <= 4;
  const N = small ? 3600 : 9000;          // particles per orbit
  const NC = small ? 700 : 1600;          // core particles
  const total = N * 3 + NC;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);

  // ── Geometry: per-particle orbit parameter, technology form, jitter, seed ──
  const rnd = mulberry(7);
  const aRing = new Float32Array(total), aT = new Float32Array(total), aSeed = new Float32Array(total);
  const aJit = new Float32Array(total * 3), aForm = new Float32Array(total * 3);
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  const LAYERS = [3, 5, 5, 3].map((n, li) => Array.from({ length: n }, (_, j) => [-0.66 + li * 0.44, (j - (n - 1) / 2) * 0.26, Math.sin(j * 1.7 + li) * 0.12]));
  for (let i = 0; i < total; i++) {
    const ring = i < N * 3 ? Math.floor(i / N) : 3;
    aRing[i] = ring; aT[i] = rnd(); aSeed[i] = rnd();
    const halo = rnd() < 0.16 ? 6 : 1;
    aJit[i * 3] = gauss() * halo; aJit[i * 3 + 1] = gauss() * halo; aJit[i * 3 + 2] = gauss() * halo;
    const f = ring === 0 ? web3() : ring === 1 ? neural() : ring === 2 ? bloch() : [0, 0, 0];
    aForm.set(f, i * 3);
  }

  function web3() {                         // three linked blocks: a chain
    const k = Math.floor(rnd() * 3), s = 0.36;
    const c = [[-0.52, -0.3, 0.1], [0, 0, 0], [0.52, 0.3, -0.1]][k];
    if (rnd() < 0.08 && k < 2) {             // link between blocks
      const n = [[0, 0, 0], [0.52, 0.3, -0.1]][k], t = rnd();
      return [c[0] + (n[0] - c[0]) * t, c[1] + (n[1] - c[1]) * t, c[2] + (n[2] - c[2]) * t];
    }
    const e = Math.floor(rnd() * 12), t = (rnd() - 0.5) * s;
    const a = Math.floor(e / 4), sg = [[-1, -1], [1, -1], [-1, 1], [1, 1]][e % 4];
    const p = [0, 0, 0];
    p[a] = t; p[(a + 1) % 3] = sg[0] * s / 2; p[(a + 2) % 3] = sg[1] * s / 2;
    return [c[0] + p[0], c[1] + p[1], c[2] + p[2]];
  }
  function neural() {                       // a small network: nodes and their connections
    if (rnd() < 0.34) {
      const L = LAYERS[Math.floor(rnd() * 4)], n = L[Math.floor(rnd() * L.length)];
      return [n[0] + gauss() * 0.02, n[1] + gauss() * 0.02, n[2] + gauss() * 0.02];
    }
    const li = Math.floor(rnd() * 3), A = LAYERS[li], B = LAYERS[li + 1];
    const a = A[Math.floor(rnd() * A.length)], b = B[Math.floor(rnd() * B.length)], t = rnd();
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function bloch() {                        // Bloch sphere: equator, meridian, shell, state vector
    const r = 0.56, u = rnd();
    if (u < 0.3) { const a = rnd() * 6.2832; return [Math.cos(a) * r, 0, Math.sin(a) * r]; }
    if (u < 0.5) { const a = rnd() * 6.2832; return [Math.cos(a) * r, Math.sin(a) * r, 0]; }
    if (u < 0.72) { const z = rnd() * 2 - 1, a = rnd() * 6.2832, q = Math.sqrt(1 - z * z); return [q * Math.cos(a) * r, z * r, q * Math.sin(a) * r]; }
    const tip = [0.28, 0.42, 0.18], m = Math.hypot(...tip), t = u < 0.9 ? rnd() : 1;
    const g = u < 0.9 ? 0.006 : 0.05;
    return [tip[0] / m * r * t + gauss() * g, tip[1] / m * r * t + gauss() * g, tip[2] / m * r * t + gauss() * g];
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(aForm, 3));
  geo.setAttribute('aForm', new THREE.BufferAttribute(aForm, 3));
  geo.setAttribute('aJit', new THREE.BufferAttribute(aJit, 3));
  geo.setAttribute('aRing', new THREE.BufferAttribute(aRing, 1));
  geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

  const uniforms = {
    uTime: { value: 0 }, uSplit: { value: 0 }, uPx: { value: 1 }, uSize: { value: small ? 34 : 30 },
    uFocus: { value: new THREE.Vector4(1, 1, 1, 1) }, uFormScale: { value: 1 }, uCoreA: { value: 1 },
    uOff: { value: [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] },
    uCol: { value: [new THREE.Color('#3D63FF'), new THREE.Color('#FF3B4F'), new THREE.Color('#38D3E0'), new THREE.Color('#FFE3C2')] }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aForm; attribute vec3 aJit; attribute float aRing; attribute float aT; attribute float aSeed;
      uniform float uTime, uSplit, uPx, uSize, uFormScale, uCoreA; uniform vec4 uFocus; uniform vec3 uOff[3]; uniform vec3 uCol[4];
      varying vec3 vCol; varying float vA;
      const float TILT = 1.2050;            // acos(10/28): circle seen front-on = the logo's ellipse
      vec3 rotZ(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x-s*p.y, s*p.x+c*p.y, p.z); }
      vec3 rotY(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); }
      void main(){
        int r = int(aRing + 0.5);
        float glow = 0.0; vec3 orbit;
        if (r < 3) {
          float spd = 0.05 + float(r) * 0.012;
          float a = 6.28318 * aT + uTime * spd;
          orbit = vec3(cos(a), sin(a) * cos(TILT), sin(a) * sin(TILT));
          orbit = rotZ(orbit, r == 2 ? 0.0 : (r == 1 ? -1.0472 : 1.0472));
          orbit += aJit * 0.010;
          float head = fract(aT + uTime * (0.09 + 0.02 * float(r)) * -1.0 + float(r) * 0.33);
          float d = min(head, 1.0 - head);
          glow = exp(-d * 60.0) * 1.4 + exp(-d * 9.0) * 0.25;
        } else {
          orbit = aJit * 0.055;
          glow = 0.6;
        }
        float s = clamp(uSplit * 1.5 - aSeed * 0.5, 0.0, 1.0);
        s = s * s * (3.0 - 2.0 * s);
        vec3 form = vec3(0.0);
        if (r < 3) {
          form = rotY(aForm, uTime * 0.18 + float(r) * 1.3) * uFormScale + uOff[r] + aJit * 0.006;
        }
        vec3 pos = mix(orbit, form, s);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        float f = r == 0 ? uFocus.x : (r == 1 ? uFocus.y : (r == 2 ? uFocus.z : uFocus.w));
        float coreFade = r == 3 ? (1.0 - s) * uCoreA : 1.0;
        float halo = length(aJit) > 4.0 ? 0.35 : 1.0;
        vA = (0.4 + 0.25 * s + glow * mix(1.0, 0.45, s)) * f * coreFade * halo * (0.55 + 0.45 * aSeed);
        vCol = mix(uCol[r], vec3(1.0), clamp(glow * 0.45, 0.0, 0.7));
        gl_PointSize = uSize * uPx * (0.55 + aSeed * 0.6 + glow * 0.8) / -mv.z;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vCol; varying float vA;
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = dot(c, c);
        if (d > 0.25) discard;
        float a = smoothstep(0.25, 0.0, d);
        gl_FragColor = vec4(vCol * a * vA, a * vA);
      }`
  });
  group.add(new THREE.Points(geo, mat));

  // ── Layer 1 (far): the territory. A ground of contour lines, like a topographic map. ──
  const GX = small ? 130 : 230, GZ = small ? 110 : 180;
  const tPos = new Float32Array(GX * GZ * 3);
  for (let i = 0, k = 0; i < GX; i++) for (let j = 0; j < GZ; j++, k += 3) {
    tPos[k] = -10 + 20 * i / (GX - 1) + (rnd() - 0.5) * 0.06;
    tPos[k + 1] = 0;
    tPos[k + 2] = -18 + 21 * j / (GZ - 1) + (rnd() - 0.5) * 0.06;
  }
  const tGeo = new THREE.BufferGeometry();
  tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
  tGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
  const tUni = { uTime: uniforms.uTime, uPx: uniforms.uPx, uFade: { value: 1 } };
  const terrain = new THREE.Points(tGeo, new THREE.ShaderMaterial({
    uniforms: tUni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      uniform float uTime, uPx; varying float vA; varying float vIso;
      float h(vec2 p){ return sin(p.x*0.42 + 0.6)*0.42 + sin(p.y*0.55 + p.x*0.21)*0.36 + sin((p.x - p.y)*1.1)*0.12 + sin(p.x*2.3 + p.y*1.7)*0.04; }
      void main(){
        vec2 q = position.xz + vec2(0.0, uTime * 0.06);
        float y = h(q);
        vec3 pos = vec3(position.x, -1.55 + y * 0.8, position.z);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        float iso = abs(fract(y * 4.0) - 0.5) * 2.0;     // 1 on contour lines
        vIso = smoothstep(0.7, 0.97, iso);
        float dist = -mv.z;
        vA = smoothstep(24.0, 8.0, dist) * smoothstep(3.0, 7.0, dist);
        gl_PointSize = uPx * (22.0 + vIso * 12.0) / dist;
      }`,
    fragmentShader: /* glsl */`
      uniform float uFade; varying float vA; varying float vIso;
      void main(){
        vec2 c = gl_PointCoord - 0.5; if (dot(c, c) > 0.25) discard;
        float a = vA * (0.07 + vIso * 0.5) * uFade;
        gl_FragColor = vec4(mix(vec3(0.20,0.36,0.58), vec3(0.55,0.78,1.0), vIso) * a, a);
      }`
  }));
  scene.add(terrain);

  // ── Layer 3 (near): a few out-of-focus specks between the viewer and the logo ──
  const NB = small ? 14 : 26;
  const bPos = new Float32Array(NB * 3), bCol = new Float32Array(NB * 3), bSz = new Float32Array(NB);
  const pal = [[0.25,0.72,0.87],[0.56,0.48,1.0],[0.94,0.26,0.35],[0.3,0.56,0.86]];
  for (let i = 0; i < NB; i++) {
    bPos.set([(rnd() - 0.5) * 7, (rnd() - 0.5) * 4.2, 2.2 + rnd() * 2.3], i * 3);
    bCol.set(pal[i % 4], i * 3); bSz[i] = 0.6 + rnd() * 1.2;
  }
  const bGeo = new THREE.BufferGeometry();
  bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  bGeo.setAttribute('aCol', new THREE.BufferAttribute(bCol, 3));
  bGeo.setAttribute('aSz', new THREE.BufferAttribute(bSz, 1));
  bGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);
  const near = new THREE.Points(bGeo, new THREE.ShaderMaterial({
    uniforms: { uPx: uniforms.uPx, uTime: uniforms.uTime }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute vec3 aCol; attribute float aSz; uniform float uPx, uTime; varying vec3 vC;
      void main(){
        vec3 p = position + vec3(sin(uTime*0.11 + position.z*3.0)*0.12, cos(uTime*0.09 + position.x)*0.1, 0.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        vC = aCol; gl_PointSize = uPx * 210.0 * aSz / -mv.z;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vC;
      void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
        float a = smoothstep(0.25, 0.05, d) * 0.07; gl_FragColor = vec4(vC * a, a); }`
  }));
  scene.add(near);

  // ── Layout per viewport ──
  let portrait = false, baseZ = 6.4;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    uniforms.uPx.value = dpr * h / 900;
    camera.aspect = w / h;
    portrait = camera.aspect < 0.9;
    const t = Math.tan(THREE.MathUtils.degToRad(17.5));
    baseZ = portrait ? Math.max(6.5, 2.7 / (2 * t * camera.aspect)) : 6.4;
    camera.position.z = baseZ;
    camera.updateProjectionMatrix();
    const o = uniforms.uOff.value;
    if (portrait) { o[0].set(-0.98, 0, 0); o[1].set(0, 0, 0); o[2].set(0.98, 0, 0); uniforms.uFormScale.value = 0.44; }
    else { o[0].set(-1.95, 0.12, 0); o[1].set(0, 0.12, 0); o[2].set(1.95, 0.12, 0); uniforms.uFormScale.value = 1.05; }
    draw();
  }

  let time = 0, last = performance.now(), running = false, visible = true;

  // ── Focus from the page's technology control ──
  const target = new THREE.Vector4(1, 1, 1, 1);
  const setFocus = f => {
    const lo = 0.22;
    target.set(f === 'all' || f === 'web3' ? 1 : lo, f === 'all' || f === 'ia' ? 1 : lo, f === 'all' || f === 'q' ? 1 : lo, 1);
    if (W.reduce) { uniforms.uFocus.value.copy(target); requestAnimationFrame(draw); }
  };
  addEventListener('waiq:focus', e => setFocus(e.detail));
  setFocus(document.documentElement.dataset.focus || 'all');

  // ── Pointer: subtle, additive, fine pointers only ──
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth - 0.5; ptr.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  }

  // ── Tags follow the three forms on screen ──
  const tags = [...document.querySelectorAll('.tag')];
  const v3 = new THREE.Vector3();
  function placeTags(p) {
    const on = !W.reduce && p > 0.41 && p < 0.68;
    tags.forEach((el, i) => {
      el.classList.toggle('is-on', on);
      if (!on) return;
      v3.copy(uniforms.uOff.value[i]).add(new THREE.Vector3(0, portrait ? -0.38 : -0.66, 0));
      group.localToWorld(v3); v3.project(camera);
      const cw = canvas.clientWidth, x = Math.min(cw * 0.84, Math.max(cw * 0.16, (v3.x * 0.5 + 0.5) * cw)), y = (-v3.y * 0.5 + 0.5) * canvas.clientHeight;
      el.style.transform = `translate(calc(${x}px - 50%), ${y}px)`;
      el.classList.toggle('is-row', portrait);
      el.style.left = '0'; el.style.top = '0';
    });
  }

  // ── Hero: the orbits are centred on the Madrid point of the map ──
  const pinEl = document.querySelector('.hm-pin__dot'), mapEl = document.querySelector('.hero-map svg');
  const anchor = new THREE.Vector3(), edge = new THREE.Vector3();
  function toPlane(px, py, out) {           // canvas pixel → point on the z = 0 plane
    out.set(px / canvas.clientWidth * 2 - 1, 1 - py / canvas.clientHeight * 2, 0.5).unproject(camera);
    out.sub(camera.position).normalize();
    return out.multiplyScalar(-camera.position.z / out.z).add(camera.position);
  }
  function pinAnchor() {                    // returns the ring scale, or 0 when the map is not laid out
    if (!pinEl || !mapEl) return 0;
    const cr = canvas.getBoundingClientRect(), pr = pinEl.getBoundingClientRect(), mr = mapEl.getBoundingClientRect();
    if (!pr.width || !mr.width) return 0;
    const px = pr.left + pr.width / 2 - cr.left, py = pr.top + pr.height / 2 - cr.top;
    toPlane(px, py, anchor); toPlane(px + mr.width * (portrait ? 0.46 : 0.56), py, edge);
    return anchor.distanceTo(edge);
  }

  // ── Scroll timeline ──
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!W.reduce) time += dt;
    const p = W.reduce ? 0 : W.p;
    const split = ss(0.16, 0.4, p) * (1 - ss(0.64, 0.8, p));
    const front = ss(0.62, 0.82, p);
    uniforms.uSplit.value = split;
    uniforms.uTime.value = time;
    uniforms.uFocus.value.lerp(target, W.reduce ? 1 : 1 - Math.pow(0.002, dt));

    ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 3); ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 3);
    const free = (1 - Math.max(split, front));
    const heroOff = 1 - ss(0.12, 0.34, p);
    const endLift = ss(0.7, 0.86, p);
    const calm = 1 - heroOff;                // at the top the orbits face the viewer, as in the logo
    group.rotation.y = free * calm * (Math.sin(time * 0.18) * 0.55 + 0.35) + heroOff * Math.sin(time * 0.18) * 0.08 + ptr.sx * 0.25 * (1 - front);
    group.rotation.x = free * calm * (-0.42 + Math.sin(time * 0.13) * 0.12) + heroOff * Math.sin(time * 0.13) * 0.05 + ptr.sy * 0.2 * (1 - front);
    group.rotation.z = free * calm * Math.sin(time * 0.07) * 0.15;

    const cy = (portrait ? 0.35 : 0.6) * (1 - front);
    camera.position.x = ptr.sx * 0.6 * (1 - front * 0.85);
    camera.position.y = cy - ptr.sy * 0.4 * (1 - front * 0.85);
    camera.position.z = baseZ * (1 - 0.06 * split + 0.04 * (1 - ss(0, 0.16, p)));
    camera.lookAt(0, cy * 0.2, 0);
    camera.updateMatrixWorld();

    if (portrait) { group.position.set(0, 0.75 * endLift + 0.7 * split, 0); group.scale.setScalar(0.86 + 0.18 * endLift); }
    else { group.position.set(0, 0.28 * endLift, 0); group.scale.setScalar(1.08 + 0.1 * endLift - 0.1 * split); }
    const sc = heroOff > 0 ? pinAnchor() : 0;
    if (sc) {
      group.position.lerp(anchor, heroOff);
      const k = group.scale.x + (sc - group.scale.x) * heroOff;
      group.scale.set(k, k, k * (1 - 0.88 * heroOff));   // flat orbits over the map, no perspective swelling
    }
    uniforms.uCoreA.value = 1 - 0.9 * heroOff;             // the map's own Madrid point is the centre
    near.position.y = p * 2.2;
    tUni.uFade.value = 1 - 0.55 * front;
    renderer.render(scene, camera);
    placeTags(p);
    if (running) requestAnimationFrame(frame);
  }
  function draw() { if (!running) { last = performance.now(); frame(last); } }
  function play() { if (running || W.reduce || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function pause() { running = false; }

  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? play() : pause(); }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  addEventListener('resize', resize);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); pause(); stage.classList.remove('has-gl'); });
  if (W.reduce) { time = 6; }
  resize(); play(); draw();
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
