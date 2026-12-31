// Extracted from christmas-tree-video examples/common/base.js · see LICENSE-lights
import * as THREE from 'three';
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const lin = (a, b, x) => clamp01((x - a) / (b - a));
export const smoothstep = (a, b, x) => {
  const u = lin(a, b, x);
  return u * u * (3 - 2 * u);
};
export const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));

export function createPrng(initialSeed = 20261225) {
  let s = initialSeed >>> 0;
  const next = () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.int = (a, b) => Math.floor(a + (b - a + 1) * next());
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  return next;
}
export function createGlowTexture(inner = '#ffffff', mid = '#ffd98a', outer = 'rgba(255,180,60,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0.0, inner);
  g.addColorStop(0.28, mid);
  g.addColorStop(0.65, outer);
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
