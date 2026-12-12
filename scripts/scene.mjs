import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
const host = document.querySelector("#building");
const renderer = new T.WebGLRenderer({
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-132, 132, 103, -103, 0.1, 1500);
const { scene: model } = await new GLTFLoader().loadAsync("assets/capitol.glb");
model.traverse((o) => {
  if (!o.isMesh) return;
  o.receiveShadow = o.castShadow = true;
  const m = o.material;
  m.metalness = 0.04;
  m.roughness = 0.92;
  const colors = {
    dark: 0x263143,
    stone: 0xffebc9,
    dome: 0xfff5df,
    roof: 0x697488,
    stoneShade: 0xc9afa0,
    steps: 0xac9b8b,
    rustic: 0xa59585,
    domeShade: 0xdcc59e,
    bronze: 0xbba477,
  };
  if (colors[m.name]) m.color.set(colors[m.name]);
});
scene.add(model, new T.HemisphereLight(0xb5ccff, 0x515685, 1.15));
const key = new T.DirectionalLight(0xffe4b9, 2.35);
key.position.set(-110, 154, 135);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, {
  left: -155,
  right: 155,
  top: 155,
  bottom: -155,
  near: 1,
  far: 520,
});
key.shadow.normalBias = 0.12;
key.shadow.bias = -0.00013;
scene.add(key);
const rim = new T.DirectionalLight(0xffd494, 1.45);
rim.position.set(36, 46, -90);
scene.add(rim);
const base = new T.Mesh(
  new T.CylinderGeometry(121, 123, 2.8, 128),
  new T.MeshStandardMaterial({ color: 0x25344b, roughness: 0.9 }),
);
base.position.y = -1.75;
base.receiveShadow = true;
scene.add(base);
for (let [r, s] of [
  [121, 0.45],
  [117, 0.12],
  [126, 0.19],
  [131, 0.11],
]) {
  const ring = new T.Mesh(
    new T.TorusGeometry(r, s, 8, 200),
    new T.MeshBasicMaterial({ color: 0xc5a96d }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.3;
  scene.add(ring);
}
let angle = 0.34;
function draw() {
  camera.position.set(400 * Math.sin(angle), 188, 400 * Math.cos(angle));
  camera.lookAt(0, 23, 0);
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.render(scene, camera);
}
host.append(renderer.domElement);
draw();
host.classList.add("ready");
let origin;
host.onpointerdown = (e) => {
  origin = [e.clientX, angle];
  host.setPointerCapture(e.pointerId);
};
host.onpointermove = (e) => {
  if (origin) {
    angle = origin[1] - (e.clientX - origin[0]) * 0.01;
    draw();
  }
};
host.onlostpointercapture = () => (origin = null);
host.onkeydown = (e) => {
  if (["ArrowRight", "ArrowLeft", "Home"].includes(e.key)) {
    e.preventDefault();
    angle =
      e.key === "Home" ? 0.34 : angle + (e.key === "ArrowLeft" ? -0.2 : 0.2);
    draw();
  }
};
host.ondblclick = () => {
  angle = 0.34;
  draw();
};
new ResizeObserver(draw).observe(host);
export { mountDistrict } from "./district-scene.mjs";
