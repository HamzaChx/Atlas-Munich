import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const materials = new Map();
const block = new T.BoxGeometry(1, 1, 1);
const trees = new T.IcosahedronGeometry(1, 1);
const cylinder = new T.CylinderGeometry(1, 1, 1, 16);
const ball = new T.SphereGeometry(1, 16, 10);
const stone = "#eddfc5";
const cream = "#fff1d2";
const dark = "#263b3d";
const wood = "#a06443";
const glass = "#52757c";
const green = "#557650";
let seed = 814398;

function random() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 4294967296;
}

function material(color) {
  if (!materials.has(color))
    materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.92 }));
  return materials.get(color);
}

function piece(parent, geometry, color, x, y, z, w = 1, h = 1, d = 1, rotation = 0) {
  const mesh = new T.Mesh(geometry, material(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(w, h, d);
  mesh.rotation.y = rotation;
  parent.add(mesh);
  return mesh;
}

function box(parent, color, x, y, z, w, h, d, rotation) {
  return piece(parent, block, color, x, y, z, w, h, d, rotation);
}

function rod(parent, color, a, b, radius) {
  const start = new T.Vector3(...a);
  const end = new T.Vector3(...b);
  const midpoint = start.clone().lerp(end, 0.5);
  const mesh = piece(parent, cylinder, color, ...midpoint, radius, start.distanceTo(end), radius);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize());
  return mesh;
}

function groupAt(parent, x = 0, y = 0, z = 0) {
  const group = new T.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function bake(group, castShadow = true) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  const buckets = new Map();
  group.traverse((mesh) => {
    if (!mesh.isMesh) return;
    if (!buckets.has(mesh.material)) buckets.set(mesh.material, []);
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geometry.applyMatrix4(inverse.clone().multiply(mesh.matrixWorld));
    buckets.get(mesh.material).push(geometry);
  });
  group.clear();
  for (const [mat, geometries] of buckets) {
    const mesh = new T.Mesh(mergeGeometries(geometries), mat);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    group.add(mesh);
    geometries.forEach((geometry) => geometry.dispose());
  }
}

function tree(g, x, z, size = 1) {
  const leaf = ["#5e8656", "#769250", "#7b9d65", "#4d785d"][Math.floor(random() * 4)];
  piece(g, cylinder, wood, x, 0.45 * size, z, 0.075 * size, 0.9 * size, 0.075 * size);
  piece(g, trees, leaf, x, 1.16 * size, z, 0.49 * size, 0.73 * size, 0.49 * size, random() * 3);
  piece(
    g,
    trees,
    "#8da76a",
    x - 0.24 * size,
    1.14 * size,
    z + 0.14 * size,
    0.32 * size,
    0.43 * size,
    0.32 * size
  );
}

function shrub(g, x, z, size = 0.32, y = 0) {
  piece(g, trees, green, x, y + size * 0.5, z, size, size * 0.64, size);
}

function windowAt(g, x, y, z, w = 0.52, h = 0.68, turn = 0, shutters) {
  const face = groupAt(g, x, y, z);
  face.rotation.y = turn;
  box(face, cream, 0, 0, 0, w + 0.105, h + 0.1, 0.07);
  box(face, glass, 0, 0, 0.04, w, h, 0.04);
  box(face, "#a9c5be", -w * 0.27, 0, 0.066, w * 0.27, h * 0.9, 0.009);
  box(face, cream, 0, 0, 0.075, 0.035, h, 0.025);
  box(face, cream, 0, 0, 0.075, w, 0.033, 0.025);
  box(face, stone, 0, -h / 2 - 0.025, 0.078, w + 0.16, 0.08, 0.14);
  if (shutters) {
    for (const side of [-1, 1]) {
      box(face, shutters, side * (w * 0.76), 0, 0.007, w * 0.4, h, 0.053);
      for (let j = -2; j <= 2; j++)
        box(face, "#516764", side * w * 0.76, j * h * 0.155, 0.037, w * 0.29, 0.017, 0.012);
    }
  }
}

function door(g, x, y, z, color = dark, width = 0.72, height = 1.12) {
  box(g, cream, x, y + height / 2, z, width + 0.17, height + 0.13, 0.12);
  box(g, color, x, y + height / 2, z + 0.07, width, height, 0.1);
  box(g, "#c89958", x + width * 0.31, y + height * 0.44, z + 0.14, 0.059, 0.059, 0.04);
  box(g, stone, x, y + 0.045, z + 0.22, width + 0.26, 0.09, 0.44);
}

function awning(g, x, y, z, w, color) {
  const count = 9;
  for (let j = 0; j < count; j++) {
    const shade = j % 2 ? cream : color;
    const slat = box(
      g,
      shade,
      x + w * ((j + 0.5) / count - 0.5),
      y,
      z,
      w / count + 0.003,
      0.064,
      0.67
    );
    slat.rotation.x = 0.27;
    box(g, shade, slat.position.x, y - 0.12, z + 0.32, w / count + 0.003, 0.16, 0.04);
  }
}

function gable(g, x, y, z, w, d, rise, color, facade) {
  const triangle = new T.Shape();
  triangle.moveTo(-w / 2, 0);
  triangle.lineTo(w / 2, 0);
  triangle.lineTo(0, rise);
  triangle.closePath();
  const attic = new T.ExtrudeGeometry(triangle, { depth: d, bevelEnabled: false });
  piece(g, attic, facade, x, y, z - d / 2);
  const span = w / 2 + 0.15;
  const panel = Math.hypot(span, rise + 0.07);
  for (const side of [-1, 1]) {
    const roof = box(
      g,
      color,
      x + (side * span) / 2,
      y + rise / 2 + 0.027,
      z,
      panel,
      0.11,
      d + 0.34
    );
    roof.rotation.z = -side * Math.atan2(rise, w / 2);
    for (let j = 0; j < 11; j++) {
      const row = box(
        g,
        color,
        roof.position.x,
        roof.position.y + 0.056,
        z - (d + 0.3) / 2 + (j * (d + 0.3)) / 10,
        panel,
        0.061,
        0.044
      );
      row.rotation.z = roof.rotation.z;
    }
  }
  rod(
    g,
    color,
    [x, y + rise + 0.073, z - d / 2 - 0.21],
    [x, y + rise + 0.073, z + d / 2 + 0.21],
    0.066
  );
}

function terrace(g, w, d, tint) {
  box(g, "#c5c6a9", 0, -0.024, 0, w + 0.14, 0.085, d + 0.14);
  box(g, tint, 0, 0.027, 0, w, 0.075, d);
  for (let j = -w / 2 + 0.2; j < w / 2; j += 0.29) {
    box(g, "#e1dac6", j, 0.069, d / 2 - 0.49, 0.015, 0.007, 0.86);
  }
}

function townhouse(g, x, w, h, facade, roof, shutters) {
  const d = 2.45;
  box(g, facade, x, h / 2 + 0.085, 0, w, h, d);
  box(g, stone, x, 0.19, 0, w + 0.08, 0.2, d + 0.09);
  gable(g, x, h + 0.085, 0, w, d, w * 0.47, roof, facade);
  const f = d / 2 + 0.02;
  door(g, x, 0.08, f, shutters, 0.53, 0.93);
  windowAt(g, x - w * 0.25, 1.71, f, 0.43, 0.49, 0, shutters);
  windowAt(g, x + w * 0.25, 1.71, f, 0.43, 0.49, 0, shutters);
  windowAt(g, x, h + 0.35, f, 0.34, 0.39);
  windowAt(g, x + w / 2, 1.68, -0.3, 0.46, 0.65, Math.PI / 2);
  box(g, "#9f6650", x + w * 0.27, h + 0.65, -0.63, 0.28, 0.76, 0.28);
  box(g, cream, x + w * 0.27, h + 1.04, -0.63, 0.35, 0.1, 0.35);
}

function housing(g) {
  terrace(g, 6.15, 4.65, "#e9cda6");
  townhouse(g, -1.6, 2.44, 2.46, "#eeb97d", "#aa5041", "#526b54");
  townhouse(g, 1.05, 2.72, 2.83, "#ead0a4", "#bc614d", "#526b67");
  for (let i = 0; i < 13; i++) {
    const x = -2.72 + i * 0.425;
    box(g, "#f7e6bc", x, 0.3, 2.12, 0.08, 0.44, 0.07);
  }
  box(g, "#f7e6bc", 0, 0.42, 2.12, 5.57, 0.07, 0.08);
  for (const x of [-2.46, -0.2, 1.81]) shrub(g, x, 1.79, 0.29);
}

function paperwork(g) {
  terrace(g, 5.95, 4.66, "#dcd5c5");
  box(g, "#e2d9bf", 0, 1.27, 0, 4.65, 2.42, 2.7);
  box(g, "#b86950", 0, 2.49, 0, 4.81, 0.21, 2.88);
  box(g, "#e9d8b8", 0, 1.56, 1.34, 2.28, 2.83, 0.91);
  gable(g, 0, 2.98, 1.34, 2.3, 0.98, 0.83, "#a85d4d", "#e7d2af");
  for (const x of [-1.77, -1.18, 1.19, 1.78]) windowAt(g, x, 1.82, 1.374, 0.31, 0.56);
  for (const x of [-0.67, 0.67]) windowAt(g, x, 2.08, 1.82, 0.33, 0.6);
  door(g, 0, 0.12, 1.82, "#535d78", 0.71, 1.27);
  piece(g, cylinder, "#e8d3ad", 0, 2.62, 1.84, 0.268, 0.085, 0.268).rotation.x = Math.PI / 2;
  piece(g, cylinder, "#f8f2d8", 0, 2.62, 1.893, 0.22, 0.029, 0.22).rotation.x = Math.PI / 2;
  rod(g, dark, [0, 2.62, 1.914], [0.075, 2.75, 1.914], 0.017);
  rod(g, dark, [0, 2.62, 1.914], [-0.12, 2.65, 1.914], 0.014);
  for (const x of [-1.94, 1.94]) shrub(g, x, 1.86, 0.33);
  for (const side of [-1, 1]) {
    box(g, "#ad6854", side * 1.83, 2.85, -0.39, 0.87, 0.65, 0.89);
    roofDome(g, side * 1.83, 3.19, -0.39, 0.58, "#55796b");
  }
  windowAt(g, 2.35, 1.82, -0.6, 0.48, 0.63, Math.PI / 2);
}

function roofDome(g, x, y, z, radius, color) {
  const profile = [
    [0, 0],
    [0.76, 0],
    [1, 0.25],
    [0.94, 0.53],
    [0.58, 0.77],
    [0.23, 1.07],
    [0, 1.24],
  ].map(([px, py]) => new T.Vector2(px * radius, py * radius));
  piece(g, new T.LatheGeometry(profile, 16), color, x, y, z);
  piece(g, ball, "#b59558", x, y + radius * 1.2, z, 0.056, 0.064, 0.056);
}

function study(g) {
  terrace(g, 5.75, 4.5, "#e1d5b9");
  box(g, "#d6ac6f", 0, 1.27, -0.27, 4.4, 2.39, 2.64);
  box(g, "#aa7a46", 0, 2.48, -0.27, 4.5, 0.15, 2.75);
  box(g, "#e9cf9d", 0, 1.6, 0.03, 2.34, 3.04, 2.55);
  gable(g, 0, 3.13, 0.03, 2.34, 2.55, 0.66, "#587566", "#eace98");
  for (const x of [-1.78, -1.33, 1.33, 1.78]) windowAt(g, x, 1.93, 1.07, 0.26, 0.63);
  for (const x of [-0.63, 0, 0.63]) windowAt(g, x, 2.42, 1.33, 0.39, 0.67);
  door(g, 0, 0.15, 1.34, "#48665b", 0.88, 1.3);
  for (const x of [-0.91, 0.91]) {
    piece(g, cylinder, cream, x, 0.88, 1.73, 0.1, 1.57, 0.1);
    box(g, stone, x, 1.67, 1.73, 0.27, 0.12, 0.26);
  }
  box(g, stone, 0, 1.78, 1.59, 2.2, 0.15, 0.64);
  for (let i = 0; i < 3; i++) box(g, stone, 0, 0.075 + 0.05 * i, 1.84 - 0.09 * i, 1.76, 0.1, 0.46);
  box(g, "#d9c7a6", 0, 0.42, 1.34, 0.2, 0.03, 0.04);
  tree(g, -2.2, 1.46, 0.68);
  tree(g, 2.23, 1.46, 0.68);
}

function health(g) {
  terrace(g, 5.25, 4.28, "#cfdad1");
  box(g, "#d7e3d6", 0, 1.16, -0.13, 3.9, 2.2, 2.72);
  box(g, "#578578", 0, 2.3, -0.13, 4.06, 0.18, 2.88);
  box(g, "#d9e8d8", 0, 2.42, -0.13, 3.87, 0.13, 2.7);
  box(g, "#79a18a", -0.18, 0.99, 1.35, 1.55, 1.83, 0.39);
  door(g, -0.18, 0.09, 1.56, "#38645c", 0.8, 1.2);
  box(g, cream, -0.18, 1.55, 1.57, 0.37, 0.1, 0.08);
  box(g, cream, -0.18, 1.55, 1.575, 0.1, 0.37, 0.08);
  for (const x of [-1.34, 1.25]) windowAt(g, x, 1.28, 1.25, 0.79, 0.98);
  windowAt(g, 1.96, 1.28, -0.16, 1.14, 0.98, Math.PI / 2);
  for (const x of [-1.34, 1.23]) {
    box(g, "#849c80", x, 0.2, 1.8, 0.83, 0.26, 0.43);
    for (let i = -1; i < 2; i++) shrub(g, x + i * 0.23, 1.8, 0.14, 0.31);
  }
  for (const x of [-0.79, 0.3, 0.92]) box(g, "#91aba0", x, 2.58, -0.29, 0.31, 0.17, 0.52);
}

function work(g) {
  terrace(g, 5.3, 4.27, "#d4d3dd");
  box(g, "#a4acc6", -0.21, 1.59, -0.29, 3.22, 3.02, 2.63);
  box(g, "#d2cbd8", 1.32, 1.11, -0.07, 1.27, 2.11, 2.25);
  box(g, "#6b7594", -0.21, 3.12, -0.29, 3.37, 0.19, 2.8);
  box(g, "#777999", 1.3, 2.22, -0.07, 1.4, 0.15, 2.4);
  for (let floor = 0; floor < 2; floor++) {
    for (const x of [-1.34, -0.66, 0.02, 0.7])
      windowAt(g, x, 1.62 + floor * 0.81, 1.04, 0.45, 0.52);
  }
  door(g, -0.69, 0.08, 1.05, "#4f5c80", 0.7, 1.09);
  windowAt(g, 1.91, 1.37, 0.04, 0.95, 0.63, Math.PI / 2);
  awning(g, -0.69, 1.27, 1.48, 1.02, "#5f749b");
  box(g, cream, -0.31, 3.29, -0.36, 1.03, 0.22, 0.95);
  box(g, "#647b8a", -0.31, 3.42, -0.36, 0.86, 0.088, 0.76);
  tree(g, -2.04, 1.35, 0.71);
  for (const x of [1.01, 1.36, 1.69]) shrub(g, x, 1.41, 0.18);
}

function daily(g) {
  terrace(g, 4.62, 3.56, "#e5d7a8");
  box(g, "#e7c48e", 0, 0.91, -0.21, 3.52, 1.71, 2.27);
  box(g, "#bd714d", 0, 1.78, -0.21, 3.69, 0.12, 2.42);
  gable(g, 0, 1.86, -0.21, 3.52, 2.28, 0.72, "#bf774d", "#e5c08b");
  door(g, -0.51, 0.08, 0.96, "#765a48", 0.56, 0.96);
  windowAt(g, 0.72, 0.87, 0.96, 0.91, 0.7);
  awning(g, 0.07, 1.43, 1.24, 2.74, "#467c79");
  windowAt(g, 1.77, 0.98, -0.32, 1.1, 0.73, Math.PI / 2);
  for (const x of [-1.62, 1.57]) shrub(g, x, 1.33, 0.26);
}

const modelBuilders = [housing, paperwork, health, study, work, daily];
const river = (x) => 7.72 + 0.69 * Math.sin(x * 0.2) - x * 0.115;

function strip(g, color, width, y, curve, start = -16, end = 16) {
  const positions = [];
  const indices = [];
  const count = 60;
  for (let i = 0; i <= count; i++) {
    const x = start + ((end - start) * i) / count;
    const z = curve(x);
    positions.push(x, y, z - width / 2, x, y, z + width / 2);
    const j = i * 2;
    if (i < count) indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array((count + 1) * 4), 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  piece(g, geo, color, 0, 0, 0);
}

function person(g, x, z, shirt, rotation) {
  const figure = groupAt(g, x, 0.065, z);
  figure.rotation.y = rotation;
  for (const side of [-1, 1]) {
    const dx = side * 0.058;
    const dz = side * 0.035;
    rod(figure, "#445058", [dx, 0.07, dz], [dx, 0.25, 0], 0.032);
    box(figure, dark, dx, 0.062, dz + 0.028, 0.068, 0.059, 0.12);
    rod(figure, shirt, [dx * 1.65, 0.35, dz], [dx * 1.28, 0.49, 0], 0.023);
  }
  box(figure, shirt, 0, 0.39, 0, 0.15, 0.235, 0.115);
  piece(figure, ball, "#b9855f", 0, 0.569, 0, 0.064, 0.074, 0.063);
  piece(figure, ball, "#493c34", 0, 0.597, -0.011, 0.065, 0.054, 0.061);
  box(figure, "#bd9265", 0, 0.407, -0.075, 0.13, 0.151, 0.065);
}

function bikeRack(g, x, z) {
  for (let i = 0; i < 3; i++) {
    const dx = x + i * 0.235;
    rod(g, "#67786e", [dx, 0.08, z], [dx, 0.28, z], 0.023);
    rod(g, "#67786e", [dx, 0.28, z], [dx, 0.28, z + 0.22], 0.023);
    rod(g, "#67786e", [dx, 0.28, z + 0.22], [dx, 0.08, z + 0.22], 0.023);
  }
  const bike = groupAt(g, x - 0.08, 0.04, z);
  bike.rotation.y = Math.PI / 2;
  for (const dx of [-0.24, 0.24]) {
    const rim = new T.TorusGeometry(0.117, 0.022, 6, 14);
    piece(bike, rim, dark, dx, 0.139, 0);
    rod(bike, "#889091", [dx, 0.027, 0], [dx, 0.25, 0], 0.01);
  }
  rod(bike, "#ac6651", [-0.24, 0.14, 0], [0.05, 0.14, 0], 0.022);
  rod(bike, "#ac6651", [-0.24, 0.14, 0], [-0.08, 0.32, 0], 0.022);
  rod(bike, "#ac6651", [-0.08, 0.32, 0], [0.18, 0.31, 0], 0.022);
  rod(bike, "#ac6651", [-0.08, 0.32, 0], [0.05, 0.14, 0], 0.022);
  rod(bike, dark, [0.24, 0.14, 0], [0.16, 0.37, 0], 0.022);
  box(bike, dark, -0.085, 0.34, 0, 0.112, 0.027, 0.054);
  rod(bike, dark, [0.16, 0.375, -0.059], [0.16, 0.375, 0.059], 0.021);
}

function plotGround(g) {
  box(g, "#99a78a", 0, -0.44, 0, 32, 0.72, 24);
  box(g, "#b9c697", 0, -0.075, 0, 31.98, 0.14, 23.98);
  strip(g, "#9ea687", 3.22, 0.005, river);
  strip(g, "#78a5a1", 2.95, 0.015, river);
  strip(g, "#83b4b1", 2.46, 0.022, river);
  for (let i = 0; i < 91; i++) {
    const x = -15.68 + random() * 31.36;
    const z = river(x) + (random() - 0.5) * 2.56;
    box(
      g,
      i % 4 ? "#a4c7bb" : "#6a9e9c",
      x,
      0.028,
      z,
      0.09 + random() * 0.52,
      0.006,
      0.018 + random() * 0.023
    );
  }
  box(g, "#cbc9b2", 0, 0.019, -0.98, 31.98, 0.043, 2.21);
  box(g, "#aeae9d", 0, 0.048, -0.98, 31.98, 0.023, 1.54);
  for (const z of [-1.29, -0.68]) box(g, "#777d73", 0, 0.064, z, 32, 0.013, 0.043);
  for (let x = -15.8; x < 15.9; x += 0.32) {
    box(g, "#b0a790", x, 0.061, -0.98, 0.052, 0.017, 0.91);
  }
  for (const z of [-2.1, 0.14]) box(g, "#dfd9c3", 0, 0.064, z, 32, 0.028, 0.16);
  for (const x of [-5.37, 5.17]) {
    for (let i = 0; i < 7; i++) box(g, "#eae4cd", x, 0.069, -1.79 + i * 0.27, 0.73, 0.015, 0.116);
    box(g, "#d5ceb2", x, 0.042, -5.85, 0.85, 0.05, 7.5);
    box(g, "#d9d3b9", x, 0.047, 2.38, 0.77, 0.05, 4.58);
  }
  for (const [x, z, shirt, rotation] of [
    [-5.56, -3.1, "#b06d52", 0.6],
    [1.32, -2.37, "#5d7287", -0.7],
    [-8.0, 0.46, "#d0a754", 1.14],
    [6.84, 0.4, "#69759b", 0.3],
    [5.5, -2.6, "#92584d", 1.6],
    [2.83, 4.52, "#5f7c64", 1.3],
    [-4.86, 7.12, "#95775a", 0.4],
    [11.77, -2.26, "#a97846", -0.2],
  ])
    person(g, x, z, shirt, rotation);
  bikeRack(g, -10.73, -3.87);
  bikeRack(g, 9.95, 0.04);
  const bridgeX = -4.92;
  const bridgeZ = river(bridgeX);
  box(g, "#beb49b", bridgeX, 0.15, bridgeZ, 1.55, 0.37, 4.31);
  box(g, "#e4d7b8", bridgeX, 0.35, bridgeZ, 1.55, 0.1, 4.38);
  for (const x of [bridgeX - 0.68, bridgeX + 0.68]) {
    for (let i = -4; i <= 4; i++) box(g, stone, x, 0.58, bridgeZ + i * 0.49, 0.105, 0.45, 0.11);
    box(g, cream, x, 0.79, bridgeZ, 0.13, 0.067, 4.31);
  }
  for (let i = 0; i < 11; i++) {
    const x = -13.6 + i * 2.72;
    tree(g, x, -10.6 + (random() - 0.5) * 0.68, 0.68 + random() * 0.49);
    if (i % 3 !== 2) tree(g, x, 10.77 + random() * 0.4, 0.55 + random() * 0.56);
  }
  for (const [x, z, size] of [
    [-13, -7, 1],
    [-13, 2, 1.1],
    [-12.7, 4.6, 0.76],
    [13.1, -3.4, 1.1],
    [12.4, 3, 0.87],
    [14.1, 5.3, 0.77],
    [-3.5, 5.25, 0.74],
    [3.7, 5.6, 0.92],
    [5.1, 5.5, 0.59],
    [1, -3.27, 0.65],
    [-14.45, -4.8, 0.7],
  ]) {
    tree(g, x, z, size);
  }
  for (let i = 0; i < 66; i++) {
    const x = -15 + random() * 30;
    const z = river(x) + (i % 2 ? -1 : 1) * (1.69 + random() * 0.58);
    if (Math.abs(x - bridgeX) > 1.2) shrub(g, x, z, 0.073 + random() * 0.12);
  }
  for (const x of [-12.3, -6.9, -2.7, 2.7, 7.8, 12.4]) {
    const z = -2.27;
    rod(g, dark, [x, 0, z], [x, 1.18, z], 0.034);
    rod(g, dark, [x, 1.17, z], [x, 1.17, z + 0.21], 0.025);
    box(g, cream, x, 1.11, z + 0.21, 0.19, 0.095, 0.2);
    box(g, dark, x, 1.18, z + 0.21, 0.2, 0.045, 0.21);
  }
  piece(g, cylinder, "#d9cbb1", 3.77, 0.105, -3.46, 0.72, 0.2, 0.72);
  piece(g, cylinder, "#83b4ae", 3.77, 0.214, -3.46, 0.59, 0.035, 0.59);
  piece(g, cylinder, stone, 3.77, 0.35, -3.46, 0.13, 0.33, 0.13);
  piece(g, ball, "#b5d7cb", 3.77, 0.55, -3.46, 0.13, 0.09, 0.13);
  for (const [x, z] of [
    [-11.4, 5.6],
    [3.1, 5.0],
    [9.5, 5.8],
    [11.6, -7.2],
  ]) {
    box(g, wood, x, 0.19, z, 0.69, 0.065, 0.24);
    box(g, wood, x, 0.33, z - 0.12, 0.69, 0.11, 0.049);
    for (const dx of [-0.23, 0.23]) box(g, dark, x + dx, 0.1, z, 0.043, 0.2, 0.2);
  }
}

function buildTram(g) {
  box(g, "#3d6299", 0, 0.39, 0, 3.08, 0.53, 0.79);
  box(g, "#f4e3ba", 0, 0.76, 0, 3.04, 0.35, 0.79);
  box(g, "#54749a", 0, 0.97, 0, 2.94, 0.11, 0.73);
  for (let i = -3; i <= 3; i++) {
    for (const side of [-1, 1]) box(g, glass, i * 0.39, 0.79, 0.404 * side, 0.27, 0.22, 0.024);
  }
  for (const x of [-1.54, 1.54]) {
    box(g, "#567c88", x, 0.8, 0, 0.027, 0.25, 0.57);
    for (const z of [-0.25, 0.25]) box(g, cream, x, 0.46, z, 0.045, 0.11, 0.11);
  }
  for (const x of [-1, 1]) {
    for (const z of [-0.31, 0.31])
      piece(g, cylinder, dark, x, 0.22, z, 0.14, 0.1, 0.14).rotation.x = Math.PI / 2;
  }
  rod(g, dark, [-0.37, 1.01, 0], [0.05, 1.36, 0], 0.027);
  rod(g, dark, [0.05, 1.36, 0], [0.34, 1.03, 0], 0.027);
  rod(g, dark, [-0.11, 1.36, 0], [0.19, 1.36, 0], 0.031);
}

function paper(g, x, y, z, color = "#fff4d6", rotation = 0) {
  const page = groupAt(g, x, y, z);
  page.rotation.y = rotation;
  box(page, color, 0, 0, 0, 0.47, 0.013, 0.63);
  for (let i = 0; i < 4; i++)
    box(page, "#9fa9a4", -0.018, 0.009, i * 0.085 - 0.12, 0.29 - i * 0.023, 0.004, 0.015);
  return page;
}

function table(g, x, z, w = 2.45, d = 1.24, y = 1.0, color = wood) {
  box(g, color, x, y, z, w, 0.127, d);
  for (const dx of [-w / 2 + 0.12, w / 2 - 0.12]) {
    for (const dz of [-d / 2 + 0.12, d / 2 - 0.12])
      box(g, dark, x + dx, y / 2, z + dz, 0.087, y, 0.087);
  }
  return y + 0.071;
}

function chair(g, x, z, color) {
  box(g, color, x, 0.49, z, 0.62, 0.13, 0.57);
  box(g, color, x, 0.79, z - 0.25, 0.6, 0.54, 0.12);
  for (const dx of [-0.23, 0.23])
    for (const dz of [-0.19, 0.19]) box(g, wood, x + dx, 0.25, z + dz, 0.062, 0.51, 0.062);
}

function bookshelf(g, x, z, color) {
  box(g, wood, x, 1.09, z, 1.58, 2.11, 0.38);
  for (let row = 0; row < 3; row++) {
    const y = 0.2 + row * 0.62;
    box(g, "#c88c60", x, y, z + 0.17, 1.64, 0.09, 0.58);
    for (let i = 0; i < 7; i++) {
      const height = 0.27 + random() * 0.24;
      box(
        g,
        [color, "#d4ad67", "#e7d2a4", "#73867d", "#b46550"][i % 5],
        x - 0.58 + i * 0.17,
        y + height / 2 + 0.052,
        z + 0.22,
        0.13,
        height,
        0.29
      );
    }
  }
  box(g, wood, x, 2.13, z + 0.08, 1.65, 0.12, 0.55);
}

function herbPot(g, x, z) {
  piece(g, cylinder, "#b66850", x, 0.24, z, 0.29, 0.45, 0.29);
  for (let i = 0; i < 6; i++) {
    const angle = i * 1.82;
    const px = x + Math.cos(angle) * 0.28;
    const pz = z + Math.sin(angle) * 0.28;
    const y = 0.64 + random() * 0.39;
    rod(g, green, [x, 0.43, z], [px, y, pz], 0.022);
    piece(g, trees, i % 2 ? "#729462" : "#547651", px, y, pz, 0.17, 0.15, 0.12);
  }
}

function interior(scene, district, index) {
  const room = groupAt(scene);
  const position = groupAt(room);
  const accents = ["#a65644", "#596187", "#4d8372", "#ac8142", "#6f7799", "#547d78"];
  const walls = ["#e8c994", "#dad6d4", "#c9ded0", "#e6ce9e", "#d4d8e5", "#e4d7ae"];
  const accent = accents[index];
  box(position, "#a7ad95", 0, -0.28, 0, 10.1, 0.53, 7.8);
  box(position, "#d2a77e", 0, -0.025, 0, 10.0, 0.13, 7.7);
  for (let i = 0; i < 33; i++) {
    const x = -4.85 + 0.303 * i;
    box(position, i % 2 ? "#d9b38b" : "#dcb791", x, 0.052, 0, 0.289, 0.02, 7.65);
    for (let j = -2; j < 3; j++)
      box(position, "#c69f7c", x, 0.064, j * 1.62 + (i % 2) * 0.58, 0.273, 0.006, 0.012);
  }
  box(position, walls[index], 0, 1.27, -3.72, 10.04, 2.55, 0.28);
  box(position, walls[index], -4.88, 1.27, -1.32, 0.29, 2.55, 4.65);
  box(position, cream, 0, 2.57, -3.72, 10.1, 0.1, 0.33);
  box(position, cream, -4.88, 2.57, -1.32, 0.34, 0.1, 4.65);
  for (let x = -4.12; x < 4.4; x += 0.73)
    box(position, "#efe2ca", x, 0.45, -3.55, 0.032, 0.68, 0.046);
  box(position, "#f2dfc1", 0, 0.81, -3.52, 9.75, 0.1, 0.1);
  windowAt(position, -1.97, 1.66, -3.55, 1.6, 1.1);
  windowAt(position, 0.05, 1.66, -3.55, 1.6, 1.1);
  box(position, cream, -4.7, 0.12, -1.28, 0.1, 0.23, 4.49);
  box(position, accent, 0.42, 0.08, 0.74, 5.85, 0.026, 3.16);
  box(position, "#efdeba", 0.42, 0.096, 0.74, 5.64, 0.013, 2.96);
  box(position, accent, 0.42, 0.105, 0.74, 5.48, 0.009, 2.8);
  for (let i = -5; i <= 5; i++) {
    box(position, "#e8d8ba", 0.42 + i * 0.46, 0.113, 1.95, 0.15, 0.004, 0.055);
    box(position, "#e8d8ba", 0.42 + i * 0.46, 0.113, -0.47, 0.15, 0.004, 0.055);
  }
  herbPot(position, 4.29, -2.96);
  bookshelf(position, 2.97, -3.2, accent);
  const art = groupAt(position, -4.68, 1.68, -1.54);
  art.rotation.y = Math.PI / 2;
  for (let i = -1; i <= 1; i++) {
    box(art, wood, i * 0.81, 0, 0, 0.66, 0.76, 0.07);
    box(art, cream, i * 0.81, 0, 0.04, 0.56, 0.65, 0.05);
    box(art, accent, i * 0.81, 0, 0.075, 0.32, 0.385, 0.016, i * 0.18);
  }
  if (index === 0) {
    box(position, wood, -3.35, 0.29, -1.38, 1.62, 0.37, 2.77);
    box(position, "#eee3cb", -3.35, 0.54, -1.38, 1.58, 0.31, 2.7);
    box(position, accent, -3.35, 0.72, -1.04, 1.59, 0.079, 1.91);
    box(position, cream, -3.35, 0.75, -2.36, 1.16, 0.18, 0.46);
    box(position, wood, -3.35, 0.61, -2.79, 1.71, 1.12, 0.16);
  } else if (index === 2) {
    box(position, "#56796c", -3.48, 0.4, -1.12, 1.06, 0.66, 2.38);
    box(position, "#deeee2", -3.48, 0.76, -1.12, 1.1, 0.16, 2.44);
    const rest = box(position, "#deeee2", -3.48, 0.89, -2.09, 1.1, 0.16, 0.75);
    rest.rotation.x = 0.3;
    box(position, cream, -3.48, 0.98, -2.08, 0.77, 0.12, 0.42);
  } else if (index === 1) {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const y = 0.37 + row * 0.42;
        const z = -2.76 + col * 0.44;
        box(position, wood, -4.32, y, z, 0.47, 0.39, 0.419);
        box(position, "#bd9672", -4.073, y, z, 0.026, 0.337, 0.365);
        box(position, "#e7d2a4", -4.051, y + 0.04, z, 0.028, 0.057, 0.144);
      }
    }
  } else if (index === 5) {
    for (const [x, z, size] of [
      [-3.68, -0.75, 0.76],
      [-3.61, 0.14, 0.57],
      [-3.68, -0.75, 0.59],
    ]) {
      const y = size === 0.59 ? 0.89 : 0.38;
      box(position, "#bd8a55", x, y, z, size, size, size);
      box(position, "#e9c78e", x, y + size / 2 + 0.002, z, size, 0.017, 0.11);
    }
    table(position, -3.36, -2.17, 1.69, 0.79, 0.89, "#8c7457");
    box(position, dark, -3.43, 1.04, -2.15, 0.56, 0.19, 0.45);
    box(position, "#b6c3a9", -3.43, 1.14, -2.13, 0.26, 0.032, 0.21);
  } else {
    box(position, wood, -3.72, 0.49, -0.74, 1.08, 0.86, 2.56);
    box(position, "#d9ae80", -3.72, 0.96, -0.74, 1.19, 0.134, 2.69);
    for (const z of [-1.4, -0.74, -0.08]) {
      box(position, accent, -3.15, 0.51, z, 0.13, 0.59, 0.59);
      box(position, cream, -3.06, 0.54, z, 0.042, 0.047, 0.19);
    }
  }

  const offsets =
    district.guides.length === 4
      ? [
          [-1.42, -1.15],
          [1.32, -1.15],
          [-1.42, 1.75],
          [1.56, 1.75],
        ]
      : district.guides.length === 3
        ? [
            [-1.31, -0.96],
            [1.55, -0.96],
            [0.2, 1.82],
          ]
        : district.guides.length === 2
          ? [
              [-1.11, 0.05],
              [1.72, 1.46],
            ]
          : [[0.68, 0.52]];
  const furniture = [];
  const anchors = [];
  district.guides.forEach((guide, i) => {
    const [x, z] = offsets[i];
    const y = table(position, x, z, offsets.length === 1 ? 2.66 : 1.89, 1.07, 0.87, "#b17b56");
    chair(position, x + 0.24, z - 0.81, accent);
    const folder = groupAt(position, x - 0.2, y, z + 0.045);
    folder.rotation.y = -0.16;
    box(folder, accent, 0, 0, 0, 0.64, 0.03, 0.76);
    paper(folder, -0.034, 0.025, 0, cream, -0.12);
    paper(folder, 0.044, 0.044, 0.019, "#fff8de", 0.16);
    box(position, "#c59847", x + 0.34, y + 0.023, z + 0.075, 0.27, 0.025, 0.027, -0.43);
    piece(position, cylinder, "#e5d6b7", x + 0.56, y + 0.071, z - 0.35, 0.078, 0.14, 0.078);
    rod(position, dark, [x - 0.62, y, z - 0.35], [x - 0.62, y + 0.42, z - 0.35], 0.025);
    piece(
      position,
      new T.ConeGeometry(0.15, 0.19, 12, 1, true),
      accent,
      x - 0.62,
      y + 0.39,
      z - 0.35
    );
    if (index === 4) {
      box(position, dark, x + 0.42, y + 0.022, z + 0.21, 0.53, 0.037, 0.33);
      const screen = box(position, "#56697b", x + 0.42, y + 0.15, z + 0.059, 0.53, 0.27, 0.04);
      screen.rotation.x = -0.2;
    }
    const hit = new T.Mesh(block);
    hit.position.set(x, y - 0.12, z);
    hit.scale.set(1.75, 0.64, 1.02);
    hit.userData.index = i;
    hit.updateMatrixWorld();
    furniture.push(hit);
    anchors.push(new T.Vector3(x, y + 1.01, z));
  });
  bake(position);
  room.visible = false;
  return { room, anchors, furniture };
}

export function startScene(host, districts, events) {
  const scene = new T.Scene();
  scene.background = new T.Color("#e9eee2");
  const camera = new T.OrthographicCamera(-16, 16, 10, -10, 0.1, 150);
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  host.append(renderer.domElement);
  const canvas = renderer.domElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.zoomSpeed = 0.52;
  controls.rotateSpeed = 0.55;
  controls.minPolarAngle = 0.45;
  controls.maxPolarAngle = 1.1;
  controls.minZoom = 0.75;
  controls.maxZoom = 2.25;

  scene.add(new T.HemisphereLight("#f4f8e9", "#d7d0ac", 2.31));
  const sun = new T.DirectionalLight("#fff1d8", 2.65);
  sun.position.set(-12, 24, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -23,
    right: 23,
    top: 20,
    bottom: -19,
    near: 0.5,
    far: 64,
  });
  sun.shadow.normalBias = 0.026;
  sun.shadow.bias = -0.00012;
  sun.shadow.intensity = 0.72;
  scene.add(sun);
  const fill = new T.DirectionalLight("#c9dfe7", 0.34);
  fill.position.set(6, 8, -8);
  scene.add(fill);
  const board = groupAt(scene);
  const ground = groupAt(board);
  plotGround(ground);
  bake(ground);
  const outdoorTargets = districts.map((district, index) => {
    const [x, z] = district.position;
    const building = groupAt(board, x, 0.02, z);
    modelBuilders[index](building);
    bake(building);
    const hit = new T.Mesh(block);
    hit.position.set(x, 1.38, z);
    hit.scale.set(4.5, 2.82, 2.69);
    hit.userData.index = index;
    hit.updateMatrixWorld();
    return hit;
  });
  const tram = groupAt(board, -6.9, 0.044, -0.98);
  buildTram(tram);
  bake(tram);
  const overviewAnchors = districts.map(
    ({ position: [x, z], marker }) => new T.Vector3(x, marker, z)
  );
  const rooms = districts.map((district, index) => interior(scene, district, index));
  let active = null;
  let width = 0;
  let height = 0;
  let frame = 0;
  let zoomFrame = 0;

  function project(positions) {
    return positions.map((point) => {
      const projected = point.clone().project(camera);
      return {
        x: (projected.x / 2 + 0.5) * width,
        y: (0.5 - projected.y / 2) * height,
        depth: projected.z,
      };
    });
  }

  function draw() {
    frame = 0;
    if (!width || !height) return;
    renderer.render(scene, camera);
    events.project(project(active === null ? overviewAnchors : rooms[active].anchors));
  }

  function invalidate() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function fit() {
    const aspect = width / Math.max(1, height);
    const span = active === null ? Math.max(36.8, 23.8 * aspect) : Math.max(12.7, 9.3 * aspect);
    camera.left = -span / 2;
    camera.right = span / 2;
    camera.top = span / aspect / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
  }

  function resize() {
    width = host.clientWidth;
    height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    fit();
    invalidate();
  }

  function reset() {
    cancelAnimationFrame(zoomFrame);
    const inRoom = active !== null;
    camera.position.set(...(inRoom ? [7.6, 9.7, 13.9] : [14.1, 24.9, 29]));
    controls.target.set(0, inRoom ? 0.29 : 0.04, inRoom ? -0.04 : -0.42);
    camera.zoom = 1;
    camera.updateProjectionMatrix();
    controls.update();
    invalidate();
  }

  function zoomTo(zoom) {
    cancelAnimationFrame(zoomFrame);
    const from = camera.zoom;
    const to = T.MathUtils.clamp(zoom, controls.minZoom, controls.maxZoom);
    const start = performance.now();
    function step(time) {
      const progress = reduced.matches ? 1 : Math.min(1, (time - start) / 230);
      camera.zoom = T.MathUtils.lerp(from, to, 1 - (1 - progress) ** 3);
      camera.updateProjectionMatrix();
      invalidate();
      if (progress < 1) zoomFrame = requestAnimationFrame(step);
    }
    zoomFrame = requestAnimationFrame(step);
  }

  function setDistrict(index) {
    if (active === index) {
      invalidate();
      return;
    }
    active = index;
    board.visible = index === null;
    rooms.forEach(({ room }, i) => {
      room.visible = i === index;
    });
    renderer.shadowMap.needsUpdate = true;
    fit();
    reset();
    if (index !== null && !reduced.matches) {
      camera.zoom = 0.87;
      camera.updateProjectionMatrix();
      zoomTo(1);
    }
  }

  const ray = new T.Raycaster();
  const mouse = new T.Vector2();
  let pointerDown;
  function hitAt(event) {
    const rect = canvas.getBoundingClientRect();
    mouse.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2
    );
    ray.setFromCamera(mouse, camera);
    const targets = active === null ? outdoorTargets : rooms[active].furniture;
    return ray.intersectObjects(targets)[0]?.object.userData.index;
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    pointerDown = [event.clientX, event.clientY];
    canvas.classList.add("dragging");
    cancelAnimationFrame(zoomFrame);
  });
  canvas.addEventListener("pointerup", (event) => {
    if (!event.isPrimary) return;
    canvas.classList.remove("dragging");
    const start = pointerDown;
    pointerDown = undefined;
    if (!start || Math.hypot(event.clientX - start[0], event.clientY - start[1]) > 5) return;
    const index = hitAt(event);
    if (index !== undefined) events.select(index);
  });
  canvas.addEventListener("pointercancel", () => {
    canvas.classList.remove("dragging");
    pointerDown = undefined;
  });
  canvas.addEventListener("mousemove", (event) => {
    if (!pointerDown) canvas.style.cursor = hitAt(event) === undefined ? "grab" : "pointer";
  });
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    events.unavailable();
  });
  controls.addEventListener("change", invalidate);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  renderer.shadowMap.needsUpdate = true;
  resize();
  reset();

  return {
    setDistrict,
    reset,
    zoom: (direction) => zoomTo(camera.zoom * (direction > 0 ? 1.2 : 1 / 1.2)),
    rotate() {
      const offset = camera.position.clone().sub(controls.target);
      offset.applyAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 6);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      invalidate();
    },
  };
}
