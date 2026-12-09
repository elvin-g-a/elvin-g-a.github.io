import fs from 'node:fs';
import path from 'node:path';

const LIMITS = {
  glbMaxBytes: 10 * 1024 * 1024,
  glbMaxTris: 100_000,
  glbMaxMeshes: 30,
  textureMaxDim: 2048,
};

function walk(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else out.push({ path: full, size: fs.statSync(full).size });
  }
  return out;
}

function getWebpDims(buf) {
  if (buf.length < 30) return null;
  const chunk = buf.slice(12, 16).toString('ascii');
  if (chunk === 'VP8X') {
    const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return [w, h];
  }
  if (chunk === 'VP8 ') {
    return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  }
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  return null;
}

function getEmbeddedImageDims(mime, slice) {
  if (mime === 'image/png' && slice.length >= 24) {
    return [slice.readUInt32BE(16), slice.readUInt32BE(20)];
  }
  if (mime === 'image/webp') return getWebpDims(slice);
  if (mime === 'image/jpeg') {
    let off = 2;
    while (off < slice.length - 9 && slice[off] === 0xff) {
      const marker = slice[off + 1];
      const len = slice.readUInt16BE(off + 2);
      if (marker === 0xc0 || marker === 0xc2) {
        return [slice.readUInt16BE(off + 7), slice.readUInt16BE(off + 5)];
      }
      off += 2 + len;
    }
  }
  return null;
}

let warnings = 0;
console.log('=== GLB BUDGET CHECK ===');
const glbs = walk('assets/models').filter((f) => f.path.endsWith('.glb'));
let totalGlbBytes = 0;
let totalTris = 0;
let totalMeshes = 0;

for (const file of glbs) {
  totalGlbBytes += file.size;
  const buf = fs.readFileSync(file.path);
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'));
  const binBuf = buf.slice(20 + jsonLen + 8);
  const meshes = (json.meshes || []).length;
  totalMeshes += meshes;
  let tris = 0;
  for (const m of json.meshes || []) {
    for (const p of m.primitives || []) {
      const mode = p.mode === undefined ? 4 : p.mode;
      if (mode === 4) {
        const count =
          p.indices !== undefined
            ? json.accessors[p.indices]?.count || 0
            : json.accessors[p.attributes?.POSITION]?.count || 0;
        tris += count / 3;
      }
    }
  }
  tris = Math.round(tris);
  totalTris += tris;

  let maxTex = 0;
  for (const img of json.images || []) {
    if (img.bufferView === undefined) continue;
    const bv = json.bufferViews[img.bufferView];
    const slice = binBuf.slice(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength);
    const dims = getEmbeddedImageDims(img.mimeType, slice);
    if (dims) maxTex = Math.max(maxTex, dims[0], dims[1]);
  }

  const hasAxis = (json.nodes || []).some((n) => n.name === 'rotation_axis');
  const flags = [];
  if (file.size > LIMITS.glbMaxBytes) flags.push('SIZE>10MB');
  if (tris > LIMITS.glbMaxTris) flags.push('TRIS>100K');
  if (meshes > LIMITS.glbMaxMeshes) flags.push('MESHES>30');
  if (maxTex > LIMITS.textureMaxDim) flags.push(`TEX>${LIMITS.textureMaxDim}px`);
  if (!hasAxis) flags.push('NO_ROTATION_AXIS');
  if (flags.length > 0) warnings += flags.length;

  const status = flags.length === 0 ? 'OK' : `WARN(${flags.join(', ')})`;
  console.log(
    `${path.basename(file.path).padEnd(12)} ${(file.size / 1048576).toFixed(2).padStart(5)} MB | tris=${String(tris).padStart(7)} | meshes=${meshes} | maxTex=${String(maxTex).padStart(4)}px | axis=${hasAxis} | ${status}`
  );
}

const sumDir = (d) => walk(d).reduce((a, b) => a + b.size, 0);
console.log(`\nTotal GLBs: ${(totalGlbBytes / 1048576).toFixed(2)} MB | unique tris=${totalTris} | meshes=${totalMeshes}`);
console.log(`Total assets/: ${(sumDir('assets') / 1048576).toFixed(2)} MB`);
if (fs.existsSync('dist')) {
  console.log(`Total dist/:   ${(sumDir('dist') / 1048576).toFixed(2)} MB`);
}
console.log(`Budget alerts: ${warnings}`);
