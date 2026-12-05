/**
 * Frameworks & Drivers — la scena three.js dell'hero (solo desktop).
 *
 * Due elettrodi cromati su isolatori di porcellana dentro una gabbia di
 * Faraday 3D, un arco di fulmini che si rigenera di continuo, un vortice di
 * plasma in particelle (animato tutto in GPU), scintille che schizzano dai
 * contatti e rimbalzano sul pavimento, bloom in post-processing.
 *
 * Interazioni: la camera segue il puntatore; il cursore e' "carico" e un
 * fulmine lo insegue dall'elettrodo piu' vicino; il click spara un colpo con
 * flash e scossa; sul bottone principale l'arco va in sovraccarico.
 *
 * Budget: three.js arriva solo qui, con import dinamico, solo su desktop con
 * puntatore fine. Si renderizza al massimo ~1.1 megapixel (un quarto in meno
 * se i frame rallentano) e la scena si ferma fuori viewport o a scheda
 * nascosta.
 */

import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Fog,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Plane,
  PointLight,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Line2 } from "three/addons/lines/Line2.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";

const YELLOW = 0xffd60a;
const FOV = 35;
const CAM_DIST = 12;
const MAX_PIXELS = 1.1e6;
const SPARKS = 1600;
const VORTEX = 3200;

const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);

/** Spezzata 3D per spostamento del punto medio, piatta in [x,y,z,...]. */
function jagged(a: Vector3, b: Vector3, amp: number, levels: number, bend?: Vector3) {
  let pts = [a.clone(), b.clone()];
  let d = amp;
  const dir = new Vector3();
  const perp = new Vector3();
  for (let l = 0; l < levels; l++) {
    const next = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i];
      const q = pts[i + 1];
      dir.subVectors(q, p).normalize();
      perp.set(rand(-1, 1), rand(-1, 1), rand(-1, 1));
      perp.addScaledVector(dir, -perp.dot(dir)).normalize();
      const mid = p.clone().lerp(q, 0.5).addScaledVector(perp, d * rand(-1, 1));
      if (l === 0 && bend) mid.add(bend);
      next.push(mid, q);
    }
    pts = next;
    d *= 0.52;
  }
  const out: number[] = [];
  for (const p of pts) out.push(p.x, p.y, p.z);
  return out;
}

/** Un fulmine: nucleo bianco sottile piu' corpo giallo largo, additivi. */
class Bolt {
  readonly group = new Group();
  private readonly core: Line2;
  private readonly body: Line2;
  private readonly coreMat: LineMaterial;
  private readonly bodyMat: LineMaterial;
  life = 0;
  next = 0;

  constructor(coreWidth: number, bodyWidth: number) {
    this.coreMat = new LineMaterial({
      color: 0xfff8e0,
      linewidth: coreWidth,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.bodyMat = new LineMaterial({
      color: YELLOW,
      linewidth: bodyWidth,
      transparent: true,
      opacity: 0.45,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.core = new Line2(new LineGeometry(), this.coreMat);
    this.body = new Line2(new LineGeometry(), this.bodyMat);
    this.group.add(this.body, this.core);
    this.group.visible = false;
  }

  set(points: number[], strength = 1) {
    this.core.geometry.dispose();
    this.body.geometry.dispose();
    const g1 = new LineGeometry();
    g1.setPositions(points);
    const g2 = new LineGeometry();
    g2.setPositions(points);
    this.core.geometry = g1;
    this.body.geometry = g2;
    this.coreMat.opacity = Math.min(1, strength);
    this.bodyMat.opacity = 0.45 * Math.min(1.4, strength);
    this.group.visible = true;
  }

  hide() {
    this.group.visible = false;
  }

  resize(w: number, h: number) {
    this.coreMat.resolution.set(w, h);
    this.bodyMat.resolution.set(w, h);
  }

  dispose() {
    this.core.geometry.dispose();
    this.body.geometry.dispose();
    this.coreMat.dispose();
    this.bodyMat.dispose();
  }
}

const SPARK_VERT = `
attribute float aLife;
attribute float aSize;
uniform float uPr;
varying float vLife;
void main(){
  vLife=aLife;
  vec4 mv=modelViewMatrix*vec4(position,1.);
  gl_PointSize=aSize*uPr*(42./-mv.z)*(.4+.6*aLife);
  gl_Position=projectionMatrix*mv;
}`;
const SPARK_FRAG = `
varying float vLife;
void main(){
  if(vLife<=0.)discard;
  float d=length(gl_PointCoord-.5);
  float a=smoothstep(.5,0.,d);
  vec3 c=mix(vec3(1.,.38,.04),vec3(1.,.97,.85),vLife);
  gl_FragColor=vec4(c*a*1.6,a);
}`;

const VORTEX_VERT = `
attribute vec4 aSeed;
uniform float uTime,uX,uK,uPr,uCharge;
varying float vA;
void main(){
  float s=fract(aSeed.x+uTime*aSeed.w*(.06+.05*uCharge));
  float env=sin(3.14159*s);
  float r=(.08+aSeed.z*aSeed.z*1.25)*env*uX*.34*(1.+.35*uCharge);
  float ang=aSeed.y+uTime*(.5+(1.-aSeed.z)*2.6)*(1.+uCharge);
  vec3 p=vec3(mix(-uX,uX,s),cos(ang)*r,sin(ang)*r);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_PointSize=(1.+2.4*(1.-aSeed.z))*uPr*(18./-mv.z);
  gl_Position=projectionMatrix*mv;
  vA=env*(.18+.82*(1.-aSeed.z))*uK;
}`;
const VORTEX_FRAG = `
varying float vA;
void main(){
  float d=length(gl_PointCoord-.5);
  float a=smoothstep(.5,.0,d)*vA;
  gl_FragColor=vec4(vec3(1.,.72,.12)*a,a);
}`;

const GRID_VERT = `
varying vec2 vP;
void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const GRID_FRAG = `
varying vec2 vP;
uniform float uCell,uFade,uGlow,uFlash;
uniform vec2 uCenter;
void main(){
  vec2 c=vP/uCell;
  vec2 g=abs(fract(c-.5)-.5)/fwidth(c);
  float line=1.-min(min(g.x,g.y),1.);
  float dist=length(vP-uCenter);
  float fade=exp(-dist/uFade);
  vec3 col=vec3(.022,.022,.02)*line*fade;
  col+=vec3(1.,.72,.1)*(uGlow*exp(-dist/2.2)+uFlash*exp(-dist/6.))*(.04+.96*line);
  gl_FragColor=vec4(col,1.);
}`;

/** Avvia la scena. Restituisce la funzione che la ferma e libera tutto.
 *  Se WebGL manca restano elettrodi e arco SVG. */
export function startPlasma(canvas: HTMLCanvasElement) {
  const hero = canvas.closest("section");
  const tipR = hero?.querySelector<SVGElement>('[data-tip="r"]');
  const band = hero?.querySelector<HTMLElement>(".hv-arc-band");
  if (!hero || !tipR || !band) return () => {};

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  } catch {
    return () => {};
  }
  // Lo sfondo deve uscire esattamente #0b0b0a dopo render target, ACES e
  // sRGB. Il clear viene scritto nel render target gia' convertito in sRGB,
  // e ACES schiaccia i neri: questi valori lineari, ricavati invertendo la
  // curva, ridanno 11/11/10 a schermo. Con INK diretto usciva un grigio 40.
  renderer.setClearColor(new Color(0.001042, 0.001042, 0.000991), 1);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new Scene();
  // La nebbia lavora in spazio lineare prima di ACES: stesso valore che il
  // fondo ha nel render target.
  scene.fog = new Fog(new Color(0.01346, 0.01346, 0.01281), 16, 34);
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.16;

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 80);
  const stage = new Group();
  scene.add(stage);

  // ---------- Elettrodi ----------
  const chrome = new MeshStandardMaterial({ color: 0xf2f2f2, metalness: 1, roughness: 0.13 });
  const steel = new MeshStandardMaterial({ color: 0xbfbfbf, metalness: 1, roughness: 0.32 });
  const porcelain = new MeshStandardMaterial({ color: 0xece6d6, metalness: 0, roughness: 0.28 });
  const geos: BufferGeometry[] = [];
  const electrodes: Group[] = [];

  const buildElectrodes = (X: number, R: number) => {
    electrodes.forEach((e) => stage.remove(e));
    electrodes.length = 0;
    geos.forEach((g) => g.dispose());
    geos.length = 0;

    const sphere = new SphereGeometry(R, 48, 32);
    const rod = new CylinderGeometry(R * 0.2, R * 0.2, 14, 20).rotateZ(Math.PI / 2);
    const collar = new CylinderGeometry(R * 0.42, R * 0.42, R * 0.35, 32).rotateZ(Math.PI / 2);
    const prof: Vector2[] = [];
    const L = R * 4.2;
    const ribs = 7;
    prof.push(new Vector2(R * 0.25, 0));
    for (let i = 0; i <= ribs * 2; i++) {
      prof.push(new Vector2(i % 2 ? R * 1.05 : R * 0.62, (i / (ribs * 2)) * L));
    }
    prof.push(new Vector2(R * 0.25, L));
    const insulator = new LatheGeometry(prof, 40).rotateZ(-Math.PI / 2);
    geos.push(sphere, rod, collar, insulator);

    for (const side of [-1, 1]) {
      const g = new Group();
      g.position.x = side * X;
      const s = new Mesh(sphere, chrome);
      const r = new Mesh(rod, steel);
      r.position.x = side * 7;
      const c = new Mesh(collar, steel);
      c.position.x = side * R * 1.15;
      const ins = new Mesh(insulator, porcelain);
      // La lathe ruotata parte da x=0 e cresce verso +x: specchio a sinistra.
      ins.position.x = side * R * 1.5;
      ins.scale.x = side;
      g.add(s, r, c, ins);
      g.userData.side = side;
      stage.add(g);
      electrodes.push(g);
    }
  };

  // ---------- Luci ----------
  const arcLight = new PointLight(0xffd23a, 14, 18, 1.6);
  const tipL = new PointLight(0xfff0b0, 4, 4, 2);
  const tipRL = new PointLight(0xfff0b0, 4, 4, 2);
  stage.add(arcLight, tipL, tipRL);

  // ---------- Gabbia di Faraday: pavimento e parete ----------
  const gridUniforms = () => ({
    uCell: { value: 0.7 },
    uFade: { value: 6 },
    uGlow: { value: 0 },
    uFlash: { value: 0 },
    uCenter: { value: new Vector2(0, 0) },
  });
  const gridMat = (u: ReturnType<typeof gridUniforms>) =>
    new ShaderMaterial({
      uniforms: u,
      vertexShader: GRID_VERT,
      fragmentShader: GRID_FRAG,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    });
  const floorU = gridUniforms();
  const wallU = gridUniforms();
  wallU.uFade.value = 5;
  const floor = new Mesh(new PlaneGeometry(60, 60), gridMat(floorU));
  floor.rotation.x = -Math.PI / 2;
  const wall = new Mesh(new PlaneGeometry(60, 30), gridMat(wallU));
  wall.position.z = -9;
  stage.add(floor, wall);

  // ---------- Fulmini ----------
  const mains = Array.from({ length: 5 }, (_, i) => new Bolt(i === 0 ? 3 : 2, i === 0 ? 9 : 6));
  const branches = Array.from({ length: 8 }, () => new Bolt(1.5, 4));
  const cursorBolt = new Bolt(2, 7);
  const strikes = Array.from({ length: 3 }, () => new Bolt(3.5, 12));
  const allBolts = [...mains, ...branches, cursorBolt, ...strikes];
  allBolts.forEach((b) => stage.add(b.group));

  // ---------- Scintille ----------
  const sparkPos = new Float32Array(SPARKS * 3);
  const sparkVel = new Float32Array(SPARKS * 3);
  const sparkLife = new Float32Array(SPARKS);
  const sparkMax = new Float32Array(SPARKS).fill(1);
  const sparkSize = new Float32Array(SPARKS);
  const sparkGeo = new BufferGeometry();
  sparkGeo.setAttribute("position", new BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute("aLife", new BufferAttribute(sparkLife, 1));
  sparkGeo.setAttribute("aSize", new BufferAttribute(sparkSize, 1));
  const sparkMat = new ShaderMaterial({
    uniforms: { uPr: { value: 1 } },
    vertexShader: SPARK_VERT,
    fragmentShader: SPARK_FRAG,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const sparks = new Points(sparkGeo, sparkMat);
  sparks.frustumCulled = false;
  stage.add(sparks);
  let sparkHead = 0;
  const emit = (p: Vector3, n: number, speed: number, up = 0) => {
    for (let k = 0; k < n; k++) {
      const i = sparkHead;
      sparkHead = (sparkHead + 1) % SPARKS;
      sparkPos[i * 3] = p.x;
      sparkPos[i * 3 + 1] = p.y;
      sparkPos[i * 3 + 2] = p.z;
      const th = rand(0, Math.PI * 2);
      const ph = Math.acos(rand(-1, 1));
      const v = speed * rand(0.35, 1);
      sparkVel[i * 3] = Math.sin(ph) * Math.cos(th) * v;
      sparkVel[i * 3 + 1] = Math.cos(ph) * v + up;
      sparkVel[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * v;
      sparkMax[i] = rand(0.35, 1.1);
      sparkLife[i] = 1;
      sparkSize[i] = rand(0.6, 1.6);
    }
  };

  // ---------- Vortice di plasma (tutto in GPU) ----------
  const seeds = new Float32Array(VORTEX * 4);
  for (let i = 0; i < VORTEX; i++) {
    seeds[i * 4] = Math.random();
    seeds[i * 4 + 1] = rand(0, Math.PI * 2);
    seeds[i * 4 + 2] = Math.random();
    seeds[i * 4 + 3] = rand(0.5, 1.6);
  }
  const vortexGeo = new BufferGeometry();
  vortexGeo.setAttribute("position", new Float32BufferAttribute(new Float32Array(VORTEX * 3), 3));
  vortexGeo.setAttribute("aSeed", new BufferAttribute(seeds, 4));
  const vortexMat = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uX: { value: 4 },
      uK: { value: 0 },
      uPr: { value: 1 },
      uCharge: { value: 0 },
    },
    vertexShader: VORTEX_VERT,
    fragmentShader: VORTEX_FRAG,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  const vortex = new Points(vortexGeo, vortexMat);
  vortex.frustumCulled = false;
  stage.add(vortex);

  // ---------- Post-processing ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), 0.85, 0.32, 0.85);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- Layout: la scena cade dove stavano gli elettrodi SVG ----------
  let X = 4;
  let R = 0.4;
  let floorY = -2.4;
  let quality = 1;
  let w = 1;
  let h = 1;
  const A = new Vector3();
  const B = new Vector3();

  const measure = () => {
    const box = hero.getBoundingClientRect();
    const tip = tipR.getBoundingClientRect();
    const bandBox = band.getBoundingClientRect();
    w = box.width;
    h = box.height;
    const pr = Math.min(window.devicePixelRatio || 1, 1, Math.sqrt(MAX_PIXELS / (w * h))) * quality;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloom.resolution.set(w * pr * 0.5, h * pr * 0.5);
    sparkMat.uniforms.uPr.value = pr;
    vortexMat.uniforms.uPr.value = pr;
    camera.aspect = w / h;
    // Sposta l'inquadratura: il centro della scena va al centro della banda.
    const bandY = bandBox.top + bandBox.height / 2 - box.top;
    camera.setViewOffset(w, h, 0, h / 2 - bandY, w, h);
    camera.updateProjectionMatrix();
    const halfH = Math.tan((FOV * Math.PI) / 360) * CAM_DIST;
    const tipNdc = (tip.left + tip.width / 2 - box.left - w / 2) / (w / 2);
    X = Math.max(1.5, tipNdc * halfH * (w / h));
    R = X * 0.1;
    floorY = -halfH * 0.62;
    A.set(-X + R * 0.95, 0, 0);
    B.set(X - R * 0.95, 0, 0);
    buildElectrodes(X, R);
    floor.position.y = floorY;
    vortexMat.uniforms.uX.value = X - R;
    allBolts.forEach((b) => b.resize(w * pr, h * pr));
  };

  // ---------- Puntatore ----------
  const ray = new Raycaster();
  const plane = new Plane(new Vector3(0, 0, 1), 0);
  const ndc = new Vector2();
  const pointer = new Vector3();
  let pointerIn = false;
  const cam = { yaw: 0, pitch: 0, ty: 0, tp: 0 };
  const toWorld = (e: PointerEvent) => {
    const box = hero.getBoundingClientRect();
    ndc.set(((e.clientX - box.left) / box.width) * 2 - 1, -((e.clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    ray.ray.intersectPlane(plane, pointer);
    return ndc;
  };
  const onMove = (e: PointerEvent) => {
    const n = toWorld(e);
    pointerIn = true;
    cam.ty = n.x * 0.32;
    cam.tp = n.y * 0.14;
  };
  const onLeave = () => {
    pointerIn = false;
    cam.ty = cam.tp = 0;
  };

  let flash = 0;
  let shake = 0;
  const strikeAt = (target: Vector3, power = 1) => {
    strikes.forEach((s, i) => {
      const from = i % 2 ? A : B;
      s.set(jagged(from, target, from.distanceTo(target) * 0.16, 6), 1.3 * power);
      s.life = 0.18 + i * 0.03;
    });
    emit(target, Math.round(160 * power), 6 * power, 1.5);
    flash = Math.min(1.6, flash + power);
    shake = Math.min(0.35, shake + 0.22 * power);
  };
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button, input, textarea")) return;
    toWorld(e);
    strikeAt(pointer.clone(), 1.2);
  };

  // Sul bottone principale: sovraccarico.
  let chargeTarget = 0;
  let charge = 0;
  const surges = hero.querySelectorAll<HTMLElement>("[data-surge]");
  const surgeOn = () => (chargeTarget = 1);
  const surgeOff = () => (chargeTarget = 0);
  surges.forEach((el) => {
    el.addEventListener("pointerenter", surgeOn);
    el.addEventListener("pointerleave", surgeOff);
    el.addEventListener("focus", surgeOn);
    el.addEventListener("blur", surgeOff);
  });

  // ---------- Ciclo ----------
  const start = performance.now();
  let last = start;
  let raf = 0;
  let visible = true;
  let first = true;
  let slow = 0;
  let nextWild = 2.8;
  const bend = new Vector3();
  const tmp = new Vector3();
  const color = new Color();

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    // Se per un secondo i frame superano ~28ms, un quarto di pixel in meno.
    slow = now - last > 28 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 50 && quality === 1) {
      quality = 0.75;
      measure();
    }
    last = now;
    const t = (now - start) / 1000;

    // Ingresso: gli elettrodi arrivano dai lati, poi il primo colpo.
    const enter = easeOut(t / 1.1);
    electrodes.forEach((g) => {
      const side = g.userData.side as number;
      g.position.x = side * (X + (1 - enter) * 6);
    });
    const armed = t > 1.05;
    if (armed && t - dt <= 1.05) strikeAt(new Vector3(0, -0.2, 0.5), 1.3);

    charge += (chargeTarget - charge) * 0.08;
    const k = armed ? 1 + charge * 0.7 : 0;

    // Camera: segue il puntatore, ondeggia piano, trema sui colpi.
    cam.yaw += (cam.ty + Math.sin(t * 0.3) * 0.04 - cam.yaw) * 0.05;
    cam.pitch += (cam.tp - cam.pitch) * 0.05;
    shake = Math.max(0, shake * 0.9 - 0.002) + charge * 0.004;
    camera.position.set(
      Math.sin(cam.yaw) * CAM_DIST + rand(-1, 1) * shake,
      Math.sin(cam.pitch) * CAM_DIST + 0.35 + rand(-1, 1) * shake,
      Math.cos(cam.yaw) * CAM_DIST,
    );
    camera.lookAt(0, 0, 0);

    // Arco principale: ogni filamento si rigenera al suo ritmo.
    bend.set(0, pointerIn ? Math.max(-1, Math.min(1, pointer.y * 0.35)) : 0, 0);
    const active = 3 + Math.round(charge * 2);
    mains.forEach((m, i) => {
      if (!armed || i >= active) return m.hide();
      if (t < m.next) return;
      m.next = t + rand(0.035, 0.09) * (1 - charge * 0.4);
      const a = tmp.copy(A).add(new Vector3(0, rand(-1, 1), rand(-1, 1)).multiplyScalar(R * 0.35));
      const b = new Vector3(0, rand(-1, 1), rand(-1, 1)).multiplyScalar(R * 0.35).add(B);
      m.set(jagged(a, b, X * (0.16 + i * 0.03) * (1 + charge * 0.4), 6, bend), (i === 0 ? 1 : 0.6) * rand(0.75, 1.1) * k);
    });

    // Rami: nascono dall'arco e si spengono.
    branches.forEach((br) => {
      br.life -= dt;
      if (br.life > 0) return;
      if (!armed || Math.random() > 0.08 + charge * 0.2) return br.hide();
      const s = rand(0.15, 0.85);
      const from = new Vector3(-X + 2 * X * s, rand(-0.3, 0.3) * X * 0.2, rand(-0.3, 0.3) * X * 0.2);
      const to = from.clone().add(new Vector3(rand(-0.6, 0.6), rand(-1, 1), rand(-0.8, 0.8)).multiplyScalar(X * rand(0.15, 0.4)));
      br.set(jagged(from, to, from.distanceTo(to) * 0.22, 4), rand(0.5, 0.9) * k);
      br.life = rand(0.06, 0.16);
      if (Math.random() < 0.4) emit(to, 6, 2.5);
    });

    // Il cursore carico: un fulmine lo insegue dall'elettrodo piu' vicino.
    if (armed && pointerIn && t > cursorBolt.next) {
      cursorBolt.next = t + 0.05;
      const from = pointer.x < 0 ? A : B;
      const dist = from.distanceTo(pointer);
      if (dist < X * 1.6) {
        cursorBolt.set(jagged(from, pointer, dist * 0.18, 5), 0.85 * k);
        if (Math.random() < 0.5) emit(pointer, 3, 2);
      } else cursorBolt.hide();
    } else if (!pointerIn) cursorBolt.hide();

    // Colpi: dal click, o da soli ogni pochi secondi verso il pavimento.
    if (armed && t > nextWild) {
      nextWild = t + rand(3.5, 6.5);
      strikeAt(new Vector3(rand(-X * 0.6, X * 0.6), floorY, rand(-1.5, 2)), 0.8);
    }
    strikes.forEach((s) => {
      s.life -= dt;
      if (s.life <= 0) s.hide();
    });

    // Scintille: dai contatti di continuo, poi fisica con rimbalzo.
    if (armed) {
      const rate = (90 + charge * 260) * dt;
      emit(A, Math.floor(rate + Math.random()), 3.2 + charge * 2, 0.5);
      emit(B, Math.floor(rate + Math.random()), 3.2 + charge * 2, 0.5);
    }
    for (let i = 0; i < SPARKS; i++) {
      if (sparkLife[i] <= 0) continue;
      const j = i * 3;
      sparkVel[j + 1] -= 7.5 * dt;
      sparkVel[j] *= 0.985;
      sparkVel[j + 2] *= 0.985;
      sparkPos[j] += sparkVel[j] * dt;
      sparkPos[j + 1] += sparkVel[j + 1] * dt;
      sparkPos[j + 2] += sparkVel[j + 2] * dt;
      if (sparkPos[j + 1] < floorY) {
        sparkPos[j + 1] = floorY;
        sparkVel[j + 1] *= -0.38;
      }
      sparkLife[i] = Math.max(0, sparkLife[i] - dt / sparkMax[i]);
    }
    sparkGeo.attributes.position.needsUpdate = true;
    (sparkGeo.attributes.aLife as BufferAttribute).needsUpdate = true;
    (sparkGeo.attributes.aSize as BufferAttribute).needsUpdate = true;

    // Luce, bloom, griglia: tutto pulsa con l'arco.
    flash *= 0.86;
    const flick = 0.8 + Math.random() * 0.35;
    arcLight.intensity = (14 * flick * k + flash * 70) * (armed ? 1 : 0);
    arcLight.position.set(0, bend.y * 0.5, 0.4);
    color.setHSL(0.13, 1, 0.55 + flash * 0.2);
    arcLight.color.copy(color);
    // Staccate dalla superficie: attaccate alla sfera la illuminerebbero
    // all'infinito e il bloom spalmerebbe quel picco su tutta la scena.
    tipL.position.set(A.x + R * 1.6, 0, R * 0.8);
    tipRL.position.set(B.x - R * 1.6, 0, R * 0.8);
    tipL.intensity = tipRL.intensity = (3 + charge * 6) * flick * (armed ? 1 : 0);
    bloom.strength = 0.85 + charge * 0.4 + flash * 0.5;
    floorU.uGlow.value = wallU.uGlow.value = (armed ? 0.12 * flick * k : 0);
    floorU.uFlash.value = wallU.uFlash.value = flash * 0.15;
    vortexMat.uniforms.uTime.value = t;
    vortexMat.uniforms.uK.value = enter * (0.85 + charge * 0.6);
    vortexMat.uniforms.uCharge.value = charge;

    composer.render(dt);
    if (first) {
      first = false;
      hero.dataset.live = "";
    }
  };

  const run = () => {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const halt = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) run();
    else halt();
  });
  const ro = new ResizeObserver(measure);
  const onVis = () => (document.hidden ? halt() : run());

  measure();
  io.observe(hero);
  ro.observe(hero);
  hero.addEventListener("pointermove", onMove, { passive: true });
  hero.addEventListener("pointerleave", onLeave);
  hero.addEventListener("pointerdown", onDown);
  document.addEventListener("visibilitychange", onVis);
  run();

  return () => {
    halt();
    io.disconnect();
    ro.disconnect();
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    hero.removeEventListener("pointerdown", onDown);
    document.removeEventListener("visibilitychange", onVis);
    surges.forEach((el) => {
      el.removeEventListener("pointerenter", surgeOn);
      el.removeEventListener("pointerleave", surgeOff);
      el.removeEventListener("focus", surgeOn);
      el.removeEventListener("blur", surgeOff);
    });
    delete hero.dataset.live;
    allBolts.forEach((b) => b.dispose());
    geos.forEach((g) => g.dispose());
    [chrome, steel, porcelain, sparkMat, vortexMat].forEach((m) => m.dispose());
    [floor, wall].forEach((m) => {
      m.geometry.dispose();
      (m.material as ShaderMaterial).dispose();
    });
    sparkGeo.dispose();
    vortexGeo.dispose();
    envTex.dispose();
    pmrem.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
