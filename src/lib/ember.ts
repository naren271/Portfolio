import * as THREE from "three";

// Red smoke that follows the pointer. Each frame carries the last one along a slow swirl and lets it cool.
const vertexShader = "varying vec2 p; void main() { p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const simulate = `
varying vec2 p; uniform sampler2D last; uniform vec2 at; uniform vec2 push; uniform float aspect, time, dt, heat;
float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float field(vec2 q) { return noise(q + time * 0.18) + 0.5 * noise(q * 2.3 - time * 0.3) + 0.25 * noise(q * 5.1 + time * 0.4); }
void main() {
  vec2 q = p * vec2(aspect, 1.0) * 4.0;
  float e = 0.06;
  vec2 swirl = vec2(field(q + vec2(0, e)) - field(q - vec2(0, e)), field(q - vec2(e, 0)) - field(q + vec2(e, 0))) / (2.0 * e);
  float d = length((p - at) * vec2(aspect, 1.0)) * max(1.0, 1.0 / aspect); // smaller on a phone
  vec2 flow = swirl * 0.1 + vec2(0.0, 0.03) + push * exp(-d * d * 30.0);
  float smoke = texture2D(last, p - flow * dt).r * exp(-dt * 0.8);
  smoke += exp(-d * d * 110.0) * heat * dt * (0.5 + field(q * 2.0));
  gl_FragColor = vec4(min(smoke, 1.6), 0.0, 0.0, 1.0);
}`;
const show = `
varying vec2 p; uniform sampler2D last;
void main() {
  float s = smoothstep(0.02, 1.1, texture2D(last, p).r);
  vec3 c = mix(vec3(0.42, 0.05, 0.03), vec3(1.0, 0.3, 0.16), s);
  gl_FragColor = vec4(c * s, s);
}`;

export function createEmber(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true });
  const target = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
  let [from, to] = [target(), target()];
  const at = new THREE.Vector2(0.5, 0.55);
  const push = new THREE.Vector2();
  const sim = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: simulate,
    uniforms: {
      last: { value: null }, at: { value: at }, push: { value: push }, aspect: { value: 1 },
      time: { value: 0 }, dt: { value: 0 }, heat: { value: 0 },
    },
  });
  const view = new THREE.ShaderMaterial({
    vertexShader, fragmentShader: show, transparent: true, premultipliedAlpha: true, uniforms: { last: { value: null } },
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), sim as THREE.ShaderMaterial);
  quad.frustumCulled = false;
  const scene = new THREE.Scene().add(quad);
  const camera = new THREE.Camera();

  return {
    resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(Math.round(w / 2), Math.round(h / 2), false); // smoke is soft: half size is enough
      from.setSize(Math.round((320 * w) / h), 320);
      to.setSize(Math.round((320 * w) / h), 320);
      sim.uniforms.aspect.value = w / h;
    },
    /** `x` and `y` from 0 to 1, measured from the bottom left. */
    draw(time: number, dt: number, x: number, y: number) {
      const step = Math.min(dt, 0.05) || 0.016;
      push.set(x - at.x, y - at.y).divideScalar(step).multiplyScalar(0.35).clampLength(0, 0.9);
      sim.uniforms.heat.value = 1.5 + Math.min(push.length() * 8, 5);
      at.set(x, y);
      sim.uniforms.time.value = time;
      sim.uniforms.dt.value = step;
      sim.uniforms.last.value = from.texture;
      quad.material = sim;
      renderer.setRenderTarget(to);
      renderer.render(scene, camera);
      [from, to] = [to, from];
      view.uniforms.last.value = from.texture;
      quad.material = view;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    },
    dispose() {
      for (const item of [from, to, sim, view, quad.geometry, renderer]) item.dispose();
    },
  };
}
