"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

const GLB_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb";

const TOTAL_DOTS = 66000;
const CANDIDATE_COUNT = TOTAL_DOTS * 5; // 330,000

/* ── Bust Shaders ── */
const BUST_VERT = /* glsl */ `
  attribute vec3 aNormal;
  attribute float aPart;
  attribute float aRand;
  attribute vec2 aShade;

  uniform float uTime;
  uniform float uAssemble;
  uniform float uSize;
  uniform float uGlint;
  uniform float uShine;
  uniform vec2 uHead;
  uniform vec3 uLight;
  uniform vec3 uRingCenter;
  uniform float uRingRadius;

  varying float vAlpha;
  varying float vBright;
  varying float vPart;
  varying float vGlint;
  varying float vShine;

  vec3 rotY(vec3 v, float a) {
    float c = cos(a), s = sin(a);
    return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
  }

  vec3 rotX(vec3 v, float a) {
    float c = cos(a), s = sin(a);
    return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
  }

  void main() {
    vec3 p = position;
    vec3 n = normalize(aNormal);

    // 1. Head turn around pivot (0, -1, 0)
    float head = smoothstep(-1.3, -0.6, p.y);
    float ay = uHead.x * (0.25 + 0.75 * head);
    float ax = uHead.y * head;

    vec3 pivot = vec3(0.0, -1.0, 0.0);
    p = rotX(rotY(p - pivot, ay), ax) + pivot;
    n = normalize(rotX(rotY(n, ay), ax));

    vec3 turnedHome = p;

    // 2. Gentle breathing along normal
    p += n * (sin(uTime * 1.4 + aRand * 60.0) * 0.006);

    // 3. Ring-to-bust entrance arc
    float r2 = fract(sin(aRand * 91.7) * 43758.5453);
    float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0.0, 1.0);
    float e = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5;

    float ang = aRand * 6.28318530718;
    float rRing = uRingRadius * (1.0 + (r2 - 0.5) * 0.06);
    // Match SVG 12-o'clock start going clockwise: cos(ang - pi/2) = sin(ang), -sin(ang - pi/2) = cos(ang)
    vec3 startPos = uRingCenter + vec3(sin(ang) * rRing, cos(ang) * rRing, 0.0);

    vec3 arcOffset = vec3(
      sin(aRand * 40.0 + uTime * 0.3),
      cos(aRand * 31.0),
      0.9 + r2 * 1.4
    ) * sin(e * 3.14159265359) * 0.45;

    vec3 finalPos = mix(startPos, p, e) + arcOffset;

    // 4. Lighting terms
    vec4 worldPos4 = modelMatrix * vec4(finalPos, 1.0);
    vec3 toLight = uLight - worldPos4.xyz;
    float lightDist2 = dot(toLight, toLight);
    vec3 toLightDir = toLight * inversesqrt(max(lightDist2, 1e-6));

    float lit = max(dot(n, toLightDir), 0.0) / (1.0 + lightDist2 * 0.32);
    vec3 keyDir = normalize(vec3(-0.5, 0.6, 0.7));
    float key = max(dot(n, keyDir), 0.0);

    vec3 viewNorm = normalize(normalMatrix * n);
    float facing = viewNorm.z;
    float rim = pow(1.0 - abs(facing), 3.0);

    // 5. Base brightness
    float b = 0.3 + key * 0.22 + lit * 1.5 + rim * 0.14;
    b *= mix(0.55, 1.0, smoothstep(-0.3, 0.25, facing));

    // 6. Depth shading (ridge & thin)
    float ridge = aShade.x;
    float thin = aShade.y;
    b *= ridge > 0.0 ? (1.0 + ridge * 0.7) : (1.0 + ridge * 0.5);
    b += thin * (0.26 + key * 0.3);

    // 7. Part multipliers
    if (abs(aPart - 2.0) < 0.2) b *= 0.9;
    if (aPart > 2.5) b *= 0.78;
    if (abs(aPart - 4.0) < 0.2) b *= 0.7;
    b *= (0.7 + r2 * 0.5);

    // 8. Glint across leaves (2) & visor (3, 4)
    float glint = 0.0;
    if (aPart > 1.5) {
      glint = smoothstep(0.09, 0.0, abs(position.x - uGlint));
      b += glint * 1.2;
    }

    // 9. Diagonal shine sweep
    float band = turnedHome.y - turnedHome.x * 0.5 - uShine;
    float shine = exp(-(band * band) * 4.0);
    b += shine * 1.3;

    // 10-11. Alpha & size
    vAlpha = mix(0.75, 1.0, e);
    vBright = b;
    vPart = aPart;
    vGlint = glint;
    vShine = shine;

    vec4 mvPos = viewMatrix * worldPos4;
    float depth = max(0.25, -mvPos.z);
    gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1.0 + shine * 0.6) / depth;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BUST_FRAG = /* glsl */ `
  precision highp float;

  uniform vec3 uInk;
  uniform vec3 uBlue;
  uniform vec3 uCream;

  varying float vAlpha;
  varying float vBright;
  varying float vPart;
  varying float vGlint;
  varying float vShine;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r2 = dot(d, d);
    if (r2 > 0.25) discard;

    float alpha = exp(-16.0 * r2) * vAlpha;
    vec3 ink = mix(uInk, uCream, clamp(vShine * 0.6, 0.0, 1.0));
    if (abs(vPart - 4.0) < 0.2) {
      ink = mix(ink, uBlue, 0.6);
    }
    ink = mix(ink, uBlue, clamp(vGlint * 0.7, 0.0, 1.0));

    gl_FragColor = vec4(ink * vBright * alpha, alpha);
  }
`;

/* ── Cursor Light Shaders ── */
const LIGHT_VERT = /* glsl */ `
  uniform float uSize;
  uniform float uOn;
  varying float vOn;

  void main() {
    vOn = uOn;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float depth = max(0.25, -mvPos.z);
    gl_PointSize = uSize * uOn / depth;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const LIGHT_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uCream;
  uniform vec3 uTech;
  varying float vOn;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d) * 2.0;
    if (r > 1.0) discard;

    float core = smoothstep(0.14, 0.08, r);
    float glow = exp(-4.0 * r) * 0.45 + exp(-12.0 * r) * 0.7;
    vec3 col = mix(uTech, uCream, 0.65) * glow + vec3(1.0) * core;
    gl_FragColor = vec4(col * vOn, (glow + core) * vOn);
  }
`;

/* ── Drifting Dust Shaders ── */
const DUST_VERT = /* glsl */ `
  attribute float aRand;
  uniform float uTime;
  uniform float uSize;
  uniform float uOn;
  varying float vRand;
  varying float vOn;

  void main() {
    vRand = aRand;
    vOn = uOn;
    vec3 p = position;
    float speed = 0.03 + aRand * 0.05;
    p.y = mod(p.y + 6.0 + uTime * speed, 12.0) - 6.0;
    p.x += sin(uTime * 0.2 + aRand * 40.0) * 0.15;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    float depth = max(0.25, -mvPos.z);
    gl_PointSize = uSize * (0.5 + aRand) / depth;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uInk;
  varying float vRand;
  varying float vOn;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r2 = dot(d, d);
    if (r2 > 0.25) discard;
    float alpha = exp(-16.0 * r2);
    float bright = (0.1 + vRand * 0.18) * vOn;
    gl_FragColor = vec4(uInk * bright * alpha, alpha * bright);
  }
`;

/* ── Helper: build 66,000 dots from parsed GLTF ── */
function buildBustAttributes(gltfScene) {
  let firstMesh = null;
  gltfScene.traverse((obj) => {
    if (!firstMesh && obj.isMesh) firstMesh = obj;
  });
  if (!firstMesh) throw new Error("No mesh found in GLB");

  firstMesh.updateWorldMatrix(true, false);
  const geom = firstMesh.geometry.clone();
  geom.applyMatrix4(firstMesh.matrixWorld);
  if (!geom.attributes.normal) geom.computeVertexNormals();

  const sampler = new MeshSurfaceSampler(new THREE.Mesh(geom)).build();
  const tmpPos = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();

  const candPos = new Float32Array(CANDIDATE_COUNT * 3);
  const candNorm = new Float32Array(CANDIDATE_COUNT * 3);
  const leafIndices = [];
  const nonLeafIndices = [];

  // Face height map for visor fitting
  const heightMap = new Map();
  const hmKey = (ix, iz) => `${ix},${iz}`;

  for (let i = 0; i < CANDIDATE_COUNT; i++) {
    sampler.sample(tmpPos, tmpNorm);
    const x = tmpPos.x;
    const y = tmpPos.y;
    const z = tmpPos.z;

    candPos[i * 3] = x;
    candPos[i * 3 + 1] = y;
    candPos[i * 3 + 2] = z;
    candNorm[i * 3] = tmpNorm.x;
    candNorm[i * 3 + 1] = tmpNorm.y;
    candNorm[i * 3 + 2] = tmpNorm.z;

    // Height map: nz >= 0.2, x in [-0.32, 0.32], y in [0.2, 0.45], cell 0.01 x 0.01
    if (tmpNorm.z >= 0.2 && x >= -0.32 && x <= 0.32 && y >= 0.2 && y <= 0.45) {
      const ix = Math.floor(x / 0.01);
      const iy = Math.floor(y / 0.01);
      const k = hmKey(ix, iy);
      const prev = heightMap.get(k);
      if (prev === undefined || z > prev) heightMap.set(k, z);
    }

    // Leaf sprig (part 2)
    const dx = x - 0.02;
    const dz = z + 0.06;
    if (x > 0.13 && y > 0.6 && dx * dx + dz * dz > 0.035) {
      leafIndices.push(i);
    } else {
      nonLeafIndices.push(i);
    }
  }

  geom.dispose();

  const faceHeight = (x, y) => {
    const ix = Math.floor(x / 0.01);
    const iy = Math.floor(y / 0.01);
    let maxZ = -Infinity;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const v = heightMap.get(hmKey(ix + dx, iy + dy));
        if (v !== undefined && v > maxZ) maxZ = v;
      }
    }
    return maxZ;
  };

  // Visor geometry & fitting
  const W = 0.215;
  const clearance = 0.028;
  const topEdge = (x) => 0.378 - 0.022 * Math.pow(x / W, 2);
  const lowEdge = (x) =>
    0.282 + 0.032 * Math.exp(-Math.pow(x / 0.034, 2)) + 0.026 * Math.pow(x / W, 4);

  let maxFront = -Infinity;
  for (let x = -0.06; x <= 0.0601; x += 0.01) {
    for (let y = 0.3; y <= 0.3601; y += 0.01) {
      const h = faceHeight(x, y);
      if (h > maxFront) maxFront = h;
    }
  }
  const front = (isFinite(maxFront) ? maxFront : 0.38) + clearance;

  let wrap = Infinity;
  for (let x = -W; x <= W + 0.0001; x += 0.01) {
    if (Math.abs(x) < 0.05) continue;
    let need = -Infinity;
    const yLo = lowEdge(x);
    const yHi = topEdge(x);
    for (let y = yLo; y <= yHi + 0.0001; y += 0.01) {
      const h = faceHeight(x, y);
      if (h > need) need = h;
    }
    if (isFinite(need)) {
      const candidateWrap = (front - need - 0.7 * clearance) / (x * x);
      if (candidateWrap < wrap) wrap = candidateWrap;
    }
  }
  if (!isFinite(wrap) || wrap <= 0) wrap = 2.4;

  const visorZ = (x) => front - wrap * x * x;

  // Deterministic PRNG for clean jitter
  let seed = 42069;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const visorDots = [];
  const pushVisor = (x, y, z, part) => {
    const nx = 2 * wrap * x;
    const nz = 1;
    const len = Math.hypot(nx, nz) || 1;
    visorDots.push({ x, y, z, nx: nx / len, ny: 0, nz: nz / len, part });
  };

  // 950 top bar
  for (let i = 0; i < 950; i++) {
    const x = (rand() * 2 - 1) * W;
    const r = rand();
    const y = topEdge(x) - r * r * 0.016;
    const z = visorZ(x) + 0.004 + (rand() - 0.5) * 0.002;
    pushVisor(x + (rand() - 0.5) * 0.002, y, z, 3);
  }
  // 380 lower edge
  for (let i = 0; i < 380; i++) {
    const x = (rand() * 2 - 1) * W;
    const y = lowEdge(x) + (rand() - 0.5) * 0.004;
    const z = visorZ(x) + 0.002 + (rand() - 0.5) * 0.002;
    pushVisor(x + (rand() - 0.5) * 0.002, y, z, 3);
  }
  // 70 at each end
  for (const sign of [-1, 1]) {
    const xEnd = sign * W;
    const yLo = lowEdge(xEnd);
    const yHi = topEdge(xEnd);
    for (let i = 0; i < 70; i++) {
      const y = yLo + rand() * (yHi - yLo);
      const x = xEnd + (rand() - 0.5) * 0.004;
      const z = visorZ(xEnd) + 0.002 + (rand() - 0.5) * 0.002;
      pushVisor(x, y, z, 3);
    }
  }
  // 1500 lens dots (part 4)
  for (let i = 0; i < 1500; i++) {
    const x = (rand() * 2 - 1) * W;
    const yLo = lowEdge(x);
    const yHi = topEdge(x);
    const y = yLo + rand() * (yHi - yLo);
    const z = visorZ(x) + (rand() - 0.5) * 0.002;
    pushVisor(x + (rand() - 0.5) * 0.002, y, z, 4);
  }
  // 70 per side for arms
  for (const sign of [-1, 1]) {
    const xBase = sign * W;
    const yBase = topEdge(xBase) - 0.008;
    const zBase = visorZ(xBase);
    for (let i = 0; i < 70; i++) {
      const t = rand();
      const x = xBase + sign * t * 0.03 + (rand() - 0.5) * 0.002;
      const y = yBase + (rand() - 0.5) * 0.004;
      const z = zBase - t * 0.15 + (rand() - 0.5) * 0.002;
      pushVisor(x, y, z, 3);
    }
  }

  // Keep first 60% of leaf dots
  const keptLeafCount = Math.floor(leafIndices.length * 0.6);
  const keptLeafIndices = leafIndices.slice(0, keptLeafCount);

  const bustNeeded = Math.max(0, TOTAL_DOTS - visorDots.length - keptLeafIndices.length);

  // Voxel grid of 0.022 model units for bust even density
  const VOX = 0.022;
  const voxels = new Map();
  for (let k = 0; k < nonLeafIndices.length; k++) {
    const idx = nonLeafIndices[k];
    const vx = Math.floor(candPos[idx * 3] / VOX);
    const vy = Math.floor(candPos[idx * 3 + 1] / VOX);
    const vz = Math.floor(candPos[idx * 3 + 2] / VOX);
    const key = `${vx},${vy},${vz}`;
    let list = voxels.get(key);
    if (!list) {
      list = [];
      voxels.set(key, list);
    }
    list.push(idx);
  }

  const targetPoolSize = Math.ceil(1.8 * bustNeeded);
  const voxelLists = Array.from(voxels.values());
  let lo = 1;
  let hi = 200;
  let bestCap = hi;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    let sum = 0;
    for (let v = 0; v < voxelLists.length; v++) {
      sum += Math.min(voxelLists[v].length, mid);
    }
    if (sum >= targetPoolSize) {
      bestCap = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }

  const bustPool = [];
  for (let v = 0; v < voxelLists.length; v++) {
    const list = voxelLists[v];
    const take = Math.min(list.length, bestCap);
    for (let j = 0; j < take; j++) bustPool.push(list[j]);
  }

  // Fisher-Yates shuffle bustPool
  for (let i = bustPool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = bustPool[i];
    bustPool[i] = bustPool[j];
    bustPool[j] = tmp;
  }

  const finalBustCount = Math.min(bustNeeded, bustPool.length);

  // Combine all 66,000 dots in model units first for neighborhood depth calculation
  const modelPos = new Float32Array(TOTAL_DOTS * 3);
  const finalNorm = new Float32Array(TOTAL_DOTS * 3);
  const finalPart = new Float32Array(TOTAL_DOTS);
  const finalRand = new Float32Array(TOTAL_DOTS);

  let writeIdx = 0;
  for (let i = 0; i < visorDots.length && writeIdx < TOTAL_DOTS; i++) {
    const d = visorDots[i];
    modelPos[writeIdx * 3] = d.x;
    modelPos[writeIdx * 3 + 1] = d.y;
    modelPos[writeIdx * 3 + 2] = d.z;
    finalNorm[writeIdx * 3] = d.nx;
    finalNorm[writeIdx * 3 + 1] = d.ny;
    finalNorm[writeIdx * 3 + 2] = d.nz;
    finalPart[writeIdx] = d.part;
    finalRand[writeIdx] = rand();
    writeIdx++;
  }

  for (let i = 0; i < keptLeafIndices.length && writeIdx < TOTAL_DOTS; i++) {
    const ci = keptLeafIndices[i];
    modelPos[writeIdx * 3] = candPos[ci * 3];
    modelPos[writeIdx * 3 + 1] = candPos[ci * 3 + 1];
    modelPos[writeIdx * 3 + 2] = candPos[ci * 3 + 2];
    finalNorm[writeIdx * 3] = candNorm[ci * 3];
    finalNorm[writeIdx * 3 + 1] = candNorm[ci * 3 + 1];
    finalNorm[writeIdx * 3 + 2] = candNorm[ci * 3 + 2];
    finalPart[writeIdx] = 2;
    finalRand[writeIdx] = rand();
    writeIdx++;
  }

  for (let i = 0; i < finalBustCount && writeIdx < TOTAL_DOTS; i++) {
    const ci = bustPool[i];
    modelPos[writeIdx * 3] = candPos[ci * 3];
    modelPos[writeIdx * 3 + 1] = candPos[ci * 3 + 1];
    modelPos[writeIdx * 3 + 2] = candPos[ci * 3 + 2];
    finalNorm[writeIdx * 3] = candNorm[ci * 3];
    finalNorm[writeIdx * 3 + 1] = candNorm[ci * 3 + 1];
    finalNorm[writeIdx * 3 + 2] = candNorm[ci * 3 + 2];
    finalPart[writeIdx] = 1;
    finalRand[writeIdx] = rand();
    writeIdx++;
  }

  // Fallback top-up if ever short of 66,000
  let fallbackCursor = 0;
  while (writeIdx < TOTAL_DOTS) {
    const ci = nonLeafIndices[fallbackCursor % nonLeafIndices.length];
    modelPos[writeIdx * 3] = candPos[ci * 3];
    modelPos[writeIdx * 3 + 1] = candPos[ci * 3 + 1];
    modelPos[writeIdx * 3 + 2] = candPos[ci * 3 + 2];
    finalNorm[writeIdx * 3] = candNorm[ci * 3];
    finalNorm[writeIdx * 3 + 1] = candNorm[ci * 3 + 1];
    finalNorm[writeIdx * 3 + 2] = candNorm[ci * 3 + 2];
    finalPart[writeIdx] = 1;
    finalRand[writeIdx] = rand();
    writeIdx++;
    fallbackCursor++;
  }

  // Local neighborhood depth values (aShade) using first half of candidates in R=0.03 grid
  const R = 0.03;
  const R2 = R * R;
  const halfCand = Math.floor(CANDIDATE_COUNT * 0.5);
  const hashGrid = new Map();
  const cellKey = (ix, iy, iz) => ((ix + 512) << 20) ^ ((iy + 512) << 10) ^ (iz + 512);

  for (let i = 0; i < halfCand; i++) {
    const ix = Math.floor(candPos[i * 3] / R);
    const iy = Math.floor(candPos[i * 3 + 1] / R);
    const iz = Math.floor(candPos[i * 3 + 2] / R);
    const k = cellKey(ix, iy, iz);
    let bucket = hashGrid.get(k);
    if (!bucket) {
      bucket = [];
      hashGrid.set(k, bucket);
    }
    bucket.push(i);
  }

  const rawRidge = new Float32Array(TOTAL_DOTS);
  const absRidge = new Float32Array(TOTAL_DOTS);
  const counts = new Float32Array(TOTAL_DOTS);

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const px = modelPos[i * 3];
    const py = modelPos[i * 3 + 1];
    const pz = modelPos[i * 3 + 2];
    const nx = finalNorm[i * 3];
    const ny = finalNorm[i * 3 + 1];
    const nz = finalNorm[i * 3 + 2];

    const ix = Math.floor(px / R);
    const iy = Math.floor(py / R);
    const iz = Math.floor(pz / R);

    let sumDx = 0;
    let sumDy = 0;
    let sumDz = 0;
    let cnt = 0;

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const bucket = hashGrid.get(cellKey(ix + dx, iy + dy, iz + dz));
          if (!bucket) continue;
          for (let b = 0; b < bucket.length; b++) {
            const ci = bucket[b];
            const ox = candPos[ci * 3] - px;
            const oy = candPos[ci * 3 + 1] - py;
            const oz = candPos[ci * 3 + 2] - pz;
            if (ox * ox + oy * oy + oz * oz <= R2) {
              sumDx += ox;
              sumDy += oy;
              sumDz += oz;
              cnt++;
            }
          }
        }
      }
    }

    counts[i] = cnt;
    if (cnt > 0) {
      const avgX = sumDx / cnt;
      const avgY = sumDy / cnt;
      const avgZ = sumDz / cnt;
      const rVal = -(avgX * nx + avgY * ny + avgZ * nz) / R;
      rawRidge[i] = rVal;
      absRidge[i] = Math.abs(rVal);
    }
  }

  const sortedAbs = Float32Array.from(absRidge).sort();
  const p90 = sortedAbs[Math.floor(TOTAL_DOTS * 0.9)] || 1;
  const sortedCounts = Float32Array.from(counts).sort();
  const medianCount = sortedCounts[Math.floor(TOTAL_DOTS * 0.5)] || 1;
  const thinDenom = 0.55 * medianCount;

  const finalShade = new Float32Array(TOTAL_DOTS * 2);
  const worldPos = new Float32Array(TOTAL_DOTS * 3);
  let minNonBustX = Infinity;
  let maxNonBustX = -Infinity;

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const ridgeNorm = Math.max(-1, Math.min(1, rawRidge[i] / p90));
    const thinNorm = Math.max(0, Math.min(1, 1 - counts[i] / thinDenom));
    finalShade[i * 2] = ridgeNorm;
    finalShade[i * 2 + 1] = thinNorm;

    const wx = modelPos[i * 3] * 2.8;
    const wy = modelPos[i * 3 + 1] * 2.8 - 0.68;
    const wz = modelPos[i * 3 + 2] * 2.8;

    worldPos[i * 3] = wx;
    worldPos[i * 3 + 1] = wy;
    worldPos[i * 3 + 2] = wz;

    if (finalPart[i] > 1.5) {
      if (wx < minNonBustX) minNonBustX = wx;
      if (wx > maxNonBustX) maxNonBustX = wx;
    }
  }

  return {
    worldPos,
    finalNorm,
    finalPart,
    finalRand,
    finalShade,
    minNonBustX: isFinite(minNonBustX) ? minNonBustX : -0.6,
    maxNonBustX: isFinite(maxNonBustX) ? maxNonBustX : 0.7,
  };
}

export default function NoaDotPortrait({ onProgress, onReady, onError }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controller = new AbortController();
    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let cleanupListeners = () => {};

    async function init() {
      try {
        const res = await fetch(GLB_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const totalHeader = Number(res.headers.get("Content-Length") || 0);
        const reader = res.body?.getReader();
        let buffer;

        if (reader) {
          const chunks = [];
          let received = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            const prog = totalHeader > 0
              ? Math.min(0.99, received / totalHeader)
              : Math.min(0.95, received / (1.5 * 1024 * 1024));
            onProgress?.(prog);
          }
          const combined = new Uint8Array(received);
          let offset = 0;
          for (const chunk of chunks) {
            combined.set(chunk, offset);
            offset += chunk.byteLength;
          }
          buffer = combined.buffer;
        } else {
          buffer = await res.arrayBuffer();
        }

        if (disposed) return;

        const loader = new GLTFLoader();
        const gltf = await new Promise((resolve, reject) => {
          loader.parse(buffer, "", resolve, reject);
        });

        if (disposed) return;

        const attrs = buildBustAttributes(gltf.scene);
        onProgress?.(1);

        if (!prefersReduced) {
          await new Promise((r) => setTimeout(r, 380));
        }
        if (disposed) return;

        /* ── WebGL Renderer, Camera & Scene ── */
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(dpr);
        renderer.setClearColor(0x0f110d, 1);
        renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const target = new THREE.Vector3(0, -0.15, 0);
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

        const tan15 = Math.tan((15 * Math.PI) / 180);
        const ringCenter = new THREE.Vector3(0, -0.15, 0);

        const bustUniforms = {
          uTime: { value: 0 },
          uAssemble: { value: prefersReduced ? 1 : 0 },
          uSize: { value: 26 * dpr },
          uGlint: { value: -9 },
          uShine: { value: 99 },
          uHead: { value: new THREE.Vector2(0, 0) },
          uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) },
          uRingCenter: { value: ringCenter },
          uRingRadius: { value: 0.45 },
          uInk: { value: new THREE.Color("#67e8f9") },
          uBlue: { value: new THREE.Color("#22d3ee") },
          uCream: { value: new THREE.Color("#38bdf8") },
        };

        const lightUniforms = {
          uSize: { value: 240 * dpr },
          uOn: { value: prefersReduced ? 1 : 0 },
          uCream: { value: new THREE.Color("#38bdf8") },
          uTech: { value: new THREE.Color("#22d3ee") },
        };

        const dustUniforms = {
          uTime: { value: 0 },
          uSize: { value: 22 * dpr },
          uOn: { value: prefersReduced ? 1 : 0 },
          uInk: { value: new THREE.Color("#67e8f9") },
        };

        /* 1. Bust Points (66,000 dots) */
        const bustGeom = new THREE.BufferGeometry();
        bustGeom.setAttribute("position", new THREE.BufferAttribute(attrs.worldPos, 3));
        bustGeom.setAttribute("aNormal", new THREE.BufferAttribute(attrs.finalNorm, 3));
        bustGeom.setAttribute("aPart", new THREE.BufferAttribute(attrs.finalPart, 1));
        bustGeom.setAttribute("aRand", new THREE.BufferAttribute(attrs.finalRand, 1));
        bustGeom.setAttribute("aShade", new THREE.BufferAttribute(attrs.finalShade, 2));

        const bustMat = new THREE.ShaderMaterial({
          vertexShader: BUST_VERT,
          fragmentShader: BUST_FRAG,
          uniforms: bustUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const bustPoints = new THREE.Points(bustGeom, bustMat);
        bustPoints.frustumCulled = false;
        scene.add(bustPoints);

        /* 2. Cursor Light Point */
        const lightPosAttr = new THREE.BufferAttribute(new Float32Array([-1.4, 1.2, 1.6]), 3);
        const lightGeom = new THREE.BufferGeometry();
        lightGeom.setAttribute("position", lightPosAttr);
        const lightMat = new THREE.ShaderMaterial({
          vertexShader: LIGHT_VERT,
          fragmentShader: LIGHT_FRAG,
          uniforms: lightUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const lightPoint = new THREE.Points(lightGeom, lightMat);
        lightPoint.frustumCulled = false;
        scene.add(lightPoint);

        /* 3. Drifting Dust Points (900 dots) */
        const DUST_COUNT = 900;
        const dustPos = new Float32Array(DUST_COUNT * 3);
        const dustRand = new Float32Array(DUST_COUNT);
        for (let i = 0; i < DUST_COUNT; i++) {
          dustPos[i * 3] = (Math.random() * 2 - 1) * 9;
          dustPos[i * 3 + 1] = (Math.random() * 2 - 1) * 6;
          dustPos[i * 3 + 2] = -6 + Math.random() * 8;
          dustRand[i] = Math.random();
        }
        const dustGeom = new THREE.BufferGeometry();
        dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
        dustGeom.setAttribute("aRand", new THREE.BufferAttribute(dustRand, 1));
        const dustMat = new THREE.ShaderMaterial({
          vertexShader: DUST_VERT,
          fragmentShader: DUST_FRAG,
          uniforms: dustUniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const dustPoints = new THREE.Points(dustGeom, dustMat);
        dustPoints.frustumCulled = false;
        scene.add(dustPoints);

        /* ── Resize handler ── */
        const updateSize = () => {
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          const curDpr = Math.min(window.devicePixelRatio || 1, 2);
          const aspect = w / Math.max(1, h);

          renderer.setPixelRatio(curDpr);
          renderer.setSize(w, h);
          camera.aspect = aspect;
          camera.updateProjectionMatrix();

          const dist = Math.max(2.35 / tan15, 1.7 / (tan15 * aspect));
          camera.position.set(0, -0.15, dist);
          camera.lookAt(target);
          camera.updateMatrixWorld(true);

          const pxWorld = (2 * dist * tan15) / Math.max(1, h);
          bustUniforms.uRingRadius.value = 92 * pxWorld;
          bustUniforms.uSize.value = 26 * curDpr;
          lightUniforms.uSize.value = 240 * curDpr;
          dustUniforms.uSize.value = 22 * curDpr;
        };
        updateSize();

        /* ── Pointer / Ray Light Tracking ── */
        let hasPointer = false;
        let lastTouchMs = 0;
        const pointerNdc = new THREE.Vector2();
        const raycaster = new THREE.Raycaster();
        const lightPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.6);
        const rayHit = new THREE.Vector3();

        const lightCurrent = new THREE.Vector3(-1.4, 1.2, 1.6);
        const lightTarget = new THREE.Vector3(-1.4, 1.2, 1.6);
        const headCurrent = new THREE.Vector2(0, 0);
        const headTarget = new THREE.Vector2(0, 0);

        const updateFromPointer = (clientX, clientY, isTouchEvent) => {
          const rect = container.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          hasPointer = true;
          if (isTouchEvent) lastTouchMs = performance.now();
        };

        const onPointerMove = (e) => updateFromPointer(e.clientX, e.clientY, e.pointerType === "touch");
        const onPointerDown = (e) => updateFromPointer(e.clientX, e.clientY, e.pointerType === "touch");
        const onPointerLeave = () => { hasPointer = false; };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerdown", onPointerDown, { passive: true });
        document.addEventListener("pointerleave", onPointerLeave);
        window.addEventListener("resize", updateSize);

        cleanupListeners = () => {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("pointerdown", onPointerDown);
          document.removeEventListener("pointerleave", onPointerLeave);
          window.removeEventListener("resize", updateSize);
          bustGeom.dispose();
          bustMat.dispose();
          lightGeom.dispose();
          lightMat.dispose();
          dustGeom.dispose();
          dustMat.dispose();
          renderer?.dispose();
          if (renderer?.domElement?.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };

        /* ── Animation Loop ── */
        let readyFired = false;
        if (prefersReduced) {
          readyFired = true;
          onReady?.();
        }

        const startMs = performance.now();
        let prevMs = startMs;

        const glintMin = attrs.minNonBustX - 0.15;
        const glintMax = attrs.maxNonBustX + 0.15;

        const tick = (now) => {
          if (disposed) return;
          const dt = Math.min(0.05, (now - prevMs) / 1000);
          prevMs = now;
          const t = (now - startMs) / 1000;

          if (prefersReduced) {
            bustUniforms.uTime.value = 0;
            bustUniforms.uAssemble.value = 1;
            bustUniforms.uGlint.value = -9;
            bustUniforms.uShine.value = 99;
            lightUniforms.uOn.value = 1;
            dustUniforms.uOn.value = 1;
            renderer.render(scene, camera);
            return;
          }

          bustUniforms.uTime.value = t;
          dustUniforms.uTime.value = t;

          const assemble = Math.min(1, t / 2.6);
          bustUniforms.uAssemble.value = assemble;

          if (!readyFired && assemble > 0.55) {
            readyFired = true;
            onReady?.();
          }

          // Smooth fade in for light & dust
          const lightTargetOn = Math.min(1, 1.6 * assemble);
          lightUniforms.uOn.value += (lightTargetOn - lightUniforms.uOn.value) * (1 - Math.exp(-dt * 4));
          dustUniforms.uOn.value += (1 - dustUniforms.uOn.value) * (1 - Math.exp(-dt * 0.8));

          // Diagonal shine: t = 2.34 -> 4.54 (2.2s)
          if (t >= 2.34 && t <= 4.54) {
            const s = (t - 2.34) / 2.2;
            bustUniforms.uShine.value = 2.8 - (1 - Math.pow(1 - s, 2)) * 7.4;
          } else {
            bustUniforms.uShine.value = 99;
          }

          // Glint: t = 4.6s, then every 4.2s, lasting 0.9s
          if (t >= 4.6) {
            const phase = (t - 4.6) % 4.2;
            if (phase <= 0.9) {
              const g = phase / 0.9;
              bustUniforms.uGlint.value = glintMin + (glintMax - glintMin) * g;
            } else {
              bustUniforms.uGlint.value = -9;
            }
          } else {
            bustUniforms.uGlint.value = -9;
          }

          // Pointer or autonomous light orbit
          const touchExpired = lastTouchMs > 0 && now - lastTouchMs > 1500;
          if (hasPointer && !touchExpired) {
            raycaster.setFromCamera(pointerNdc, camera);
            if (raycaster.ray.intersectPlane(lightPlane, rayHit)) {
              lightTarget.copy(rayHit);
              headTarget.set(0.5 * rayHit.x, 0.18 * rayHit.y);
            }
            lightCurrent.lerp(lightTarget, 1 - Math.exp(-dt * 5));
            headCurrent.lerp(headTarget, 1 - Math.exp(-dt * 3));
          } else {
            lightTarget.set(1.9 * Math.sin(0.45 * t), 0.5 + 0.8 * Math.cos(0.33 * t), 2.6);
            headTarget.set(0.35 * Math.sin(0.45 * t), 0.12 * Math.cos(0.33 * t));
            lightCurrent.lerp(lightTarget, 1 - Math.exp(-dt * 1.5));
            headCurrent.lerp(headTarget, 1 - Math.exp(-dt * 1.5));
          }

          bustUniforms.uLight.value.copy(lightCurrent);
          bustUniforms.uHead.value.set(headCurrent.x, -headCurrent.y);
          lightPosAttr.setXYZ(0, lightCurrent.x, lightCurrent.y, lightCurrent.z);
          lightPosAttr.needsUpdate = true;

          renderer.render(scene, camera);
          rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
      } catch (err) {
        if (!disposed && err?.name !== "AbortError") {
          onError?.(err);
        }
      }
    }

    init();

    return () => {
      disposed = true;
      controller.abort();
      cancelAnimationFrame(rafId);
      cleanupListeners();
    };
  }, [onProgress, onReady, onError]);

  return <div ref={stageRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
}
