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

function townhouse(g, cover, x, w, h, facade, roof, shutters) {
  const d = 2.45;
  box(g, facade, x, h / 2 + 0.085, 0, w, h, d);
  box(g, stone, x, 0.19, 0, w + 0.08, 0.2, d + 0.09);
  gable(cover, x, h + 0.085, 0, w, d, w * 0.47, roof, facade);
  const f = d / 2 + 0.02;
  door(g, x, 0.08, f, shutters, 0.53, 0.93);
  windowAt(g, x - w * 0.25, 1.71, f, 0.43, 0.49, 0, shutters);
  windowAt(g, x + w * 0.25, 1.71, f, 0.43, 0.49, 0, shutters);
  windowAt(cover, x, h + 0.35, f, 0.34, 0.39);
  windowAt(g, x + w / 2, 1.68, -0.3, 0.46, 0.65, Math.PI / 2);
  box(cover, "#9f6650", x + w * 0.27, h + 0.65, -0.63, 0.28, 0.76, 0.28);
  box(cover, cream, x + w * 0.27, h + 1.04, -0.63, 0.35, 0.1, 0.35);
}

function housing(g, cover) {
  terrace(g, 6.15, 4.65, "#e9cda6");
  townhouse(g, cover, -1.6, 2.44, 2.03, "#e29378", "#a85843", "#526b54");
  townhouse(g, cover, 1.05, 2.72, 2.61, "#f0d7aa", "#bc614d", "#526b67");
  for (const x of [-2.18, 0.38, 1.72]) {
    box(g, "#ac7356", x, 1.38, 1.32, 0.49, 0.13, 0.24);
    for (let i = 0; i < 4; i++) {
      shrub(g, x - 0.17 + i * 0.11, 1.36, 0.079, 1.44);
      piece(g, ball, "#c46c64", x - 0.17 + i * 0.11, 1.52, 1.38, 0.039, 0.042, 0.04);
    }
  }
  box(g, "#dfd8bd", 0.83, 0.19, 1.68, 0.67, 0.25, 0.53);
  bikeRack(g, -2.27, 1.56);
  for (let i = 0; i < 13; i++) {
    const x = -2.72 + i * 0.425;
    box(g, "#f7e6bc", x, 0.3, 2.12, 0.08, 0.44, 0.07);
  }
  box(g, "#f7e6bc", 0, 0.42, 2.12, 5.57, 0.07, 0.08);
  for (const x of [-2.46, -0.2, 1.81]) shrub(g, x, 1.79, 0.29);
}

function arch(g, color, x, y, z, width, spring, depth, pointed = false) {
  const shape = new T.Shape();
  const r = width / 2;
  const outer = r + width * 0.13;
  const rise = pointed ? 1.42 : 1;
  for (const [radius, reverse] of [
    [outer, false],
    [r, true],
  ]) {
    for (let i = 0; i <= 24; i++) {
      const t = (Math.PI * (reverse ? 24 - i : i)) / 24;
      const xx = Math.cos(t) * radius;
      const yy = Math.sin(t) ** (pointed ? 1.7 : 1) * radius * rise;
      if (!reverse && i === 0) shape.moveTo(xx, yy);
      else shape.lineTo(xx, yy);
    }
  }
  shape.closePath();
  piece(g, new T.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), color, x, y + spring, z);
  for (const side of [-1, 1]) {
    const post = x + (side * (outer + r)) / 2;
    box(g, color, post, y + spring / 2, z + depth / 2, outer - r, spring, depth);
    box(g, color, post, y + 0.055, z + depth / 2, (outer - r) * 1.45, 0.11, depth * 1.25);
  }
}

function hipRoof(g, x, y, z, width, depth, rise, color) {
  const w = width / 2;
  const d = depth / 2;
  const ridge = w * 0.68;
  const corners = [
    [-w, 0, -d],
    [w, 0, -d],
    [w, 0, d],
    [-w, 0, d],
    [-ridge, rise, 0],
    [ridge, rise, 0],
  ];
  const faces = [0, 4, 5, 0, 5, 1, 1, 5, 2, 2, 5, 4, 2, 4, 3, 3, 4, 0];
  const geometry = new T.BufferGeometry();
  geometry.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      faces.flatMap((i) => corners[i]),
      3
    )
  );
  geometry.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(faces.length * 2), 2));
  geometry.computeVertexNormals();
  piece(g, geometry, color, x, y, z);
  const height = y + rise + 0.035;
  rod(g, color, [x - ridge, height, z], [x + ridge, height, z], 0.035);
  for (const side of [-1, 1]) {
    for (let i = 1; i < 7; i++) {
      const t = i / 7;
      const half = w + (ridge - w) * t;
      rod(
        g,
        color,
        [x - half, y + rise * t + 0.019, z + side * d * (1 - t)],
        [x + half, y + rise * t + 0.019, z + side * d * (1 - t)],
        0.027
      );
    }
  }
}

function pinnacle(g, x, y, z, width, color) {
  box(g, color, x, y + width * 0.37, z, width, width * 0.73, width);
  const spire = new T.ConeGeometry(width * 0.69, width * 1.95, 4);
  piece(g, spire, "#5f6b66", x, y + width * 1.73, z, 1, 1, 1, Math.PI / 4);
}

function paperwork(g, cover) {
  const ash = "#ddd0ba";
  const brick = "#a36b61";
  terrace(g, 6.55, 4.68, "#c8bcaa");
  box(g, brick, 0, 1.47, -0.28, 5.78, 2.8, 2.36);
  box(g, "#c7bca9", 0, 0.44, 0.94, 5.81, 0.74, 0.22);
  box(g, ash, 0, 2.55, -0.28, 5.9, 0.18, 2.54);
  hipRoof(cover, 0, 2.88, -0.28, 5.92, 2.6, 0.55, "#746968");
  for (const x of [-2.32, -1.55, -0.77, 0, 0.77, 1.55, 2.32]) {
    box(g, "#685450", x, 0.56, 1.069, 0.53, 0.91, 0.055);
    arch(g, ash, x, 0.1, 1.09, 0.49, 0.61, 0.13, true);
    if (Math.abs(x) > 0.6) {
      windowAt(g, x, 1.91, 0.93, 0.3, 0.77);
      arch(g, ash, x, 1.49, 0.99, 0.33, 0.72, 0.06, true);
    }
  }
  for (const x of [-2.75, -1.78, 1.78, 2.75]) {
    box(g, ash, x, 1.49, 1.04, 0.16, 2.8, 0.21);
    pinnacle(g, x, 2.83, 1.05, 0.26, ash);
  }
  box(g, ash, 0, 2.91, 0.34, 1.16, 3.58, 1.27);
  box(g, brick, 0, 3.08, 0.993, 0.79, 2.61, 0.08);
  for (const side of [-1, 1]) {
    box(g, ash, side * 0.61, 3.23, 0.96, 0.16, 3.25, 0.17);
    pinnacle(g, side * 0.61, 4.82, 0.94, 0.18, ash);
    windowAt(g, side * 0.23, 4.25, 1.06, 0.2, 0.57);
  }
  const clock = piece(g, cylinder, cream, 0, 3.49, 1.082, 0.28, 0.08, 0.28);
  clock.rotation.x = Math.PI / 2;
  rod(g, dark, [0, 3.49, 1.126], [0.105, 3.57, 1.126], 0.015);
  rod(g, dark, [0, 3.49, 1.126], [-0.061, 3.66, 1.126], 0.015);
  box(g, ash, 0, 4.74, 0.34, 1.32, 0.2, 1.43);
  piece(cover, new T.ConeGeometry(0.82, 1.39, 4), "#596763", 0, 5.5, 0.34, 1, 1, 1, Math.PI / 4);
  rod(cover, ash, [0, 6.13, 0.34], [0, 6.45, 0.34], 0.034);
  for (const x of [-1.89, 1.89]) {
    box(g, "#7b514d", x, 0.085, 1.84, 0.82, 0.035, 0.52);
    for (let i = 0; i < 3; i++) shrub(g, x - 0.27 + i * 0.27, 1.84, 0.17);
  }
}

function study(g, cover) {
  const ivory = "#e9c790";
  const sand = "#c9a678";
  terrace(g, 6.2, 4.65, "#dfd2b4");
  box(g, sand, 0, 1.16, -0.32, 5.64, 2.2, 2.6);
  box(g, ivory, 0, 1.65, 0.12, 3.14, 3.2, 2.39);
  hipRoof(cover, 0, 2.24, -0.31, 5.81, 2.62, 0.39, "#8c745d");
  hipRoof(cover, 0, 3.18, 0.1, 3.4, 2.68, 0.43, "#8c745d");
  box(g, "#f2d9a8", 0, 2.28, 0.12, 3.22, 0.12, 2.46);
  box(g, "#f2d9a8", 0, 3.09, 0.12, 3.27, 0.15, 2.5);
  for (const x of [-2.3, -1.82, 1.82, 2.3]) windowAt(g, x, 1.47, 1.0, 0.28, 0.58);
  for (const x of [-1.01, 0, 1.01]) {
    box(g, "#506658", x, 0.86, 1.354, 0.63, 1.48, 0.11);
    arch(g, cream, x, 0.19, 1.43, 0.62, 1.04, 0.21);
    windowAt(g, x, 2.66, 1.34, 0.44, 0.44);
  }
  for (let i = 0; i < 3; i++) box(g, stone, 0, 0.1 + 0.06 * i, 1.85 - i * 0.1, 3.41, 0.13, 0.51);
  for (const x of [-2.5, 2.5]) {
    piece(g, cylinder, stone, x, 0.21, 1.7, 0.35, 0.32, 0.35);
    piece(g, cylinder, "#83a79f", x, 0.38, 1.7, 0.29, 0.088, 0.29);
    piece(g, cylinder, stone, x, 0.42, 1.7, 0.075, 0.19, 0.075);
  }
}

function health(g, cover) {
  const ochre = "#dca87f";
  const mint = "#688d77";
  terrace(g, 5.75, 4.69, "#cbd8c3");
  for (const x of [-1.3, 1.3]) {
    box(g, ochre, x, 1.36, -0.24, 2.37, 2.58, 2.25);
    hipRoof(cover, x, 2.6, -0.24, 2.47, 2.4, 0.88, "#a36955");
    box(g, "#e5c4a0", x, 0.47, 0.91, 2.4, 0.19, 0.19);
    for (const dx of [-0.54, 0.52]) {
      windowAt(g, x + dx, 1.81, 0.94, 0.52, 0.83, 0, mint);
      windowAt(g, x + dx, 0.95, 0.94, 0.48, 0.51);
    }
  }
  box(g, mint, 0, 0.87, 1.25, 1.62, 1.59, 0.91);
  hipRoof(cover, 0, 1.65, 1.25, 1.82, 1.19, 0.48, "#628577");
  door(g, 0, 0.09, 1.72, "#436e60", 0.72, 1.13);
  for (const x of [-1.68, 1.68]) {
    box(g, "#b0b592", x, 0.17, 1.55, 0.99, 0.22, 0.48);
    for (let i = -1; i <= 1; i++) shrub(g, x + i * 0.31, 1.55, 0.18, 0.25);
  }
  box(g, cream, 0, 1.43, 1.76, 0.33, 0.085, 0.06);
  box(g, cream, 0, 1.43, 1.77, 0.085, 0.33, 0.06);
}

function sawRoof(g, x, y, z, w, depth, rise) {
  const roof = box(g, "#586c70", x, y + rise / 2, z, Math.hypot(w, rise), 0.112, depth);
  roof.rotation.z = Math.atan2(rise, w);
  box(g, "#749392", x + w / 2, y + rise / 2, z, 0.09, rise, depth);
  for (let i = -2; i <= 2; i++)
    box(
      g,
      "#404f53",
      x + w / 2 + 0.051,
      y + rise / 2,
      z + (i * depth) / 5,
      0.055,
      rise + 0.06,
      0.065
    );
  const end = new T.Shape();
  end.moveTo(-w / 2, 0);
  end.lineTo(w / 2, 0);
  end.lineTo(w / 2, rise);
  end.closePath();
  const front = new T.ExtrudeGeometry(end, { depth: 0.075, bevelEnabled: false });
  for (const side of [-1, 1]) piece(g, front, "#b28676", x, y, z + (side * depth) / 2);
}

function work(g, cover) {
  const brick = "#a57368";
  terrace(g, 5.65, 4.7, "#bac3ba");
  box(g, brick, 0, 1.29, -0.24, 4.72, 2.43, 2.73);
  for (let i = -1; i <= 1; i++) sawRoof(cover, i * 1.57, 2.5, -0.24, 1.51, 2.85, 0.72);
  for (const x of [-1.5, 0, 1.5]) {
    box(g, "#ba8973", x, 1.11, 1.16, 1.3, 1.83, 0.14);
    windowAt(g, x, 1.53, 1.25, 0.89, 0.78);
  }
  door(g, -1.53, 0.1, 1.26, "#4e6467", 0.84, 1.05);
  box(g, "#5e7779", 0.86, 0.75, 1.31, 1.53, 1.1, 0.12);
  for (let i = 0; i < 8; i++) box(g, "#6b8586", 0.86, 0.27 + i * 0.13, 1.385, 1.53, 0.024, 0.016);
  windowAt(g, 2.38, 1.56, -0.12, 1.15, 0.88, Math.PI / 2);
  piece(g, cylinder, "#a57060", -1.9, 2.75, -1.4, 0.23, 3.12, 0.23);
  piece(g, cylinder, "#7c5e55", -1.9, 4.34, -1.4, 0.276, 0.17, 0.276);
  for (const x of [0.62, 1.45]) box(g, "#d4ad61", x, 0.22, 1.63, 0.076, 0.31, 0.09);
}

function canopy(g, awnings, x, y, z, width, depth, color) {
  for (const dx of [-width * 0.45, width * 0.45]) {
    for (const dz of [-depth * 0.44, depth * 0.44])
      box(g, "#5e6f5c", x + dx, y / 2, z + dz, 0.095, y, 0.095);
  }
  const fabric = groupAt(awnings, x, y, z);
  const count = 11;
  for (let i = 0; i < count; i++) {
    const px = ((i + 0.5) / count - 0.5) * width;
    const stripe = i % 2 ? "#f2e5bf" : color;
    box(fabric, stripe, px, 0.045, 0, width / count + 0.005, 0.083, depth).rotation.x = 0.1;
    box(fabric, stripe, px, -0.095, depth / 2, width / count + 0.005, 0.14, 0.049);
  }
}

function daily(g, cover) {
  terrace(g, 5.15, 3.76, "#d9d0ad");
  for (const [x, z, color] of [
    [-1.28, -0.1, "#527d61"],
    [1.32, 0.21, "#a2695c"],
  ]) {
    box(g, color, x, 0.46, z, 2.14, 0.82, 1.55);
    for (let i = 0; i < 7; i++)
      box(g, "#bec28f", x - 0.89 + i * 0.3, 0.46, z + 0.788, 0.024, 0.69, 0.025);
    box(g, "#cca174", x, 0.91, z, 2.25, 0.13, 1.62);
    canopy(g, cover, x, 1.84, z, 2.37, 1.93, color);
    for (const dx of [-0.67, -0.15, 0.39]) {
      box(g, "#bb996a", x + dx, 1.02, z + 0.34, 0.42, 0.16, 0.42);
      for (let i = 0; i < 5; i++)
        piece(
          g,
          ball,
          i % 2 ? "#d89452" : "#c16e4b",
          x + dx - 0.12 + (i % 3) * 0.12,
          1.14,
          z + 0.26 + Math.floor(i / 3) * 0.13,
          0.064,
          0.064,
          0.064
        );
    }
  }
  box(g, "#456456", 2.18, 0.59, 1.55, 0.63, 0.76, 0.12).rotation.x = 0.14;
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
  const directory = groupAt(g, -3.72, 0, 0.94);
  for (const x of [-0.44, 0.44]) box(directory, "#45685b", x, 0.69, 0, 0.075, 1.37, 0.088);
  box(directory, "#37594d", 0, 1.12, 0, 1.05, 0.67, 0.1);
  box(directory, "#f5e8cb", 0, 1.12, 0.063, 0.91, 0.52, 0.029);
  for (let i = 0; i < 3; i++) {
    for (const x of [-0.24, 0.19]) {
      box(
        directory,
        ["#a26855", "#627d74", "#b69e68"][i],
        x - 0.1,
        1.26 - i * 0.15,
        0.086,
        0.083,
        0.075,
        0.019
      );
      box(directory, "#9d9c83", x + 0.068, 1.26 - i * 0.15, 0.087, 0.19, 0.026, 0.02);
    }
  }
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

function floor(g, x, z, width, depth, base, surface) {
  box(g, base, x, -0.22, z, width + 0.06, 0.43, depth + 0.06);
  box(g, surface, x, 0.018, z, width, 0.078, depth);
}

function tileFloor(g, x, z, width, depth, size, colors) {
  const columns = Math.floor(width / size);
  const rows = Math.floor(depth / size);
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
      box(
        g,
        colors[(i + j) % colors.length],
        x + (i + 0.5 - columns / 2) * size,
        0.062,
        z + (j + 0.5 - rows / 2) * size,
        size - 0.018,
        0.018,
        size - 0.018
      );
    }
  }
}

function couch(g, x, z, width, color) {
  box(g, color, x, 0.36, z, width, 0.47, 0.98);
  box(g, color, x, 0.75, z - 0.39, width, 0.47, 0.27);
  for (const side of [-1, 1]) {
    box(g, color, x + side * (width / 2 - 0.11), 0.6, z, 0.22, 0.35, 0.98);
    box(g, wood, x + side * (width / 2 - 0.18), 0.13, z, 0.085, 0.27, 0.73);
  }
  for (let i = -1; i <= 1; i++) {
    box(g, "#d4b576", x + i * width * 0.24, 0.62, z + 0.07, width * 0.22, 0.11, 0.65);
    box(
      g,
      i % 2 ? "#e5c494" : "#b87b62",
      x + i * width * 0.24,
      0.78,
      z - 0.26,
      0.38,
      0.31,
      0.16
    ).rotation.z = i * 0.24;
  }
}

function chair(g, x, z, rotY = 0, color = "#8b694d") {
  const seat = groupAt(g, x, 0, z);
  seat.rotation.y = rotY;
  box(seat, color, 0, 0.46, 0, 0.48, 0.075, 0.46);
  box(seat, color, 0, 0.72, -0.2, 0.48, 0.46, 0.075).rotation.x = -0.1;
  for (const dx of [-0.19, 0.19]) {
    for (const dz of [-0.18, 0.18]) box(seat, "#6d503c", dx, 0.23, dz, 0.055, 0.45, 0.055);
  }
}

function laptop(g, x, y, z, rotY = 0, screenColor = "#8fb8ac") {
  const computer = groupAt(g, x, y, z);
  computer.rotation.y = rotY;
  box(computer, "#404f4c", 0, 0.018, 0.02, 0.44, 0.032, 0.31);
  box(computer, "#667470", 0, 0.036, 0.03, 0.34, 0.008, 0.18);
  const lid = box(computer, "#404f4c", 0, 0.16, -0.135, 0.44, 0.29, 0.028);
  lid.rotation.x = -0.18;
  const screen = box(computer, screenColor, 0, 0.16, -0.118, 0.38, 0.23, 0.012);
  screen.rotation.x = -0.18;
}

function suitcase(g, x, y, z, rotY = 0, color = "#b68360") {
  const bag = groupAt(g, x, y, z);
  bag.rotation.y = rotY;
  box(bag, color, 0, 0.42, 0, 0.54, 0.64, 0.28);
  box(bag, "#8c5c42", 0, 0.42, 0, 0.56, 0.075, 0.3);
  box(bag, cream, 0.1, 0.52, 0.152, 0.17, 0.12, 0.018);
  rod(bag, "#404f4c", [-0.1, 0.74, -0.05], [-0.1, 1.08, -0.05], 0.019);
  rod(bag, "#404f4c", [0.1, 0.74, -0.05], [0.1, 1.08, -0.05], 0.019);
  box(bag, dark, 0, 1.09, -0.05, 0.26, 0.05, 0.05);
  for (const dx of [-0.18, 0.18]) piece(bag, cylinder, dark, dx, 0.06, 0, 0.055, 0.065, 0.055);
}

function figure(parent, opts) {
  const {
    x = 0,
    y = 0,
    z = 0,
    rotY = 0,
    shirt = "#b06d52",
    pants = "#445058",
    skin = "#b9855f",
    hair = "#3e3129",
    pose = "stand",
    seatY = 0.49,
    backpack = false,
    scarf = null,
    hijab = null,
    labCoat = false,
    gradCap = false,
  } = opts;

  const root = groupAt(parent, x, y, z);
  root.rotation.y = rotY;
  const seated = pose === "sit" || pose === "phone";
  const hipY = seated ? seatY : 0.68;

  if (seated) {
    const kneeZ = 0.34;
    const shinH = Math.max(0.18, seatY - 0.1);
    for (const side of [-1, 1]) {
      const dx = side * 0.115;
      box(root, pants, dx, seatY + 0.02, 0.17, 0.135, 0.13, 0.36);
      box(root, pants, dx, 0.09 + shinH / 2, kneeZ, 0.125, shinH, 0.13);
      box(root, dark, dx, 0.075, kneeZ + 0.06, 0.14, 0.11, 0.23);
    }
  } else {
    const stride = pose === "walk" ? 0.14 : 0.035;
    for (const side of [-1, 1]) {
      const dx = side * 0.11;
      const dz = side * stride;
      rod(root, pants, [dx, 0.11, dz], [dx, hipY, 0], 0.064);
      box(root, dark, dx, 0.08, dz + 0.055, 0.14, 0.11, 0.24);
    }
  }

  const upper = groupAt(root, 0, hipY, 0);
  const bodyColor = labCoat ? "#f2efe4" : shirt;
  box(upper, bodyColor, 0, 0.28, 0, 0.35, 0.52, 0.23);
  if (labCoat) {
    box(upper, shirt, 0, 0.33, 0.12, 0.11, 0.38, 0.025);
    box(upper, "#f2efe4", 0, -0.05, -0.02, 0.36, 0.22, 0.24);
  }
  if (scarf) {
    box(upper, scarf, 0, 0.54, 0.015, 0.38, 0.11, 0.27);
    box(upper, scarf, 0.1, 0.4, 0.14, 0.11, 0.26, 0.05);
  }
  if (backpack) {
    box(upper, "#bd9265", 0, 0.3, -0.17, 0.29, 0.38, 0.14);
    box(upper, "#966b4c", 0, 0.37, -0.245, 0.2, 0.14, 0.035);
  }

  const head = groupAt(upper, 0, 0.69, 0);
  piece(head, ball, skin, 0, 0, 0, 0.15, 0.168, 0.15);
  if (hijab) {
    piece(head, ball, hijab, 0, 0.032, -0.026, 0.172, 0.18, 0.17);
    box(head, hijab, 0, -0.12, -0.018, 0.28, 0.13, 0.22);
  } else {
    piece(head, ball, hair, 0, 0.064, -0.025, 0.158, 0.125, 0.155);
  }
  if (gradCap) {
    box(head, dark, 0, 0.17, 0, 0.34, 0.04, 0.34, 0.32);
    piece(head, cylinder, dark, 0, 0.125, 0, 0.115, 0.08, 0.115);
    rod(head, "#d4ad67", [0.14, 0.17, 0.11], [0.2, 0.04, 0.16], 0.018);
  }

  const armCol = labCoat ? "#f2efe4" : shirt;
  const rArm = groupAt(upper, 0.21, 0.47, 0);
  const lArm = groupAt(upper, -0.21, 0.47, 0);

  if (pose === "phone") {
    rod(rArm, armCol, [0, 0, 0], [0.1, -0.1, 0.13], 0.05);
    rod(rArm, armCol, [0.1, -0.1, 0.13], [-0.02, 0.18, 0.13], 0.047);
    box(rArm, dark, -0.04, 0.22, 0.15, 0.055, 0.155, 0.09);
    rod(lArm, armCol, [0, 0, 0], [-0.03, -0.19, 0.25], 0.048);
  } else if (pose === "handover") {
    rod(rArm, armCol, [0, 0, 0], [0.02, -0.14, 0.33], 0.048);
    rod(lArm, armCol, [0, 0, 0], [-0.02, -0.17, 0.27], 0.048);
  } else if (pose === "point") {
    rod(rArm, armCol, [0, 0, 0], [0.16, 0.22, 0.27], 0.048);
    rod(lArm, armCol, [0, 0, 0], [-0.05, -0.28, 0.08], 0.048);
  } else if (pose === "readLetter") {
    rod(rArm, armCol, [0, 0, 0], [-0.04, -0.11, 0.3], 0.048);
    rod(lArm, armCol, [0, 0, 0], [0.04, -0.11, 0.3], 0.048);
  } else if (pose === "celebrate") {
    rod(rArm, armCol, [0, 0, 0], [0.13, 0.31, 0.12], 0.048);
    rod(lArm, armCol, [0, 0, 0], [-0.06, -0.14, 0.26], 0.048);
  } else if (pose === "sit") {
    rod(rArm, armCol, [0, 0, 0], [-0.02, -0.19, 0.29], 0.048);
    rod(lArm, armCol, [0, 0, 0], [0.02, -0.19, 0.29], 0.048);
  } else {
    const swing = pose === "walk" ? 0.13 : 0.05;
    rod(rArm, armCol, [0, 0, 0], [0.06, -0.3, -swing], 0.048);
    rod(lArm, armCol, [0, 0, 0], [-0.06, -0.3, swing], 0.048);
  }

  return root;
}

function guideObject(layer, id, x, y, z, pinHeight) {
  const object = groupAt(layer, x, y, z);
  layer.userData.guides.set(id, { object, anchor: new T.Vector3(x, pinHeight, z) });
  return object;
}

function printedLines(g, x, y, z, width, count, color = "#8b978a") {
  for (let i = 0; i < count; i++) {
    box(g, color, x - i * width * 0.045, y - i * 0.088, z, width * (1 - 0.15 * i), 0.022, 0.01);
  }
}

function flatRoom(g, targets) {
  floor(g, 0, 0, 11.4, 7.8, "#ad7a5e", "#d9ab84");
  tileFloor(g, 3.6, -1.8, 4.0, 4.0, 0.42, ["#e9d8b8", "#b9b4a7"]);
  for (let i = 0; i < 31; i++)
    box(g, i % 2 ? "#dfb28c" : "#d4a47f", -5.52 + i * 0.228, 0.064, 0, 0.212, 0.015, 7.75);
  for (let i = 0; i < 18; i++)
    box(g, i % 2 ? "#dfb28c" : "#d4a47f", 1.66 + i * 0.228, 0.064, 2.05, 0.212, 0.015, 3.62);
  box(g, "#f1d9b5", 0, 1.25, -3.82, 11.4, 2.5, 0.23);
  box(g, "#e5b69a", -5.6, 1.25, -1.05, 0.22, 2.5, 5.5);
  box(g, "#e2b199", 1.55, 0.9, -2.35, 0.2, 1.8, 2.75);
  box(g, cream, 1.55, 1.84, -2.35, 0.3, 0.1, 2.8);
  windowAt(g, -3.15, 1.78, -3.68, 1.55, 1.04, 0, "#7b9276");
  windowAt(g, 3.65, 1.78, -3.68, 1.45, 0.94);
  bookshelf(g, 0.12, -3.42, "#65917e");
  box(g, "#a65f4d", -2.95, 0.091, -0.25, 3.85, 0.026, 2.95);
  for (let i = 0; i < 9; i++) box(g, "#e3b477", -4.55 + i * 0.4, 0.109, -0.25, 0.052, 0.008, 2.75);
  for (const x of [2.25, 3.15, 4.05, 4.95]) {
    box(g, "#748b71", x, 0.46, -3.26, 0.84, 0.83, 0.92);
    box(g, cream, x, 0.91, -3.26, 0.89, 0.115, 1.0);
    box(g, wood, x, 0.61, -2.77, 0.19, 0.043, 0.052);
  }
  box(g, "#697d76", 3.16, 0.979, -3.2, 0.48, 0.016, 0.49);
  rod(g, "#789186", [3.43, 0.97, -3.52], [3.43, 1.26, -3.52], 0.033);
  rod(g, "#789186", [3.43, 1.26, -3.52], [3.18, 1.26, -3.42], 0.028);
  herbPot(g, -4.92, -3.15);

  // 1. Late-night room search on the couch with a laptop and pinned city map.
  const hunt = guideObject(targets, "find-a-room", -3.15, 0, -0.85, 2.6);
  couch(hunt, 0, -1.65, 2.85, "#5b826d");
  figure(hunt, {
    x: -0.22,
    z: -1.42,
    rotY: 0.12,
    shirt: "#b06d52",
    pose: "sit",
    seatY: 0.62,
    skin: "#c99772",
  });
  box(hunt, wood, 0, 0.42, 0.52, 1.72, 0.11, 1.14);
  for (const dx of [-0.66, 0.66]) box(hunt, "#7c523c", dx, 0.21, 0.52, 0.1, 0.4, 0.9);
  laptop(hunt, -0.36, 0.48, 0.42, 0.16, "#8fb8ac");
  box(hunt, "#f5ead0", 0.36, 0.486, 0.56, 0.82, 0.025, 0.72);
  box(hunt, "#78a5a1", 0.36, 0.504, 0.56, 0.74, 0.014, 0.12, 0.18);
  for (const [px, pz, col] of [
    [0.14, 0.38, "#a85d55"],
    [0.42, 0.72, "#d4ad67"],
    [0.62, 0.42, "#5b826d"],
  ]) {
    piece(hunt, cylinder, "#404f4c", px, 0.57, pz, 0.018, 0.14, 0.018);
    piece(hunt, ball, col, px, 0.66, pz, 0.056, 0.056, 0.056);
  }
  piece(hunt, cylinder, cream, -0.68, 0.55, 0.82, 0.06, 0.12, 0.06);

  // 2. Flatshare viewing & application folder handover across a small table.
  const apply = guideObject(targets, "rental-application", -0.65, 0, 2.25, 2.45);
  box(apply, "#c8956a", 0, 0.7, 0, 1.16, 0.09, 0.82);
  for (const dx of [-0.46, 0.46]) {
    for (const dz of [-0.3, 0.3]) box(apply, "#7c523c", dx, 0.35, dz, 0.07, 0.7, 0.07);
  }
  figure(apply, {
    x: -0.9,
    z: 0.1,
    rotY: Math.PI / 2 - 0.12,
    shirt: "#5d7287",
    pose: "handover",
    backpack: true,
    skin: "#b9855f",
  });
  figure(apply, {
    x: 0.88,
    z: -0.05,
    rotY: -Math.PI / 2 + 0.12,
    shirt: "#d0a754",
    pose: "handover",
    skin: "#c99772",
    hair: "#544033",
  });
  box(apply, "#a65f4d", -0.1, 0.775, 0.06, 0.5, 0.065, 0.38, 0.14);
  box(apply, "#dae5c9", 0.2, 0.77, -0.06, 0.38, 0.032, 0.46, -0.12);
  box(apply, "#5b826d", 0.2, 0.794, -0.04, 0.14, 0.016, 0.14);

  // 3. Entryway corkboard with warning checklist and a newcomer checking a clipboard.
  const viewing = guideObject(targets, "rental-viewing-and-scams", 1.65, 0, -0.25, 2.75);
  box(viewing, "#d5a284", -0.1, 0.1, 0.02, 1.85, 0.15, 0.5);
  box(viewing, "#e1b599", -0.1, 1.0, 0.02, 1.7, 1.94, 0.2);
  box(viewing, cream, -0.1, 1.98, 0.02, 1.78, 0.11, 0.28);
  box(viewing, "#94694e", -0.12, 1.4, 0.155, 1.28, 0.92, 0.09);
  box(viewing, "#b6916e", -0.12, 1.41, 0.21, 1.16, 0.8, 0.025);
  box(viewing, "#fff3d4", -0.34, 1.43, 0.236, 0.48, 0.62, 0.024).rotation.z = 0.08;
  box(viewing, "#5b826d", -0.36, 1.62, 0.254, 0.3, 0.09, 0.013);
  printedLines(viewing, -0.35, 1.47, 0.254, 0.3, 3);
  box(viewing, "#f3ded1", 0.22, 1.38, 0.236, 0.44, 0.52, 0.024).rotation.z = -0.07;
  box(viewing, "#a85d55", 0.22, 1.54, 0.254, 0.28, 0.11, 0.013);
  box(viewing, "#a85d55", 0.22, 1.36, 0.254, 0.055, 0.17, 0.013);
  piece(viewing, ball, "#a85d55", 0.22, 1.22, 0.254, 0.032, 0.032, 0.016);
  figure(viewing, {
    x: 0.72,
    z: 0.68,
    rotY: -0.78,
    shirt: "#69759b",
    pose: "readLetter",
    hijab: "#d8bc85",
    skin: "#c99772",
  });
  box(viewing, "#8f654b", 0.45, 1.04, 0.44, 0.28, 0.36, 0.032, -0.78);
  box(viewing, "#fff3d4", 0.44, 1.04, 0.46, 0.22, 0.28, 0.02, -0.78);

  // 4. Kitchen table contract signing, moving box, and brass key handover.
  const contract = guideObject(targets, "rental-contract", 3.65, 0, 1.9, 2.4);
  box(contract, "#c88f64", 0, 0.7, 0, 1.52, 0.1, 1.08);
  for (const dx of [-0.62, 0.62]) {
    for (const dz of [-0.42, 0.42]) box(contract, "#7c523c", dx, 0.35, dz, 0.08, 0.7, 0.08);
  }
  box(contract, "#fff4d9", -0.26, 0.768, 0.04, 0.48, 0.024, 0.62, 0.08);
  box(contract, "#a65f4d", -0.28, 0.786, -0.16, 0.32, 0.012, 0.08, 0.08);
  for (let i = 0; i < 3; i++)
    box(contract, "#8b978a", -0.26, 0.785, -0.02 + i * 0.1, 0.34, 0.01, 0.026, 0.08);
  box(contract, "#c9a072", 1.24, 0.29, 0.45, 0.64, 0.56, 0.58, 0.2);
  box(contract, "#a87e54", 1.24, 0.575, 0.45, 0.66, 0.036, 0.12, 0.2);
  figure(contract, {
    x: 0.72,
    z: -0.75,
    rotY: -0.52,
    shirt: "#5f7c64",
    pose: "handover",
    skin: "#c99772",
    hair: "#8c8982",
  });
  figure(contract, {
    x: -0.82,
    z: 0.62,
    rotY: 2.38,
    shirt: "#92584d",
    pose: "handover",
    skin: "#b9855f",
  });
  const keys = groupAt(contract, 0.24, 0.84, 0.06);
  piece(keys, new T.TorusGeometry(0.11, 0.022, 8, 18), "#c89958", 0, 0.02, 0).rotation.x =
    Math.PI / 2;
  box(keys, "#d4ad67", 0.15, 0.02, 0.02, 0.24, 0.035, 0.045, -0.15);
  box(keys, "#d4ad67", 0.24, 0.02, 0.07, 0.055, 0.035, 0.09, -0.15);
  contract.userData.reveal = keys;
}

function civicRoom(g, targets) {
  floor(g, 0, 0, 13.0, 8.8, "#979384", "#d5c7b1");
  tileFloor(g, 0, 0, 13.0, 8.8, 0.58, ["#e5d6be", "#b5aea4"]);
  box(g, "#b29183", 0, 1.85, -4.25, 13.0, 3.68, 0.24);
  box(g, "#e1cbb0", 0, 3.68, -4.21, 13.0, 0.16, 0.34);
  for (const x of [-4.65, -1.55, 1.55, 4.65]) {
    box(g, "#7d6968", x, 1.45, -4.11, 1.72, 2.76, 0.05);
    arch(g, "#e6d5bd", x, 0.09, -4.05, 1.48, 2.15, 0.22, true);
    for (let i = -2; i <= 2; i++) box(g, "#b78b6e", x + i * 0.26, 1.15, -4.0, 0.2, 1.24, 0.12);
  }
  for (const [x, z] of [
    [-6.05, -0.35],
    [6.05, -1.95],
  ]) {
    piece(g, cylinder, "#e6d3b9", x, 1.56, z, 0.2, 3.04, 0.2);
    box(g, "#d9c2aa", x, 0.23, z, 0.52, 0.32, 0.52);
    box(g, "#d9c2aa", x, 3.06, z, 0.5, 0.22, 0.5);
    rod(g, "#d2ae8a", [x, 3.08, z], [x, 3.68, -4.2], 0.064);
  }
  for (const x of [-1.55, 0, 1.55]) {
    piece(g, cylinder, "#a78050", x, 0.35, 3.65, 0.042, 0.58, 0.042);
    piece(g, cylinder, "#8d744e", x, 0.09, 3.65, 0.135, 0.07, 0.135);
    piece(g, ball, "#b79b65", x, 0.67, 3.65, 0.075, 0.075, 0.075);
  }
  for (const x of [-0.775, 0.775]) {
    const points = [
      new T.Vector3(x - 0.775, 0.62, 3.65),
      new T.Vector3(x, 0.45, 3.65),
      new T.Vector3(x + 0.775, 0.62, 3.65),
    ];
    piece(
      g,
      new T.TubeGeometry(new T.CatmullRomCurve3(points), 12, 0.036, 6, false),
      "#a16c6c",
      0,
      0,
      0
    );
  }
  box(g, "#945f62", 0, 0.093, 1.05, 4.1, 0.023, 3.6);
  for (const x of [-1.85, 1.85]) box(g, "#d1a878", x, 0.11, 1.05, 0.056, 0.009, 3.4);

  // 1. Newly arrived traveler with backpack and rolling suitcase beside a 4-step arrival board.
  const arrival = guideObject(targets, "first-30-days-munich", -4.25, 0, 2.25, 2.65);
  for (const px of [-0.88, 0.34]) box(arrival, "#7c5c4a", px, 0.96, -0.52, 0.1, 1.86, 0.1);
  box(arrival, "#7c5c4a", -0.27, 1.48, -0.52, 1.38, 0.96, 0.12);
  box(arrival, "#f5ead0", -0.27, 1.48, -0.45, 1.24, 0.82, 0.03);
  box(arrival, "#5b4e83", -0.27, 1.79, -0.43, 1.18, 0.15, 0.02);
  const stepColors = ["#a85d55", "#d4ad67", "#5b826d", "#54749a"];
  for (let i = 0; i < 4; i++) {
    const sy = 1.61 - i * 0.155;
    box(arrival, stepColors[i], -0.71, sy, -0.428, 0.11, 0.1, 0.022);
    box(arrival, "#6f7b76", -0.18, sy, -0.428, 0.78 - (i % 2) * 0.12, 0.042, 0.016);
  }
  figure(arrival, {
    x: 0.22,
    z: 0.48,
    rotY: Math.PI - 0.35,
    shirt: "#a97846",
    pose: "walk",
    backpack: true,
    skin: "#b9855f",
  });
  suitcase(arrival, 0.86, 0, 0.56, 0.35, "#b68360");

  // 2. Arch 1: Staffed address registration counter with glowing queue display and waiting bench.
  const anm = guideObject(targets, "anmeldung-registration", -4.65, 0, -2.25, 3.0);
  box(anm, "#8c7262", 0, 0.56, -0.58, 1.8, 1.06, 0.74);
  box(anm, "#e1cbb0", 0, 1.11, -0.58, 1.9, 0.1, 0.82);
  box(anm, dark, 0, 2.48, -1.3, 1.5, 0.46, 0.16);
  box(anm, "#354b4d", 0, 2.48, -1.21, 1.36, 0.34, 0.02);
  for (let i = 0; i < 3; i++) box(anm, "#e3b477", -0.4 + i * 0.26, 2.48, -1.19, 0.18, 0.22, 0.02);
  box(anm, "#a85d55", 0.42, 2.48, -1.19, 0.24, 0.22, 0.02);
  box(anm, "#725a4e", 0.36, 1.24, -0.46, 0.14, 0.16, 0.14);
  piece(anm, cylinder, "#a65f4d", 0.36, 1.38, -0.46, 0.045, 0.15, 0.045);
  box(anm, "#445058", 0.6, 1.18, -0.48, 0.22, 0.04, 0.18);
  figure(anm, {
    x: -0.08,
    z: -1.12,
    rotY: 0,
    shirt: "#5d7287",
    pose: "stand",
    skin: "#c99772",
    hair: "#7a756e",
  });
  box(anm, wood, 0, 0.4, 0.98, 1.55, 0.1, 0.54);
  for (const dx of [-0.62, 0.62]) box(anm, "#7c523c", dx, 0.2, 0.98, 0.09, 0.4, 0.46);
  figure(anm, {
    x: -0.15,
    z: 0.92,
    rotY: Math.PI,
    shirt: "#5b826d",
    pose: "sit",
    seatY: 0.45,
    skin: "#b9855f",
  });
  box(anm, cream, -0.15, 0.95, 0.56, 0.32, 0.38, 0.03);
  printedLines(anm, -0.15, 1.04, 0.54, 0.22, 3, "#5b826d");

  // 3. Arch 2: Brass mail pigeonhole wall with sliding white tax-ID letter and student.
  const taxMail = guideObject(targets, "registration-documents-and-tax-id", -1.55, 0, -2.55, 2.95);
  box(taxMail, "#725a4e", 0, 1.28, -1.02, 1.54, 1.62, 0.38);
  box(taxMail, "#b58e70", 0, 2.13, -1.0, 1.62, 0.1, 0.44);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      box(taxMail, "#d4ad67", -0.44 + c * 0.44, 0.8 + r * 0.44, -0.82, 0.36, 0.34, 0.05);
      box(taxMail, "#554a45", -0.44 + c * 0.44, 0.88 + r * 0.44, -0.785, 0.24, 0.045, 0.02);
    }
  }
  const taxLetter = groupAt(taxMail, -0.44, 1.32, -0.64);
  box(taxLetter, "#fff8ea", 0, 0, 0, 0.34, 0.035, 0.26).rotation.x = -0.08;
  box(taxLetter, "#758c75", -0.08, 0.024, 0.04, 0.12, 0.01, 0.08);
  taxMail.userData.reveal = taxLetter;
  figure(taxMail, {
    x: 0.32,
    z: 0.38,
    rotY: -2.4,
    shirt: "#d0a754",
    pose: "readLetter",
    skin: "#c99772",
    hijab: "#92584d",
  });
  box(taxMail, "#fff8ea", 0.06, 1.08, 0.12, 0.36, 0.25, 0.03, -2.4);
  box(taxMail, "#dae5c9", 0.09, 1.05, 0.15, 0.32, 0.22, 0.022, -2.25);

  // 4. Arch 3: Biometric residence permit counter, fingerprint pad, and rose/sky permit card.
  const permit = guideObject(targets, "student-permit-application", 1.55, 0, -2.45, 3.0);
  box(permit, "#8c7262", 0, 0.56, -0.58, 1.8, 1.06, 0.74);
  box(permit, "#e1cbb0", 0, 1.11, -0.58, 1.9, 0.1, 0.82);
  box(permit, "#404f4c", -0.48, 1.2, -0.46, 0.3, 0.085, 0.36);
  box(permit, "#8eaab3", -0.48, 1.25, -0.46, 0.2, 0.022, 0.24);
  figure(permit, {
    x: 0.08,
    z: -1.14,
    rotY: 0,
    shirt: "#694f61",
    pose: "handover",
    skin: "#c99772",
  });
  figure(permit, {
    x: 0.06,
    z: 0.56,
    rotY: Math.PI,
    shirt: "#3d6299",
    pose: "handover",
    backpack: true,
    skin: "#9a6847",
  });
  const eatCard = groupAt(permit, 0.1, 1.22, -0.26);
  box(eatCard, "#cf9fa2", 0, 0, 0, 0.44, 0.032, 0.29);
  box(eatCard, "#8eaab3", 0, 0.022, -0.09, 0.42, 0.015, 0.08);
  box(eatCard, "#d4ad67", 0.12, 0.024, 0.03, 0.095, 0.015, 0.075);
  permit.userData.reveal = eatCard;

  // 5. Front-right: Departure gate podium, carry-on suitcase, and tri-fold sage travel slip.
  const travel = guideObject(targets, "permit-travel-and-next", 4.25, 0, 2.15, 2.6);
  box(travel, "#5d7287", 0.78, 0.65, -0.35, 0.82, 1.26, 0.68);
  box(travel, cream, 0.78, 1.31, -0.35, 0.88, 0.08, 0.74);
  box(travel, "#5d7287", 0.78, 1.84, -0.58, 0.96, 0.62, 0.12);
  box(travel, "#f4e3bf", 0.78, 1.84, -0.5, 0.84, 0.5, 0.025);
  box(travel, "#5b826d", 0.78, 1.84, -0.478, 0.44, 0.08, 0.02, 0.35);
  box(travel, "#5b826d", 0.76, 1.84, -0.478, 0.12, 0.36, 0.02, 0.35);
  figure(travel, {
    x: -0.22,
    z: 0.24,
    rotY: 0.88,
    shirt: "#92584d",
    pose: "readLetter",
    skin: "#b9855f",
  });
  suitcase(travel, -0.88, 0, 0.46, 0.45, "#5d7287");
  const fikt = groupAt(travel, 0.06, 1.04, 0.02);
  fikt.rotation.y = 0.88;
  box(fikt, "#9bc1a8", -0.15, 0, 0, 0.16, 0.28, 0.026, 0.26);
  box(fikt, "#82ab9b", 0, 0, 0.02, 0.16, 0.28, 0.026);
  box(fikt, "#9bc1a8", 0.15, 0, 0, 0.16, 0.28, 0.026, -0.26);

  // 6. Arch 4: Consultation desk with advisor, student, twin diverging trays, and mortarboard.
  const change = guideObject(targets, "change-or-leave-studies", 4.65, 0, -2.15, 2.85);
  box(change, "#a67e5e", 0, 0.68, 0, 1.46, 0.09, 0.94);
  for (const dx of [-0.58, 0.58]) {
    for (const dz of [-0.36, 0.36]) box(change, "#7c523c", dx, 0.34, dz, 0.075, 0.68, 0.075);
  }
  chair(change, 0.12, -0.84, 0, "#7c523c");
  chair(change, -0.08, 0.84, Math.PI, "#7c523c");
  figure(change, {
    x: 0.12,
    z: -0.82,
    rotY: 0,
    shirt: "#72878a",
    pose: "sit",
    seatY: 0.49,
    skin: "#c99772",
  });
  figure(change, {
    x: -0.08,
    z: 0.82,
    rotY: Math.PI,
    shirt: "#b68360",
    pose: "sit",
    seatY: 0.49,
    backpack: true,
    skin: "#b9855f",
  });
  box(change, "#a85d55", -0.36, 0.76, 0.04, 0.44, 0.07, 0.46, 0.16);
  box(change, "#5b826d", 0.34, 0.76, 0.04, 0.44, 0.07, 0.46, -0.16);
  box(change, "#d4ad67", 0, 0.79, 0.04, 0.36, 0.03, 0.075);
  box(change, dark, -0.5, 0.82, -0.26, 0.24, 0.03, 0.24, 0.45);
}

function clinicRoom(g, targets) {
  floor(g, 0, 0, 11.2, 7.2, "#829387", "#bdc0a9");
  tileFloor(g, 0, 0, 11.2, 7.2, 0.48, ["#d9ddd0", "#acc4b7"]);
  box(g, "#c6ddd0", 0, 1.32, -3.5, 11.2, 2.64, 0.22);
  box(g, "#6d9a89", 0, 0.68, -3.36, 11.2, 1.34, 0.075);
  box(g, "#f0e5c8", 0, 1.36, -3.31, 11.2, 0.075, 0.085);
  windowAt(g, -3.75, 1.88, -3.28, 1.7, 0.96);
  windowAt(g, 2.95, 1.88, -3.28, 1.95, 0.96);
  herbPot(g, -4.95, 2.45);
  for (const [x, z] of [
    [1.45, -3.0],
    [1.45, 0.15],
    [4.85, -3.0],
  ])
    rod(g, "#859994", [x, 0.08, z], [x, 2.52, z], 0.036);
  rod(g, "#859994", [1.45, 2.52, 0.15], [1.45, 2.52, -3.0], 0.038);
  rod(g, "#859994", [1.45, 2.52, -3.0], [4.85, 2.52, -3.0], 0.038);
  for (let i = 0; i < 20; i++)
    box(
      g,
      i % 2 ? "#89ab9b" : "#a8c4ac",
      1.45 + (i % 2) * 0.046,
      1.54,
      -2.9 + i * 0.155,
      0.082,
      1.86,
      0.158
    );

  // Ambient examination bay (non-clickable scene dressing): stretcher + doctor with clipboard.
  const stretcher = groupAt(g, 3.65, 0, -1.25);
  box(stretcher, "#638d80", 0, 0.49, 0, 1.14, 0.19, 2.38);
  box(stretcher, "#dce9d9", 0, 0.65, 0, 1.1, 0.17, 2.3);
  box(stretcher, cream, 0, 0.81, -0.82, 0.88, 0.15, 0.44).rotation.x = 0.12;
  for (const x of [-0.41, 0.41]) {
    for (const z of [-0.78, 0.78]) {
      box(stretcher, "#879d91", x, 0.31, z, 0.085, 0.44, 0.085);
      piece(stretcher, ball, dark, x, 0.11, z, 0.075, 0.07, 0.068);
    }
  }
  figure(g, {
    x: 2.35,
    z: -0.45,
    rotY: 0.75,
    shirt: "#528579",
    labCoat: true,
    pose: "readLetter",
    skin: "#c99772",
    hair: "#59483b",
  });
  box(g, "#8f654b", 2.66, 1.05, -0.22, 0.28, 0.36, 0.032, 0.75);
  box(g, cream, 2.67, 1.05, -0.2, 0.22, 0.28, 0.02, 0.75);

  // 1. Waiting-room student in a scarf calling a doctor with health card & leaflet rack.
  const care = guideObject(targets, "student-health-insurance", -1.75, 0, -0.15, 2.72);
  for (const cx of [-1.85, -0.8, 0.25]) {
    box(care, "#78988b", cx, 0.48, -1.45, 0.72, 0.13, 0.66);
    box(care, "#78988b", cx, 0.82, -1.73, 0.72, 0.58, 0.14).rotation.x = -0.12;
    for (const dx of [-0.25, 0.25]) {
      for (const dz of [-0.22, 0.22])
        box(care, "#82918b", cx + dx, 0.26, -1.45 + dz, 0.048, 0.46, 0.048);
    }
  }
  // Framed clinic wall notice with medical cross emblem on solid wall between windows.
  box(care, "#528579", 0.65, 1.92, -3.14, 1.48, 0.92, 0.08);
  box(care, "#f0f4ea", 0.65, 1.92, -3.08, 1.34, 0.78, 0.03);
  box(care, "#a85d55", 0.33, 1.92, -3.05, 0.36, 0.1, 0.02);
  box(care, "#a85d55", 0.33, 1.92, -3.05, 0.1, 0.36, 0.02);
  printedLines(care, 0.95, 2.04, -3.05, 0.52, 3, "#528579");
  figure(care, {
    x: -0.8,
    z: -1.38,
    rotY: 0.12,
    shirt: "#5d7287",
    scarf: "#a85d55",
    pose: "phone",
    seatY: 0.53,
    skin: "#b9855f",
  });
  const healthCard = groupAt(care, -1.04, 0.96, -0.88);
  box(healthCard, "#528579", 0, 0, 0, 0.34, 0.22, 0.03, 0.32);
  box(healthCard, "#d4ad67", 0.06, 0.01, 0.018, 0.09, 0.07, 0.015, 0.32);
  care.userData.reveal = healthCard;
  // Upright leaflet rack stocked with patient brochures.
  const rack = groupAt(care, 1.55, 0, 1.35);
  box(rack, "#629283", 0, 0.13, 0.1, 1.44, 0.14, 0.56);
  for (const x of [-0.63, 0.63]) rod(rack, "#748f88", [x, 0.18, 0.13], [x, 1.88, -0.18], 0.041);
  const face = groupAt(rack, 0, 1.09, -0.04);
  face.rotation.x = -0.16;
  box(face, "#82ab9b", 0, 0, 0, 1.44, 1.62, 0.12);
  box(face, "#e0ead8", 0, 0.62, 0.072, 1.28, 0.24, 0.04);
  box(face, "#528579", 0, 0.622, 0.101, 0.25, 0.056, 0.014);
  box(face, "#528579", 0, 0.622, 0.101, 0.056, 0.168, 0.014);
  for (const y of [-0.45, 0.075]) {
    for (const x of [-0.42, 0, 0.42]) {
      box(face, "#e8ead5", x, y + 0.08, 0.092, 0.31, 0.42, 0.07);
      box(face, x === 0 ? "#719f89" : "#a5ba93", x, y + 0.19, 0.134, 0.23, 0.105, 0.013);
      printedLines(face, x, y + 0.08, 0.136, 0.22, 2);
    }
    box(face, "#55887b", 0, y - 0.085, 0.16, 1.36, 0.12, 0.18);
  }
}

function lectureRoom(g, targets) {
  floor(g, 0, 0, 12.6, 8.4, "#ba8864", "#d5ad84");
  box(g, "#ead0a4", 0, 1.56, -4.08, 12.56, 3.12, 0.23);
  box(g, "#d5b48a", -6.18, 1.38, -1.0, 0.22, 2.74, 6.1);
  for (const z of [-2.9, -1.65, -0.4]) windowAt(g, -6.05, 1.88, z, 0.74, 1.12, Math.PI / 2);
  for (const x of [-4.2, -1.45, 1.45, 4.2]) {
    box(g, "#d6bb92", x, 2.86, -3.9, 1.74, 0.26, 0.24);
    rod(g, "#dfc292", [x, 2.86, -3.94], [x, 2.86, -3.5], 0.036);
  }
  box(g, "#ba8760", 0, 0.15, -2.72, 11.4, 0.22, 2.35);
  for (let row = 0; row < 3; row++) {
    const z = -0.35 + row * 1.06;
    const elevation = 0.12 + row * 0.2;
    for (const x of [-3.75, 3.75]) {
      box(g, "#bd956e", x, elevation / 2, z, 3.6, elevation, 0.98);
      for (let i = 0; i < 4; i++) {
        const seat = x - 1.14 + i * 0.76;
        box(g, "#a86153", seat, elevation + 0.29, z + 0.12, 0.5, 0.115, 0.46);
        box(g, "#985147", seat, elevation + 0.51, z + 0.34, 0.5, 0.46, 0.12).rotation.x = -0.12;
        box(g, "#736050", seat + 0.28, elevation + 0.31, z + 0.18, 0.055, 0.3, 0.34);
      }
    }
  }

  // 1. Left dais: Enrolment desk where registrar hands a student ID card to a newcomer.
  const enrol = guideObject(targets, "university-enrollment", -4.35, 0.26, -2.55, 2.82);
  box(enrol, "#8f654b", 0, 0.5, -0.35, 1.56, 0.96, 0.72);
  box(enrol, "#b38e63", 0, 1.0, -0.35, 1.66, 0.09, 0.8);
  box(enrol, "#8f654b", 0, 1.92, -1.36, 1.72, 0.62, 0.09);
  box(enrol, "#f4e3bf", 0, 1.92, -1.3, 1.58, 0.48, 0.025);
  box(enrol, "#76551d", 0, 2.08, -1.28, 1.48, 0.11, 0.018);
  printedLines(enrol, 0, 1.93, -1.28, 1.05, 2, "#76551d");
  figure(enrol, {
    x: 0.12,
    z: -0.94,
    rotY: 0,
    shirt: "#76551d",
    pose: "handover",
    skin: "#c99772",
  });
  figure(enrol, {
    x: -0.05,
    z: 0.58,
    rotY: Math.PI,
    shirt: "#54749a",
    pose: "handover",
    backpack: true,
    skin: "#b9855f",
  });
  const idCard = groupAt(enrol, 0.04, 1.1, -0.18);
  box(idCard, "#f4e3bf", 0, 0, 0, 0.44, 0.032, 0.28);
  box(idCard, "#54749a", 0, 0.02, -0.085, 0.42, 0.014, 0.085);
  box(idCard, "#b68360", -0.12, 0.02, 0.03, 0.11, 0.014, 0.11);
  enrol.userData.reveal = idCard;

  // 2. Center dais: Green chalkboard with course grid, exam warning blocks, and lecturer.
  const exams = guideObject(targets, "university-courses-and-exams", 0, 0, -2.95, 3.12);
  const board = groupAt(exams, 0, 1.72, -0.95);
  box(board, "#8f654b", 0, 0, 0, 4.95, 1.82, 0.14);
  box(board, "#41675c", 0, 0, 0.09, 4.68, 1.6, 0.055);
  box(board, "#b38e63", 0, -0.76, 0.17, 4.8, 0.076, 0.22);
  for (const [x, y, width] of [
    [-1.52, 0.5, 1.05],
    [-1.46, 0.28, 1.18],
    [-1.62, 0.05, 0.85],
    [-1.5, -0.18, 1.1],
    [-1.6, -0.42, 0.88],
  ]) {
    box(board, "#b8c2a8", x, y, 0.125, width, 0.032, 0.017);
  }
  for (const x of [-0.55, 0.12, 0.79, 1.46, 2.13])
    box(board, "#97b496", x, -0.06, 0.125, 0.024, 1.08, 0.016);
  for (const y of [-0.6, -0.24, 0.12, 0.48])
    box(board, "#97b496", 0.79, y, 0.125, 2.7, 0.023, 0.016);
  for (const [x, y, col] of [
    [-0.22, 0.3, "#d4c38d"],
    [0.45, -0.06, "#d4c38d"],
    [1.12, 0.3, "#d4c38d"],
    [1.12, -0.42, "#c97462"],
    [1.79, -0.06, "#c97462"],
  ]) {
    box(board, col, x, y, 0.133, 0.38, 0.14, 0.015);
  }
  box(board, "#eed8a8", -1.1, -0.69, 0.21, 0.18, 0.039, 0.047).rotation.y = 0.12;
  figure(exams, {
    x: -1.18,
    y: 0.26,
    z: 0.15,
    rotY: Math.PI - 0.48,
    shirt: "#694f61",
    pose: "point",
    skin: "#c99772",
    hair: "#8c8982",
  });

  // 3. Right dais: Campus transit-pass terminal with sculpted QR pattern and student scanning phone.
  const pass = guideObject(targets, "student-deutschlandticket", 4.35, 0.26, -2.4, 2.75);
  box(pass, "#54749a", 0.36, 0.84, -0.34, 0.92, 1.66, 0.62);
  box(pass, "#b38e63", 0.36, 1.71, -0.34, 1.0, 0.11, 0.68);
  box(pass, "#f4e3bf", 0.36, 1.24, -0.015, 0.68, 0.68, 0.04);
  for (const [qx, qy] of [
    [-0.18, 0.18],
    [0.18, 0.18],
    [-0.18, -0.1],
  ]) {
    box(pass, dark, 0.36 + qx, 1.24 + qy, 0.012, 0.18, 0.18, 0.016);
    box(pass, "#f4e3bf", 0.36 + qx, 1.24 + qy, 0.022, 0.1, 0.1, 0.01);
    box(pass, dark, 0.36 + qx, 1.24 + qy, 0.028, 0.05, 0.05, 0.01);
  }
  for (const [qx, qy] of [
    [0.02, 0.04],
    [0.16, -0.06],
    [0.03, -0.12],
  ]) {
    box(pass, dark, 0.36 + qx, 1.24 + qy, 0.014, 0.09, 0.09, 0.016);
  }
  box(pass, "#a85d55", 0.36, 0.95, 0.014, 0.58, 0.11, 0.016);
  figure(pass, {
    x: -0.48,
    z: 0.48,
    rotY: 2.38,
    shirt: "#5b826d",
    pose: "handover",
    backpack: true,
    skin: "#9a6847",
  });
  box(pass, dark, -0.2, 1.05, 0.16, 0.085, 0.16, 0.03, 0.72);

  // 4. Center aisle: Library oak study table, books, banker lamp, canteen tray, and two students.
  const campus = guideObject(targets, "university-campus-services", 0, 0, 2.95, 2.4);
  box(campus, "#b38e63", 0, 0.7, 0, 2.15, 0.1, 1.06);
  for (const dx of [-0.92, 0.92]) box(campus, "#8f654b", dx, 0.35, 0, 0.12, 0.7, 0.88);
  box(campus, "#76551d", -0.66, 0.82, -0.12, 0.44, 0.14, 0.5);
  box(campus, "#5b826d", -0.64, 0.94, -0.1, 0.36, 0.11, 0.42);
  box(campus, "#c89958", 0.76, 0.98, -0.22, 0.08, 0.44, 0.08);
  box(campus, "#ecd6a5", 0.68, 1.22, -0.18, 0.32, 0.16, 0.28);
  box(campus, "#8eaab3", 0.14, 0.77, 0.14, 0.56, 0.04, 0.4);
  piece(campus, cylinder, cream, 0.05, 0.82, 0.14, 0.12, 0.08, 0.12);
  piece(campus, cylinder, "#a85d55", 0.3, 0.84, 0.14, 0.06, 0.12, 0.06);
  chair(campus, -0.45, 0.86, Math.PI, "#8f654b");
  chair(campus, 0.42, -0.84, 0, "#8f654b");
  figure(campus, {
    x: -0.45,
    z: 0.84,
    rotY: Math.PI,
    shirt: "#d0a754",
    pose: "sit",
    seatY: 0.49,
    skin: "#c99772",
  });
  figure(campus, {
    x: 0.42,
    z: -0.82,
    rotY: 0,
    shirt: "#69759b",
    pose: "sit",
    seatY: 0.49,
    skin: "#b9855f",
    hijab: "#5b826d",
  });
}

function loftRoom(g, targets) {
  floor(g, 0, 0, 12.4, 8.4, "#808683", "#abaeaa");
  for (let i = -5; i <= 5; i++) box(g, "#929995", i * 1.12, 0.068, 0, 0.025, 0.012, 8.34);
  box(g, "#b78871", 0, 1.68, -4.08, 12.38, 3.36, 0.24);
  box(g, "#ae816d", -6.08, 1.4, -1.45, 0.24, 2.8, 5.1);
  for (let i = 0; i < 14; i++) {
    const y = 0.14 + i * 0.22;
    box(g, "#d1a996", 0, y, -3.95, 12.28, 0.025, 0.009);
    for (let j = 0; j < 20; j++)
      box(g, "#d1a996", -5.78 + j * 0.59 + (i % 2) * 0.28, y + 0.11, -3.95, 0.024, 0.21, 0.009);
  }
  for (const x of [-3.7, 0, 3.7]) {
    windowAt(g, x, 2.48, -3.92, 2.26, 1.12);
    box(g, "#557475", x, 2.48, -3.81, 0.06, 1.11, 0.071);
  }
  for (const x of [-5.72, 0, 5.72]) {
    box(g, "#465e60", x, 1.69, -3.8, 0.14, 3.34, 0.23);
    rod(g, "#536969", [x, 3.28, -3.8], [x + 1.3, 4.02, -3.8], 0.068);
  }
  rod(g, "#536969", [-5.8, 3.34, -3.8], [5.8, 3.34, -3.8], 0.1);
  for (const x of [-3.2, 3.2]) {
    box(g, "#bd9b58", x, 0.083, 3.35, 2.1, 0.014, 0.105);
    rod(g, "#bd9b58", [x - 1.05, 0.085, 3.35], [x - 1.05, 0.085, 2.68], 0.041);
  }

  // 1. Wire jobs grid with pinned CV sheet & student applicant.
  const jobs = guideObject(targets, "werkstudent-application", -3.85, 0, -0.55, 2.85);
  const steel = "#526c69";
  for (const x of [-1.13, 1.13]) {
    box(jobs, steel, x, 0.15, 0.13, 0.28, 0.15, 0.88);
    rod(jobs, steel, [x, 0.17, 0], [x, 2.34, 0], 0.053);
  }
  for (let i = 0; i < 10; i++) {
    const x = -1.11 + i * 0.247;
    rod(jobs, steel, [x, 0.62, 0], [x, 2.28, 0], 0.023);
  }
  for (let i = 0; i < 8; i++) {
    const y = 0.63 + i * 0.235;
    rod(jobs, steel, [-1.13, y, 0], [1.13, y, 0], 0.027);
  }
  for (const [x, y, color, angle] of [
    [-0.65, 1.72, "#ecd6a5", 0.1],
    [0.64, 1.84, cream, 0.075],
    [-0.63, 1.04, "#c48d74", -0.06],
  ]) {
    const listing = groupAt(jobs, x, y, 0.052);
    listing.rotation.z = angle;
    box(listing, color, 0, 0, 0, 0.43, 0.55, 0.04);
    printedLines(listing, 0, 0.1, 0.029, 0.29, 3, steel);
    box(listing, "#9c7756", 0, 0.275, 0.029, 0.097, 0.07, 0.038);
  }
  // Highlighted CV sheet with portrait square and ruled lines.
  const cv = groupAt(jobs, 0.05, 1.48, 0.064);
  box(cv, "#fff4d9", 0, 0, 0, 0.5, 0.66, 0.042);
  box(cv, "#54749a", 0.11, 0.17, 0.028, 0.15, 0.18, 0.015);
  printedLines(cv, -0.04, -0.04, 0.028, 0.34, 3, "#404f4c");
  box(cv, "#a85d55", 0, 0.33, 0.03, 0.1, 0.07, 0.036);
  figure(jobs, {
    x: 0.22,
    z: 0.92,
    rotY: Math.PI - 0.16,
    shirt: "#54749a",
    pose: "point",
    backpack: true,
    skin: "#b9855f",
  });

  // 2. Back-wall industrial punch clock & timecard rack with student clocking in.
  const rules = guideObject(targets, "student-work-rules", 0.05, 0, -3.05, 2.75);
  box(rules, "#aa835f", 0, 1.24, -0.78, 2.75, 1.18, 0.1);
  const clockFace = groupAt(rules, -0.66, 1.28, -0.66);
  piece(clockFace, cylinder, steel, 0, 0, 0, 0.42, 0.14, 0.42).rotation.x = Math.PI / 2;
  piece(clockFace, cylinder, cream, 0, 0, 0.07, 0.34, 0.04, 0.34).rotation.x = Math.PI / 2;
  box(clockFace, dark, 0, 0.11, 0.11, 0.042, 0.22, 0.024);
  box(clockFace, "#a85d55", 0.09, 0, 0.11, 0.18, 0.042, 0.024);
  piece(clockFace, ball, "#d4ad67", 0, 0, 0.12, 0.045, 0.045, 0.03);
  box(rules, "#526c69", 0.56, 1.24, -0.68, 1.12, 0.88, 0.1);
  for (let row = 0; row < 3; row++) {
    const ry = 0.96 + row * 0.26;
    box(rules, "#725a4e", 0.56, ry, -0.62, 1.0, 0.065, 0.08);
    for (let c = 0; c < 4; c++) {
      box(
        rules,
        c === 2 && row === 1 ? "#c97462" : cream,
        0.22 + c * 0.22,
        ry + 0.1,
        -0.61,
        0.16,
        0.16,
        0.025
      );
    }
  }
  figure(rules, {
    x: 0.48,
    z: 0.36,
    rotY: Math.PI - 0.18,
    shirt: "#d0a754",
    pose: "handover",
    skin: "#c99772",
  });
  box(rules, cream, 0.38, 1.06, -0.02, 0.16, 0.24, 0.025);

  // 3. Tall metal filing cabinet (sliding tax drawer) + steel-leg desk with payslip & refund coins.
  const tax = guideObject(targets, "pay-and-taxes", 3.75, 0, -0.75, 2.65);
  box(tax, "#81908b", 0.62, 0.93, -0.32, 1.34, 1.82, 0.72);
  for (const y of [0.36, 0.86, 1.37]) {
    box(tax, "#708781", 0.62, y, 0.08, 1.2, 0.43, 0.1);
    box(tax, "#d6c59e", 0.62, y + 0.1, 0.14, 0.32, 0.08, 0.036);
    rod(tax, "#ba9d67", [0.49, y - 0.05, 0.16], [0.75, y - 0.05, 0.16], 0.038);
  }
  const drawer = groupAt(tax, 0.62, 1.63, 0.22);
  box(drawer, "#617671", 0, 0, 0, 1.2, 0.19, 0.44);
  box(drawer, "#e1ce9b", -0.1, 0.11, 0.06, 0.76, 0.065, 0.42).rotation.y = -0.1;
  box(drawer, "#52757c", 0.14, 0.145, 0.02, 0.56, 0.055, 0.38).rotation.y = 0.06;
  tax.userData.reveal = drawer;

  box(tax, "#947b66", -0.76, 0.7, 0.42, 1.24, 0.09, 0.86);
  for (const dx of [-1.28, -0.24]) box(tax, "#465e60", dx, 0.35, 0.42, 0.08, 0.7, 0.74);
  laptop(tax, -0.94, 0.75, 0.34, 0.18, "#8fb8ac");
  box(tax, cream, -0.4, 0.76, 0.5, 0.34, 0.03, 0.46, -0.15);
  for (let i = 0; i < 3; i++)
    piece(
      tax,
      cylinder,
      "#d4ad67",
      -0.3 + i * 0.11,
      0.79 + i * 0.035,
      0.18,
      0.07,
      0.08 + i * 0.06,
      0.07
    );
  chair(tax, -0.76, 1.18, Math.PI, "#526c69");
  figure(tax, {
    x: -0.76,
    z: 1.14,
    rotY: Math.PI,
    shirt: "#5f7c64",
    pose: "sit",
    seatY: 0.49,
    skin: "#9a6847",
  });

  // 4. Foreground: Open portfolio briefcase with permit card & celebrating graduate with diploma scroll.
  const grad = guideObject(targets, "stay-after-graduation", -0.15, 0, 2.25, 2.5);
  box(grad, "#617b78", -0.58, 0.33, 0.12, 1.22, 0.52, 0.86);
  box(grad, "#ae9a77", -0.58, 0.6, 0.13, 1.14, 0.07, 0.78);
  box(grad, "#55706e", -0.58, 0.9, -0.36, 1.26, 0.62, 0.13).rotation.x = -0.19;
  box(grad, "#3d6299", -0.58, 0.92, -0.26, 0.88, 0.34, 0.032).rotation.x = -0.19;
  box(grad, "#d8bc85", -0.58, 0.98, -0.235, 0.62, 0.075, 0.015).rotation.x = -0.19;
  for (let i = 0; i < 3; i++) {
    const sheet = box(
      grad,
      i % 2 ? "#e5cfa5" : cream,
      -0.58 + (i - 1) * 0.21,
      0.648 + i * 0.018,
      0.12,
      0.43,
      0.024,
      0.58
    );
    sheet.rotation.y = (i - 1) * 0.22;
  }
  for (const x of [-1.0, -0.16]) box(grad, "#d0ad67", x, 0.48, 0.56, 0.08, 0.14, 0.04);
  figure(grad, {
    x: 0.64,
    z: 0.18,
    rotY: -0.35,
    shirt: "#3d6299",
    pose: "celebrate",
    gradCap: true,
    skin: "#b9855f",
  });
  const scroll = groupAt(grad, 0.96, 1.48, 0.26);
  scroll.rotation.z = 0.62;
  piece(scroll, cylinder, cream, 0, 0, 0, 0.065, 0.48, 0.065);
  piece(scroll, cylinder, "#a85d55", 0, 0, 0, 0.074, 0.085, 0.074);
}

function marketRoom(g, targets, awnings) {
  floor(g, 0, 0, 12.2, 8.0, "#a29e83", "#c7bda0");
  tileFloor(g, 0, 0, 12.2, 8.0, 0.44, ["#cfc2a7", "#d8cbb1", "#cbbd9e", "#bcb39c"]);
  box(g, "#e2d3b5", 0, 0.095, 3.84, 12.2, 0.18, 0.32);
  for (let i = 0; i < 14; i++) box(g, "#b7ad93", -5.65 + i * 0.87, 0.193, 3.84, 0.02, 0.011, 0.3);
  canopy(g, awnings, -3.55, 2.38, -2.05, 3.9, 2.7, "#5b8569");
  canopy(g, awnings, 3.55, 2.45, -2.05, 3.8, 2.65, "#a05f5c");

  // 1. Front-left: Red postbox with sliding envelope & puzzled newcomer reading an official letter.
  const mail = guideObject(targets, "letters-contracts-scams", -3.55, 0, 1.95, 2.45);
  const red = "#a85d55";
  box(mail, "#8c7c64", -0.58, 0.123, 0, 0.82, 0.15, 0.63);
  for (const x of [-0.82, -0.34]) box(mail, "#6a6660", x, 0.43, 0, 0.13, 0.7, 0.21);
  box(mail, red, -0.58, 1.094, 0, 1.02, 0.81, 0.54);
  box(mail, "#ba7861", -0.58, 1.532, 0.005, 1.1, 0.12, 0.61);
  box(mail, "#714f47", -0.58, 1.284, 0.276, 0.72, 0.111, 0.047);
  const envelope = groupAt(mail, -0.66, 1.286, 0.366);
  box(envelope, cream, 0, 0, 0, 0.47, 0.029, 0.27).rotation.x = -0.13;
  for (const x of [-0.21, 0.21]) {
    rod(envelope, "#c7a983", [x, 0.022, -0.11], [0, 0.026, 0.074], 0.008);
  }
  mail.userData.reveal = envelope;
  box(mail, "#eed7b2", -0.61, 1.014, 0.283, 0.33, 0.18, 0.02);
  rod(mail, red, [-0.76, 1.085, 0.301], [-0.61, 0.984, 0.301], 0.013);
  rod(mail, red, [-0.46, 1.085, 0.301], [-0.61, 0.984, 0.301], 0.013);
  figure(mail, {
    x: 0.56,
    z: 0.2,
    rotY: -0.95,
    shirt: "#69759b",
    pose: "readLetter",
    skin: "#b9855f",
  });
  box(mail, "#fff4d9", 0.22, 1.06, 0.42, 0.42, 0.32, 0.028, -0.35);
  box(mail, red, 0.22, 1.15, 0.436, 0.34, 0.065, 0.012, -0.35);
  printedLines(mail, 0.22, 1.05, 0.438, 0.3, 2, "#404f4c");

  // 2. Front-right: Teal transit ticket kiosk with route map & backpacked commuter.
  const ticket = guideObject(targets, "public-transport-apps", 3.55, 0, 1.85, 2.65);
  box(ticket, "#777d70", 0.58, 0.13, -0.15, 0.9, 0.15, 0.6);
  box(ticket, "#4f7772", 0.58, 0.95, -0.15, 0.89, 1.71, 0.57);
  box(ticket, "#c7cfad", 0.58, 1.53, 0.147, 0.72, 0.37, 0.054);
  box(ticket, "#638f86", 0.58, 1.548, 0.178, 0.54, 0.265, 0.021);
  const path = [
    [0.373, 1.493, 0.194],
    [0.51, 1.557, 0.194],
    [0.636, 1.519, 0.194],
    [0.776, 1.603, 0.194],
  ];
  for (let i = 1; i < path.length; i++) rod(ticket, "#e8d3a6", path[i - 1], path[i], 0.012);
  for (const mark of path) piece(ticket, ball, "#ddd6a9", ...mark, 0.026, 0.026, 0.012);
  box(ticket, "#b6c1a8", 0.74, 1.183, 0.163, 0.24, 0.11, 0.044);
  box(ticket, "#404f4c", 0.46, 1.015, 0.163, 0.42, 0.092, 0.04);
  const paperTicket = groupAt(ticket, 0.47, 0.974, 0.205);
  box(paperTicket, cream, 0, 0, 0, 0.29, 0.1, 0.014);
  box(paperTicket, "#4f7772", 0, 0.02, 0.01, 0.22, 0.022, 0.008);
  ticket.userData.reveal = paperTicket;
  box(ticket, "#728a7f", 0.58, 1.853, -0.15, 0.98, 0.133, 0.63);
  figure(ticket, {
    x: -0.42,
    z: 0.42,
    rotY: 2.25,
    shirt: "#b06d52",
    pose: "handover",
    backpack: true,
    skin: "#c99772",
  });

  // 3. Back-left under green awning: Produce crates with vendor handing a paper bag to a student.
  const groc = guideObject(targets, "daily-life-apps", -3.55, 0, -1.95, 2.85);
  for (let i = 0; i < 4; i++) {
    const bx = -1.14 + i * 0.76;
    box(groc, "#a78360", bx, 0.47, -0.18, 0.66, 0.76, 0.78);
    box(groc, "#cba87c", bx, 0.88, -0.18, 0.66, 0.16, 0.8);
    for (let j = 0; j < 9; j++) {
      piece(
        groc,
        ball,
        ["#bf7650", "#d29b53", "#8b9a64", "#b96b5d"][i],
        bx - 0.17 + (j % 3) * 0.17,
        1.01 + (j % 2) * 0.02,
        -0.36 + Math.floor(j / 3) * 0.18,
        0.095,
        0.092,
        0.095
      );
    }
  }
  figure(groc, {
    x: -0.22,
    z: -0.96,
    rotY: 0,
    shirt: "#5b8569",
    pose: "handover",
    skin: "#c99772",
  });
  figure(groc, {
    x: 0.16,
    z: 0.84,
    rotY: Math.PI - 0.15,
    shirt: "#d0a754",
    pose: "handover",
    skin: "#b9855f",
    hijab: "#a85d55",
  });
  box(groc, "#d8b482", -0.02, 1.18, 0.18, 0.36, 0.44, 0.24);
  piece(groc, trees, "#5b8569", -0.04, 1.44, 0.18, 0.14, 0.12, 0.12);

  // 4. Back-center: SIM starter-pack stand with student holding smartphone & passport for ID check.
  const sim = guideObject(targets, "mobile-and-communication", 0, 0, -1.75, 2.62);
  box(sim, "#415b51", 0, 0.78, -0.35, 1.24, 1.46, 0.36);
  box(sim, "#f4e3bf", 0, 1.66, -0.24, 1.24, 0.42, 0.14);
  box(sim, "#d4ad67", -0.34, 1.66, -0.155, 0.22, 0.24, 0.025);
  box(sim, "#415b51", -0.34, 1.66, -0.14, 0.12, 0.14, 0.015);
  printedLines(sim, 0.16, 1.73, -0.155, 0.56, 2, "#415b51");
  for (let i = -1; i <= 1; i++)
    box(sim, [cream, "#83a79f", "#e3b477"][i + 1], i * 0.34, 0.96, -0.15, 0.23, 0.36, 0.04);
  figure(sim, {
    x: 0.05,
    z: 0.68,
    rotY: Math.PI,
    shirt: "#5d7287",
    pose: "readLetter",
    skin: "#9a6847",
  });
  box(sim, dark, -0.13, 1.06, 0.34, 0.095, 0.17, 0.032);
  box(sim, "#694f61", 0.15, 1.06, 0.34, 0.17, 0.23, 0.034);
  box(sim, "#d4ad67", 0.15, 1.08, 0.318, 0.075, 0.075, 0.01);

  // 5. Back-right under terracotta awning: Bank ATM terminal with protruding card & student.
  const bank = guideObject(targets, "banking-and-transfers", 3.55, 0, -1.95, 2.85);
  box(bank, "#54749a", 0.2, 0.92, -0.45, 1.24, 1.82, 0.72);
  box(bank, "#c89958", 0.2, 1.88, -0.45, 1.32, 0.14, 0.78);
  box(bank, "#e9eee2", 0.2, 1.38, -0.075, 0.88, 0.54, 0.04);
  box(bank, "#54749a", 0.02, 1.46, -0.045, 0.34, 0.08, 0.018);
  box(bank, "#c89958", 0.36, 1.28, -0.045, 0.34, 0.08, 0.018);
  box(bank, "#404f4c", -0.04, 0.98, -0.075, 0.34, 0.16, 0.04);
  box(bank, "#404f4c", 0.42, 0.98, -0.075, 0.3, 0.075, 0.04);
  const bankCard = groupAt(bank, 0.42, 0.98, 0.05);
  box(bankCard, "#d4ad67", 0, 0, 0, 0.24, 0.032, 0.32);
  box(bankCard, "#54749a", 0, 0.02, -0.05, 0.22, 0.012, 0.07);
  bank.userData.reveal = bankCard;
  figure(bank, {
    x: 0.15,
    z: 0.72,
    rotY: Math.PI,
    shirt: "#92584d",
    pose: "handover",
    skin: "#b9855f",
  });
}

const roomBuilders = [flatRoom, civicRoom, clinicRoom, lectureRoom, loftRoom, marketRoom];

function interior(scene, district, index) {
  const room = groupAt(scene);
  const position = groupAt(room);
  const targets = groupAt(room);
  targets.userData.guides = new Map();
  const awnings = groupAt(room);
  roomBuilders[index](position, targets, awnings);
  bake(position);
  awnings.children.forEach((fabric) => bake(fabric));

  const objects = [];
  const stations = district.stations.map((station, stationIndex) => {
    const target = targets.userData.guides.get(station.id);
    if (!target) return null;
    const reveal = target.object.userData.reveal;
    reveal?.removeFromParent();
    bake(target.object);
    if (reveal) {
      target.object.add(reveal);
      bake(reveal);
    }
    const surfaces = [];
    target.object.traverse((mesh) => {
      if (!mesh.isMesh) return;
      mesh.userData.index = stationIndex;
      mesh.userData.originalMaterial = mesh.material;
      surfaces.push(mesh);
      objects.push(mesh);
    });
    return { ...target, surfaces, reveal };
  });
  room.visible = false;
  return { room, stations, objects, awnings: awnings.children };
}

export function startScene(host, districts, events) {
  seed = 814398;
  const scene = new T.Scene();
  scene.background = new T.Color("#e9eee2");
  const camera = new T.OrthographicCamera(-16, 16, 10, -10, 0.1, 150);
  const compact = host.clientWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.65));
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
  const shadowSize = compact ? 1024 : 2048;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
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
  const openings = districts.map((district, index) => {
    const [x, z] = district.position;
    const building = groupAt(board, x, 0.02, z);
    const roof = groupAt(board, x, 0.02, z);
    modelBuilders[index](building, roof);
    bake(building);
    if (district.key === "useful-apps") roof.children.forEach((fabric) => bake(fabric));
    else bake(roof);
    return { building, roof };
  });
  const outdoorTargets = openings.flatMap(({ building, roof }, index) => {
    const meshes = [];
    for (const group of [building, roof]) {
      group.traverse((mesh) => {
        if (!mesh.isMesh) return;
        mesh.userData.index = index;
        meshes.push(mesh);
      });
    }
    return meshes;
  });
  const tram = groupAt(board, -6.9, 0.044, -0.98);
  buildTram(tram);
  bake(tram, false);
  const overviewAnchors = districts.map(
    ({ position: [x, z], marker }) => new T.Vector3(x, marker, z)
  );
  const rooms = districts.map((district, index) => interior(scene, district, index));
  const marketIndex = districts.findIndex(({ key }) => key === "useful-apps");
  const townAwnings = openings[marketIndex].roof.children;
  const roomAngles = [
    [7.2, 11.4, 16.8],
    [7.6, 13.0, 17.2],
    [8.2, 12.6, 15.8],
    [7.6, 12.8, 17.0],
    [9.2, 11.8, 17.2],
    [7.2, 13.2, 16.0],
  ];

  let active = null;
  let destination = null;
  let overviewPose;
  let journey;
  let reaction;
  let breeze;
  let nextBreeze;
  let highlighted = null;
  let width = 0;
  let height = 0;
  let frame = 0;
  let zoomFrame = 0;
  let pinsDirty = true;
  const breezeDuration = 4800;

  function project(positions) {
    return positions.map((point) => {
      if (!point) return null;
      const projected = point.clone().project(camera);
      return {
        x: (projected.x / 2 + 0.5) * width,
        y: (0.5 - projected.y / 2) * height,
        depth: projected.z,
      };
    });
  }

  function draw(time) {
    frame = 0;
    if (!width || !height) return;
    if (journey) sampleJourney(time);
    if (breeze) sampleBreeze(time);
    if (reaction) sampleReaction(time);
    renderer.render(scene, camera);
    if (pinsDirty) {
      pinsDirty = false;
      const points =
        active === null
          ? overviewAnchors
          : rooms[active].stations.map((station) => station?.anchor);
      events.project(journey ? [] : project(points));
    }
    if (journey || breeze || reaction) invalidate(false);
  }

  function invalidate(projectPins = true) {
    pinsDirty ||= Boolean(projectPins);
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function fit() {
    const aspect = width / Math.max(1, height);
    const span = active === null ? Math.max(36.8, 23.8 * aspect) : Math.max(15.6, 11.4 * aspect);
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

  function poseFor(index) {
    return {
      position: new T.Vector3(...(index === null ? [14.1, 24.9, 29] : roomAngles[index])),
      target: new T.Vector3(0, index === null ? 0.04 : 1.1, index === null ? -0.42 : -0.04),
      zoom: 1,
    };
  }

  function currentPose() {
    return {
      position: camera.position.clone(),
      target: controls.target.clone(),
      zoom: camera.zoom,
    };
  }

  function blendPose(from, to, progress) {
    camera.position.lerpVectors(from.position, to.position, progress);
    controls.target.lerpVectors(from.target, to.target, progress);
    camera.zoom = T.MathUtils.lerp(from.zoom, to.zoom, progress);
    camera.updateProjectionMatrix();
    controls.update();
  }

  function showScene(index) {
    active = index;
    board.visible = index === null;
    rooms.forEach(({ room }, i) => {
      room.visible = i === index;
    });
    renderer.shadowMap.needsUpdate = true;
    fit();
  }

  const ease = (value) => value * value * (3 - 2 * value);

  function liftRoof(index, amount) {
    if (index === null) return;
    openings[index].roof.position.y = 0.02 + amount * 1.75;
    openings[index].roof.position.z = districts[index].position[1] - amount * 0.44;
    if (!compact || amount === 0) renderer.shadowMap.needsUpdate = true;
  }

  function finishJourney() {
    if (!journey) return;
    const { end, roofIndex } = journey;
    journey = undefined;
    controls.enabled = true;
    liftRoof(roofIndex, 0);
    if (active !== destination) showScene(destination);
    blendPose(end, end, 1);
    canvas.style.opacity = "";
    invalidate();
  }

  function sampleJourney(time) {
    const motion = journey;
    const elapsed = Math.max(0, time - motion.start);
    const t = Math.min(1, elapsed / motion.duration);
    const closing = t < motion.cut;
    const fraction = closing ? t / motion.cut : (t - motion.cut) / (1 - motion.cut);
    if (closing) {
      blendPose(motion.from, motion.exit, ease(fraction));
      if (motion.fromTown) liftRoof(motion.roofIndex, ease(Math.max(0, (fraction - 0.32) / 0.68)));
    } else {
      if (active !== destination) showScene(destination);
      blendPose(motion.enter, motion.end, ease(fraction));
      if (destination === null) liftRoof(motion.roofIndex, 1 - ease(fraction));
    }
    const fade = closing ? Math.max(0, (fraction - 0.72) / 0.28) : Math.max(0, 1 - fraction / 0.4);
    canvas.style.opacity = String(1 - ease(fade));
    if (t >= 1) finishJourney();
  }

  function zoomTo(zoom) {
    finishJourney();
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

  function reset() {
    finishJourney();
    cancelAnimationFrame(zoomFrame);
    const pose = poseFor(active);
    blendPose(pose, pose, 1);
    invalidate();
  }

  function setDistrict(index) {
    if (destination === index) {
      invalidate();
      return;
    }
    finishJourney();
    cancelAnimationFrame(zoomFrame);
    clearHighlight();
    stopReaction();
    const from = currentPose();
    const fromTown = active === null;
    if (fromTown) overviewPose = from;
    const previous = active;
    destination = index;
    const end = index === null ? (overviewPose ?? poseFor(null)) : poseFor(index);
    if (reduced.matches || document.hidden) {
      showScene(index);
      blendPose(end, end, 1);
      invalidate();
      return;
    }

    const roofIndex = fromTown ? index : index === null ? previous : null;
    const cut = fromTown ? 0.64 : index === null ? 0.37 : 0.45;
    let closeUp;
    if (roofIndex !== null) {
      const [x, z] = districts[roofIndex].position;
      const target = new T.Vector3(x, 1.65, z);
      const town = overviewPose ?? poseFor(null);
      closeUp = {
        target,
        position: town.position.clone().sub(town.target).add(target),
        zoom: 2.14,
      };
    }
    journey = {
      start: performance.now(),
      duration: 640,
      cut,
      roofIndex,
      fromTown,
      from,
      end,
      exit: fromTown ? closeUp : { ...from, zoom: from.zoom * 0.83 },
      enter: index === null ? closeUp : { ...end, zoom: 0.82 },
    };
    controls.enabled = false;
    invalidate();
  }

  const litMaterials = new Map();
  function litMaterial(original) {
    if (!litMaterials.has(original)) {
      const lit = original.clone();
      lit.emissive.set("#eccd89");
      lit.emissiveIntensity = 0.24;
      litMaterials.set(original, lit);
    }
    return litMaterials.get(original);
  }

  function clearHighlight() {
    if (!highlighted) return;
    for (const mesh of highlighted.surfaces) mesh.material = mesh.userData.originalMaterial;
    highlighted = null;
  }

  function highlight(index) {
    const target = active === null || journey ? null : rooms[active].stations[index];
    if (highlighted === (target ?? null)) return;
    clearHighlight();
    if (target) {
      highlighted = target;
      for (const mesh of target.surfaces)
        mesh.material = litMaterial(mesh.userData.originalMaterial);
    }
    invalidate(false);
  }

  function stopReaction() {
    if (!reaction) return;
    if (reaction.target.reveal) reaction.target.reveal.position.z = reaction.startZ;
    for (const mat of reaction.materials) mat.emissiveIntensity = 0.24;
    reaction = undefined;
  }

  function sampleReaction(time) {
    const t = Math.min(1, Math.max(0, (time - reaction.start) / 490));
    const pulse = Math.sin(Math.PI * t);
    if (reaction.target.reveal) reaction.target.reveal.position.z = reaction.startZ + pulse * 0.24;
    for (const mat of reaction.materials) mat.emissiveIntensity = 0.24 + pulse * 0.19;
    if (t === 1) stopReaction();
  }

  function respond(index) {
    if (active === null || journey) return;
    const target = rooms[active].stations[index];
    highlight(index);
    if (reduced.matches || !target) return;
    stopReaction();
    reaction = {
      target,
      start: performance.now(),
      startZ: target.reveal?.position.z,
      materials: new Set(target.surfaces.map((mesh) => mesh.material)),
    };
    invalidate(false);
  }

  function sway(awnings, progress) {
    awnings.forEach((fabric, i) => {
      fabric.rotation.x =
        Math.sin(progress * Math.PI) * Math.sin(progress * Math.PI * 4 + i * 0.9) * 0.045;
    });
  }

  function sampleBreeze(time) {
    const t = Math.min(1, (time - breeze.start) / breezeDuration);
    const east = 14.45;
    if (breeze.movesTram) {
      tram.position.x = T.MathUtils.lerp(breeze.tramStart, east + 0.01, t);
      tram.visible = tram.position.x >= -east && tram.position.x < east;
    }
    sway(townAwnings, t);
    sway(rooms[marketIndex].awnings, t);
    if (t === 1) breeze = undefined;
  }

  function scheduleBreeze(delay = 18800) {
    clearTimeout(nextBreeze);
    if (reduced.matches || document.hidden) return;
    nextBreeze = setTimeout(() => {
      if (!journey && (active === null || active === marketIndex)) {
        breeze = {
          start: performance.now(),
          movesTram: active === null,
          tramStart: tram.visible ? tram.position.x : -14.46,
        };
        invalidate(false);
      }
      scheduleBreeze();
    }, delay);
  }

  function motionPreferenceChanged() {
    if (reduced.matches || document.hidden) {
      finishJourney();
      stopReaction();
      if (breeze) sampleBreeze(breeze.start + breezeDuration);
      if (reduced.matches) {
        tram.position.x = -6.9;
        tram.visible = true;
      }
      invalidate(false);
    }
    scheduleBreeze(7200);
  }

  const ray = new T.Raycaster();
  const mouse = new T.Vector2();
  let pointerDown;
  function hitAt(event) {
    if (journey) return undefined;
    const rect = canvas.getBoundingClientRect();
    mouse.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((event.clientY - rect.top) / rect.height) * 2
    );
    ray.setFromCamera(mouse, camera);
    const targets = active === null ? outdoorTargets : rooms[active].objects;
    return ray.intersectObjects(targets)[0]?.object.userData.index;
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    if (journey) return;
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
  canvas.addEventListener("pointermove", (event) => {
    if (pointerDown || event.pointerType !== "mouse") return;
    const index = hitAt(event);
    canvas.style.cursor = index === undefined ? "grab" : "pointer";
    events.hover(index);
  });
  canvas.addEventListener("pointerleave", () => events.hover(undefined));
  function contextLost(event) {
    event.preventDefault();
    dispose();
    events.unavailable();
  }
  canvas.addEventListener("webglcontextlost", contextLost);
  controls.addEventListener("change", invalidate);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  renderer.shadowMap.needsUpdate = true;
  resize();
  reset();
  reduced.addEventListener("change", motionPreferenceChanged);
  document.addEventListener("visibilitychange", motionPreferenceChanged);
  scheduleBreeze(7200);
  let disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    cancelAnimationFrame(zoomFrame);
    clearTimeout(nextBreeze);
    observer.disconnect();
    reduced.removeEventListener("change", motionPreferenceChanged);
    document.removeEventListener("visibilitychange", motionPreferenceChanged);
    canvas.removeEventListener("webglcontextlost", contextLost);
    controls.dispose();
    const sceneMaterials = new Set(litMaterials.values());
    scene.traverse((object) => {
      if (!object.isMesh) return;
      object.geometry.dispose();
      sceneMaterials.add(object.material);
      if (object.userData.originalMaterial) sceneMaterials.add(object.userData.originalMaterial);
    });
    for (const mat of sceneMaterials) mat.dispose();
    sun.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }

  return {
    dispose,
    setDistrict,
    highlight,
    respond,
    reset,
    zoom(direction) {
      finishJourney();
      zoomTo(camera.zoom * (direction > 0 ? 1.2 : 1 / 1.2));
    },
    rotate() {
      finishJourney();
      const offset = camera.position.clone().sub(controls.target);
      offset.applyAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 6);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      invalidate();
    },
  };
}
