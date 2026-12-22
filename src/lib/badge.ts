import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";

// The logos as vector outlines, so they become solid shapes and stay sharp at any size.
// [colour, outline, how far it stands out of the face]. Unreal is the U alone: its wordmark is unreadable at badge size.
type Mark = [color: string, d: string, lift?: number];
const MARKS = {
  unreal: { size: 0.66, body: "#090c18", marks: [["#f6f8ff", "M162.83,172.88c1.54-0.41,3.14-0.6,4.73-0.54c8.87,0.31,15.81,7.75,15.5,16.62v97.6c0,9.94-6.38,12.1-12.27,11.99 c-4-0.28-7.95-1.02-11.78-2.21c24.68,33.4,63.55,53.34,105.08,53.9l35.98-36.19l21.32,23.98c53.12-25.1,69.79-71.45,73.54-89.51 c-19.43,19.99-40.92,40.11-55.43,26.17c0,0-0.79-74.5-0.79-105.05c0-41.04,39-71.69,39-71.69c-21.43,3.81-47.16,11.41-74.42,38.19 c-2.47,2.45-4.81,5.02-7.01,7.72c-11.73-8.94-26.89-6.28-26.89-6.28c8.19,4.48,16.38,17.6,16.38,28.46v106.73 c0,0-17.87,15.72-31.65,15.72c-6.31,0.06-12.25-2.94-15.95-8.05c-1.08-1.43-1.98-2.99-2.66-4.65V144 c-4.08,3.36-17.83,6.05-17.83-16.72c0-14.2,10.23-31.13,28.42-41.49c-18.41,2.85-42.65,10.13-67.46,31.15 c-29.41,25.41-46.16,62.48-45.78,101.35C132.85,218.28,146.18,176.69,162.83,172.88z"]] },
  painter: { size: 0.64, body: "#16340a", marks: [["#a6f23c", "M23.4375 16.9883C31.8037 16.9883 36.5152 20.9072 36.5152 27.4681C36.5152 35.1298 30.1304 38.2121 24.1419 38.2121H20.0909V46.4903H11.9009V16.9883H23.4375ZM20.0909 23.9895V31.2109H23.7016C26.2115 31.2109 27.9727 30.1981 27.9727 27.6442C27.9727 25.3105 26.4757 23.9895 23.8778 23.9895H20.0909Z M48.6641 23.7253H52.8913V29.8459H48.6641V37.6837C48.6641 39.7974 49.5448 40.5899 51.0419 40.5899C51.5263 40.5899 52.2307 40.5018 52.8913 40.2817L52.9353 46.3583C51.9666 46.7105 50.9098 46.9306 48.9284 46.9306C43.9086 46.9306 40.9583 44.5529 40.9583 38.9167V29.8459H37.6559V23.7253H40.9583V17.9569H48.6641V23.7253Z"]] },
  blender: { size: 0.74, body: "#0c1022", marks: [["#ffffff", "M10.4 13.3a5.25 4.95 0 1 0 10.5 0a5.25 4.95 0 1 0 -10.5 0z", 0.4], ["#f5790f", "M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"], ["#1f6fd6", "M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152", 0.8]] },
  unity: { size: 0.6, body: "#0d1430", marks: [["#ffffff", "M485.1,111.5v223.4l-76.4-44.7v-79.8c0-4.2-5-7.3-8.4-4.6l-100.4,58.4c-3.4,1.9-5.7,5.7-5.7,9.9v117.6 c0,4.2,5,7.3,8.4,5l68.3-40.1l76,43.9L256,512L65.1,400.9l76-44.3l68.3,40.1c3.4,2.3,8.4-0.8,8.4-5V274.1c0-4.2-2.3-8-5.7-9.9 l-100-58.8c-3.8-2.3-8.8,0.8-8.8,5v79.8l-76.4,44.7c0,0,0-223.4,0-223.4L217.8,0v88.6l-68.7,40.1c-3.8,2.3-3.8,7.6,0,9.9 l101.2,59.2c3.4,1.9,8,1.9,11.5,0l101.2-59.2c3.8-2.3,3.8-7.6,0-9.9l-68.7-40.1V0C294.2,0,485.1,111.5,485.1,111.5z"]] },
} satisfies Record<string, { size: number; body: string; marks: Mark[] }>;

export type BadgeName = keyof typeof MARKS;

/** A software badge, 1 unit wide and about 0.32 thick, facing +Z: a rounded block, satin edge, raised logo.
 *  `rim` lights the edge from inside, for dark surroundings. */
export function createBadge(name: BadgeName, trash: { dispose(): void }[], rim?: string) {
  const { size, body, marks } = MARKS[name];
  const badge = new THREE.Group();

  const h = 0.45, r = 0.21; // the bevel adds 0.05 all round
  const outline = new THREE.Shape();
  outline.moveTo(-h + r, -h).lineTo(h - r, -h);
  outline.bezierCurveTo(h - r * 0.4, -h, h, -h + r * 0.4, h, -h + r).lineTo(h, h - r);
  outline.bezierCurveTo(h, h - r * 0.4, h - r * 0.4, h, h - r, h).lineTo(-h + r, h);
  outline.bezierCurveTo(-h + r * 0.4, h, -h, h - r * 0.4, -h, h - r).lineTo(-h, -h + r);
  outline.bezierCurveTo(-h, -h + r * 0.4, -h + r * 0.4, -h, -h + r, -h);
  const block = new THREE.ExtrudeGeometry(outline, { depth: 0.22, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 8, curveSegments: 20 });
  block.translate(0, 0, -0.11);
  // Little reflection and some light of its own: the blue studio light would turn a dark green face navy
  const face = new THREE.MeshPhysicalMaterial({ color: body, roughness: 0.5, envMapIntensity: 0.15, specularIntensity: 0.25, emissive: body, emissiveIntensity: 0.6 });
  const edge = new THREE.MeshPhysicalMaterial({ color: "#98a3c6", metalness: 0.85, roughness: 0.34 });
  if (rim) edge.emissive.set(rim).multiplyScalar(0.55);
  badge.add(new THREE.Mesh(block, [face, edge]));
  trash.push(block, face, edge);

  // The logo, in its own units with y down: centred and scaled as one group
  const logo = new THREE.Group();
  const box = new THREE.Box3();
  for (const [color, d, lift = 1] of marks as Mark[]) {
    const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
    const shapes = paths.flatMap((p) => SVGLoader.createShapes(p));
    const flat = new THREE.ShapeGeometry(shapes);
    flat.computeBoundingBox();
    box.union(flat.boundingBox!);
    flat.dispose();
    logo.userData[color] = { shapes, lift };
  }
  const span = box.getSize(new THREE.Vector3());
  const mid = box.getCenter(new THREE.Vector3());
  const k = size / Math.max(span.x, span.y);
  for (const [color, { shapes, lift }] of Object.entries(logo.userData) as [string, { shapes: THREE.Shape[]; lift: number }][]) {
    const bevel = 0.008 / k;
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: (0.035 * lift) / k, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelOffset: -bevel * 0.6, bevelSegments: 3, curveSegments: 24 });
    geo.translate(-mid.x, -mid.y, 0);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: color, emissiveIntensity: 0.28 }); // keeps the brand colour true in shade
    logo.add(new THREE.Mesh(geo, mat));
    trash.push(geo, mat);
  }
  logo.scale.set(k, -k, k);
  logo.position.z = 0.155;
  badge.add(logo);
  return badge;
}
