import "./engine-DGWLjpSb.js";
import {
    i as C,
    w as O,
    R as W,
    ax as Z,
    a as _
} from "./geometry-DDkuJxGa.js";
import {
    aw as N,
    ax as G,
    ay as H,
    az as K
} from "./pool-Bq9Pi5Nt.js";
const J = {
        polyfilm: 1,
        "litter-polyfilm": 1,
        castEnamel: 2,
        "litter-kraft": 3,
        metal: 4,
        plastic: 5,
        gloss: 6,
        matte: 7,
        "litter-packaging": 8,
        "litter-film": 9,
        "litter-rags": 10,
        fabric: 14,
        "squat-fabric": 10,
        "poolprops-canvas": 10,
        "gallery-lin": 10,
        "squat-rug": 10,
        iron: 11,
        rust: 11,
        "annex-steel": 11,
        "annex-enamel": 11,
        "litter-papers": 12,
        recepPapier: 12,
        "annex-papers": 12,
        "infirmary-forms": 12,
        "poolprops-tickets": 12,
        "squat-printed": 12,
        "infirmary-fieldbook": 12,
        "squat-hide": 13
    },
    L = [5338219, 4613977, 6964791, 8472889, 4612957, 12096595].map(f => new C(f)),
    Q = {
        fabric: L,
        matte: L,
        plastic: [new C(4407357), new C(2766645)],
        iron: [new C(4077875), new C(3422777)]
    };

function et({
    outside: f,
    finished: e,
    material: a,
    geometry: o
}) {
    const b = Q[a.name];
    if (f || e || !b) return;
    const {
        position: d,
        color: i,
        lightData: r
    } = o.attributes;
    for (let n = 0; n < d.count; n++) {
        const s = d.getY(n);
        if (s < -.01 || s > .51) continue;
        const p = d.getZ(n),
            m = d.getX(n),
            t = m < -13.27 && m > -14.14 && p > 1.01 && p < 1.95,
            x = s < .093 && (Math.abs(p + 19.2) < .48 && (Math.abs(m + 4.85) < .44 || Math.abs(m + 9.96) < .48) || Math.abs(p + 21.79) < .48 && Math.abs(m - 3.85) < .47);
        if (!(!t && !x || r.getX(n) >= 0 || r.getY(n) < 0)) {
            for (const l of b)
                if (!(Math.abs(i.getX(n) - l.r) > .0022 || Math.abs(i.getY(n) - l.g) > .0022 || Math.abs(i.getZ(n) - l.b) > .0022)) {
                    r.setY(n, -1 - r.getY(n));
                    break
                }
        }
    }
}

function rt(f) {
    const e = J[f] ?? 0;
    let a = null;
    return e === 9 ? a = "/surface/polyfilm-n.webp" : e === 10 || e === 14 ? a = "/surface/fabric-n.webp" : e === 12 ? a = "/surface/paper-n.webp" : e >= 4 && (a = "/surface/hardware-n.webp"), {
        family: e,
        path: a,
        soft: e === 1 || e === 9 || e === 10 || e === 13 || e === 14
    }
}

function V({
    batch: f,
    owners: e,
    weights: a
}, o, b, d) {
    const i = f.geometry,
        r = i.attributes.position.array,
        n = i.index.array,
        s = new Uint16Array(i.attributes.position.count);
    let p = 0;
    for (let t = 0; t < e.length; t++) e[t] && (s[t] = ++b, p = Math.max(p, Math.abs(a[2 * t]) + Math.abs(a[2 * t + 1]) + (e[t].sag || 0)), e[t].type === "towel" && d.thread(e[t], r[3 * t], r[3 * t + 1], r[3 * t + 2], a[2 * t], a[2 * t + 1]), e[t].type === "bench" && (p = Math.max(p, .027)));

    function m(t, x, l) {
        const u = e[t] || e[x] || e[l];
        if (!u) return;
        const c = 3 * t,
            h = 3 * x,
            g = 3 * l,
            M = r[h] - r[c],
            z = r[h + 1] - r[c + 1],
            A = r[h + 2] - r[c + 2],
            R = r[g] - r[c],
            q = r[g + 1] - r[c + 1],
            T = r[g + 2] - r[c + 2],
            S = Math.sqrt((z * T - A * q) ** 2 + (A * R - M * T) ** 2 + (M * q - z * R) ** 2);
        if (!(S > 1e-11)) return;
        const k = (s[t] - 1) * 12,
            w = (s[x] - 1) * 12,
            B = (s[l] - 1) * 12;
        k >= 0 && (o[k] += S), w >= 0 && (o[w] += S), B >= 0 && (o[B] += S);
        for (let v = 0; v < 2; v++) {
            const F = a[2 * x + v] - a[2 * t + v],
                U = a[2 * l + v] - a[2 * t + v],
                X = F * R - U * M,
                D = F * q - U * z,
                I = F * T - U * A,
                Y = u.dy * I - u.dz * D,
                P = u.dz * X - u.dx * I,
                E = u.dx * D - u.dy * X,
                y = 4 + 4 * v;
            k >= 0 && (o[k + y] += Y, o[k + y + 1] += P, o[k + y + 2] += E), w >= 0 && (o[w + y] += Y, o[w + y + 1] += P, o[w + y + 2] += E), B >= 0 && (o[B + y] += Y, o[B + y + 1] += P, o[B + y + 2] += E)
        }
    }
    for (let t = 0; t < n.length; t += 3) m(n[t], n[t + 1], n[t + 2]);
    for (let t = 0; t < e.length; t++)
        if (e[t]) {
            const x = e[t],
                l = (s[t] - 1) * 12;
            let u = 0;
            for (let h = 4; h < 11; h++) u += o[l + h] ** 2;
            const c = 1 / Math.max(1e-10, o[l], 1.8 * Math.sqrt(u));
            for (let h = 4; h < 11; h++) o[l + h] *= c;
            o[l] = x.dx, o[l + 1] = x.dy, o[l + 2] = x.dz, o[l + 3] = x.id, o[l + 7] = a[2 * t], o[l + 11] = a[2 * t + 1]
        } i.setAttribute("clothSlot", new _(s, 1)), i.boundingBox || i.computeBoundingBox(), i.boundingSphere || i.computeBoundingSphere(), f.motionRadius = p + .001, i.boundingBox.expandByScalar(f.motionRadius), i.boundingSphere.radius += f.motionRadius;
    for (const t of f.ranges ?? []) t.box.expandByScalar(f.motionRadius);
    return b
}

function $(f) {
    const e = [];
    for (const n of f) H(n);
    let a = 0;
    const o = K(f, (n, s, p) => {
        e.push({
            batch: n,
            owners: s,
            weights: p
        });
        for (const m of s) m && a++
    });
    if (a > 65535) throw Error("Cloth slot overflow");
    const b = N(o);
    for (let n = 0; n < o.length; n++) o[n].id = n;
    const d = Math.max(1, Math.ceil(a / 256)),
        i = new Float32Array(12 * 256 * d);
    let r = 0;
    for (const n of e) r = V(n, i, r, b);
    return {
        panels: o,
        atlas: i,
        thread: b.tipThread
    }
}

function j(f, e, {
    panels: a,
    atlas: o,
    thread: b
}) {
    const d = N(a, b),
        i = new Float32Array(a.length * 2),
        r = new O(o, 3 * 256, o.length / (12 * 256), W, Z);
    e && (r.onUpdate = s => {
        s.image.data = null, s.onUpdate = null
    }), r.needsUpdate = !0;
    const n = {
        defines: {
            CLOTH_PANELS: a.length,
            WICK_COUNT: d.water.length / 4
        },
        uniforms: {
            clothShapes: {
                value: r
            },
            clothBends: {
                value: i
            },
            wickPath: {
                value: d.path
            },
            wickWater: {
                value: d.water
            }
        }
    };
    for (const s of f) s.geometry.attributes.clothSlot && (s.cloth = n);
    return {
        panels: a,
        bends: i,
        texture: r,
        wick: d
    }
}

function at(f, e = !1, a = $(f)) {
    const {
        panels: o,
        bends: b,
        texture: d,
        wick: i
    } = j(f, e, a);
    let r = -1 / 0,
        n = 0,
        s = 0,
        p = 0,
        m = !1,
        t = !1;

    function x(u, c, h, g, M) {
        i.splash(u, c, h, g, M) && (t = !0)
    }

    function l(u, c, h) {
        if (!t && r === u && n === c.x && s === c.y && p === c.z) return m;
        t = !1;
        const g = u - r,
            M = g > 0 && g < .18 ? Math.hypot(c.x - n, c.z - p) / g : 0;
        i.update(u), G(o, u, g, c, M > 8 ? 0 : M), r = u, n = c.x, s = c.y, p = c.z;
        for (const z of o) b[z.id * 2] = z.a, b[z.id * 2 + 1] = z.b;
        return m = i.emit(u, c, h)
    }
    return {
        update: l,
        splash: x,
        spray: i.spray,
        dispose() {
            d.dispose()
        }
    }
}
export {
    rt as f, $ as p, at as r, et as t
};