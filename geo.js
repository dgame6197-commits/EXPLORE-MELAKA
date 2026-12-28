import { CONFIG } from '../config.js';

// Unjuran tempatan (equirectangular): 1 unit Three.js = 1 meter sebenar.
// +x = timur, -z = utara. Ralat sangat kecil untuk kawasan beberapa kilometer.
const M_PER_DEG_LAT = 110574;
const M_PER_DEG_LON = 111320 * Math.cos(CONFIG.origin.lat * Math.PI / 180);

export function toWorld(lat, lon) {
  return {
    x: (lon - CONFIG.origin.lon) * M_PER_DEG_LON,
    z: -(lat - CONFIG.origin.lat) * M_PER_DEG_LAT,
  };
}

export function toGeo(x, z) {
  return {
    lat: CONFIG.origin.lat - z / M_PER_DEG_LAT,
    lon: CONFIG.origin.lon + x / M_PER_DEG_LON,
  };
}

export function distToSegment(px, pz, a, b) {
  const dx = b.x - a.x, dz = b.z - a.z;
  const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (pz - a.z) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - a.x - t * dx, pz - a.z - t * dz);
}

export function distToPath(px, pz, pts) {
  let d = Infinity;
  for (let i = 1; i < pts.length; i++) d = Math.min(d, distToSegment(px, pz, pts[i - 1], pts[i]));
  return d;
}

export function inPolygon(x, z, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if ((a.z > z) !== (b.z > z) && x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x) inside = !inside;
  }
  return inside;
}
