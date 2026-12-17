import {
    a0 as p,
    r as A,
    m as g,
    b as C,
    w as G,
    s as I
} from "./teaching-D_acCtQJ.js";
import {
    p as w,
    V as y,
    P as v,
    G as V,
    q as j,
    a_ as k,
    j as q
} from "./geometry-DDkuJxGa.js";
const M = [
        [-4.62, -2.015, -126.85, -122.125],
        [-7.925, -5.22, -124.848, -122.125]
    ],
    K = [-.794, .565, .169],
    O = [2.92, 1.743, .878];

function R(t) {
    let e = [t];
    for (const [a, s, i, r] of M) e = e.flatMap(([n, o, c, f]) => {
        const u = Math.max(a, n),
            l = Math.min(s, o),
            x = Math.max(i, c),
            m = Math.min(r, f);
        return u >= l || x >= m ? [
            [n, o, c, f]
        ] : [
            [n, o, c, x],
            [n, o, m, f],
            [n, u, x, m],
            [l, o, x, m]
        ].filter(([b, z, P, X]) => b < z && P < X)
    });
    return e
}
const U = (t, e, a = 0) => M.some(([s, i, r, n]) => t > s - a && t < i + a && e > r - a && e < n + a),
    {
        PI: B,
        sin: $,
        cos: N,
        abs: Q,
        min: tt,
        max: D
    } = Math,
    E = B * .5,
    et = {
        cement: 9799798,
        soffit: 9601905,
        aggregate: 6642512,
        spa: 12102535,
        porcelain: 15128502,
        teal: 2252125,
        navy: 1389383,
        blue: 1660522,
        ice: 9677463,
        walnut: 6897708,
        ash: 10316099,
        oak: 8210732,
        wood: 6502690,
        splinter: 11829840,
        copper: 9523503,
        brass: 13737046,
        brushed: 12027207,
        bronze: 9197097,
        tarnish: 7884845,
        brassLight: 15253100,
        zinc: 8749688,
        steel: 6383204,
        iron: 4406583,
        pitch: 1644567,
        orange: 12083753,
        umber: 5255717,
        clay: 8731690,
        red: 9316635,
        oxblood: 5969685,
        ivory: 15915696,
        warm: 16765573,
        amber: 16756816,
        sea: 1983295,
        leather: 7356712
    },
    d = -2.69,
    S = -5.03,
    at = t => -121 - 1.12 * t,
    nt = t => d - .26 * (t + 1);

function ot(t, e = !1) {
    if (t > -121) return d;
    const a = Math.floor((-t - 121) / .56 + 1e-7);
    return D(S, d - .13 * (e ? a + 1 : 2 * (Math.floor(a * .5) + 1)))
}

function st(t, e, a) {
    return C(t, 10 * e, 0, a, -e * E)
}

function F({
    g: t,
    mat: e
}, a, s, i, r, n = 7, o = 0) {
    return A(t, e(a, s), i, r, o, n)
}

function rt(t, e, a, s, i, r = 16, n = 6) {
    const o = new w(s.map(p));
    return F(t, e, a, o.getPoints(r).map(c => c.toArray()), i, n)
}

function ct(t, e, a, s, i, r, n, o = 0) {
    const c = p(i).sub(p(s)),
        f = c.length(),
        u = p(s).addScaledVector(c, .5),
        l = t.box(e, a, u.x, u.y, u.z, r, f, n);
    return l.quaternion.setFromUnitVectors(new y(0, 1, 0), c.normalize()), o && l.rotateY(o), l
}

function it(t, e, a, s, i = 1.5) {
    const r = t.box("light", e, ...a, ...s);
    return r.material = t.mat("light", e, {
        emission: i
    }), r.userData.noShadow = !0, r
}
const H = 3072,
    L = 2304;

function W(t, e, a = H, s = L) {
    const [i, r, n, o] = e, c = t.attributes.uv;
    for (let f = 0; f < c.count; f++) {
        const u = (i + c.getX(f) * n) / a,
            l = 1 - (r + (1 - c.getY(f)) * o) / s;
        c.setXY(f, u, l)
    }
    return t
}

function ut(t, e, a, s, i, r, n, o = 0, c = 16777215) {
    const f = t.mat("paper", c, {
            map: "/theatre/house-prints.webp",
            alphaTest: .38,
            side: 2
        }),
        u = g(t.g, f, W(new v(r, n), Z[e]), [a, s, i]);
    return u.rotation.z = o, u.userData.noShadow = !0, u
}
const Z = {
        dive: [0, 0, 648, 960],
        seal: [656, 0, 648, 960],
        night: [1312, 0, 648, 960],
        exit: [1976, 0, 748, 193],
        route: [1976, 200, 748, 192],
        notice: [1976, 400, 414, 552],
        projection: [2400, 400, 658, 210],
        metal: [2400, 624, 658, 324],
        arrow: [2736, 0, 320, 384],
        show: [0, 976, 1992, 440],
        ticket: [2e3, 980, 602, 258],
        handbill: [2608, 960, 452, 638],
        coil: [2e3, 1250, 335, 335],
        control: [0, 1428, 1040, 372],
        dial: [1048, 1428, 350, 350],
        tape: [1408, 1432, 553, 158],
        carton: [1408, 1600, 545, 203],
        film: [0, 1824, 1376, 212],
        burnt: [2344, 1256, 248, 336],
        ...Object.fromEntries(Array.from({
            length: 9
        }, (t, e) => ["ABCDEFGHI" [e],
            [1408 + 184 * e, 1832, 176, 194]
        ])),
        soles: [1976, 1600, 1080, 221],
        tariff: [0, 2048, 647, 248],
        keycaps: [656, 2048, 320, 248],
        counter: [984, 2048, 320, 124],
        maker: [1312, 2048, 468, 120],
        ledgers: [1312, 2176, 468, 120],
        scenery: [1788, 2048, 548, 247],
        archive: [2344, 2048, 454, 242],
        tag: [984, 2176, 320, 120],
        denomination: [2808, 2048, 256, 247]
    },
    Y = Math.PI,
    ft = 32 / 7,
    lt = 13945780,
    xt = 1982806,
    mt = 9649972,
    bt = 4538937,
    pt = 12028242,
    ht = 13684418,
    dt = 2565922,
    h = {
        cast: ["concrete", "concrete", 2.93, .79],
        lime: ["plaster", "ceiling", 4.55, .88],
        wash: ["paint", "paint", 1.68, .64],
        oxide: ["iron", "iron", 1.27, .53],
        pine: ["wood", "wood", 1.52, .68]
    };

function T(t, e) {
    const a = G(t, e);

    function s(r, n, o = {}) {
        if (!h[r]) return e.mat(r, n, o);
        const [c, f, u, l] = h[r], x = "/surface/" + f;
        return e.mat(c, n, {
            map: x + ".webp",
            normalMap: x + "-n.webp",
            size: u,
            bump: l,
            repeat: !0,
            ...o
        })
    }
    const i = r => (n, o, ...c) => {
        if (!h[n]) return r(n, o, ...c);
        const f = r("matte", 16777215, ...c);
        return f.material = s(n, o), f
    };
    return {
        ...a,
        mat: s,
        box: i(a.box),
        rod: i(a.rod)
    }
}

function gt(t, e, a, s, i = 0, r = 0, n = 0) {
    const o = new V;
    return o.position.set(e, a, s), o.rotation.set(r, i, n, "YXZ"), t.g.add(o), T(o, t.kit)
}

function wt(t, e, a, s, i, r = 0) {
    const n = I(t.g, e, a.map(([o, c]) => [o, -c]), i, [0, s - i * .5, 0], 0, r);
    return n.rotation.x = -Y / 2, n
}

function yt(t, e, a, s, i, r, n, o = 0, c = 0, f = 0, u = [0, 0, 1, 1]) {
    const l = new v(r, n),
        x = l.attributes.uv;
    for (let b = 0; b < 4; b++) x.setXY(b, u[0] + u[2] * x.getX(b), u[1] + u[3] * x.getY(b));
    const m = g(t.g, e, l, [a, s, i]);
    return m.rotation.set(c, o, f, "YXZ"), m
}

function vt(t, e) {
    return new k(...t.map(s => new q(...s))).getPoints(e).map(s => s.toArray())
}

function Mt(t, e, a, s, i = 13, r = 6) {
    const n = new w(a.map(u => new y(...u))),
        o = new j(n, i, s, r),
        c = o.attributes.uv,
        f = n.getLength();
    for (let u = 0; u < c.count; u++) c.setXY(u, c.getX(u) * f, c.getY(u) * s * Y * 2);
    return g(t.g, e, o)
}
export {
    T as A, ft as B, et as C, D, Q as E, tt as F, R as G, nt as H, at as I, ot as J, Z as K, wt as L, ht as M, Y as P, U as a, M as b, rt as c, O as d, B as e, N as f, yt as g, Mt as h, W as i, xt as j, lt as k, gt as l, dt as m, bt as n, pt as o, mt as p, vt as q, ut as r, $ as s, F as t, S as u, ct as v, K as w, d as x, st as y, it as z
};