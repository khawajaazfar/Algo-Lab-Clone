/* Algo Lab course components and learning materials by @DilumSanjaya. Source: https://byte-sized-algorithms.vercel.app/ */

var Course = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn3, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn3 && (res = (0, fn3[__getOwnPropNames(fn3)[0]])(fn3 = 0)), res;
    } catch (e2) {
      throw err = [e2], e2;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to3, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to3, key) && key !== except)
          __defProp(to3, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to3;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // course:later-BqQCfUEi.js
  var later_BqQCfUEi_exports = {};
  __export(later_BqQCfUEi_exports, {
    structures: () => Ur,
    techniques: () => Ls
  });
  function ae(e2, t2) {
    let n2 = e2.split(`|`);
    t2.querySelectorAll(`text`).forEach((e3, t3) => e3.textContent = n2[t3] ?? ``), $e(t2);
  }
  function N(e2, { keys: a2, cells: s2, rows: l2 = 1 }) {
    let p2 = Object.keys(a2), m2 = Nt(s2), y2 = Ot * 2 + l2 * Et, S2 = { x: m2 / 2 + 60, y: y2 + 60 }, w2 = [0, 0, Math.round((y2 + m2) * 0.9063 + 110), Math.round(150 + (m2 / 2 + y2 + 312) * 0.4226 + 60)], O = [Math.round(y2 * 0.9063 + 55), 150], N3 = Ne(e2, { view: w2, origin: O, floor: -30, defs: H, room: { above: 110 }, label: S(`Isometric diagram of a hash table: {n} numbered buckets, and a tray where a key is turned into a bucket number`, { n: s2 }) }), P3 = Ot + (l2 - 1) * Et, F3 = Array.from({ length: s2 }, (e3, t2) => `<path class="cell" d="${V.plate({ x: Dt + t2 * Et + 3, y: P3 + 3, z: 30, w: Et - 6, d: Et - 6, r: 6 }).d}"/>`).join(``), I3 = Array.from({ length: s2 }, (e3, t2) => `<text class="t-face t-index" transform="${V.onFace.left(V.project(Dt + (t2 + 0.5) * Et, y2, 15))}">${t2}</text>`).join(``);
    N3.add(`table`, { depth: 0, pivot: U({ w: m2, d: y2 }), markup: ze({ w: m2, d: y2, h: 30, r: 14, top: F3, face: I3 }), update: ({ lit: e3 }, t2) => It(t2, (t3) => t3 === e3 ? `is-read` : ``) }), N3.add(`tray`, { depth: 1, pivot: U({ w: A.side, d: A.side }), markup: ze({ w: A.side, d: A.side, h: A.h, r: A.r, label: S(`HASH`), text: `t-tray` }) });
    for (let e3 of p2) N3.add(e3, { className: `block`, depth: 20, pivot: Pt, markup: zt(a2[e3].label, `t-word`) });
    for (let e3 of p2) N3.add(`val-${e3}`, { className: `tag`, depth: 880, markup: W({ lines: [``], dx: -16, dy: -38, w: 32, lead: false }), setText: G });
    for (let e3 = 0; e3 < s2; e3++) N3.add(`link-${e3}`, { className: `ptr`, depth: 600, props: { x1: 0, y1: 0, z1: 0, x2: 0, y2: 0, z2: 0 }, draw: Ke.draw, markup: Ke.markup });
    N3.add(`runner`, { className: `runner`, depth: 800, markup: `<circle r="6.500"/>` }), N3.add(`sum`, { className: `tag`, depth: 900, markup: W({ lines: [``, ``], dx: -190, dy: -34, w: 156 }), setText: ae }), N3.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -66, dy: -62, w: 132 }), setText: G });
    let L3 = (e3) => N3.get(e3).props.o > 1e-3, R3 = (e3, t2 = 0) => ({ x: Dt + e3 * Et + jt, y: Ot + (l2 - 1 - t2) * Et + jt, z: 0, g: 0, depth: 20 + (l2 - t2) * 20 + e3 }), oe3 = { x: S2.x + (A.side - At.w) / 2, y: S2.y + (A.side - At.d) / 2, z: j, g: j, depth: 90 }, z3 = (e3, t2 = 0) => ({ x: e3.x + At.w / 2, y: e3.y + At.d / 2, z: e3.z + At.h + t2 }), se3 = (e3) => ({ ...R3(e3), z: te, depth: 70 + e3, cls: `is-lifted`, bob: 3 }), ce3 = /* @__PURE__ */ new Map(), le3 = {};
    function ue3({ table: e3 = {}, tray: t2 = null, over: n2 = null, look: r2 = null, values: i = {}, say: o2 = null }, l3) {
      let u2 = l3 ? 700 : 0, d2 = { tray: { x: S2.x, y: S2.y, z: -30, g: -30, enter: { z: 130 }, ease: `drop`, dur: 540, delay: l3 ? 200 : 0, land: 0.06 } }, f2 = { x: 0, y: 0, z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, m3 = [], g2 = (e4) => L3(e4) ? ce3.get(e4) : void 0, v2 = /* @__PURE__ */ new Map();
      for (let [t3, n3] of Object.entries(e3)) n3.forEach((e4, n4) => v2.set(e4, { home: `cell:${t3}:${n4}`, place: R3(+t3, n4), k: +t3, row: n4 }));
      t2 && v2.set(t2, { home: `tray`, place: oe3 }), n2 && v2.set(n2.id, { home: `over:${n2.index}`, place: se3(n2.index), k: n2.index });
      let y3 = p2.map((e4) => {
        let n3 = v2.get(e4), r3 = g2(e4), i2 = `deal`;
        return n3 ? r3 === n3.home ? i2 = `stay` : r3 === void 0 ? i2 = n3.home === `tray` || t2 || l3 && !n3.home.startsWith(`over`) ? `new` : `feed` : r3 === `tray` && n3.home !== `tray` ? i2 = `cross` : r3.startsWith(`over`) && n3.home !== `tray` && (i2 = `settle`) : i2 = r3 === void 0 ? `none` : `gone`, { id: e4, to: n3, from: r3, kind: i2 };
      }), b2 = (...e4) => y3.filter(({ kind: t3 }) => e4.includes(t3)).length, x = b2(`deal`) > 0 || b2(`cross`, `settle`) > 1 || b2(`feed`) > 2, C2 = [], w3 = [], T2 = /* @__PURE__ */ new Map(), E = u2 + (l3 ? 900 : 120), D = 0;
      for (let { id: e4, to: t3, from: n3, kind: r3 } of y3) {
        let i2 = N3.get(e4);
        if (r3 === `none`) continue;
        if (r3 === `gone`) {
          d2[e4] = n3 === `tray` || n3.startsWith(`over`) ? { o: 0, s: 0.5, z: i2.props.z + 20, ease: `in`, dur: 260, cls: i2.cls } : { z: i2.props.z + 70, o: 0, ease: `in`, dur: 380, cls: i2.cls };
          continue;
        }
        let o3 = { cls: ``, bob: 0, ...t3.place }, s3 = t3.home.startsWith(`over`), f3 = (e5) => {
          let t4 = { ...o3, z: te, cls: `is-lifted`, bob: 0, depth: 95 };
          return s3 ? [{ ...o3, ...ne, delay: e5 }] : [{ ...t4, ...ne, delay: e5 }, { ...o3, ...M, delay: 120 }];
        }, p3 = (e5, t4) => s3 ? [{ ...e5[0], fx: [{ type: `shake`, at: t4 + 160, amp: 5, dur: 420 }] }, ...e5.slice(1)] : e5;
        if (r3 === `stay`) d2[e4] = { ...o3, dur: 300 }, T2.set(e4, 0);
        else if (x || r3 === `new`) {
          let r4 = u2 + 120 + D++ * 110, a3 = t3.home === `tray` ? { ...o3, enter: { z: 120 }, ...Mt, delay: Math.max(r4, l3 ? 760 : 0) } : s3 ? { ...o3, enter: { z: 90 }, ease: `out`, dur: 460, delay: r4 } : { ...o3, enter: { z: 140 }, ...Mt, delay: r4 };
          d2[e4] = n3 === void 0 ? a3 : [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: i2.cls }, { ...a3, delay: Math.max(0, a3.delay - 220) }], T2.set(e4, a3.delay + Mt.dur), t3.home === `tray` && w3.push({ at: a3.delay + Mt.dur - 80, id: e4 });
        } else if (r3 === `feed`) {
          let t4 = E;
          T2.set(e4, t4 + X.dur + re + ne.dur + (s3 ? 0 : 120 + M.dur)), d2[e4] = p3([{ ...oe3, cls: ``, ...X, delay: t4 }, ...f3(re)], T2.get(e4)), w3.push({ at: t4 + 200, until: t4 + X.dur + re, id: e4 }), C2.push({ at: t4 + 700, lit: a2[e4].index }), E = t4 + X.dur + re + 520;
        } else if (r3 === `cross`) T2.set(e4, E - u2 + ne.dur + (s3 ? 0 : 120 + M.dur)), d2[e4] = p3(f3(E - u2), T2.get(e4));
        else {
          let n4 = { ...o3, z: te, cls: `is-lifted` }, r4 = Math.abs(i2.props.x - o3.x) < 1 && Math.abs(i2.props.y - o3.y) < 1;
          d2[e4] = s3 ? { ...o3, ease: `inOut`, dur: 460 } : r4 ? { ...o3, ...M } : [{ ...n4, ease: `inOut`, dur: 460 }, { ...o3, ...M, delay: 140 }], T2.set(e4, s3 ? 460 : r4 ? M.dur : 600 + M.dur), s3 && C2.push({ at: 200, lit: t3.k });
        }
        r3 !== `stay` && t3.home.startsWith(`cell`) && m3.push({ x: t3.place.x, y: t3.place.y, z: 0, w: At.w, d: At.d, depth: 1.5, at: T2.get(e4) - 40 });
      }
      let O2 = Math.max(u2, ...T2.values()), k = O2, A2 = r2?.found ? e3[r2.path[r2.path.length - 1][0]]?.[r2.path[r2.path.length - 1][1]] : null;
      if (r2 && t2) {
        let n3 = Math.max(O2, u2) + (g2(t2) === `tray` ? 300 : 800), i2 = [{ at: n3, ...z3(oe3), ...X, dur: 260 }], a3 = n3 + 420;
        r2.path.forEach(([t3, o4], s4) => {
          let c3 = e3[t3]?.[o4], l4 = c3 ? z3(R3(t3, o4), 10) : { ...z3(R3(t3, o4)), z: 8 };
          i2.push({ at: a3, ...l4, ease: `inOut`, dur: s4 ? ie : 620, arc: s4 ? 14 : 36 }), a3 += s4 ? ie : 620;
          let u3 = s4 === r2.path.length - 1;
          s4 || C2.push({ at: n3 + 200, lit: t3 }), c3 && !(u3 && r2.found) && (d2[c3] = { ...d2[c3], fx: [{ type: `shake`, at: a3 + 40, amp: 4, dur: 360 }] }), c3 || m3.push({ x: R3(t3, o4).x, y: R3(t3, o4).y, z: 0, w: At.w, d: At.d, depth: 1.5, at: a3 }), u3 || (a3 += 520);
        }), k = a3, i2.push({ at: a3 + 1300, o: 0, s: 0.4, ease: `in`, dur: 240 }), d2.runner = je(i2), A2 && (d2[A2] = [d2[A2], { ...v2.get(A2).place, z: 12, cls: `is-lifted is-found`, ease: `back`, dur: 380, delay: Math.max(0, k - 300 - 80) }]);
        let [o3, s3] = r2.path[r2.path.length - 1], c2 = { ...z3(R3(o3, s3), e3[o3]?.[s3] ? 12 : -At.h + 8), text: r2.note, ...X, delay: k + 160 };
        d2.say = L3(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...c2, delay: Math.max(0, c2.delay - 140) }] : c2, k += 400;
      } else if (o2) {
        let [t3, n3] = o2.at, r3 = { ...z3(e3[t3]?.[n3] ? R3(t3, n3) : { ...R3(t3, n3), z: -At.h + 8 }), text: o2.text, ...X, delay: O2 + 120 };
        d2.say = L3(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...r3, delay: Math.max(0, r3.delay - 140) }] : r3;
      }
      if (w3.length) {
        let e4 = [];
        w3.forEach(({ at: t3, until: n3, id: r3 }, i2) => {
          (i2 || L3(`sum`)) && e4.push({ at: Math.max(0, t3 - 140), o: 0, s: 0.3, ease: `in`, dur: 140 }), e4.push({ at: t3, ...z3(oe3), text: `${a2[r3].sum}|${a2[r3].sum.split(` = `)[1]} mod ${s2} = ${a2[r3].index}`, ...X }), n3 ? e4.push({ at: n3, o: 0, s: 0.3, ease: `in`, dur: 160 }) : C2.push({ at: t3 + 300, lit: a2[r3].index });
        }), d2.sum = je(e4);
      } else t2 && L3(`sum`) && (d2.sum = { ...z3(oe3), dur: 0 });
      n2 && !C2.length && C2.push({ at: 0, lit: n2.index }), t2 && !C2.length && C2.push({ at: 0, lit: r2 ? r2.path[0][0] : a2[t2].index }), C2.sort((e4, t3) => e4.at - t3.at);
      let j2 = C2.length ? C2[C2.length - 1].lit : null, ae3 = L3(`table`) ? { x: 0, y: 0, z: -30, g: -30, dur: 1 } : f2;
      d2.table = C2.length ? je([{ at: 0, ...ae3 }, ...C2.map(({ at: e4, lit: t3 }) => ({ at: Math.max(e4, l3 ? 640 : 2), data: { lit: t3 }, dur: 1 }))]) : { ...ae3, data: { lit: j2 } };
      for (let t3 = 0; t3 < s2; t3++) {
        let n3 = e3[t3] ?? [];
        if (n3.length < 2) continue;
        let r3 = z3(R3(t3, 0)), i2 = z3(R3(t3, 1)), a3 = { x1: r3.x, y1: r3.y, z1: r3.z, x2: i2.x, y2: i2.y + At.d / 2 - 5, z2: i2.z };
        d2[`link-${t3}`] = L3(`link-${t3}`) ? { ...a3, dur: 0 } : { ...a3, from: { x2: r3.x, y2: r3.y, z2: r3.z }, ease: `out`, dur: 420, delay: (T2.get(n3[1]) ?? 0) + 80 };
      }
      let P4 = {};
      for (let [e4, t3] of Object.entries(i)) {
        let n3 = v2.get(e4);
        if (!n3 || !n3.home.startsWith(`cell`)) continue;
        P4[e4] = t3;
        let r3 = `val-${e4}`, i2 = { ...z3(n3.place, e4 === A2 ? 12 : 0), text: t3 }, a3 = Math.max(T2.get(e4) ?? 0, e4 === A2 ? k : 0);
        d2[r3] = L3(r3) ? le3[e4] === t3 ? { ...i2, ease: `back`, dur: 380, delay: e4 === A2 ? Math.max(0, k - 700) : 0 } : [{ o: 0, s: 0.3, ease: `in`, dur: 150, delay: Math.max(0, a3 - 150) }, { ...i2, cls: `tag--coral`, ...X, delay: 80 }] : { ...i2, ...X, delay: a3 + 100 + Object.keys(P4).length * 70 };
      }
      return le3 = P4, ce3 = new Map([...v2].map(([e4, { home: t3 }]) => [e4, t3])), { targets: d2, spots: m3 };
    }
    return { show(e3, { animate: t2 = true, intro: n2 = false } = {}) {
      let { targets: r2, spots: i } = ue3(e3, n2);
      N3.set(r2, { animate: t2 }), t2 && i.forEach(N3.spot);
    }, destroy: N3.destroy };
  }
  function U2(e2, { nodes: r2, edges: a2, directed: s2 = false }) {
    let c2 = Object.keys(r2), u2 = Object.fromEntries(c2.map((e3) => [e3, { x: (r2[e3].at[1] + r2[e3].at[0]) / 2 * pn, y: (r2[e3].at[1] - r2[e3].at[0]) / 2 * pn }])), d2 = c2.map((e3) => r2[e3].at[0] * pn * 0.9063), f2 = c2.map((e3) => r2[e3].at[1] * pn * 0.4226), p2 = [0, 0, H2(Math.max(...d2) - Math.min(...d2) + 280), H2(Math.max(...f2) - Math.min(...f2) + 250)], m2 = [H2(140 - Math.min(...d2)), H2(150 - Math.min(...f2))], h2 = Ne(e2, { view: p2, origin: m2, floor: 0, defs: H, label: S(s2 ? `Isometric diagram of a graph: {n} nodes standing on the floor, joined by arrows` : `Isometric diagram of a graph: {n} nodes standing on the floor, joined by lines`, { n: c2.length }), bare: true }), _2 = U(dn), v2 = (e3) => [u2[e3].x + fn, u2[e3].y + fn], y2 = a2.map(([e3, t2, n2]) => ({ key: `${e3}-${t2}`, a: e3, b: t2, weight: n2 })), b2 = (e3, t2) => y2.find((n2) => n2.a === e3 && n2.b === t2 || !s2 && n2.a === t2 && n2.b === e3);
    for (let { key: e3, a: t2, b: r3, weight: i } of y2) {
      let [a3, o2] = v2(t2), [c3, u3] = v2(r3), d3 = Math.hypot(c3 - a3, u3 - o2), f3 = s2 ? 1 - 31 / d3 : 1;
      h2.add(`edge-${e3}`, { className: `ptr gedge`, depth: 5, props: { t: 0 }, markup: Ke.markup, draw({ t: e4 }, t3, { iso: n2 }) {
        let r4 = f3 * e4, i2 = n2.project(a3, o2, 0), d4 = n2.project(a3 + (c3 - a3) * r4, o2 + (u3 - o2) * r4, 0);
        if (s2) return Ge(t3, i2, d4);
        t3.firstElementChild.setAttribute(`d`, e4 > 1e-3 ? `M${H2(i2[0])} ${H2(i2[1])}L${H2(d4[0])} ${H2(d4[1])}` : ``);
      } }), i !== void 0 && h2.add(`weight-${e3}`, { className: `tag tag--quiet`, depth: 850, markup: W({ lines: [String(i)], dx: -12, dy: -12, w: 24, lead: false }) });
    }
    for (let e3 of c2) h2.add(e3, { className: `block`, depth: 100, pivot: _2, markup: Re({ ...dn, label: r2[e3].label, text: r2[e3].label.length > 1 ? `t-value t-value--s` : `t-value t-value--m` }) });
    for (let e3 of c2) h2.add(`mark-${e3}`, { className: `tag`, depth: 900, markup: W({ lines: [``], dx: -15, dy: -36, w: 30, lead: false }), setText: G });
    h2.add(`runner`, { className: `runner`, depth: 800, markup: `<circle r="6.500"/>` }), h2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -76, dy: -78, w: 152 }), setText: G });
    let x = (e3) => h2.get(e3).props.o > 1e-3, S2 = (e3) => ({ ...u2[e3], z: 0, g: 0, depth: 100 + (u2[e3].x + u2[e3].y) / 4 }), C2 = (e3) => ({ x: u2[e3].x + fn, y: u2[e3].y + fn, z: dn.h }), w2 = {};
    function T2(e3, t2) {
      let { nodes: n2 = c2, edges: r3 = y2.map(({ key: e4 }) => e4), lit: i = [], found: a3 = [], dim: o2 = [], marks: s3 = {}, hot: l2 = [], cold: d3 = [], weights: f3 = true, tour: p3 = null, say: m3 = null } = e3, g2 = t2 ? 260 : 0, _3 = {}, T3 = [], E = n2.filter((e4) => !x(e4)), D = {};
      for (let e4 of c2) {
        let t3 = h2.get(e4);
        if (!n2.includes(e4)) {
          x(e4) && (_3[e4] = { z: t3.props.z + 60, o: 0, ease: `in`, dur: 380, cls: t3.cls });
          continue;
        }
        let r4 = _n(a3.includes(e4) && `is-found`, i.includes(e4) && `is-active`, o2.includes(e4) && `is-out`);
        if (x(e4)) _3[e4] = { ...S2(e4), cls: r4, dur: 300 }, D[e4] = 0;
        else {
          let t4 = g2 + 120 + E.indexOf(e4) * 130;
          _3[e4] = { ...S2(e4), cls: r4, enter: { z: 130 }, ...mn, delay: t4 }, D[e4] = t4 + mn.dur;
        }
      }
      let O = Math.max(g2, ...Object.values(D)), k = 0, A2 = (e4) => _n(l2.includes(e4) && `is-hot`, d3.includes(e4) && `is-out`);
      for (let { key: e4, a: t3, b: i2, weight: a4 } of y2) {
        let o3 = `edge-${e4}`, s4 = r3.includes(e4) && n2.includes(t3) && n2.includes(i2), [c3, l3] = v2(t3), [u3, d4] = v2(i2), p4 = { x: (c3 + u3) / 2, y: (l3 + d4) / 2, z: 0 };
        if (!s4) {
          x(o3) && (_3[o3] = { t: 0, o: 0, ease: `in`, dur: 300, cls: h2.get(o3).cls });
          continue;
        }
        if (x(o3)) {
          _3[o3] = { t: 1, dur: 0, cls: A2(e4) }, a4 !== void 0 && f3 && (_3[`weight-${e4}`] = x(`weight-${e4}`) ? { ...p4, dur: 0 } : { ...p4, ...V2, delay: 120 + k++ * 90 });
          continue;
        }
        let m4 = Math.max(D[t3], D[i2]) + 80 + k++ * (E.length ? 70 : 220);
        _3[o3] = { t: 1, from: { t: 0 }, ease: `out`, dur: 420, delay: m4, cls: A2(e4) }, a4 !== void 0 && f3 && (_3[`weight-${e4}`] = { ...p4, ...V2, delay: m4 + 300 }), O = Math.max(O, m4 + 420);
      }
      let j2 = {}, te3 = {}, ne3 = O;
      if (p3) {
        let e4 = [], t3 = O + 300, n3 = null;
        p3.forEach(({ to: r4, from: i2 }, a4) => {
          let o3 = i2 ?? n3;
          if (o3 === null || o3 === r4) n3 !== null && e4.push({ at: t3, o: 0, s: 0.4, ease: `in`, dur: 160 }), e4.push({ at: t3 + (n3 === null ? 0 : 180), ...C2(r4), ...V2 }), t3 += (n3 === null ? 0 : 180) + V2.dur;
          else {
            o3 !== n3 && (e4.push({ at: t3, o: 0, s: 0.4, ease: `in`, dur: 160 }), e4.push({ at: t3 + 180, ...C2(o3), ...V2, dur: 220 }), t3 += 400);
            let i3 = b2(o3, r4);
            i3 && (te3[i3.key] ??= t3 + 40), e4.push({ at: t3, ...C2(r4), ease: `inOut`, dur: hn, arc: 12 }), t3 += hn;
          }
          j2[r4] === void 0 && (j2[r4] = t3, T3.push({ ...u2[r4], z: 0, w: dn.w, d: dn.d, depth: 4, at: t3 - 40 })), n3 = r4, t3 += a4 === p3.length - 1 ? 0 : gn;
        }), e4.push({ at: t3 + 900, o: 0, s: 0.4, ease: `in`, dur: 240 }), _3.runner = je(e4), ne3 = t3 + 200;
        for (let [e5, t4] of Object.entries(j2)) {
          if (!_3[e5] || Array.isArray(_3[e5])) continue;
          let n4 = _3[e5];
          _3[e5] = [{ ...n4, cls: _n(o2.includes(e5) && `is-out`), fx: [{ type: `squash`, at: t4 - 60, amp: 0.07 }] }, { cls: n4.cls, dur: 0, delay: Math.max(0, t4 - (n4.delay ?? 0) - n4.dur) }];
        }
        for (let [e5, t4] of Object.entries(te3)) {
          let n4 = _3[`edge-${e5}`];
          n4 && l2.includes(e5) && (_3[`edge-${e5}`] = [{ ...n4, cls: _n(d3.includes(e5) && `is-out`) }, { cls: n4.cls, dur: 0, delay: Math.max(0, t4 - (n4.delay ?? 0) - n4.dur) }]);
        }
      }
      let M3 = {};
      for (let e4 of n2) {
        let t3 = s3[e4];
        if (t3 === void 0) continue;
        M3[e4] = String(t3);
        let n3 = `mark-${e4}`, r4 = a3.includes(e4) || i.includes(e4) ? `tag--coral` : o2.includes(e4) ? `tag--quiet` : ``, c3 = { ...C2(e4), text: String(t3), cls: r4 }, l3 = j2[e4] ?? D[e4];
        _3[n3] = x(n3) ? w2[e4] === String(t3) ? j2[e4] ? [{ ...c3, cls: h2.get(n3).cls, dur: 0 }, { cls: r4, dur: 0, delay: j2[e4] }] : { ...c3, dur: 0 } : [{ o: 0, s: 0.3, ease: `in`, dur: 140, delay: Math.max(0, l3 - 140), cls: h2.get(n3).cls }, { ...c3, ...V2, delay: 40 }] : { ...c3, ...V2, delay: l3 + 60 };
      }
      if (w2 = M3, m3) {
        let e4 = { ...C2(m3.at), text: m3.text, ...V2, delay: Math.max(O, ne3) + 120 };
        _3.say = x(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...e4, delay: Math.max(0, e4.delay - 140) }] : e4;
      }
      return { targets: _3, spots: T3 };
    }
    return { show(e3, { animate: t2 = true, intro: n2 = false } = {}) {
      let { targets: r3, spots: i } = T2(e3, n2);
      h2.set(r3, { animate: t2 }), t2 && i.forEach(h2.spot);
    }, destroy: h2.destroy };
  }
  function ni({ x0: t2, x1: n2 }, r2, { iso: i }) {
    let a2 = z([i.project(t2, J2.y, 0), i.project(n2, J2.y, 0), i.project(n2, J2.y + J2.d, 0), i.project(t2, J2.y + J2.d, 0)]);
    for (let e2 of r2.children) e2.setAttribute(`d`, a2);
  }
  function ri(e2, { values: a2, target: s2 }) {
    let c2 = Ne(e2, { view: Xr, origin: Zr, floor: G2, defs: H, label: S(`Isometric diagram of binary search: a shelf of {n} sorted blocks and the value being looked for`, { n: a2.length }) }), l2 = a2.length - 1, u2 = U(q2), d2 = a2.map((e3, t2) => {
      let n2 = V.project(Z(t2) - K.x + q2.w / 2, K.d, 15);
      return `<text class="t-face t-index" transform="${V.onFace.left(n2)}">${t2}</text>`;
    }).join(``), f2 = V.plate({ x: Z(0) - K.x - 5, y: J2.y - K.y, z: 30, w: Z(l2) + q2.w - Z(0) + 10, d: J2.d, r: 3 });
    c2.add(`shelf`, { depth: 0, pivot: U({ w: K.w, d: K.d }), markup: ze({ w: K.w, d: K.d, h: 30, r: K.r, top: `<path class="f-blush-soft" d="${f2.d}"/>`, face: d2 }), update: ({ low: e3, high: t2 }, n2) => {
      n2.querySelectorAll(`.t-index`).forEach((n3, r2) => n3.classList.toggle(`is-dim`, r2 < e3 || r2 > t2));
    } }), c2.add(`tray`, { depth: -1, pivot: U({ w: Y2.side, d: Y2.side }), markup: ze({ w: Y2.side, d: Y2.side, h: Y2.h, r: Y2.r, label: S(`TARGET`), text: `t-tray` }) }), c2.add(`window`, { className: `window`, depth: 2, props: { x0: Z(0), x1: Z(l2) + q2.w }, draw: ni, markup: `<path class="f-blush"/><path fill="url(#sc-hatch-band-bold)"/><path class="window__rim"/>` }), a2.forEach((e3, t2) => {
      c2.add(`b${t2}`, { className: `block`, depth: 10 + t2, pivot: u2, markup: Re({ ...q2, label: e3, text: `t-value t-value--s` }) });
    }), c2.add(`target`, { className: `block`, depth: 40, pivot: u2, markup: Re({ ...q2, label: s2, text: `t-value t-value--s` }) }), c2.add(`low`, { className: `tag`, depth: 900, markup: W({ lines: [`low`], dx: -44, dy: 16, w: 40 }) }), c2.add(`high`, { className: `tag`, depth: 900, markup: W({ lines: [`high`], dx: 4, dy: 16, w: 44 }) }), c2.add(`say`, { className: `tag tag--coral`, depth: 910, rides: `target`, markup: W({ lines: [``], dx: -37, dy: -52, w: 74 }), setText: G });
    let p2 = (e3) => c2.get(e3).props.o > 1e-3, m2 = (e3, t2) => ({ x: Z(e3), y: 0, z: 0, w: q2.w, d: q2.d, depth: 3, ...t2 });
    function h2({ low: e3, high: t2, mid: n2 = null, over: r2 = null, say: i = ``, out: o2 = [], found: s3 = null, claimed: u3 = false }, d3) {
      let f3 = e3 !== void 0, h3 = {}, g2 = (e4, t3) => (h3[e4] ??= []).push(t3), ee2 = [], _2 = { shelf: { x: K.x, y: K.y, z: G2, g: G2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04, data: f3 ? { low: e3, high: t2 } : { low: 0, high: l2 } }, tray: { x: Y2.x, y: Y2.y, z: G2, g: G2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: d3 ? 220 : 0, land: 0.06 } }, v2 = d3 ? 640 : 0, y2 = d3 ? v2 + l2 * 60 + Qr.dur : 0, b2 = c2.get(`target`), x = { x: Y2.x + (Y2.side - q2.w) / 2, y: Y2.y + (Y2.side - q2.d) / 2, z: Yr, g: Yr }, S2 = p2(`target`) && b2.props.x > Z(0) - 20, C2 = 0, w2 = null;
      if (u3) {
        let e4 = { x: Z(s3), y: 0, z: q2.h, g: q2.h, cls: `is-lifted is-found` }, t3 = { x: Z(s3), y: 0, z: q2.h + Kr2, g: q2.h, cls: `is-lifted` }, n3 = S2 && Math.abs(b2.props.x - Z(s3)) < 1;
        if (n3 && Math.abs(b2.props.z - q2.h) < 1) _2.target = e4, i && (w2 = { z: q2.h * 2 });
        else if (S2) {
          let r3 = n3 ? 0 : 620;
          C2 = 60 + r3;
          let a3 = C2 + Jr;
          _2.target = [{ ...t3, ease: `inOut`, dur: r3, delay: 60 }, { ...e4, cls: `is-lifted`, ease: `drop`, dur: 300, delay: Jr, land: 0.14 }, { cls: e4.cls }], g2(`b${s3}`, { type: `squash`, at: a3 + 300, amp: 0.1 }), ee2.push(m2(s3, { at: a3 + 280, tone: `is-hit` }), m2(s3, { at: a3 + 560, tone: `is-hit` })), i && (w2 = [{ z: q2.h * 2 + Kr2, delay: C2 + 60 }, { z: q2.h * 2, ease: `drop`, dur: 300, delay: 460 - $r.dur }]);
        } else p2(`target`) ? (_2.target = [{ ...t3, ...X2, delay: 200 }, { ...e4, ease: `drop`, dur: 300, delay: 160, land: 0.14 }], i && (w2 = { z: q2.h * 2, delay: 200 + X2.dur + 160 + 300 })) : (_2.target = { ...e4, enter: { z: 150 }, ...Qr, delay: y2 + 120 }, i && (w2 = { z: q2.h * 2, delay: y2 + 120 + Qr.dur }));
      } else if (n2 !== null) {
        let e4 = { x: Z(n2), y: 0, z: q2.h + Kr2, g: q2.h, cls: `is-lifted`, bob: 3 };
        S2 ? (C2 = 740, _2.target = { ...e4, ease: `inOut`, dur: 680, delay: 60 }) : p2(`target`) ? (C2 = 300 + X2.dur, _2.target = { ...e4, ...X2, delay: 300 }) : (C2 = y2 + Qr.dur + 260 + X2.dur, _2.target = [{ ...x, enter: { z: 140 }, ...Qr, delay: y2 }, { ...e4, ...X2, delay: 260 }]), i && (w2 = { z: q2.h * 2 + Kr2, delay: C2 + 90 });
      } else if (r2 !== null) {
        let e4 = { x: Z(r2), y: 0, z: q2.h + qr, g: 0, cls: `is-lifted`, bob: 3 };
        _2.target = S2 ? { ...e4, ease: `inOut`, dur: 460 } : { ...e4, ...X2, delay: p2(`target`) ? 200 : y2, enter: { z: 120 } };
      } else _2.target = p2(`target`) ? { ...x, ...X2 } : { ...x, enter: { z: 140 }, ...Qr, delay: y2 + 140 };
      if (a2.forEach((r3, i2) => {
        let a3 = `b${i2}`, l3 = c2.get(a3), u4 = o2.includes(i2), d4 = u4 ? Gr : 0, m3 = { x: Z(i2), y: d4, z: 0, g: 0, depth: 10 + i2 - (u4 ? 0.88 : 0), cls: ti(u4 && `is-out`, i2 === s3 ? `is-found` : i2 === n2 && `is-active`) };
        if (!p2(a3)) _2[a3] = { ...m3, enter: { z: 140 }, ...Qr, delay: v2 + i2 * 60 };
        else if (Math.abs(l3.props.y - d4) > 1) {
          let n3 = u4 && f3 ? i2 < e3 ? e3 - 1 - i2 : i2 - t2 - 1 : i2;
          _2[a3] = { ...m3, ...ei, arc: u4 ? ei.arc : 10, delay: (u4 ? 200 : 0) + n3 * 70 };
        } else i2 === n2 || i2 === s3 ? _2[a3] = { ...m3, dur: 300, delay: Math.max(0, C2 - 140) } : _2[a3] = { ...m3, dur: 300 };
      }), n2 !== null && !u3 && (ee2.push(m2(n2, { at: C2 - 40 })), s3 === null && g2(`b${n2}`, { type: `shake`, at: C2 + 260, amp: 3.2, dur: 520 })), f3) {
        let n3 = Z(e3) - 4, r3 = Z(t2) + q2.w + 4, i2 = K.y + K.d, a3 = !p2(`window`), o3 = a3 ? y2 + (d3 ? 160 : 0) : 160;
        _2.window = { x0: n3, x1: r3, from: { x1: n3 + 8 }, ease: a3 ? `out` : `inOut`, dur: 660, delay: o3 };
        let s4 = { ease: `inOut`, dur: 660, delay: o3 };
        _2.low = { x: Z(e3) + 6, y: i2, z: G2, ...p2(`low`) ? s4 : { ...$r, delay: o3 } }, _2.high = { x: Z(t2) + q2.w - 6, y: i2, z: G2, ...p2(`high`) ? s4 : { ...$r, delay: o3 + 520 } };
      }
      if (w2) {
        let e4 = u3 ? s3 : n2, [t3, ...r3] = [].concat(w2);
        _2.say = [{ x: Z(e4) + q2.w / 2, y: q2.d / 2, text: i, ...$r, ...t3 }, ...r3];
      }
      for (let [e4, t3] of Object.entries(h3)) _2[e4] && !Array.isArray(_2[e4]) && (_2[e4] = { ..._2[e4], fx: t3 });
      return { targets: _2, spots: ee2 };
    }
    return { show(e3, { animate: t2 = true, intro: n2 = false } = {}) {
      let { targets: r2, spots: i } = h2(e3, n2);
      c2.set(r2, { animate: t2 }), t2 && i.forEach(c2.spot);
    }, destroy: c2.destroy };
  }
  function oi(e2) {
    let t2 = document.createElement(`section`);
    t2.className = `card scale-card`;
    let n2 = ai[ai.length - 1].looks;
    return t2.innerHTML = `
    <h2 class="card__title">${S(`How far it stretches`)}</h2>
    <p class="scale-card__lede">${S(`The most looks binary search can need:`)}</p>
    <dl>
      ${ai.map((e3) => `
        <div>
          <dt>${S(e3.items)} <span>${S(`items`)}</span></dt>
          <dd><span class="meter"><span style="width:${e3.looks / n2 * 100}%"></span></span><b>${e3.looks}</b></dd>
        </div>`).join(``)}
    </dl>`, { el: t2, update(n3) {
      t2.classList.toggle(`is-lit`, !!e2.lesson.steps[n3].search.scale);
    } };
  }
  function Xa(...e2) {
    let t2 = {}, n2 = [], r2 = [];
    e2.forEach((e3, n3) => {
      t2[Ya(n3, e3)] = `Q`, r2.push(Ya(n3, e3));
    });
    for (let r3 = e2.length; r3 < Ja; r3++) for (let i = 0; i < Ja; i++) e2.some((e3, t3) => e3 === i || Math.abs(e3 - i) === r3 - t3) && (t2[Ya(r3, i)] = `×`, n2.push(Ya(r3, i)));
    return { values: t2, dim: n2, found: r2 };
  }
  var A, j, te, ne, M, re, ie, P, F, I, L, R, oe, z2, se, ce, le, ue, de, fe, pe, me, B, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je2, Me, Ne2, Pe, Fe, Ie, Le, Re2, ze2, Be, Ve, He, Ue, We, Ge2, Ke2, qe, Je, Ye, Xe, Ze, Qe, $e2, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et2, Dt2, Ot2, kt, At2, jt2, Mt2, Nt2, Pt2, Ft, It2, Lt, Rt, zt2, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, ln, un, dn, fn, pn, mn, V2, hn, gn, H2, _n, vn, yn, bn, xn, Sn2, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn, $n, er, tr, nr, rr, ir, ar, or, sr, cr, lr, ur, dr, fr, pr, mr, hr, W2, gr, _r, vr, yr, br, xr, Sr, Cr, wr, Tr, Er, Dr, Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur, G2, K, q2, Wr, Gr, Kr2, qr, Jr, J2, Y2, Yr, Xr, Zr, Qr, $r, X2, ei, Z, ti, ii, ai, si, ci2, li, ui, di, fi, pi, mi, hi, gi, _i, vi, yi, bi, xi, Si, Ci, wi, Ti, Ei, Di, Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii, Li, Ri, zi, Bi, Vi, Hi, Ui, Wi, Gi, Ki, qi, Ji, Yi, Xi, Zi, Qi, $i, ea, ta, na, ra, ia, aa, oa, sa, ca, la, ua, Q, da, fa, pa, ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na, Pa, Fa, Ia, La, Ra, za, Ba, Va, Ha, Ua, Wa, Ga, Ka, qa, Ja, Ya, Za, Qa, $a, eo, $, to, no, ro, io, ao, oo, so, co, lo, uo, fo, po, mo, ho, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko, Ao, jo, Mo, No, Po, Fo, Io, Lo, Ro, zo, Bo, Vo, Ho, Uo, Wo, Go, Ko, qo, Jo, Yo, Xo, Zo, Qo, $o, es, ts, ns, rs, is, as, os, ss, cs, ls, us, ds, fs, ps, ms, hs, gs, _s, vs, ys, bs, xs, Ss, Cs, ws, Ts, Es, Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls;
  var init_later_BqQCfUEi = __esm({
    "course:later-BqQCfUEi.js"() {
      init_index_BIqIpVGL();
      A = { side: 96, h: 22, r: 9 };
      j = -30 + A.h;
      te = At.h + 26;
      ne = { ease: `inOut`, dur: 760, arc: 40 };
      M = { ease: `drop`, dur: 300, land: 0.13 };
      re = 1100;
      ie = 380;
      P = (e2, t2, n2 = e2) => ({ label: e2, sum: `${[...n2].join(` + `)} = ${t2}`, index: t2 % 7 });
      F = { cat: P(`cat`, 312), dog: P(`dog`, 314), owl: P(`owl`, 338), ant: P(`ant`, 323), bee: P(`bee`, 300), fox: P(`fox`, 333) };
      I = (e2) => P(`${e2}?`, +F[e2].sum.split(` = `)[1], e2);
      L = { 4: [`cat`], 6: [`dog`], 2: [`owl`] };
      R = { cat: F.cat, dog: F.dog, owl: F.owl, qdog: I(`dog`), qant: I(`ant`) };
      oe = `
hash(key):
    add up the codes of its letters
    return the sum mod the number of buckets

put(key):
    bucket[hash(key)] ← key

has(key):
    return bucket[hash(key)] = key
`;
      z2 = (e2, t2, n2) => ({ rows: [{ label: `Keys stored`, value: e2 }, { label: `Buckets looked in`, detail: `for the last request`, value: t2, active: t2 !== `–` }, { label: `In a plain list`, detail: `worst case`, value: e2 || `–` }], note: n2 });
      se = { id: `hash-tables`, title: `Hash Tables`, createScene: (e2) => N(e2, { keys: R, cells: 7 }), cards: [q, J(oe), Y(`Finding a key`)], steps: [{ label: `Find without searching`, kind: `Problem`, body: [`An array finds things instantly, but only by index: “what is in cell 4?”. Real questions are about <em>names</em>: “is cat in here?”. Answering that from a list means checking it item by item.`, `A <strong>hash table</strong> gets the speed of an index for any kind of key. It starts as a plain array of <strong>buckets</strong>.`], state: {}, facts: z2(0, `–`, `Seven buckets, all empty.`) }, { label: `Turn the key into a number`, kind: `Hash`, body: [`The trick is a <strong>hash function</strong>: a fixed recipe that turns a key into a number. Here: add up the code numbers of the letters. For cat that is 99 + 97 + 116 = 312.`, `There is no bucket 312, so keep only the remainder after dividing by the number of buckets: 312 mod 7 = <strong>4</strong>.`], note: { title: `The one rule`, text: `The same key must always give the same number. Nothing random, nothing that changes.` }, state: { tray: `cat` }, facts: z2(0, `–`), lines: [1, 2, 3] }, { label: `Store it there`, kind: `Put`, body: [`The hash says bucket 4, so cat goes in bucket 4. No other bucket was even looked at.`], state: { table: { 4: [`cat`] } }, facts: z2(1, 1), lines: [5, 6] }, { label: `More keys`, kind: `Put`, body: [`Each key is hashed in the same way and goes straight to its own bucket: dog to 6, owl to 2.`, `The buckets fill in no particular order. A hash table does not keep its keys sorted, or in the order they arrived.`], state: { table: L }, facts: z2(3, 1), lines: [5, 6] }, { label: `Look one up`, kind: `Lookup`, body: [`Is dog in the table? Hash it again. The recipe has not changed, so the answer is 6 again. Look in bucket 6: there it is.`, `One bucket checked, however many keys are stored. That is the whole point.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) on average, for storing and for finding. A list would be O(n).` }, state: { table: L, tray: `qdog`, look: { path: [[6, 0]], found: true, note: `dog: found` } }, facts: z2(3, 1), lines: [8, 9] }, { label: `A miss is just as quick`, kind: `Lookup`, body: [`Is ant in the table? It hashes to 1, and bucket 1 is empty. If ant were stored, that is the only place it could be.`, `So it is not here. One look answered that too.`], note: { title: `Next`, text: `Two different keys can hash to the same bucket. What then is the next lesson.` }, state: { table: L, tray: `qant`, look: { path: [[1, 0]], found: false, note: `empty: not stored` } }, facts: z2(3, 1), lines: [8, 9] }] };
      ce = { cat: F.cat, dog: F.dog, owl: F.owl, bee: F.bee, fox: F.fox, qbee: I(`bee`), qfox: I(`fox`) };
      le = { ...L, 6: [`dog`, `bee`] };
      ue = { ...L, 5: [`fox`] };
      de = `
put with chaining(key):
    add key to the list at bucket[hash(key)]

has with chaining(key):
    for each item in the list at bucket[hash(key)]:
        if item = key: return yes
    return no

put with probing(key):
    i ← hash(key)
    while bucket[i] is taken:
        i ← the next bucket
    bucket[i] ← key

has with probing(key):
    i ← hash(key)
    while bucket[i] is taken:
        if bucket[i] = key: return yes
        i ← the next bucket
    return no
`;
      fe = (e2, t2, n2) => ({ rows: [{ label: `Keys stored`, detail: `in 7 buckets`, value: e2, meter: e2 / 7 }, { label: `Places looked at`, detail: `for the last request`, value: t2, active: true }], note: n2 });
      pe = { id: `collision-handling`, title: `Collision Handling`, createScene: (e2) => N(e2, { keys: ce, cells: 7, rows: 2 }), cards: [q, J(de), Y(`How full, how far`)], steps: [{ label: `Two keys, one bucket`, kind: `Problem`, body: [`Store bee. Its letters add up to 300, and 300 mod 7 is 6. But dog is already in bucket 6.`, `This is a <strong>collision</strong>. It is not a bug in the hash function: there are far more possible keys than buckets, so some are bound to share.`], state: { table: L, over: { id: `bee`, index: 6 } }, facts: fe(3, 1, `Bucket 6 is taken.`) }, { label: `Chaining`, kind: `Fix one`, body: [`One answer: let a bucket hold more than one key. Each bucket is the head of a small linked list, and a colliding key is simply added to it.`, `bee joins the chain at bucket 6, behind dog.`], state: { table: le }, facts: fe(4, 1), lines: [1, 2] }, { label: `Looking along a chain`, kind: `Lookup`, body: [`To find bee, hash it to bucket 6 as usual, then walk that bucket’s chain comparing keys: dog, no; bee, yes.`, `Only the keys that collided are checked, never the whole table.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) to reach the bucket, plus the length of its chain. Short chains keep it fast.` }, state: { table: le, tray: `qbee`, look: { path: [[6, 0], [6, 1]], found: true, note: `bee: found` } }, facts: fe(4, 2), lines: [4, 5, 6, 7] }, { label: `Open addressing`, kind: `Fix two`, body: [`The other answer keeps one key per bucket, with no lists. Start again without bee, and store fox: it hashes to 4, where cat already is.`, `With nowhere to chain, fox must find a different bucket.`], state: { table: L, over: { id: `fox`, index: 4 } }, facts: fe(3, 1, `Bucket 4 is taken.`), lines: [9, 10] }, { label: `Probe for a free bucket`, kind: `Fix two`, body: [`The simplest rule is <strong>linear probing</strong>: try the next bucket along, and the next, until one is free. Bucket 5 is empty, so fox goes there.`, `It is not where its hash said. That is fine, as long as lookups follow the same rule.`], state: { table: ue, say: { at: [5, 0], text: `next free bucket` } }, facts: fe(4, 2), lines: [11, 12, 13] }, { label: `Find it the same way`, kind: `Lookup`, body: [`Looking for fox: hash to 4, find cat, not it. Move along to 5: fox. An empty bucket would have meant “not stored”.`, `Either way, the fuller the table, the longer the chains or the probing. So tables watch how full they are, and move everything into a bigger array before it hurts.`], note: { title: `Rule of thumb`, text: `Keep it under about two-thirds full. Past that, grow and re-hash every key.` }, state: { table: ue, tray: `qfox`, look: { path: [[4, 0], [5, 0]], found: true, note: `fox: found` } }, facts: fe(4, 2, `Four of seven buckets used.`), lines: [15, 16, 17, 18, 19] }] };
      me = { cat: `cat`, fox: `fox`, dog: `dog`, bee: `bee` };
      B = null;
      he = (e2) => Array.from({ length: 8 }, (t2, n2) => e2[n2] ? [e2[n2]] : []);
      ge = `
put(key):
    if too many buckets are in use:
        grow()
    store key at bucket[hash(key) mod size]

grow():
    make a table twice the size
    for each key in the old table:
        put it at its bucket in the new one    // a different bucket
    let the old table go
`;
      _e = (e2, t2, n2) => ({ rows: [{ label: `Buckets in use`, detail: `of ${t2}`, value: e2, meter: e2 / t2, active: true }, { label: `Load factor`, value: (e2 / t2).toFixed(2) }], note: n2 });
      ve = { id: `resizing`, title: `Resizing & Rehashing`, createScene: (e2) => Kr(e2, { values: me, cells: 4, behind: { cells: 8 } }), cards: [q, J(ge), Y(`How full`)], steps: [{ label: `A table filling up`, kind: `Problem`, body: [`The table in front has four buckets and three keys: cat in 0, fox in 1, dog in 2. It is three-quarters full.`, `How full a table is, keys divided by buckets, is its <strong>load factor</strong>. The row behind is a table twice the size, not yet in use.`], state: { key: `h1`, row: [`cat`, `fox`, `dog`, B] }, facts: _e(3, 4) }, { label: `Collisions get likelier`, kind: `Problem`, body: [`Store bee. Its letters add up to 300, and 300 mod 4 is 0: where cat already is.`, `With three of four buckets taken, a new key has a three-in-four chance of colliding. Chains lengthen, probes wander, and lookups stop being O(1).`], state: { key: `h2`, row: [`cat`, `fox`, `dog`, B], lit: [`cat`], say: { over: 0, text: `bee wants bucket 0 too` } }, facts: _e(3, 4, `Past about 0.7 it is time to grow.`), lines: [2, 3] }, { label: `Move to a bigger table`, kind: `Rehash`, body: [`So the table grows: twice the buckets. But the keys cannot just be copied across. A key’s bucket depends on the table size, so every one has to be <strong>rehashed</strong>.`, `cat: 312 mod 8 = 0. fox: 333 mod 8 = 5. dog: 314 mod 8 = 2. fox has moved from bucket 1 to bucket 5.`], state: { key: `h3`, after: `h2`, row: [B, B, B, B], piles: he({ 0: `cat`, 5: `fox`, 2: `dog` }), script: [{ hop: `cat` }, { hop: `fox` }, { hop: `dog` }] }, facts: _e(3, 8), lines: [6, 7, 8, 9] }, { label: `Room again`, kind: `Result`, body: [`Now bee: 300 mod 8 = 4. Bucket 4 is free. The collision has gone, because the same keys are spread over twice as many buckets.`], state: { key: `h4`, row: [B, B, B, B], piles: he({ 0: `cat`, 5: `fox`, 2: `dog`, 4: `bee` }), lit: [`bee`] }, facts: _e(4, 8), lines: [4] }, { label: `Expensive, but rare`, kind: `Cost`, body: [`A resize touches every key, so that one insert costs O(n). But the table doubles each time, so resizes come twice as far apart as the table grows.`, `Spread over all the inserts, the extra work averages out to a constant: the insert is O(1) <strong>amortized</strong>. It is the same argument as for a dynamic array.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) amortized per insert, with an occasional O(n) pause.` }, state: { key: `h5`, row: [B, B, B, B], piles: he({ 0: `cat`, 5: `fox`, 2: `dog`, 4: `bee` }), found: [`cat`, `fox`, `dog`, `bee`] }, facts: _e(4, 8, `Half full: comfortable.`) }] };
      ye = { cat: F.cat, dog: F.dog, owl: F.owl, ant: F.ant, qdog: I(`dog`), qcat: I(`cat`), qdog2: I(`dog`) };
      be = { cat: `2`, dog: `1`, owl: `5` };
      xe = `
seen ← an empty set
for each animal that goes by:
    if seen has it: skip it
    else: add it to seen

count ← an empty map
for each animal that goes by:
    if count has it: count[animal] ← count[animal] + 1
    else: count[animal] ← 1
`;
      Se = (e2, t2, n2) => ({ rows: [{ label: `This is a`, value: e2, active: true }, { label: `It holds`, chips: t2.map((e3) => ({ text: e3 })) }], note: n2 });
      Ce = { id: `sets-and-maps`, title: `Sets & Maps`, createScene: (e2) => N(e2, { keys: ye, cells: 7 }), cards: [q, J(xe), Y(`What is stored`)], steps: [{ label: `A set`, kind: `Concept`, body: [`You rarely build a hash table yourself. You use the two things made from one. The first is a <strong>set</strong>: a collection of keys and nothing else.`, `A set answers one question, fast: “is this in here?”. It has no order and no positions.`], state: { table: L }, facts: Se(`set`, [`cat`, `dog`, `owl`]) }, { label: `Is it in?`, kind: `Set`, body: [`Has a dog been seen? Hash the key, look in its bucket: yes.`, `That is the lookup from the hash table lesson, and it is the whole of what a set is for.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) on average, where searching a list is O(n).` }, state: { table: L, tray: `qdog`, look: { path: [[6, 0]], found: true, note: `yes` } }, facts: Se(`set`, [`cat`, `dog`, `owl`]), lines: [3] }, { label: `No duplicates`, kind: `Set`, body: [`Add cat again. It hashes to the bucket where cat already is, so there is nothing to do.`, `A set holds each key once, however often it is added. Pour a list into a set and the repeats are gone.`], state: { table: L, tray: `qcat`, look: { path: [[4, 0]], found: true, note: `already here` } }, facts: Se(`set`, [`cat`, `dog`, `owl`], `Still three keys.`), lines: [3, 4] }, { label: `A map`, kind: `Concept`, body: [`The second is a <strong>map</strong> (also called a dictionary): the same table, with a <strong>value</strong> kept beside each key.`, `The key says which bucket. The value rides along with it. Here each animal carries how many times it has been seen.`], state: { table: L, values: be }, facts: Se(`map`, [`cat → 2`, `dog → 1`, `owl → 5`]) }, { label: `Update a value`, kind: `Map`, body: [`Another dog goes by. Find dog by its key, read its value, write back one more.`, `Only the value changed. The key is still in the same bucket, because its hash has not changed.`], state: { table: L, values: { ...be, dog: `2` }, tray: `qdog2`, look: { path: [[6, 0]], found: true, note: `dog: 1 → 2` } }, facts: Se(`map`, [`cat → 2`, `dog → 2`, `owl → 5`]), lines: [8] }, { label: `Count anything`, kind: `Pattern`, body: [`An ant, never seen before: it goes in with a count of 1. Those two cases, “seen it” and “new”, are the whole loop.`, `This is how words in a book are counted, how votes are tallied, how duplicates are found. One pass over the data, one quick step per item.`], note: { title: `Rule of thumb`, text: `Need “have I seen this?”: a set. Need “what goes with this?”: a map.` }, state: { table: { ...L, 1: [`ant`] }, values: { ...be, dog: `2`, ant: `1` } }, facts: Se(`map`, [`cat → 2`, `dog → 2`, `owl → 5`, `ant → 1`]), lines: [9] }] };
      we = { b1: 1, b4: 1, b6: 1 };
      Te = (...e2) => Array.from({ length: 8 }, (t2, n2) => e2.includes(n2) ? `b${n2}` : null);
      Ee = `
add(key):
    for each hash function h:
        bits[h(key)] ← 1

might_contain(key):
    for each hash function h:
        if bits[h(key)] = 0: return no     // certain
    return maybe                           // probably
`;
      De = (e2, t2, n2, r2) => ({ rows: [{ label: `Added`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `nothing`, tone: `quiet` }] }, { label: `Asked about`, value: t2 }, { label: `Answer`, value: n2, active: true }], note: r2 });
      Oe = { id: `bloom-filters`, title: `Bloom Filters`, createScene: (e2) => Kr(e2, { values: we, cells: 8, markers: [`h1`, `h2`] }), cards: [q, J(Ee), Y(`The filter`)], steps: [{ label: `A set that forgets the keys`, kind: `Concept`, body: [`A hash set answers “is this in here?” exactly, but it has to store every key. A <strong>Bloom filter</strong> answers the same question in a sliver of the memory, by storing no keys at all: only a row of bits.`, `The price is that it is sometimes wrong, in one direction only.`], state: { key: `f1`, row: Te() }, facts: De([], `–`, `–`) }, { label: `Adding sets a few bits`, kind: `Add`, body: [`To add cat, run it through two different hash functions. They give 1 and 4. Set those two bits to 1.`, `Nothing else about cat is kept.`], state: { key: `f2`, row: Te(1, 4), marks: { h1: 1, h2: 4 }, lit: [`b1`, `b4`], say: { over: 1, text: `add cat` } }, facts: De([`cat`], `–`, `–`), lines: [2, 3] }, { label: `Bits are shared`, kind: `Add`, body: [`Add dog: its two hashes are 4 and 6. Bit 4 was already set by cat. That is fine: a bit only records that <em>something</em> set it.`], state: { key: `f3`, row: Te(1, 4, 6), marks: { h1: 4, h2: 6 }, lit: [`b4`, `b6`], say: { over: 6, text: `add dog` } }, facts: De([`cat`, `dog`], `–`, `–`), lines: [2, 3] }, { label: `A zero means no`, kind: `Query`, body: [`Is bee in the set? Its hashes are 3 and 6. Bit 3 is 0. If bee had ever been added, that bit would be 1.`, `So bee is <strong>definitely not</strong> there. A Bloom filter never says no by mistake.`], state: { key: `f4`, row: Te(1, 4, 6), marks: { h1: 3, h2: 6 }, lit: [`b6`], say: { over: 3, text: `0: never added` } }, facts: De([`cat`, `dog`], `bee`, `no`), lines: [6, 7] }, { label: `All ones means maybe`, kind: `Query`, body: [`Is owl in the set? Its hashes are 1 and 6. Both bits are 1, so the filter says yes. But owl was never added: cat set bit 1 and dog set bit 6.`, `This is a <strong>false positive</strong>. A yes only ever means “maybe”.`], state: { key: `f5`, row: Te(1, 4, 6), marks: { h1: 1, h2: 6 }, found: [`b1`, `b6`], say: { over: 1, text: `both set: maybe` } }, facts: De([`cat`, `dog`], `owl`, `maybe`, `Wrong this time.`), lines: [8] }, { label: `A cheap first check`, kind: `Trade-off`, body: [`That one-sided error is very useful. Put the filter in front of something slow, such as a disk or a network call. A “no” skips the slow step entirely; a “maybe” goes on to the real check.`, `More bits and more hash functions make false positives rarer. Keys cannot be removed, since a bit may belong to several.`], note: { title: `Where you meet them`, text: `Databases checking whether a file could hold a key; browsers checking a URL against a list of unsafe sites.` }, state: { key: `f6`, row: Te(1, 4, 6) }, facts: De([`cat`, `dog`], `–`, `–`, `Three bits stand for two keys of any size.`) }] };
      ke = [``, `L`, `R`, `LL`, `LR`, `RL`, `RR`, `LLL`, `LLR`, `LRL`, `LRR`, `RLL`, `RLR`, `RRL`, `RRR`];
      Ae = Object.fromEntries(ke.map((e2, t2) => [String.fromCharCode(97 + t2), String.fromCharCode(65 + t2)]));
      je2 = (e2) => Object.fromEntries(ke.slice(0, e2).map((e3, t2) => [String.fromCharCode(97 + t2), e3]));
      Me = [192.5, 96.25];
      Ne2 = [220, 110, 68.75];
      Pe = `
node:
    value
    left       // another node, or nothing
    right      // another node, or nothing

tree:
    root       // the one node with no parent
`;
      Fe = (e2, t2, n2, r2) => ({ rows: [{ label: `Nodes`, value: e2 }, { label: `Leaves`, detail: `no children`, value: t2 }, { label: `Height`, detail: `longest way down`, value: n2 }], note: r2 });
      Ie = { id: `binary-trees`, title: `Binary Trees`, createScene: (e2) => Sn(e2, { labels: Ae, spread: Me, room: Ne2 }), cards: [q, J(Pe), Y(`This tree`)], steps: [{ label: `One node, two children`, kind: `Concept`, body: [`A linked-list node points at one other node. Give a node <strong>two</strong> pointers, <em>left</em> and <em>right</em>, and the list becomes a tree.`, `A is the <strong>root</strong>: the one node nothing points at. B and C are its <strong>children</strong>, and A is their <strong>parent</strong>.`], note: { title: `Picture it`, text: `A family tree drawn with the oldest ancestor at the top.` }, state: { tree: je2(3), say: { at: `a`, text: `the root` } }, facts: Fe(3, 2, 1), lines: [1, 2, 3, 4] }, { label: `It keeps branching`, kind: `Concept`, body: [`Each child can have two children of its own, and so on down.`, `A node with no children is a <strong>leaf</strong>. D, E, F and G are the leaves here: every way down from the root ends at one.`], state: { tree: je2(7), lit: [`d`, `e`, `f`, `g`], say: { at: `d`, text: `a leaf` } }, facts: Fe(7, 4, 2) }, { label: `Depth and height`, kind: `Measure`, body: [`A node’s <strong>depth</strong> is how many branches lie between it and the root. The root is at depth 0, its children at depth 1.`, `The tree’s <strong>height</strong> is the depth of its deepest leaf: here, 2. Most of what a tree costs to use depends on its height.`], state: { tree: je2(7), levels: true }, facts: Fe(7, 4, 2) }, { label: `Trees inside trees`, kind: `Concept`, body: [`Look only at B and everything below it. That is a tree too, with B as its root: a <strong>subtree</strong>.`, `Every node is the root of its own subtree. This is why so much tree code is recursive: do the job for a node, then for its left subtree, then its right.`], state: { tree: je2(7), lit: [`b`, `d`, `e`], dim: [`a`, `c`, `f`, `g`], say: { at: `b`, text: `a subtree` } }, facts: Fe(3, 2, 1, `Counting only the subtree under B.`) }, { label: `How much fits`, kind: `Growth`, body: [`Every level can hold twice as many nodes as the one above: 1, 2, 4, 8. One more level roughly doubles the whole tree.`, `So a full tree of height 3 holds 15 nodes, and one of height 20 holds over two million. A lot of data is only a few steps from the root.`], note: { title: `Remember`, icon: `bolt`, text: `n nodes can fit in a height of about log₂ n. That is where tree speed comes from.` }, state: { tree: je2(15), spread: Ne2, levels: true }, facts: Fe(15, 8, 3) }, { label: `Not always tidy`, kind: `Watch out`, body: [`Nothing says a binary tree must be full. “Binary” only promises <em>at most</em> two children.`, `This one has five nodes and is as tall as the fifteen-node tree was. Taken to the extreme, with one child everywhere, a tree is just a linked list.`], state: { tree: { a: ``, b: `L`, c: `R`, g: `RR`, o: `RRR` }, spread: Ne2, levels: true }, facts: Fe(5, 2, 3, `Same height, a third of the nodes.`) }] };
      Le = { a: ``, b: `L`, c: `R`, d: `LL`, e: `LR`, f: `RL`, g: `RR` };
      Re2 = { a: `A`, b: `B`, c: `C`, d: `D`, e: `E`, f: `F`, g: `G` };
      ze2 = `
walk(node):
    if node is nothing: return
    visit node             // here: pre-order
    walk(node.left)
    visit node             // here: in-order
    walk(node.right)
    visit node             // here: post-order

level_order(root):
    put root in a queue
    while the queue is not empty:
        take a node from the front, visit it
        put its children at the back
`;
      Be = [[`Pre-order`, `A B D E C F G`], [`In-order`, `D B E A F C G`], [`Post-order`, `D E B F G C A`], [`Level-order`, `A B C D E F G`]];
      Ve = (e2, t2) => ({ rows: Be.map(([t3, n2], r2) => ({ label: t3, value: r2 <= e2 ? n2 : `–`, active: r2 === e2 })), note: t2 });
      He = { id: `tree-traversals`, title: `Tree Traversals`, createScene: (e2) => Sn(e2, { labels: Re2, spread: [192.5, 96.25] }), cards: [q, J(ze2), Y(`Orders of visiting`)], steps: [{ label: `Visit every node`, kind: `Problem`, body: [`A list has one obvious order to read it in. A tree does not: at every node there are two ways to go.`, `A <strong>traversal</strong> is a rule for visiting every node exactly once. There are four standard ones, and they differ only in <em>when</em> each node gets its turn.`], state: { tree: Le }, facts: Ve(-1, `Seven nodes, many possible orders.`) }, { label: `Pre-order`, kind: `Depth first`, body: [`Walk the tree depth first: down the left as far as possible, back up, then down the right.`, `<strong>Pre-order</strong> counts a node the moment the walk first reaches it, before either subtree. Parents always come before their children.`], note: { title: `Good for`, text: `Copying a tree, or writing it out: you meet each parent before you need to attach its children.` }, state: { tree: Le, tour: `pre` }, facts: Ve(0), lines: [3, 4, 6] }, { label: `In-order`, kind: `Depth first`, body: [`The walk is exactly the same. Watch the cursor: it takes the same path round the tree.`, `<strong>In-order</strong> counts a node on the way back up from its left subtree, before going down the right: left, node, right.`], note: { title: `Good for`, text: `A binary search tree: in-order visits its values from smallest to largest.` }, state: { tree: Le, tour: `in` }, facts: Ve(1), lines: [4, 5, 6] }, { label: `Post-order`, kind: `Depth first`, body: [`Same walk a third time. <strong>Post-order</strong> counts a node only when the walk is leaving it for good, after both subtrees are done.`, `Children always come before their parent, and the root comes last.`], note: { title: `Good for`, text: `Deleting a tree, or adding up sizes: a node is handled once everything under it is finished.` }, state: { tree: Le, tour: `post` }, facts: Ve(2), lines: [4, 6, 7] }, { label: `Level-order`, kind: `Breadth first`, body: [`The fourth order does not follow the branches at all. It reads the tree like a page: top level first, each level left to right.`, `It needs a <strong>queue</strong> to remember whose children are next, where the depth-first walks use the call stack.`], note: { title: `Good for`, text: `Finding the nearest thing to the root: it reaches closer nodes before farther ones.` }, state: { tree: Le, tour: `level` }, facts: Ve(3), lines: [9, 10, 11, 12, 13] }] };
      Ue = { a: ``, b: `L`, c: `R`, d: `LL`, e: `LR`, f: `RL`, g: `RR` };
      We = { a: `A`, b: `B`, c: `C`, d: `D`, e: `E`, f: `F`, g: `G` };
      Ge2 = `
lca(node, p, q):
    if node is nothing, or is p, or is q:
        return node
    left ← lca(node.left, p, q)
    right ← lca(node.right, p, q)
    if both found something:
        return node            // p and q are on different sides
    return whichever one did
`;
      Ke2 = (e2, t2, n2) => ({ rows: [{ label: `The two nodes`, value: e2 }, { label: `Lowest common ancestor`, value: t2, active: true }], note: n2 });
      qe = { id: `lowest-common-ancestor`, title: `Lowest Common Ancestor`, createScene: (e2) => Sn(e2, { labels: We, spread: [192.5, 96.25] }), cards: [q, J(Ge2), Y(`The question`)], steps: [{ label: `Where two paths join`, kind: `Problem`, body: [`In a family tree, who is the closest ancestor two people share? In a folder tree, what is the smallest folder that contains two files?`, `Both are the same question: the <strong>lowest common ancestor</strong> of two nodes.`], state: { tree: Ue }, facts: Ke2(`–`, `–`) }, { label: `Ancestors`, kind: `Concept`, body: [`A node’s ancestors are everything on the way from it up to the root. For D that is B, then A.`, `Every node counts as an ancestor of itself.`], state: { tree: Ue, lit: [`d`, `b`, `a`], dim: [`c`, `e`, `f`, `g`], say: { at: `d`, text: `D, B, A` } }, facts: Ke2(`–`, `–`, `D’s ancestors: D, B, A.`) }, { label: `The first one they share`, kind: `Answer`, body: [`Take D and G. D’s ancestors are D, B, A. G’s are G, C, A. Going up from each, the first node on both lists is A.`, `D is in A’s left subtree and G in its right. That is the test: the lowest common ancestor is where the two nodes fall on <em>different sides</em>.`], state: { tree: Ue, lit: [`d`, `b`, `g`, `c`], found: [`a`], dim: [`e`, `f`], say: { at: `a`, text: `they split here` } }, facts: Ke2(`D and G`, `A`), lines: [6, 7] }, { label: `Lower down`, kind: `Answer`, body: [`Now D and E. Both are under B, one on each side of it. So B is their lowest common ancestor. A is also a common ancestor, but it is not the lowest.`], state: { tree: Ue, lit: [`d`, `e`], found: [`b`], dim: [`a`, `c`, `f`, `g`], say: { at: `b`, text: `they split here` } }, facts: Ke2(`D and E`, `B`), lines: [4, 5, 6, 7] }, { label: `One above the other`, kind: `Edge case`, body: [`What about B and E? E is underneath B, so B is an ancestor of both, itself included. The answer is B.`, `The search stops as soon as it reaches either node: whatever is below it cannot change the answer.`], state: { tree: Ue, lit: [`e`], found: [`b`], dim: [`a`, `c`, `d`, `f`, `g`], say: { at: `b`, text: `its own ancestor` } }, facts: Ke2(`B and E`, `B`), lines: [2, 3] }, { label: `One walk of the tree`, kind: `Result`, body: [`A single depth-first walk answers it: each node reports upward whether one of the two was found beneath it, and the first node to hear from both sides is the answer.`, `In a binary search tree it is easier still: walk down from the root until the two values fall on opposite sides.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) in any tree, O(height) in a search tree.` }, state: { tree: Ue, found: [`a`], lit: [`d`, `g`] }, facts: Ke2(`D and G`, `A`) }] };
      Je = [220, 110, 68.75];
      Ye = { n50: `50`, n30: `30`, n70: `70`, n20: `20`, n40: `40`, n60: `60`, n80: `80`, n45: `45`, k10: `10`, k20: `20`, k30: `30`, k40: `40` };
      Xe = { n50: ``, n30: `L`, n70: `R`, n20: `LL`, n40: `LR`, n60: `RL`, n80: `RR` };
      Ze = { ...Xe, n45: `LRR` };
      Qe = `
search(node, x):
    if node is nothing: return not found
    if x = node.value: return node
    if x < node.value: return search(node.left, x)
    return search(node.right, x)

insert(node, x):
    if node is nothing: return a new node holding x
    if x < node.value: node.left ← insert(node.left, x)
    else: node.right ← insert(node.right, x)
    return node
`;
      $e2 = (e2, t2, n2) => ({ rows: [{ label: `Nodes in the tree`, value: t2 }, { label: `Nodes looked at`, value: e2, active: e2 !== `–` }], note: n2 });
      et = { id: `binary-search-trees`, title: `Binary Search Trees`, createScene: (e2) => Sn(e2, { labels: Ye, spread: Je }), cards: [q, J(Qe), Y(`Work done`)], steps: [{ label: `Smaller left, bigger right`, kind: `Concept`, body: [`A <strong>binary search tree</strong> is a binary tree with one rule. At every node, everything in its left subtree is smaller and everything in its right subtree is bigger.`, `Check it: left of 50 are 20, 30, 40. Right of it are 60, 70, 80. The same holds at 30 and at 70.`], note: { title: `Notice`, text: `The rule covers whole subtrees, not just the two children.` }, state: { tree: Xe }, facts: $e2(`–`, 7) }, { label: `Search`, kind: `Operation`, body: [`To find 60, start at the root and compare. 60 is bigger than 50, so it can only be on the right: the entire left half is ruled out at once.`, `60 is smaller than 70, so go left. There it is. Three nodes looked at, out of seven.`], note: { title: `Cost`, icon: `bolt`, text: `One comparison per level: O(height). In a well-shaped tree that is O(log n).` }, state: { tree: Xe, walk: [`n50`, `n70`, `n60`], notes: [`60 > 50: go right`, `60 < 70: go left`, `found 60`], found: [`n60`] }, facts: $e2(3, 7, `It is binary search, with the halving built into the shape.`), lines: [3, 4, 5] }, { label: `A miss`, kind: `Operation`, body: [`Look for 45. Left at 50, right at 30, right at 40, and there is no node there.`, `That empty place is the only one 45 could have been in, so it is not in the tree. No need to look anywhere else.`], state: { tree: Xe, walk: [`n50`, `n30`, `n40`], notes: [`45 < 50: go left`, `45 > 30: go right`, `45 > 40: go right`, `nothing here`], ghost: `LRR` }, facts: $e2(3, 7), lines: [2, 4, 5] }, { label: `Insert`, kind: `Operation`, body: [`Inserting is searching, then filling the gap. The search for 45 ended at an empty place below 40: that is exactly where 45 belongs.`, `A new node always goes in as a leaf. Nothing else has to move.`], state: { tree: Ze, walk: [`n50`, `n30`, `n40`], notes: [`45 < 50`, `45 > 30`, `45 > 40`], say: null, lit: [`n45`] }, facts: $e2(3, 8), lines: [8, 9, 10] }, { label: `In order means sorted`, kind: `Property`, body: [`Walk the tree in-order: left subtree, node, right subtree. Because smaller is always left, the values come out from smallest to largest.`, `So a binary search tree is a sorted collection that is also quick to search and to add to.`], state: { tree: Ze, tour: `in` }, facts: $e2(`–`, 8, `20 30 40 45 50 60 70 80`) }, { label: `It depends on the shape`, kind: `Watch out`, body: [`Now build a tree by inserting 10, 20, 30, 40 in that order. Each is bigger than everything before it, so each goes to the right of the last.`, `It obeys the rule, and it is useless: a linked list with extra pointers. Searching it is O(n).`], note: { title: `Next`, text: `Keeping a tree short however the values arrive is what balanced trees are for.` }, state: { tree: { k10: ``, k20: `R`, k30: `RR`, k40: `RRR` }, levels: true }, facts: $e2(4, 4, `Finding 40 looks at every node.`) }] };
      tt = [220, 110, 68.75];
      nt = Object.fromEntries([20, 30, 40, 50, 60, 65, 70, 80].map((e2) => [`n${e2}`, String(e2)]));
      rt = { n50: ``, n30: `L`, n70: `R`, n20: `LL`, n40: `LR`, n60: `RL`, n80: `RR`, n65: `RLR` };
      it = { n50: ``, n30: `L`, n70: `R`, n40: `LR`, n60: `RL`, n80: `RR`, n65: `RLR` };
      at = { n50: ``, n30: `L`, n70: `R`, n40: `LR`, n65: `RL`, n80: `RR` };
      ot = { n65: ``, n30: `L`, n70: `R`, n40: `LR`, n80: `RR` };
      st = `
delete(node):
    if it has no children:
        unhook it
    else if it has one child:
        put that child in its place
    else:
        next ← the smallest node in its right subtree
        copy next's value into the node
        delete next              // which has at most one child
`;
      ct = (e2, t2, n2) => ({ rows: [{ label: `Nodes`, value: e2 }, { label: `This case`, value: t2, active: true }], note: n2 });
      lt = { id: `bst-deletion`, title: `BST Deletion`, createScene: (e2) => Sn(e2, { labels: nt, spread: tt }), cards: [q, J(st), Y(`Removing a node`)], steps: [{ label: `Three cases`, kind: `Problem`, body: [`Taking a value out of a binary search tree is harder than putting one in, because the hole has to be filled without breaking the order.`, `What to do depends on how many children the node has: none, one or two.`], state: { tree: rt }, facts: ct(8, `–`) }, { label: `No children`, kind: `Case one`, body: [`20 is a leaf. Nothing hangs below it, so nothing can be disturbed: unhook it from its parent and it is gone.`], state: { tree: it, say: { at: `n30`, text: `20 unhooked` } }, facts: ct(7, `a leaf`), lines: [2, 3] }, { label: `One child`, kind: `Case two`, body: [`60 has a single child, 65. Everything under 60 already belongs on that side of 70, so the child can simply move up into its place.`], state: { tree: at, lit: [`n65`], say: { at: `n65`, text: `takes 60’s place` } }, facts: ct(6, `one child`), lines: [4, 5] }, { label: `Two children: find a stand-in`, kind: `Case three`, body: [`Now delete 50, the root. It has two subtrees and only one place for them to hang.`, `So the node is kept and its <em>value</em> replaced, with the next value up in order: go right once, then left as far as possible. That is 65. It is bigger than everything on the left and smaller than everything else on the right.`], state: { tree: at, lit: [`n50`], walk: [`n70`, `n65`], notes: [`right once`, `then left to the end`], found: [`n65`] }, facts: ct(6, `two children`), lines: [7] }, { label: `Swap it in`, kind: `Case three`, body: [`65 takes the root’s place. The stand-in was itself easy to remove: being the leftmost of its subtree, it had no left child, so it was one of the first two cases.`], state: { tree: ot, found: [`n65`] }, facts: ct(5, `two children`), lines: [8, 9] }, { label: `Still in order`, kind: `Result`, body: [`Walk what is left in order: 30, 40, 65, 70, 80. Still sorted, so it is still a search tree.`, `Each case walked at most one path down the tree.`], note: { title: `Cost`, icon: `bolt`, text: `O(height), like search and insert.` }, state: { tree: ot, tour: `in` }, facts: ct(5, `–`, `Three removed, order intact.`) }] };
      ut = [220, 110, 68.75];
      dt = { n10: `10`, n20: `20`, n30: `30`, n40: `40`, n50: `50`, n60: `60` };
      ft = `
insert(x):
    insert x as in any search tree
    on the way back up, at each node:
        if one side is two taller than the other:
            rotate the node towards the short side

rotate_left(node):
    child ← node.right
    node.right ← child.left      // the middle subtree changes sides
    child.left ← node
    return child                 // it takes the node's place
`;
      pt = (e2, t2, n2, r2) => ({ rows: [{ label: `Nodes`, value: e2 }, { label: `Height`, value: t2, active: true }, { label: `Shortest possible`, value: n2 }], note: r2 });
      mt = { id: `balanced-trees`, title: `Balanced Trees`, createScene: (e2) => Sn(e2, { labels: dt, spread: ut }), cards: [q, J(ft), Y(`How tall`)], steps: [{ label: `A lopsided tree`, kind: `Problem`, body: [`Insert 10, 20, 30 into a search tree and it comes out as a chain. It is as tall as it could possibly be.`, `Everything a search tree does costs its height, so this is the shape to avoid. A <strong>balanced</strong> tree fixes its own shape as it grows.`], state: { tree: { n10: ``, n20: `R`, n30: `RR` }, marks: { n10: `+2` }, say: { at: `n10`, text: `right side is 2 taller` } }, facts: pt(3, 2, 1) }, { label: `A rotation`, kind: `Repair`, body: [`The fix is a <strong>rotation</strong>. 20 moves up to become the root, and 10 comes down to be its left child.`, `The order is untouched: 10 is still left of 20, and 30 is still right of it. It is the same search tree, one level shorter.`], note: { title: `Cost`, icon: `bolt`, text: `A rotation rewrites a few pointers. It is O(1), whatever the size of the tree.` }, state: { tree: { n20: ``, n10: `L`, n30: `R` }, found: [`n20`] }, facts: pt(3, 1, 1), lines: [7, 8, 9, 10, 11] }, { label: `Insert, then check`, kind: `Insert`, body: [`Carry on: insert 40, then 50. Each goes in at the bottom right, as usual.`, `After 50, look at 30. Its right side is two levels tall and its left side is empty: out of balance.`], state: { tree: { n20: ``, n10: `L`, n30: `R`, n40: `RR`, n50: `RRR` }, marks: { n30: `+2` }, say: { at: `n30`, text: `right side is 2 taller` } }, facts: pt(5, 3, 2), lines: [1, 2, 3, 4] }, { label: `Repair where it broke`, kind: `Repair`, body: [`Rotate at 30, the lowest node that is out of balance. 40 moves up into its place, with 30 and 50 either side.`, `Only that corner of the tree changed. Everything above it is as it was.`], state: { tree: { n20: ``, n10: `L`, n40: `R`, n30: `RL`, n50: `RR` }, found: [`n40`] }, facts: pt(5, 2, 2), lines: [4, 5] }, { label: `A subtree changes sides`, kind: `Repair`, body: [`Insert 60, and now the root itself is lopsided: one level on its left, three on its right. Rotate at 20.`, `40 becomes the root. It already had a left child, 30, and that place is now needed for 20. So 30 moves across to hang under 20, which is where a value between 20 and 40 belongs.`], state: { tree: { n40: ``, n20: `L`, n50: `R`, n10: `LL`, n30: `LR`, n60: `RR` }, found: [`n40`], lit: [`n30`] }, facts: pt(6, 2, 2), lines: [8, 9, 10] }, { label: `Short, whatever arrives`, kind: `Result`, body: [`Six values went in already sorted, the worst case for a plain search tree, and the result is as short as a tree of six can be.`, `With the repair built into insert and delete, the height stays near log₂ n. A million values: about 20 levels.`], note: { title: `In real life`, text: `AVL trees and red-black trees work this way. They are behind most sorted maps and sets.` }, state: { tree: { n40: ``, n20: `L`, n50: `R`, n10: `LL`, n30: `LR`, n60: `RR` }, levels: true }, facts: pt(6, 2, 2, `Unrepaired, this would be a chain of height 5.`) }] };
      ht = [220, 110, 68.75];
      gt = { root: `·`, c: `C`, a: `A`, t: `T`, r: `R`, d: `D`, o: `O`, g: `G` };
      _t = { root: ``, c: `L`, a: `LL`, t: `LLL` };
      vt = { ..._t, r: `LLR` };
      yt = { ...vt, d: `R`, o: `RR`, g: `RRR` };
      bt = `
insert(word):
    node ← root
    for each letter in word:
        if node has no child for it: add one
        node ← that child
    mark node as the end of a word

contains(word):
    node ← root
    for each letter in word:
        if node has no child for it: return no
        node ← that child
    return whether node is marked
`;
      xt = (e2, t2, n2) => ({ rows: [{ label: `Words stored`, chips: e2.map((e3) => ({ text: e3 })) }, { label: `Letters stored`, value: t2, detail: `of ${e2.join(``).length} written out` }], note: n2 });
      St = { id: `tries`, title: `Tries`, createScene: (e2) => Sn(e2, { labels: gt, spread: ht }), cards: [q, J(bt), Y(`What is stored`)], steps: [{ label: `One letter per node`, kind: `Concept`, body: [`A <strong>trie</strong> (say “try”) stores words by spelling them out down a tree, one letter per node. A word is a path from the root.`, `Here is CAT. The last letter is marked: that mark says “a word ends here”.`], note: { title: `Picture it`, text: `The way a dictionary’s page headers narrow down: C, then CA, then CAT.` }, state: { tree: _t, ends: [`t`] }, facts: xt([`cat`], 3), lines: [2, 3, 4, 5, 6] }, { label: `Shared beginnings`, kind: `Insert`, body: [`Add CAR. Walk down from the root: C is already there, and so is A. Only R is new.`, `Words that start the same way share their first nodes. The beginning is stored once, however many words use it.`], state: { tree: vt, ends: [`t`, `r`], walk: [`root`, `c`, `a`], notes: [``, `C: already here`, `A: already here`], lit: [`r`] }, facts: xt([`cat`, `car`], 4), lines: [3, 4, 5] }, { label: `A word inside a word`, kind: `Insert`, body: [`Add DO and DOG. Nothing starts with D yet, so a new branch grows from the root.`, `Both O and G are marked. DO ends at O even though the path carries on: the mark, not the end of the branch, is what makes it a word.`], state: { tree: yt, ends: [`t`, `r`, `o`, `g`] }, facts: xt([`cat`, `car`, `do`, `dog`], 7), lines: [4, 6] }, { label: `Look a word up`, kind: `Search`, body: [`Is DOG in there? Follow D, O, G from the root. The path exists and ends on a marked node: yes.`, `Three letters, three steps. It makes no difference whether the trie holds four words or four million.`], note: { title: `Cost`, icon: `bolt`, text: `O(length of the word). The number of words stored does not come into it.` }, state: { tree: yt, ends: [`t`, `r`, `o`, `g`], walk: [`root`, `d`, `o`, `g`], notes: [``, `D`, `O`, `G: a word ends here`], found: [`g`] }, facts: xt([`cat`, `car`, `do`, `dog`], 7), lines: [9, 10, 11, 12, 13] }, { label: `A path is not a word`, kind: `Search`, body: [`Is CA in there? C, then A: the path exists. But A is not marked, so no word ends there.`, `CA is not a word in this trie. It is a <strong>prefix</strong>: the start of words that are.`], state: { tree: yt, ends: [`t`, `r`, `o`, `g`], walk: [`root`, `c`, `a`], notes: [``, `C`, `A: no word ends here`] }, facts: xt([`cat`, `car`, `do`, `dog`], 7), lines: [13] }, { label: `Everything that starts with…`, kind: `Result`, body: [`And that is what a trie is best at. Walk to the end of a prefix, and every word that starts with it is in the subtree below: CAT and CAR.`, `A hash table can tell you whether CAT is stored. It cannot tell you what begins with CA without checking every key.`], note: { title: `Where you meet them`, text: `Autocomplete, spell checkers, the routing tables that send packets across the internet.` }, state: { tree: yt, ends: [`t`, `r`, `o`, `g`], lit: [`c`, `a`], found: [`t`, `r`], dim: [`d`, `o`, `g`], say: { at: `a`, text: `starts with CA` } }, facts: xt([`cat`, `car`], 7, `The two words under C, A.`) }] };
      Ct = { top: `12`, left: `7`, right: `5`, v0: `2`, v1: `5`, v2: `1`, v3: `4`, v1b: `6`, leftb: `8`, topb: `13` };
      wt = { v0: `LL`, v1: `LR`, v2: `RL`, v3: `RR` };
      Tt = { top: ``, left: `L`, right: `R`, ...wt };
      Et2 = `
build(node, range):
    if range is one cell: node ← that value
    else: node ← build(left half) + build(right half)

query(node, range):
    if the node's range is inside range: return node
    if it is outside: return 0
    return query(left child) + query(right child)

update(cell, value):
    change that leaf
    recompute every node on the way up to the root
`;
      Dt2 = (e2, t2, n2) => ({ rows: [{ label: `The array`, chips: e2.map((e3) => ({ text: e3 })) }, { label: `Nodes touched`, value: t2, active: true }], note: n2 });
      Ot2 = { id: `segment-trees`, title: `Segment Trees`, createScene: (e2) => Sn(e2, { labels: Ct, spread: [192.5, 96.25] }), cards: [q, J(Et2), Y(`Work done`)], steps: [{ label: `Range sums that keep changing`, kind: `Problem`, body: [`Prefix sums answer “what do cells i to j add up to?” instantly. But change one value and every total after it is wrong: an update costs O(n).`, `When the data keeps changing, something else is needed. Start with the array itself: 2, 5, 1, 4.`], state: { tree: wt }, facts: Dt2([2, 5, 1, 4], `–`) }, { label: `Sums of pairs, then pairs of pairs`, kind: `Build`, body: [`Above each pair of cells put their sum: 7 and 5. Above those, their sum: 12.`, `Every node holds the total of the stretch of the array beneath it. This is a <strong>segment tree</strong>.`], state: { tree: Tt }, facts: Dt2([2, 5, 1, 4], 7, `Built once, in O(n).`), lines: [1, 2, 3] }, { label: `A query takes whole nodes`, kind: `Query`, body: [`What do cells 0 to 2 add up to? Cells 0 and 1 are covered exactly by the node 7, so take it whole. Cell 2 is the leaf 1.`, `7 + 1 = 8, from two nodes instead of three cells. On a big array a query never needs more than about two nodes per level.`], state: { tree: Tt, found: [`left`, `v2`], dim: [`v0`, `v1`, `right`, `v3`], say: { at: `left`, text: `7 + 1 = 8` } }, facts: Dt2([2, 5, 1, 4], 2), lines: [5, 6, 7, 8] }, { label: `An update starts at a leaf`, kind: `Update`, body: [`Change cell 1 from 5 to 6. Only one leaf holds that value.`], state: { tree: { ...Tt, v1: void 0, v1b: `LR` }, lit: [`v1b`], say: { at: `v1b`, text: `was 5` } }, facts: Dt2([2, 6, 1, 4], 1), lines: [10, 11] }, { label: `Then fixes the path above it`, kind: `Update`, body: [`The nodes that include cell 1 are the ones on the way up to the root: 7 becomes 8, and 12 becomes 13.`, `Nothing else in the tree covers that cell, so nothing else changes.`], state: { tree: { top: void 0, left: void 0, topb: ``, leftb: `L`, right: `R`, v0: `LL`, v1b: `LR`, v2: `RL`, v3: `RR` }, lit: [`v1b`, `leftb`, `topb`] }, facts: Dt2([2, 6, 1, 4], 3), lines: [12] }, { label: `Quick both ways`, kind: `Result`, body: [`A query and an update each touch a handful of nodes per level, and there are about log n levels.`, `Swap the + for “smaller of” or “bigger of” and the same tree answers range minimum or range maximum.`], note: { title: `Cost`, icon: `bolt`, text: `O(log n) to query and to update. Prefix sums are O(1) and O(n).` }, state: { tree: { topb: ``, leftb: `L`, right: `R`, v0: `LL`, v1b: `LR`, v2: `RL`, v3: `RR` }, found: [`topb`] }, facts: Dt2([2, 6, 1, 4], `–`) }] };
      kt = [192.5, 96.25];
      At2 = [``, `L`, `R`, `LL`, `LR`, `RL`, `RR`];
      jt2 = Object.fromEntries([3, 4, 5, 7, 8, 9, 12].map((e2) => [`n${e2}`, String(e2)]));
      Mt2 = (...e2) => Object.fromEntries(e2.map((e3, t2) => [`n${e3}`, At2[t2]]));
      Nt2 = `
insert(x):
    put x in the next free place
    while x is smaller than its parent:
        swap them                // sift up

take_smallest():
    keep the root to hand back
    move the last item to the root
    while it is bigger than a child:
        swap it with its smaller child   // sift down
    return what was kept
`;
      Pt2 = (e2, t2) => ({ rows: [{ label: `As an array`, chips: e2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })) }, { label: `Smallest`, value: e2[0], active: true }, { label: `Items`, value: e2.length }], note: t2 });
      Ft = { id: `binary-heaps`, title: `Binary Heaps`, createScene: (e2) => Sn(e2, { labels: jt2, spread: kt }), cards: [q, J(Nt2), Y(`The heap`)], steps: [{ label: `Smallest on top`, kind: `Concept`, body: [`A <strong>heap</strong> is a binary tree with one rule: every node is smaller than its children. So the smallest value of all is always at the root.`, `That is the only promise. 9 is on the left and 8 on the right; a heap is not sorted, and it is not a search tree. It is just enough order to find the minimum instantly.`], note: { title: `Two kinds`, text: `This is a min-heap. Turn the rule round, parents bigger than children, and it is a max-heap.` }, state: { tree: Mt2(3, 5, 8, 9, 7, 12), found: [`n3`], say: { at: `n3`, text: `the smallest` } }, facts: Pt2([3, 5, 8, 9, 7, 12]) }, { label: `Really an array`, kind: `Storage`, body: [`A heap is always filled level by level, left to right, with no gaps. Number the nodes in that order and the tree fits in a plain array: no pointers at all.`, `The node at index i has its children at 2i + 1 and 2i + 2, and its parent at (i − 1) ÷ 2, rounded down. Index 1 holds 5; its children are at 3 and 4: 9 and 7.`], state: { tree: Mt2(3, 5, 8, 9, 7, 12), marks: { n3: `0`, n5: `1`, n8: `2`, n9: `3`, n7: `4`, n12: `5` } }, facts: Pt2([3, 5, 8, 9, 7, 12], `Read the tree level by level.`) }, { label: `Insert at the end`, kind: `Insert`, body: [`To add 4, put it in the next free place: the end of the array, the next gap in the bottom row.`, `The shape is right, but the rule is broken. 4 is smaller than its parent, 8.`], state: { tree: Mt2(3, 5, 8, 9, 7, 12, 4), lit: [`n4`, `n8`], say: { at: `n4`, text: `4 < 8: out of order` } }, facts: Pt2([3, 5, 8, 9, 7, 12, 4]), lines: [1, 2] }, { label: `Sift up`, kind: `Insert`, body: [`Swap 4 with its parent. Now compare again, one level up: 4 is bigger than 3, so it stops there.`, `A new item only ever climbs its own path towards the root. The rest of the heap is never touched.`], note: { title: `Cost`, icon: `bolt`, text: `At most one swap per level: O(log n).` }, state: { tree: Mt2(3, 5, 4, 9, 7, 12, 8), lit: [`n4`], say: { at: `n4`, text: `4 > 3: stop` } }, facts: Pt2([3, 5, 4, 9, 7, 12, 8]), lines: [3, 4] }, { label: `Take the smallest`, kind: `Remove`, body: [`The smallest is the root, so taking it is easy. But that leaves a hole at the top.`, `Fill it with the last item, 8. That keeps the shape complete, and breaks the rule again: 8 is bigger than both its children.`], state: { tree: Mt2(8, 5, 4, 9, 7, 12), lit: [`n8`, `n5`, `n4`], say: { at: `n8`, text: `too big for the top` } }, facts: Pt2([8, 5, 4, 9, 7, 12], `Handed back: 3.`), lines: [7, 8] }, { label: `Sift down`, kind: `Remove`, body: [`Swap 8 with its <em>smaller</em> child, 4, so that the new parent is smaller than both. Then look again: 8 is smaller than 12, so it stops.`, `The next smallest value is now on top, ready to be taken.`], note: { title: `Cost`, icon: `bolt`, text: `O(log n) to insert or remove, O(1) to look at the smallest.` }, state: { tree: Mt2(4, 5, 8, 9, 7, 12), found: [`n4`], lit: [`n8`], say: { at: `n8`, text: `8 < 12: stop` } }, facts: Pt2([4, 5, 8, 9, 7, 12]), lines: [9, 10] }] };
      It2 = [``, `L`, `R`, `LL`, `LR`, `RL`];
      Lt = Object.fromEntries([3, 4, 5, 7, 8, 9].map((e2) => [`n${e2}`, String(e2)]));
      Rt = (...e2) => Object.fromEntries(e2.map((e3, t2) => [`n${e3}`, It2[t2]]));
      zt2 = `
build_heap(a):
    for i from the last parent back to the root:
        sift a[i] down

sift_down(i):
    while a[i] is bigger than a child:
        swap it with its smaller child
`;
      Bt = (e2, t2, n2) => ({ rows: [{ label: `The array`, chips: e2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })), active: true }, { label: `Swaps so far`, value: t2 }], note: n2 });
      Vt = { id: `building-a-heap`, title: `Building a Heap`, createScene: (e2) => Sn(e2, { labels: Lt, spread: [192.5, 96.25], headroom: 112 }), cards: [q, J(zt2), Y(`The array`)], steps: [{ label: `Any array is a tree`, kind: `Problem`, body: [`Read level by level, any array is a complete binary tree. This one, 9 7 8 3 5 4, is just not a heap yet: parents are bigger than their children all over the place.`, `It could be fixed by inserting the items one at a time, at O(n log n). There is a faster way.`], state: { tree: Rt(9, 7, 8, 3, 5, 4) }, facts: Bt([9, 7, 8, 3, 5, 4], 0) }, { label: `Start at the last parent`, kind: `Step`, body: [`The leaves need no work: a node with no children cannot break the rule. So begin with the last node that <em>has</em> a child, 8, and sift it down.`, `8 is bigger than its child 4. Swap them.`], state: { tree: Rt(9, 7, 4, 3, 5, 8), lit: [`n4`, `n8`], say: { at: `n4`, text: `8 > 4: swapped` } }, facts: Bt([9, 7, 4, 3, 5, 8], 1), lines: [2, 3] }, { label: `Work backwards`, kind: `Step`, body: [`The parent before that is 7. Its children are 3 and 5; swap with the smaller, 3.`, `Each small subtree is made into a heap before the node above it is looked at.`], state: { tree: Rt(9, 3, 4, 7, 5, 8), lit: [`n3`, `n7`], say: { at: `n3`, text: `7 > 3: swapped` } }, facts: Bt([9, 3, 4, 7, 5, 8], 2), lines: [6, 7] }, { label: `The root sinks`, kind: `Step`, body: [`Last, the root. 9 is bigger than both children, 3 and 4. It swaps with the smaller, 3.`, `Both subtrees were already heaps, so this is an ordinary sift-down.`], state: { tree: Rt(3, 9, 4, 7, 5, 8), lit: [`n9`], found: [`n3`], say: { at: `n9`, text: `still too big` } }, facts: Bt([3, 9, 4, 7, 5, 8], 3), lines: [6, 7] }, { label: `As far as it needs to`, kind: `Step`, body: [`9 is still bigger than its new children, 7 and 5. Swap with 5, and it reaches the bottom.`, `Every parent is now smaller than its children. It is a heap.`], state: { tree: Rt(3, 5, 4, 7, 9, 8), found: [`n3`], lit: [`n9`] }, facts: Bt([3, 5, 4, 7, 9, 8], 4), lines: [6, 7] }, { label: `Cheaper than it looks`, kind: `Result`, body: [`Four swaps for six items. The reason it is fast: half the nodes are leaves and do nothing, a quarter can sink at most one level, an eighth at most two.`, `Only the root can travel the whole height. Added up, the work is proportional to n, not n log n.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) to build a heap from an array. Heap sort begins with exactly this.` }, state: { tree: Rt(3, 5, 4, 7, 9, 8), found: [`n3`] }, facts: Bt([3, 5, 4, 7, 9, 8], 4) }] };
      Ht = [192.5, 96.25];
      Ut = { n1: `1`, n3: `3`, n4: `4`, n5: `5`, n6: `6` };
      Wt = `
push(item, priority):
    insert it into the heap

pop():
    take the smallest from the heap
    return it

peek():
    return the root, leaving it there
`;
      Gt = [[`Unsorted list`, `O(1)`, `O(n)`], [`Sorted list`, `O(n)`, `O(1)`], [`Heap`, `O(log n)`, `O(log n)`]];
      Kt = (e2, t2, n2 = null) => ({ rows: [{ label: `Waiting`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `nobody`, tone: `quiet` }] }, { label: `Served`, chips: t2.length ? t2.map((e3) => ({ text: e3, tone: `best` })) : [{ text: `nobody yet`, tone: `quiet` }] }, ...n2 === null ? [] : Gt.map(([e3, t3, n3], r2) => ({ label: e3, active: r2 === 2, chips: [{ text: `push ${t3}`, tone: r2 === 2 ? `best` : `quiet` }, { text: `pop ${n3}`, tone: r2 === 2 ? `best` : `quiet` }] }))], note: n2 ?? `Waiting is listed in the order they arrived.` });
      qt = { id: `priority-queues`, title: `Priority Queues`, createScene: (e2) => Sn(e2, { labels: Ut, spread: Ht }), cards: [q, J(Wt), Y(`Who goes next`)], steps: [{ label: `Most urgent first`, kind: `Concept`, body: [`An ordinary queue serves whoever has waited longest. A hospital does not work like that: the most urgent case is seen first, whenever it arrived.`, `A <strong>priority queue</strong> does the same. Every item has a priority, and the one that comes out is always the most urgent: here, the smallest number.`], note: { title: `How it is built`, text: `A priority queue says what it does. A heap is the usual way of doing it.` }, state: { tree: { n3: ``, n5: `L`, n4: `R` }, found: [`n3`], say: { at: `n3`, text: `next to be served` } }, facts: Kt([5, 3, 4], []) }, { label: `Push: a routine case`, kind: `Push`, body: [`A patient with priority 6 arrives. Less urgent than everyone already waiting, so after one comparison with its parent it stays at the bottom.`, `Nothing else moved.`], state: { tree: { n3: ``, n5: `L`, n4: `R`, n6: `LL` }, found: [`n3`], lit: [`n6`] }, facts: Kt([5, 3, 4, 6], []), lines: [1, 2] }, { label: `Push: an emergency`, kind: `Push`, body: [`Now a priority 1 arrives, last of all. It starts at the bottom like anyone else, but it is more urgent than its parent, 5, so they swap.`], state: { tree: { n3: ``, n1: `L`, n4: `R`, n6: `LL`, n5: `LR` }, found: [`n3`], lit: [`n1`], say: { at: `n1`, text: `1 < 5: move up` } }, facts: Kt([5, 3, 4, 6, 1], []), lines: [1, 2] }, { label: `Straight to the front`, kind: `Push`, body: [`And it is more urgent than 3, so they swap too. Two swaps, and the last to arrive is the next to be served.`, `It did not push past everyone. It only compared itself with the two nodes on its own path to the root.`], note: { title: `Cost`, icon: `bolt`, text: `O(log n): one comparison per level, however many are waiting.` }, state: { tree: { n1: ``, n3: `L`, n4: `R`, n6: `LL`, n5: `LR` }, found: [`n1`], say: { at: `n1`, text: `next to be served` } }, facts: Kt([5, 3, 4, 6, 1], []), lines: [1, 2] }, { label: `Pop`, kind: `Pop`, body: [`<strong>pop()</strong> takes the root: priority 1 is served. The last item, 5, fills the gap and sifts down past 3.`, `The heap has put the next most urgent case on top by itself. That is 3, which arrived before nearly everyone.`], state: { tree: { n3: ``, n5: `L`, n4: `R`, n6: `LL` }, found: [`n3`], say: { at: `n3`, text: `next to be served` } }, facts: Kt([5, 3, 4, 6], [1]), lines: [4, 5, 6] }, { label: `Why a heap`, kind: `Trade-off`, body: [`You could keep the waiting list unsorted: adding is instant, but finding the most urgent means checking everyone. Or keep it sorted: the most urgent is at the front, but every arrival has to be slotted in.`, `A heap is quick at both, because it keeps only as much order as the job needs.`], note: { title: `Where you meet them`, text: `Operating-system schedulers, event simulations, and the shortest-path search later in this course.` }, state: { tree: { n3: ``, n5: `L`, n4: `R`, n6: `LL` }, found: [`n3`] }, facts: Kt([5, 3, 4, 6], [1], `Both jobs matter, so the heap wins.`) }] };
      Jt = [192.5, 96.25];
      Yt = [5, 9, 2, 7, 1, 8];
      Xt = Object.fromEntries(Yt.map((e2) => [`n${e2}`, String(e2)]));
      Zt = `
top_k(stream, k):
    heap ← an empty min-heap
    for each x in the stream:
        if the heap holds fewer than k: insert x
        else if x > the heap's smallest:
            take the smallest out, insert x
        // otherwise x is not in the top k: drop it
    return what the heap holds
`;
      Qt = (e2, t2, n2) => ({ rows: [{ label: `Stream`, chips: Yt.map((t3, n3) => ({ text: t3, tone: n3 < e2 ? `quiet` : n3 === e2 ? `best` : `` })) }, { label: `Top 3 so far`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }, { label: `Smallest of them`, value: t2.length ? Math.min(...t2) : `–`, active: t2.length > 0 }], note: n2 });
      $t = { id: `top-k`, title: `Top-K Problems`, createScene: (e2) => Sn(e2, { labels: Xt, spread: Jt, waiting: true }), cards: [q, J(Zt), Y(`So far`)], steps: [{ label: `The three biggest`, kind: `Problem`, body: [`Numbers arrive one at a time: 5, 9, 2, 7, 1, 8… Keep track of the <strong>three biggest</strong> seen so far.`, `Sorting everything works, but it does far too much, and a stream may never end. The trick is to remember only three numbers, in a heap.`], state: { tree: { n5: `^` }, say: { at: `n5`, text: `first to arrive` } }, facts: Qt(0, []) }, { label: `Fill the heap`, kind: `Setup`, body: [`The first three go straight in. It is a <strong>min</strong>-heap, so the smallest of the three, 2, sits on top.`, `That seems backwards for finding the biggest. But the one on top is the one most at risk: the weakest of the current top three.`], note: { title: `The idea`, text: `To stay in the top three, a newcomer only has to beat the weakest member.` }, state: { tree: { n2: ``, n9: `L`, n5: `R` }, found: [`n2`], say: { at: `n2`, text: `weakest of the three` } }, facts: Qt(3, [5, 9, 2]), lines: [2, 4] }, { label: `A newcomer`, kind: `Compare`, body: [`7 arrives. Compare it with the root, and only the root: 7 is bigger than 2.`, `So 7 belongs in the top three, and 2 no longer does.`], state: { tree: { n2: ``, n9: `L`, n5: `R`, n7: `^` }, found: [`n2`], lit: [`n7`], say: { at: `n7`, text: `7 > 2: it is in` } }, facts: Qt(3, [5, 9, 2]), lines: [5] }, { label: `Swap it in`, kind: `Replace`, body: [`2 is taken out and 7 inserted. The heap sorts itself out, and the new weakest member, 5, rises to the top.`, `The heap never grows past three items, however long the stream is.`], state: { tree: { n5: ``, n9: `L`, n7: `R` }, found: [`n5`], say: { at: `n5`, text: `weakest of the three` } }, facts: Qt(4, [5, 9, 7]), lines: [6] }, { label: `Not good enough`, kind: `Compare`, body: [`1 arrives. It is smaller than the root, 5, so it is smaller than all three of them.`, `One comparison and it is gone. Most of a stream is dismissed this cheaply.`], state: { tree: { n5: ``, n9: `L`, n7: `R`, n1: `^` }, found: [`n5`], dim: [`n1`], say: { at: `n1`, text: `1 < 5: dropped` } }, facts: Qt(4, [5, 9, 7]), lines: [7] }, { label: `The answer so far`, kind: `Result`, body: [`8 beats 5, so 5 goes and 8 comes in. The heap now holds 9, 8 and 7: the three biggest of everything seen.`, `Stop the stream at any moment and the answer is ready.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log k) time and only O(k) memory, where sorting needs O(n log n) and all n items.` }, state: { tree: { n7: ``, n9: `L`, n8: `R` }, lit: [`n7`, `n9`, `n8`], say: { at: `n7`, text: `third biggest` } }, facts: Qt(6, [9, 8, 7], `Six numbers seen, three remembered.`), lines: [8] }] };
      en = { mid: `M`, n1: `1`, n2: `2`, n5: `5`, n7: `7`, n8: `8`, n9: `9` };
      tn = `
add(x):
    if x is no bigger than the top of low: push it on low
    else: push it on high
    if one heap has two more than the other:
        move its top across

median():
    if the heaps are the same size:
        return the average of their two tops
    return the top of the bigger heap
`;
      nn = (e2, t2, n2, r2) => ({ rows: [{ label: `Lower half`, detail: `biggest on top`, chips: e2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })) }, { label: `Upper half`, detail: `smallest on top`, chips: t2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })) }, { label: `Median`, value: n2, active: true }], note: r2 });
      rn = { id: `median-of-a-stream`, title: `Median of a Stream`, createScene: (e2) => Sn(e2, { labels: en, spread: [192.5, 96.25] }), cards: [q, J(tn), Y(`The two halves`)], steps: [{ label: `The middle of a moving list`, kind: `Problem`, body: [`Numbers arrive one at a time, and after each you may be asked for the <strong>median</strong>: the middle value. Sorting after every arrival is far too slow.`, `The trick is that the median only depends on the numbers either side of the middle. So keep the numbers in two halves, and watch where they meet.`], state: { tree: { mid: `` }, say: { at: `mid`, text: `the middle` } }, facts: nn([], [], `–`) }, { label: `A heap each side`, kind: `Setup`, body: [`After 5 and 2: the smaller goes on the left, the bigger on the right. The left side is a <em>max</em>-heap, so its biggest is on top. The right is a <em>min</em>-heap, with its smallest on top.`, `Those two tops are the numbers nearest the middle. With one each, the median is halfway between: 3.5.`], state: { tree: { mid: ``, n2: `L`, n5: `R` }, found: [`n2`, `n5`], say: { at: `mid`, text: `median 3.5` } }, facts: nn([2], [5], 3.5), lines: [8, 9] }, { label: `Which side does it belong to?`, kind: `Add`, body: [`8 arrives. It is bigger than the top of the lower half, so it goes on the right, and sinks below 5.`, `The right side now has one more. The median is the top of the bigger side: 5.`], state: { tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL` }, found: [`n5`], lit: [`n8`], say: { at: `mid`, text: `median 5` } }, facts: nn([2], [5, 8], 5), lines: [3, 10] }, { label: `Even again`, kind: `Add`, body: [`1 arrives and belongs on the left, under 2. Two each: the median is the average of the tops again, 3.5.`], state: { tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL`, n1: `LL` }, found: [`n2`, `n5`], lit: [`n1`], say: { at: `mid`, text: `median 3.5` } }, facts: nn([2, 1], [5, 8], 3.5), lines: [2, 8, 9] }, { label: `Lopsided`, kind: `Add`, body: [`9 and then 7 both belong on the right. That would leave four on the right against two on the left: the halves are no longer halves.`], state: { tree: { mid: ``, n2: `L`, n5: `R`, n8: `RL`, n1: `LL`, n9: `RR` }, found: [`n5`], lit: [`n9`], say: { at: `mid`, text: `median 5` } }, facts: nn([2, 1], [5, 8, 9], 5, `7 is still to come.`), lines: [3] }, { label: `Pass one across`, kind: `Rebalance`, body: [`So when 7 goes in on the right, the right’s top, 5, moves over to the left. It is the smallest of the upper half, which makes it the biggest of the lower.`, `Three each. The tops are 5 and 7, and the median is 6.`], note: { title: `Cost`, icon: `bolt`, text: `O(log n) to add a number, O(1) to read the median.` }, state: { tree: { mid: ``, n5: `L`, n2: `LL`, n1: `LR`, n7: `R`, n8: `RL`, n9: `RR` }, found: [`n5`, `n7`], say: { at: `mid`, text: `median 6` } }, facts: nn([5, 2, 1], [7, 8, 9], 6), lines: [4, 5] }] };
      an = [``, `L`, `R`, `LL`, `LR`, `RL`];
      on = Object.fromEntries([3, 4, 5, 7, 8, 9].map((e2) => [`n${e2}`, String(e2)]));
      sn = (...e2) => Object.fromEntries(e2.map((e3, t2) => [`n${e3}`, an[t2]]));
      cn = `
heap_sort(a):
    arrange a as a max-heap
    for end from the last cell down to the second:
        swap a[0] with a[end]      // the biggest goes to the end
        sift a[0] down, ignoring cells from end onwards
`;
      ln = (e2, t2, n2) => ({ rows: [{ label: `The array`, chips: e2.map((n3, r2) => ({ text: n3, tone: r2 >= e2.length - t2 ? `best` : `` })), active: true }, { label: `Still a heap`, value: e2.length - t2 }, { label: `Sorted`, value: t2 }], note: n2 });
      un = { id: `heap-sort`, title: `Heap Sort`, createScene: (e2) => Sn(e2, { labels: on, spread: [192.5, 96.25] }), cards: [q, J(cn), Y(`In the array`)], steps: [{ label: `A heap knows its biggest`, kind: `Idea`, body: [`This is a <strong>max-heap</strong>: every parent is bigger than its children, so the biggest value is at the root.`, `Sorting with it is simple to state. Take the biggest, then the biggest of what is left, and so on. The clever part is where the taken values are kept.`], state: { tree: sn(9, 7, 8, 3, 5, 4), found: [`n9`], say: { at: `n9`, text: `the biggest` } }, facts: ln([9, 7, 8, 3, 5, 4], 0), lines: [2] }, { label: `Swap it to the end`, kind: `Step`, body: [`Swap the root with the last item of the heap. 9 is now in the last cell of the array, which is exactly where the biggest value belongs.`, `Fence that cell off. The heap is one smaller, and its root is wrong.`], state: { tree: sn(4, 7, 8, 3, 5, 9), dim: [`n9`], lit: [`n4`], say: { at: `n9`, text: `in its final place` } }, facts: ln([4, 7, 8, 3, 5, 9], 1), lines: [4] }, { label: `Repair the heap`, kind: `Step`, body: [`Sift the new root down, as when taking from any heap: 4 swaps with its bigger child, 8. The fenced cell is not looked at.`, `The biggest of what remains is on top again.`], state: { tree: sn(8, 7, 4, 3, 5, 9), dim: [`n9`], found: [`n8`] }, facts: ln([8, 7, 4, 3, 5, 9], 1), lines: [5] }, { label: `Again`, kind: `Step`, body: [`Swap 8 to the end of the heap, beside 9, and fence it off. Sift 5 down past 7.`, `The sorted part grows from the back of the array as the heap shrinks from the front.`], state: { tree: sn(7, 5, 4, 3, 8, 9), dim: [`n8`, `n9`], found: [`n7`] }, facts: ln([7, 5, 4, 3, 8, 9], 2), lines: [3, 4, 5] }, { label: `And again`, kind: `Step`, body: [`7 goes to the end of the heap and is fenced off. 3, now on top, sifts down past 5.`, `Half the array is sorted, and the heap is down to three.`], state: { tree: sn(5, 3, 4, 7, 8, 9), dim: [`n7`, `n8`, `n9`], found: [`n5`] }, facts: ln([5, 3, 4, 7, 8, 9], 3), lines: [3, 4, 5] }, { label: `Until the heap is gone`, kind: `Result`, body: [`Two more rounds and nothing is left in the heap. Read the tree level by level, which is the order of the array: 3, 4, 5, 7, 8, 9.`, `No second array was needed. The heap and the sorted part shared the one array throughout.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) always, with O(1) extra memory. It does not keep equal items in their original order.` }, state: { tree: sn(3, 4, 5, 7, 8, 9), found: [`n3`, `n4`, `n5`, `n7`, `n8`, `n9`] }, facts: ln([3, 4, 5, 7, 8, 9], 6) }] };
      dn = { w: 36, d: 36, h: 30 };
      fn = dn.w / 2;
      pn = 27.5;
      mn = { ease: `drop`, dur: 480, land: 0.12 };
      V2 = { from: { s: 0.3 }, ease: `back`, dur: 320 };
      hn = 380;
      gn = 260;
      H2 = (e2) => Math.round(e2 * 100) / 100;
      _n = (...e2) => e2.filter(Boolean).join(` `);
      vn = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [9, 2] }, c: { label: `C`, at: [9, 14] }, d: { label: `D`, at: [18, -2] }, e: { label: `E`, at: [18, 6] }, f: { label: `F`, at: [18, 14] } };
      yn = [[`a`, `b`, 4], [`a`, `c`, 2], [`b`, `d`, 5], [`b`, `e`, 3], [`c`, `f`, 6], [`e`, `f`, 1]];
      bn = Object.fromEntries(Object.keys(vn).map((e2) => [e2, yn.flatMap(([t2, n2]) => t2 === e2 ? [n2] : n2 === e2 ? [t2] : []).sort()]));
      xn = (e2) => vn[e2].label;
      Sn2 = Object.keys(vn);
      Cn = (e2, t2) => ({ rows: Sn2.map((t3) => ({ label: xn(t3), active: t3 === e2, chips: bn[t3].map((e3) => ({ text: xn(e3) })) })), note: t2 });
      wn = { id: `graph-representation`, title: `Graph Representation`, createScene: (e2) => U2(e2, { nodes: vn, edges: yn }), cards: [q, Y(`How it is stored`)], steps: [{ label: `Things…`, kind: `Concept`, body: [`A list puts things in a line. A tree puts them in a hierarchy. Most of the world is neither: towns joined by roads, people who know each other, pages that link to pages.`, `A <strong>graph</strong> is how to hold that. It starts with a set of things, called <strong>nodes</strong> (or vertices).`], state: { edges: [], weights: false }, facts: { rows: Sn2.map((e2) => ({ label: xn(e2), chips: [{ text: `no neighbours`, tone: `quiet` }] })), note: `Six nodes, nothing joining them yet.` } }, { label: `…and the links between them`, kind: `Concept`, body: [`Then come the <strong>edges</strong>: each one joins two nodes. That is all a graph is. There is no first node, no root, no order.`, `A linked list is a graph where every node has one way on. A tree is a graph with no loops. Graphs are the general case.`], state: { weights: false }, facts: Cn(null, `Each row lists a node’s neighbours.`) }, { label: `Neighbours`, kind: `Concept`, body: [`Two nodes joined by an edge are <strong>neighbours</strong>. B has three: A, D and E.`, `Nearly every graph algorithm comes down to one move, repeated: “for each neighbour of this node…”. So the way a graph is stored has to make that move quick.`], state: { weights: false, found: [`b`], lit: [`a`, `d`, `e`], hot: [`a-b`, `b-d`, `b-e`], cold: [`a-c`, `c-f`, `e-f`], dim: [`c`, `f`] }, facts: Cn(`b`) }, { label: `An adjacency list`, kind: `Storage`, body: [`The usual way: for every node, keep a list of its neighbours. To visit E’s neighbours, go to E’s list and read it: B, F.`, `It takes space for each node and each edge and nothing more. For graphs where most pairs are <em>not</em> joined, which is almost all real ones, this is what you want.`], note: { title: `Cost`, icon: `bolt`, text: `Space O(V + E). Listing a node’s neighbours takes as long as it has neighbours.` }, state: { weights: false, found: [`e`], lit: [`b`, `f`], hot: [`b-e`, `e-f`], cold: [`a-b`, `a-c`, `b-d`, `c-f`], dim: [`a`, `c`, `d`] }, facts: Cn(`e`) }, { label: `An adjacency matrix`, kind: `Storage`, body: [`The other way: a grid with a row and a column for every node, and a 1 wherever two are joined. “Is C joined to F?” is one look: row C, column F.`, `That answer is instant. But the grid has a cell for every possible pair, used or not, and finding a node’s neighbours means reading its whole row.`], note: { title: `Cost`, icon: `bolt`, text: `Space O(V²). Good for small or dense graphs; wasteful for big sparse ones.` }, state: { weights: false, found: [`c`, `f`], hot: [`c-f`], cold: [`a-b`, `a-c`, `b-d`, `b-e`, `e-f`], dim: [`a`, `b`, `d`, `e`] }, facts: ((e2, t2) => ({ rows: Sn2.map((t3) => ({ label: xn(t3), active: t3 === e2, chips: Sn2.map((e3) => bn[t3].includes(e3) ? { text: `1`, tone: `best` } : { text: `0`, tone: `quiet` }) })), note: t2 }))(`c`, `Columns run A to F, like the rows.`) }, { label: `Direction and weight`, kind: `Variations`, body: [`Two things can be added to an edge. A <strong>weight</strong>: a number for what it costs to use, such as a distance or a time. And a <strong>direction</strong>: a one-way street, or “follows” on a social network.`, `Either store is easily extended. A list keeps the weight beside each neighbour; a matrix puts the weight where the 1 was.`], state: {}, facts: { rows: Sn2.map((e2) => ({ label: xn(e2), chips: yn.flatMap(([t2, n2, r2]) => t2 === e2 ? [{ text: `${xn(n2)} ${r2}` }] : n2 === e2 ? [{ text: `${xn(t2)} ${r2}` }] : []) })), note: `Each neighbour, with the weight of the edge to it.` } }] };
      Tn = yn.map(([e2, t2]) => [e2, t2]);
      En = `
bfs(start):
    mark start as seen, put it in a queue
    while the queue is not empty:
        node ← take the front of the queue
        for each neighbour of node:
            if it has not been seen:
                mark it as seen
                put it at the back of the queue
`;
      Dn = (e2, t2, n2) => ({ rows: [{ label: `Queue`, detail: `front first`, chips: e2.length ? e2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })) : [{ text: `empty`, tone: `quiet` }], active: true }, { label: `Finished`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }], note: n2 });
      On = { id: `breadth-first-search`, title: `Breadth-First Search`, createScene: (e2) => U2(e2, { nodes: vn, edges: Tn }), cards: [q, J(En), Y(`Waiting their turn`)], steps: [{ label: `Nearest first`, kind: `Problem`, body: [`Starting from A, visit every node that can be reached. A graph has no order of its own, so the search has to choose one.`, `<strong>Breadth-first search</strong> goes outwards in rings: everything one edge away, then everything two away, and so on. It is how a ripple spreads.`], state: { lit: [`a`], say: { at: `a`, text: `start here` } }, facts: Dn([], []) }, { label: `The first ring`, kind: `Step`, body: [`A is at distance 0. Look at each of its neighbours: B and C have not been seen, so mark them and put them in a <strong>queue</strong>.`, `The number on a node is how many edges it is from A.`], state: { found: [`a`], lit: [`b`, `c`], marks: { a: 0, b: 1, c: 1 }, hot: [`a-b`, `a-c`], tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `a` }] }, facts: Dn([`B`, `C`], [`A`]), lines: [2, 5, 6, 7, 8] }, { label: `The queue keeps the order`, kind: `Step`, body: [`B is at the front, so B goes next. Its unseen neighbours, D and E, are two edges from A. They join the <em>back</em> of the queue, behind C.`, `Because it is a queue, everything at distance 1 is dealt with before anything at distance 2.`], state: { found: [`a`, `b`], lit: [`c`, `d`, `e`], marks: { a: 0, b: 1, c: 1, d: 2, e: 2 }, hot: [`a-b`, `a-c`, `b-d`, `b-e`], tour: [{ to: `b` }, { to: `d`, from: `b` }, { to: `e`, from: `b` }] }, facts: Dn([`C`, `D`, `E`], [`A`, `B`]), lines: [3, 4, 5] }, { label: `Seen means skip`, kind: `Step`, body: [`C’s turn. One neighbour, A, is already seen, so it is skipped. The other, F, is new.`, `Marking nodes as seen is what stops the search going round in circles, and what makes sure each node is handled once.`], state: { found: [`a`, `b`, `c`], lit: [`d`, `e`, `f`], marks: { a: 0, b: 1, c: 1, d: 2, e: 2, f: 2 }, hot: [`a-b`, `a-c`, `b-d`, `b-e`, `c-f`], tour: [{ to: `c` }, { to: `f`, from: `c` }] }, facts: Dn([`D`, `E`, `F`], [`A`, `B`, `C`]), lines: [6] }, { label: `Fewest edges`, kind: `Result`, body: [`D, E and F have no unseen neighbours, so the queue empties and the search is over. The edge between E and F was never needed.`, `Every node now carries its distance from A, and the coloured edges are the shortest routes. In a graph without weights, breadth-first search <em>is</em> the shortest-path algorithm.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E): each node enters the queue once, and each edge is looked at twice.` }, state: { found: [`a`, `b`, `c`, `d`, `e`, `f`], marks: { a: 0, b: 1, c: 1, d: 2, e: 2, f: 2 }, hot: [`a-b`, `a-c`, `b-d`, `b-e`, `c-f`], cold: [`e-f`], say: { at: `d`, text: `2 edges from A` } }, facts: Dn([], [`A`, `B`, `C`, `D`, `E`, `F`], `Visited in order of distance.`) }] };
      kn = yn.map(([e2, t2]) => [e2, t2]);
      An = `
dfs(node):
    mark node as seen
    for each neighbour of node:
        if it has not been seen:
            dfs(neighbour)        // go deeper
    // nothing left here: go back
`;
      jn = (e2, t2, n2) => ({ rows: [{ label: `Path from the start`, detail: `the stack`, chips: e2.length ? e2.map((t3, n3) => ({ text: t3, tone: n3 === e2.length - 1 ? `best` : `` })) : [{ text: `empty`, tone: `quiet` }], active: true }, { label: `Finished`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }], note: n2 });
      Mn = { id: `depth-first-search`, title: `Depth-First Search`, createScene: (e2) => U2(e2, { nodes: vn, edges: kn }), cards: [q, J(An), Y(`Where it has been`)], steps: [{ label: `As far as it goes`, kind: `Concept`, body: [`Breadth-first search spreads out evenly. <strong>Depth-first search</strong> does the opposite: pick a way and follow it as far as it goes, and only come back when there is nowhere new to go.`, `It is how you would explore a maze with a ball of string.`], state: { lit: [`a`], say: { at: `a`, text: `start here` } }, facts: jn([], []) }, { label: `Go deep`, kind: `Step`, body: [`From A take the first unseen neighbour, B. Do not look at A’s other neighbour yet. From B take its first unseen neighbour, D.`, `The numbers are the order nodes were first reached in.`], state: { lit: [`a`, `b`, `d`], marks: { a: 1, b: 2, d: 3 }, hot: [`a-b`, `b-d`], tour: [{ to: `a` }, { to: `b` }, { to: `d` }] }, facts: jn([`A`, `B`, `D`], []), lines: [2, 3, 4, 5] }, { label: `Dead end: back up`, kind: `Step`, body: [`D has no unseen neighbours, so it is finished. Go <strong>back</strong> the way you came, to B, and try B’s next neighbour: E.`, `Going back is the string being wound in. In code it is a function returning, or a stack being popped.`], state: { found: [`d`], lit: [`a`, `b`, `e`], marks: { a: 1, b: 2, d: 3, e: 4 }, hot: [`a-b`, `b-d`, `b-e`], tour: [{ to: `d` }, { to: `b` }, { to: `e` }] }, facts: jn([`A`, `B`, `E`], [`D`]), lines: [6] }, { label: `Deep again`, kind: `Step`, body: [`From E on to F, and from F on to C. Each time the search just takes the next step it can.`, `Notice C: it is right next to A, and it is the last node reached.`], state: { found: [`d`], lit: [`a`, `b`, `e`, `f`, `c`], marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 }, hot: [`a-b`, `b-d`, `b-e`, `e-f`, `c-f`], tour: [{ to: `e` }, { to: `f` }, { to: `c` }] }, facts: jn([`A`, `B`, `E`, `F`, `C`], [`D`]), lines: [3, 4, 5] }, { label: `Unwind`, kind: `Step`, body: [`C’s only other neighbour is A, already seen. So back to F, to E, to B, to A, each with nothing new to offer.`, `Back at the start with nothing left: every node has been visited once.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E), the same as breadth-first. Only the order differs.` }, state: { found: [`a`, `b`, `c`, `d`, `e`, `f`], marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 }, hot: [`a-b`, `b-d`, `b-e`, `e-f`, `c-f`], cold: [`a-c`], tour: [{ to: `c` }, { to: `f` }, { to: `e` }, { to: `b` }, { to: `a` }] }, facts: jn([], [`D`, `C`, `F`, `E`, `B`, `A`], `Finished deepest first.`), lines: [6] }, { label: `A way, not the best way`, kind: `Compare`, body: [`Depth-first search reached C through B, E and F: four edges, when C is one edge from A. It finds <em>a</em> route, not the shortest one.`, `What it is good at is questions about structure: is there any way through, is there a loop, what has to come before what. And it needs only a stack, which recursion gives for free.`], note: { title: `Rule of thumb`, text: `Nearest or fewest steps: breadth-first. Everything, in some order, or anything about loops: depth-first.` }, state: { found: [`a`, `b`, `c`, `d`, `e`, `f`], marks: { a: 1, b: 2, d: 3, e: 4, f: 5, c: 6 }, hot: [`a-b`, `b-e`, `e-f`, `c-f`], cold: [`a-c`, `b-d`], say: { at: `c`, text: `4 edges, not 1` } }, facts: jn([], [`D`, `C`, `F`, `E`, `B`, `A`]) }] };
      Nn = { a: { label: `A`, at: [0, 5] }, b: { label: `B`, at: [7, 0] }, c: { label: `C`, at: [7, 10] }, d: { label: `D`, at: [15, 1] }, e: { label: `E`, at: [15, 11] }, f: { label: `F`, at: [23, 6] } };
      Pn = [[`a`, `b`], [`a`, `c`], [`b`, `c`], [`d`, `e`]];
      Fn = `
components(graph):
    count ← 0
    for each node:
        if it has no label yet:
            count ← count + 1
            spread out from it, labelling
                everything reached with count
    return count
`;
      In = (e2, t2) => ({ rows: [{ label: `Groups found`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }], active: true }, { label: `How many`, value: e2.length }], note: t2 });
      Ln = { id: `connected-components`, title: `Connected Components`, createScene: (e2) => U2(e2, { nodes: Nn, edges: Pn }), cards: [q, J(Fn), Y(`The pieces`)], steps: [{ label: `How many pieces?`, kind: `Problem`, body: [`A graph need not be all in one piece. This one clearly is not, but a program cannot see that at a glance: it has only a list of edges.`, `Each piece, in which every node can reach every other, is a <strong>connected component</strong>.`], state: {}, facts: In([]) }, { label: `Spread from any node`, kind: `Step`, body: [`Pick a node that has no label, A, and search outwards from it: breadth-first or depth-first, either will do. Everything reached gets the label 1.`, `The search stops by itself when the piece runs out.`], state: { found: [`a`, `b`, `c`], marks: { a: 1, b: 1, c: 1 }, hot: [`a-b`, `a-c`], tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `a` }] }, facts: In([`A B C`]), lines: [3, 4, 5, 6, 7] }, { label: `Find the next unlabelled one`, kind: `Step`, body: [`Carry on down the list of nodes. B and C are already labelled, so skip them. D is not: it starts piece 2, and the search from it finds E.`], state: { found: [`a`, `b`, `c`], lit: [`d`, `e`], marks: { a: 1, b: 1, c: 1, d: 2, e: 2 }, hot: [`a-b`, `a-c`, `d-e`], tour: [{ to: `d` }, { to: `e` }] }, facts: In([`A B C`, `D E`]), lines: [3, 4, 5] }, { label: `A piece of one`, kind: `Step`, body: [`F has no label and no edges. It is a component all by itself: piece 3.`], state: { found: [`a`, `b`, `c`, `d`, `e`], lit: [`f`], marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 }, hot: [`a-b`, `a-c`, `d-e`], say: { at: `f`, text: `on its own` } }, facts: In([`A B C`, `D E`, `F`]), lines: [5] }, { label: `The paint bucket`, kind: `Result`, body: [`Three pieces. Every node was labelled once and every edge looked at twice.`, `On a grid, where a cell’s neighbours are the cells beside it, this is <strong>flood fill</strong>: the paint-bucket tool, counting islands on a map, finding the rooms in a floor plan.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E). Union-find answers the same question when edges arrive one at a time.` }, state: { found: [`a`, `b`, `c`, `d`, `e`, `f`], marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 }, hot: [`a-b`, `a-c`, `d-e`] }, facts: In([`A B C`, `D E`, `F`]), lines: [8] }] };
      Rn = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [8, 2] }, c: { label: `C`, at: [16, 8] }, d: { label: `D`, at: [8, 14] }, e: { label: `E`, at: [23, 2] } };
      zn = [[`a`, `b`], [`b`, `c`], [`c`, `e`], [`c`, `d`], [`d`, `b`]];
      Bn = `
has_cycle(node):
    put node on the path
    for each arrow node → next:
        if next is on the path: return yes
        if next is new and has_cycle(next): return yes
    take node off the path, mark it finished
    return no
`;
      Vn = (e2) => e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none`, tone: `quiet` }];
      Hn = (e2, t2, n2, r2) => ({ rows: [{ label: `On the path`, chips: Vn(e2), active: true }, { label: `Finished`, chips: Vn(t2) }, { label: `Cycle`, value: n2 }], note: r2 });
      Un = { id: `cycle-detection`, title: `Cycle Detection`, createScene: (e2) => U2(e2, { nodes: Rn, edges: zn, directed: true }), cards: [q, J(Bn), Y(`The search`)], steps: [{ label: `Going round in circles`, kind: `Problem`, body: [`If job B waits for D, D waits for C, and C waits for B, none of them can ever start. A loop like that is a <strong>cycle</strong>.`, `A build system has to refuse it, a spreadsheet has to report a circular reference, and a topological sort has no answer. So: does this graph have one?`], state: {}, facts: Hn([], [], `–`) }, { label: `Remember the way you came`, kind: `Step`, body: [`Search depth-first from A, and keep a note of the <strong>path</strong>: the nodes between the start and where you are standing now.`, `A, then B, then C. All three are on the path.`], state: { lit: [`a`, `b`, `c`], hot: [`a-b`, `b-c`], tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `b` }] }, facts: Hn([`A`, `B`, `C`], [], `–`), lines: [2, 3] }, { label: `A dead end is fine`, kind: `Step`, body: [`From C, try E. It has no arrows out, so there is nothing more to find beyond it. Mark it finished and step back to C.`, `E comes off the path. A finished node can never be part of a loop through where you are now.`], state: { lit: [`a`, `b`, `c`], dim: [`e`], hot: [`a-b`, `b-c`], cold: [`c-e`], tour: [{ to: `e`, from: `c` }, { to: `c`, from: `e` }], say: { at: `e`, text: `finished` } }, facts: Hn([`A`, `B`, `C`], [`E`], `–`), lines: [6, 7] }, { label: `An arrow back onto the path`, kind: `Found`, body: [`C’s other arrow goes to D, and D’s arrow goes to B. But B is <em>on the path</em>: it is one of the nodes that led here.`, `So there is a way from B to D, and now an arrow from D back to B. That is a cycle: B, C, D, and round again.`], state: { lit: [`a`], found: [`b`, `c`, `d`], dim: [`e`], hot: [`b-c`, `c-d`, `d-b`], cold: [`c-e`], tour: [{ to: `d`, from: `c` }, { to: `b`, from: `d` }], say: { at: `b`, text: `already on the path` } }, facts: Hn([`A`, `B`, `C`, `D`], [`E`], `B → C → D → B`), lines: [4] }, { label: `Visited is not enough`, kind: `Result`, body: [`The rule needs three kinds of node: new, on the path, and finished. Meeting a finished node again is harmless: two routes to the same place, like a diamond. Only an arrow to a node still on the path closes a loop.`, `With no arrows, just plain edges, it is simpler: any visited node other than the one you just came from means a cycle.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E): one depth-first search.` }, state: { found: [`b`, `c`, `d`], dim: [`a`, `e`], hot: [`b-c`, `c-d`, `d-b`], cold: [`a-b`, `c-e`] }, facts: Hn([], [], `B → C → D → B`) }] };
      Wn = { a: { label: `A`, at: [0, 2] }, b: { label: `B`, at: [0, 13] }, c: { label: `C`, at: [9, 5] }, d: { label: `D`, at: [9, 16] }, e: { label: `E`, at: [18, 3] }, f: { label: `F`, at: [22, 13] } };
      Gn = [[`a`, `c`], [`b`, `c`], [`b`, `d`], [`c`, `e`], [`d`, `f`], [`e`, `f`]];
      Kn = `
topological_order(graph):
    count the arrows coming in to each node
    ready ← every node with none
    while ready is not empty:
        take a node from ready, add it to the order
        for each node it points at:
            one fewer arrow comes in to that node
            if none are left: add it to ready
    if any node was never taken: there is a loop
`;
      qn = (e2, t2, n2) => ({ rows: [{ label: `Order so far`, chips: e2.length ? e2.map((e3) => ({ text: e3, tone: `best` })) : [{ text: `nothing yet`, tone: `quiet` }], active: true }, { label: `Ready now`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `nothing`, tone: `quiet` }] }], note: n2 });
      Jn = { id: `topological-sort`, title: `Topological Sort`, createScene: (e2) => U2(e2, { nodes: Wn, edges: Gn, directed: true }), cards: [q, J(Kn), Y(`The order`)], steps: [{ label: `What must come first`, kind: `Problem`, body: [`Six jobs, and some depend on others: an arrow from A to C means A has to be finished before C can start. Courses with prerequisites, steps in a build, getting dressed.`, `A <strong>topological order</strong> is a way to line the jobs up so that every arrow points forwards. No job comes before something it depends on.`], state: {}, facts: qn([], []) }, { label: `Count what each waits for`, kind: `Setup`, body: [`For every job, count the arrows coming <em>in</em>: how many things it is still waiting for.`, `A and B are waiting for nothing. They can be done right away.`], state: { marks: { a: 0, b: 0, c: 2, d: 1, e: 1, f: 2 }, lit: [`a`, `b`] }, facts: qn([], [`A`, `B`]), lines: [2, 3] }, { label: `Do one that is ready`, kind: `Step`, body: [`Do A. Everything A pointed at now has one thing fewer to wait for: C drops from 2 to 1.`, `C is still waiting for B, so it is not ready yet.`], state: { found: [`a`], cold: [`a-c`], marks: { b: 0, c: 1, d: 1, e: 1, f: 2 }, lit: [`b`] }, facts: qn([`A`], [`B`]), lines: [5, 6, 7] }, { label: `Finishing frees others`, kind: `Step`, body: [`Do B. Its arrows go to C and D, and both drop to zero.`, `Two more jobs have just become ready. Nothing was searched for: finishing B is what revealed them.`], state: { found: [`a`, `b`], cold: [`a-c`, `b-c`, `b-d`], marks: { c: 0, d: 0, e: 1, f: 2 }, lit: [`c`, `d`] }, facts: qn([`A`, `B`], [`C`, `D`]), lines: [7, 8] }, { label: `Keep going`, kind: `Step`, body: [`Do C, which frees E. Do D, which leaves F waiting for one thing. Do E, and F is free.`, `Whenever more than one job is ready, either may go first. There is usually more than one valid order.`], state: { found: [`a`, `b`, `c`, `d`, `e`], cold: [`a-c`, `b-c`, `b-d`, `c-e`, `d-f`, `e-f`], marks: { f: 0 }, lit: [`f`] }, facts: qn([`A`, `B`, `C`, `D`, `E`], [`F`]), lines: [4, 5] }, { label: `Every arrow points forwards`, kind: `Result`, body: [`F is last. The order is A, B, C, D, E, F, and every dependency is respected.`, `If jobs were left over with nothing ready, they would be waiting on each other in a circle: a loop, and no order exists. So this is also how dependency loops are detected.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E): every job is taken once and every arrow is counted off once.` }, state: { found: [`a`, `b`, `c`, `d`, `e`, `f`], hot: [`a-c`, `b-c`, `b-d`, `c-e`, `d-f`, `e-f`] }, facts: qn([`A`, `B`, `C`, `D`, `E`, `F`], [], `Only works on a graph with no loops.`), lines: [9] }] };
      Yn = { a: { label: `A`, at: [0, 7] }, b: { label: `B`, at: [7, 1] }, c: { label: `C`, at: [7, 13] }, d: { label: `D`, at: [15, 7] }, e: { label: `E`, at: [22, 1] }, f: { label: `F`, at: [22, 13] } };
      Xn = [[`a`, `b`], [`b`, `c`], [`c`, `a`], [`c`, `d`], [`e`, `d`], [`d`, `e`], [`e`, `f`]];
      Zn = [`a-b`, `b-c`, `c-a`, `d-e`, `e-d`];
      Qn = [`c-d`, `e-f`];
      $n = [`a`, `b`, `c`, `d`, `e`, `f`];
      er = `
strong_groups(graph):
    order ← the nodes, as a depth-first search
        finishes with them
    group ← 0
    for each node, last finished first:
        if it has no group yet:
            group ← group + 1
            walk the arrows backwards from it,
                labelling every unlabelled node reached
`;
      tr = (e2) => e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `not yet`, tone: `quiet` }];
      nr = (e2, t2, n2) => ({ rows: [{ label: `Finished in this order`, chips: tr(e2) }, { label: `Groups`, chips: tr(t2), active: true }, { label: `How many`, value: t2.length || `–` }], note: n2 });
      rr = { id: `strongly-connected-components`, title: `Strongly Connected Components`, createScene: (e2) => U2(e2, { nodes: Yn, edges: Xn, directed: true }), cards: [q, J(er), Y(`The search`)], steps: [{ label: `There, but not back`, kind: `Problem`, body: [`With arrows, getting somewhere and getting back are different questions. From A you can reach F. From F you cannot reach anything.`, `Two nodes are <strong>strongly connected</strong> when each can reach the other. The question is how the graph falls apart into groups like that.`], state: {}, facts: nr([], []) }, { label: `A loop holds a group together`, kind: `Concept`, body: [`A points to B, B to C, and C back to A. Start at any of the three and you can get to the other two, and home again.`, `These three form one <strong>strongly connected component</strong>.`], state: { found: [`a`, `b`, `c`], hot: [`a-b`, `b-c`, `c-a`], cold: [`c-d`, `d-e`, `e-d`, `e-f`], dim: [`d`, `e`, `f`] }, facts: nr([], [`A B C`]) }, { label: `A one-way road divides`, kind: `Concept`, body: [`C has a road to D, but nothing comes back from D’s side. So D is not in the first group.`, `D and E point at each other: a group of two. F can be reached but leads nowhere: a group of one. Three components, joined by one-way roads.`], state: { found: [`a`, `b`, `c`], lit: [`d`, `e`], hot: Zn, cold: Qn, say: { at: `d`, text: `no way back to C` } }, facts: nr([], [`A B C`, `D E`, `F`]) }, { label: `Pass one: go as deep as you can`, kind: `Step`, body: [`That was by eye. A program does it with two depth-first searches. The first is an ordinary one: from A, follow arrows as far as they go.`, `A, B, C, D, E, F. At F there is nowhere left to go.`], state: { lit: $n, hot: [`a-b`, `b-c`, `c-d`, `d-e`, `e-f`], tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `b` }, { to: `d`, from: `c` }, { to: `e`, from: `d` }, { to: `f`, from: `e` }] }, facts: nr([], []), lines: [2, 3] }, { label: `Number them on the way out`, kind: `Step`, body: [`The search backs out the way it came. Number each node as it is <em>finished</em>: F first, then E, D, C, B, and A last.`, `The node finished last is always in a group that no other group leads into. That is the fact the second pass relies on.`], state: { lit: $n, marks: { f: 1, e: 2, d: 3, c: 4, b: 5, a: 6 }, tour: [{ to: `f` }, { to: `e`, from: `f` }, { to: `d`, from: `e` }, { to: `c`, from: `d` }, { to: `b`, from: `c` }, { to: `a`, from: `b` }] }, facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], []), lines: [2, 3] }, { label: `Pass two: walk the arrows backwards`, kind: `Step`, body: [`Take the highest number, A, and walk <em>against</em> the arrows. That reaches C, then B. Nothing outside leads into this group, so the walk cannot leak out of it: group 1.`, `The highest number left is D. Backwards from D reaches E, and C is already taken: group 2. Then F by itself: group 3.`], state: { found: [`a`, `b`, `c`], lit: [`d`, `e`], marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 }, hot: Zn, cold: Qn, tour: [{ to: `a` }, { to: `c`, from: `a` }, { to: `b`, from: `c` }, { to: `d`, from: `d` }, { to: `e`, from: `d` }, { to: `f`, from: `f` }] }, facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], [`A B C`, `D E`, `F`]), lines: [5, 6, 7, 8, 9] }, { label: `A map of the groups`, kind: `Result`, body: [`Shrink each group to a single dot and what is left has no loops at all: group 1 leads to group 2, which leads to group 3. That can be put in topological order.`, `This is how a build tool finds modules that depend on each other in a circle, and how a compiler finds functions that call each other.`], note: { title: `Cost`, icon: `bolt`, text: `O(V + E): two depth-first searches. This two-pass method is Kosaraju’s algorithm.` }, state: { found: [`a`, `b`, `c`], lit: [`d`, `e`], marks: { a: 1, b: 1, c: 1, d: 2, e: 2, f: 3 }, hot: Zn, cold: Qn }, facts: nr([`F`, `E`, `D`, `C`, `B`, `A`], [`A B C`, `D E`, `F`]) }] };
      ir = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [9, 1] }, c: { label: `C`, at: [9, 15] }, d: { label: `D`, at: [19, 1] }, e: { label: `E`, at: [19, 15] } };
      ar = [[`a`, `b`, 4], [`a`, `c`, 1], [`c`, `b`, 2], [`b`, `d`, 3], [`c`, `e`, 7], [`d`, `e`, 1]];
      or = `
shortest_paths(start):
    best[start] ← 0, all the others ← ∞
    while some node is not settled:
        node ← the nearest unsettled node
        settle it
        for each neighbour, by an edge w:
            if best[node] + w < best[neighbour]:
                best[neighbour] ← best[node] + w
`;
      sr = [`A`, `B`, `C`, `D`, `E`];
      cr = (e2, t2, n2) => ({ rows: sr.map((n3, r2) => ({ label: n3, detail: t2.includes(n3) ? `settled` : ``, value: e2[r2], active: t2[t2.length - 1] === n3 })), note: n2 });
      lr = { id: `shortest-paths`, title: `Shortest Paths`, createScene: (e2) => U2(e2, { nodes: ir, edges: ar }), cards: [q, J(or), Y(`Best known distance from A`)], steps: [{ label: `Not all edges are equal`, kind: `Problem`, body: [`When edges have weights, the fewest edges is no longer the shortest way. A to B direct costs 4. A to C to B is two edges, and costs 3.`, `<strong>Dijkstra’s algorithm</strong> finds the cheapest route from one node to every other. It is breadth-first search that pays attention to cost.`], state: { lit: [`a`], say: { at: `a`, text: `start here` } }, facts: cr([`–`, `–`, `–`, `–`, `–`], []) }, { label: `Best guesses`, kind: `Setup`, body: [`Give every node a best known distance from A. A itself is 0. Nothing else has been reached, so everything else starts at infinity.`, `These are guesses that can only get better. The work is improving them until they are right.`], state: { lit: [`a`], marks: { a: 0, b: `∞`, c: `∞`, d: `∞`, e: `∞` } }, facts: cr([0, `∞`, `∞`, `∞`, `∞`], []), lines: [2] }, { label: `Settle the nearest`, kind: `Step`, body: [`The unsettled node with the smallest distance is A, at 0. Nothing can be closer, so 0 is final: A is <strong>settled</strong>.`, `Now try each edge out of A. B can be reached for 4 and C for 1, both better than infinity.`], state: { found: [`a`], lit: [`c`], marks: { a: 0, b: 4, c: 1, d: `∞`, e: `∞` }, hot: [`a-b`, `a-c`], tour: [{ to: `a` }, { to: `b`, from: `a` }, { to: `c`, from: `a` }] }, facts: cr([0, 4, 1, `∞`, `∞`], [`A`]), lines: [4, 5, 6, 7, 8] }, { label: `A better way round`, kind: `Step`, body: [`The nearest unsettled node is now C, at 1, so settle it. From C, B costs 1 + 2 = 3. That beats the 4 it had, so B’s guess improves and its route changes.`, `E is reached for the first time: 1 + 7 = 8.`], note: { title: `Why settle the nearest`, text: `Every other route to it would go through something farther away first, so none can be shorter.` }, state: { found: [`a`, `c`], lit: [`b`], marks: { a: 0, b: 3, c: 1, d: `∞`, e: 8 }, hot: [`a-c`, `c-b`, `c-e`], tour: [{ to: `c` }, { to: `b`, from: `c` }, { to: `e`, from: `c` }] }, facts: cr([0, 3, 1, `∞`, 8], [`A`, `C`]), lines: [7, 8] }, { label: `Outwards by cost`, kind: `Step`, body: [`B is next, at 3. Through B, D can be reached for 3 + 3 = 6.`, `The settled nodes spread outwards from A in order of distance: 0, 1, 3. Next will be whichever of D and E is closer.`], state: { found: [`a`, `c`, `b`], lit: [`d`], marks: { a: 0, b: 3, c: 1, d: 6, e: 8 }, hot: [`a-c`, `c-b`, `c-e`, `b-d`], tour: [{ to: `b` }, { to: `d`, from: `b` }] }, facts: cr([0, 3, 1, 6, 8], [`A`, `C`, `B`]), lines: [4, 5] }, { label: `Every distance final`, kind: `Result`, body: [`D settles at 6, and through it E improves once more: 6 + 1 = 7, beating the direct road from C. E settles last.`, `The coloured edges are the cheapest route to every town. The best way to E uses four roads, and two of the six roads are not used at all.`], note: { title: `Cost`, icon: `bolt`, text: `O((V + E) log V) with a priority queue to find the nearest. Weights must not be negative.` }, state: { found: [`a`, `b`, `c`, `d`, `e`], marks: { a: 0, b: 3, c: 1, d: 6, e: 7 }, hot: [`a-c`, `c-b`, `b-d`, `d-e`], cold: [`a-b`, `c-e`], tour: [{ to: `d` }, { to: `e`, from: `d` }] }, facts: cr([0, 3, 1, 6, 7], [`A`, `C`, `B`, `D`, `E`], `Settled nearest first.`) }] };
      ur = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [10, 1] }, c: { label: `C`, at: [10, 15] }, d: { label: `D`, at: [20, 8] } };
      dr = [[`b`, `d`, 2], [`c`, `b`, `−3`], [`a`, `b`, 4], [`a`, `c`, 5]];
      fr = `
bellman_ford(start):
    best[start] ← 0, all the others ← ∞
    repeat (number of nodes − 1) times:
        for each edge u → v, of weight w:
            if best[u] + w < best[v]:
                best[v] ← best[u] + w
    if any edge could still improve something:
        there is a negative cycle
`;
      pr = [`A`, `B`, `C`, `D`];
      mr = (e2, t2, n2, r2) => ({ rows: [{ label: `Pass`, value: e2 }, ...pr.map((e3, r3) => ({ label: e3, value: t2[r3], active: n2.includes(e3) }))], note: r2 });
      hr = { id: `bellman-ford`, title: `Bellman–Ford`, createScene: (e2) => U2(e2, { nodes: ur, edges: dr, directed: true }), cards: [q, J(fr), Y(`Best known distance from A`)], steps: [{ label: `A road that pays you`, kind: `Problem`, body: [`Dijkstra’s algorithm settles the nearest node and never looks at it again. Here it would settle B at 4, by the direct road.`, `But C to B costs −3. Going round by C costs 5 − 3 = 2. With a negative edge, a longer way round can turn out cheaper, and settling early is wrong.`], state: { lit: [`a`], say: { at: `b`, text: `4, or 2?` } }, facts: mr(`–`, [`–`, `–`, `–`, `–`], []) }, { label: `Settle nothing`, kind: `Setup`, body: [`<strong>Bellman–Ford</strong> makes no early decisions. Start the same way: A is 0, everything else infinity.`, `Then go through <em>every edge</em>, asking one question each time: does this edge give its far end a better distance? And do that whole pass again and again.`], state: { lit: [`a`], marks: { a: 0, b: `∞`, c: `∞`, d: `∞` } }, facts: mr(0, [0, `∞`, `∞`, `∞`], [`A`]), lines: [2] }, { label: `Pass one`, kind: `Pass`, body: [`B to D and C to B do nothing yet: B and C are still at infinity. A to B gives B a distance of 4. A to C gives C 5.`, `One pass, and everything one edge from A is known.`], state: { found: [`a`], lit: [`b`, `c`], marks: { a: 0, b: 4, c: 5, d: `∞` }, hot: [`a-b`, `a-c`] }, facts: mr(1, [0, 4, 5, `∞`], [`B`, `C`]), lines: [4, 5, 6] }, { label: `Pass two`, kind: `Pass`, body: [`B to D: 4 + 2 gives D a distance of 6. Then C to B: 5 − 3 = 2, which beats 4. B improves.`, `D’s 6 was worked out from B’s old distance, so it is now out of date. Nobody goes back to fix it. The next pass will.`], state: { found: [`a`], lit: [`b`, `d`], marks: { a: 0, b: 2, c: 5, d: 6 }, hot: [`c-b`, `b-d`] }, facts: mr(2, [0, 2, 5, 6], [`B`, `D`]), lines: [4, 5, 6] }, { label: `Pass three`, kind: `Pass`, body: [`B to D again: 2 + 2 = 4, better than 6. Nothing else changes.`, `Each pass pushes correct distances one edge further out. The cheapest way to D is three edges long, so it took three passes.`], state: { found: [`a`], lit: [`d`], marks: { a: 0, b: 2, c: 5, d: 4 }, hot: [`a-c`, `c-b`, `b-d`] }, facts: mr(3, [0, 2, 5, 4], [`D`]), lines: [4, 5, 6] }, { label: `Slow, but never fooled`, kind: `Result`, body: [`A cheapest route never needs more than (nodes − 1) edges, so that many passes is always enough.`, `Run one extra pass. If something <em>still</em> improves, there is a loop whose total is negative: go round it for ever and the cost keeps falling. Bellman–Ford is how you find that out.`], note: { title: `Cost`, icon: `bolt`, text: `O(V × E). Dijkstra is much faster, so use this only when an edge can be negative.` }, state: { found: [`a`, `b`, `c`, `d`], marks: { a: 0, b: 2, c: 5, d: 4 }, hot: [`a-c`, `c-b`, `b-d`], cold: [`a-b`] }, facts: mr(3, [0, 2, 5, 4], []), lines: [7, 8] }] };
      W2 = `∞`;
      gr = [[0, 3, 7, W2], [W2, 0, 1, W2], [W2, W2, 0, 2], [2, W2, W2, 0]];
      _r = [[0, 3, 7, W2], [W2, 0, 1, W2], [W2, W2, 0, 2], [2, 5, 9, 0]];
      vr = [[0, 3, 4, W2], [W2, 0, 1, W2], [W2, W2, 0, 2], [2, 5, 6, 0]];
      yr = [[0, 3, 4, 6], [W2, 0, 1, 3], [W2, W2, 0, 2], [2, 5, 6, 0]];
      br = [[0, 3, 4, 6], [5, 0, 1, 3], [4, 7, 0, 2], [2, 5, 6, 0]];
      xr = (e2) => Object.fromEntries(e2.flatMap((e3, t2) => e3.map((e4, n2) => [`${t2},${n2}`, e4])));
      Sr = [`0,0`, `1,1`, `2,2`, `3,3`];
      Cr = (e2) => e2.flat().filter((e3) => e3 !== W2).length - 4;
      wr = `
all_pairs(graph):
    dist[i][j] ← the road from i to j, or ∞
    dist[i][i] ← 0
    for each node k:              // one more stopover allowed
        for each node i:
            for each node j:
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] ← dist[i][k] + dist[k][j]
`;
      Tr = (e2, t2, n2) => ({ rows: [{ label: `Roads`, chips: [`A→B 3`, `A→C 7`, `B→C 1`, `C→D 2`, `D→A 2`].map((e3) => ({ text: e3 })) }, { label: `Stopovers allowed`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none`, tone: `quiet` }], active: true }, { label: `Pairs with a route`, detail: `of 12`, value: Cr(t2), meter: Cr(t2) / 12 }], note: n2 });
      Er = { id: `floyd-warshall`, title: `Floyd–Warshall`, createScene: (e2) => ci(e2, { rows: 4, cols: 4, across: [`A`, `B`, `C`, `D`], down: [`from A`, `from B`, `from C`, `from D`] }), cards: [q, J(wr), Y(`The search`)], steps: [{ label: `Every pair at once`, kind: `Problem`, body: [`Dijkstra and Bellman–Ford give the distances from <em>one</em> start. A route planner wants the whole table: from every town to every other.`, `Start with what is certain: the direct roads. Each row is where a journey starts and each column where it ends. No road means infinity.`], state: { values: xr(gr), dim: Sr, say: { at: `0,1`, text: `A to B: 3` } }, facts: Tr([], gr), lines: [2, 3] }, { label: `Allow one stopover`, kind: `Step`, body: [`Now let journeys pass through A. For each pair, compare what is in the table with going to A and on from there.`, `Only D has a road into A. D to A is 2 and A to B is 3, so D to B is 5. The same way, D to C is 2 + 7 = 9.`], state: { values: xr(_r), dim: Sr, lit: [`3,0`, `0,1`], found: [`3,1`, `3,2`], say: { at: `3,1`, text: `2 + 3 = 5` } }, facts: Tr([`A`], _r), lines: [4, 5, 6, 7, 8] }, { label: `Then a second`, kind: `Step`, body: [`Allow B as well. A to C was 7 by the direct road. Through B it is 3 + 1 = 4, so the 7 is replaced.`, `D to C improves too, from 9 to 6. That route goes D, A, B, C: it uses the stopover at A found a moment ago.`], state: { values: xr(vr), dim: Sr, lit: [`0,1`, `1,2`], found: [`0,2`, `3,2`], say: { at: `0,2`, text: `3 + 1 beats 7` } }, facts: Tr([`A`, `B`], vr), lines: [7, 8] }, { label: `And a third`, kind: `Step`, body: [`Allow C. A to C is 4 and C to D is 2, so A can reach D at last, for 6. B reaches D for 1 + 2 = 3.`, `Each round only ever asks one question of each pair: is it better to go through the new town?`], state: { values: xr(yr), dim: Sr, lit: [`0,2`, `2,3`], found: [`0,3`, `1,3`], say: { at: `0,3`, text: `4 + 2 = 6` } }, facts: Tr([`A`, `B`, `C`], yr), lines: [7, 8] }, { label: `The last town fills the table`, kind: `Step`, body: [`Allow D, the town with the road back to A. B to D is 3 and D to A is 2: B to A is 5. C gets to A for 4, and to B for 7.`, `Every town may now be a stopover, so every entry is a true shortest distance.`], state: { values: xr(br), dim: Sr, lit: [`1,3`, `3,0`], found: [`1,0`, `2,0`, `2,1`], say: { at: `1,0`, text: `3 + 2 = 5` } }, facts: Tr([`A`, `B`, `C`, `D`], br), lines: [7, 8] }, { label: `Three loops`, kind: `Result`, body: [`That is the whole algorithm: for each stopover, for each start, for each end, one comparison. It is dynamic programming, and the table after round k holds the best routes that use only the first k towns in between.`, `Negative roads are fine, as long as no loop has a negative total.`], note: { title: `Cost`, icon: `bolt`, text: `O(V³) time, O(V²) memory. Good up to a few hundred nodes; beyond that, run Dijkstra from each one.` }, state: { values: xr(br), dim: Sr }, facts: Tr([`A`, `B`, `C`, `D`], br) }] };
      Dr = { a: { label: `A`, at: [4, 0] }, b: { label: `B`, at: [0, 12] }, c: { label: `C`, at: [13, 5] }, d: { label: `D`, at: [13, 17] }, e: { label: `E`, at: [23, 1] }, f: { label: `F`, at: [23, 13] } };
      Or = [[`b`, `a`], [`d`, `c`], [`f`, `e`], [`c`, `a`], [`d`, `a`]];
      kr = [`b-a`, `d-c`, `f-e`];
      Ar = `
find(x):
    while x has a parent:
        x ← its parent
    return x                 // the root names the group

union(x, y):
    a ← find(x)
    b ← find(y)
    if a ≠ b: make a the parent of b

find, with path compression(x):
    root ← find(x)
    point everything on the way straight at root
    return root
`;
      jr = (e2, t2) => ({ rows: [{ label: `Groups`, chips: e2.map((e3) => ({ text: e3 })), active: true }, { label: `How many`, value: e2.length }], note: t2 });
      Mr = { id: `union-find`, title: `Union-Find`, createScene: (e2) => U2(e2, { nodes: Dr, edges: Or, directed: true }), cards: [q, J(Ar), Y(`Who is with whom`)], steps: [{ label: `Are these two connected?`, kind: `Problem`, body: [`Connections arrive one at a time: A with B, C with D… At any moment you may be asked whether two items are connected, directly or through others.`, `Searching the graph for every question is too slow. <strong>Union-find</strong> keeps track of the groups themselves. To begin with, every item is a group of one.`], state: { edges: [], found: [`a`, `b`, `c`, `d`, `e`, `f`] }, facts: jr([`A`, `B`, `C`, `D`, `E`, `F`], `Each item is its own group.`) }, { label: `Union`, kind: `Union`, body: [`To join two groups, point one item at the other. B now points at A; D at C; F at E.`, `An item that points at nothing is a <strong>root</strong>, and the root is the name of its group. Three roots, so three groups.`], state: { edges: kr, found: [`a`, `c`, `e`] }, facts: jr([`A B`, `C D`, `E F`]), lines: [6, 7, 8, 9] }, { label: `Find`, kind: `Find`, body: [`Which group is D in? Follow its arrow until there are no more: D leads to C, and C is a root. D’s group is C.`, `B’s arrow leads to A. Different roots, so B and D are <strong>not</strong> connected. That is the whole test.`], state: { edges: kr, found: [`a`, `c`, `e`], lit: [`d`], hot: [`d-c`], tour: [{ to: `d` }, { to: `c` }], say: { at: `c`, text: `D is in group C` } }, facts: jr([`A B`, `C D`, `E F`]), lines: [1, 2, 3, 4] }, { label: `Join two groups`, kind: `Union`, body: [`Now connect B and D. Find both roots, A and C, and point one at the other.`, `One arrow moved four items into the same group. Nobody was relabelled: B and D never pointed at each other, and they are connected all the same.`], state: { edges: [...kr, `c-a`], found: [`a`, `e`], hot: [`c-a`] }, facts: jr([`A B C D`, `E F`]), lines: [6, 7, 8, 9] }, { label: `The chains grow`, kind: `Find`, body: [`Ask about D again. Its path to the root is now two arrows long: D, C, A.`, `Every union can make some paths longer. Left alone, a group can become one long chain, and find slows to a walk.`], state: { edges: [...kr, `c-a`], found: [`a`, `e`], lit: [`d`, `c`], hot: [`d-c`, `c-a`], tour: [{ to: `d` }, { to: `c` }, { to: `a` }], say: { at: `a`, text: `D is in group A` } }, facts: jr([`A B C D`, `E F`]), lines: [1, 2, 3] }, { label: `Path compression`, kind: `Speed-up`, body: [`The fix costs almost nothing. Having walked from D to the root, point D <em>straight at it</em>. Next time, D is one step from the answer.`, `Each find flattens the path it used, so the trees stay shallow by themselves.`], note: { title: `Cost`, icon: `bolt`, text: `With this and one more small trick, find and union are as good as O(1) each.` }, state: { edges: [`b-a`, `f-e`, `c-a`, `d-a`], found: [`a`, `e`], lit: [`d`], hot: [`d-a`], say: { at: `d`, text: `one step from its root` } }, facts: jr([`A B C D`, `E F`], `Used for networks, clustering, and building spanning trees.`), lines: [11, 12, 13, 14] }] };
      Nr = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [9, 1] }, c: { label: `C`, at: [9, 15] }, d: { label: `D`, at: [19, 1] }, e: { label: `E`, at: [19, 15] } };
      Pr = [[`a`, `b`, 4], [`a`, `c`, 1], [`c`, `b`, 2], [`b`, `d`, 3], [`c`, `e`, 7], [`d`, `e`, 1]];
      Fr = `
spanning_tree(graph):
    sort the edges, cheapest first
    for each edge, in that order:
        if its two ends are not yet connected:
            keep the edge          // union
        // otherwise it would close a loop: skip it
    stop when every node is connected
`;
      Ir = [`A–C 1`, `D–E 1`, `C–B 2`, `B–D 3`, `A–B 4`, `C–E 7`];
      Lr = (e2, t2, n2, r2) => ({ rows: [{ label: `Edges, cheapest first`, chips: Ir.map((n3, r3) => ({ text: n3, tone: r3 < e2 ? `best` : t2.includes(r3) ? `quiet` : `` })) }, { label: `Cable laid`, value: n2, active: true }], note: r2 });
      Rr = { id: `minimum-spanning-trees`, title: `Minimum Spanning Trees`, createScene: (e2) => U2(e2, { nodes: Nr, edges: Pr }), cards: [q, J(Fr), Y(`Kruskal’s algorithm`)], steps: [{ label: `Connect everything, cheaply`, kind: `Problem`, body: [`Five towns need joining to one network. Cable can be laid along any road, at the cost shown. Which roads should be used so that every town is connected and the total is as small as possible?`, `The answer never contains a loop, since a loop always has one cable too many. So it is a tree that reaches every node: a <strong>minimum spanning tree</strong>.`], state: {}, facts: Lr(0, [], 0) }, { label: `Cheapest edge first`, kind: `Step`, body: [`Sort the roads by cost and take them in order. The two cheapest cost 1 each: A to C, and D to E. Neither closes a loop, so both are kept.`, `There are now two separate groups, and B on its own.`], state: { hot: [`a-c`, `d-e`], found: [`a`, `c`, `d`, `e`] }, facts: Lr(2, [], 2), lines: [2, 3, 4, 5] }, { label: `Keep taking the cheapest`, kind: `Step`, body: [`Next is C to B, at 2. B was not connected to anything, so the edge is kept. Then B to D, at 3: its ends are in different groups, so it joins them.`, `Every town can now reach every other.`], state: { hot: [`a-c`, `d-e`, `c-b`, `b-d`], found: [`a`, `b`, `c`, `d`, `e`] }, facts: Lr(4, [], 7), lines: [4, 5] }, { label: `Skip anything that closes a loop`, kind: `Step`, body: [`A to B costs 4, but A and B are already connected through C. Adding it would only make a loop. Skip it. The same goes for C to E.`, `“Are these two already connected?” is exactly what union-find answers, which is why the two are used together.`], state: { hot: [`a-c`, `d-e`, `c-b`, `b-d`], cold: [`a-b`, `c-e`], found: [`a`, `b`, `c`, `d`, `e`], say: { at: `b`, text: `A–B would close a loop` } }, facts: Lr(4, [4, 5], 7), lines: [6] }, { label: `The cheapest network`, kind: `Result`, body: [`Four edges join five towns, for a total of 7. No other choice of roads connects everything for less.`, `Always taking the cheapest safe edge is a <strong>greedy</strong> method, and here greed is provably right.`], note: { title: `Cost`, icon: `bolt`, text: `O(E log E), nearly all of it the sorting.` }, state: { hot: [`a-c`, `d-e`, `c-b`, `b-d`], cold: [`a-b`, `c-e`], found: [`a`, `b`, `c`, `d`, `e`] }, facts: Lr(4, [4, 5], 7, `n towns always need n − 1 cables.`), lines: [7] }] };
      zr = { a: { label: `A`, at: [0, 8] }, b: { label: `B`, at: [9, 1] }, c: { label: `C`, at: [9, 15] }, d: { label: `D`, at: [19, 1] }, e: { label: `E`, at: [19, 15] } };
      Br = [[`a`, `b`, 4], [`a`, `c`, 1], [`c`, `b`, 2], [`b`, `d`, 3], [`c`, `e`, 7], [`d`, `e`, 1]];
      Vr = `
prim(graph, start):
    tree ← { start }
    while some node is outside the tree:
        pick the cheapest edge that joins
            a node inside to a node outside
        add that edge, and its outside node,
            to the tree
`;
      Hr = (e2, t2, n2, r2) => ({ rows: [{ label: `In the tree`, chips: e2.map((e3) => ({ text: e3 })), active: true }, { label: `Edges kept`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }, { label: `Cost so far`, value: n2 }], note: r2 });
      Ur = [se, pe, ve, Ce, Oe, Ie, He, qe, et, lt, mt, St, Ot2, Ft, Vt, qt, $t, rn, un, wn, On, Mn, Ln, Un, Jn, rr, lr, hr, Er, Mr, Rr, { id: `prims-algorithm`, title: `Prim’s Algorithm`, createScene: (e2) => U2(e2, { nodes: zr, edges: Br }), cards: [q, J(Vr), Y(`The tree`)], steps: [{ label: `Grow one tree`, kind: `Concept`, body: [`Kruskal built the spanning tree out of the cheapest edges wherever they were, and let the pieces join up. <strong>Prim’s algorithm</strong> reaches the same tree another way: start from one node and grow outward.`, `At every step the tree is a single connected piece. The only question is which edge to grow along next.`], state: { found: [`a`], say: { at: `a`, text: `start anywhere` } }, facts: Hr([`A`], [], 0) }, { label: `The cheapest edge leaving the tree`, kind: `Step`, body: [`Two roads leave A: 4 to B, 1 to C. Take the cheaper, and C joins the tree.`, `The number over each outside node is the cheapest road linking it to the tree so far. B has just improved: 2 through C beats 4 from A. D cannot be reached yet.`], state: { found: [`a`, `c`], hot: [`a-c`], marks: { b: 2, d: `∞`, e: 7 }, lit: [`b`] }, facts: Hr([`A`, `C`], [`A–C 1`], 1), lines: [3, 4, 5, 6, 7] }, { label: `Again, from the whole tree`, kind: `Step`, body: [`The cheapest way out of the tree is now the 2 to B. Take it.`, `A–B is left with both ends inside, so it can never be used: it would only close a loop. Through B, D comes within reach at 3.`], state: { found: [`a`, `c`, `b`], hot: [`a-c`, `c-b`], cold: [`a-b`], marks: { d: 3, e: 7 }, lit: [`d`] }, facts: Hr([`A`, `C`, `B`], [`A–C 1`, `C–B 2`], 3), lines: [3, 4, 5, 6, 7] }, { label: `A better offer turns up`, kind: `Step`, body: [`D is nearer than E: 3 against 7. D joins.`, `And D has a road to E that costs only 1. E’s number drops from 7 to 1.`], state: { found: [`a`, `c`, `b`, `d`], hot: [`a-c`, `c-b`, `b-d`], cold: [`a-b`], marks: { e: 1 }, lit: [`e`] }, facts: Hr([`A`, `C`, `B`, `D`], [`A–C 1`, `C–B 2`, `B–D 3`], 6), lines: [3, 4, 5, 6, 7] }, { label: `Everyone is in`, kind: `Step`, body: [`E joins by the 1. No node is left outside, so the tree is finished: four edges, total cost 7.`, `It is exactly the tree Kruskal found. Both methods are guaranteed a cheapest tree. Where several trees tie they may pick different ones, but the total always comes out the same.`], state: { found: [`a`, `b`, `c`, `d`, `e`], hot: [`a-c`, `c-b`, `b-d`, `d-e`], cold: [`a-b`, `c-e`] }, facts: Hr([`A`, `C`, `B`, `D`, `E`], [`A–C 1`, `C–B 2`, `B–D 3`, `D–E 1`], 7) }, { label: `Dijkstra’s cousin`, kind: `Result`, body: [`Keep the outside nodes in a min-heap, ordered by their number, and each step is a pop followed by a few updates.`, `That is Dijkstra’s algorithm with one change. Dijkstra’s number is the distance from the <em>start</em>. Prim’s is the distance from the <em>tree</em>.`], note: { title: `Cost`, icon: `bolt`, text: `O(E log V) with a heap, the same as Kruskal. Prim needs no sorting and no union-find.` }, state: { found: [`a`, `b`, `c`, `d`, `e`], hot: [`a-c`, `c-b`, `b-d`, `d-e`], cold: [`a-b`, `c-e`] }, facts: Hr([`A`, `C`, `B`, `D`, `E`], [`A–C 1`, `C–B 2`, `B–D 3`, `D–E 1`], 7) }] }];
      G2 = -30;
      K = { x: -27.5, y: -55, w: 495, d: 137.5, r: 14 };
      q2 = { w: 38, d: 38, h: 38 };
      Wr = 50;
      Gr = -44;
      Kr2 = 16;
      qr = 34;
      Jr = 520;
      J2 = { y: 48, d: 18 };
      Y2 = { x: -137.5, y: 0, side: 82.5, h: 22, r: 8 };
      Yr = G2 + Y2.h;
      Xr = [0, 0, 700, 376];
      Zr = [213, 76];
      Qr = { ease: `drop`, dur: 480, land: 0.11 };
      $r = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      X2 = { ease: `inOut`, dur: 900, arc: 58 };
      ei = { ease: `inOut`, dur: 520, arc: 22, land: 0.07 };
      Z = (e2) => 1 + e2 * Wr;
      ti = (...e2) => e2.filter(Boolean).join(` `);
      ii = (e2) => (t2) => {
        let n2 = document.createElement(`section`);
        n2.className = `card search-card`, n2.innerHTML = `
    <header class="search-card__head">
      <h2 class="card__title">${S(`Search space`)}</h2>
      <span class="chip chip--tag" data-looks></span>
    </header>
    <ol class="search-card__cells">${e2.map((e3) => `<li>${e3}</li>`).join(``)}</ol>
    <p class="search-card__count"><strong data-left></strong> <span data-caption></span></p>
    <ol class="search-card__trail" aria-hidden="true"></ol>`;
        let r2 = [...n2.querySelectorAll(`.search-card__cells li`)], i = n2.querySelector(`.search-card__trail`);
        function a2(a3) {
          let { steps: o2 } = t2.lesson, { out: s2 = [], mid: c2 = null, found: l2 = null, looks: u2 = 0 } = o2[a3].search, d2 = e2.length - s2.length;
          r2.forEach((e3, t3) => {
            e3.classList.toggle(`is-out`, s2.includes(t3)), e3.classList.toggle(`is-mid`, t3 === c2 && t3 !== l2), e3.classList.toggle(`is-found`, t3 === l2);
          }), n2.querySelector(`[data-looks]`).textContent = S(u2 === 1 ? `{n} look` : `{n} looks`, { n: u2 }), n2.querySelector(`[data-left]`).textContent = d2, n2.querySelector(`[data-caption]`).textContent = l2 === null ? d2 === e2.length ? S(`of {n} could be it`, { n: e2.length }) : S(`of {n} still possible`, { n: e2.length }) : S(`left, and it is the one`);
          let f2 = [];
          for (let t3 of o2.slice(0, a3 + 1)) {
            let n3 = e2.length - (t3.search.out?.length ?? 0);
            n3 !== f2[f2.length - 1] && f2.push(n3);
          }
          i.innerHTML = f2.map((e3) => `<li>${e3}</li>`).join(``);
        }
        return { el: n2, update: a2 };
      };
      ai = [{ items: `9`, looks: 4 }, { items: `1,000`, looks: 10 }, { items: `1 million`, looks: 20 }, { items: `1 billion`, looks: 30 }];
      si = [4, 9, 15, 21, 28, 34, 42, 51, 60];
      ci2 = 34;
      li = [0, 1, 2, 3, 4];
      ui = [0, 1, 2, 3, 4, 6, 7, 8];
      di = { id: `binary-search`, title: `Binary Search`, createScene: (e2) => ri(e2, { values: si, target: ci2 }), cards: [q, ii(si), oi], steps: [{ label: `A sorted shelf`, kind: `Concept`, body: [`Nine numbers, in order from smallest to largest. We want to know where <strong>34</strong> is.`, `Checking every block from the left would get there in the end. Because the shelf is sorted, we can do far better.`], note: { title: `Needs`, icon: `alert`, text: `Binary search only works when the data is sorted.` }, state: {}, search: { looks: 0 } }, { label: `Look in the middle`, kind: `Compare`, body: [`Mark the whole shelf as the search window, from <strong>low</strong> to <strong>high</strong>, and hold 34 up against the block in the middle.`, `It is 28. That is less than 34.`], note: { title: `So`, text: `On a sorted shelf, everything to the left of 28 is smaller still. 34 cannot be there.` }, state: { low: 0, high: 8, mid: 4, say: `28 < 34` }, search: { mid: 4, looks: 1 } }, { label: `Throw away half`, kind: `Narrow`, body: [`28 and everything to its left is ruled out in one go. Move <strong>low</strong> to just past the middle.`, `The window is now four blocks wide.`], note: { title: `Notice`, text: `One look removed five candidates. Checking one by one, it would have removed one.` }, state: { low: 5, high: 8, out: li, over: 4 }, search: { out: li, looks: 1 } }, { label: `Middle again`, kind: `Compare`, body: [`Do exactly the same thing on what is left. The middle of the window is now 42.`, `That is more than 34, so 42 and everything to its right is too big.`], note: { title: `Notice`, text: `That hop was half as long as the first. The next will be half as long again.` }, state: { low: 5, high: 8, out: li, mid: 6, say: `42 > 34` }, search: { out: li, mid: 6, looks: 2 } }, { label: `And the other side`, kind: `Narrow`, body: [`Move <strong>high</strong> to just before the middle. Low and high now point at the same block.`, `One candidate is left.`], state: { low: 5, high: 5, out: ui, over: 6 }, search: { out: ui, looks: 2 } }, { label: `Found`, kind: `Result`, body: [`Hold it up one last time: <strong>34 = 34</strong>. Found at index 5, after three looks.`, `Had it been some other number, the window would have closed with nothing in it, and we would know 34 is not on the shelf.`], note: { title: `Compare`, text: `Going one by one from the left would have taken six looks.` }, state: { low: 5, high: 5, out: ui, mid: 5, found: 5, say: `34 = 34`, claimed: true }, search: { out: ui, found: 5, looks: 3 } }, { label: `Why it is fast`, kind: `Cost`, body: [`Every look halves the window. So the number of looks depends on how many times you can halve n before one block is left: <strong>O(log n)</strong>.`, `Double the length of the shelf and the search needs just one more look.`], note: { title: `Scale`, icon: `bolt`, text: `A million sorted items never take more than 20 looks.` }, state: { found: 5, claimed: true }, search: { found: 5, looks: 3, scale: true } }] };
      fi = 5;
      pi = [false, false, true, true, true, true, true, true];
      mi = Object.fromEntries(pi.map((e2, t2) => [`t${t2 + fi}`, e2 ? `yes` : `no`]));
      hi = null;
      gi = (...e2) => pi.map((t2, n2) => e2.includes(n2 + fi) ? `t${n2 + fi}` : hi);
      _i = pi.map((e2, t2) => `t${t2 + fi}`);
      vi = `
smallest_that_works(lo, hi):
    while lo < hi:
        mid ← halfway between lo and hi
        if works(mid):
            hi ← mid          // mid may be the answer
        else:
            lo ← mid + 1      // mid is too small
    return lo

works(size):
    load the parcels in order, starting a new
        trip when the next one will not fit
    return trips used ≤ trips allowed
`;
      yi = (e2, t2, n2) => ({ rows: [{ label: `Parcels`, detail: `in this order`, chips: [{ text: 5 }, { text: 3 }, { text: 4 }] }, { label: `Trips allowed`, value: 2 }, { label: `Could still be`, value: e2, active: true }, { label: `Sizes tested`, chips: t2.length ? t2.map(([e3, t3]) => ({ text: e3, tone: t3 ? `best` : `quiet` })) : [{ text: `none`, tone: `quiet` }] }], note: n2 });
      bi = { id: `binary-search-on-answer`, title: `Binary Search on the Answer`, createScene: (e2) => Kr(e2, { values: mi, cells: 8, face: (e3) => e3 + fi, markers: [`lo`, `hi`] }), cards: [q, J(vi), Y(`The search`)], steps: [{ label: `No array to search`, kind: `Problem`, body: [`Three parcels weighing 5, 3 and 4 must go out in order, in at most two trips. What is the <strong>smallest lorry</strong> that can do it?`, `It must hold the biggest parcel, so at least 5. A lorry of 12 takes everything at once. The answer is somewhere in the row 5 to 12, and nothing in the problem is sorted.`], state: { key: `a1`, row: gi(), marks: { lo: 0, hi: 7 } }, facts: yi(`5 to 12`, []) }, { label: `Guess the middle and check`, kind: `Step`, body: [`Finding the best size directly is awkward. <em>Checking</em> one size is easy: load parcels until the next will not fit, then start a new trip.`, `Try 8. First trip 5 + 3, second trip 4. Two trips: it works. So anything bigger works too, and hi comes down to 8.`], state: { key: `a2`, row: gi(8), marks: { lo: 0, hi: 3 }, lit: [`t8`], bands: [[0, 3]], say: { over: 3, text: `5+3, then 4` } }, facts: yi(`5 to 8`, [[8, true]]), lines: [3, 4, 5] }, { label: `Too small`, kind: `Step`, body: [`Middle of 5 to 8: try 6. Trip one takes 5, trip two takes 3, and 4 is left over. Three trips: it fails.`, `So anything smaller fails too. lo moves past it, to 7.`], state: { key: `a3`, row: gi(8, 6), marks: { lo: 2, hi: 3 }, lit: [`t6`], dim: [`t8`], bands: [[2, 3]], say: { over: 1, text: `5, 3, 4: three trips` } }, facts: yi(`7 to 8`, [[8, true], [6, false]]), lines: [6, 7] }, { label: `Closing in`, kind: `Step`, body: [`Try 7. Trip one takes 5, trip two takes 3 + 4. It works, so hi comes down to 7.`, `lo and hi now meet. The smallest lorry is 7, found with three checks.`], state: { key: `a4`, row: gi(8, 6, 7), marks: { lo: 2, hi: 2 }, found: [`t7`], dim: [`t8`, `t6`], bands: [[2, 2]], say: { over: 2, text: `5, then 3+4` } }, facts: yi(`7`, [[8, true], [6, false], [7, true]]), lines: [4, 5, 8] }, { label: `The sorted row was hidden`, kind: `Why it works`, body: [`Write down the answer to “does this size work?” for every size, and the row reads no, no, yes, yes, yes… All the noes come first, then all the yeses.`, `That is a sorted row. Binary search needs nothing more: it is looking for the place where no turns into yes.`], state: { key: `a5`, row: _i, found: [`t7`], dim: [`t5`, `t6`], marks: { lo: 2, hi: 2 } }, facts: yi(`7`, [[8, true], [6, false], [7, true]], `Never worked out: 5, 9, 10, 11, 12.`) }, { label: `Smallest that works`, kind: `Pattern`, body: [`Look for this shape: “the smallest X such that…” or “the largest X such that…”, where a check is easy and making X bigger can only help.`, `The slowest speed that still arrives on time. The largest gap you can keep between items. The smallest page size that fits a book into k volumes.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) per check, and log(range) checks: O(n log range) in all.` }, state: { key: `a6`, row: _i, found: [`t7`], dim: [`t5`, `t6`] }, facts: yi(`7`, [[8, true], [6, false], [7, true]]) }] };
      xi = { v5: 5, v2: 2, v8: 8, v3: 3, v1: 1, v6: 6 };
      Si = [`v5`, `v2`, `v8`, `v3`, `v1`, `v6`];
      Ci = [`v1`, `v2`, `v3`, `v5`, `v6`, `v8`];
      wi = `
selection_sort(a):
    for i from the first cell to the last:
        find the smallest item from i onwards
        swap it into cell i

insertion_sort(a):
    for each item, from the second onwards:
        lift it out
        shift every bigger item before it one cell right
        put it down in the gap
`;
      Ti = (e2, t2, n2) => ({ rows: [{ label: `Method`, value: e2, active: true }, { label: `In order so far`, detail: `of 6`, value: t2, meter: t2 / 6 }], note: n2 });
      Ei = { id: `simple-sorts`, title: `Simple Sorts`, createScene: (e2) => Kr(e2, { values: xi, cells: 6, markers: [`min`] }), cards: [q, J(wi), Y(`Progress`)], steps: [{ label: `Put them in order`, kind: `Problem`, body: [`Six numbers, in no order. Sorting is one of the oldest problems in computing, and a sorted array is what makes binary search possible.`, `The simple sorts all work the same way: grow a sorted part at one end, one item at a time. They are easy to write and easy to trust.`], state: { key: `s1`, row: Si }, facts: Ti(`–`, 0) }, { label: `Selection: find the smallest`, kind: `Selection sort`, body: [`Look at every item and remember the smallest seen so far: 5, then 2, then 1. Swap it into the first cell.`, `Cell 0 now holds the right value for good. It is never looked at again.`], state: { key: `s2`, after: `s1`, row: [`v1`, `v2`, `v8`, `v3`, `v5`, `v6`], script: [{ look: [`v5`], mark: { min: 0 } }, { look: [`v2`], mark: { min: 1 } }, { look: [`v8`] }, { look: [`v3`] }, { look: [`v1`], mark: { min: 4 } }, { look: [`v6`] }, { swap: [`v5`, `v1`] }], bands: [[0, 0]], found: [`v1`] }, facts: Ti(`selection`, 1), lines: [3, 4] }, { label: `Then the next smallest`, kind: `Selection sort`, body: [`Do the same with what is left. The smallest of the rest is 2, already in place. After it comes 3, which swaps with 8.`, `Each pass scans everything that is not yet sorted, and fixes exactly one more cell.`], state: { key: `s3`, after: `s2`, row: [`v1`, `v2`, `v3`, `v8`, `v5`, `v6`], script: [{ look: [`v2`], mark: { min: 1 }, note: `2: already in place` }, { look: [`v8`], mark: { min: 2 } }, { look: [`v3`], mark: { min: 3 } }, { swap: [`v8`, `v3`] }], bands: [[0, 2]], found: [`v1`, `v2`, `v3`] }, facts: Ti(`selection`, 3), lines: [2, 3, 4] }, { label: `Until nothing is left`, kind: `Selection sort`, body: [`Two more swaps and the row is sorted.`, `Six items took six passes, and each pass looked at everything unsorted: 5 + 4 + 3 + 2 + 1 comparisons. Double the items and that is four times the work.`], note: { title: `Cost`, icon: `bolt`, text: `O(n²) comparisons, always. At most n swaps, which is the one thing it is good at.` }, state: { key: `s4`, after: `s3`, row: Ci, script: [{ swap: [`v8`, `v5`] }, { swap: [`v8`, `v6`] }], bands: [[0, 5]], found: Ci }, facts: Ti(`selection`, 6, `15 comparisons for 6 items.`) }, { label: `Insertion: a sorted part`, kind: `Insertion sort`, body: [`Start again with the same six, and a different idea. Treat the first item as a sorted list of one.`, `Then take the items one at a time and slot each into its place in that list. It is how most people sort a hand of cards.`], state: { key: `s5`, row: Si, bands: [[0, 0]], say: { over: 0, text: `sorted, so far` } }, facts: Ti(`insertion`, 1) }, { label: `Lift, shift, drop`, kind: `Insertion sort`, body: [`Take 2. It is smaller than 5, so lift it out, slide 5 one cell to the right, and put 2 down in the gap.`, `The sorted part is now two long.`], state: { key: `s6`, after: `s5`, row: [`v2`, `v5`, `v8`, `v3`, `v1`, `v6`], script: [{ look: [`v2`], note: `2 < 5` }, { lift: `v2` }, { shift: `v5` }, { hop: `v2` }], bands: [[0, 1]] }, facts: Ti(`insertion`, 2), lines: [8, 9, 10] }, { label: `Only as far as needed`, kind: `Insertion sort`, body: [`8 is already bigger than everything before it: one comparison, no moves. 3 has to go back past 8 and 5, and stops when it meets 2.`, `An item only travels as far as it is out of place.`], state: { key: `s7`, after: `s6`, row: [`v2`, `v3`, `v5`, `v8`, `v1`, `v6`], script: [{ look: [`v8`], note: `8 > 5: stays` }, { look: [`v3`], note: `3 < 8` }, { lift: `v3` }, { shift: `v8` }, { shift: `v5` }, { hop: `v3` }], bands: [[0, 3]] }, facts: Ti(`insertion`, 4), lines: [9] }, { label: `Simple, and sometimes right`, kind: `Compare`, body: [`1 travels all the way to the front; 6 moves back one place. Sorted.`, `In the worst case insertion sort is O(n²) too. But on data that is already nearly sorted it does almost nothing, close to O(n), which is why real sorting libraries use it for small or nearly sorted pieces.`], note: { title: `Also`, text: `Bubble sort, which swaps neighbours that are out of order, is the third simple sort. It is O(n²) and rarely the best choice.` }, state: { key: `s8`, after: `s7`, row: Ci, script: [{ lift: `v1` }, { shift: `v8`, to: 4 }, { shift: `v5` }, { shift: `v3` }, { shift: `v2` }, { hop: `v1` }, { lift: `v6` }, { shift: `v8` }, { hop: `v6` }], bands: [[0, 5]], found: Ci }, facts: Ti(`insertion`, 6) }] };
      Di = [5, 2, 8, 3, 7, 1, 6, 4];
      Oi = Object.fromEntries(Di.map((e2) => [`v${e2}`, e2]));
      ki = (...e2) => e2.map((e3) => e3 ? `v${e3}` : null);
      Ai = (e2) => Array.from({ length: e2 }, (e3, t2) => [`v${t2 + 1}`]);
      ji = [[0, 3], [4, 7]];
      Mi = `
merge_sort(a):
    if a has fewer than two items: return a
    left ← merge_sort(the first half)
    right ← merge_sort(the second half)
    return merge(left, right)

merge(left, right):
    while both have items:
        move the smaller of their front items to the output
    move whatever is left over to the output
`;
      Ni = (e2, t2) => ({ rows: [{ label: `Moved to the output`, detail: `of 8`, value: e2, meter: e2 / 8, active: true }, { label: `Levels of halving`, detail: `8 → 4 → 2 → 1`, value: 3 }, { label: `Moves per level`, value: 8 }], note: t2 });
      Pi = { id: `merge-sort`, title: `Merge Sort`, createScene: (e2) => Kr(e2, { values: Oi, cells: 8, behind: { cells: 8 } }), cards: [q, J(Mi), Y(`The work`)], steps: [{ label: `Divide and conquer`, kind: `Idea`, body: [`The simple sorts take about n² steps. <strong>Merge sort</strong> does much better, with an idea borrowed from recursion: a big sorting problem is two smaller sorting problems.`, `Sort the left half. Sort the right half. Then combine two sorted halves into one, which turns out to be easy.`], state: { key: `m1`, row: ki(...Di) }, facts: Ni(0) }, { label: `Split in half`, kind: `Divide`, body: [`Cut the row down the middle. Nothing is compared and nothing moves: the split is just two index ranges.`, `Each half is a smaller copy of the original problem.`], state: { key: `m2`, row: ki(...Di), bands: ji }, facts: Ni(0), lines: [3, 4] }, { label: `Sort each half the same way`, kind: `Recurse`, body: [`Each half is sorted by merge sort itself: split again, and again, until the pieces are one item long. A single item is already sorted. That is the base case.`, `Trust the recursion for now. What comes back is two sorted halves: 2 3 5 8 and 1 4 6 7.`], state: { key: `m3`, row: ki(2, 3, 5, 8, 1, 4, 6, 7), bands: ji }, facts: Ni(0, `Each half is in order. The whole row is not.`), lines: [2, 3, 4] }, { label: `Merge: compare the fronts`, kind: `Merge`, body: [`Now the real work. The smallest item overall must be at the front of one half or the other, so compare just those two: 1 beats 2. Move it to the output.`, `Again: 2 against 4. Each move takes one comparison.`], state: { key: `m4`, after: `m3`, row: ki(0, 3, 5, 8, 0, 4, 6, 7), piles: Ai(2), script: [{ look: [`v2`, `v1`], note: `1 < 2` }, { hop: `v1` }, { look: [`v2`, `v4`], note: `2 < 4` }, { hop: `v2` }], bands: ji }, facts: Ni(2), lines: [8, 9] }, { label: `Keep taking the smaller`, kind: `Merge`, body: [`3, then 4, then 5, 6 and 7. Every time, only the two front items are looked at, because each half is already in order.`, `The second half has run out.`], state: { key: `m5`, after: `m4`, row: ki(0, 0, 0, 8, 0, 0, 0, 0), piles: Ai(7), script: [{ hop: `v3` }, { hop: `v4` }, { hop: `v5` }, { hop: `v6` }, { hop: `v7` }], bands: ji }, facts: Ni(7), lines: [8, 9] }, { label: `n log n`, kind: `Result`, body: [`With one half empty, whatever is left in the other goes straight across. Eight items merged with eight moves.`, `Every level of splitting needs one such pass over all n items, and halving 8 down to 1 takes 3 levels: log₂ n of them. So the whole sort is n × log n, on any input.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) always. The price is the second row: O(n) extra space.` }, state: { key: `m6`, after: `m5`, row: ki(0, 0, 0, 0, 0, 0, 0, 0), piles: Ai(8), script: [{ hop: `v8` }], found: Di.map((e2) => `v${e2}`) }, facts: Ni(8, `For a million items: 20 levels, not a million passes.`), lines: [10] }] };
      Fi = [5, 2, 8, 3, 7, 1, 6, 4];
      Ii = Object.fromEntries(Fi.map((e2) => [`v${e2}`, e2]));
      Li = (...e2) => e2.map((e3) => `v${e3}`);
      Ri = Li(1, 2, 3, 4, 5, 6, 7, 8);
      zi = `
quick_sort(a):
    if a has fewer than two items: return
    p ← partition(a)
    quick_sort(everything before p)
    quick_sort(everything after p)

partition(a):
    pivot ← the last item
    i ← the first cell
    for each item before the pivot, at j:
        if it is smaller than the pivot:
            swap it into cell i, and move i along
    swap the pivot into cell i
    return i
`;
      Bi = (e2, t2, n2) => ({ rows: [{ label: `Pivot`, value: 4, active: true }, { label: `Smaller, on its left`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }, { label: `Bigger, on its right`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }], note: n2 });
      Vi = { id: `quick-sort`, title: `Quick Sort`, createScene: (e2) => Kr(e2, { values: Ii, cells: 8, markers: [`i`, `j`] }), cards: [q, J(zi), Y(`Around the pivot`)], steps: [{ label: `Pick a pivot`, kind: `Idea`, body: [`Merge sort splits blindly and does its work when combining. <strong>Quick sort</strong> does the work first: it splits <em>by value</em>, so that no combining is needed.`, `Choose one item as the <strong>pivot</strong>, here the last, 4. The aim is to get everything smaller to its left and everything bigger to its right.`], state: { key: `q1`, row: Li(...Fi), found: [`v4`], say: { over: 7, text: `the pivot` } }, facts: Bi([], []), lines: [8] }, { label: `Smaller ones go left`, kind: `Partition`, body: [`Scan along with j. Cell i marks where the next small item should go. 5 is bigger than the pivot: leave it. 2 is smaller: swap it into cell i, and move i along.`], state: { key: `q2`, after: `q1`, row: Li(2, 5, 8, 3, 7, 1, 6, 4), script: [{ look: [`v5`], mark: { i: 0, j: 0 }, note: `5 > 4: leave it` }, { look: [`v2`], mark: { j: 1 }, note: `2 < 4: goes left` }, { swap: [`v5`, `v2`] }], marks: { i: 1, j: 1 }, found: [`v4`], lit: [`v2`] }, facts: Bi([2], [5]), lines: [9, 10, 11, 12] }, { label: `Keep scanning`, kind: `Partition`, body: [`8 stays. 3 is small: swap it into cell i. 7 stays. 1 is small: swap. 6 stays.`, `Everything before i is now smaller than the pivot, and everything from i up to the pivot is bigger. Neither side is sorted, and that is fine.`], state: { key: `q3`, after: `q2`, row: Li(2, 3, 1, 5, 7, 8, 6, 4), script: [{ look: [`v8`], mark: { j: 2 } }, { look: [`v3`], mark: { j: 3 }, note: `3 < 4` }, { swap: [`v5`, `v3`] }, { look: [`v7`], mark: { i: 2, j: 4 } }, { look: [`v1`], mark: { j: 5 }, note: `1 < 4` }, { swap: [`v8`, `v1`] }, { look: [`v6`], mark: { i: 3, j: 6 } }], marks: { i: 3, j: 6 }, found: [`v4`], lit: [`v2`, `v3`, `v1`] }, facts: Bi([2, 3, 1], [5, 7, 8, 6]), lines: [10, 11, 12] }, { label: `The pivot drops into place`, kind: `Partition`, body: [`Finally swap the pivot into cell i, between the two groups.`, `4 is now exactly where it will be in the sorted row: three smaller items before it, four bigger after. It never moves again.`], state: { key: `q4`, after: `q3`, row: Li(2, 3, 1, 4, 7, 8, 6, 5), script: [{ swap: [`v5`, `v4`] }], found: [`v4`], lit: [`v2`, `v3`, `v1`], bands: [[3, 3]], say: { over: 3, text: `in its final place` } }, facts: Bi([2, 3, 1], [7, 8, 6, 5]), lines: [13, 14] }, { label: `The same again, each side`, kind: `Recurse`, body: [`Now sort the left group and the right group in the same way: pick a pivot, partition, repeat. Each partition puts one more item in its final place and leaves two smaller problems.`, `When the pieces are down to one item, the whole row is sorted. Nothing has to be merged.`], state: { key: `q5`, row: Ri, found: Ri, bands: [[0, 7]] }, facts: Bi([1, 2, 3], [5, 6, 7, 8]), lines: [3, 4, 5] }, { label: `Fast, usually`, kind: `Cost`, body: [`When the pivot lands near the middle, the row halves each time: log n levels of n work, like merge sort, but in place and with less copying. In practice it is often the fastest sort there is.`, `When the pivot is always the smallest or biggest, one side is empty and nothing halves. On a row that is already sorted, “pick the last item” does exactly that.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) on average, O(n²) at worst. Picking the pivot at random makes the worst case vanishingly unlikely.` }, state: { key: `q6`, row: Ri, found: Ri, bands: [[0, 7]], say: { over: 3, text: `sorted in place` } }, facts: Bi([1, 2, 3], [5, 6, 7, 8], `No second row was needed.`) }] };
      Hi = [5, 2, 8, 3, 7, 1, 6, 4];
      Ui = Object.fromEntries(Hi.map((e2) => [`v${e2}`, e2]));
      Wi = (...e2) => e2.map((e3) => `v${e3}`);
      Gi = `
select(a, k):
    p ← partition(a)        // as in quick sort
    if p = k: return a[p]
    if k < p:
        return select(the part before p, k)
    return select(the part after p, k)
`;
      Ki = (e2, t2, n2, r2) => ({ rows: [{ label: `Looking for`, detail: `the 2nd smallest`, value: `cell 1` }, { label: `Pivot landed in`, value: e2 }, { label: `Still searching`, value: t2, active: true }, { label: `Items looked at`, value: n2 }], note: r2 });
      qi = { id: `quickselect`, title: `Quickselect`, createScene: (e2) => Kr(e2, { values: Ui, cells: 8 }), cards: [q, J(Gi), Y(`The search`)], steps: [{ label: `One item, not the whole order`, kind: `Problem`, body: [`Which is the 2nd smallest of these? Or the median? You could sort the row and read off the cell, but that does far more work than the question asks for.`, `In a sorted row the 2nd smallest sits in cell 1. The only thing that matters is what ends up in that one cell.`], state: { key: `s1`, row: Wi(...Hi), bands: [[1, 1]], say: { over: 1, text: `what belongs here?` } }, facts: Ki(`–`, `cells 0 to 7`, 0) }, { label: `Partition once`, kind: `Step`, body: [`Do one quick sort partition around the last item, 4. Smaller items go to its left, bigger to its right, and 4 drops into cell 3.`, `That is 4’s final cell. So 4 is the 4th smallest, without anything having been sorted.`], state: { key: `s2`, after: `s1`, row: Wi(2, 3, 1, 4, 7, 8, 6, 5), script: [{ swap: [`v5`, `v2`] }, { swap: [`v5`, `v3`] }, { swap: [`v8`, `v1`] }, { swap: [`v5`, `v4`] }], found: [`v4`], say: { over: 3, text: `the 4th smallest` } }, facts: Ki(`cell 3`, `cells 0 to 7`, 8), lines: [2] }, { label: `Throw one side away`, kind: `Step`, body: [`Cell 1 is to the left of cell 3. So the answer is one of the three items on the left.`, `Quick sort would now sort <em>both</em> sides. Quickselect drops the right side for good: five items it will never look at again.`], state: { key: `s3`, row: Wi(2, 3, 1, 4, 7, 8, 6, 5), dim: [`v4`, `v7`, `v8`, `v6`, `v5`], bands: [[0, 2]], say: { over: 1, text: `it is in here` } }, facts: Ki(`cell 3`, `cells 0 to 2`, 8), lines: [4, 5] }, { label: `Partition what is left`, kind: `Step`, body: [`Same again on those three, around the last one, 1. Nothing is smaller, so 1 swaps into cell 0.`, `Cell 1 is to its right this time. Two items left.`], state: { key: `s4`, after: `s3`, row: Wi(1, 3, 2, 4, 7, 8, 6, 5), script: [{ swap: [`v2`, `v1`] }], found: [`v1`], dim: [`v4`, `v7`, `v8`, `v6`, `v5`], bands: [[1, 2]] }, facts: Ki(`cell 0`, `cells 1 to 2`, 11), lines: [2, 6] }, { label: `The pivot lands on the cell`, kind: `Found`, body: [`Partition the last two around 2. It swaps into cell 1: exactly the cell being asked about.`, `The 2nd smallest is 2. The right side of the row is still a jumble, and it does not matter.`], state: { key: `s5`, after: `s4`, row: Wi(1, 2, 3, 4, 7, 8, 6, 5), script: [{ swap: [`v3`, `v2`] }], found: [`v2`], dim: [`v1`, `v3`, `v4`, `v7`, `v8`, `v6`, `v5`], bands: [[1, 1]], say: { over: 1, text: `2nd smallest` } }, facts: Ki(`cell 1`, `found`, 13), lines: [3] }, { label: `Half the work each time`, kind: `Result`, body: [`Each round looks only at what survived the last: 8 items, then 3, then 2. On average the pile halves, and n + n/2 + n/4 + … never reaches 2n.`, `Like quick sort, a run of bad pivots makes it slow. Picking the pivot at random makes that very unlikely.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) on average, against O(n log n) to sort first. O(n²) at worst.` }, state: { key: `s6`, row: Wi(1, 2, 3, 4, 7, 8, 6, 5), found: [`v2`], dim: [`v7`, `v8`, `v6`, `v5`] }, facts: Ki(`cell 1`, `found`, 13, `Sorting would have looked at about 24.`) }] };
      Ji = { ca: 3, cb: 1, cc: 4, cd: 1, ce: 0, cf: 3, r32: 32, r15: 15, r23: 23, r51: 51, r12: 12, r35: 35 };
      Yi = [null, null, null, null, null, null];
      Xi = (...e2) => e2.map((e3) => ({ hop: e3 }));
      Zi = `
counting_sort(a):
    for each item x in a:
        put x in bucket x
    read the buckets back in order

radix_sort(a):
    for each digit, from the last to the first:
        put each item in the bucket for that digit,
            keeping the order they arrive in
        read the buckets back in order
`;
      Qi = (e2, t2, n2) => ({ rows: [{ label: `Comparisons`, value: e2, active: true }, { label: `Moves`, value: t2 }], note: n2 });
      $i = { id: `counting-radix-sort`, title: `Counting & Radix Sort`, createScene: (e2) => Kr(e2, { values: Ji, cells: 6, behind: { cells: 6, rows: 2 } }), cards: [q, J(Zi), Y(`The work`)], steps: [{ label: `Sorting without comparing`, kind: `Idea`, body: [`Every sort so far works by comparing two items, and no such sort can beat n log n. But comparing is not the only way.`, `If the items are small whole numbers, a number can be used as an <em>address</em>. Behind the row is a bucket for each possible value, 0 to 5.`], state: { key: `c1`, row: [`ca`, `cb`, `cc`, `cd`, `ce`, `cf`] }, facts: Qi(0, 0) }, { label: `Each to its own bucket`, kind: `Counting sort`, body: [`Take the items in order and drop each into the bucket with its number. 3 goes to bucket 3, 1 to bucket 1.`, `No item is ever compared with another. Each one knows where it belongs.`], state: { key: `c2`, after: `c1`, row: Yi, piles: [[`ce`], [`cb`, `cd`], [], [`ca`, `cf`], [`cc`], []], script: Xi(`ca`, `cb`, `cc`, `cd`, `ce`, `cf`) }, facts: Qi(0, 6), lines: [2, 3] }, { label: `Read the buckets back`, kind: `Counting sort`, body: [`Now empty the buckets from left to right. The values come out in order, because the buckets <em>are</em> in order.`, `Two passes, and the work depends on the number of items plus the number of buckets, not on n log n.`], note: { title: `Cost`, icon: `bolt`, text: `O(n + k) for n items and k possible values. Only sensible when k is small.` }, state: { key: `c3`, after: `c2`, row: [`ce`, `cb`, `cd`, `ca`, `cf`, `cc`], script: Xi(`ce`, `cb`, `cd`, `ca`, `cf`, `cc`), found: [`ce`, `cb`, `cd`, `ca`, `cf`, `cc`] }, facts: Qi(0, 12), lines: [4] }, { label: `Bigger numbers`, kind: `Radix sort`, body: [`These numbers go up to 51. One bucket per possible value would mean dozens of buckets, mostly empty, and for bigger numbers, millions.`, `<strong>Radix sort</strong> keeps the six buckets and sorts by one digit at a time instead.`], state: { key: `c4`, row: [`r32`, `r15`, `r23`, `r51`, `r12`, `r35`] }, facts: Qi(0, 0) }, { label: `By the last digit`, kind: `Radix sort`, body: [`First pass: ignore the tens and bucket each number by its <em>last</em> digit. 32 goes to bucket 2, 15 to bucket 5.`, `Where two share a bucket, the one that arrived first stays in front: 32 ahead of 12.`], state: { key: `c5`, after: `c4`, row: Yi, piles: [[], [`r51`], [`r32`, `r12`], [`r23`], [], [`r15`, `r35`]], script: Xi(`r32`, `r15`, `r23`, `r51`, `r12`, `r35`) }, facts: Qi(0, 6), lines: [7, 8, 9] }, { label: `Read them back`, kind: `Radix sort`, body: [`Empty the buckets in order, front of each bucket first. The row is now sorted by last digit: 1, 2, 2, 3, 5, 5.`, `It does not look sorted yet. One more pass.`], state: { key: `c6`, after: `c5`, row: [`r51`, `r32`, `r12`, `r23`, `r15`, `r35`], script: Xi(`r51`, `r32`, `r12`, `r23`, `r15`, `r35`) }, facts: Qi(0, 12), lines: [10] }, { label: `Then by the first digit`, kind: `Radix sort`, body: [`Second pass: bucket by the tens digit. 12 and 15 both go to bucket 1, and 12 arrives first because the last pass put it first.`, `That is the trick. Keeping arrival order means the work of the earlier pass is not undone.`], note: { title: `The word for it`, text: `A sort that keeps equal items in their original order is called stable. Radix sort depends on it.` }, state: { key: `c7`, after: `c6`, row: Yi, piles: [[], [`r12`, `r15`], [`r23`], [`r32`, `r35`], [], [`r51`]], script: Xi(`r51`, `r32`, `r12`, `r23`, `r15`, `r35`) }, facts: Qi(0, 18), lines: [7, 8, 9] }, { label: `Sorted, digit by digit`, kind: `Result`, body: [`Read the buckets back once more: 12, 15, 23, 32, 35, 51. Sorted, with not one comparison between two numbers.`, `Each pass is a counting sort on one digit, so the total is the number of digits times the size of the input.`], note: { title: `Cost`, icon: `bolt`, text: `O(d × (n + k)) for d digits. Excellent for fixed-size keys such as integers, dates and postcodes.` }, state: { key: `c8`, after: `c7`, row: [`r12`, `r15`, `r23`, `r32`, `r35`, `r51`], script: Xi(`r12`, `r15`, `r23`, `r32`, `r35`, `r51`), found: [`r12`, `r15`, `r23`, `r32`, `r35`, `r51`] }, facts: Qi(0, 24, `Two digits: two passes.`), lines: [10] }] };
      ea = { a3: `3a`, one: `1`, b3: `3b`, two: `2` };
      ta = [`a3`, `one`, `b3`, `two`];
      na = [`one`, `two`, `a3`, `b3`];
      ra = (e2) => ({ text: e2, tone: `best` });
      ia = (e2) => ({ text: e2, tone: `quiet` });
      aa = (e2, t2, n2) => ({ rows: [{ label: `Sorted with`, value: e2 }, { label: `The two 3s`, value: t2, active: true }, { label: `Stable`, chips: [ra(`insertion`), ra(`merge`), ra(`counting`), ra(`radix`)] }, { label: `Not stable`, chips: [ia(`selection`), ia(`quick`), ia(`heap`)] }], note: n2 });
      oa = (e2) => ({ rows: [{ label: `Possible orders of 4 cards`, value: 24 }, { label: `Left after each answer`, detail: `at best`, chips: [24, 12, 6, 3, 2, 1].map((e3) => ({ text: e3 })), active: true }, { label: `Comparisons needed`, detail: `at least`, value: 5 }, { label: `For n items`, value: `about n log n` }], note: e2 });
      sa = { id: `stability-and-limits`, title: `Stability & the Sorting Limit`, createScene: (e2) => Kr(e2, { values: ea, cells: 4 }), cards: [q, Y(`At a glance`)], steps: [{ label: `When two keys are equal`, kind: `Problem`, body: [`Two of these cards carry a 3. They are different cards, 3a and 3b, and 3a came first.`, `A sort only cares about the number. So after sorting, which 3 should be in front? There are two honest answers, and sorts differ in which one they give.`], state: { key: `u1`, row: ta, lit: [`a3`, `b3`], say: { over: 0, text: `3a came first` } }, facts: aa(`–`, `3a, then 3b`) }, { label: `A long swap jumps the queue`, kind: `Unstable`, body: [`Selection sort: find the smallest and swap it to the front. 1 swaps with 3a. Then the next smallest, 2, swaps with 3a again.`, `That second swap carried 3a right over 3b. The row is sorted, but the two 3s have changed places. A sort that can do this is <strong>unstable</strong>.`], state: { key: `u2`, after: `u1`, row: [`one`, `two`, `b3`, `a3`], script: [{ look: [`one`], note: `smallest: 1` }, { swap: [`a3`, `one`] }, { look: [`two`], note: `next smallest: 2` }, { swap: [`a3`, `two`] }], lit: [`a3`, `b3`], say: { over: 2, text: `3b is now in front` } }, facts: aa(`selection sort`, `swapped`) }, { label: `Why anyone minds`, kind: `Why`, body: [`Deal the same four again. Suppose the letter is a name and the number a grade, and the list arrives in name order. Sort it by grade with an unstable sort and the names inside each grade come out shuffled.`, `A <strong>stable</strong> sort keeps equal keys in the order they arrived. That is what makes “sort by name, then by grade” work.`], state: { key: `u3`, row: ta, lit: [`a3`, `b3`] }, facts: aa(`–`, `3a, then 3b`) }, { label: `Insertion never passes an equal`, kind: `Stable`, body: [`Insertion sort lifts each card and slides the <em>bigger</em> ones along to make room. 1 goes in front of 3a. 3b is not smaller than 3a, so it stays put.`, `2 slides in under both 3s, which each move one place and keep their order. Nothing ever hops over a card equal to it.`], state: { key: `u4`, after: `u3`, row: na, script: [{ lift: `one` }, { shift: `a3`, to: 1 }, { hop: `one` }, { look: [`b3`], note: `3b: not smaller, stays` }, { lift: `two` }, { shift: `b3` }, { shift: `a3` }, { hop: `two` }], found: [`a3`, `b3`], say: { over: 2, text: `still 3a, then 3b` } }, facts: aa(`insertion sort`, `3a, then 3b`) }, { label: `Which sorts are which`, kind: `Summary`, body: [`Sorts that only move cards past strictly bigger neighbours, or that merge taking from the left side first, are stable: insertion, merge, counting and radix.`, `Sorts that swap across a distance are not: selection, quick sort and heap sort. Any of them can be made stable by sorting on the pair (key, original position), at the cost of extra memory.`], state: { key: `u5`, row: na, found: na }, facts: aa(`insertion sort`, `3a, then 3b`, `Radix sort relies on it: each pass must not undo the last.`) }, { label: `How fast can sorting be?`, kind: `Limit`, body: [`A different question about the same cards. A sort that works by comparing learns one thing per comparison: yes or no. Four cards can arrive in 24 different orders, and the sort has to find out which.`, `A yes-or-no answer can at best rule out half of the orders still possible. 24, 12, 6, 3, 2, 1: no method can be sure in fewer than five comparisons.`], state: { key: `u6`, row: na, say: { over: 1, text: `one of 24 orders` } }, facts: oa() }, { label: `n log n is the floor`, kind: `Result`, body: [`For n items there are n! orders, and halving that down to one takes about n log n answers. So every comparison sort needs that many in its worst case. Merge sort and heap sort already achieve it: they cannot be beaten, only matched.`, `Counting and radix sort go faster only because they never compare. They read the keys directly, which is a different game with its own conditions.`], note: { title: `The limit`, icon: `bolt`, text: `No comparison sort can do better than O(n log n) in the worst case.` }, state: { key: `u7`, row: na, found: na }, facts: oa(`Proved, not just observed.`) }] };
      ca = { A: [1, 3], B: [2, 4], C: [3, 5], D: [0, 6], E: [5, 8] };
      la = Object.keys(ca);
      ua = Object.fromEntries(la.flatMap((e2, t2) => Array.from({ length: ca[e2][1] - ca[e2][0] }, (n2, r2) => [`${t2},${ca[e2][0] + r2}`, e2])));
      Q = (...e2) => Object.keys(ua).filter((t2) => e2.includes(ua[t2]));
      da = `
most_meetings(requests):
    sort them by when they finish
    free_from ← the start of the day
    for each request, in that order:
        if it starts at or after free_from:
            take it
            free_from ← when it finishes
`;
      fa = (e2) => e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none`, tone: `quiet` }];
      pa = (e2, t2, n2, r2) => ({ rows: [{ label: `Taken`, chips: fa(e2), active: true }, { label: `Turned down`, chips: fa(t2) }, { label: `Room free from`, value: n2 }], note: r2 });
      ma = { id: `interval-scheduling`, title: `Interval Scheduling`, createScene: (e2) => ci(e2, { rows: 5, cols: 8, across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`], down: la }), cards: [q, J(da), Y(`The room`)], steps: [{ label: `One room, five requests`, kind: `Problem`, body: [`Five meetings want the same room. Each row is one request, and each block is an hour it needs. Two meetings cannot overlap.`, `Which ones should be accepted to fit in <strong>as many meetings as possible</strong>?`], state: { values: ua }, facts: pa([], [], `hour 0`) }, { label: `A rule that sounds right`, kind: `Wrong turn`, body: [`A <strong>greedy</strong> algorithm makes one simple choice after another and never takes one back. The whole question is which rule to choose by.`, `Try “whichever starts first”. That is D, and D holds the room for six hours. Every other request overlaps it: one meeting.`], state: { values: ua, found: Q(`D`), dim: Q(`A`, `B`, `C`, `E`), say: { at: `3,2`, text: `starts first, blocks four` } }, facts: pa([`D`], [`A`, `B`, `C`, `E`], `hour 6`) }, { label: `Whichever finishes first`, kind: `Rule`, body: [`The rule that works: take the meeting that <strong>finishes earliest</strong>. It hands the room back soonest, leaving the most time for everything else.`, `The rows are already in that order. A finishes first, at hour 3. Take it.`], state: { values: ua, found: Q(`A`), say: { at: `0,1`, text: `finishes first` } }, facts: pa([`A`], [], `hour 3`), lines: [2, 3, 6, 7] }, { label: `Skip what overlaps`, kind: `Step`, body: [`Go down the list. B starts at hour 2, while A still has the room. Turn it down.`, `C starts at hour 3, exactly as A leaves. Take it. The room is now busy until hour 5.`], state: { values: ua, found: Q(`A`, `C`), dim: Q(`B`), say: { at: `2,3`, text: `starts as A ends` } }, facts: pa([`A`, `C`], [`B`], `hour 5`), lines: [4, 5, 6, 7] }, { label: `One pass to the end`, kind: `Step`, body: [`D started back at hour 0: turned down. E starts at hour 5, as C leaves: taken.`, `Three meetings, A, C and E, and each request was looked at once.`], state: { values: ua, found: Q(`A`, `C`, `E`), dim: Q(`B`, `D`), say: { at: `4,5`, text: `starts as C ends` } }, facts: pa([`A`, `C`, `E`], [`B`, `D`], `hour 8`), lines: [4, 5, 6, 7] }, { label: `Why it cannot be beaten`, kind: `Result`, body: [`Take any best possible schedule and look at its first meeting. Swap it for A. A finishes no later, so nothing after it is disturbed, and the schedule is just as long.`, `So there is always a best schedule that starts with the greedy choice. The same argument then applies to whatever comes after A.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) to sort, then one pass.` }, state: { values: ua, found: Q(`A`, `C`, `E`), dim: Q(`B`, `D`) }, facts: pa([`A`, `C`, `E`], [`B`, `D`], `hour 8`, `No schedule fits in four.`) }] };
      ha = { a: `A`, b: `B`, c: `C`, d: `D`, two: `2`, five: `5`, all: `13` };
      ga = { a: 8, b: 3, c: 1, d: 1 };
      _a = [220, 110, 96.25];
      va = { a: `LL`, b: `LR`, c: `RL`, d: `RR` };
      ya = { ...va, two: `R` };
      ba = { a: `LL`, five: `R`, b: `RL`, two: `RR`, c: `RRL`, d: `RRR` };
      xa = { ...ba, all: ``, a: `L` };
      Sa = { a: `0`, b: `10`, c: `110`, d: `111` };
      Ca = `
huffman(letters):
    put every letter in a min-heap, by count
    while the heap holds more than one node:
        a ← pop the smallest
        b ← pop the smallest
        push a new node worth a + b,
            with a and b as its children
    return the last node          // the root

code(letter):
    walk from the root down to the letter:
        going left adds a 0, going right a 1
`;
      wa = (e2, t2, n2) => ({ rows: [...[`A`, `B`, `C`, `D`].map((t3, n3) => ({ label: t3, detail: `appears ${[8, 3, 1, 1][n3]}×`, value: e2 ? e2[n3] : `–` })), { label: `Bits for the message`, value: t2, active: true }], note: n2 });
      Ta = { id: `huffman-coding`, title: `Huffman Coding`, createScene: (e2) => Sn(e2, { labels: ha, spread: _a }), cards: [q, J(Ca), Y(`The codes`)], steps: [{ label: `Short codes for common letters`, kind: `Problem`, body: [`A message of 13 letters uses only four: A eight times, B three times, C and D once each. Giving every letter a 2-bit code takes 26 bits.`, `It would be shorter if A, which is most of the message, had a 1-bit code. The price is longer codes for the rare letters. <strong>Huffman coding</strong> finds the best trade.`], state: { tree: va, marks: ga }, facts: wa([`00`, `01`, `10`, `11`], 26, `Two bits each.`) }, { label: `Join the two rarest`, kind: `Step`, body: [`Find the two smallest counts: C and D, 1 each. Hang them from a new node worth their sum, 2.`, `From now on that pair is treated as a single item that appears twice.`], state: { tree: ya, marks: ga, lit: [`c`, `d`], found: [`two`], say: { at: `two`, text: `1 + 1 = 2` } }, facts: wa(null, `–`), lines: [4, 5, 6, 7] }, { label: `And again`, kind: `Step`, body: [`Three items are left: A at 8, B at 3 and the pair at 2. The two smallest are B and the pair. Join them under a node worth 5.`, `C and D have just sunk a level deeper. Every time something is joined, everything under it gets one bit longer.`], state: { tree: ba, marks: ga, lit: [`b`, `two`], found: [`five`], say: { at: `five`, text: `3 + 2 = 5` } }, facts: wa(null, `–`), lines: [3, 4, 5, 6, 7] }, { label: `Until one tree is left`, kind: `Step`, body: [`Two items left, A at 8 and the node at 5. Join them: 13, the length of the whole message. That node is the root.`, `A was never one of the two smallest, so it was joined last and sits right under the root.`], state: { tree: xa, marks: ga, lit: [`a`, `five`], found: [`all`] }, facts: wa(null, `–`), lines: [8] }, { label: `Read the codes off the branches`, kind: `Result`, body: [`Going left is a 0 and going right is a 1. A letter’s code is the path to it from the root.`, `A is 0. B is 10. C is 110 and D is 111. The message takes 8 × 1 + 3 × 2 + 1 × 3 + 1 × 3 = 20 bits, down from 26.`], state: { tree: xa, marks: Sa, found: [`a`, `b`, `c`, `d`] }, facts: wa([`0`, `10`, `110`, `111`], 20, `Six bits saved on thirteen letters.`), lines: [10, 11, 12] }, { label: `No commas needed`, kind: `Decoding`, body: [`Letters only ever sit at the ends of branches, so no code is the beginning of another. To decode, start at the root and follow the bits until you land on a letter: 1, 1, 0 is C. Then start again at the root.`, `Always joining the two rarest is a greedy rule, and here greedy is provably the best possible.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) with a min-heap. It is the last stage of ZIP, JPEG and MP3.` }, state: { tree: xa, marks: Sa, walk: [`all`, `five`, `two`, `c`], found: [`c`] }, facts: wa([`0`, `10`, `110`, `111`], 20) }] };
      Ea = { top: `5`, left: `7`, right: `3`, ll: `1`, lr: `2`, rl: `9`, rr: `8` };
      Da = { top: ``, left: `L`, right: `R`, ll: `LL`, lr: `LR`, rl: `RL`, rr: `RR` };
      Oa = `
greedy_walk(node):
    total ← node.value
    while node has children:
        node ← the child with the bigger value
        total ← total + node.value
    return total

best_walk(node):
    if node is nothing: return 0
    return node.value + the larger of
        best_walk(node.left) and best_walk(node.right)
`;
      ka = (e2, t2, n2, r2, i) => ({ rows: [{ label: `Greedy path`, chips: e2.map((e3) => ({ text: e3 })) }, { label: `Greedy total`, value: t2, active: r2 === `–` }, { label: `Best path`, chips: n2.length ? n2.map((e3) => ({ text: e3, tone: `best` })) : [{ text: `not looked for`, tone: `quiet` }] }, { label: `Best total`, value: r2, active: r2 !== `–` }], note: i });
      Aa = { id: `when-greedy-fails`, title: `When Greedy Fails`, createScene: (e2) => Sn(e2, { labels: Ea, spread: [192.5, 96.25] }), cards: [q, J(Oa), Y(`Two walks`)], steps: [{ label: `Take the best on offer`, kind: `Concept`, body: [`Every greedy algorithm has the same shape: at each step take whatever looks best right now, and never go back on it. That is what makes them fast, and simple to write.`, `Here is a test for the idea. Walk from the top node to the bottom, adding up the numbers you pass. The biggest total wins.`], state: { tree: Da, lit: [`top`], say: { at: `top`, text: `start with 5` } }, facts: ka([5], 5, [], `–`) }, { label: `The bigger number`, kind: `Step`, body: [`Below the top are 7 and 3. Greedy does not hesitate: 7 is bigger. The total is 12.`, `The whole right-hand side of the tree has just been given up, without a look at what is in it.`], state: { tree: Da, lit: [`top`, `left`], dim: [`right`, `rl`, `rr`], say: { at: `left`, text: `7 beats 3` } }, facts: ka([5, 7], 12, [], `–`), lines: [3, 4, 5] }, { label: `Stuck with what is left`, kind: `Step`, body: [`Under 7 the choice is between 1 and 2. Greedy takes 2 and finishes with 14.`, `Every single choice was the best one available at the time.`], state: { tree: Da, lit: [`top`, `left`, `lr`], dim: [`right`, `rl`, `rr`, `ll`], say: { at: `lr`, text: `total 14` } }, facts: ka([5, 7, 2], 14, [], `–`), lines: [3, 4, 5, 6] }, { label: `What it never saw`, kind: `Counterexample`, body: [`Go right at the top instead. 3 looks like the worse choice, but it leads to 9: a total of 17.`, `Greedy missed it because the 9 was hidden behind a small number. One good-looking choice at the start closed off the best answer for good.`], state: { tree: Da, found: [`top`, `right`, `rl`], lit: [`left`, `lr`], dim: [`ll`, `rr`], say: { at: `rl`, text: `total 17` } }, facts: ka([5, 7, 2], 14, [5, 3, 9], 17) }, { label: `Looking at everything`, kind: `Fix`, body: [`To be sure of the best, every path has to be accounted for. Work upwards: the best total from each node is its own number plus the better of its two children’s totals.`, `From 7 the best is 9. From 3 it is 12. So from the top it is 5 + 12 = 17. That is dynamic programming, and it looks at every node once.`], state: { tree: Da, found: [`top`, `right`, `rl`], marks: { ll: 1, lr: 2, rl: 9, rr: 8, left: 9, right: 12, top: 17 } }, facts: ka([5, 7, 2], 14, [5, 3, 9], 17), lines: [8, 9, 10, 11] }, { label: `When greedy is right`, kind: `Rule of thumb`, body: [`Greedy is only safe when you can argue that the best-looking choice is always part of <em>some</em> best answer. Earliest finish in interval scheduling passes that test. So do Huffman’s two rarest, and Kruskal’s cheapest edge.`, `Giving change with the largest coin first works for 1, 5, 10, 25 and fails for 1, 3, 4. Before trusting a greedy rule, hunt for a small case that breaks it.`], note: { title: `If one turns up`, icon: `alert`, text: `Fall back on dynamic programming or backtracking: slower, but they consider every option.` }, state: { tree: Da, found: [`top`, `right`, `rl`], lit: [`left`, `lr`], dim: [`ll`, `rr`] }, facts: ka([5, 7, 2], 14, [5, 3, 9], 17) }] };
      ja = [``, `L`, `R`, `LL`, `LR`, `RL`, `RR`, `LLL`, `LLR`, `LRL`, `LRR`, `RLL`, `RLR`, `RRL`, `RRR`];
      Ma = (e2) => [...e2].map((e3, t2) => e3 === `L` ? `ABC`[t2] : ``).join(``) || `∅`;
      Na = Object.fromEntries(ja.map((e2, t2) => [`s${t2}`, Ma(e2)]));
      Pa = (e2) => Object.fromEntries(ja.slice(0, e2).map((e3, t2) => [`s${t2}`, e3]));
      Fa = ja.map((e2, t2) => e2.length === 3 ? `s${t2}` : null).filter(Boolean);
      Ia = [192.5, 96.25];
      La = [220, 110, 68.75];
      Ra = `
subsets(items, chosen so far):
    if no items are left:
        record chosen
        return
    take the next item
    subsets(the rest, chosen + that item)
    put it back                    // undo the choice
    subsets(the rest, chosen)
`;
      za = (e2, t2, n2) => ({ rows: [{ label: `Items decided`, detail: `of A, B, C`, value: e2 }, { label: `Subsets found`, value: t2, active: true }], note: n2 });
      Ba = { id: `subsets`, title: `Subsets`, createScene: (e2) => Sn(e2, { labels: Na, spread: Ia, room: La }), cards: [q, J(Ra), Y(`Choices made`)], steps: [{ label: `Every possible choice`, kind: `Problem`, body: [`List every subset of A, B, C: every way of choosing some, all or none of them. Many problems come down to this: try every combination, and keep the ones that work.`, `<strong>Backtracking</strong> is the organised way to do it. Start with nothing chosen.`], state: { tree: Pa(1), say: { at: `s0`, text: `nothing chosen yet` } }, facts: za(0, 0) }, { label: `One decision at a time`, kind: `Choose`, body: [`Take the first item and make one decision about it: is A in, or out? Each answer leads somewhere different.`, `Going left means taking it. Going right means leaving it.`], state: { tree: Pa(3), lit: [`s1`, `s2`] }, facts: za(1, 0), lines: [5, 6, 8] }, { label: `A tree of choices`, kind: `Choose`, body: [`From each of those, decide about B in the same way. Then C. Every decision doubles the number of ways things could have gone.`], state: { tree: Pa(7) }, facts: za(2, 0) }, { label: `The leaves are the answers`, kind: `Result`, body: [`After three decisions there is nothing left to decide. Each leaf is one complete set of choices: one subset. There are eight, from ABC to the empty set.`, `No subset is missed and none appears twice, because every leaf is reached by a different run of decisions.`], state: { tree: Pa(15), spread: La, found: Fa }, facts: za(3, 8), lines: [2, 3] }, { label: `Walking it: go back and try again`, kind: `Backtrack`, body: [`The tree is never built in memory. A recursive function walks it depth first: go down taking items until a leaf, record it, then step <strong>back</strong> one decision, undo it, and take the other branch.`, `That step back is the backtrack. Only the current path is ever held.`], note: { title: `Cost`, icon: `alert`, text: `n items have 2ⁿ subsets. Backtracking pays off when whole branches can be ruled out early, as in the next lesson.` }, state: { tree: Pa(15), spread: La, tour: `pre` }, facts: za(3, 8, `Numbered in the order they are reached.`), lines: [5, 6, 7, 8] }] };
      Va = { a: `A`, b: `B`, c: `C` };
      Ha = null;
      Ua = (...e2) => [`a`, `b`, `c`].map((t2) => e2.includes(t2) ? [t2] : []);
      Wa = (...e2) => e2.map((e3) => ({ hop: e3 }));
      Ga = `
permute(arrangement, unused):
    if nothing is unused:
        record the arrangement
        return
    for each item in unused:
        move it onto the end of arrangement   // choose
        permute(arrangement, the rest)        // explore
        move it back                          // un-choose
`;
      Ka = (e2, t2) => ({ rows: [{ label: `Found so far`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }], active: true }, { label: `How many`, detail: `of 6`, value: e2.length, meter: e2.length / 6 }], note: t2 });
      qa = { id: `permutations`, title: `Permutations`, createScene: (e2) => Kr(e2, { values: Va, cells: 3, face: (e3) => [`1st`, `2nd`, `3rd`][e3], behind: { cells: 3, face: (e3) => `ABC`[e3] } }), cards: [q, J(Ga), Y(`Arrangements`)], steps: [{ label: `Every possible order`, kind: `Problem`, body: [`Three letters wait in the row behind. In how many different orders can they be laid out in front? Each order is a <strong>permutation</strong>.`, `There are 3 choices for the first place, 2 left for the second, 1 for the third: 3 × 2 × 1 = 6. The job is to produce all six without missing or repeating one.`], state: { key: `p1`, row: [Ha, Ha, Ha], piles: Ua(`a`, `b`, `c`) }, facts: Ka([]) }, { label: `Choose, then choose again`, kind: `Step`, body: [`Fill the places from the left, always taking the first unused letter. A goes first. Of what is left, B goes second. Only C remains for the third.`, `Nothing is unused, so this is a complete arrangement: A B C.`], state: { key: `p2`, after: `p1`, row: [`a`, `b`, `c`], piles: Ua(), script: Wa(`a`, `b`, `c`), found: [`a`, `b`, `c`], say: { over: 1, text: `A B C` } }, facts: Ka([`ABC`]), lines: [5, 6, 7] }, { label: `Undo the last choices`, kind: `Backtrack`, body: [`To get a different arrangement, take the last choice back. C comes off, but it was the only option for the third place. So B comes off too.`, `A stays where it is. The second place still has one option that has not been tried: C.`], state: { key: `p3`, after: `p2`, row: [`a`, Ha, Ha], piles: Ua(`b`, `c`), script: Wa(`c`, `b`), lit: [`a`], say: { over: 1, text: `B is done here: try C` } }, facts: Ka([`ABC`]), lines: [8] }, { label: `Try the next option`, kind: `Step`, body: [`C goes second this time, and B is all that is left for the third. A C B.`, `That is everything that starts with A.`], state: { key: `p4`, after: `p3`, row: [`a`, `c`, `b`], piles: Ua(), script: Wa(`c`, `b`), found: [`a`, `c`, `b`], say: { over: 1, text: `A C B` } }, facts: Ka([`ABC`, `ACB`]), lines: [5, 6, 7] }, { label: `Back all the way`, kind: `Backtrack`, body: [`Both options for the second place have been used, so the search backs up past it. Even A comes off.`, `The first place has two options it has not tried yet.`], state: { key: `p5`, after: `p4`, row: [Ha, Ha, Ha], piles: Ua(`a`, `b`, `c`), script: Wa(`b`, `c`, `a`), say: { over: 0, text: `A is done here: try B` } }, facts: Ka([`ABC`, `ACB`]), lines: [8] }, { label: `A new first letter`, kind: `Step`, body: [`B goes first. The rest goes exactly as before, on the letters that are left: A then C gives B A C, and backing up one gives B C A.`], state: { key: `p6`, after: `p5`, row: [`b`, `a`, `c`], piles: Ua(), script: Wa(`b`, `a`, `c`), found: [`b`, `a`, `c`], say: { over: 1, text: `B A C` } }, facts: Ka([`ABC`, `ACB`, `BAC`], `B C A comes next.`), lines: [5, 6, 7] }, { label: `Choose, explore, un-choose`, kind: `Result`, body: [`With C first come C A B and C B A, and the search is over: six arrangements, each found once.`, `This is the whole shape of backtracking. Make a choice, follow it as far as it goes, then put things back exactly as they were and make the next choice.`], note: { title: `Cost`, icon: `alert`, text: `n! arrangements. 10 items make 3.6 million; 15 make over a trillion.` }, state: { key: `p7`, row: [`c`, `b`, `a`], piles: Ua(), found: [`c`, `b`, `a`] }, facts: Ka([`ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`]) }] };
      Ja = 4;
      Ya = (e2, t2) => `${e2},${t2}`;
      Za = `
place(row):
    if row is past the last: a solution
    for each column in this row:
        if no queen attacks that square:
            put a queen there
            place(row + 1)
            take it off again        // backtrack
`;
      Qa = (e2, t2, n2) => ({ rows: [{ label: `Queens placed`, detail: `of 4`, value: e2, meter: e2 / 4, active: true }, { label: `Times backed up`, value: t2 }], note: n2 });
      $a = { id: `n-queens`, title: `N-Queens`, createScene: (e2) => ci(e2, { rows: Ja, cols: Ja, across: [`a`, `b`, `c`, `d`], down: [`row 1`, `row 2`, `row 3`, `row 4`] }), cards: [q, J(Za), Y(`The search`)], steps: [{ label: `Four queens, no attacks`, kind: `Problem`, body: [`Put four queens on a 4 × 4 board so that no two share a row, a column or a diagonal.`, `There are 1,820 ways to put four queens on sixteen squares. Backtracking finds a good one by trying almost none of them: one queen per row, and give up on a board the moment it cannot be finished.`], state: Xa(), facts: Qa(0, 0) }, { label: `Place one, cross out what it attacks`, kind: `Place`, body: [`Put the first queen in the first square of row 1. Cross out every square below that it attacks: its column and its diagonal.`, `Those squares are ruled out for good, as long as this queen stays.`], state: Xa(0), facts: Qa(1, 0), lines: [3, 4, 5] }, { label: `The next row`, kind: `Place`, body: [`Row 2 has two safe squares left. Take the first, c, and cross out what the new queen attacks.`], state: Xa(0, 2), facts: Qa(2, 0), lines: [6] }, { label: `A dead end`, kind: `Dead end`, body: [`Row 3 has no safe square at all. This board can never be finished, whatever is done in row 4.`, `So nothing more is tried on it. Everything that would have followed is skipped at a stroke: that is the power of backtracking.`], state: { ...Xa(0, 2), say: { at: `2,1`, text: `nowhere is safe` } }, facts: Qa(2, 0), lines: [4] }, { label: `Step back and try the next`, kind: `Backtrack`, body: [`Take the last queen off and try the next square in its row, d. Now row 3 has a safe square, b. But then row 4 has none.`, `Both squares in row 2 have failed. The fault lies further back: with the very first queen.`], state: { ...Xa(0, 3, 1), say: { at: `3,2`, text: `nowhere is safe` } }, facts: Qa(3, 1), lines: [7] }, { label: `A solution`, kind: `Result`, body: [`Move the first queen to b and go again: d in row 2, a in row 3, c in row 4. Four queens, none attacking another.`, `It took a handful of placements, because every dead end was dropped as soon as it showed itself.`], note: { title: `The pattern`, text: `Choose, check, go deeper; when stuck, undo the last choice and try the next. Sudoku, mazes and timetables are solved the same way.` }, state: Xa(1, 3, 0, 2), facts: Qa(4, 3, `b, d, a, c.`), lines: [2] }] };
      eo = [`1,0`, `1,2`, `1,3`, `2,3`, `3,0`, `3,1`];
      $ = `3,3`;
      to = (...e2) => ({ ...Object.fromEntries(eo.map((e3) => [e3, ``])), [$]: `exit`, ...Object.fromEntries(e2.map((e3, t2) => [e3, e3 === $ ? `exit` : t2 + 1])) });
      no = `
solve(square):
    if square is the exit: return yes
    put square on the trail
    for each neighbour: right, forward, left, back:
        if it is open and not on the trail:
            if solve(neighbour): return yes
    take square off the trail      // dead end
    return no
`;
      ro = (e2, t2, n2, r2) => ({ rows: [{ label: `Trail`, detail: `squares`, value: e2, active: true }, { label: `Squares stepped on`, value: t2 }, { label: `Backed out of`, value: n2 }], note: r2 });
      io = { id: `maze`, title: `Solving a Maze`, createScene: (e2) => ci(e2, { rows: 4, cols: 4, across: [`0`, `1`, `2`, `3`], down: [`row 0`, `row 1`, `row 2`, `row 3`] }), cards: [q, J(no), Y(`The walk`)], steps: [{ label: `A way through`, kind: `Problem`, body: [`The plain blocks are walls. A walker stands on square 1 at the back-left and has to reach the exit at the front-right, moving one square at a time.`, `It cannot see the maze from above. All it can do is try a direction and find out.`], state: { values: to(`0,0`), lit: [`0,0`], found: [$] }, facts: ro(1, 1, 0) }, { label: `Pick an order and keep to it`, kind: `Step`, body: [`The rule: at every square try <strong>right</strong> first, then forward, then left, then back. Take the first way that is open, and leave a numbered marker on each square.`, `Right is open three times running. Then there is a wall ahead and nothing new on any side.`], state: { values: to(`0,0`, `0,1`, `0,2`, `0,3`), lit: [`0,0`, `0,1`, `0,2`, `0,3`], found: [$], say: { at: `0,3`, text: `dead end` } }, facts: ro(4, 4, 0), lines: [3, 4, 5, 6] }, { label: `Back up to the last choice`, kind: `Backtrack`, body: [`Pick up marker 4 and step back. Square 3 has no other way out either, so pick that up too.`, `Square 2 is different. Right has been tried, but <strong>forward</strong> has not, and it is open.`], state: { values: to(`0,0`, `0,1`), lit: [`0,0`, `0,1`], found: [$], say: { at: `0,1`, text: `forward is untried` } }, facts: ro(2, 4, 2), lines: [7, 8] }, { label: `Carry on from there`, kind: `Step`, body: [`Forward, and forward again. Now right is open once more, and right is always tried first.`, `The markers are numbered 3, 4, 5: the old 3 and 4 were picked up, so the trail only ever shows the way that is still alive.`], state: { values: to(`0,0`, `0,1`, `1,1`, `2,1`, `2,2`), lit: [`0,0`, `0,1`, `1,1`, `2,1`, `2,2`], found: [$] }, facts: ro(5, 7, 2), lines: [4, 5, 6] }, { label: `Out`, kind: `Found`, body: [`A wall to the right, so forward. Then right, onto the exit.`, `The trail left on the floor is the route: seven squares, start to finish. The dead end is not part of it.`], state: { values: to(`0,0`, `0,1`, `1,1`, `2,1`, `2,2`, `3,2`, $), found: [`0,0`, `0,1`, `1,1`, `2,1`, `2,2`, `3,2`, $] }, facts: ro(7, 9, 2), lines: [2] }, { label: `The same search everywhere`, kind: `Result`, body: [`The trail is the recursion stack: each marker is one call still waiting for an answer. Picking a marker up is that call returning “no”.`, `Sudoku is the same search with digits in place of directions: write one in, carry on, and if a square has no digit left to try, rub out the last one and try the next.`], note: { title: `Good to know`, text: `This finds a way out, not the shortest. For the shortest, use breadth-first search.` }, state: { values: to(`0,0`, `0,1`, `1,1`, `2,1`, `2,2`, `3,2`, $), found: [`0,0`, `0,1`, `1,1`, `2,1`, `2,2`, `3,2`, $] }, facts: ro(7, 9, 2, `One square, row 2 column 0, was never visited.`) }] };
      ao = [220, 110, 68.75];
      oo = { f4: `4`, f3: `3`, f2a: `2`, f1a: `1`, f0a: `0`, f1b: `1`, f2b: `2`, f1c: `1`, f0b: `0` };
      so = { f4: ``, f3: `L`, f2b: `R`, f2a: `LL`, f1b: `LR`, f1c: `RL`, f0b: `RR`, f1a: `LLL`, f0a: `LLR` };
      ({ f1c: co, f0b: lo, ...uo } = so);
      fo = `
fib(n):
    if n < 2: return n
    if memo has n: return memo[n]      // seen it before
    answer ← fib(n − 1) + fib(n − 2)
    memo[n] ← answer                   // write it down
    return answer
`;
      po = (e2, t2, n2) => ({ rows: [{ label: `Memo`, detail: `n → fib(n)`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `empty`, tone: `quiet` }], active: e2.length > 0 }, { label: `Calls made`, value: t2 }], note: n2 });
      mo = { id: `memoization`, title: `Memoization`, createScene: (e2) => Sn(e2, { labels: oo, spread: ao }), cards: [q, J(fo), Y(`What is remembered`)], steps: [{ label: `A recursion that branches`, kind: `Problem`, body: [`Each Fibonacci number is the sum of the two before it: fib(n) = fib(n − 1) + fib(n − 2). Written as a recursive function, every call makes two more.`, `Here is every call made to work out fib(4). Each node is one call, labelled with its n. Nine calls, for a very small number.`], state: { tree: so }, facts: po([], 9), lines: [1, 2, 4] }, { label: `The same work, twice`, kind: `Problem`, body: [`Look at the two calls for fib(2). They are the same question, and each works out the same answer from scratch, with its own calls below it.`, `It gets worse quickly. fib(5) repeats the whole of fib(3) twice. fib(40) makes over 300 million calls, nearly all of them repeats.`], note: { title: `Cost`, icon: `alert`, text: `About 1.6 times as many calls for each step up in n: exponential.` }, state: { tree: so, lit: [`f2a`, `f2b`], dim: [`f4`, `f3`, `f1b`], say: { at: `f2b`, text: `worked out again` } }, facts: po([], 9, `fib(2) is worked out twice, fib(1) three times.`) }, { label: `Write the answers down`, kind: `Fix`, body: [`The fix is almost embarrassingly simple. The first time a call finishes, save its answer in a table, the <strong>memo</strong>, under its n.`, `Follow the left side down and back up: fib(2) is 1, then fib(3) is 2. Both are now written down.`], state: { tree: so, marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2` }, found: [`f2a`, `f3`] }, facts: po([`2 → 1`, `3 → 2`], 5), lines: [4, 5] }, { label: `Look it up instead`, kind: `Fix`, body: [`Now the right side asks for fib(2) again. Before doing any work, check the memo: the answer is already there.`, `That call returns at once, and the calls it would have made never happen. A whole subtree is gone.`], state: { tree: uo, marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2`, f2b: `1` }, found: [`f2a`, `f2b`], say: { at: `f2b`, text: `from the memo` } }, facts: po([`2 → 1`, `3 → 2`], 6), lines: [3] }, { label: `Each question once`, kind: `Result`, body: [`fib(4) is 2 + 1 = 3, from seven calls instead of nine. The saving grows fast: with a memo, fib(40) takes 79 calls, not 300 million.`, `This is <strong>dynamic programming</strong>, top-down: ordinary recursion, plus a table so that no subproblem is solved twice.`], note: { title: `Cost`, icon: `bolt`, text: `O(n): there are only n + 1 different questions, and each is answered once.` }, state: { tree: uo, marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2`, f2b: `1`, f4: `3` }, found: [`f4`], say: { at: `f4`, text: `fib(4) = 3` } }, facts: po([`2 → 1`, `3 → 2`, `4 → 3`], 7), lines: [4, 5, 6] }, { label: `When it works`, kind: `Recognise`, body: [`Memoization pays off when two things are true. The problem breaks into smaller problems of the same kind. And those smaller problems <em>overlap</em>: the same ones come up again and again.`, `Fibonacci has both. Merge sort has only the first: its halves never repeat, so there is nothing to remember.`], note: { title: `Rule of thumb`, text: `A recursion that keeps asking the same questions wants a memo.` }, state: { tree: uo, marks: { f1a: `1`, f0a: `0`, f2a: `1`, f1b: `1`, f3: `2`, f2b: `1`, f4: `3` }, lit: [`f2a`, `f2b`] }, facts: po([`2 → 1`, `3 → 2`, `4 → 3`], 7, `Overlapping subproblems are the sign.`) }] };
      ho = [0, 1, 1, 2, 3, 5, 8, 13];
      go = (e2) => Object.fromEntries(ho.slice(0, e2).map((e3, t2) => [`0,${t2}`, e3]));
      _o = `
fib(n):
    table[0] ← 0
    table[1] ← 1
    for i from 2 to n:
        table[i] ← table[i − 1] + table[i − 2]
    return table[n]
`;
      vo = (e2, t2) => ({ rows: [{ label: `Cells filled`, detail: `of 8`, value: e2, meter: e2 / 8, active: true }, { label: `Calls made`, value: 1 }, { label: `Additions`, value: Math.max(0, e2 - 2) }], note: t2 });
      yo = { id: `tabulation`, title: `Tabulation`, createScene: (e2) => ci(e2, { rows: 1, cols: 8, across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`], down: [`fib`] }), cards: [q, J(_o), Y(`The table`)], steps: [{ label: `Start from the bottom`, kind: `Concept`, body: [`Memoization starts with the big question and works down, saving answers as it goes. <strong>Tabulation</strong> turns that round: answer the smallest questions first, and build up.`, `There is no recursion. There is just a table, with one cell for each subproblem, filled in an order that makes sure everything a cell needs is already there.`], state: {}, facts: vo(0, `One cell for each of fib(0) to fib(7).`) }, { label: `The base cases`, kind: `Setup`, body: [`Two answers need no working out: fib(0) is 0 and fib(1) is 1. Write them in.`, `These are the same base cases the recursion had. Here they are simply where the table starts.`], state: { values: go(2) }, facts: vo(2), lines: [2, 3] }, { label: `Each from the two before`, kind: `Fill`, body: [`fib(2) is fib(1) + fib(0). Both are already in the table, so it is one addition: 1.`, `Nothing was called and nothing was looked for. The two cells to its left were simply read.`], state: { values: go(3), lit: [`0,0`, `0,1`], say: { at: `0,2`, text: `0 + 1 = 1` } }, facts: vo(3), lines: [4, 5] }, { label: `Left to right`, kind: `Fill`, body: [`Carry on along the row. Each new cell reads its two neighbours on the left and adds them: 2, then 3, then 5.`, `The order matters. Going left to right means a cell is never read before it has been written.`], state: { values: go(6), lit: [`0,3`, `0,4`], say: { at: `0,5`, text: `2 + 3 = 5` } }, facts: vo(6), lines: [4, 5] }, { label: `The answer is the last cell`, kind: `Result`, body: [`Two more and the table is full: fib(7) is 13.`, `Eight cells, six additions. The recursive version, with nothing saved, makes 41 calls to get the same number.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) time: one pass along the table, constant work per cell.` }, state: { values: go(8), lit: [`0,5`, `0,6`], found: [`0,7`], say: { at: `0,7`, text: `5 + 8 = 13` } }, facts: vo(8), lines: [6] }, { label: `Keep only what you need`, kind: `Refine`, body: [`Look at what each cell actually read: only the two before it. Everything further left is never used again.`, `So the whole table can be replaced by two variables. Seeing which cells are still needed is something a table makes easy, and recursion hides.`], note: { title: `Memo or table?`, text: `Same idea, same speed. The table avoids deep recursion; the memo only solves the subproblems it meets.` }, state: { values: go(8), dim: [`0,0`, `0,1`, `0,2`, `0,3`, `0,4`, `0,5`], lit: [`0,6`], found: [`0,7`] }, facts: vo(8, `Memory: O(1) instead of O(n).`) }] };
      bo = [[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]];
      xo = (e2) => Object.fromEntries(bo.flatMap((t2, n2) => t2.map((e3, t3) => [`${n2},${t3}`, e3]).filter((t3, r2) => e2(n2, r2))));
      So = `
count_paths(rows, cols):
    ways[0][any c] ← 1,  ways[any r][0] ← 1
    for r from 1 to rows − 1:
        for c from 1 to cols − 1:
            ways[r][c] ← ways[r − 1][c] + ways[r][c − 1]
    return ways[last r][last c]
`;
      Co = (e2, t2, n2) => ({ rows: [{ label: `Grid`, value: `3 × 4` }, { label: `Squares filled`, detail: `of 12`, value: e2, meter: e2 / 12 }, { label: `Routes to the far corner`, value: t2, active: true }], note: n2 });
      wo = { id: `grid-paths`, title: `Grid Paths`, createScene: (e2) => ci(e2, { rows: 3, cols: 4, across: [`0`, `1`, `2`, `3`], down: [`row 0`, `row 1`, `row 2`] }), cards: [q, J(So), Y(`Progress`)], steps: [{ label: `Only right, only down`, kind: `Problem`, body: [`A robot stands on the back-left square of a 3 × 4 grid. It can step one square right or one square forward, never back. How many different routes take it to the opposite corner?`, `Start with what is certain: there is exactly one way to be where it already is.`], state: { values: xo((e2, t2) => e2 === 0 && t2 === 0), say: { at: `0,0`, text: `start` } }, facts: Co(1, `–`) }, { label: `The edges are easy`, kind: `Base case`, body: [`Along the back row the robot can only have kept going right. Along the left column it can only have kept coming forward.`, `One route to each of those squares.`], state: { values: xo((e2, t2) => e2 === 0 || t2 === 0) }, facts: Co(6, `–`), lines: [2] }, { label: `Arrive from behind or from the left`, kind: `Rule`, body: [`Any other square can be entered in only two ways: from the square behind it, or from the square to its left.`, `So the routes to it are the routes to those two, added together. For this square, 1 + 1 = 2.`], state: { values: xo((e2, t2) => e2 === 0 || t2 === 0 || e2 === 1 && t2 === 1), lit: [`0,1`, `1,0`], found: [`1,1`], say: { at: `1,1`, text: `1 + 1 = 2` } }, facts: Co(7, `–`), lines: [5] }, { label: `Fill the row`, kind: `Step`, body: [`Carry on along the row. Each square adds the one behind it and the one to its left, both already filled in.`, `2 + 1 = 3, then 3 + 1 = 4.`], state: { values: xo((e2, t2) => e2 < 2 || t2 === 0), lit: [`0,3`, `1,2`], found: [`1,3`], say: { at: `1,3`, text: `1 + 3 = 4` } }, facts: Co(9, `–`), lines: [3, 4, 5] }, { label: `The far corner`, kind: `Step`, body: [`The front row goes the same way: 3, then 6, then the corner: 4 from behind plus 6 from the left.`, `Ten routes.`], state: { values: xo(() => true), lit: [`1,3`, `2,2`], found: [`2,3`], say: { at: `2,3`, text: `4 + 6 = 10` } }, facts: Co(12, 10), lines: [5, 6] }, { label: `One table, many questions`, kind: `Result`, body: [`Each square was filled once, from two neighbours. The same table handles the usual twists.`, `A blocked square simply gets 0. If squares have costs and you want the cheapest route, take the <em>smaller</em> of the two neighbours instead of adding them.`], note: { title: `Cost`, icon: `bolt`, text: `O(rows × columns) time. Only the previous row is ever read, so one row of memory is enough.` }, state: { values: xo(() => true), found: [`2,3`] }, facts: Co(12, 10) }] };
      To = [[0, 0, 0, 0, 0, 0], [0, 0, 3, 3, 3, 3], [0, 0, 3, 4, 4, 7], [0, 0, 3, 4, 5, 7]];
      Eo = (e2, t2 = 6) => Object.fromEntries(To.slice(0, e2).flatMap((n2, r2) => n2.slice(0, r2 === e2 - 1 ? t2 : 6).map((e3, t3) => [`${r2},${t3}`, e3])));
      Do = `
knapsack(items, capacity):
    best[0][any c] ← 0
    for each item i, of weight w and value v:
        for c from 0 to capacity:
            leave ← best[i − 1][c]
            if w ≤ c: take ← v + best[i − 1][c − w]
            best[i][c] ← the larger of leave and take
    return best[last item][capacity]
`;
      Oo = [[`A`, `2 kg`, `worth 3`], [`B`, `3 kg`, `worth 4`], [`C`, `4 kg`, `worth 5`]];
      ko = (e2, t2, n2) => ({ rows: [...Oo.map(([n3, r2, i], a2) => ({ label: `Item ${n3}`, active: a2 === e2, chips: [{ text: r2 }, { text: i, tone: t2.includes(n3) ? `best` : `` }] })), { label: `The bag holds`, value: `5 kg` }], note: n2 });
      Ao = { id: `knapsack`, title: `Knapsack`, createScene: (e2) => ci(e2, { rows: 4, cols: 6, across: [`0`, `1`, `2`, `3`, `4`, `5`], down: [`no items`, `A`, `A B`, `A B C`] }), cards: [q, J(Do), Y(`The items`)], steps: [{ label: `What to pack`, kind: `Problem`, body: [`A bag holds 5 kg. There are three items, each with a weight and a value, and each can be taken once or left behind. Which choice is worth the most?`, `Trying every combination doubles with each item. Instead, ask a smaller question many times: <em>the best from the first few items, in a bag of a given size</em>. The table has a cell for each. With no items, the answer is 0 for every size.`], state: { values: Eo(1) }, facts: ko(null, []), lines: [2] }, { label: `One item`, kind: `Fill`, body: [`Now allow item A: 2 kg, worth 3. In a bag of 0 or 1 kg it does not fit, so the best is still 0.`, `From 2 kg upwards it fits, and taking it is better than nothing: 3 all the way along.`], state: { values: Eo(2), say: { at: `1,2`, text: `A fits: worth 3` } }, facts: ko(0, []), lines: [3, 4] }, { label: `Take it or leave it`, kind: `Decision`, body: [`Add item B (3 kg, worth 4), and look at the 5 kg bag. Two choices. <strong>Leave</strong> B: the answer is the cell above, 3. <strong>Take</strong> B: that is 4, plus the best that fits in the 2 kg left over, which the row above already knows: 3.`, `4 + 3 = 7 beats 3. Every cell in the table is filled by this same comparison.`], state: { values: Eo(3), lit: [`1,5`, `1,2`], found: [`2,5`], say: { at: `2,5`, text: `max(3, 4 + 3) = 7` } }, facts: ko(1, []), lines: [5, 6, 7] }, { label: `The last row`, kind: `Fill`, body: [`Item C is 4 kg, worth 5. In the 5 kg bag, taking it leaves 1 kg, and the best for 1 kg is 0: so 5 in total. Leaving it keeps the 7 above.`, `7 wins. The bottom-right cell is the answer to the whole problem.`], note: { title: `Notice`, text: `Each row only ever reads the row above it.` }, state: { values: Eo(4), lit: [`2,5`, `2,1`], found: [`3,5`], say: { at: `3,5`, text: `max(7, 5 + 0) = 7` } }, facts: ko(2, []), lines: [8] }, { label: `Which items, though?`, kind: `Trace back`, body: [`The table gives the value. To find the items, walk back from the answer. If a cell equals the one above it, that item was left. If not, it was taken: move up a row and left by its weight.`, `7 equals the 7 above: C was left. That 7 differs from the 3 above it: B was taken, leaving 2 kg. And 3 differs from 0: A was taken.`], state: { values: Eo(4), found: [`3,5`, `2,5`, `1,2`, `0,0`], dim: [`0,1`, `0,2`, `0,3`, `0,4`, `0,5`, `1,0`, `1,1`, `1,3`, `1,4`, `1,5`, `2,0`, `2,1`, `2,2`, `2,3`, `2,4`, `3,0`, `3,1`, `3,2`, `3,3`, `3,4`], say: { at: `1,2`, text: `pack A and B` } }, facts: ko(null, [`A`, `B`], `A and B: 5 kg, worth 7.`) }, { label: `What it cost`, kind: `Result`, body: [`Three items and six bag sizes: 24 cells, each one comparison. With 100 items and a 1,000 kg bag it is 100,000 cells, where trying every combination would never finish.`, `This shape, a table over “how much of the input” and “how much room”, turns up in budgeting, cutting stock, and scheduling.`], note: { title: `Cost`, icon: `bolt`, text: `O(items × capacity) in time and space; one row of space if only the value is wanted.` }, state: { values: Eo(4), found: [`3,5`] }, facts: ko(null, [`A`, `B`], `A and B: 5 kg, worth 7.`) }] };
      jo = [0, 1, 2, 1, 1, 2, 2, 2];
      Mo = (e2) => Object.fromEntries(jo.slice(0, e2).map((e3, t2) => [`0,${t2}`, e3]));
      No = `
fewest_coins(coins, amount):
    fewest[0] ← 0
    for a from 1 to amount:
        fewest[a] ← 1 + the smallest of fewest[a − c],
            over every coin c that is not bigger than a
    return fewest[amount]
`;
      Po = (e2, t2, n2) => ({ rows: [{ label: `Coins`, chips: [1, 3, 4].map((e3) => ({ text: e3 })) }, { label: `Amount`, value: e2 }, { label: `Fewest coins`, value: t2, active: true }], note: n2 });
      Fo = { id: `coin-change`, title: `Coin Change`, createScene: (e2) => ci(e2, { rows: 1, cols: 8, across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`], down: [`fewest`] }), cards: [q, J(No), Y(`Making change`)], steps: [{ label: `When greedy goes wrong`, kind: `Problem`, body: [`With coins worth 1, 3 and 4, what is the fewest needed to make 6? The obvious method, biggest coin first, gives 4 + 1 + 1: three coins. But 3 + 3 does it in two.`, `Being greedy does not always work. Dynamic programming does: work out the answer for every smaller amount first. Making 0 takes no coins.`], state: { values: Mo(1) }, facts: Po(0, 0), lines: [2] }, { label: `Build up from below`, kind: `Fill`, body: [`For 1 and 2, only the 1-coin fits. So the answer is one coin plus the answer for one less.`], state: { values: Mo(3), lit: [`0,1`], say: { at: `0,2`, text: `1 + 1 = 2` } }, facts: Po(2, 2), lines: [3, 4] }, { label: `Try every last coin`, kind: `Decision`, body: [`For 3 there is a choice. If the last coin is a 1, the rest is 2, which needs two coins: three in all. If the last coin is a 3, the rest is 0: one coin.`, `Whatever the best way is, it ends with <em>some</em> coin. Try each, and keep the best.`], state: { values: Mo(4), lit: [`0,0`, `0,2`], found: [`0,3`], say: { at: `0,3`, text: `min(1 + 2, 1 + 0) = 1` } }, facts: Po(3, 1), lines: [4, 5] }, { label: `Each cell reads back`, kind: `Fill`, body: [`4 is a single coin. 5 looks back by 1, by 3 and by 4, at the cells for 4, 2 and 1, and takes the smallest: 4 and then 1.`, `Every cell is filled the same way, from cells already known.`], state: { values: Mo(6), lit: [`0,4`, `0,2`, `0,1`], say: { at: `0,5`, text: `1 + 1 = 2` } }, facts: Po(5, 2), lines: [4, 5] }, { label: `The case greedy missed`, kind: `Fill`, body: [`6 looks back at 5, 3 and 2, which need 2, 1 and 2 coins. The best is through 3: one more coin makes two. That is 3 + 3.`, `Nothing was assumed about which coin is best. Every option was simply checked.`], state: { values: Mo(7), lit: [`0,5`, `0,3`, `0,2`], found: [`0,6`], say: { at: `0,6`, text: `min(3, 2, 3) = 2` } }, facts: Po(6, 2, `Greedy would have used three.`), lines: [4, 5] }, { label: `Any amount`, kind: `Result`, body: [`7 is two coins as well, 3 + 4. The table can go on as far as is needed.`, `A greedy choice is quick and sometimes wrong. A table of subproblems is a little slower and always right.`], note: { title: `Cost`, icon: `bolt`, text: `O(amount × number of coins).` }, state: { values: Mo(8), found: [`0,7`] }, facts: Po(7, 2), lines: [6] }] };
      Io = [3, 1, 4, 2, 5];
      Lo = [1, 1, 2, 2, 3];
      Ro = (e2) => Object.fromEntries([...Io.map((e3, t2) => [`1,${t2}`, e3]), ...Lo.slice(0, e2).map((e3, t2) => [`0,${t2}`, e3])]);
      zo = `
longest_rising(a):
    for i from the first cell to the last:
        longest[i] ← 1
        for each j before i:
            if a[j] < a[i]:
                longest[i] ← the larger of
                    longest[i] and longest[j] + 1
    return the largest value in longest
`;
      Bo = (e2, t2, n2) => ({ rows: [{ label: `The numbers`, chips: Io.map((e3) => ({ text: e3 })) }, { label: `Cells filled`, detail: `of 5`, value: e2, meter: e2 / 5 }, { label: `Longest so far`, value: t2, active: true }], note: n2 });
      Vo = { id: `longest-increasing-subsequence`, title: `Longest Increasing Subsequence`, createScene: (e2) => ci(e2, { rows: 2, cols: 5, across: [`0`, `1`, `2`, `3`, `4`], down: [`longest`, `number`] }), cards: [q, J(zo), Y(`Progress`)], steps: [{ label: `Rising, with gaps allowed`, kind: `Problem`, body: [`Pick numbers from this row, left to right, so that each is bigger than the one before. You may skip as many as you like. How long can the run be?`, `3, 4, 5 is one such run. Trying every possible selection means 2ⁿ of them.`], state: { values: Ro(0) }, facts: Bo(0, `–`) }, { label: `The best run ending here`, kind: `Idea`, body: [`Ask a smaller question of each cell: what is the longest rising run that <strong>ends at this number</strong>?`, `For 3 it is just itself: 1. For 1 there is nothing smaller before it to follow, so also 1.`], state: { values: Ro(2), found: [`0,1`], say: { at: `0,1`, text: `nothing smaller before` } }, facts: Bo(2, 1), lines: [2, 3] }, { label: `Follow something smaller`, kind: `Step`, body: [`4 can come after any smaller number to its left. Both 3 and 1 are smaller, and each ends a run of length 1.`, `Follow either one and the run is 1 + 1 = 2.`], state: { values: Ro(3), lit: [`0,0`, `0,1`], found: [`0,2`], say: { at: `0,2`, text: `1 + 1 = 2` } }, facts: Bo(3, 2), lines: [4, 5, 6, 7] }, { label: `Only the smaller ones count`, kind: `Step`, body: [`2 cannot follow 3 or 4: they are bigger. It can follow 1, which gives 1 + 1 = 2.`], state: { values: Ro(4), lit: [`0,1`], dim: [`0,0`, `0,2`, `1,0`, `1,2`], found: [`0,3`], say: { at: `0,3`, text: `after 1 only` } }, facts: Bo(4, 2), lines: [5] }, { label: `Take the best of them`, kind: `Step`, body: [`5 is bigger than everything before it, so it can follow any of them. The best runs to follow are the two of length 2.`, `2 + 1 = 3.`], state: { values: Ro(5), lit: [`0,2`, `0,3`], found: [`0,4`], say: { at: `0,4`, text: `2 + 1 = 3` } }, facts: Bo(5, 3), lines: [6, 7] }, { label: `The biggest number in the row`, kind: `Result`, body: [`The answer is the largest value in the back row: 3. It need not be in the last cell.`, `One such run is 3, 4, 5. Each cell looked back at every cell before it: two loops, one inside the other.`], note: { title: `Cost`, icon: `bolt`, text: `O(n²) like this. A cleverer version with binary search gets it down to O(n log n).` }, state: { values: Ro(5), found: [`1,0`, `1,2`, `1,4`, `0,4`], dim: [`1,1`, `1,3`, `0,1`, `0,3`] }, facts: Bo(5, 3, `One longest run: 3, 4, 5.`), lines: [8] }] };
      Ho = [[0, 0, 0, 0, 0], [0, 0, 0, 1, 1], [0, 1, 1, 1, 1], [0, 1, 2, 2, 2]];
      Uo = (e2) => Object.fromEntries(Ho.slice(0, e2).flatMap((e3, t2) => e3.map((e4, n2) => [`${t2},${n2}`, e4])));
      Wo = Object.keys(Uo(4));
      Go = (...e2) => Wo.filter((t2) => !e2.includes(t2));
      Ko = `
longest_common(a, b):
    same[0][any j] ← 0,  same[any i][0] ← 0
    for i from 1 to length of a:
        for j from 1 to length of b:
            if a[i] = b[j]:
                same[i][j] ← same[i − 1][j − 1] + 1
            else:
                same[i][j] ← the larger of
                    same[i − 1][j] and same[i][j − 1]
    return same[last i][last j]
`;
      qo = (e2, t2, n2) => ({ rows: [{ label: `First word`, value: `TAN` }, { label: `Second word`, value: `ANTS` }, { label: `Rows filled`, detail: `of 4`, value: e2, meter: e2 / 4 }, { label: `Longest so far`, value: t2, active: true }], note: n2 });
      Jo = { id: `sequences`, title: `Sequences`, createScene: (e2) => ci(e2, { rows: 4, cols: 5, across: [`–`, `A`, `N`, `T`, `S`], down: [`–`, `T`, `TA`, `TAN`] }), cards: [q, J(Ko), Y(`Two words`)], steps: [{ label: `What two sequences share`, kind: `Problem`, body: [`How alike are TAN and ANTS? One measure is their <strong>longest common subsequence</strong>: the longest run of letters that appears in both, in the same order, though not necessarily side by side. Here it is AN.`, `The table asks the question of every pair of beginnings: a row for each start of TAN, a column for each start of ANTS. Against an empty word, nothing is shared: 0.`], note: { title: `Where you meet it`, text: `File comparison, spell checking, matching DNA.` }, state: { values: Uo(1) }, facts: qo(1, 0), lines: [2] }, { label: `When the letters match`, kind: `Rule one`, body: [`Row T. Against A and against AN, T matches nothing: 0. Against ANT, the last letters are the same: T and T.`, `A match extends whatever the two words shared <em>before</em> those letters. That is the cell up and to the left, plus one: 0 + 1.`], state: { values: Uo(2), lit: [`0,2`], found: [`1,3`], say: { at: `1,3`, text: `T = T: 0 + 1` } }, facts: qo(2, 1), lines: [5, 6] }, { label: `When they differ`, kind: `Rule two`, body: [`Row TA, column A: a match again, so 1. Now the next cell, TA against AN. The last letters, A and N, differ, so one of them is no help.`, `Drop one or the other and take the better result: the cell above, or the cell to the left. Here, 1.`], state: { values: Uo(3), lit: [`1,2`, `2,1`], found: [`2,2`], say: { at: `2,2`, text: `A ≠ N: max(0, 1)` } }, facts: qo(3, 1), lines: [7, 8, 9] }, { label: `Fill the table`, kind: `Fill`, body: [`Row TAN. Against AN, N matches N, and before those letters the words shared 1: so 2. After that the letters differ, and the 2 is carried along.`, `The bottom-right cell covers both whole words. The longest common subsequence has length 2.`], state: { values: Uo(4), lit: [`2,1`], found: [`3,2`, `3,4`], say: { at: `3,2`, text: `N = N: 1 + 1` } }, facts: qo(4, 2), lines: [10] }, { label: `Read the letters back`, kind: `Trace back`, body: [`To recover the letters, walk back from the corner. Where the letters differ, step to whichever neighbour holds the same number. Where they match, that letter is part of the answer: step diagonally.`, `The walk passes two matches, N and then A. Read in order: AN.`], state: { values: Uo(4), found: [`3,4`, `3,3`, `3,2`, `2,1`, `1,0`], dim: Go(`3,4`, `3,3`, `3,2`, `2,1`, `1,0`), say: { at: `2,1`, text: `A, then N` } }, facts: qo(4, `AN`) }, { label: `One pattern, many problems`, kind: `Result`, body: [`Twenty cells, each filled by looking at three neighbours. Comparing every subsequence of one word with the other would double with every letter.`, `Change the rule in the cell and the same table measures other things: the fewest edits to turn one word into another, or the best way to line up two genes.`], note: { title: `Cost`, icon: `bolt`, text: `O(n × m) for words of length n and m.` }, state: { values: Uo(4), found: [`3,4`] }, facts: qo(4, `AN`, `Longest common subsequence: AN.`) }] };
      Yo = [[0, 1, 2, 3], [1, 1, 2, 3], [2, 1, 2, 3], [3, 2, 1, 2]];
      Xo = (e2) => Object.fromEntries(Yo.flatMap((t2, n2) => t2.map((e3, t3) => [`${n2},${t3}`, e3]).filter(([,], t3) => n2 === 0 || t3 === 0 || n2 <= e2)));
      Zo = [`3,3`, `3,2`, `2,1`, `1,0`, `0,0`];
      Qo = Object.keys(Xo(3)).filter((e2) => !Zo.includes(e2));
      $o = `
edit_distance(a, b):
    edits[i][0] ← i,  edits[0][j] ← j
    for each i, and each j:
        if a[i] = b[j]:
            edits[i][j] ← edits[i − 1][j − 1]
        else:
            edits[i][j] ← 1 + the smallest of
                edits[i − 1][j]         // delete
                edits[i][j − 1]         // insert
                edits[i − 1][j − 1]     // replace
    return edits[last i][last j]
`;
      es = (e2, t2, n2) => ({ rows: [{ label: `From`, value: `SEA` }, { label: `To`, value: `EAT` }, { label: `Rows filled`, detail: `of 4`, value: e2, meter: e2 / 4 }, { label: `Edits needed`, value: t2, active: true }], note: n2 });
      ts = { id: `edit-distance`, title: `Edit Distance`, createScene: (e2) => ci(e2, { rows: 4, cols: 4, across: [`–`, `E`, `A`, `T`], down: [`–`, `S`, `SE`, `SEA`] }), cards: [q, J($o), Y(`Two words`)], steps: [{ label: `How far apart are two words?`, kind: `Problem`, body: [`Turn SEA into EAT using three kinds of change: delete a letter, insert a letter, or replace one with another. The fewest changes needed is the <strong>edit distance</strong>.`, `The table has a cell for every pair of beginnings. The edges are easy: turning nothing into EAT takes three inserts, and turning SEA into nothing takes three deletes.`], note: { title: `Where you meet it`, text: `Spell checkers, “did you mean…”, comparing files, matching DNA.` }, state: { values: Xo(0) }, facts: es(1, `–`), lines: [2] }, { label: `When the letters differ`, kind: `Rule one`, body: [`S into E. The letters differ, so one change is needed, on top of the cheapest of three smaller problems: the cell above (delete), the cell to the left (insert), or the cell diagonally back (replace).`, `The cheapest of those is 0, so the answer is 1: replace S with E.`], state: { values: Xo(1), lit: [`0,0`, `0,1`, `1,0`], found: [`1,1`], say: { at: `1,1`, text: `1 + min(0, 1, 1) = 1` } }, facts: es(2, `–`), lines: [6, 7, 8, 9, 10] }, { label: `When they match`, kind: `Rule two`, body: [`SE into E. The last letters are the same, so that letter costs nothing. The answer is whatever it took before it: the cell diagonally back, 1.`, `That 1 was “delete the S”, and it still is.`], state: { values: Xo(2), lit: [`1,0`], found: [`2,1`], say: { at: `2,1`, text: `E = E: still 1` } }, facts: es(3, `–`), lines: [4, 5] }, { label: `The whole table`, kind: `Fill`, body: [`The last cell covers both whole words. A and T differ, so it is 1 plus the smallest of its three neighbours, which is the 1 to its left.`, `SEA becomes EAT in two changes.`], state: { values: Xo(3), lit: [`2,2`, `2,3`, `3,2`], found: [`3,3`], say: { at: `3,3`, text: `1 + min(2, 3, 1) = 2` } }, facts: es(4, 2), lines: [11] }, { label: `Which two changes`, kind: `Trace back`, body: [`Walk back from the corner, each time to the cell the answer came from. A step left is an insert, a step up a delete, a diagonal step a match or a replace.`, `Left: insert T. Then two matches, A and E. Then up: delete S. Two changes, and the table has said which.`], note: { title: `Cost`, icon: `bolt`, text: `O(n × m) for words of length n and m.` }, state: { values: Xo(3), found: Zo, dim: Qo, say: { at: `2,1`, text: `delete S, insert T` } }, facts: es(4, 2, `SEA → EA → EAT`) }] };
      ns = (e2) => 2 ** (7 - e2);
      rs = [128, 64, 32, 16, 8, 4, 2, 1];
      is = Object.fromEntries([...[64, 32, 8, 4, 2, 1].map((e2) => [`x${e2}`, 1]), ...rs.map((e2) => [`m${e2}`, 1])]);
      as = (...e2) => rs.map((t2) => e2.includes(t2) ? `x${t2}` : null);
      os = (...e2) => rs.map((t2) => e2.includes(t2) ? [`m${t2}`] : []);
      ss = (e2) => [...e2.toString(2).padStart(8, `0`)].map((e3) => ({ text: e3, tone: e3 === `1` ? `best` : `quiet` }));
      cs = `
test(x, k):
    mask ← only bit k switched on
    return (x AND mask) is not 0

set(x, k):
    return x OR mask

clear(x, k):
    return x AND (NOT mask)

toggle(x, k):
    return x XOR mask
`;
      ls = (e2, t2, n2, r2, i, a2 = false) => ({ rows: [{ label: `x`, detail: `= ${e2}`, chips: ss(e2) }, { label: `mask`, detail: t2 === null ? `` : a2 ? `= NOT ${255 - t2}` : `= ${t2}`, chips: t2 === null ? [{ text: `none`, tone: `quiet` }] : ss(t2) }, { label: `Operation`, value: n2 }, { label: `Result`, value: r2, active: true }], note: i });
      us = { id: `bits-and-masks`, title: `Bits & Masks`, createScene: (e2) => Kr(e2, { values: is, cells: 8, face: ns, behind: { cells: 8, face: ns } }), cards: [q, J(cs), Y(`The byte`)], steps: [{ label: `A number is a row of switches`, kind: `Concept`, body: [`Inside the machine every number is a row of <strong>bits</strong>: switches that are on or off. Each is worth twice the one to its right: 1, 2, 4, 8 and so on.`, `A block means the bit is on. Here that is 32, 8, 4 and 1, so this byte holds 45. The empty row behind is for a second number.`], state: { key: `b1`, row: as(32, 8, 4, 1), piles: os(), say: { over: 2, text: `32 + 8 + 4 + 1 = 45` } }, facts: ls(45, null, `–`, 45) }, { label: `A mask points at one bit`, kind: `Test`, body: [`To ask about a single bit, make a second number with only that bit on: a <strong>mask</strong>.`, `<strong>AND</strong> keeps a bit only where both rows have one. The 8 bit is on in both, so something survives: the bit is set.`], state: { key: `b2`, row: as(32, 8, 4, 1), piles: os(8), found: [`x8`, `m8`], say: { over: 4, text: `on in both` } }, facts: ls(45, 8, `x AND mask`, `not 0: the bit is on`), lines: [1, 2, 3] }, { label: `OR switches a bit on`, kind: `Set`, body: [`Now a mask with only the 64 bit. <strong>OR</strong> gives a 1 wherever either row has one.`, `The 64 bit comes on and nothing else is touched. 45 becomes 109.`], state: { key: `b3`, row: as(64, 32, 8, 4, 1), piles: os(64), lit: [`x64`, `m64`], say: { over: 1, text: `45 + 64 = 109` } }, facts: ls(45, 64, `x OR mask`, 109), lines: [5, 6] }, { label: `AND with the opposite switches it off`, kind: `Clear`, body: [`To switch the 4 bit off, the mask is turned inside out: every bit on <em>except</em> the 4. Then AND.`, `Every block in front has one behind it apart from the 4, so that is the only one to go. 109 becomes 105.`], state: { key: `b4`, row: as(64, 32, 8, 1), piles: os(128, 64, 32, 16, 8, 2, 1), say: { over: 5, text: `109 − 4 = 105` } }, facts: ls(109, 251, `x AND mask`, 105, void 0, true), lines: [8, 9] }, { label: `XOR flips`, kind: `Toggle`, body: [`<strong>XOR</strong> gives a 1 where the two rows differ. Wherever the mask has a 1, the bit in front turns over.`, `This mask has the 2 and the 1. The 2 bit comes on, the 1 bit goes off. 105 becomes 106.`], state: { key: `b5`, row: as(64, 32, 8, 2), piles: os(2, 1), lit: [`x2`, `m2`, `m1`], say: { over: 6, text: `both flipped` } }, facts: ls(105, 3, `x XOR mask`, 106), lines: [11, 12] }, { label: `Eight answers in a byte`, kind: `Result`, body: [`Each of these is a single machine instruction, and takes the same time whatever the number.`, `That makes bits ideal for flags: file permissions, feature switches, which keys are held down. One 64-bit number holds sixty-four yes-or-no answers.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) for every operation here.` }, state: { key: `b6`, row: as(64, 32, 8, 2), piles: os() }, facts: ls(106, null, `–`, 106) }] };
      ds = (e2) => 2 ** (7 - e2);
      fs = [128, 64, 32, 16, 8, 4, 2, 1];
      ps = { hi: 1, lo: 1, eight: 1, four: 1, m8: 1, m2: 1, m1: 1 };
      ms = (e2) => fs.map((t2) => e2[t2] ?? null);
      hs = (...e2) => fs.map((t2) => e2.includes(t2) ? [`m${t2}`] : []);
      gs = (e2) => [...e2.toString(2).padStart(8, `0`)].map((e3) => ({ text: e3, tone: e3 === `1` ? `best` : `quiet` }));
      _s = `
double(x):
    return x << 1

halve(x):
    return x >> 1

count_ones(x):
    count ← 0
    while x is not 0:
        x ← x AND (x − 1)     // drops the lowest 1
        count ← count + 1
    return count

is_power_of_two(x):
    return x is not 0 and (x AND (x − 1)) = 0
`;
      vs = (e2, t2, n2, r2) => ({ rows: [{ label: `x`, detail: `= ${e2}`, chips: gs(e2) }, { label: `Trick`, value: t2 }, { label: `Gives`, value: n2, active: true }], note: r2 });
      ys = { id: `bit-tricks`, title: `Bit Tricks`, createScene: (e2) => Kr(e2, { values: ps, cells: 8, face: ds, behind: { cells: 8, face: ds } }), cards: [q, J(_s), Y(`The byte`)], steps: [{ label: `Every place is worth double`, kind: `Recap`, body: [`This is 5: the 4 bit and the 1 bit. Each place in the row is worth twice the place to its right.`, `So moving the bits along the row does arithmetic. The row behind is spare for now.`], state: { key: `t1`, row: ms({ 4: `hi`, 1: `lo` }), piles: hs(), say: { over: 5, text: `4 + 1 = 5` } }, facts: vs(5, `–`, 5) }, { label: `Shift left to double`, kind: `Shift`, body: [`<strong>x &lt;&lt; 1</strong> slides every bit one place to the left. Each lands on a place worth twice as much, so the whole number doubles: 10.`, `Shifting k places multiplies by 2<sup>k</sup>.`], state: { key: `t2`, after: `t1`, row: ms({ 8: `hi`, 2: `lo` }), piles: hs(), script: [[{ shift: `hi` }, { shift: `lo` }]], say: { over: 4, text: `8 + 2 = 10` } }, facts: vs(5, `x << 1`, 10), lines: [1, 2] }, { label: `Shift right to halve`, kind: `Shift`, body: [`<strong>x &gt;&gt; 1</strong> slides everything back to the right. Every bit is worth half what it was: 10 becomes 5.`], state: { key: `t3`, after: `t2`, row: ms({ 4: `hi`, 1: `lo` }), piles: hs(), script: [[{ shift: `hi` }, { shift: `lo` }]], say: { over: 5, text: `4 + 1 = 5` } }, facts: vs(10, `x >> 1`, 5), lines: [4, 5] }, { label: `What falls off the end`, kind: `Shift`, body: [`Shift right once more. The 1 bit has nowhere to go, and is dropped. 5 becomes 2: halved, with the remainder thrown away.`, `That last bit says whether a number is odd. <strong>x AND 1</strong> reads it, and is the quickest odd-or-even test there is.`], state: { key: `t4`, after: `t3`, row: ms({ 2: `hi` }), piles: hs(), script: [{ shift: `hi` }], say: { over: 6, text: `5 ÷ 2 = 2` } }, facts: vs(5, `x >> 1`, 2, `The remainder, 1, is lost.`), lines: [4, 5] }, { label: `One less than a number`, kind: `Trick`, body: [`A new number: 12, which is 8 + 4. Behind it stands 12 − 1 = 11.`, `Subtracting 1 always does the same thing to the bits. The lowest 1 goes off, and every 0 below it comes on. Everything above stays as it was.`], state: { key: `t5`, row: ms({ 8: `eight`, 4: `four` }), piles: hs(8, 2, 1), lit: [`four`, `m2`, `m1`], say: { over: 5, text: `the lowest 1` } }, facts: vs(12, `x − 1`, 11) }, { label: `AND them, and the lowest 1 is gone`, kind: `Trick`, body: [`Now <strong>x AND (x − 1)</strong>. Above the lowest 1 the two rows match, so those bits survive. From the lowest 1 down they never both have a block.`, `Exactly one bit disappears: 12 becomes 8.`], state: { key: `t6`, row: ms({ 8: `eight` }), piles: hs(8, 2, 1), found: [`eight`, `m8`], say: { over: 4, text: `12 AND 11 = 8` } }, facts: vs(12, `x AND (x − 1)`, 8), lines: [10] }, { label: `Two things that buys`, kind: `Result`, body: [`To count the 1s in a number, keep knocking off the lowest until nothing is left. The loop runs once per 1, not once per bit.`, `A power of two has exactly one bit on. So x is a power of two when knocking that bit off leaves 0, as it would here.`], note: { title: `Good to know`, text: `Compilers already turn × 2 and ÷ 2 into shifts. Write the arithmetic you mean, and keep these for when bits are the point.` }, state: { key: `t7`, row: ms({ 8: `eight` }), piles: hs() }, facts: vs(8, `x AND (x − 1)`, 0, `So 8 is a power of two.`), lines: [7, 8, 9, 10, 11, 12, 14, 15] }] };
      bs = [7, 6, 5, 4, 3, 2, 1, 0];
      xs = Object.fromEntries([...[1, 3, 4, 5, 6].map((e2) => [`a${e2}`, 1]), ...[3, 4, 5].map((e2) => [`b${e2}`, 1])]);
      Ss = (...e2) => bs.map((t2) => e2.includes(t2) ? `a${t2}` : null);
      Cs = (...e2) => bs.map((t2) => e2.includes(t2) ? [`b${t2}`] : []);
      ws = (e2) => 7 - e2;
      Ts = (...e2) => e2.map((e3) => `a${e3}`);
      Es = `
contains(set, k):
    return bit k of set is on

add(set, k):
    switch bit k on

intersection(a, b):
    return a AND b

union(a, b):
    return a OR b

difference(a, b):
    return a AND (NOT b)
`;
      Ds = (e2) => e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `empty`, tone: `quiet` }];
      Os = (e2, t2, n2, r2, i) => ({ rows: [{ label: `A`, chips: Ds(e2) }, { label: `B`, chips: t2 ? Ds(t2) : [{ text: `not yet`, tone: `quiet` }] }, { label: `Operation`, value: n2 }, { label: `Result`, chips: Ds(r2), active: true }], note: i });
      ks = { id: `bitsets`, title: `Bitsets`, createScene: (e2) => Kr(e2, { values: xs, cells: 8, face: (e3) => bs[e3], behind: { cells: 8, face: (e3) => bs[e3] } }), cards: [q, J(Es), Y(`The sets`)], steps: [{ label: `A set in a single number`, kind: `Concept`, body: [`To store a set of small numbers, give every possible member one bit: on if it is in the set, off if it is not. The cells are numbered 7 down to 0.`, `This row is the set {1, 3, 4}. Is 3 in it? Look at bit 3. No hashing, and no searching.`], state: { key: `s1`, row: Ss(1, 3, 4), piles: Cs(), say: { over: ws(3), text: `3 is in the set` } }, facts: Os([1, 3, 4], null, `contains 3?`, [`yes`]), lines: [1, 2] }, { label: `Add, remove, look up`, kind: `Step`, body: [`These are the mask operations again. Adding 6 means switching bit 6 on. Removing a member switches its bit off. Asking is testing a bit.`, `Each is O(1), and all eight possible members fit in one byte.`], state: { key: `s2`, row: Ss(1, 3, 4, 6), piles: Cs(), lit: [`a6`], say: { over: ws(6), text: `add 6` } }, facts: Os([1, 3, 4, 6], null, `add 6`, [1, 3, 4, 6]), lines: [4, 5] }, { label: `A second set`, kind: `Setup`, body: [`Behind is another set, B = {3, 4, 5}. Combining two sets usually means walking through the members of both.`, `Here each set is just a number, and the two rows line up bit for bit.`], state: { key: `s3`, row: Ss(1, 3, 4, 6), piles: Cs(3, 4, 5) }, facts: Os([1, 3, 4, 6], [3, 4, 5], `–`, []) }, { label: `Intersection is AND`, kind: `Combine`, body: [`Which members are in <em>both</em>? AND the two numbers. A bit survives only where both rows have a block.`, `1 and 6 drop out, leaving {3, 4}. Every member was handled at once, by one instruction.`], state: { key: `s4`, row: Ss(3, 4), piles: Cs(3, 4, 5), found: [...Ts(3, 4), `b3`, `b4`], say: { over: ws(3), text: `in both` } }, facts: Os([1, 3, 4, 6], [3, 4, 5], `A AND B`, [3, 4]), lines: [7, 8] }, { label: `Union is OR`, kind: `Combine`, body: [`Put A back as it was. Which members are in <em>either</em> set? OR the two numbers: a bit is on if it is on in A or in B.`, `5 arrives from B, giving {1, 3, 4, 5, 6}. Taking B’s members <em>out</em> of A is A AND (NOT B).`], state: { key: `s5`, row: Ss(1, 3, 4, 5, 6), piles: Cs(3, 4, 5), found: Ts(1, 3, 4, 5, 6), say: { over: ws(5), text: `from B` } }, facts: Os([1, 3, 4, 6], [3, 4, 5], `A OR B`, [1, 3, 4, 5, 6]), lines: [10, 11] }, { label: `When the members are small numbers`, kind: `Result`, body: [`A real bitset is an array of 64-bit words. A set over a million possible members is about 16,000 words, and a union is 16,000 ORs.`, `It only works when members are small whole numbers, or can be numbered. A Bloom filter is built on one; so are the “visited” marks of a graph search and the sieve for finding primes.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) per member. O(n ÷ 64) to combine two whole sets of n possible members.` }, state: { key: `s6`, row: Ss(1, 3, 4, 5, 6), piles: Cs(3, 4, 5) }, facts: Os([1, 3, 4, 6], [3, 4, 5], `A OR B`, [1, 3, 4, 5, 6]) }] };
      As = { a: { label: `A`, at: [0, 6] }, b: { label: `B`, at: [9, 0] }, c: { label: `C`, at: [24, 6] }, d: { label: `D`, at: [9, 16] } };
      js = [[`a`, `b`, 4], [`b`, `c`, 7], [`c`, `d`, 6], [`d`, `a`, 3], [`a`, `c`, 9], [`b`, `d`, 2]];
      Ms = [`a`, `b`, `c`, `d`];
      Ns = [`a-b`, `b-c`, `c-d`, `d-a`];
      Ps = `
check(route, budget):
    total ← add up the roads along the route
    return total ≤ budget          // one pass: quick

find_best(towns):
    best ← nothing
    for each order the towns could be visited in:
        if that round trip is cheaper than best:
            best ← that round trip
    return best                    // every order: hopeless
`;
      Fs = (e2, t2, n2) => ({ rows: [{ label: `Route`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }, { label: `Cost`, value: t2, active: true }, { label: `Round trips possible`, detail: `for 4 towns`, value: 3 }], note: n2 });
      Is = (e2) => ({ rows: [{ label: `4 towns`, value: `3 round trips` }, { label: `5 towns`, value: `12` }, { label: `10 towns`, value: `181,440` }, { label: `15 towns`, value: `43.6 billion` }, { label: `20 towns`, value: `60 million billion`, active: true }], note: e2 });
      Ls = [di, bi, Ei, Pi, Vi, qi, $i, sa, ma, Ta, Aa, Ba, qa, $a, io, mo, yo, wo, Ao, Fo, Vo, Jo, ts, us, ys, ks, { id: `p-vs-np`, title: `P vs NP`, createScene: (e2) => U2(e2, { nodes: As, edges: js }), cards: [q, J(Ps), Y(`The round`)], steps: [{ label: `A delivery round`, kind: `Problem`, body: [`A van leaves A, has to call at every town once, and come home. Which order makes the cheapest round trip?`, `It sounds like a shortest-path problem, and those were easy. This one is the <strong>travelling salesman problem</strong>, and it is not.`], state: {}, facts: Fs([], `–`) }, { label: `Checking an answer is quick`, kind: `Check`, body: [`Someone hands you a route: A, D, B, C and home. Is it a round trip costing 21 or less? Follow it and add up: 3 + 2 + 7 + 9 = 21. Yes.`, `One pass along the route settles it. Checking a proposed answer is fast however many towns there are.`], state: { lit: Ms, hot: [`d-a`, `b-d`, `b-c`, `a-c`], cold: [`a-b`, `c-d`], tour: [{ to: `a` }, { to: `d`, from: `a` }, { to: `b`, from: `d` }, { to: `c`, from: `b` }, { to: `a`, from: `c` }], say: { at: `a`, text: `total 21` } }, facts: Fs([`A`, `D`, `B`, `C`, `A`], 21), lines: [1, 2, 3] }, { label: `Finding the best is not`, kind: `Search`, body: [`That route went to the nearest town each time, and it is not the best. Round the outside, A, B, C, D and home, costs 4 + 7 + 6 + 3 = 20.`, `How do you know 20 cannot be beaten? Only by ruling out every other order. Every known method that guarantees the best answer takes time that explodes as towns are added.`], state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`], say: { at: `c`, text: `total 20` } }, facts: Fs([`A`, `B`, `C`, `D`, `A`], 20), lines: [5, 6, 7, 8, 9, 10] }, { label: `The count explodes`, kind: `Scale`, body: [`Four towns have only 3 different round trips. Each extra town multiplies the count: 12 for five towns, 181,440 for ten.`, `At twenty towns there are sixty million billion. A machine checking a billion routes a second would need about two years. At thirty towns, far longer than the age of the universe.`], state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] }, facts: Is(`(n − 1)! ÷ 2 round trips for n towns.`) }, { label: `P and NP`, kind: `Concept`, body: [`<strong>P</strong> is the class of problems that can be <em>solved</em> in polynomial time: n, n², n³. Sorting, shortest paths, spanning trees: almost everything in this course.`, `<strong>NP</strong> is the class whose answers can be <em>checked</em> in polynomial time. “Is there a round trip costing 20 or less?” is in NP. Everything in P is in NP too. Whether the two classes are really the same, whether quick to check always means quick to solve, is the most famous open question in computing.`], note: { title: `Unsolved`, icon: `alert`, text: `Almost everyone believes P ≠ NP. No one has proved it. There is a million-dollar prize.` }, state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] }, facts: Is() }, { label: `Knowing when to stop looking`, kind: `In practice`, body: [`The hardest problems in NP are called <strong>NP-complete</strong>: a fast method for any one of them would give a fast method for all. This round trip question is one. So are timetabling, packing, colouring a map, and Sudoku on large grids.`, `When a problem turns out to be one of these, stop hunting for a fast exact algorithm. Use backtracking or dynamic programming if the input is small, or settle for a method that gets close to the best quickly.`], note: { title: `Good to know`, text: `The knapsack table from earlier is fast only while the capacity is a small number.` }, state: { found: Ms, hot: Ns, cold: [`a-c`, `b-d`] }, facts: Is() }] }];
    }
  });

  // course:index-BIqIpVGL.js
  var index_BIqIpVGL_exports = {};
  __export(index_BIqIpVGL_exports, {
    A: () => z,
    C: () => U,
    D: () => W,
    E: () => ze,
    O: () => Ne,
    S: () => $e,
    T: () => G,
    _: () => q,
    a: () => Mt,
    attachDrawer: () => el,
    attachLanguages: () => bu,
    attachSearch: () => Yl,
    attachTheme: () => nu,
    b: () => Ge,
    c: () => Et,
    catalog: () => t,
    clearSearch: () => Jl,
    complete: () => jc,
    d: () => It,
    f: () => Pt,
    g: () => J,
    h: () => Y,
    heading: () => ll,
    i: () => At,
    icon: () => K2,
    initLocale: () => ie2,
    isDone: () => kc,
    j: () => S,
    k: () => je,
    l: () => X,
    language: () => v,
    lesson: () => Tc,
    lessons: () => Ec,
    m: () => zt,
    moveTimeline: () => pl,
    n: () => Kr,
    notify: () => su,
    o: () => Dt,
    p: () => Nt,
    r: () => Sn,
    recent: () => Fc,
    remember: () => Ic,
    s: () => jt,
    searching: () => Wl,
    selectingLanguage: () => du,
    setupTimeline: () => gl,
    socialIcon: () => _t2,
    t: () => ci,
    timeline: () => fl,
    translate: () => S,
    u: () => Ot,
    v: () => H,
    w: () => V,
    x: () => Re,
    y: () => Ke
  });
  function getLanguage(code) {
    if (loaders.has(code)) return loaders.get(code).promise;
    const script = document.createElement("script");
    const entry = {};
    entry.promise = new Promise((resolve, reject) => {
      entry.resolve = resolve;
      script.onerror = () => {
        loaders.delete(code);
        reject(new Error("Cannot open language pack " + code));
      };
    });
    loaders.set(code, entry);
    script.src = "./locales/" + code + ".js";
    document.head.append(script);
    return entry.promise;
  }
  function a(e2) {
    for (let [n2, r2] of t.chapters.entries()) {
      let t2 = r2.lessons.findIndex((t3) => t3.id === e2);
      if (t2 >= 0) return { chapter: n2, lesson: t2 };
    }
    return null;
  }
  function c(e2, t2) {
    return t2 ? e2.replace(/\{(\w+)\}/g, (e3, n2) => n2 in t2 ? String(t2[n2]) : e3) : e2;
  }
  function l(e2, t2, n2 = false) {
    if (typeof e2 == `string`) return n2 ? t2(e2) : e2;
    if (Array.isArray(e2)) return e2.map((e3) => l(e3, t2, n2));
    if (e2 && typeof e2 == `object`) {
      let r2 = {};
      for (let [i, a2] of Object.entries(e2)) r2[i] = l(a2, t2, n2 ? !s.has(i) : o.has(i));
      return r2;
    }
    return e2;
  }
  function u(e2, t2, n2 = t2(e2.title)) {
    return { ...e2, title: n2, steps: e2.steps.map((e3) => l(e3, t2)) };
  }
  function d(e2) {
    return e2.trim().split(`
`).map((e3) => ({ indent: e3.length - e3.trimStart().length, text: e3.trim() }));
  }
  function y(e2) {
    p = e2;
  }
  function b(e2, { shared: t2, lessons: n2 }) {
    let r2 = h[e2] ??= { shared: {}, scoped: {} };
    t2 && Object.assign(r2.shared, t2), n2 && Object.assign(r2.scoped, n2);
    for (let t3 of Object.keys(g)) t3.startsWith(`${e2}:`) && delete g[t3];
  }
  function S(e2, t2, n2 = m) {
    if (p !== `en` && typeof e2 == `string`) {
      let t3 = h[p], r2 = (n2 == null ? void 0 : t3?.scoped[n2]?.[e2]) ?? t3?.shared[e2];
      r2 !== void 0 && (e2 = r2);
    }
    return c(e2, t2);
  }
  function C(e2) {
    if (p === `en`) return e2;
    let t2 = `${p}:${e2.id}`;
    return g[t2] ??= u(e2, (t3) => S(t3, null, e2.id));
  }
  function w(e2) {
    try {
      let t2 = new Intl.DisplayNames([p], { type: `language` }).of(e2);
      if (t2 && t2 !== e2) return t2.charAt(0).toLocaleUpperCase(p) + t2.slice(1);
    } catch {
    }
    return v(e2)?.english ?? e2;
  }
  function te2(e2, t2 = _()) {
    if (t2 === `en` || !M2(t2, e2)) return Promise.resolve();
    let n2 = `${t2}/${e2}`;
    return F2[n2] ??= ee[`./${n2}.json`]().then((n3) => b(t2, e2 === `ui` ? { shared: n3.default } : { lessons: n3.default }), (e3) => {
      throw delete F2[n2], e3;
    }), F2[n2];
  }
  function I2() {
    try {
      let e2 = localStorage.getItem(P2);
      return N2.has(e2) ? e2 : null;
    } catch {
      return null;
    }
  }
  function ne2() {
    let e2 = navigator.languages?.length ? navigator.languages : [navigator.language || `en`];
    for (let t2 of e2) {
      let e3 = String(t2).toLowerCase(), n2 = { iw: `he`, in: `id` }[e3.split(`-`)[0]] ?? e3.split(`-`)[0];
      if (n2 === `zh` && (n2 = /-(hant|tw|hk|mo)\b/.test(e3) ? `zh-Hant` : `zh-Hans`), N2.has(n2)) return n2;
    }
    return `en`;
  }
  function re2() {
    let e2 = document.documentElement;
    e2.lang = _(), e2.dir = v()?.dir ?? `ltr`;
  }
  async function L2(e2, { remember: t2 = true } = {}) {
    if (!N2.has(e2)) return false;
    if (await te2(`ui`, e2), y(e2), re2(), t2) try {
      localStorage.setItem(P2, e2);
    } catch {
    }
    return true;
  }
  async function ie2() {
    try {
      await L2(I2() ?? ne2(), { remember: false });
    } catch {
      y(`en`);
    }
    re2();
  }
  function z(e2, t2 = true) {
    return `M${e2.map(([e3, t3]) => `${R2(e3)} ${R2(t3)}`).join(`L`)}${t2 ? `Z` : ``}`;
  }
  function oe2(e2, t2, n2, r2, i, a2) {
    if (!n2) return [[e2, t2]];
    let o2 = [];
    for (let s2 = 0; s2 <= a2; s2 += 1) {
      let c2 = (r2 + (i - r2) * s2 / a2) * ae2;
      o2.push([e2 + n2 * Math.cos(c2), t2 + n2 * Math.sin(c2)]);
    }
    return o2;
  }
  function se2({ x: e2, y: t2, w: n2, d: r2, r: i = 0 }) {
    let a2 = e2, o2 = e2 + n2, s2 = t2, c2 = t2 + r2, l2 = (e3, t3) => oe2(a2 + i, c2 - i, i, e3, t3, 5), u2 = (e3, t3) => oe2(o2 - i, c2 - i, i, e3, t3, 5), d2 = (e3, t3) => oe2(o2 - i, s2 + i, i, e3, t3, 5), f2 = (e3, t3) => oe2(a2 + i, s2 + i, i, e3, t3, 10);
    return { left: [...l2(135, 90), ...u2(90, 45)], right: [...u2(45, 0), ...d2(0, -45)], back: [...d2(-45, -90), ...f2(-90, -180), ...l2(180, 135)] };
  }
  function ce2({ angle: e2 = 25, origin: t2 = [0, 0] } = {}) {
    let n2 = Math.cos(e2 * ae2), r2 = Math.sin(e2 * ae2), i = (e3, i2, a3 = 0) => [t2[0] + (e3 - i2) * n2, t2[1] + (e3 + i2) * r2 - a3], a2 = (e3, t3) => e3.map(([e4, n3]) => i(e4, n3, t3));
    function o2({ x: e3, y: t3, z: n3 = 0, w: r3, d: i2, r: o3 = 0 }) {
      let s3 = se2({ x: e3, y: t3, w: r3, d: i2, r: o3 }), c2 = a2([...s3.left, ...s3.right, ...s3.back], n3);
      return { points: c2, d: z(c2) };
    }
    function s2({ x: e3, y: t3, z: n3 = 0, w: r3, d: o3, h: s3, r: c2 = 0 }) {
      let l2 = se2({ x: e3, y: t3, w: r3, d: o3, r: c2 }), u2 = n3 + s3, d2 = a2(l2.left, u2), f2 = a2(l2.left, n3), p2 = a2(l2.right, u2), m2 = a2(l2.right, n3), h2 = a2(l2.back, u2), g2 = [...d2, ...p2, ...h2], _2 = [...d2, ...f2.slice().reverse()], v2 = [...p2, ...m2.slice().reverse()], y2 = p2.length - 1;
      return { top: { points: g2, d: z(g2) }, left: { points: _2, d: z(_2) }, right: { points: v2, d: z(v2) }, base: z([...f2, ...m2], false), crown: z([...h2, ...d2], false), rim: z(p2, false), edges: { left: z([d2[0], f2[0]], false), front: z([p2[0], m2[0]], false), right: z([p2[y2], m2[y2]], false) }, center: { top: i(e3 + r3 / 2, t3 + o3 / 2, u2), left: i(e3 + r3 / 2, t3 + o3, n3 + s3 / 2), right: i(e3 + r3, t3 + o3 / 2, n3 + s3 / 2) } };
    }
    return { cx: n2, sy: r2, project: i, lift: a2, plate: o2, prism: s2, onFace: { left: ([e3, t3]) => `matrix(${R2(n2)} ${R2(r2)} 0 1 ${R2(e3)} ${R2(t3)})`, right: ([e3, t3]) => `matrix(${R2(n2)} ${R2(-r2)} 0 1 ${R2(e3)} ${R2(t3)})`, top: ([e3, t3]) => `matrix(${R2(n2)} ${R2(-r2)} ${R2(n2)} ${R2(r2)} ${R2(e3)} ${R2(t3)})` } };
  }
  function De2(e2, t2) {
    for (let n2 in t2) if (Math.abs((e2[n2] ?? 0) - t2[n2]) > 1e-3) return false;
    return true;
  }
  function Oe2(e2) {
    let t2 = [0];
    for (let n2 = 1; n2 < e2.length; n2 += 1) {
      let [r2, i, a2] = e2[n2 - 1], [o2, s2, c2] = e2[n2];
      t2.push(t2[n2 - 1] + Math.hypot(o2 - r2, s2 - i, c2 - a2));
    }
    return { points: e2, lengths: t2, total: t2[t2.length - 1] };
  }
  function ke2({ points: e2, lengths: t2, total: n2 }, r2) {
    if (n2 === 0) return e2[e2.length - 1];
    let i = me2(r2) * n2, a2 = 1;
    for (; a2 < e2.length - 1 && t2[a2] < i; ) a2 += 1;
    let o2 = t2[a2] - t2[a2 - 1] || 1, s2 = (i - t2[a2 - 1]) / o2;
    return e2[a2 - 1].map((t3, n3) => he2(t3, e2[a2][n3], s2));
  }
  function Ae2(e2, t2, n2) {
    let r2 = 2 * ue2 * e2.cx, i = 2 * ue2 * e2.sy, [a2, o2] = e2.project(0, 0, n2), s2 = (e3) => Math.round(e3 * 1e3) / 1e3;
    return `
  <svg class="stage-grid" viewBox="${t2}" aria-hidden="true">
    <defs>
      <pattern id="sc-floor" x="${s2(a2)}" y="${s2(o2 - i / 2)}" width="${s2(r2)}" height="${s2(i)}" patternUnits="userSpaceOnUse">
        <path d="M0 ${s2(i / 2)}L${s2(r2 / 2)} 0L${s2(r2)} ${s2(i / 2)}L${s2(r2 / 2)} ${s2(i)}Z"/>
      </pattern>
    </defs>
    <rect x="-3000" y="-2200" width="6700" height="4900" fill="url(#sc-floor)"/>
  </svg>`;
  }
  function je(e2) {
    let t2 = 0;
    return e2.map(({ at: e3, ...n2 }) => {
      let r2 = Math.max(0, e3 - t2);
      return t2 = Math.max(e3, t2) + n2.dur, { ...n2, delay: r2 };
    });
  }
  function Me2(e2, t2) {
    t2.setAttribute(`transform`, `translate(${B2(e2.tx ?? 0)} ${B2(e2.ty ?? 0)})`);
  }
  function Ne(e2, { view: t2, origin: n2, floor: r2 = 0, defs: i = ``, label: a2 = `Isometric diagram`, flowDepth: o2 = 650, room: s2 = {}, bare: c2 = false }) {
    let l2 = { ...be2, ...s2 }, u2 = t2.join(` `), d2 = ce2({ angle: 25, origin: n2 });
    e2.style.setProperty(`--view-w`, t2[2]), e2.style.setProperty(`--view-h`, t2[3]), e2.innerHTML = `${Ae2(d2, u2, r2)}
    <svg class="scene${c2 ? ` scene--bare` : ``}" viewBox="${u2}" role="img" aria-label="${S(a2)}"><defs>${i}</defs></svg>`;
    let f2 = e2.querySelector(`.scene`), p2 = e2.querySelector(`.stage-grid`), m2 = /* @__PURE__ */ new Map(), h2 = { x: t2[0], y: t2[1], w: t2[2], h: t2[3] }, g2 = null, _2 = 0, v2 = false, y2 = 0, b2 = () => {
      let e3 = [h2.x, h2.y, h2.w, h2.h].map((e4) => Math.round(e4 * 100) / 100).join(` `);
      f2.setAttribute(`viewBox`, e3), p2.setAttribute(`viewBox`, e3);
    };
    function x(n3) {
      let r3 = [e2.clientWidth || t2[2], e2.clientHeight || t2[3]], i2 = n3.w + l2.side * 2, a3 = n3.h + l2.above + l2.below, o3 = Math.min(r3[0] / i2, r3[1] / a3, ve2), s3 = [r3[0] / o3, r3[1] / o3];
      return { x: n3.x - l2.side + (i2 - s3[0]) / 2, y: n3.y - l2.above + (a3 - s3[1]) / 2, w: s3[0], h: s3[1] };
    }
    function C2(e3, t3 = false) {
      if (!e3) return;
      let { all: n3, solid: r3 } = e3, i2 = g2?.solid, a3 = (e4) => Math.max(4, e4 * 0.015), o3 = !i2 || !r3 || [`x`, `y`, `w`, `h`].some((e4) => Math.abs(r3[e4] - i2[e4]) > a3(e4 === `x` || e4 === `w` ? r3.w : r3.h));
      g2 = e3;
      let s3 = x(n3), c3 = n3.x >= h2.x + 6 && n3.y >= h2.y + 6 && n3.x + n3.w <= h2.x + h2.w - 6 && n3.y + n3.h <= h2.y + h2.h - 6, l3 = Math.abs(s3.w / s3.h - h2.w / h2.h) < 0.01, u3 = l3 && [`x`, `y`, `w`, `h`].every((e4) => Math.abs(s3[e4] - h2[e4]) < h2.w * 0.01);
      !t3 && (u3 || !o3 && c3 && l3 && s3.w >= h2.w * 0.9) || w2(s3, t3);
    }
    function w2(e3, t3 = false) {
      if (cancelAnimationFrame(y2), t3 || Te2()) {
        h2 = e3, b2();
        return;
      }
      let n3 = { ...h2 }, r3 = performance.now(), i2 = e3.w > n3.w ? 620 : 860, a3 = (t4) => {
        let o3 = Math.min(1, (t4 - r3) / i2), s3 = ge2.inOut(o3);
        for (let t5 of [`x`, `y`, `w`, `h`]) h2[t5] = n3[t5] + (e3[t5] - n3[t5]) * s3;
        b2(), o3 < 1 && (y2 = requestAnimationFrame(a3));
      };
      y2 = requestAnimationFrame(a3);
    }
    function T2() {
      let e3 = f2.getScreenCTM(), t3 = (e4, [t4, n4, r4, i3]) => e4 ? [Math.min(e4[0], t4), Math.min(e4[1], n4), Math.max(e4[2], r4), Math.max(e4[3], i3)] : [t4, n4, r4, i3], n3 = null, r3 = null;
      for (let i3 of e3 ? m2.values() : []) {
        if (i3.props.o < 0.5) continue;
        let a3 = i3.el.getBoundingClientRect();
        if (!a3.width && !a3.height) continue;
        let o3 = [(a3.left - e3.e) / e3.a, (a3.top - e3.f) / e3.d, (a3.right - e3.e) / e3.a, (a3.bottom - e3.f) / e3.d];
        n3 = t3(n3, o3), ye2.test(i3.base) || (r3 = t3(r3, o3));
      }
      let i2 = (e4) => e4 && { x: e4[0], y: e4[1], w: e4[2] - e4[0], h: e4[3] - e4[1] };
      return n3 && { all: i2(n3), solid: i2(r3) };
    }
    function E(e3) {
      let t3 = [...e3.keys()].map((e4) => [e4, e4.props, e4.offset]);
      for (let [t4, n4] of e3) t4.props = n4 ?? { ...t4.props, o: 0 }, t4.offset = _e2;
      for (let t4 of e3.keys()) ae3(t4);
      let n3 = T2();
      for (let [e4, n4, r3] of t3) e4.props = n4, e4.offset = r3;
      for (let t4 of e3.keys()) ae3(t4);
      return n3;
    }
    let D = (e3, t3) => {
      let n3 = Math.min(e3.x, t3.x), r3 = Math.min(e3.y, t3.y);
      return { x: n3, y: r3, w: Math.max(e3.x + e3.w, t3.x + t3.w) - n3, h: Math.max(e3.y + e3.h, t3.y + t3.h) - r3 };
    };
    function O(e3) {
      e3.x >= h2.x + 6 && e3.y >= h2.y + 6 && e3.x + e3.w <= h2.x + h2.w - 6 && e3.y + e3.h <= h2.y + h2.h - 6 || w2(x(e3));
    }
    let k = 1;
    function A2() {
      let t3 = xe2?.matches ? Math.min(we2, Math.max(1, Ce2 / (e2.clientWidth || Ce2))) : 1;
      if (!(Math.abs(t3 - k) < 0.02)) {
        k = t3;
        for (let e3 of m2.values()) e3.label && ae3(e3);
      }
    }
    A2();
    let j2 = typeof ResizeObserver > `u` ? null : new ResizeObserver(() => {
      A2(), g2 && C2(g2, true);
    });
    j2?.observe(e2);
    let ee2 = { iso: d2, get: (e3) => m2.get(e3) }, M3 = 0, N3 = 0, P3 = false, F3 = { depth: o2, el: document.createElementNS(le2, `g`) };
    F3.el.setAttribute(`class`, `beads`), f2.append(F3.el);
    let te3 = /* @__PURE__ */ new Set([F3]), I3 = [], ne3 = [], re3 = [], L3 = (e3, t3) => re3.push(setTimeout(e3, t3));
    function ie3(e3, t3, n3, r3) {
      let { offset: i2, pivot: a3 } = r3, o3 = r3.rides ? m2.get(r3.rides)?.offset.dz ?? 0 : 0, s3 = (e3.z ?? 0) + i2.dz + o3, [c3, l3] = d2.project(e3.x ?? 0, e3.y ?? 0, s3);
      if (r3.shadow) {
        let t4 = Math.max(0, s3 - (e3.g ?? s3)), n4 = Math.min(1, t4 / 10) * (1 - Math.min(1, t4 / 170) * 0.75);
        r3.shadow.style.display = n4 < 0.02 ? `none` : ``, r3.shadow.setAttribute(`transform`, `translate(0 ${B2(t4)})`), r3.shadow.style.opacity = B2(n4);
      }
      let u3 = `translate(${B2(c3 + i2.dx)} ${B2(l3)})`, f3 = r3.label ? k : 1, p3 = e3.s * i2.sx * f3, h3 = e3.s * i2.sy * f3;
      (Math.abs(p3 - 1) > 2e-3 || Math.abs(h3 - 1) > 2e-3) && (u3 += ` translate(${a3[0]} ${a3[1]}) scale(${B2(p3 * 10) / 10} ${B2(h3 * 10) / 10}) translate(${-a3[0]} ${-a3[1]})`), t3.setAttribute(`transform`, u3);
    }
    function ae3(e3) {
      let { o: t3 } = e3.props;
      e3.el.style.display = t3 <= 1e-3 ? `none` : ``, e3.el.style.opacity = t3 >= 0.999 ? `` : B2(t3), e3.draw(e3.props, e3.el, ee2, e3), e3.shape?.(e3.props, e3.el, ee2, e3);
    }
    function R3(e3, { markup: t3 = ``, className: n3 = ``, props: r3 = {}, depth: i2 = 0, pivot: a3 = [0, 0], draw: o3 = ie3, shape: s3, tracks: c3 = [], rides: l3 = null, setText: u3, update: d3 } = {}) {
      let p3 = document.createElementNS(le2, `g`);
      p3.innerHTML = t3;
      let h3 = { id: e3, el: p3, base: `actor ${n3}`.trim(), label: Se2.test(n3), cls: ``, text: void 0, props: { o: 0, s: 1, ...r3 }, depth: i2, pivot: a3.map(B2), draw: o3, shape: s3, tracks: c3, rides: l3, setText: u3, update: d3, tween: null, queue: [], fx: [], bob: 0, bobNow: 0, bobPhase: 0, bobSign: 1, linger: 0, offset: _e2, live: false, shadow: p3.querySelector(`:scope > .shadow`) };
      return p3.setAttribute(`class`, h3.base), p3.dataset.actor = e3, f2.append(p3), m2.set(e3, h3), P3 = true, ae3(h3), h3;
    }
    function z3() {
      P3 = false;
      let e3 = [...m2.values(), ...te3].sort((e4, t4) => e4.depth - t4.depth), t3 = false, n3 = f2.firstElementChild;
      for (let r3 of e3) n3.nextElementSibling !== r3.el && (t3 = true), n3 = r3.el;
      t3 && f2.append(...e3.map((e4) => e4.el));
    }
    function oe3(e3, { cls: t3, text: n3, depth: r3 }) {
      t3 !== void 0 && t3 !== e3.cls && (e3.cls = t3, e3.el.setAttribute(`class`, `${e3.base} ${t3}`.trim())), n3 !== void 0 && n3 !== e3.text && (e3.text = n3, e3.setText?.(n3, e3.el)), r3 !== void 0 && r3 !== e3.depth && (e3.depth = r3, P3 = true);
    }
    function se3(e3, t3, n3 = 1) {
      t3 && e3.bobNow < 0.01 && (e3.bobPhase = 0, e3.bobSign = n3), e3.bob = t3;
    }
    function ue3(e3, t3) {
      let n3 = e3.queue.shift();
      if (!n3) {
        e3.tween = null;
        return;
      }
      let { cls: r3, depth: i2, text: a3, data: o3, delay: s3 = 0, dur: c3 = de2, ease: l3 = `inOut`, arc: u3 = 0, path: d3, land: f3 = 0, bob: p3 = 0, enter: m3, from: h3, fx: g3, ..._3 } = n3, v3 = { ...e3.props, o: 1, s: 1, ..._3 };
      if (Ee2(e3) && v3.o > 0 && (e3.props = { ...v3, ...h3, o: 0 }, m3)) for (let t4 in m3) e3.props[t4] += m3[t4];
      let y3 = De2(e3.props, v3);
      y3 || (e3.bob = 0);
      let b3 = { ...e3.props };
      e3.tween = { from: b3, to: v3, start: t3 + s3, dur: y3 ? 0 : c3, ease: ge2[l3] ?? ge2.inOut, arc: u3, line: d3 && !y3 ? Oe2([[b3.x, b3.y, b3.z], ...d3, [v3.x, v3.y, v3.z]]) : null, land: f3, bob: p3, dress: { cls: r3, text: a3, depth: i2 }, begun: false }, o3 !== void 0 && e3.update?.(o3, e3.el);
    }
    function je3(e3, t3, n3) {
      let { from: r3, to: i2 } = t3, a3 = t3.ease(n3);
      for (let t4 in i2) t4 !== `o` && (e3.props[t4] = he2(r3[t4] ?? i2[t4], i2[t4], a3));
      t3.line && ([e3.props.x, e3.props.y, e3.props.z] = ke2(t3.line, a3)), t3.arc && (e3.props.z += t3.arc * Math.sin(Math.PI * me2(a3))), e3.props.o = i2.o >= r3.o ? he2(r3.o, i2.o, me2(n3 / 0.4)) : he2(r3.o, i2.o, n3), t3.falling = e3.props.z < t3.height, t3.height = e3.props.z;
    }
    function Me3(e3, t3, n3) {
      if (!e3.fx.length && !e3.bob && !e3.bobNow) return e3.offset = _e2, false;
      let r3 = 0, i2 = 0, a3 = 1, o3 = 1;
      e3.fx = e3.fx.filter((e4) => t3 < e4.start + e4.dur);
      for (let n4 of e3.fx) {
        let e4 = (t3 - n4.start) / n4.dur;
        if (e4 < 0) continue;
        let s3 = 1 - e4;
        if (n4.type === `squash`) {
          let t4 = Math.exp(-4.5 * e4) * Math.sin(e4 * Math.PI * 3.5) * 1.5 * s3;
          o3 *= 1 - n4.amp * t4, a3 *= 1 + n4.amp * 0.5 * t4;
        } else n4.type === `shake` ? i2 += n4.amp * Math.sin(e4 * Math.PI * 6) * s3 : n4.type === `hop` && (r3 += n4.amp * Math.sin(Math.PI * e4));
      }
      if (e3.bob || e3.bobNow) {
        let t4 = e3.bob - e3.bobNow;
        e3.bobNow += t4 * (1 - Math.exp(-n3 / (t4 > 0 ? fe2.easeIn : fe2.easeOut))), Math.abs(e3.bob - e3.bobNow) < 0.01 && (e3.bobNow = e3.bob), e3.bobPhase += n3 / fe2.period * Math.PI * 2, r3 += e3.bobNow * e3.bobSign * Math.sin(e3.bobPhase);
      }
      return e3.offset = { dz: r3, dx: i2, sx: a3, sy: o3 }, e3.fx.length > 0 || e3.bob !== 0 || e3.bobNow !== 0;
    }
    function Ne3(e3) {
      for (let t3 of I3) for (t3.due += e3 * t3.rate; t3.due >= 1; ) {
        --t3.due;
        let e4 = document.createElementNS(le2, `circle`);
        e4.setAttribute(`class`, `bead ${t3.cls}`.trim()), e4.setAttribute(`r`, t3.size), F3.el.append(e4), ne3.push({ flow: t3, el: e4, d: 0 });
      }
      ne3 = ne3.filter((t3) => {
        let { line: n3, speed: r3, burst: i2 } = t3.flow;
        t3.d += r3 * e3;
        let [a3, o3] = ke2(n3, t3.d / n3.total);
        return t3.d >= n3.total ? (t3.el.remove(), i2 && V3(a3, o3), false) : (t3.el.setAttribute(`transform`, `translate(${B2(a3)} ${B2(o3)})`), t3.el.style.opacity = B2(Math.min(1, t3.d / 14, (n3.total - t3.d) / 10 + 0.35)), true);
      });
    }
    function V3(e3, t3) {
      let n3 = document.createElementNS(le2, `circle`);
      n3.setAttribute(`class`, `bead-pop`), n3.setAttribute(`cx`, B2(e3)), n3.setAttribute(`cy`, B2(t3)), n3.setAttribute(`r`, 5), F3.el.append(n3), setTimeout(() => n3.remove(), 520);
    }
    function Pe3(e3) {
      let t3 = Math.min(0.05, (e3 - N3) / 1e3);
      N3 = e3;
      let n3 = I3.length > 0 || ne3.length > 0;
      n3 && Ne3(t3);
      for (let r3 of m2.values()) {
        let i2 = false;
        for (; r3.tween; ) {
          let t4 = r3.tween;
          if (e3 < t4.start) {
            n3 = true;
            break;
          }
          t4.begun || (t4.begun = true, oe3(r3, t4.dress)), i2 = true;
          let a4 = t4.dur > 0 ? (e3 - t4.start) / t4.dur : 1;
          if (a4 < 1) {
            je3(r3, t4, a4), n3 = true;
            break;
          }
          r3.props = { ...t4.to }, r3.linger = 2;
          let o4 = t4.start + t4.dur;
          t4.land && r3.fx.push({ type: `squash`, amp: t4.land, start: e3, dur: 460 }), r3.queue.length || se3(r3, t4.bob, t4.falling ? -1 : 1), ue3(r3, o4);
        }
        let a3 = r3.tracks.some((e4) => m2.get(e4)?.live) || r3.rides !== null && m2.get(r3.rides)?.live === true, o3 = Me3(r3, e3, t3), s3 = r3.linger > 0;
        s3 && --r3.linger, (o3 || a3 || s3) && (n3 = true), (i2 || o3 || a3 || r3.live) && ae3(r3), r3.live = o3 || r3.tween !== null || s3;
      }
      P3 && z3(), M3 = n3 ? requestAnimationFrame(Pe3) : 0;
    }
    let H3 = () => {
      M3 ||= (N3 = performance.now(), requestAnimationFrame(Pe3));
    };
    function Fe3() {
      for (let e3 of re3) clearTimeout(e3);
      re3 = [], I3 = [];
      for (let e3 of ne3) e3.el.classList.add(`is-leaving`), setTimeout(() => e3.el.remove(), 260);
      ne3 = [];
    }
    function Ie3(e3, { animate: t3 = true } = {}) {
      let n3 = performance.now(), r3 = !t3 || Te2();
      Fe3();
      let i2 = /* @__PURE__ */ new Map(), a3 = 1 / 0, o3 = 0;
      for (let t4 of m2.values()) {
        let n4 = e3[t4.id], r4 = n4 ? [].concat(n4) : Ee2(t4) ? [] : [{ o: 0, dur: 260 }], s4 = n4 ? t4.props : null;
        for (let { delay: e4, dur: t5, ease: i3, arc: a4, path: o4, land: c5, bob: l4, enter: u4, from: d3, fx: f3, data: p3, cls: m3, depth: h3, text: g3, ..._3 } of n4 ? r4 : []) s4 = { ...s4, o: 1, s: 1, ..._3 };
        i2.set(t4, s4);
        let c4 = s4 ?? { ...t4.props, o: 0 };
        !ye2.test(t4.base) && Object.keys(c4).some((e4) => typeof c4[e4] == `number` && Math.abs(c4[e4] - (t4.props[e4] ?? 0)) > 0.5) && (a3 = Math.min(a3, r4[0]?.delay ?? 0), o3 = Math.max(o3, r4.reduce((e4, t5) => e4 + (t5.delay ?? 0) + (t5.dur ?? de2), 0)));
      }
      let s3 = r3 || !v2, c3 = E(i2), l3 = s3 ? null : T2(), u3 = l3 && c3 ? x(D(l3.all, c3.all)) : null;
      _2 = u3 && u3.w > h2.w * 1.05 ? 380 : 0;
      for (let t4 of m2.values()) {
        let i3 = e3[t4.id];
        if (!i3 && Ee2(t4)) {
          t4.tween = null, t4.queue = [], t4.fx = [];
          continue;
        }
        let a4 = i3 ? Array.isArray(i3) ? i3 : [i3] : [{ o: 0, dur: 260 }];
        if (i3 && (a4[0] = { cls: ``, ...a4[0] }), _2 && (a4[0] = { ...a4[0], delay: (a4[0].delay ?? 0) + _2 }), r3) {
          for (let { delay: e4, dur: n4, ease: r4, arc: i4, path: o4, land: s4, bob: c4, enter: l4, from: u4, fx: d3, data: f3, cls: p3, depth: m3, text: h3, ...g3 } of a4) t4.props = { ...t4.props, o: 1, s: 1, ...g3 }, oe3(t4, { cls: p3, depth: m3, text: h3 }), f3 !== void 0 && t4.update?.(f3, t4.el);
          t4.tween = null, t4.queue = [], t4.fx = [], t4.bob = 0, t4.bobNow = 0, t4.offset = _e2, ae3(t4);
        } else {
          t4.fx = t4.fx.filter((e4) => e4.start <= n3);
          for (let e4 of a4[0].fx ?? []) t4.fx.push({ dur: 460, amp: 0.08, ...e4, start: n3 + _2 + (e4.at ?? 0) });
          t4.queue = a4.slice(), ue3(t4, n3);
        }
      }
      P3 && z3(), U3(c3, l3, s3, a3 + _2, o3 + _2), v2 = true, r3 || H3();
    }
    function U3(e3, t3, n3, r3, i2) {
      if (!e3 || !t3) return C2(e3, n3);
      let a3 = (e4, t4) => t4 > 30 ? L3(e4, t4) : e4(), o3 = _2 || r3 === 1 / 0 ? 0 : Math.max(0, r3 - 240);
      if (!([`x`, `y`].some((n4) => t3.all[n4] < e3.all[n4] - 6) || t3.all.x + t3.all.w > e3.all.x + e3.all.w + 6 || t3.all.y + t3.all.h > e3.all.y + e3.all.h + 6)) return a3(() => C2(e3), o3);
      a3(() => O(D(t3.all, e3.all)), o3), a3(() => C2(e3), i2 + 80);
    }
    function Le3({ x: e3, y: t3, z: n3 = 0, w: r3, d: i2, depth: a3 = 1, at: o3 = 0, tone: s3 = `` }) {
      Te2() || L3(() => {
        let o4 = document.createElementNS(le2, `path`);
        o4.setAttribute(`class`, `spot ${s3}`.trim()), o4.setAttribute(`d`, d2.plate({ x: e3 - 7, y: t3 - 7, z: n3, w: r3 + 14, d: i2 + 14, r: 9 }).d);
        let c3 = { depth: a3, el: o4 };
        te3.add(c3), f2.append(o4), z3(), setTimeout(() => {
          o4.remove(), te3.delete(c3);
        }, 1500);
      }, o3 + _2);
    }
    function Re3(e3, { after: t3 = 0 } = {}) {
      Te2() || L3(() => {
        I3 = e3.map(({ route: e4, rate: t4 = 0.8, speed: n3 = pe2, size: r3 = 4.6, cls: i2 = ``, burst: a3 = true }) => ({ line: Oe2(e4.map(([e5, t5, n4]) => [...d2.project(e5, t5, n4), 0])), rate: t4, speed: n3, size: r3, cls: i2, burst: a3, due: 0.999 })), H3();
      }, t3 + _2);
    }
    function ze3() {
      Fe3(), j2?.disconnect(), cancelAnimationFrame(y2), cancelAnimationFrame(M3), M3 = 0, m2.clear(), e2.innerHTML = ``;
    }
    return { iso: d2, add: R3, set: Ie3, spot: Le3, flow: Re3, get: (e3) => m2.get(e3), has: (e3) => m2.has(e3), destroy: ze3 };
  }
  function Fe2(e2, t2, n2 = `f-blush`) {
    return `
    ${n2 ? `<path class="${n2}" d="${e2.d}"/>` : ``}
    <path d="${e2.d}" fill="url(#sc-hatch-${t2})"/>`;
  }
  function Ie2({ w: e2, d: t2 }) {
    return `<path class="shadow" filter="url(#sc-soft)" d="${V.plate({ x: 0, y: 0, z: 0, w: e2, d: t2 }).d}"/>`;
  }
  function U({ w: e2, d: t2 }) {
    return V.project(e2 / 2, t2 / 2, 0);
  }
  function Le2(e2) {
    return `
    <path class="block__side" d="${e2.d}"/>
    <path class="block__hatch" d="${e2.d}" fill="url(#sc-hatch-dense)"/>`;
  }
  function Re({ w: e2, d: t2, h: n2, label: r2 = ``, text: i = `t-value` }) {
    let a2 = V.prism({ x: 0, y: 0, z: 0, w: e2, d: t2, h: n2 });
    return `
    ${Ie2({ w: e2, d: t2 })}
    <path class="block__shadow" d="${a2.base}"/>
    <path class="block__face" d="${a2.left.d}"/>
    ${Le2(a2.right)}
    <path class="block__top" d="${a2.top.d}"/>
    <path class="block__rim" d="${a2.top.d}"/>
    <path class="s-ink" d="${a2.base}"/>
    <path class="s-ink" d="${a2.edges.left}"/>
    <path class="s-ink" d="${a2.edges.front}"/>
    <path class="s-ink" d="${a2.edges.right}"/>
    <text class="t-face ${i}" transform="${V.onFace.left(a2.center.left)}">${r2}</text>`;
  }
  function ze({ w: e2, d: t2, h: n2, r: r2 = 0, label: i = ``, text: a2 = `t-plate`, top: o2 = ``, face: s2 = `` }) {
    let c2 = V.prism({ x: 0, y: 0, z: 0, w: e2, d: t2, h: n2, r: r2 });
    return `
    <path class="shadow" filter="url(#sc-soft)" d="${V.plate({ x: 0, y: 0, z: 0, w: e2, d: t2, r: r2 }).d}"/>
    ${Fe2(c2.right, `wide`)}
    <path class="f-ink" d="${c2.left.d}"/>
    <path class="f-top" d="${c2.top.d}"/>
    ${o2}
    <path class="s-ink" d="${c2.crown}"/>
    <path class="s-ink s-stitch" d="${c2.rim}"/>
    <path class="s-ink" d="${c2.base}"/>
    <path class="s-ink" d="${c2.edges.left}"/>
    <path class="s-ink" d="${c2.edges.right}"/>
    ${s2 || `<text class="t-face ${a2}" transform="${V.onFace.left(c2.center.left)}">${i}</text>`}`;
  }
  function Be2({ label: e2 = ``, text: t2 = `t-plate` } = {}) {
    return `
    <path class="shadow" filter="url(#sc-soft)" data-part="ground"/>
    <path class="f-blush" data-part="right"/>
    <path fill="url(#sc-hatch-wide)" data-part="right"/>
    <path class="f-ink" data-part="left"/>
    <path class="f-top" data-part="top"/>
    <path class="s-ink" data-part="crown"/>
    <path class="s-ink s-stitch" data-part="rim"/>
    <path class="s-ink" data-part="base"/>
    <path class="s-ink" data-part="edge-left"/>
    <path class="s-ink" data-part="edge-right"/>
    ${e2 ? `<text class="t-face ${t2}" data-part="label">${e2}</text>` : ``}`;
  }
  function Ve2(e2, { x: t2 = 0, y: n2 = 0, w: r2, d: i, h: a2, r: o2 = 0 }) {
    let s2 = e2.slabParts ??= [...e2.querySelectorAll(`[data-part]`)], c2 = V.prism({ x: t2, y: n2, z: 0, w: r2, d: i, h: a2, r: Math.min(o2, r2 / 2, i / 2) }), l2 = { ground: V.plate({ x: t2, y: n2, z: 0, w: r2, d: i, r: Math.min(o2, r2 / 2, i / 2) }).d, right: c2.right.d, left: c2.left.d, top: c2.top.d, crown: c2.crown, rim: c2.rim, base: c2.base, "edge-left": c2.edges.left, "edge-right": c2.edges.right };
    for (let e3 of s2) {
      let t3 = e3.dataset.part;
      t3 === `label` ? e3.setAttribute(`transform`, V.onFace.left(c2.center.left)) : e3.setAttribute(`d`, l2[t3]);
    }
  }
  function He2({ x: e2, y: t2, z: n2, w: r2, d: i, r: a2 = 2, bold: o2 = false, base: s2 = null }) {
    return Fe2(V.plate({ x: e2, y: t2, z: n2, w: r2, d: i, r: a2 }), o2 ? `band-bold` : `band`, s2);
  }
  function Ue2({ w: e2, d: t2, h: n2 }) {
    let r2 = (e3, t3) => z([V.project(e3, t3, n2), V.project(e3, t3, 0)], false);
    return [r2(0, 0), V.plate({ x: 0, y: 0, z: n2, w: e2, d: t2 }).d, r2(0, t2), r2(e2, 0)];
  }
  function We2({ from: e2, to: t2, y: n2, z: r2 }) {
    let i = V.project(e2, n2, r2), a2 = V.project(t2, n2, r2), o2 = [V.cx, V.sy], s2 = [-V.sy, V.cx], c2 = [a2[0] - o2[0] * 19, a2[1] - o2[1] * 19], l2 = [a2, [c2[0] + s2[0] * 10, c2[1] + s2[1] * 10], [c2[0] - s2[0] * 10, c2[1] - s2[1] * 10]];
    return `
    <g class="feed">
      <path class="s-arrow" d="${z([i, c2], false)}"/>
      <path class="f-ink s-ink" d="${z(l2)}"/>
    </g>`;
  }
  function Ge(e2, t2, n2) {
    let [r2, i] = e2.children, a2 = Math.hypot(n2[0] - t2[0], n2[1] - t2[1]);
    if (!(a2 >= 2)) {
      r2.setAttribute(`d`, ``), i.setAttribute(`d`, ``);
      return;
    }
    let o2 = (n2[0] - t2[0]) / a2, s2 = (n2[1] - t2[1]) / a2, c2 = Math.min(10.5, a2), l2 = n2[0] - o2 * c2, u2 = n2[1] - s2 * c2, d2 = (e3) => Math.round(e3 * 100) / 100;
    r2.setAttribute(`d`, `M${d2(t2[0])} ${d2(t2[1])}L${d2(l2)} ${d2(u2)}`), i.setAttribute(`d`, `M${d2(n2[0])} ${d2(n2[1])}L${d2(l2 - s2 * 4.8)} ${d2(u2 + o2 * 4.8)}L${d2(l2 + s2 * 4.8)} ${d2(u2 - o2 * 4.8)}Z`);
  }
  function Ye2(e2) {
    if (typeof document > `u` || !e2) return 0;
    qe2 ??= document.createElement(`canvas`).getContext(`2d`);
    let t2 = document.documentElement;
    if (Je2 !== t2.lang) {
      Je2 = t2.lang, qe2.font = `500 12.5px "Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif`;
      let e3 = getComputedStyle(t2).getPropertyValue(`--font-sans`).trim();
      e3 && (qe2.font = `500 12.5px ${e3}`);
    }
    return qe2.measureText(e2).width;
  }
  function Ze2(e2, t2, n2) {
    let r2 = Math.ceil(Math.max(0, ...n2.map(Ye2)) + Xe2);
    return r2 <= t2 ? { dx: e2, w: t2 } : { dx: Math.round(r2 / t2 * e2 * 10) / 10, w: r2 };
  }
  function Qe2(e2, t2, n2, r2) {
    return [Math.min(Math.max(0, e2 + 10), e2 + n2 - 10), t2 + r2 <= 0 ? t2 + r2 : t2 >= 0 ? t2 : 0];
  }
  function W({ lines: e2, dx: t2, dy: n2, w: r2, lead: i = true }) {
    let a2 = e2.length > 1 ? 44 : 27, { dx: o2, w: s2 } = Ze2(t2, r2, e2), [c2, l2] = Qe2(o2, n2, s2, a2), u2 = e2.map((t3, r3) => `<text class="t-tag" x="${o2 + s2 / 2}" y="${n2 + (e2.length > 1 ? 15 + r3 * 15.5 : a2 / 2 + 0.5)}">${t3}</text>`).join(``);
    return `
    ${i ? `<path class="s-lead" d="M0 0L${c2} ${l2}"/><circle class="tag__dot" r="4"/>` : ``}
    <rect class="tag__box" x="${o2}" y="${n2}" width="${s2}" height="${a2}" rx="7" data-dx="${t2}" data-w="${r2}"/>
    ${u2}`;
  }
  function $e(e2) {
    let t2 = e2.querySelector(`.tag__box`), n2 = [...e2.querySelectorAll(`.t-tag`)];
    if (!t2 || !n2.length) return;
    let r2 = Number(t2.getAttribute(`y`)), i = Number(t2.getAttribute(`height`)), { dx: a2, w: o2 } = Ze2(Number(t2.dataset.dx), Number(t2.dataset.w), n2.map((e3) => e3.textContent));
    t2.setAttribute(`x`, a2), t2.setAttribute(`width`, o2);
    for (let e3 of n2) e3.setAttribute(`x`, a2 + o2 / 2);
    let s2 = e2.querySelector(`.s-lead`);
    if (s2) {
      let [e3, t3] = Qe2(a2, r2, o2, i);
      s2.setAttribute(`d`, `M0 0L${e3} ${t3}`);
    }
  }
  function G(e2, t2) {
    t2.querySelector(`text`).textContent = e2, $e(t2);
  }
  function mt2(e2) {
    let t2 = Ne(e2, { view: [0, 0, 760, 456], origin: [334, 240], floor: it2, defs: H, label: `Isometric diagram of how work grows: four platforms of blocks for constant, logarithmic, linear and quadratic time` }), n2 = U(tt2), r2 = ({ y: e3, back: t3, top: n3 }, r3, i2) => ({ x: r3 * et2 + (et2 - tt2.w) / 2, y: (t3 ? -13.75 - (i2 + 1) * et2 : e3 + nt2) + (et2 - tt2.d) / 2, z: n3, g: n3 }), i = (e3, t3, n3) => {
      let r3 = Math.round(e3.cells(n3)[0]), i2 = Math.ceil(e3.cells(ft2)[0]), a3 = e3.steady ? t3 - i2 / 2 : t3 - r3 / 2;
      return (e3.steady ? Math.abs(a3 + 0.5) < r3 / 2 : t3 < r3) ? a3 : null;
    }, a2 = [];
    dt2.forEach((e3, r3) => {
      let { id: i2, name: o3, back: s3, top: c2, least: l2 = 0.3 } = e3;
      t2.add(i2, { className: `plat`, depth: 10 + r3 * 100, props: { w: 1, d: 1 }, markup: Be2({ label: o3, text: `t-tray` }), shape: ({ w: e4, d: t3 }, n3) => {
        let r4 = t3 * et2 + nt2 * 2, i3 = Math.max(e4, l2) * et2 + nt2 * 2;
        Ve2(n3, { x: -i3 / 2, y: s3 ? -r4 : 0, w: i3, d: r4, h: rt2 + c2, r: 9 }), (n3.nameplate ??= n3.querySelector(`[data-part="label"]`)).setAttribute(`transform`, V.onFace.left(V.project(0, s3 ? 0 : r4, c2 + rt2 / 2)));
      } });
      let [u2, d2] = e3.cells(ft2);
      for (let o4 = Math.ceil(d2) - 1; o4 >= 0; o4--) for (let c3 = 0; c3 < Math.ceil(u2); c3++) {
        let l3 = { id: `${i2}-${c3}-${o4}`, lane: e3, i: c3, j: o4 };
        a2.push(l3), t2.add(l3.id, { className: `block`, depth: 11 + r3 * 100 + (s3 ? d2 - o4 : 0) * 0.1 + c3 * 0.01, pivot: n2, markup: pt2 });
      }
      t2.add(`count-${i2}`, { className: `tag`, depth: 910 + r3, props: { n: 0 }, markup: W({ lines: [``], dx: 20, dy: -13.5, w: 74 }), shape: ({ n: e4 }, t3) => {
        let n3 = Math.max(1, Math.round(e4));
        t3.shownSteps !== n3 && G(S(n3 === 1 ? `{n} step` : `{n} steps`, { n: n3 }), t3), t3.shownSteps = n3;
      } });
    }), t2.add(`input`, { className: `tag tag--coral`, depth: 940, markup: W({ lines: [``], dx: -92, dy: -48, w: 74 }), setText: G });
    let o2 = (e3) => t2.get(e3).props.o > 1e-3;
    function s2({ n: e3, focus: n3 = null }, s3) {
      let c2 = {}, l2 = s3 ? 200 : 0, u2 = (e4) => n3 === null ? `` : n3 === e4 ? `is-active` : `is-out`;
      dt2.forEach(({ id: t3, cells: r3, y: i2, back: a3, top: s4, least: u3 = 0 }, d3) => {
        let [f2, p2] = r3(e3), m2 = !o2(t3), h2 = m2 ? l2 + d3 * 150 : 0, g2 = { x: 0, y: i2, z: it2, g: it2, w: f2, d: p2, cls: n3 !== null && n3 !== t3 ? `is-out` : `` };
        c2[t3] = m2 ? { ...g2, enter: { z: 130 }, ease: `drop`, dur: 520, delay: h2 } : { ...g2, ...lt2 };
        let _2 = m2 ? h2 + 520 : 0, v2 = { x: Math.max(f2, u3) * et2 / 2 + nt2, y: a3 ? -(p2 * et2 + nt2 * 2) / 2 : i2 + at2 / 2, z: s4 - rt2 / 2, n: f2 * p2, cls: n3 === t3 ? `tag--coral` : n3 === null ? `` : `tag--quiet` };
        c2[`count-${t3}`] = m2 ? { ...v2, ...ct2, delay: _2 + 240 } : { ...v2, ...lt2 };
      });
      for (let { id: n4, lane: s4, i: d3, j: f2 } of a2) {
        let a3 = t2.get(n4), p2 = i(s4, d3, e3);
        if (p2 === null || f2 >= Math.round(s4.cells(e3)[1])) {
          o2(n4) && (c2[n4] = { z: a3.props.z + 40, o: 0, ease: `in`, dur: 260, delay: (Math.abs(d3 - 3.5) + f2) * 12, cls: a3.cls });
          continue;
        }
        let m2 = { ...r2(s4, p2, f2), cls: u2(s4.id) };
        if (o2(n4)) {
          c2[n4] = { ...m2, ease: `inOut`, dur: 520 };
          continue;
        }
        let h2 = (Math.abs(p2 + 0.5) + f2) * 46, g2 = o2(s4.id) ? 420 + h2 : l2 + dt2.indexOf(s4) * 150 + 560 + h2;
        c2[n4] = { ...m2, enter: { z: 96 }, ...ut2, delay: g2 };
      }
      let d2 = { x: -(e3 * et2) / 2 - nt2, y: -(e3 * et2 + nt2 * 2), z: dt2[0].top, text: `n = ${e3}` };
      return c2.input = o2(`input`) ? { ...d2, ...lt2 } : { ...d2, ...ct2, delay: l2 + 700 }, c2;
    }
    return { show: (e3, { animate: n3 = true, intro: r3 = false } = {}) => t2.set(s2(e3, r3), { animate: n3 }), destroy: t2.destroy };
  }
  function K2(e2, t2 = ``) {
    return `<svg class="${t2 ? `icon ${t2}` : `icon`}" viewBox="0 0 24 24" aria-hidden="true">${ht2[e2]}</svg>`;
  }
  function gt2(e2) {
    return ht2[e2];
  }
  function q(e2) {
    let t2 = document.createElement(`section`);
    t2.className = `card step-card`;
    let { steps: n2 } = e2.lesson, r2 = n2.map((e3) => {
      let t3 = e3.note ? `
        <aside class="note">
          <span class="note__icon">${K2(e3.note.icon ?? `bulb`)}</span>
          <div>
            <h3 class="eyebrow">${e3.note.title}</h3>
            <p>${e3.note.text}</p>
          </div>
        </aside>` : ``;
      return `
      <article class="step-card__page" aria-hidden="true">
        <h2 class="step-card__title">${e3.title ?? e3.label}</h2>
        <div class="step-card__body">${e3.body.map((e4) => `<p>${e4}</p>`).join(``)}</div>
        ${t3}
      </article>`;
    }).join(``);
    t2.innerHTML = `
    <header class="step-card__head">
      <span class="eyebrow">${S(`Step`)} <b class="step-card__at"></b> / ${n2.length}</span>
      <span class="chip chip--tag" data-kind></span>
    </header>
    <div class="step-card__pages" aria-live="polite">${r2}</div>
    <footer class="step-card__nav">
      <button class="btn" type="button" data-nav="back">${K2(`arrowLeft`)}<span>${S(`Back`)}</span></button>
      <button class="btn btn--primary" type="button" data-nav="next"><span></span>${K2(`arrowRight`)}</button>
    </footer>`;
    let i = [...t2.querySelectorAll(`.step-card__page`)], a2 = t2.querySelector(`.step-card__at`), o2 = t2.querySelector(`[data-kind]`), s2 = t2.querySelector(`[data-nav="back"]`), c2 = t2.querySelector(`[data-nav="next"]`), l2 = null, u2 = -1;
    function d2(e3, t3, n3) {
      e3.textContent !== t3 && (e3.textContent = t3, e3.classList.remove(`is-ticked`), n3 && (e3.offsetWidth, e3.classList.add(`is-ticked`)));
    }
    t2.addEventListener(`animationend`, (e3) => {
      e3.target.classList.contains(`is-leaving`) && e3.target.classList.remove(`is-leaving`, `to-left`, `to-right`);
    }), s2.addEventListener(`click`, () => e2.back()), c2.addEventListener(`click`, () => l2 ? e2.open(l2.lesson.id) : e2.next());
    function f2(t3) {
      let r3 = u2;
      u2 = t3, i.forEach((e3, n3) => {
        e3.classList.remove(`is-leaving`, `from-left`, `from-right`, `to-left`, `to-right`), e3.classList.toggle(`is-current`, n3 === t3), e3.setAttribute(`aria-hidden`, String(n3 !== t3));
      });
      let f3 = r3 >= 0 && r3 !== t3;
      if (f3) {
        let e3 = t3 > r3;
        i[r3].classList.add(`is-leaving`, e3 ? `to-left` : `to-right`), i[t3].classList.add(e3 ? `from-right` : `from-left`);
      }
      d2(a2, String(t3 + 1), f3), d2(o2, n2[t3].kind ?? ``, f3), o2.hidden = !n2[t3].kind;
      let p2 = n2[t3 + 1];
      l2 = p2 ? null : e2.nextLesson(), s2.disabled = t3 === 0, c2.disabled = !p2 && !l2, c2.firstElementChild.textContent = p2 ? S(`Next: {step}`, { step: p2.label }) : l2 ? S(l2.wrapped ? `Try another: {lesson}` : `Next lesson: {lesson}`, { lesson: l2.lesson.title }) : S(`Lesson complete`);
    }
    return { el: t2, update: f2 };
  }
  function bt2() {
    let e2 = (e3) => e3.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`), t2 = (t3) => t3.sort((e3, t4) => t4.length - e3.length).map(e2).join(`|`), n2 = S(yt2).split(`|`), r2 = t2(n2.filter((e3) => !e3.startsWith(`…`))), i = t2(n2.filter((e3) => e3.startsWith(`…`)).map((e3) => e3.slice(1)));
    if (_() === `en`) return RegExp(`\\b(?:${r2})\\b`, `g`);
    let a2 = `(?<=^|: )(?:${r2})(?![\\p{L}\\p{N}_])`;
    return new RegExp(i ? `${a2}|(?:${i})(?=:(?: |$)|\\s*$)` : a2, `gu`);
  }
  function xt2(e2, t2) {
    let n2 = e2.indexOf(`//`), r2 = n2 < 0 ? e2 : e2.slice(0, n2), i = n2 < 0 ? `` : `<span class="tok-com">${vt2(e2.slice(n2))}</span>`;
    return vt2(r2).replace(t2, `<span class="tok-kw">$&</span>`).replace(/[←→]/g, `<span class="tok-op">$&</span>`) + i;
  }
  function Ft2({ cells: e2, face: t2 = (e3) => e3 }) {
    let n2 = Nt(e2);
    return { w: n2, markup: ze({ w: n2, d: kt2, h: 30, r: 14, top: Array.from({ length: e2 }, (e3, t3) => `<path class="cell" d="${V.plate({ x: Dt + t3 * Et + 3, y: 37.375, z: 30, w: 62.75, d: 62.75, r: 6 }).d}"/>`).join(``), face: Array.from({ length: e2 }, (e3, n3) => {
      let r2 = V.project(Dt + (n3 + 0.5) * Et, kt2, 15);
      return `<text class="t-face t-index" transform="${V.onFace.left(r2)}">${t2(n3)}</text>`;
    }).join(``) }), pivot: U({ w: n2, d: kt2 }) };
  }
  function It(e2, t2) {
    e2.querySelectorAll(`.t-index`).forEach((e3, n2) => e3.setAttribute(`class`, `t-face t-index ${t2(n2)}`.trim()));
  }
  function Ut2() {
    let [e2, t2] = V.project(At.w / 2, At.d / 2, At.h), n2 = 5 * Math.SQRT2, r2 = (e3) => Math.round(e3 * 100) / 100;
    return `<ellipse class="node__socket" cx="${r2(e2)}" cy="${r2(t2)}" rx="${r2(n2 * V.cx)}" ry="${r2(n2 * V.sy)}"/>`;
  }
  function Wt2(e2, { addresses: t2, blocks: n2, names: r2, arrows: i }) {
    let a2 = Ne(e2, { view: Vt2, origin: Ht2, floor: -30, defs: H, label: S(`Isometric diagram of memory: a row of {n} numbered cells, with values, names and pointers`, { n: t2.length }) }), o2 = Ft2({ cells: t2.length, face: (e3) => t2[e3] });
    a2.add(`strip`, { depth: 0, pivot: o2.pivot, markup: o2.markup, update: ({ lit: e3 }, t3) => It(t3, (t4) => t4 === e3 ? `is-read` : ``) });
    for (let [e3, { cell: t3, label: r3, pointer: i2 }] of Object.entries(n2)) {
      let n3 = r3.length <= 2 ? `t-value t-value--m` : `t-value t-value--s`;
      a2.add(e3, { className: `block${i2 ? ` is-pointer` : ``}`, depth: 20 + t3, pivot: Pt, markup: zt(r3, n3) + (i2 ? Ut2() : ``) });
    }
    for (let e3 of Object.keys(i)) a2.add(`arrow-${e3}`, { className: `ptr`, depth: 600, props: { x1: 0, y1: 0, z1: 0, x2: 0, y2: 0, z2: 0 }, draw: Ke.draw, markup: Ke.markup });
    for (let e3 of Object.keys(r2)) a2.add(`name-${e3}`, { className: `tag`, depth: 900, markup: W({ lines: [e3], dx: -15, dy: 16, w: 30 }) });
    a2.add(`reader`, { className: `runner`, depth: 700, markup: `<circle r="6.500"/>` }), a2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -62, dy: -54, w: 124 }), setText: G });
    let s2 = (e3) => a2.get(e3).props.o > 1e-3, c2 = ([e3, t3], n3) => {
      let r3 = Lt2(Z2(e3)), i2 = Lt2(Z2(t3), t3 === n3 ? 12 : 0);
      return { x1: r3.x, y1: r3.y, z1: r3.z, x2: i2.x + (e3 > t3 ? 15 : -15), y2: i2.y, z2: i2.z };
    };
    function l2({ blocks: e3 = [], names: o3 = [], arrows: l3 = [], follow: u2 = null, lit: d2 = null, say: f2 = ``, sweep: p2 = false }, m2) {
      let h2 = m2 ? 640 : 0, g2 = { strip: { x: 0, y: 0, z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04, data: { lit: d2 } } }, _2 = h2, v2 = (e4) => (_2 = Math.max(_2, e4), e4), y2 = /* @__PURE__ */ new Set();
      for (let [t3, { cell: r3 }] of Object.entries(n2)) {
        if (e3.includes(t3) || !s2(t3)) continue;
        let n3 = a2.get(t3);
        g2[t3] = { z: n3.props.z + 74, o: 0, ease: `in`, dur: 480, cls: n3.cls }, y2.add(r3);
      }
      e3.forEach((e4, t3) => {
        let { cell: r3 } = n2[e4], i2 = r3 === d2, a3 = { ...Z2(r3), z: i2 ? 12 : 0, depth: 20 + r3, cls: i2 ? `is-lifted is-active` : `` };
        if (s2(e4)) {
          g2[e4] = { ...a3, ease: i2 ? `back` : `inOut`, dur: 400 };
          return;
        }
        let o4 = { ...a3, z: 0, cls: `` }, c3 = y2.has(r3) ? [{ ...o4, z: At.h + 26, cls: `is-lifted`, enter: { z: 110 }, ease: `out`, dur: 520, delay: 340 }, { ...o4, ease: `drop`, dur: 300, delay: 160, land: 0.13 }] : [{ ...o4, enter: { z: 140 }, ...Mt, delay: h2 + (m2 ? t3 * 90 : 0) }];
        v2(c3.reduce((e5, t4) => e5 + (t4.delay ?? 0) + t4.dur, 0)), i2 && c3.push({ ...a3, ease: `back`, dur: 400, delay: 140 }), g2[e4] = c3;
      });
      for (let e4 of o3) g2[`name-${e4}`] = { ...Rt2(r2[e4]), ...X, delay: _2 };
      let b2 = _2;
      for (let [e4, t3] of Object.entries(i)) {
        let n3 = `arrow-${e4}`;
        if (l3.includes(e4)) {
          let r3 = c2(t3, d2);
          if (s2(n3)) g2[n3] = { ...r3, ease: `back`, dur: 400 };
          else {
            let i2 = c2(t3, null), a3 = { ...i2, from: { x2: i2.x1, y2: i2.y1, z2: i2.z1 }, ease: `out`, dur: 520, delay: b2 + 120 };
            g2[n3] = e4 === u2 ? [a3, { ...r3, ease: `back`, dur: 400, delay: 980 }] : a3, v2(b2 + 640);
          }
        } else if (s2(n3)) {
          let e5 = c2(t3, null);
          g2[n3] = { ...e5, x2: e5.x1, y2: e5.y1, z2: e5.z1, o: 0, ease: `in`, dur: 340 };
        }
      }
      let x = a2.get(`reader`);
      if (u2) {
        let t3 = c2(i[u2], d2), r3 = { x: t3.x2, y: t3.y2, z: t3.z2 };
        if (s2(`reader`) && Math.abs(x.props.x - r3.x) < 1) g2.reader = r3;
        else {
          g2.reader = [{ x: t3.x1, y: t3.y1, z: t3.z1, ...X, dur: 300, delay: _2 + 100 }, { ...r3, ease: `inOut`, dur: 620, delay: 220 }];
          let i2 = v2(_2 + 1240), a3 = e3.find((e4) => n2[e4].cell === d2);
          a3 && !Array.isArray(g2[a3]) && (g2[a3] = { ...g2[a3], delay: i2 - 260 }), Array.isArray(g2[`arrow-${u2}`]) || (g2[`arrow-${u2}`] = { ...g2[`arrow-${u2}`], delay: i2 - 260 });
        }
      } else if (p2) {
        let e4 = Lt2(Z2(0)), n3 = Lt2(Z2(t2.length - 1));
        g2.reader = [{ x: e4.x, y: e4.y, z: 8, ...X, dur: 300, delay: _2 + 200 }, { x: n3.x, y: n3.y, z: 8, ease: `inOut`, dur: 1500, delay: 200 }, { o: 0, s: 0.3, ease: `in`, dur: 260, delay: 240 }];
      }
      if (f2 && d2 !== null) {
        let e4 = { ...Lt2(Z2(d2), 12), text: f2 }, t3 = { ...e4, ...X, delay: _2 + 120 };
        g2.say = s2(`say`) ? y2.has(d2) ? [{ o: 0, s: 0.3, ease: `in`, dur: 200 }, { ...t3, delay: _2 - 80 }] : { ...e4, dur: 0 } : t3;
      }
      return g2;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => a2.set(l2(e3, n3), { animate: t3 }), destroy: a2.destroy };
  }
  function Yt2(e2) {
    let t2 = V.plate({ x: 11, y: 11, z: e2, w: 198, d: 198, r: 10 }), n2 = V.plate({ x: 38, y: 38, z: e2, w: 144, d: 144, r: 8 }), r2 = `${t2.d}${n2.d}`;
    return `
    <clipPath id="sc-band"><path d="${r2}" clip-rule="evenodd"/></clipPath>
    <path class="f-blush-soft" d="${r2}" fill-rule="evenodd"/>
    <g clip-path="url(#sc-band)">${[{ x: 11, y: 182, w: 47, d: 27 }, { x: 62, y: 182, w: 72, d: 27, bold: true }, { x: 138, y: 182, w: 71, d: 27 }, { x: 182, y: 138, w: 27, d: 71 }, { x: 182, y: 62, w: 27, d: 72, bold: true }, { x: 182, y: 11, w: 27, d: 47 }, { x: 11, y: 122, w: 27, d: 56 }, { x: 11, y: 11, w: 27, d: 107 }, { x: 42, y: 11, w: 74, d: 27 }, { x: 120, y: 11, w: 58, d: 27 }].map((t3) => He2({ ...t3, z: e2 })).join(``)}</g>`;
  }
  function sn2(e2, { frames: t2, limit: n2 }) {
    let r2 = Ne(e2, { view: tn2, origin: nn2, floor: Xt2, defs: H, label: `Isometric diagram of a call stack: a tower of frames, one for each call that is still waiting to finish` }), i = U(Zt2), a2 = n2 * Qt2 + 6;
    r2.add(`platform`, { depth: 0, pivot: U({ w: 220, d: 220 }), markup: ze({ w: 220, d: 220, h: 40, r: 16, label: S(`CALL STACK`), top: Yt2(40) }) }), r2.add(`guide`, { depth: 3, markup: `
      <path class="f-ink s-ink" d="${V.plate({ x: 0, y: 0, z: 0, w: en2.side, d: en2.side }).d}"/>
      <g class="s-dash">${Ue2({ w: en2.side, d: en2.side, h: a2 }).map((e3) => `<path d="${e3}"/>`).join(``)}</g>` }), r2.add(`limit`, { depth: 4, className: `tag`, markup: W({ lines: [S(`room for`), S(`{n} calls`, { n: n2 })], dx: -112, dy: -40, w: 78 }) }), t2.forEach((e3, t3) => {
      r2.add(`frame-${t3}`, { className: `block`, depth: 10 + t3, pivot: i, markup: Re({ ...Zt2, label: e3, text: `t-word` }) }), r2.add(`note-${t3}`, { className: `tag`, depth: 900 + t3, markup: W({ lines: [``], dx: 56, dy: -13.5, w: 112 }), setText: G });
    }), r2.add(`result`, { className: `tag tag--coral`, depth: 950, markup: W({ lines: [``], dx: -17, dy: -13.5, w: 34, lead: false }), setText: G });
    let o2 = (e3) => r2.get(e3).props.o > 1e-3, s2 = (e3) => ({ x: $t2, y: $t2, z: e3 * Qt2, g: e3 ? (e3 - 1) * Qt2 + Zt2.h : 0 }), c2 = (e3) => ({ x: $t2 + Zt2.w, y: $t2 + Zt2.d / 2, z: e3 * Qt2 + Zt2.h / 2 }), l2 = (e3, t3) => ({ x: $t2 + Zt2.w / 2, y: $t2 + Zt2.d / 2, z: e3 * Qt2 + t3 }), u2 = /* @__PURE__ */ new Map();
    function d2({ calls: e3 = 0, says: i2 = [], active: d3 = null, got: f2 = null, done: p2 = false, overflow: m2 = false }, h2) {
      let g2 = h2 ? 640 : 0, _2 = { platform: { x: 0, y: 0, z: Xt2, g: Xt2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, guide: { x: en2.at, y: en2.at, z: 0, delay: g2 - 200 }, limit: { x: en2.at, y: en2.at + en2.side, z: a2, ...an2, delay: g2 } }, v2 = t2.map((e4, t3) => t3).filter((t3) => t3 >= e3 && o2(`frame-${t3}`)).reverse();
      v2.forEach((e4, t3) => {
        let n3 = r2.get(`frame-${e4}`);
        _2[`frame-${e4}`] = { ...s2(e4), z: s2(e4).z + 64, o: 0, ease: `in`, dur: 400, delay: t3 * 150, cls: n3.cls };
      });
      let y2 = v2.length ? (v2.length - 1) * 150 + 400 : 0, b2 = f2 !== null && v2.length === 1 && v2[0] === d3 + 1, x = b2 ? 760 : 0;
      b2 && (_2.result = [{ ...l2(d3 + 1, Zt2.h / 2), text: f2, ...an2, dur: 260, delay: 100 }, { ...l2(d3, Zt2.h + 12), ease: `in`, dur: 240, delay: 160 }, { o: 0, s: 0.4, ease: `in`, dur: 180, delay: 40 }]);
      let S2 = /* @__PURE__ */ new Map(), C2 = 0, w2 = Math.max(g2, x);
      if (t2.forEach((t3, n3) => {
        if (n3 >= e3) return;
        let r3 = `frame-${n3}`, i3 = n3 === d3 ? p2 ? `is-found` : `is-active` : ``;
        if (o2(r3)) {
          let e4 = b2 && n3 === d3;
          _2[r3] = { ...s2(n3), depth: 10 + n3, cls: i3, dur: 300, delay: e4 ? x : 0, fx: e4 ? [{ type: `squash`, at: x, amp: 0.1 }] : void 0 }, S2.set(n3, e4 ? x : 0);
          return;
        }
        let a3 = Math.max(g2, y2) + C2++ * on2;
        _2[r3] = { ...s2(n3), depth: 10 + n3, cls: i3, enter: { z: 150 }, ...rn2, delay: a3 }, S2.set(n3, a3 + rn2.dur), w2 = Math.max(w2, a3 + rn2.dur);
      }), m2) for (let t3 = n2; t3 < e3; t3++) {
        let e4 = `frame-${t3}`;
        _2[e4] = { ..._2[e4], fx: [{ type: `shake`, at: w2 + 160, amp: 5, dur: 520 }] };
      }
      return t2.forEach((t3, n3) => {
        let a3 = `note-${n3}`, s3 = n3 < e3 ? i2[n3] ?? `` : ``;
        if (!s3) {
          u2.delete(n3);
          return;
        }
        let l3 = n3 === d3 ? `tag--coral` : `tag--quiet`, f3 = { ...c2(n3), text: s3, cls: l3 }, p3 = (S2.get(n3) ?? 0) + (m2 ? 160 : 0);
        o2(a3) ? u2.get(n3) === s3 ? _2[a3] = { ...f3, dur: 0 } : _2[a3] = [{ o: 0, s: 0.3, ease: `in`, dur: 160, delay: Math.max(0, p3 - 160), cls: r2.get(a3).cls }, { ...f3, ...an2, delay: 60 }] : _2[a3] = { ...f3, ...an2, delay: p3 + 80 }, u2.set(n3, s3);
      }), _2;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => r2.set(d2(e3, n3), { animate: t3 }), destroy: r2.destroy };
  }
  function xn2({ t: e2 }, t2, { iso: n2, get: r2 }, i) {
    let [a2, o2] = (i.ends ?? []).map((e3) => r2(e3)?.props), s2 = t2.firstElementChild;
    if (!a2 || !o2 || e2 <= 1e-3) {
      s2.setAttribute(`d`, ``);
      return;
    }
    let c2 = [o2.x + pn2, o2.y + pn2], l2 = [c2[0] + (a2.x + pn2 - c2[0]) * e2, c2[1] + (a2.y + pn2 - c2[1]) * e2], [u2, d2] = n2.project(c2[0], c2[1], 0), [f2, p2] = n2.project(l2[0], l2[1], 0);
    s2.setAttribute(`d`, `M${yn2(u2)} ${yn2(d2)}L${yn2(f2)} ${yn2(p2)}`);
  }
  function Sn(e2, { labels: t2, spread: n2, room: r2 = n2, waiting: i = false, headroom: a2 = null }) {
    let o2 = Object.keys(t2), s2 = r2.reduce((e3, t3) => e3 + t3, 0), c2 = i ? r2[0] * 0.4226 + 10 : 0, l2 = Ne(e2, { view: [0, 0, yn2((s2 * 2 + fn2.w) * 0.9063 + 200), yn2((s2 + fn2.w * 2) * 0.4226 + fn2.h + 210 + c2)], origin: [yn2(s2 * 0.9063 + 100 + pn2 * 0.9), fn2.h + 120 + c2], floor: 0, defs: H, label: `Isometric diagram of a tree: nodes standing on the floor, each joined by a branch to its parent`, bare: true, room: a2 ? { above: a2 } : {} }), u2 = U(fn2);
    for (let e3 of o2) l2.add(e3, { className: `block`, depth: 100, pivot: u2, markup: Re({ ...fn2, label: t2[e3], text: t2[e3].length > 1 ? `t-value t-value--s` : `t-value t-value--m` }) });
    for (let e3 of o2) {
      let t3 = l2.add(`edge-${e3}`, { className: `branch`, depth: 5, props: { t: 0 }, draw: xn2, markup: `<path/>` });
      t3.ends = null, l2.add(`mark-${e3}`, { className: `tag tag--coral`, depth: 900, markup: W({ lines: [``], dx: -15, dy: -36, w: 30, lead: false }), setText: G });
    }
    for (let e3 = 0; e3 <= r2.length; e3++) l2.add(`level-${e3}`, { className: `tag tag--quiet`, depth: 890, markup: W({ lines: [S(`depth {n}`, { n: e3 })], dx: -92, dy: -13.5, w: 64 }) }), l2.add(`level-${e3}-r`, { className: `tag tag--quiet`, depth: 890, markup: W({ lines: [S(`depth {n}`, { n: e3 })], dx: 28, dy: -13.5, w: 64 }) });
    l2.add(`runner`, { className: `runner`, depth: 800, markup: `<circle r="6.500"/>` }), l2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -76, dy: -78, w: 152 }), setText: G });
    let d2 = (e3) => l2.get(e3).props.o > 1e-3, f2 = {}, p2 = {}, m2 = {};
    function h2(e3, t3) {
      let { tree: r3, spread: i2 = n2, lit: a3 = [], found: s3 = [], dim: c3 = [], ends: u3 = [], marks: h3 = {}, levels: g2 = false, walk: _2 = null, notes: v2 = [], ghost: y2 = null, tour: b2 = null, say: x = null } = e3, S2 = t3 ? 260 : 0, C2 = {}, w2 = [], T2 = (e4) => {
        if (e4 === `^`) return { x: -i2[0] / 2, y: -i2[0] / 2 };
        let t4 = 0, n3 = 0;
        return [...e4].forEach((e5, r4) => e5 === `R` ? t4 += i2[r4] : n3 += i2[r4]), { x: t4, y: n3 };
      }, E = (e4) => ({ ...T2(e4), z: 0, g: 0, depth: 100 + (T2(e4).x + T2(e4).y) / 4 }), D = (e4, t4 = 0) => ({ x: T2(e4).x + pn2, y: T2(e4).y + pn2, z: fn2.h + t4 }), O = Object.fromEntries(Object.entries(r3).map(([e4, t4]) => [t4, e4])), k = o2.filter((e4) => r3[e4] !== void 0), A2 = (e4, t4) => r3[e4].length - r3[t4].length || T2(r3[e4]).x - T2(r3[e4]).y - (T2(r3[t4]).x - T2(r3[t4]).y), j2 = k.filter((e4) => !d2(e4)).sort(A2), ee2 = t3 || j2.length > 2 ? 150 : 260, M3 = _2 !== null && _2.every(d2), N3 = j2.length && !M3 ? S2 + 260 + (j2.length - 1) * ee2 + mn2.dur : S2, P3 = [], F3 = N3 + 200;
      _2 && _2.forEach((e4, t4) => {
        F3 += t4 ? 760 : 0, P3.push({ id: e4, at: F3 + (t4 ? 0 : hn2.dur), note: v2[t4] });
      });
      let te3 = _2 ? P3[P3.length - 1].at + (y2 ? 760 : 0) + 260 : 0, I3 = {}, ne3 = S2, re3 = k.filter(d2).map((e4) => {
        let { x: t4, y: n3 } = l2.get(e4).props, i3 = T2(r3[e4]), a4 = i3.x + i3.y < t4 + n3 - 1, o3 = r3[e4].length - (p2[e4] ?? r3[e4].length);
        return { id: e4, from: { x: t4, y: n3 }, to: i3, moves: Math.abs(t4 - i3.x) > 1 || Math.abs(n3 - i3.y) > 1, arc: a4 ? 48 : o3 > 1 ? 92 : 0 };
      }), L3 = Object.fromEntries(re3.map(({ id: e4, arc: t4 }) => [e4, t4])), ie3 = re3.some((e4, t4) => re3.slice(t4 + 1).some((t5) => {
        if (!e4.moves && !t5.moves) return false;
        for (let n3 = 0; n3 <= 1.001; n3 += 0.05) {
          let r4 = (e5) => ({ x: e5.from.x + (e5.to.x - e5.from.x) * (e5.moves ? n3 : 0), y: e5.from.y + (e5.to.y - e5.from.y) * (e5.moves ? n3 : 0), z: e5.moves ? 4 * n3 * (1 - n3) * e5.arc : 0 }), [i3, a4] = [r4(e4), r4(t5)];
          if (Math.abs(i3.x - a4.x) < fn2.w && Math.abs(i3.y - a4.y) < fn2.d && Math.abs(i3.z - a4.z) < fn2.h + 3) return true;
        }
        return false;
      })), ae3 = 0;
      for (let e4 of o2) {
        let t4 = l2.get(e4);
        if (r3[e4] === void 0) {
          d2(e4) && (C2[e4] = { z: t4.props.z + 60, o: 0, ease: `in`, dur: 380, cls: t4.cls });
          continue;
        }
        let n3 = E(r3[e4]), i3 = bn2(s3.includes(e4) && `is-found`, a3.includes(e4) && `is-active`, c3.includes(e4) && `is-out`, u3.includes(e4) && `is-covered`);
        if (!d2(e4)) {
          let t5 = (M3 ? te3 : S2) + 260 + j2.indexOf(e4) * ee2;
          C2[e4] = { ...n3, cls: i3, enter: { z: 130 }, ...mn2, delay: t5 }, I3[e4] = t5 + mn2.dur;
        } else if (ie3 && (Math.abs(t4.props.x - n3.x) > 1 || Math.abs(t4.props.y - n3.y) > 1)) {
          let r4 = 260 + ae3++ * 100;
          C2[e4] = [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: t4.cls }, { ...n3, cls: i3, enter: { z: 130 }, ...mn2, delay: r4 - 220 }], I3[e4] = r4 + mn2.dur;
        } else Math.abs(t4.props.x - n3.x) > 1 || Math.abs(t4.props.y - n3.y) > 1 ? (C2[e4] = { ...n3, cls: i3, ...gn2, arc: L3[e4] ?? 0, delay: 160 }, I3[e4] = 160 + gn2.dur) : (C2[e4] = { ...n3, cls: i3, dur: 300 }, I3[e4] = 0);
        ne3 = Math.max(ne3, I3[e4]);
      }
      let R3 = {}, z3 = ne3, oe3 = false;
      for (let e4 of o2) {
        let t4 = `edge-${e4}`, n3 = l2.get(t4), i3 = r3[e4] && r3[e4] !== `^` ? O[r3[e4].slice(0, -1)] : void 0;
        if (!i3) {
          d2(t4) && (C2[t4] = { t: 0, o: 0, ease: `in`, dur: 260 });
          continue;
        }
        R3[e4] = i3;
        let a4 = c3.includes(e4) ? `is-out` : ``, o3 = { t: 1, from: { t: 0 }, ease: `out`, dur: 360, cls: a4 };
        d2(t4) ? f2[e4] === i3 ? C2[t4] = { t: 1, dur: 0, cls: a4 } : (C2[t4] = [{ t: 0, o: 0, ease: `in`, dur: 200 }, { ...o3, data: { ends: [e4, i3] }, delay: Math.max(0, z3 - 260) }], oe3 = true) : (n3.ends = [e4, i3], C2[t4] = { ...o3, delay: Math.max(I3[i3] ?? 0, d2(e4) ? ne3 : I3[e4] - 300) }), n3.tracks = [e4, i3];
      }
      f2 = R3, p2 = Object.fromEntries(k.map((e4) => [e4, r3[e4].length])), oe3 && (ne3 = z3 + 320);
      let se3 = {}, ce3 = 0;
      if (b2) {
        let e4 = Math.max(ne3, S2) + 320, t4 = O[``], n3 = [{ at: e4, ...D(``), ...hn2 }], i3 = e4 + hn2.dur + 120, a4 = 0, o3 = (e5) => {
          se3[e5] = { at: i3, n: ++a4 };
        }, s4 = Math.max(150, Math.min(360, 4400 / Math.max(1, (k.length - 1) * (b2 === `level` ? 1 : 2)))), c4 = (e5, t5 = 12) => {
          n3.push({ at: i3 + s4 * 0.28, ...D(r3[e5]), ease: `inOut`, dur: s4 * 0.72, arc: t5 }), i3 += s4;
        };
        if (b2 === `level`) [...k].sort(A2).forEach((e5, t5) => {
          t5 && c4(e5, 24), o3(e5), i3 += 160;
        });
        else {
          let e5 = (t5) => {
            let n4 = O[`${r3[t5]}L`], i4 = O[`${r3[t5]}R`];
            b2 === `pre` && o3(t5), n4 && (c4(n4), e5(n4), c4(t5)), b2 === `in` && o3(t5), i4 && (c4(i4), e5(i4), c4(t5)), b2 === `post` && o3(t5);
          };
          e5(t4);
        }
        n3.push({ at: i3 + 500, o: 0, s: 0.4, ease: `in`, dur: 240 }), C2.runner = je(n3), ce3 = i3 + 300;
      }
      if (_2) {
        let e4 = P3.map(({ id: e5, at: t5 }, n4) => n4 ? { at: t5 - _n2, ...D(r3[e5]), ease: `inOut`, dur: _n2, arc: 12 } : { at: t5 - hn2.dur, ...D(r3[e5]), ...hn2 }), t4 = P3.filter(({ note: e5 }) => e5).map(({ id: e5, at: t5, note: n4 }) => ({ at: t5 + 40, ...D(r3[e5]), text: n4 })), n3 = P3[P3.length - 1].at;
        if (y2) {
          let r4 = { x: T2(y2).x + pn2, y: T2(y2).y + pn2, z: 4 };
          e4.push({ at: n3 + vn2, ...r4, ease: `inOut`, dur: _n2, arc: 12 }), n3 += 760, w2.push({ ...T2(y2), z: 0, w: fn2.w, d: fn2.d, depth: 4, at: n3 - 40 }), v2[P3.length] && t4.push({ at: n3 + 40, ...r4, text: v2[P3.length] });
        }
        if (!j2.length || y2 ? e4.push({ at: n3 + 1500, o: 0, s: 0.4, ease: `in`, dur: 240 }) : e4.push({ at: n3 + 300, o: 0, s: 0.4, ease: `in`, dur: 240 }), C2.runner = je(e4), t4.length) {
          let e5 = [];
          t4.forEach((t5, n4) => {
            (n4 || d2(`say`)) && e5.push({ at: Math.max(0, t5.at - 130), o: 0, s: 0.3, ease: `in`, dur: 130 }), e5.push({ ...t5, ...hn2 });
          }), C2.say = je(e5);
        }
        for (let { id: e5, at: t5 } of P3) {
          let n4 = C2[e5], r4 = bn2(c3.includes(e5) && `is-out`, u3.includes(e5) && `is-covered`), i3 = bn2(s3.includes(e5) ? `is-found` : `is-active`, u3.includes(e5) && `is-covered`);
          C2[e5] = [{ ...n4, cls: r4, fx: [{ type: `squash`, at: t5 - 60, amp: 0.07 }] }, { cls: i3, dur: 0, delay: Math.max(0, t5 - (n4.delay ?? 0) - (n4.dur ?? 300)) }];
        }
      }
      let le3 = {};
      for (let e4 of k) {
        let t4 = se3[e4] ? String(se3[e4].n) : h3[e4];
        if (t4 === void 0) continue;
        le3[e4] = t4;
        let n3 = `mark-${e4}`, i3 = { ...D(r3[e4]), text: t4 }, a4 = se3[e4] ? se3[e4].at : Math.max(I3[e4], te3);
        if (se3[e4]) {
          let t5 = C2[e4];
          C2[e4] = [{ ...t5, cls: bn2(c3.includes(e4) && `is-out`), fx: [{ type: `hop`, at: a4 - 40, amp: 7, dur: 260 }] }, { cls: `is-active`, dur: 0, delay: Math.max(0, a4 - (t5.delay ?? 0) - (t5.dur ?? 300)) }], C2[n3] = d2(n3) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...i3, ...hn2, delay: Math.max(0, a4 - 140) }] : { ...i3, ...hn2, delay: a4 };
        } else C2[n3] = d2(n3) ? m2[e4] === t4 ? { ...i3, ...gn2, delay: I3[e4] ? 160 : 0 } : [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...i3, ...hn2, delay: Math.max(0, a4 - 140) }] : { ...i3, ...hn2, delay: a4 + 60 };
      }
      m2 = le3;
      let ue3 = Math.max(ne3, te3, ce3);
      if (g2) {
        let e4 = Math.max(...k.map((e5) => r3[e5].length));
        for (let t4 = 0; t4 <= e4; t4++) {
          let e5 = k.filter((e6) => r3[e6].length === t4).sort(A2);
          if (!e5.length) continue;
          let n3 = T2(r3[e5[0]]), i3 = ue3 + 200 + t4 * 420, a4 = r3[e5[0]].endsWith(`R`), o3 = `level-${t4}${a4 ? `-r` : ``}`, s4 = a4 ? { x: n3.x + fn2.w, y: n3.y, z: fn2.h / 2 } : { x: n3.x, y: n3.y + fn2.d, z: fn2.h / 2 };
          if (C2[o3] = d2(o3) ? { ...s4, ...gn2, delay: 160 } : { ...s4, ...hn2, delay: i3 }, !d2(o3)) for (let t5 of e5) Array.isArray(C2[t5]) || (C2[t5] = { ...C2[t5], fx: [{ type: `hop`, at: i3, amp: 8, dur: 280 }] });
        }
      }
      if (x && !_2) {
        let e4 = { ...D(r3[x.at] ?? x.at), text: x.text, ...hn2, delay: ue3 + 120 };
        C2.say = d2(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...e4, delay: Math.max(0, e4.delay - 140) }] : e4;
      }
      return { targets: C2, spots: w2 };
    }
    for (let e3 of o2) l2.get(`edge-${e3}`).update = ({ ends: t3 }, n3) => void (l2.get(`edge-${e3}`).ends = t3 ?? l2.get(`edge-${e3}`).ends);
    return { show(e3, { animate: t3 = true, intro: n3 = false } = {}) {
      let { targets: r3, spots: i2 } = h2(e3, n3);
      if (l2.set(r3, { animate: t3 }), !t3) for (let e4 of o2) f2[e4] && (l2.get(`edge-${e4}`).ends = [e4, f2[e4]]);
      t3 && i2.forEach(l2.spot);
    }, destroy: l2.destroy };
  }
  function $n2(e2, t2) {
    let n2 = Ne(e2, { view: Gn2, origin: Kn2, floor: Fn2, defs: H, label: S(`Isometric diagram of an array: a strip of {n} numbered cells holding values`, { n: In2 }) }), r2 = Object.keys(t2), i = U(Vn2), a2 = Array.from({ length: In2 }, (e3, t3) => `<path class="cell" d="${V.plate({ x: Xn2(t3) + 3, y: Bn2 + 3, z: 30, w: 62.75, d: 62.75, r: 6 }).d}"/>`).join(``), o2 = Array.from({ length: In2 }, (e3, t3) => {
      let n3 = V.project(Xn2(t3) + Ln2 / 2, Rn2.d, 15);
      return `<text class="t-face t-index" transform="${V.onFace.left(n3)}">${t3}</text>`;
    }).join(``);
    n2.add(`strip`, { depth: 0, pivot: U(Rn2), markup: ze({ ...Rn2, h: 30, top: a2, face: o2 }), update: ({ read: e3 }, t3) => {
      t3.querySelectorAll(`.t-index`).forEach((t4, n3) => t4.classList.toggle(`is-read`, n3 === e3));
    } });
    for (let e3 of r2) n2.add(e3, { className: `block`, depth: 20, pivot: i, markup: Re({ ...Vn2, label: t2[e3], text: `t-value t-value--m` }) });
    n2.add(`reader`, { className: `runner`, depth: 700, markup: `<circle r="6.500"/>` }), n2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -46, dy: -52, w: 92 }), setText: G }), n2.add(`full`, { className: `tag`, depth: 900, markup: W({ lines: [S(`full`)], dx: 10, dy: -50, w: 42 }) });
    let s2 = (e3) => n2.get(e3).props.o > 1e-3, c2 = (e3) => Math.round((n2.get(e3).props.x - zn2 - Hn2) / Ln2);
    function l2({ cells: e3, read: t3 = null, say: i2 = ``, full: a3 = false }, o3) {
      let l3 = { strip: { x: 0, y: 0, z: Fn2, g: Fn2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04, data: { read: t3 } } }, u2 = [], d2 = 0, f2 = (e4) => (d2 = Math.max(d2, e4), e4), p2 = r2.filter((t4) => s2(t4) && !e3.includes(t4)), m2 = e3.filter((e4) => !s2(e4)), h2 = e3.filter((t4) => s2(t4) && c2(t4) !== e3.indexOf(t4)), g2 = h2.map((t4) => e3.indexOf(t4) - c2(t4)), _2 = g2[0] ?? 0;
      if (!o3 && p2.length <= 1 && m2.length <= 1 && g2.every((e4) => e4 === _2 && Math.abs(e4) === 1)) {
        for (let e4 of p2) {
          let t5 = n2.get(e4);
          l3[e4] = { z: t5.props.z + 74, o: 0, ease: `in`, dur: 520, cls: t5.cls };
        }
        let t4 = p2.length ? 440 : m2.length && h2.length ? 420 : 0;
        [...h2].sort((e4, t5) => _2 > 0 ? c2(t5) - c2(e4) : c2(e4) - c2(t5)).forEach((n3, r3) => {
          let i3 = t4 + r3 * Yn2.gap;
          l3[n3] = { ...Zn2(e3.indexOf(n3)), ease: Yn2.ease, dur: Yn2.dur, delay: i3, land: Yn2.land }, f2(i3 + Yn2.dur);
        });
        for (let t5 of m2) {
          let n3 = Zn2(e3.indexOf(t5)), r3 = Math.max(140, d2 - 560 + 140);
          l3[t5] = [{ ...n3, z: Vn2.h + Un2, cls: `is-lifted`, enter: { z: 110 }, ease: `out`, dur: 560 }, { ...n3, cls: ``, ease: `drop`, dur: 300, delay: r3, land: 0.13 }], u2.push({ x: n3.x, y: n3.y, z: 0, w: Vn2.w, d: Vn2.d, depth: 1.5, at: f2(560 + r3 + 300) - 30 });
        }
        for (let t5 of e3) l3[t5] ??= { ...Zn2(e3.indexOf(t5)), dur: 380 };
      } else {
        let t4 = o3 ? 640 : 200;
        for (let e4 of p2) {
          let t5 = n2.get(e4);
          l3[e4] = { z: t5.props.z + 26, o: 0, s: 0.5, ease: `in`, dur: 260, cls: t5.cls };
        }
        e3.forEach((e4, n3) => {
          let r3 = Zn2(n3), i3 = { ...r3, enter: { z: 140 }, ...qn2, delay: t4 + n3 * 90 };
          s2(e4) ? c2(e4) === n3 ? l3[e4] = { ...r3, dur: 380 } : l3[e4] = [{ o: 0, s: 0.5, ease: `in`, dur: 200 }, { ...i3, delay: n3 * 90 }] : l3[e4] = i3, s2(e4) && c2(e4) === n3 || f2(t4 + n3 * 90 + qn2.dur);
        });
      }
      let v2 = n2.get(`reader`), y2 = n2.get(`say`);
      if (t3 !== null) {
        let n3 = e3[t3], r3 = Zn2(t3), a4 = s2(`reader`) && Math.abs(v2.props.x - Qn2(r3).x) < 1, o4 = d2 + 120, c3 = a4 ? 0 : o4 + 300 + 200 + 520;
        v2.rides = y2.rides = n3, l3.reader = a4 ? Qn2(r3, Wn2) : [{ ...Qn2(Zn2(0)), ...Jn2, dur: 300, delay: o4 }, { ...Qn2(r3, Wn2), ease: `inOut`, dur: 520, arc: 46, delay: 200 }];
        let p3 = [].concat(l3[n3]), m3 = p3.reduce((e4, t4) => e4 + (t4.delay ?? 0) + (t4.dur ?? 0), 0), g3 = { ...r3, z: Wn2, cls: `is-lifted is-active`, ease: `back`, dur: 420, delay: Math.max(0, c3 - 260 - m3), bob: 3 };
        l3[n3] = !s2(n3) || h2.includes(n3) ? [...p3, g3] : { ...g3, delay: Math.max(0, c3 - 260) }, u2.push({ x: r3.x, y: r3.y, z: 0, w: Vn2.w, d: Vn2.d, depth: 1.5, at: c3 - 40 }), i2 && (l3.say = { ...Qn2(r3, Wn2), text: i2, ...Jn2, delay: c3 + 60 }), f2(c3);
      } else v2.rides = y2.rides = null;
      if (a3) {
        let t4 = d2 + 160;
        e3.forEach((e4, n3) => {
          let r3 = [{ type: `hop`, at: t4 + n3 * 70, amp: 9, dur: 300 }];
          Array.isArray(l3[e4]) ? l3[e4][0] = { ...l3[e4][0], fx: r3 } : l3[e4] = { ...l3[e4], fx: r3 };
        }), l3.full = { ...Qn2(Zn2(e3.length - 1)), ...Jn2, delay: t4 + e3.length * 70 + 120 };
      }
      return { targets: l3, spots: u2 };
    }
    return { show(e3, { animate: t3 = true, intro: r3 = false } = {}) {
      let { targets: i2, spots: a3 } = l2(e3, r3);
      n2.set(i2, { animate: t3 }), t3 && a3.forEach(n2.spot);
    }, destroy: n2.destroy };
  }
  function tr2(e2) {
    let t2 = document.createElement(`section`);
    t2.className = `card cost-card`, t2.innerHTML = `
    <h2 class="card__title">${S(`What it costs`)}</h2>
    <dl>
      ${er2.map((e3) => `<div data-op="${e3.id}"><dt>${S(e3.label)}</dt><dd><span class="chip">${e3.cost}</span></dd></div>`).join(``)}
    </dl>
    <p class="cost-card__note"></p>`;
    let n2 = [...t2.querySelectorAll(`[data-op]`)], r2 = t2.querySelector(`.cost-card__note`);
    function i(t3) {
      let { op: i2 = null, moved: a2 = 0 } = e2.lesson.steps[t3].cost ?? {};
      for (let e3 of n2) e3.classList.toggle(`is-active`, e3.dataset.op === i2);
      r2.textContent = i2 === null ? S(`Step on to see what each one takes.`) : a2 === 0 ? S(`This time, nothing else had to move.`) : S(`This time, {n} other values had to move.`, { n: a2 });
    }
    return { el: t2, update: i };
  }
  function lr2(e2, { values: t2, small: n2, big: r2 }) {
    let i = Ne(e2, { view: ar2, origin: or2, floor: -30, defs: H, label: S(`Isometric diagram of a dynamic array: an array of {small} cells, and the array of {big} cells that replaces it when it fills`, { small: n2, big: r2 }) }), a2 = { small: Ft2({ cells: n2 }), big: Ft2({ cells: r2 }) };
    i.add(`big`, { depth: 0, pivot: a2.big.pivot, markup: a2.big.markup }), i.add(`small`, { depth: 1, pivot: a2.small.pivot, markup: a2.small.markup });
    for (let e3 of t2) i.add(`v${e3}`, { className: `block`, depth: 60, pivot: Pt, markup: zt(e3) });
    for (let [e3, t3] of [[`small`, n2], [`big`, r2]]) i.add(`name-${e3}`, { className: `tag`, depth: 900, markup: W({ lines: [S(`capacity {n}`, { n: t3 })], dx: -100, dy: -46, w: 90, lead: false }) });
    i.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -45, dy: -54, w: 90 }), setText: G });
    let o2 = (e3) => i.get(e3).props.o > 1e-3, s2 = { z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, c2 = /* @__PURE__ */ new Map();
    function l2({ old: e3 = null, grown: n3 = null, waiting: r3 = null, full: a3 = false, say: l3 = `` }, u2) {
      let d2 = {}, f2 = e3 ? 0 : ir2, p2 = (e4) => o2(e4) ? c2.get(e4) : void 0, m2 = o2(`big`) && n3 !== null && Math.abs(i.get(`big`).props.y - f2) > 1, h2 = o2(`small`) && e3 === null, g2 = !o2(`small`) && e3 !== null, _2 = u2 ? 640 : 0;
      if (e3 !== null) {
        let e4 = o2(`big`) && i.get(`big`).props.y > 1, t3 = g2 && e4 ? m2 ? 520 : 300 : 0;
        d2.small = { x: 0, y: ir2, ...s2, delay: t3 }, g2 && (_2 = Math.max(_2, t3 + 640));
      } else h2 && (d2.small = { x: 0, y: ir2, z: 40, g: -30, o: 0, ease: `in`, dur: 420 });
      let v2 = 0;
      if (n3 !== null) {
        let e4 = h2 ? 380 : 0;
        o2(`big`) ? (d2.big = { x: 0, y: f2, z: -30, g: -30, ease: `inOut`, dur: cr2, delay: e4 }, m2 && (v2 = e4 + cr2)) : (d2.big = { x: 0, y: f2, ...s2, delay: e4 }, v2 = e4 + 640), _2 = Math.max(_2, v2);
      }
      d2[`name-small`] = e3 === null ? void 0 : { x: 0, y: ir2, z: 0, ...X, delay: d2.small.delay + (g2 ? 600 : 0) }, n3 !== null && (d2[`name-big`] = o2(`name-big`) ? { x: 0, y: f2, z: 0, ease: `inOut`, dur: cr2, delay: d2.big.delay } : { x: 0, y: f2, z: 0, ...X, delay: v2 }), d2[`name-small`] || delete d2[`name-small`];
      let y2 = /* @__PURE__ */ new Map();
      e3?.forEach((e4, t3) => y2.set(`v${e4}`, { home: `small:${t3}`, cell: t3, place: Z2(t3, 0, ir2), depth: 60 + t3 })), n3?.forEach((t3, n4) => y2.set(`v${t3}`, { home: `big:${n4}`, cell: n4, place: Z2(n4, 0, f2), depth: (e3 ? 20 : 60) + n4 }));
      let b2 = (e3?.length ?? 0) + (n3?.length ?? 0);
      r3 !== null && y2.set(`v${r3}`, { home: `wait`, cell: b2, place: { ...Z2(b2, 0, ir2), z: 26, g: -30 }, depth: 60 + b2 });
      let x = t2.map((t3) => {
        let n4 = `v${t3}`, r4 = y2.get(n4), i2 = p2(n4), a4 = `deal`;
        return r4 ? i2 === r4.home ? a4 = `stay` : i2 === void 0 ? a4 = r4.home === `wait` ? `arrive` : `new` : i2 === `small:${r4.cell}` && r4.home === `big:${r4.cell}` && e3 !== null && !m2 && o2(`big`) ? a4 = `hop` : i2 === `wait` && r4.home === `big:${r4.cell}` && e3 === null && (a4 = `land`) : a4 = o2(n4) ? `gone` : `none`, { id: n4, to: r4, kind: a4 };
      }), S2 = u2 || x.some(({ kind: e4 }) => e4 === `deal`) || x.filter(({ kind: e4 }) => e4 === `new`).length > 2, C2 = 0, w2 = 0, T2 = 0, E = _2, D = (e4) => (E = Math.max(E, e4), e4);
      for (let { id: e4, to: t3, kind: n4 } of x) {
        let r4 = i.get(e4);
        if (n4 === `none`) continue;
        if (n4 === `gone`) {
          d2[e4] = { z: r4.props.z + 74, o: 0, ease: `in`, dur: 380, cls: r4.cls };
          continue;
        }
        let a4 = t3.home === `wait`, o3 = { ...t3.place, depth: t3.depth, cls: a4 ? `is-lifted` : ``, bob: a4 ? 3 : 0 };
        if (n4 === `stay`) d2[e4] = { ...o3, ease: `inOut`, dur: m2 ? cr2 : 360, delay: m2 ? d2.big.delay : 0 };
        else if (n4 === `arrive`) d2[e4] = { ...o3, enter: { z: 90 }, ease: `out`, dur: 480, delay: _2, fx: [{ type: `shake`, at: _2 + 620, amp: 5, dur: 420 }] }, D(_2 + 480);
        else if (n4 === `hop`) {
          let t4 = _2 + 120 + C2++ * sr2;
          d2[e4] = { ...o3, arc: 46, ease: `inOut`, dur: 560, land: 0.1, delay: t4 }, D(t4 + 560);
        } else if (n4 === `land`) d2[e4] = { ...o3, ease: `drop`, dur: 300, land: 0.13, delay: D(_2 + 420) - 300 };
        else if (n4 === `new` && !S2) {
          let t4 = _2 + w2++ * 900;
          d2[e4] = [{ ...o3, z: At.h + 26, cls: `is-lifted`, enter: { z: 110 }, ease: `out`, dur: 480, delay: t4 }, { ...o3, ease: `drop`, dur: 300, delay: 140, land: 0.13 }], D(t4 + 920);
        } else {
          let t4 = _2 + 80 + T2++ * (u2 ? 90 : 70), i2 = a4 ? { ...o3, enter: { z: 90 }, ease: `out`, dur: 480, delay: t4 } : { ...o3, enter: { z: 140 }, ...Mt, delay: t4 };
          d2[e4] = n4 === `deal` ? [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: r4.cls }, { ...i2, delay: Math.max(0, t4 - 220) }] : i2, D(t4 + Mt.dur);
        }
      }
      let O = e3?.length ? { list: e3, y: ir2 } : { list: n3 ?? [], y: f2 };
      return a3 && O.list.forEach((e4, t3) => {
        let n4 = `v${e4}`, r4 = [{ type: `hop`, at: E + 200 + t3 * 110, amp: 9, dur: 300 }];
        Array.isArray(d2[n4]) ? d2[n4][0] = { ...d2[n4][0], fx: r4 } : d2[n4] = { ...d2[n4], fx: r4 };
      }), l3 && O.list.length && (d2.say = { ...Lt2(Z2(O.list.length - 1, 0, O.y)), text: l3, ...X, delay: E + (a3 ? 200 + O.list.length * 110 : 120) }, o2(`say`) && (d2.say = [{ o: 0, s: 0.3, ease: `in`, dur: 180 }, { ...d2.say, delay: Math.max(0, d2.say.delay - 180) }])), c2 = new Map([...y2].map(([e4, { home: t3 }]) => [e4, t3])), d2;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => i.set(l2(e3, n3), { animate: t3 }), destroy: i.destroy };
  }
  function gr2(e2, { values: t2, target: n2 }) {
    let r2 = Ne(e2, { view: mr2, origin: hr2, floor: -30, defs: H, label: S(`Isometric diagram of the two-pointer technique: a sorted row of {n} values with a marker at each end`, { n: t2.length }) }), i = Ft2({ cells: t2.length });
    r2.add(`strip`, { depth: 0, pivot: i.pivot, markup: i.markup, update: ({ out: e3 }, t3) => It(t3, (t4) => e3.includes(t4) ? `is-dim` : ``) }), t2.forEach((e3, t3) => r2.add(`b${t3}`, { className: `block`, depth: 20 + t3, pivot: Pt, markup: zt(e3) })), r2.add(`target`, { className: `tag`, depth: 900, markup: W({ lines: [S(`target {n}`, { n: n2 })], dx: -96, dy: -62, w: 80, lead: false }) }), r2.add(`left`, { className: `tag tag--coral`, depth: 900, markup: W({ lines: [`left`], dx: -21, dy: 16, w: 42 }) }), r2.add(`right`, { className: `tag tag--coral`, depth: 900, markup: W({ lines: [`right`], dx: -24, dy: 16, w: 48 }) }), r2.add(`say`, { className: `tag`, depth: 910, markup: W({ lines: [``], dx: -78, dy: -14, w: 156, lead: false }), setText: G });
    let a2 = (e3) => r2.get(e3).props.o > 1e-3;
    function o2({ left: e3 = null, right: n3 = null, out: r3 = [], say: i2 = ``, found: o3 = false, recap: s2 = false }, c2) {
      let l2 = c2 ? 640 : 0, u2 = c2 ? l2 + (t2.length - 1) * 70 + Mt.dur : 0, d2 = { strip: { x: 0, y: 0, z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04, data: { out: r3 } } };
      if (t2.forEach((t3, i3) => {
        let s3 = `b${i3}`, c3 = i3 === e3 || i3 === n3, f2 = { ...Z2(i3), z: c3 ? 12 : 0, depth: 20 + i3, cls: c3 ? o3 ? `is-lifted is-found` : `is-lifted is-active` : r3.includes(i3) ? `is-out` : `` };
        if (a2(s3)) d2[s3] = { ...f2, ease: c3 ? `back` : `inOut`, dur: 420, delay: c3 ? 160 : 0 };
        else {
          let e4 = { ...f2, z: 0, cls: r3.includes(i3) ? `is-out` : ``, enter: { z: 140 }, ...Mt, delay: l2 + i3 * 70 };
          d2[s3] = c3 ? [e4, { ...f2, ease: `back`, dur: 420, delay: u2 - (l2 + i3 * 70 + Mt.dur) + 200 }] : e4;
        }
      }), d2.target = { x: 0, y: 0, z: 0, ...X, delay: u2 }, e3 !== null && (d2.left = { ...Rt2(e3), ...a2(`left`) ? { ease: `inOut`, dur: 520 } : { ...X, delay: u2 + 60 } }), n3 !== null && (d2.right = { ...Rt2(n3), ...a2(`right`) ? { ease: `inOut`, dur: 520 } : { ...X, delay: u2 + 160 } }), i2 && e3 !== null && n3 !== null) {
        let t3 = { x: (Z2(e3).x + Z2(n3).x) / 2 + At.w / 2, y: Z2(0).y + At.d / 2, z: At.h + 12 + 66 }, r4 = a2(`say`);
        d2.say = { ...t3, text: i2, cls: o3 ? `tag--coral` : ``, ...r4 ? { ease: `inOut`, dur: 520, delay: 120 } : { ...X, delay: u2 + 420 }, fx: r4 ? [{ type: `squash`, at: 560, amp: -0.14 }] : [] };
      }
      return s2 && r3.forEach((e4, t3) => {
        d2[`b${e4}`] = { ...d2[`b${e4}`], fx: [{ type: `hop`, at: 260 + t3 * 200, amp: 10, dur: 320 }] };
      }), d2;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => r2.set(o2(e3, n3), { animate: t3 }), destroy: r2.destroy };
  }
  function Dr2(e2, { values: t2, size: n2 }) {
    let r2 = Ne(e2, { view: Cr2, origin: wr2, floor: -30, defs: H, label: S(`Isometric diagram of a sliding window: a row of {n} values with a window {size} wide`, { n: t2.length, size: n2 }) }), i = Ft2({ cells: t2.length });
    r2.add(`strip`, { depth: 0, pivot: i.pivot, markup: i.markup }), r2.add(`window`, { className: `window`, depth: 2, props: { x0: 0, x1: 0, y0: 0 }, draw: Bt2.draw, markup: Bt2.markup }), t2.forEach((e3, t3) => r2.add(`b${t3}`, { className: `block`, depth: 20 + t3, pivot: Pt, markup: zt(e3) })), r2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -62, dy: -54, w: 124 }), setText: G }), r2.add(`best`, { className: `tag`, depth: 900, markup: W({ lines: [``], dx: -34, dy: 16, w: 68 }), setText: G });
    let a2 = (e3) => r2.get(e3).props.o > 1e-3, o2 = (e3, t3) => t3 >= e3.start && t3 < e3.start + n2, s2 = (e3) => e3.start + Math.floor(n2 / 2);
    function c2({ frames: e3 = [], best: r3 = null, recap: i2 = false }, c3) {
      let l2 = c3 ? 640 : 0, u2 = c3 ? l2 + (t2.length - 1) * 70 + Mt.dur : 0, d2 = { strip: { x: 0, y: 0, z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 } }, f2 = (e4) => u2 + (c3 ? 260 : 0) + e4 * Tr2;
      if (t2.forEach((t3, n3) => {
        let r4 = `b${n3}`, i3 = [], s3 = 0;
        a2(r4) || (i3.push({ ...Z2(n3), depth: 20 + n3, enter: { z: 140 }, ...Mt, delay: l2 + n3 * 70 }), s3 = l2 + n3 * 70 + Mt.dur), e3.length || i3.push({ ...Z2(n3), depth: 20 + n3, dur: 380 }), e3.forEach((e4, t4) => {
          let r5 = o2(e4, n3), a3 = f2(t4) + (r5 ? 140 : 0);
          i3.push({ ...Z2(n3), z: r5 ? 12 : 0, depth: 20 + n3, cls: r5 ? `is-lifted is-active` : ``, ease: r5 ? `back` : `inOut`, dur: 380, delay: Math.max(0, a3 - s3) }), s3 = Math.max(s3, a3) + 380;
        }), d2[r4] = i3;
      }), e3.length) {
        let t3 = !a2(`window`), r4 = 0;
        d2.window = e3.map((e4, i4) => {
          let a3 = Bt2.span(e4.start, e4.start + n2 - 1), o3 = { ...a3, y0: 0, ...Er2, delay: Math.max(0, f2(i4) - r4), ...i4 === 0 && t3 && { from: { x1: a3.x0 + 8 }, ease: `out` } };
          return r4 = Math.max(r4, f2(i4)) + Er2.dur, o3;
        }), r4 = 0;
        let i3 = a2(`say`);
        d2.say = e3.map((e4, t4) => {
          let n3 = t4 === 0 && !i3 ? { ...X, delay: f2(0) + 380 } : { ...Er2, delay: Math.max(0, f2(t4) - r4) };
          return r4 = t4 === 0 && !i3 ? f2(0) + 380 + X.dur : Math.max(r4, f2(t4)) + Er2.dur, { ...Lt2(Z2(s2(e4)), 12), text: e4.say, ...n3 };
        });
      }
      if (r3) {
        let t3 = e3.length ? f2(e3.length - 1) + Er2.dur : 0, i3 = { ...Rt2(r3.start + Math.floor(n2 / 2)), text: `best ${r3.sum}` };
        d2.best = a2(`best`) ? { ...i3, ...Er2, delay: t3 } : { ...i3, ...X, delay: t3 + 200 };
      }
      return i2 && t2.forEach((e4, t3) => {
        let n3 = d2[`b${t3}`];
        n3[0] = { ...n3[0], fx: [{ type: `hop`, at: 260 + t3 * 110, amp: 9, dur: 300 }] };
      }), d2;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => r2.set(c2(e3, n3), { animate: t3 }), destroy: r2.destroy };
  }
  function Ir2(e2, t2) {
    let n2 = Ne(e2, { view: Pr2, origin: Fr2, floor: -30, defs: H, label: S(`Isometric diagram of prefix sums: a row of {n} values and a second row of their running totals`, { n: t2.length }) }), r2 = Ft2({ cells: t2.length }), i = t2.map((e3, n3) => t2.slice(0, n3 + 1).reduce((e4, t3) => e4 + t3, 0));
    n2.add(`totals`, { depth: 0, pivot: r2.pivot, markup: r2.markup }), n2.add(`values`, { depth: 1, pivot: r2.pivot, markup: r2.markup }), n2.add(`window`, { className: `window`, depth: 2, props: { x0: 0, x1: 0, y0: Nr2 }, draw: Bt2.draw, markup: Bt2.markup }), i.forEach((e3, t3) => n2.add(`t${t3}`, { className: `block`, depth: 20 + t3, pivot: Pt, markup: zt(e3) })), t2.forEach((e3, t3) => n2.add(`v${t3}`, { className: `block`, depth: 60 + t3, pivot: Pt, markup: zt(e3) })), n2.add(`name-totals`, { className: `tag`, depth: 900, markup: W({ lines: [S(`running totals`)], dx: -118, dy: -46, w: 108, lead: false }) }), n2.add(`name-values`, { className: `tag`, depth: 900, markup: W({ lines: [S(`values`)], dx: -70, dy: -46, w: 60, lead: false }) }), n2.add(`say-totals`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -52, dy: -54, w: 104 }), setText: G }), n2.add(`say-values`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -72, dy: -54, w: 144 }), setText: G });
    let a2 = (e3) => n2.get(e3).props.o > 1e-3, o2 = { z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 };
    function s2({ totals: e3 = 0, query: n3 = null, slow: r3 = false, say: s3 = ``, recap: c2 = false }, l2) {
      let u2 = l2 ? 640 : 0, d2 = l2 ? u2 + (t2.length - 1) * 70 + Mt.dur : 0, f2 = { values: { x: 0, y: Nr2, ...o2 } }, [p2, m2] = n3 ?? [-1, -1], h2 = (e4) => e4 >= p2 && e4 <= m2, g2 = e3 > 0 && !a2(`totals`);
      e3 > 0 && (f2.totals = { x: 0, y: 0, ...o2, delay: l2 ? 160 : 0 });
      let _2 = d2 + (g2 ? 720 : 0), v2 = 0;
      t2.forEach((e4, t3) => {
        let n4 = `v${t3}`, i2 = r3 && h2(t3), o3 = i2 ? d2 + 260 + (t3 - p2) * 260 : 0, s4 = { ...Z2(t3, 0, Nr2), z: i2 ? 12 : 0, depth: 60 + t3, cls: i2 ? `is-lifted is-active` : `` };
        if (a2(n4)) f2[n4] = { ...s4, ease: i2 ? `back` : `inOut`, dur: 380, delay: o3 };
        else {
          let e5 = { ...s4, z: 0, cls: ``, enter: { z: 140 }, ...Mt, delay: u2 + t3 * 70 };
          f2[n4] = i2 ? [e5, { ...s4, ease: `back`, dur: 380, delay: Math.max(0, o3 - (u2 + t3 * 70 + Mt.dur)) }] : e5;
        }
      }), i.forEach((t3, i2) => {
        let o3 = `t${i2}`;
        if (i2 >= e3) return;
        let s4 = !r3 && i2 === m2, c3 = !r3 && n3 !== null && i2 === p2 - 1, l3 = s4 || c3, u3 = { ...Z2(i2), z: l3 ? 12 : 0, depth: 20 + i2, cls: s4 ? `is-lifted is-found` : c3 ? `is-lifted is-active` : `` };
        if (a2(o3)) f2[o3] = { ...u3, ease: l3 ? `back` : `inOut`, dur: 380, delay: l3 ? 200 : 0 };
        else {
          let e4 = _2 + v2 * 280;
          v2 += 1;
          let t4 = { ...u3, z: 0, cls: ``, enter: { z: 140 }, ...Mt, delay: e4 };
          f2[o3] = l3 ? [t4, { ...u3, ease: `back`, dur: 380, delay: 300 }] : t4;
          let n4 = f2[`v${i2}`];
          Array.isArray(n4) || (f2[`v${i2}`] = { ...n4, fx: [{ type: `hop`, at: e4 + Mt.dur - 120, amp: 8, dur: 300 }] });
        }
      });
      let y2 = _2 + (v2 ? (v2 - 1) * 280 + Mt.dur : 0);
      if (n3 && (f2.window = { ...Bt2.span(p2, m2), y0: Nr2, ...a2(`window`) ? { ease: `inOut`, dur: 520 } : { from: { x1: Bt2.span(p2, m2).x0 + 8 }, ease: `out`, dur: 600, delay: d2 + 100 } }), f2[`name-values`] = { x: 0, y: Nr2, z: 0, ...X, delay: d2 }, e3 > 0 && (f2[`name-totals`] = { x: 0, y: 0, z: 0, ...X, delay: g2 ? _2 - 200 : d2 }), s3 && n3) {
        if (r3) {
          let e4 = d2 + 260 + (m2 - p2) * 260 + 380;
          f2[`say-values`] = { ...Lt2(Z2(Math.floor((p2 + m2) / 2), 0, Nr2), 12), text: s3, ...X, delay: e4 };
        } else {
          let e4 = { ...Lt2(Z2(m2), 12), text: s3 };
          f2[`say-totals`] = a2(`say-totals`) ? { ...e4, ease: `inOut`, dur: 520 } : { ...e4, ...X, delay: y2 + 520 };
        }
      }
      return c2 && i.forEach((e4, t3) => {
        let n4 = `t${t3}`;
        Array.isArray(f2[n4]) || (f2[n4] = { ...f2[n4], fx: [{ type: `hop`, at: y2 + 260 + t3 * 110, amp: 9, dur: 300 }] });
      }), f2;
    }
    return { show: (e3, { animate: t3 = true, intro: r3 = false } = {}) => n2.set(s2(e3, r3), { animate: t3 }), destroy: n2.destroy };
  }
  function Kr(e2, { values: t2, cells: n2, face: r2, behind: i = null, markers: a2 = [] }) {
    let o2 = Object.keys(t2), s2 = Nt(Math.max(n2, i?.cells ?? 0)), c2 = i?.rows ?? 1, l2 = i ? Ot * 2 + c2 * Et : 0, u2 = i ? l2 + 55 : 0, d2 = s2 + u2 + kt2, f2 = [Math.round((u2 + kt2) * 0.9063 + 55), i ? 150 : 210], p2 = Ne(e2, { view: [0, 0, Math.round(d2 * 0.9063 + 110), Math.round(f2[1] + d2 * 0.4226 + 120)], origin: f2, floor: -30, defs: H, room: { above: 150 }, label: S(i ? `Isometric diagram of a row of {n} values being sorted, with a second row behind it to sort into` : `Isometric diagram of a row of {n} values being sorted`, { n: n2 }) }), m2 = Ft2({ cells: n2, face: r2 && ((e3) => S(String(r2(e3)))) });
    if (i) {
      let e3 = i.face ? (e4) => S(String(i.face(e4))) : (e4) => e4, t3 = Ot + (c2 - 1) * Et, n3 = Array.from({ length: i.cells }, (e4, n4) => `<path class="cell" d="${V.plate({ x: Dt + n4 * Et + 3, y: t3 + 3, z: 30, w: Et - 6, d: Et - 6, r: 6 }).d}"/>`).join(``), r3 = Array.from({ length: i.cells }, (t4, n4) => `<text class="t-face t-index" transform="${V.onFace.left(V.project(Dt + (n4 + 0.5) * Et, l2, 15))}">${e3(n4)}</text>`).join(``), a3 = Nt(i.cells);
      p2.add(`behind`, { depth: 0, pivot: U({ w: a3, d: l2 }), markup: ze({ w: a3, d: l2, h: 30, r: 14, top: n3, face: r3 }) });
    }
    p2.add(`front`, { depth: 1, pivot: m2.pivot, markup: m2.markup });
    for (let e3 = 0; e3 < 3; e3++) p2.add(`band-${e3}`, { className: `window`, depth: 2, props: { x0: 0, x1: 0, y0: u2 }, draw: Bt2.draw, markup: Bt2.markup });
    for (let e3 of o2) p2.add(e3, { className: `block`, depth: 60, pivot: Pt, markup: zt(S(t2[e3]), String(t2[e3]).length > 2 ? `t-value t-value--s` : `t-value t-value--m`) });
    a2.forEach((e3, t3) => {
      let n3 = e3.length * 7.4 + 22;
      p2.add(`mark-${e3}`, { className: `tag`, depth: 900 + t3, markup: W({ lines: [S(e3)], dx: -n3 / 2, dy: 16 + t3 * 30, w: n3 }) });
    }), p2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -76, dy: -64, w: 152 }), setText: G });
    let h2 = (e3) => p2.get(e3).props.o > 1e-3, g2 = { main: ({ i: e3 }) => ({ ...Z2(e3, 0, u2), depth: 60 + e3 }), back: ({ k: e3, level: t3 }) => ({ x: Dt + e3 * Et + jt, y: Ot + (c2 - 1 - t3) * Et + jt, z: 0, g: 0, depth: 20 + (c2 - 1 - t3) * 15 + e3 }), held: ({ i: e3 }) => ({ ...Z2(e3, 0, u2), z: Vr2, depth: 95 }) }, _2 = (e3) => g2[e3.kind](e3), v2 = (e3) => `${e3.kind}:${e3.i ?? e3.k}:${e3.level ?? 0}`, y2 = null, b2 = /* @__PURE__ */ new Map();
    function x(e3, t3) {
      let { key: n3 = null, after: r3 = null, row: s3 = [], piles: c3 = [], held: l3 = null, script: d3 = null, bands: f3 = [], marks: m3 = {}, lit: x2 = [], found: S2 = [], dim: C2 = [], say: w2 = null } = e3, T2 = t3 ? 700 : 0, E = { z: -30, g: -30, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, D = { front: { x: 0, y: u2, ...E, delay: i && t3 ? 160 : 0 } };
      i && (D.behind = { x: 0, y: 0, ...E });
      let O = /* @__PURE__ */ new Map();
      s3.forEach((e4, t4) => e4 && O.set(e4, { kind: `main`, i: t4 })), c3.forEach((e4, t4) => e4.forEach((e5, n4) => O.set(e5, { kind: `back`, k: t4, level: n4 }))), l3 && O.set(l3.id, { kind: `held`, i: l3.over });
      let k = (e4) => Gr2(O.get(e4)?.kind === `held` && `is-lifted`, S2.includes(e4) && `is-found`, x2.includes(e4) && `is-active`, C2.includes(e4) && `is-out`), A2 = (e4) => ({ ..._2(O.get(e4)), cls: k(e4), bob: O.get(e4).kind === `held` ? 3 : 0 }), j2 = [], ee2 = {}, M3 = T2;
      if (d3 !== null && r3 !== null && r3 === y2 && [...O.keys()].every(h2)) {
        let e4 = new Map([...b2].filter(([e5]) => h2(e5)).map(([e5, t5]) => [e5, _2(t5)])), t4 = /* @__PURE__ */ new Map(), n4 = /* @__PURE__ */ new Map(), r4 = (e5, n5) => t4.set(e5, [...t4.get(e5) ?? [], n5]), i2 = 160, a3 = (t5) => {
          if (t5.swap) {
            let [n5, a4] = t5.swap, [o3, s4] = [e4.get(n5), e4.get(a4)];
            return [[n5, o3, s4, 0], [a4, s4, o3, 1]].forEach(([e5, t6, n6, a5]) => {
              r4(e5, { at: i2, x: n6.x, y: n6.y, z: n6.z, g: 0, path: [[t6.x, t6.y, Hr2[a5]], [n6.x, n6.y, Hr2[a5]]], ease: `inOut`, dur: Ur2, land: 0.1, depth: 96 + a5, cls: `is-lifted` }), r4(e5, { at: i2 + Ur2, depth: n6.depth, cls: ``, dur: 1 });
            }), e4.set(n5, s4).set(a4, o3), 900;
          }
          if (t5.hop) {
            let n5 = e4.get(t5.hop), a4 = _2(O.get(t5.hop));
            return r4(t5.hop, { at: i2, x: a4.x, y: a4.y, z: a4.z, g: 0, path: [[n5.x, n5.y, Math.max(n5.z, Vr2)], [a4.x, a4.y, Vr2]], ease: `inOut`, dur: Wr2, land: 0.1, depth: 95, cls: `is-lifted` }), r4(t5.hop, { at: i2 + Wr2, depth: a4.depth, cls: ``, dur: 1 }), e4.set(t5.hop, a4), 760;
          }
          if (t5.shift) {
            let n5 = t5.to === void 0 ? _2(O.get(t5.shift)) : g2.main({ i: t5.to });
            return r4(t5.shift, { at: i2, ...n5, ease: `inOut`, dur: 300 }), e4.set(t5.shift, n5), 340;
          }
          if (t5.lift) {
            let n5 = { ...e4.get(t5.lift), z: Vr2, depth: 95 };
            return r4(t5.lift, { at: i2, ...n5, cls: `is-lifted`, ease: `out`, dur: 300 }), e4.set(t5.lift, n5), 340;
          }
          for (let e5 of t5.look ?? []) n4.set(e5, [...n4.get(e5) ?? [], { type: `hop`, at: i2, amp: 7, dur: 260 }]);
          t5.note && j2.push({ at: i2, ...Lt2(e4.get(t5.look[0]), 12), text: t5.note });
          for (let [e5, n5] of Object.entries(t5.mark ?? {})) (ee2[e5] ??= []).push({ at: i2, i: n5 });
          return 480;
        };
        for (let e5 of d3) i2 += Array.isArray(e5) ? Math.max(...e5.map(a3)) : a3(e5);
        M3 = i2;
        for (let e5 of o2) {
          if (!O.has(e5)) continue;
          let r5 = t4.get(e5);
          if (!r5) {
            D[e5] = { ...A2(e5), dur: 300, fx: n4.get(e5) };
            continue;
          }
          let i3 = r5[r5.length - 1];
          r5.push({ at: Math.max(M3 - 1, i3.at + i3.dur), ...A2(e5), dur: 1 });
          let a4 = je(r5);
          a4[0] = { ...a4[0], fx: n4.get(e5) }, D[e5] = a4;
        }
      } else {
        let e4 = 0;
        for (let n4 of o2) {
          if (!O.has(n4)) continue;
          if (h2(n4) && b2.has(n4) && v2(b2.get(n4)) === v2(O.get(n4))) {
            D[n4] = { ...A2(n4), dur: 300 };
            continue;
          }
          let r4 = T2 + 140 + e4++ * (t3 ? 90 : 70) + (h2(n4) ? 220 : 0), i2 = { ...A2(n4), enter: { z: 140 }, ...Mt, delay: r4 };
          D[n4] = h2(n4) ? [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: p2.get(n4).cls }, { ...i2, delay: Math.max(0, r4 - 220) }] : i2, M3 = Math.max(M3, r4 + Mt.dur);
        }
      }
      for (let e4 of o2) {
        if (O.has(e4) || !h2(e4)) continue;
        let t4 = p2.get(e4);
        D[e4] = { z: t4.props.z + 70, o: 0, ease: `in`, dur: 360, cls: t4.cls };
      }
      f3.forEach(([e4, t4], n4) => {
        let r4 = { ...Bt2.span(e4, t4), y0: u2 };
        D[`band-${n4}`] = h2(`band-${n4}`) ? { ...r4, ease: `inOut`, dur: 520, delay: Math.max(0, M3 - 400) } : { ...r4, from: { x1: r4.x0 + 8 }, ease: `out`, dur: 560, delay: M3 };
      });
      for (let e4 of a2) {
        let t4 = `mark-${e4}`, n4 = (ee2[e4] ?? []).map(({ at: n5, i: r5 }) => ({ at: n5, ...Rt2(r5, 0, u2), ...h2(t4) || n5 > (ee2[e4][0]?.at ?? 0) ? { ease: `inOut`, dur: 300 } : X }));
        if (m3[e4] === void 0) {
          n4.length && (D[t4] = je([...n4, { at: M3, o: 0, s: 0.3, ease: `in`, dur: 180 }]));
          continue;
        }
        let r4 = { ...Rt2(m3[e4], 0, u2) };
        D[t4] = n4.length ? je([...n4, { at: M3, ...r4, ease: `inOut`, dur: 300 }]) : h2(t4) ? { ...r4, ease: `inOut`, dur: 400, delay: Math.max(0, M3 - 300) } : { ...r4, ...X, delay: M3 };
      }
      if (w2 && j2.push({ at: M3 + 100, ...Lt2(Z2(w2.over, 0, u2), 12), text: w2.text }), j2.length) {
        let e4 = [];
        j2.forEach((t4, n4) => {
          (n4 || h2(`say`)) && e4.push({ at: Math.max(0, t4.at - 130), o: 0, s: 0.3, ease: `in`, dur: 130 }), e4.push({ ...t4, ...X });
        }), w2 || e4.push({ at: M3 + 500, o: 0, s: 0.3, ease: `in`, dur: 180 }), D.say = je(e4);
      }
      return b2 = O, y2 = n3, D;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => p2.set(x(e3, n3), { animate: t3 }), destroy: p2.destroy };
  }
  function ci(e2, { rows: t2, cols: n2, across: r2, down: i }) {
    let a2 = 44 + n2 * ni2, o2 = 44 + (t2 - 1) * ri2 + ni2, s2 = Ne(e2, { view: [0, 0, Math.round((a2 + o2) * 0.9063 + 250), Math.round((a2 + o2) * 0.4226 + 220)], origin: [Math.round(o2 * 0.9063 + 170), 140], floor: ei2, defs: H, label: S(t2 > 1 ? `Isometric diagram of a table with {rows} rows and {cols} columns, being filled in cell by cell` : `Isometric diagram of a table with one row and {cols} columns, being filled in cell by cell`, { rows: t2, cols: n2 }) }), c2 = U(ti2), l2 = [];
    for (let e3 = 0; e3 < t2; e3++) for (let t3 = 0; t3 < n2; t3++) l2.push({ key: `${e3},${t3}`, row: e3, col: t3 });
    let u2 = ({ row: e3, col: t3 }) => ({ x: ii2 + t3 * ni2 + ai2, y: ii2 + e3 * ri2 + ai2, z: 0, g: 0, depth: 20 + e3 * n2 + t3 }), d2 = l2.map((e3) => `<path class="cell" d="${V.plate({ x: u2(e3).x - 3, y: u2(e3).y - 3, z: 30, w: ti2.w + 6, d: ti2.d + 6, r: 6 }).d}"/>`).join(``), f2 = r2.map((e3, t3) => `<text class="t-face t-index" transform="${V.onFace.left(V.project(ii2 + (t3 + 0.5) * ni2, o2, 15))}">${e3}</text>`).join(``);
    s2.add(`table`, { depth: 0, pivot: U({ w: a2, d: o2 }), markup: ze({ w: a2, d: o2, h: 30, r: 14, top: d2, face: f2 }) }), i.forEach((e3, t3) => {
      let n3 = S(e3), r3 = Math.max(30, n3.length * 7.2 + 20);
      s2.add(`row-${t3}`, { className: `tag tag--quiet`, depth: 880, markup: W({ lines: [n3], dx: -r3 - 22, dy: -13.5, w: r3 }) });
    });
    for (let { key: e3 } of l2) s2.add(e3, { className: `block`, depth: 20, pivot: c2, markup: Re({ ...ti2, label: ``, text: `t-value t-value--s` }), setText: G });
    s2.add(`say`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [``], dx: -76, dy: -70, w: 152 }), setText: G });
    let p2 = (e3) => s2.get(e3).props.o > 1e-3;
    function m2({ values: e3 = {}, lit: t3 = [], found: n3 = [], dim: r3 = [], say: a3 = null }, o3) {
      let c3 = o3 ? 700 : 0, d3 = { table: { x: 0, y: 0, z: ei2, g: ei2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 } };
      i.forEach((e4, t4) => d3[`row-${t4}`] = { x: 0, y: ii2 + t4 * ri2 + ni2 / 2, z: 0, ...si2, delay: c3 + t4 * 90 });
      let f3 = l2.filter(({ key: t4 }) => e3[t4] !== void 0 && !p2(t4)), m3 = o3 || f3.length > 6 ? 70 : 260, h2 = c3;
      for (let i2 of l2) {
        let { key: a4 } = i2, o4 = s2.get(a4);
        if (e3[a4] === void 0) {
          p2(a4) && (d3[a4] = { z: o4.props.z + 50, o: 0, ease: `in`, dur: 300, cls: o4.cls });
          continue;
        }
        let l3 = n3.includes(a4) ? `is-found` : t3.includes(a4) ? `is-active` : r3.includes(a4) ? `is-out` : ``, g2 = { ...u2(i2), text: String(e3[a4]), cls: l3 };
        if (p2(a4)) {
          d3[a4] = { ...g2, dur: 300 };
          continue;
        }
        let _2 = c3 + 160 + f3.indexOf(i2) * m3;
        d3[a4] = { ...g2, enter: { z: 110 }, ...oi2, delay: _2 }, h2 = Math.max(h2, _2 + oi2.dur);
      }
      if (a3) {
        let [e4, t4] = a3.at.split(`,`).map(Number), n4 = u2({ row: e4, col: t4 }), r4 = { x: n4.x + ti2.w / 2, y: n4.y + ti2.d / 2, z: ti2.h, text: a3.text, ...si2, delay: h2 + 100 };
        d3.say = p2(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...r4, delay: Math.max(0, r4.delay - 140) }] : r4;
      }
      return d3;
    }
    return { show: (e3, { animate: t3 = true, intro: n3 = false } = {}) => s2.set(m2(e3, n3), { animate: t3 }), destroy: s2.destroy };
  }
  function Gi2(e2) {
    let { w: t2, d: n2, h: r2, split: i } = Q2, a2 = V.prism({ x: 0, y: 0, z: 0, w: t2, d: n2, h: r2 }), o2 = V.plate({ x: i, y: 0, z: r2, w: t2 - i, d: n2 }), s2 = z([V.project(i, n2, 0), V.project(t2, n2, 0), V.project(t2, n2, r2), V.project(i, n2, r2)]), c2 = z([V.project(i, n2, 0), V.project(i, n2, r2), V.project(i, 0, r2)], false), [l2, u2] = V.project(Hi2.x, Hi2.y, r2), d2 = 5 * Math.SQRT2;
    return `
    ${Ie2({ w: t2, d: n2 })}
    <path class="block__face" d="${a2.left.d}"/>
    <path class="node__cell" d="${s2}"/>
    ${Le2(a2.right)}
    <path class="block__top" d="${a2.top.d}"/>
    <path class="node__cell" d="${o2.d}"/>
    <path class="s-ink s-hair" d="${c2}"/>
    <path class="block__rim" d="${a2.top.d}"/>
    <path class="s-ink" d="${a2.base}"/>
    <path class="s-ink" d="${a2.edges.left}"/>
    <path class="s-ink" d="${a2.edges.front}"/>
    <path class="s-ink" d="${a2.edges.right}"/>
    <ellipse class="node__socket" cx="${Wi2(l2)}" cy="${Wi2(u2)}" rx="${Wi2(d2 * V.cx)}" ry="${Wi2(d2 * V.sy)}"/>
    <text class="t-face t-node" transform="${V.onFace.left(V.project(i / 2, n2, r2 / 2))}">${e2}</text>`;
  }
  function Ji2(e2) {
    let { w: t2, d: n2, h: r2, cell: i } = Ki2, a2 = V.prism({ x: 0, y: 0, z: 0, w: t2, d: n2, h: r2 }), o2 = (e3, t3) => z([V.project(e3, n2, 0), V.project(t3, n2, 0), V.project(t3, n2, r2), V.project(e3, n2, r2)]), s2 = (e3) => z([V.project(e3, n2, 0), V.project(e3, n2, r2), V.project(e3, 0, r2)], false), c2 = 5 * Math.SQRT2, l2 = ({ x: e3, y: t3 }) => {
      let [n3, i2] = V.project(e3, t3, r2);
      return `<ellipse class="node__socket" cx="${Wi2(n3)}" cy="${Wi2(i2)}" rx="${Wi2(c2 * V.cx)}" ry="${Wi2(c2 * V.sy)}"/>`;
    };
    return `
    ${Ie2({ w: t2, d: n2 })}
    <path class="block__face" d="${a2.left.d}"/>
    <path class="node__cell" d="${o2(0, i)}"/>
    <path class="node__cell" d="${o2(t2 - i, t2)}"/>
    ${Le2(a2.right)}
    <path class="block__top" d="${a2.top.d}"/>
    <path class="node__cell" d="${V.plate({ x: 0, y: 0, z: r2, w: i, d: n2 }).d}"/>
    <path class="node__cell" d="${V.plate({ x: t2 - i, y: 0, z: r2, w: i, d: n2 }).d}"/>
    <path class="s-ink s-hair" d="${s2(i)}"/>
    <path class="s-ink s-hair" d="${s2(t2 - i)}"/>
    <path class="block__rim" d="${a2.top.d}"/>
    <path class="s-ink" d="${a2.base}"/>
    <path class="s-ink" d="${a2.edges.left}"/>
    <path class="s-ink" d="${a2.edges.front}"/>
    <path class="s-ink" d="${a2.edges.right}"/>
    ${l2(qi2.back.socket)}
    ${l2(qi2.next.socket)}
    <text class="t-face t-node" transform="${V.onFace.left(V.project(t2 / 2, n2, r2 / 2))}">${e2}</text>`;
  }
  function ma2({ link: e2, props: t2 }, n2) {
    let r2 = n2(e2.owner), { lane: i } = e2, a2 = (e3) => e3 === la2 ? pa2(r2, i.socket) : e3 === null ? pa2(r2, i.nothing) : Array.isArray(e3) ? e3 : pa2(n2(e3), i.landing);
    return da2(a2(e2.a), a2(e2.b), t2.t);
  }
  function ha2(e2, t2, { iso: n2, get: r2 }, i) {
    i.link && Ge(t2, n2.project(...pa2(r2(i.link.owner), i.link.lane.socket)), n2.project(...ma2(i, r2)));
  }
  function ga2(e2, t2, { double: n2 = false } = {}) {
    let r2 = n2 ? na2 : ta2, i = Object.entries(r2.lanes), a2 = Ne(e2, { view: r2.view, origin: r2.origin, floor: Yi2, defs: H, label: S(n2 ? `Isometric diagram of a doubly linked list: nodes joined by pointers` : `Isometric diagram of a linked list: nodes joined by pointers`) }), o2 = Object.keys(t2), s2 = U({ w: r2.w, d: Q2.d }), c2 = (e3) => Qi2(e3) + r2.lead * 2;
    a2.add(`platform`, { depth: 0, props: { w: c2(3) }, pivot: U({ w: c2(3), d: Zi2.d }), markup: Be2({ label: S(r2.label) }), shape: (e3, t3) => Ve2(t3, { w: e3.w, d: Zi2.d, h: 30, r: Zi2.r }) });
    for (let e3 of o2) {
      a2.add(e3, { className: `block node`, depth: 300, pivot: s2, markup: r2.node(t2[e3]) });
      for (let [t3, n3] of i) {
        let r3 = a2.add(`${t3}-${e3}`, { className: `ptr`, depth: 600, props: { t: 0 }, draw: ha2, tracks: [e3], markup: `<path class="ptr__line"/><path class="ptr__head"/>` });
        r3.link = { owner: e3, a: la2, b: null, lane: n3 };
      }
    }
    a2.add(`null`, { className: `tag tag--quiet`, depth: 590, markup: W({ lines: [`null`], dx: 3, dy: -13.5, w: 42, lead: false }) }), a2.add(`head`, { className: `tag`, depth: 900, markup: W({ lines: [`head`], ...n2 ? { dx: -58, dy: -80 } : { dx: -84, dy: -56 }, w: 52 }) }), n2 && (a2.add(`null-back`, { className: `tag tag--quiet`, depth: 590, markup: W({ lines: [`null`], dx: -45, dy: -13.5, w: 42, lead: false }) }), a2.add(`tail`, { className: `tag`, depth: 900, markup: W({ lines: [`tail`], dx: 32, dy: -62, w: 46 }) })), a2.add(`cur`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [`cur`], dx: -27, dy: 17, w: 54 }), setText: G }), a2.add(`prev`, { className: `tag tag--coral`, depth: 910, markup: W({ lines: [`prev`], dx: -24, dy: 17, w: 48 }) }), a2.add(`runner`, { className: `runner`, depth: 700, markup: `<circle r="6.500"/>` });
    let l2 = (e3) => a2.get(e3).props.o > 1e-3, u2 = (e3) => l2(e3) ? a2.get(e3).props.y < -40 ? `off` : `row` : `nowhere`, d2 = null;
    function f2({ row: e3, off: t3 = {}, next: s3 = {}, back: f3 = {}, head: p2 = null, tail: m2 = null, prev: h2 = null, walk: g2 = null, dead: _2 = [], fresh: v2 = [], freshBack: y2 = [] }, b2) {
      let x = [...e3, ...Object.keys(t3)], S2 = (t4) => e3.includes(t4), C2 = (n3) => S2(n3) ? { x: e3.indexOf(n3) * Xi2, y: 0, z: 0, g: 0 } : { x: t3[n3], y: ea2.y, z: ea2.z, g: 0 }, w2 = (e4, { x: t4, y: n3 }) => [C2(e4).x + t4, C2(e4).y + n3, C2(e4).z + $i2], T2 = (e4, t4 = r2.lanes.ptr) => w2(e4, t4.socket), E = (e4, t4 = r2.lanes.ptr) => w2(e4, t4.landing), D = (e4, t4 = r2.lanes.ptr) => w2(e4, t4.nothing), O = (e4) => ({ x: C2(e4).x + r2.mid, y: C2(e4).y + Q2.d, z: C2(e4).z }), k = (e4, t4) => ({ x: C2(e4).x, y: C2(e4).y, z: 0, w: r2.w, d: Q2.d, depth: 1, at: t4 }), A2 = {}, j2 = {}, ee2 = (e4, t4) => (j2[e4] ??= []).push(t4), M3 = [], N3 = 0, P3 = (e4) => (N3 = Math.max(N3, e4), e4), F3 = [];
      for (let e4 = p2; e4 && x.includes(e4) && !F3.includes(e4); e4 = s3[e4]) F3.push(e4);
      let te3 = Object.fromEntries(o2.map((e4) => [e4, u2(e4)])), I3 = e3.filter((e4) => te3[e4] === `nowhere`), ne3 = e3.filter((e4) => te3[e4] === `off`), re3 = Object.keys(t3).filter((e4) => te3[e4] === `row`), L3 = e3.filter((e4) => te3[e4] === `row` && Math.abs(a2.get(e4).props.x - C2(e4).x) > 1), ie3 = e3.filter((e4) => te3[e4] === `row`), ae3 = ie3.some((e4, t4) => ie3.slice(t4 + 1).some((t5) => a2.get(e4).props.x > a2.get(t5).props.x)) || ne3.length > 0 && re3.length > 0, R3 = (e4, t4, n3) => [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: a2.get(e4).cls }, { ...t4, enter: { z: 150 }, ...ra2, delay: Math.max(0, n3 - 220) }], z3 = (e4) => Math.abs(a2.get(e4).props.x - C2(e4).x) > 1, oe3 = (e4, t4) => z3(e4) ? 96 : t4, se3 = b2 ? 660 : 0, ce3 = I3.length ? se3 + (I3.length - 1) * 170 + ra2.dur : 0, le3 = {}, ue3 = false, de3 = 0;
      for (let [e4, t4] of i) {
        let n3 = e4 === `ptr`, r3 = n3 ? s3 : f3, i2 = n3 ? v2 : y2;
        for (let s4 of o2) {
          let o3 = `${e4}-${s4}`, c3 = a2.get(o3), u3 = x.includes(s4) ? r3[s4] : void 0, d3 = l2(o3), f4 = _2.includes(s4) ? `is-out` : i2.includes(s4) ? `is-fresh` : ``;
          if (u3 === void 0) d3 && (c3.link = { ...c3.link, a: la2 }, A2[o3] = { t: 0, o: 0, ease: `in`, dur: 340, cls: c3.cls });
          else {
            if (d3) c3.link.b === u3 ? A2[o3] = { t: 1, dur: 0, cls: f4 } : (c3.link = { owner: s4, a: ma2(c3, a2.get), b: u3, lane: t4 }, c3.props.t = 0, A2[o3] = { t: 1, ...oa2, cls: f4 }, ue3 = true, u3 && (le3[u3] = oa2.delay + oa2.dur - 80));
            else {
              let e5 = F3.indexOf(s4), r4 = e5 < 0 ? F3.length : n3 ? e5 : F3.length * 2 - 1 - e5, i3 = ce3 ? ce3 + 90 + r4 * 260 : 180;
              c3.link = { owner: s4, a: la2, b: u3, lane: t4 }, A2[o3] = { t: 1, from: { t: 0 }, ease: `out`, dur: 480, delay: i3, cls: f4 }, de3 = Math.max(de3, i3 + 480), u3 && (le3[u3] = i3 + 480);
            }
            c3.tracks = [s4, u3].filter(Boolean);
          }
        }
      }
      P3(de3);
      let fe3 = ue3 ? P3(oa2.delay + oa2.dur) + 60 : 0, pe3 = ue3 ? 480 : 0, B3 = re3.length ? pe3 + 520 : fe3, me3 = B3 + (L3.length ? 260 : 0), he3 = l2(`platform`) && c2(e3.length) > a2.get(`platform`).props.w + 1;
      A2.platform = { x: Zi2.x - r2.lead, y: Zi2.y, z: Yi2, g: Yi2, w: c2(e3.length), ...l2(`platform`) ? { ...aa2, delay: B3 } : { enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 } };
      for (let e4 of x) {
        let t4 = C2(e4), n3 = { ...t4, depth: fa2(t4.x, t4.y), cls: ua2(_2.includes(e4) && `is-out`), bob: S2(e4) ? 0 : 2.6 };
        if (I3.includes(e4)) {
          let t5 = re3.length ? pe3 + 820 : L3.length ? B3 + aa2.dur - 160 : he3 ? B3 + aa2.dur - 220 : 0, r3 = Math.max(se3, t5) + I3.indexOf(e4) * 170;
          A2[e4] = { ...n3, enter: { z: 150 }, ...ra2, delay: r3 }, P3(r3 + ra2.dur);
        } else if (te3[e4] === `nowhere`) A2[e4] = { ...n3, enter: { z: 130 }, ease: `out`, dur: 860, delay: se3 }, P3(se3 + 860);
        else if (ne3.includes(e4)) {
          let t5 = me3 + ne3.indexOf(e4) * 140 + (z3(e4) && L3.length ? aa2.dur - 320 : 0);
          A2[e4] = ae3 ? R3(e4, n3, t5 + 240) : { ...n3, ease: `inOut`, dur: 760, arc: oe3(e4, 30), delay: t5, land: 0.13 }, M3.push(k(e4, P3(t5 + 760))), delete le3[e4];
        } else if (re3.includes(e4)) {
          A2[e4] = ae3 ? R3(e4, n3, pe3 + 460) : { ...n3, ease: `inOut`, dur: 820, arc: oe3(e4, 34), delay: pe3 }, P3(pe3 + 820);
          for (let [t5] of i) {
            let n4 = A2[`${t5}-${e4}`];
            n4 && (A2[`${t5}-${e4}`] = { ...n4, delay: pe3 });
          }
        } else L3.includes(e4) && ae3 ? (A2[e4] = R3(e4, n3, B3 + 460), P3(B3 + 460 + ra2.dur)) : L3.includes(e4) ? (A2[e4] = { ...n3, ...aa2, delay: B3 }, P3(B3 + aa2.dur)) : A2[e4] = { ...n3, dur: 420 };
      }
      if (!b2) for (let [e4, t4] of Object.entries(le3)) S2(e4) && te3[e4] === `row` && (ee2(e4, { type: `squash`, at: t4, amp: 0.07 }), M3.push({ ...k(e4, t4 + 20), x: a2.get(e4).props.x }));
      for (let e4 of o2) {
        if (x.includes(e4) || !l2(e4)) continue;
        let t4 = a2.get(e4);
        A2[e4] = { z: t4.props.z + 96, o: 0, s: 0.86, ease: `in`, dur: 780, cls: t4.cls };
      }
      let ge3 = F3[F3.length - 1];
      if (p2 && (A2.head = { x: C2(p2).x + 7, y: C2(p2).y + 9, z: $i2, ...ia2, delay: b2 ? se3 + ra2.dur + 40 : 0 }), ge3 && s3[ge3] === null) {
        let [e4, t4, n3] = D(ge3);
        A2.null = { x: e4, y: t4, z: n3, ...l2(`null`) && L3.includes(ge3) ? { ...aa2, delay: B3 } : { ...ia2, delay: de3 ? de3 - 120 : 0 } };
      }
      if (n2 && p2 && f3[p2] === null) {
        let [e4, t4, n3] = D(p2, r2.lanes.bak);
        A2[`null-back`] = { x: e4, y: t4, z: n3, ...l2(`null-back`) && L3.includes(p2) ? { ...aa2, delay: B3 } : { ...ia2, delay: de3 ? de3 - 120 : 0 } };
      }
      if (n2 && m2) {
        let e4 = { x: C2(m2).x + r2.w - 7, y: C2(m2).y + 9, z: $i2 };
        A2.tail = l2(`tail`) ? d2 === m2 ? { ...e4, ...aa2, delay: B3 } : { ...e4, ease: `inOut`, dur: 520, delay: Math.max(0, N3 - 260) } : { ...e4, ...ia2, delay: b2 ? se3 + ra2.dur + 200 : 0 };
      }
      if (d2 = m2, h2 && (A2.prev = { ...O(h2), ...l2(`prev`) ? { ease: `inOut`, dur: 520 } : ia2, delay: b2 ? P3(de3 + 100) : 0 }), g2) {
        let t4 = b2 ? P3(de3 + 200) : 220, [i2, a3] = n2 && g2.length > 1 && e3.indexOf(g2[1]) < e3.indexOf(g2[0]) ? [`bak`, r2.lanes.bak] : [`ptr`, r2.lanes.ptr], o3 = (e4) => {
          let [t5, n3, r3] = w2(e4, a3.stand);
          return { x: t5, y: n3, z: r3 };
        };
        A2.cur = g2.map((e4, n3) => n3 === 0 ? { ...O(e4), text: `cur`, ...l2(`cur`) ? { ease: `inOut`, dur: ia2.dur } : ia2, delay: t4 } : { ...O(e4), text: `${n3} hop${n3 > 1 ? `s` : ``}`, ease: `inOut`, dur: sa2, delay: ca2 }), A2.runner = g2.map((e4, n3) => n3 === 0 ? { ...o3(e4), ...l2(`runner`) ? { ease: `inOut`, dur: ia2.dur } : ia2, delay: t4 } : { ...o3(e4), path: [T2(g2[n3 - 1], a3)], ease: `inOut`, dur: sa2, delay: ca2 }), g2.forEach((e4, n3) => {
          let r3 = t4 + ia2.dur + n3 * 920;
          ee2(e4, { type: `squash`, at: r3 - 70, amp: 0.075 }), M3.push(k(e4, r3 - 60));
          let a4 = A2[`${i2}-${e4}`];
          n3 < g2.length - 1 && a4 && (A2[`${i2}-${e4}`] = [a4, { cls: `is-walked`, delay: Math.max(0, r3 + ca2 - (a4.delay ?? 0) - (a4.dur ?? 0)) }]), P3(r3);
        });
      }
      for (let [e4, t4] of Object.entries(j2)) {
        let n3 = A2[e4];
        n3 && (Array.isArray(n3) ? n3[0] = { ...n3[0], fx: t4 } : A2[e4] = { ...n3, fx: t4 });
      }
      let _e3 = [];
      if (!g2 && F3.length) {
        let e4 = [E(F3[0])];
        F3.forEach((t4, n3) => {
          e4.push(T2(t4)), e4.push(n3 < F3.length - 1 ? E(F3[n3 + 1]) : s3[t4] === null ? D(t4) : T2(t4));
        }), _e3.push({ route: e4, rate: 0.62, speed: 135 });
      }
      if (n2 && m2 && !g2) {
        let e4 = r2.lanes.bak, t4 = [w2(m2, e4.stand)], n3 = [];
        for (let r3 = m2; r3 && x.includes(r3) && !n3.includes(r3) && f3[r3] !== void 0; r3 = f3[r3]) n3.push(r3), t4.push(T2(r3, e4), f3[r3] === null ? D(r3, e4) : E(f3[r3], e4));
        t4.length > 1 && _e3.push({ route: t4, rate: 0.62, speed: 135 });
      }
      return { targets: A2, spots: M3, flows: _e3, settled: N3 };
    }
    return { show(e3, { animate: t3 = true, intro: n3 = false } = {}) {
      let { targets: r3, spots: i2, flows: o3, settled: s3 } = f2(e3, n3);
      a2.set(r3, { animate: t3 }), t3 && (i2.forEach(a2.spot), o3.length && a2.flow(o3, { after: s3 + 260 }));
    }, destroy: a2.destroy };
  }
  function _a2(e2) {
    let t2 = document.createElement(`section`);
    t2.className = `card memory`;
    function n2(n3) {
      let { head: r2, rows: i } = e2.lesson.steps[n3].memory, a2 = i.map((e3) => {
        let t3 = e3.next === null ? `<span class="memory__null">null</span>` : e3.next;
        return `
        <tr class="${e3.mark ? `is-${e3.mark}` : ``}">
          <td>${e3.addr}</td>
          <td class="memory__value">${e3.value}</td>
          <td class="memory__next">${t3}</td>
          <td class="memory__order">${e3.order ?? `–`}</td>
        </tr>`;
      }).join(``);
      t2.innerHTML = `
      <header class="memory__head">
        ${K2(`chip`, `memory__icon`)}
        <h2 class="card__title">${S(`In memory`)}</h2>
        <span class="memory__start">head <b>${r2}</b></span>
      </header>
      <table>
        <thead><tr><th>${S(`Address`)}</th><th>${S(`Value`)}</th><th>${S(`Next`)}</th><th>${S(`Place in list`)}</th></tr></thead>
        <tbody>${a2}</tbody>
      </table>`;
    }
    return { el: t2, update: n2 };
  }
  function Ha2({ t: e2 }, t2, { iso: n2 }, r2) {
    let [i, a2] = t2.children, o2 = (r2.route ?? []).map((e3) => n2.project(...e3));
    if (o2.length < 2 || e2 <= 1e-3) {
      i.setAttribute(`d`, ``), a2.setAttribute(`d`, ``);
      return;
    }
    let s2 = o2.slice(1).map((e3, t3) => Math.hypot(e3[0] - o2[t3][0], e3[1] - o2[t3][1])), c2 = s2.reduce((e3, t3) => e3 + t3, 0) * Math.min(1, e2), l2 = [o2[0]], u2 = o2[0];
    for (let e3 = 0; e3 < s2.length && c2 > 0; e3++) {
      let t3 = Math.min(1, c2 / s2[e3]);
      u2 = o2[e3], l2.push([o2[e3][0] + (o2[e3 + 1][0] - o2[e3][0]) * t3, o2[e3][1] + (o2[e3 + 1][1] - o2[e3][1]) * t3]), c2 -= s2[e3];
    }
    let d2 = l2[l2.length - 1];
    Ge(t2, u2, d2);
    let f2 = l2.slice(0, -1).map(([e3, t3], n3) => `${n3 ? `L` : `M`}${Va2(e3)} ${Va2(t3)}`).join(``);
    i.setAttribute(`d`, f2 + (i.getAttribute(`d`) || ``).replace(/^M/, l2.length > 2 ? `L` : `M`));
  }
  function Ua2(e2, { labels: t2, pitch: n2 = 137.5, lead: r2 = 55, cursors: i = {} }) {
    let a2 = Object.keys(t2), o2 = a2.length, s2 = (o2 - 1) * n2 + Q2.w + 85 + r2, c2 = Ne(e2, { view: [0, 0, Va2((s2 + Na2) * 0.9063 + 70), 426], origin: [Va2((Na2 / 2 + r2) * 0.9063 + 24), 96], floor: ja2, defs: H, label: `Isometric diagram of a linked list: a row of nodes joined by pointers, with cursors standing on some of them` }), l2 = U(Q2), u2 = (e3) => a2.indexOf(e3), d2 = (e3) => e3 * n2;
    c2.add(`platform`, { depth: 0, pivot: U({ w: s2, d: Na2 }), markup: ze({ w: s2, d: Na2, h: 30, r: 14, label: S(`LINKED LIST`) }) }), a2.forEach((e3) => {
      c2.add(e3, { className: `block node`, depth: 300, pivot: l2, markup: Gi2(t2[e3]) }), c2.add(`ptr-${e3}`, { className: `ptr`, depth: 600, props: { x1: 0, y1: 0, z1: 0, x2: 0, y2: 0, z2: 0 }, draw: Ke.draw, markup: Ke.markup });
    }), c2.add(`wire`, { className: `ptr`, depth: 601, props: { t: 0 }, draw: Ha2, markup: Ke.markup }), c2.add(`null-after`, { className: `tag tag--quiet`, depth: 590, markup: W({ lines: [`null`], dx: 3, dy: -13.5, w: 42, lead: false }) }), c2.add(`null-before`, { className: `tag tag--quiet`, depth: 590, markup: W({ lines: [`null`], dx: -45, dy: -13.5, w: 42, lead: false }) }), c2.add(`head`, { className: `tag`, depth: 900, markup: W({ lines: [`head`], dx: -40, dy: -70, w: 52 }) }), c2.add(`say`, { className: `tag tag--coral`, depth: 905, markup: W({ lines: [``], dx: -30, dy: -74, w: 120 }), setText: G });
    for (let [e3, { level: t3 = 0, tone: n3 = ``, runner: r3 }] of Object.entries(i)) {
      let i2 = e3.length * 7.4 + 22;
      c2.add(`cur-${e3}`, { className: `tag ${n3}`.trim(), depth: 910 + t3, markup: W({ lines: [e3], dx: -i2 / 2, dy: 17 + t3 * 32, w: i2 }) }), r3 !== void 0 && c2.add(`run-${e3}`, { className: `runner ${r3}`.trim(), depth: 700 + t3, markup: `<circle r="6.500"/>` });
    }
    let f2 = (e3) => c2.get(e3).props.o > 1e-3, p2 = (e3) => ({ x: d2(e3), y: 0, z: 0, g: 0, depth: 300 + d2(e3) / 4 }), m2 = (e3) => [d2(e3) + Hi2.x, Hi2.y, Ma2], h2 = (e3) => [d2(e3) + Ui2.x, Ui2.y, Ma2], g2 = (e3) => [d2(e3) + Q2.w - 2, Hi2.y, Ma2], _2 = (e3) => [d2(e3) + Ui2.x, 8, Ma2], v2 = (e3) => e3 === 0 && o2 > 1 ? [d2(0) - 34, Hi2.y, Ma2] : [d2(e3) + Q2.w + 34, Hi2.y, Ma2], y2 = (e3, t3) => [m2(e3), [d2(e3) + Hi2.x, Pa2, Ma2], [d2(t3) + Ui2.x, Pa2, Ma2], _2(t3)];
    function b2(e3, t3) {
      if (t3 === null) return { kind: `straight`, tip: v2(e3), none: e3 === 0 && o2 > 1 ? `before` : `after` };
      let n3 = u2(t3);
      return n3 === e3 + 1 ? { kind: `straight`, tip: h2(n3) } : n3 === e3 - 1 ? { kind: `straight`, tip: g2(n3) } : { kind: `wire`, route: y2(e3, n3) };
    }
    let x = ([e3, t3, n3]) => ({ x2: e3, y2: t3, z2: n3 }), C2 = ([e3, t3, n3]) => ({ x1: e3, y1: t3, z1: n3 }), w2 = (e3) => ({ x: e3 === `before` ? d2(0) - 55 : e3 === `after` ? d2(o2 - 1) + Q2.w + 55 : d2(u2(e3)) + Q2.split / 2, y: Q2.d, z: 0 }), T2 = (e3, t3) => ({ x: d2(u2(e3)) + Ui2.x + 3, y: 17 + t3 * 18, z: Ma2 }), E = (e3, t3, n3, r3) => {
      let i2 = b2(u2(t3), r3.next[t3]);
      return i2.kind === `wire` ? i2.route.slice(0, 3) : [m2(u2(t3))];
    }, D = {};
    function O(e3, t3) {
      let { next: n3 = {}, head: s3 = null, cursors: l3 = {}, hops: g3 = {}, fresh: _3 = [], found: y3 = null, say: S2 = null } = e3, O2 = t3 ? 660 : 0, k = { platform: { x: -r2, y: -110, z: ja2, g: ja2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 } }, A2 = {}, j2 = [], ee2 = !f2(a2[0]), M3 = ee2 ? O2 + (o2 - 1) * 150 + Fa2.dur : 0, N3 = M3, P3 = 0, F3 = null, te3 = /* @__PURE__ */ new Set(), I3 = f2(`wire`);
      a2.forEach((e4, t4) => {
        let r3 = `ptr-${e4}`, i2 = c2.get(r3), a3 = n3[e4], o3 = a3 === void 0 ? null : b2(t4, a3), s4 = _3.includes(e4) ? `is-fresh` : ``;
        if (o3?.none && te3.add(o3.none), o3?.kind === `wire` && (F3 = { hop: o3, cls: s4 }), o3?.kind !== `straight`) {
          f2(r3) && (k[r3] = { ...C2(m2(t4)), ...x(m2(t4)), o: 0, ease: `in`, dur: 300, cls: i2.cls });
          return;
        }
        let l4 = { ...C2(m2(t4)), ...x(o3.tip) };
        if (f2(r3)) Math.abs(i2.props.x2 - l4.x2) > 1 || Math.abs(i2.props.y2 - l4.y2) > 1 ? (k[r3] = { ...l4, ...La2, cls: s4 }, P3 = La2.delay + La2.dur) : k[r3] = { ...l4, dur: 0, cls: s4 };
        else {
          let e5 = ee2 ? M3 + 90 + t4 * 220 : I3 ? 460 : 160;
          k[r3] = { ...l4, from: x(m2(t4)), ease: `out`, dur: 480, delay: e5, cls: s4 }, N3 = Math.max(N3, e5 + 480);
        }
      });
      let ne3 = c2.get(`wire`);
      F3 ? (ne3.route = F3.hop.route, k.wire = I3 ? { t: 1, dur: 0, cls: F3.cls } : { t: 1, from: { t: 0 }, ease: `inOut`, dur: 1e3, delay: Math.max(N3 + 120, 380), cls: F3.cls }, I3 || (N3 = Math.max(N3, 380) + 1120)) : I3 && (k.wire = { t: 0, o: 0, ease: `in`, dur: 420, cls: ne3.cls });
      let re3 = Math.max(N3, P3);
      a2.forEach((e4, t4) => {
        let n4 = { ...p2(t4), cls: y3 === e4 ? `is-found` : `` };
        k[e4] = ee2 ? { ...n4, enter: { z: 150 }, ...Fa2, delay: O2 + t4 * 150 } : { ...n4, dur: 300 };
      });
      let L3 = re3, ie3 = [];
      for (let [t4, { level: n4 = 0, pace: r3 = 1, runner: a3 }] of Object.entries(i)) {
        let i2 = l3[t4];
        if (i2 === void 0) continue;
        (i2 === `before` || i2 === `after`) && te3.add(i2);
        let o3 = `cur-${t4}`, s4 = `run-${t4}`, c3 = g3[t4];
        if (c3 && c3.length > 1 && f2(o3) && D[t4] === c3[0]) {
          let i3 = r3 === 1 ? Ba2 : 700, l4 = c3.slice(1).map((e4, t5) => 200 + t5 * i3 + za2);
          k[o3] = je(c3.slice(1).map((e4, t5) => ({ at: l4[t5], ...w2(e4), ease: `inOut`, dur: Ra2 }))), a3 !== void 0 && (k[s4] = je(c3.slice(1).map((r4, i4) => ({ at: l4[i4], ...T2(r4, n4), path: E(t4, c3[i4], r4, e3), ease: `inOut`, dur: Ra2 })))), c3.slice(1).forEach((e4, t5) => ie3.push({ id: e4, at: l4[t5] + Ra2 })), L3 = Math.max(L3, l4[l4.length - 1] + Ra2);
        } else {
          let e4 = f2(o3) ? { ease: `inOut`, dur: 520, delay: P3 } : { ...Ia2, delay: re3 + 80 };
          k[o3] = { ...w2(i2), ...e4 }, a3 !== void 0 && i2 !== `before` && i2 !== `after` && (k[s4] = { ...T2(i2, n4), ...e4 }), L3 = Math.max(L3, (e4.delay ?? 0) + e4.dur);
        }
      }
      D = { ...l3 }, y3 && !ee2 && (k[y3] = { ...k[y3], delay: Math.max(0, L3 - 120) });
      for (let { id: e4, at: t4 } of ie3) (A2[e4] ??= []).push({ type: `squash`, at: t4 - 70, amp: 0.07 }), j2.push({ x: d2(u2(e4)), y: 0, z: 0, w: Q2.w, d: Q2.d, depth: 1, at: t4 - 60 });
      for (let [e4, t4] of Object.entries(A2)) k[e4] = { ...k[e4], fx: t4 };
      if (te3.has(`after`)) {
        let [e4, t4, n4] = v2(o2 - 1);
        k[`null-after`] = { x: e4, y: t4, z: n4, ...Ia2, delay: ee2 ? N3 - 120 : 0 };
      }
      if (te3.has(`before`)) {
        let [e4, t4, n4] = v2(0);
        k[`null-before`] = { x: e4, y: t4, z: n4, ...Ia2, delay: ee2 ? N3 - 120 : 0 };
      }
      if (s3) {
        let e4 = { x: d2(u2(s3)) + 7, y: 9, z: Ma2 };
        k.head = f2(`head`) ? { ...e4, ease: `inOut`, dur: 760, delay: re3 ? re3 + 60 : 0 } : { ...e4, ...Ia2, delay: ee2 ? O2 + Fa2.dur + 40 : 0 }, f2(`head`) && Math.abs(c2.get(`head`).props.x - e4.x) > 1 && (L3 = Math.max(L3, re3 + 820));
      }
      if (S2) {
        let e4 = { x: d2(u2(S2.at)) + Q2.w / 2, y: Q2.d / 2, z: Ma2, text: S2.text, ...Ia2, delay: L3 + 80 };
        k.say = f2(`say`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 150 }, { ...e4, delay: Math.max(0, e4.delay - 150) }] : e4;
      }
      let ae3 = [];
      if (e3.flow && s3) {
        let e4 = [], t4 = [], r3 = s3;
        for (; r3 && !e4.includes(r3) && n3[r3] !== void 0; ) {
          let i3 = b2(u2(r3), n3[r3]);
          e4.push(r3), t4.push(i3.kind === `wire` ? i3.route : [m2(u2(r3)), i3.tip]), r3 = n3[r3];
        }
        let i2 = r3 ? e4.indexOf(r3) : -1, a3 = t4.slice(0, i2 < 0 ? t4.length : i2).flat();
        a3.length && ae3.push({ route: [h2(u2(s3)), ...a3], rate: 0.62, speed: 135 }), i2 >= 0 && ae3.push({ route: [h2(u2(r3)), ...t4.slice(i2).flat()], rate: 0.62, speed: 135 });
      }
      return { targets: k, spots: j2, flows: ae3, settled: L3 };
    }
    return { show(e3, { animate: t3 = true, intro: n3 = false } = {}) {
      let { targets: r3, spots: i2, flows: a3, settled: o3 } = O(e3, n3);
      c2.set(r3, { animate: t3 }), t3 && (i2.forEach(c2.spot), a3.length && c2.flow(a3, { after: o3 + 260 }));
    }, destroy: c2.destroy };
  }
  function No2(e2) {
    let [t2] = e2.project(go2.at + go2.side, go2.at, 0), n2 = { x: Mo2(t2 + 70), y: 25, w: 147, h: 226, head: 30 }, r2 = n2.y + 96, i = Eo2.map((e3, t3) => {
      let n3 = 44 + t3 * 35.5;
      return `
      <g class="ops__row" data-op="${e3.id}">
        <rect x="14" y="${n3}" width="119" height="28" rx="6.500"/>
        <svg class="ops__icon" x="24" y="${n3 + 6.5}" width="15" height="15" viewBox="0 0 24 24">${gt2(e3.icon)}</svg>
        <text x="52" y="${n3 + 14.5}">${e3.label}</text>
      </g>`;
    }).join(``);
    return `
    <path class="s-lead s-lead--dash" d="M${Mo2(t2)} 205H${Mo2(t2 + 30)}"/>
    <path class="s-lead" d="M${Mo2(t2 + 30)} 205H${n2.x - 39}q9 0 9 -9V${r2 + 9}q0 -9 9 -9H${n2.x}"/>
    <circle class="tag__dot" cx="${Mo2(t2)}" cy="205" r="4.300"/>
    <g class="ops" transform="translate(${n2.x} ${n2.y})">
      <rect class="ops__frame" width="${n2.w}" height="${n2.h}" rx="11"/>
      <path class="ops__head" d="M0 ${n2.head}V11A11 11 0 0 1 11 0H${n2.w - 11}A11 11 0 0 1 ${n2.w} 11V${n2.head}Z"/>
      <text class="ops__title" x="14" y="16">${S(`OPERATIONS`)}</text>
      ${i}
      <rect class="ops__outline" width="${n2.w}" height="${n2.h}" rx="11"/>
    </g>
    <circle class="tag__dot" cx="${n2.x}" cy="${r2}" r="4.300"/>`;
  }
  function Po2(e2, t2, { iso: n2 }) {
    let [r2, i] = n2.project(e2.x ?? 0, e2.y ?? 0, e2.z ?? 0);
    t2.setAttribute(`transform`, `translate(${Mo2(r2)} ${Mo2(i)})`);
    let a2 = t2.lastElementChild.children;
    Ue2({ w: go2.side, d: go2.side, h: Math.max(e2.h, 0.5) }).forEach((e3, t3) => a2[t3].setAttribute(`d`, e3));
  }
  function Fo2(e2, t2) {
    let n2 = Ne(e2, { view: wo2, origin: To2, floor: fo2, defs: H, label: `Isometric diagram of a stack: blocks arrive on an input tray, pile up in a tower and leave by an output tray` }), r2 = /* @__PURE__ */ new Set(), i = U(po2), a2 = (e3) => ze({ w: yo2.side, d: yo2.side, h: yo2.h, r: yo2.r, label: e3, text: `t-tray` }), o2 = { y: 110, z: -27 };
    n2.add(`platform`, { depth: 0, pivot: U({ w: 220, d: 220 }), markup: ze({ w: 220, d: 220, h: 40, r: 16, label: S(`STACK SYSTEM`), top: Yt2(40) }) }), n2.add(`inbox`, { depth: 1, pivot: U({ w: yo2.side, d: yo2.side }), markup: a2(S(`INPUT`)) }), n2.add(`outbox`, { depth: 1, pivot: U({ w: yo2.side, d: yo2.side }), markup: a2(S(`OUTPUT`)) }), n2.add(`feed-in`, { depth: 2, markup: We2({ from: bo2.x + yo2.side, to: -33, ...o2 }) }), n2.add(`feed-out`, { depth: 2, markup: We2({ from: 220, to: xo2.x - 17, ...o2 }) }), n2.add(`guide`, { depth: 3, props: { h: 0 }, draw: Po2, markup: `<path class="f-ink s-ink" d="${V.plate({ x: 0, y: 0, z: 0, w: go2.side, d: go2.side }).d}"/><g class="s-dash"><path/><path/><path/><path/></g>` }), n2.add(`lifo`, { depth: 4, className: `tag`, markup: W({ lines: [S(`Stack`), `(LIFO)`], dx: -112, dy: -40, w: 76 }) });
    let s2 = n2.add(`ops`, { depth: 4, draw: Me2, props: { tx: 0, ty: 0 }, markup: No2(n2.iso) }), c2 = (e3) => {
      for (let t3 of s2.el.querySelectorAll(`.ops__row`)) t3.classList.toggle(`is-active`, t3.dataset.op === e3);
    };
    n2.add(`top`, { depth: 88, className: `tag tag--coral`, markup: W({ lines: [`top`], dx: -56, dy: -13.5, w: 38 }) }), n2.add(`say-top`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -52, dy: -56, w: 104 }), setText: G }), n2.add(`say-out`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -52, dy: 16, w: 104 }), setText: G });
    for (let [e3, a3] of Object.entries(t2)) r2.add(e3), n2.add(e3, { className: `block`, depth: 20, pivot: i, markup: Re({ ...po2, label: a3, text: a3.length <= 3 ? `t-value` : `t-word` }) });
    function l2(e3) {
      let { props: t3 } = n2.get(e3);
      return t3.o <= 1e-3 ? `nowhere` : t3.x < -40 ? `inbox` : t3.x > 220 ? `outbox` : `tower`;
    }
    function u2(e3) {
      let t3 = 0;
      return e3.flatMap((e4) => {
        let n3 = [{ x: 15, ease: `out`, dur: 170, delay: Math.max(0, e4 - t3) }, { x: 0, ease: `inOut`, dur: 340 }];
        return t3 = Math.max(e4, t3) + 510, n3;
      });
    }
    function d2({ stack: e3, inbox: t3 = null, out: i2 = [], peek: a3 = false, say: o3 = {}, cascade: s3 = false }, c3) {
      let d3 = (e4) => c3 ? e4 : 0, f2 = e3.length - 1, p2 = { x: bo2.x + Co2, y: bo2.y + Co2, z: So2, g: So2 }, m2 = {}, h2 = (e4, t4) => (m2[e4] ??= []).push(t4), g2 = [];
      n2.get(`top`).rides = n2.get(`say-top`).rides = a3 ? e3[f2] : null;
      let _2 = { platform: { x: 0, y: 0, z: fo2, g: fo2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, inbox: { x: bo2.x, y: bo2.y, z: fo2, g: fo2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: d3(180), land: 0.06 }, outbox: { x: xo2.x, y: xo2.y, z: fo2, g: fo2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: d3(300), land: 0.06 }, "feed-in": { x: 0, y: 0, z: 0, enter: { x: -20 }, ease: `out`, dur: 380, delay: d3(760) }, "feed-out": { x: 0, y: 0, z: 0, enter: { x: -20 }, ease: `out`, dur: 380, delay: d3(860) }, guide: { x: go2.at, y: go2.at, z: 0, h: vo2, from: { h: 0 }, ease: `out`, dur: 760, delay: d3(620) }, lifo: { x: go2.at, y: go2.at + go2.side, z: vo2, ...Ao2, delay: d3(1300) }, ops: { tx: 0, ty: 0, from: { tx: 30 }, ease: `out`, dur: 560, delay: d3(1450) } }, v2 = /* @__PURE__ */ new Set([...e3, ...i2, t3]), y2 = [...r2].filter((e4) => !v2.has(e4) && l2(e4) !== `nowhere`);
      y2.sort((e4, t4) => n2.get(t4).props.z - n2.get(e4).props.z).forEach((e4, t4) => {
        let r3 = n2.get(e4);
        _2[e4] = { o: 0, s: 0.5, z: r3.props.z + 26, ease: `in`, dur: 300, delay: t4 * 60, cls: r3.cls };
      });
      let b2 = d3(840) + (y2.length ? 360 + (y2.length - 1) * 60 : 0), x = (t4) => e3.includes(t4) ? `tower` : i2.includes(t4) ? `outbox` : `inbox`, S2 = [...e3, ...i2, t3].filter((e4) => e4 && l2(e4) !== `nowhere` && l2(e4) !== x(e4)), C2 = S2.length <= 1 && S2.every((e4) => l2(e4) === `tower` || x(e4) === `tower`), w2 = 0, T2 = (e4) => (w2 += 1, [{ o: 0, s: 0.5, ease: `in`, dur: 220 }, { ...e4, enter: { z: 150 }, ...Oo2, delay: 100 + w2 * 120 }]), E = () => 320 + w2 * 120 + Oo2.dur, D = [], O = [], k = false;
      e3.forEach((e4, t4) => {
        let r3 = a3 && t4 === f2, i3 = { x: ho2, y: ho2, z: t4 * mo2 + (r3 ? _o2 : 0), g: t4 * mo2, depth: 20 + t4, cls: jo2((t4 > 0 || r3) && `is-lifted`, t4 < f2 && `is-covered`, r3 && `is-active`) }, o4 = l2(e4);
        if (o4 === `tower`) {
          let t5 = Math.abs(n2.get(e4).props.z - i3.z) < 0.5;
          _2[e4] = { ...i3, ease: r3 ? `back` : `inOut`, dur: t5 ? 0 : 440, bob: r3 ? 3 : 0 };
        } else if (o4 === `nowhere` && s3) {
          let n3 = b2 + O.length * (ko2.appear + ko2.wait + ko2.clear), r4 = n3 + ko2.appear + ko2.wait;
          _2[e4] = [{ ...p2, depth: 60, ...Ao2, dur: ko2.appear, delay: n3 }, { ...i3, ...Do2, delay: ko2.wait }], D.push(r4), O.push({ slot: t4, time: r4 + Do2.dur });
        } else if (o4 === `nowhere`) {
          let n3 = b2 + O.length * 240;
          _2[e4] = { ...i3, enter: { z: 170 }, ...Oo2, delay: n3 }, O.push({ slot: t4, time: n3 + Oo2.dur });
        } else C2 ? (_2[e4] = { ...i3, ...Do2 }, o4 === `inbox` && D.push(0), O.push({ slot: t4, time: Do2.dur })) : (_2[e4] = T2(i3), O.push({ slot: t4, time: E() }));
      });
      for (let { slot: t4, time: n3 } of O) {
        e3.slice(0, t4).forEach((e4, r4) => {
          let i4 = t4 - r4 - 1;
          h2(e4, { type: `squash`, at: n3 + i4 * 45, amp: 0.055 * 0.7 ** i4 });
        });
        let r3 = e3[t4 - 1];
        if (!r3) continue;
        let i3 = [].concat(_2[r3]), { cls: a4 } = i3[i3.length - 1], o4 = i3.reduce((e4, t5) => e4 + (t5.delay ?? 0) + (t5.dur ?? 0), 0);
        i3[i3.length - 1] = { ...i3[i3.length - 1], cls: a4.replace(`is-covered`, ``).trim() }, _2[r3] = [...i3, { cls: a4, delay: Math.max(0, n3 - 130 - o4) }];
      }
      if (i2.forEach((e4, t4) => {
        let n3 = { x: xo2.x + Co2, y: xo2.y + Co2, z: So2 + t4 * mo2, g: So2 + t4 * mo2, depth: 50 + t4, cls: jo2(t4 > 0 && `is-lifted`, t4 < i2.length - 1 && `is-covered`) }, r3 = l2(e4);
        r3 === `outbox` ? _2[e4] = { ...n3, dur: 420, delay: t4 < i2.length - 1 ? Do2.dur - 150 : 0 } : r3 === `nowhere` ? _2[e4] = { ...n3, enter: { z: 150 }, ...Oo2, delay: b2 + t4 * 220 } : C2 ? (_2[e4] = { ...n3, ...Do2, arc: 56 }, k = true, i2.slice(0, t4).forEach((e5, n4) => h2(e5, { type: `squash`, at: Do2.dur + (t4 - n4 - 1) * 45, amp: 0.055 })), g2.push({ x: n3.x, y: n3.y, z: So2, w: po2.w, d: po2.d, depth: 1.5, at: Do2.dur - 40 })) : _2[e4] = T2(n3);
      }), k && e3.slice().reverse().forEach((e4, t4) => h2(e4, { type: `squash`, at: 130 + t4 * 45, amp: -0.035 })), t3) {
        let e4 = l2(t3);
        if (e4 === `nowhere`) {
          let e5 = c3 ? 1800 : D.includes(0) ? 380 : 0;
          _2[t3] = { ...p2, depth: 40, enter: { z: 140 }, ...Oo2, dur: 500, delay: e5 }, g2.push({ x: p2.x, y: p2.y, z: So2, w: po2.w, d: po2.d, depth: 1.5, at: e5 + 460 });
        } else _2[t3] = e4 === `inbox` ? { ...p2, depth: 40 } : C2 ? { ...p2, depth: 40, ...Do2 } : T2({ ...p2, depth: 40 });
      }
      if (D.length && (_2[`feed-in`] = u2(D)), k && (_2[`feed-out`] = u2([Do2.dur * 0.45])), e3.length) {
        let t4 = (e4) => ({ x: ho2, y: ho2 + po2.d, z: e4 * mo2 + po2.h / 2, o: 1, s: 1 }), r3 = n2.get(`top`).props.o > 1e-3;
        if (O.length) {
          let n3 = [], i3 = 0;
          r3 && !e3.some((e4) => l2(e4) === `tower`) && (n3.push({ o: 0, s: 0.3, ease: `in`, dur: 180 }), i3 = 180);
          for (let { slot: e4, time: r4 } of [...O].sort((e5, t5) => e5.time - t5.time)) {
            let o4 = Math.max(i3, r4 - 90);
            n3.push({ ...t4(e4), z: t4(e4).z + (a3 && e4 === f2 ? _o2 : 0), ...Ao2, dur: 360, delay: o4 - i3 }), i3 = o4 + 360;
          }
          _2.top = n3;
        } else {
          let e4 = { ...t4(f2), z: t4(f2).z + (a3 ? _o2 : 0) };
          _2.top = r3 ? { ...e4, ease: `inOut`, dur: 420, delay: k ? 120 : 0 } : { ...e4, ...Ao2 };
        }
      }
      let A2 = Math.max(e3.length, 1) * mo2 - (mo2 - po2.h) + (a3 ? _o2 : 0);
      if (o3.top && (_2[`say-top`] = { x: ho2 + po2.w / 2, y: ho2 + po2.d / 2, z: A2, text: o3.top, ...Ao2, delay: 260 }), o3.out) {
        let e4 = k ? Do2.dur - 60 : 0;
        _2[`say-out`] = { x: xo2.x + yo2.side, y: xo2.y + yo2.side / 2, z: -30, text: o3.out, ...Ao2, delay: e4 }, n2.get(`say-out`).props.o > 0.5 && h2(`say-out`, { type: `squash`, at: e4, amp: -0.16 });
      }
      for (let [e4, t4] of Object.entries(m2)) {
        let n3 = _2[e4];
        n3 && (Array.isArray(n3) ? n3[0] = { ...n3[0], fx: t4 } : _2[e4] = { ...n3, fx: t4 });
      }
      return { targets: _2, spots: g2 };
    }
    return { show(e3, { animate: t3 = true, intro: r3 = false } = {}) {
      let { targets: i2, spots: a3 } = d2(e3, r3);
      c2(e3.op ?? null), n2.set(i2, { animate: t3 }), t3 && a3.forEach(n2.spot);
    }, destroy: n2.destroy };
  }
  function Wo2(e2) {
    let { w: t2, d: n2 } = Uo2, r2 = V.plate({ x: 11, y: 11, z: e2, w: t2 - 22, d: n2 - 22, r: 10 }), i = V.plate({ x: 33, y: 33, z: e2, w: t2 - 66, d: n2 - 66, r: 8 }), a2 = `${r2.d}${i.d}`, o2 = n2 - 33;
    return `
    <clipPath id="queue-band"><path d="${a2}" clip-rule="evenodd"/></clipPath>
    <path class="f-blush-soft" d="${a2}" fill-rule="evenodd"/>
    <g clip-path="url(#queue-band)">${[{ x: 11, y: o2, w: 86, d: 22 }, { x: 101, y: o2, w: 104, d: 22, bold: true }, { x: 209, y: o2, w: 104, d: 22 }, { x: 317, y: o2, w: t2 - 328, d: 22, bold: true }, { x: 11, y: 11, w: 150, d: 22 }, { x: 165, y: 11, w: 120, d: 22 }, { x: 289, y: 11, w: t2 - 300, d: 22 }, { x: 11, y: 37, w: 22, d: n2 - 74 }, { x: t2 - 33, y: 37, w: 22, d: n2 - 74, bold: true }].map((t3) => He2({ ...t3, z: e2 })).join(``)}</g>`;
  }
  function us2(e2, t2) {
    let n2 = Ne(e2, { view: ns2, origin: rs2, floor: Go2, defs: H, label: `Isometric diagram of a queue: blocks join a line at the rear and leave from the front` }), r2 = Object.keys(t2), i = U(Ko2), a2 = (e3) => ze({ w: Zo2.side, d: Zo2.side, h: Zo2.h, r: Zo2.r, label: e3, text: `t-tray` }), o2 = { y: Uo2.d / 2, z: -19 };
    n2.add(`lane`, { depth: 0, pivot: U(Uo2), markup: ze({ ...Uo2, h: 30, label: S(`QUEUE`), top: Wo2(30) }) }), n2.add(`inbox`, { depth: 1, pivot: U({ w: Zo2.side, d: Zo2.side }), markup: a2(S(`INPUT`)) }), n2.add(`outbox`, { depth: 1, pivot: U({ w: Zo2.side, d: Zo2.side }), markup: a2(S(`OUTPUT`)) }), n2.add(`feed-in`, { depth: 2, markup: We2({ from: Qo2.x + Zo2.side, to: -5, ...o2 }) }), n2.add(`feed-out`, { depth: 2, markup: We2({ from: Uo2.w, to: $o2.x - 5, ...o2 }) });
    for (let e3 of r2) {
      let r3 = t2[e3];
      n2.add(e3, { className: `block`, depth: 20, pivot: i, markup: Re({ ...Ko2, label: r3, text: r3.length <= 2 ? `t-value t-value--m` : `t-word` }) });
    }
    n2.add(`front`, { depth: 88, className: `tag tag--coral`, markup: W({ lines: [`front`], dx: 12, dy: -50, w: 50 }) }), n2.add(`rear`, { depth: 87, className: `tag`, markup: W({ lines: [`rear`], dx: -58, dy: -50, w: 46 }) }), n2.add(`say-front`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -56, dy: -58, w: 112 }), setText: G }), n2.add(`say-out`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -64, dy: 16, w: 128 }), setText: G });
    let s2 = (e3) => n2.get(e3).props.o > 1e-3;
    function c2(e3) {
      if (!s2(e3)) return `nowhere`;
      let { x: t3 } = n2.get(e3).props;
      return t3 < -40 ? `inbox` : t3 > Uo2.w ? `outbox` : `lane`;
    }
    function l2(e3) {
      let t3 = 0;
      return e3.flatMap((e4) => {
        let n3 = [{ x: 12, ease: `out`, dur: 170, delay: Math.max(0, e4 - t3) }, { x: 0, ease: `inOut`, dur: 340 }];
        return t3 = Math.max(e4, t3) + 510, n3;
      });
    }
    function u2({ line: e3, inbox: t3 = null, out: i2 = null, peek: a3 = false, say: o3 = {}, cascade: s3 = false }, u3) {
      let d2 = (e4) => u3 ? e4 : 0, f2 = (e4) => ({ x: Jo2 - e4 * qo2, y: Yo2, z: 0, g: 0, depth: 20 + (Jo2 - e4 * qo2) / 10 }), p2 = { x: Qo2.x + ts2, y: Qo2.y + ts2, z: es2, g: es2, depth: 15 }, m2 = { x: $o2.x + ts2, y: $o2.y + ts2, z: es2, g: es2, depth: 70 }, h2 = (e4, t4 = 0) => ({ x: e4.x + Ko2.w / 2, y: e4.y + Ko2.d / 2, z: e4.z + Ko2.h + t4 }), g2 = [];
      n2.get(`say-front`).rides = a3 ? e3[0] : null;
      let _2 = { lane: { x: 0, y: 0, z: Go2, g: Go2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, inbox: { x: Qo2.x, y: Qo2.y, z: Go2, g: Go2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: d2(180), land: 0.06 }, outbox: { x: $o2.x, y: $o2.y, z: Go2, g: Go2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: d2(300), land: 0.06 }, "feed-in": { x: 0, y: 0, z: 0, enter: { x: -16 }, ease: `out`, dur: 380, delay: d2(760) }, "feed-out": { x: 0, y: 0, z: 0, enter: { x: -16 }, ease: `out`, dur: 380, delay: d2(860) } }, v2 = Object.fromEntries(r2.map((e4) => [e4, c2(e4)])), y2 = (e4) => n2.get(e4).props.x, b2 = /* @__PURE__ */ new Set([...e3, t3, i2]), x = r2.filter((e4) => !b2.has(e4) && v2[e4] !== `nowhere`);
      x.forEach((e4, t4) => {
        let r3 = n2.get(e4);
        _2[e4] = { o: 0, s: 0.5, z: r3.props.z + 26, ease: `in`, dur: 300, delay: t4 * 60, cls: r3.cls };
      });
      let S2 = d2(820) + (x.length ? 360 + (x.length - 1) * 60 : 0), C2 = e3.filter((e4) => v2[e4] === `lane`), w2 = r2.filter((e4) => v2[e4] === `lane`), T2 = w2.length ? w2.reduce((e4, t4) => y2(e4) > y2(t4) ? e4 : t4) : null, E = C2.every((t4) => y2(t4) <= f2(e3.indexOf(t4)).x + 1) && C2.every((e4, t4) => t4 === 0 || y2(C2[t4 - 1]) > y2(e4)) && e3.every((e4) => v2[e4] !== `outbox`) && (i2 === null || v2[i2] !== `lane` || i2 === T2) && (t3 === null || v2[t3] === `nowhere` || v2[t3] === `inbox`), D = 0, O = (e4) => (D += 1, [{ o: 0, s: 0.5, ease: `in`, dur: 220 }, { ...e4, enter: { z: 140 }, ...as2, delay: 100 + D * 110 }]), k = E && i2 !== null && v2[i2] === `lane`, A2 = [], j2 = 0, ee2 = 0, M3 = 0, N3 = [], P3 = (e4, t4) => {
        N3[e4] = t4, M3 = Math.max(M3, t4);
      };
      if (e3.forEach((e4, t4) => {
        let n3 = a3 && t4 === 0, r3 = { ...f2(t4), z: n3 ? Xo2 : 0, cls: ls2(n3 && `is-lifted is-active`), bob: n3 ? 3 : 0 };
        if (v2[e4] === `lane` && Math.abs(y2(e4) - r3.x) < 1) _2[e4] = { ...r3, ease: n3 ? `back` : `inOut`, dur: 440 }, P3(t4, 0);
        else if (v2[e4] === `lane` && E) {
          let n4 = (k ? ss2.after : 0) + j2 * ss2.gap;
          _2[e4] = { ...r3, ease: ss2.ease, dur: ss2.dur, delay: n4 }, P3(t4, n4 + ss2.dur), j2 += 1;
        } else if (v2[e4] === `inbox` && E) _2[e4] = { ...r3, ...is2 }, A2.push(0), g2.push({ ...f2(t4), w: Ko2.w, d: Ko2.d, depth: 1.5, at: is2.dur - 40 }), P3(t4, is2.dur);
        else if (v2[e4] === `nowhere` && s3) {
          let n4 = S2 + ee2 * (cs2.appear + cs2.wait + cs2.clear), i3 = n4 + cs2.appear + cs2.wait;
          _2[e4] = [{ ...p2, ...os2, dur: cs2.appear, delay: n4 }, { ...r3, ...is2, delay: cs2.wait }], A2.push(i3), P3(t4, i3 + is2.dur), ee2 += 1;
        } else if (v2[e4] === `nowhere`) {
          let n4 = S2 + t4 * 170;
          _2[e4] = { ...r3, enter: { z: 150 }, ...as2, delay: n4 }, P3(t4, n4 + as2.dur);
        } else _2[e4] = O(r3), P3(t4, 320 + D * 110 + as2.dur);
      }), i2 && (v2[i2] === `outbox` ? _2[i2] = m2 : k ? (_2[i2] = { ...m2, ...is2 }, g2.push({ x: m2.x, y: m2.y, z: es2, w: Ko2.w, d: Ko2.d, depth: 1.5, at: is2.dur - 40 }), _2[`feed-out`] = l2([is2.dur * 0.45])) : _2[i2] = v2[i2] === `nowhere` ? { ...m2, enter: { z: 140 }, ...as2, delay: S2 } : O(m2)), t3) {
        if (v2[t3] === `inbox`) _2[t3] = p2;
        else if (v2[t3] === `nowhere`) {
          let n3 = u3 ? S2 + e3.length * 170 + 420 : 0;
          _2[t3] = { ...p2, enter: { z: 140 }, ...as2, delay: n3 }, g2.push({ x: p2.x, y: p2.y, z: es2, w: Ko2.w, d: Ko2.d, depth: 1.5, at: n3 + as2.dur - 40 });
        } else _2[t3] = O(p2);
      }
      A2.length && (_2[`feed-in`] = l2(A2));
      let F3 = (t4, r3, i3 = 0) => {
        let a4 = h2(f2(r3), i3), o4 = n2.get(t4).props.o > 1e-3;
        if (v2[e3[r3]] === `lane`) return o4 ? { ...a4, ease: `inOut`, dur: 420, delay: Math.max(0, N3[r3] - 420) } : { ...a4, ...os2, delay: N3[r3] };
        if (t4 === `rear` && o4 && v2[e3[r3]] === `inbox` && E) return { ...a4, ease: `inOut`, dur: 420, delay: N3[r3] - 420 };
        let s4 = { ...a4, ...os2, delay: N3[r3] - 60 };
        return o4 ? [{ o: 0, s: 0.3, ease: `in`, dur: 140 }, { ...s4, delay: Math.max(0, s4.delay - 140) }] : s4;
      };
      return e3.length && (a3 || (_2.front = F3(`front`, 0)), _2.rear = F3(`rear`, e3.length - 1, a3 && e3.length === 1 ? Xo2 : 0)), o3.front && (_2[`say-front`] = { ...h2(f2(0), Xo2), text: o3.front, ...os2, delay: 260 }), o3.out && (_2[`say-out`] = { x: $o2.x + Zo2.side, y: $o2.y + Zo2.side / 2, z: -20, text: o3.out, ...os2, delay: k ? is2.dur - 60 : 0 }), { targets: _2, spots: g2 };
    }
    return { show(e3, { animate: t3 = true, intro: r3 = false } = {}) {
      let { targets: i2, spots: a3 } = u2(e3, r3);
      n2.set(i2, { animate: t3 }), t3 && a3.forEach(n2.spot);
    }, destroy: n2.destroy };
  }
  function ds2(e2) {
    let t2 = document.createElement(`section`);
    t2.className = `card order-card`, t2.innerHTML = `
    <h2 class="card__title">${S(`In and out`)}</h2>
    <dl>
      <div><dt>${S(`Joined`)}</dt><dd data-row="joined"></dd></div>
      <div><dt>${S(`Left`)}</dt><dd data-row="left"></dd></div>
    </dl>
    <p class="order-card__note"></p>`;
    let n2 = { joined: t2.querySelector(`[data-row="joined"]`), left: t2.querySelector(`[data-row="left"]`) }, r2 = t2.querySelector(`.order-card__note`), i = { joined: [], left: [] };
    function a2(t3) {
      let { joined: a3, left: o2 } = e2.lesson.steps[t3].order;
      for (let [e3, t4] of Object.entries({ joined: a3, left: o2 })) {
        let r3 = t4.slice(0, i[e3].length).join() === i[e3].join() ? i[e3].length : 0;
        n2[e3].innerHTML = t4.length ? t4.map((e4, t5) => `<span class="chip${t5 >= r3 ? ` is-new` : ``}">${e4}</span>`).join(``) : `<span class="order-card__none">${S(`nobody yet`)}</span>`;
      }
      r2.textContent = o2.length > 1 ? S(`They leave in the order they joined.`) : o2.length ? S(`The first to join is the first to leave.`) : S(`Nothing has left yet.`), i = { joined: a3, left: o2 };
    }
    return { el: t2, update: a2 };
  }
  function Ps2({ from: e2, to: t2, y: n2, z: r2 }) {
    let i = [V.cx, V.sy], a2 = [-V.sy, V.cx], o2 = (e3, t3) => {
      let o3 = V.project(e3, n2, r2), s3 = [o3[0] - t3 * i[0] * 17, o3[1] - t3 * i[1] * 17];
      return { neck: s3, d: z([o3, [s3[0] + a2[0] * 10, s3[1] + a2[1] * 10], [s3[0] - a2[0] * 10, s3[1] - a2[1] * 10]]) };
    }, s2 = o2(e2, -1), c2 = o2(t2, 1);
    return `
    <g class="feed">
      <path class="s-arrow" d="${z([s2.neck, c2.neck], false)}"/>
      <path class="f-ink s-ink" d="${s2.d}"/>
      <path class="f-ink s-ink" d="${c2.d}"/>
    </g>`;
  }
  function Fs2(e2, t2) {
    let n2 = Ne(e2, { view: Os2, origin: ks2, floor: ys2, defs: H, label: `Isometric diagram of a deque: a line of blocks with a tray at each end, where blocks can join or leave` }), r2 = Object.keys(t2), i = U(bs2), a2 = (e3) => ze({ w: ws2.side, d: ws2.side, h: ws2.h, r: ws2.r, label: e3, text: `t-tray` }), o2 = { y: Uo2.d / 2, z: -19 };
    n2.add(`lane`, { depth: 0, pivot: U(Uo2), markup: ze({ ...Uo2, h: 30, label: S(`DEQUE`), top: Wo2(30) }) }), n2.add(`tray-back`, { depth: 1, pivot: U({ w: ws2.side, d: ws2.side }), markup: a2(S(`BACK`)) }), n2.add(`tray-front`, { depth: 1, pivot: U({ w: ws2.side, d: ws2.side }), markup: a2(S(`FRONT`)) }), n2.add(`feed-back`, { depth: 2, markup: Ps2({ from: Ts2.back.x + ws2.side + 3, to: -3, ...o2 }) }), n2.add(`feed-front`, { depth: 2, markup: Ps2({ from: Uo2.w + 3, to: Ts2.front.x - 3, ...o2 }) });
    for (let e3 of r2) n2.add(e3, { className: `block`, depth: 20, pivot: i, markup: Re({ ...bs2, label: t2[e3], text: `t-value t-value--m` }) });
    n2.add(`mark-front`, { depth: 88, className: `tag tag--coral`, markup: W({ lines: [`front`], dx: 12, dy: -50, w: 50 }) }), n2.add(`mark-back`, { depth: 87, className: `tag tag--coral`, markup: W({ lines: [`back`], dx: -58, dy: -50, w: 46 }) }), n2.add(`say-back`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -64, dy: 16, w: 128 }), setText: G }), n2.add(`say-front`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -90, dy: 16, w: 128 }), setText: G }), n2.add(`say-over`, { depth: 91, className: `tag tag--coral`, markup: W({ lines: [``], dx: -60, dy: -134, w: 120, lead: false }), setText: G });
    let s2 = (e3) => n2.get(e3).props.o > 1e-3, c2 = (e3) => ({ x: Ss2 + e3 * xs2, y: Cs2, z: 0, g: 0, depth: 20 + e3 }), l2 = (e3) => ({ x: Ts2[e3].x + Ds2, y: Ts2[e3].y + Ds2, z: Es2, g: Es2, depth: e3 === `back` ? 15 : 70 }), u2 = (e3) => ({ x: e3.x + bs2.w / 2, y: e3.y + bs2.d / 2, z: e3.z + bs2.h }), d2 = /* @__PURE__ */ new Map(), f2 = { back: null, front: null };
    function p2({ line: e3, start: t3 = 0, back: i2 = null, front: a3 = null, say: o3 = {} }, p3) {
      let m2 = (e4) => p3 ? e4 : 0, h2 = [], g2 = { lane: { x: 0, y: 0, z: ys2, g: ys2, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, "tray-back": { x: Ts2.back.x, y: Ts2.back.y, z: ys2, g: ys2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: m2(180), land: 0.06 }, "tray-front": { x: Ts2.front.x, y: Ts2.front.y, z: ys2, g: ys2, enter: { z: 130 }, ease: `drop`, dur: 540, delay: m2(300), land: 0.06 }, "feed-back": { x: 0, y: 0, z: 0, enter: { x: 14 }, ease: `out`, dur: 380, delay: m2(760) }, "feed-front": { x: 0, y: 0, z: 0, enter: { x: -14 }, ease: `out`, dur: 380, delay: m2(860) } }, _2 = (e4) => s2(e4) ? d2.get(e4) : void 0, v2 = e3.length - 1, y2 = /* @__PURE__ */ new Map();
      e3.forEach((e4, n3) => y2.set(e4, { home: `slot:${t3 + n3}`, place: c2(t3 + n3), end: n3 === v2 ? `front` : n3 === 0 ? `back` : null })), i2 && y2.set(i2, { home: `back`, place: l2(`back`), end: `back` }), a3 && y2.set(a3, { home: `front`, place: l2(`front`), end: `front` });
      let b2 = r2.map((e4) => {
        let t4 = y2.get(e4), n3 = _2(e4), r3 = `deal`;
        if (!t4) r3 = n3 === void 0 ? `none` : `gone`;
        else if (n3 === t4.home) r3 = `stay`;
        else if (n3 === void 0) {
          let e5 = t4.end === `back` ? !i2 : !a3;
          r3 = t4.home.startsWith(`slot`) && t4.end && e5 && !p3 ? `push` : `new`;
        } else t4.home.startsWith(`slot`) && n3 === t4.end ? r3 = `in` : (n3.startsWith(`slot`) && t4.home === `back` && f2.back === e4 || n3.startsWith(`slot`) && t4.home === `front` && f2.front === e4) && (r3 = `out`);
        return { id: e4, to: t4, kind: r3 };
      }), x = b2.some(({ kind: e4 }) => e4 === `deal`) || b2.filter(({ kind: e4 }) => e4 === `push`).length > 2, S2 = b2.filter(({ kind: e4 }) => e4 === `gone`);
      S2.forEach(({ id: e4 }, t4) => {
        let r3 = n2.get(e4);
        g2[e4] = { o: 0, s: 0.5, z: r3.props.z + 26, ease: `in`, dur: 300, delay: t4 * 60, cls: r3.cls };
      });
      let C2 = m2(820) + (S2.length ? 340 : 0), w2 = /* @__PURE__ */ new Map(), T2 = 0;
      for (let { id: e4, to: t4, kind: r3 } of b2) {
        if (r3 === `none` || r3 === `gone`) continue;
        let i3 = { ...t4.place, cls: `` };
        if (r3 === `stay`) g2[e4] = { ...i3, dur: 300 }, w2.set(e4, 0);
        else if (r3 === `in` && !x) g2[e4] = { ...i3, ...As2, delay: C2 }, w2.set(e4, C2 + As2.dur);
        else if (r3 === `push` && !x) g2[e4] = [{ ...l2(t4.end), ...Ms2, dur: Ns2.appear, delay: C2 }, { ...i3, ...As2, delay: Ns2.wait }], w2.set(e4, C2 + Ns2.appear + Ns2.wait + As2.dur);
        else if (r3 === `out` && !x) g2[e4] = { ...i3, ...As2, delay: C2 }, w2.set(e4, C2 + As2.dur);
        else {
          let t5 = C2 + 60 + T2++ * (p3 ? 150 : 90), a4 = { ...i3, enter: { z: 150 }, ...js2, delay: t5 };
          g2[e4] = r3 === `new` || r3 === `push` ? a4 : [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: n2.get(e4).cls }, { ...a4, delay: Math.max(0, t5 - 220) }], w2.set(e4, t5 + js2.dur);
        }
        r3 !== `stay` && h2.push({ x: t4.place.x, y: t4.place.y, z: t4.place.z, w: bs2.w, d: bs2.d, depth: 1.5, at: w2.get(e4) - 40 });
      }
      let E = Math.max(0, ...w2.values()), D = (e4, t4) => {
        let n3 = `mark-${e4}`, r3 = u2(y2.get(t4).place), i3 = w2.get(t4) ?? 0, a4 = { ...r3, ...Ms2, delay: Math.max(0, i3 - 60) };
        return s2(n3) ? !x && y2.has(f2[e4]) ? { ...r3, ease: `inOut`, dur: 420, delay: Math.max(0, i3 - 420) } : [{ o: 0, s: 0.3, ease: `in`, dur: 150 }, { ...a4, delay: Math.max(0, a4.delay - 150) }] : a4;
      };
      e3.length && (g2[`mark-front`] = D(`front`, e3[v2]), e3.length > 1 && (g2[`mark-back`] = D(`back`, e3[0])));
      let O = (e4) => e4 === `back` ? { x: Ts2.back.x + ws2.side / 2, y: Ts2.back.y + ws2.side, z: ys2 } : { x: Ts2.front.x + ws2.side, y: Ts2.front.y + ws2.side / 2, z: -20 };
      for (let e4 of [`back`, `front`]) {
        if (!o3[e4]) continue;
        let t4 = `say-${e4}`, n3 = { ...O(e4), text: o3[e4], ...Ms2, delay: Math.max(120, E - 120) };
        g2[t4] = s2(t4) ? [{ o: 0, s: 0.3, ease: `in`, dur: 150 }, { ...n3, delay: Math.max(0, n3.delay - 150) }] : n3;
      }
      if (o3.over) {
        let e4 = { x: Uo2.w / 2, y: Uo2.d / 2, z: 0, text: o3.over, ...Ms2, delay: E + 60 };
        g2[`say-over`] = s2(`say-over`) ? [{ o: 0, s: 0.3, ease: `in`, dur: 150 }, { ...e4, delay: Math.max(0, e4.delay - 150) }] : e4;
      }
      return d2 = new Map([...y2].map(([e4, { home: t4 }]) => [e4, t4])), f2 = { back: e3[0] ?? null, front: e3[v2] ?? null }, { targets: g2, spots: h2 };
    }
    return { show(e3, { animate: t3 = true, intro: r3 = false } = {}) {
      let { targets: i2, spots: a3 } = p2(e3, r3);
      n2.set(i2, { animate: t3 }), t3 && a3.forEach(n2.spot);
    }, destroy: n2.destroy };
  }
  function ic(e2, t2) {
    let n2 = Ne(e2, { view: Qs, origin: $s, floor: Hs, defs: H, room: { above: 110 }, label: `Isometric diagram of a monotonic stack: blocks sized by their value arrive on an input tray, wait in a tower that narrows towards the top, and leave by an output tray` }), r2 = Object.keys(t2), i = (e3) => qs(t2[e3]), a2 = (e3) => ze({ w: Js.side, d: Js.side, h: Js.h, r: Js.r, label: e3, text: `t-tray` }), o2 = { y: 110, z: -27 };
    n2.add(`platform`, { depth: 0, pivot: U({ w: 220, d: 220 }), markup: ze({ w: 220, d: 220, h: 40, r: 16, label: S(`WAITING STACK`), top: Yt2(40) }) }), n2.add(`inbox`, { depth: 1, pivot: U({ w: Js.side, d: Js.side }), markup: a2(S(`INPUT`)) }), n2.add(`outbox`, { depth: 1, pivot: U({ w: Js.side, d: Js.side }), markup: a2(S(`ANSWERED`)) }), n2.add(`feed-in`, { depth: 2, markup: We2({ from: Ys.x + Js.side, to: -33, ...o2 }) }), n2.add(`feed-out`, { depth: 2, markup: We2({ from: 220, to: Xs.x - 17, ...o2 }) }), n2.add(`pad`, { depth: 3, markup: `<path class="f-ink s-ink" d="${V.plate({ x: 0, y: 0, z: 0, w: Ks.side, d: Ks.side }).d}"/>` });
    for (let e3 of r2) {
      let r3 = i(e3);
      n2.add(e3, { className: `block`, depth: 30, pivot: U({ w: r3, d: r3 }), markup: Re({ w: r3, d: r3, h: Us, label: t2[e3], text: `t-value t-value--m` }) });
    }
    n2.add(`top`, { depth: 88, className: `tag`, markup: W({ lines: [`top`], dx: -64, dy: -44, w: 42 }) }), n2.add(`verdict`, { depth: 90, className: `tag tag--coral`, markup: W({ lines: [``], dx: -40, dy: -62, w: 80 }), setText: G }), n2.add(`say-out`, { depth: 90, className: `tag`, markup: W({ lines: [``], dx: -82, dy: 16, w: 164 }), setText: G });
    let s2 = (e3) => n2.get(e3).props.o > 1e-3, c2 = (e3, t3) => ({ x: Gs - i(e3) / 2, y: Gs - i(e3) / 2, z: t3 * Ws, g: t3 ? (t3 - 1) * Ws + Us : 0, depth: 30 + t3 }), l2 = (e3, t3, n3) => ({ x: t3.x + (Js.side - i(e3)) / 2, y: t3.y + (Js.side - i(e3)) / 2, z: Zs, g: Zs, depth: n3 }), u2 = (e3) => l2(e3, Ys, 15), d2 = (e3) => l2(e3, Xs, 70), f2 = (e3, t3) => ({ x: Gs - i(e3) / 2 + 8, y: Gs + i(e3) / 2 - 8, z: t3 * Ws + Us }), p2 = { x: Ys.x + Js.side / 2, y: Ys.y + Js.side / 2, z: Zs + Us }, m2 = { x: Xs.x + Js.side / 2, y: Xs.y + Js.side, z: Hs }, h2 = { stack: [], inbox: null, out: null };
    function g2({ stack: e3, inbox: i2 = null, out: a3 = null, answer: o3 = `` }, l3) {
      let g3 = (e4) => l3 ? e4 : 0, _2 = { platform: { x: 0, y: 0, z: Hs, g: Hs, enter: { z: 150 }, ease: `drop`, dur: 600, land: 0.04 }, inbox: { x: Ys.x, y: Ys.y, z: Hs, g: Hs, enter: { z: 130 }, ease: `drop`, dur: 540, delay: g3(180), land: 0.06 }, outbox: { x: Xs.x, y: Xs.y, z: Hs, g: Hs, enter: { z: 130 }, ease: `drop`, dur: 540, delay: g3(300), land: 0.06 }, "feed-in": { x: 0, y: 0, z: 0, enter: { x: -16 }, ease: `out`, dur: 380, delay: g3(760) }, "feed-out": { x: 0, y: 0, z: 0, enter: { x: -16 }, ease: `out`, dur: 380, delay: g3(860) }, pad: { x: Ks.at, y: Ks.at, z: 0, delay: g3(500) } }, v2 = (e4) => `next greater of ${t2[e4]}: ${o3}`, y2 = h2.stack.every(s2), b2 = h2.inbox && s2(h2.inbox) && e3[e3.length - 1] === h2.inbox ? h2.inbox : null, x = b2 ? e3.slice(0, -1) : e3, S2 = h2.stack.slice(x.length).reverse();
      if (!(!l3 && y2 && x.every((e4, t3) => h2.stack[t3] === e4) && (S2.length ? a3 === S2[S2.length - 1] : a3 === null) && (b2 !== null || e3.length === x.length) && (i2 === null || !s2(i2) || i2 === h2.inbox && !b2) && (S2.length > 0 || b2 !== null))) {
        let t3 = /* @__PURE__ */ new Map();
        e3.forEach((e4, n3) => t3.set(e4, c2(e4, n3))), i2 && t3.set(i2, u2(i2)), a3 && t3.set(a3, d2(a3));
        let o4 = 0;
        for (let e4 of r2) {
          let r3 = t3.get(e4), i3 = n2.get(e4);
          if (!r3) {
            s2(e4) && (_2[e4] = { o: 0, s: 0.5, z: i3.props.z + 26, ease: `in`, dur: 280, cls: i3.cls });
            continue;
          }
          if (s2(e4) && Math.abs(i3.props.x - r3.x) < 1 && Math.abs(i3.props.z - r3.z) < 1) {
            _2[e4] = { ...r3, dur: 300 };
            continue;
          }
          let a4 = { ...r3, enter: { z: 150 }, ...tc, delay: g3(820) + 340 + o4++ * 150 };
          _2[e4] = s2(e4) ? [{ o: 0, s: 0.5, ease: `in`, dur: 220, cls: i3.cls }, { ...a4, delay: Math.max(0, a4.delay - 220) }] : a4;
        }
        let l4 = g3(820) + 340 + o4 * 150 + tc.dur;
        return e3.length && (_2.top = { ...f2(e3[e3.length - 1], e3.length - 1), ...nc, delay: l4 - 200 }), a3 && (_2[`say-out`] = { ...m2, text: v2(a3), ...nc, delay: l4 - 100 }), h2 = { stack: e3, inbox: i2, out: a3 }, _2;
      }
      let C2 = b2 ? t2[b2] : null, w2 = [], T2 = [], E = [];
      if (h2.out && s2(h2.out) && h2.out !== a3) {
        let e4 = n2.get(h2.out);
        _2[h2.out] = { o: 0, s: 0.5, z: e4.props.z + 26, ease: `in`, dur: 260, cls: e4.cls };
      }
      let D = 0;
      S2.forEach((e4, n3) => {
        let r3 = 200 + n3 * rc, i3 = r3 + (b2 ? 340 : 0);
        b2 && w2.push({ at: r3, text: `${C2} > ${t2[e4]}` });
        let o4 = { ...d2(e4), ...ec, delay: i3 };
        _2[e4] = e4 === a3 ? o4 : [o4, { o: 0, s: 0.5, ease: `in`, dur: 220, delay: rc - ec.dur + 150 }], E.push({ at: i3 + ec.dur - 80, text: v2(e4) });
        let s3 = h2.stack.length - 2 - n3;
        T2.push(s3 >= 0 ? { at: i3 + 120, ...f2(h2.stack[s3], s3), ease: `inOut`, dur: 360 } : { at: i3 + 120, o: 0, s: 0.3, ease: `in`, dur: 160 }), D = i3 + ec.dur;
      });
      for (let e4 of x) _2[e4] = { ...c2(e4, x.indexOf(e4)), dur: 300 };
      let O = D;
      if (b2) {
        let n3 = e3.length - 1, r3 = x[x.length - 1], i3 = S2.length ? D + 160 : 260;
        if (r3) {
          let e4 = S2.length ? D - 240 : 160;
          w2.push({ at: e4, text: `${C2} < ${t2[r3]}` }), i3 = e4 + 640;
        }
        if (_2[b2] = { ...c2(b2, n3), ...ec, delay: i3 }, O = i3 + ec.dur, T2.push({ at: O - 300, ...f2(b2, n3), ...r3 ? { ease: `inOut`, dur: 360 } : nc }), w2.length) {
          let e4 = [];
          w2.forEach((t3, n4) => {
            n4 && e4.push({ at: t3.at - 130, o: 0, s: 0.3, ease: `in`, dur: 130 }), e4.push({ at: t3.at, ...p2, text: t3.text, ...nc });
          }), e4.push({ at: i3 - 60, o: 0, s: 0.3, ease: `in`, dur: 160 }), _2.verdict = je(e4);
        }
      }
      if (T2.length ? _2.top = je(T2) : e3.length && (_2.top = { ...f2(e3[e3.length - 1], e3.length - 1), dur: 0 }), E.length) {
        let e4 = [];
        E.forEach((t3, n3) => {
          (n3 || s2(`say-out`)) && e4.push({ at: Math.max(0, t3.at - 130), o: 0, s: 0.3, ease: `in`, dur: 130 }), e4.push({ at: t3.at, ...m2, text: t3.text, ...nc });
        }), _2[`say-out`] = je(e4);
      }
      return i2 && (_2[i2] = s2(i2) ? { ...u2(i2), dur: 300 } : { ...u2(i2), enter: { z: 140 }, ...tc, delay: O + 160 }), h2 = { stack: e3, inbox: i2, out: a3 }, _2;
    }
    return { show: (e3, { animate: t3 = true, intro: r3 = false } = {}) => n2.set(g2(e3, r3), { animate: t3 }), destroy: n2.destroy };
  }
  function Sc(e2) {
    return xc[e2] ??= vc[e2].load().then((e3) => {
      for (let t2 of e3) bc[t2.id] = t2;
    }, (t2) => {
      throw xc[e2] = void 0, t2;
    }), xc[e2];
  }
  async function Tc(e2) {
    if (await wc(yc[e2]), !bc[e2]) throw Error(`Lesson "${e2}" is missing from its batch`);
    return C(bc[e2]);
  }
  function Ec() {
    return Promise.all(vc.map((e2, t2) => wc(t2))).then(() => Object.fromEntries(Object.values(bc).map((e2) => [e2.id, C(e2)])));
  }
  function jc(e2) {
    if (Oc.has(e2)) return false;
    Oc.add(e2);
    try {
      localStorage.setItem(Dc, JSON.stringify([...Oc]));
    } catch {
    }
    return true;
  }
  function Ic(e2, t2) {
    Pc = [{ id: e2, step: t2 }, ...Pc.filter((t3) => t3.id !== e2)].slice(0, Nc);
    try {
      localStorage.setItem(Mc, JSON.stringify(Pc));
    } catch {
    }
  }
  function el(e2) {
    let t2 = e2.querySelector(`.sidebar`), n2 = Zc === null;
    Zc = e2;
    function r2(n3, { focus: r3 = false } = {}) {
      let i = Qc();
      e2.classList.toggle(`is-menu-open`, n3), document.documentElement.classList.toggle(`is-locked`, n3);
      for (let t3 of e2.querySelectorAll(`[data-menu]`)) t3.setAttribute(`aria-expanded`, String(n3));
      if (t2.inert = Xc.matches && !n3, r3) {
        if (n3) {
          let e3 = t2.querySelector(`.tree__lesson.is-active`) ?? t2.querySelector(`.tree__row`);
          e3?.scrollIntoView({ block: `center` }), e3?.focus({ preventScroll: true });
        } else i && e2.querySelector(`[data-menu]`)?.focus();
      }
    }
    e2.addEventListener(`click`, (e3) => {
      e3.target.closest(`[data-menu]`) ? r2(!Qc(), { focus: true }) : e3.target.closest(`[data-menu-close], a.tree__lesson`) && r2(false);
    }), $c = r2, r2(false), n2 && (document.addEventListener(`keydown`, (e3) => {
      e3.key === `Escape` && Qc() && $c(false, { focus: true });
    }), window.addEventListener(`hashchange`, () => $c(false)), Xc.addEventListener(`change`, () => $c(false)));
  }
  function ol({ count: e2, current: t2, done: n2 = [] }) {
    let r2 = ce2({ angle: 25 }), i = 76 * r2.cx + il * 2, a2 = 76 * r2.sy + nl + il * 2, o2 = ce2({ angle: 25, origin: [il, il + tl * r2.sy + nl] }), s2 = tl / e2, c2 = nl / e2, l2 = ``, u2 = ``;
    for (let r3 = e2 - 1; r3 >= 0; --r3) {
      let e3 = r3 === t2 ? `is-current` : n2[r3] ? `is-done` : ``, i2 = o2.prism({ x: 0, y: -(r3 + 1) * s2, z: 0, w: rl, d: s2, h: (r3 + 1) * c2 });
      if (l2 += `
      <g class="stairs__step ${e3}">
        <path class="stairs__riser" d="${i2.left.d}"/>
        <path class="f-blush" d="${i2.right.d}"/>
        <path d="${i2.right.d}" fill="url(#stairs-hatch)"/>
        <path class="stairs__tread" d="${i2.top.d}"/>
        <path class="s-ink" d="${i2.top.d}"/>
        <path class="s-ink" d="${i2.base}"/>
        <path class="s-ink" d="${i2.edges.left}"/>
        <path class="s-ink" d="${i2.edges.front}"/>
        <path class="s-ink" d="${i2.edges.right}"/>
      </g>`, r3 === t2) {
        let [e4, t3] = i2.center.top;
        u2 = `<circle class="stairs__marker" cx="${al(e4)}" cy="${al(t3 - 3.4)}" r="3"/>`;
      }
    }
    return `
  <svg class="stairs" viewBox="0 0 ${al(i)} ${al(a2)}" width="${al(i)}" height="${al(a2)}" aria-hidden="true">
    <defs>
      <pattern id="stairs-hatch" width="3.200" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <rect class="p-coral" width="1.800" height="6"/>
      </pattern>
    </defs>
    ${l2}
    ${u2}
  </svg>`;
  }
  function cl(e2) {
    let { chapter: n2, lesson: r2 } = a(e2), { title: i, lessons: o2 } = t.chapters[n2];
    return `
  <nav class="trail" aria-label="${S(`Where you are`)}">
    <ol class="trail__text">
      <li class="trail__chapter"><span class="trail__num">${sl(n2 + 1)}</span>${S(i)}</li>
      <li class="trail__lesson eyebrow" aria-current="page">${S(`Lesson {n} of {total}`, { n: r2 + 1, total: o2.length })}</li>
    </ol>
    ${ol({ count: o2.length, current: r2, done: o2.map((e3) => kc(e3.id)) })}
  </nav>`;
  }
  function ll(e2) {
    return `
    <h1>${e2.title}</h1>
    ${cl(e2.id)}`;
  }
  function fl(e2) {
    let t2 = e2.map((e3, t3) => `
      <li class="steps__item">
        <button type="button" data-step="${t3}">
          <span class="steps__num">${t3 + 1}</span>
          <span class="steps__label" data-label="${ul(e3.label)}">${e3.label}</span>
        </button>
      </li>`).join(``);
    return `
    <header class="steps__head">
      <h2 class="eyebrow">${S(`In this lesson`)}</h2>
      <span class="steps__keys" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd> ${S(`to step`)}</span>
      <span data-count></span>
    </header>
    <div class="steps__track">
      <button class="steps__arrow" type="button" data-scroll="-1" aria-label="${S(`Show earlier steps`)}" hidden>${K2(`chevronLeft`)}</button>
      <ol class="steps__rail">${t2}</ol>
      <button class="steps__arrow" type="button" data-scroll="1" aria-label="${S(`Show later steps`)}" hidden>${K2(`chevronRight`)}</button>
    </div>`;
  }
  function pl(e2, t2, { instant: n2 = false } = {}) {
    let r2 = e2.querySelectorAll(`.steps__item`);
    r2.forEach((e3, n3) => {
      e3.classList.toggle(`is-done`, n3 < t2), e3.classList.toggle(`is-active`, n3 === t2), n3 === t2 ? e3.setAttribute(`aria-current`, `step`) : e3.removeAttribute(`aria-current`);
    }), e2.querySelector(`[data-count]`).textContent = S(`Step {n} of {total}`, { n: t2 + 1, total: r2.length }), hl(e2), ml(e2, t2, n2);
  }
  function ml(e2, t2, n2) {
    let r2 = e2.querySelector(`.steps__rail`), i = r2.clientWidth, a2 = r2.scrollWidth - i;
    if (a2 <= 1) return;
    let o2 = r2.children, s2 = o2[t2], c2 = o2[t2 - 1] ?? s2, l2 = o2[t2 + 1] ?? s2, u2 = (e3) => e3.offsetLeft >= r2.scrollLeft - 1 && e3.offsetLeft + e3.offsetWidth <= r2.scrollLeft + i + 1, d2 = c2.offsetLeft, f2 = l2.offsetLeft + l2.offsetWidth - i, p2 = null;
    u2(s2) ? u2(l2) ? u2(c2) || (p2 = f2) : p2 = d2 : p2 = s2.offsetLeft < r2.scrollLeft ? f2 : d2, p2 !== null && r2.scrollTo({ left: Math.min(a2, Math.max(0, p2)), behavior: n2 || dl() ? `instant` : `smooth` });
  }
  function hl(e2) {
    let t2 = e2.querySelector(`.steps__rail`);
    if (!t2) return;
    let [n2, r2] = e2.querySelectorAll(`.steps__arrow`);
    n2.hidden = r2.hidden = t2.scrollWidth - t2.clientWidth <= 1;
    let i = t2.scrollWidth - t2.clientWidth;
    n2.disabled = t2.scrollLeft <= 1, r2.disabled = t2.scrollLeft >= i - 1, t2.classList.toggle(`has-earlier`, !n2.hidden && !n2.disabled), t2.classList.toggle(`has-later`, !r2.hidden && !r2.disabled);
  }
  function gl(e2) {
    e2.addEventListener(`click`, (t2) => {
      let n2 = t2.target.closest(`[data-scroll]`);
      if (!n2) return;
      let r2 = e2.querySelector(`.steps__rail`);
      r2.scrollBy({ left: Number(n2.dataset.scroll) * Math.max(140, r2.clientWidth - 150), behavior: dl() ? `instant` : `smooth` });
    }), e2.addEventListener(`scroll`, () => hl(e2), true), new ResizeObserver(() => hl(e2)).observe(e2);
  }
  function Dl() {
    return t.chapters.flatMap((e2, t2) => e2.lessons.filter((e3) => wl[e3.id]).map((n2) => ({ id: n2.id, title: S(n2.title), tag: `${vl(t2 + 1)} · ${S(e2.title)}`, chapter: t2, head: Sl(S(n2.title)), words: Sl(S(n2.title)).split(/[^\p{L}\p{N}']+/u).filter(Boolean), group: Sl(`${S(n2.title)} ${S(e2.title)}`), initials: Cl(S(n2.title)), chapterInitials: Cl(S(e2.title)), steps: wl[n2.id].steps.map((e3) => {
      let t3 = e3.note ? [...e3.body, `${e3.note.title}: ${e3.note.text}`] : e3.body, n3 = bl(t3.join(` `));
      return { label: e3.label, text: n3, foldedLabel: Sl(e3.label), foldedText: Sl(n3), foldedTerms: Sl(xl(t3.join(` `))) };
    }) })));
  }
  function Ol(e2) {
    let t2 = Sl(e2.trim()), n2 = t2.split(/\s+/).filter(Boolean), r2 = (e3) => n2.every((t3) => e3.includes(t3)), i = (e3, t3) => e3 === t3 || e3 === `${t3}s` || `${e3}s` === t3, a2 = n2.length === 1 && t2.length > 1, o2 = [];
    return Tl.forEach((e3, s2) => {
      let c2 = null;
      if (e3.head === t2) c2 = { score: 0 };
      else if (n2.every((t3) => e3.words.some((e4) => i(e4, t3)))) c2 = { score: 1 };
      else if (n2.every((t3) => e3.words.some((e4) => e4.startsWith(t3)))) c2 = { score: 2 };
      else if (r2(e3.head)) c2 = { score: 3 };
      else if (a2 && e3.initials === t2) c2 = { score: 4 };
      else if (a2 && e3.initials.startsWith(t2)) c2 = { score: 4.5 };
      else {
        let n3 = e3.steps.findIndex((t3) => r2(`${e3.head} ${t3.foldedLabel}`) || r2(`${e3.head} ${t3.foldedTerms}`));
        if (n3 >= 0) c2 = { score: 5, step: n3, where: r2(`${e3.head} ${e3.steps[n3].foldedLabel}`) ? `label` : `text` };
        else if (r2(e3.group) || a2 && e3.chapterInitials === t2) c2 = { score: 6 };
        else {
          let t3 = e3.steps.findIndex((t4) => r2(`${e3.head} ${t4.foldedLabel} ${t4.foldedText}`));
          t3 >= 0 && (c2 = { score: 7, step: t3, where: `text` });
        }
      }
      c2 && o2.push({ entry: e3, order: s2, ...c2 });
    }), { tokens: n2, hits: o2.sort((e3, t3) => e3.score - t3.score || e3.order - t3.order).slice(0, _l) };
  }
  function kl(e2, t2) {
    let n2 = Sl(e2), r2 = [];
    for (let e3 of t2) for (let t3 = n2.indexOf(e3); t3 >= 0; t3 = n2.indexOf(e3, t3 + e3.length)) r2.push([t3, t3 + e3.length]);
    r2.sort((e3, t3) => e3[0] - t3[0]);
    let i = ``, a2 = 0;
    for (let [t3, n3] of r2) t3 < a2 || (i += `${yl(e2.slice(a2, t3))}<mark>${yl(e2.slice(t3, n3))}</mark>`, a2 = n3);
    return i + yl(e2.slice(a2));
  }
  function Al(e2, t2) {
    let n2 = Sl(e2), r2 = t2.map((e3) => n2.indexOf(e3)).filter((e3) => e3 >= 0);
    if (!r2.length) return e2;
    let i = Math.max(0, Math.min(...r2) - 34), a2 = i === 0 ? 0 : e2.indexOf(` `, i) + 1;
    return `${a2 > 0 ? `… ` : ``}${e2.slice(a2)}`;
  }
  function jl() {
    let e2 = location.hash.split(`/`)[1], n2 = Object.fromEntries(Tl.map((e3) => [e3.id, e3])), r2 = [], i = Fc().filter((t2) => t2.id !== e2 && n2[t2.id]).slice(0, 4).map(({ id: e3, step: t2 }) => {
      let r3 = n2[e3], i2 = Math.min(t2, r3.steps.length - 1);
      return { id: e3, step: i2, title: yl(r3.title), tag: r3.tag, sub: S(`Continue at step {n}: {step}`, { n: i2 + 1, step: yl(r3.steps[i2].label) }), count: true };
    });
    return i.length && r2.push({ title: S(`Recent`), note: i.length, rows: i }), t.chapters.forEach((e3, t2) => {
      let n3 = Tl.filter((e4) => e4.chapter === t2);
      if (!n3.length) return;
      let i2 = n3.filter((e4) => kc(e4.id)).length;
      r2.push({ title: `${vl(t2 + 1)} · ${S(e3.title)}`, note: S(`{done}/{total} done`, { done: i2, total: n3.length }), rows: n3.map((e4) => ({ id: e4.id, step: null, title: yl(e4.title), tag: ``, sub: yl(e4.steps[0].label) })) });
    }), r2;
  }
  function Ml(e2) {
    let { tokens: t2, hits: n2 } = Ol(e2);
    if (!n2.length) return [];
    let r2 = n2.map(({ entry: e3, step: n3, where: r3 }) => {
      let i = kl(e3.title, t2);
      return r3 === `label` ? { id: e3.id, step: n3, title: i, tag: e3.tag, sub: S(`Step {n}: {text}`, { n: n3 + 1, text: kl(e3.steps[n3].label, t2) }) } : r3 === `text` ? { id: e3.id, step: n3, title: i, tag: e3.tag, sub: S(`Step {n}: {text}`, { n: n3 + 1, text: kl(Al(e3.steps[n3].text, t2), t2) }) } : { id: e3.id, step: null, title: i, tag: e3.tag, sub: yl(e3.steps[0].label) };
    });
    return [{ title: S(`Results`), note: n2.length === _l ? S(`first {n}`, { n: _l }) : n2.length, rows: r2 }];
  }
  function zl() {
    Nl = document.createElement(`div`), Nl.className = `finder`, Nl.hidden = true, Nl.innerHTML = `
    <div class="finder__panel" role="dialog" aria-modal="true" aria-label="${S(`Search the course`)}">
      <label class="finder__field">
        ${K2(`search`)}
        <input type="search" role="combobox" aria-expanded="true" aria-controls="finder-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${S(`Search lessons, concepts, algorithms…`)}" aria-label="${S(`Search lessons, concepts and algorithms`)}" />
        <kbd>esc</kbd>
      </label>
      <ul class="finder__list" id="finder-list" role="listbox" aria-label="${S(`Lessons`)}"></ul>
      <footer class="finder__foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> ${S(`move`)}</span>
        <span><kbd>↵</kbd> ${S(`open`)}</span>
        <span><kbd>esc</kbd> ${S(`close`)}</span>
        <span class="finder__count"></span>
      </footer>
    </div>`, document.body.append(Nl), Pl = Nl.querySelector(`input`), Fl = Nl.querySelector(`.finder__list`), Pl.addEventListener(`input`, () => {
      Tl && Bl(Pl.value);
    }), Pl.addEventListener(`keydown`, Ul), Fl.addEventListener(`mousemove`, (e2) => {
      let t2 = e2.target.closest(`[data-row]`);
      t2 && Hl(Number(t2.dataset.row), { reveal: false });
    }), Fl.addEventListener(`click`, (e2) => {
      e2.target.closest(`[data-row]`) && ql({ restoreFocus: false });
    }), Nl.addEventListener(`mousedown`, (e2) => {
      e2.target === Nl && ql();
    });
  }
  function Bl(e2) {
    let t2 = e2.trim() ? Ml(e2) : jl();
    if (Il = t2.flatMap((e3) => e3.rows), !Il.length) Fl.innerHTML = `<li class="finder__empty" role="presentation"><b>${S(`Nothing matches “{query}”.`, { query: yl(e2.trim()) })}</b><span>${S(`Try a shorter word, or a topic such as “heap” or “shortest path”.`)}</span></li>`;
    else {
      let e3 = 0;
      Fl.innerHTML = t2.map((t3) => `
        <li class="finder__section" role="presentation"><span>${t3.title}</span><span>${t3.note}</span></li>
        ${t3.rows.map((t4) => Vl(t4, e3++)).join(``)}`).join(``);
    }
    Fl.scrollTop = 0, Ll = -1, Hl(Il.length ? 0 : -1, { reveal: false });
  }
  function Vl(e2, t2) {
    let n2 = kc(e2.id), r2 = wl[e2.id].steps.length, i = e2.step === null ? `#/${e2.id}` : `#/${e2.id}/${e2.step + 1}`, a2 = n2 && !e2.count ? `<span class="finder__done" role="img" aria-label="${S(`Finished`)}">${K2(`check`)}</span>` : S(`{n} steps`, { n: r2 });
    return `
    <li role="presentation">
      <a class="finder__row" id="finder-row-${t2}" role="option" aria-selected="false" tabindex="-1" href="${i}" data-row="${t2}">
        <span class="finder__tile${n2 ? ` is-done` : ``}">${K2(n2 ? `fileCheck` : `file`)}</span>
        <span class="finder__text">
          <span class="finder__title"><b>${e2.title}</b>${e2.tag ? `<small>${e2.tag}</small>` : ``}</span>
          <span class="finder__sub">${e2.sub}</span>
        </span>
        <span class="finder__meta">${a2}</span>
        <kbd class="finder__enter" aria-hidden="true">↵</kbd>
      </a>
    </li>`;
  }
  function Hl(e2, { reveal: t2 = true } = {}) {
    if (e2 === Ll) return;
    let n2 = Fl.querySelector(`.is-selected`);
    n2?.classList.remove(`is-selected`), n2?.setAttribute(`aria-selected`, `false`), Ll = e2;
    let r2 = e2 < 0 ? null : Fl.querySelector(`[data-row="${e2}"]`);
    if (!r2) return Pl.removeAttribute(`aria-activedescendant`);
    r2.classList.add(`is-selected`), r2.setAttribute(`aria-selected`, `true`), Pl.setAttribute(`aria-activedescendant`, r2.id), t2 && (e2 === 0 ? Fl.scrollTop = 0 : r2.scrollIntoView({ block: `nearest` }));
  }
  function Ul(e2) {
    let t2 = { ArrowDown: 1, ArrowUp: -1, PageDown: 6, PageUp: -6 }[e2.key];
    if (t2 !== void 0) {
      if (e2.preventDefault(), !Il.length) return;
      Hl(Math.abs(t2) === 1 ? (Ll + t2 + Il.length) % Il.length : Math.min(Il.length - 1, Math.max(0, Ll + t2)));
    } else if (e2.key === `Enter`) {
      e2.preventDefault();
      let t3 = Il[Ll];
      if (!t3) return;
      ql({ restoreFocus: false }), location.hash = t3.step === null ? `#/${t3.id}` : `#/${t3.id}/${t3.step + 1}`;
    } else e2.key === `Escape` ? (e2.preventDefault(), ql()) : e2.key === `Tab` && e2.preventDefault();
  }
  function Gl() {
    El ??= Ec().then((e2) => {
      wl = e2, Tl = Dl(), Nl.querySelector(`.finder__count`).textContent = S(`{lessons} lessons · {steps} steps`, { lessons: Tl.length, steps: Tl.reduce((e3, t2) => e3 + t2.steps.length, 0) });
    }), El.then(() => {
      Wl() && Bl(Pl.value);
    }, () => {
      El = null, Wl() && (Fl.innerHTML = `<li class="finder__empty" role="presentation"><b>${S(`The lessons could not be fetched.`)}</b><span>${S(`Check your connection, then open search again.`)}</span></li>`);
    });
  }
  function Kl() {
    Wl() || (Nl || zl(), Rl = document.activeElement, document.querySelector(`.app`).inert = true, Nl.hidden = false, Pl.value = ``, Tl ? Bl(``) : (Il = [], Ll = -1, Fl.innerHTML = `<li class="finder__empty" role="presentation"><span>${S(`Fetching the lessons…`)}</span></li>`, Gl()), Pl.focus());
  }
  function ql({ restoreFocus: e2 = true } = {}) {
    Wl() && (Nl.hidden = true, document.querySelector(`.app`).inert = false, e2 && Rl?.focus?.(), Rl = null);
  }
  function Jl() {
    ql({ restoreFocus: false }), Nl?.remove(), Nl = null, wl = null, Tl = null, El = null;
  }
  function Yl() {
    document.addEventListener(`click`, (e2) => {
      e2.target.closest(`[data-search]`) && Kl();
    }), document.addEventListener(`keydown`, (e2) => {
      !(e2.metaKey || e2.ctrlKey) || e2.altKey || e2.shiftKey || e2.key.toLowerCase() !== `k` || (e2.preventDefault(), Wl() ? ql() : Kl());
    });
  }
  function Ql() {
    try {
      let e2 = localStorage.getItem(Xl);
      return e2 === `dark` || e2 === `light` ? e2 : null;
    } catch {
      return null;
    }
  }
  function eu(e2) {
    document.documentElement.dataset.theme = e2;
    let t2 = e2 === `dark`;
    document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`, t2 ? `#0c1020` : `#f2f5fb`);
    for (let e3 of document.querySelectorAll(`[data-theme-toggle]`)) e3.innerHTML = K2(t2 ? `sun` : `moon`), e3.setAttribute(`aria-label`, S(t2 ? `Switch to the light theme` : `Switch to the dark theme`));
  }
  function tu(e2) {
    let t2 = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    !document.startViewTransition || t2 ? eu(e2) : document.startViewTransition(() => eu(e2));
  }
  function nu() {
    eu(Ql() ?? (Zl.matches ? `dark` : `light`)), document.addEventListener(`click`, (e2) => {
      if (!e2.target.closest(`[data-theme-toggle]`)) return;
      let t2 = $l() === `dark` ? `light` : `dark`;
      try {
        localStorage.setItem(Xl, t2);
      } catch {
      }
      tu(t2);
    }), Zl.addEventListener(`change`, (e2) => {
      Ql() || eu(e2.matches ? `dark` : `light`);
    });
  }
  function su(e2) {
    iu || (iu = document.createElement(`div`), iu.className = `toast`, iu.setAttribute(`role`, `status`), iu.setAttribute(`aria-live`, `polite`), iu.innerHTML = `<span class="toast__icon">${K2(`bolt`)}</span><span></span>`, au = iu.lastElementChild, document.body.append(iu), iu.offsetWidth), au.textContent = e2, iu.classList.remove(`is-nudged`), iu.classList.contains(`is-on`) && (iu.offsetWidth, iu.classList.add(`is-nudged`)), iu.classList.add(`is-on`), clearTimeout(ou), ou = setTimeout(() => iu.classList.remove(`is-on`, `is-nudged`), ru);
  }
  function pu() {
    let e2 = _(), t2 = Math.ceil(f.length / 2);
    lu.innerHTML = `
    <div class="langs__panel" role="dialog" aria-label="${S(`Language`)}">
      <h2 class="eyebrow langs__head">${S(`Language`)}</h2>
      <ul class="langs__list" style="--rows:${t2}" role="listbox" aria-label="${S(`Language`)}">
        ${f.map((t3) => `
          <li role="presentation">
            <button class="langs__item${t3.code === e2 ? ` is-current` : ``}${t3.ready ? `` : ` is-soon`}" type="button" role="option" aria-selected="${t3.code === e2}" data-code="${t3.code}">
              <span class="langs__badge" aria-hidden="true">${t3.code === e2 ? K2(`check`) : t3.badge}</span>
              <span class="langs__names">
                <b lang="${t3.code}" dir="${t3.dir ?? `ltr`}">${t3.native}</b>
                <small lang="${e2}" dir="auto">${w(t3.code)}</small>
              </span>
              ${t3.ready ? `` : `<span class="langs__soon" lang="${e2}">${S(`Soon`)}</span>`}
            </button>
          </li>`).join(``)}
      </ul>
    </div>`;
  }
  function mu() {
    let e2 = lu.querySelector(`.langs__panel`), t2 = uu.getBoundingClientRect(), n2 = e2.offsetWidth, r2 = document.documentElement.dir === `rtl` ? t2.left : t2.right - n2, i = Math.min(Math.max(8, r2), window.innerWidth - n2 - 8);
    e2.style.left = `${Math.round(i)}px`, e2.style.top = `${Math.round(t2.bottom + 8)}px`;
  }
  function hu(e2) {
    uu = e2, lu || (lu = document.createElement(`div`), lu.className = `langs`, document.body.append(lu), lu.addEventListener(`click`, vu), lu.addEventListener(`keydown`, yu), lu.addEventListener(`mousedown`, (e3) => {
      e3.target === lu && gu();
    })), pu(), lu.hidden = false, mu(), uu.setAttribute(`aria-expanded`, `true`), (lu.querySelector(`.is-current`) ?? fu()[0]).focus();
  }
  function gu({ restoreFocus: e2 = true } = {}) {
    du() && (lu.hidden = true, uu?.setAttribute(`aria-expanded`, `false`), e2 && uu?.isConnected && uu.focus());
  }
  async function _u(e2) {
    let t2 = f.find((t3) => t3.code === e2);
    if (!t2.ready) su(S(`{language} is coming soon.`, { language: t2.native }));
    else if (gu({ restoreFocus: false }), e2 !== _()) {
      try {
        await L2(e2);
      } catch {
        su(S(`That language could not be fetched. Check your connection and try again.`));
        return;
      }
      window.dispatchEvent(new Event(`algolab:language`)), document.querySelector(`[data-lang-menu]`)?.focus();
    }
  }
  function vu(e2) {
    let t2 = e2.target.closest(`[data-code]`);
    t2 && _u(t2.dataset.code);
  }
  function yu(e2) {
    let t2 = fu(), n2 = t2.indexOf(document.activeElement), r2 = Math.ceil(t2.length / 2), i = { ArrowDown: 1, ArrowUp: -1, ArrowRight: r2, ArrowLeft: -r2, Home: -1 / 0, End: 1 / 0 }[e2.key];
    if (i !== void 0) {
      e2.preventDefault();
      let r3 = i === -1 / 0 ? 0 : i === 1 / 0 ? t2.length - 1 : Math.abs(i) === 1 ? (n2 + i + t2.length) % t2.length : n2 + i;
      t2[Math.min(t2.length - 1, Math.max(0, r3))]?.focus();
    } else e2.key === `Escape` ? (e2.preventDefault(), gu()) : e2.key === `Tab` && gu({ restoreFocus: false });
  }
  function bu() {
    document.addEventListener(`click`, (e2) => {
      let t2 = e2.target.closest(`[data-lang-menu]`);
      t2 && (du() ? gu() : hu(t2));
    }), window.addEventListener(`resize`, () => du() && mu());
  }
  var loaders, e, t, n, r, o, s, f, p, m, h, g, _, v, T, ee, M2, N2, P2, F2, ae2, R2, le2, ue2, de2, fe2, pe2, B2, me2, he2, ge2, _e2, ve2, ye2, be2, xe2, Se2, Ce2, we2, Te2, Ee2, V, Pe2, H, Ke, qe2, Je2, Xe2, et2, tt2, nt2, rt2, it2, at2, ot2, st2, ct2, lt2, ut2, dt2, ft2, pt2, ht2, _t2, vt2, yt2, J, Y, St2, Ct2, wt2, Tt2, Et, Dt, Ot, kt2, At, jt, Mt, X, Nt, Pt, Z2, Lt2, Rt2, zt, Bt2, Vt2, Ht2, Gt2, Kt2, qt2, Jt2, Xt2, Zt2, Qt2, $t2, en2, tn2, nn2, rn2, an2, on2, cn2, ln2, un2, dn2, fn2, pn2, mn2, hn2, gn2, _n2, vn2, yn2, bn2, Cn2, wn2, Tn2, En2, Dn2, On2, kn2, An2, jn2, Mn2, Nn2, Pn2, Fn2, In2, Ln2, Rn2, zn2, Bn2, Vn2, Hn2, Un2, Wn2, Gn2, Kn2, qn2, Jn2, Yn2, Xn2, Zn2, Qn2, er2, nr2, rr2, ir2, ar2, or2, sr2, cr2, ur2, dr2, fr2, pr2, mr2, hr2, _r2, vr2, yr2, br2, xr2, Sr2, Cr2, wr2, Tr2, Er2, Or2, kr2, Ar2, jr2, Mr2, Nr2, Pr2, Fr2, Lr2, Rr2, zr2, Br2, Vr2, Hr2, Ur2, Wr2, Gr2, qr2, Jr2, Yr2, Xr2, Zr2, Qr2, $r2, ei2, ti2, ni2, ri2, ii2, ai2, oi2, si2, li2, ui2, di2, fi2, pi2, mi2, hi2, gi2, _i2, vi2, yi2, bi2, xi2, Si2, Ci2, wi2, Ti2, Ei2, Di2, Oi2, ki2, Ai2, ji2, Mi2, Ni2, Pi2, Fi2, Ii2, Li2, Ri2, zi2, Bi2, Vi2, Q2, Hi2, Ui2, Wi2, Ki2, qi2, Yi2, Xi2, Zi2, Qi2, $i2, ea2, ta2, na2, ra2, ia2, aa2, oa2, sa2, ca2, la2, ua2, da2, fa2, pa2, va2, ya2, ba2, xa2, Sa2, Ca2, wa2, Ta2, Ea2, Da2, Oa2, ka2, Aa2, ja2, Ma2, Na2, Pa2, Fa2, Ia2, La2, Ra2, za2, Ba2, Va2, Wa2, Ga2, Ka2, qa2, Ja2, Ya2, Xa2, Za2, Qa2, $a2, eo2, to2, no2, ro2, io2, ao2, oo2, so2, co2, lo2, uo2, fo2, po2, mo2, ho2, go2, _o2, vo2, yo2, bo2, xo2, So2, Co2, wo2, To2, Eo2, Do2, Oo2, ko2, Ao2, jo2, Mo2, Io2, Lo2, Ro2, zo2, Bo2, Vo2, Ho2, Uo2, Go2, Ko2, qo2, Jo2, Yo2, Xo2, Zo2, Qo2, $o2, es2, ts2, ns2, rs2, is2, as2, os2, ss2, cs2, ls2, fs2, ps2, ms2, hs2, gs2, _s2, vs2, ys2, bs2, xs2, Ss2, Cs2, ws2, Ts2, Es2, Ds2, Os2, ks2, As2, js2, Ms2, Ns2, Is2, Ls2, Rs, zs, Bs, Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ac, oc, sc, cc, lc, uc, dc, fc, pc, mc, hc, gc, _c, vc, yc, bc, xc, wc, Dc, Oc, kc, Mc, Nc, Pc, Fc, Xc, Zc, Qc, $c, tl, nl, rl, il, al, sl, ul, dl, _l, vl, yl, bl, xl, Sl, Cl, wl, Tl, El, Nl, Pl, Fl, Il, Ll, Rl, Wl, Xl, Zl, $l, ru, iu, au, ou, lu, uu, du, fu;
  var init_index_BIqIpVGL = __esm({
    "course:index-BIqIpVGL.js"() {
      loaders = /* @__PURE__ */ new Map();
      window.registerLanguage = (code, data) => loaders.get(code)?.resolve(data);
      e = (e2, t2 = null) => ({ title: e2, id: t2 });
      t = { chapters: [{ title: `Foundations`, lessons: [e(`Big-O Notation`, `big-o`), e(`Memory & Pointers`, `memory`), e(`Recursion`, `recursion`), e(`Divide & Conquer`, `divide-and-conquer`)] }, { title: `Arrays & Strings`, lessons: [e(`Arrays`, `arrays`), e(`Dynamic Arrays`, `dynamic-arrays`), e(`Two Pointers`, `two-pointers`), e(`Sliding Window`, `sliding-window`), e(`Prefix Sums`, `prefix-sums`), e(`Maximum Subarray`, `maximum-subarray`), e(`Merge Intervals`, `merge-intervals`), e(`Pattern Matching`, `pattern-matching`), e(`KMP Search`, `kmp`), e(`2D Arrays`, `matrices`)] }, { title: `Linked Lists`, lessons: [e(`Singly Linked Lists`, `linked-lists`), e(`Doubly Linked Lists`, `doubly-linked-lists`), e(`Fast & Slow Pointers`, `fast-slow`), e(`Reversing a List`, `reversing-a-list`), e(`Merging Sorted Lists`, `merge-sorted-lists`), e(`LRU Cache`, `lru-cache`)] }, { title: `Stacks & Queues`, lessons: [e(`Stacks`, `stacks`), e(`Balanced Brackets`, `balanced-brackets`), e(`Queues`, `queues`), e(`Circular Buffer`, `circular-buffer`), e(`Deques`, `deques`), e(`Monotonic Stack`, `monotonic-stack`), e(`Monotonic Queue`, `monotonic-queue`)] }, { title: `Hashing`, lessons: [e(`Hash Tables`, `hash-tables`), e(`Collision Handling`, `collision-handling`), e(`Resizing & Rehashing`, `resizing`), e(`Sets & Maps`, `sets-and-maps`), e(`Bloom Filters`, `bloom-filters`)] }, { title: `Trees`, lessons: [e(`Binary Trees`, `binary-trees`), e(`Tree Traversals`, `tree-traversals`), e(`Lowest Common Ancestor`, `lowest-common-ancestor`), e(`Binary Search Trees`, `binary-search-trees`), e(`BST Deletion`, `bst-deletion`), e(`Balanced Trees`, `balanced-trees`), e(`Tries`, `tries`), e(`Segment Trees`, `segment-trees`)] }, { title: `Heaps`, lessons: [e(`Binary Heaps`, `binary-heaps`), e(`Building a Heap`, `building-a-heap`), e(`Priority Queues`, `priority-queues`), e(`Top-K Problems`, `top-k`), e(`Median of a Stream`, `median-of-a-stream`), e(`Heap Sort`, `heap-sort`)] }, { title: `Graphs`, lessons: [e(`Graph Representation`, `graph-representation`), e(`Breadth-First Search`, `breadth-first-search`), e(`Depth-First Search`, `depth-first-search`), e(`Connected Components`, `connected-components`), e(`Cycle Detection`, `cycle-detection`), e(`Topological Sort`, `topological-sort`), e(`Strongly Connected Components`, `strongly-connected-components`), e(`Shortest Paths`, `shortest-paths`), e(`Bellman–Ford`, `bellman-ford`), e(`Floyd–Warshall`, `floyd-warshall`), e(`Union-Find`, `union-find`), e(`Minimum Spanning Trees`, `minimum-spanning-trees`), e(`Prim’s Algorithm`, `prims-algorithm`)] }, { title: `Sorting & Searching`, lessons: [e(`Binary Search`, `binary-search`), e(`Binary Search on the Answer`, `binary-search-on-answer`), e(`Simple Sorts`, `simple-sorts`), e(`Merge Sort`, `merge-sort`), e(`Quick Sort`, `quick-sort`), e(`Quickselect`, `quickselect`), e(`Counting & Radix Sort`, `counting-radix-sort`), e(`Stability & the Sorting Limit`, `stability-and-limits`)] }, { title: `Greedy Algorithms`, lessons: [e(`Interval Scheduling`, `interval-scheduling`), e(`Huffman Coding`, `huffman-coding`), e(`When Greedy Fails`, `when-greedy-fails`)] }, { title: `Backtracking`, lessons: [e(`Subsets`, `subsets`), e(`Permutations`, `permutations`), e(`N-Queens`, `n-queens`), e(`Solving a Maze`, `maze`)] }, { title: `Dynamic Programming`, lessons: [e(`Memoization`, `memoization`), e(`Tabulation`, `tabulation`), e(`Grid Paths`, `grid-paths`), e(`Knapsack`, `knapsack`), e(`Coin Change`, `coin-change`), e(`Longest Increasing Subsequence`, `longest-increasing-subsequence`), e(`Sequences`, `sequences`), e(`Edit Distance`, `edit-distance`)] }, { title: `Bit Manipulation`, lessons: [e(`Bits & Masks`, `bits-and-masks`), e(`Bit Tricks`, `bit-tricks`), e(`Bitsets`, `bitsets`)] }, { title: `Hard Problems`, lessons: [e(`P vs NP`, `p-vs-np`)] }] };
      n = t.chapters.reduce((e2, t2) => e2 + t2.lessons.length, 0);
      r = t.chapters.flatMap((e2) => e2.lessons.filter((e3) => e3.id).map((e3) => e3.id));
      o = /* @__PURE__ */ new Set([`label`, `title`, `kind`, `body`, `text`, `note`, `notes`, `detail`, `value`, `say`, `says`, `answer`, `values`, `marks`, `chips`]);
      s = /* @__PURE__ */ new Set([`at`, `over`, `start`, `icon`, `tone`, `meter`, `active`, `step`]);
      f = [{ code: `en`, badge: `EN`, native: `English`, english: `English` }, { code: `es`, badge: `ES`, native: `Español`, english: `Spanish` }, { code: `pt`, badge: `PT`, native: `Português`, english: `Portuguese` }, { code: `fr`, badge: `FR`, native: `Français`, english: `French` }, { code: `it`, badge: `IT`, native: `Italiano`, english: `Italian` }, { code: `de`, badge: `DE`, native: `Deutsch`, english: `German` }, { code: `nl`, badge: `NL`, native: `Nederlands`, english: `Dutch` }, { code: `pl`, badge: `PL`, native: `Polski`, english: `Polish` }, { code: `tr`, badge: `TR`, native: `Türkçe`, english: `Turkish` }, { code: `id`, badge: `ID`, native: `Bahasa Indonesia`, english: `Indonesian` }, { code: `vi`, badge: `VI`, native: `Tiếng Việt`, english: `Vietnamese` }, { code: `el`, badge: `EL`, native: `Ελληνικά`, english: `Greek` }, { code: `uk`, badge: `UA`, native: `Українська`, english: `Ukrainian` }, { code: `ru`, badge: `RU`, native: `Русский`, english: `Russian` }, { code: `zh-Hans`, badge: `简`, native: `简体中文`, english: `Chinese (Simplified)` }, { code: `zh-Hant`, badge: `繁`, native: `繁體中文`, english: `Chinese (Traditional)` }, { code: `ja`, badge: `JA`, native: `日本語`, english: `Japanese` }, { code: `ko`, badge: `KO`, native: `한국어`, english: `Korean` }, { code: `hi`, badge: `HI`, native: `हिन्दी`, english: `Hindi` }, { code: `ar`, badge: `AR`, native: `العربية`, english: `Arabic`, dir: `rtl` }, { code: `he`, badge: `HE`, native: `עברית`, english: `Hebrew`, dir: `rtl` }];
      p = `en`;
      m = null;
      h = {};
      g = {};
      _ = () => p;
      v = (e2 = p) => f.find((t2) => t2.code === e2);
      T = (e2) => Number.isInteger(e2) ? String(e2) : e2.toLocaleString(p === `ar` ? `ar-u-nu-latn` : p);
      ee = { "./ar/ui.json": () => getLanguage("ar").then((data) => data["ar/ui.json"]), "./ar/basics.json": () => getLanguage("ar").then((data) => data["ar/basics.json"]), "./ar/structures.json": () => getLanguage("ar").then((data) => data["ar/structures.json"]), "./ar/techniques.json": () => getLanguage("ar").then((data) => data["ar/techniques.json"]), "./de/ui.json": () => getLanguage("de").then((data) => data["de/ui.json"]), "./de/basics.json": () => getLanguage("de").then((data) => data["de/basics.json"]), "./de/structures.json": () => getLanguage("de").then((data) => data["de/structures.json"]), "./de/techniques.json": () => getLanguage("de").then((data) => data["de/techniques.json"]), "./el/ui.json": () => getLanguage("el").then((data) => data["el/ui.json"]), "./el/basics.json": () => getLanguage("el").then((data) => data["el/basics.json"]), "./el/structures.json": () => getLanguage("el").then((data) => data["el/structures.json"]), "./el/techniques.json": () => getLanguage("el").then((data) => data["el/techniques.json"]), "./es/ui.json": () => getLanguage("es").then((data) => data["es/ui.json"]), "./es/basics.json": () => getLanguage("es").then((data) => data["es/basics.json"]), "./es/structures.json": () => getLanguage("es").then((data) => data["es/structures.json"]), "./es/techniques.json": () => getLanguage("es").then((data) => data["es/techniques.json"]), "./fr/ui.json": () => getLanguage("fr").then((data) => data["fr/ui.json"]), "./fr/basics.json": () => getLanguage("fr").then((data) => data["fr/basics.json"]), "./fr/structures.json": () => getLanguage("fr").then((data) => data["fr/structures.json"]), "./fr/techniques.json": () => getLanguage("fr").then((data) => data["fr/techniques.json"]), "./he/ui.json": () => getLanguage("he").then((data) => data["he/ui.json"]), "./he/basics.json": () => getLanguage("he").then((data) => data["he/basics.json"]), "./he/structures.json": () => getLanguage("he").then((data) => data["he/structures.json"]), "./he/techniques.json": () => getLanguage("he").then((data) => data["he/techniques.json"]), "./hi/ui.json": () => getLanguage("hi").then((data) => data["hi/ui.json"]), "./hi/basics.json": () => getLanguage("hi").then((data) => data["hi/basics.json"]), "./hi/structures.json": () => getLanguage("hi").then((data) => data["hi/structures.json"]), "./hi/techniques.json": () => getLanguage("hi").then((data) => data["hi/techniques.json"]), "./id/ui.json": () => getLanguage("id").then((data) => data["id/ui.json"]), "./id/basics.json": () => getLanguage("id").then((data) => data["id/basics.json"]), "./id/structures.json": () => getLanguage("id").then((data) => data["id/structures.json"]), "./id/techniques.json": () => getLanguage("id").then((data) => data["id/techniques.json"]), "./it/ui.json": () => getLanguage("it").then((data) => data["it/ui.json"]), "./it/basics.json": () => getLanguage("it").then((data) => data["it/basics.json"]), "./it/structures.json": () => getLanguage("it").then((data) => data["it/structures.json"]), "./it/techniques.json": () => getLanguage("it").then((data) => data["it/techniques.json"]), "./ja/ui.json": () => getLanguage("ja").then((data) => data["ja/ui.json"]), "./ja/basics.json": () => getLanguage("ja").then((data) => data["ja/basics.json"]), "./ja/structures.json": () => getLanguage("ja").then((data) => data["ja/structures.json"]), "./ja/techniques.json": () => getLanguage("ja").then((data) => data["ja/techniques.json"]), "./ko/ui.json": () => getLanguage("ko").then((data) => data["ko/ui.json"]), "./ko/basics.json": () => getLanguage("ko").then((data) => data["ko/basics.json"]), "./ko/structures.json": () => getLanguage("ko").then((data) => data["ko/structures.json"]), "./ko/techniques.json": () => getLanguage("ko").then((data) => data["ko/techniques.json"]), "./nl/ui.json": () => getLanguage("nl").then((data) => data["nl/ui.json"]), "./nl/basics.json": () => getLanguage("nl").then((data) => data["nl/basics.json"]), "./nl/structures.json": () => getLanguage("nl").then((data) => data["nl/structures.json"]), "./nl/techniques.json": () => getLanguage("nl").then((data) => data["nl/techniques.json"]), "./pl/ui.json": () => getLanguage("pl").then((data) => data["pl/ui.json"]), "./pl/basics.json": () => getLanguage("pl").then((data) => data["pl/basics.json"]), "./pl/structures.json": () => getLanguage("pl").then((data) => data["pl/structures.json"]), "./pl/techniques.json": () => getLanguage("pl").then((data) => data["pl/techniques.json"]), "./pt/ui.json": () => getLanguage("pt").then((data) => data["pt/ui.json"]), "./pt/basics.json": () => getLanguage("pt").then((data) => data["pt/basics.json"]), "./pt/structures.json": () => getLanguage("pt").then((data) => data["pt/structures.json"]), "./pt/techniques.json": () => getLanguage("pt").then((data) => data["pt/techniques.json"]), "./ru/ui.json": () => getLanguage("ru").then((data) => data["ru/ui.json"]), "./ru/basics.json": () => getLanguage("ru").then((data) => data["ru/basics.json"]), "./ru/structures.json": () => getLanguage("ru").then((data) => data["ru/structures.json"]), "./ru/techniques.json": () => getLanguage("ru").then((data) => data["ru/techniques.json"]), "./tr/ui.json": () => getLanguage("tr").then((data) => data["tr/ui.json"]), "./tr/basics.json": () => getLanguage("tr").then((data) => data["tr/basics.json"]), "./tr/structures.json": () => getLanguage("tr").then((data) => data["tr/structures.json"]), "./tr/techniques.json": () => getLanguage("tr").then((data) => data["tr/techniques.json"]), "./uk/ui.json": () => getLanguage("uk").then((data) => data["uk/ui.json"]), "./uk/basics.json": () => getLanguage("uk").then((data) => data["uk/basics.json"]), "./uk/structures.json": () => getLanguage("uk").then((data) => data["uk/structures.json"]), "./uk/techniques.json": () => getLanguage("uk").then((data) => data["uk/techniques.json"]), "./vi/ui.json": () => getLanguage("vi").then((data) => data["vi/ui.json"]), "./vi/basics.json": () => getLanguage("vi").then((data) => data["vi/basics.json"]), "./vi/structures.json": () => getLanguage("vi").then((data) => data["vi/structures.json"]), "./vi/techniques.json": () => getLanguage("vi").then((data) => data["vi/techniques.json"]), "./zh-Hans/ui.json": () => getLanguage("zh-Hans").then((data) => data["zh-Hans/ui.json"]), "./zh-Hans/basics.json": () => getLanguage("zh-Hans").then((data) => data["zh-Hans/basics.json"]), "./zh-Hans/structures.json": () => getLanguage("zh-Hans").then((data) => data["zh-Hans/structures.json"]), "./zh-Hans/techniques.json": () => getLanguage("zh-Hans").then((data) => data["zh-Hans/techniques.json"]), "./zh-Hant/ui.json": () => getLanguage("zh-Hant").then((data) => data["zh-Hant/ui.json"]), "./zh-Hant/basics.json": () => getLanguage("zh-Hant").then((data) => data["zh-Hant/basics.json"]), "./zh-Hant/structures.json": () => getLanguage("zh-Hant").then((data) => data["zh-Hant/structures.json"]), "./zh-Hant/techniques.json": () => getLanguage("zh-Hant").then((data) => data["zh-Hant/techniques.json"]) };
      M2 = (e2, t2) => `./${e2}/${t2}.json` in ee;
      N2 = /* @__PURE__ */ new Set([`en`, ...f.map(({ code: e2 }) => e2).filter((e2) => M2(e2, `ui`))]);
      for (let e2 of f) e2.ready = N2.has(e2.code);
      P2 = `algolab:lang`;
      F2 = {};
      ae2 = Math.PI / 180;
      R2 = (e2) => Math.round(e2 * 100) / 100;
      le2 = `http://www.w3.org/2000/svg`;
      ue2 = 27.5;
      de2 = 560;
      fe2 = { period: 3.4, easeIn: 0.45, easeOut: 0.16 };
      pe2 = 150;
      B2 = (e2) => Math.round(e2 * 100) / 100;
      me2 = (e2) => e2 < 0 ? 0 : e2 > 1 ? 1 : e2;
      he2 = (e2, t2, n2) => e2 + (t2 - e2) * n2;
      ge2 = { linear: (e2) => e2, in: (e2) => e2 * e2, out: (e2) => 1 - (1 - e2) ** 3, inOut: (e2) => e2 < 0.5 ? 4 * e2 * e2 * e2 : 1 - (-2 * e2 + 2) ** 3 / 2, back: (e2) => 1 + 2.7 * (e2 - 1) ** 3 + 1.7 * (e2 - 1) ** 2, drop: (e2) => e2 ** 2.3 };
      _e2 = { dz: 0, dx: 0, sx: 1, sy: 1 };
      ve2 = 2;
      ye2 = /\b(tag|runner)\b/;
      be2 = { side: 34, above: 70, below: 38 };
      xe2 = typeof matchMedia == `function` ? matchMedia(`(max-width: 899.98px)`) : null;
      Se2 = /\btag\b/;
      Ce2 = 660;
      we2 = 1.8;
      Te2 = () => window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches ?? false;
      Ee2 = (e2) => e2.props.o <= 1e-3;
      V = ce2({ angle: 25, origin: [0, 0] });
      Pe2 = { angle: -38, pitch: 4.4, fine: 1.5, bold: 2.9 };
      H = `
  <filter id="sc-soft" x="-20%" y="-30%" width="140%" height="160%">
    <feGaussianBlur stdDeviation="2.400"/>
  </filter>
  <pattern id="sc-hatch-dense" width="4.300" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
    <rect class="p-coral" width="2.950" height="8"/>
  </pattern>
  <pattern id="sc-hatch-wide" width="6.400" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
    <rect class="p-coral" width="3" height="8"/>
  </pattern>
  <pattern id="sc-hatch-band" width="${Pe2.pitch}" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(${Pe2.angle})">
    <rect class="p-coral" x="${(Pe2.pitch - Pe2.fine) / 2}" width="${Pe2.fine}" height="8"/>
  </pattern>
  <pattern id="sc-hatch-band-bold" width="${Pe2.pitch}" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(${Pe2.angle})">
    <rect class="p-coral" x="${(Pe2.pitch - Pe2.bold) / 2}" width="${Pe2.bold}" height="8"/>
  </pattern>`;
      Ke = { markup: `<path class="ptr__line"/><path class="ptr__head"/>`, draw(e2, t2, { iso: n2 }) {
        Ge(t2, n2.project(e2.x1, e2.y1, e2.z1), n2.project(e2.x2, e2.y2, e2.z2));
      } };
      qe2 = null;
      Je2 = null;
      Xe2 = 22;
      et2 = 27.5;
      tt2 = { w: 21, d: 21, h: 16 };
      nt2 = 13.75;
      rt2 = 22;
      it2 = -22;
      at2 = 55;
      ot2 = et2;
      st2 = 18;
      ct2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      lt2 = { ease: `inOut`, dur: 900 };
      ut2 = { ease: `drop`, dur: 420, land: 0.14 };
      dt2 = [{ id: `quad`, name: `O(n²)`, cells: (e2) => [e2, e2], y: 0, top: 54, back: true, steady: true }, { id: `lin`, name: `O(n)`, cells: (e2) => [e2, 1], y: ot2, top: 36, steady: true }, { id: `log`, name: `O(log n)`, cells: (e2) => [Math.log2(e2), 1], y: 110, top: st2, least: 1.6 }, { id: `one`, name: `O(1)`, cells: () => [1, 1], y: 192.5, top: 0 }];
      ft2 = 8;
      pt2 = (() => {
        let e2 = V.prism({ x: 0, y: 0, z: 0, ...tt2 });
        return `
    <path class="block__face" d="${e2.left.d}"/>
    ${Le2(e2.right)}
    <path class="block__top" d="${e2.top.d}"/>
    <path class="s-ink s-hair" d="${e2.top.d}"/>
    <path class="s-ink s-hair" d="${e2.base}"/>
    <path class="s-ink s-hair" d="${e2.edges.left}"/>
    <path class="s-ink s-hair" d="${e2.edges.front}"/>
    <path class="s-ink s-hair" d="${e2.edges.right}"/>`;
      })();
      ht2 = { book: `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`, code: `<path d="m17.5 16.5 4.5-4.5-4.5-4.5"/><path d="M6.5 7.5 2 12l4.5 4.5"/><path d="m14.2 4.5-4.4 15"/>`, cube: `<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>`, trophy: `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M7.5 21h9"/><path d="M12 15v6"/><path d="M6 3h12v6a6 6 0 0 1-12 0z"/>`, chart: `<path d="M4.5 20.5v-7h4v7"/><path d="M10 20.5v-16h4v16"/><path d="M15.5 20.5v-11h4v11"/><path d="M3 20.5h18"/>`, search: `<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.4-4.4"/>`, arrowLeft: `<path d="M19 12H5"/><path d="m11.5 5.5-6.5 6.5 6.5 6.5"/>`, arrowRight: `<path d="M5 12h14"/><path d="m12.5 5.5 6.5 6.5-6.5 6.5"/>`, chevronLeft: `<path d="m14.5 18-6-6 6-6"/>`, chevronRight: `<path d="m9.5 6 6 6-6 6"/>`, graph: `<circle cx="12" cy="5.5" r="2.6"/><circle cx="5" cy="18" r="2.6"/><circle cx="19" cy="18" r="2.6"/><path d="m10.7 7.8-4.3 7.9"/><path d="m13.3 7.8 4.3 7.9"/><path d="M7.6 18h8.8"/>`, layers: `<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>`, plus: `<path d="M12 5v14"/><path d="M5 12h14"/>`, menu: `<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>`, check: `<path d="m5 12.500 4.500 4.500L19 7.500"/>`, minus: `<path d="M5 12h14"/>`, eye: `<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.800"/>`, hash: `<path d="M4.500 9h15"/><path d="M4.500 15h15"/><path d="M10 4 8.500 20"/><path d="M15.500 4 14 20"/>`, square: `<rect x="5" y="5" width="14" height="14" rx="2"/>`, chevronDown: `<path d="m6 9.500 6 6 6-6"/>`, folder: `<path d="M3 7.500a2 2 0 0 1 2-2h4.100a2 2 0 0 1 1.500.700L12 7.800h7a2 2 0 0 1 2 2v7.700a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`, file: `<path d="M7 3h6.500L18.500 8v11.500A1.500 1.500 0 0 1 17 21H7a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 7 3z"/><path d="M13.500 3v5h5"/>`, sheet: `<path d="M7 3h6.500L18.500 8v11.500A1.500 1.500 0 0 1 17 21H7a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 7 3z"/><path d="M13.500 3v5h5"/><path d="M9 13h6"/><path d="M9 16.500h6"/>`, fileCheck: `<path d="M7 3h6.500L18.500 8v11.500A1.500 1.500 0 0 1 17 21H7a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 7 3z"/><path d="m9 13.800 2.200 2.200 4-4.500"/>`, list: `<path d="M9.500 6.500h10.500"/><path d="M9.500 12h10.500"/><path d="M9.500 17.500h10.500"/><path d="M4.500 6.500h.500"/><path d="M4.500 12h.500"/><path d="M4.500 17.500h.500"/>`, chip: `<rect x="6.500" y="6.500" width="11" height="11" rx="1.500"/><path d="M9.500 3v3.500"/><path d="M14.500 3v3.500"/><path d="M9.500 17.500V21"/><path d="M14.500 17.500V21"/><path d="M3 9.500h3.500"/><path d="M3 14.500h3.500"/><path d="M17.500 9.500H21"/><path d="M17.500 14.500H21"/>`, bolt: `<path d="M13 2.500 4.500 13.500H11l-1 8 8.500-11H12z"/>`, alert: `<path d="M12 4 2.800 19.500h18.400z"/><path d="M12 10v4.500"/><path d="M12 17.200v.300"/>`, globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.400 2.500 3.700 5.500 3.700 9s-1.300 6.500-3.700 9c-2.400-2.500-3.700-5.500-3.700-9S9.600 5.500 12 3z"/>`, moon: `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>`, sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2"/><path d="M12 19.500v2"/><path d="M2.500 12h2"/><path d="M19.500 12h2"/><path d="m5.300 5.300 1.400 1.400"/><path d="m17.300 17.300 1.400 1.400"/><path d="m5.300 18.700 1.400-1.400"/><path d="m17.300 6.700 1.400-1.400"/>`, bulb: `<path d="M15 14c.200-1 .700-1.700 1.500-2.500 1-.900 1.500-2.200 1.500-3.500A6 6 0 0 0 6 8c0 1 .200 2.200 1.500 3.500.700.700 1.300 1.500 1.500 2.500"/><path d="M9 18h6"/><path d="M10 21.500h4"/>` };
      _t2 = `<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.250h3.308l-7.227 8.260 8.502 11.240H16.170l-5.214-6.817L4.990 21.750H1.680l7.730-8.835L1.254 2.250H8.080l4.713 6.231zm-1.161 17.520h1.833L7.084 4.126H5.117z"/></svg>`;
      vt2 = (e2) => e2.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
      yt2 = `if|else|while|for each|for|repeat|until|return|error`;
      J = (e2) => {
        let t2 = (t3) => {
          let n2 = document.createElement(`section`);
          n2.className = `card code-panel`;
          let r2 = bt2(), i = d(e2).map(({ indent: e3, text: t4 }, n3) => `<span class="code__line${e3 === 0 && t4.endsWith(`:`) ? ` is-head` : ``}"><i>${n3 + 1}</i><span style="--indent:${e3}">${xt2(S(t4), r2) || ` `}</span></span>`).join(``);
          n2.innerHTML = `
    <header class="code-panel__head">
      ${K2(`list`, `code-panel__icon`)}
      <h2 class="card__title">${S(`Pseudocode`)}</h2>
    </header>
    <pre class="code"><code>${i}</code></pre>`;
          let a2 = n2.querySelector(`.code`), o2 = [...n2.querySelectorAll(`.code__line`)];
          function s2(e3) {
            let n3 = t3.lesson.steps[e3].lines ?? [];
            a2.classList.toggle(`has-focus`, n3.length > 0), o2.forEach((e4, t4) => e4.classList.toggle(`is-focus`, n3.includes(t4 + 1)));
            let r3 = o2[Math.min(...n3) - 1], i2 = o2[Math.max(...n3) - 1];
            if (!r3) return;
            let s3 = r3.offsetTop, c2 = i2.offsetTop + i2.offsetHeight;
            (s3 < a2.scrollTop || c2 > a2.scrollTop + a2.clientHeight) && a2.scrollTo({ top: Math.max(0, s3 - 30), behavior: `smooth` });
          }
          return { el: n2, update: s2 };
        };
        return t2.source = e2, t2;
      };
      Y = (e2) => {
        let t2 = (t3) => {
          let n2 = document.createElement(`section`);
          n2.className = `card facts-card`, n2.innerHTML = `<h2 class="card__title">${S(e2)}</h2><dl></dl><p class="facts-card__note"></p>`;
          let r2 = n2.querySelector(`dl`), i = n2.querySelector(`.facts-card__note`), a2 = {};
          function o2(e3) {
            let { rows: n3 = [], note: o3 = `` } = t3.lesson.steps[e3].facts ?? {}, s2 = {};
            r2.innerHTML = n3.map((e4) => {
              let t4 = e4.chips ? e4.chips.map((e5) => e5.text).join(` `) : String(e4.value ?? ``);
              s2[e4.label] = t4;
              let n4 = e4.label in a2 && a2[e4.label] !== t4, r3 = e4.chips ? e4.chips.map((e5) => `<span class="chip${e5.tone ? ` is-${e5.tone}` : ``}">${e5.text}</span>`).join(``) : e4.value === void 0 ? `` : `<span class="chip">${typeof e4.value == `number` ? T(e4.value) : e4.value}</span>`, i2 = e4.meter === void 0 ? `` : `<span class="meter"><span style="width:${Math.round(e4.meter * 100)}%"></span></span>`;
              return `
        <div class="${[e4.active && `is-active`, n4 && `is-changed`].filter(Boolean).join(` `)}">
          <dt>${e4.label}${e4.detail ? `<small>${e4.detail}</small>` : ``}</dt>
          <dd>${i2}${r3}</dd>
        </div>`;
            }).join(``), i.textContent = o3, i.hidden = !o3, a2 = s2;
          }
          return { el: n2, update: o2 };
        };
        return t2.title = e2, t2;
      };
      St2 = `
first(a):
    return a[0]

search(a, x):
    repeat: look at the middle, keep one half

total(a):
    for each item in a:
        add it on

any_pair(a):
    for each item in a:
        for each other item in a:
            compare the two
`;
      Ct2 = [{ id: `one`, label: `O(1)`, detail: `constant`, steps: () => 1 }, { id: `log`, label: `O(log n)`, detail: `logarithmic`, steps: (e2) => Math.log2(e2) }, { id: `lin`, label: `O(n)`, detail: `linear`, steps: (e2) => e2 }, { id: `quad`, label: `O(n²)`, detail: `quadratic`, steps: (e2) => e2 * e2 }];
      wt2 = (e2, t2, n2) => ({ rows: Ct2.map(({ id: n3, label: r2, detail: i, steps: a2 }) => ({ label: r2, detail: i, value: a2(e2), active: n3 === t2 })), note: n2 ?? `Steps for n = ${e2} items.` });
      Tt2 = { id: `big-o`, title: `Big-O Notation`, createScene: (e2) => mt2(e2), cards: [q, J(St2), Y(`Steps taken`)], steps: [{ label: `Count steps, not seconds`, kind: `Concept`, body: [`How fast is an algorithm? Seconds depend on the machine. So instead we count <strong>steps</strong>, and ask how that count depends on the size of the input, <em>n</em>.`, `Here are four kinds of algorithm working on 2 items. Each block is one step of work. They look much the same.`], note: { title: `Notice`, text: `On small inputs almost anything is fast. The differences show when n grows.` }, state: { n: 2 }, facts: wt2(2) }, { label: `Double the input`, kind: `Grow`, body: [`Give them 4 items instead of 2. One platform has not changed. One gained a single block. One doubled. One is four times the size.`, `That reaction to growth is what Big-O describes.`], state: { n: 4 }, facts: wt2(4) }, { label: `Double it again`, kind: `Grow`, body: [`8 items. The same thing happens again, each growing in its own way: not at all, by one, by double, by four times.`, `Big-O names the <strong>shape of the growth</strong>, and ignores the details. 2n steps and n + 5 steps are both just O(n).`], note: { title: `Read it as`, text: `“O(n)” is “the work grows in step with n.”` }, state: { n: 8 }, facts: wt2(8) }, { label: `O(1): constant`, kind: `Constant`, body: [`The work does not depend on n at all. Reading an array cell by its index, pushing onto a stack: one step, for 8 items or 8 million.`, `This is as good as it gets.`], state: { n: 8, focus: `one` }, facts: wt2(8, `one`), lines: [1, 2] }, { label: `O(log n): logarithmic`, kind: `Logarithmic`, body: [`Each step throws away half of what is left, as binary search does. Doubling the input adds just <strong>one</strong> more step.`, `A million items take about 20 steps. A billion take about 30.`], state: { n: 8, focus: `log` }, facts: wt2(8, `log`), lines: [4, 5] }, { label: `O(n): linear`, kind: `Linear`, body: [`Every item is looked at once: adding up a list, or searching one that is not sorted. Twice the input, twice the work.`, `Often this is the best possible, because you cannot skip items you have never seen.`], state: { n: 8, focus: `lin` }, facts: wt2(8, `lin`), lines: [7, 8, 9] }, { label: `O(n²): quadratic`, kind: `Quadratic`, body: [`Every item is compared with every other: a loop inside a loop. Twice the input, <strong>four times</strong> the work.`, `Fine for 8 items. For a million it is a trillion steps, and it is usually the first thing worth fixing.`], note: { title: `Rule of thumb`, icon: `bolt`, text: `Much of this course is turning an O(n²) idea into O(n) or O(n log n).` }, state: { n: 8, focus: `quad` }, facts: wt2(8, `quad`), lines: [11, 12, 13, 14] }] };
      Et = 68.75;
      Dt = 20.625;
      Ot = 34.375;
      kt2 = 137.5;
      At = { w: 55, d: 55, h: 44 };
      jt = (Et - At.w) / 2;
      Mt = { ease: `drop`, dur: 480, land: 0.11 };
      X = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      Nt = (e2) => e2 * Et + Dt * 2;
      Pt = U(At);
      Z2 = (e2, t2 = 0, n2 = 0) => ({ x: t2 + Dt + e2 * Et + jt, y: n2 + Ot + jt, z: 0, g: 0 });
      Lt2 = (e2, t2 = 0) => ({ x: e2.x + At.w / 2, y: e2.y + At.d / 2, z: At.h + t2 });
      Rt2 = (e2, t2 = 0, n2 = 0) => ({ x: t2 + Dt + (e2 + 0.5) * Et, y: n2 + kt2, z: -30 });
      zt = (e2, t2 = `t-value t-value--m`) => Re({ ...At, label: e2, text: t2 });
      Bt2 = { markup: `<path class="f-blush"/><path fill="url(#sc-hatch-band-bold)"/><path class="window__rim"/>`, draw({ x0: e2, x1: t2, y0: n2 = 0 }, r2, { iso: i }) {
        let a2 = n2 + Ot + Et + 8, o2 = z([i.project(e2, a2, 0), i.project(t2, a2, 0), i.project(t2, a2 + 16, 0), i.project(e2, a2 + 16, 0)]);
        for (let e3 of r2.children) e3.setAttribute(`d`, o2);
      }, span: (e2, t2, n2 = 0) => ({ x0: n2 + Dt + e2 * Et + 3, x1: n2 + Dt + (t2 + 1) * Et - 3 }) };
      Vt2 = [0, 0, 640, 430];
      Ht2 = [140, 86];
      Gt2 = { addresses: [100, 101, 102, 103, 104, 105, 106], blocks: { v42: { cell: 2, label: `42` }, v7: { cell: 2, label: `7` }, p102: { cell: 5, label: `102`, pointer: true }, pNull: { cell: 5, label: `null`, pointer: true }, q102: { cell: 0, label: `102`, pointer: true } }, names: { x: 2, p: 5, q: 0 }, arrows: { p: [5, 2], q: [0, 2] } };
      Kt2 = `
x ← 42
p ← the address of x
read the value at p        // 42
the value at p ← 7         // x is now 7
q ← p
p ← nothing
`;
      qt2 = (e2, t2) => ({ rows: e2.map(([e3, t3, n2, r2]) => ({ label: e3, detail: t3, value: n2, active: r2 })), note: t2 });
      Jt2 = { id: `memory`, title: `Memory & Pointers`, createScene: (e2) => Wt2(e2, Gt2), cards: [q, J(Kt2), Y(`Who holds what`)], steps: [{ label: `Numbered cells`, kind: `Concept`, body: [`A computer’s memory is one long row of cells. Every cell has a number, its <strong>address</strong>, and can hold one value.`, `Here are seven of them, at addresses 100 to 106. Real memory has billions.`], note: { title: `Picture it`, text: `A street of houses. The address tells you where; the house holds what.` }, state: { sweep: true }, facts: qt2([], `Nothing is stored yet.`) }, { label: `A variable is a named cell`, kind: `Store`, body: [`Writing <strong>x ← 42</strong> picks a free cell, puts 42 in it, and remembers that <em>x</em> means that cell.`, `You say x; the computer goes to address 102.`], note: { title: `Notice`, text: `The name is for you. The machine only ever uses the address.` }, state: { blocks: [`v42`], names: [`x`] }, facts: qt2([[`x`, `at 102`, `42`, true]]), lines: [1] }, { label: `A pointer holds an address`, kind: `Point`, body: [`A cell can hold any number, and an address is a number. So a cell can hold the address of another cell.`, `That is a <strong>pointer</strong>. Here <em>p</em> lives at 105 and holds 102: it points at x.`], note: { title: `Read it as`, text: `“p knows where x is,” not “p is 42.”` }, state: { blocks: [`v42`, `p102`], names: [`x`, `p`], arrows: [`p`] }, facts: qt2([[`x`, `at 102`, `42`], [`p`, `at 105`, `102`, true]]), lines: [2] }, { label: `Follow the pointer`, kind: `Read`, body: [`To use a pointer you <strong>follow</strong> it: read the address it holds, go to that cell, and take what is there.`, `Following p leads to cell 102, which holds 42.`], note: { title: `Cost`, icon: `bolt`, text: `One extra hop. This is the hop a linked list makes for every node.` }, state: { blocks: [`v42`, `p102`], names: [`x`, `p`], arrows: [`p`], follow: `p`, lit: 2, say: `value at p → 42` }, facts: qt2([[`x`, `at 102`, `42`, true], [`p`, `at 105`, `102`]]), lines: [3] }, { label: `Write through it`, kind: `Write`, body: [`You can also store through a pointer. Putting 7 “at p” goes to cell 102 and replaces what is there.`, `Nobody mentioned x, but x is now 7. It is the same cell.`], note: { title: `Watch out`, icon: `alert`, text: `This is how one part of a program changes data another part thought was its own.` }, state: { blocks: [`v7`, `p102`], names: [`x`, `p`], arrows: [`p`], follow: `p`, lit: 2, say: `x is now 7` }, facts: qt2([[`x`, `at 102`, `7`, true], [`p`, `at 105`, `102`]]), lines: [4] }, { label: `Two pointers, one cell`, kind: `Copy`, body: [`Copying a pointer copies the <em>address</em>, not the thing it points at. <strong>q ← p</strong> gives q the number 102 too.`, `Now p and q both lead to the same cell. Change it through either and both see the change.`], state: { blocks: [`v7`, `p102`, `q102`], names: [`x`, `p`, `q`], arrows: [`p`, `q`] }, facts: qt2([[`x`, `at 102`, `7`], [`p`, `at 105`, `102`], [`q`, `at 100`, `102`, true]]), lines: [5] }, { label: `Pointing at nothing`, kind: `Null`, body: [`A pointer does not have to point anywhere. A special value, usually called <strong>null</strong>, means “nothing”.`, `p is now null. q still points at x, and x is untouched.`], note: { title: `Watch out`, icon: `alert`, text: `Following a null pointer is an error. It is what ends a linked list.` }, state: { blocks: [`v7`, `pNull`, `q102`], names: [`x`, `p`, `q`], arrows: [`q`] }, facts: qt2([[`x`, `at 102`, `7`], [`p`, `at 105`, `null`, true], [`q`, `at 100`, `102`]]), lines: [6] }] };
      Xt2 = -40;
      Zt2 = { w: 80, d: 80, h: 30 };
      Qt2 = 38;
      $t2 = 54;
      en2 = { at: 46, side: 96 };
      tn2 = [0, 0, 620, 484];
      nn2 = [306, 222];
      rn2 = { ease: `drop`, dur: 480, land: 0.12 };
      an2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      on2 = 280;
      cn2 = { frames: [`fact(4)`, `fact(3)`, `fact(2)`, `fact(1)`, `fact(0)`, `fact(−1)`], limit: 4 };
      ln2 = `
fact(n):
    if n = 1:
        return 1              // base case
    return n × fact(n − 1)    // smaller copy
`;
      un2 = (e2, t2, n2) => ({ rows: [{ label: `Running`, value: e2, active: true }, { label: `Waiting`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `nobody`, tone: `quiet` }] }, { label: `Frames on the stack`, value: t2.length + 1 }], note: n2 });
      dn2 = { id: `recursion`, title: `Recursion`, createScene: (e2) => sn2(e2, cn2), cards: [q, J(ln2), Y(`Who is waiting`)], steps: [{ label: `A function that calls itself`, kind: `Concept`, body: [`The factorial of 4 is 4 × 3 × 2 × 1. But 3 × 2 × 1 is the factorial of 3, so <strong>fact(4) = 4 × fact(3)</strong>: the problem contains a smaller copy of itself.`, `A function written that way is <strong>recursive</strong>. Calling it puts a <em>frame</em> on the call stack: its notes while it runs.`], note: { title: `Picture it`, text: `Asking a question whose answer needs the same question, about something smaller.` }, state: { calls: 1, says: [`needs fact(3)`], active: 0 }, facts: un2(`fact(4)`, []), lines: [1, 4] }, { label: `Calls pile up`, kind: `Call`, body: [`fact(4) cannot finish until it knows fact(3), so it calls it and waits. fact(3) needs fact(2), which needs fact(1).`, `Every call adds a frame on top. Nothing has been multiplied yet: the stack is only remembering who is waiting for whom.`], state: { calls: 3, says: [`needs fact(3)`, `needs fact(2)`, `needs fact(1)`], active: 2 }, facts: un2(`fact(2)`, [`fact(4)`, `fact(3)`]), lines: [4] }, { label: `The base case`, kind: `Base case`, body: [`fact(1) is different. It does not need another call: the answer is simply 1.`, `This is the <strong>base case</strong>, an input small enough to answer directly. It is where the pile stops growing.`], note: { title: `Remember`, icon: `bolt`, text: `Every recursion needs a base case, and every call must move towards it.` }, state: { calls: 4, says: [`needs fact(3)`, `needs fact(2)`, `needs fact(1)`, `returns 1`], active: 3 }, facts: un2(`fact(1)`, [`fact(4)`, `fact(3)`, `fact(2)`]), lines: [2, 3] }, { label: `Handing the answer back`, kind: `Return`, body: [`fact(1) returns 1 and its frame comes off the stack. That 1 is exactly what fact(2) was waiting for.`, `Now fact(2) can do its own small job: 2 × 1 = 2.`], state: { calls: 3, says: [`needs fact(3)`, `needs fact(2)`, `2 × 1 = 2`], active: 2, got: `1` }, facts: un2(`fact(2)`, [`fact(4)`, `fact(3)`]), lines: [4] }, { label: `Unwinding`, kind: `Return`, body: [`The same thing happens one frame down. fact(2) returns 2, and fact(3) finishes: 3 × 2 = 6.`, `The calls went up the stack; the answers come back down it, in the opposite order.`], note: { title: `Notice`, text: `Last called, first finished. The call stack is a stack.` }, state: { calls: 2, says: [`needs fact(3)`, `3 × 2 = 6`], active: 1, got: `2` }, facts: un2(`fact(3)`, [`fact(4)`]), lines: [4] }, { label: `The answer`, kind: `Result`, body: [`fact(3) returns 6 to the first call, which has been waiting all this time: 4 × 6 = <strong>24</strong>.`, `Four calls, four frames. Recursion uses memory in proportion to how deep it goes.`], state: { calls: 1, says: [`4 × 6 = 24`], active: 0, got: `6`, done: true }, facts: un2(`fact(4)`, [], `fact(4) = 24`), lines: [4] }, { label: `Without a base case`, kind: `Watch out`, body: [`Take the base case away and fact(1) calls fact(0), which calls fact(−1), and on, and on. No call ever returns.`, `Each one still needs a frame, and the stack has only so much room. When it runs out, the program stops: a <strong>stack overflow</strong>.`], note: { title: `Watch out`, icon: `alert`, text: `Deep recursion can overflow even with a base case. A loop uses one frame, however long it runs.` }, state: { calls: 6, says: [``, ``, ``, ``, ``, `stack overflow`], active: 5, overflow: true }, facts: un2(`fact(−1)`, [`fact(4)`, `fact(3)`, `fact(2)`, `fact(1)`, `fact(0)`], `More frames than the stack has room for.`), lines: [4] }] };
      fn2 = { w: 36, d: 36, h: 30 };
      pn2 = fn2.w / 2;
      mn2 = { ease: `drop`, dur: 480, land: 0.12 };
      hn2 = { from: { s: 0.3 }, ease: `back`, dur: 320 };
      gn2 = { ease: `inOut`, dur: 820 };
      _n2 = 340;
      vn2 = 420;
      yn2 = (e2) => Math.round(e2 * 100) / 100;
      bn2 = (...e2) => e2.filter(Boolean).join(` `);
      Cn2 = [``, `L`, `R`, `LL`, `LR`, `RL`, `RR`, `LLL`, `LLR`, `LRL`, `LRR`, `RLL`, `RLR`, `RRL`, `RRR`];
      wn2 = Object.fromEntries(Cn2.map((e2, t2) => [`p${t2}`, String(8 >> e2.length)]));
      Tn2 = (e2) => Object.fromEntries(Cn2.slice(0, e2).map((e3, t2) => [`p${t2}`, e3]));
      En2 = Cn2.map((e2, t2) => `p${t2}`);
      Dn2 = En2.filter((e2, t2) => Cn2[t2].length === 3);
      On2 = [`p0`, `p1`, `p3`, `p7`];
      kn2 = [192.5, 96.25];
      An2 = [220, 110, 68.75];
      jn2 = `
solve(problem):
    if problem is small enough:
        return its answer directly       // base case
    split problem into smaller pieces    // divide
    solve each piece the same way        // conquer
    return their answers, put together   // combine
`;
      Mn2 = (...e2) => e2.map(([e3, t2, n2]) => ({ label: e3, value: t2, active: n2 }));
      Nn2 = (e2, t2, n2, r2) => ({ rows: Mn2([`Pieces at the bottom`, e2], [`Size of each`, t2], [`Levels`, n2, true]), note: r2 });
      Pn2 = { id: `divide-and-conquer`, title: `Divide & Conquer`, createScene: (e2) => Sn(e2, { labels: wn2, spread: kn2, room: An2 }), cards: [q, J(jn2), Y(`The shape of the work`)], steps: [{ label: `Too big to do at once`, kind: `Concept`, body: [`Some problems are hard at full size and easy when they are tiny. Sorting eight cards takes thought. Sorting one card takes none.`, `<strong>Divide and conquer</strong> is a recipe for getting from the first to the second: split the problem, solve the pieces, and join their answers.`], state: { tree: Tn2(1), say: { at: `p0`, text: `a problem of size 8` } }, facts: Nn2(1, 8, 1) }, { label: `Divide`, kind: `Step`, body: [`Cut the problem into smaller problems of the same kind. Most often that means in half: two problems of size 4.`, `Nothing has been solved yet. But each half can now be handled by the very same method, which is where recursion comes in.`], state: { tree: Tn2(3), lit: [`p1`, `p2`] }, facts: Nn2(2, 4, 2), lines: [4] }, { label: `Until it is trivial`, kind: `Step`, body: [`Each half is halved again, and again, until the pieces cannot get smaller. A piece of size 1 needs no work: that is the <strong>base case</strong>.`, `Halving 8 reaches 1 in three cuts. Halving n takes log n.`], state: { tree: Tn2(15), spread: An2, found: Dn2 }, facts: Nn2(8, 1, 4), lines: [2, 3, 4, 5] }, { label: `Combine on the way back`, kind: `Step`, body: [`Now the answers travel upward. Two solved pieces are joined into the answer for the piece above them, and so on to the top.`, `The numbers show the order pieces are finished in. Both halves are always done before the whole they belong to.`], state: { tree: Tn2(15), spread: An2, tour: `post` }, facts: Nn2(8, 1, 4, `In merge sort, this joining is the merge.`), lines: [5, 6] }, { label: `Add it up level by level`, kind: `Cost`, body: [`How much work is that? Look across each level. However the 8 is cut up, the sizes on one level still add up to 8.`, `If joining takes time in proportion to the size of the piece, as merging does, every level costs n. There are log n + 1 levels, so the total is about n log n.`], state: { tree: Tn2(15), spread: An2, levels: true }, facts: { rows: Mn2([`Depth 0`, `1 × 8 = 8`], [`Depth 1`, `2 × 4 = 8`], [`Depth 2`, `4 × 2 = 8`], [`Depth 3`, `8 × 1 = 8`], [`Total`, `4 levels × 8 = 32`, true]) } }, { label: `Or follow only one branch`, kind: `Variation`, body: [`Some methods split the problem and then need only <em>one</em> of the pieces. Binary search looks at the middle and throws the other half away.`, `Then the work is one piece per level: log n in all. Counting pieces per level and work per piece is how every cost of this kind is found.`], state: { tree: Tn2(15), spread: An2, lit: On2, dim: En2.filter((e2) => !On2.includes(e2)) }, facts: { rows: Mn2([`Merge sort`, `both halves, n to join: n log n`], [`Binary search`, `one half, 1 to choose: log n`, true], [`Quickselect`, `one part, n to split: about n`]) } }, { label: `When it fits`, kind: `Result`, body: [`It works when the pieces are <strong>independent</strong>: solving one tells you nothing about another. Merge sort, quick sort, binary search and quickselect are all this recipe.`, `When the same small piece keeps turning up inside different big ones, solving it afresh each time is wasteful. That is the sign to switch to dynamic programming.`], note: { title: `The four strategies`, text: `Divide and conquer, greedy, backtracking and dynamic programming. Most algorithms in this course are one of them.` }, state: { tree: Tn2(15), spread: An2 }, facts: { rows: Mn2([`Merge sort`, `both halves, n to join: n log n`], [`Binary search`, `one half, 1 to choose: log n`], [`Quickselect`, `one part, n to split: about n`]) } }] };
      Fn2 = -30;
      In2 = 7;
      Ln2 = 68.75;
      Rn2 = { w: 522.5, d: 137.5, r: 14 };
      zn2 = (Rn2.w - In2 * Ln2) / 2;
      Bn2 = (Rn2.d - Ln2) / 2;
      Vn2 = { w: 55, d: 55, h: 44 };
      Hn2 = (Ln2 - Vn2.w) / 2;
      Un2 = 26;
      Wn2 = 12;
      Gn2 = [0, 0, 640, 410];
      Kn2 = [140, 86];
      qn2 = { ease: `drop`, dur: 480, land: 0.11 };
      Jn2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      Yn2 = { ease: `inOut`, dur: 380, gap: 300, land: 0.05 };
      Xn2 = (e2) => zn2 + e2 * Ln2;
      Zn2 = (e2) => ({ x: Xn2(e2) + Hn2, y: Bn2 + Hn2, z: 0, g: 0, depth: 20 + e2 });
      Qn2 = (e2, t2 = 0) => ({ x: e2.x + Vn2.w / 2, y: e2.y + Vn2.d / 2, z: Vn2.h + t2 });
      er2 = [{ id: `read`, label: `Read a[i]`, cost: `O(1)` }, { id: `insert`, label: `Insert in the middle`, cost: `O(n)` }, { id: `remove`, label: `Remove from the middle`, cost: `O(n)` }, { id: `append`, label: `Add at the end`, cost: `O(1)` }];
      nr2 = { v7: `7`, v12: `12`, v19: `19`, v25: `25`, v31: `31`, v15: `15`, v40: `40`, v52: `52` };
      rr2 = { id: `arrays`, title: `Arrays`, createScene: (e2) => $n2(e2, nr2), cards: [q, J(`
read(i):
    return a[i]

insert(i, x):
    for each item from the last down to i:
        move it one cell right
    a[i] ← x

remove(i):
    for each item after i, from left to right:
        move it one cell left

append(x):
    put x in the first free cell
`), tr2], steps: [{ label: `Cells in a row`, kind: `Concept`, body: [`An array is one block of memory cut into equal cells, numbered from 0. The values sit side by side, in order, with no gaps.`, `This one has room for seven values and is holding five. Call it <strong>a</strong>.`], note: { title: `Picture it`, text: `A row of numbered lockers, all the same size.` }, state: { cells: [`v7`, `v12`, `v19`, `v25`, `v31`] } }, { label: `Jump straight there`, kind: `Read`, body: [`Because every cell is the same size, the computer can work out where cell 3 is: the start of the array, plus three cells along.`, `So it goes straight there. It does not visit cells 0, 1 and 2 on the way, however long the array is.`], note: { title: `Cost`, icon: `bolt`, text: `O(1). A linked list would have to hop there node by node.` }, state: { cells: [`v7`, `v12`, `v19`, `v25`, `v31`], read: 3, say: `a[3] → 25` }, cost: { op: `read`, moved: 0 }, lines: [1, 2] }, { label: `Insert in the middle`, kind: `Insert`, body: [`To put 15 at index 2, cell 2 has to be empty first. So 31, 25 and 19 each move one cell to the right, starting from the end.`, `Only then can 15 go in.`], note: { title: `Cost`, icon: `bolt`, text: `O(n): the nearer the front you insert, the more there is to move.` }, state: { cells: [`v7`, `v12`, `v15`, `v19`, `v25`, `v31`] }, cost: { op: `insert`, moved: 3 }, lines: [4, 5, 6, 7] }, { label: `Remove from the middle`, kind: `Remove`, body: [`Taking 12 out leaves a hole at index 1, and an array may not have holes.`, `So everything after it moves one cell to the left to close the gap.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) again: four values moved to remove one.` }, state: { cells: [`v7`, `v15`, `v19`, `v25`, `v31`] }, cost: { op: `remove`, moved: 4 }, lines: [9, 10, 11] }, { label: `Add at the end`, kind: `Append`, body: [`Adding at the end is the cheap case. 40 goes into the first free cell, and nothing else has to move.`], note: { title: `Cost`, icon: `bolt`, text: `O(1), as long as there is a free cell.` }, state: { cells: [`v7`, `v15`, `v19`, `v25`, `v31`, `v40`] }, cost: { op: `append`, moved: 0 }, lines: [13, 14] }, { label: `When it is full`, kind: `Limit`, body: [`Add 52 and every cell is used. An array cannot grow where it stands: the memory just past it belongs to something else.`, `To hold more you need a bigger array, and to copy everything across. A dynamic array does that for you.`], note: { title: `Rule of thumb`, text: `Lots of “give me item i”: array. Lots of inserting in the middle: linked list.` }, state: { cells: [`v7`, `v15`, `v19`, `v25`, `v31`, `v40`, `v52`], full: true }, cost: { op: `append`, moved: 0 }, lines: [13, 14] }] };
      ir2 = 192.5;
      ar2 = [0, 0, 734, 456];
      or2 = [311, 66];
      sr2 = 360;
      cr2 = 700;
      ur2 = { values: [5, 8, 13, 21, 34, 55], small: 3, big: 6 };
      dr2 = `
append(x):
    if size = capacity:
        grow()
    a[size] ← x
    size ← size + 1

grow():
    make a new array, twice as big
    for each item:
        move it across
    let the old array go
`;
      fr2 = (e2, t2, n2, r2, i) => ({ rows: [{ label: `Size`, detail: `of ${t2}`, value: e2, meter: e2 / t2, active: e2 === t2 }, { label: `Appends so far`, value: n2 }, { label: `Items moved`, value: r2 }], note: i });
      pr2 = { id: `dynamic-arrays`, title: `Dynamic Arrays`, createScene: (e2) => lr2(e2, ur2), cards: [q, J(dr2), Y(`Size and capacity`)], steps: [{ label: `A fixed number of cells`, kind: `Concept`, body: [`An array is given its cells when it is made, and it cannot be given more later: the memory after it may already belong to something else.`, `This one has room for three. Two are in use. That is its <strong>size</strong> (2) and its <strong>capacity</strong> (3).`], note: { title: `The question`, text: `How do lists that “just grow” work, if arrays cannot?` }, state: { old: [5, 8] }, facts: fr2(2, 3, 2, 0) }, { label: `Append, while there is room`, kind: `Append`, body: [`Adding at the end is easy when a cell is free: put the value in the next one and count it.`, `13 goes into cell 2. Nothing else has to move, so it is O(1). But now the array is full.`], state: { old: [5, 8, 13], full: true, say: `full` }, facts: fr2(3, 3, 3, 0), lines: [1, 4, 5] }, { label: `No room`, kind: `Problem`, body: [`Now append 21. There is no cell 3: the array ends at cell 2, and it cannot be stretched.`, `The value has nowhere to go.`], state: { old: [5, 8, 13], waiting: 21 }, facts: fr2(3, 3, 3, 0, `Size equals capacity: time to grow.`), lines: [1, 2] }, { label: `Make a bigger one`, kind: `Grow`, body: [`The way out is to ask for a whole new array, somewhere there <em>is</em> room.`, `Not one cell bigger: <strong>twice as big</strong>. That choice is what makes this cheap, as you will see.`], note: { title: `Why double`, text: `One extra cell would mean moving everything again on the very next append.` }, state: { old: [5, 8, 13], grown: [], waiting: 21 }, facts: fr2(3, 3, 3, 0), lines: [3, 7, 8] }, { label: `Move everything across`, kind: `Grow`, body: [`Every item is moved into the new array, one at a time, keeping its index.`, `This is the expensive part: three items, three moves. With a million items it would be a million.`], note: { title: `Cost`, icon: `bolt`, text: `A grow is O(n). It is the price of the append that triggered it.` }, state: { old: [], grown: [5, 8, 13], waiting: 21 }, facts: fr2(3, 6, 3, 3), lines: [9, 10] }, { label: `Swap, then append`, kind: `Append`, body: [`The old array is let go and the new one takes its place. To the rest of the program it is the same list: same items, same indexes.`, `And now there is a cell 3. 21 goes in.`], state: { grown: [5, 8, 13, 21] }, facts: fr2(4, 6, 4, 3), lines: [11, 4, 5] }, { label: `Cheap again`, kind: `Result`, body: [`34 and 55 go straight in: the doubling bought three free cells. Then it is full again, and the next grow will make 12.`, `Each grow is twice as far away as the last. Spread over all the appends, the moving comes to about one extra step each: appending is O(1) <strong>on average</strong>. Averaging a cost over a whole run of operations like this is called <strong>amortized</strong> analysis.`], note: { title: `In real life`, text: `This is the list in Python, the ArrayList in Java, the vector in C++.` }, state: { grown: [5, 8, 13, 21, 34, 55], full: true, say: `full` }, facts: fr2(6, 6, 6, 3, `Six appends, three moves.`), lines: [4, 5] }] };
      mr2 = [0, 0, 640, 430];
      hr2 = [140, 86];
      _r2 = [1, 4, 5, 7, 10, 12, 15];
      vr2 = 14;
      yr2 = _r2.length * (_r2.length - 1) / 2;
      br2 = `
find_pair(a, target):
    left ← 0, right ← last index
    while left < right:
        sum ← a[left] + a[right]
        if sum = target: return left, right
        if sum < target: left ← left + 1
        else: right ← right − 1
    return not found
`;
      xr2 = (e2, t2) => ({ rows: [{ label: `Looks so far`, value: e2, active: e2 > 0 }, { label: `Pairs there are`, value: yr2 }], note: t2 });
      Sr2 = { id: `two-pointers`, title: `Two Pointers`, createScene: (e2) => gr2(e2, { values: _r2, target: vr2 }), cards: [q, J(br2), Y(`How many looks`)], steps: [{ label: `A sorted row`, kind: `Problem`, body: [`Seven numbers, in order. Which two of them add up to <strong>14</strong>?`, `You could try every pair, but there are 21 of them. Because the row is sorted, two markers can do it in a handful of looks.`], note: { title: `Needs`, icon: `alert`, text: `Like binary search, this only works on sorted data.` }, state: {}, facts: xr2(0, `Trying every pair is O(n²).`) }, { label: `Start at both ends`, kind: `Compare`, body: [`Put <strong>left</strong> on the smallest value and <strong>right</strong> on the largest, and add them.`, `1 + 15 = 16. That is more than 14.`], note: { title: `So`, text: `15 is too big to pair with anything: even with the smallest value it overshoots.` }, state: { left: 0, right: 6, say: `1 + 15 = 16 · too big` }, facts: xr2(1), lines: [2, 4] }, { label: `Too big: step right in`, kind: `Narrow`, body: [`So 15 is out for good. Move <strong>right</strong> one place in, and add again.`, `1 + 12 = 13. Now it is less than 14.`], note: { title: `So`, text: `1 is too small to pair with anything that is left.` }, state: { left: 0, right: 5, out: [6], say: `1 + 12 = 13 · too small` }, facts: xr2(2), lines: [7] }, { label: `Too small: step left in`, kind: `Narrow`, body: [`1 is out. Move <strong>left</strong> one place in.`, `4 + 12 = 16. Too big again, so it is right’s turn to move.`], state: { left: 1, right: 5, out: [6, 0], say: `4 + 12 = 16 · too big` }, facts: xr2(3), lines: [6] }, { label: `Found`, kind: `Result`, body: [`12 is out, and <strong>right</strong> steps in to 10.`, `4 + 10 = 14. That is the pair, at indexes 1 and 4.`, `Had the two markers met without a match, there would be no such pair.`], state: { left: 1, right: 4, out: [6, 0, 5], say: `4 + 10 = 14`, found: true }, facts: xr2(4, `Four looks, instead of up to 21.`), lines: [5] }, { label: `Why it is fast`, kind: `Cost`, body: [`Every look ruled one value out for good, and a marker never moves back.`, `So there can be at most n looks before the markers meet: <strong>O(n)</strong>, against O(n²) for trying every pair.`], note: { title: `Elsewhere`, text: `The same two-ended squeeze reverses a list in place and checks for a palindrome.` }, state: { left: 1, right: 4, out: [6, 0, 5], say: `4 + 10 = 14`, found: true, recap: true }, facts: xr2(4, `Four looks, instead of up to 21.`) }] };
      Cr2 = [0, 0, 640, 430];
      wr2 = [140, 86];
      Tr2 = 1500;
      Er2 = { ease: `inOut`, dur: 520 };
      Or2 = [4, 2, 7, 1, 8, 3, 6];
      kr2 = 3;
      Ar2 = `
best_run(a, k):
    sum ← total of the first k items
    best ← sum
    for each step to the right:
        sum ← sum − the item leaving
        sum ← sum + the item entering
        if sum > best: best ← sum
    return best
`;
      jr2 = (e2, t2) => {
        let n2 = Math.max(...e2);
        return { rows: [{ label: `Sums so far`, chips: e2.length ? e2.map((e3) => ({ text: e3, tone: e3 === n2 ? `best` : `` })) : [{ text: `none yet`, tone: `quiet` }] }, { label: `Best`, value: e2.length ? n2 : `–`, active: e2.length > 0 }], note: t2 };
      };
      Mr2 = { id: `sliding-window`, title: `Sliding Window`, createScene: (e2) => Dr2(e2, { values: Or2, size: kr2 }), cards: [q, J(Ar2), Y(`Window sums`)], steps: [{ label: `Best run of three`, kind: `Problem`, body: [`Seven numbers in a row. Which three <em>next to each other</em> add up to the most?`, `You could add up every run of three from scratch. But each run shares two of its numbers with the one before, so most of that adding is repeated.`], note: { title: `Picture it`, text: `A window three cells wide, sliding along the row.` }, state: {}, facts: jr2([]) }, { label: `The first window`, kind: `Start`, body: [`Put the window over the first three values and add them up, the ordinary way.`, `4 + 2 + 7 = 13. That is the best so far, because it is the only one so far.`], state: { frames: [{ start: 0, say: `4 + 2 + 7 = 13` }], best: { start: 0, sum: 13 } }, facts: jr2([13]), lines: [2, 3] }, { label: `Slide, don’t start over`, kind: `Slide`, body: [`Move the window one cell right. One value leaves on the left and one enters on the right; the two in the middle were already counted.`, `So take the old sum, subtract what left and add what came in: 13 − 4 + 1 = 10.`], note: { title: `Notice`, text: `Two operations, however wide the window is.` }, state: { frames: [{ start: 1, say: `13 − 4 + 1 = 10` }], best: { start: 0, sum: 13 } }, facts: jr2([13, 10]), lines: [5, 6] }, { label: `Keep the best`, kind: `Slide`, body: [`Slide again: 10 − 2 + 8 = 16.`, `That beats 13, so it becomes the best so far.`], state: { frames: [{ start: 2, say: `10 − 2 + 8 = 16` }], best: { start: 2, sum: 16 } }, facts: jr2([13, 10, 16]), lines: [7] }, { label: `To the end`, kind: `Slide`, body: [`Two more slides reach the end of the row: 12, then 17.`, `The best run of three is 8, 3, 6.`], state: { frames: [{ start: 3, say: `16 − 7 + 3 = 12` }, { start: 4, say: `12 − 1 + 6 = 17` }], best: { start: 4, sum: 17 } }, facts: jr2([13, 10, 16, 12, 17]), lines: [4, 5, 6, 7] }, { label: `Why it is fast`, kind: `Cost`, body: [`Each value entered the window once and left it once. That is all the work there was: <strong>O(n)</strong>.`, `Adding every run from scratch would be O(n × k), and it gets worse the wider the window.`], note: { title: `Elsewhere`, text: `The same idea finds the longest stretch of text without a repeated letter. There the window grows and shrinks.` }, state: { frames: [{ start: 4, say: `12 − 1 + 6 = 17` }], best: { start: 4, sum: 17 }, recap: true }, facts: jr2([13, 10, 16, 12, 17], `Seven values, five windows, four slides.`) }] };
      Nr2 = 192.5;
      Pr2 = [0, 0, 734, 456];
      Fr2 = [311, 66];
      Lr2 = [3, 1, 4, 1, 5, 9];
      Rr2 = `
build(a):
    total[0] ← a[0]
    for each i from 1 to the last:
        total[i] ← total[i − 1] + a[i]

sum(i, j):
    if i = 0: return total[j]
    return total[j] − total[i − 1]
`;
      zr2 = (e2, t2, n2) => ({ rows: [{ label: `Adding them up`, value: e2 }, { label: `With the totals`, value: t2, active: t2 !== `–` }], note: n2 });
      Br2 = { id: `prefix-sums`, title: `Prefix Sums`, createScene: (e2) => Ir2(e2, Lr2), cards: [q, J(Rr2), Y(`Check it`)], steps: [{ label: `Adding up a stretch`, kind: `Problem`, body: [`What do cells 1 to 4 add up to? Add them one at a time: 1 + 4 + 1 + 5 = 11.`, `That is fine once. But asked about a hundred different stretches, you would add the same numbers again and again.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) for every question: the longer the stretch, the more to add.` }, state: { query: [1, 4], slow: true, say: `1 + 4 + 1 + 5 = 11` }, facts: zr2(`1 + 4 + 1 + 5 = 11`, `–`) }, { label: `Keep a running total`, kind: `Build`, body: [`Do the adding once, up front. Walk along the row keeping a <strong>running total</strong>, and write it down behind each value.`, `Each total is the one before it plus the value in front of it: 3, then 3 + 1 = 4, then 4 + 4 = 8, and so on.`], note: { title: `Read it as`, text: `“Everything from the start up to here.”` }, state: { totals: 6 }, facts: zr2(`–`, `–`, `Six additions, done once.`), lines: [1, 2, 3, 4] }, { label: `One subtraction`, kind: `Query`, body: [`Now ask again: cells 1 to 4. Everything up to cell 4 is 14. Everything <em>before</em> cell 1 is 3.`, `Take one from the other and what is left is exactly the stretch: 14 − 3 = 11.`], note: { title: `Notice`, text: `The values themselves were not touched. Two totals did it.` }, state: { totals: 6, query: [1, 4], say: `14 − 3 = 11` }, facts: zr2(`1 + 4 + 1 + 5 = 11`, `14 − 3 = 11`), lines: [6, 8] }, { label: `Any stretch`, kind: `Query`, body: [`Cells 3 to 5: the total up to cell 5 is 23, and before cell 3 it is 8.`, `23 − 8 = 15, however long the stretch is.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) for every question.` }, state: { totals: 6, query: [3, 5], say: `23 − 8 = 15` }, facts: zr2(`1 + 5 + 9 = 15`, `23 − 8 = 15`), lines: [6, 8] }, { label: `From the start`, kind: `Query`, body: [`Cells 0 to 3 start at the very beginning, so there is nothing before them to take away.`, `The answer is just the total up to cell 3: 9.`], note: { title: `Watch out`, icon: `alert`, text: `Without this case you would look for a total before the first one.` }, state: { totals: 6, query: [0, 3], say: `total[3] = 9` }, facts: zr2(`3 + 1 + 4 + 1 = 9`, `9`), lines: [6, 7] }, { label: `What you trade`, kind: `Recap`, body: [`One pass to build the totals, then every question is a single subtraction.`, `It costs a second row of memory. And if a value changes, every total after it is wrong and has to be rebuilt.`], note: { title: `Rule of thumb`, text: `Many questions about data that stays put: prefix sums. Data that keeps changing: something else.` }, state: { totals: 6, recap: true }, facts: zr2(`–`, `–`, `Build: O(n), once. Ask: O(1), every time.`) }] };
      Vr2 = At.h + 26;
      Hr2 = [At.h + 18, At.h * 2 + 32];
      Ur2 = 760;
      Wr2 = 680;
      Gr2 = (...e2) => e2.filter(Boolean).join(` `);
      qr2 = [3, -4, 5, -2, 4, -6, 1];
      Jr2 = Object.fromEntries(qr2.map((e2, t2) => [`c${t2}`, e2 < 0 ? `−${-e2}` : e2]));
      Yr2 = qr2.map((e2, t2) => `c${t2}`);
      Xr2 = (e2, t2) => Yr2.slice(e2, t2 + 1);
      Zr2 = `
max_subarray(a):
    run ← 0
    best ← the first item
    for each x in a:
        run ← run + x
        if run > best: best ← run
        if run < 0: run ← 0     // a run in debt is dropped
    return best
`;
      Qr2 = (e2, t2, n2) => ({ rows: [{ label: `Current run`, value: e2 }, { label: `Best so far`, value: t2, active: true }], note: n2 });
      $r2 = { id: `maximum-subarray`, title: `Maximum Subarray`, createScene: (e2) => Kr(e2, { values: Jr2, cells: 7, markers: [`here`] }), cards: [q, J(Zr2), Y(`Totals`)], steps: [{ label: `The best stretch`, kind: `Problem`, body: [`Some of these numbers are gains and some are losses. Which unbroken stretch adds up to the most?`, `There are n² stretches to try. But one pass along the row is enough, if you carry the right two numbers with you.`], state: { key: `k1`, row: Yr2 }, facts: Qr2(`–`, `–`) }, { label: `Keep a running total`, kind: `Step`, body: [`Walk along the row adding each number to a <strong>run</strong>. After the first cell the run is 3, and that is also the best seen so far.`], state: { key: `k2`, row: Yr2, marks: { here: 0 }, lit: Xr2(0, 0), bands: [[0, 0]], say: { over: 0, text: `run = 3` } }, facts: Qr2(3, 3), lines: [5, 6] }, { label: `Drop a run in debt`, kind: `Step`, body: [`Adding −4 takes the run to −1. A run that has gone negative can only drag down whatever comes next.`, `So forget it. The next cell starts a new run from nothing. The best so far is still 3.`], note: { title: `The whole trick`, text: `Anything that sums to less than zero is not worth carrying forward.` }, state: { key: `k3`, row: Yr2, marks: { here: 1 }, dim: Xr2(0, 1), bands: [[0, 0]], say: { over: 1, text: `run = −1: drop it` } }, facts: Qr2(-1, 3), lines: [7] }, { label: `Start afresh`, kind: `Step`, body: [`5 begins a new run, and 5 beats the old best of 3.`], state: { key: `k4`, row: Yr2, marks: { here: 2 }, dim: Xr2(0, 1), lit: Xr2(2, 2), bands: [[2, 2]], say: { over: 2, text: `run = 5` } }, facts: Qr2(5, 5), lines: [5, 6] }, { label: `A dip can be worth it`, kind: `Step`, body: [`−2 lowers the run to 3. That is still positive, so it is kept. Then 4 lifts it to 7: a new best.`, `A small loss was worth sitting through for what came after it.`], state: { key: `k5`, row: Yr2, marks: { here: 4 }, dim: Xr2(0, 1), lit: Xr2(2, 4), bands: [[2, 4]], say: { over: 4, text: `run = 7` } }, facts: Qr2(7, 7), lines: [5, 6] }, { label: `One pass`, kind: `Result`, body: [`−6 and 1 leave the run at 2, which never beats 7. The best stretch is 5, −2, 4.`, `Every number was looked at once. This is Kadane’s algorithm, and it is dynamic programming in its smallest form: the best run ending here depends only on the best run ending one cell back.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) time and two variables of memory.` }, state: { key: `k6`, row: Yr2, marks: { here: 6 }, dim: Xr2(0, 1), found: Xr2(2, 4), lit: Xr2(5, 6), bands: [[2, 4]], say: { over: 3, text: `best = 7` } }, facts: Qr2(2, 7), lines: [8] }] };
      ei2 = -30;
      ti2 = { w: 44, d: 44, h: 26 };
      ni2 = 55;
      ri2 = 82.5;
      ii2 = 22;
      ai2 = (ni2 - ti2.w) / 2;
      oi2 = { ease: `drop`, dur: 440, land: 0.12 };
      si2 = { from: { s: 0.3 }, ease: `back`, dur: 320 };
      li2 = (e2, t2, n2) => Array.from({ length: n2 - t2 + 1 }, (n3, r2) => `${e2},${t2 + r2}`);
      ui2 = (e2, t2, n2, r2) => Object.fromEntries(li2(e2, t2, n2).map((e3) => [e3, r2]));
      di2 = { ...ui2(0, 0, 2, `A`), ...ui2(1, 1, 4, `B`), ...ui2(2, 6, 7, `C`) };
      fi2 = `
merge(intervals):
    sort them by where they start
    run ← the first interval
    for each of the others:
        if it starts before run ends:
            stretch run to cover it
        else:
            keep run, and start a new one here
    keep the last run
`;
      pi2 = (e2, t2) => ({ rows: [{ label: `Intervals`, chips: [`A 0–2`, `B 1–4`, `C 6–7`].map((e3) => ({ text: e3 })) }, { label: `Merged`, chips: e2.length ? e2.map((e3) => ({ text: e3, tone: `best` })) : [{ text: `nothing yet`, tone: `quiet` }], active: true }], note: t2 });
      mi2 = { id: `merge-intervals`, title: `Merge Intervals`, createScene: (e2) => ci(e2, { rows: 4, cols: 8, across: [`0`, `1`, `2`, `3`, `4`, `5`, `6`, `7`], down: [`A`, `B`, `C`, `merged`] }), cards: [q, J(fi2), Y(`On the timeline`)], steps: [{ label: `Overlapping stretches`, kind: `Problem`, body: [`Three bookings on a timeline. Each row is one booking; the blocks are the hours it covers. Some overlap.`, `Combine any that overlap, so that what is left is a list of separate busy stretches. Calendars, memory allocators and genome tools all need this.`], state: { values: di2 }, facts: pi2([]) }, { label: `Sort by start`, kind: `Setup`, body: [`Put the intervals in order of where they begin. These already are: 0, 1, 6.`, `Sorted this way, anything that overlaps an interval must come straight after it. One pass will be enough.`], state: { values: di2, lit: [`0,0`, `1,1`, `2,6`] }, facts: pi2([]), lines: [2] }, { label: `Start a run`, kind: `Step`, body: [`Begin the result with the first interval: a run from 0 to 2.`], state: { values: { ...di2, ...ui2(3, 0, 2, `1`) }, lit: li2(0, 0, 2) }, facts: pi2([`0–2`]), lines: [3] }, { label: `It overlaps: stretch`, kind: `Step`, body: [`B starts at 1. The run does not end until 2, so they overlap. Stretch the run to wherever B ends: 4.`, `Only two numbers were compared: B’s start and the run’s end.`], state: { values: { ...di2, ...ui2(3, 0, 4, `1`) }, lit: li2(1, 1, 4), say: { at: `1,1`, text: `starts inside the run` } }, facts: pi2([`0–4`]), lines: [5, 6] }, { label: `A gap: start again`, kind: `Step`, body: [`C starts at 6, after the run has ended at 4. There is a gap, so the run is finished. Keep it, and start a new one at C.`], state: { values: { ...di2, ...ui2(3, 0, 4, `1`), ...ui2(3, 6, 7, `2`) }, lit: li2(2, 6, 7), say: { at: `2,6`, text: `starts after it ended` } }, facts: pi2([`0–4`, `6–7`]), lines: [7, 8] }, { label: `Two stretches`, kind: `Result`, body: [`Three bookings became two busy stretches. Each interval was looked at once, after sorting.`, `Sorting first is what makes it easy. Without it, every interval would have to be checked against every other.`], note: { title: `Cost`, icon: `bolt`, text: `O(n log n) for the sort, then O(n) for the pass.` }, state: { values: { ...di2, ...ui2(3, 0, 4, `1`), ...ui2(3, 6, 7, `2`) }, found: [...li2(3, 0, 4), ...li2(3, 6, 7)] }, facts: pi2([`0–4`, `6–7`]), lines: [9] }] };
      hi2 = [...`ABABAC`];
      gi2 = [...`ABAC`];
      _i2 = { ...Object.fromEntries(hi2.map((e2, t2) => [`t${t2}`, e2])), ...Object.fromEntries(gi2.map((e2, t2) => [`p${t2}`, e2])) };
      vi2 = hi2.map((e2, t2) => [`t${t2}`]);
      yi2 = (e2) => hi2.map((t2, n2) => n2 >= e2 && n2 < e2 + gi2.length ? `p${n2 - e2}` : null);
      bi2 = [gi2.map((e2, t2) => ({ shift: `p${t2}` }))];
      xi2 = (e2, t2, n2) => ({ look: [`p${e2}`, `t${t2}`], note: n2 });
      Si2 = `
find(text, pattern):
    for each place the pattern could start:
        compare it with the text, letter by letter
        if every letter matches: return this place
    return not found
`;
      Ci2 = (e2, t2, n2) => ({ rows: [{ label: `Pattern starts at`, value: e2, active: true }, { label: `Letters compared`, value: t2 }], note: n2 });
      wi2 = { id: `pattern-matching`, title: `Pattern Matching`, createScene: (e2) => Kr(e2, { values: _i2, cells: 6, behind: { cells: 6 } }), cards: [q, J(Si2), Y(`The search`)], steps: [{ label: `Find one string in another`, kind: `Problem`, body: [`A string is an array of characters. The commonest thing to ask of one is whether it contains another: is ABAC somewhere in ABABAC?`, `The text is the row behind. The pattern starts lined up with its beginning.`], state: { key: `p1`, row: yi2(0), piles: vi2 }, facts: Ci2(0, 0) }, { label: `Letter by letter`, kind: `Compare`, body: [`Compare the pattern with the text beneath it, left to right. A and A, B and B, A and A: three matches.`], state: { key: `p2`, after: `p1`, row: yi2(0), piles: vi2, script: [xi2(0, 0, `A = A`), xi2(1, 1, `B = B`), xi2(2, 2, `A = A`)], lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`] }, facts: Ci2(0, 3), lines: [3] }, { label: `A mismatch`, kind: `Compare`, body: [`The fourth letter fails: the pattern wants C, and the text has B. The pattern is not here.`], state: { key: `p3`, after: `p2`, row: yi2(0), piles: vi2, script: [xi2(3, 3, `C ≠ B`)], lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`], dim: [`p3`, `t3`], say: { over: 3, text: `C ≠ B` } }, facts: Ci2(0, 4), lines: [3] }, { label: `Slide along and start again`, kind: `Shift`, body: [`The simple method moves the pattern one place to the right and begins again from its first letter. This time it fails at once: A against B.`], state: { key: `p4`, after: `p3`, row: yi2(1), piles: vi2, script: [...bi2, xi2(0, 1, `A ≠ B`)], dim: [`p0`, `t1`], say: { over: 1, text: `A ≠ B` } }, facts: Ci2(1, 5), lines: [2, 3] }, { label: `A match`, kind: `Result`, body: [`One more place along, and all four letters agree. The pattern is in the text, starting at index 2.`], state: { key: `p5`, after: `p4`, row: yi2(2), piles: vi2, script: [...bi2, xi2(0, 2, `A = A`), xi2(1, 3, `B = B`), xi2(2, 4, `A = A`), xi2(3, 5, `C = C`)], found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`], say: { over: 3, text: `found at 2` } }, facts: Ci2(2, 9), lines: [4] }, { label: `Do not look twice`, kind: `Faster`, body: [`Nine comparisons, and some were wasted. When the first try failed, three letters had already matched, so the text there was known to be A B A. Starting at the next place could never have worked.`, `Smarter methods use what has already matched to jump straight to the next place that could. The best known, KMP, never moves backwards in the text.`], note: { title: `Cost`, icon: `bolt`, text: `Slide-and-retry is O(n × m) at worst. KMP is O(n + m).` }, state: { key: `p6`, row: yi2(2), piles: vi2, found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`], bands: [[2, 5]], say: { over: 2, text: `a jump of 2 would do` } }, facts: Ci2(2, 9, `With the jump: 8 comparisons.`) }] };
      Ti2 = [...`ABABAC`];
      Ei2 = [...`ABAC`];
      Di2 = { ...Object.fromEntries(Ti2.map((e2, t2) => [`t${t2}`, e2])), ...Object.fromEntries(Ei2.map((e2, t2) => [`p${t2}`, e2])) };
      Oi2 = Ti2.map((e2, t2) => [`t${t2}`]);
      ki2 = (e2) => Ti2.map((t2, n2) => n2 >= e2 && n2 < e2 + Ei2.length ? `p${n2 - e2}` : null);
      Ai2 = [Ei2.map((e2, t2) => ({ shift: `p${t2}` }))];
      ji2 = (e2, t2, n2) => ({ look: [`p${e2}`, `t${t2}`], note: n2 });
      Mi2 = `
find(text, pattern):
    table ← for each beginning of pattern, the length of
        its longest start, short of the whole, that is also its end
    m ← 0                          // letters matched so far
    for each letter c of text:
        while m > 0 and c ≠ pattern[m]:
            m ← table[m − 1]       // fall back, re-read nothing
        if c = pattern[m]: m ← m + 1
        if m = length of pattern: return found
    return not found
`;
      Ni2 = (e2, t2, n2) => ({ rows: [{ label: `Pattern starts at`, value: e2, active: true }, { label: `Letters compared`, value: t2 }, { label: `Fallback table`, detail: `for A, AB, ABA, ABAC`, chips: [0, 0, 1, 0].map((e3) => ({ text: e3, tone: e3 ? `best` : `` })) }], note: n2 });
      Pi2 = { id: `kmp`, title: `KMP Search`, createScene: (e2) => Kr(e2, { values: Di2, cells: Ti2.length, behind: { cells: Ti2.length } }), cards: [q, J(Mi2), Y(`The search`)], steps: [{ label: `Never look twice`, kind: `Problem`, body: [`The simple search found A B A C in this text with nine comparisons. Each time it failed it moved along one place and started the pattern again from its first letter, re-reading text it had already seen.`, `The <strong>Knuth–Morris–Pratt</strong> search, KMP, reads each letter of the text once and never goes back.`], state: { key: `k1`, row: ki2(0), piles: Oi2 }, facts: Ni2(0, 0) }, { label: `Three match, then a miss`, kind: `Step`, body: [`It begins the same way. A, B, A all match. The fourth letter does not: the pattern wants C and the text has B.`, `The simple search would now throw those three matches away.`], state: { key: `k2`, after: `k1`, row: ki2(0), piles: Oi2, script: [ji2(0, 0, `A = A`), ji2(1, 1, `B = B`), ji2(2, 2, `A = A`), ji2(3, 3, `C ≠ B`)], lit: [`p0`, `p1`, `p2`, `t0`, `t1`, `t2`], dim: [`p3`, `t3`], say: { over: 3, text: `C ≠ B` } }, facts: Ni2(0, 4), lines: [5, 6] }, { label: `What the matches already say`, kind: `Idea`, body: [`Three letters matched, so the text there is known to be A B A, without looking at it again. Could a match start one place along? It would need B to equal A. No.`, `Two places along? It would need A to equal A. Yes. That works because the matched part <strong>ends the way it begins</strong>: with an A.`], state: { key: `k3`, row: ki2(0), piles: Oi2, found: [`p0`, `p2`], lit: [`p1`, `t0`, `t1`, `t2`], dim: [`p3`, `t3`], say: { over: 1, text: `starts and ends with A` } }, facts: Ni2(0, 4, `ABA: its longest start that is also its end has length 1.`), lines: [2, 3] }, { label: `Slide so they line up`, kind: `Step`, body: [`So slide the pattern two places, putting its first A under the A that ended the match. That letter is already known to match. It is not compared again.`, `One of the pattern’s letters is accounted for before a single new comparison is made.`], state: { key: `k4`, after: `k3`, row: ki2(2), piles: Oi2, script: [...Ai2], found: [`p0`, `t2`], say: { over: 2, text: `known: no need to look` } }, facts: Ni2(2, 4), lines: [6, 7] }, { label: `Carry on from where the text stopped`, kind: `Found`, body: [`The text was at its fourth letter, and it stays there. Compare it with the pattern’s second letter: B = B. Then A = A, then C = C.`, `Found at place 2 with seven comparisons instead of nine, and no letter of the text read twice.`], state: { key: `k5`, after: `k4`, row: ki2(2), piles: Oi2, script: [ji2(1, 3, `B = B`), ji2(2, 4, `A = A`), ji2(3, 5, `C = C`)], found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`], say: { over: 3, text: `found at 2` } }, facts: Ni2(2, 7), lines: [8, 9] }, { label: `The table that makes it work`, kind: `Result`, body: [`How far to fall back depends only on the pattern, so it is worked out once, before the search. For every beginning of the pattern, note the length of its longest start that is also its end: A is 0, AB is 0, ABA is 1, ABAC is 0.`, `After a miss with m letters matched, keep table[m − 1] of them and carry on.`], note: { title: `Cost`, icon: `bolt`, text: `O(n + m) for a text of n letters and a pattern of m. The simple search is O(n × m) at worst.` }, state: { key: `k6`, row: ki2(2), piles: Oi2, found: [`p0`, `p1`, `p2`, `p3`, `t2`, `t3`, `t4`, `t5`] }, facts: Ni2(2, 7), lines: [2, 3] }] };
      Fi2 = 3;
      Ii2 = 4;
      Li2 = Object.fromEntries(Array.from({ length: 12 }, (e2, t2) => [`${Math.floor(t2 / Ii2)},${t2 % Ii2}`, t2]));
      Ri2 = (e2) => Array.from({ length: Ii2 }, (t2, n2) => `${e2},${n2}`);
      zi2 = (e2) => Array.from({ length: Fi2 }, (t2, n2) => `${n2},${e2}`);
      Bi2 = (e2, t2, n2) => ({ rows: [{ label: `Size`, value: `3 rows × 4 columns` }, { label: `Cell`, value: e2 }, { label: `Place in memory`, detail: `row × 4 + column`, value: t2, active: true }], note: n2 });
      Vi2 = { id: `matrices`, title: `2D Arrays`, createScene: (e2) => ci(e2, { rows: Fi2, cols: Ii2, across: [`0`, `1`, `2`, `3`], down: [`row 0`, `row 1`, `row 2`] }), cards: [q, Y(`Finding a cell`)], steps: [{ label: `Rows and columns`, kind: `Concept`, body: [`An array has one index. A <strong>matrix</strong>, or 2D array, has two: a row and a column. Images, game boards, spreadsheets and maps are all stored this way.`, `This one has 3 rows and 4 columns: twelve cells.`], state: { values: Li2 }, facts: Bi2(`–`, `–`) }, { label: `Two numbers find a cell`, kind: `Access`, body: [`Give a row and a column and you have the cell: row 1, column 2. As with a plain array, nothing is searched. It is still O(1).`], state: { values: Li2, lit: [...Ri2(1), ...zi2(2)], found: [`1,2`], say: { at: `1,2`, text: `row 1, column 2` } }, facts: Bi2(`1, 2`, 6) }, { label: `Really one long row`, kind: `Storage`, body: [`Memory has no second dimension. The rows are simply laid end to end: row 0, then row 1, then row 2.`, `So a cell’s real position is <strong>row × width + column</strong>. Row 1, column 2 is at 1 × 4 + 2 = 6, which is the number written on it.`], state: { values: Li2, lit: Ri2(1), say: { at: `1,3`, text: `row 1 is 4 to 7` } }, facts: Bi2(`1, 2`, 6, `The number in each cell is its place in memory.`) }, { label: `Which way you walk matters`, kind: `Traverse`, body: [`Walking along a row visits cells that sit side by side in memory. Walking down a column jumps four places each time.`, `Both visit every cell, but on a large matrix the row-by-row walk can be several times faster, because computers read memory in neighbouring chunks.`], note: { title: `Rule of thumb`, text: `Loop over rows on the outside, columns on the inside.` }, state: { values: Li2, lit: zi2(2), say: { at: `1,2`, text: `every fourth cell` } }, facts: Bi2(`column 2`, `2, 6, 10`) }, { label: `Neighbours`, kind: `Pattern`, body: [`A cell’s neighbours are one step away in each direction: up, down, left, right. Add or subtract 1 from the row or the column.`, `That turns a grid into a graph without storing a single edge, which is how mazes, flood fills and many dynamic-programming tables are handled.`], state: { values: Li2, lit: [`0,1`, `2,1`, `1,0`, `1,2`], found: [`1,1`], say: { at: `1,1`, text: `four neighbours` } }, facts: Bi2(`1, 1`, 5, `Check the edges: corner cells have only two.`) }] };
      Q2 = { w: 80, d: 52, h: 42, split: 51 };
      Hi2 = { x: 65.5, y: 26 };
      Ui2 = { x: 15, y: 26 };
      Wi2 = (e2) => Math.round(e2 * 100) / 100;
      Ki2 = { w: 96, d: 52, h: 42, cell: 22 };
      qi2 = { next: { socket: { x: 85, y: 38 }, landing: { x: 4, y: 38 }, stand: { x: 13, y: 38 }, nothing: { x: Ki2.w + 34, y: 38 } }, back: { socket: { x: 11, y: 14 }, landing: { x: Ki2.w - 4, y: 14 }, stand: { x: Ki2.w - 13, y: 14 }, nothing: { x: -34, y: 14 } } };
      Yi2 = -30;
      Xi2 = 137.5;
      Zi2 = { x: -55, y: -110, d: 220, r: 14 };
      Qi2 = (e2) => 82.5 + e2 * Xi2;
      $i2 = Q2.h;
      ea2 = { y: -96.25, z: 12 };
      ta2 = { node: Gi2, w: Q2.w, mid: Q2.split / 2, label: `LINKED LIST`, lanes: { ptr: { socket: Hi2, landing: Ui2, stand: Ui2, nothing: { x: Q2.w + 34, y: Hi2.y } } }, lead: 0, view: [0, 0, 793, 426], origin: [160, 96] };
      na2 = { node: Ji2, w: Ki2.w, mid: Ki2.w / 2, label: `DOUBLY LINKED LIST`, lanes: { ptr: qi2.next, bak: qi2.back }, lead: 41.25, view: [0, 0, 868, 426], origin: [197, 96] };
      ra2 = { ease: `drop`, dur: 540, land: 0.12 };
      ia2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      aa2 = { ease: `inOut`, dur: 720 };
      oa2 = { ease: `back`, dur: 700, delay: 140 };
      sa2 = 620;
      ca2 = 300;
      la2 = `self`;
      ua2 = (...e2) => e2.filter(Boolean).join(` `);
      da2 = (e2, t2, n2) => e2.map((e3, r2) => e3 + (t2[r2] - e3) * n2);
      fa2 = (e2, t2) => 300 + (e2 + t2) / 4;
      pa2 = (e2, { x: t2, y: n2 }) => [e2.props.x + t2, e2.props.y + n2, e2.props.z + $i2 + e2.offset.dz];
      va2 = { a: `12`, b: `27`, c: `45`, n: `33` };
      ya2 = { n: 192.5, b: 55 };
      ba2 = { a: `0x2C`, b: `0x58`, c: `0x14`, n: `0x70` };
      xa2 = (e2, t2, n2 = {}) => ({ head: ba2.a, rows: [`c`, `a`, `b`, `n`].filter((t3) => t3 in e2).map((r2) => ({ addr: ba2[r2], value: va2[r2], next: e2[r2] ? ba2[e2[r2]] : null, order: t2.includes(r2) ? `${t2.indexOf(r2) + 1}` : null, mark: n2[r2] })) });
      Sa2 = `
node:
    value
    next → the node after it, or nothing

get(head, k):
    cur ← head
    repeat k times:
        cur ← cur.next
    return cur

insert_after(prev, value):
    node ← a new node holding value
    node.next ← prev.next
    prev.next ← node

delete_after(prev):
    prev.next ← prev.next.next
`;
      Ca2 = { a: `b`, b: `c`, c: null };
      wa2 = { id: `linked-lists`, title: `Singly Linked Lists`, createScene: (e2) => ga2(e2, va2), cards: [q, _a2, J(Sa2)], steps: [{ label: `A chain of nodes`, kind: `Concept`, body: [`A linked list keeps each value in its own <strong>node</strong>. Next to the value, the node stores a pointer to the node that comes after it.`, `The list itself only remembers where the first node is: the <strong>head</strong>. The last node points at nothing.`, `The beads show the order the list is read in: from the head, along one pointer after another.`], note: { title: `Picture it`, text: `A treasure hunt. Each clue tells you where to find the next one.` }, state: { row: [`a`, `b`, `c`], next: Ca2, head: `a` }, memory: xa2(Ca2, [`a`, `b`, `c`]), lines: [1, 2, 3] }, { label: `Follow the pointers`, kind: `Traversal`, body: [`Nodes have no index numbers. To reach the third one you start at the head and hop along the pointers, one node at a time.`, `Look at the table: the nodes are not even next to each other in memory. Only the pointers put them in order.`], note: { title: `Cost`, icon: `bolt`, text: `Reaching item k takes k hops: O(n). An array jumps straight there.` }, state: { row: [`a`, `b`, `c`], next: Ca2, head: `a`, walk: [`a`, `b`, `c`] }, memory: xa2(Ca2, [`a`, `b`, `c`], { c: `here` }), lines: [5, 6, 7, 8, 9] }, { label: `A new node`, kind: `Insert · 1 of 3`, body: [`Let’s add <strong>33</strong> after 27. First make a node for it.`, `It can live anywhere in memory. Nothing points at it yet, so it is not part of the list: it hangs off to one side, and the beads go straight past.`], note: { title: `Notice`, text: `Nobody had to make room for it. The other nodes stay exactly where they are.` }, state: { row: [`a`, `b`, `c`], off: { n: ya2.n }, next: Ca2, head: `a`, prev: `b` }, memory: xa2({ ...Ca2, n: null }, [`a`, `b`, `c`], { n: `new` }), lines: [12] }, { label: `Point it forward`, kind: `Insert · 2 of 3`, body: [`Copy 27’s pointer into the new node, so that 33 points at 45.`, `The list still runs 12 → 27 → 45. Nothing is broken, and nothing can see 33 yet.`], note: { title: `Order matters`, icon: `alert`, text: `Do this first. Re-point 27 first and you lose the only way to reach 45.` }, state: { row: [`a`, `b`, `c`], off: { n: ya2.n }, next: { ...Ca2, n: `c` }, head: `a`, prev: `b`, fresh: [`n`] }, memory: xa2({ ...Ca2, n: `c` }, [`a`, `b`, `c`], { n: `next` }), lines: [13] }, { label: `Re-link`, kind: `Insert · 3 of 3`, body: [`Now point 27 at the new node. 33 is part of the list, so it takes its place in line: 12 → 27 → 33 → 45.`, `The drawing makes room for it, but look at the table: no node changed address. Two pointer writes did it all. An array would have had to move 45 in memory.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) once you are standing at the spot.` }, state: { row: [`a`, `b`, `n`, `c`], next: { a: `b`, b: `n`, n: `c`, c: null }, head: `a`, prev: `b`, fresh: [`b`] }, memory: xa2({ a: `b`, b: `n`, n: `c`, c: null }, [`a`, `b`, `n`, `c`], { b: `next` }), lines: [14] }, { label: `Delete by bypass`, kind: `Delete`, body: [`To remove 27, point the node before it straight past it: 12 now points at 33.`, `27 still points at 33, but nothing points at 27. It drops out of the line, and the list closes up without it.`], note: { title: `Cost`, icon: `bolt`, text: `One pointer write: O(1), again once you are at the spot.` }, state: { row: [`a`, `n`, `c`], off: { b: ya2.b }, next: { a: `n`, b: `n`, n: `c`, c: null }, head: `a`, prev: `a`, fresh: [`a`], dead: [`b`] }, memory: xa2({ a: `n`, b: `n`, n: `c`, c: null }, [`a`, `n`, `c`], { a: `next`, b: `dead` }), lines: [17] }, { label: `What you trade`, kind: `Recap`, body: [`The unreachable node drifts off to be cleaned up, and the list is 12 → 33 → 45.`, `Linked lists make adding and removing cheap. They pay for it with slow lookups and one extra pointer per item.`], note: { title: `Rule of thumb`, text: `Lots of inserting and removing in the middle: linked list. Lots of “give me item k”: array.` }, state: { row: [`a`, `n`, `c`], next: { a: `n`, n: `c`, c: null }, head: `a` }, memory: xa2({ a: `n`, n: `c`, c: null }, [`a`, `n`, `c`]) }] };
      Ta2 = { a: `12`, b: `20`, c: `27`, d: `33` };
      Ea2 = { row: [`a`, `b`, `c`], next: { a: `b`, b: `c`, c: null }, back: { a: null, b: `a`, c: `b` }, head: `a`, tail: `c` };
      Da2 = `
walk_back():
    cur ← tail
    while cur is not nothing:
        visit cur
        cur ← cur.prev

remove(node):
    node.prev.next ← node.next
    node.next.prev ← node.prev

push_back(x):
    make a node n holding x
    n.prev ← tail
    tail.next ← n
    tail ← n
`;
      Oa2 = [[`Walk backwards`, `cannot`, `can`], [`Remove a node you hold`, `O(n)`, `O(1)`], [`Add or remove at the tail`, `O(n)`, `O(1)`], [`Pointers in every node`, `1`, `2`]];
      ka2 = (e2, t2 = `Left: singly linked. Right: doubly linked.`) => ({ rows: Oa2.map(([t3, n2, r2], i) => ({ label: t3, active: i === e2, chips: [{ text: n2, tone: `quiet` }, { text: r2, tone: i === 3 ? `` : `best` }] })), note: t2 });
      Aa2 = { id: `doubly-linked-lists`, title: `Doubly Linked Lists`, createScene: (e2) => ga2(e2, Ta2, { double: true }), cards: [q, J(Da2), Y(`Singly or doubly`)], steps: [{ label: `A pointer each way`, kind: `Concept`, body: [`A singly linked node knows only what comes after it. A <strong>doubly linked</strong> node keeps a second pointer, <em>prev</em>, to the node before.`, `The list also remembers both ends: <em>head</em> and <em>tail</em>. Now it can be read in either direction.`], note: { title: `Picture it`, text: `A train where every carriage is coupled to the one in front and the one behind.` }, state: Ea2, facts: ka2(null) }, { label: `Walk it backwards`, kind: `Traverse`, body: [`Start at the tail and follow the prev pointers: 27, then 20, then 12.`, `A singly linked list cannot do this at all. Its pointers only lead one way.`], state: { ...Ea2, walk: [`c`, `b`, `a`] }, facts: ka2(0), lines: [2, 3, 4, 5] }, { label: `Holding a node`, kind: `Problem`, body: [`Suppose you already have hold of 20, and want it out of the list.`, `With one pointer per node you would be stuck: removing it means changing the node <em>before</em> it, and the only way to find that is to walk from the head.`], state: { ...Ea2, walk: [`b`] }, facts: ka2(1) }, { label: `Unhook it both sides`, kind: `Remove`, body: [`Here 20 knows both its neighbours. Tell the one before to skip ahead, and the one after to skip back: two pointers rewritten, no walking.`, `Nothing points at 20 any more, so it is out of the list, and the list closes up.`], note: { title: `Cost`, icon: `bolt`, text: `O(1), wherever the node is. At either end, head or tail moves instead.` }, state: { row: [`a`, `c`], off: { b: 61.875 }, next: { a: `c`, b: `c`, c: null }, back: { a: null, b: `a`, c: `a` }, head: `a`, tail: `c`, dead: [`b`], fresh: [`a`], freshBack: [`c`] }, facts: ka2(1), lines: [7, 8, 9] }, { label: `Add at the tail`, kind: `Insert`, body: [`The tail pointer makes the far end as easy to reach as the near one. To add 33, hook it to the old tail both ways and move tail along.`, `Removing the last node is just as quick, because the tail knows what is before it.`], state: { row: [`a`, `c`, `d`], next: { a: `c`, c: `d`, d: null }, back: { a: null, c: `a`, d: `c` }, head: `a`, tail: `d`, fresh: [`c`], freshBack: [`d`] }, facts: ka2(2), lines: [11, 12, 13, 14, 15] }, { label: `What it costs`, kind: `Trade-off`, body: [`None of this is free. Every node carries a second pointer, and every change has more pointers to keep right: miss one and the list reads differently forwards and backwards.`, `Use one when you need to move both ways or remove from the middle: browser history, undo and redo, caches that drop the oldest entry.`], note: { title: `Rule of thumb`, text: `Singly linked when you only ever go forwards. Doubly linked when you do not.` }, state: { row: [`a`, `c`, `d`], next: { a: `c`, c: `d`, d: null }, back: { a: null, c: `a`, d: `c` }, head: `a`, tail: `d` }, facts: ka2(3) }] };
      ja2 = -30;
      Ma2 = Q2.h;
      Na2 = 220;
      Pa2 = -34;
      Fa2 = { ease: `drop`, dur: 540, land: 0.12 };
      Ia2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      La2 = { ease: `back`, dur: 700, delay: 140 };
      Ra2 = 460;
      za2 = 240;
      Ba2 = 1400;
      Va2 = (e2) => Math.round(e2 * 100) / 100;
      Wa2 = { labels: { a: `3`, b: `8`, c: `12`, d: `20`, e: `27` }, pitch: 110, cursors: { slow: { level: 0, pace: 1, runner: `runner--quiet` }, fast: { level: 1, pace: 2, runner: ``, tone: `tag--coral` } } };
      Ga2 = { a: `b`, b: `c`, c: `d`, d: `e`, e: null };
      Ka2 = { ...Ga2, e: `b` };
      qa2 = `
middle(head):
    slow ← head
    fast ← head
    while fast can make two more hops:
        slow ← slow.next
        fast ← fast.next.next
    return slow

has_loop(head):
    slow ← head
    fast ← head
    while fast can make two more hops:
        slow ← slow.next
        fast ← fast.next.next
        if slow = fast: return yes
    return no                // fast ran off the end
`;
      Ja2 = (e2, t2, n2) => ({ rows: [{ label: `slow is on`, detail: `${e2[1]} hop${e2[1] === 1 ? `` : `s`}`, value: e2[0] }, { label: `fast is on`, detail: `${t2[1]} hop${t2[1] === 1 ? `` : `s`}`, value: t2[0], active: true }], note: n2 });
      Ya2 = { id: `fast-slow`, title: `Fast & Slow Pointers`, createScene: (e2) => Ua2(e2, Wa2), cards: [q, J(qa2), Y(`The two cursors`)], steps: [{ label: `Two cursors, two speeds`, kind: `Concept`, body: [`A linked list has no indexes and does not know its own length. To find its middle you could walk it once to count, then again to the halfway point.`, `Or send <strong>two cursors</strong> down it together: <em>slow</em> takes one hop at a time, <em>fast</em> takes two.`], note: { title: `Also known as`, text: `The tortoise and the hare.` }, state: { next: Ga2, head: `a`, cursors: { slow: `a`, fast: `a` } }, facts: Ja2([3, 0], [3, 0], `Both start at the head.`), lines: [2, 3] }, { label: `One round`, kind: `Step`, body: [`In each round slow follows one pointer and fast follows two.`, `After one round slow is on 8 and fast is on 12. Fast is always twice as far from the head as slow.`], state: { next: Ga2, head: `a`, cursors: { slow: `b`, fast: `c` }, hops: { slow: [`a`, `b`], fast: [`a`, `b`, `c`] } }, facts: Ja2([8, 1], [12, 2]), lines: [5, 6] }, { label: `The middle`, kind: `Result`, body: [`Another round, and fast is on the last node: it cannot make two more hops, so the walk stops.`, `Fast has covered the whole list. Slow has covered half of it, so slow is standing on the <strong>middle</strong>.`], note: { title: `Cost`, icon: `bolt`, text: `One pass, no counting, and only two cursors of extra memory.` }, state: { next: Ga2, head: `a`, cursors: { slow: `c`, fast: `e` }, hops: { slow: [`b`, `c`], fast: [`c`, `d`, `e`] }, found: `c`, say: { at: `c`, text: `the middle` } }, facts: Ja2([12, 2], [27, 4], `Fast went twice as far.`), lines: [4, 7] }, { label: `A list with a loop`, kind: `Problem`, body: [`Now a bug: the last node points back into the list instead of at nothing. There is no end any more.`, `Anything that walks this list “until null” will go round for ever. How can a program tell, without remembering every node it has seen?`], state: { next: Ka2, head: `a`, cursors: { slow: `a`, fast: `a` }, flow: true }, facts: Ja2([3, 0], [3, 0], `Back at the head, ready to try.`) }, { label: `Send them round`, kind: `Step`, body: [`Use the same two cursors. After two rounds slow is on 12 and fast is on 27, just as before.`, `Last time the walk ended here. This time fast still has somewhere to go.`], state: { next: Ka2, head: `a`, cursors: { slow: `c`, fast: `e` }, hops: { slow: [`a`, `b`, `c`], fast: [`a`, `b`, `c`, `d`, `e`] } }, facts: Ja2([12, 2], [27, 4]), lines: [12, 13, 14] }, { label: `Fast comes up behind`, kind: `Step`, body: [`Fast follows the pointer round the back and lands on 12, where slow has just left: slow is one node ahead, on 20.`, `Inside a loop there is no “ahead” for long. Each round fast gains one node on slow.`], state: { next: Ka2, head: `a`, cursors: { slow: `d`, fast: `c` }, hops: { slow: [`c`, `d`], fast: [`e`, `b`, `c`] } }, facts: Ja2([20, 3], [12, 6], `Fast is one node behind slow.`), lines: [13, 14] }, { label: `They meet`, kind: `Result`, body: [`One more round and they are on the same node. Two cursors moving forward at different speeds can only meet if the list bends back on itself: <strong>there is a loop</strong>.`, `If there were none, fast would simply have reached the end, as it did before.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) time and no extra memory. Remembering every visited node would cost O(n) memory.` }, state: { next: Ka2, head: `a`, cursors: { slow: `e`, fast: `e` }, hops: { slow: [`d`, `e`], fast: [`c`, `d`, `e`] }, found: `e`, say: { at: `e`, text: `they meet: a loop` } }, facts: Ja2([27, 4], [27, 8], `Same node: the list has a loop.`), lines: [15] }] };
      Xa2 = { labels: { a: `12`, b: `20`, c: `27`, d: `33` }, lead: 110, cursors: { prev: {}, cur: { tone: `tag--coral` }, next: {} } };
      Za2 = (e2, t2, n2, r2) => ({ a: e2, b: t2, c: n2, d: r2 });
      Qa2 = `
reverse(head):
    prev ← nothing
    cur ← head
    while cur is not nothing:
        next ← cur.next      // remember the rest
        cur.next ← prev      // turn the pointer round
        prev ← cur           // step along
        cur ← next
    return prev              // the new head
`;
      $a2 = (e2, t2, n2) => ({ rows: [{ label: `Turned round`, value: e2, active: e2 !== `nothing yet` }, { label: `Still to do`, value: t2 }], note: n2 });
      eo2 = { id: `reversing-a-list`, title: `Reversing a List`, createScene: (e2) => Ua2(e2, Xa2), cards: [q, J(Qa2), Y(`Two halves`)], steps: [{ label: `Turn every pointer round`, kind: `Problem`, body: [`This list reads 12, 20, 27, 33. Reverse it, so it reads 33, 27, 20, 12.`, `With an array you would swap values. With a linked list the nodes can stay exactly where they are: only the <strong>pointers</strong> need to turn round.`], state: { next: Za2(`b`, `c`, `d`, null), head: `a`, flow: true }, facts: $a2(`nothing yet`, `12 → 20 → 27 → 33`) }, { label: `Three cursors`, kind: `Setup`, body: [`Turning 12’s pointer round would cut off the rest of the list, so first take hold of it: <em>next</em> remembers the node after <em>cur</em>.`, `<em>prev</em> is what cur should point at instead. For the first node that is nothing at all: it will be the new end.`], note: { title: `Watch out`, icon: `alert`, text: `Forget to save next and the rest of the list is unreachable the moment you rewrite the pointer.` }, state: { next: Za2(`b`, `c`, `d`, null), head: `a`, cursors: { prev: `before`, cur: `a`, next: `b` } }, facts: $a2(`nothing yet`, `12 → 20 → 27 → 33`), lines: [2, 3, 5] }, { label: `Turn the pointer`, kind: `Rewrite`, body: [`Now it is safe. <strong>cur.next ← prev</strong>: 12 stops pointing at 20 and points back at nothing.`, `The list is in two pieces for the moment, and the cursors are holding one end of each.`], state: { next: Za2(null, `c`, `d`, null), head: `a`, cursors: { prev: `before`, cur: `a`, next: `b` }, fresh: [`a`] }, facts: $a2(`12`, `20 → 27 → 33`), lines: [6] }, { label: `Step along`, kind: `Advance`, body: [`All three cursors move one node on: prev takes cur’s place, cur takes next’s, and next looks one further.`, `Everything behind cur is already reversed. Everything from cur onwards is untouched.`], state: { next: Za2(null, `c`, `d`, null), head: `a`, cursors: { prev: `a`, cur: `b`, next: `c` } }, facts: $a2(`12`, `20 → 27 → 33`), lines: [7, 8, 5] }, { label: `Again`, kind: `Rewrite`, body: [`The same two moves. 20’s pointer swings back to 12, then the cursors step along.`, `One node joins the reversed part each time.`], state: { next: Za2(null, `a`, `d`, null), head: `a`, cursors: { prev: `b`, cur: `c`, next: `d` }, fresh: [`b`] }, facts: $a2(`20 → 12`, `27 → 33`), lines: [5, 6, 7, 8] }, { label: `And again`, kind: `Rewrite`, body: [`27 now points back at 20. Looking ahead, next finds nothing after 33: one node to go.`], state: { next: Za2(null, `a`, `b`, null), head: `a`, cursors: { prev: `c`, cur: `d`, next: `after` }, fresh: [`c`] }, facts: $a2(`27 → 20 → 12`, `33`), lines: [5, 6, 7, 8] }, { label: `Off the end`, kind: `Rewrite`, body: [`33 turns to point at 27, and cur steps off the end of the list. There is nothing left to turn round, so the loop stops.`, `prev is standing on 33: the last node that was handled.`], state: { next: Za2(null, `a`, `b`, `c`), head: `a`, cursors: { prev: `d`, cur: `after` }, fresh: [`d`] }, facts: $a2(`33 → 27 → 20 → 12`, `nothing`), lines: [4, 6, 7, 8] }, { label: `A new head`, kind: `Result`, body: [`One thing is still wrong: head points at 12, which is now the end. Move it to where prev is.`, `The list reads 33, 27, 20, 12. No node moved and none was copied: one pass, and three cursors of extra memory.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) time, O(1) extra space.` }, state: { next: Za2(null, `a`, `b`, `c`), head: `d`, flow: true }, facts: $a2(`33 → 27 → 20 → 12`, `nothing`, `Reversed in place.`), lines: [9] }] };
      to2 = { a1: `1`, a4: `4`, a6: `6`, b2: `2`, b3: `3`, b5: `5` };
      no2 = `
merge(a, b):
    tail ← a dummy node before the result
    while both lists have nodes:
        take whichever front node is smaller
        tail.next ← that node
        tail ← that node
    tail.next ← whatever list is left
    return the node after the dummy
`;
      ro2 = (e2, t2, n2, r2) => ({ rows: [{ label: `Merged so far`, chips: e2.length ? e2.map((e3) => ({ text: e3, tone: `best` })) : [{ text: `nothing yet`, tone: `quiet` }], active: true }, { label: `Front of list A`, value: t2 }, { label: `Front of list B`, value: n2 }], note: r2 });
      io2 = { id: `merge-sorted-lists`, title: `Merging Sorted Lists`, createScene: (e2) => ga2(e2, to2), cards: [q, J(no2), Y(`The merge`)], steps: [{ label: `Two lists into one`, kind: `Problem`, body: [`Two linked lists, each already in order: 1, 4, 6 in front and 2, 3, 5 behind. Combine them into one sorted list.`, `With arrays this needs a third array to copy into. With linked lists, no node is copied or moved in memory. Only pointers change.`], state: { row: [`a1`, `a4`, `a6`], off: { b2: 68.75, b3: 206.25, b5: 343.75 }, next: { a1: `a4`, a4: `a6`, a6: null, b2: `b3`, b3: `b5`, b5: null }, head: `a1` }, facts: ro2([], 1, 2) }, { label: `Compare the fronts`, kind: `Step`, body: [`Both lists are sorted, so the smallest node overall is at the front of one of them. 1 is smaller than 2: it becomes the head of the result.`], state: { row: [`a1`, `a4`, `a6`], off: { b2: 68.75, b3: 206.25, b5: 343.75 }, next: { a1: `a4`, a4: `a6`, a6: null, b2: `b3`, b3: `b5`, b5: null }, head: `a1`, walk: [`a1`] }, facts: ro2([1], 4, 2), lines: [3, 4] }, { label: `Splice the smaller one in`, kind: `Step`, body: [`Now the fronts are 4 and 2. 2 is smaller, so it comes next: point 1 at 2, and 2 on to whatever follows.`, `Two pointers were rewritten. The node itself is the same node it always was.`], state: { row: [`a1`, `b2`, `a4`, `a6`], off: { b3: 206.25, b5: 343.75 }, next: { a1: `b2`, b2: `a4`, a4: `a6`, a6: null, b3: `b5`, b5: null }, head: `a1`, fresh: [`a1`, `b2`] }, facts: ro2([1, 2], 4, 3), lines: [5, 6] }, { label: `Again`, kind: `Step`, body: [`4 against 3: 3 is next. It goes in after 2.`], state: { row: [`a1`, `b2`, `b3`, `a4`, `a6`], off: { b5: 481.25 }, next: { a1: `b2`, b2: `b3`, b3: `a4`, a4: `a6`, a6: null, b5: null }, head: `a1`, fresh: [`b2`, `b3`] }, facts: ro2([1, 2, 3], 4, 5), lines: [4, 5, 6] }, { label: `Whichever is smaller`, kind: `Step`, body: [`4 against 5: this time the node already in line wins, and nothing needs rewiring. Then 6 against 5: 5 goes in before 6.`], state: { row: [`a1`, `b2`, `b3`, `a4`, `b5`, `a6`], next: { a1: `b2`, b2: `b3`, b3: `a4`, a4: `b5`, b5: `a6`, a6: null }, head: `a1`, fresh: [`a4`, `b5`] }, facts: ro2([1, 2, 3, 4, 5], 6, `–`), lines: [4, 5, 6] }, { label: `One list`, kind: `Result`, body: [`When one list runs out, the rest of the other is already in order and already linked: attach it and stop.`, `Six nodes, one pass, and not one of them was copied. This is the merge step of merge sort, done on a linked list.`], note: { title: `Cost`, icon: `bolt`, text: `O(n + m) time and O(1) extra space.` }, state: { row: [`a1`, `b2`, `b3`, `a4`, `b5`, `a6`], next: { a1: `b2`, b2: `b3`, b3: `a4`, a4: `b5`, b5: `a6`, a6: null }, head: `a1` }, facts: ro2([1, 2, 3, 4, 5, 6], `–`, `–`), lines: [7, 8] }] };
      ao2 = { a: `A`, b: `B`, c: `C`, d: `D` };
      oo2 = (e2) => ({ next: Object.fromEntries(e2.map((t2, n2) => [t2, e2[n2 + 1] ?? null])), back: Object.fromEntries(e2.map((t2, n2) => [t2, e2[n2 - 1] ?? null])) });
      so2 = (e2, t2 = {}) => ({ row: e2, ...oo2(e2), head: e2[0], tail: e2[e2.length - 1], ...t2 });
      co2 = `
get(key):
    node ← map[key]          // straight to it
    unhook node, put it at the front
    return node.value

put(key, value):
    if the cache is full:
        remove the node at the back, and its key from the map
    put a new node at the front
    map[key] ← that node
`;
      lo2 = (e2, t2, n2) => ({ rows: [{ label: `In the map`, chips: e2.map((e3) => ({ text: e3 })) }, { label: `Recently used`, detail: `newest first`, chips: t2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })), active: true }, { label: `Room`, value: `${e2.length} of 3` }], note: n2 });
      uo2 = { id: `lru-cache`, title: `LRU Cache`, createScene: (e2) => ga2(e2, ao2, { double: true }), cards: [q, J(co2), Y(`The cache`)], steps: [{ label: `A cache with a limit`, kind: `Problem`, body: [`A cache keeps recent answers to hand so they need not be worked out again. It has limited room, so when it is full something must go. A good rule: throw out whatever was used <strong>least recently</strong>.`, `This list holds three entries in order of use. The head is the newest, the tail the one that has gone longest untouched.`], state: so2([`c`, `b`, `a`]), facts: lo2([`A`, `B`, `C`], [`C`, `B`, `A`]) }, { label: `Find it at once`, kind: `Get`, body: [`Ask for A. Walking the list to find it would be O(n). So beside the list there is a <strong>hash map</strong> from each key to its node, and the map goes straight there.`], state: so2([`c`, `b`, `a`], { walk: [`a`] }), facts: lo2([`A`, `B`, `C`], [`C`, `B`, `A`], `The map points at A’s node.`), lines: [2] }, { label: `Unhook it`, kind: `Get`, body: [`A has just been used, so it is no longer the oldest. Take it out of its place: because the list is doubly linked, that is two pointer changes, with no searching.`], state: { row: [`c`, `b`], off: { a: 275 }, next: { c: `b`, b: null, a: null }, back: { c: null, b: `c`, a: `b` }, head: `c`, tail: `b`, fresh: [`b`] }, facts: lo2([`A`, `B`, `C`], [`C`, `B`]), lines: [3] }, { label: `To the front`, kind: `Get`, body: [`Put it back at the head. The list is in order of use again, and B is now the one at risk.`], state: so2([`a`, `c`, `b`], { fresh: [`a`], freshBack: [`c`] }), facts: lo2([`A`, `B`, `C`], [`A`, `C`, `B`]), lines: [3, 4] }, { label: `Full: evict the oldest`, kind: `Put`, body: [`Now store D. There is no room, so the least recently used entry goes: whatever is at the tail. That is B. Its key is removed from the map too.`], state: { row: [`a`, `c`], off: { b: 275 }, next: { a: `c`, c: null, b: null }, back: { a: null, c: `a`, b: `c` }, head: `a`, tail: `c`, dead: [`b`], fresh: [`c`] }, facts: lo2([`A`, `C`], [`A`, `C`], `B has been evicted.`), lines: [7, 8] }, { label: `Two structures, one job`, kind: `Result`, body: [`D goes in at the head. Neither structure could do this alone: the map finds an entry instantly but has no order, and the list keeps the order but cannot find anything quickly.`, `Together, every operation is a lookup and a few pointer changes.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) for get and for put, however big the cache is.` }, state: so2([`d`, `a`, `c`], { fresh: [`d`], freshBack: [`a`] }), facts: lo2([`A`, `C`, `D`], [`D`, `A`, `C`]), lines: [9, 10] }] };
      fo2 = -40;
      po2 = { w: 80, d: 80, h: 41 };
      mo2 = 53;
      ho2 = 54;
      go2 = { at: 46, side: 96 };
      _o2 = 12;
      vo2 = 222;
      yo2 = { side: 110, h: 26, r: 9 };
      bo2 = { x: -192.5, y: 55 };
      xo2 = { x: 275, y: 55 };
      So2 = fo2 + yo2.h;
      Co2 = (yo2.side - po2.w) / 2;
      wo2 = [0, -8, 664, 484];
      To2 = [342, 194];
      Eo2 = [{ id: `push`, label: `Push (x)`, icon: `plus` }, { id: `pop`, label: `Pop ()`, icon: `minus` }, { id: `top`, label: `Top ()`, icon: `eye` }, { id: `size`, label: `Size ()`, icon: `hash` }, { id: `empty`, label: `Empty ()`, icon: `square` }];
      Do2 = { dur: 900, arc: 64, ease: `inOut`, land: 0.11 };
      Oo2 = { ease: `drop`, dur: 540, land: 0.12 };
      ko2 = { appear: 320, wait: 90, clear: 520 };
      Ao2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      jo2 = (...e2) => e2.filter(Boolean).join(` `);
      Mo2 = (e2) => Math.round(e2 * 10) / 10;
      Io2 = { b10: `10`, b20: `20`, b30: `30`, b40: `40`, f1: `main()`, f2: `load()`, f3: `parse()` };
      Lo2 = { id: `stacks`, title: `Stacks`, createScene: (e2) => Fo2(e2, Io2), cards: [q, J(`
push(x):
    put x on top

pop():
    if the stack is empty: error
    take the top item off
    return it

top():
    return the top item, leaving it there

empty():
    return whether nothing is left
`)], steps: [{ label: `What is a stack?`, kind: `Concept`, body: [`A stack is a pile. You can add to the top and take from the top, and that is all.`, `So the last item you put on is the first one you get back: <strong>LIFO</strong>, last in, first out.`], note: { title: `Picture it`, text: `A pile of plates. Nobody pulls one out from the middle.` }, state: { stack: [`b10`, `b20`, `b30`], inbox: `b40` } }, { label: `Push`, kind: `Operation`, body: [`<strong>push(x)</strong> puts a new item on top. Here 40 leaves the input tray and lands on the pile.`, `Nothing underneath has to move, so a push costs the same whether the stack holds three items or three million.`], note: { title: `Cost`, icon: `bolt`, text: `O(1): one step, however tall the stack is.` }, state: { stack: [`b10`, `b20`, `b30`, `b40`], op: `push` }, lines: [1, 2] }, { label: `Top`, kind: `Operation`, body: [`<strong>top()</strong> tells you what is on top without taking it off. You will also see it called <em>peek</em>.`, `The stack is exactly as it was afterwards.`], note: { title: `Cost`, icon: `bolt`, text: `O(1): the top is always in the same place.` }, state: { stack: [`b10`, `b20`, `b30`, `b40`], op: `top`, peek: true, say: { top: `top() → 40` } }, lines: [9, 10] }, { label: `Pop`, kind: `Operation`, body: [`<strong>pop()</strong> removes the top item and hands it back. It is the only way to take anything out of a stack.`, `40 was the last block in, so it is the first one out.`], note: { title: `Watch out`, icon: `alert`, text: `Popping an empty stack is an error. Check empty() first.` }, state: { stack: [`b10`, `b20`, `b30`], out: [`b40`], op: `pop`, say: { out: `pop() → 40` } }, lines: [4, 5, 6, 7] }, { label: `Last in, first out`, kind: `Idea`, body: [`Pop again and 30 comes out. The blocks went in as 10, 20, 30, 40 and they are leaving as 40, 30, …`, `A stack always gives things back in the reverse of the order they arrived.`], note: { title: `Notice`, text: `To reach 10 at the bottom, everything above it has to come off first.` }, state: { stack: [`b10`, `b20`], out: [`b40`, `b30`], op: `pop`, say: { out: `pop() → 30` } }, lines: [4, 5, 6, 7] }, { label: `Where you meet them`, kind: `In practice`, body: [`Each time a function calls another, the computer pushes a frame onto the <strong>call stack</strong>. When the function returns, its frame is popped and the caller carries on.`, `Undo history and the browser’s Back button work the same way.`], note: { title: `By the way`, text: `“Stack overflow” is this stack running out of room, usually from recursion that never stops.` }, state: { stack: [`f1`, `f2`, `f3`], cascade: true } }] };
      Ro2 = { round: `(`, square: `[` };
      zo2 = [`(`, `[`, `]`, `)`];
      Bo2 = `
balanced(text):
    for each character c:
        if c opens a bracket: push it
        if c closes one:
            if the stack is empty: return no
            if the top does not match c: return no
            pop
    return whether the stack is empty
`;
      Vo2 = (e2, t2) => ({ rows: [{ label: `Input`, chips: zo2.map((t3, n2) => ({ text: t3, tone: n2 < e2 ? `quiet` : n2 === e2 ? `best` : `` })), active: true }, { label: `Characters read`, value: e2 }], note: t2 });
      Ho2 = { id: `balanced-brackets`, title: `Balanced Brackets`, createScene: (e2) => Fo2(e2, Ro2), cards: [q, J(Bo2), Y(`Reading along`)], steps: [{ label: `Does every bracket close?`, kind: `Problem`, body: [`Is ( [ ] ) balanced? Every opener needs a closer of the same kind, and they must close in the reverse of the order they opened.`, `“Most recent first” is exactly what a stack does. Read the text left to right; the first character is waiting.`], state: { stack: [], inbox: `round` }, facts: Vo2(0) }, { label: `Openers go on the stack`, kind: `Push`, body: [`( opens a bracket. Nothing can be checked yet, so push it and move on. It will wait there until its closer turns up.`], state: { stack: [`round`], inbox: `square`, op: `push` }, facts: Vo2(1), lines: [3] }, { label: `The newest waits on top`, kind: `Push`, body: [`[ opens another. Push it. The stack now holds the brackets still open, with the most recent on top.`], state: { stack: [`round`, `square`], op: `push` }, facts: Vo2(2), lines: [3] }, { label: `A closer checks the top`, kind: `Pop`, body: [`] closes a bracket. The one it must close is whichever opened last: the top of the stack. That is [, the same kind. Pop it.`], state: { stack: [`round`], out: [`square`], op: `pop`, say: { out: `[ ] match` } }, facts: Vo2(3), lines: [4, 5, 6, 7] }, { label: `Empty at the end`, kind: `Result`, body: [`) closes (, which is now on top. Pop it. The text is finished and the stack is empty: every bracket found its partner.`, `One pass, one stack.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) time. The stack is never bigger than the deepest nesting.` }, state: { stack: [], out: [`square`, `round`], op: `pop`, say: { out: `( ) match` } }, facts: Vo2(4, `Balanced.`), lines: [8] }, { label: `Three ways to fail`, kind: `Watch out`, body: [`Take ( ] instead. The closer ] looks at the top and finds (, the wrong kind: not balanced.`, `The other two failures: a closer arrives when the stack is empty, or the text ends with something still on the stack.`], note: { title: `Where you meet it`, text: `Compilers, code editors, and anything that reads nested text such as HTML or JSON.` }, state: { stack: [`round`], op: `top`, peek: true, say: { top: `] cannot close (` } }, facts: Vo2(1, `Not balanced.`), lines: [6] }] };
      Uo2 = { w: 412.5, d: 137.5, r: 14 };
      Go2 = -30;
      Ko2 = { w: 60, d: 60, h: 40 };
      qo2 = 76;
      Jo2 = Uo2.w - 26 - Ko2.w;
      Yo2 = (Uo2.d - Ko2.d) / 2;
      Xo2 = 12;
      Zo2 = { side: 82.5, h: 22, r: 8 };
      Qo2 = { x: -137.5, y: 27.5 };
      $o2 = { x: Uo2.w + 55, y: 27.5 };
      es2 = Go2 + Zo2.h;
      ts2 = (Zo2.side - Ko2.w) / 2;
      ns2 = [0, 0, 724, 424];
      rs2 = [236, 86];
      is2 = { dur: 900, arc: 54, ease: `inOut`, land: 0.11 };
      as2 = { ease: `drop`, dur: 520, land: 0.12 };
      os2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      ss2 = { ease: `inOut`, dur: 440, gap: 110, after: 320 };
      cs2 = { appear: 320, wait: 90, clear: 520 };
      ls2 = (...e2) => e2.filter(Boolean).join(` `);
      fs2 = { q10: `10`, q20: `20`, q30: `30`, q40: `40`, j1: `doc`, j2: `photo`, j3: `pdf` };
      ps2 = { id: `queues`, title: `Queues`, createScene: (e2) => us2(e2, fs2), cards: [q, J(`
enqueue(x):
    put x at the rear

dequeue():
    if the queue is empty: error
    take the front item off
    return it

front():
    return the front item, leaving it there
`), ds2], steps: [{ label: `What is a queue?`, kind: `Concept`, body: [`A queue is a line. You join at the back and you leave from the front, and nobody jumps ahead.`, `So the first item in is the first one out: <strong>FIFO</strong>, first in, first out.`], note: { title: `Picture it`, text: `The line at a checkout. Whoever has waited longest is served next.` }, state: { line: [`q10`, `q20`, `q30`], inbox: `q40` }, order: { joined: [`10`, `20`, `30`], left: [] } }, { label: `Enqueue`, kind: `Operation`, body: [`<strong>enqueue(x)</strong> adds a new item at the <strong>rear</strong>. Here 40 leaves the input tray and joins the back of the line.`, `Nobody already waiting has to move.`], note: { title: `Cost`, icon: `bolt`, text: `O(1): one step, however long the line is.` }, state: { line: [`q10`, `q20`, `q30`, `q40`] }, order: { joined: [`10`, `20`, `30`, `40`], left: [] }, lines: [1, 2] }, { label: `Front`, kind: `Operation`, body: [`<strong>front()</strong> tells you who is next without taking them out of the line. You will also see it called <em>peek</em>.`, `The queue is exactly as it was afterwards.`], note: { title: `Cost`, icon: `bolt`, text: `O(1): the front is always in the same place.` }, state: { line: [`q10`, `q20`, `q30`, `q40`], peek: true, say: { front: `front() → 10` } }, order: { joined: [`10`, `20`, `30`, `40`], left: [] }, lines: [9, 10] }, { label: `Dequeue`, kind: `Operation`, body: [`<strong>dequeue()</strong> removes the item at the <strong>front</strong> and hands it back. 10 has waited longest, so 10 goes.`, `Everyone behind moves up one place, and 20 is now at the front.`], note: { title: `Watch out`, icon: `alert`, text: `Dequeuing from an empty queue is an error.` }, state: { line: [`q20`, `q30`, `q40`], out: `q10`, say: { out: `dequeue() → 10` } }, order: { joined: [`10`, `20`, `30`, `40`], left: [`10`] }, lines: [4, 5, 6, 7] }, { label: `First in, first out`, kind: `Idea`, body: [`Dequeue again and 20 comes out. They joined as 10, 20, 30, 40 and they are leaving as 10, 20, …`, `A queue gives things back in exactly the order they arrived. A stack gives them back in reverse.`], note: { title: `Notice`, text: `You add at one end and remove at the other. A stack does both at the same end.` }, state: { line: [`q30`, `q40`], out: `q20`, say: { out: `dequeue() → 20` } }, order: { joined: [`10`, `20`, `30`, `40`], left: [`10`, `20`] }, lines: [4, 5, 6, 7] }, { label: `Where you meet them`, kind: `In practice`, body: [`Whenever work arrives faster than it can be done, it waits in a queue. Send three files to a printer and they come out in the order you sent them.`, `Requests to a web server, keys you have typed, messages between programs: all queued.`], note: { title: `By the way`, text: `Exploring a maze level by level, or a graph breadth-first, also runs on a queue.` }, state: { line: [`j1`, `j2`, `j3`], cascade: true }, order: { joined: [`doc`, `photo`, `pdf`], left: [] } }] };
      ms2 = { a: `A`, b: `B`, c: `C`, d: `D`, e: `E`, f: `F`, g: `G` };
      hs2 = null;
      gs2 = `
enqueue(x):
    if size = capacity: error
    buffer[tail] ← x
    tail ← (tail + 1) mod capacity
    size ← size + 1

dequeue():
    if size = 0: error
    x ← buffer[head]
    head ← (head + 1) mod capacity
    size ← size − 1
    return x
`;
      _s2 = (e2, t2, n2, r2) => ({ rows: [{ label: `In the queue`, detail: `front first`, chips: e2.length ? e2.map((e3) => ({ text: e3 })) : [{ text: `empty`, tone: `quiet` }], active: true }, { label: `head`, value: t2 }, { label: `tail`, value: n2 }], note: r2 });
      vs2 = { id: `circular-buffer`, title: `Circular Buffer`, createScene: (e2) => Kr(e2, { values: ms2, cells: 6, markers: [`head`, `tail`] }), cards: [q, J(gs2), Y(`The buffer`)], steps: [{ label: `A queue in an array`, kind: `Problem`, body: [`A queue adds at one end and removes at the other. In a plain array, removing from the front means shuffling everything else down: O(n) each time.`, `A <strong>circular buffer</strong> never shuffles. It keeps two indexes instead: <em>head</em>, where the next item leaves, and <em>tail</em>, where the next one goes in.`], state: { key: `r1`, row: [hs2, hs2, hs2, hs2, hs2, hs2], marks: { head: 0, tail: 0 } }, facts: _s2([], 0, 0) }, { label: `Enqueue: write at tail`, kind: `Enqueue`, body: [`Each new item is written at tail, and tail moves one cell along. Four items in: tail is at 4.`], state: { key: `r2`, row: [`a`, `b`, `c`, `d`, hs2, hs2], marks: { head: 0, tail: 4 } }, facts: _s2([`A`, `B`, `C`, `D`], 0, 4), lines: [3, 4] }, { label: `Dequeue: read at head`, kind: `Dequeue`, body: [`To remove, read the item at head and move head along. A and B leave. Nothing else moved: the queue just starts further in now.`, `Cells 0 and 1 are free again.`], state: { key: `r3`, row: [hs2, hs2, `c`, `d`, hs2, hs2], marks: { head: 2, tail: 4 } }, facts: _s2([`C`, `D`], 2, 4), lines: [9, 10] }, { label: `Off the end, back to the start`, kind: `Wrap`, body: [`Two more go in, at cells 4 and 5. Tail would now be 6, but there is no cell 6. It <strong>wraps round</strong> to 0.`, `That is the “mod capacity” in the code, and it is the whole idea: the end of the array is joined to its beginning.`], state: { key: `r4`, row: [hs2, hs2, `c`, `d`, `e`, `f`], marks: { head: 2, tail: 0 } }, facts: _s2([`C`, `D`, `E`, `F`], 2, 0), lines: [4] }, { label: `Reusing the space`, kind: `Wrap`, body: [`G goes into cell 0, the space A left behind. In the array it looks out of order. Read from head, wrapping at the end, it is exactly right: C, D, E, F, G.`], state: { key: `r5`, row: [`g`, hs2, `c`, `d`, `e`, `f`], marks: { head: 2, tail: 1 }, lit: [`g`] }, facts: _s2([`C`, `D`, `E`, `F`, `G`], 2, 1), lines: [3, 4] }, { label: `Round and round`, kind: `Result`, body: [`C and D leave, and head moves on to 4. The live part of the queue now runs off the end of the array and back in at the start.`, `Nothing was ever shifted, and no memory was asked for after the start.`], note: { title: `Cost`, icon: `bolt`, text: `O(1) for both operations, in a fixed block of memory. Used for audio, network packets and keyboard input.` }, state: { key: `r6`, row: [`g`, hs2, hs2, hs2, `e`, `f`], marks: { head: 4, tail: 1 } }, facts: _s2([`E`, `F`, `G`], 4, 1) }] };
      ys2 = -30;
      bs2 = { w: 60, d: 60, h: 40 };
      xs2 = 76;
      Ss2 = (Uo2.w - 304 - bs2.w) / 2;
      Cs2 = (Uo2.d - bs2.d) / 2;
      ws2 = { side: 82.5, h: 22, r: 8 };
      Ts2 = { back: { x: -137.5, y: 27.5 }, front: { x: Uo2.w + 55, y: 27.5 } };
      Es2 = ys2 + ws2.h;
      Ds2 = (ws2.side - bs2.w) / 2;
      Os2 = [0, 0, 750, 440];
      ks2 = [262, 96];
      As2 = { dur: 860, arc: 54, ease: `inOut`, land: 0.11 };
      js2 = { ease: `drop`, dur: 520, land: 0.12 };
      Ms2 = { from: { s: 0.3 }, ease: `back`, dur: 400 };
      Ns2 = { appear: 320, wait: 140 };
      Is2 = { d10: `10`, d20: `20`, d30: `30`, d40: `40`, d50: `50`, l1: `L`, e1: `E`, v: `V`, e2: `E`, l2: `L` };
      Ls2 = `
push_front(x):
    put x at the front

push_back(x):
    put x at the back

pop_front():
    take the front item off, return it

pop_back():
    take the back item off, return it

is_palindrome(word):
    put every letter in a deque
    while more than one is left:
        if pop_front() ≠ pop_back(): return no
    return yes
`;
      Rs = [`push_front`, `push_back`, `pop_front`, `pop_back`];
      zs = (e2, t2) => ({ rows: Rs.map((t3) => ({ label: `${t3}()`, value: `O(1)`, active: t3 === e2 })), note: t2 });
      Bs = (e2, t2, n2, r2) => ({ rows: [{ label: `From the front`, value: e2 }, { label: `From the back`, value: t2 }, { label: `Letters left`, value: n2 }], note: r2 });
      Vs = { id: `deques`, title: `Deques`, createScene: (e2) => Fs2(e2, Is2), cards: [q, J(Ls2), Y(`At a glance`)], steps: [{ label: `Open at both ends`, kind: `Concept`, body: [`A stack lets you in and out at one end. A queue lets you in at one end and out at the other. A <strong>deque</strong> (say “deck”) is a double-ended queue: you can add or remove at <em>either</em> end.`, `It has a front and a back, and a way in and out at each.`], note: { title: `Picture it`, text: `A train: carriages can be coupled or uncoupled at either end, never in the middle.` }, state: { line: [`d20`, `d30`, `d40`], start: 1 }, facts: zs(null, `Nothing in the middle is ever touched.`) }, { label: `push_back`, kind: `Operation`, body: [`<strong>push_back(10)</strong> adds at the back. 10 becomes the new back; nothing else moves.`, `So far this is just a queue’s enqueue.`], state: { line: [`d10`, `d20`, `d30`, `d40`], start: 0, say: { back: `push_back(10)` } }, facts: zs(`push_back`), lines: [4, 5] }, { label: `push_front`, kind: `Operation`, body: [`<strong>push_front(50)</strong> adds at the other end, in front of everything.`, `A queue cannot do this: nobody is allowed to join at the front of a line.`], state: { line: [`d10`, `d20`, `d30`, `d40`, `d50`], start: 0, say: { front: `push_front(50)` } }, facts: zs(`push_front`), lines: [1, 2] }, { label: `pop_front`, kind: `Operation`, body: [`<strong>pop_front()</strong> takes the front item off and hands it back.`, `50 went in at the front and came straight back out of it. Use only this end and a deque behaves as a <strong>stack</strong>.`], state: { line: [`d10`, `d20`, `d30`, `d40`], start: 0, front: `d50`, say: { front: `pop_front() → 50` } }, facts: zs(`pop_front`, `In and out at one end: last in, first out.`), lines: [7, 8] }, { label: `pop_back`, kind: `Operation`, body: [`<strong>pop_back()</strong> takes from the back instead.`, `Push at one end and pop at the other and it is a <strong>queue</strong>. A deque is both, and every one of its four operations is O(1).`], note: { title: `Cost`, icon: `bolt`, text: `Only the ends change, so the length of the deque never matters.` }, state: { line: [`d20`, `d30`, `d40`], start: 1, back: `d10`, say: { back: `pop_back() → 10` } }, facts: zs(`pop_back`, `In at one end, out at the other: first in, first out.`), lines: [10, 11] }, { label: `Using both ends`, kind: `Example`, body: [`Some jobs need both ends at once. Is LEVEL a <strong>palindrome</strong>, a word that reads the same backwards?`, `Put its letters in a deque. If it is one, the letter at the front must always match the letter at the back.`], state: { line: [`l1`, `e1`, `v`, `e2`, `l2`], start: 0 }, facts: Bs(`–`, `–`, 5), lines: [13, 14] }, { label: `Compare the ends`, kind: `Example`, body: [`Pop one letter from each end and compare them. L and L: they match, so carry on with what is left.`, `Neither pop had to search for anything. Each took one step.`], state: { line: [`e1`, `v`, `e2`], start: 1, back: `l1`, front: `l2`, say: { over: `L = L` } }, facts: Bs(`L`, `L`, 3, `They match.`), lines: [15, 16] }, { label: `Until one is left`, kind: `Result`, body: [`Again: E and E. They match too. One letter is left, and a single letter has nothing to disagree with.`, `LEVEL is a palindrome, found by working inwards from both ends.`], note: { title: `Where you meet them`, text: `Undo histories with a size limit, sliding-window maximums, schedulers that take work from either end.` }, state: { line: [`v`], start: 2, back: `e1`, front: `e2`, say: { over: `E = E: palindrome` } }, facts: Bs(`E`, `E`, 1, `LEVEL is a palindrome.`), lines: [15, 16, 17] }] };
      Hs = -40;
      Us = 36;
      Ws = 44;
      Gs = 94;
      Ks = { at: 46, side: 96 };
      qs = (e2) => 34 + e2 * 7;
      Js = { side: 110, h: 26, r: 9 };
      Ys = { x: -192.5, y: 55 };
      Xs = { x: 275, y: 55 };
      Zs = Hs + Js.h;
      Qs = [0, -8, 664, 484];
      $s = [332, 162];
      ec = { dur: 700, arc: 60, ease: `inOut`, land: 0.11 };
      tc = { ease: `drop`, dur: 520, land: 0.12 };
      nc = { from: { s: 0.3 }, ease: `back`, dur: 280 };
      rc = 900;
      ac = [5, 3, 2, 6, 4, 8];
      oc = Object.fromEntries(ac.map((e2) => [`v${e2}`, e2]));
      sc = `
next_greater(a):
    for each x in a:
        while the stack has a top smaller than x:
            pop it: its answer is x
        push x
    whatever is left has no answer
`;
      cc = (e2, t2, n2, r2) => ({ rows: [{ label: `Input`, chips: ac.map((t3, n3) => ({ text: t3, tone: n3 < e2 ? `quiet` : n3 === e2 ? `best` : `` })) }, { label: `Waiting`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `nothing`, tone: `quiet` }] }, { label: `Answered`, chips: n2.length ? n2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }], note: r2 });
      lc = { id: `monotonic-stack`, title: `Monotonic Stack`, createScene: (e2) => ic(e2, oc), cards: [q, J(sc), Y(`Where it has got to`)], steps: [{ label: `Next greater`, kind: `Problem`, body: [`For every number in 5, 3, 2, 6, 4, 8, find the <strong>next greater</strong> one: the first bigger number that comes after it. For 5 that is 6. For 4 it is 8.`, `Checking each number against everything after it works, but that is O(n²). A stack does it in one pass.`], note: { title: `The idea`, text: `Keep the numbers still waiting for an answer. A block here is as wide as its value is big.` }, state: { stack: [], inbox: `v5` }, facts: cc(0, [], []) }, { label: `Wait on the stack`, kind: `Push`, body: [`5 has seen nothing bigger yet, because it has seen nothing at all. It goes on the stack to wait.`, `The stack holds exactly the numbers that have no answer so far.`], state: { stack: [`v5`], inbox: `v3` }, facts: cc(1, [5], []), lines: [2, 5] }, { label: `Smaller ones wait`, kind: `Push`, body: [`3 arrives. Is it the answer for 5? No, it is smaller. So 5 keeps waiting, and 3 starts waiting too, on top of it.`], state: { stack: [`v5`, `v3`], inbox: `v2` }, facts: cc(2, [5, 3], []), lines: [3, 5] }, { label: `Always in order`, kind: `Invariant`, body: [`2 is smaller again, so it waits as well. Look at the shape: every block is smaller than the one beneath it.`, `That is what <strong>monotonic</strong> means, and it is no accident. Anything that would break the order is dealt with before the new value goes on.`], note: { title: `Notice`, text: `The smallest waiting value is always on top, so it is the first one a new value should be compared with.` }, state: { stack: [`v5`, `v3`, `v2`], inbox: `v6` }, facts: cc(3, [5, 3, 2], []), lines: [3, 5] }, { label: `A bigger one arrives`, kind: `Pop`, body: [`6 is bigger than the top, 2. So 6 is what 2 was waiting for: pop it, with its answer. The same goes for 3, and then for 5.`, `Three answers from one arrival. Then 6 itself goes on the stack to wait.`], state: { stack: [`v6`], inbox: `v4`, out: `v5`, answer: `6` }, facts: cc(4, [6], [`2 → 6`, `3 → 6`, `5 → 6`]), lines: [3, 4, 5] }, { label: `And a smaller one`, kind: `Push`, body: [`4 is smaller than 6, so nothing is answered. It waits on top, and the stack is in order again.`], state: { stack: [`v6`, `v4`], inbox: `v8` }, facts: cc(5, [6, 4], [`2 → 6`, `3 → 6`, `5 → 6`]), lines: [3, 5] }, { label: `Clear it again`, kind: `Pop`, body: [`8 is bigger than 4 and bigger than 6: both come off, both with the answer 8.`, `Then 8 waits. It is the last value, so nothing is coming to answer it.`], state: { stack: [`v8`], out: `v6`, answer: `8` }, facts: cc(6, [8], [`2 → 6`, `3 → 6`, `5 → 6`, `4 → 8`, `6 → 8`]), lines: [3, 4, 5] }, { label: `One pass`, kind: `Result`, body: [`Whatever is still on the stack at the end never met anything bigger. 8 has no next greater value.`, `Every number was pushed once and popped once, however the pops were bunched together. That is 2n steps: <strong>O(n)</strong>.`], note: { title: `Where you meet it`, text: `Days until a warmer day, the span of a stock price, the largest rectangle in a histogram.` }, state: { stack: [], out: `v8`, answer: `none` }, facts: cc(6, [], [`2 → 6`, `3 → 6`, `5 → 6`, `4 → 8`, `6 → 8`, `8 → none`], `Six values, six pushes, six pops.`), lines: [6] }] };
      uc = [4, 2, 5, 1, 3, 6];
      dc = Object.fromEntries(uc.map((e2, t2) => [`q${t2}`, e2]));
      fc = uc.map((e2, t2) => `q${t2}`);
      pc = (...e2) => e2.map((e3) => `q${e3}`);
      mc = `
window_maximums(a, k):
    for each x in a, at index i:
        while the back of the deque is smaller than x:
            pop it from the back      // it can never win now
        push x at the back
        if the front has left the window: pop it from the front
        once the window is full: the front is its maximum
`;
      hc = (e2, t2, n2) => ({ rows: [{ label: `Deque`, detail: `front first`, chips: e2.map((e3, t3) => ({ text: e3, tone: t3 === 0 ? `best` : `` })), active: true }, { label: `Maximums`, chips: t2.length ? t2.map((e3) => ({ text: e3 })) : [{ text: `none yet`, tone: `quiet` }] }], note: n2 });
      gc = [Tt2, Jt2, dn2, Pn2, rr2, pr2, Sr2, Mr2, Br2, $r2, mi2, wi2, Pi2, Vi2, wa2, Aa2, Ya2, eo2, io2, uo2, Lo2, Ho2, ps2, vs2, Vs, lc, { id: `monotonic-queue`, title: `Monotonic Queue`, createScene: (e2) => Kr(e2, { values: dc, cells: 6 }), cards: [q, J(mc), Y(`Candidates`)], steps: [{ label: `The biggest in every window`, kind: `Problem`, body: [`Slide a window of three along this row and report the largest value in it each time.`, `Scanning each window afresh costs three looks per window. A deque that keeps only the values that could still win does it in one pass.`], state: { key: `w1`, row: fc }, facts: hc([], []) }, { label: `Keep the candidates`, kind: `Step`, body: [`4 arrives: a candidate. 2 arrives. It is smaller than 4, but it is also newer, so it will outlast 4 in the window. It might be the maximum later. Keep both.`], state: { key: `w2`, row: fc, bands: [[0, 1]], lit: pc(0, 1), say: { over: 1, text: `smaller, but newer` } }, facts: hc([4, 2], []), lines: [5] }, { label: `Bigger and newer beats both`, kind: `Step`, body: [`5 arrives. It is bigger than 2 and bigger than 4, and it will be in the window longer than either. Neither can ever be the maximum again: throw them out.`, `The window is full, and the front of the deque is its maximum: 5.`], note: { title: `Why “monotonic”`, text: `What is left in the deque always runs from biggest to smallest.` }, state: { key: `w3`, row: fc, bands: [[0, 2]], dim: pc(0, 1), found: pc(2), say: { over: 2, text: `max = 5` } }, facts: hc([5], [5]), lines: [3, 4, 5] }, { label: `Slide`, kind: `Step`, body: [`The window moves on and 1 arrives. It beats nothing, so it queues up behind 5. The maximum is still the front: 5.`], state: { key: `w4`, row: fc, bands: [[1, 3]], dim: pc(0, 1), found: pc(2), lit: pc(3), say: { over: 2, text: `max = 5` } }, facts: hc([5, 1], [5, 5]), lines: [7] }, { label: `Out of the back`, kind: `Step`, body: [`3 arrives and knocks out 1, which is smaller and older. 5 is still inside the window, and still the maximum.`], state: { key: `w5`, row: fc, bands: [[2, 4]], dim: pc(0, 1, 3), found: pc(2), lit: pc(4), say: { over: 2, text: `max = 5` } }, facts: hc([5, 3], [5, 5, 5]), lines: [3, 4] }, { label: `One pass`, kind: `Result`, body: [`6 arrives and clears the deque. 5 would have left anyway: the window has moved past it, and values that fall out of the window are dropped from the front.`, `Every value entered the deque once and left it once.`], note: { title: `Cost`, icon: `bolt`, text: `O(n) in total, whatever the window size.` }, state: { key: `w6`, row: fc, bands: [[3, 5]], dim: pc(0, 1, 2, 3, 4), found: pc(5), say: { over: 5, text: `max = 6` } }, facts: hc([6], [5, 5, 5, 6]), lines: [6, 7] }] }];
      _c = () => Promise.resolve().then(() => (init_later_BqQCfUEi(), later_BqQCfUEi_exports));
      vc = [{ name: `basics`, chapters: [`Foundations`, `Arrays & Strings`, `Linked Lists`, `Stacks & Queues`], load: async () => gc }, { name: `structures`, chapters: [`Hashing`, `Trees`, `Heaps`, `Graphs`], load: () => _c().then((e2) => e2.structures) }, { name: `techniques`, chapters: [`Sorting & Searching`, `Greedy Algorithms`, `Backtracking`, `Dynamic Programming`, `Bit Manipulation`, `Hard Problems`], load: () => _c().then((e2) => e2.techniques) }];
      yc = {};
      for (let e2 of t.chapters) {
        let t2 = vc.findIndex(({ chapters: t3 }) => t3.includes(e2.title));
        for (let n2 of e2.lessons) n2.id && t2 >= 0 && (yc[n2.id] = t2);
      }
      bc = {};
      xc = [];
      wc = (e2) => Promise.all([Sc(e2), te2(vc[e2].name)]);
      Dc = `algolab:done`;
      Oc = /* @__PURE__ */ new Set();
      try {
        Oc = new Set(JSON.parse(localStorage.getItem(Dc) ?? `[]`));
      } catch {
      }
      kc = (e2) => Oc.has(e2);
      Mc = `algolab:recent`;
      Nc = 5;
      Pc = [];
      try {
        let e2 = JSON.parse(localStorage.getItem(Mc) ?? `[]`);
        Array.isArray(e2) && (Pc = e2.filter((e3) => e3 && typeof e3.id == `string` && Number.isInteger(e3.step)));
      } catch {
      }
      Fc = () => Pc;
      Xc = matchMedia(`(max-width: 1259.98px)`);
      Zc = null;
      Qc = () => Zc?.classList.contains(`is-menu-open`) ?? false;
      $c = () => {
      };
      tl = 58;
      nl = 20;
      rl = 18;
      il = 1.5;
      al = (e2) => Math.round(e2 * 100) / 100;
      sl = (e2) => String(e2).padStart(2, `0`);
      ul = (e2) => e2.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`);
      dl = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      _l = 40;
      vl = (e2) => String(e2).padStart(2, `0`);
      yl = (e2) => e2.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
      bl = (e2) => e2.replace(/<sup>(.*?)<\/sup>/g, `^$1`).replace(/<[^>]+>/g, ``).replace(/&lt;/g, `<`).replace(/&gt;/g, `>`).replace(/&amp;/g, `&`);
      xl = (e2) => [...e2.matchAll(/<strong>(.*?)<\/strong>/g)].map((e3) => bl(e3[1])).join(` · `);
      Sl = (e2) => e2.toLowerCase().replace(/[’‘]/g, `'`).replace(/[“”]/g, `"`).replace(/[–—]/g, `-`).replace(/[^\u0000-\u007f]/g, (e3) => e3.normalize(`NFD`).replace(/\p{M}/gu, ``).charAt(0) || e3);
      Cl = (e2) => e2.split(/[^\p{L}\p{N}]+/u).filter(Boolean).map((e3) => e3[0]).join(``).toLowerCase();
      wl = null;
      Tl = null;
      El = null;
      Nl = null;
      Pl = null;
      Fl = null;
      Il = [];
      Ll = -1;
      Rl = null;
      Wl = () => Nl !== null && !Nl.hidden;
      Xl = `algolab:theme`;
      Zl = matchMedia(`(prefers-color-scheme: dark)`);
      $l = () => document.documentElement.dataset.theme === `dark` ? `dark` : `light`;
      ru = 2600;
      iu = null;
      au = null;
      ou = 0;
      lu = null;
      uu = null;
      du = () => lu !== null && !lu.hidden;
      fu = () => [...lu.querySelectorAll(`[data-code]`)];
    }
  });
  init_index_BIqIpVGL();
  return __toCommonJS(index_BIqIpVGL_exports);
})();
