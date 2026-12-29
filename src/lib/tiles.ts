import * as THREE from "three";
import { createBadge, type BadgeName } from "./badge";

/** One software tile: the CSS anchor it sits on and its look. */
export type TileSpec = {
  anchor: HTMLElement;
  name: BadgeName;
  glow: string; // brand colour of the light behind the tile
  tilt: [number, number, number]; // resting rotation in radians
};

/** A soft round spot, white: tinted per use. */
function spotTexture() {
  const S = 128;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  r.addColorStop(0, "#ffffffcc");
  r.addColorStop(0.5, "#ffffff44");
  r.addColorStop(1, "#ffffff00");
  g.fillStyle = r;
  g.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(c);
}

/** The studio the tiles reflect: broad soft panels in the colours of the hero picture, so no hard chrome streaks. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color("#1c0a17");
  const plane = new THREE.PlaneGeometry(1, 1);
  const mats: THREE.Material[] = [];
  const panel = (color: string, power: number, w: number, h: number, at: [number, number, number]) => {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
    mats.push(m);
    const mesh = new THREE.Mesh(plane, m);
    mesh.scale.set(w, h, 1);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel("#fff0e8", 2.6, 9, 3, [-3, 8, 2]); // key, above
  panel("#dc586d", 7, 5, 9, [8, 0, 1]); // the cobalt letters, right
  panel("#ff8a3c", 9, 5, 6, [-7, -3, 0]); // warmth on the lower left edge, as in the reference
  const pmrem = new THREE.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.08).texture;
  pmrem.dispose();
  plane.dispose();
  mats.forEach((m) => m.dispose());
  return map;
}

/**
 * Real 3D software badges over the still hero. They sit on CSS anchors
 * (which keep them clear of the text and inside the hero) and float gently.
 */
export function createTiles(canvas: HTMLCanvasElement, specs: TileSpec[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping; // keeps the logo colours as they are
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const key = new THREE.DirectionalLight("#ffffff", 1.5);
  key.position.set(-300, 500, 700);
  const rim = new THREE.DirectionalLight("#ff7f86", 2.4);
  rim.position.set(600, -100, -250); // from behind: colours the sides, not the faces
  scene.add(key, rim);

  // Pixel units: x right, y down (negated), so the tiles land exactly on their anchors
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  camera.position.z = 1000;

  const plane = new THREE.PlaneGeometry(1, 1);
  const spot = spotTexture();
  const trash: { dispose(): void }[] = [renderer, plane, spot, scene.environment];

  const tiles = specs.map((spec, i) => {
    const behind = (color: string, opacity: number, blending: THREE.Blending, scale: number, x: number, y: number, z: number) => {
      const m = new THREE.MeshBasicMaterial({ map: spot, color, opacity, transparent: true, blending, depthWrite: false, toneMapped: false });
      trash.push(m);
      const mesh = new THREE.Mesh(plane, m);
      mesh.scale.setScalar(scale);
      mesh.position.set(x, y, z);
      return mesh;
    };
    const block = createBadge(spec.name, trash);
    const group = new THREE.Group();
    group.add(
      behind(spec.glow, 0.55, THREE.AdditiveBlending, 2, 0, -0.05, -1.2),
      behind("#01030c", 0.95, THREE.NormalBlending, 1.55, 0.08, -0.22, -1), // soft shadow on what is behind it
      block,
    );
    scene.add(group);
    return { spec, group, block, phase: i * 2.1, period: [7, 8.5, 6][i % 3], x: 0, y: 0, size: 0 };
  });

  /** Reads where the anchors are, relative to the canvas. */
  const measure = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    Object.assign(camera, { left: 0, right: w, top: 0, bottom: -h });
    camera.updateProjectionMatrix();
    const box = canvas.getBoundingClientRect();
    for (const t of tiles) {
      const r = t.spec.anchor.getBoundingClientRect();
      t.size = t.spec.anchor.offsetWidth;
      t.x = r.left + r.width / 2 - box.left;
      t.y = r.top + r.height / 2 - box.top;
      t.group.scale.setScalar(t.size * 0.9); // the tilted block reads a little larger than its flat anchor
    }
  };

  /** Draws one frame. `sizes`: how far each tile has popped up, 1 is full size. `time` in seconds; 0 keeps the tiles still. */
  const draw = (time: number, sizes?: number[]) => {
    for (const [i, t] of tiles.entries()) {
      if (sizes) t.group.scale.setScalar(Math.max(0.0001, t.size * 0.9 * sizes[i]));
      const a = (time / t.period) * Math.PI * 2 + t.phase;
      const s = Math.sin(a);
      t.group.position.set(t.x, -(t.y - s * t.size * 0.06), 0);
      const [rx, ry, rz] = t.spec.tilt;
      t.block.rotation.set(rx + Math.cos(a) * 0.04, ry + s * 0.07, rz);
    }
    renderer.render(scene, camera);
  };

  return {
    measure,
    draw,
    dispose() {
      trash.forEach((d) => d.dispose());
    },
  };
}
