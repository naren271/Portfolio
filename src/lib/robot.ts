import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { gsap } from "gsap";
import { createBadge } from "./badge";

// The robot from The Last Delivery. It faces +Z and its wheel turns around X; sizes are in model units.
const HEIGHT = 4.78;
const AXLE = 1.337; // wheel radius, and the height of the axle
const NECK = 3.067;
const BOX = { w: 1.67, h: 1.67 }; // the Unity badge it delivers: 62% of the wheel's diameter
const HEAD_TOP = 4.02 - NECK;
const STOP = BOX.w / 2 + AXLE + 0.2; // how far from the package it stands when it lets go
// Must match .robot in globals.css: the canvas is 1.4 robots high, with the floor 0.1 above its bottom edge
const VIEW = 1.4;
const FLOOR = 0.1;

/** Downloads everything first, so createRobot runs in one go and two renderers never share a canvas. */
export const loadRobot = (url: string, lightUrl: string) =>
  Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url),
    new THREE.TextureLoader().loadAsync(lightUrl).catch(() => null), // one of Naren's own renders: light and reflections
  ]);

export function createRobot(canvas: HTMLCanvasElement, [gltf, light]: Awaited<ReturnType<typeof loadRobot>>) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  if (light) {
    light.mapping = THREE.EquirectangularReflectionMapping;
    light.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(light).texture;
    pmrem.dispose();
    light.dispose();
  }
  scene.environmentIntensity = 0.42;
  const camera = new THREE.PerspectiveCamera(16, 1, 1, 200);

  const sun = new THREE.DirectionalLight("#d6e4ff", 4.6); // cool light, to sit in the navy and cobalt hero
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 9;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 6, bottom: -4, near: 1, far: 24 });
  sun.shadow.normalBias = 0.03;
  const rim = new THREE.DirectionalLight("#5d8dff", 5);
  rim.position.set(5, 4, -6);
  scene.add(sun, sun.target, rim, new THREE.HemisphereLight("#e3ebff", "#070b1a", 0.55));

  // Each step sweeps up the model: wireframe, then clay over it, then the real materials over the clay
  const below = () => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const above = () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const cut = { wire: below(), clay: below(), notClay: above(), mat: below(), notMat: above() };
  const wire = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.32, clippingPlanes: [cut.wire, cut.notClay] });
  const clay = new THREE.MeshStandardMaterial({ color: "#b3afa8", roughness: 1, envMapIntensity: 0.45, clippingPlanes: [cut.clay, cut.notMat] });
  const layers: { wire: THREE.Object3D[]; clay: THREE.Object3D[]; mat: THREE.Object3D[] } = { wire: [], clay: [], mat: [] };
  const trash: { dispose(): void }[] = [wire, clay];

  /** Adds the wireframe and clay versions next to a finished mesh. */
  const process = (mesh: THREE.Mesh) => {
    const m = mesh.material as THREE.MeshStandardMaterial;
    m.clippingPlanes = [cut.mat];
    const edges = new THREE.EdgesGeometry(mesh.geometry, 1); // hides the triangulation, like a viewport does
    const lines = new THREE.LineSegments(edges, wire);
    const raw = new THREE.Mesh(mesh.geometry, clay);
    for (const o of [mesh, raw]) o.castShadow = o.receiveShadow = true;
    for (const o of [lines, raw]) {
      o.position.copy(mesh.position);
      o.quaternion.copy(mesh.quaternion);
      o.scale.copy(mesh.scale);
      mesh.parent!.add(o);
    }
    layers.wire.push(lines);
    layers.clay.push(raw);
    layers.mat.push(mesh);
    trash.push(edges, mesh.geometry, m);
  };

  const root = new THREE.Group();
  const wheel = new THREE.Group();
  const upper = new THREE.Group(); // arm and head, leaning around the axle
  const head = new THREE.Group();
  head.rotation.order = "YXZ"; // turn first, then tilt
  wheel.position.y = upper.position.y = AXLE;
  head.position.y = NECK - AXLE;
  upper.add(head);
  root.add(wheel, upper);
  scene.add(root);
  root.updateMatrixWorld(true);
  gltf.scene.updateMatrixWorld(true);
  const meshes: THREE.Mesh[] = [];
  for (const [name, group] of [["Wheel", wheel], ["Body", upper], ["Head", head]] as const) {
    const part = gltf.scene.getObjectByName(name)!;
    group.attach(part);
    part.traverse((o) => void ((o as THREE.Mesh).isMesh && meshes.push(o as THREE.Mesh)));
  }
  meshes.forEach(process);
  const skin = meshes[0].material as THREE.MeshStandardMaterial;
  // Its orange eyes, lamps and painted stripes turn cobalt and ice blue. Only strongly coloured red-to-orange texels change,
  // so the grey weathering, the green status light, the model and the animation stay as they were.
  const toBlue = `vec3 toBlue(vec3 c, vec3 blue) {
    float hi = max(c.r, max(c.g, c.b)), lo = min(c.r, min(c.g, c.b));
    float w = smoothstep(0.35, 0.6, (hi - lo) / max(hi, 1e-4)) * step(c.g, c.r) * step(c.b, c.g + 0.02);
    return mix(c, blue * hi, w);
  }`;
  for (const m of new Set(meshes.map((mesh) => mesh.material as THREE.MeshStandardMaterial))) {
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader
        .replace("void main() {", `${toBlue}\nvoid main() {`)
        .replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.rgb = toBlue(diffuseColor.rgb, vec3(0.08, 0.26, 1.0));")
        .replace(
          "#include <emissivemap_fragment>",
          "#include <emissivemap_fragment>\n totalEmissiveRadiance = toBlue(totalEmissiveRadiance, vec3(0.45, 0.75, 1.0) * 1.15);",
        );
    };
  }
  for (const t of [skin.map, skin.roughnessMap, skin.emissiveMap]) {
    if (!t) continue;
    t.anisotropy = 8; // keeps the scratches sharp at a low angle
    trash.push(t);
  }

  // The package: a Unity badge like the floating ones, its edge lit so it stands out from the dark bench
  const box = createBadge("unity", trash, "#5d8dff");
  box.scale.setScalar(BOX.w);
  box.traverse((o) => void (o.castShadow = true));
  scene.add(box);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.6 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  trash.push(floor.geometry, floor.material);

  // The soft dark patch where the tyre meets the floor
  const spot = document.createElement("canvas");
  spot.width = spot.height = 128;
  const ink = spot.getContext("2d")!;
  const fade = ink.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(0,0,0,0.85)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ink.fillStyle = fade;
  ink.fillRect(0, 0, 128, 128);
  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 2.3),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(spot), transparent: true, depthWrite: false, toneMapped: false }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.01;
  root.add(contact);
  trash.push(contact.geometry, contact.material, contact.material.map!);

  // Everything the animations change. x is measured from the left edge of the window, in model units
  const pose = { x: 0, yaw: -0.75, lean: 0, nod: 0, look: 0, slide: 0, idle: 0 };
  let boxState: "hidden" | "carried" | "dropped" = "hidden";
  let lastX = 0;
  let unit = 0.03; // model units per pixel
  let drop = 0;
  const turn = { x: 0, y: 0 };
  const offset = new THREE.Vector3();
  const faceOut = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2); // carried on edge, logo towards the visitor

  const render = () => {
    // Camera, light and floor travel along, so the robot looks the same everywhere on the page
    camera.position.x = sun.target.position.x = floor.position.x = pose.x;
    sun.position.set(pose.x - 5, 8, 7);
    renderer.render(scene, camera);
  };

  return {
    pose,
    get unit() {
      return unit;
    },
    /** Call when the size of the canvas changed. */
    resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const view = HEIGHT * VIEW;
      unit = view / h;
      camera.aspect = w / h;
      const d = view / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const y = HEIGHT * (VIEW / 2 - FLOOR);
      camera.position.set(0, y + d * 0.14, d);
      camera.lookAt(0, y, 0);
      camera.updateProjectionMatrix();
    },
    setStage(v: number) {
      const edge = (t: number) => -0.05 + THREE.MathUtils.clamp(t, 0, 1) * (HEIGHT + 1.6);
      const [a, b, c] = [edge(v), edge(v - 1), edge(v - 2)];
      cut.wire.constant = a;
      cut.clay.constant = b;
      cut.notClay.constant = -b;
      cut.mat.constant = c;
      cut.notMat.constant = -c;
      layers.wire.forEach((o) => (o.visible = v < 2));
      layers.clay.forEach((o) => (o.visible = v > 1 && v < 3));
      layers.mat.forEach((o) => (o.visible = v > 2));
    },
    /** Puts it at `x` with the package on its head, to be dropped at `at`. */
    load(x: number, at: number) {
      Object.assign(pose, { x, yaw: -Math.PI / 2, lean: 0, nod: 0, look: 0, slide: 0, idle: 0 });
      lastX = x;
      drop = at;
      boxState = "carried";
    },
    /** Takes the package away, for pages without a place to leave it. */
    unload() {
      boxState = "hidden";
    },
    /** Photographs the delivered package into a canvas on the page, so it scrolls with the page. */
    paintPackage(target: HTMLCanvasElement) {
      const x = pose.x;
      const ratio = renderer.getPixelRatio();
      const w = target.clientWidth;
      const h = target.clientHeight;
      target.width = w * ratio;
      target.height = h * ratio;
      boxState = "hidden";
      pose.x = STOP; // the same view of the package as when it is let go
      box.position.set(0, BOX.h / 2, 0);
      box.rotation.set(0, 0.35, 0);
      box.visible = true;
      root.visible = false;
      render();
      const left = canvas.clientWidth / 2 - STOP / unit - w / 2;
      const top = canvas.clientHeight - h;
      target.getContext("2d")!.drawImage(canvas, left * ratio, top * ratio, w * ratio, h * ratio, 0, 0, target.width, target.height);
      pose.x = x;
      box.visible = false;
      root.visible = true;
    },
    /** Rolls to the package spot, tips it off and drives to `corner`. */
    deliver(corner: number, onLanded: () => void) {
      const fall = { t: 0 };
      const from = new THREE.Vector3();
      const tl = gsap.timeline();
      tl.to(pose, { x: drop + STOP, duration: 2.3, ease: "power2.out" })
        .fromTo(pose, { lean: 0.1 }, { lean: -0.06, duration: 1.5, ease: "power1.inOut" }, 0)
        .to(pose, { lean: 0.1, duration: 0.35, ease: "power2.out" }, 1.8)
        .to(pose, { lean: 0, duration: 0.5, ease: "back.out(2)" }, 2.15)
        // tips its head and the package slides off the front
        .to(pose, { nod: 0.5, duration: 0.5, ease: "power2.inOut" }, 2.6)
        .to(pose, { slide: 1, duration: 0.4, ease: "power2.in" }, 2.85)
        .call(() => {
          boxState = "dropped";
          from.copy(box.position);
          fall.t = 0;
        })
        .to(fall, {
          t: 1,
          duration: 0.42,
          ease: "none",
          onUpdate: () => {
            const t = fall.t;
            box.position.set(
              THREE.MathUtils.lerp(from.x, drop, t),
              THREE.MathUtils.lerp(from.y, BOX.h / 2, t * t),
              THREE.MathUtils.lerp(from.z, 0, t),
            );
            box.rotation.set(0, THREE.MathUtils.lerp(0, 0.35, t), (1 - t) * 0.5);
          },
        })
        .to(box.position, { y: BOX.h / 2 + 0.28, duration: 0.13, ease: "power2.out", yoyo: true, repeat: 1 })
        .to(pose, { nod: 0.22, duration: 0.5, ease: "power2.out" }, "<") // checks it landed
        .call(onLanded)
        .to(pose, { look: 0.5, nod: 0, duration: 0.5, ease: "power2.inOut" }, "+=0.35")
        .to(pose, { look: 0, duration: 0.4, ease: "power2.inOut" }, "+=0.45")
        .to(pose, { x: corner, duration: 1.9, ease: "power2.inOut" }, "<0.1") // backs away to its corner
        .to(pose, { lean: 0.07, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, "<0.2")
        .to(pose, { yaw: -0.6, duration: 0.8, ease: "power2.inOut" }, ">-0.1")
        .to(pose, { idle: 1, duration: 1.2 }, "<");
      return tl;
    },
    /** Applies the pose. Times in seconds; `aim` is the direction to the pointer in radians, seen from the head. */
    update(time: number, dt: number, aim: { yaw: number; pitch: number } | null) {
      const i = pose.idle;
      root.position.x = pose.x;
      root.rotation.y = pose.yaw;
      wheel.rotation.x += ((pose.x - lastX) * Math.sin(pose.yaw)) / AXLE; // rolls exactly as far as it travels
      lastX = pose.x;
      upper.rotation.x = pose.lean + i * Math.sin(time * 1.1) * 0.012;
      upper.rotation.z = i * Math.sin(time * 0.7) * 0.01;
      const ease = 1 - Math.exp(-dt * 9);
      const y = aim ? THREE.MathUtils.clamp(aim.yaw - pose.yaw, -1.4, 1.4) : Math.sin(time * 0.35) * 0.3;
      const x = aim ? THREE.MathUtils.clamp(aim.pitch, -0.6, 0.35) : Math.sin(time * 0.9) * 0.02;
      turn.y += (y - turn.y) * ease;
      turn.x += (x - turn.x) * ease;
      head.rotation.y = pose.look + i * turn.y;
      head.rotation.x = pose.nod + i * turn.x;
      skin.emissiveIntensity = 1 + i * 0.5 * Math.sin(time * 1.6);
      box.visible = boxState !== "hidden";
      if (boxState === "carried") {
        root.updateMatrixWorld(true);
        offset.set(0.45, HEAD_TOP + BOX.h / 2 - 0.04, -0.05 + pose.slide * 1.5);
        box.position.copy(head.localToWorld(offset));
        box.quaternion.setFromRotationMatrix(head.matrixWorld).multiply(faceOut);
      }
      render();
    },
    dispose() {
      trash.forEach((t) => t.dispose());
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
