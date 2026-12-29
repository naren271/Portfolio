import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

// Naren's character: one rigged model, a set of poses, and a head that follows the pointer.
// Character space: +X is his left, +Y up, +Z the way he faces. He is scaled to be 1 unit tall, feet at 0.

type V3 = [number, number, number];
// The stairs, measured from his hips: the tread he sits on, the floor, and the stair behind him
export const SEAT = -0.05;
export const FLOOR = -0.266;
export const STEP = { front: 0.1, riser: -0.2, rise: 0.17 };
// `at`: where the wrist goes, instead of arm and fore; `pole`: the side the elbow points to
type Limb = { arm?: V3; fore?: V3; hand?: V3; at?: V3; pole?: V3; leg?: V3; shin?: V3; foot?: V3; step?: [number, number]; knee?: V3 }; // `step`: where the foot stands on the floor (x, z), instead of leg and shin; `knee`: the side it points to
export type Pose = {
  spine?: V3; // bend, turn and tilt of the upper body, in radians
  hips?: V3; // moves the hips, in body heights
  tilt?: V3; // turns the hips
  head?: V3; // the head's own attitude, before it follows the pointer
  L: Limb; // directions the limbs point in: his left side
  R: Limb; // his right side
  curl?: [number, number]; // closes the fingers of the left and right hand, 0 to 1
  shadow?: boolean; // he stands: the lower foot touches 0
  stretch?: number; // longer legs, as the wide lens of the hero picture draws them
};

const DOWN: Limb = { leg: [0.05, -1, 0.02], shin: [0.01, -1, -0.03] }; // no foot: the sole lies flat on the floor
const mirror = (l: Limb): Limb => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, [-v[0], v[1], v[2]]])) as Limb;
const DOWN_R = mirror(DOWN);

export const POSES = {
  // Hero: at ease, an elbow on the raised knee, the hand at his jaw, the other hand on his thigh
  front: {
    hips: [0, -0.47, 0], tilt: [0.06, 0, -0.05], spine: [0.5, 0.04, -0.2], head: [-0.44, 0, -0.1], curl: [0.8, 0.12],
    L: { at: [0.118, 0.226, 0.178], pole: [0.2, -1, 0.5], hand: [-0.36, 0.92, -0.05], step: [0.12, 0.2], knee: [0.4, 1, 0.5] },
    R: { at: [-0.125, 0.062, 0.165], pole: [-1, 0.25, -0.4], hand: [0.18, -0.55, 0.8], step: [-0.13, 0.27], knee: [-0.35, 1, 0.3] },
  },
  // Experience: sits on the lower stair, leans back with an elbow on the upper one, the other arm over his knee
  recline: {
    hips: [0, -0.47, 0.02], tilt: [-0.34, 0, -0.06], spine: [0.02, 0.12, 0.05], head: [0.2, 0, 0.08], curl: [0.35, 0.3], stretch: 1.12,
    L: { at: [0.235, 0.13, -0.13], pole: [0.5, -0.2, -1], hand: [-0.1, -1, 0.35], step: [0.07, 0.3], knee: [0.1, 1, 0.3] },
    R: { at: [-0.075, 0.115, 0.2], pole: [-1, 0.35, 0], hand: [0.25, -0.9, 0.35], step: [-0.12, 0.4], knee: [-0.3, 1, 0.3] },
  },
  // About: on the edge of the stair, seen from the floor, both hands at the collar
  sit: {
    hips: [0, -0.48, 0], tilt: [-0.22, 0, 0], spine: [0.12, 0, 0], head: [-0.16, 0, 0.1], curl: [1, 1],
    L: { at: [0.05, 0.19, 0.115], pole: [0.75, -1, 0.1], hand: [-0.5, 0.75, 0.1], step: [0.2, 0.24], knee: [0.55, 1, 0.3] },
    R: { at: [-0.05, 0.185, 0.115], pole: [-0.75, -1, 0.1], hand: [0.5, 0.75, 0.1], step: [-0.12, 0.33], knee: [-0.6, 1, 0.3] },
  },
  // Impact: stands and thinks, a hand at his chin, the other arm across
  think: {
    spine: [0.06, 0, 0], head: [0.04, 0, 0], curl: [0.3, 1], shadow: true,
    L: { ...DOWN, at: [-0.05, 0.6, 0.12], pole: [0.8, -1, 0.1], hand: [-1, 0.1, 0.1] },
    R: { ...DOWN_R, at: [-0.03, 0.728, 0.088], pole: [-0.5, -1, 0.2], hand: [0.25, 1, -0.05] },
  },
  // Brands, Tools: simply there
  stand: {
    spine: [0, 0, 0], head: [0, 0, 0], shadow: true,
    L: { ...DOWN, arm: [0.24, -0.96, 0.04], fore: [0.04, -0.98, 0.2] },
    R: { ...DOWN_R, arm: [-0.24, -0.96, 0.04], fore: [-0.04, -0.98, 0.2] },
  },
  // Portfolio: presents the work with an open arm
  present: {
    spine: [0, -0.08, -0.05], head: [0, 0, 0.05], shadow: true,
    L: { ...DOWN, arm: [0.3, -0.95, 0.05], fore: [0.12, -0.98, 0.2] },
    R: { ...DOWN_R, leg: [-0.1, -1, 0.1], shin: [0, -1, -0.06], arm: [-0.86, -0.36, 0.36], fore: [-0.86, 0.12, 0.42], hand: [-0.95, 0.02, 0.2] },
  },
  // Services: explains, both hands open in front of him
  explain: {
    spine: [0.05, 0.05, 0], head: [0, 0, -0.03], shadow: true,
    L: { ...DOWN, arm: [0.34, -0.88, 0.32], fore: [0.42, 0.18, 0.9], hand: [0.4, 0.15, 0.9] },
    R: { ...DOWN_R, leg: [-0.08, -1, 0.12], shin: [0, -1, -0.08], arm: [-0.34, -0.88, 0.3], fore: [-0.3, 0.42, 0.85], hand: [-0.25, 0.4, 0.85] },
  },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;

export const loadFigure = (url: string, lightUrl: string) =>
  Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url),
    new THREE.TextureLoader().loadAsync(lightUrl).catch(() => null),
  ]);

const Y = new THREE.Vector3(0, 1, 0);

/** The rigged model, scaled and ready: poses, blends between them, and the turn towards the pointer. */
export function createFigure(gltf: Awaited<ReturnType<typeof loadFigure>>[0]) {
  const body = new THREE.Group(); // turned by the pose's yaw
  const model = gltf.scene;
  body.add(model);
  model.updateMatrixWorld(true);

  // 1 unit tall, standing on 0, centred
  const box = new THREE.Box3().setFromObject(model, true);
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const s = 1 / size.y;
  model.scale.multiplyScalar(s);
  model.position.set(-centre.x * s, -box.min.y * s, -centre.z * s);
  model.updateMatrixWorld(true);

  const bones: THREE.Bone[] = [];
  model.traverse((o) => {
    if ((o as THREE.Bone).isBone) bones.push(o as THREE.Bone);
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.frustumCulled = false;
      const m = mesh.material as THREE.MeshStandardMaterial;
      m.metalness = 0;
      m.metalnessMap = null;
      if (m.map) m.map.anisotropy = 16;
    }
  });
  const find = (name: string) => bones.find((b) => b.name.toLowerCase().replace(/^.*:/, "") === name.toLowerCase());
  const rest = new Map(bones.map((b) => [b, { q: b.quaternion.clone(), p: b.position.clone() }]));
  const hips = find("Hips")!;
  const spine = ["Spine02", "Spine01", "Spine"].map(find).filter(Boolean) as THREE.Bone[];
  const neck = find("neck")!;
  const head = find("Head")!;
  const tip = (b: THREE.Bone) => b.children.find((c) => (c as THREE.Bone).isBone) as THREE.Bone | undefined;

  const a = new THREE.Vector3();
  const b3 = new THREE.Vector3();
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();
  const euler = new THREE.Euler();
  /** Turns a bone by `q`, given in world space, about its own joint. */
  const turnWorld = (bone: THREE.Object3D, q: THREE.Quaternion) => {
    bone.parent!.getWorldQuaternion(qb);
    bone.quaternion.premultiply(qb.clone().invert().multiply(q).multiply(qb));
    bone.updateMatrixWorld(true);
  };
  /** Swings a bone until it points along `dir`; the direction turns with `frame`. */
  const point = (bone: THREE.Bone | undefined, dir: V3 | undefined, frame: THREE.Quaternion, restDir?: THREE.Vector3) => {
    if (!bone || !dir) return;
    const child = tip(bone);
    bone.getWorldPosition(a);
    const now = child ? child.getWorldPosition(b3).sub(a).normalize() : restDir!.clone().applyQuaternion(bone.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const want = new THREE.Vector3(...dir).normalize().applyQuaternion(frame);
    turnWorld(bone, qa.setFromUnitVectors(now, want).clone());
  };
  // Hands have no child bone: they rest along the forearm
  const handRest = new Map<THREE.Bone, THREE.Vector3>();
  for (const side of ["Left", "Right"]) {
    const hand = find(`${side}Hand`);
    const fore = find(`${side}ForeArm`);
    if (!hand || !fore) continue;
    const along = hand.getWorldPosition(new THREE.Vector3()).sub(fore.getWorldPosition(new THREE.Vector3())).normalize();
    handRest.set(hand, along.applyQuaternion(hand.getWorldQuaternion(new THREE.Quaternion()).invert()));
  }

  const footRest = new Map(["LeftFoot", "RightFoot"].map((n) => [find(n)!, find(n)!.getWorldQuaternion(new THREE.Quaternion())]));

  const ankle = find("LeftFoot")!.getWorldPosition(new THREE.Vector3()).y; // how high it is when the sole lies on the floor
  /** Two bones to a point: the elbow or knee lies on the pole's side. */
  const reachFor = (names: [string, string, string], target: V3, pole: V3) => {
    const [upper, fore, end] = names.map((n) => find(n)!);
    const from = upper.getWorldPosition(new THREE.Vector3());
    const joint = fore.getWorldPosition(new THREE.Vector3());
    const l1 = from.distanceTo(joint);
    const l2 = joint.distanceTo(end.getWorldPosition(b3));
    const to = new THREE.Vector3(...target).sub(from);
    const reach = Math.min(to.length(), (l1 + l2) * 0.995);
    to.normalize();
    const along = (l1 * l1 - l2 * l2 + reach * reach) / (2 * reach);
    const out = new THREE.Vector3(...pole);
    out.addScaledVector(to, -out.dot(to)).normalize();
    const bend = to.clone().multiplyScalar(along).addScaledVector(out, Math.sqrt(Math.max(0, l1 * l1 - along * along)));
    const flat = new THREE.Quaternion();
    point(upper, bend.toArray(), flat);
    point(fore, to.clone().multiplyScalar(reach).sub(bend).toArray(), flat);
  };

  type Frame = { q: Map<THREE.Bone, THREE.Quaternion>; p: Map<THREE.Bone, THREE.Vector3> };
  const reset = () => rest.forEach((r, b) => (b.quaternion.copy(r.q), b.position.copy(r.p)));
  const solve = (pose: Pose): Frame => {
    reset();
    model.updateMatrixWorld(true);
    if (pose.hips) {
      hips.getWorldPosition(a).add(b3.set(...pose.hips));
      hips.position.copy(hips.parent!.worldToLocal(a));
    }
    if (pose.stretch) for (const n of ["LeftLeg", "LeftFoot", "RightLeg", "RightFoot"]) find(n)!.position.multiplyScalar(pose.stretch);
    hips.updateMatrixWorld(true);
    const low = new THREE.Quaternion().setFromEuler(euler.set(...(pose.tilt ?? ([0, 0, 0] as V3)), "YXZ"));
    turnWorld(hips, low);
    const part = new THREE.Quaternion();
    const [bx, by, bz] = pose.spine ?? [0, 0, 0];
    spine.forEach((bone) => turnWorld(bone, part.setFromEuler(euler.set(bx / spine.length, by / spine.length, bz / spine.length, "YXZ")).clone()));
    const chest = low.clone().multiply(new THREE.Quaternion().setFromEuler(euler.set(bx, by, bz, "YXZ")));
    for (const [side, limb] of [["Left", pose.L], ["Right", pose.R]] as [string, Limb][]) {
      if (limb.at) reachFor([`${side}Arm`, `${side}ForeArm`, `${side}Hand`], limb.at, limb.pole!);
      else {
        point(find(`${side}Arm`), limb.arm, chest);
        point(find(`${side}ForeArm`), limb.fore, chest);
      }
      const hand = find(`${side}Hand`);
      if (hand) point(hand, limb.hand ?? limb.fore, limb.at ? new THREE.Quaternion() : chest, handRest.get(hand));
      const flat = new THREE.Quaternion();
      if (limb.step) reachFor([`${side}UpLeg`, `${side}Leg`, `${side}Foot`], [limb.step[0], FLOOR + ankle, limb.step[1]], limb.knee!);
      else {
        point(find(`${side}UpLeg`), limb.leg, flat);
        point(find(`${side}Leg`), limb.shin, flat);
      }
      const foot = find(`${side}Foot`);
      if (limb.foot) point(foot, limb.foot, flat);
      else if (foot) {
        foot.parent!.getWorldQuaternion(qb);
        foot.quaternion.copy(qb.invert().multiply(footRest.get(foot)!));
        foot.updateMatrixWorld(true);
      }
    }
    turnWorld(head, part.setFromEuler(euler.set(...(pose.head ?? ([0, 0, 0] as V3)), "YXZ")).clone());
    if (pose.shadow) {
      // Standing: whichever foot is lower touches the floor
      const low = Math.min(...["Left", "Right"].map((x) => (find(`${x}ToeBase`) ?? find(`${x}Foot`))!.getWorldPosition(a).y));
      hips.getWorldPosition(a).y -= low - toe;
      hips.position.copy(hips.parent!.worldToLocal(a));
    }
    return { q: new Map(bones.map((b) => [b, b.quaternion.clone()])), p: new Map(bones.map((b) => [b, b.position.clone()])) };
  };
  const toe = Math.min(...["Left", "Right"].map((x) => (find(`${x}ToeBase`) ?? find(`${x}Foot`))!.getWorldPosition(a).y));
  const frames = Object.fromEntries(Object.entries(POSES).map(([k, p]) => [k, solve(p as Pose)])) as Record<PoseName, Frame>;
  reset();

  // The rig has no finger bones, so closing the hand is a morph: everything past the knuckles rolls in towards the palm
  const skin = [] as THREE.SkinnedMesh[];
  model.traverse((o) => (o as THREE.SkinnedMesh).isSkinnedMesh && skin.push(o as THREE.SkinnedMesh));
  for (const mesh of skin) {
    const { position, skinIndex, skinWeight } = mesh.geometry.attributes;
    const morphs: THREE.BufferAttribute[] = [];
    const bind = (bone: THREE.Bone) => {
      const at = new THREE.Vector3().setFromMatrixPosition(mesh.skeleton.boneInverses[mesh.skeleton.bones.indexOf(bone)].clone().invert());
      return at.applyMatrix4(mesh.bindMatrix.clone().invert()); // bindMatrixInverse follows the mesh, so it is no use here
    };
    const middle = bind(hips);
    for (const side of ["Left", "Right"]) {
      const shift = new Float32Array(position.count * 3);
      morphs.push(new THREE.BufferAttribute(shift, 3));
      const hand = find(`${side}Hand`)!;
      const id = mesh.skeleton.bones.indexOf(hand);
      const wrist = bind(hand);
      const axis = wrist.clone().sub(bind(find(`${side}ForeArm`)!)).normalize();
      const mine: number[] = [];
      for (let i = 0; i < position.count; i++) {
        let w = 0;
        for (let k = 0; k < 4; k++) if (skinIndex.getComponent(i, k) === id) w += skinWeight.getComponent(i, k);
        if (w > 0.5) mine.push(i);
      }
      if (!mine.length) continue;
      const v = new THREE.Vector3();
      const mean = new THREE.Vector3();
      mine.forEach((i) => mean.add(v.fromBufferAttribute(position, i)));
      mean.divideScalar(mine.length);
      axis.copy(mean).sub(wrist).normalize();
      // The palm: across the axis the hand is wide one way and thin the other
      const e1 = new THREE.Vector3(0.3, 0.5, 0.8).cross(axis).normalize();
      const e2 = axis.clone().cross(e1);
      let [xx, xy, yy, far] = [0, 0, 0, 0];
      mine.forEach((i) => {
        v.fromBufferAttribute(position, i).sub(mean);
        const [x, y] = [v.dot(e1), v.dot(e2)];
        xx += x * x; xy += x * y; yy += y * y;
        far = Math.max(far, v.dot(axis));
      });
      const angle = 0.5 * Math.atan2(2 * xy, xx - yy);
      const wide = e1.clone().multiplyScalar(Math.cos(angle)).addScaledVector(e2, Math.sin(angle));
      const palm = axis.clone().cross(wide).normalize();
      if (palm.dot(middle.clone().sub(mean)) < 0) palm.negate();
      const turn = axis.clone().cross(palm).normalize(); // rolling about it takes the fingers to the palm
      const start = mean.clone().sub(wrist).dot(axis);
      const length = start + far;
      const q = new THREE.Quaternion();
      const joint = new THREE.Vector3();
      mine.forEach((i) => {
        v.fromBufferAttribute(position, i);
        const s = v.clone().sub(wrist).dot(axis) / length;
        const was = v.clone();
        for (const [at, by] of [[0.74, 0.95], [0.5, 1.15]]) {
          const k = THREE.MathUtils.smoothstep(s, at - 0.06, at + 0.06);
          if (!k) continue;
          joint.copy(wrist).addScaledVector(axis, at * length);
          v.sub(joint).applyQuaternion(q.setFromAxisAngle(turn, by * k)).add(joint);
        }
        v.sub(was).toArray(shift, i * 3);
      });
    }
    mesh.geometry.morphAttributes.position = morphs;
    mesh.geometry.morphTargetsRelative = true;
    mesh.updateMorphTargets();
  }

  const share = (bone: THREE.Bone, yaw: number, pitch: number, facing: number) => {
    const side = new THREE.Vector3(1, 0, 0).applyAxisAngle(Y, yaw + facing);
    turnWorld(bone, new THREE.Quaternion().setFromAxisAngle(side, pitch).multiply(new THREE.Quaternion().setFromAxisAngle(Y, yaw)));
  };

  return {
    body,
    head,
    find,
    turnWorld,
    /** Takes pose `from`, or a mix on the way to `to`. */
    take(from: PoseName, to: PoseName = from, k = 0) {
      const [f, g] = [frames[from], frames[to]];
      bones.forEach((b) => {
        b.quaternion.copy(f.q.get(b)!);
        b.position.copy(f.p.get(b)!);
        if (!k) return;
        b.quaternion.slerp(g.q.get(b)!, k);
        b.position.lerp(g.p.get(b)!, k);
      });
      const [c, d] = [(POSES[from] as Pose).curl ?? [0, 0], (POSES[to] as Pose).curl ?? [0, 0]];
      skin.forEach((mesh) => [0, 1].forEach((i) => (mesh.morphTargetInfluences![i] = THREE.MathUtils.lerp(c[i], d[i], k))));
    },
    /** Chest, neck and head share a turn, so it never looks like a head on a swivel. */
    turn(yaw: number, pitch: number, facing: number, breathe = 0) {
      body.updateMatrixWorld(true);
      share(spine[spine.length - 1], yaw * 0.18, pitch * 0.18 + breathe, facing);
      share(neck, yaw * 0.32, pitch * 0.32, facing);
      share(head, yaw * 0.5, pitch * 0.5, facing);
    },
    dispose() {
      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const m = mesh.material as THREE.MeshStandardMaterial;
        for (const t of [m.map, m.normalMap, m.roughnessMap]) t?.dispose();
        m.dispose();
      });
    },
  };
}

/** The studio reflections, a soft warm key from the front left, and rose and peach from behind. */
export function addLight(renderer: THREE.WebGLRenderer, scene: THREE.Object3D, world: THREE.Scene, light: THREE.Texture | null) {
  if (light) {
    light.mapping = THREE.EquirectangularReflectionMapping;
    light.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    world.environment = pmrem.fromEquirectangular(light).texture;
    world.environmentIntensity = 0.35;
    pmrem.dispose();
    light.dispose();
  }
  const key = new THREE.DirectionalLight("#fff0e4", 2.7);
  key.position.set(-1.5, 1.8, 3.6);
  const rimR = new THREE.DirectionalLight("#ff3f3a", 5.2);
  rimR.position.set(3, 1.6, -2.4);
  const rimL = new THREE.DirectionalLight("#ff8a5c", 3);
  rimL.position.set(-3, 1.2, -2.6);
  const sky = new THREE.HemisphereLight("#ffe9e2", "#4a1418", 1.35);
  scene.add(key, rimR, rimL, sky);
  return { key, sky, rims: [rimR, rimL] };
}

/** A soft dark patch for the ground under him. */
export function createShadow(w: number, h: number) {
  const spot = document.createElement("canvas");
  spot.width = spot.height = 128;
  const ink = spot.getContext("2d")!;
  const fade = ink.createRadialGradient(64, 64, 0, 64, 64, 64);
  fade.addColorStop(0, "rgba(0,0,0,.7)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ink.fillStyle = fade;
  ink.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(spot), transparent: true, depthWrite: false, toneMapped: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  return shadow;
}
