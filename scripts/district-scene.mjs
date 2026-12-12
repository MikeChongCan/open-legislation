import * as THREE from "three";

const VIEW_WIDTH = 480;
const VIEW_HEIGHT = 260;

function normalizeRings(rings) {
  return rings
    .map((ring) => {
      const points = [];
      for (const [x, y] of ring) {
        points.push(new THREE.Vector2(x - VIEW_WIDTH / 2, VIEW_HEIGHT / 2 - y));
      }
      if (points.length > 1 && points[0].equals(points[points.length - 1]))
        points.pop();
      return points;
    })
    .filter((ring) => ring.length >= 3);
}

function containsPoint(point, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i];
    const b = ring[j];
    if (
      a.y > point.y !== b.y > point.y &&
      point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function oriented(points, clockwise) {
  const result = points.slice();
  if (THREE.ShapeUtils.isClockWise(result) !== clockwise) result.reverse();
  return result;
}

function shapesFromRings(rings) {
  const records = rings.map((points) => ({ points, depth: 0, shape: null }));
  for (const record of records) {
    record.depth = records.reduce(
      (depth, other) =>
        other !== record && containsPoint(record.points[0], other.points)
          ? depth + 1
          : depth,
      0,
    );
  }

  const outers = records.filter((record) => record.depth % 2 === 0);
  for (const outer of outers) {
    outer.shape = new THREE.Shape(oriented(outer.points, true));
  }
  for (const hole of records.filter((record) => record.depth % 2 === 1)) {
    let parent;
    for (const outer of outers) {
      if (
        outer.depth !== hole.depth - 1 ||
        !containsPoint(hole.points[0], outer.points)
      )
        continue;
      if (!parent || outer.depth > parent.depth) parent = outer;
    }
    if (parent)
      parent.shape.holes.push(new THREE.Path(oriented(hole.points, false)));
  }
  return outers.map((outer) => outer.shape);
}

function addRelief(group, rings, options) {
  const settings = {
    depth: options.depth,
    steps: 1,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: options.bevelSize,
    bevelThickness: options.bevelThickness,
    bevelOffset: 0,
  };
  for (const shape of shapesFromRings(rings)) {
    const geometry = new THREE.ExtrudeGeometry(shape, settings);
    const mesh = new THREE.Mesh(geometry, [options.top, options.side]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  const stroke = [];
  const z = options.depth + options.bevelThickness + 0.04;
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i += 1) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      stroke.push(a.x, a.y, z, b.x, b.y, z);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(stroke, 3),
  );
  const coastline = new THREE.LineSegments(geometry, options.stroke);
  coastline.renderOrder = 2;
  group.add(coastline);
}

function makeFloor() {
  const group = new THREE.Group();
  const positions = [];
  for (let x = 15; x <= 330; x += 15) {
    positions.push(x - 240, -120, -0.9, x - 240, 120, -0.9);
  }
  for (let y = 10; y <= 250; y += 15) {
    positions.push(-225, 130 - y, -0.9, 90, 130 - y, -0.9);
  }
  const gridGeometry = new THREE.BufferGeometry();
  gridGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  group.add(
    new THREE.LineSegments(
      gridGeometry,
      new THREE.LineBasicMaterial({
        color: 0x31515b,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      }),
    ),
  );

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(330, 250),
    new THREE.ShadowMaterial({
      color: 0x00080d,
      opacity: 0.3,
      depthWrite: false,
    }),
  );
  shadow.position.set(-75, 0, -1);
  shadow.receiveShadow = true;
  group.add(shadow);
  return group;
}

/** Mount the decorative district relief. The caller retains its SVG fallback on failure. */
export function mountDistrict(host, geo) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => {};
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-240, 240, 130, -130, 1, 1200);
  camera.position.set(0, -330, 540);
  camera.lookAt(0, 0, 2);

  scene.add(new THREE.HemisphereLight(0xb9e4e5, 0x061019, 1.45));
  const key = new THREE.DirectionalLight(0xffe5bd, 3.4);
  key.position.set(-150, -90, 230);
  key.target.position.set(-75, 0, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -220,
    right: 220,
    top: 170,
    bottom: -170,
    near: 20,
    far: 520,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.18;
  key.shadow.radius = 3;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0x75b9cf, 1.8);
  fill.position.set(120, 100, 150);
  scene.add(fill);

  scene.add(makeFloor());
  const relief = new THREE.Group();
  scene.add(relief);

  const stateTop = new THREE.MeshStandardMaterial({
    color: 0x123d47,
    metalness: 0.36,
    roughness: 0.43,
  });
  const stateSide = new THREE.MeshStandardMaterial({
    color: 0x071d29,
    metalness: 0.3,
    roughness: 0.5,
  });
  const goldTop = new THREE.MeshStandardMaterial({
    color: 0xffc552,
    emissive: 0xa86411,
    emissiveIntensity: 0.5,
    metalness: 0.52,
    roughness: 0.27,
  });
  const goldSide = new THREE.MeshStandardMaterial({
    color: 0xa86116,
    emissive: 0x4b2505,
    emissiveIntensity: 0.3,
    metalness: 0.45,
    roughness: 0.34,
  });
  const stateStroke = new THREE.LineBasicMaterial({
    color: 0x6bb5ba,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    toneMapped: false,
  });
  const goldStroke = new THREE.LineBasicMaterial({
    color: 0xffe2a0,
    transparent: true,
    opacity: 0.98,
    depthWrite: false,
    toneMapped: false,
  });

  const stateRings = normalizeRings(geo.state);
  const districtRings = normalizeRings(
    geo.district.length ? geo.district : geo.state,
  );
  const state = new THREE.Group();
  addRelief(state, stateRings, {
    depth: 5,
    bevelSize: 0.55,
    bevelThickness: 0.65,
    top: stateTop,
    side: stateSide,
    stroke: stateStroke,
  });
  relief.add(state);

  const district = new THREE.Group();
  district.position.z = 6;
  addRelief(district, districtRings, {
    depth: 3.2,
    bevelSize: 0.45,
    bevelThickness: 0.5,
    top: goldTop,
    side: goldSide,
    stroke: goldStroke,
  });
  relief.add(district);

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = motion.matches;
  let disposed = false;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function render() {
    if (!disposed) renderer.render(scene, camera);
  }

  function tick() {
    frame = 0;
    if (disposed || reduced) return;
    currentX =
      Math.abs(targetX - currentX) < 0.00005
        ? targetX
        : currentX + (targetX - currentX) * 0.18;
    currentY =
      Math.abs(targetY - currentY) < 0.00005
        ? targetY
        : currentY + (targetY - currentY) * 0.18;
    relief.rotation.set(currentX, currentY, 0);
    render();
    if (currentX !== targetX || currentY !== targetY)
      frame = requestAnimationFrame(tick);
  }

  function scheduleTilt() {
    if (!frame && !disposed && !reduced) frame = requestAnimationFrame(tick);
  }

  function onPointerMove(event) {
    if (reduced) return;
    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = ((event.clientX - bounds.left) / bounds.width) * VIEW_WIDTH;
    const y = ((event.clientY - bounds.top) / bounds.height) * VIEW_HEIGHT;
    targetX = THREE.MathUtils.clamp((y - 130) / 130, -1, 1) * 0.035;
    targetY = THREE.MathUtils.clamp((x - 165) / 165, -1, 1) * 0.06;
    scheduleTilt();
  }

  function resetTilt() {
    targetX = 0;
    targetY = 0;
    scheduleTilt();
  }

  function onMotionChange() {
    reduced = motion.matches;
    if (!reduced) return;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    targetX = targetY = currentX = currentY = 0;
    relief.rotation.set(0, 0, 0);
    render();
  }

  function resize() {
    const width = host.clientWidth || VIEW_WIDTH;
    const height = host.clientHeight || VIEW_HEIGHT;
    const scale = Math.min(width / VIEW_WIDTH, height / VIEW_HEIGHT);
    camera.left = -width / (2 * scale);
    camera.right = width / (2 * scale);
    camera.top = height / (2 * scale);
    camera.bottom = -height / (2 * scale);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    render();
  }

  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerleave", resetTilt);
  host.addEventListener("pointercancel", resetTilt);
  motion.addEventListener("change", onMotionChange);
  const observer =
    typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(host);
  else window.addEventListener("resize", resize);
  resize();

  return () => {
    if (disposed) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    observer?.disconnect();
    if (!observer) window.removeEventListener("resize", resize);
    motion.removeEventListener("change", onMotionChange);
    host.removeEventListener("pointermove", onPointerMove);
    host.removeEventListener("pointerleave", resetTilt);
    host.removeEventListener("pointercancel", resetTilt);
    const geometries = new Set();
    const materials = new Set();
    scene.traverse((object) => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material) {
        for (const material of Array.isArray(object.material)
          ? object.material
          : [object.material]) {
          materials.add(material);
        }
      }
    });
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    key.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
