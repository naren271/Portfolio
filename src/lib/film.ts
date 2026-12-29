import * as THREE from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import LETTERS from "@/data/name-letters.json";
import { CUES, pop } from "./opening";
import { addLight, createFigure, createShadow, loadFigure, FLOOR, SEAT, STEP, POSES, type Pose, type PoseName } from "./figure";

// The whole home page is one film around Naren. One 3D scene stays behind the sections; each section owns a shot,
// and the scroll carries the camera from one shot to the next. He faces +Z; +X is his left (the right of the screen, seen from the front).

export const loadFilm = (model: string, light: string, folder: string) =>
  Promise.all([
    loadFigure(model, light),
    Promise.all(Object.keys(BACKS).map(async (name) => {
      const t = await new THREE.TextureLoader().loadAsync(`${folder}/back-${name}.webp`);
      t.colorSpace = THREE.SRGBColorSpace;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      return t;
    })),
  ]);
const { lerp, smoothstep, clamp, degToRad } = THREE.MathUtils;

/** Naren's backgrounds: which picture, how far it is moved to the right (in screen widths), mirrored or not, and how bright. */
type Back = { of: keyof typeof BACKS; x?: number; flip?: boolean; lit?: number };
export const BACKS = { top: 0, beam: 1, corner: 2, side: 3, stage: 4, spot: 5 };

type Shot = {
  pose: PoseName;
  at?: [number, number, number]; // where the body stands; seated poses stay on the lower step
  aim: [number, number, number]; // the point the camera looks at
  az: number; // the camera's way round him: 0 in front, plus to his left, minus to his right
  el: number; // its height as an angle: minus looks up at him
  see: number; // how much of the scene the frame's height shows: smaller is closer
  fov: number;
  x: number; // where the aim lands on a wide screen, in widths from the middle
  y?: number; // and in heights, up
  tall?: { x?: number; y?: number; see?: number }; // the same for phones
  gaze: number; // 1: he looks at the camera, 0: straight ahead
  follow: number; // how far he turns after the pointer
  set: number; // the stairs, his name and the light trail: 1 there, 0 gone
  back: Back; // the light behind him
  shade: [number, number, number]; // darkness for the words: left, right, all over
};
const FLAT: [number, number, number] = [0, FLOOR, 0.3];

/** One shot per section, in page order. */
export const SHOTS: Shot[] = [
  // 1 Hero: eye level, straight on, the widest
  { pose: "front", aim: [0, 0.13, 0], az: 0, el: 0.02, see: 1.24, fov: 34, x: 0, y: -0.035, tall: { see: 1.62, y: 0.04 }, gaze: 1, follow: 1, set: 1, back: { of: "top", lit: 0.75 }, shade: [0, 0, 0] },
  // 2 Experience: round to the right, low and closer
  { pose: "recline", aim: [0, 0.06, 0], az: 0.74, el: -0.13, see: 0.86, fov: 40, x: 0.2, tall: { see: 1.62, y: 0.15 }, gaze: 1, follow: 1, set: 1, back: { of: "beam", x: 0.02 }, shade: [1, 0, 0] },
  // 3 About: over to the left and down on the floor, the closest and widest lens
  { pose: "sit", aim: [0, 0.04, 0], az: -0.6, el: -0.42, see: 1.02, fov: 74, x: -0.25, y: 0.03, tall: { see: 1.7, y: 0.15 }, gaze: 0.9, follow: 0.9, set: 1, back: { of: "corner" }, shade: [0, 1, 0] },
  // 4 Impact: left profile
  { pose: "think", at: FLAT, aim: [0, 0.47, 0.32], az: 1.5, el: 0.02, see: 0.62, fov: 24, x: 0.27, tall: { see: 0.95, y: 0.14 }, gaze: 0.05, follow: 0.4, set: 0, back: { of: "side" }, shade: [0.25, 0, 0] },
  // 5 Brands: extreme close-up
  { pose: "stand", at: FLAT, aim: [0, 0.6, 0.35], az: 0.1, el: 0.01, see: 0.142, fov: 20, x: 0, y: 0.14, tall: { see: 0.3, y: 0.17 }, gaze: 1, follow: 0.35, set: 0, back: { of: "stage" }, shade: [0, 0, 0.12] },
  // 6 Portfolio: back out, he stands aside
  { pose: "present", at: FLAT, aim: [0, 0.24, 0.3], az: -0.42, el: 0.03, see: 1.42, fov: 24, x: 0.25, tall: { see: 1.75, y: 0.12 }, gaze: 0.7, follow: 0.8, set: 0, back: { of: "spot", x: 0.25 }, shade: [0.6, 0, 0.2] },
  // 7 Services: right profile
  { pose: "explain", at: FLAT, aim: [0, 0.44, 0.36], az: -1.5, el: 0, see: 0.68, fov: 24, x: -0.32, tall: { see: 1.02, x: -0.12, y: 0.13 }, gaze: 0.05, follow: 0.4, set: 0, back: { of: "side", flip: true }, shade: [0, 0.25, 0] },
  // 8 Tools: over his shoulder from behind
  { pose: "stand", at: FLAT, aim: [0, 0.5, 0.3], az: -2.62, el: 0.1, see: 0.5, fov: 34, x: -0.29, tall: { see: 0.9, y: 0.13 }, gaze: 0, follow: 0.55, set: 0, back: { of: "beam", flip: true }, shade: [0, 0.2, 0] },
  // 9 Contact: he turns to the front; from here the badge takes over
  { pose: "stand", at: FLAT, aim: [0, 0.5, 0.3], az: 0, el: 0, see: 0.62, fov: 24, x: 0, tall: { see: 0.9, y: 0.05 }, gaze: 1, follow: 0.6, set: 0, back: { of: "top" }, shade: [0, 0, 0] },
  // 10 The cards: he drops out of the frame as his badge drops into it
  { pose: "stand", at: FLAT, aim: [0, 1.25, 0.3], az: 0, el: 0, see: 0.62, fov: 24, x: 0, tall: { see: 0.9, y: 0.05 }, gaze: 1, follow: 0.6, set: 0, back: { of: "spot" }, shade: [0, 0, 0] },
];

/** The letters of the name, 1 high (see scripts/name-letters.py). */
type Step = [string, ...number[]];
const draw = <T extends THREE.Path>(into: T, steps: Step[]) => {
  for (const [op, ...n] of steps) {
    if (op === "M") into.moveTo(n[0], n[1]);
    else if (op === "L") into.lineTo(n[0], n[1]);
    else if (op === "Q") into.quadraticCurveTo(n[0], n[1], n[2], n[3]);
    else into.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5]);
  }
  into.closePath();
  return into;
};
const letter = (name: "N" | "A" | "R" | "E") => {
  const [outside, ...holes] = LETTERS[name].contours as unknown as Step[][];
  const shape = draw(new THREE.Shape(), outside);
  shape.holes = holes.map((h) => draw(new THREE.Path(), h));
  return { shape, w: LETTERS[name].width };
};

/** Fine grain for the concrete: no big spots, they read as dirt up close. */
function concrete() {
  const S = 512;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.fillStyle = "#9a9a9a";
  g.fillRect(0, 0, S, S);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "0,0,0"},0.06)`;
    g.beginPath();
    g.arc(rnd() * S, rnd() * S, 0.6 + rnd() * 2.4, 0, 7);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A soft round light. */
function flare() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const f = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  [[0, 1], [0.08, 0.95], [0.2, 0.35], [0.5, 0.08], [1, 0]].forEach(([at, a]) => f.addColorStop(at, `rgba(255,255,255,${a})`));
  g.fillStyle = f;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** The letters' neon as one blurred picture: soft everywhere, with nothing gathering at the corners. */
function neon(shapes: { shape: THREE.Shape; x: number }[], wide: number, pad: number) {
  const px = 260;
  const c = document.createElement("canvas");
  c.width = (wide + pad * 2) * px;
  c.height = (1 + pad * 2) * px;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = "#fff";
  g.shadowColor = "#fff";
  g.lineJoin = "round";
  const away = 9000; // draws only the shadow: the line itself lies outside
  g.shadowOffsetX = away;
  const line = (points: THREE.Vector2[], x: number) => {
    g.beginPath();
    points.forEach((p, i) => g[i ? "lineTo" : "moveTo"]((x + p.x + pad) * px - away, (1 + pad - p.y) * px));
    g.closePath();
    g.stroke();
  };
  for (const [blur, width, alpha] of [[10, 5, 0.55], [34, 9, 0.5], [90, 16, 0.55]]) {
    g.shadowBlur = blur;
    g.lineWidth = width;
    g.globalAlpha = alpha;
    for (const { shape, x } of shapes) [shape.getPoints(10), ...shape.holes.map((h) => h.getPoints(10))].forEach((points) => line(points, x));
  }
  return new THREE.CanvasTexture(c);
}

export function createFilm(canvas: HTMLCanvasElement, [[gltf, light], backs]: Awaited<ReturnType<typeof loadFilm>>) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor("#050203");
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // drawn every other frame, and only while the stairs are there
  let beat = false;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#070203", 3, 11); // the far ends of the stairs sink into the dark
  const lamps = new THREE.Group(); // turns with the camera, so his face is lit in every shot
  scene.add(lamps);
  const { key, sky, rims } = addLight(renderer, lamps, scene, light);
  // The shadow comes from its own weak lamp that stays above the stairs, so shadows do not crawl while the camera moves
  const top = new THREE.DirectionalLight("#ffd9c0", 1.5);
  top.position.set(-0.9, 2.6, 1.7);
  top.castShadow = true;
  top.shadow.mapSize.set(1024, 1024);
  Object.assign(top.shadow.camera, { left: -0.8, right: 0.8, top: 0.8, bottom: -0.8, near: 0.5, far: 6 });
  top.shadow.normalBias = 0.008;
  top.shadow.radius = 5;
  scene.add(top, top.target);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.02, 40);
  const trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (trash.push(x), x);

  // ---- the light behind him: one picture per shot, melting into the next
  const air = keep(
    new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { a: { value: null }, b: { value: null }, fa: { value: new THREE.Vector4() }, fb: { value: new THREE.Vector4() }, k: { value: 0 } },
      vertexShader: "varying vec2 p; void main(){ p = position.xy * .5; gl_Position = vec4(position.xy, 1., 1.); }",
      fragmentShader: `varying vec2 p; uniform sampler2D a, b; uniform vec4 fa, fb; uniform float k;
        float hash(vec2 v){ return fract(sin(dot(v, vec2(12.9898, 78.233))) * 43758.5453); }
        // f: width and height of the part that shows, shift, brightness
        vec3 look(sampler2D t, vec4 f){ return texture2D(t, clamp(vec2((p.x - f.z) * f.x, p.y * f.y) + .5, .002, .998)).rgb * f.w; }
        void main(){
          vec3 c = mix(look(a, fa), look(b, fb), k) * .86 + vec3(.0022, .0008, .001);
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
          gl_FragColor.rgb += (hash(gl_FragCoord.xy) - .5) * .014; // fine grain, so the dark fades show no steps
        }`,
    }),
  );
  const sheet = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), air);
  sheet.frustumCulled = false;
  sheet.renderOrder = -10;
  scene.add(sheet);

  // ---- everything that belongs to the stairs fades together
  const set = new THREE.Group();
  scene.add(set);
  const fades: { m: THREE.Material & { opacity: number }; o: number }[] = [];
  const fading = <T extends THREE.Material & { opacity: number }>(m: T) => {
    fades.push({ m, o: m.opacity });
    m.transparent = true;
    return keep(m);
  };

  // ---- the name
  const word = new THREE.Group();
  const flip = new THREE.Group(); // upside down under the floor: its reflection
  const face = keep(
    new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { a: { value: 1 }, dim: { value: 1 } },
      vertexShader: "varying vec3 p; varying vec3 n; void main(){ p = position; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec3 p; varying vec3 n; uniform float a, dim;
        void main(){
          float up = smoothstep(-.05, 1., p.y);
          vec3 c = mix(vec3(.34, .27, .245), vec3(.93, .87, .82), up); // ivory: the one colour that stands clear of the red
          if (abs(n.z) < .5) c = vec3(.2, .022, .018) * (.45 + .5 * max(n.x, 0.) + 1.1 * max(n.y, 0.));
          c *= mix(vec3(.3, .2, .185), vec3(1.), dim); // quieter once his white jacket stands in front of it
          gl_FragColor = vec4(c, a);
          #include <colorspace_fragment>
        }`,
    }),
  );
  const depth = 0.2;
  let x = 0;
  const parts: THREE.BufferGeometry[] = [];
  const wires: LineSegmentsGeometry[] = [];
  const middles: number[] = [];
  const letters: THREE.Group[] = []; // one per letter, scaled about its foot
  const shapes: { shape: THREE.Shape; x: number }[] = [];
  for (const { shape, w } of (["N", "A", "R", "E", "N"] as const).map(letter)) {
    shapes.push({ shape, x });
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 });
    g.translate(x, 0, -depth);
    parts.push(g);
    wires.push(keep(new LineSegmentsGeometry().setPositions([...new THREE.EdgesGeometry(g, 32).attributes.position.array])));
    middles.push(x + w / 2);
    x += w + 0.09;
  }
  const wide = x - 0.09;
  parts.forEach(keep);
  const thin = fading(new LineMaterial({ color: "#fff4ea", linewidth: 1.3, toneMapped: false, opacity: 0.55 }));
  const pad = 0.35;
  const bloom = fading(new THREE.MeshBasicMaterial({ map: keep(neon(shapes, wide, pad)), color: "#ff3b30", opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  const bloomPlane = keep(new THREE.PlaneGeometry(wide + pad * 2, 1 + pad * 2));
  for (const into of [word, flip]) {
    const g = new THREE.Group();
    parts.forEach((part, i) => {
      const one = new THREE.Group();
      const inner = new THREE.Group();
      inner.add(new THREE.Mesh(part, face), new LineSegments2(wires[i], thin));
      inner.position.x = -middles[i];
      one.position.x = middles[i];
      one.add(inner);
      g.add(one);
      letters.push(one);
    });
    const soft = new THREE.Mesh(bloomPlane, bloom);
    soft.position.set(wide / 2, 0.5, 0.012);
    soft.renderOrder = 1;
    g.add(soft);
    g.position.x = -wide / 2;
    into.add(g);
  }
  set.add(word, flip);

  // ---- the floor and the two stairs
  const stone = keep(concrete());
  const slab = fading(new THREE.MeshStandardMaterial({ color: "#5c1d28", map: stone, bumpMap: stone, bumpScale: 0.5, roughness: 0.86, metalness: 0 }));
  const block = (w: number, h: number, d: number, at: [number, number, number]) => {
    const g = keep(new THREE.BoxGeometry(w, h, d));
    const { uv, position: pos, normal: nor } = g.attributes;
    for (let i = 0; i < uv.count; i++) {
      const flat = Math.abs(nor.getY(i)) > 0.5;
      const side = Math.abs(nor.getX(i)) > 0.5;
      uv.setXY(i, (side ? pos.getZ(i) : pos.getX(i)) * 1.6, (flat ? pos.getZ(i) : pos.getY(i)) * 1.6);
    }
    const m = new THREE.Mesh(g, slab);
    m.position.set(...at);
    m.receiveShadow = m.castShadow = true;
    set.add(m);
  };
  const low = SEAT - FLOOR;
  const [FRONT, RISER, BACK, SPAN] = [STEP.front, STEP.riser, -0.62, 40];
  block(SPAN, low, FRONT - BACK, [0, FLOOR + low / 2, (FRONT + BACK) / 2]);
  block(SPAN, STEP.rise, RISER - BACK, [0, SEAT + STEP.rise / 2, (RISER + BACK) / 2]);
  // A thin lit line on each stair's nose
  const nose = fading(new THREE.MeshBasicMaterial({ color: "#ff9d80", opacity: 0.4, toneMapped: false }));
  for (const [y, z] of [[SEAT, FRONT], [SEAT + STEP.rise, RISER]]) {
    const m = new THREE.Mesh(keep(new THREE.BoxGeometry(SPAN, 0.0022, 0.0022)), nose);
    m.position.set(0, y, z);
    set.add(m);
  }
  const ground = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(80, 30)),
    fading(new THREE.MeshStandardMaterial({ color: "#0e0406", roughness: 1, metalness: 0, envMapIntensity: 0, opacity: 0.97 })),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = FLOOR;
  ground.receiveShadow = true;
  set.add(ground);

  // ---- the light trail: a loop over the floor, up along the stairs and behind him
  const path = new THREE.CatmullRomCurve3(
    [[2.6, FLOOR + 0.012, 2.6], [0.4, FLOOR + 0.012, 1.7], [-1.4, FLOOR + 0.012, 1.05], [-2.3, FLOOR + 0.03, 0.55], [-2.25, -0.03, 0.12], [-1.75, 0.19, -0.3], [-1, 0.2, -0.62], [0.2, 0.2, -0.68], [1.4, 0.25, -0.68], [5, 0.42, -0.68], [16, 1, -0.68]].map((p) => new THREE.Vector3(...(p as [number, number, number]))),
    false, "centripetal",
  );
  const trail: { m: THREE.MeshBasicMaterial; o: number }[] = []; // it goes out before About, where words stand in its way
  const trailing = (m: THREE.MeshBasicMaterial) => (trail.push({ m, o: m.opacity }), (m.transparent = true), keep(m));
  const tubes: THREE.TubeGeometry[] = [];
  for (const [r, color, opacity] of [[0.0032, "#fff0e4", 1], [0.008, "#ff8066", 0.5], [0.018, "#ff3b30", 0.2], [0.036, "#ff3b30", 0.07]] as [number, string, number][]) {
    const m = trailing(new THREE.MeshBasicMaterial({ color, opacity, depthWrite: false, blending: opacity < 1 ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false }));
    const tube = keep(new THREE.TubeGeometry(path, 420, r, 8));
    tubes.push(tube);
    set.add(new THREE.Mesh(tube, m));
  }
  // The part of the line the hero can see, from the left edge to past the right one: the opening draws only that
  const marks = Array.from({ length: 421 }, (_, i) => path.getPointAt(i / 420).x);
  const left = marks.indexOf(Math.min(...marks));
  const right = marks.findIndex((v, i) => i > left && v > 2.2);
  const spark = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: keep(flare()), color: "#ffd9c8", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })));
  spark.scale.setScalar(0.3);
  spark.visible = false;
  set.add(spark);

  // ---- the laptop, on the upper stair beside him
  const dark = fading(new THREE.MeshStandardMaterial({ color: "#2a1622", roughness: 0.5, metalness: 0.3 }));
  const lit = fading(new THREE.MeshBasicMaterial({ color: "#6e1a20", toneMapped: false }));
  const laptop = new THREE.Group();
  const base = new THREE.Mesh(keep(new THREE.BoxGeometry(0.2, 0.008, 0.14)), dark);
  const lid = new THREE.Mesh(keep(new THREE.BoxGeometry(0.2, 0.135, 0.006)), dark);
  const screen = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.186, 0.12)), lit);
  lid.position.set(0, 0.066, -0.088);
  lid.rotation.x = -0.28;
  screen.position.z = 0.0036;
  lid.add(screen);
  base.castShadow = lid.castShadow = true;
  laptop.add(base, lid);
  laptop.position.set(0.52, SEAT + STEP.rise + 0.005, RISER - 0.12);
  laptop.rotation.y = -0.35;
  set.add(laptop);

  // ---- Naren
  const figure = createFigure(gltf);
  const { body, head } = figure;
  body.traverse((o) => void (o.castShadow = o.receiveShadow = true));
  scene.add(body);
  const steps = [createShadow(0.2, 0.26), createShadow(0.2, 0.26)];
  scene.add(...steps);
  const feet = ["Left", "Right"].map((s) => figure.find(`${s}ToeBase`)!);

  const look = { yaw: 0, pitch: 0 };
  const a = new THREE.Vector3();
  const zero = [0, 0, 0] as [number, number, number];
  let [w, h] = [1, 1];
  let shown = 0;
  let settled = false;

  // ---- the opening: seconds since it began; Infinity once it is over
  let clock = Infinity;
  let lift = 0; // how far above its place the camera still is: 1 straight above
  const glide = (t: number) => 1 - (1 - t ** 1.4) ** 3; // sets off at once, lands softly
  /** The name rises letter by letter, then the light runs through it. */
  const play = () => {
    letters.forEach((one, i) => {
      const k = pop((clock - CUES.name - (i % 5) * 0.13) / 0.62);
      one.visible = k > 0.001;
      one.scale.set(0.72 + 0.28 * Math.min(k, 1.06), Math.max(k, 0.001), 1);
    });
    const run = clamp((clock - CUES.light) / 1.25, 0, 1);
    const at = Math.round(lerp(left - 60, right, run * run * (3 - 2 * run)));
    for (const tube of tubes) tube.setDrawRange(0, run >= 1 ? Infinity : run <= 0 ? 0 : Math.max(0, at) * 48);
    spark.visible = run > 0 && run < 1;
    if (spark.visible) spark.position.copy(path.getPointAt(clamp(at / 420, 0, 1)));
  };

  /** Mixes two shots and puts the camera there. */
  const frame = (from: Shot, to: Shot, k: number) => {
    const aspect = w / h;
    const tall = 1 - smoothstep(aspect, 0.72, 1.3);
    const mix = (f: (s: Shot) => number) => lerp(f(from), f(to), k);
    const above = clock < CUES.camera ? 1 - glide(clamp(clock / CUES.camera, 0, 1)) : 0; // 1: straight above him
    lift = above;
    const see = lerp(1, 1.55, above) * Math.exp(mix((s) => Math.log(lerp(s.see * Math.max(1, 1.5 / aspect * (1 - tall)), s.tall?.see ?? s.see, tall))));
    const az = mix((s) => s.az) - 0.85 * above;
    const el = lerp(mix((s) => s.el), 1.32, above);
    const fov = mix((s) => s.fov);
    const d = see / 2 / Math.tan(degToRad(fov / 2));
    const aim = a.set(mix((s) => s.aim[0]), mix((s) => s.aim[1]), mix((s) => s.aim[2]));
    camera.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(d).add(aim);
    const there = mix((s) => s.set);
    if (there > 0.01) camera.position.y = Math.max(camera.position.y, FLOOR + 0.035); // never under the floor
    camera.fov = fov;
    camera.aspect = aspect;
    camera.lookAt(aim);
    const sx = mix((s) => lerp(s.x, s.tall?.x ?? 0, tall));
    const sy = mix((s) => lerp(s.y ?? 0, s.tall?.y ?? s.y ?? 0, tall));
    camera.setViewOffset(w, h, -sx * w, sy * h, w, h);
    lamps.rotation.y = az;

    // The name fills the wall behind him in the hero; in the next shots it stands over the stairs
    const zWall = -0.85;
    const across = 2 * (d / lerp(1, 1.55, above) + Math.abs(zWall)) * Math.tan(degToRad(fov / 2)) * aspect;
    const open = clamp(shown, 0, 1);
    const e = smoothstep(open, 0, 1);
    // Measured from the final place, so the letters keep their size while the camera comes down
    const s0 = Math.min(0.6, (across * 0.88) / wide);
    if (open < 1 || !settled) word.userData.s0 = open === 0 || !word.userData.s0 ? s0 : word.userData.s0;
    const s = lerp(word.userData.s0, lerp(0.56, 0.42, tall), e);
    face.uniforms.dim.value = 1 - e;
    word.scale.setScalar(s);
    word.position.set(lerp(0, lerp(-0.3, -0.2, tall), e), lerp(lerp(0.43, 0.6, tall), lerp(0.24, 0.3, tall), e), zWall);
    flip.scale.set(s, -s, s);
    flip.position.set(word.position.x, 2 * FLOOR - word.position.y, zWall);

    set.visible = there > 0.01;
    const f = smoothstep(there, 0.35, 1);
    flip.visible = f > 0.97; // while the stairs fade it would shine through them
    if (set.visible) {
      face.uniforms.a.value = f;
      for (const x of fades) x.m.opacity = x.o * f;
      const on = 1 - smoothstep(shown, 1.35, 1.85);
      for (const x of trail) (x.m.opacity = x.o * on), (x.m.visible = on > 0.01);
      if (clock < Infinity) bloom.opacity *= smoothstep(clock, CUES.name + 0.7, CUES.name + 1.6);
    }
    // Never switched off: that would rebuild every material in the middle of a scroll
    renderer.shadowMap.needsUpdate = there > 0.4 && (beat = !beat);
    top.intensity = 1.5 * f;
    const u = air.uniforms;
    const fit = (into: THREE.Vector4, back: Back) => {
      const image = backs[BACKS[back.of]].image as { width: number; height: number };
      const ratio = aspect / (image.width / image.height); // the picture covers the window
      into.set(Math.min(1, ratio) * (back.flip ? -1 : 1), Math.min(1, 1 / ratio), (back.x ?? 0) * (1 - tall), back.lit ?? 1);
      return backs[BACKS[back.of]];
    };
    u.a.value = fit(u.fa.value, from.back);
    u.b.value = fit(u.fb.value, to.back);
    u.k.value = k;
    return { az, el, there };
  };

  const pick = (p: number) => {
    const i = Math.min(SHOTS.length - 2, Math.floor(p));
    return [SHOTS[i], SHOTS[i + 1], smoothstep(p - i, 0, 1)] as const;
  };
  const place = (from: Shot, to: Shot, k: number) => {
    figure.take(from.pose, to.pose, k);
    const [f, g] = [from.at ?? zero, to.at ?? zero];
    body.position.set(lerp(f[0], g[0], k), lerp(f[1], g[1], k), lerp(f[2], g[2], k));
    const turned = (s: Shot) => ((POSES[s.pose] as Pose).spine?.[1] ?? 0) + ((POSES[s.pose] as Pose).head?.[1] ?? 0);
    return lerp(turned(from), turned(to), k);
  };

  // Everything goes to the graphics chip now, not when a scroll first needs it
  backs.forEach((t) => renderer.initTexture(t));

  let quality = 1;
  const budget = window.matchMedia("(pointer: coarse)").matches ? 2.1e6 : 2.6e6; // pixels a frame
  return {
    /** Starts the opening, or shows one moment of it. */
    open(at = 0) {
      clock = at;
      play();
    },
    /** Seconds into the opening. */
    get time() {
      return clock;
    },
    /** Fewer pixels, for a device that cannot keep up. False when it is already at the lowest. */
    lighten() {
      if (quality < 0.6) return false;
      quality *= 0.82;
      this.resize();
      return true;
    },
    resize() {
      [w, h] = [canvas.clientWidth || 1, canvas.clientHeight || 1];
      renderer.setPixelRatio(quality * Math.min(window.devicePixelRatio, 2, Math.max(1, Math.sqrt(budget / (w * h)))));
      renderer.setSize(w, h, false);
      thin.linewidth = w < 700 ? 1.1 : 1.6;
      word.userData.s0 = 0;
    },
    /** Where his eyes are, in canvas pixels. */
    eyes() {
      head.getWorldPosition(a).y += 0.05;
      a.project(camera);
      return { x: ((a.x + 1) / 2) * w, y: ((1 - a.y) / 2) * h };
    },
    /** `goal`: the place in the film, 0 to the number of shots less one. `aim`: the direction to the pointer seen from the camera. */
    update(time: number, dt: number, goal: number, aim: { yaw: number; pitch: number } | null, moving: boolean) {
      shown += (goal - shown) * (moving ? 1 - Math.exp(-dt * 7) : 1);
      if (Math.abs(goal - shown) < 0.0004) shown = goal;
      if (clock < Infinity) {
        if (moving) clock += Math.min(dt, 0.05) * (goal > 0.03 ? 4 : 1); // whoever scrolls on does not have to wait
        if (clock > CUES.end) clock = Infinity;
        play();
      }
      const t = moving ? time : 0;
      const [from, to, k] = pick(shown);
      const facing = place(from, to, k);
      const { az, el, there } = frame(from, to, k);
      settled = true;
      const gaze = lerp(from.gaze, to.gaze, k);
      const follow = lerp(from.follow, to.follow, k);
      // Seen from behind or from the side, the pointer's left and right still mean the screen's
      const side = Math.cos(az) >= -0.2 ? 1 : -1;
      const wantYaw = clamp((aim?.yaw ?? Math.sin(t * 0.4) * 0.12) * follow * side + az * gaze - facing, -1.15, 1.15);
      const wantPitch = clamp((aim?.pitch ?? 0) * follow - el * gaze, -0.4, 0.5);
      const ease = moving ? 1 - Math.exp(-dt * 7) : 1;
      look.yaw += (wantYaw - look.yaw) * ease;
      look.pitch += (wantPitch - look.pitch) * ease;
      figure.turn(look.yaw, look.pitch, facing, Math.sin(t * 1.6) * 0.01);
      feet.forEach((foot, i) => {
        foot.getWorldPosition(a);
        const s = steps[i];
        s.position.set(a.x, FLOOR + 0.004, a.z - 0.015);
        const height = Math.max(0, a.y - FLOOR - 0.03);
        s.material.opacity = Math.max(0, 1 - height * 9) * there;
        s.visible = s.material.opacity > 0.02;
      });
      renderer.render(scene, camera);
      const mix = (n: number) => lerp(from.shade[n], to.shade[n], k);
      return { left: mix(0), right: mix(1), all: mix(2), blur: 8 * clamp(w / 1180, 0.55, 1) * lift ** 0.85 }; // out of focus above, sharp on landing
    },
    /** For checks: the film's camera and lights. */
    parts: { camera, key, sky, rims },
    dispose() {
      figure.dispose();
      backs.forEach((t) => t.dispose());
      trash.forEach((x) => x.dispose());
      for (const s of steps) (s.geometry.dispose(), s.material.map?.dispose(), s.material.dispose());
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
