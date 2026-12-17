import {
    ag as L,
    ah as U,
    ai as Y,
    aj as K,
    ak as T,
    al as E,
    am as H,
    an as J,
    ao as Q,
    ap as Z,
    aq as _,
    ar as $,
    as as tt,
    at as et,
    a2 as ot,
    a5 as rt
} from "./pool-Bq9Pi5Nt.js";
import {
    b as at,
    a as nt,
    c as st,
    d as it,
    e as ct,
    f as lt
} from "./debris-FyMuzHi6.js";
import {
    b as ut,
    a as dt,
    c as ft,
    d as ht,
    e as mt,
    g as pt
} from "./wing-DdD6vOrH.js";
import {
    a3 as bt,
    G as gt,
    V as v,
    b as wt,
    M as yt,
    i as xt,
    a as P
} from "./geometry-DDkuJxGa.js";
import "./engine-DGWLjpSb.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";

function Mt() {
    const l = new bt,
        u = et(),
        i = {
            shell: $,
            basin: _,
            roof: Z,
            gallery: Q,
            services: J,
            squat: H,
            poolProps: E,
            annex: T,
            north: K,
            foyer: mt,
            lockers: ht,
            showers: ft,
            infirmary: dt,
            filtration: ut,
            rubble: Y,
            drifts: ct,
            overflow: it,
            wreckage: st,
            abandon: nt,
            leftovers: at,
            marks: U,
            yard: L
        };
    for (const [m, d] of Object.entries(i)) {
        const e = new gt;
        e.name = m, d(e, u), m === "north" && pt(e, u), m === "yard" && (tt(e, u), lt(e, u)), l.add(e)
    }
    return l.updateMatrixWorld(!0), {
        scene: l,
        blockers: u.blockers
    }
}
const j = 4096,
    z = 2,
    q = (l, u, i) => new v().fromBufferAttribute(l, u).applyMatrix4(i);

function vt(l, u) {
    const i = [];
    l.traverse(r => {
        const s = r.userData;
        if (!s.chart) return;
        const p = r.geometry.attributes.position;
        s.charts = [];
        for (let c = 0; c < 6; c++) {
            if (Array.isArray(s.chart) && !s.chart.includes(c)) continue;
            const a = q(p, c * 4, r.matrixWorld);
            let o = q(p, c * 4 + 1, r.matrixWorld).sub(a),
                f = q(p, c * 4 + 2, r.matrixWorld).sub(a);
            const t = a.clone().addScaledVector(o, .5).addScaledVector(f, .5),
                n = o.length(),
                D = f.length();
            if (n * D < .025 || n < .045 || D < .045 || t.x < -14.87 || t.x > 10.59 || t.z > 17.85 || t.z < -31.92) continue;
            const A = new v().crossVectors(f, o).normalize(),
                y = s.density ?? (s.wet ? 32 : A.y < -.9 || t.y > 4.5 ? 14 : s.pillar ? 26 : 21);
            if (D > n) {
                a.add(f);
                const x = o;
                o = f.negate(), f = x
            }
            const S = Math.max(2, Math.ceil(o.length() * y)),
                h = Math.max(2, Math.ceil(f.length() * y)),
                g = {
                    origin: a,
                    u: o,
                    v: f,
                    w: S,
                    h,
                    normal: A
                };
            s.charts[c] = g, i.push(g)
        }
    });
    for (const [r, {
            x: s,
            z: p,
            width: c,
            length: a,
            density: o
        }] of ot.entries()) i.push({
        court: r,
        origin: new v(s, -1.5, p),
        normal: new v(0, 1, 0),
        u: new v(0, 0, a),
        v: new v(-c, 0, 0),
        w: Math.ceil(a * o),
        h: Math.ceil(c * o)
    });
    if (u) {
        const r = new Map(u.charts);
        let s = 0;
        for (const o of i) {
            const f = [...o.origin, ...o.u, ...o.v].map(n => Math.round(Math.fround(n) * 1e4)).join(","),
                t = r.get(f);
            if (!t) {
                o.missing = !0, s++;
                continue
            } [o.x, o.y, o.w, o.h] = t
        }
        const {
            width: p,
            height: c,
            signature: a
        } = u;
        return {
            charts: i,
            width: p,
            height: c,
            signature: a,
            missing: s
        }
    }
    let m = 0,
        d = 0,
        e = 0;
    for (const r of i.sort((s, p) => p.h - s.h || p.w - s.w)) m + r.w + 2 * z > j && (m = 0, d = e), r.x = m + z, r.y = d + z, m += r.w + 2 * z, e = Math.max(e, d + r.h + 2 * z);
    return {
        charts: i,
        width: j,
        height: Math.ceil(e / 4) * 4
    }
}

function At(l, u) {
    const i = new v().setFromMatrixPosition(l.matrixWorld),
        m = new v(0, 0, 1).transformDirection(l.matrixWorld),
        d = new v;
    for (const e of u.charts) {
        if (e.normal.dot(m) < .999 || (d.subVectors(i, e.origin), Math.abs(d.dot(e.normal)) > .011)) continue;
        const r = d.dot(e.u) / e.u.lengthSq(),
            s = d.dot(e.v) / e.v.lengthSq();
        if (r >= 0 && r <= 1 && s >= 0 && s <= 1) return e
    }
    return null
}

function Dt(l, u) {
    let i = 0,
        m = 0;
    for (const h of l.list) {
        const g = h.geometry;
        i += g.attributes.position.count, m += g.index?.count ?? g.attributes.position.count
    }
    const d = new wt,
        e = new Float32Array(i * 3),
        r = new Float32Array(i * 3),
        s = new Float32Array(i * 3),
        p = new Float32Array(i * 2),
        c = new Float32Array(i * 3),
        a = i >= 65535 ? new Uint32Array(m) : new Uint16Array(m),
        o = new yt,
        f = new v,
        t = new v,
        n = new v,
        D = new xt;
    let A = 0,
        y = 0;
    const S = [];
    for (const h of l.list) {
        const g = h.userData.renderSector ?? l.sector;
        S.at(-1)?.sector !== g && S.push({
            sector: g,
            start: y,
            end: y
        });
        const x = h.geometry,
            W = h.userData,
            B = h.material,
            k = x.attributes,
            V = k.position.count;
        k.normal || x.computeVertexNormals();
        const F = B.userData.size,
            G = W.uvOffset?.[0] ?? 0,
            N = W.uvOffset?.[1] ?? 0,
            X = B.name.startsWith("graf") || W.decal ? At(h, u) : null;
        o.getNormalMatrix(h.matrixWorld);
        for (let b = 0; b < V; b++) {
            const M = A + b;
            f.fromBufferAttribute(k.position, b).applyMatrix4(h.matrixWorld).toArray(e, M * 3), t.fromBufferAttribute(k.normal, b).applyNormalMatrix(o), t.lengthSq() < .5 && t.set(0, 1, 0), t.toArray(r, M * 3), k.color ? D.fromBufferAttribute(k.color, b).multiply(B.color).toArray(s, M * 3) : B.color.toArray(s, M * 3), p[M * 2] = ((k.uv?.getX(b) ?? 0) + G) / F, p[M * 2 + 1] = ((k.uv?.getY(b) ?? 0) + N) / F;
            const w = W.charts?.[Math.floor(b / 4)] ?? X;
            if (w && !w.missing) {
                n.subVectors(f, w.origin);
                const R = Math.max(0, Math.min(1, n.dot(w.u) / w.u.lengthSq())),
                    C = Math.max(0, Math.min(1, n.dot(w.v) / w.v.lengthSq()));
                c[M * 3] = (w.x + w.w * R) / u.width, c[M * 3 + 1] = (w.y + w.h * C) / u.height
            } else c[M * 3] = -1;
            c[M * 3 + 2] = W.coating || 0
        }
        const O = h.matrixWorld.determinant() < 0,
            I = x.index?.count ?? V;
        for (let b = 0; b < I; b += 3) {
            a[y++] = A + (x.index ? x.index.getX(b) : b);
            const M = b + (O ? 2 : 1),
                w = b + (O ? 1 : 2);
            a[y++] = A + (x.index ? x.index.getX(M) : M), a[y++] = A + (x.index ? x.index.getX(w) : w)
        }
        S.at(-1).end = y, A += V
    }
    for (const [h, g, x] of [
            ["position", e, 3],
            ["normal", r, 3],
            ["color", s, 3],
            ["uv", p, 2],
            ["lightData", c, 3]
        ]) d.setAttribute(h, new P(g, x));
    return d.setIndex(new P(a, 1)), d.computeBoundingBox(), d.computeBoundingSphere(), l.optimize && (l.ranges = rt(d, S)), d
}

function Ft(l = null, u = !!l, i) {
    const {
        scene: m,
        blockers: d
    } = Mt(), e = vt(m, l), r = new Map, s = {}, p = new Set(["shell", "north", "annex", "foyer", "lockers", "showers", "infirmary", "filtration", "yard"]);
    for (const a of m.children) {
        const o = p.has(a.name) ? a.name : "hall";
        let f = 0;
        a.traverseVisible(t => {
            if (!t.isMesh) return;
            const n = t.material,
                D = t.userData.sector ?? o,
                A = a.name === "yard" && !t.userData.interior,
                y = u && !n.transparent;
            y && (t.userData.renderSector = D);
            const h = [y ? "*" : D, !!t.userData.coating, n.name, n.userData.map, n.userData.normalMap, n.userData.bump, n.side, n.transparent, n.opacity, n.roughness, n.metalness, n.alphaTest, n.depthWrite, t.renderOrder, !!t.userData.noShadow, !!t.userData.noBake, t.userData.wet || 0, A].join("/");
            r.has(h) || r.set(h, {
                list: [],
                material: n,
                sector: D,
                optimize: y,
                finished: !1,
                order: t.renderOrder,
                shadow: !t.userData.noShadow && !n.transparent,
                bake: !t.userData.noBake && !n.transparent,
                wet: t.userData.wet || 0,
                outside: A
            });
            const g = r.get(h);
            g.list.push(t), t.userData.coating && (g.finished = !0), f += (t.geometry.index?.count ?? t.geometry.attributes.position.count) / 3
        }), s[a.name] = f
    }
    if (i) {
        const a = Array.from(r.values(), ({
            material: {
                name: o,
                userData: {
                    map: f,
                    normalMap: t,
                    repeat: n
                }
            }
        }) => ({
            material: {
                name: o,
                userData: {
                    map: f,
                    normalMap: t,
                    repeat: n
                }
            }
        }));
        i({
            batches: a,
            atlas: {
                width: e.width,
                height: e.height
            }
        })
    }
    const c = [];
    for (const a of r.values()) {
        const o = Dt(a, e);
        delete a.list, c.push({
            ...a,
            geometry: o
        })
    }
    return {
        batches: c,
        blockers: d,
        atlas: e,
        summary: s
    }
}
export {
    Ft as buildWorld
};