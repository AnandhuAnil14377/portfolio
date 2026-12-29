"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ── Procedural 64×64 Soft Spherical Matcap Texture ── */
function createSphereMatcapTexture() {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1;
      const ny = 1 - (y / (size - 1)) * 2;
      const r2 = nx * nx + ny * ny;
      const idx = (y * size + x) * 4;
      if (r2 > 1.0) {
        data[idx] = 0;
        data[idx + 1] = 0;
        data[idx + 2] = 0;
        data[idx + 3] = 0;
      } else {
        const nz = Math.sqrt(Math.max(0, 1.0 - r2));
        // Soft studio spherical lighting (top-left key + subtle rim)
        const key = Math.max(0, nx * -0.45 + ny * 0.55 + nz * 0.7);
        const rim = Math.pow(1.0 - nz, 2.2) * 0.25;
        const val = Math.min(255, Math.round((0.18 + key * 0.72 + rim) * 255));
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/* ── Shared Fullscreen Quad Vertex Shader ── */
const QUAD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/* ── GPU Fluid Shaders ── */
const SPLAT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float uAspect;
  uniform vec3 uColor;
  uniform vec2 uPointA;
  uniform vec2 uPointB;
  uniform float uRadius;
  uniform float uAdditive;

  float distToSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float denom = dot(ba, ba);
    float h = denom > 1e-6 ? clamp(dot(pa, ba) / denom, 0.0, 1.0) : 0.0;
    return length(pa - ba * h);
  }

  void main() {
    vec2 p = vUv;
    vec2 a = uPointA;
    vec2 b = uPointB;
    p.x *= uAspect;
    a.x *= uAspect;
    b.x *= uAspect;
    float d = distToSegment(p, a, b);
    float splat = exp(-(d * d) / max(1e-6, uRadius));
    vec4 base = texture2D(uTarget, vUv);
    vec3 next = uAdditive > 0.5
      ? base.xyz + splat * uColor
      : max(base.xyz, splat * uColor);
    gl_FragColor = vec4(next, 1.0);
  }
`;

const CURL_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).y;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).y;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform vec2 uTexelSize;
  uniform float uCurlStrength;
  uniform float uDt;

  void main() {
    float L = texture2D(uCurl, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uCurl, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uCurl, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uCurl, vUv - vec2(0.0, uTexelSize.y)).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= uCurlStrength * C;
    force.y *= -1.0;

    vec2 vel = texture2D(uVelocity, vUv).xy;
    gl_FragColor = vec4(vel + force * uDt, 0.0, 1.0);
  }
`;

const DIVERGENCE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CLEAR_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uValue;

  void main() {
    gl_FragColor = uValue * texture2D(uTexture, vUv);
  }
`;

const PRESSURE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    float div = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - div) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vel -= vec2(R - L, T - B);
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const ADVECT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 uTexelSize;
  uniform float uDt;
  uniform float uDissipation;

  void main() {
    vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
    gl_FragColor = uDissipation * texture2D(uSource, coord);
    gl_FragColor.a = 1.0;
  }
`;

const MASK_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uDensity;

  void main() {
    vec3 c = texture2D(uDensity, vUv).rgb;
    float a = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c, a);
  }
`;

/* ── Particle Simulation Shader (Ping-Pong Float Render Target) ── */
const SIM_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPositions;
  uniform sampler2D uOrigins;
  uniform sampler2D uRandoms;
  uniform sampler2D uFluidVelocity;
  uniform sampler2D uFluidDensity;

  uniform float uTime;
  uniform float uHZ;
  uniform float uMouseStrength;
  uniform float uScroll;
  uniform float uPulse;

  uniform mat4 uProjMatrix;
  uniform mat4 uModelMatrix;
  uniform mat3 uNormalMatrix;

  vec3 rotateQuat(vec3 v, vec4 q) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
  }

  float sdfShape(vec3 p) {
    // Symmetric mirror along z with soft seam
    p.z = sqrt(p.z * p.z + 0.0215) - sqrt(0.012);
    // Rotate by quaternion (0.5, 0.5, 0.5, 0.5)
    vec4 q = normalize(vec4(0.5, 0.5, 0.5, 0.5));
    p = rotateQuat(p, q);

    float dBound = length(p);
    if (dBound > 0.8) {
      return dBound - 0.7;
    }

    // Organic sculpted twisted hollow ring / torus with sine-network lobes
    float twist = p.z * 2.2;
    float cs = cos(twist);
    float sn = sin(twist);
    vec2 qxy = vec2(cs * p.x - sn * p.y, sn * p.x + cs * p.y);
    vec3 rp = vec3(qxy, p.z);

    float ring = length(vec2(length(rp.xz) - 0.42, rp.y)) - 0.16;
    float lobes = sin(rp.x * 5.2 + sin(rp.y * 3.8)) *
                  cos(rp.y * 4.6 + sin(rp.z * 4.2)) * 0.048;
    float ridge = sin(atan(rp.z, rp.x) * 3.0 + rp.y * 4.0) * 0.028;

    return ring + lobes + ridge;
  }

  vec3 sdfNormal(vec3 p) {
    float e = 0.001;
    vec3 n = vec3(
      sdfShape(p + vec3(e, 0.0, 0.0)) - sdfShape(p - vec3(e, 0.0, 0.0)),
      sdfShape(p + vec3(0.0, e, 0.0)) - sdfShape(p - vec3(0.0, e, 0.0)),
      sdfShape(p + vec3(0.0, 0.0, e)) - sdfShape(p - vec3(0.0, 0.0, e))
    );
    float len = length(n);
    return len > 1e-6 ? n / len : vec3(0.0, 1.0, 0.0);
  }

  vec3 potential(vec3 p) {
    return vec3(
      sin(p.y * 2.3 + cos(p.z * 1.9)) + cos(p.z * 2.7 - sin(p.x * 1.4)),
      sin(p.z * 2.1 + cos(p.x * 2.4)) + cos(p.x * 2.2 - sin(p.y * 1.7)),
      sin(p.x * 2.5 + cos(p.y * 2.0)) + cos(p.y * 2.6 - sin(p.z * 1.5))
    );
  }

  vec3 curlNoise(vec3 p) {
    float e = 0.01;
    vec3 dx = (potential(p + vec3(e, 0.0, 0.0)) - potential(p - vec3(e, 0.0, 0.0))) / (2.0 * e);
    vec3 dy = (potential(p + vec3(0.0, e, 0.0)) - potential(p - vec3(0.0, e, 0.0))) / (2.0 * e);
    vec3 dz = (potential(p + vec3(0.0, 0.0, e)) - potential(p - vec3(0.0, 0.0, e))) / (2.0 * e);
    vec3 curl = vec3(dy.z - dz.y, dz.x - dx.z, dx.y - dy.x);
    float len = length(curl);
    return len > 1e-6 ? curl / len : vec3(0.0);
  }

  void main() {
    vec3 pos = texture2D(uPositions, vUv).xyz;
    vec3 origin = texture2D(uOrigins, vUv).xyz;
    vec4 rnd = texture2D(uRandoms, vUv);

    if (length(pos) > 0.7) {
      pos /= 2.0;
    }

    // Curl drift (uCurlNoiseScale 1, uCurlTimeScale 0.5, uCurlNoiseSpeed 1)
    pos += curlNoise(pos * 0.1 + uTime * 0.05) * 0.0002 * uHZ;

    // SDF surface attraction + swirl
    vec3 gradient = sdfNormal(pos);
    float sdf = sdfShape(pos);
    vec3 posNorm = length(pos) > 1e-5 ? normalize(pos) : vec3(0.0, 1.0, 0.0);
    pos += cross(posNorm, gradient) * 0.0005;
    pos += -gradient * sdf * 0.5;
    pos += (origin - pos) * 0.0002 * uHZ;

    // Mouse fluid force projected to screen UV
    vec4 clip = uProjMatrix * (uModelMatrix * vec4(pos, 1.0));
    vec2 screenUV = (clip.xy / max(0.0001, clip.w)) * 0.5 + 0.5;
    if (screenUV.x >= 0.0 && screenUV.x <= 1.0 && screenUV.y >= 0.0 && screenUV.y <= 1.0) {
      vec2 fVel = texture2D(uFluidVelocity, screenUV).xy;
      float fDens = texture2D(uFluidDensity, screenUV).a;
      vec3 flow = uNormalMatrix * vec3(fVel, 0.0);
      pos += flow * 0.0001 * uHZ * uMouseStrength * fDens;
    }

    // Subtle scroll dispersion so scrolling down expands the cloud gracefully
    if (uScroll > 0.001) {
      pos += curlNoise(pos * 1.4 + uTime * 0.2) * uScroll * 0.015 * (0.5 + rnd.x);
    }

    // Interactive radial shockwave burst when [PULSE FIELD] is clicked
    if (uPulse > 0.001) {
      vec3 dir = length(pos) > 1e-4 ? normalize(pos) : vec3(0.0, 1.0, 0.0);
      vec3 swirl = cross(dir, vec3(0.0, 1.0, 0.0));
      pos += (dir * 0.022 + swirl * 0.018) * uPulse * (0.6 + rnd.y);
    }

    gl_FragColor = vec4(pos, 1.0);
  }
`;

/* ── Particle Render Shaders ── */
const PARTICLE_VERT = /* glsl */ `
  attribute vec4 aRandom;
  uniform sampler2D uPositions;
  uniform float uDpr;
  uniform float uScroll;

  varying vec4 vRandom;
  varying float vScale;

  void main() {
    vRandom = aRandom;
    vec3 pos = texture2D(uPositions, position.xy).xyz;

    // Sparse hero burst scaling
    pos *= mix(1.0, 1.5, pow(aRandom.y, 150.0));
    pos *= (1.0 + uScroll * 0.45);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float distToCamera = length(mvPosition.xyz);

    float scale = smoothstep(3.0, 15.0, distToCamera) * mix(0.5, 1.0, aRandom.z);
    vScale = scale;

    float viewDist = max(0.5, -mvPosition.z);
    gl_PointSize = clamp(0.04 * uDpr * 2.0 * scale * (1000.0 / viewDist), 1.0, 14.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uMatcap;
  uniform float uTime;
  uniform float uScroll;

  varying vec4 vRandom;
  varying float vScale;

  float blendSoftLight(float base, float blend) {
    return (blend < 0.5)
      ? (2.0 * base * blend + base * base * (1.0 - 2.0 * blend))
      : (sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend));
  }

  vec3 blendSoftLightVec(vec3 base, vec3 blend, float opacity) {
    vec3 res = vec3(
      blendSoftLight(base.r, blend.r),
      blendSoftLight(base.g, blend.g),
      blendSoftLight(base.b, blend.b)
    );
    return mix(base, res, opacity);
  }

  float blendOverlay(float base, float blend) {
    return base < 0.5 ? (2.0 * base * blend) : (1.0 - 2.0 * (1.0 - base) * (1.0 - blend));
  }

  vec3 blendOverlayVec(vec3 base, vec3 blend, float opacity) {
    vec3 res = vec3(
      blendOverlay(base.r, blend.r),
      blendOverlay(base.g, blend.g),
      blendOverlay(base.b, blend.b)
    );
    return mix(base, res, opacity);
  }

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    if (length(centered) > 0.5) discard;
    if (vScale < 0.1) discard;

    // Base grey mixed to lavender (#22d3ee -> 0.667, 0.533, 1.0)
    vec3 baseGrey = vec3(mix(0.0, 0.2, vRandom.x));
    vec3 lavender = vec3(0.6, 0.45, 1.0);
    vec3 color = mix(baseGrey, lavender, pow(vRandom.z, 100.0));

    // Twinkle sparkle
    float sparkle = 0.5 + (0.4 + sin(uTime * 4.0 + vRandom.y * 20.0)) * pow(vRandom.z, 10.0) * 2.5;
    color *= sparkle;

    // Rotated sprite UV into soft sphere matcap
    float angle = sin(uTime + vRandom.z * 20.0) * 0.5 + 1.0;
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 rotUv = vec2(
      centered.x * cs - centered.y * sn,
      centered.x * sn + centered.y * cs
    ) + 0.5;
    vec3 matcap = texture2D(uMatcap, clamp(rotUv, 0.01, 0.99)).rgb;

    color = blendSoftLightVec(color, matcap, 0.8);
    color = blendOverlayVec(color, matcap, 0.2);

    // Subtle fade as user scrolls deep past hero
    float scrollFade = clamp(1.0 - uScroll * 0.75, 0.15, 1.0);
    gl_FragColor = vec4(color * scrollFade, 1.0);
  }
`;

export default function AxonFluidParticles({ scrollRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 1);

    const gl = renderer.getContext();
    const hasFloatBuf =
      renderer.capabilities.isWebGL2 &&
      (gl.getExtension("EXT_color_buffer_float") ||
        gl.getExtension("EXT_color_buffer_half_float"));

    const simType = hasFloatBuf
      ? gl.getExtension("EXT_color_buffer_float")
        ? THREE.FloatType
        : THREE.HalfFloatType
      : THREE.UnsignedByteType;

    const fluidType = hasFloatBuf ? THREE.HalfFloatType : THREE.UnsignedByteType;

    // If float render targets aren't supported on this device, skip heavy ping-pong FBOs gracefully
    if (!hasFloatBuf) {
      // Minimal static fallback particle ring
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(-1.17, 0, 6);
      camera.lookAt(0, 0, 0);
      const geom = new THREE.TorusKnotGeometry(1.1, 0.34, 160, 28);
      const mat = new THREE.PointsMaterial({ color: 0xaa88ff, size: 0.025, transparent: true, opacity: 0.7 });
      const pts = new THREE.Points(geom, mat);
      scene.add(pts);
      let raf = 0;
      const tick = () => {
        if (!prefersReduced) {
          pts.rotation.y += 0.002;
          pts.rotation.x += 0.001;
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(raf);
        geom.dispose();
        mat.dispose();
        renderer.dispose();
      };
    }

    /* ── Camera & Scene ── */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      30,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const baseCamPos = new THREE.Vector3(-1.17, 0, 6);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 0, 0);

    /* ── Helper for ping-pong RenderTargets ── */
    const makeRT = (w, h, type, filter = THREE.LinearFilter) =>
      new THREE.WebGLRenderTarget(w, h, {
        type,
        format: THREE.RGBAFormat,
        minFilter: filter,
        magFilter: filter,
        depthBuffer: false,
        stencilBuffer: false,
      });

    const makeDoubleRT = (w, h, type, filter = THREE.LinearFilter) => {
      let a = makeRT(w, h, type, filter);
      let b = makeRT(w, h, type, filter);
      return {
        get read() { return a; },
        get write() { return b; },
        swap() { const t = a; a = b; b = t; },
        dispose() { a.dispose(); b.dispose(); },
      };
    };

    /* ── Fluid Targets (256 sim / 512 dye) ── */
    const SIM_RES = 256;
    const DYE_RES = 512;
    const simTexel = new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES);
    const dyeTexel = new THREE.Vector2(1 / DYE_RES, 1 / DYE_RES);

    const velocity = makeDoubleRT(SIM_RES, SIM_RES, fluidType, THREE.LinearFilter);
    const density = makeDoubleRT(DYE_RES, DYE_RES, fluidType, THREE.LinearFilter);
    const divergenceRT = makeRT(SIM_RES, SIM_RES, fluidType, THREE.NearestFilter);
    const curlRT = makeRT(SIM_RES, SIM_RES, fluidType, THREE.NearestFilter);
    const pressure = makeDoubleRT(SIM_RES, SIM_RES, fluidType, THREE.NearestFilter);
    let maskRT = makeRT(
      Math.max(64, Math.floor(window.innerWidth * 0.5)),
      Math.max(64, Math.floor(window.innerHeight * 0.5)),
      fluidType,
      THREE.LinearFilter
    );

    /* ── Fullscreen Quad Scene for GPGPU Passes ── */
    const quadScene = new THREE.Scene();
    const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeom = new THREE.PlaneGeometry(2, 2);
    const quadMesh = new THREE.Mesh(quadGeom, new THREE.MeshBasicMaterial());
    quadScene.add(quadMesh);

    const runPass = (mat, target) => {
      quadMesh.material = mat;
      renderer.setRenderTarget(target);
      renderer.render(quadScene, quadCam);
      renderer.setRenderTarget(null);
    };

    const splatMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: SPLAT_FRAG,
      uniforms: {
        uTarget: { value: null },
        uAspect: { value: window.innerWidth / window.innerHeight },
        uColor: { value: new THREE.Vector3() },
        uPointA: { value: new THREE.Vector2(0.5, 0.5) },
        uPointB: { value: new THREE.Vector2(0.5, 0.5) },
        uRadius: { value: 0.002 },
        uAdditive: { value: 1.0 },
      },
    });

    const curlMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: CURL_FRAG,
      uniforms: { uVelocity: { value: null }, uTexelSize: { value: simTexel } },
    });

    const vorticityMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: VORTICITY_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uCurl: { value: null },
        uTexelSize: { value: simTexel },
        uCurlStrength: { value: 30.0 },
        uDt: { value: 1 / 60 },
      },
    });

    const divergenceMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: DIVERGENCE_FRAG,
      uniforms: { uVelocity: { value: null }, uTexelSize: { value: simTexel } },
    });

    const clearMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: CLEAR_FRAG,
      uniforms: { uTexture: { value: null }, uValue: { value: 0.95 } },
    });

    const pressureMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: PRESSURE_FRAG,
      uniforms: {
        uPressure: { value: null },
        uDivergence: { value: null },
        uTexelSize: { value: simTexel },
      },
    });

    const gradSubMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: GRADIENT_SUBTRACT_FRAG,
      uniforms: {
        uPressure: { value: null },
        uVelocity: { value: null },
        uTexelSize: { value: simTexel },
      },
    });

    const advectMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: ADVECT_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uSource: { value: null },
        uTexelSize: { value: simTexel },
        uDt: { value: 1 / 60 },
        uDissipation: { value: 0.98 },
      },
    });

    const maskMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: MASK_FRAG,
      uniforms: { uDensity: { value: null } },
    });

    /* ── Particle Data Textures (512×512 = 262,144 desktop, 128×128 = 16,384 mobile) ── */
    const TEX_SIZE = isMobile ? 128 : 512;
    const COUNT = TEX_SIZE * TEX_SIZE;

    const originsData = new Float32Array(COUNT * 4);
    const randomsData = new Float32Array(COUNT * 4);
    const uvPositions = new Float32Array(COUNT * 3);
    const randomAttribs = new Float32Array(COUNT * 4);

    // Deterministic PRNG for clean hydration/repeatability
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < COUNT; i++) {
      const ix = i % TEX_SIZE;
      const iy = Math.floor(i / TEX_SIZE);
      const u = (ix + 0.5) / TEX_SIZE;
      const v = (iy + 0.5) / TEX_SIZE;

      uvPositions[i * 3] = u;
      uvPositions[i * 3 + 1] = v;
      uvPositions[i * 3 + 2] = 0;

      const ox = rand() * 2 - 1;
      const oy = rand() * 2 - 1;
      const oz = rand() * 2 - 1;
      originsData[i * 4] = ox;
      originsData[i * 4 + 1] = oy;
      originsData[i * 4 + 2] = oz;
      originsData[i * 4 + 3] = 1;

      const r0 = rand();
      const r1 = rand();
      const r2 = rand();
      const r3 = rand();
      randomsData[i * 4] = r0;
      randomsData[i * 4 + 1] = r1;
      randomsData[i * 4 + 2] = r2;
      randomsData[i * 4 + 3] = r3;

      randomAttribs[i * 4] = r0;
      randomAttribs[i * 4 + 1] = r1;
      randomAttribs[i * 4 + 2] = r2;
      randomAttribs[i * 4 + 3] = r3;
    }

    const originTex = new THREE.DataTexture(
      originsData,
      TEX_SIZE,
      TEX_SIZE,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    originTex.minFilter = THREE.NearestFilter;
    originTex.magFilter = THREE.NearestFilter;
    originTex.needsUpdate = true;

    const randomTex = new THREE.DataTexture(
      randomsData,
      TEX_SIZE,
      TEX_SIZE,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    randomTex.minFilter = THREE.NearestFilter;
    randomTex.magFilter = THREE.NearestFilter;
    randomTex.needsUpdate = true;

    const particlePos = makeDoubleRT(TEX_SIZE, TEX_SIZE, simType, THREE.NearestFilter);

    // Seed initial particle positions from originTex
    const initMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uOrigin;
        void main() { gl_FragColor = texture2D(uOrigin, vUv); }
      `,
      uniforms: { uOrigin: { value: originTex } },
    });
    runPass(initMat, particlePos.read);
    runPass(initMat, particlePos.write);

    /* ── Particle Group Transform (per brief) ── */
    const group = new THREE.Group();
    group.position.set(0.343, 0.16, -1);
    group.rotation.set(
      THREE.MathUtils.degToRad(-28.4),
      THREE.MathUtils.degToRad(390),
      THREE.MathUtils.degToRad(4.92)
    );
    group.scale.set(5, 5, 6);
    scene.add(group);
    group.updateMatrixWorld(true);

    const simMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: SIM_FRAG,
      uniforms: {
        uPositions: { value: particlePos.read.texture },
        uOrigins: { value: originTex },
        uRandoms: { value: randomTex },
        uFluidVelocity: { value: velocity.read.texture },
        uFluidDensity: { value: maskRT.texture },
        uTime: { value: 0 },
        uHZ: { value: 1 },
        uMouseStrength: { value: 0.4 },
        uScroll: { value: 0 },
        uPulse: { value: 0 },
        uProjMatrix: { value: new THREE.Matrix4() },
        uModelMatrix: { value: group.matrixWorld },
        uNormalMatrix: { value: new THREE.Matrix3() },
      },
    });

    const matcapTex = createSphereMatcapTexture();
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(uvPositions, 3));
    geom.setAttribute("aRandom", new THREE.BufferAttribute(randomAttribs, 4));
    // Prevent frustum culling since positions live in texture
    geom.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 50);

    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPositions: { value: particlePos.read.texture },
        uMatcap: { value: matcapTex },
        uDpr: { value: dpr },
        uTime: { value: 0 },
        uScroll: { value: 0 },
      },
    });

    const points = new THREE.Points(geom, pointsMat);
    points.frustumCulled = false;
    group.add(points);

    /* ── Pointer Tracking ── */
    const pointer = {
      px: window.innerWidth * 0.5,
      py: window.innerHeight * 0.5,
      lastPx: window.innerWidth * 0.5,
      lastPy: window.innerHeight * 0.5,
      moved: false,
      lastSplatTime: performance.now(),
    };

    const updatePointer = (clientX, clientY) => {
      pointer.px = clientX;
      pointer.py = clientY;
      pointer.moved = true;
    };

    const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches?.[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    let pulseStrength = 0;
    const onPulse = () => {
      pulseStrength = 1.0;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("axon-pulse", onPulse);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const curDpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(curDpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      splatMat.uniforms.uAspect.value = w / h;
      pointsMat.uniforms.uDpr.value = curDpr;
      maskRT.dispose();
      maskRT = makeRT(
        Math.max(64, Math.floor(w * 0.5)),
        Math.max(64, Math.floor(h * 0.5)),
        fluidType,
        THREE.LinearFilter
      );
    };
    window.addEventListener("resize", onResize);

    /* ── Helper math ── */
    const clampMap = (v, inMin, inMax, outMin, outMax) => {
      const t = Math.max(0, Math.min(1, (v - inMin) / (inMax - inMin)));
      return outMin + t * (outMax - outMin);
    };

    const projMatrix = new THREE.Matrix4();
    const camWorldRot = new THREE.Matrix3();
    const targetCamPos = new THREE.Vector3();

    let prevTime = performance.now();
    const startTime = prevTime;
    let rafId = 0;

    const animate = (now) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const elapsed = (now - startTime) / 1000;
      const hz = dt * 60;
      const scrollVal = scrollRef?.current ?? 0;

      /* 1. Gaze camera */
      const ndcX = (pointer.px / Math.max(1, window.innerWidth)) * 2 - 1;
      const ndcY = (pointer.py / Math.max(1, window.innerHeight)) * 2 - 1;
      targetCamPos.set(
        baseCamPos.x + ndcX * -1.0,
        baseCamPos.y + ndcY * 2.0,
        baseCamPos.z + scrollVal * 1.8
      );
      camera.position.lerp(targetCamPos, 0.05);
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld(true);

      /* 2. Mouse fluid splat */
      const dx = pointer.px - pointer.lastPx;
      const dy = pointer.py - pointer.lastPy;
      const len = Math.hypot(dx, dy);

      if (pointer.moved && len > 0.01 && !prefersReduced) {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        let radius = clampMap(len, 0, 5, 0, 60) * 0.6;
        if (isMobile) radius *= 0.8;
        const mult = clampMap(len, 0, 15, 0, 10);

        const startX = now - pointer.lastSplatTime > 50 ? pointer.px : pointer.lastPx;
        const startY = now - pointer.lastSplatTime > 50 ? pointer.py : pointer.lastPy;

        const pointA = new THREE.Vector2(startX / w, 1 - startY / h);
        const pointB = new THREE.Vector2(pointer.px / w, 1 - pointer.py / h);
        const normRadius = Math.max(0.0005, (radius / 200) * (radius / 200) * 2.2);

        // Velocity splat (additive)
        splatMat.uniforms.uTarget.value = velocity.read.texture;
        splatMat.uniforms.uPointA.value.copy(pointA);
        splatMat.uniforms.uPointB.value.copy(pointB);
        splatMat.uniforms.uColor.value.set(dx * mult, -dy * mult, 1);
        splatMat.uniforms.uRadius.value = normRadius;
        splatMat.uniforms.uAdditive.value = 1.0;
        runPass(splatMat, velocity.write);
        velocity.swap();

        // Density splat (white)
        splatMat.uniforms.uTarget.value = density.read.texture;
        splatMat.uniforms.uColor.value.set(1, 1, 1);
        splatMat.uniforms.uAdditive.value = 0.0;
        runPass(splatMat, density.write);
        density.swap();

        pointer.lastSplatTime = now;
      }
      pointer.lastPx = pointer.px;
      pointer.lastPy = pointer.py;

      /* 3. GPU Fluid Step */
      const fluidDt = 1 / 60;
      curlMat.uniforms.uVelocity.value = velocity.read.texture;
      runPass(curlMat, curlRT);

      vorticityMat.uniforms.uVelocity.value = velocity.read.texture;
      vorticityMat.uniforms.uCurl.value = curlRT.texture;
      vorticityMat.uniforms.uDt.value = fluidDt;
      runPass(vorticityMat, velocity.write);
      velocity.swap();

      divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
      runPass(divergenceMat, divergenceRT);

      clearMat.uniforms.uTexture.value = pressure.read.texture;
      clearMat.uniforms.uValue.value = 0.95;
      runPass(clearMat, pressure.write);
      pressure.swap();

      pressureMat.uniforms.uDivergence.value = divergenceRT.texture;
      for (let i = 0; i < 5; i++) {
        pressureMat.uniforms.uPressure.value = pressure.read.texture;
        runPass(pressureMat, pressure.write);
        pressure.swap();
      }

      gradSubMat.uniforms.uPressure.value = pressure.read.texture;
      gradSubMat.uniforms.uVelocity.value = velocity.read.texture;
      runPass(gradSubMat, velocity.write);
      velocity.swap();

      advectMat.uniforms.uVelocity.value = velocity.read.texture;
      advectMat.uniforms.uSource.value = velocity.read.texture;
      advectMat.uniforms.uTexelSize.value = simTexel;
      advectMat.uniforms.uDt.value = fluidDt;
      advectMat.uniforms.uDissipation.value = 0.98;
      runPass(advectMat, velocity.write);
      velocity.swap();

      advectMat.uniforms.uVelocity.value = velocity.read.texture;
      advectMat.uniforms.uSource.value = density.read.texture;
      advectMat.uniforms.uTexelSize.value = dyeTexel;
      advectMat.uniforms.uDissipation.value = 0.97;
      runPass(advectMat, density.write);
      density.swap();

      maskMat.uniforms.uDensity.value = density.read.texture;
      runPass(maskMat, maskRT);

      /* 4. Particle Simulation Step */
      projMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      camWorldRot.setFromMatrix4(camera.matrixWorld);
      group.updateMatrixWorld(true);

      simMat.uniforms.uPositions.value = particlePos.read.texture;
      simMat.uniforms.uFluidVelocity.value = velocity.read.texture;
      simMat.uniforms.uFluidDensity.value = maskRT.texture;
      simMat.uniforms.uTime.value = elapsed;
      simMat.uniforms.uHZ.value = prefersReduced ? 0.15 : hz;
      simMat.uniforms.uScroll.value = scrollVal;
      pulseStrength *= Math.pow(0.92, hz);
      simMat.uniforms.uPulse.value = pulseStrength;
      simMat.uniforms.uProjMatrix.value.copy(projMatrix);
      simMat.uniforms.uModelMatrix.value.copy(group.matrixWorld);
      simMat.uniforms.uNormalMatrix.value.copy(camWorldRot);

      runPass(simMat, particlePos.write);
      particlePos.swap();

      /* 5. Render Particle Cloud */
      pointsMat.uniforms.uPositions.value = particlePos.read.texture;
      pointsMat.uniforms.uTime.value = elapsed;
      pointsMat.uniforms.uScroll.value = scrollVal;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("axon-pulse", onPulse);
      window.removeEventListener("resize", onResize);

      velocity.dispose();
      density.dispose();
      divergenceRT.dispose();
      curlRT.dispose();
      pressure.dispose();
      maskRT.dispose();
      particlePos.dispose();
      originTex.dispose();
      randomTex.dispose();
      matcapTex.dispose();
      quadGeom.dispose();
      geom.dispose();
      splatMat.dispose();
      curlMat.dispose();
      vorticityMat.dispose();
      divergenceMat.dispose();
      clearMat.dispose();
      pressureMat.dispose();
      gradSubMat.dispose();
      advectMat.dispose();
      maskMat.dispose();
      initMat.dispose();
      simMat.dispose();
      pointsMat.dispose();
      renderer.dispose();
    };
  }, [scrollRef]);

  return (
    <canvas
      id="bg"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
