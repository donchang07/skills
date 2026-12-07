// 형상·고정구 검사 (시연용 대역) — Node.js만으로 실행합니다.
// 위에서 본 0.25mm 격자마다 남은 소재 높이를 계산해 도면 형상(part.json)과 비교하고, 바이스·평행 블록 충돌을 봅니다.
// 실제 DN Virtual Simulator가 아닙니다.
// 사용법: node shape_check.mjs OP10.nc OP20.nc   (같은 폴더의 part.json을 읽습니다)
// NC 약속(가공 PRD 공정표와 같게):
//  - 좌표 원점은 기준 B(왼쪽 면)·C(아랫변) 모서리, 단위 mm
//  - OP10: 부품을 뒤집어 A면(바닥)을 위로. Z0 = 완성 A면, 소재 윗면 Z2.5. 외곽은 Z-17까지 가공
//  - OP20: A면을 아래로. Z0 = A면, 소재 윗면 Z22.5. 윗면·포켓·홀·탭을 가공
//  - 공구 교환 줄 주석에 지름을 적는다. 예: T5 M6 (DRILL D7.8). 모따기·탭은 (OPERATION CHAMFER)·(OPERATION TAP)
import { readFileSync } from "node:fs";

const part = JSON.parse(readFileSync(new URL("./part.json", import.meta.url), "utf8"));
const RES = 0.25, X0 = -10, X1 = 130, Y0 = -10, Y1 = 90;
const NX = Math.round((X1 - X0) / RES), NY = Math.round((Y1 - Y0) / RES);
const gx = i => X0 + (i + 0.5) * RES, gy = j => Y0 + (j + 0.5) * RES;
const idx = (i, j) => i * NY + j;

// 공구 번호 → [반지름, 형상 비교에 쓰는지]. 모따기·센터 드릴·탭은 형상 비교에서 뺀다(경계 띠 안)
const TOOLS = { 1: [25, true], 2: [5, true], 3: [4, true], 4: [5, false], 5: [3.9, true], 6: [4.01, true], 7: [3, false], 8: [2.5, true], 9: [3, false], 10: [3.5, false] };
const FIXTURES = {
  OP10: { "바이스 고정 조": [-40, 160, -40, -2.5, -60, -19.5], "바이스 이동 조": [-40, 160, 82.5, 120, -60, -19.5] },
  OP20: { "바이스 고정 조": [-40, 160, -40, 0, -40, 14], "바이스 이동 조": [-40, 160, 80, 120, -40, 14],
          "평행 블록 1": [-2, 122, 22, 32, -40, 0], "평행 블록 2": [-2, 122, 48, 58, -40, 0], "X 스토퍼": [-8, 0, 35, 45, 3, 10] },
};

function moves(fn) {
  let pos = [0, 0, 100], mode = 0, tool = null, cyc = null, R = null, Zc = null, init = 100, ret = 98, op = "";
  const out = [];
  readFileSync(fn, "utf8").split(/\r?\n/).forEach((raw, k) => {
    const ln = k + 1, t = raw.replace(/\(.*?\)/g, "").trim();
    const opm = raw.match(/\(OPERATION (\w+)\)/); if (opm) op = opm[1];
    if (!t || t === "%") return;
    const w = {}, gs = [];
    for (const m of t.matchAll(/([A-Z])\s*(-?[\d.]+)/g)) {
      const L = m[1], v = parseFloat(m[2]);
      if (L === "G") gs.push(v); else w[L] = v;
    }
    if (gs.includes(91) || gs.includes(28)) return;
    for (const g of gs) {
      if ([0, 1, 2, 3].includes(g)) { mode = g; cyc = null; }
      else if (g >= 81 && g <= 85) { if (cyc !== g) { init = pos[2]; R = Zc = null; } cyc = g; }
      else if (g === 80) cyc = null;
      else if (g === 98 || g === 99) ret = g;
    }
    if (w.M === 6 && w.T !== undefined) {
      tool = w.T;
      // 주석에 지름(D숫자)이 있으면 그 값과 작업 종류로 정한다. 없으면 아래 예제 공구 표를 쓴다
      const dm = raw.match(/\(.*?\bD(\d+(?:\.\d+)?)/);
      if (dm) TOOLS[tool] = [parseFloat(dm[1]) / 2, !/CHAMFER|TAP/.test(op) && !/SPOT|CENTER/.test(raw)];
    }
    if (!("X" in w || "Y" in w || "Z" in w)) return;
    const tgt = [w.X ?? pos[0], w.Y ?? pos[1], w.Z ?? pos[2]];
    if (cyc) {
      R = w.R ?? R; Zc = w.Z ?? Zc;
      const a = [tgt[0], tgt[1], pos[2]], b = [tgt[0], tgt[1], R], c = [tgt[0], tgt[1], Zc], d = [tgt[0], tgt[1], ret === 98 ? init : R];
      out.push([tool, pos, a, false, ln], [tool, a, b, false, ln], [tool, b, c, true, ln], [tool, c, d, false, ln]);
      pos = d; return;
    }
    if (mode === 2 || mode === 3) {
      const cx = pos[0] + (w.I ?? 0), cy = pos[1] + (w.J ?? 0), r = Math.hypot(pos[0] - cx, pos[1] - cy);
      const a0 = Math.atan2(pos[1] - cy, pos[0] - cx), a1 = Math.atan2(tgt[1] - cy, tgt[0] - cx);
      let d = mode === 3 ? a1 - a0 : a0 - a1;
      while (d <= 1e-9) d += 2 * Math.PI;
      const n = Math.max(8, Math.floor(r * d / 0.2)); let prev = pos;
      for (let k2 = 1; k2 <= n; k2++) {
        const ang = a0 + (mode === 3 ? d * k2 / n : -d * k2 / n);
        const p = [cx + r * Math.cos(ang), cy + r * Math.sin(ang), pos[2] + (tgt[2] - pos[2]) * k2 / n];
        out.push([tool, prev, p, true, ln]); prev = p;
      }
      pos = tgt; return;
    }
    out.push([tool, pos, tgt, mode === 1, ln]); pos = tgt;
  });
  return out;
}

function simulate(fn, H, fixtures) {
  const hits = new Map();
  for (const [tool, a, b, cutting, ln] of moves(fn)) {
    if (tool === null) continue;
    if (!TOOLS[tool]) { console.log(`검사 불가: ${fn} ${ln}행의 공구 T${tool} 지름을 알 수 없습니다. 공구 교환 줄 주석에 지름을 적어 주세요. 예: T5 M6 (DRILL D7.8)`); process.exit(2); }
    const [r, shapes] = TOOLS[tool], step = cutting ? 0.2 : 1.0;
    const n = Math.max(1, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step));
    for (let k = 0; k <= n; k++) {
      const f = k / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, z = a[2] + (b[2] - a[2]) * f;
      for (const [name, [x1, x2, y1, y2, z1, z2]] of Object.entries(fixtures)) {
        if (z < z2 && z + 80 > z1) {
          const dx = Math.max(x1 - x, 0, x - x2), dy = Math.max(y1 - y, 0, y - y2);
          if (Math.hypot(dx, dy) < r && !hits.has(`${name}|${tool}`)) hits.set(`${name}|${tool}`, `${name} (T${tool}, ${ln}행)`);
        }
      }
      if (cutting && shapes) {
        const i0 = Math.max(Math.floor((x - r - X0) / RES), 0), i1 = Math.min(Math.floor((x + r - X0) / RES) + 2, NX);
        const j0 = Math.max(Math.floor((y - r - Y0) / RES), 0), j1 = Math.min(Math.floor((y + r - Y0) / RES) + 2, NY);
        for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
          const ddx = gx(i) - x, ddy = gy(j) - y;
          if (ddx * ddx + ddy * ddy <= r * r && H[idx(i, j)] > z) H[idx(i, j)] = z;
        }
      }
    }
  }
  return [...hits.values()];
}

// 도면 형상: 윗면 높이. 관통 홀은 -Infinity
function inRoundRect(x, y, [xa, xb, ya, yb], rr) {
  if (x < xa || x > xb || y < ya || y > yb) return false;
  const cx = Math.min(Math.max(x, xa + rr), xb - rr), cy = Math.min(Math.max(y, ya + rr), yb - rr);
  return (x - cx) ** 2 + (y - cy) ** 2 <= rr * rr;
}
function expectedTop(x, y) {
  for (const h of part.through_holes) if ((x - h[0]) ** 2 + (y - h[1]) ** 2 <= (part.hole_dia / 2) ** 2) return -Infinity;
  if (inRoundRect(x, y, part.pocket.box, part.pocket.corner_r)) return part.thickness - part.pocket.depth;
  return part.thickness;
}

function band(E, mask, width = 0.6) {
  const k = Math.ceil(width / RES), B = new Uint8Array(NX * NY);
  const val = (i, j) => (mask[idx(i, j)] ? (Number.isFinite(E[idx(i, j)]) ? E[idx(i, j)] : -999) : 1e9);
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const v = val(i, j);
    outer: for (let di = -k; di <= k; di++) for (let dj = -k; dj <= k; dj++) {
      if (di * di + dj * dj > k * k) continue;
      const ii = i + di, jj = j + dj;
      if (ii < 0 || jj < 0 || ii >= NX || jj >= NY) continue;
      if (Math.abs(val(ii, jj) - v) > 1e-6) { B[idx(i, j)] = 1; break outer; }
    }
  }
  return B;
}

function main(op10, op20) {
  const [W, L, T] = [part.width, part.length, part.thickness], st = part.stock_margin;
  const inside = new Uint8Array(NX * NY), stock = new Uint8Array(NX * NY);
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const x = gx(i), y = gy(j);
    inside[idx(i, j)] = x > 0 && x < W && y > 0 && y < L ? 1 : 0;
    stock[idx(i, j)] = x > -st && x < W + st && y > -st && y < L + st ? 1 : 0;
  }
  const report = {};

  // OP10: 뒤집어 A면을 위로. 완성될 A면이 Z0, 소재 윗면 +2.5. 외곽 밖은 Z-17까지 제거
  let H = new Float64Array(NX * NY).map((_, n) => (stock[n] ? 2.5 : -100));
  let hits = simulate(op10, H, FIXTURES.OP10);
  let E = new Float64Array(NX * NY).map((_, n) => (inside[n] ? 0 : -17));
  let B = band(E, new Uint8Array(NX * NY).fill(1));
  let under = 0, over = 0;
  for (let n = 0; n < NX * NY; n++) {
    if (B[n]) continue;
    if (stock[n] && H[n] > E[n] + 0.01) under++;
    if (inside[n] && H[n] < E[n] - 0.01) over++;
  }
  report.OP10 = { fixture_collisions: hits, undercut_cells: under, overcut_cells: over };

  // OP20: A면이 아래(Z0). 윗면 높이를 도면 형상과 비교
  H = new Float64Array(NX * NY).map((_, n) => (stock[n] ? T + 2.5 : -100));
  hits = simulate(op20, H, FIXTURES.OP20);
  E = new Float64Array(NX * NY);
  const tapZone = new Uint8Array(NX * NY);
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const x = gx(i), y = gy(j);
    E[idx(i, j)] = expectedTop(x, y);
    for (const t of part.taps) if ((x - t[0]) ** 2 + (y - t[1]) ** 2 <= 2.5 ** 2) tapZone[idx(i, j)] = 1;
  }
  B = band(E, inside);
  let compared = 0; under = 0; over = 0;
  for (let n = 0; n < NX * NY; n++) {
    if (!inside[n] || B[n]) continue;
    compared++;
    if (!Number.isFinite(E[n])) { if (H[n] > 0) under++; continue; }
    if (H[n] > E[n] + 0.01) under++;
    if (H[n] < E[n] - 0.01 && !(tapZone[n] && H[n] >= 3)) over++;
  }
  let flange = 0;
  const Bo = band(new Float64Array(NX * NY).map((_, n) => inside[n]), new Uint8Array(NX * NY).fill(1));
  for (let n = 0; n < NX * NY; n++) if (stock[n] && !inside[n] && !Bo[n] && H[n] > 17) flange++;
  const at = (x, y) => Math.round(H[idx(Math.floor((x - X0) / RES), Math.floor((y - Y0) / RES))] * 1000) / 1000;
  const features = {};
  const [pa, pb, pc, pd] = part.pocket.box;
  features[`포켓 중심 바닥 (${(pa + pb) / 2},${(pc + pd) / 2})`] = { sim: at((pa + pb) / 2, (pc + pd) / 2), drawing: T - part.pocket.depth };
  for (const [x, y] of part.through_holes) features[`⌀${part.hole_dia} 홀 (${x},${y}) 바닥`] = { sim: at(x, y), drawing: "관통(≤0)" };
  for (const [x, y] of part.taps) features[`M6 하공 (${x},${y}) 바닥`] = { sim: at(x, y), drawing: "≤8 (탭 깊이 12)" };
  report.OP20 = { fixture_collisions: hits, compared_cells: compared, undercut_cells: under, overcut_cells: over, flange_left_cells: flange, features };

  const ok = ["OP10", "OP20"].every(k => report[k].fixture_collisions.length === 0 && report[k].undercut_cells === 0 && report[k].overcut_cells === 0) && flange === 0;
  report.result = ok ? "합격" : "불합격";
  report.note = "시연용 대역 형상 검사(격자 0.25mm, 경계 0.6mm 띠 제외, 허용 0.01mm). 도면 형상은 part.json. 실제 DN Virtual Simulator 결과가 아닙니다.";
  console.log(JSON.stringify(report, null, 2));
  return ok ? 0 : 1;
}

process.exit(main(process.argv[2], process.argv[3]));
