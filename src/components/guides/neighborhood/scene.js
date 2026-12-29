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

function guideObject(layer, slug, x, y, z, pinHeight) {
  const object = groupAt(layer, x, y, z);
  layer.userData.guides.set(slug, { object, anchor: new T.Vector3(x, pinHeight, z) });
  return object;
}

function printedLines(g, x, y, z, width, count, color = "#8b978a") {
  for (let i = 0; i < count; i++) {
    box(g, color, x - i * width * 0.045, y - i * 0.088, z, width * (1 - 0.15 * i), 0.022, 0.01);
  }
}

function flatRoom(g, targets) {
  floor(g, -0.5, 0, 8.8, 6.9, "#ad7a5e", "#d9ab84");
  floor(g, 3.1, -1.65, 3.25, 3.6, "#ad7a5e", "#dac2a0");
  tileFloor(g, 3.1, -1.65, 3.25, 3.6, 0.35, ["#e9d8b8", "#aeaaa0"]);
  for (let i = 0; i < 28; i++)
    box(g, i % 2 ? "#dfb28c" : "#d4a47f", -4.74 + i * 0.223, 0.064, 0, 0.208, 0.015, 6.87);
  box(g, "#f1d9b5", -0.57, 1.15, -3.4, 8.7, 2.3, 0.23);
  box(g, "#e5b69a", -4.86, 1.15, -0.92, 0.22, 2.3, 4.97);
  box(g, "#e2b199", 1.38, 0.86, -2.12, 0.2, 1.71, 2.4);
  box(g, cream, 1.38, 1.76, -2.12, 0.3, 0.1, 2.43);
  windowAt(g, -2.79, 1.7, -3.259, 1.47, 1.02, 0, "#7b9276");
  windowAt(g, 3.32, 1.73, -3.259, 1.36, 0.89);
  couch(g, -2.61, -2.4, 2.85, "#5b826d");
  bookshelf(g, 0.1, -3.02, "#65917e");
  box(g, "#a65f4d", -2.19, 0.091, 0.21, 3.44, 0.028, 2.5);
  for (let i = 0; i < 8; i++) box(g, "#e3b477", -3.55 + i * 0.38, 0.11, 0.21, 0.052, 0.008, 2.32);
  piece(g, cylinder, wood, -2.32, 0.41, 0.12, 0.78, 0.12, 0.57);
  for (const x of [-2.64, -1.99]) box(g, wood, x, 0.21, 0.12, 0.07, 0.37, 0.48);
  for (const x of [2.05, 2.87, 3.69, 4.26]) {
    box(g, "#748b71", x, 0.46, -2.87, 0.77, 0.83, 0.92);
    box(g, cream, x, 0.91, -2.87, 0.83, 0.119, 1.01);
    box(g, wood, x, 0.61, -2.38, 0.19, 0.043, 0.052);
  }
  box(g, "#697d76", 2.88, 0.979, -2.81, 0.48, 0.016, 0.49);
  rod(g, "#789186", [3.15, 0.97, -3.15], [3.15, 1.25, -3.15], 0.033);
  rod(g, "#789186", [3.15, 1.25, -3.15], [2.91, 1.25, -3.05], 0.028);
  herbPot(g, -4.16, -2.8);
  // Entryway rail with a pinned rental notice and the apartment keys.
  const entry = guideObject(targets, "find-apartment-munich", 1.45, 0, -0.29, 2.46);
  box(entry, "#d5a284", 0, 0.1, 0.025, 1.89, 0.15, 0.52);
  box(entry, "#e1b599", 0, 0.98, 0.02, 1.7, 1.92, 0.2);
  box(entry, cream, 0, 1.95, 0.025, 1.79, 0.11, 0.29);
  box(entry, "#94694e", -0.12, 1.38, 0.157, 1.26, 0.92, 0.1);
  box(entry, "#b6916e", -0.12, 1.39, 0.214, 1.15, 0.81, 0.025);
  box(entry, "#fff3d4", -0.27, 1.41, 0.239, 0.51, 0.66, 0.024).rotation.z = 0.11;
  box(entry, "#a96853", -0.3, 1.62, 0.257, 0.31, 0.105, 0.013);
  printedLines(entry, -0.28, 1.46, 0.257, 0.32, 3);
  piece(entry, ball, "#9d6352", -0.29, 1.71, 0.268, 0.046, 0.046, 0.027);
  const keys = groupAt(entry, 0.31, 1.47, 0.258);
  piece(keys, new T.TorusGeometry(0.083, 0.017, 8, 18), "#b28b49", 0, 0, 0);
  box(keys, "#c49b58", -0.025, -0.145, 0, 0.053, 0.21, 0.033).rotation.z = -0.21;
  box(keys, "#c49b58", 0.006, -0.234, 0, 0.091, 0.037, 0.033);
  box(entry, "#855b44", 0, 0.28, 0.152, 1.54, 0.24, 0.092);
}

function civicRoom(g, targets) {
  floor(g, 0, 0, 10.64, 7.04, "#979384", "#d5c7b1");
  tileFloor(g, 0, 0, 10.64, 7.04, 0.46, ["#e5d6be", "#a9a39a"]);
  box(g, "#b29183", 0, 1.78, -3.38, 10.6, 3.53, 0.24);
  box(g, "#e1cbb0", 0, 3.52, -3.34, 10.6, 0.15, 0.32);
  for (const x of [-3.88, -1.3, 1.3, 3.88]) {
    box(g, "#7d6968", x, 1.4, -3.24, 1.54, 2.72, 0.05);
    arch(g, "#e6d5bd", x, 0.09, -3.18, 1.32, 2.11, 0.2, true);
    for (let i = -2; i <= 2; i++) box(g, "#b78b6e", x + i * 0.23, 1.12, -3.13, 0.19, 1.2, 0.12);
  }
  for (const [x, z] of [
    [-5.0, -0.3],
    [4.96, -2.0],
  ]) {
    piece(g, cylinder, "#e6d3b9", x, 1.54, z, 0.18, 2.98, 0.18);
    box(g, "#d9c2aa", x, 0.23, z, 0.5, 0.31, 0.5);
    box(g, "#d9c2aa", x, 3.02, z, 0.48, 0.21, 0.48);
    rod(g, "#d2ae8a", [x, 3.05, z], [x, 3.55, -3.36], 0.064);
  }
  for (const x of [-1.4, 0, 1.4]) {
    piece(g, cylinder, "#a78050", x, 0.35, 2.47, 0.04, 0.57, 0.04);
    piece(g, cylinder, "#8d744e", x, 0.09, 2.47, 0.13, 0.07, 0.13);
    piece(g, ball, "#b79b65", x, 0.66, 2.47, 0.075, 0.075, 0.075);
  }
  for (const x of [-0.7, 0.7]) {
    const points = [
      new T.Vector3(x - 0.7, 0.61, 2.47),
      new T.Vector3(x, 0.44, 2.47),
      new T.Vector3(x + 0.7, 0.61, 2.47),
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
  // Four recessed records bays are part of a single wall, with a different item in each.
  const records = [
    { slug: "first-30-days-munich", x: -3.88, y: 1.38, pin: 2.45, color: "#b68360" },
    { slug: "anmeldung-city-registration", x: -1.3, y: 1.4, pin: 2.42, color: "#758c75" },
    { slug: "residence-permit-students", x: 1.3, y: 1.32, pin: 2.35, color: "#966b6d" },
    { slug: "change-or-leave-studies", x: 3.88, y: 1.46, pin: 2.52, color: "#72878a" },
  ];
  records.forEach(({ slug, x, y, pin, color }, i) => {
    const bay = guideObject(targets, slug, x, y, -2.849, pin);
    box(bay, "#725a4e", 0, -0.05, 0, 1.38, 1.32, 0.32);
    box(bay, "#554a45", 0, 0.11, 0.182, 1.24, 0.87, 0.04);
    box(bay, "#b58e70", 0, -0.31, 0.245, 1.43, 0.15, 0.44);
    box(bay, "#a47d61", 0, 0.55, 0.23, 1.41, 0.13, 0.43);
    box(bay, color, 0, -0.56, 0.196, 1.23, 0.25, 0.09);
    if (i === 0) {
      box(bay, "#e5c7a2", 0, 0.08, 0.26, 0.87, 0.62, 0.16).rotation.z = -0.1;
      rod(bay, "#b3896a", [-0.46, 0.33, 0.35], [0, -0.01, 0.35], 0.024);
      rod(bay, "#b3896a", [0.41, 0.33, 0.35], [0, -0.01, 0.35], 0.024);
      piece(bay, ball, "#98665e", 0, -0.01, 0.367, 0.07, 0.07, 0.035);
    } else if (i === 1) {
      for (let j = 0; j < 3; j++) {
        const form = groupAt(bay, (j - 1) * 0.21, 0.08 + j * 0.038, 0.249 + j * 0.034);
        form.rotation.z = (j - 1) * 0.23;
        box(form, j % 2 ? "#dae5c9" : "#f4e3bf", 0, 0, 0, 0.46, 0.62, 0.049);
        printedLines(form, 0, 0.1, 0.035, 0.29, 3, color);
      }
    } else if (i === 2) {
      box(bay, "#694f61", 0, 0.1, 0.268, 0.54, 0.71, 0.14).rotation.z = 0.12;
      piece(bay, new T.TorusGeometry(0.105, 0.019, 8, 19), "#d8bc85", -0.026, 0.12, 0.349);
      box(bay, "#d8bc85", -0.01, -0.057, 0.348, 0.28, 0.024, 0.012);
    } else {
      for (let j = 0; j < 4; j++) {
        const binder = groupAt(bay, -0.35 + j * 0.218, 0.1, 0.263);
        binder.rotation.z = -j * 0.045;
        box(binder, j % 2 ? "#ad8d65" : color, 0, 0, 0, 0.173, 0.59, 0.19);
        box(binder, cream, 0, 0.038, 0.105, 0.085, 0.3, 0.014);
      }
    }
  });
  box(g, "#945f62", 0, 0.093, 0.85, 3.9, 0.023, 3.16);
  for (const x of [-1.77, 1.77]) box(g, "#d1a878", x, 0.11, 0.86, 0.054, 0.009, 3.0);
}

function clinicRoom(g, targets) {
  floor(g, 0, 0, 9.71, 6.43, "#829387", "#bdc0a9");
  tileFloor(g, 0, 0, 9.71, 6.43, 0.43, ["#d9ddd0", "#acc4b7"]);
  box(g, "#c6ddd0", 0, 1.25, -3.13, 9.72, 2.51, 0.21);
  box(g, "#6d9a89", 0, 0.66, -2.999, 9.72, 1.303, 0.075);
  box(g, "#f0e5c8", 0, 1.31, -2.949, 9.72, 0.073, 0.085);
  windowAt(g, -2.66, 1.74, -2.924, 2.1, 1.03);
  windowAt(g, 2.15, 1.74, -2.924, 2.03, 1.03);
  for (const x of [-3.7, -2.8, -1.9]) {
    box(g, "#78988b", x, 0.48, -1.65, 0.66, 0.13, 0.63);
    box(g, "#78988b", x, 0.79, -1.92, 0.68, 0.55, 0.14).rotation.x = -0.12;
    for (const dx of [-0.22, 0.22]) {
      for (const dz of [-0.2, 0.2]) box(g, "#82918b", x + dx, 0.28, -1.65 + dz, 0.046, 0.46, 0.046);
    }
  }
  herbPot(g, -4.28, 1.91);
  for (const [x, z] of [
    [1.32, -2.6],
    [1.32, -0.3],
    [4.14, -2.6],
  ])
    rod(g, "#859994", [x, 0.08, z], [x, 2.48, z], 0.035);
  rod(g, "#859994", [1.32, 2.48, -0.3], [1.32, 2.48, -2.6], 0.037);
  rod(g, "#859994", [1.32, 2.48, -2.6], [4.14, 2.48, -2.6], 0.037);
  for (let i = 0; i < 18; i++)
    box(
      g,
      i % 2 ? "#89ab9b" : "#a8c4ac",
      1.32 + (i % 2) * 0.046,
      1.51,
      -2.54 + i * 0.125,
      0.082,
      1.81,
      0.131
    );
  const stretcher = groupAt(g, 2.92, 0, -1.24);
  box(stretcher, "#638d80", 0, 0.49, 0, 1.1, 0.19, 2.33);
  box(stretcher, "#dce9d9", 0, 0.65, 0, 1.08, 0.17, 2.26);
  box(stretcher, cream, 0, 0.81, -0.82, 0.86, 0.15, 0.44).rotation.x = 0.12;
  for (const x of [-0.39, 0.39]) {
    for (const z of [-0.76, 0.76]) {
      box(stretcher, "#879d91", x, 0.31, z, 0.085, 0.44, 0.085);
      piece(stretcher, ball, dark, x, 0.11, z, 0.075, 0.07, 0.068);
    }
  }
  // Upright leaflet rack in the waiting area.
  const rack = guideObject(targets, "student-health-insurance", -0.48, 0, 1.14, 2.43);
  box(rack, "#629283", 0, 0.13, 0.11, 1.48, 0.14, 0.58);
  for (const x of [-0.65, 0.65]) rod(rack, "#748f88", [x, 0.18, 0.14], [x, 1.91, -0.19], 0.041);
  const face = groupAt(rack, 0, 1.11, -0.04);
  face.rotation.x = -0.16;
  box(face, "#82ab9b", 0, 0, 0, 1.47, 1.66, 0.12);
  box(face, "#e0ead8", 0, 0.63, 0.072, 1.31, 0.25, 0.04);
  box(face, "#528579", 0, 0.632, 0.101, 0.257, 0.057, 0.014);
  box(face, "#528579", 0, 0.632, 0.101, 0.057, 0.17, 0.014);
  for (const y of [-0.46, 0.075]) {
    for (const x of [-0.43, 0, 0.43]) {
      box(face, "#e8ead5", x, y + 0.081, 0.092, 0.32, 0.43, 0.07);
      box(face, x === 0 ? "#719f89" : "#a5ba93", x, y + 0.194, 0.134, 0.24, 0.11, 0.013);
      printedLines(face, x, y + 0.08, 0.136, 0.23, 2);
    }
    box(face, "#55887b", 0, y - 0.085, 0.16, 1.39, 0.12, 0.18);
  }
}

function lectureRoom(g, targets) {
  floor(g, 0, 0, 10.1, 7.28, "#ba8864", "#d5ad84");
  box(g, "#ead0a4", 0, 1.53, -3.46, 9.99, 3.04, 0.23);
  box(g, "#d5b48a", -4.93, 1.32, -0.98, 0.2, 2.65, 4.73);
  for (const z of [-2.64, -1.51, -0.46]) windowAt(g, -4.81, 1.82, z, 0.68, 1.1, Math.PI / 2);
  for (const x of [-3.33, -1.14, 1.14, 3.33]) {
    box(g, "#d6bb92", x, 2.79, -3.29, 1.74, 0.26, 0.24);
    rod(g, "#dfc292", [x, 2.79, -3.34], [x, 2.79, -2.94], 0.036);
  }
  const chalkboard = guideObject(targets, "student-life-munich", 0, 1.6, -3.22, 2.98);
  box(chalkboard, "#8f654b", 0, 0, 0, 6.88, 1.81, 0.14);
  box(chalkboard, "#41675c", 0, 0, 0.09, 6.59, 1.6, 0.055);
  box(chalkboard, "#b38e63", 0, -0.75, 0.17, 6.71, 0.076, 0.225);
  for (const [x, y, width] of [
    [-2.16, 0.5, 1.08],
    [-2.09, 0.3, 1.23],
    [-2.28, 0.085, 0.85],
    [-2.13, -0.14, 1.15],
    [-2.28, -0.37, 0.85],
  ]) {
    box(chalkboard, "#b8c2a8", x, y, 0.125, width, 0.029, 0.017);
  }
  for (const x of [-0.73, 0.04, 0.81, 1.58, 2.35, 3.04])
    box(chalkboard, "#97b496", x, -0.1, 0.125, 0.024, 1.04, 0.016);
  for (const y of [-0.62, -0.27, 0.08, 0.42])
    box(chalkboard, "#97b496", 1.155, y, 0.125, 3.77, 0.023, 0.016);
  for (const [x, y] of [
    [-0.37, 0.26],
    [0.44, -0.095],
    [1.18, -0.42],
    [1.97, 0.26],
    [2.67, -0.1],
  ]) {
    box(chalkboard, "#d4c38d", x, y, 0.133, 0.28, 0.066, 0.013).rotation.z = -0.07;
  }
  box(chalkboard, "#eed8a8", -1.48, -0.69, 0.21, 0.18, 0.039, 0.047).rotation.y = 0.12;
  box(g, "#ba8760", 0, 0.16, -2.2, 8.86, 0.22, 2.1);
  for (let row = 0; row < 3; row++) {
    const z = -0.29 + row * 1.11;
    const elevation = 0.1 + row * 0.2;
    for (const x of [-2.61, 2.61]) {
      box(g, "#bd956e", x, elevation / 2, z, 3.58, elevation, 1.1);
      for (let i = 0; i < 5; i++) {
        const seat = x - 1.29 + i * 0.64;
        box(g, "#a86153", seat, elevation + 0.3, z + 0.13, 0.49, 0.115, 0.48);
        box(g, "#985147", seat, elevation + 0.52, z + 0.36, 0.49, 0.47, 0.12).rotation.x = -0.12;
        box(g, "#736050", seat + 0.27, elevation + 0.32, z + 0.19, 0.055, 0.31, 0.36);
      }
    }
  }
}

function loftRoom(g, targets) {
  floor(g, 0, 0, 10.36, 7.57, "#808683", "#abaeaa");
  for (let i = -4; i <= 4; i++) box(g, "#929995", i * 1.11, 0.068, 0, 0.025, 0.012, 7.51);
  box(g, "#b78871", 0, 1.62, -3.66, 10.35, 3.25, 0.23);
  box(g, "#ae816d", -5.08, 1.34, -1.45, 0.23, 2.7, 4.23);
  for (let i = 0; i < 14; i++) {
    const y = 0.14 + i * 0.211;
    box(g, "#d1a996", 0, y, -3.536, 10.28, 0.025, 0.009);
    for (let j = 0; j < 17; j++)
      box(g, "#d1a996", -4.82 + j * 0.57 + (i % 2) * 0.26, y + 0.105, -3.535, 0.024, 0.204, 0.009);
  }
  for (const x of [-3.14, 0, 3.14]) {
    windowAt(g, x, 2.08, -3.5, 2.24, 1.51);
    box(g, "#557475", x, 2.08, -3.39, 0.06, 1.5, 0.071);
  }
  for (const x of [-4.78, 0, 4.78]) {
    box(g, "#465e60", x, 1.63, -3.38, 0.13, 3.24, 0.23);
    rod(g, "#536969", [x, 3.18, -3.39], [x + 1.25, 3.92, -3.38], 0.068);
  }
  rod(g, "#536969", [-4.87, 3.24, -3.39], [4.89, 3.24, -3.39], 0.1);
  // Job listings on a freestanding wire grid.
  const jobs = guideObject(targets, "find-werkstudent-job", -3.21, 0, -0.59, 2.74);
  const steel = "#526c69";
  for (const x of [-1.13, 1.13]) {
    box(jobs, steel, x, 0.15, 0.13, 0.28, 0.15, 0.88);
    rod(jobs, steel, [x, 0.17, 0], [x, 2.31, 0], 0.053);
  }
  for (let i = 0; i < 10; i++) {
    const x = -1.11 + i * 0.247;
    rod(jobs, steel, [x, 0.62, 0], [x, 2.26, 0], 0.023);
  }
  for (let i = 0; i < 8; i++) {
    const y = 0.63 + i * 0.235;
    rod(jobs, steel, [-1.13, y, 0], [1.13, y, 0], 0.027);
  }
  for (const [x, y, color, angle] of [
    [-0.65, 1.69, "#ecd6a5", 0.11],
    [0.037, 1.45, "#9eb4ad", -0.12],
    [0.64, 1.85, cream, 0.075],
    [-0.63, 1.02, "#c48d74", -0.06],
  ]) {
    const listing = groupAt(jobs, x, y, 0.052);
    listing.rotation.z = angle;
    box(listing, color, 0, 0, 0, 0.43, 0.55, 0.04);
    printedLines(listing, 0, 0.1, 0.029, 0.29, 3, steel);
    box(listing, "#9c7756", 0, 0.275, 0.029, 0.097, 0.07, 0.038);
  }

  // A portfolio case stands open beside the workshop tool wall.
  const portfolio = guideObject(targets, "stay-after-graduation", -0.14, 0, 1.52, 1.56);
  box(portfolio, "#617b78", 0, 0.33, 0.095, 1.25, 0.54, 0.9);
  box(portfolio, "#ae9a77", 0, 0.61, 0.11, 1.18, 0.074, 0.82);
  box(portfolio, "#55706e", 0, 0.91, -0.4, 1.31, 0.65, 0.14).rotation.x = -0.19;
  box(portfolio, "#d1b278", 0, 0.94, -0.297, 1.1, 0.33, 0.029).rotation.x = -0.19;
  for (let i = 0; i < 3; i++) {
    const portfolioSheet = box(
      portfolio,
      i % 2 ? "#e5cfa5" : cream,
      (i - 1) * 0.22,
      0.658 + i * 0.018,
      0.1,
      0.45,
      0.024,
      0.61
    );
    portfolioSheet.rotation.y = (i - 1) * 0.23;
  }
  for (const x of [-0.44, 0.44]) box(portfolio, "#d0ad67", x, 0.49, 0.562, 0.082, 0.14, 0.042);

  // The tax file is stored in a tall metal cabinet.
  const tax = guideObject(targets, "first-tax-return", 3.53, 0, -0.95, 2.31);
  box(tax, "#81908b", 0, 0.93, 0, 1.39, 1.82, 0.72);
  for (const y of [0.36, 0.86, 1.37]) {
    box(tax, "#708781", 0, y, 0.402, 1.24, 0.44, 0.105);
    box(tax, "#d6c59e", 0, y + 0.1, 0.462, 0.32, 0.083, 0.037);
    rod(tax, "#ba9d67", [-0.13, y - 0.052, 0.48], [0.13, y - 0.052, 0.48], 0.039);
  }
  box(tax, "#617671", 0, 1.64, 0.54, 1.24, 0.19, 0.42);
  box(tax, "#e1ce9b", 0, 1.75, 0.63, 0.81, 0.07, 0.43).rotation.y = -0.12;

  box(g, "#aa835f", 0.08, 1.43, -3.228, 2.71, 1.31, 0.082);
  for (let i = 0; i < 5; i++) {
    const x = -0.98 + i * 0.52;
    rod(g, "#4e6460", [x, 1.14 + (i % 2) * 0.23, -3.15], [x, 1.72, -3.15], 0.047);
    piece(g, new T.TorusGeometry(0.13, 0.034, 7, 16), "#536b66", x, 1.72, -3.13);
  }
  for (const x of [-2.7, 2.7]) {
    box(g, "#bd9b58", x, 0.083, 2.63, 2.0, 0.014, 0.105);
    rod(g, "#bd9b58", [x - 1.0, 0.085, 2.63], [x - 1.0, 0.085, 2.0], 0.041);
  }
}

function marketRoom(g, targets, awnings) {
  floor(g, 0, 0, 9.86, 6.68, "#a29e83", "#c7bda0");
  tileFloor(g, 0, 0, 9.86, 6.68, 0.34, ["#cfc2a7", "#d8cbb1", "#cbbd9e", "#bcb39c"]);
  box(g, "#e2d3b5", 0, 0.095, 3.18, 9.87, 0.18, 0.31);
  for (let i = 0; i < 12; i++) box(g, "#b7ad93", -4.61 + i * 0.83, 0.193, 3.18, 0.019, 0.011, 0.29);
  canopy(g, awnings, -2.62, 2.29, -1.61, 3.45, 2.47, "#5b8569");
  canopy(g, awnings, 2.51, 2.43, -1.87, 3.35, 2.39, "#a05f5c");
  for (let i = 0; i < 5; i++) {
    const x = -3.93 + i * 0.62;
    box(g, "#a78360", x, 0.48, -1.82, 0.57, 0.75, 0.77);
    box(g, "#cba87c", x, 0.89, -1.82, 0.56, 0.18, 0.78);
    for (let j = 0; j < 12; j++) {
      piece(
        g,
        ball,
        ["#bf7650", "#d29b53", "#8b9a64", "#b96b5d", "#95a165"][i],
        x - 0.18 + (j % 3) * 0.171,
        1.015 + (j % 2) * 0.022,
        -2.1 + Math.floor(j / 3) * 0.17,
        0.093,
        0.091,
        0.092
      );
    }
  }
  for (const z of [-2.27, -1.46, -0.65]) {
    box(g, "#925f59", 3.75, 0.76, z, 0.38, 1.37, 0.74);
    for (let i = 0; i < 4; i++) box(g, cream, 3.535, 0.33 + i * 0.27, z, 0.055, 0.17, 0.52);
  }
  box(g, "#415b51", 0.02, 0.62, -1.58, 0.85, 0.98, 0.092).rotation.x = 0.11;
  for (let i = 0; i < 4; i++)
    box(g, "#c3bb9d", 0.02, 0.45 + i * 0.14, -1.48 - i * 0.013, 0.47 - i * 0.07, 0.018, 0.013);
  // A letterbox and a transit ticket machine sit at opposite ends of the market.
  const mail = guideObject(targets, "letters-contracts-scams", -2.59, 0, 1.34, 2.16);
  const red = "#a85d55";
  box(mail, "#8c7c64", 0, 0.123, 0, 0.82, 0.15, 0.63);
  for (const x of [-0.24, 0.24]) box(mail, "#6a6660", x, 0.43, 0, 0.13, 0.7, 0.21);
  box(mail, red, 0, 1.094, 0, 1.02, 0.81, 0.54);
  box(mail, "#ba7861", 0, 1.532, 0.005, 1.1, 0.12, 0.61);
  box(mail, "#714f47", 0, 1.284, 0.276, 0.72, 0.111, 0.047);
  const envelope = groupAt(mail, -0.08, 1.286, 0.366);
  box(envelope, cream, 0, 0, 0, 0.47, 0.029, 0.27).rotation.x = -0.13;
  for (const x of [-0.21, 0.21]) {
    rod(envelope, "#c7a983", [x, 0.022, -0.11], [0, 0.026, 0.074], 0.008);
  }
  mail.userData.reveal = envelope;
  box(mail, "#eed7b2", -0.03, 1.014, 0.283, 0.33, 0.18, 0.02);
  rod(mail, red, [-0.18, 1.085, 0.301], [-0.03, 0.984, 0.301], 0.013);
  rod(mail, red, [0.12, 1.085, 0.301], [-0.03, 0.984, 0.301], 0.013);

  const ticket = guideObject(targets, "essential-apps-munich", 2.67, 0, 1.17, 2.5);
  box(ticket, "#777d70", 0, 0.13, 0, 0.9, 0.15, 0.6);
  box(ticket, "#4f7772", 0, 0.95, 0, 0.89, 1.71, 0.57);
  box(ticket, "#c7cfad", 0, 1.53, 0.297, 0.72, 0.37, 0.054);
  box(ticket, "#638f86", 0, 1.548, 0.328, 0.54, 0.265, 0.021);
  const path = [
    [-0.207, 1.493, 0.344],
    [-0.07, 1.557, 0.344],
    [0.056, 1.519, 0.344],
    [0.196, 1.603, 0.344],
  ];
  for (let i = 1; i < path.length; i++) rod(ticket, "#e8d3a6", path[i - 1], path[i], 0.012);
  for (const mark of path) piece(ticket, ball, "#ddd6a9", ...mark, 0.026, 0.026, 0.012);
  box(ticket, "#b6c1a8", 0.16, 1.183, 0.313, 0.24, 0.11, 0.044);
  box(ticket, "#404f4c", -0.12, 1.015, 0.313, 0.42, 0.092, 0.04);
  box(ticket, cream, -0.11, 0.974, 0.355, 0.29, 0.1, 0.013);
  box(ticket, "#728a7f", 0, 1.853, 0, 0.98, 0.133, 0.63);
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
  const stations = district.guides.map((guide, guideIndex) => {
    const target = targets.userData.guides.get(guide.slug);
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
      mesh.userData.index = guideIndex;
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
    [6.2, 10.2, 15.4],
    [6.8, 11.6, 15.0],
    [8, 12.1, 14.8],
    [7, 11.7, 15.4],
    [8.9, 10.6, 16.0],
    [6.7, 12.7, 14.4],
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
    const span = active === null ? Math.max(36.8, 23.8 * aspect) : Math.max(13.8, 10.1 * aspect);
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
    renderer.shadowMap.needsUpdate = true;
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
