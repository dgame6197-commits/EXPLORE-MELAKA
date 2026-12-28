// Perlanggaran 2D: pemain = bulatan, objek = kotak berputar. Grid ruang supaya laju.
const CELL = 40;
const grid = new Map();

export function addBox(x, z, w, d, angle = 0) {
  const box = { x, z, hw: w / 2, hd: d / 2, c: Math.cos(angle), s: Math.sin(angle) };
  const r = Math.hypot(box.hw, box.hd);
  for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++)
    for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) {
      const k = i + ',' + j;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(box);
    }
}

// Tolak kedudukan keluar daripada kotak. Pulangkan true jika berlaku perlanggaran.
export function resolve(pos, radius) {
  let hit = false;
  const ci = Math.floor(pos.x / CELL), cj = Math.floor(pos.z / CELL);
  for (let i = ci - 1; i <= ci + 1; i++)
    for (let j = cj - 1; j <= cj + 1; j++)
      for (const b of grid.get(i + ',' + j) || []) {
        const dx = pos.x - b.x, dz = pos.z - b.z;
        // koordinat tempatan kotak (sepadan dengan rotation.y Three.js)
        let lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c;
        const ox = b.hw + radius - Math.abs(lx), oz = b.hd + radius - Math.abs(lz);
        if (ox <= 0 || oz <= 0) continue;
        if (ox < oz) lx += Math.sign(lx || 1) * ox; else lz += Math.sign(lz || 1) * oz;
        pos.x = b.x + lx * b.c + lz * b.s;
        pos.z = b.z - lx * b.s + lz * b.c;
        hit = true;
      }
  return hit;
}

// Adakah titik ini berada pada dinding? (objek kecil seperti tiang dan pokok diabaikan)
export function hitsWall(x, z, r = .4) {
  return (grid.get(Math.floor(x / CELL) + ',' + Math.floor(z / CELL)) || []).some(b => {
    if (b.hw < 1) return false;
    const dx = x - b.x, dz = z - b.z;
    return Math.abs(dx * b.c - dz * b.s) < b.hw + r && Math.abs(dx * b.s + dz * b.c) < b.hd + r;
  });
}
