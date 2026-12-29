import * as THREE from "three";

// Naren's ID badge: a card in a clear holder on a strap. It hangs from the top of its canvas, swings, leans to the pointer,
// and turns over to a foil back. One unit is the height of the card.

const [W, H] = [0.72, 1];

const rounded = (w: number, h: number, r: number) => {
  const s = new THREE.Shape();
  const [x, y] = [-w / 2, -h / 2];
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
};
/** A flat rounded sheet whose texture covers it once. */
const sheet = (w: number, h: number, r: number) => {
  const g = new THREE.ShapeGeometry(rounded(w, h, r), 12);
  const { position, uv } = g.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return g;
};

/** The printed side: his photo, his name in its own letters, his trade. */
function print(photo: HTMLImageElement | null, nameFont: string, textFont: string) {
  const c = document.createElement("canvas");
  [c.width, c.height] = [792, 1100];
  const g = c.getContext("2d")!;
  const sky = g.createLinearGradient(0, 0, 0, c.height);
  [["#ffbb94", 0], ["#fb9590", 0.3], ["#dc586d", 0.6], ["#852e4e", 1]].forEach(([color, at]) => sky.addColorStop(at as number, color as string));
  g.fillStyle = sky;
  g.fillRect(0, 0, c.width, c.height);
  if (photo) {
    const s = Math.max(c.width / photo.width, c.height / photo.height);
    g.drawImage(photo, (c.width - photo.width * s) / 2, 0, photo.width * s, photo.height * s);
  }
  const foot = g.createLinearGradient(0, c.height * 0.52, 0, c.height);
  foot.addColorStop(0, "#1a040700");
  foot.addColorStop(0.55, "#1a0407d9");
  foot.addColorStop(1, "#0d0204");
  g.fillStyle = foot;
  g.fillRect(0, c.height * 0.5, c.width, c.height * 0.5);
  g.fillStyle = "#fff3ea";
  g.font = `400 100px ${nameFont}`;
  g.font = `400 ${(100 * (c.width - 116)) / g.measureText("NAREN").width}px ${nameFont}`; // as wide as the card allows
  g.fillText("NAREN", 58, c.height - 122);
  g.fillStyle = "#fff3ec";
  g.font = `500 44px ${textFont}`;
  g.fillText("AI Integrated 3D Artist", 58, c.height - 50);
  g.textAlign = "right";
  g.fillText("UAE", c.width - 58, c.height - 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function createCard(canvas: HTMLCanvasElement, light: string, photo: string) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  const trash: { dispose(): void }[] = [renderer];
  const keep = <T extends { dispose(): void }>(x: T) => (trash.push(x), x);
  let fresh = true; // something changed that is not motion

  new THREE.TextureLoader().loadAsync(light).then((t) => {
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = keep(pmrem.fromEquirectangular(t).texture);
    pmrem.dispose();
    t.dispose();
    fresh = true;
  }).catch(() => {});
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight("#fff0e6", 1.6);
  key.position.set(-1.5, 2, 4);
  const rim = new THREE.DirectionalLight("#ff5548", 4);
  rim.position.set(3, 0.5, -1.5);
  scene.add(key, rim, new THREE.HemisphereLight("#ffe9e2", "#852e4e", 1));

  const swing = new THREE.Group(); // turns about the point the strap hangs from
  const card = new THREE.Group(); // turns about its own middle
  scene.add(swing);
  swing.add(card);
  const strapLength = 1.5;
  swing.position.y = H / 2 + strapLength;
  card.position.y = -swing.position.y;

  const font = getComputedStyle(document.documentElement);
  // Only the first name of each list: its stand-in may be missing on this device, and then the whole request fails
  const first = (name: string, other: string) => font.getPropertyValue(name).split(",")[0].trim() || other;
  const nameFont = `${first("--font-display", "Anton")}, Impact, sans-serif`;
  const textFont = `${first("--font-montserrat", "Montserrat")}, sans-serif`;
  const front = keep(new THREE.MeshPhysicalMaterial({ map: print(null, nameFont, textFont), roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.2, emissive: "#ffffff", emissiveIntensity: 0.42 }));
  front.emissiveMap = front.map; // a photo keeps its own light, whatever the room
  const reprint = (photo: HTMLImageElement | null) => {
    front.map?.dispose();
    front.map = print(photo, nameFont, textFont);
    front.emissiveMap = front.map;
    fresh = true;
  };
  Promise.allSettled([document.fonts.load(`400 100px ${nameFont}`), document.fonts.load(`500 40px ${textFont}`)]).then(() => {
    reprint(null);
    const image = new Image();
    image.src = photo;
    return image.decode().then(() => reprint(image), () => {});
  });

  // The foil: bands of the palette that run as the card turns
  const foil = keep(
    new THREE.ShaderMaterial({
      uniforms: { turn: { value: 0 } },
      vertexShader: "varying vec2 q; varying vec3 n; varying vec3 v; void main(){ q = uv; n = normalize(normalMatrix * normal); vec4 m = modelViewMatrix * vec4(position, 1.); v = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",
      fragmentShader: `varying vec2 q; varying vec3 n; varying vec3 v; uniform float turn;
        vec3 ramp(float t){
          t = fract(t) * 4.;
          vec3 a = vec3(1., .497, .296), b = vec3(.965, .301, .279), c = vec3(.716, .098, .153), d = vec3(.366, .038, .095);
          if (t < 1.) return mix(a, b, t); if (t < 2.) return mix(b, c, t - 1.); if (t < 3.) return mix(c, d, t - 2.); return mix(d, a, t - 3.);
        }
        void main(){
          float wave = sin(q.y * 7. + q.x * 3. + turn * 2.) * .08 + sin(q.x * 11. - q.y * 4.) * .04;
          float t = q.x * .55 + q.y * .8 + wave + turn * .35 + dot(n, v) * .6;
          vec3 c = ramp(t);
          float shine = pow(.5 + .5 * sin((q.x + q.y * .6) * 5. + turn * 3.), 10.);
          c = mix(c, vec3(1., .93, .86), shine * .55);
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`,
    }),
  );
  const paper = keep(sheet(W, H, 0.045));
  const face = new THREE.Mesh(paper, front);
  const back = new THREE.Mesh(paper, foil);
  face.position.z = 0.006;
  back.position.z = -0.006;
  back.rotation.y = Math.PI;
  card.add(face, back);

  // The holder: a dark frame around the card, with a tab and a slot on top
  const outline = rounded(W + 0.09, H + 0.09, 0.075);
  outline.holes.push(new THREE.Path(rounded(W - 0.012, H - 0.012, 0.04).getPoints(12)));
  const plastic = keep(new THREE.MeshPhysicalMaterial({ color: "#5e1018", roughness: 0.2, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 }));
  const extrude = { depth: 0.026, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 12 };
  const frame = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(outline, extrude)), plastic);
  frame.position.z = -0.013;
  const tabShape = rounded(0.3, 0.12, 0.04);
  tabShape.holes.push(new THREE.Path(rounded(0.13, 0.03, 0.0149).getPoints(8)));
  const tab = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(tabShape, extrude)), plastic);
  tab.position.set(0, H / 2 + 0.09, -0.013);
  card.add(frame, tab);

  // The clip and the strap
  const steel = keep(new THREE.MeshStandardMaterial({ color: "#f0c9b8", roughness: 0.25, metalness: 1 }));
  const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(0.052, 0.011, 12, 32)), steel);
  ring.position.set(0, H / 2 + 0.135, 0);
  ring.rotation.y = Math.PI / 2;
  const hook = new THREE.Mesh(keep(new THREE.CapsuleGeometry(0.026, 0.07, 6, 16)), steel);
  hook.position.set(0, H / 2 + 0.235, 0);
  const strap = new THREE.Mesh(keep(new THREE.BoxGeometry(0.105, strapLength, 0.008)), keep(new THREE.MeshStandardMaterial({ color: "#a81c1c", roughness: 0.85 })));
  strap.position.set(0, -strapLength / 2 + 0.28, 0); // ends at the clip
  card.add(ring, hook);
  swing.add(strap);

  const now = { swing: 0.1, spin: 0, lean: 0, vs: 0, vt: 0, vl: 0 };
  let side = 0; // half turns: even shows the front
  let held: { x: number; from: number; moved: number } | null = null;

  return {
    resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const see = Math.max(1.72, 1.12 / camera.aspect); // the whole card, whatever the shape of the window
      camera.position.set(0, 0.16, see / 2 / Math.tan(THREE.MathUtils.degToRad(12)));
      camera.updateProjectionMatrix();
      fresh = true;
    },
    /** Gives the card a push, as when it comes into view. */
    push(force: number) {
      now.vs += force;
      now.vt += force * 1.6;
    },
    grab(x: number) {
      held = { x, from: now.spin, moved: 0 };
    },
    drag(x: number) {
      if (!held) return;
      const by = x - held.x;
      held.moved = Math.max(held.moved, Math.abs(by));
      now.spin = held.from + by * 0.011;
      now.vt = 0;
    },
    /** Lets go: a tap turns it over, a drag settles on the nearer side. */
    drop() {
      if (!held) return;
      side = held.moved < 6 ? side + 1 : Math.round(now.spin / Math.PI);
      held = null;
    },
    turn() {
      side++;
    },
    get front() {
      return side % 2 === 0;
    },
    /** `aim`: the pointer over the badge, -1 to 1 both ways. */
    update(time: number, dt: number, aim: { x: number; y: number } | null, moving: boolean) {
      if (moving) {
        const idle = Math.sin(time * 0.9) * 0.035;
        const want = { swing: idle + (aim ? aim.x * 0.05 : 0), spin: side * Math.PI + (aim ? aim.x * 0.42 : Math.sin(time * 0.6) * 0.22), lean: aim ? aim.y * 0.2 : 0 };
        for (let left = Math.min(dt, 0.1); left > 0; left -= 1 / 120) {
          const d = Math.min(left, 1 / 120);
          now.vs += ((want.swing - now.swing) * 26 - now.vs * 1.9) * d;
          now.swing += now.vs * d;
          if (!held) {
            now.vt += ((want.spin - now.spin) * 34 - now.vt * 5.2) * d;
            now.spin += now.vt * d;
          }
          now.vl += ((want.lean - now.lean) * 40 - now.vl * 8) * d;
          now.lean += now.vl * d;
        }
      } else {
        if (!fresh && now.spin === side * Math.PI) return;
        Object.assign(now, { swing: 0, spin: side * Math.PI, lean: 0 });
      }
      fresh = false;
      swing.rotation.z = now.swing;
      card.rotation.set(now.lean, now.spin, -now.swing * 0.25 + 0.03);
      foil.uniforms.turn.value = now.spin + now.swing * 2;
      renderer.render(scene, camera);
    },
    dispose() {
      front.map?.dispose();
      trash.reverse().forEach((x) => x.dispose());
    },
  };
}
