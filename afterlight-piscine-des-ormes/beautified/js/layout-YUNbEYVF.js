import {
    V as Vn,
    Q as Cn
} from "./span-transfer-eEsnlPBS.js";
import {
    c as Qn,
    m as In
} from "./batch-BPzNVgIu.js";
import {
    bD as u2,
    bE as _n,
    bF as Gn,
    bG as o3,
    bH as Fn,
    u as Zn,
    t as Nn
} from "./acoustics-Dt6aS7Gy.js";
import {
    A as T4,
    v as g,
    Z as x1,
    ai as Y4,
    e as W,
    t as O,
    _ as J,
    aa as S0,
    a5 as K0,
    a6 as L,
    a4 as K,
    Y as r0,
    d as M,
    W as n1,
    a8 as o1,
    a7 as I0,
    l as m0,
    X as p1,
    c as w,
    r as P0,
    s as vt,
    T as c0,
    m as U1,
    w as En,
    b as Rn,
    a0 as A2,
    a3 as p3,
    aj as f2
} from "./teaching-D_acCtQJ.js";
import {
    D as b0,
    l as o2,
    k as Wn,
    j as M2,
    G as yo,
    p as k2,
    s as X4,
    b as Mt,
    V as x2,
    d as qt,
    i as Qo,
    o as Hn,
    P as to,
    m as m3,
    t as On,
    n as B4,
    C as D4,
    E as Un,
    c as Kn,
    N as L4,
    z as Jn,
    q as wn,
    a3 as oe
} from "./geometry-DDkuJxGa.js";
import {
    P as H1,
    d as X0,
    p as xt,
    n as m1,
    b as E,
    v as jt,
    m as R0,
    e as v0,
    s as N,
    f as m2,
    g as Uo,
    i as M1,
    h as i1,
    a as M0,
    j as h0,
    w as Ko,
    k as _o,
    t as $t,
    o as fo,
    c as R2,
    q as Bt,
    r as W2,
    u as te,
    x as zo,
    y as ne,
    z as Go,
    l as ee,
    A as se,
    B as V4,
    C as ce
} from "./debris-drinks-Ch2uErqA.js";
import {
    g as Jo,
    w as L3,
    d as ae,
    n as V3,
    f as C4
} from "./horizon-lierre-wVOnXSxN.js";
import {
    l as F,
    g as I1,
    h as $1,
    P as Z0,
    A as re
} from "./plunge-parts-Cs7r2_Zx.js";
import {
    b as G,
    s as H2,
    p as H0,
    e as U0,
    f as e0,
    g as c1,
    t as wo,
    n as j0,
    h as y0,
    j as u0,
    k as z0,
    l as n0,
    m as C,
    o as e2,
    q as l1,
    d as D0,
    i as x0,
    u as N0,
    v as X1,
    r as T0,
    w as Q0,
    x as d0,
    y as _1,
    z as s2,
    A as Q4,
    B as I4,
    a as vo,
    C as ie,
    D as no,
    c as B1,
    E as le,
    F as fe,
    G as xe,
    H as ue,
    I as U2,
    J as a1,
    K as O2,
    L as t3,
    M as K1,
    N as Mo,
    O as qo
} from "./arcade-palette-BijxMDs_.js";
import "./pool-Bq9Pi5Nt.js";
import "./engine-DGWLjpSb.js";
import "./textiles-C-hr_vtY.js";
import "./iris-DwKJuJb9.js";
const {
    PI: F1,
    sin: t0,
    cos: i0,
    min: Io,
    max: b2,
    abs: W0,
    hypot: _4
} = Math, Q1 = F1 * .5, s0 = [-1, 1], c2 = 15130058, h3 = 16116694, eo = 5480348, be = 2512994, V2 = 2573908, f1 = 11699788, G1 = 13223868, ut = 9453856, de = 2696737, G4 = 1579802, pe = 14214100, d1 = (o, t, c, e = .62) => ({
    map: "/" + o + ".webp",
    normalMap: "/" + o + "-n.webp",
    size: t,
    roughness: c,
    bump: e,
    repeat: !0
}), $o = {
    ...d1("nocturne/basin-folio", 1, .38, .53),
    repeat: !1
}, C3 = d1("surface/iron", .67, .43, .623), Q3 = d1("nocturne/basin-cours", 3.2, .298, .693), me = d1("theatre/house-patina", .58, .42, .702), Dt = d1("theatre/house-glaze", .57, .289, .469), he = {
    deck: ["deckTile", {
        ...Q3,
        pitch: 0,
        roughness: .394
    }],
    bath: ["ceramic", {
        ...Q3,
        roughness: .213,
        bump: .761
    }],
    bar: ["deckTile", {
        ...Dt,
        pitch: 0,
        roughness: .318
    }],
    glaze: ["ceramic", Dt],
    enamel: ["paint", {
        ...C3,
        metalness: .043
    }],
    grit: ["concrete", d1("surface/screed", 1.33, .75, .807)],
    vein: ["concrete", d1("marees/basin-cast", 3.16, .674, .824)],
    stone: ["concrete", d1("surface/damaged", 2.92, .767, .72)],
    patina: ["bronze", me],
    rusty: ["rust", d1("surface/rust", .58, .748, .78)],
    iron: ["iron", {
        ...C3,
        roughness: .592,
        metalness: .437
    }],
    rail: ["chrome", {
        ...d1("nocturne/basin-chrome", .41, .138, .395),
        metalness: .913
    }],
    scale: ["steel", {
        ...d1("nocturne/basin-chrome", .462, .337, .719),
        metalness: .589
    }],
    oak: ["wood", d1("theatre/house-oak", 1.21, .655, .718)],
    fouled: ["matte", {
        ...d1("surface/scum", .53, .877, .657),
        side: b0
    }],
    print: ["paint", $o],
    inked: ["paint", {
        ...$o,
        alphaTest: .405,
        roughness: .634,
        side: b0
    }],
    lettering: ["paint", {
        ...$o,
        roughness: .474,
        metalness: .08
    }],
    rubberized: ["rubber", {
        ...$o,
        roughness: .477
    }],
    tag: ["paint", {
        ...$o,
        alphaTest: .325,
        roughness: .726
    }],
    leaf: ["leaf", {
        map: "/art/litter-leaves.webp",
        alphaTest: .411,
        side: b0
    }],
    ivy: ["leaf", {
        map: "/env/yard/ivy.webp",
        normalMap: "/theatre/outside-ivy-n.webp",
        alphaTest: .404,
        bump: .619,
        side: b0
    }],
    bark: ["matte", d1("surface/wood", .66, .794, .714)],
    cement: ["matte", {
        map: "/art/litter-grit.webp",
        alphaTest: .374,
        roughness: .726
    }],
    float: ["vinyl", {
        ...Dt,
        finish: 35,
        roughness: .252
    }],
    line: ["fabric", {
        finish: 35,
        roughness: .716
    }],
    hook: ["metal", {
        finish: 35,
        metalness: .61,
        roughness: .341
    }],
    sling: ["fabric", {
        ...d1("surface/fabric", .582, .859, .649),
        side: b0
    }]
};

function I3(o, t, c = 16777215, e = {}) {
    const [n, s] = he[t] || [t, {}];
    return o.mat(n, c, {
        ...s,
        ...e
    })
}
class e1 extends T4 {
    constructor(t, c, e, n = 0, s = 0, i = 0, a = 0) {
        super(t, c, "Nocturne · " + e, n, s, i), this.parent.position.y = a
    }
    emit() {
        for (const [t, c] of this.parts) {
            const e = c.emit(this.parent, I3(this.kit, t));
            e && (e.name = this.parent.name + " · " + t, ["tag", "leaf", "inked", "cement"].includes(t) && (e.userData.noShadow = !0))
        }
        this.parts.clear()
    }
    slab(t, c, e, n, s, i, a, r, l = {}) {
        const f = this.kit.box(this.parent, "matte", 16777215, e, n, s, i, a, r);
        return f.name = this.parent.name + " · " + t, f.material = I3(this.kit, t, c, l), f
    }
    solid(t, c, e, n, s = -.2, i = 3.9, a = 0) {
        const r = g(t, 0, c).applyQuaternion(this.parent.quaternion).add(this.parent.position);
        this.kit.block(r.x, r.z, e, n, this.parent.rotation.y + a, s, i)
    }
}

function Fo(o, t, c, e) {
    for (let n = t; n < o.count; n++) o.uv[n * 2] += c, o.uv[n * 2 + 1] += e
}

function $0(o, t, c, e = .005, n = G1, s = 6) {
    const [i] = Y4(c), a = W(t, c, e * .68);
    o.rod(W(t, c, -e * .17), a, e, n, s, !0);
    const r = W(a, c, e * .04);
    o.rod(W(r, i, -e * .57), W(r, i, e * .57), e * .122, 3485997, 4)
}

function h2(o, t, c, e, n, s, i = 16, a = 6) {
    const [r, l] = Y4(c), f = Array.from({
        length: i + 1
    }, (x, u) => W(t, r, e * i0(O * u / i)).addScaledVector(l, e * t0(O * u / i)));
    o.tube(f, n, s, a, {
        axis: c
    })
}

function Y1(o, t, c, e = null, n = 1, s = !1) {
    const i = o.count,
        a = x1(c);
    for (const [r, l] of t.entries()) {
        const [f, x] = e ? e[r] : [l.x, -l.z];
        o.vertex(l, f, x, a, n), r > 1 && o.triangles.push(i, i + r - 1 + Number(s), i + r - Number(s))
    }
}

function K2(o, t, c, e, n, s = 0, i = !0, a = 1) {
    const r = e.map(([x, u, b = 0]) => g(t + b, u, x)),
        l = e.map(([x, u, b = 0]) => g(c - b, u, x));
    let f = s;
    for (let x = 0; x < e.length; x++) {
        const u = (x + 1) % e.length,
            b = f + r[x].distanceTo(r[u]);
        o.quad(r[x], r[u], l[u], l[x], n, [f, t, b, c], a), f = b
    }
    if (i) {
        const x = e.map(([u, b]) => [u, b + s]);
        Y1(o, r, n, x, a * .68, !0), Y1(o, l, n, x, a * .68)
    }
}

function C0(o, t, c, e, n, s) {
    o.quad(t, t.clone().add(c), t.clone().add(c).add(e), t.clone().add(e), n, s)
}
const g3 = [{
    x: 0,
    z: 12.5,
    yaw: 0,
    half: 6.25,
    label: "sud"
}, {
    x: -6.25,
    z: 0,
    yaw: -Q1,
    half: 12.5,
    label: "ouest"
}, {
    x: 6.25,
    z: 0,
    yaw: Q1,
    half: 12.5,
    label: "est"
}, {
    x: 0,
    z: -12.5,
    yaw: F1,
    half: 6.25,
    label: "nord"
}];

function k3(o, t, c, e) {
    return new e1(o, t, e + " " + c.label, c.x, c.z, c.yaw)
}
const _3 = o => [...new Set(o)].sort((t, c) => t - c);

function y3(o, t, c, e, n, s) {
    const i = _3([c, e, ...n.flatMap(a => [a[2], a[3]])]);
    for (let a = 1; a < i.length; a++) {
        const r = i[a - 1],
            l = i[a],
            f = n.filter(u => u[2] < l && u[3] > r),
            x = _3([o, t, ...f.flatMap(u => [u[0], u[1]])]);
        for (let u = 1; u < x.length; u++) {
            const b = x[u - 1],
                d = x[u],
                p = f.findLast(m => m[0] < d && m[1] > b);
            (!p || p[4]) && s(b, d, r, l, p?.[4])
        }
    }
}

function ge(o, t, c) {
    const e = .084 * t0(2.42 * o + 1.31 * t) + .045 * i0(3.67 * t + .532 * o) + .062 * i0(.895 * t - 1.11 * o);
    if (c) {
        const a = S0(.24 * (6 - t) / 13),
            r = .969 + e - .246 * S0(b2(W0(o) - 5.29, W0(t) - 11.53));
        return [(1 - a) * r, (1 - .326 * a) * r, (1 - .123 * a) * r]
    }
    const n = S0(b2(W0(o) - 9.571, W0(t) - 15.64)),
        i = .66 + .16 * S0((W0(t) - 12.33) * 1.13) + e + .046 * i0(3.2 * o - 6.15 * t) - .15 * n;
    return [i, i * .992, i * .971]
}

function F4(o, t, c, e, n, s, i) {
    const a = (t + c) / 2,
        r = (e + n) / 2,
        l = .121,
        f = i ? (u2(n) - u2(e)) / (n - e) : 0,
        x = 1 / _4(1, f),
        u = o.slab(i ? "bath" : "deck", s, a, (i ? u2(r) : 0) - l * x * .5, r + f * x * l * .5, c - t, l, (n - e) / x);
    f && (u.rotation.x = -Math.atan(f));
    const b = u.geometry = u.geometry.clone(),
        {
            uv: d,
            position: p,
            normal: m
        } = b.attributes,
        h = [];
    for (let k = 0; k < d.count; k++) {
        const y = p.getX(k) + a,
            v = p.getZ(k) * x + r;
        W0(m.getY(k)) > .98 && d.setXY(k, y, i ? -v : .05 - v), m.getY(k) > .98 ? h.push(...ge(y, v, i)) : h.push(.31, .28, .234)
    }
    b.setAttribute("color", new o2(h, 3))
}

function Z4(o, t, c, e = !1) {
    const n = o.material(e ? "bath" : "deck"),
        s = o.material("grit");
    for (const [i, a, r, l] of t) {
        const f = e ? u2((r + l) / 2) : 0,
            x = a - i,
            u = l - r,
            b = (i + a) / 2,
            d = (r + l) / 2;
        o.slab("grit", 7891282, b, f - .058, d, x, .08, u);
        for (let p = 0; p < x * 10 - .01; p++)
            for (let m = 0; m < u * 10 - .01; m++) {
                const h = i + .05 + p * .1,
                    k = r + .05 + m * .1,
                    y = _4((h - b) / (.5 * x), (k - d) / (.5 * u)) < .32 + .51 * c(),
                    z = J(e ? pe : 14271654, (y ? .561 : .753) + .183 * c()),
                    j = (c() - .5) * (y ? .4 : .018),
                    $ = (c() - .5) * .069,
                    S = f + c() * .004 - .003,
                    T = (V, D) => g(h + V * i0(j) - D * t0(j), S + V * $, k + V * t0(j) + D * i0(j)),
                    Y = .0475,
                    A = (y ? .027 : .004) + .042 * c() ** 4,
                    P = [
                        [Y - A, Y],
                        [Y, Y - A],
                        [Y, -Y],
                        [-Y, -Y],
                        [-Y, Y]
                    ];
                if (y) {
                    if (c() < .59) {
                        for (let V = 0; V < 6; V++) {
                            const D = k - .037 + V * .0142;
                            s.beam(g(h - .039, f - .017, D - .006), g(h + .032 - c() * .019, f - .017, D + .007), .004, .004, J(12429960, .552 + .322 * c()), 0, .79)
                        }
                        continue
                    }
                    P.splice(0, 2, [-Y + c() * .034, Y], [Y, -Y + .014])
                }
                const X = P.map(([V, D]) => T(V * .963, D * .963)),
                    B = X.map(V => [V.x, (e ? 0 : .05) - V.z]);
                Y1(n, X, z, B);
                for (let V = 0; V < X.length; V++) {
                    const D = (V + 1) % X.length,
                        _ = T(...P[V]),
                        R = T(...P[D]);
                    _.y -= .0026, R.y -= .0026, n.quad(X[V], _, R, X[D], z, null, .83), s.quad(_, g(_.x, f - .019, _.z), g(R.x, f - .019, R.z), R, 10190948)
                }
            }
        for (let p = 0; p < (e ? 26 : 34); p++) {
            const m = .002 + .009 * c() ** 1.5,
                h = b + x * (c() - .5),
                k = d + u * (c() - .5),
                y = c() < .281 ? eo : c() < .61 ? 13942436 : 8411713,
                v = g(h + m, f - .017, k),
                z = g(h, f - .017, k - m),
                j = g(h, f - .017 + m * .92, k),
                $ = g(h - m * .81, f - .017, k + .005);
            for (const [S, T] of [
                    [v, z],
                    [z, $],
                    [$, v]
                ]) Y1(s, [S, T, j], y)
        }
    }
}

function ke(o, t) {
    const c = t.rng(178463),
        e = [
            [-10.65, 10.65, 12.85, 16.5, [
                [-6.2, -5.7, 13.55, 13.85],
                [-3.8, -3.5, 13.35, 13.65],
                [-7.6, -7.2, 15.25, 15.55],
                [1.2, 1.8, 14.05, 14.45],
                [8.6, 9, 15.65, 16.05]
            ]],
            [-10.65, 10.65, -16.5, -12.85, [
                [-5.8, -5.4, -14.25, -14.05],
                [4.4, 5.1, -13.95, -13.45]
            ]],
            [-10.65, -6.6, -12.85, 12.85, [
                [-7.8, -7.2, 8.35, 8.85],
                [-8.3, -7.9, 3.55, 3.85],
                [-7.9, -7.4, -6.15, -5.75],
                [-9.4, -8.7, -9.95, -9.55]
            ]],
            [6.6, 10.65, -12.85, 12.85, [
                [7.4, 7.8, -9.85, -9.55],
                [8.8, 9.3, -3.85, -3.35],
                [7.2, 7.7, 11.05, 11.35]
            ]]
        ];
    for (const [n, s, i, a, r] of e) {
        const l = new e1(o, t, "Plages · carrelage"),
            f = s - n > 12,
            x = Math.sign(f ? i + a : n + s),
            u = [];
        if (f) {
            const b = x === 1 ? 12.95 : -13.05,
                d = x === 1 ? 13.15 : -13.25;
            u.push([-6.8, 6.8, b, b + .1, 6330001], [-6.9, 6.9, d, d + .1, 13599333])
        } else {
            const b = x === 1 ? 6.7 : -6.8,
                d = x === 1 ? 6.9 : -7;
            u.push([b, b + .1, i, a, 6330001], [d, d + .1, i, a, 13599333])
        }
        for (let b = -9; b <= 9; b += 3) f ? u.push([b, b, i, a, c2]) : u.push([n, s, b + .05, b + .05, c2]);
        y3(n, s, i, a, [...u, ...r], (b, d, p, m, h = 14734785) => F4(l, b, d, p, m, h, !1)), Z4(l, r, c), l.emit()
    }
}
const N4 = [-5, -2.5, 0, 2.5, 5],
    E4 = [
        [-3.75, -10.65],
        [1.25, -10.65]
    ];

function ye(o, t) {
    const c = new e1(o, t, "Radier · cinq couloirs"),
        e = t.rng(439877),
        n = [
            [-4.5, -3.9, 7.8, 8.2],
            [-1.2, -.7, 9.3, 9.6],
            [4.1, 4.7, -8.9, -8.4],
            [5.3, 5.8, -9.8, -9.4],
            [2.9, 3.4, -11.9, -11.6]
        ],
        s = [];
    for (const a of N4) {
        const r = a === 5 ? 9.6 : 10.6;
        s.push([a - .1, a + .1, -10.4, r, V2], [a - .5, a + .5, -10.6, -10.4, V2], [a - .5, a + .5, r, r + .2, V2])
    }
    const i = E4.map(([a, r]) => [a - .35, a + .35, r - .35, r + .35]);
    y3(-6.25, 6.25, -12.5, 12.5, [
        [-6.25, 6.25, -7, -7, V2],
        [-6.25, 6.25, 6, 6, V2], ...s, ...n, ...i
    ], (a, r, l, f, x = 13294287) => F4(c, a, r, l, f, x, !0)), Z4(c, n, e, !0), c.emit()
}

function ze(o, t, c) {
    const e = k3(o, t, c, "Paroi de bassin"),
        n = c.half,
        s = n === 6.25,
        i = s && c.z > 0 ? -1.42 : -3.336,
        a = [
            [-n, n, -.2, 0, eo],
            [-n, n, -.5, -.4, 4688002],
            [-n, n, -.6, -.5, 3634808],
            [-n, n, -1.2, -1.1, 8433572]
        ];
    if (s)
        for (const r of N4) a.push([r - .1, r + .1, i, -.3, V2], [r - .5, r + .5, -.9, -.7, V2]);
    else
        for (const r of [-9, -6, -2, 2, 6, 9]) a.push([r, r, i, 0, c2]);
    y3(-n, n, i, 0, a, (r, l, f, x, u = 14605251) => {
        if (f >= -.2) return;
        const b = e.slab("bath", u, (r + l) / 2, (f + x) / 2, .084, l - r, x - f, .168),
            d = b.geometry = b.geometry.clone(),
            {
                uv: p,
                position: m,
                normal: h
            } = d.attributes,
            k = [];
        for (let y = 0; y < p.count; y++) {
            const v = m.getX(y) + (r + l) / 2,
                z = m.getY(y) + (f + x) / 2;
            W0(h.getZ(y)) > .99 && p.setXY(y, v, z);
            let j = .943 + .034 * i0(v * 3.48) + .018 * t0(v * 5.15);
            j *= 1 - .161 * S0((-z - 1) * .84) - .214 * S0((W0(v) - n + 1.235) * .86), k.push(j * .925, j, j * .969)
        }
        d.setAttribute("color", new o2(k, 3))
    })
}

function ve(o, t) {
    ye(o, t), ke(o, t);
    for (const c of g3) ze(o, t, c)
}
const Me = {
    one: [0, 0, 320, 416],
    two: [320, 0, 320, 416],
    three: [640, 0, 320, 416],
    four: [960, 0, 320, 416],
    five: [1280, 0, 320, 416],
    stop: [1600, 0, 448, 232],
    maker: [1600, 232, 448, 184],
    tread: [0, 416, 704, 704],
    stand: [704, 416, 704, 704],
    programme: [1408, 416, 448, 608],
    ticket: [1856, 416, 192, 456],
    badge: [1856, 872, 192, 152],
    ruler: [1408, 1024, 640, 96],
    graph: [0, 1120, 960, 648],
    initials: [960, 1120, 512, 368],
    rust: [1472, 1120, 576, 648],
    lace: [960, 1488, 512, 280],
    deep: [0, 1768, 364, 130],
    low: [0, 1898, 364, 130],
    mid: [364, 1768, 364, 130],
    rim: [364, 1898, 364, 130],
    dirt: [728, 1768, 1320, 280]
};

function Y0(o, t = 4) {
    const [c, e, n, s] = Me[o];
    return [(c + t) / 2048, 1 - (e + s - t) / 2048, (c + n - t) / 2048, 1 - (e + t) / 2048]
}

function qe(o, t, c) {
    const e = o.material("glaze");
    o.slab("grit", 5786941, 0, -.106, .054, 2 * t, .177, .092), o.slab("grit", 6773059, 0, -.105, .311, 2 * t, .181, .074);
    const n = Math.round(t * 10),
        s = t * 2 / n;
    let i = 0;
    for (let l = 0; l < n; l++) {
        const f = -t + s * l + .0014,
            x = f + s - .0028;
        l % 5 === 0 && (i = c() ** 3);
        const u = i * .242 + c() * .115,
            b = J(L(c, [5743005, 4820621, 5678244, 6661021, 6136491]), 1 - u),
            d = c() < .089 ? -.008 - c() * .034 : -.0013,
            p = c() < .06 ? -.143 : -.199;
        if (e.quad(g(f, p, 0), g(f, -.045, 0), g(x, -.045, 0), g(x, p, 0), b, [l * .1, -.197, l * .1 + .155, .001]), p > -.19) {
            const v = J(b, .631),
                z = f + (x - f) * c();
            Y1(e, [g(f, p, 0), g(z, p, -.001), g(f, -.189, 0)], v, [
                [f, p],
                [z, p],
                [f, -.189]
            ]), Y1(e, [g(x, -.196, 0), g(z, p, -.001), g(x, p, 0)], v, [
                [x, -.196],
                [z, p],
                [x, p]
            ])
        }
        const m = .003 - .0037 * c() ** 3,
            h = L(c, [c2, h3, c2, 14930873, 12627342]),
            k = [
                [3e-4, -.045],
                [-.002, -.029],
                [-.001, -.017, .001],
                [.002, -.009, .002],
                [.009, -.003, .002],
                [.019, m - .001, .003],
                [.036, m, .003],
                [.082, m - .001, .003],
                [.091, -.002, .002],
                [.096, -.011, .001],
                [.097, -.037]
            ];
        if (K2(e, f, x, k, h, .452 * c(), !0, 1 - u), d < -.007) {
            const v = g(f + .03, d * .27, .039);
            Y1(o.material("grit"), [g(f + .003, m + 3e-4, .065), g(f + .072, m + 3e-4, .078), g(f + .113, m + .001, .05), v], 7492672)
        }
        const y = -.001 + .0015 * c();
        K2(o.material("bar"), f, x, [
            [.269, -.036],
            [.269, -.007],
            [.274, y, .002],
            [.346, y, .002],
            [.349, -.006],
            [.349, -.03]
        ], l % 23 === 1 ? eo : h, .772 * c(), !0, 1 - u * .85)
    }
    const a = o.material("tag"),
        r = o.material("fouled");
    for (let l = 0; l < t * 1.35; l++) {
        const f = -t + .5 + c() * (2 * t - 1),
            x = .13 + .87 * c(),
            u = .142 + .126 * c();
        C0(a, g(f + x / 2, -.038 - u, -.0013 - l * 35e-6), g(-x, 0, 0), g(0, u, 0), 12168846, Y0(l % 4 ? "lace" : "rust"));
        for (let b = 0; b < c() * 9; b++) {
            const d = f + (c() - .5) * x,
                p = .027 + c() ** 3 * .172,
                m = .002 + c() * .008;
            r.patch(1, 4, (h, k) => g(d + (h - .5) * m + t0(k * 12) * .002, -.116 - k * p, -.0015 - k * (.004 + c() * .004) - .003 * h), 11383153, [0, 0, .03, .19])
        }
    }
}

function je(o, t, c) {
    const e = o.material("iron"),
        n = o.material("bar"),
        s = o.slab("grit", 3616036, 0, -.134, .183, 2 * t, .066, .173);
    s.name = "Caniveau";
    for (const f of s0) {
        const x = .183 + f * .081;
        e.box(g(0, -.057, x), t * 2, .106, .007, 7953205), e.box(g(0, -.024, x - f * .0063), t * 2, .007, .012, 8937793), e.rod(g(-t, -.018, .183 + f * .048), g(t, -.018, .183 + f * .048), .0042, 8218707, 6)
    }
    const i = t * 2 / Math.round(t * 2 / .0389);
    let a = 0,
        r = 1;
    const l = [15721417, 15128500, 13878694, 12891551];
    for (let f = 0; f < Math.round(2 * t / i); f++) {
        if (f % 13 === 0 && (a = c() ** 4, r = .82 + c() * .164), a > .537 && c() < .375) continue;
        const x = -t + (f + .5) * i,
            u = c() < .041 + a * .15 ? eo : L(c, l),
            b = x - .013,
            d = x + .013,
            p = c() * .002,
            m = -3e-4 - .002 * c() - a * .007 * c(),
            h = c() < .031 + a * .125,
            k = .107 + (h && f % 2 ? .056 * c() : 0),
            y = .259 - (h && f % 2 === 0 ? .077 * c() : 0),
            v = [
                [k, -.023],
                [k, -.0085, 3e-4],
                [k + .006, m, .0018],
                [y - .006, m + p, .0018],
                [y, -.0085, 3e-4],
                [y, -.023]
            ];
        if (K2(n, b, d, v, u, .46 * c(), !0, r * (1 - a * .42 - c() * .139)), f % 19 === 8) {
            const z = o.material("rusty");
            z.rod(g(x, -.009, .132), g(x, m + 6e-4, .132), .0058, 11766365, 7, !0), z.rod(g(x, -.009, .234), g(x, m + .001, .234), .0058, 8938314, 7, !0)
        }
    }
}

function Ao(o, t, c) {
    o.material("iron").box(g(t, .0015, .438 + .184 / 2), .51 + .016, .005, .184 + .017, 7561287, .0013), C0(o.material("print"), g(t - .51 * .5, .0044, .438 + .184), g(.51, 0, 0), g(0, 0, -.184), c2, Y0(c))
}

function $e(o, t) {
    const c = o.material("patina"),
        e = o.material("iron");
    for (const n of s0) {
        const s = (t + .175) * n;
        o.slab("grit", 5850161, s, -.101, .175, .35, .175, .35), c.box(g(s, -.005, .175), .346, .012, .346, 9860690, .003);
        for (let i = -5; i <= 5; i++) {
            const a = .382 - .062 * W0(i);
            e.box(g(s - .023 * i, .0012, .175 + .023 * i), a, .001, .012, G4, 0, K(-F1 * .25))
        }
        for (const i of s0)
            for (const a of s0) $0(e, g(s + i * .141, .0016, .175 + a * .141), r0, .009, 10259301)
    }
}

function Ae(o, t) {
    const c = t.rng(1817342);
    for (const e of g3) {
        const n = k3(o, t, e, "Goulotte"),
            s = e.half;
        je(n, s, c), qe(n, s, c), e.x ? (Ao(n, e.x > 0 ? 8.23 : -8.23, "deep"), Ao(n, e.x > 0 ? .5 : -.5, "mid"), Ao(n, e.x > 0 ? -9.82 : 9.82, "low")) : ($e(n, s), e.z > 0 ? Ao(n, -.48, "low") : Ao(n, -1.34, "rim")), n.emit()
    }
}

function rt(o, t, c, e, n, s = 3, i = !0) {
    const a = o.material("scale"),
        r = o.material("iron"),
        l = g(t, c, e),
        f = n / .024;
    a.lathe(l, r0, [
        [0, .079 * f, .44],
        [.005, .079 * f, .71],
        [.011, .074 * f],
        [.012, .041 * f],
        [.018, .038 * f],
        [.031, .035 * f],
        [.032, n]
    ], G1, i ? 22 : 14), r.rod(M(l, 0, -.002), M(l, 0, .004), .082 * f, 6376761, i ? 22 : 14);
    for (let x = 0; x < s; x++) {
        const u = x * O / s + .48,
            b = M(l, .056 * f * i0(u), .012, .056 * f * t0(u));
        r.rod(M(b, 0, -.002), M(b, 0, .0015), .011 * f, f1, 8, !0), $0(a, b, r0, .0085 * f, 9336161)
    }
    h2(o.material("rusty"), M(l, 0, .032), r0, n + .0015, .0029, ut, 15, 4)
}

function Se(o, t) {
    const {
        left: c,
        right: e,
        top: n,
        count: s,
        rise: i,
        run: a
    } = _n, r = new e1(o, t, "Marches · petit bain"), l = (c + e) * .5, f = e - c, x = r.material("scale"), u = r.material("glaze");
    for (let d = 0; d < s; d++) {
        const p = n - d * a,
            m = p - a,
            h = -(d + 1) * i,
            k = 1.28 + h,
            y = a;
        d < s - 1 && r.slab("bath", 15263182, l, h - k / 2, m + y * .5, f, k, y), K2(u, c + .01, e - .01, [
            [m - .009, h - .066],
            [m - .009, h - .009],
            [m - .006, h - .002],
            [m + .003, h + .002],
            [m + .069, h + .002],
            [m + .069, h - .004]
        ], d % 2 ? be : eo, .23 * d);
        for (const v of [.027, .039, .051]) x.box(g(l, h + .002, m + v), f - .06, .0026, .0048, 9337168);
        for (const v of s0) x.rod(g(l + v * (f * .5 - .043), h, m + .046), g(l + v * (f * .5 - .043), h + .004, m + .046), .011, G1, 8, !0)
    }
    const b = r.material("rail");
    for (const d of [c, e]) {
        const p = [g(d, -1.246, 10.255), g(d, -.29, 10.255)];
        for (let m = 0; m <= 8; m++) {
            const h = (1 - m / 8) * 1.14;
            p.push(g(d, -.146 + .191 * i0(h), 10.446 - .191 * t0(h)))
        }
        p.push(g(d, .955, 12.284), g(d, .979, 12.37), g(d, .987, 12.42));
        for (let m = 0; m <= 12; m++) {
            const h = m / 12 * F1 * .5;
            p.push(g(d, .811 + .176 * i0(h), 12.936 + .176 * t0(h)))
        }
        p.push(g(d, -.011, 13.112)), b.tube(p, .025, G1, 14, {
            axis: K0
        }), b.rod(g(d, -.719, 11.44), g(d, .54, 11.44), .019, 12102296, 12), rt(r, d, -s * i, 10.255, .024), rt(r, d, -4 * i, 11.44, .019), rt(r, d, .001, 13.112, .024), r.solid(d, 11.68, .084, 2.966, -1.4, 1.05)
    }
    r.emit()
}

function G3(o, t, c, e, n, s) {
    const i = 7 + Math.floor(4 * s()),
        a = s() * O,
        r = L(s, [12809287, 14593403, 15244385, 11493932, 10180920]),
        l = .02564 + 67e-5 * s(),
        f = (s() - .5) * .51,
        x = (h, k, y) => {
            const v = c + h * e + k * f,
                z = l + y;
            return M(t, z * i0(v), k * n, z * t0(v))
        },
        u = [];
    for (let h = 0; h < i; h++) {
        const k = O * (h + .433 * s()) / i + a,
            y = .371 + .633 * s();
        u.push([y * i0(k), y * t0(k)])
    }
    const b = o.count,
        d = .374 * s(),
        p = .415 * s(),
        m = J(r, .628);
    o.vertex(x(0, 0, .0013), d, p, m);
    for (const h of [.647, 1])
        for (const [k, y] of u) o.vertex(x(h * k, h * y, (1 - h) * .0031 * s()), d + .04 * k * h, p + n * y * h, m, h < .95 ? .798 + s() * .663 : 1.75);
    for (let h = 0; h < i; h++) {
        const k = b + 1 + h,
            y = b + 1 + (h + 1) % i;
        o.triangles.push(b, y, k, k, y + i, k + i, k, y, y + i)
    }
}

function F3(o, t, c) {
    const e = o.material("fouled"),
        n = o.material("rusty");
    for (let s = 0; s < 18; s++) {
        const i = c() * O,
            a = (c() - .5) * .027,
            r = M(t, .025 * t0(i), a, .025 * i0(i)),
            l = .0012 + c() * .0051;
        n.ball(r, l, l * 1.21, l * .936, L(c, [13806439, 10457960, 8941625]), 5, 3);
        const f = .028 + c() ** 3 * .173,
            x = c() * .023,
            u = c() * 2.94;
        e.patch(1, 7, (b, d) => {
            const p = l * (b - .5) * (1 - d * .926),
                m = d * .011 + .011 * t0(u * d) * d;
            return M(r, t0(i) * m + x * d + p, -d * f, i0(i) * m - .013 * d * d + .008 * t0(12 * d) * d + .317 * p)
        }, L(c, [7828802, 8357688, 7563313, 10918726]), [0, 0, .027, f])
    }
}

function Pe(o, t, c, e, n) {
    const s = o.material("rail"),
        i = o.material("scale"),
        a = o.material("rusty"),
        r = .3 * c,
        l = -.269,
        f = (v, z, j = 0) => g(r + j, v, z),
        x = n && c > 0 ? .045 : .008,
        u = n1([f(.477, .486), f(.566, .483), f(.667, .421, .008), f(.731, .313, .013), f(.744, .189, x * .68), f(.711, .088, x), f(.624, .017, x), f(.517, -.043, .681 * x)], n ? 19 : 13),
        b = [f(.018, .487), f(.083, .487), f(.183, .486), f(.368, .486), ...u, f(.224, -.173, .34 * x), f(.08, -.24), f(.033, -.26), f(-.018, -.268), f(-.18, l)],
        d = s.count;
    s.tube(b, .02533, G1, n ? 22 : 14, {
        axis: K0,
        texture: 1.291,
        shade: (v, z) => .774 + .186 * t0(v * 3) + .057 * i0(5 * z + 2.444 * v)
    }), Fo(s, d, .49 * t(), .66 * t());
    const p = f(e + .136, l),
        m = [f(-.18, l), p];
    for (let v = 1; v <= 8; v++) {
        const z = v / 8 * Q1;
        m.push(f(e + .136 - .136 * t0(z), l + .136 * (1 - i0(z))))
    }
    m.push(f(e, -.029));
    const h = i.count;
    i.tube(m, .02533, 11118738, 14, {
        axis: K0
    }), Fo(i, h, .349 * t(), 1.42 * t());
    const k = f(e, -.035);
    i.lathe(k, o1, [
        [0, .026],
        [.006, .032],
        [.013, .036],
        [.022, .052],
        [.036, .051]
    ], 8355949, 14), o.material("rubber").rod(f(e, -.019), f(e, .002), .059, 3618348, 16, !0), rt(o, r, 0, .487, .0253, 4, n);
    const y = o.material("iron");
    for (const [v, z] of [
            [.102, .487],
            [-.094, l],
            [e + .188, l]
        ]) {
        const j = f(v, z);
        i.lathe(j, r0, [
            [-.018, .0256],
            [-.016, .031],
            [-.013, .0318],
            [.014, .0318],
            [.016, .031],
            [.018, .0256]
        ], 12039317, 14), h2(a, M(j, 0, -.013), r0, .031, .0018, ut, 13, 4);
        for (const $ of s0) $0(y, M(j, $ * .031), g($), .0062, 11178083)
    }
    for (let v = 0; v < (n ? 93 : 37); v++) {
        const z = v % 4,
            j = z < 2,
            $ = j ? l : .487,
            S = z === 0 ? -.134 + (t() - .5) * .081 : z === 1 ? e + .164 + t() * (-e - .392) : .039 + t() ** 2 * .39,
            T = .002 + .039 * t() ** 2,
            Y = t() * O,
            A = .096 + t() ** 1.67 * .742,
            P = g(r, S, $);
        if (G3(a, P, Y, A, T, t), n && v % 3 === 0) {
            const X = M(P, 0, T * (t() - .51) * 2.1, 0);
            G3(a, X, Y + .438 * t(), .132, t() * .008 + .002, t)
        }
    }
    n && (F3(o, g(r, -.143, l), t), F3(o, g(r, -.34, l), t));
    for (const [v, z] of [
            [r, .487],
            [r - .036, .387]
        ]) {
        const j = o.material("tag"),
            $ = .131 + .063 * t();
        C0(j, g(v - $ * .5, .0031, z + $ * .8), g($, 0, 0), g(0, 0, -$ * 1.6), 9595452, Y0("rust"))
    }
}

function Te(o, t, c, e, n) {
    const s = o.material("scale"),
        i = o.material("rail"),
        a = o.material("rusty"),
        r = -.273,
        l = n && e === 0 ? .011 : .003,
        f = n1([g(-.302, c, r), g(-.143, c - .6 * l, r - .003), g(.06, c - l, r + .001), g(.303, c, r)], 4);
    s.tube(f, .0179, 12627342, 12);
    for (const u of s0) {
        const b = g(u * .268, c, r),
            d = g(u);
        s.lathe(b, d, [
            [-.027, .0179],
            [-.022, .022],
            [-.011, .023],
            [-.009, .028],
            [.022, .033]
        ], 10065536, 10), a.rod(W(b, d, -.012), W(b, d, -.008), .024, 12810564, 10)
    }
    if (n && (e === 2 || e === 0)) {
        const u = L(t, s0),
            b = o.material("fouled");
        for (let d = 0; d < 17; d++) {
            const p = g(u * (.213 + .063 * t()), c + .012, r - .029),
                m = .014 + t() ** 3 * .074,
                h = (t() - .5) * .094;
            b.patch(1, 6, (k, y) => M(p, y * h + .005 * (k - .5), -m * y, -.027 * y + .006 * t0(4 * y + d * .723)), 8948035, [0, 0, .022, m])
        }
    }
    if (e === 1 && n) {
        for (const u of s0) {
            const b = g(u * .188, c - .012, r - .008),
                d = K(.04 * u, u * .39, u * .131);
            s.box(b, .128, .018, .089, 7826007, .003, d);
            for (let p = 0; p < 3; p++) {
                const m = g(0, .011, .029 * p - .03).applyQuaternion(d).add(b);
                o.material("rubber").box(m, .116, .005, .006, de, 0, d)
            }
        }
        return
    }
    const x = t() < .17 ? 9668470 : 12234141;
    K2(s, -.237, .237, [
        [r - .05, c - .003],
        [r - .05, c + .017],
        [r - .041, c + .021],
        [r + .032, c + .021],
        [r + .037, c + .014],
        [r + .037, c - .003]
    ], x, .32 * t());
    for (let u = 0; u < 5; u++) {
        const b = r - .039 + .0157 * u;
        K2(u % 2 ? i : o.material("rubber"), -.222, .222, [
            [b, c + .019],
            [b + .002, c + .024],
            [b + .007, c + .024],
            [b + .009, c + .019]
        ], u % 2 ? 11117464 : 3553326, .45 * t())
    }
    for (const u of s0) $0(s, g(u * .231, c + .021, r), r0, .0055, f1)
}

function Ye(o, t) {
    for (const [c, {
            x: e,
            z: n
        }] of Gn.entries()) {
        const s = n === 12.5 ? 0 : Math.sign(e) * Q1,
            i = new e1(o, t, "Échelle " + (c + 1), e, n, s),
            a = t.rng(803117 + c * 421),
            r = c === 0 || c === 2,
            l = u2(n),
            f = Math.floor((-l - .303) / .28),
            x = -.343 - .28 * (f - 1) - .186;
        for (const u of s0) Pe(i, a, u, x, r);
        for (let u = 0; u < f; u++) Te(i, a, -.343 - .28 * u, u, r);
        i.solid(0, .099, .696, .937, l, .782), i.emit()
    }
}

function it(o, t, c, e, n, s, i = 8) {
    const a = c.clone().cross(e).normalize(),
        r = n() * O,
        l = [];
    for (let u = 0; u < i; u++) {
        const b = F1 * 2 * (u + .368 * (n() - .5)) / i + r,
            d = .538 + .462 * n();
        l.push([i0(b) * d, t0(b) * d])
    }
    const f = o.count,
        x = J(s, .684 + n() * .217);
    o.vertex(W(t, a, 48e-5), .41, .63, x);
    for (const u of [.65, 1])
        for (const [b, d] of l) {
            const p = W(t, c, b * u).addScaledVector(e, d * u);
            o.vertex(W(p, a, (1 - u) * .00114 * n()), .41 + .031 * b * u, .63 + .03 * d * u, x, u === 1 ? 1.91 : .832 + n() * .422)
        }
    for (let u = 0; u < i; u++) {
        const b = f + 1 + u,
            d = f + 1 + (u + 1) % i;
        o.triangles.push(f, b, d, b, b + i, d + i, b, d + i, d)
    }
}
const Xe = ["one", "two", "three", "four", "five"],
    Lt = [
        [-.318, .334],
        [-.335, .317],
        [-.335, -.306],
        [-.321, -.329],
        [-.27, -.334],
        [.316, -.334],
        [.335, -.315],
        [.335, .297],
        [.313, .329],
        [.286, .334]
    ];

function Be(o, t, c) {
    const e = o.material("glaze"),
        n = o.material("grit"),
        s = t ? 15653824 : 12760475;

    function i(m, h, k) {
        return Lt.map(([y, v]) => g(y * h, .597 + m + v * .077 + (c() - .5) * k, v * h))
    }
    const a = i(-.068, .954, .009),
        r = i(-.059, 1, .005),
        l = i(.027, 1, .004),
        f = i(.035, .973, .002);
    for (const [m, h, k, y] of [
            [a, r, n, 11178092],
            [r, l, e, s],
            [l, f, e, s]
        ])
        for (let v = 0; v < Lt.length; v++) {
            const z = (v + 1) % Lt.length;
            k.quad(m[v], h[v], h[z], m[z], y, null, .861 + c() * .117)
        }
    const x = f.map(m => [m.x + .41, .45 - m.z]);
    Y1(e, f, s, x, 1, !0), Y1(n, a, 12230006, x, .68);
    const u = o.material("rubberized"),
        b = g(-.306, .638 + .077 * .306, .306);
    C0(u, b, g(.612), g(0, -.077 * .612, -.612), t ? h3 : c2, Y0(t ? "tread" : "stand"));
    const d = o.material("rubber");
    for (let m = 0; m < 4; m++) {
        const h = m * Q1,
            k = g(t0(h), 0, i0(h)),
            y = g(i0(h), 0, -t0(h)),
            v = T => W(g(), y, T).addScaledVector(k, .306),
            z = (T, Y) => {
                const A = v(T);
                return A.y = .638 + .077 * A.z + Y, A
            };
        d.quad(z(-.306, -.009), z(.306, -.009), z(.306, 0), z(-.306, 0), 4478546);
        const j = v(-.303).addScaledVector(k, .012),
            $ = W(j, r0, .635 + .077 * j.z),
            S = W($, y, .606);
        S.y = .635 + .077 * S.z, d.rod($, S, .0017, 7757126, 6)
    }
    for (const m of s0)
        for (const h of s0) {
            const k = g(m * .289, .638 + .077 * h * .289, h * .289);
            o.material("iron").rod(M(k, 0, -.003), M(k, 0, .001), .012, 7423021, 9, !0), $0(o.material("scale"), k, r0, .0085, 11637622)
        }
    const p = [8674627, 7819321, 11571818, 7493442, 6112048, 10061424];
    for (let m = 0; m < (t ? 157 : 42); m++) {
        const h = L(c, s0),
            k = (c() - .5) * .568,
            y = h * .3353,
            v = .003 + c() ** 3 * .021,
            z = .613 + y * .077 - .049 * c() ** 3,
            j = L(c, p),
            $ = g(k, z, y + h * c() * 87e-5);
        if (it(n, $, g(v * h, 0, 0), g(0, .002 + .012 * c() ** 2), c, j, 6), m % 3 === 0) {
            const T = L(c, s0) * (.289 - c() ** 2 * .099),
                Y = g(k, .6385 + T * .077, T);
            it(n, Y, g(v), g(0, -.077 * v * .59, -v * .59), c, j, 7)
        }
        if (m % 9 === 0) {
            const S = g(.3357 * h, .605 + .077 * k, k);
            it(n, S, g(0, 0, -h * .008), g(0, .014), c, j, 7)
        }
    }
    if (t) {
        const m = o.material("iron"),
            h = o.material("rubber");
        for (let k = 0; k < 41; k++) {
            const y = (k - 20) * .01299,
                v = j => g(j, .6383 + .077 * y, y),
                z = J(7511961, .487 + c() * .303);
            if (h.rod(v(-.262), v(.263), 66e-5, z, 4), k % 2 === 0) {
                const j = v((c() - .5) * .515),
                    $ = M(j, c() * .023, 7e-4, .001);
                m.rod(j, $, 83e-5, 6706755, 4)
            }
        }
    }
}

function De(o, t, c, e) {
    const n = o.slab("glaze", c ? 15326146 : 13351320, 0, .303, 0, .458, .552, .446);
    n.name = "Plot " + t + " · fût", o.slab("grit", 6509124, 0, .018, 0, .504, .036, .485);
    const s = o.material("glaze"),
        i = o.material("iron"),
        a = o.material("inked"),
        r = o.material("scale");
    for (let f = 0; f < 4; f++) {
        const x = f * Q1,
            u = g(t0(x), 0, i0(x)),
            b = g(i0(x), 0, -t0(x)),
            d = f % 2 ? .229 : .223,
            p = (v, z, j) => W(g(0, z), b, v).addScaledVector(u, d + j),
            m = J(c2, .834 + .137 * e());
        for (let v = 0; v < 2; v++)
            for (let z = 0; z < 5; z++) {
                if (z === 0 && f === 0 && v === 1 && c) {
                    const S = o.material("grit");
                    S.box(p(-.182, .168, .002), .088, .083, .005, 10978148, .0011, K(x));
                    for (let T = 0; T < 7; T++) S.box(p(-.218 + T * .011, .168, .005), .0062, .079, .003, J(11573875, .511 + .399 * e()), 0, K(x));
                    continue
                }
                const j = (z - 2) * .091,
                    $ = v ? z === 3 && f % 2 ? 6526870 : eo : m;
                s.box(p(j, .082 + .086 * v, .003), .088, .083, .012, $, .002, K(x))
            }
        const h = c ? .135 : .124;
        C0(a, p(-h, .211, .0017), b.clone().multiplyScalar(h * 2), g(0, .318), c ? h3 : c2, Y0(Xe[t - 1]));
        for (const v of s0) {
            const z = v * (.196 - .027 * e()),
                j = .063 + e() * .082;
            C0(o.material("tag"), p(z - .053 * v - j * .5, .442 - e() * .085, .0023), b.clone().multiplyScalar(j), g(0, .15), L(e, [10977374, 5392441]), Y0(f % 2 ? "lace" : "rust"));
            const $ = p(v * .18, .045, .0095);
            $0(i, $, u, .011, ut)
        }
        for (let v = 0; v < (c ? 36 : 14); v++) {
            const z = (e() - .5) * .41,
                j = .227 + .32 * e(),
                $ = .001 + .008 * e() ** 2,
                S = z * (e() < .21 ? .42 : 1),
                T = L(e, [6635824, 5849130, 4340016, 3681570]);
            (c || v % 3 === 0) && it(o.material("grit"), p(S, j, .0027), b.clone().multiplyScalar($), g(0, .002 + .013 * e() ** 2), e, T, 6)
        }
    }
    const l = I0([g(-.18, .356, -.22), g(-.18, .356, -.376), g(.18, .356, -.376), g(.18, .356, -.22)], .045, 5);
    r.tube(l, .016, G1, 10);
    for (const f of s0) {
        r.lathe(g(f * .18, .356, -.225), g(0, 0, -1), [
            [0, .049],
            [.009, .047],
            [.012, .023],
            [.022, .017]
        ], 12956827, 12);
        for (const x of s0) $0(i, g(f * .18, .356 + x * .032, -.235), g(0, 0, -1), .0062, 11828297)
    }
    if (c) {
        const f = o.material("rusty");
        f.rod(g(-.182, .169, .227), g(-.182, .169, .238), .009, ut, 9, !0), f.box(g(-.269, .0136, .293), .084, .018, .082, 9861218, .001, K(-.36, .018, .086));
        for (let x = 0; x < 5; x++) {
            const u = g(-.269, .024, .293).add(g((x - 2) * .012).applyQuaternion(K(-.36)));
            f.box(u, .006, .003, .067, 11179381, 0, K(-.36))
        }
    }
    Be(o, c, e), o.solid(0, 0, .682, .684, -.14, .694)
}

function Le(o, t) {
    const c = t.rng(479588);
    for (let e = 0; e < 6; e++) {
        const n = e === 5,
            s = n ? 4 : 5 - e,
            i = new e1(o, t, "Plot " + s, n ? -2.5 : e * 2.5 - 5, n ? 12.92 : -12.915, n ? 0 : F1);
        De(i, s, n, c), i.emit()
    }
}
const _2 = 13616558,
    Ve = 10984841,
    Ce = 12960168,
    Vt = 2.8,
    Ct = -14.45,
    R4 = [{
        top: 2.545,
        reach: 3.72,
        half: .828,
        fillet: .63,
        angle: 0,
        depth: .213
    }, {
        top: 3.76,
        reach: 3.39,
        half: 1.074,
        fillet: .807,
        angle: F1,
        depth: .234
    }, {
        top: 4.85,
        reach: 2.73,
        half: .89,
        fillet: .684,
        angle: 0,
        depth: .212
    }, {
        top: 7.08,
        reach: 4.52,
        half: .865,
        fillet: .962,
        angle: -Q1,
        depth: .272
    }];

function Qe(o, t) {
    const c = o.material("vein"),
        e = o.material("stone"),
        n = .764,
        s = .721,
        i = .071;
    o.slab("vein", _2, 0, 3.519, 0, 2 * (n - i), 7.027, 2 * s), o.slab("grit", 8745817, 0, .063, 0, 1.684, .126, 1.524);
    for (const r of s0) {
        o.slab("vein", J(_2, .914).getHex(), r * (n - i / 2), 3.51, 0, i, 7.011, 2 * (s - i));
        for (const l of s0) {
            const f = g(r * n, .092, l * (s - i)),
                x = g(r * (n - i), .092, l * s);
            if (r * l < 0) {
                const u = f.clone();
                f.copy(x), x.copy(u)
            }
            e.quad(f, M(f, 0, 6.926), M(x, 0, 6.926), x, 12038040, [0, .1, 6.926, .2])
        }
    }
    for (const r of s0) {
        const l = r * s;
        for (const f of [1, 2, 3, 4, 5, 6]) {
            const x = .269 + 1.068 * f;
            c.box(g(0, x, l), 1.385, .004, .006, 9008993);
            for (const u of s0) {
                const b = g(.521 * u, x - .078, l),
                    d = g(0, 0, r),
                    p = L(t, [6375726, 6508344, 8746587, 3288359]);
                if (o.material("iron").rod(b, W(b, d, .005), .017, p, 10, !0), e.lathe(b, d, [
                        [.001, .027],
                        [.006, .023],
                        [.007, .016]
                    ], 9469027, 11), t() > .3) {
                    const m = .16 + t() ** 3 * .62;
                    C0(o.material("tag"), M(b, -.04 * r, .015 - m, r * .003), g(.08 * r), g(0, m), 7293494, Y0("rust"))
                }
            }
        }
        for (let f = 0; f < 36; f++) {
            const x = .07 + t() ** 2 * .88,
                u = (t() - .5) * 1.12,
                b = .15 + t() * (6.78 - x),
                d = .011 + t() * .117;
            C0(o.material("tag"), g(u - d / 2 * r, b, l + r * (.0011 + f * 46e-6)), g(d * r), g(0, x), L(t, [8612179, 4208934, 7495745]), Y0("lace"))
        }
        for (let f = 0; f < 20; f++) {
            const x = .16 + t() * .44,
                u = g(0, 0, r),
                b = g((t() - .5) * 1.34, x, l + r * .003),
                d = M(b, (t() - .5) * .117, t() * .117),
                p = W(d, u, t() * .022);
            e.quad(b, d, M(p, .043 * r, -.069), M(b, .025 * r, -.05), 7759439)
        }
    }
    const a = o.material("tag");
    C0(a, g(-.683, .532, s + .0051), g(1.34, .039), g(.008, .935), 15986660, Y0("graph")), C0(a, g(-.435, .243, s + .0053), g(.874, -.041), g(.013, .578), 7755844, Y0("initials")), C0(a, g(-.537, 1.702, s + .0043), g(1.016, .031), g(.014, .746), 15790297, Y0("initials")), C0(a, g(-n - .004, 1.012, -.597), g(0, -.076, 1.176), g(0, .866), 15590611, Y0("graph")), C0(a, g(n + .003, .526, .56), g(0, .035, -1.08), g(0, .684), 13812393, Y0("initials")), C0(a, g(-.664, .074, s + .0046), g(1.309), g(0, .33), 4471080, Y0("dirt"));
    for (const r of s0) {
        let l = g(r * .614, .145, s + .0044);
        for (let u = 0; u < 13; u++) {
            const b = M(l, r * (t() - .665) * .14, .043 + t() * .082);
            e.quad(l, M(l, .0055), M(b, .003), b, 5194293), u % 3 === 0 && e.quad(l, M(l, .014), M(l, .069, .061), M(l, .053, .058), 5983801), l = b
        }
        const f = g(r * .79, .025, .423),
            x = o.material("rusty");
        x.rod(f, M(f, 0, .128), .016, 8341036, 7, !0), x.lathe(f, r0, [
            [.096, .036],
            [.129, .032],
            [.141, .021]
        ], f1, 6)
    }
    o.solid(0, 0, 1.705, 1.559, -.15, 7.15)
}

function Ie(o, t, c) {
    const {
        top: e,
        half: n,
        reach: s,
        depth: i,
        fillet: a,
        angle: r
    } = t, l = K(r), f = (k, y, v) => {
        const z = b2(0, Io(1, (e - i - y) / a)) * (1 - .634 / n);
        return g(k, y, v * (1 - z)).applyQuaternion(l)
    }, x = e - i, u = .683, b = o.material("vein"), d = o.material("stone"), p = [
        [u, x - a]
    ];
    for (let k = 1; k <= 16; k++) {
        const y = Q1 * k / 16;
        p.push([u + a * (1 - i0(y)), x - a * (1 - t0(y))])
    }
    p.push([s - .118, x], [s - .086, x + .008], [s - .071, x + .002], [s - .022, x], [s - .004, x + .016], [s, e - .021], [s - .017, e], [u, e]);
    const m = Wn.triangulateShape(p.map(k => new M2(...k)), []);
    for (const k of s0) {
        const y = b.count;
        for (const [v, z] of p) b.vertex(f(v, z, n * k), v, z, x1(_2), .94);
        for (const [v, z, j] of m) b.triangles.push(y + v, y + (k > 0 ? z : j), y + (k > 0 ? j : z))
    }
    for (let k = 1; k < p.length; k++) {
        const [y, v] = p[k - 1], [z, j] = p[k], $ = Math.hypot(y - z, v - j), S = k < 17 ? J(_2, .76 + .14 * k / 16) : _2, T = k < 17 ? a * (k - 1) * Q1 / 16 : k < 19 ? a * Q1 + y - a - u : y + v;
        b.quad(f(y, v, n), f(y, v, -n), f(z, j, -n), f(z, j, n), S, [0, T, 2 * n, T + $])
    }
    for (const k of s0) {
        const y = n - (r === -Q1 ? .699 : .657),
            v = f((u - .78) * .5, e - i / 2, k * (n - y / 2)),
            z = o.slab("vein", _2, v.x, v.y, v.z, u + .78, i, y);
        z.rotation.y = r;
        for (let j = 0; j < 9; j++) {
            const $ = u + (s - u) * c(),
                S = .02 + .246 * c(),
                T = f($, e - i + .015, k * (n + .0018 + j * 24e-5));
            C0(o.material("tag"), T, f(k * Io(S, s - $), 0, 0), g(0, i - .025), 7096870, Y0("rust"))
        }
        for (let j = 0; j < 33; j++) {
            const $ = u + (s - u - .041) * c(),
                S = Io(.009 + .089 * c() ** 1.4, s - $ - .015),
                T = i * c() ** 2 * .73,
                Y = f($, x + .005, k * (n + 4e-4)),
                A = f($ + S * .39, x + T, k * (n + .003)),
                P = L(c, [4798249, 5718314, 8548698, 6180159]);
            Y1(d, [Y, f($ + S * k, x + .003, k * (n + .002)), A], P, [
                [0, 0],
                [S, 0],
                [.5 * S, T]
            ])
        }
    }
    for (let k = 0; k < 6; k++) {
        const y = s - .048 - k * .028;
        b.box(f(y, e + .001, 0), .012, .003, 2 * n - .032, 7035723, 0, K(r))
    }
    const h = o.material("rusty");
    for (let k = 0; k < 12; k++) {
        const y = n * (c() * 1.74 - .87),
            v = f(s + .001, e - i + .024, y);
        if (C0(o.material("tag"), v, f(0, 0, -(.04 + .196 * c())), g(0, i * .84), 5850420, Y0("lace")), k % 2) {
            const z = f(s + .002, e - .034, y);
            h.rod(z, M(z, .006 * c(), .004, .003), .011, 8803637, 6, !0)
        }
    }
    for (const k of s0) {
        const y = f(s - .428, e - i - .003, k * .223);
        for (let v = 0; v < 2; v++) {
            const z = M(y, 0, .003 * v, 0).add(f(0, 0, v * .063));
            h.tube(I0([z, z.clone().add(f(.108, -.038, .017)), z.clone().add(f(.342, -.059 + v * .013, .023)), z.clone().add(f(.391, 0, .027))], .051), .006, 11364918, 6)
        }
    }
    C0(o.material("tag"), f(s - .007, x - .002, -n + .054), f(0, 0, 2 * n - .108), f(-.37, 0, 0), 5062699, Y0("dirt"))
}

function _e(o, t, c) {
    const {
        top: e,
        half: n,
        reach: s,
        angle: i
    } = t, a = K(i), r = (b, d, p) => g(b, d + e, p).applyQuaternion(a), l = o.material("scale"), f = o.material("iron"), x = o.material("enamel"), u = s < 3 ? 2 : s > 4 ? 5 : 3;
    for (const b of s0) {
        const d = n * b - .063 * b,
            p = e === 3.76 && b === -1,
            m = ($, S) => r($, S, d + (p ? .069 * t0(2 * $) * S : 0)),
            h = .384,
            k = s - .297,
            y = Array.from({
                length: u + 1
            }, ($, S) => h + (k - h) * S / u),
            v = $ => .963 + (p ? .159 * t0(2 * $) - .062 * $ : .014 * t0(3 * $ + e));
        for (const [$, S] of y.entries()) {
            const T = v(S),
                Y = m(S, 0),
                A = J(Ce, .761 + .182 * c());
            $ < u && l.rod(Y, m(S, T), .0208, A, 9), l.lathe(Y, r0, [
                [-.005, .074],
                [.011, .074],
                [.016, .063],
                [.021, .031],
                [.054, .031],
                [.057, .021]
            ], 12824721, 11);
            for (let P = 0; P < 3; P++) {
                const X = O * P / 3;
                $0(f, M(Y, .052 * i0(X), .018, .052 * t0(X)), r0, .0086, f1)
            }
            for (const P of [.061, .413]) {
                const X = m(S, P);
                f.rod(M(X, 0, -.014), M(X, 0, .004), .025, 10251850, 8)
            }
            if ($ < u) {
                const P = y[$ + 1];
                p && $ === 1 ? l.tube([m(S, .414), m(P - .16, .47), m(P - .097, .533)], .013, Ve, 7, {
                    caps: !0
                }) : x.rod(m(S, .414), m(P, .414), .0136, 12169622, 7)
            }
            if ($ === u - 1) {
                const P = I0([m(S, .416), m(k, .416), m(k, v(k))], .038);
                l.tube(P, .0128, G1, 8)
            }
            if ($ < u - 1) {
                const P = m(S, .607),
                    X = M(P, 0, -.04),
                    B = M(P, .003, .026, 0);
                l.rod(X, B, .0215, 11246976, 9)
            }
        }
        const z = I0([...y.map($ => m($, v($))), m(k, 0)], .132, 7);
        l.tube(z, .0236, G1, 11, {
            shade: ($, S) => .834 + .12 * i0(3 * S + 5 * $)
        });
        const j = o.material("rusty");
        for (let $ = 0; $ < 17; $++) {
            const S = h + (k - h - .17) * c(),
                T = .0237,
                Y = c() * F1,
                A = .009 + c() * .128,
                P = m(S, v(S));
            j.patch(2, 2, (X, B) => {
                const V = Y + X * 1.526;
                return P.clone().add(r(A * B, T * t0(V) - e, T * i0(V)))
            }, 15968625, [S, 0, S + A, .063], !0)
        }
    }
}

function Ge(o, t) {
    const c = o.material("scale"),
        e = o.material("iron"),
        n = o.material("rusty"),
        s = 7.08;
    o.slab("vein", _2, 0, s - .032, -.005, 1.397, .064, 1.43);
    for (const f of s0) {
        const x = f * .325,
            u = I0([g(x, .065, -1.056), g(x, s + .92, -1.056), g(x, s + .92, -.451), g(x, s, -.451)], .197, 9);
        c.tube(u, .025, G1, 12, {
            axis: K0
        }), e.rod(g(x, .001, -1.056), g(x, .089, -1.056), .037, l(), 9, !0), e.box(g(x, .021, -1.056), .162, .041, .148, 6835508, .006);
        for (const b of s0)
            for (const d of s0) {
                const p = g(x + b * .059, .044, -1.056 + d * .054);
                $0(c, p, r0, .0116, f1)
            }
        for (let b = 0; b < 6; b++) {
            const d = .171 + b * 1.255,
                p = g(x, d, -.736);
            e.box(p, .094, .178, .033, l(), .004), e.rod(M(p, 0, 0, -.013), g(x, d, -1.058), .018, 10523249, 9);
            for (const m of s0) $0(n, M(p, 0, m * .064, -.018), g(0, 0, -1), .012, 13476724);
            c.lathe(g(x, d, -1.056), r0, [
                [-.033, .026],
                [-.029, .032],
                [.019, .032],
                [.032, .026]
            ], 11051141, 10)
        }
        for (const {
                top: b
            }
            of R4) {
            const d = g(f * .646, b - .097, -.979);
            o.slab("vein", 12037266, d.x, d.y, d.z, .519, .185, .537);
            const p = M(d, .208 * f, .096, -.224);
            if (b >= 7 || b < 3) {
                const m = M(p, 0, .98);
                e.tube(I0([M(p, 0, -.028), m, g(p.x, m.y, -.122), g(p.x, b, -.122)], .073, 5), .016, 12563357, 8), e.rod(M(p, 0, .51, 0), g(p.x, p.y + .51, -.122), .013, 9861476, 7)
            }
            e.beam(M(d, .172 * f, -.297, .257), M(d, .172 * f, -.078, -.186), .039, .044, 6574139)
        }
    }
    for (let f = 0; f < 24; f++) {
        const x = .296 * (f + 1),
            u = l();
        if (f === 2 || f === 4 || f === 13)
            for (const b of s0) e.rod(g(b * .317, x, -1.056), g(b * (.178 + .098 * t()), x - .021 - t() * .072, -1.079), .0145, u, 7, !0);
        else {
            const b = f === 8 ? .047 : t() * .007,
                d = n1([g(-.325, x, -1.056), g(0, x - b, -1.056), g(.325, x, -1.056)], 4);
            c.tube(d, .0156, 12164985, 9);
            for (const p of s0) {
                const m = g(p * .28, x, -1.056);
                e.rod(m, M(m, .039 * p), .021, u, 8)
            }
        }
    }
    const i = g(.014, 1.256, -1.097),
        a = K(0, .01, .084);
    e.box(i, .542, .294, .009, 9136712, .004, a);
    const r = (f, x, u) => g(f, x, u).applyQuaternion(a).add(i);
    o.material("print").quad(r(.265, -.138, -.005), r(-.265, -.138, -.005), r(-.265, .138, -.005), r(.265, .138, -.005), 14074533, Y0("stop"));
    for (const f of s0) {
        const x = r(.239 * f, .11, -.006);
        $0(n, x, g(0, 0, -1), .0057, f1);
        const u = g(f * .278, 1.478, -1.041);
        e.tube(I0([x, M(u, 0, .022, -.041), M(u, 0, .022, -.003), u, x], .014, 4), .0026, 8217151, 5)
    }

    function l() {
        return J(12034949, .408 + .53 * t())
    }
    o.solid(0, -.973, .847, .465, -.11, 7.99)
}

function Fe(o, t) {
    const c = o.material("ivy"),
        e = o.material("bark"),
        n = [
            [g(-2.919, 3.737, 1.021), K0, .865, 4],
            [g(-3.321, 3.763, .801), g(0, 0, -1), 1.681, 6],
            [g(.801, 7.075, 3.132), o1, 1.173, 7],
            [g(-.838, 7.051, 1.031), o1, .846, 3],
            [g(2.251, 2.528, .821), K0, .591, 4],
            [g(3.622, 2.492, .818), g(0, 0, -1), .384, 2]
        ];
    for (const [s, i, a, r] of n) {
        const l = i.clone().cross(r0);
        for (let f = 0; f < r; f++) {
            const x = W(s, i, .083 * f),
                u = t() * O,
                b = a * (.34 + .67 * t()),
                d = h => W(x, i, h * .138 * t0(1.63 * h + u) + .045 * t0(h * 19 + u)).addScaledVector(l, .111 + .084 * h + .04 * t0(h * 8 + u)).addScaledVector(r0, -b * h),
                p = 7 + Math.ceil(b * 18),
                m = Array.from({
                    length: p
                }, (h, k) => d(k / (p - 1)));
            m.unshift(W(x, l, -.067)), e.tube(m, [.007, .0017], 7628099, 4);
            for (let h = 1; h < p; h++) {
                if (t() < .239) continue;
                const k = L(t, [11640409, 9476699, 7566925, 9937753, 8934706]),
                    y = m[h],
                    v = t() * O,
                    z = .061 + .075 * t(),
                    [j, $] = L(t, [
                        [.004, .336],
                        [.385, .64],
                        [.689, .973]
                    ]),
                    S = (t() - .47) * 1.87,
                    T = K(v, t() * .797, S);
                c.patch(3, 3, (Y, A) => {
                    const P = (Y - .51) * z,
                        X = -A * z,
                        B = .7 * W0(P) + .11 * t0(A * F1) * z;
                    return g(P, X, B).applyQuaternion(T).add(y)
                }, k, [j, .426, $, .012], !0)
            }
        }
    }
}

function Ze(o, t) {
    const c = new e1(o, t, "Plongeoir · piles et échelle", Vt, Ct),
        e = t.rng(6452381);
    Qe(c, e), Ge(c, e), c.emit();
    for (const [s, i] of R4.entries()) {
        const a = new e1(o, t, "Plongeoir · plate-forme " + (s + 1), Vt, Ct);
        Ie(a, i, e), _e(a, i, e), a.emit()
    }
    const n = new e1(o, t, "Plongeoir · colonisation", Vt, Ct);
    Fe(n, e), n.emit()
}
const z3 = 20.33,
    lt = [
        [.21, .42, .001, 3],
        [2.13, 2.44, .01, 2],
        [4.91, 5.984, .074, 3],
        [7.166, 7.387, .009, 3],
        [9.071, 10.392, .041, 2],
        [10.61, 10.99, .008, 3],
        [12.93, 13.68, .041, 2],
        [15.14, 15.46, .014, 3],
        [15.74, 16.15, .016, 2],
        [17.41, 17.92, .025, 1],
        [18.07, 18.48, .016, 3],
        [19.1, 19.65, .018, 2]
    ];

function S2(o) {
    const [t, c] = Fn(o / z3), e = .009 * t0(o * 4.77) + .0023 * i0(18 * o + .552) + .005 * i0(o * 1.584);
    let n = o3 + .012 + e;
    for (const [s, i, a] of lt)
        if (o >= s && o < i) {
            n -= a * t0(F1 * (o - s) / (i - s)) ** 2;
            break
        } return g(t, n, c)
}
const W4 = o => S2(o + .021).sub(S2(o - .021)).normalize(),
    Ne = [13515050, 14042681, 11347999, 15290941, 12592412, 14502969],
    Ee = [15852492, 15195313, 15656915, 14929844, 13877409];

function Re(o, t, c, e, n, s, i, a) {
    const r = W4(t),
        l = K0.clone().cross(r).normalize(),
        f = r.clone().cross(l),
        x = s() * .004,
        u = s() * O;
    r.addScaledVector(f, (s() - .53) * (a ? .205 : .068)).normalize();
    const b = W(S2(t), l, x),
        d = o.material("hook"),
        p = o.material("float"),
        m = i % 16 === 11 || i % 21 === 16,
        h = L(s, n ? Ne : Ee),
        k = J(h, m ? .422 : .781 + .208 * s()),
        y = e * .5,
        v = c * .5,
        z = a || t < 3 ? 24 : 16,
        j = p.count;
    p.lathe(b, r, [
        [-y, .013, .29],
        [-y, .025, .79],
        [-y + .004, .027, .75],
        [-y + .004, v - .009, .689],
        [-y + .006, v - .002, .904],
        [-y + .009, v],
        [y - .009, v],
        [y - .006, v - .002],
        [y - .004, v - .009, .873],
        [y - .004, .027, .74],
        [y, .025, .805],
        [y, .013, .43]
    ], k, z), Fo(p, j, s() * .611, s() * .526);
    const $ = J(h, .625 + .127 * i0(u)),
        S = s() > .5 ? 1 : -1,
        T = W(b, r, S * .012);
    if (m || a) {
        p.lathe(T, r, [
            [-.002, v, .722],
            [0, v + .0013],
            [.0014, v + .0013],
            [.0019, v, .726]
        ], $, z);
        for (let Y = 0; Y < 3; Y++) {
            const A = Y / 3 * O + u,
                P = W(b, l, .041 * i0(A)).addScaledVector(f, .041 * t0(A));
            p.rod(W(P, r, y - .006), W(P, r, y - .003), .0051, 3943201, 6, !0)
        }
    }
    if (a)
        for (const Y of s0) {
            const A = W(b, r, Y * y);
            d.rod(W(A, r, Y * -.002), W(A, r, Y * .006), .0155, 5258024, 9, !0)
        }
    if (s() < .59) {
        const Y = u + .512,
            A = .07 + .65 * s(),
            P = (s() - .538) * .042,
            X = (V, D) => {
                const _ = Y + A * D;
                return W(b, r, V).addScaledVector(l, (v + 41e-5) * i0(_)).addScaledVector(f, (v + 41e-5) * t0(_))
            },
            B = L(s, [9733204, 8214067, 5785647, 8999735]);
        p.quad(X(P, 0), X(P - .005, .61), X(P + .009, 1), X(P + .012, .51), B)
    }
}

function Z3(o, t, c, e, n) {
    const s = o.material("line"),
        i = o.material("hook"),
        a = l => t + (c - t) * l,
        r = Math.ceil((c - t) * 110);
    for (let l = 0; l < e; l++) {
        const f = [];
        for (let x = 0; x <= r; x++) {
            const u = a(x / r),
                b = O * (u * 12 + l / 3),
                d = m => g(.961 * i0(m), t0(m), -.236 * i0(m)),
                p = W(S2(u), d(b), .0062);
            f.push(p)
        }
        s.tube(f, .0048, L(n, [10252090, 6771504, 11569741, 12359009]), 5)
    }
    for (const l of [t + .026, c - .029]) {
        const f = S2(l);
        i.lathe(f, W4(l), [
            [-.009, .008],
            [-.008, .014],
            [-.006, .015],
            [.006, .015],
            [.008, .014],
            [.009, .008]
        ], 7361080, 9)
    }
    if (e < 3)
        for (let l = 0; l < 8; l++) {
            const f = t + .02 + n() * .077,
                x = S2(f),
                u = Io(c - f - .026, .023 + n() ** 3 * .114),
                b = [];
            for (let d = 0; d < 7; d++) {
                const p = d / 6,
                    m = .005 * t0(p * 11 + l * 2),
                    h = .033 * t0(p * F1 + l * .115) - .045 * p * p;
                b.push(M(x, (l < 5 ? .022 : -.039) * p + m, h, -p * u))
            }
            s.tube(b, [.0017, 67e-5], 11836248, 4)
        }
}

function N3(o, t) {
    const c = t ? g(-1.25, o3, 12.5) : g(-6.25, o3, -7.18),
        e = t ? g(0, 0, -1) : K0,
        n = t ? K0 : o1,
        s = o.material("iron"),
        i = o.material("scale");
    s.lathe(c, e, [
        [-.002, .073],
        [.003, .073],
        [.008, .068],
        [.009, .032],
        [.034, .022],
        [.044, .013]
    ], 11970434, 20);
    for (let u = 0; u < 3; u++) {
        const b = 1.42 + O * u / 3,
            d = W(c, e, .009).addScaledVector(r0, .052 * i0(b)).addScaledVector(n, .052 * t0(b));
        $0(i, d, e, .008, f1)
    }
    const a = W(c, e, .066);
    h2(i, a, n, .031, .0097, 12162402, 18, 8);
    const r = W(a, e, .049);
    h2(s, r, r0, .041, .0086, 10717266, 16, 6);
    const l = S2(t ? .153 : z3 - .111),
        f = l.clone().sub(r).normalize();
    i.rod(r, l, .0113, 12627336, 9);
    const x = W(l, f, .009);
    i.lathe(x, f, [
        [-.026, .018],
        [-.019, .025],
        [.019, .025],
        [.024, .012]
    ], G1, 6)
}

function We(o, t) {
    const c = new e1(o, t, "Couloir flottant · ancrages");
    N3(c, !0), N3(c, !1), c.emit();
    const e = t.rng(796209),
        n = [.136, 5.445, 9.662, 13.221, 18.226, z3 - .088];
    let s = 0,
        i = !0,
        a = 6;
    for (let r = 1; r < n.length; r++) {
        const l = n[r - 1],
            f = n[r],
            x = new e1(o, t, "Couloir flottant · brin " + r),
            u = Array.from({
                length: Math.ceil((f - l) * 19)
            }, (d, p) => p);
        x.material("line").tube(u.map(d => S2(l + (f - l) * d / (u.length - 1))), .009, 5652e3, 6), r === 1 && Z3(x, l, .22, 2, e);
        for (const [d, p, , m] of lt) d >= l && d < f && Z3(x, d - .023, p + .024, m, e);
        let b = l;
        for (; b < f;) {
            const d = .097 + .011 * i0(5.43 * b) + .014 * (e() - .6);
            if (b + d > f - .004) break;
            const p = lt.find(([k, y]) => b + d >= k && b <= y);
            if (p) {
                b = p[1] + .016;
                continue
            }
            const m = lt.some(([k, y]) => b - y >= 0 && b - y < .148 || k - b - d >= 0 && k - b - d < .143);
            --a <= 0 && (i = !i, a = 3 + Math.floor(6 * e()));
            const h = .134 + .008 * (e() - .4) - .016 * (s % 13 === 4);
            Re(x, b + d * .5, h, d, i, e, s++, m), b += d + .0042 + e() ** 5 * .022
        }
        x.emit()
    }
}

function He(o, t, c) {
    const e = o.material("scale"),
        n = o.material("iron"),
        s = o.material("grit"),
        i = o.material("patina"),
        a = o.material("rusty");
    o.slab("grit", 1974041, 0, -.209, 0, .7, .085, .7);
    const r = g(.018, -.133, .008);
    n.rod(M(r, 0, -.064), r, .205, 1382166, 20, !0), i.lathe(r, r0, [
        [0, .218],
        [.012, .21],
        [.017, .19],
        [.013, .167],
        [.004, .166]
    ], 6445369, 20);
    for (const l of s0) {
        const f = J(9602408, .66 + c() * .33);
        s.box(g(l * .341, -.095, 0), .018, .187, .697, f), s.box(g(0, -.095, l * .341), .669, .187, .018, f), e.box(g(l * .325, -.011, 0), .046, .028, .699, 8484187, .003), e.box(g(0, -.011, l * .325), .603, .028, .047, 10193255, .003), n.box(g(.304 * l, -.029, 0), .018, .014, .61, 5262646), n.box(g(0, -.025, .302 * l), .61, .011, .021, 5456687);
        for (let u = 0; u < 5; u++) {
            const b = g(l * .326, .003, (u - 2) * .154);
            $0(i, b, r0, .0082, 10714713), u > 0 && u < 4 && $0(i, g(b.z, b.y, b.x), r0, .009, f1)
        }
        const x = g(0, -.04, l * .139);
        n.box(x, .619, .026, .014, 5064493, .002)
    }
    for (let l = -10; l <= 10; l++) {
        const f = l * .029,
            x = t && l > -4 && l < 1,
            u = -.298 + (x ? .11 * c() : 0),
            b = x ? .297 - .085 * c() : .305,
            d = J(10260859, .51 + .396 * c());
        if (x)
            for (const p of s0) {
                const m = g(f, -.004, .292 * p),
                    h = M(m, c() * .008, -.007, -.146 * p),
                    k = M(h, .027 * (c() - .5), -.048 * c(), -.08 * p);
                n.beam(m, h, .016, .018, d, .0012), n.beam(h, k, .016, .018, d, .0012), a.rod(M(k, 0, .003), M(k, 0, .012), .007, 9652525, 5)
            } else K2(e, f - .008, f + .008, [
                [u, -.022],
                [u, -.006, .001],
                [u + .009, .001, .002],
                [b - .009, .001, .002],
                [b, -.005, .001],
                [b, -.022]
            ], d, c() * .397)
    }
    for (let l = 0; l < 21; l++) {
        const f = L(c, s0),
            x = .035 + c() * .105,
            u = (c() - .5) * .564;
        C0(o.material("tag"), g(u - x / 2, .0038 + l * 34e-6, .324 * f + .097), g(x), g(0, 0, -.181), 5845528, Y0(l % 2 ? "rust" : "lace"))
    }
}

function Oe(o, t, c, e, n) {
    const s = (d, p, m) => g(t + d, c + p, -m),
        i = s(0, 0, 0),
        a = g(0, 0, -1),
        r = o.material("scale"),
        l = o.material("patina"),
        f = o.material("iron");
    r.lathe(i, a, [
        [-.003, .168],
        [.008, .168],
        [.014, .159],
        [.017, .147],
        [.025, .139],
        [.032, .128],
        [.034, .112],
        [.029, .11]
    ], 9340783, 22), l.lathe(i, a, [
        [.022, .113],
        [.031, .109],
        [.036, .1],
        [.036, .096],
        [.023, .095]
    ], 12227419, 20);
    const x = o.material("rail"),
        u = 19;
    for (let d = 0; d < u; d++) {
        const p = .2 / u,
            m = d * p - .1,
            h = Math.sqrt(b2(0, .01 - m * m)),
            k = Math.sqrt(b2(0, .01 - (m + p) * (m + p))),
            y = .028 + .013 * (1 - (m / .1) ** 2);
        if (n && d > 6 && d < 13) {
            const Y = s(m, (e() - .5) * .062, y),
                A = s(m + p, 0, y - .002);
            d % 2 ? x.quad(s(m, h, y), s(m + p, k, y - .003), A, Y, 3753793) : x.quad(Y, A, s(m + p, -k, y), s(m, -h, y + .001), 5400405);
            continue
        }
        const v = s(m, -h, y),
            z = s(m, h, y),
            j = s(m + .5 * p, 0, y + .003),
            $ = .5 * (h + k),
            S = M(j, 0, -$),
            T = M(j, 0, $);
        d !== 0 && x.quad(z, T, S, v, 7308405), d !== u - 1 && x.quad(T, s(m + p, k, y - .001), s(m + p, -k, y - .001), S, 5990748)
    }
    f.rod(s(0, 0, -.008), s(0, 0, .027), .113, 1908763, 20, !0);
    for (let d = 0; d < 8; d++) {
        const p = O * d / 8;
        $0(f, s(.148 * i0(p), .148 * t0(p), .017), a, .008, f1)
    }
    const b = n ? -.201 : 0;
    for (const d of s0) {
        const p = s(.11 * d, 0, .016),
            m = s(.111 * d, .014 * b, .062);
        f.rod(p, m, .008, 8551017, 7), f.rod(M(m, 0, -.068), M(m, 0, .068), .005, 10653035, 7);
        for (const h of s0) f.rod(s(.111 * d, h * .07, .062), s(.077 * d, h * .087, .024), .005, 9337178, 7)
    }
    for (let d = -1; d < 2; d++) {
        const p = s(-.111, d * .052, .062),
            m = s(.111, d * .052 + d * b * .176, .062);
        f.tube([p, s(0, d * .053, .065 + W0(b) * .066), m], .0045, 10589045, 6)
    }
    C0(o.material("tag"), s(.18, -.552, .0019), g(-.36), g(0, .541), 7888960, Y0("rust"))
}

function Ue(o, t, c, e) {
    const n = g(t, c),
        s = g(0, 0, -1),
        i = o.material("patina"),
        a = o.material("iron"),
        r = o.material("scale");
    i.lathe(n, s, [
        [-.002, .097],
        [.006, .097],
        [.01, .094],
        [.012, .063],
        [.018, .055],
        [.021, .052],
        [.023, .043]
    ], 12292189, 17);
    const l = g(e() * .641 - .32, e() * .276 - .117, -1).normalize();
    r.lathe(W(n, s, .018), l, [
        [0, .046],
        [.013, .041],
        [.023, .036],
        [.033, .026],
        [.036, .019],
        [.031, .016]
    ], 11381649, 14), a.rod(W(n, s, .009), W(n, s, .022), .041, 2500126, 14, !0);
    for (let f = 0; f < 4; f++) {
        const x = O * (f + .5) / 4;
        $0(a, M(n, .077 * i0(x), .077 * t0(x), -.011), s, .0065, 8742211)
    }
    C0(o.material("tag"), M(n, .067, -.33, -.0017), g(-.121), g(0, .286), 6771252, Y0("rust"))
}

function Ke(o, t) {
    const c = t.rng(91763);
    for (const [e, [n, s]] of E4.entries()) {
        const i = new e1(o, t, "Bondes de fond", n, s, 0, u2(s));
        He(i, e === 0, c), i.emit()
    }
    for (const e of g3) {
        if (!e.x) continue;
        const n = k3(o, t, e, "Refoulements"),
            s = e.x > 0 ? -1 : 1;
        for (const i of [-10.45, -4.78, .44, 8.35]) Oe(n, i * s, i > 6 ? -.764 : -.825, c, i === -4.78 && s < 0);
        for (const i of [-11.74, -8.69, -6.289, -3.369, -.671, 2.38, 4.78, 7.44, 9.82, 11.59]) Ue(n, i * s, i > 6 ? -.924 : -.997, c);
        n.emit()
    }
}
const E3 = 16775647,
    Je = (o, t) => N(.41 + t + 6 * o) + .42 * E(2 * t - 22 * o);

function R3(o, t, c, e, n) {
    const {
        hero: s = !0,
        pale: i = !1,
        bent: a = !1
    } = t, r = o.material(i ? "rails" : "flake"), l = J(i ? 15193005 : 16775153, .754 + .233 * c()), f = e ? .511 + .088 * n : .165 - .079 * n, x = e ? .0367 : .0357, u = .474 + (c() - .5) * .004, b = O * c(), d = a && n === (e ? 2 : 0), p = (c() - .5) * .003, m = ($, S, T) => {
        const Y = $ / .237,
            A = 1 - Y * Y,
            P = A * (97e-5 * Je($, b) + (d ? .015 * m2(-((Y - .39) ** 2) * 13) * (1 - S * 11) : 0)),
            X = f + S + .002 * p * Y;
        if (e) return g($ + p, X + .156 * T, -.195 - .228 * (X - .398) - .017 * A + T + P);
        const B = f - S;
        return g($ + p, .404 + .049 * B - .011 * A - .008 * v0(B) + T - P, B - .044 * T)
    }, h = s ? 10 : 5, k = s ? [
        [-x, -.001],
        [-x + .001, .002],
        [-x + .004, .004],
        [-x + .011, .005],
        [0, .0063],
        [x - .011, .005],
        [x - .004, .004],
        [x - .001, .002],
        [x, -.001],
        [x - .002, -.004],
        [x - .007, -.005],
        [-x + .007, -.005],
        [-x + .002, -.004],
        [-x, -.001]
    ] : [
        [-x, -.001],
        [-x + .003, .004],
        [0, .006],
        [x - .003, .004],
        [x, -.001],
        [x - .003, -.005],
        [-x + .003, -.005],
        [-x, -.001]
    ], y = c() * .48, v = c() * .579, z = r.count;
    let j = 0;
    for (let $ = 0; $ < k.length; $++) {
        const [S, T] = k[$];
        $ && (j += Math.hypot(S - k[$ - 1][0], T - k[$ - 1][1]));
        const Y = r.count;
        for (let A = 0; A <= h; A++) {
            const P = u * (A / h - .5),
                X = v0(P) / u,
                B = (T < -.002 ? .628 : .945 + .062 * E(4.9 * P + b)) * (1 - .19 * (X > .489));
            r.vertex(m(P, S, T), y + P, v + j, l, B)
        }
        $ && r.strip(Y - h - 1, Y, h)
    }
    for (const $ of X0) {
        const S = $ * u * .5,
            T = r.vertex(m(S, 0, 0), y + S, v + .04, x1(12820859), .73),
            Y = $ > 0 ? h : 0;
        for (let P = 0; P < k.length; P++) {
            const X = z + (h + 1) * P + Y,
                B = r.vertex(g().fromArray(r.pos, X * 3), y + S + k[P][1], v + k[P][0], l, .69);
            P && r.triangles.push(T, B - ($ < 0 ? 1 : 0), B - ($ < 0 ? 0 : 1))
        }
        const A = m(.222 * $, 0, .0061);
        if (m1(o, A, e ? g(0, .224, .975).normalize() : r0, .00525, s), s) {
            o.rod("oxide", 9466460, m(.223 * $, 0, -.0131), m(.223 * $, 0, -.0045), .008, 7);
            const P = m(.222 * $, 0, .0065),
                X = e ? g(.002, -.009, .0023) : g(.002, 3e-4, -.011);
            o.rod("oxide", 12948833, P, P.clone().add(X), 57e-5, 4)
        }
    }
}

function we(o, t, c) {
    const {
        hero: e = !0,
        bent: n = !1
    } = t, s = e ? 12 : 8, i = e ? 7 : 4, a = o.material("rails"), r = (x, u = .0116, b = .054, d = null) => {
        const p = a.count;
        o.pipe("rails", E3, x, u, s, b, i, {
            shade: d
        }), jt(a, p, c() * .72, c() * .68)
    }, l = (x, u, b) => g(x * (.247 + .011 * R0(0, 1 - u / .4)), u, b);
    r([l(-1, .013, -.254), l(-1, .405, -.213), l(-1, .841, -.301), l(1, .841, -.301), l(1, .405, -.213), l(1, .013, -.254)], .012, .079, (x, u, b) => 1 - .277 * v0(2 * x - 1) ** 8);
    const f = (x, u) => g(x, .388 + .049 * u, u);
    r([f(-.226, -.202), f(-.226, .202), f(.226, .202), f(.226, -.202)], .011, .036), o.rod("rails", E3, f(-.246, -.194), f(.246, -.194), .011, s);
    for (const x of X0) {
        const u = g(x * .258, 7e-4, .254),
            b = g(x * .258, .617, .209),
            d = g(x * .258, .617, -.254);
        n && x < 0 && (b.x -= .051, b.y -= .036), r([M(u, 0, .012, 0), g(x * .258, .423, .216), b, d], .0116, .069, m => .973 - .31 * (1 - m) ** 6), xt(o, b, u, .014), xt(o, l(x, .405, -.213), l(x, 7e-4, -.254), .0145), o.rod("zinc", 15260612, f(.216 * x, .197), f(.26 * x, .207), .013, 8), o.rod("zinc", 15984595, l(x, .617, -.258), d, .013, 8);
        const p = g(x, 0, 0);
        for (const [m, h, k] of [
                [.267, .397, .219],
                [.257, .38, -.212],
                [.267, .617, -.256]
            ]) {
            const y = g(x * m, h, k);
            m1(o, y, p, .0074, e)
        }
        if (e) {
            const m = g(.258 * x, .138, .241);
            o.rod("oxide", 9656632, M(m, .011 * x, .057, 0), M(m, .011 * x, -.068, .011), .0014, 5), o.rod("rails", 11637100, M(u, 0, .014, 0), M(u, 0, .022, -.001), .012, 8), o.rod("steel", 16770754, g(.258 * x, .628, -.053), g(.258 * x, .628, .066), .0017, 6)
        }
    }
}

function os(o, t, c, e) {
    const n = [
            [-.106, .408],
            [-.045, .416],
            [.003, .404],
            [.045, .41],
            [.084, .405],
            [.134, .415],
            [.166, .429],
            [.187, .472],
            [.2, .542],
            [.218, .598],
            [.235, .625],
            [.25, .637],
            [.266, .637],
            [.279, .627],
            [.29, .593],
            [.299, .526],
            [.306, .407],
            [.32, .279],
            [.344, .123],
            [.358, .045],
            [.371, .022],
            [.397, .012],
            [.429, .008]
        ],
        s = new k2(n.map(([u, b]) => g(u, b, 0)));
    s.arcLengthDivisions = 512;
    const i = u => Uo(1, R0(0, u)),
        a = u => (u = i(u), u * u * (3 - 2 * u)),
        r = (u, b) => {
            const d = s.getPointAt(b),
                p = a((b - .495) * 10),
                m = 1 - a((b - .18) * 9),
                h = m2(-(((b - .46) * 18) ** 2)),
                k = a((b - .906) * 15),
                y = u - .5,
                v = O * u + .25 * N(8 * b + c),
                z = N(v * 3.48 + c + .57 * N(7 * b + 2 * u)) + .53 * E(v * 5.77 + 1.23 * b),
                j = .41 * N(v * 8 + .47 * N(c + 19 * b)) + .13 * E(v * 12.7 - 7 * b),
                $ = z + j,
                T = (.319 + .071 * p + .054 * k + .025 * m) * y + .008 + .015 * p * N(4 * b + c) + .015 * m * N(5 * b);
            let Y = d.x + (1 - h) * $ * (.009 + .009 * p) * (1 - .53 * k);
            Y += .023 * p * N(6.7 * b + c) * (.57 + .43 * y), Y += k * (.014 * N(9 * v) + .013 * N(1.7 * v));
            let A = d.y + .021 * p * y + .0046 * (1 - h) * N(v * 3.2 + 14 * b);
            A += .008 * m * (N(4 * v + b) + .7) + .003 * h * $, m > .07 && (A = R0(A, .402 + .049 * T + .017 * v0(Y)));
            const P = .005 + .0051 * (.5 + .5 * E(3.47 * v + 16 * b));
            return A = R0(P, A), g(t * Y, A, T)
        },
        l = o.material("fibre"),
        f = e ? 58 : 36,
        x = e ? 125 : 81;
    l.patch(f, x, r, (u, b) => {
        const d = .819 + .102 * E(b * 5.3 - 2.53) + .086 * E(21 * u + .57 * N(12 * b));
        return J(16775923, d * (1 - .42 * a((b - .79) * 5)))
    }, [0, 0, 1, 1], t < 0);
    for (const u of [0, 1]) {
        const b = Array.from({
            length: 67
        }, (d, p) => r(u, p / 66));
        o.material("towel").tube(b, .00273, 13287850, 5, {
            shade: d => 1 - .46 * a((d - .78) * 5)
        })
    }
    for (const u of [0, 1]) {
        const b = Array.from({
            length: f + 1
        }, (d, p) => r(p / f, u));
        o.material("towel").tube(b, .00317, u ? 10457210 : 14669757, 5);
        for (let d = 0; d < f; d++) {
            const p = (d + .28) / f,
                m = r(p, u),
                h = (.019 + .009 * N(2.4 * d)) * t * (u ? 1 : -1),
                k = M(m, h, 0, .009 * E(2.51 * d));
            k.y = u ? .0027 : .402 + .049 * k.z;
            const y = M(m, h * .42, .002, .003 * E(3.87 * d));
            o.material("towel").tube([m, y, k], [.00154, .00147, 76e-5], u ? 10654587 : 14275514, 4)
        }
    }
}

function n3(o, t = {}) {
    const c = new H1(new yo, o, "Fauteuil de terrasse"),
        e = o.rng(t.seed ?? 1976221);
    we(c, t, e);
    for (let s = 0; s < 5; s++) t.missingSeat !== s && R3(c, t, e, !1, s);
    for (let s = 0; s < 4; s++) t.missingBack !== s && R3(c, t, e, !0, s);
    t.towel && os(c, t.towel < 0 ? -1 : 1, t.seed ?? 0, t.hero !== !1);
    const n = c.complete();
    return n.removeFromParent(), n
}
const H4 = -Math.atan(1.96 / 13),
    q2 = (o, t, c = 0) => g(o, u2(t) + c, t);

function ts(o, t) {
    const c = n3(t, {
        bent: !0,
        seed: 3925
    });
    c.name = "Nocturne · La chaise rouge";
    for (const r of c.children) {
        if (!r.isMesh) continue;
        const l = r.material.userData.map === "/nocturne/debris-laque.webp",
            f = r.name.endsWith(" · rails");
        if (!l && !f) continue;
        const x = l ? "nocturne/basin-vermilion" : "theatre/house-glaze";
        if (r.material = t.mat("paint", 16777215, {
                map: "/" + x + ".webp",
                normalMap: "/" + x + "-n.webp",
                repeat: !0,
                size: l ? .583 : .546,
                metalness: .043,
                roughness: l ? .234 : .304,
                bump: l ? .678 : .48
            }), l) {
            const u = r.geometry.attributes.color;
            for (let b = 0; b < u.count; b++) u.setXYZ(b, .817 + .18 * u.getX(b), .418 + .443 * u.getY(b), .359 + .491 * u.getZ(b))
        }
    }
    c.quaternion.copy(K(0, H4).multiply(K(.307, .001, -Q1 + .012))), c.position.copy(g(0, -.415, 0).applyQuaternion(c.quaternion)).add(g(5.38, -2.89, -6.8)), o.add(c), t.block(5.306, -6.82, .809, .872, 0, -3.212, -2.55);
    const e = new e1(c, t, "Herbes prises au bâti"),
        n = t.rng(623799),
        s = e.material("fouled"),
        i = e.material("iron"),
        a = r0.clone().applyQuaternion(c.quaternion.clone().invert());
    for (const [r, l, f] of [
            [-.258, .403, .217],
            [-.247, .671, -.261],
            [-.196, .841, -.301],
            [-.222, .388, -.194],
            [.114, .397, .202]
        ]) {
        const x = g(r, l, f),
            u = 5 + Math.floor(n() * 12);
        i.ball(x, .012, .014, .013, 6578242, 8, 5);
        for (let b = 0; b < u; b++) {
            const d = M(x, (n() - .5) * .021, (n() - .5) * .018, (n() - .5) * .021),
                p = .028 + n() ** 3 * .114,
                m = n() * O,
                h = .0016 + .0072 * n(),
                k = .019 * (n() - .41);
            s.patch(1, 7, (y, v) => {
                const z = W(d, a, v * p),
                    j = (y - .5) * h * (1 - v * .938),
                    $ = k * t0(6 * v + m) * v;
                return M(z, .008 * v * t0(v * 4.5 + m), j + .016 * v * v, $ + .57 * j)
            }, L(n, [9869393, 6979652, 6583873, 7760949]), [0, 0, .022, p])
        }
    }
    e.emit()
}

function So(o, t, c, e, n, s, i, a, r, l) {
    const f = t === "ticket" ? 7 : 17,
        x = o.material("inked"),
        u = l() * O,
        b = (d, p) => {
            const m = (d - .5) * s,
                h = (.5 - p) * i,
                k = c + m * i0(n) + h * t0(n),
                y = e - m * t0(n) + h * i0(n),
                v = .008 * b2(0, 1 - W0(d - .493) * 17) * a,
                z = b2(0, (d + p * .76 - 1.397) * 2.831),
                j = .0025 * t0(u + d * 9.147 + p * 7.177) + .0012 * t0(21 * d - 14 * p + .247);
            return q2(k, y, .0062 + v + (.031 * z ** 2 + .005 * t0(4 * p + 2 * d) ** 8) * a + j)
        };
    x.patch(f, f + 2, b, (d, p) => J(r, .942 - .31 * b2(0, 1 - W0(d - .546) * 13) - .15 * t0(7 * d + 3.263 * p) ** 7), Y0(t))
}

function W3(o, t, c, e, n, s, i, a, r) {
    const l = o.material(i),
        f = [];
    for (const [b, d] of [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1]
        ]) {
        const p = (b - .5) * e,
            m = (.5 - d) * n;
        f.push([t + p * i0(r) + m * t0(r), c - p * t0(r) + m * i0(r), b, d])
    }

    function x(b, d, p, m) {
        const h = [];
        for (let k = 0; k < b.length; k++) {
            const y = b[k],
                v = b[(k + 1) % b.length],
                z = m * (y[d] - p),
                j = m * (v[d] - p);
            z >= 0 && h.push(y), z * j < 0 && h.push(y.map(($, S) => $ + z * (v[S] - $) / (z - j)))
        }
        return h
    }
    const u = x(x(f, 0, -6.249, 1), 0, 6.249, -1);
    for (const [b, d] of [
            [-12.499, -7],
            [-7, 6],
            [6, 12.499]
        ]) {
        const p = x(x(u, 1, b, 1), 1, d, -1);
        p.length >= 3 && Y1(l, p.map(([m, h]) => q2(m, h, s)), a, p.map(m => m.slice(2)))
    }
}

function ns(o, t, c, e, n, s) {
    const i = [9925442, 7562552, 10784073, 8217140, 6899497, 11965014, 4671796],
        a = o.material("oak"),
        r = o.material("fouled");
    for (let l = 0; l < s; l++) {
        let z = function(T, Y) {
            return d * (.074 * W0(T) + .051 * Y * t0(9 * Y + p) + .04)
        };
        const f = O * t(),
            x = n * t() ** .63,
            u = c + x * i0(f),
            b = e + x * t0(f);
        if (W0(u) > 6.137 || W0(b) > 12.372 || b > 10 && u > 3.183 && u < 5.91) continue;
        const d = .034 + t() * .099,
            p = t() * O,
            m = .29 + .237 * t(),
            h = t() ** 3 * .029,
            k = L(t, [
                [.118, .681, .918, .601, .261, .027],
                [.093, .611, .361, .859, .523, .056],
                [.117, .367, .881, .921, .746, .091]
            ]),
            y = .0032 + .002 * t() + .007 * (1 - x / n) ** 4,
            v = (T, Y) => {
                const A = u + Y * i0(p) * d * m + T * d * t0(p),
                    P = b + T * d * i0(p) - Y * d * m * t0(p),
                    X = z(Y, T),
                    B = h * T * T;
                return q2(A, P, y + X + B)
            },
            j = L(t, i),
            $ = v(0, 0),
            S = v(-.27, -.036);
        a.rod($, S, .0012, 10720084, 4);
        for (const T of s0) {
            const Y = t() * .48;
            r.patch(1, 5, (A, P, X, B) => v(P, A * T * k[B]), (A, P) => J(j, .589 + .327 * t() + A * .11), [Y, .32, Y + d * m, .32 + d], T > 0)
        }
    }
}

function es(o, t, c, e, n, s) {
    const i = o.material("grit");
    for (let a = 0; a < s; a++) {
        const r = O * t(),
            l = c + n * t() * i0(r),
            f = e + n * t() * t0(r);
        if (W0(l) > 6.198 || W0(f) > 12.461 || f > 10 && l > 3.183 && l < 5.91) continue;
        const x = .003 + .018 * t() ** 2,
            u = .004 + x * (t() + .4),
            b = L(t, [8418400, 6115387, 8609859, 12627329, 13023632, 6575430, 5477770]),
            d = q2(l + u, f - u * .62, 9e-4),
            p = q2(l - u * .79, f, 6e-4),
            m = q2(l, f + u, 8e-4),
            h = q2(l + .2 * u, f - .1 * u, x);
        for (const [k, y] of [
                [d, p],
                [p, m],
                [m, d]
            ]) Y1(i, [k, y, h], b)
    }
    for (let a = 0; a < s * .135; a++) {
        const r = O * t(),
            l = c + n * t() * i0(r),
            f = e + n * t() * t0(r);
        if (W0(l) > 6.193 || W0(f) > 12.447 || f > 10 && l > 3.183 && l < 5.91) continue;
        const x = .018 + t() ** 2 * .067,
            u = .007 + t() * .013,
            b = K(0, f >= -7 && f <= 6 ? H4 : 0).multiply(K(O * t(), (t() - .51) * .133, .054));
        o.material("glaze").box(q2(l, f, u * .5), x, u, x * (.421 + .66 * t()), t() < .32 ? eo : 12102798, .0016, b)
    }
}

function ss(o, t) {
    const n = new e1(o, t, "Cabine 23 · le bracelet", 4.486, -7.509, -.883, u2(-7.509)),
        s = n.material("patina"),
        i = n.material("scale"),
        a = n.material("rubber");
    a.box(g(0, .006), .062, .009, .048, 12999464, .004), C0(n.material("lettering"), g(-.026, .0108, .02), g(.052), g(0, 0, -.04), 15781237, Y0("badge", 6));
    for (const l of s0) {
        const f = g(.027 * l, .011, 0);
        $0(i, f, r0, .0024, f1);
        const x = [],
            u = l < 0 ? 16 : 27;
        for (let b = 0; b < u; b++) {
            const d = b * .089;
            x.push(g(l * (.027 + .046 * t0(d)), .006 + .002 * t0(6 * d), .057 * (1 - i0(d))))
        }
        a.tube(x, .0047, 11096362, 7, {
            ellipse: 1.55,
            axis: K0,
            caps: !0
        })
    }
    const r = g(.059, .004, .094);
    h2(i, r, r0, .0139, .0019, 9009252, 15, 5), h2(s, M(r, .018), r0, .011, .0032, 11832142, 12, 6), s.box(M(r, .043), .047, .0037, .008, 10256693, .001);
    for (const [l, f] of [.002, .006, .003, .008, .001].entries()) s.box(M(r, .044 + l * .004, 0, .004 + f / 2), .004, .0035, f, 11178837);
    n.emit()
}

function cs(o, t) {
    const n = new e1(o, t, "Lunettes de natation", -2.21, 9.042, -.452, u2(9.042)),
        s = n.material("rubber"),
        i = n.material("rail");
    for (const l of s0) {
        const f = g(.037 * l, .001, 0),
            x = g(l * .367, .93).normalize(),
            u = [
                [-.001, .023, .59],
                [.005, .025],
                [.009, .025],
                [.012, .02],
                [.021, .02],
                [.022, .017]
            ],
            b = s.count;
        s.lathe(f, x, u, 10849895, 19);
        for (let m = b; m < s.count; m++) {
            const h = 3 * m;
            s.pos[h] = f.x + (s.pos[h] - f.x) * 1.153, s.pos[h + 1] = b2(.001, s.pos[h + 1]), s.pos[h + 2] *= .766
        }
        const d = i.count;
        i.lathe(W(f, x, .021), x, [
            [0, .019],
            [.002, .015],
            [.003, .001]
        ], l === 1 ? 4216926 : 2703175, 16);
        for (let m = d; m < i.count; m++) {
            const h = 3 * m;
            i.pos[h] = f.x + (i.pos[h] - f.x) * 1.153, i.pos[h + 2] *= .766
        }
        const p = M(f, l * .028, .006, 0);
        s.box(p, .014, .007, .015, 5596511, .0015)
    }
    const a = I0([g(-.016, .005, 0), g(-.006, .013, 0), g(.006, .013, 0), g(.014, .007, 0)], .005);
    s.tube(a, .0034, 10457962, 7);
    const r = n1([g(.068, .008), g(.089, .006, -.03), g(.112, .005, -.098), g(.061, .007, -.131), g(.011, .005, -.113), g(-.104, .006, -.148), g(-.177, .006, -.163), g(-.218, .005, -.127), g(-.089, .007, -.043), g(-.068, .007)], 58);
    s.tube(r, .0051, 5397319, 6, {
        axis: r0,
        ellipse: .25,
        caps: !0
    }), n.emit()
}

function as(o, t) {
    ts(o, t), ss(o, t), cs(o, t);
    const c = t.rng(5237746),
        e = new e1(o, t, "Papiers immergés");
    So(e, "programme", 4.222, -7.449, -2.729, .238, .322, .928, 15590601, c), So(e, "ticket", 4.556, -7.312, 2.073, .081, .187, .736, 13416076, c), So(e, "programme", 5.068, -7.634, .576, .173, .238, .578, 13748641, c), So(e, "ticket", 5.755, -7.294, 1.217, .064, .161, 1, 12101766, c), So(e, "ticket", -4.584, 8.656, -1.167, .078, .178, .794, 14861983, c), e.emit();
    for (const [n, s, i, a] of [
            [5.182, -7.179, .783, 33],
            [5.789, -8.163, .964, 43],
            [4.473, -7.756, 1.295, 21],
            [4.083, -5.015, 2.29, 13],
            [5.732, -10.511, 1.59, 39],
            [3.933, -11.961, .831, 24],
            [-4.838, -11.667, 1.817, 34],
            [-5.922, -7.497, 1.573, 33],
            [-5.431, -3.522, 2.685, 19],
            [-5.396, 3.717, 2.117, 17],
            [-4.788, 11.761, 1.202, 39],
            [-2.072, 9.394, .912, 13],
            [-5.849, 11.172, .958, 42],
            [1.435, 11.672, 1.451, 17],
            [3.244, 8.469, 1.359, 12],
            [5.371, 9.838, .619, 8],
            [5.851, 6.536, .969, 24],
            [4.895, 4.145, 1.837, 14],
            [.473, 3.632, 2.293, 4]
        ]) {
        const r = new e1(o, t, "Dépôt de fond"),
            l = Io(i * 1.713, 2.1);
        if (a >= 8) {
            const f = .00112 + 61e-5 * c();
            W3(r, n, s, l, 1.027 * l, f, "cement", 12824968, c() * O), a > 27 && W3(r, n, s, l * .601, .348 * l, f + 7e-4, "leaf", 16771756, O * c())
        }
        ns(r, c, n, s, i, a), es(r, c, n, s, i, a * 2), r.emit()
    }
}
const G2 = 16775643,
    rs = 13549977,
    is = 10185288,
    O4 = 2.161,
    j2 = 1.697;

function J1(o, t, c) {
    const e = c / j2;
    return g((.626 - .176 * e) * o, c, t < 0 ? -.717 + .329 * e : .727 - .372 * e)
}

function ls(o, t, c, e) {
    const n = J1(c, e, .001),
        s = o.material("scale"),
        i = o.material("rubber"),
        a = o.material("iron"),
        r = J1(c, e, .3).sub(n).normalize();
    i.lathe(n, r0, [
        [0, .049],
        [.003, .053],
        [.006, .053],
        [.016, .052],
        [.023, .047],
        [.027, .041],
        [.031, .038],
        [.041, .034],
        [.043, .031]
    ], 5127468, 15), s.lathe(W(n, r, .038), r, [
        [0, .032],
        [.002, .036],
        [.008, .036],
        [.01, .032],
        [.044, .032],
        [.046, .029]
    ], rs, 13), a.rod(J1(c, e, .081), J1(c, e, .096), .033, 9856058, 12), $0(a, M(J1(c, e, .068), .031 * c), g(c), .006, 11040075);
    for (const l of [-.045, .04]) {
        const f = M(n, 0, .0013, l);
        C0(o.material("tag"), M(f, -.052, 0, .059), g(.108), g(0, 0, -.116), 6964781, Y0("rust"))
    }
}

function fs(o, t) {
    const c = o.material("enamel"),
        e = o.material("scale"),
        n = o.material("iron");
    for (const s of s0) {
        const i = (p, m) => J1(s, p, m),
            a = g(s),
            r = I0([i(-1, .03), i(-1, .768), i(-1, 1.49), i(-1, j2), i(1, j2), i(1, .933), i(1, .03)], .116, 7),
            l = c.count;
        c.tube(r, .0272, G2, 14, {
            axis: K0,
            shade: (p, m) => .723 + .057 * i0(3 * m) + .184 * t0(p * F1)
        }), Fo(c, l, t() * .347, t() * .718);
        for (const p of s0) {
            ls(o, t, s, p);
            const m = p < 0 ? .02 : -.018,
                h = M(i(p, .334), s * m),
                k = M(i(-p, 1.425), s * m);
            c.beam(h, k, .025, .02, G2, .0038);
            for (const v of [h, k]) {
                const z = M(v, .017 * s);
                e.rod(M(v, -.043 * s), z, .014, 8938309, 10, !0), $0(n, z, a, .009, f1)
            }
            const y = i(p, .252);
            c.rod(y, M(y, -y.x, 0, .013), .018, G2, 10), n.lathe(y, i(p, .8).sub(y).normalize(), [
                [-.018, .0275],
                [-.016, .031],
                [.011, .031],
                [.013, .028]
            ], 11836279, 10)
        }
        const f = i(1, .334).z - i(-1, .334).z,
            x = i(1, 1.425).z - i(-1, 1.425).z,
            u = m0(i(1, .334), i(-1, 1.425), f / (f + x));
        e.rod(M(u, -.048 * s), M(u, .036 * s), .021, 11633747, 12, !0), $0(n, M(u, .038 * s), a, .011, f1);
        const b = g(s * .416, 1.625, -.231),
            d = M(b, 0, .827, -.013);
        c.rod(b, d, .0207, G2, 12), n.rod(d, M(d, -s * .064, 0, -.041), .014, 9732710, 9), $0(e, M(d, s * .021), a, .0076, f1), e.lathe(d, r0, [
            [-.073, .022],
            [-.041, .026],
            [.014, .025],
            [.019, .015]
        ], 9664339, 10);
        for (const p of s0) {
            const m = i(p, .052),
                h = i(p, j2);
            for (let k = 0; k < 32; k++) {
                const y = t() ** 1.54,
                    v = m0(m, h, y),
                    z = v.z,
                    j = O * t(),
                    $ = .22 + t() * .9,
                    S = .008 + t() ** 3 * .063,
                    T = .027 + 75e-5 * t();
                o.material("rusty").patch(3, 3, (Y, A) => {
                    const P = j + $ * (Y + .079 * t()) * (1 - A * .426),
                        X = i(p, v.y + A * S);
                    return M(X, T * i0(P), .0014 * t(), T * t0(P))
                }, L(t, [12618590, 11628099, 10047537, 14850916]), [y, z, y + .035, z + S], !0)
            }
        }
    }
}

function xs(o, t) {
    const c = o.material("enamel"),
        e = o.material("scale"),
        n = o.material("iron");
    for (const s of s0) {
        const i = J1(s, -1, .159),
            a = M(i, .062 * s, -.033, -.092),
            r = g(s),
            l = M(i, .017 * s, -.012, -.037);
        c.box(l, .053, .104, .136, 14864561, .007, K(0, -.313));
        const f = M(i, 0, .027);
        n.rod(f, M(f, .048 * s), .013, 7227957, 8, !0), $0(e, M(f, .048 * s), r, .0094, f1), o.material("rubber").lathe(a, r, [
            [-.019, .057],
            [-.024, .071],
            [-.021, .086],
            [-.014, .092],
            [.016, .092],
            [.021, .087],
            [.024, .074],
            [.02, .058]
        ], 3616033, 20);
        for (let x = -1; x < 2; x++) h2(n, M(a, .008 * x), r, .091, .0021, 2762526, 20, 5);
        e.lathe(a, r, [
            [-.018, .019],
            [-.011, .057],
            [-.018, .063],
            [.018, .063],
            [.012, .052],
            [.02, .027],
            [.031, .018],
            [.032, .011]
        ], 11439462, 18), n.rod(M(a, -.064 * s), M(a, .033 * s), .013, 7753780, 10, !0), $0(n, M(a, .034 * s), r, .009, 13081199);
        for (let x = 0; x < 7; x++) {
            const u = O * x / 7,
                b = M(a, .016 * s, .041 * i0(u), .041 * t0(u));
            n.rod(M(b, -.005 * s), M(b, .003 * s), .0075, 4404261, 8, !0)
        }
    }
}

function us(o, t) {
    const c = o.material("enamel"),
        e = o.material("scale"),
        n = o.material("iron");
    for (let a = 1; a <= 5; a++) {
        const r = .279 * a,
            l = J1(-1, 1, r),
            f = J1(1, 1, r),
            x = f.x - l.x - .054,
            u = J(c2, .787 + .181 * t()),
            b = r + .015;
        e.rod(l, f, .0176, 10982514, 12), c.box(g(0, r + .004, f.z), x, .029, .106, u, .007);
        for (let d = -2; d < 3; d++) e.box(g(0, b + .004, f.z + d * .019), x - .036, .003, .008, 12562055, .001);
        for (const d of [l, f]) {
            const p = Math.sign(d.x),
                m = J1(p, 1, r + .151).sub(d).normalize();
            e.lathe(d, m, [
                [-.054, .0275],
                [-.051, .032],
                [-.023, .032],
                [-.017, .035],
                [.012, .035],
                [.029, .032],
                [.042, .032],
                [.044, .028]
            ], 12825230, 11);
            for (const h of s0) {
                const k = M(d, .032 * p, .027 * h, .006 * -h);
                $0(n, k, g(p), .0068, f1)
            }
            n.rod(M(d, -p * .055), M(d, -p * .049), .024, is, 10, !0), $0(e, M(d, -p * .079, .021, .022), r0, .006, 5914666)
        }
    }
    for (const a of s0) c.box(g(0, j2 - .008, a * .277), .912, .052, .044, 15918526, .004), n.box(g(0, j2 - .005, a * .316), .914, .033, .039, 10653803, .005);
    for (let a = 0; a < 9; a++) {
        const r = .336 - .082 * a,
            l = L(t, [13155484, 10059095, 13877928, 10059869, 12692101]),
            f = a === 2 ? -.021 : 0,
            x = g(f, j2 + .044, r),
            u = o.material("oak"),
            b = u.count;
        u.box(x, .949, .038, .075, l, .004, K(f, .284 * f, f * .397)), Fo(u, b, a * .161, a * .105);
        for (const d of s0) $0(n, M(x, .418 * d, .019, 0), r0, .0071, 11765075)
    }
    const s = o.material("patina"),
        i = g(.141, j2 - .033, .37);
    s.box(i, .246, .109, .016, 8611911, .0036), C0(o.material("print"), M(i, -.118, -.048, .0087), g(.236), g(0, .096), 14864299, Y0("maker"));
    for (const a of s0) s.box(M(i, a * .114, .028, -.016), .016, .087, .024, 7557932, .0016), $0(e, M(i, a * .114, .001, .009), o1, .0046, 9867388)
}

function bs(o, t) {
    const c = o.material("enamel"),
        e = o.material("scale"),
        n = o.material("iron"),
        s = O4,
        i = (a, r, l) => g(a * .361, s + r, l);
    for (const a of s0) {
        const r = i(a, -.376, .129),
            l = i(a, .608, -.331),
            f = I0([M(r, 0, 0, -.376), i(a, .07, -.247), l, M(l, 0, 0, -.014)], .057, 6);
        c.tube(f, .0198, G2, 13, {
            axis: K0
        });
        const x = I0([r, i(a, .216, .2), i(a, .216, -.266), i(a, .28, -.276)], .076, 8);
        c.tube(x, .0196, G2, 13, {
            axis: K0
        });
        const u = I0([i(a, -.028, -.258), i(a, -.028, .138), i(a, -.056, .18), i(a, -.344, .234), i(a, -.389, .232)], .055, 7);
        e.tube(u, .0153, G1, 10);
        const b = i(a, -.043, -.232);
        e.rod(b, M(r, 0, 0, -.006), .011, 11246976, 9), c.box(i(a, .223, -.052), .077, .026, .356, 14600350, .009);
        for (const d of [.076, -.182]) $0(n, i(a, .236, d), r0, .006, f1);
        for (const d of [r, M(r, 0, 0, -.376)]) {
            const p = M(d, 0, -.027);
            e.lathe(p, r0, [
                [-.027, .047],
                [-.021, .047],
                [-.017, .038],
                [-.016, .028],
                [.023, .026],
                [.028, .02]
            ], 10720627, 12);
            for (const m of s0) $0(n, M(p, m * .035, -.017), r0, .0066, 8542780)
        }
    }
    for (const a of [!1, !0])
        for (let r = 0; r < (a ? 6 : 5); r++) {
            const l = a ? -.247 : .181 - r * .091,
                f = a ? .099 + r * .094 : 0,
                x = (m, h, k) => {
                    const y = m / .365,
                        v = 1 - y * y;
                    return a ? g(m, s + f + h + .124 * k, l - .136 * (f + h) - .031 * v + k) : g(m, s + k - .026 * v + (l - h) * .051, l - h)
                },
                u = [
                    [-.039, -.013],
                    [-.042, -.01],
                    [-.042, .004],
                    [-.036, .01],
                    [-.025, .011],
                    [0, .013],
                    [.026, .011],
                    [.036, .01],
                    [.042, .004],
                    [.042, -.009],
                    [.038, -.012],
                    [-.039, -.013]
                ],
                b = t() > .099 ? c : o.material("oak"),
                d = 10,
                p = J(16773066, .839 + .123 * t());
            for (const [m, [h, k]] of u.entries()) {
                const y = b.count;
                for (let v = 0; v <= d; v++) {
                    const z = (v / d - .5) * .711,
                        j = x(z, h, k);
                    b.vertex(j, .42 + z, m * .019 + r * .163, p, k > 0 ? .916 : .726)
                }
                m && b.strip(y - d - 1, y, d)
            }
            for (const m of s0) {
                const h = u.slice(0, -1).map(([v, z]) => x(m * .3555, v, z));
                Y1(b, h, p, u, .871, m < 0);
                const k = x(m * .334, 0, .014);
                $0(n, k, a ? g(0, .134, .99) : r0, .0064, 11110495);
                const y = x(m * .334, 0, -.006);
                e.rod(y, M(y, .026 * m, -.009), .0105, 11573107, 8)
            }
        }
    c.tube(I0([g(-.361, s + .477, -.313), g(-.361, s + .661, -.335), g(.361, s + .661, -.335), g(.361, s + .477, -.313)], .082, 7), .019, G2, 12)
}

function ds(o, t) {
    const c = o.material("rubber"),
        e = o.material("scale"),
        n = o.material("iron"),
        s = O4 + .216,
        i = g(-.376, s + .021, .074),
        a = g(-.438, s - .341, .031),
        r = [a, g(-.483, s - .18, .06), g(-.411, s - .026, .086), i, g(-.344, s + .028, .056), g(-.311, s - .004, .061), g(-.314, s - .073, .114), g(-.373, s - .087, .187), g(-.392, s - .058, .151), g(-.396, s - .083, .113), g(-.418, s - .286, .096), a];
    o.material("sling").tube(n1(r, 64), .003, 11030836, 6), h2(e, a, o1, .009, .0014, G1, 13, 5);
    const l = M(a, 0, -.014);
    e.rod(M(l, -.008), M(l, .008), .013, 12495776, 14, !0);
    const f = M(l, -.003, -.012, .026);
    e.box(f, .014, .011, .036, 15063746, .0027, K(.011, .541)), c.box(M(f, 0, -.008, .0144), .011, .004, .003, G4, 0, K(.011, .541)), n.box(M(f, .001, .005, -.004), .008, .001, .008, 3484187, 0, K(.011, .541));
    for (const x of s0) {
        const u = M(l, .0081 * x);
        h2(n, u, g(x), .0103, .0011, 11831388, 13, 4)
    }
}

function ps(o, t) {
    const c = new e1(o, t, "Siège du surveillant", -3.2, -14.5, .053),
        e = t.rng(476106);
    fs(c, e), xs(c), us(c, e), bs(c, e), ds(c), c.solid(0, -.049, 1.432, 1.689, -.16, 2.85), c.emit()
}

function ms(o, t) {
    ve(o, t), Ae(o, t), Se(o, t), Ye(o, t), Le(o, t), Ze(o, t), We(o, t), Ke(o, t), as(o, t), ps(o, t)
}
const a2 = Math.PI / 2,
    f0 = [-1, 1],
    R1 = (o, t) => Array.from({
        length: o + 1
    }, (c, e) => t(e / o, e)),
    s1 = 10.65,
    F0 = 16.5,
    V0 = 5.25,
    Zo = 10.8,
    O0 = F0 / 4,
    Qt = Zo - V0,
    t2 = (s1 * s1 + Qt * Qt) / (2 * Qt),
    No = Math.asin(s1 / t2),
    U4 = (o, t = 0) => Zo - t2 + Math.sqrt((t2 - t) ** 2 - o * o),
    K4 = (o, t, c = 0) => g((t2 - c) * Math.sin(o), Zo - t2 + (t2 - c) * Math.cos(o), t),
    Eo = 2368801,
    hs = 11764809,
    J4 = [15327949, 15196622, 15328985, 15131091, 15196113, 14538441, 15459542],
    w4 = [3970198, 3578013, 3378325, 4231060, 3444374, 4491149],
    W1 = [6050117, 5588022, 4144181, 5654845, 6442816, 5391933],
    D1 = (o, t, c, e = .62) => ({
        map: "/" + o + ".webp",
        normalMap: "/" + o + "-n.webp",
        size: t,
        repeat: !0,
        roughness: c,
        bump: e
    }),
    H3 = {
        ...D1("theatre/house-oxide", 1.148, .584, .629),
        metalness: .34,
        side: 2
    },
    O3 = {
        ...D1("surface/damaged", 2.716, .853, .863),
        side: 2
    },
    gs = {
        ...D1("surface/paint", 1.619, .396, .455),
        side: 2
    },
    It = {
        map: "/nocturne/hall-verriere.webp",
        normalMap: "/nocturne/hall-verriere-n.webp",
        size: 1,
        bump: .157,
        repeat: !0,
        side: 2
    },
    U3 = {
        map: "/nocturne/hall-signs.webp",
        side: 2
    },
    ks = {
        faience: ["ceramic", {
            ...D1("theatre/faience", 1, .282, .543),
            side: 2
        }],
        etched: ["ceramic", {
            ...D1("theatre/faience", 1, .711, .603),
            side: 2
        }],
        shell: ["concrete", O3],
        cement: ["concrete", {
            ...O3,
            roughness: .722
        }],
        flake: ["paint", gs],
        oxides: ["iron", H3],
        rivets: ["iron", {
            ...H3,
            roughness: .467,
            metalness: .531
        }],
        redLead: ["rust", {
            ...D1("surface/rust", 1.06, .722, .669),
            side: 2
        }],
        panels: ["plaster", {
            ...D1("surface/ceiling", 2.438, .799, .841),
            side: 2
        }],
        boards: ["wood", {
            ...D1("surface/wood", 1.932, .784, .715),
            side: 2
        }],
        glass: ["viewGlass", {
            ...It,
            opacity: .182,
            roughness: .131
        }],
        smoked: ["viewGlass", {
            ...It,
            opacity: .353,
            roughness: .269
        }],
        wired: ["viewGlass", {
            ...It,
            opacity: .616,
            roughness: .305
        }],
        lip: ["metal", {
            metalness: .354,
            roughness: .188,
            side: 2
        }],
        pitch: ["matte", {
            roughness: .899,
            side: 2
        }],
        wire: ["vinyl", {
            roughness: .649,
            side: 2
        }],
        fittings: ["metal", {
            metalness: .773,
            roughness: .311,
            side: 2
        }],
        scars: ["paint", {
            ...U3,
            roughness: .727,
            alphaTest: .349
        }],
        label: ["paint", {
            ...U3,
            roughness: .403
        }],
        chrono: ["paint", {
            map: "/nocturne/hall-chrono.webp",
            side: 2,
            roughness: .352
        }],
        bark: ["matte", {
            ...D1("env/yard/bark", 1.046, .826, .584),
            side: 2
        }],
        leaves: ["leaf", {
            ...D1("marees/horizon-crown", 1, .65, .325),
            alphaTest: .376,
            side: 2,
            repeat: !1
        }],
        ivy: ["leaf", {
            map: "/env/yard/ivy.webp",
            normalMap: "/theatre/outside-ivy-n.webp",
            bump: .63,
            side: 2,
            alphaTest: .39,
            roughness: .681
        }],
        drift: ["leaf", {
            map: "/art/litter-leaves.webp",
            alphaTest: .404,
            side: 2,
            roughness: .79
        }],
        moss: ["matte", {
            ...D1("surface/scum", .726, .816, .511),
            side: 2
        }],
        grass: ["leaf", {
            side: 2,
            roughness: .81
        }],
        paste: ["paper", {
            ...D1("nocturne/basin-folio", 1, .76, .481),
            side: 2,
            repeat: !1
        }],
        rooms: ["matte", {
            map: "/nocturne/hall-faubourg.webp",
            side: 2,
            roughness: .421
        }],
        windows: ["light", {
            map: "/nocturne/hall-faubourg.webp",
            emission: .644,
            side: 2
        }],
        beacon: ["light", {
            emission: 1.824,
            side: 2
        }]
    };
class q1 extends T4 {
    constructor(t, c, e, n, s = 0, i = 0, a = 0) {
        super(t, c, "Nocturne · " + e, s, i, a), this.r = c.rng(n)
    }
    complete() {
        for (const [t, c] of this.parts) {
            const [e, n] = ks[t], s = c.emit(this.parent, this.kit.mat(e, 16777215, n));
            s && (s.name = this.parent.name + " · " + t, (t === "scars" || t === "label") && (s.userData.noShadow = !0))
        }
        this.parts.clear()
    }
}

function A1(o, t, c, e, n, s, i, a) {
    o.quad(g(t, c, e), g(t + n, c, e), g(t + n, c + s, e), g(t, c + s, e), i, a)
}

function O1(o, t, c, e, n) {
    const s = o.count,
        i = x1(n);
    o.vertex(t, 0, 0, i), o.vertex(c, t.distanceTo(c), 0, i), o.vertex(e, 0, t.distanceTo(e), i), o.triangles.push(s, s + 1, s + 2)
}
const e3 = {
    marais: [0, 0, 1024, 432],
    ailes: [1024, 0, 1024, 432],
    etoile: [0, 432, 1024, 432],
    onde: [1024, 432, 1024, 432],
    trace: [0, 864, 512, 592],
    carbon: [512, 864, 512, 592],
    leak: [1024, 864, 512, 592],
    rust: [1536, 864, 512, 592],
    hommes: [0, 1456, 512, 134],
    dames: [512, 1456, 512, 134],
    reserve: [1024, 1456, 512, 134],
    sortie: [1536, 1456, 512, 134],
    tableau: [0, 1590, 444, 458],
    avis: [444, 1590, 316, 458],
    depth: [760, 1590, 236, 252],
    brise: [996, 1590, 796, 252],
    prive: [760, 1842, 513, 206],
    charge: [1273, 1842, 519, 206],
    porcelaine: [1792, 1590, 256, 458]
};

function so(o, t = 3) {
    const [c, e, n, s] = e3[o];
    return [(c + t) / 2048, 1 - (e + s - t) / 2048, (c + n - t) / 2048, 1 - (e + t) / 2048]
}

function E1(o, t, c, e, n, s) {
    const i = s * e3[t][3] / e3[t][2];
    o.material("oxides").box(g(c, e, n - .012), s + .025, i + .025, .024, 6314312), A1(o.material("label"), c - s / 2, e - i / 2, n + .001, s, i, 16777215, so(t));
    const a = o.material("fittings");
    for (const r of f0)
        for (const l of f0) {
            const f = g(c + r * (s * .5 - .021), e + l * (i * .5 - .021), n);
            a.rod(f, M(f, 0, 0, .005), .0064, 10060645, 6, !0)
        }
}

function ys(o, t, c, e, n, s, i = 0, a = 12) {
    const r = R1(a, l => m0(t, c, l).add(g(i, -e, 0).multiplyScalar(4 * l * (1 - l))));
    o.tube(r, n, s, 5)
}
const Ro = {
    records: [0, 0, 1280, 768],
    clock: [1280, 0, 768, 768],
    night: [0, 768, 640, 256],
    plaque: [640, 768, 640, 256],
    index: [1280, 768, 768, 256]
};

function on(o, t, c, e, n = 16777215) {
    const [s, i, a, r] = Ro[e], l = c * r / a;
    A1(o, t.x - c / 2, t.y - l / 2, t.z, c, l, n, [(s + 2) / 2048, 1 - (i + r - 2) / 1024, (s + a - 2) / 2048, 1 - (i + 2) / 1024])
}

function zs(o, t, c, e) {
    const n = o.material("fittings");
    for (const s of f0)
        for (const i of f0) {
            const a = M(t, s * (c * .5 - .025), i * (e * .5 - .025));
            n.rod(a, M(a, 0, 0, .0093), .0074, 12627342, 7, !0)
        }
}

function s3(o, t, c, e, n, s = .037) {
    const i = o.material("oxides"),
        a = n * Ro[t][3] / Ro[t][2];
    i.box(g(c, e, s / 2), n + .014, a + .014, s, 7826263, .0047);
    const r = g(c, e, s + .001);
    on(o.material("chrono"), r, n, t), zs(o, r, n, a)
}

function vs(o, t, c, e) {
    const n = o.material("oxides"),
        s = o.material("fittings"),
        i = o.material("rivets"),
        a = e * Ro.records[3] / Ro.records[2],
        r = g(t, c, .111);
    n.box(M(r, 0, 0, -.055), e + .051, a + .052, .108, 6508085, .012), on(o.material("chrono"), r, e, "records");
    for (const l of f0) {
        i.box(M(r, e * .5 * l, 0, -.004), .036, a + .053, .061, 10651737, .005), i.box(M(r, 0, l * a / 2, .006), e + .013, .039, .079, 9532501, .004), s.rod(M(r, l * (e * .5 - .016), a * .5, .033), M(r, l * (e * .5 - .016), -a * .5, .033), .009, 13286040, 9), s.rod(M(r, -e * .5, l * (a * .5 - .015), .045), M(r, e * .5, l * (a * .5 - .015), .045), .009, 12428663, 8);
        for (const f of [1, 3, 5, 7]) {
            const x = M(r, (f / 8 - .5) * e, l * a / 2, .043);
            s.rod(x, M(x, 0, 0, .012), .009, 8807746, 6, !0)
        }
    }
    for (const [l, f] of [
            [255, 142],
            [738, 142]
        ]) {
        const x = M(r, e * (l / 1280 - .5), a * (.5 - (f + 48) / 768), .011);
        i.box(M(x, 0, -a * (602 - f - 48) / 1536), .0072, a * (602 - f - 48) / 768, .009, 8878940)
    }
    for (let l = 0; l < 7; l++) {
        const f = M(r, 0, a * (.5 - (193 + l * 66) / 768), .005);
        i.box(f, .947 * e, .008, .01, l === 6 ? 10059869 : 3618348);
        for (const x of f0) {
            const u = M(f, x * e * .476, -.014);
            s.rod(u, M(u, 0, 0, .0073), .0058, 11638899, 6, !0)
        }
    }
    for (const l of [0, 1, 2, 3]) {
        const f = (l / 3 - .5) * e * .922,
            x = M(r, f, .5 * a, -.085),
            u = M(x, 0, .174);
        i.rod(x, u, .017, 8414276, 7), n.box(u, .069, .074, .051, 8739638)
    }
    for (const [l, f, x] of [
            [.206, .134, .384],
            [-.371, .17, .248],
            [.447, .066, .288]
        ]) A1(o.material("scars"), r.x + (l - f * .5) * 2.22, r.y + .5 * 1.41 - x, r.z + .012, f * 2.22, x, 9996405, so("rust"))
}

function Ms(o, t, c) {
    const e = o.material("oxides"),
        n = o.material("fittings"),
        s = g(t, c, .053),
        i = .696,
        a = .591;
    e.lathe(s, o1, [
        [-.067, .364],
        [-.038, .623],
        [-.021, .651],
        [.026, .653],
        [.032, .684],
        [.046, i],
        [.163, i],
        [.176, .687],
        [.195, .657],
        [.195, .634],
        [.181, .612],
        [.121, .605]
    ], 12038552, 80), n.lathe(s, o1, [
        [.181, .681],
        [.189, .678],
        [.204, .662],
        [.205, .651],
        [.202, .639]
    ], 12167311, 72), e.lathe(s, o1, [
        [.122, .626],
        [.132, .622],
        [.136, .604],
        [.144, a]
    ], 2643803, 80);
    const r = o.material("chrono"),
        l = M(s, 0, 0, .123),
        f = (h, k, y = 0) => M(l, k * Math.sin(h), k * Math.cos(h), y),
        x = 86,
        u = J(14472386, .977),
        b = r.vertex(l, .8125, .625, u);
    for (let h = 0; h <= x; h++) {
        const k = -O * h / x;
        r.vertex(f(k, .599), .8125 + .1854 * Math.sin(k), .625 + .372 * Math.cos(k), u), h && r.triangles.push(b, b + h, b + h + 1)
    }
    for (let h = 0; h < 12; h++) {
        const k = f(h * O / 12, .636, .076);
        n.rod(k, M(k, 0, 0, .009), .0104, 10061159, 8, !0), n.box(M(k, 0, 0, .009), .0141, .0024, .002, 5587502, 0, K(0, 0, h * .484))
    }
    const d = [12004640, 13079846, 2713928, 2245477];
    for (let h = 0; h < 4; h++) {
        const k = O * (.8693333333333333 + h * .25),
            y = d[h],
            v = h === 1 ? .313 : .478,
            z = .016 + .01 * h,
            j = g(Math.cos(k), -Math.sin(k), 0),
            $ = (T, Y = 0, A = 0) => W(f(k, T, z + A), j, Y),
            S = o.material("flake");
        if (S.quad($(-.069, -.021), $(-.069, .021), $(v, .013), $(v, -.013), y), O1(S, $(v, -.035), $(v, .035), $(v + .073), y), S.quad($(v * .167, -.018, .001), $(v * .162, -.013, .003), $(v - .041, -.014, .003), $(v - .041, -.017, .001), 14931635), h === 1) {
            const T = $(v + .146, .011, -.049);
            S.quad($(v, -.012), $(v, .012), M(T, .008), M(T, -.008), 12490289)
        }
    }
    n.lathe(l, o1, [
        [.003, .039],
        [.051, .045],
        [.061, .037],
        [.076, .034],
        [.081, .027]
    ], 7693130, 16), n.rod(M(l, 0, 0, .079), M(l, 0, 0, .087), .019, 7692613, 6, !0);
    const p = o.material("wire"),
        m = I0([M(s, 0, .598), M(s, 0, .849), M(s, .762, 1.067), M(s, 1.14, 1.03), M(s, 1.614, 1.642, .189)], .111);
    p.tube(m, .0159, 3617834, 7), s3(o, "index", t, c - .854, .593)
}

function qs(o, t) {
    const c = new q1(o, t, "Le chronomètre", 612977, s1, 0, -a2);
    vs(c, -6.116, 3.456, 2.364), Ms(c, 1.983, 3.47), s3(c, "night", 6.124, 2.473, 1.154), s3(c, "plaque", 11.013, 1.511, .49), c.complete()
}
const {
    sin: tn,
    cos: nn
} = Math, v1 = -.205, js = [5399895, 5858395, 4280134, 5071704], $s = [10059868, 12232578, 9007186, 11242346, 7955785], K3 = [8755528, 9016649, 7245119, 9472324, 7898953, 8885838, 9209152], _t = [12175477, 14798985, 13752458, 12309392, 15590033], en = [9483882, 12047736, 14083481, 13952929], As = 10190948;

function bt(o, t, c, e, n, s) {
    const i = o.material("grass"),
        a = o.r,
        r = O * a(),
        l = L(a, K3);
    for (let f = 0; f < n; f++) {
        const x = r + f * 2.3999 + .324 * a(),
            u = e * (.36 + a() * .683),
            b = g(t + (a() - .5) * .177, s - .014, c + (a() - .5) * .123),
            d = e * (.093 + a() * .529),
            p = b.clone().add(p1(x, d * .263, u * .622)),
            m = b.clone().add(p1(x, d, u * (1.094 - .658 * (d / e) ** 2))),
            h = p1(x + a2 + a() - .5, .0054 + a() * .0131),
            k = i.count,
            y = x1(a() < .249 ? L(a, K3) : l);
        if (i.vertex(W(b, h, -1), 0, 0, y, .39), i.vertex(W(b, h, 1), 1, 0, y, .61), i.vertex(W(p, h, -.695), 0, .68, y, .921), i.vertex(W(p, h, .823), 1, .68, y, .855), i.vertex(m, .5, 1, x1(L(a, _t))), i.triangles.push(k, k + 1, k + 3, k, k + 3, k + 2, k + 2, k + 3, k + 4), f === 2 && e > .399) {
            const v = M(m, .028, .164, .023),
                z = M(m, -.031, .15, -.016);
            O1(i, m, M(v, -.014, .016), v, L(a, _t)), O1(i, m, z, M(z, .008, -.021), L(a, _t))
        }
    }
}

function v3(o, t, c, e, n, s) {
    const i = o.r,
        a = g(t, s, c),
        r = o.material("drift"),
        l = O * i(),
        f = p1(l, e),
        x = p1(l + a2, n),
        u = (b, d) => W(W(a, f, b - .5), x, .5 - d);
    r.quad(u(0, 0), u(1, 0), u(1, 1), u(0, 1), L(i, [12567718, 12627335, 14600348, 9931898]), [.01, .01, .99, .99])
}

function Ss(o, t, c, e, n, s) {
    const i = o.material("moss"),
        a = o.material("cement"),
        r = o.material("shell"),
        l = o.r,
        f = v1 + .157;
    i.box(g(t, v1 + .067, c), e, .182, n, J(12499608, .816));
    for (const x of f0) {
        const u = Math.max(2, Math.round(e / .6));
        for (let b = 0; b < u; b++) {
            const d = t - e / 2 + e * b / u,
                p = g(d + .5 * e / u, v1 + .102, l() * .009 + c + .5 * x * n);
            a.box(p, e / u - .011, .216, .131, J(10457212, .883 + .242 * l()), 0, K(.008 * l(), 0, .027 * (l() - .49))), l() < .413 && r.box(M(p, .037, .119), .035, .039, .096, 9141096)
        }
        a.box(g(t + x * e * .5, v1 + .103, c), .115, .218, n - .106, 10391160)
    }
    for (let x = 0; x < s; x++) {
        const u = t + (e - .091) * (l() - .5),
            b = c + (n - .131) * (l() - .5);
        if (bt(o, u, b, .106 + .445 * l() ** 2, 11, f), x % 3 === 0) {
            const d = g(u, f - .009, b),
                p = p1(O * l(), .36, .51 + l());
            Jo(o.material("ivy"), l() < .339 ? 3 : 4, d, p, K0, .148, .156, l, L(l, en), 2)
        }
        x % 6 === 0 && v3(o, u, b, .41 + .331 * l(), .51 + .313 * l(), f + .003 + l() * .007)
    }
}

function Ps(o) {
    const t = o.material("shell"),
        c = o.material("moss"),
        e = o.r;
    for (let i = 0; i < 12; i++) {
        const a = -.476 - i * .663;
        for (let r = -16; r < 10; r++) {
            const l = (r + .5) * .678 - .053;
            if (r < 0 && r > -8 && i > 1 && i < 5 || r >= 0 && r < 6 && i >= 4 && i < 9 || r <= -8 && r >= -14 && i >= 2 && i < 8) {
                const f = J(L(e, [12102033, 10851448, 12692626, 11574920]), .72),
                    x = .031 * (e() - .5);
                t.box(g(l, v1 + .003, a), .665, .041, .65, f, 0, K(.023 * (e() - .5), x, .029 * (e() - .5)))
            } else {
                const f = v1 + .006 + e() * .009;
                c.quad(g(l - .34, f, a + .333), g(l + .34, f, a + .333), g(l + .34, f, a - .333), g(l - .34, f, a - .333), J(L(e, [11705203, 11252599, 8815470, 8815984]), .734 + .334 * e()))
            }
        }
    }
    for (const [i, a, r, l, f] of [
            [-8.411, -4.32, 2.77, 3.717, 61],
            [-3.63, -3.598, 2.186, 1.687, 51],
            [-1.78, -1.993, 1.42, .97, 26],
            [1.028, -1.96, 1.06, 1.32, 26],
            [1.357, -4.442, 1.779, 1.613, 61],
            [4.918, -4.269, 2.137, 1.779, 51],
            [5.733, -2.015, 1.25, 1.261, 36]
        ]) Ss(o, i, a, r, l, f);
    for (let i = 0; i < 158; i++) {
        const a = -9.871 + e() * 15.9,
            r = -1.52 - e() * 5.32;
        v3(o, a, r, .49 + e() * 1.04, .747 + e() * .98, v1 + .035 + .012 * e()), i % 2 === 0 && bt(o, a, r, .109 + .162 * e(), 11, v1 + .016)
    }
    for (let i = 0; i < 189; i++) {
        const a = -9.896 + e() * 15.94,
            r = -7.287 - .86 * e();
        if (bt(o, a, r, .261 + .401 * e(), 9, v1 + .016), e() < .193) {
            const l = o.material("ivy"),
                f = g(a, v1 + .016, r),
                x = p1(e() * O, .463, 1.232);
            Jo(l, 0, f, x, K0, .722 + e() * .326, .481, e, L(e, en), 2)
        }
    }
    const n = o.material("wire"),
        s = n1([g(6.323, -.126, -5.918), g(4.427, -.172, -6.212), g(3.233, -.151, -3.214), g(3.767, -.149, -2.164), g(4.254, -.156, -2.934), g(2.712, -.151, -2.814), g(2.718, -.157, -4.781), g(1.256, -.158, -6.843), g(-1.961, -.141, -5.793)], 128);
    n.tube(s, .0167, 6848602, 6)
}

function J3(o, t, c, e, n, s, i = !1) {
    const a = new q1(o, t, "Banc du jardin", s, c, e, n),
        r = a.r,
        l = a.material("boards"),
        f = a.material("oxides"),
        x = a.material("rivets"),
        u = L(r, js),
        b = v1 + .013;
    for (const p of f0) {
        const m = .704 * p,
            h = g(m, b, .204),
            k = g(m, b, -.177),
            y = M(k, 0, .432, -.006),
            v = M(y, 0, .444, -.092),
            z = I0([h, M(h, 0, .328, -.032), M(h, 0, .416, -.086), y, M(v, 0, -.224), v], .055);
        f.tube(z, .0327, u, 8, {
            ellipse: 1.291,
            caps: !0
        }), f.tube(I0([k, M(k, 0, .211, .024), M(k, 0, .383, .092), y], .058), .029, u, 8);
        const j = n1([M(h, 0, .326, -.039), M(h, 0, .473, -.093), M(h, 0, .597, -.022), M(h, 0, .646, -.036), M(h, 0, .657, -.129), M(y, 0, .196, .041), M(y, 0, .219, -.046)], 23);
        f.tube(j, .0238, u, 7);
        const $ = R1(22, S => {
            const T = 4.722 - S * 5.881,
                Y = .126 - .103 * S;
            return M(y, 0, -.155 + -Y * tn(T), .149 + Y * nn(T))
        });
        f.tube($, .0164, u, 7);
        for (const S of [h, k]) {
            f.box(S, .087, .033, .145, u, .007);
            for (const T of f0) {
                const Y = M(S, 0, .014, T * .047);
                x.rod(Y, M(Y, 0, .019), .0118, 9463875, 7, !0)
            }
        }
    }
    f.rod(g(-.727, b + .347, -.163), g(.727, b + .347, -.163), .026, u, 7);
    const d = (p, m, h, k, y) => {
        l.box(p, m, h, k, L(r, $s), .003, K(0, y));
        for (const v of f0) {
            if (Math.abs(p.x + v * .711) > m / 2) continue;
            const z = g(-v * .702, p.y + (y ? .004 : h * .5), p.z + (y ? k * .5 : 0));
            x.rod(z, M(z, 0, y ? 0 : .007, y ? .007 : 0), .009, As, 7, !0)
        }
    };
    for (let p = 0; p < 5; p++) {
        const m = b + .442 + r() * .008,
            h = .246 - p * .087;
        i && p === 1 ? (d(g(-.677, m, h), .482, .032, .076, .157), d(g(.678, m, h), .492, .032, .076, -.084), l.box(g(.097, v1 + .062, .243), .621, .033, .079, 9864029, .003, K(.512))) : d(g(0, m, h), 1.874, .026, .076, 0)
    }
    for (let p = 0; p < 3; p++) p === 1 && i || d(g(0, b + .568 + p * .118, -.173 - p * .031), 1.874, .102, .027, -.224);
    v3(a, .141, .07, .45, .342, b + .472);
    for (let p = 0; p < 11; p++) bt(a, (r() - .5) * 1.194, -.294 + r() * .196, .197 + r() * .355, 10, b);
    a.complete()
}

function Ts(o, t) {
    const c = new q1(o, t, "La bicyclette", 68197, -5.622, -3.386, .087),
        e = c.material("oxides"),
        n = c.material("fittings"),
        s = c.material("wire"),
        i = 9914166,
        a = 10065804,
        r = 2696737,
        l = .337 + v1 + .033,
        f = .326,
        x = 1.054,
        u = g(-x / 2, l, 0),
        b = g(x / 2, l, 0),
        d = (P, X, B, V = 0) => M(P, nn(X * O) * B, tn(X * O) * B, V);
    for (const P of f0) {
        const X = P === 1 ? b : u,
            B = (D, _ = 45) => R1(_, R => d(X, R, D));
        s.tube(B(f), .0177, r, 8), n.tube(B(.307), .0127, a, 7);
        for (let D = 0; D < 32; D++) {
            const _ = D / 32,
                R = d(X, _, .303);
            n.rod(R, d(X, _ + (D % 2 ? .083 : -.083), .025, D % 2 ? .022 : -.022), .00158, a, 3)
        }
        n.rod(M(X, 0, 0, -.063), M(X, 0, 0, .063), .0232, a, 9, !0);
        for (const D of f0) {
            const _ = M(X, 0, 0, .061 * D);
            n.rod(_, M(_, 0, 0, .023 * D), .012, 8875852, 6, !0), n.rod(_, d(X, P === 1 ? .433 : .472, .368, .021 * D), .004, a, 5)
        }
        const V = R1(24, D => d(X, D * (P === 1 ? .396 : .419) + .098, .361));
        e.tube(V, .0196, 12037769, 7, {
            ellipse: .273
        })
    }
    const p = g(-.093, l - .073),
        m = g(-.242, l + .481),
        h = g(.345, l + .517),
        k = M(h, .043, -.146),
        y = (P, X, B = .017, V = i) => e.rod(P, X, B, V, 8);
    for (const P of f0) {
        const X = M(u, 0, 0, P * .044);
        y(X, p, .0123), y(X, m, .0143), e.tube(n1([M(b, 0, 0, P * .05), M(b, -.101, .132, P * .057), M(k, .042, -.067, P * .049), k], 8), [.0125, .018], i, 7)
    }
    y(p, m, .022), y(k, h, .024), y(k, p, .0208), e.tube(n1([h, M(p, .221, .284), m0(p, m, .277)], 9), .016, i, 8);
    const v = M(m, -.037, .137);
    n.rod(m, v, .0163, a, 9), s.ball(M(v, .014, .026), .137, .041, .075, 5652017, 16, 7);
    for (const P of f0) {
        const X = M(v, -.041, -.027, P * .041);
        n.rod(X, M(X, .067, .041), .0048, a, 4)
    }
    const z = M(h, -.034, .122);
    n.rod(h, z, .0143, a, 8);
    const j = M(z, .064, .021);
    n.rod(z, j, .0143, a, 8);
    for (const P of f0) {
        const X = M(j, 0, .007, .159 * P),
            B = M(j, -.149, .054, .293 * P);
        n.tube(I0([j, X, M(X, -.081, .045, .089 * P), B], .062), .0122, a, 8), s.rod(m0(X, B, .575), B, .0198, r, 9, !0), n.rod(M(X, -.016, .031, .042 * P), M(B, .077, -.024), .005, a, 6)
    }
    s.tube(n1([M(j, -.038, .029, .189), M(h, .089, .144, -.132), M(k, .011, .036, -.017), M(p, 0, .013, .024)], 19), .0044, r, 4);
    const $ = M(p, 0, 0, .063),
        S = M(u, 0, 0, .063);
    for (const [P, X] of [
            [$, .091],
            [S, .04]
        ]) {
        n.tube(R1(19, B => d(P, B, X)), .0062, 10916207, 6);
        for (let B = 0; B < 4; B++) n.rod(P, d(P, .25 * B, X), .009, a, 5)
    }
    for (const P of f0) {
        s.rod(M($, 0, P * .091), M(S, 0, P * .04), .0062, r, 4);
        const X = M(p, .12 * P, .126 * P, .091 * P);
        n.rod(M(p, 0, 0, .084 * P), X, .0112, a, 7), s.box(M(X, 0, 0, .053 * P), .069, .029, .121, r, .005)
    }
    n.rod(M(p, 0, 0, -.03), g(-.212, v1 + .022, -.148), .0114, 7236707, 7);
    const T = M(b, -.026, .394);
    n.ball(T, .074, .05, .05, a, 13, 7), c.material("lip").rod(M(T, .065), M(T, .071), .0365, 12630672, 11, !0);
    const Y = M(u, -.348, .092);
    e.box(Y, .043, .075, .088, 13054754, .009);
    const A = M(u, -.022, .412);
    for (const P of f0) {
        const X = M(A, -.161, 0, P * .087);
        n.rod(X, M(X, .358), .008, a, 5), n.rod(X, M(u, 0, 0, P * .049), .007, a, 5), n.rod(M(X, .34), m, .0069, a, 5)
    }
    for (let P = 0; P < 6; P++) n.rod(M(A, -.16 + P * .071, 0, .082), M(A, -.16 + P * .071, 0, -.082), .0061, a, 5);
    c.complete()
}

function Ys(o, t) {
    const c = new q1(o, t, "La cour du personnel", 3869, 0, F0, Math.PI);
    Ps(c), J3(c.parent, t, -.206, -3.241, -.102, 7836), J3(c.parent, t, 4.372, -3.179, .191, 9816, !0), Ts(c.parent, t), c.complete()
}
const {
    floor: w3
} = Math, M3 = [14141611, 12038305, 14600363, 11974829, 11443847], Xs = [5196612, 4933698, 5853768, 6116680, 6051664], sn = [6975852, 5594462, 4477522, 5333091, 5330009], Bs = [8408383, 10179636, 10642247, 7226679];

function dt(o, t, c, e, n, s = !1) {
    const i = o % 2 * .5,
        a = 1 - .5 * (o >> 1),
        r = i + (t + 1.24) / 3072,
        l = i + (e - 1.24) / 3072;
    return [s ? l : r, a - (n - 1.24) / 2048, s ? r : l, a - (c + 1.24) / 2048]
}

function o4(o, t, c, e, n, s, i, a, r, l, f, x) {
    const u = o.r,
        b = ae[t],
        d = t === "combles" ? 1 : 0,
        p = b.ends[c],
        m = b.ends[c + 1],
        [h, k] = b.panes[c],
        [y, v, z, j] = b.floors[e],
        $ = (h - p) / (m - p),
        S = (k - p) / (m - p),
        T = (j - v) / (j - y),
        Y = (j - z) / (j - y),
        A = o.material("rooms"),
        P = o.material("cement"),
        X = o.material("oxides"),
        B = (p0, l0, A0, G0, J0 = 0) => {
            A0 - p0 < .001 || G0 - l0 < .001 || A1(A, n + p0 * a, s + l0 * r, i - J0, (A0 - p0) * a, (G0 - l0) * r, f, dt(d, p + p0 * (m - p), j - G0 * (j - y), p + A0 * (m - p), j - l0 * (j - y)))
        };
    if (!l && x) {
        B(0, 0, 1, 1);
        return
    }
    const V = t === "combles" && e === 0 ? .077 : .132,
        D = n + $ * a,
        _ = n + S * a,
        R = s + Y * r,
        Q = s + T * r,
        o0 = g(D, R, i),
        U = g(_, R, i),
        a0 = g(D, Q, i),
        k0 = g(_, Q, i);
    B(0, 0, $, 1), B(S, 0, 1, 1), B($, 0, S, Y), B($, T, S, 1);
    for (const [p0, l0] of [
            [o0, U],
            [U, k0],
            [k0, a0],
            [a0, o0]
        ]) P.quad(p0, l0, M(l0, 0, 0, -V), M(p0, 0, 0, -V), J(f, .752));
    if (l) {
        const p0 = L(u, V3.x),
            [l0, A0] = L(u, V3.y),
            G0 = L(u, [16767128, 16770748, 12642295, 16181698]);
        A1(o.material("windows"), D, R, i - V, _ - D, Q - R, J(G0, .373 + .523 * u()), dt(2, p0[0], l0, p0[3], A0, u() < .5)), X.box(g((D + _) * .5, (R + Q) * .5, i - .038), .047, Q - R, .069, 9339756), X.box(g((D + _) * .5, Q - (Q - R) * .247, i - .051), _ - D, .042, .06, 8812368)
    } else B($, Y, S, T, V);
    if (!x && (P.box(g((D + _) / 2, R + .018, i - .024), _ - D + .162, .081, .244, 12694681), t === "faubourg" && e === 2)) {
        const p0 = M(o0, -.065, .511, .154),
            l0 = M(U, .065, .511, .154);
        X.rod(p0, l0, .021, 4801079, 5);
        const A0 = 7;
        for (let G0 = 0; G0 <= A0; G0++) {
            const J0 = m0(p0, l0, G0 / A0);
            X.rod(J0, M(J0, 0, -.52), .0133, 4800052, 4)
        }
    }
}

function c3(o, t, c, e, n, s = 1) {
    const i = o.r,
        a = o.material("cement"),
        r = o.material("oxides"),
        l = o.material("redLead"),
        f = (n * .27 + .226) * s,
        x = (.51 + .82 * i()) * s,
        u = L(i, M3),
        b = g(t, c + x * .5 - .338, e);
    a.box(b, f, x + .89, .559 * s, J(u, .71)), r.box(M(b, 0, (x + .867) * .5), f + .18, .125, .669 * s, 8745825);
    for (let d = 0; d < n; d++) {
        const p = M(b, (d - (n - 1) * .5) * .274 * s, (x + .94) * .5),
            m = .285 + .34 * i(),
            h = s * .094;
        l.lathe(p, r0, [
            [0, h * 1.25],
            [m - .1, h],
            [m - .081, h * 1.157],
            [m, h * 1.127],
            [m - .01, h * .886]
        ], L(i, [14916721, 16171677, 13867122]), 7), i() < .149 && r.rod(M(p, 0, m - .032), M(p, 0, m + .27), .059, 9208439, 7, !0)
    }
}

function cn(o, t, c, e) {
    const n = g(t, c, e),
        s = o.material("wire"),
        i = o.r,
        a = p1(.07 + i() * .73),
        r = p1(Math.atan2(a.z, a.x) + a2),
        l = M(n, .041, 1.35 + i() * .89);
    s.rod(n, l, .025, 5524806, 6);
    const f = W(l, a, -.477),
        x = W(l, a, .915);
    s.rod(f, x, .021, 10263433, 5);
    for (let u = 0; u < 7; u++) {
        const b = m0(f, x, u / 6),
            d = .611 - .052 * u;
        s.rod(W(b, r, -d), W(b, r, d), .016, 10263433, 4)
    }
    if (i() < .37) {
        const u = M(l, 0, -.574);
        s.rod(W(u, r, -.63), W(u, r, .63), .025, 10065804, 6)
    }
}

function Ds(o, t, [c, e, n, s, i, a, r, l, f]) {
    const x = new q1(o, t, "Rue des Écoles", c, e, n, s),
        u = -n > 34,
        b = x.r,
        d = i * r,
        p = a * l - .13,
        m = 7.25 + 3 * b(),
        h = x.material("shell"),
        k = x.material("cement"),
        y = x.material("oxides"),
        v = L(b, M3),
        z = L(b, sn),
        j = L(b, Xs);
    h.box(g(0, p * .5 - .146, -m * .5 - .134), d - .101, p + .38, m - .311, J(v, .83));
    for (const T of f0) {
        h.box(g(T * (d * .5 - .071), p * .5 - .109, -m * .5), .179, p + .337, m + .111, v);
        const Y = g(T * (d * .5 - .16), .153, .144);
        y.rod(Y, M(Y, 0, p), .058, j, 7)
    }
    for (let T = 0; T < a; T++) {
        const Y = p - (T + 1) * l,
            A = T > 0 && c % 3 === 0,
            P = w3(4 * b());
        for (let V = 0; V < i; V++) {
            const D = -d * .5 + V * r,
                _ = b() < (T === a - 1 ? .048 : .138),
                R = (P + V) % 5,
                Q = A ? 1 : (T + 1) % 3;
            o4(x, A ? "combles" : "faubourg", R, Q, D, Y, 0, r, l, _, v, u)
        }
        const X = T ? .076 : .19,
            B = T ? .099 : .197;
        k.box(g(0, Y + l - .019, B * .5), d + .067, X, B + .038, J(v, .847)), T === 1 && c % 2 === 0 && y.box(g(0, Y + .024, .082), d + .209, .081, .539, j)
    }
    const $ = p + f;
    if (f) {
        h.box(g(0, p + .493 * f, -m * .5), d - .219, f, m - 1.042, J(z, .944));
        for (const T of f0) {
            const Y = g(-d / 2, p, T > 0 ? .23 : -m),
                A = M(Y, d),
                P = M(A, 0, f, -T * .737),
                X = M(Y, 0, f, -T * .737);
            y.quad(Y, A, P, X, z), y.rod(Y, A, .086, j, 7);
            for (let B = 0; B <= i * 4; B++) {
                const V = B / (i * 4);
                y.rod(m0(Y, A, V), m0(X, P, V), .0226, J(z, 1.294), 4)
            }
        }
        for (let T = 0; T < i; T++) {
            if (b() < .087) continue;
            const Y = r * .711,
                A = -d * .5 + (T + .5) * r,
                P = L(b, [10791078, 13027261, 9213844, 10262672]);
            o4(x, "combles", T % 5, 0, A - Y * .5, p + .03, .259, Y, f * .918, b() < .081, P, u), h.box(g(A, p + .437 * f, -.314), Y - .064, f * .902, .872, P), y.box(g(A, p + .954 * f, -.184), Y + .087, .118, 1.081, j)
        }
    }
    const S = 1.228 + .612 * b();
    for (const T of f0) {
        const Y = f ? .507 : .031,
            A = g(-d * .5 - .097, $, T === 1 ? -Y : -m + Y),
            P = M(A, d + .194),
            X = g(A.x, $ + S, -m * .5),
            B = M(X, d + .194);
        y.quad(A, P, B, X, z), y.rod(A, P, .064, j, 7);
        for (let D = 0; D <= i * 3; D++) {
            const _ = D / (i * 3);
            y.rod(m0(A, P, _), m0(X, B, _), .029, J(z, 1.117), 4)
        }
        T === 1 && y.rod(B, X, .077, j, 6);
        const V = T * d * .5;
        O1(h, g(V, $, -m), g(V, $), g(V, $ + S, -m * .5), v)
    }
    for (const T of f0) T === 1 && b() < .253 || c3(x, T * (d * .5 - .789), $ + S - .137, -m * .5 + .39, 2 + w3(3 * b()));
    b() < .623 && cn(x, (b() - .5) * d * .691, $ + S - .11, -m * .5), !u && b() < .251 && c3(x, (b() - .5) * d * .573, $ + .736, -1.62, 2, .81), x.complete()
}

function Po(o, t, c, e, n, s, i, a, r) {
    const l = new q1(o, t, "Buanderie", i, c, e, n),
        f = l.r,
        x = l.material("shell"),
        u = l.material("oxides"),
        b = s * 4.82,
        d = 7.832,
        p = L(f, sn),
        m = L(f, Bs);
    x.box(g(0, a * .5 - .197, -d * .5 - .067), b, a + .346, d - .145, m);
    for (let k = 0; k <= s; k++) {
        const y = b * (k / s - .5);
        if (x.box(g(y, a * .5, -.036), .318, a + .247, .382, J(m, 1.349)), k === s) continue;
        const v = y + 2.41,
            z = g(y, a, .118),
            j = M(z, 4.82),
            $ = M(z, 3.664, 1.213);
        O1(x, z, j, $, m);
        for (const Y of [z, j]) u.quad(Y, $, M($, 0, 0, -d), M(Y, 0, 0, -d), p), u.beam(Y, $, .103, .123, 6444871);
        const S = L(f, L3.x),
            T = L(f, L3.y);
        A1(l.material("rooms"), y + .226, a - 2.612, .011, 4.37, 2.184, 12240839, dt(3, S[0], T[0], S[5], T[3]));
        for (let Y = 0; Y < 6; Y++) {
            const A = v - 2.0749999999999997 + .83 * Y;
            u.box(g(A, a - 1.536, .047), .048, 2.281, .121, 6581353)
        }
        if (u.box(g(v, a - 1.449, .067), 4.314, .055, .113, 5396563), x.box(g(v, a - 2.604, .035), 4.54, .102, .323, 11641992), k === 1) {
            const Y = Math.floor(2 + f() * 2),
                [A, P] = [S[Y], S[Y + 1]];
            A1(l.material("windows"), v + (Y - 2.5) * .839 - .416, a - 1.821, .035, .832, .676, 15312757, dt(3, A, T[1], P, T[2]))
        }
    }
    u.box(g(0, a - .023, .116), b, .077, .115, 6772035);
    const h = g(-b / 2 + 2.816, 0, -3.78);
    if (r) {
        const k = r;
        x.lathe(h, r0, [
            [a, .69],
            [a + .78, .627],
            [k - 1.18, .44],
            [k - .517, .48],
            [k - .43, .59],
            [k - .284, .597],
            [k - .23, .48],
            [k, .48]
        ], m, 14);
        for (let v = a + .491; v < k - .44; v += 1.075) {
            const z = M(h, 0, v),
                j = .699 - .219 * S0((v - a) / (k - a));
            u.rod(z, M(z, 0, .054), j, 3683633, 11, !0)
        }
        const y = M(h, .019, k);
        u.rod(y, M(y, 0, .263), .035, 8747620, 7), l.material("beacon").ball(M(y, 0, .288), .059, .063, .059, 16725025, 7, 5)
    } else c3(l, -b * .212, a + 1.199, -2.14, 3, .94), cn(l, b * .245, a + .834, -4.342);
    l.complete()
}

function Ls(o, t) {
    const c = o.r,
        e = o.material("shell"),
        n = o.material("oxides"),
        s = o.material("wire"),
        i = t ? 2.12 : 2.31,
        a = t ? -10.947 : -8.471,
        r = o.material("cement");
    ((x, u, b, d) => r.quad(g(x, -.205, b), g(u, -.205, b), g(u, -.205, d), g(x, -.205, d), 7170390))(-62, 62, -.09, -74), t || r.box(g(8.35, -.118, -2.444), 2.789, .219, 4.889, 9008993);
    for (const x of f0) {
        const u = (t || x < 0 ? 15.491 : 12.642) * x;
        e.box(g(u, .981, a * .5), .39, 2.4, -a + .119, 9008993), n.box(g(u, 2.218, a * .5), .482, .069, -a + .245, 6904387), e.box(g(15.712 * x, 1.016, -.311), 9.78, 2.478, .56, 7694938), e.box(g(38.33 * x, 3.98, a * .5 - 23.9), 8.12, 8.639, 51.84, 6049860)
    }
    for (let x = -5; x < 5; x++) {
        const u = 3.246 * x;
        if (e.box(g(u + 1.623, i * .49 - .13, a), 3.238, i + .273, .305, L(c, [9732711, 10918527, 9537658])), e.box(g(u, i * .516 - .073, a), .369, i * 1.061 + .33, .471, 10587755), r.box(g(u, i + .23, a), .432, .141, .526, L(c, M3)), r.box(g(u + 1.623, i + .028, a), 3.268, .091, .368, 11378565), !(x === 2 && !t)) {
            for (let b = 1; b <= 15; b++) {
                const d = g(u + b * 3.246 / 16, i, a);
                n.rod(d, M(d, 0, .427 + c() * .064), .021, 5457466, 5)
            }
            n.rod(g(u, i + .358, a), g(u + 3.246, i + .358, a), .028, 6838084, 6)
        }
    }
    const f = [];
    for (const [x, u, b, d] of t ? [
            [-16.743, -14.296, 7.27, .086],
            [-5.958, -12.152, 5.925, -.108],
            [14.07, -13.484, 6.42, .155]
        ] : [
            [-17.178, -11.914, 6.124, -.026],
            [.146, -12.853, 5.814, .081],
            [15.138, -10.141, 5.245, -.077]
        ]) {
        const p = g(x, b, u),
            m = g(x + d * .864, -.114, u + .182);
        o.material("boards").tube([m, m0(m, p, .41), p], [.139, .125, .076], 7493443, 9);
        const h = M(p, 0, -.469);
        n.box(h, 1.674, .107, .116, 7494215);
        for (const k of f0) n.beam(M(p, 0, -1.218), M(h, .702 * k), .066, .066, 8674627);
        for (const k of [-1, 0, 1]) {
            const y = M(h, k * .729, 0, .033);
            o.material("flake").lathe(y, r0, [
                [0, .047],
                [.113, .047],
                [.131, .079],
                [.163, .066],
                [.193, .053],
                [.229, .063],
                [.281, .049]
            ], 14143923, 7);
            const v = M(y, 0, .228);
            f[k + 1] && ys(s, f[k + 1], v, .851 + .094 * k, .0131, 3420459, .074, 15), f[k + 1] = v
        }
    }
}
const Vs = [
        [312, -31.4, -24.39, .403, 5, 4, 2.42, 3.21, 2.316],
        [313, -22.1, -28.76, .165, 4, 3, 2.51, 2.95, 2.115],
        [314, -10.6, -30.13, .098, 5, 2, 2.27, 3.027, 2.157],
        [315, 1.122, -27.52, -.092, 5, 2, 2.24, 2.94, 1.953],
        [316, 12.73, -34.2, -.134, 5, 2, 2.26, 2.92, 1.937],
        [317, 24.894, -31.851, -.271, 5, 2, 2.31, 3.115, 2.31],
        [318, 31.726, -22.61, -.459, 4, 3, 2.51, 3.12, 2.077],
        [319, -18.29, -53.81, .171, 6, 4, 2.471, 2.756, 1.982],
        [320, -2.732, -52.41, .039, 6, 3, 2.314, 3.011, 2.183],
        [321, 17.12, -54.78, -.235, 7, 3, 2.27, 2.84, 1.971],
        [322, 36.2, -53.761, -.192, 7, 4, 2.32, 2.89, 2.34]
    ],
    Cs = [
        [364, -24.4, -21.76, .179, 5, 3, 2.32, 3.171, 2.062],
        [365, -11.8, -23.89, .093, 5, 2, 2.47, 3.059, 2.048],
        [366, -.17, -22.732, -.111, 4, 2, 2.531, 3.068, 2.31],
        [367, 11.787, -22.412, -.035, 5, 2, 2.487, 3.15, 2.167],
        [368, 24.226, -20.3, -.438, 5, 3, 2.28, 3.142, 1.973],
        [369, -29.638, -46.71, .19, 7, 4, 2.426, 2.953, 2.231],
        [370, -12.834, -47.289, .036, 6, 4, 2.56, 2.917, 2.083],
        [371, 4.857, -48.571, .091, 6, 4, 2.342, 3.07, 2.124],
        [372, 22.361, -48.68, -.199, 6, 4, 2.491, 2.884, 1.789]
    ];

function Qs(o, t, c) {
    const e = new q1(o, t, c ? "Le faubourg" : "Les bains municipaux", c ? 36181 : 67113, 0, c ? -F0 : F0, c ? 0 : Math.PI);
    Ls(e, c);
    for (const n of c ? Vs : Cs) Ds(e.parent, t, n);
    c ? (Po(e.parent, t, -15.483, -14.249, .097, 3, 41297, 5.731, 9.478), Po(e.parent, t, 18.918, -16.704, -.247, 4, 41298, 5.377, 0), Po(e.parent, t, 5.188, -14.91, -.049, 2, 41299, 4.264, 0)) : (Po(e.parent, t, -13.47, -11.622, .155, 3, 41426, 5.138, 0), Po(e.parent, t, 14.874, -12.467, -.129, 3, 41427, 4.241, 7.544)), e.complete()
}
const {
    min: t4,
    max: To,
    sin: C1,
    cos: q3
} = Math, Is = [15843939, 16177532, 15643999, 14979923, 16767892], n4 = [12638883, 15003311, 15003584, 15193751], _s = [13162652, 15329697, 12637355, 15327909, 15990750], Gs = [13625568, 11459515, 13624288, 15267286, 12962748], an = [11368009, 13077328, 9985594, 13732933], Fs = [10129280, 9665896, 10262667, 9534825, 12037786], J2 = [8677191, 9727312, 5196338, 6575155], At = [14611119, 14804133, 13362598, 15002297, 13622187, 16182712], Zs = {
    plane: {
        radius: .0266,
        ids: [0, 0, 0, 1, 1, 3],
        tint: _s,
        age: .14
    },
    oak: {
        radius: .0314,
        ids: [5, 5, 5, 3],
        tint: n4,
        age: .06
    },
    poplar: {
        radius: .0157,
        ids: [4, 4, 4, 1, 4],
        tint: Gs,
        age: .033
    },
    maple: {
        radius: .0197,
        ids: [2, 3, 3, 1, 0, 3],
        tint: n4,
        age: .282
    }
}, C2 = 2.39996323, z1 = (o, t, c, e) => o.clone().add(p1(t, c, e));

function tt(o, t, c, e, n, s, i, a, r, l, f) {
    const x = c.distanceTo(e),
        u = p1(n + a2),
        b = O * t(),
        d = R1(a, m => {
            const h = C1(Math.PI * m) * x,
                k = m0(c, e, m);
            return k.y += f * h * (.687 + .211 * C1(8 * m + b)), k.addScaledVector(u, (.051 * C1(7 * m + b) + .023 * C1(13 * m + b)) * h).addScaledVector(p1(n), (.061 + .024 * q3(11 * m + b)) * h)
        }),
        p = d.map((m, h) => i + (s - i) * (1 - h / a) ** 1.353 * (h ? .911 + .178 * t() : 1.24));
    return o.tube(d, p, l, r, {
        ellipse: .94,
        shade: (m, h) => .796 + .107 * m + .084 * C1(3 * h + b + m * 8)
    }), d
}

function Ns(o, [t, c, e, n, s, i, a]) {
    const r = o.kit.rng(t),
        l = o.kit.rng(t + 7167),
        f = o.material("bark"),
        x = o.material("leaves"),
        {
            radius: u,
            ids: b,
            tint: d,
            age: p
        } = Zs[i],
        m = a === 2,
        h = a === 0,
        k = i === "poplar",
        y = f.count,
        v = x.count,
        z = t === 4719 || t === 5017,
        j = g(c, -.248, e),
        $ = n * u,
        S = L(r, Fs),
        T = O * r(),
        Y = z1(j, T, .089 * s, n * (k ? .156 : .238 + .073 * r())),
        A = tt(f, r, j, Y, T, $ * 1.173, $ * .818, 7, m ? 13 : 8, S, .014),
        P = z1(Y, T + .71, s * (k ? .096 : .221), n * .877 - Y.y),
        X = tt(f, r, Y, P, T, .772 * $, .0123, 11, m ? 9 : 6, S, -.07);
    if (!h)
        for (let Q = 0; Q < 7; Q++) {
            const o0 = T + Q * C2 + .317 * (r() - .47),
                U = z1(j, o0, $ * (1.9 + r()), .177),
                a0 = z1(j, o0, $ * (.829 + .327 * r()), $ * 1.74);
            f.tube([A[2], a0, U, z1(U, o0 + .21, $ * 2, -.186)], [$ * .461, $ * .429, $ * .232, .014], S, 6)
        }
    const B = L(r, d),
        V = h ? 7 : m ? 13 : 10;

    function D(Q, o0, U, a0, k0, p0) {
        const l0 = l,
            A0 = p1(o0, Math.sqrt(To(.01, 1 - a0 * a0)), a0);
        if (z && Q.y > .479 * n) {
            const i2 = S0((Q.y / n - .469) * 2.344) * (t === 5017 ? .827 : 1);
            if (l0() < .461 * i2 + .089) return;
            U *= 1 - .194 * i2
        }
        const G0 = L(l0, b),
            J0 = U * (.807 + .377 * l0()),
            h1 = A0.clone().multiplyScalar(J0),
            S1 = J0 * (G0 === 4 ? .535 : G0 === 5 ? .847 : .768) * (.872 + .279 * l0()) * (l0() < .5 ? 1 : -1),
            P1 = g((Q.x - c) / s, (Q.y / n - .456) * 1.5, (Q.z - e) / s).addScaledVector(A0, .432),
            r2 = S0(.65 * Q.y / n + .664 * P1.length() - .278),
            Tt = l0() < p ? L(l0, Is) : l0() < .55 ? B : L(l0, d),
            Yt = J(Tt, (.48 + r2 * .592) * (.794 + .328 * l0())),
            jo = p0 === 0 ? (l0() - .46) * 1.418 : o0 + a2 + 2.704 * (l0() - .5);
        C4(x, Q, h1, G0, jo, S1, Yt, k0, .077 + .104 * l0(), P1.normalize())
    }
    for (let Q = 0; Q < V; Q++) {
        const o0 = Q / (V - 1),
            U = Q === V - 1,
            a0 = T + Q * C2 + .618 * (r() - .53),
            k0 = k || Q > 4 ? X[Math.round((k ? .926 : .682) * 11 * o0)] : A[6 + Q % 2],
            p0 = s * (k ? .563 : .749) * (.732 + .462 * r()),
            l0 = p0 * (1 - .531 * o0 ** 2),
            A0 = n * (.432 + .418 * o0 + .122 * r()),
            G0 = z1(k0, a0, l0, A0 - k0.y),
            J0 = U ? X : tt(f, r, k0, G0, a0, $ * (.419 - .264 * o0), .009, h ? 4 : m ? 8 : 6, h ? 4 : 6, S, -.121 - .059 * r()),
            h1 = h ? 3 : m ? 7 : 5,
            S1 = t4(1.953, n * (k ? .144 : .181)) * (.824 + .311 * r());
        for (let P1 = 0; P1 < h1; P1++) {
            const r2 = P1 === h1 - 1,
                Tt = P1 % 2 ? -1 : 1,
                Yt = r2 ? J0.length - 1 : Math.round((J0.length - 1) * (.18 + .71 * (P1 + .28 + r() * .61) / h1)),
                jo = J0[Yt],
                i2 = U ? a0 + P1 * C2 : a0 + (r2 ? .24 * r() : Tt * (.66 + .746 * r())),
                Xn = p0 * (r2 ? .291 : .613) * (.682 + .365 * r()),
                Bn = n * (k ? .131 : .092) * (P1 === 0 ? -.183 : .416 + .548 * r()),
                Xt = z1(jo, i2, Xn, Bn),
                Y3 = tt(f, r, jo, Xt, i2, .017 + .024 * r(), .0047, h ? 2 : m ? 4 : 3, h ? 3 : 4, S, -.191),
                X3 = h ? 3 : m ? 7 : 5,
                Dn = O * r();
            for (let w0 = 0; w0 < X3; w0++) {
                const y2 = S0((w0 + .6 * r()) / (X3 - 1)),
                    D2 = i2 + (w0 === 0 ? 0 : Dn + C2 * w0 + .453 * r()),
                    ot = Y3[Math.floor(y2 * (Y3.length - 1))],
                    Ln = k ? .584 + .41 * r() : w0 === 1 ? -.561 + .28 * r() : w0 === 0 ? .81 : .116 + .842 * r(),
                    L2 = S1 * (w0 === 0 ? 1.324 : .539 + .422 * r()) * (r2 ? .943 : 1) * (z ? .752 : 1);
                if (m && w0 % 3 === 2) {
                    const B3 = z1(ot, D2, L2 * .277, L2 * .146),
                        D3 = z1(ot, D2 + .119, L2 * .46, L2 * .335);
                    f.tube([ot, B3, D3], [.016, .009, .0039], S, 3), D(D3, D2 - .933, L2 * .66, .432 + .433 * r(), 2, 0), D(B3, D2 + .28, L2 * .54, .532 * r(), 1, 1)
                }
                D(ot, D2, L2, Ln, w0 === 0 ? h ? 1 : m ? 3 : 2 : h ? 0 : m ? 2 : 1, w0 % 3)
            }
            if (r2 || P1 === 1) {
                const w0 = h ? 2 : m ? 6 : 5;
                for (let y2 = 0; y2 < w0; y2++) {
                    const D2 = a0 + y2 * C2 + .441 * r();
                    D(jo, D2, S1 * ((z ? .714 : 1.13) + .246 * r()), k ? .923 : .295 + .644 * r(), h ? 0 : 1, y2 % 2)
                }
            }
            if (!h && r() < .36) {
                const w0 = z1(Xt, i2 + .524, S1 * .513, .283 * S1),
                    y2 = z1(w0, i2 - .212, S1 * .281, .332 * S1);
                f.tube([Xt, w0, y2], [.009, .0068, .002], L(r, J2), 3), f.tube([w0, z1(w0, i2 + 1.251, .158, .165)], [.005, .002], L(r, J2), 3)
            }
        }
    }
    let _ = 0;
    for (const [Q, o0] of [
            [f, y],
            [x, v]
        ]) {
        const U = Q.pos;
        for (let a0 = o0 * 3; a0 < U.length; a0 += 3) {
            const k0 = Math.hypot(U[a0] - c, U[a0 + 2] - e) / s,
                p0 = To(0, U[a0 + 1] / n - .689);
            U[a0 + 1] -= n * p0 * (.489 * p0 + .129 * t4(1.9, k0 * k0)), _ = To(_, U[a0 + 1])
        }
    }
    const R = (Q, o0, U) => Q < o0 - U ? Q : o0 - U * Math.exp(-(Q - o0 + U) / U);
    for (const [Q, o0] of [
            [f, y],
            [x, v]
        ]) {
        const U = Q.pos;
        for (let a0 = o0 * 3; a0 < U.length; a0 += 3) {
            const k0 = S0((U[a0 + 1] - j.y) / (_ - j.y));
            U[a0 + 1] = j.y + k0 * (n - j.y);
            const p0 = Math.hypot(U[a0] - c, U[a0 + 2] - e) / s,
                l0 = 1 - .295 * To(0, p0 - .861) / (1 + .917 * To(0, p0 - .861)),
                A0 = k ? 1 - .575 * S0((k0 - .743) * 3.94) : 1 - (z ? .531 : .235) * S0((k0 - .724) * 3.8);
            U[a0] = c + (U[a0] - c) * l0 * A0 + (z ? (t === 4719 ? 1.06 : -.865) * k0 * k0 * k0 : 0), U[a0 + 2] = R(e + (U[a0 + 2] - e) * l0 * A0, -.177, .724)
        }
    }
}

function Es(o, t, c, e, n, s = 0) {
    const i = o.r,
        a = o.material("leaves"),
        r = o.material("bark"),
        l = O * i();
    for (let f = 0; f < n; f++) {
        const x = l + f * C2 + .434 * i(),
            u = e * (.485 + .548 * i()),
            b = g(t + .266 * (i() - .5), -.199, c + .326 * (i() - .5)),
            d = z1(b, x, .178 * u, u * .428),
            p = z1(b, x, .293 * u, u * .72);
        p.x += s, r.tube([b, d, p], [u * .012, u * .009, .0054], L(i, J2), 4);
        for (let m = 0; m < 7; m++) {
            const h = x + m * C2,
                k = m === 0 ? p : m0(d, p, i()),
                y = u * (.23 + .259 * i()),
                v = p1(h, y * .713, y * (.215 + i() * .66));
            C4(a, k, v, L(i, [0, 1, 1, 2, 3]), h + a2, (i() < .5 ? -1 : 1) * .719 * y, L(i, At), 2, .116)
        }
    }
}
const Rs = [
        [4717, -10.26, -3.734, 6.59, 2.617, "oak", 1],
        [4718, -5.431, -6.329, 4.76, 2.171, "maple", 1],
        [4719, -1.876, -4.145, 9.842, 2.433, "plane", 2],
        [4720, 2.827, -6.473, 4.497, 1.795, "maple", 1],
        [4721, 9.772, -3.044, 6.944, 2.372, "plane", 2],
        [4722, 13.691, -7.752, 7.239, 2.922, "oak", 1],
        [4723, 7.672, -8.211, 6.434, 1.637, "poplar", 0],
        [4724, -15.248, -8.656, 8.803, 3.911, "plane", 0],
        [4725, -12.742, -10.683, 6.318, 1.712, "poplar", 0],
        [4726, -.61, -12.489, 6.413, 1.887, "oak", 0]
    ],
    Ws = [
        [5013, -10.348, -3.774, 9.528, 2.481, "plane", 2],
        [5014, -6.392, -7.631, 6.529, 2.556, "oak", 1],
        [5015, -3.652, -3.573, 4.119, 1.754, "maple", 1],
        [5016, -.881, -9.426, 7.895, 2.298, "oak", 1],
        [5017, 1.467, -4.512, 9.283, 2.461, "maple", 2],
        [5018, 4.916, -4.423, 6.126, 1.647, "poplar", 1],
        [5019, -15.338, -11.731, 8.545, 2.981, "oak", 0],
        [5020, -8.709, -13.931, 11.316, 1.987, "poplar", 0],
        [5021, 3.246, -13.838, 6.38, 1.442, "plane", 0],
        [5022, -2.681, -10.284, 8.348, 1.262, "poplar", 0],
        [5023, 12.284, -9.821, 9.173, 2.141, "maple", 0]
    ];

function Hs(o, t, c) {
    const e = new q1(o, t, c ? "L’avenue" : "Le parc", c ? 36123 : 68119, 0, c ? -F0 : F0, c ? 0 : Math.PI);
    for (const s of c ? Rs : Ws) Ns(e, s);
    const n = c ? [
        [-8.932, -1.621, 3.312, 13],
        [-4.214, -2.368, 2.84, 8],
        [.258, -2.01, 2.92, 12],
        [5.159, -1.87, 2.632, 11],
        [8.321, -2.619, 3.39, 12]
    ] : [
        [-9.622, -2.163, 3.15, 11],
        [-7.577, -1.811, 1.787, 9],
        [-2.102, -2.177, 1.492, 12],
        [1.254, -1.969, 1.284, 12],
        [3.32, -1.826, 2.07, 8],
        [5.724, -2.229, 2.141, 10]
    ];
    for (const s of n) Es(e, ...s);
    e.complete()
}

function Gt(o, t, c, e, n, s, i = 2) {
    const a = o.material("ivy"),
        r = o.material("bark");
    for (let l = 0; l < i; l++) {
        const f = l % 2 === 0 ? -1 : 1,
            x = e * (.72 + .35 * c()),
            u = (c() - .53) * 1.063,
            b = M(t, f * x * (.232 + c() * .292), .009 + c() * .018, .022 + .034 * c());
        n && r.rod(t, b, .00187, s ? 9331769 : 8684362, 3);
        const d = g(f * (.29 + c() * .744), -.389 - .717 * c(), .022 + c() * .411),
            p = g(q3(u), .326 * (c() - .5), C1(u));
        Jo(a, s ? 5 : c() < .64 ? 3 : 4, b, d, p, x, x * (.823 + c() * .372), c, L(c, s ? an : At), n ? 2 : 1)
    }
}

function pt(o, t, c, e, n, s, i = 0) {
    const a = i ? o.kit.rng(i) : o.r,
        r = o.material("ivy"),
        l = o.material("bark"),
        f = Math.max(5, Math.round((n ? 7.34 : 4.71) * c)),
        x = O * a(),
        u = n ? .094 : .173,
        b = R1(f, d => M(t, d * e + u * d * (.672 * C1(7 * d + x) + .414 * C1(14 * d + x)), -c * d, .052 * d + .034 * d * C1(9 * d + x)));
    l.tube(b, [.005 + a() * .008, .0029], L(a, J2), n ? 5 : 3);
    for (let d = 0; d < f; d++) {
        const p = d / f,
            m = (n ? .41 : .52) * (.661 + .613 * a()) * (1 - .463 * p),
            h = m0(b[d], b[d + 1], .083 + .273 * a()),
            k = s || a() < .095;
        if (a() > (s ? .71 : p > .784 ? .529 : .117)) {
            const v = M(b[d + 1].clone().sub(b[d]), (a() - .5) * .291, -.117, .076),
                z = g(1, (a() - .47) * .34, .631 * (a() - .5)),
                j = k ? 2 : a() < .251 + .521 * p ? 1 : 0;
            Jo(r, j, h, v, z, m, m * (.711 + a() * .378), a, L(a, k ? an : At), 2)
        }
        const y = .117 * (1 - .427 * p) * (.797 + .461 * a());
        if (a() < (n ? .896 : .541) && Gt(o, h, a, y, n, k, a() < .623 ? 2 : 1), d > 2 && d < f - 2 && a() < .206) {
            const v = a() < .5 ? 1 : -1,
                z = M(h, v * (.056 + .212 * a()), -.124 - .213 * a(), .079),
                j = m0(h, z, .5);
            j.y += .076, l.tube([h, j, z], [.004, .003, .0019], L(a, J2), 3), Gt(o, z, a, y * .841, n, k, 2), s || Gt(o, j, a, y * .774, n, !1, 2)
        }
    }
}

function a3(o, t, c, e, n, s = !1, i = 0) {
    const a = o.r,
        r = o.material("bark"),
        l = R1(n, f => M(t, (f - .5) * c, .039 * C1(f * 7) + .018 * C1(f * 17), .066 * a()));
    r.tube(l, [.024, .008], L(a, J2), s ? 5 : 4);
    for (let f = 0; f < n; f++) {
        const x = l[f],
            u = l[f + 1],
            b = m0(x, u, a()),
            d = f / n,
            p = .71 + .39 * q3((d - .531) * 3.17),
            m = (f === Math.floor(n / 2) ? .987 : .21 + .687 * a()) * p * e;
        pt(o, b, m, .256 * (a() - .5) + i * (.258 + .716 * a()), s, a() < .134), f % 3 === 0 && pt(o, b, m * .641, .587 * (a() - .5), !1, !0);
        const h = o.material("ivy");
        for (let k = 0; k < 2; k++) {
            const y = m0(x, u, k * .5 + .317 * a()),
                v = (s ? .327 : .41) * (.817 + .42 * a()),
                z = g((a() - .474) * 1.028, .418 + a() * .368, .347 * a() + .144);
            Jo(h, a() < .31 ? 1 : 0, y, z, K0, v, v * (.677 + .326 * a()), a, L(a, At), 2)
        }
    }
}

function Os(o, t) {
    const c = o.r;
    for (const [e, n, s, i] of t ? [
            [-9.329, 1.688, 1.67, 7],
            [-7.822, 1.644, 2.597, 8],
            [-4.86, 1.308, .819, 6],
            [.19, 1.423, .69, 4],
            [8.213, .975, 2.71, 7],
            [9.462, 1.823, 1.74, 9]
        ] : [
            [-9.487, 1.736, 1.89, 9],
            [-6.629, 2.154, 2.571, 9],
            [-4.157, 1.293, 1.519, 7],
            [2.523, 1.932, .99, 5],
            [5.438, 1.921, 2.263, 9],
            [9.233, 1.566, 1.897, 8]
        ]) {
        let a = null;
        for (let r = 0; r < i; r++) {
            const l = e + n * ((r + .229 + .49 * c()) / i - .5),
                f = g(l, U4(l, .289), .036 + .113 * c());
            a && o.material("bark").rod(a, f, .017, L(c, J2), 4);
            const x = C1((r + .5) * Math.PI / i);
            pt(o, f, s * (.311 + .694 * c()) * (.415 + x * .688), .527 * (c() - .54), !1, c() < .096), a = f
        }
    }
    for (const [e, n, s, i, a] of t ? [
            [-9.726, 4.11, 1.19, 2.513, 7],
            [-6.361, 2.42, 1.17, .791, 5],
            [.389, 2.433, 1.196, 1.406, 5],
            [6.367, 4.096, 1.393, 2.144, 9],
            [8.761, 2.438, 1.345, .741, 6]
        ] : [
            [-8.644, 4.117, 1.231, 2.81, 10],
            [-5.849, 2.968, 1.579, 1.57, 8],
            [-1.104, 3.019, .972, 1.13, 5],
            [3.644, 3.03, 1.452, 1.847, 7],
            [5.573, 4.08, 1.118, 1.627, 6]
        ]) a3(o, g(e, n, n > 3.1 ? .072 : .146), s, i, a, !0)
}

function Us(o, t) {
    const c = t ? [
        [-15.67, 5.121, 1.251, 2.596, 7],
        [-12.981, 5.023, .661, 2.236, 6],
        [-10.02, 5.01, .946, 1.094, 5],
        [8.463, 5.018, .963, 1.29, 5],
        [12.271, 5.104, 1.199, 1.211, 7],
        [14.745, 5.021, 1.537, 2.896, 9]
    ] : [
        [-15.762, 5.148, 1.057, 1.518, 7],
        [-12.291, 5.068, 1.476, 2.174, 8],
        [-8.199, 5.152, 1.753, 3.147, 9],
        [-4.775, 5.091, .85, 1.327, 5],
        [3.97, 5.034, .93, 2.476, 6],
        [9.278, 5.118, 1.408, 1.678, 7],
        [12.342, 5.032, .916, 2.708, 6],
        [14.87, 5.096, 1.196, 1.626, 7]
    ];
    for (const [e, n, s, i, a] of c) a3(o, g(e, n, .328), s, i, a, !1);
    for (const [e, n, s] of t ? [
            [-13.003, 2.547, 6],
            [13.124, 2.848, 6]
        ] : [
            [-12.338, 2.376, 5],
            [-8.26, 2.831, 7],
            [11.717, 2.75, 6]
        ]) a3(o, g(e, n, .245), .341, n * .706, s, !0, .014)
}

function Ks(o) {
    for (const [t, c, e, n] of [
            [-.737, -12.375, 4, .981],
            [.642, -8.25, 4, 1.693],
            [-.257, -4.125, 7, 1.349],
            [.15, 0, 5, .783],
            [-.553, 8.25, 5, 1.592],
            [.822, 12.375, 5, 1.423]
        ])
        for (let s = 0; s < e; s++) {
            const i = o.r,
                a = K4(t + (s / e - .5) * .096, c, .373 + i() * .049);
            pt(o, a, n * (.624 * i() + .311), .328 * (i() - .5), !1, i() < .327)
        }
}

function e4(o, t = []) {
    for (const c of o.parts.values())
        for (let e = 0; e < c.pos.length; e += 3) {
            const n = c.pos[e],
                s = c.pos[e + 1],
                i = c.pos[e + 2],
                a = S0((2.647 - s) / .562);
            let r = .212;
            for (const f of t) r = Math.max(r, .212 + .111 * S0((.272 - Math.abs(n - f)) / .11));
            const l = r - .081;
            i > l && (c.pos[e + 2] += a * a * (3 - 2 * a) * (r - .081 * Math.exp(-(i - l) / .081) - i))
        }
}

function Js(o, t) {
    for (const e of [1, -1]) {
        const n = new q1(o, t, "Lierre des verrières", 78829 + e, 0, -e * F0, e > 0 ? 0 : Math.PI);
        Os(n, e > 0), e4(n), n.complete();
        const s = new q1(o, t, "Vigne vierge", 21175 + e, -s1 * e, 0, e * a2);
        Us(s, e > 0), e4(s, e > 0 ? [-13.02, 13.07] : [-12.375, -8.25, 11.685, 12.375]), s.complete()
    }
    const c = new q1(o, t, "Aux sablières", 91477);
    Ks(c), c.complete()
}
const ws = [15333111, 12048356, 15132870, 12838626, 16117215, 14804710],
    nt = [7693908, 6776931, 10520690, 6975079],
    s4 = [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
        [0, 0]
    ],
    Q2 = (o, t, c) => o + (t - o) * c;

function o5(o, t, c, e, n) {
    const s = o.material("rivets"),
        i = o.material("oxides"),
        a = M(t, .021, -e, .137),
        r = M(c, -.021, -e, .137),
        l = M(t, .021, 0, .033),
        f = M(c, -.021, 0, .033);
    s.beam(l, f, .028, .026, n), s.beam(a, r, .031, .039, n), s.beam(l, a, .024, .021, n), s.beam(f, r, .024, .021, n), o.material("wired").quad(a, r, f, l, J(n, 1.41), [0, 0, 1, .29]);
    const x = m0(a, r, .5);
    i.rod(M(x, 0, -.071, .016), M(x, 0, .063, .016), .0123, 8937545, 6);
    for (const [u, b] of [
            [t, a],
            [c, r]
        ]) {
        const d = u === t ? .063 : -.063;
        i.rod(M(u, d, -e - .049), M(b, d, 0, -.011), .009, 7627080, 5), i.rod(M(u, d, .016, .018), M(u, d * 2, .016, .018), .019, 8220248, 6)
    }
}

function xo(o, t, c = 0, e = "glass", n = null) {
    const s = o.r;
    if (c >= 1) return;
    const i = o.material(e),
        a = n || L(s, ws),
        r = s() < .5 ? 0 : 1,
        l = (h, k) => t(h, k);
    if (c <= 0) {
        i.quad(l(0, 0), l(1, 0), l(1, 1), l(0, 1), a, [r, 0, 1 - r, 1]);
        return
    }
    const f = .235 + s() * .53,
        x = .21 + s() * .58,
        u = [],
        b = c * .87,
        d = s() * 4,
        p = 3 + Math.floor(s() * 3);
    for (let h = 0; h < 4; h++) {
        const [k, y] = s4[h], [v, z] = s4[h + 1];
        for (let j = 0; j < p; j++) {
            const $ = (j + (j === 0 ? 0 : (s() - .5) * .711)) / p,
                S = Q2(k, v, $),
                T = Q2(y, z, $),
                Y = Math.min(1, b * (.46 + .76 * s() + .34 * Math.sin((h + $ + d) * Math.PI * .5))),
                A = Q2(f, S, Y),
                P = Q2(x, T, Y);
            u.push({
                x: S,
                y: T,
                s: A,
                t: P,
                depth: Y
            })
        }
    }
    const m = o.material("lip");
    for (let h = 0; h < u.length; h++) {
        const k = u[h],
            y = u[(h + 1) % u.length];
        if (k.depth > .989 || y.depth > .989 || s() < c * .13) continue;
        const v = P => Q2(r, 1 - r, P),
            z = l(k.x, k.y),
            j = l(y.x, y.y),
            $ = l(y.s, y.t),
            S = l(k.s, k.t),
            T = i.count,
            Y = J(a, .9 + s() * .115);
        i.vertex(z, v(k.x), k.y, Y), i.vertex(j, v(y.x), y.y, Y), i.vertex($, v(y.s), y.t, Y), i.vertex(S, v(k.s), k.t, Y), i.triangles.push(T, T + 1, T + 2, T, T + 2, T + 3);
        const A = .0024 + s() * .0034;
        if (m.quad(S, $, m0($, j, A), m0(S, z, A), 13362131), s() < .149 && k.depth < .74) {
            const P = m0(z, S, .16 + .53 * s());
            m.quad(P, S, m0(S, $, .0085), m0(P, j, .0019), 14082257)
        }
    }
}

function t5(o, t) {
    const c = o.r,
        e = o.material("oxides"),
        n = o.material("rivets"),
        s = [t ? 2.4 : 3, 4.05, 5.63, 7.069, 8.85, 10.22, Zo],
        i = s1 / 10,
        a = x => U4(x, .053),
        r = x => Math.sqrt(Math.max(0, (t2 - .053) ** 2 - (x - Zo + t2) ** 2)),
        l = -.093;
    for (let x = -10; x <= 10; x++) {
        const u = x * i,
            b = a(u),
            d = x % 4 === 0 || Math.abs(x) === 10,
            p = L(c, W1),
            m = (k, y, v = 0) => {
                const z = d ? .077 : .036,
                    j = d ? .187 : .076,
                    $ = g(u, k, l),
                    S = g(u + v, y, l);
                if (e.beam($, S, z, j, p, 0, Math.PI * .5), n.beam(M($, 0, 0, j * .5), M(S, 0, 0, j * .5), z * 1.41, .016, L(c, nt), 0, Math.PI * .5), !!d) {
                    n.beam(M($, 0, 0, -j * .5), M(S, 0, 0, -j * .5), z * 1.27, .016, p, 0, Math.PI * .5), e.box(M($, 0, .129, .03), z + .066, .258, j + .089, p);
                    for (const T of f0) n.rod(M($, 0, .129 + T * .061, j * .5 + .074), M($, 0, .129 + T * .061, j * .5 + .09), .0182, 7165250, 6, !0)
                }
            };
        if (t && x === 6 ? (m(s[0], 7.123), m(8.82, b, -.064), n.rod(g(u, 7.109, l), g(u - .117, 7.134, l + .063), .012, 10261371, 6)) : m(s[0], b), x !== 10)
            for (let k = 0; k < s.length - 1; k++) {
                const y = s[k],
                    v = s[k + 1],
                    z = Math.max(u, -r(y)),
                    j = Math.min(u + i, r(y));
                if (j - z < .03) continue;
                const $ = k === 0 || k === 2,
                    S = $ ? .054 : .029,
                    T = $ ? .132 : .068,
                    Y = t && k === 4 && x === 4;
                if (Y)
                    for (const R of f0) {
                        const Q = R > 0 ? j : z,
                            o0 = g(Q, y, l),
                            U = g(Q - R * .089, y + R * .077, l + .137);
                        e.beam(o0, U, S, T, L(c, W1)), n.rod(U, M(U, .038, -.092, .039), .009, L(c, nt), 5)
                    } else e.box(g((z + j) / 2, y, l), j - z, S, T, L(c, W1)), n.box(g((z + j) / 2, y - .003, l + T / 2), j - z, .014 + S, .016, L(c, nt));
                $ && k > 0 && (e.box(g((z + j) / 2, y - .02, l - .071), j - z, .08, .019, p), n.box(g(u, y, l + .08), .126, .146, .019, p));
                const A = Y || t && x >= 4 && x <= 6 && k === 3,
                    P = t && x >= 3 && x <= 5 && k === 4,
                    X = A ? 1 : P ? .804 : c() < .23 ? c() < .206 ? 1 : .22 + c() * .732 : 0,
                    B = c() < .86 ? "glass" : "smoked",
                    V = Math.min(a(z), v) - y,
                    D = Math.min(a(j), v) - y,
                    _ = (R, Q) => g(Q2(z, j, R), y + Q * Math.max(.003, Q2(V, D, R)), l + .009);
                if (xo(o, _, X, B), V > .37 && D > .37 && c() < .065 && !A) {
                    const R = _(0, 1),
                        Q = _(1, 1),
                        o0 = .14 + c() * .254;
                    o5(o, R, Q, o0, L(c, nt))
                }
            }
    }
    o.material("cement").box(g(0, s[0] - .064, -.096), 2 * s1, .123, .456, 13025453, .009), n.box(g(0, s[0] + .013, -.092), 2 * s1, .026, .26, 8418666);
    for (const x of f0) A1(e, x * s1 - .07, s[0], l - .17, .14, 5.25 - s[0], 7492930)
}
const u1 = .15,
    n5 = [8957867, 6788753, 7184807, 10858403, 7902610, 10526089],
    rn = [12085823, 8930347, 10247223, 7420198],
    ln = [9994601, 10919305, 9860166, 11241316],
    e5 = ["carbon", "trace", "carbon", "leak", "rust"];

function s5(o, t, c, e, n, s, i, a) {
    const r = o.r,
        l = o.material("shell"),
        f = Math.floor(r() * 4),
        x = .09 + .84 * r(),
        u = .05 + r() * .86,
        b = (S, T) => f === 0 ? [S, T] : f === 1 ? [1 - T, S] : f === 2 ? [1 - S, 1 - T] : [T, 1 - S],
        d = [
            [x, 0],
            [1, 0],
            [1, 1],
            [0, 1],
            [0, u]
        ],
        p = [],
        m = x1(i),
        h = t.count,
        [k, y, v, z] = a;
    for (const [S, T] of d) {
        const [Y, A] = b(S, T), P = g(c + Y * n, e + A * s, 0);
        t.vertex(P, k + Y * (v - k), y + A * (z - y), m), p.push(P)
    }
    t.triangles.push(h, h + 1, h + 2, h, h + 2, h + 3, h, h + 3, h + 4);
    const j = p[4],
        $ = p[0];
    l.quad($, j, M(j, 0, 0, -.021), M($, 0, 0, -.021), L(r, rn))
}

function c5(o, t, c, e, n, s) {
    const i = o.material("shell"),
        a = o.material("cement"),
        r = L(s, rn),
        l = [g(t, c), g(t + e, c), g(t + e, c + n), g(t, c + n)];
    for (let x = 0; x < 4; x++) {
        const u = l[x],
            b = l[(x + 1) % 4],
            d = x === 0 || x === 2 ? K0 : r0,
            p = .003 + s() * .004,
            m = W(u, d, (x < 2 ? 1 : -1) * p),
            h = W(b, d, (x < 2 ? -1 : 1) * p);
        i.quad(m, h, M(h, 0, 0, -.017), M(m, 0, 0, -.017), J(r, .727 + .448 * s()))
    }
    if (Math.min(e, n) < .095 || s() < .32) return;
    const f = 3 + Math.floor(4 * s());
    for (let x = 0; x < f; x++) {
        const u = g(t + e * (x + .381) / f, c + .029 * s(), -.016),
            b = M(u, s() * .019, n * .719 + .019 * s(), 0),
            d = M(u, .004, 0, .002 + s() * .006),
            p = M(b, .004, 0, .004);
        a.quad(u, d, p, b, 10717552), a.quad(d, M(u, .01), M(b, .01), p, 9600097)
    }
}

function V1(o, t, c, e, n, {
    side: s = !1,
    sign: i = !1
} = {}) {
    if (c - t < .001 || n - e < .001) return;
    const a = o.r,
        r = o.material(i ? "etched" : "faience"),
        l = o.material("shell"),
        f = o.kit.rng(781343 + Math.round(419 * t + 191 * c));
    l.box(g((t + c) * .5, (e + n) * .5, -.191), c - t, n - e, .35, 10064769);
    for (let u = Math.floor(e / u1 + 1e-4); u < Math.ceil(n / u1 - 1e-4); u++) {
        const b = u * u1,
            d = Math.max(b, e),
            p = Math.min(b + u1, n) - d;
        for (let m = Math.floor(t / u1 + 1e-4); m < Math.ceil(c / u1 - 1e-4); m++) {
            const h = m * u1,
                k = Math.max(h, t),
                y = Math.min(h + u1, c) - k,
                v = Math.floor(16 * a()),
                z = Math.floor(16 * a()),
                j = [(v + (k - h) / u1) / 16, (z + (d - b) / u1) / 16, (v + (k + y - h) / u1) / 16, (z + (d + p - b) / u1) / 16],
                $ = (1 + Math.sin(.28 * m + .5 * u) * Math.sin(m * .122 - 1.6) + Math.cos(.1 * m - u * .41) * .37) * .5,
                S = 1 - S0(d / 1.26),
                T = n > 4 ? S0((d - 4.1) * 1.062) : 0,
                Y = $ * (S * .51 + T * .454 + .093),
                A = Y ** 3 + S ** 2 * .082 + .023,
                P = a();
            if (P < A * .316) {
                c5(o, k, d, y, p, f);
                continue
            }
            const X = u < 2 || u === 7 || u === 8 || u === 24 || u === 25,
                B = s && u > 8 && u < 24 && Math.abs(Math.abs(m * u1 - Math.round(m * u1 / O0) * O0) - Math.abs(u - 16) * u1 - .291) < .081,
                D = J(L(a, X || B ? w4 : J4), .97 * (1 - Y) * (.905 + a() * .157));
            if (i) {
                const _ = S0((8.143 - Math.abs(k + 2.81)) / 2.479),
                    R = _ * _ * (3 - 2 * _),
                    Q = .791 + .179 * Math.cos(m * .613) + .03 * Math.sin(u * .47);
                D.multiplyScalar(1 - .715 * R - .164 * (1 - R)), D.r *= .897 + .107 * Q, D.g *= .846 + .109 * Q, D.b *= .781 + .159 * Q
            }
            P < A * 1.092 ? s5(o, r, k, d, y, p, D, j) : A1(r, k, d, 0, y, p, D, j)
        }
    }
    const x = o.material("oxides");
    e === 0 && (x.box(g((t + c) / 2, .048, .009), c - t, .096, .027, 4216923), o.block(c - t, .405, n, (c + t) / 2, -.164)), n === V0 && (l.box(g((t + c) / 2, n - .078, .053), c - t, .156, .13, 12366232), x.box(g((t + c) / 2, n - .169, .049), c - t, .033, .098, 6835506))
}

function r1(o, t, c, e, n, s = 0, i = .007) {
    A1(o.material("scars"), c - n * .5, e, i, n, s || n * 432 / 1024, 16777215, so(t))
}

function N1(o, t, c, e, n = 1, s = 0, i = .003) {
    const a = o.material("scars"),
        r = o.r;
    let l = t;
    for (; l < c - .04;) {
        const f = Math.min(c - l, .45 + 1.783 * r()),
            x = Math.min(e - s, n * (.43 + .5 * r() + .63 * r() ** 3)),
            [u, b, d, p] = so(L(r, e5), 2);
        f > .161 && x > .052 && A1(a, l, e - x, i, f, x, L(r, [16777215, 14538700, 12627354]), r() < .5 ? [u, b, d, p] : [d, b, u, p]), l += f + .043 + r() * .231
    }
}

function a5(o, t, c, e, n, s) {
    const i = o.material("fittings"),
        a = o.r,
        r = L(a, ln),
        l = g(t, c, e);
    i.box(l, .037, .157, .01, r, .003), i.rod(M(l, 0, .026), M(l, 0, .026, .041), .0153, r, 10);
    const f = M(l, 0, .026, .041);
    if (!s) {
        const x = a() < .348 ? a() * .744 : .033;
        i.tube([f, M(f, n * .057, -x * .057), M(f, n * .11, -.11 * x, -.014)], [.0123, .0142, .0123], r, 8, {
            caps: !0,
            ellipse: .846
        })
    }
    o.material("pitch").rod(M(l, 0, -.029, .005), M(l, 0, -.029, .009), .0076, Eo, 8, !0);
    for (const x of f0) i.rod(M(l, 0, x * .067, .004), M(l, 0, x * .067, .008), .003, 7626825, 6, !0)
}

function mt(o, t, c, e, n, s) {
    const i = o.kit.rng(s),
        a = o.material("paste"),
        r = e * 608 / 448,
        l = (i() - .47) * .099,
        f = n ? .235 : .093,
        x = n ? .119 : .039,
        u = z => .291 + .235 * Math.sin(1.241 + 4.4 * z) + .084 * Math.sin(29.3 * z),
        b = (z, j) => {
            const $ = n && z > .522 ? Math.max(0, u(z)) * S0((z - .522) * 14.57) : 0,
                S = j + (1 - j) * $,
                T = S0((z - 1.071 * S - 1 + f) / f),
                A = .012 + .0038 * Math.sin(33 * z + .863) * Math.cos(6.76 * j) * (.923 + .81 * z) + .0016 * Math.sin(25 * z - 15 * j) + x * T * T;
            return {
                p: g(t + (z - .5) * e + l * S - .033 * T * T, c + (S - .5) * r - l * (z - .5) + .011 * T, A),
                q: S
            }
        },
        [d, p, m, h] = Y0("programme"),
        k = 17,
        y = 12;
    for (let z = 0; z <= y; z++) {
        const j = z / y,
            $ = a.count;
        for (let S = 0; S <= k; S++) {
            const T = S / k,
                {
                    p: Y,
                    q: A
                } = b(T, j);
            a.vertex(Y, d + T * (m - d), p + A * (h - p), x1(13220766), .716 + .224 * i() + .091 * j)
        }
        z && a.strip($ - k - 1, $, k)
    }
    const v = o.material("fittings");
    for (const z of [.073, .934]) {
        const j = b(z, .946).p;
        v.rod(M(j, 0, 0, -.018), M(j, 0, 0, .005), .0064, 9990992, 7, !0)
    }
    if (n) {
        const z = o.material("panels");
        for (let j = 0; j < 8; j++) {
            const $ = .55 + .05 * j,
                S = b($, 0).p,
                T = b($ + .05, 0).p;
            O1(z, M(S, 0, 0, -.003), M(T, 0, 0, -.003), M(m0(S, T, .38 + i() * .23), -.012 * i(), -.018 - .091 * i(), .004 * i()), 14733230)
        }
    }
}

function r5(o, t, c, e, n, s) {
    const i = o.r,
        a = Math.round((c - t) / .87),
        r = (c - t) / a,
        l = o.material("boards"),
        f = o.material("flake"),
        x = o.material("rivets"),
        u = o.material("oxides"),
        b = o.material("shell"),
        d = c - t,
        p = (t + c) / 2;
    b.box(g(p, e * .5, -1.476), d + .13, e, .17, 5198408);
    for (const h of [t, c]) b.box(g(h, e * .5, -.878), .09, e, 1.116, 8945261);
    for (const h of [0, e]) b.box(g(p, h - .038, -.739), d, .075, 1.288, 11116934);
    for (let h = 0; h <= a; h++) {
        const k = t + r * h;
        if (u.box(g(k, e / 2, -.069), .071, e, .178, 12170655), x.box(g(k, e / 2, .017), .029, e, .025, 13878693), !h || h === a) {
            x.box(g(k, e / 2, -.062), .025, e, .246, 12694937);
            for (let y = 0; y < 5; y++) {
                const v = g(k, y * .419 + .22, .062);
                o.material("fittings").rod(v, M(v, 0, 0, .007), .0064, 8546384, 6, !0)
            }
        }
    }
    u.box(g(p, e - .007, -.048), d + .097, .093, .233, 9471088);
    const m = o.material("fittings");
    for (let h = 0; h < a; h++) {
        const k = t + (h + .5) * r,
            y = L(i, n5),
            v = r - .078,
            z = v - .126,
            j = e - 1.106;
        l.box(g(k, .473, -.096), v, .919, .046, y), f.box(g(k, .584, -.064), v - .102, .518, .017, J(y, .868));
        for (const A of f0) u.box(g(k + A * (v * .5 - .035), 1.019, -.066), .064, 1.968, .097, y), f.box(g(k + A * (v * .5 - .091), .584, -.051), .015, .518, .018, J(y, 1.234)), f.box(g(k, .584 + A * .244, -.051), v - .18, .017, .024, J(y, 1.117));
        const $ = s === h ? -.036 : 0;
        if (x.box(g(k, .91, -.054), v, .094, .084, 11313031), f.box(g(k, e - .085, -.067), v, .073, .12, y), x.box(g(k, .109, -.061), v - .021, .141, .032, 9600096, 0, K(0, 0, $)), xo(o, (A, P) => g(k + (A - .5) * z, P * j + .961, -.067), s === h ? .734 : 0, "wired", L(i, [9541767, 7370105, 7958628])), i() < .74) {
            const A = i() * .72,
                P = i() < .31 ? i() * .139 - .079 : 0;
            for (let X = 0; X < 11; X++) {
                if (s === h && X > 4 && X < 9) continue;
                const B = s === h && X === 4 ? -.291 : 0,
                    V = s === h && X === 4 ? .109 : 0,
                    D = g(k, 1.055 + A * .179 + X * .074 + V, -.219);
                l.box(D, v, .024, .094, 9866865, 0, K(0, .614 + B, P + B))
            }
            for (const X of f0) {
                const B = k + v * .39 * X,
                    V = g(B, 1.97, -.196),
                    D = g(B, 1.021 + A * .179, -.166);
                s === h && X === -1 ? o.material("wire").tube(n1([V, g(B, 1.755, -.16), g(B + .034, 1.57, -.113), g(B + .009, 1.329, -.089)], 12), .0032, 10521176, 4) : o.material("wire").rod(V, D, .0032, Eo, 4)
            }
        } else u.box(g(k, 1.447, -.077), v, .041, .07, 9795923), u.box(g(k, (e + .745) * .5, -.081), .044, j, .081, 9339243);
        const T = J(y, .63);
        l.box(g(k, 1.677, -1.207), v + .066, .048, .368, T), l.box(g(k, 1.511, -1.346), v + .066, .097, .043, T);
        for (const A of f0) {
            const P = g(k + A * .194, 1.525, -1.306);
            x.tube(I0([P, M(P, 0, -.056, .057), M(P, 0, -.046, .098), M(P, 0, -.015, .104)], .018), .009, 8414020, 5)
        }
        if (h === s) {
            const A = k + .176,
                P = 1.46;
            o.material("wire").tube([g(A - .021, P - .095, -1.197), g(A + .018, P + .057, -1.197), g(A + .039, P - .095, -1.197)], .0028, 9467718, 4), A1(o.material("paste"), A - .025, P - .174, -1.187, .076, .094, 12561804, Y0("badge"))
        }
        const Y = h % 2 === 0 ? -1 : 1;
        a5(o, k - Y * (v * .5 - .042), 1.054, -.017, Y, s === h);
        for (const A of [.188, 1.026, 1.834]) {
            const P = g(k + Y * (v * .5 + .003), A, -.003);
            m.rod(M(P, 0, -.066), M(P, 0, .066), .0118, L(i, ln), 7, !0), x.box(P, .059, .071, .011, L(i, W1))
        }
        N1(o, k - v / 2, k + v / 2, .863, .599, .185, -.036)
    }
    n && E1(o, n, p, e + .133, .035, Math.min(d - .214, .671)), o.block(d, .183, e, p, -.079), x.box(g(p, .009, .009), d, .018, .167, 8943449)
}

function i5(o, t, c, e) {
    const n = o.r,
        s = o.material("oxides"),
        i = o.material("rivets"),
        a = Math.round(e / 1.05),
        r = e / a;
    for (let l = 0; l < a; l++) {
        const f = t + r * l;
        for (let x = 0; x < 2; x++) {
            const u = .645 + x * (c - .645) / 2;
            xo(o, (d, p) => g(f + d * r, u + p * (c - .645) * .5, -.171), n() < .166 ? .519 : 0, "smoked")
        }
        s.box(g(f + r * .5, (c + .645) * .5, -.194), r, .048, .125, 9798506)
    }
    for (let l = 0; l <= a; l++) {
        const f = t + l * r;
        s.box(g(f, (c + .632) * .5, -.167), .076, c - .6, .244, 11512206), i.box(g(f, (c + .632) * .5, -.025), .029, c - .571, .036, 14929047)
    }
    i.box(g(t + e * .5, .663, -.127), e, .085, .219, 8878438), i.box(g(t + e * .5, c - .015, -.094), e, .064, .253, 8481615), V1(o, t, t + e, 0, .645), V1(o, t, t + e, c, 3), o.block(e, .213, c, t + e / 2, -.134)
}

function c4(o, t, c) {
    const e = new q1(o, t, c ? "Verrière du plongeoir" : "Verrière du jardin", c ? 17539 : 62893, 0, c ? -F0 : F0, c ? 0 : Math.PI);
    let n = -s1;
    const s = c ? [
            [-9.36, -7.56, null, 1],
            [-5.735, -3.015, "hommes", 1],
            [-2.64, -1.815, null, -1],
            [1.32, 2.184, null, 0],
            [2.539, 5.25, "dames", -1],
            [7.56, 9.424, "reserve", 0]
        ] : [
            [-7.65, -4.2, "court"],
            [-3.9, -2.16, "reserve", -1],
            [-1.95, 1.95, "court"],
            [2.16, 4.2, null, 0],
            [4.5, 6.45, "court"],
            [7.12, 9.58, "passage"]
        ],
        i = c ? 2.4 : 3;
    for (const [a, r, l, f] of s) V1(e, n, a, 0, i), l === "court" ? i5(e, a, 2.23, r - a) : l === "passage" ? V1(e, a, r, 2.811, i) : (r5(e, a, r, 2.085, l, f), V1(e, a, r, 2.085, i)), n = r;
    V1(e, n, s1, 0, i), N1(e, -s1, c ? s1 : 7.12, i - .087, c ? .589 : .761, c ? 2.01 : 2.245), c || N1(e, 9.58, s1, i - .087, .761, 2.245), c ? (r1(e, "marais", -6.64, .718, 1.521), mt(e, -6.842, 1.522, .424, !0, 679018), r1(e, "onde", 6.412, .549, 1.972), r1(e, "ailes", -.251, 1.205, 2.81), E1(e, "prive", -9.943, 1.611, .033, .566), E1(e, "brise", -.205, 2.041, .033, 1.094)) : (r1(e, "etoile", -9.152, .736, 2.548), mt(e, -8.365, 1.965, .343, !0, 129861), r1(e, "ailes", -.913, 2.369, 1.124), r1(e, "onde", 5.778, .106, 1.111), E1(e, "avis", 6.787, 1.57, .039, .368), E1(e, "sortie", 8.364, 2.85, .158, .471), E1(e, "depth", 10.064, 1.683, .036, .424)), t5(e, c), e.complete()
}

function Ft(o, t, c) {
    const e = o.r,
        n = o.material("oxides"),
        s = o.material("rivets"),
        i = V0 - c,
        a = g(t, c + i * .5, .117),
        r = J(L(e, [13287597, 14866118, 12960170, 13551287]), c > 0 ? .296 : 1);
    o.material("shell").box(a, .314, i, .246, r, .009), n.box(M(a, 0, 0, .129), .279, i, .026, r);
    for (const l of f0) s.box(M(a, l * .134, 0, .141), .017, i, .019, J(L(e, W1), 1.27));
    c === 0 && (n.box(g(t, .154, .126), .373, .308, .269, L(e, w4)), n.box(g(t, .306, .132), .366, .048, .273, L(e, W1)), o.block(.373, .278, V0, t, .139));
    for (const l of [.514, 2.25, 4.23, 5.032])
        if (!(l < c))
            for (const f of f0) {
                const x = g(t + f * .092, l, .255);
                s.rod(x, M(x, 0, 0, .016), .0213, 9333073, 8, !0)
            }
    for (const l of f0) {
        const f = g(t + l * .146, V0 - .345, .107),
            x = g(t + l * .517, V0 - .021, .096);
        n.beam(f, x, .062, .105, L(e, W1)), n.box(M(x, 0, 0, .012), .168, .053, .147, 7561550)
    }
    n.box(g(t, V0 - .064, .163), .366, .128, .3, 9069892), A1(o.material("scars"), t - .136, V0 - .964, .262, .275, .884, 9797995, so("rust"))
}

function l5(o, t, c, e) {
    const n = o.material("oxides"),
        s = o.material("fittings"),
        i = g(t, c, e),
        a = 14107689;
    n.lathe(i, o1, [
        [0, .054],
        [.053, .052],
        [.058, .064],
        [.066, .064],
        [.071, .024],
        [.111, .019]
    ], 9730133, 10);
    const r = M(i, 0, 0, .119),
        l = x => M(r, .096 * Math.cos(Math.PI * 2 * x), .096 * Math.sin(Math.PI * 2 * x)),
        f = R1(22, l);
    n.tube(f, .0121, a, 7);
    for (let x = 0; x < 5; x++) n.rod(r, l(x / 5 + .08), .0062, a, 6);
    s.rod(M(r, 0, 0, -.013), M(r, 0, 0, .02), .0178, 8999471, 6, !0)
}

function f5(o, t, c) {
    const e = o.material("rivets"),
        n = o.material("lip"),
        s = o.material("wire"),
        i = o1,
        a = .065;
    e.rod(t, M(t, .077, 0, .002), .016, 11966049, 7);
    const r = M(t, .118, 0, .047);
    e.tube(I0([M(t, .064), M(t, .118), r], .029), .017, 10059867, 6), e.lathe(r, i, [
        [0, .047],
        [.012, a],
        [.041, a],
        [.046, a * .93],
        [.042, a * .842]
    ], 9731166, 16);
    const l = M(r, 0, 0, .037);
    n.rod(M(l, 0, 0, -.009), l, .06, 13944223, 32, !0);
    const f = (x, u) => M(l, u * Math.sin(x), u * Math.cos(x), .002);
    for (let x = 0; x < 20; x++) {
        const u = 4.68 * x / 19 - 2.34,
            b = f(u, .052),
            d = f(u, x % 5 ? .046 : .039);
        s.rod(b, d, x % 5 ? 8e-4 : .00171, x > 14 ? 10169119 : 3421743, 4)
    }
    s.rod(M(l, 0, 0, .003), f(c, .041), .0022, 3615003, 4), e.rod(l, M(l, 0, 0, .009), .004, 7557177, 6, !0)
}

function Yo(o, t, c) {
    const e = o.r,
        n = o.material("oxides"),
        s = o.material("rivets"),
        i = o.material("redLead"),
        a = .126;
    for (const r of c ? f0 : [1]) {
        const l = t + r * .109,
            f = V0 - .282,
            x = r > 0 ? .054 : .037,
            u = L(e, [13877928, 9213580, 11252391]),
            b = g(l, f, a);
        n.tube(I0([g(l, -.023, a), b, M(b, 0, 0, .211)], .098), x, u, 12);
        for (const p of [.134, .75, 1.411, 2.927, 3.713, 4.743]) {
            const m = g(l, p, a);
            if (s.rod(m, M(m, 0, .043), x + .012, 7430737, 8), s.rod(M(m, 0, .043), M(m, 0, .051), x + .021, L(e, W1), 8, !0), p === .75 || p === 2.927 || p === 4.743) {
                s.box(M(m, 0, .023, -.082), .064, .034, .146, 9008224), n.box(M(m, 0, .023, -.114), .146, .092, .03, u);
                for (const h of f0) s.rod(M(m, .059 * h, .023, -.099), M(m, .059 * h, .023, -.089), .0085, 7424305, 7, !0)
            }
        }
        const d = g(l, 1.694 + e(), a);
        i.rod(d, M(d, 0, .011 + e() * .349), x + .001, L(e, J4), 12), r < 0 && (s.rod(g(l, 1.462 - .121, a), g(l, 1.462 + .084, a), x * 1.418, L(e, W1), 12), l5(o, l, 1.462, a), f5(o, g(l, 1.824, a), Math.sin(l) * 1.626))
    }
    o.block(.385, .27, 4.94, t, .135)
}

function x5(o, t) {
    const c = o.r,
        e = o.material("oxides"),
        n = o.material("rivets"),
        s = o.material("panels");
    for (let a = 0; a < 2; a++) {
        const r = V0 - .255 - a * .142,
            l = .323 + a * .028,
            f = a ? .033 : .058,
            x = a ? 8742985 : 11769980,
            u = (b, d) => e.rod(g(b, r, l), g(d, r, l), f, x, 10);
        a === 1 && !t ? (u(-F0, -6.733), u(-5.914, F0), e.tube(I0([g(-6.733, r, l), g(-6.663, r, l), g(-6.412, r - .043, l + .024), g(-6.035, r - .26, l + .171)], .138), f, x, 10)) : u(-F0, F0);
        for (let b = -4; b <= 4; b++) {
            const d = g(b * O0, r, l);
            n.rod(M(d, -.048), M(d, .047), f + .016, L(c, W1), 10, !0), e.box(M(d, 0, 0, -.09), .064, .081, .224, x)
        }
        for (let b = 0; b < 4; b++) {
            const d = (c() - .47) * 25.783;
            if (!t && d > -8.81 && d < -4.31) continue;
            const p = .299 + 1.754 * c(),
                m = g(d, r, l),
                h = c() * 2.46,
                k = (y, v) => {
                    const z = h + (v * .962 + y * p * 4.923) * 6.283,
                        j = f + .009 + .0026 * Math.sin(z * 7.33),
                        $ = .135 * S0((y - .891) * 12) ** 2 * (1 - v);
                    return M(m, y * p + v * .034, Math.cos(z) * j - $, Math.sin(z) * j + .376 * $)
                };
            s.patch(Math.max(28, Math.round(p * 44)), 6, k, 14669255, [0, 0, p, .218])
        }
    }
    const i = o.material("wire");
    for (let a = 0; a < 8; a++) {
        const r = (a - 4) * O0,
            l = g(r, V0 - .505, .271),
            f = M(l, O0);
        if (!(t && r > -9 && r < 8)) {
            const x = .151 + c() * .421,
                u = R1(14, d => M(m0(l, f, d), 0, -4 * x * d * (1 - d), .041 * Math.sin(Math.PI * d)));
            i.tube(u, .0126, 2367772, 6);
            const b = u.map((d, p) => M(d, 0, -.057 * Math.sin(p / 14 * Math.PI), .023));
            a % 3 === 0 && i.tube(b, .0073, 4668718, 5)
        }
    }
}

function a4(o, t) {
    const c = o.r,
        e = o.material("oxides"),
        n = o.material("rivets"),
        s = 10128247,
        i = g(t, 1.614, .121);
    e.box(i, .715, .942, .221, s, .011), e.box(M(i, 0, .008, .113), .687, .913, .022, 13747371, .006);
    for (const r of f0) {
        const l = M(i, -.333, r * .316, .123);
        n.rod(M(l, 0, -.063), M(l, 0, .061), .0133, 7759439, 8, !0)
    }
    E1(o, "charge", t, 1.654, .273, .414), o.material("fittings").rod(M(i, .272, -.211, .113), M(i, .272, -.211, .145), .0326, hs, 8, !0);
    for (let r = 0; r < 6; r++) {
        const l = M(i, -.216 + r * .076, .336, .122);
        e.box(l, .037, .119, .021, 7755070);
        for (let f = 0; f < 5; f++) n.box(M(l, 0, (f - 2) * .018, .012), .029, .009, .012, Eo)
    }
    const a = 2.095;
    for (let r = 0; r < 4; r++) {
        const l = g(t - .232 + r * .127, a, .098);
        n.rod(l, M(l, 0, .052), .043, 9799274, 8, !0);
        const f = c() * .148;
        e.tube(I0([l, M(l, 0, .283), M(l, -.422, .622), M(l, -.422, 2.275 - f), M(l, -.404, 2.636, .238)], .111), .0231, 9341559, 9)
    }
    o.block(.725, .275, 2.26, t, .134)
}

function u5(o, t, c) {
    const e = o.material("fittings"),
        n = o.material("oxides"),
        s = o.r,
        i = 9607563;
    n.box(g(t, 1.087, -.16), c, 2.174, .201, 6181440);
    for (const r of f0) {
        const l = g(t + r * (c * .5 - .045), 1.087, -.023);
        n.box(l, .113, 2.174, .211, 12038036), e.box(M(l, 0, 0, .11), .072, 2.174, .024, 9798501)
    }
    n.box(g(t, 2.143, -.016), c + .016, .118, .185, 10127987);
    for (let r = 0; r < 32; r++) n.box(g(t, .034 + r * .066, -.017), c - .147, .064, .067, J(i, .931 + s() * .105)), e.box(g(t, .013 + r * .066, .017), c - .146, .012, .014, L(s, W1));
    const a = 1.21;
    n.box(g(t, a, .021), c - .151, .066, .029, 10916468), e.tube(I0([g(t - .13, a, .013), g(t - .13, a, .097), g(t + .13, a, .097), g(t + .13, a, .017)], .048), .015, 11705209, 9), E1(o, "prive", t, 1.517, .049, .46), N1(o, t - c / 2 + .102, t + c / 2 - .102, 2.096, 1.812, .276, .028), o.block(c, .213, 2.14, t, -.013)
}

function r4(o, t, c) {
    const e = new q1(o, t, c ? "Galerie du café" : "Les gradins", c ? 420716 : 512318, c ? -s1 : s1, 0, c ? a2 : -a2),
        n = {
            side: !0
        };
    if (c) {
        V1(e, -F0, -10.9, 0, V0, n), V1(e, -10.9, 12.6, 3.22, V0, {
            side: !0,
            sign: !0
        }), V1(e, 12.6, F0, 0, V0, n);
        for (const a of [-15.91, -13.02, 13.07, 15.863]) Ft(e, a, 0);
        for (let a = -3; a <= 3; a++) Ft(e, a * O0, 3.22);
        r1(e, "marais", -14.357, 1.052, 2.563), r1(e, "onde", -11.942, 1.411, 1.847), r1(e, "ailes", 14.395, .459, 2.326), E1(e, "tableau", -14.638, 2.922, .033, .663), mt(e, -13.737, 1.934, .415, !1, 576741), Yo(e, -15.474, !1), Yo(e, 15.484, !0), N1(e, -F0, -10.9, V0 - .135, 1.61, 1.79), N1(e, -10.9, 12.6, V0 - .135, 1.253, 3.22), N1(e, 12.6, F0, V0 - .135, 1.413, 1.118);
        const s = e.material("scars"),
            i = t.rng(914062);
        for (let a = 0; a < 36; a++) {
            const r = -9.275 + 11.48 * a / 36 + .078 * i(),
                l = L(i, ["carbon", "carbon", "trace", "rust"]),
                f = .318 + i() ** 1.341 * 1.47,
                x = .133 + .613 * i(),
                [u, b, d, p] = so(l),
                m = u + (d - u) * (.287 + .713 * i());
            A1(s, r, V0 - .153 - f, .0048 + a * 41e-6, x, f, L(i, [11179645, 12619896, 9009779, 6904396]), i() < .5 ? [m, b, u, p] : [u, b, m, p])
        }
    } else {
        V1(e, -F0, -14.98, 0, V0, n), V1(e, -14.98, -13.504, 2.19, V0, n), V1(e, -13.504, F0, 0, V0, n), u5(e, -14.242, 1.476);
        for (let s = -4; s <= 4; s++) Ft(e, s * O0, 0);
        Yo(e, -11.768, !0), Yo(e, 11.685, !0), Yo(e, 15.473, !1), a4(e, -9.327), a4(e, 13.537), r1(e, "ailes", -10.87, .932, 1.617), r1(e, "marais", -6.163, 1.298, 3.292), r1(e, "onde", -2.139, .475, 3.482), r1(e, "etoile", 1.959, .692, 3.217), r1(e, "marais", 6.102, .467, 2.56), r1(e, "ailes", 9.842, .991, 2.032), r1(e, "onde", 14.664, .543, 1.41), E1(e, "brise", -2.727, 2.406, .039, 1.244), E1(e, "avis", 5.111, 2.178, .046, .435), mt(e, -2.324, 1.551, .423, !0, 81829), N1(e, -F0, F0, V0 - .135, 1.854, 1.446), N1(e, -7.276, -4.981, 2.76, .618, 1.381, .002), N1(e, -9.736, -9.018, 1.174, .841, .265, .002), N1(e, 13.139, 13.878, 1.174, .872, .251, .002)
    }
    x5(e, c), e.complete()
}

function b5(o, t) {
    c4(o, t, !0), c4(o, t, !1), r4(o, t, !0), r4(o, t, !1)
}

function B0(o, t, c = 0) {
    if (t < -F0 + .161 && c > .16) {
        const e = (o - .565) / .103;
        c -= .238 * Math.exp(-e * e) * S0((c - .16) / .218)
    }
    return K4(o, t, c)
}
const bo = 32,
    po = 2 * No / bo,
    w2 = o => o * po - No,
    i4 = t2 * po,
    fn = [11113081, 13942947, 13547935, 10063484, 9799545],
    Wo = [5392445, 4668724, 6706250, 6969410, 7955797],
    xn = [10325633, 10785401, 10324850, 8551540, 10064004, 8878953],
    d5 = [4798775, 4601907, 3485485, 4536113],
    p5 = [10063224, 10718584, 7957853, 9793358],
    m5 = [8477498, 8807235, 11570276, 7688503];

function r3(o, t, c, e, n = bo) {
    for (let s = 1; s < c.length; s++) {
        const [i, a] = c[s - 1], [r, l] = c[s], f = Math.hypot(l - a, r - i), x = (t2 - .5 * (i + r)) * No * 2;
        o.patch(n, 1, (u, b) => B0(2 * No * (u - .5), t + a + (l - a) * b, i + (r - i) * b), e, [0, 0, x, f])
    }
}

function l4(o, t, c, e, n) {
    const s = o.material("oxides"),
        i = o.material("rivets"),
        a = e ? 1 : -1,
        r = c,
        l = r + .086 * a,
        f = r + .018 * a;
    r3(s, t, [
        [r, -.086],
        [r, .086],
        [f, .086],
        [f, -.086],
        [r, -.086]
    ], n), r3(i, t, [
        [f, -.013],
        [l, -.013],
        [l, .013],
        [f, .013]
    ], J(n, 1.128))
}

function h5(o, t) {
    const c = o.r,
        e = O0 * t,
        n = o.material("oxides"),
        s = o.material("rivets"),
        i = L(c, Wo),
        a = .093,
        r = .463;
    l4(o, e, a, !0, i), l4(o, e, r, !1, J(i, 1.043));
    for (let l = 0; l < bo; l++) {
        const f = w2(l),
            x = w2(l + 1),
            u = (f + x) * .5,
            b = B0(f, e, r - .025),
            d = B0(u, e, a + .025),
            p = B0(x, e, r - .025),
            m = L(c, Wo);
        n.beam(b, d, .046, .039, m), n.beam(d, p, .046, .039, m), l % 2 === 0 && n.beam(b, B0(f, e, a + .024), .052, .052, i);
        for (const h of f0) {
            const k = e + h * .028,
                y = B0(f - .0089, k, r - .013),
                v = B0(f + .0089, k, r - .013),
                z = B0(f, k, r - .134);
            O1(n, y, v, z, m);
            const j = B0(u, k, a + .143);
            O1(n, B0(u + .0081, k, a + .014), B0(u - .0081, k, a + .014), j, m);
            const $ = B0(f, k + h * .004, r - .056);
            s.rod($, M($, 0, 0, h * .016), .0171, L(c, m5), 5, !0)
        }
    }
    for (const l of f0) {
        const f = g(l * (s1 - .213), V0 - .069, e),
            x = B0(l * (No - .122), e, .482);
        n.beam(f, x, .117, .086, J(i, 1.236)), n.box(f, .438, .119, .312, 7953219);
        for (const u of f0) {
            const b = M(f, -l * .134, .061, .101 * u);
            s.rod(b, M(b, 0, .033), .028, 9860169, 6, !0)
        }
    }
}

function g5(o) {
    const t = o.r,
        c = o.material("oxides"),
        e = o.material("rivets");
    for (let n = 0; n <= bo; n++) {
        const s = w2(n),
            i = K(0, 0, -s),
            a = n % 4 === 0,
            r = a ? .064 : .041;
        for (let l = 0; l < 8; l++) {
            const f = O0 * (l - 3.5),
                x = L(t, Wo);
            if (c.box(B0(s, f, .044), r, .119, O0, x, 0, i), e.box(B0(s, f, .076), r + .044, .021, O0, J(x, 1.433), 0, i), !!a && (e.box(B0(s, f, -.006), .131, .024, O0, J(x, 1.253), 0, i), (l === 0 || l === 7 || l === 3) && n + 4 <= bo)) {
                const u = w2(n + 4);
                for (const b of f0) {
                    const d = B0(s, f + O0 * .5 * b, .177),
                        p = B0(u, f - O0 * .5 * b, .177);
                    c.rod(d, p, .0128, 7952443, 5), e.rod(m0(d, p, .357), m0(d, p, .394), .0216, 8475959, 6)
                }
            }
        }
    }
    for (let n = -16; n <= 16; n++) {
        if (n % 4 === 0) continue;
        const s = O0 * n / 4;
        r3(c, s, [
            [.016, -.026],
            [.059, -.026],
            [.059, .026],
            [.016, .026]
        ], L(t, Wo))
    }
}

function k5(o, t, c, e) {
    const n = o.r,
        s = o.material("panels"),
        i = o.material("boards"),
        a = o.material("oxides"),
        r = .011 + n() * .012,
        l = L(n, xn),
        f = n() * .179,
        x = (d, p, m = 0) => B0(t + d * po, c + p * e, r + m),
        u = n() * 1.7,
        b = n() * 1.813;
    if (s.quad(x(0, 0), x(1, 0), x(1, 1), x(0, 1), l, [u, b, u + i4, b + e]), n() < .239) {
        const d = .176 + n() * .291,
            p = n() * (1 - d),
            m = L(n, p5);
        i.quad(x(p, 0, .016), x(p + d, 0, .016), x(p + d, 1, .013), x(p + f * .029, 1, .012), m, [u, b, u + d * i4, b + e])
    }
    if (n() < .749) {
        const d = .179 + n() * .567,
            p = .004 + .017 * n(),
            m = L(n, Wo);
        a.quad(x(d, 0, .02), x(d + p, 0, .02), x(d + p, 1, .02), x(d, 1, .019), m)
    }
    if (n() < .564) {
        const d = .08 + .21 * n(),
            p = .18 + .51 * n(),
            m = (1 - d) * n(),
            h = n() * .124,
            k = (v, z) => x(m + v * d, h + p * z, .032 + z ** 2 * .054 * (1 - v)),
            y = L(n, fn);
        O1(s, k(.04, .23), k(1, .02), k(.22, 1), y), O1(s, k(.53, .34), k(.97, .18), k(.814, .88), y)
    }
}

function Zt(o, t, c, e, n, s) {
    const i = o.r,
        a = o.material("panels"),
        r = o.material("boards"),
        l = o.material("redLead"),
        f = o.material("rivets"),
        x = L(i, xn),
        u = .055 + .164 * i() ** 2,
        b = 5 + Math.floor(i() * 6),
        d = L(i, d5),
        p = i(),
        m = i();
    let h = null;
    for (let k = 0; k <= b; k++) {
        const y = k / b,
            v = S0(n + .46 * (i() - .47) + .17 * Math.sin(y * 9.137), .026, .96),
            z = t + y * po,
            j = s > 0 ? c : c + e,
            $ = u * (.625 + .86 * i()),
            S = (A, P) => B0(z, j + s * e * A, .01 + A * A * $ + P),
            T = [S(0, 0), S(v * .69, 0), S(v, .009 * i())],
            Y = [S(0, -.045), S(v * .69, -.042), S(v, -.027)];
        if (h) {
            for (let A = 0; A < 2; A++) a.quad(h.rib[A], T[A], T[A + 1], h.rib[A + 1], x, [p + (k - 1) / b, m + A * .5, p + y, m + (A + 1) * .5]), r.quad(Y[A], h.roof[A], h.roof[A + 1], Y[A + 1], d);
            if (l.quad(T[2], h.rib[2], h.roof[2], Y[2], 15851468), Math.abs(h.len - v) > .23) {
                const A = h.len > v ? h.rib[2] : T[2],
                    P = M(A, .043 * y, -.067 - i() * .186, .104 * s);
                O1(a, h.rib[2], T[2], P, L(i, fn)), i() < .58 && f.rod(A, M(P, -.035, -.113), .0032, 11635043, 4)
            }
        }
        h = {
            rib: T,
            roof: Y,
            len: v
        }
    }
}

function y5(o) {
    const t = o.r,
        c = O0 * .25,
        e = [
            [.19, -6.76, 2.638, 4.489],
            [1.028, -1.77, 2.114, 4.709],
            [-.92, 1.17, 1.713, 3.072],
            [.914, 7.035, 1.977, 2.763],
            [-8.651, 8.981, 1.272, 2.444],
            [-7.247, -8.517, 1.494, 2.535],
            [7.47, -2.61, 1.809, 2.458],
            [5.41, 12.41, 1.374, 1.828]
        ];
    for (let n = 0; n < bo; n++) {
        const s = w2(n),
            i = B0(s + po / 2, 0).x;
        for (let a = 0; a < 32; a++) {
            const r = (a - 16) * c,
                l = r + c / 2,
                f = Math.min(...e.map(([u, b, d, p]) => Math.hypot((i - u) / d, (l - b) / p))) + .518 * (t() - .5),
                x = (u, b) => B0(s + u * po, r + b * c, -.019);
            f < .714 || (f < 1.17 ? t() < .48 ? Zt(o, s, r, c, .058 + .172 * t(), L(t, f0)) : xo(o, x, .668 + t() * .32, "smoked") : f < 1.433 ? t() < .679 ? Zt(o, s, r, c, .526 + .267 * t(), L(t, f0)) : xo(o, x, t() < .559 ? .31 + t() * .569 : 0, "wired") : Math.abs(i) < 4.817 && t() < .23 || t() < .042 ? xo(o, x, t() < .193 ? .624 : 0, "wired", L(t, [7831173, 9208178, 8750463])) : t() < .029 ? Zt(o, s, r, c, .802, L(t, f0)) : k5(o, s, r, c))
        }
    }
}

function z5(o) {
    const t = o.r,
        c = o.material("wire"),
        e = o.material("rivets"),
        n = o.material("oxides");
    for (let s = -4; s < 4; s++) {
        const i = (s + .5) * O0;
        for (const a of [4, 9, 13, 22, 28]) {
            if (t() < .598) continue;
            const r = w2(a),
                l = B0(r, i - .5 * O0, .475),
                f = B0(r, i + .5 * O0, .479),
                x = .135 + t() * .51,
                u = (t() - .5) * .198,
                b = R1(12, d => M(m0(l, f, d), u * Math.sin(d * 6.28), -x * 4 * d * (1 - d)));
            if (c.tube(b, .0127, 2169882, 5), t() < .55) {
                e.rod(m0(b[1], b[0], .25), b[0], .023, 12298627, 6);
                const d = b[Math.floor(4 + t() * 5)],
                    p = n1([d, M(d, .047, -.138, .19), M(d, .007, -.411, .326), M(d, -.041, -.608, .347)], 11);
                c.tube(p, .0114, Eo, 6);
                const m = p.at(-1);
                for (const h of f0) e.rod(m, M(m, .037 * h, -.093 * t(), .016), .003, 9985594, 5)
            }
        }
    }
    for (const [s, i, a] of [
            [5, -8.25, .331],
            [5, 4.125, .067],
            [27, -4.125, .088],
            [27, 8.25, .036],
            [27, 0, .204]
        ]) {
        const r = B0(w2(s), i, .451),
            l = M(r, .106, -.847, .098);
        c.rod(r, l, .0183, Eo, 7);
        const f = g(a, -1, .21 * a).normalize();
        n.lathe(l, f, [
            [0, .047],
            [.074, .054],
            [.11, .073],
            [.161, .105],
            [.244, .263],
            [.258, .261]
        ], 8489856, 20), o.material("panels").lathe(l, f, [
            [.252, .251],
            [.179, .113],
            [.16, .077]
        ], 14209722, 20), e.lathe(l, f, [
            [-.024, .016],
            [-.008, .056],
            [.012, .061],
            [.044, .063]
        ], 7820081, 10), (s !== 5 || i > 0) && o.material("lip").ball(W(l, f, .199), .05, .081, .05, 12435113, 10, 6)
    }
}

function v5(o, t) {
    const c = new q1(o, t, "Charpente métallique", 658370);
    for (let e = -4; e <= 4; e++) h5(c, e);
    g5(c), y5(c), z5(c), c.complete()
}

function M5(o, t) {
    b5(o, t), v5(o, t), qs(o, t), Js(o, t), Ys(o, t);
    for (const c of [!0, !1]) Hs(o, t, c), Qs(o, t, c)
}
const q5 = (o, t) => z0(o, "wallTile", "surface/tile", t, 1.8, .72, {
        pitch: .18,
        roughness: .292
    }),
    mo = (o, t) => z0(o, "paint", "theatre/house-oxide", t, 1.03, .82, {
        roughness: .453
    }),
    uo = (o, t) => z0(o, "plaster", "surface/damaged", t, 2.77, .91);

function St(o, t, c) {
    const e = o.geometry = o.geometry.clone(),
        n = e.attributes.uv;
    for (let s = 0; s < n.count; s++) n.setXY(s, n.getX(s) + t, n.getY(s) + c);
    return o
}

function Ho(o, t, c, e, n, s = 1.98) {
    const i = F(o, t, 0, c, e),
        a = [2118738, 14998986, 6789522, 15393749, 6919312, 15327434];
    let r = 0;
    for (const [l, f] of [.18, .9, 1.08, 1.44, 1.62, 1.98].entries()) {
        const x = s2(s, f),
            u = l === 0 ? .025 : .014;
        if (St(G(i, q5(o, a[l]), 0, (r + x) / 2, u * .5, n, x - r, u), t + c - n * .5, r), r = x, x === s) break
    }
    i.box("wash", 3237734, 0, r, .016, n, .021, .022), i.box("iron", 5851450, 0, .018, .024, n, .036, .012)
}

function I2(o, t, c, e, n, s, i, a = 0, r = 0, l = 2693154) {
    const f = o.mat("matte", l, {
            map: "/art/graf-sprays.webp",
            alphaTest: .16
        }),
        x = I1(o, f, t, c, e, n, s, a, 0, r, i);
    x.userData.noShadow = !0
}

function ht(o, t, c, e, n, s, i, a = 0, r = 0) {
    const l = o.mat("matte", 9141345, {
        map: "/theatre/house-leaks.webp",
        alphaTest: .21
    });
    I1(o, l, t, c, e, n, s, a, r, 0, i).userData.noShadow = !0
}

function i3(o, t, c, e, n, s, i, a = -1) {
    const r = o.kit.rng(i),
        l = o.mat("leaf", 11053939, {
            map: "/env/yard/ivy.webp",
            normalMap: "/theatre/outside-ivy-n.webp",
            bump: .824,
            side: 2,
            alphaTest: .427,
            roughness: .35
        }),
        f = [
            [3, 418, 365, 716, .58, .516],
            [413, 408, 691, 714, .467, .515],
            [740, 405, 1053, 714, .542, .512]
        ],
        x = o.mat("wood", 6443832);
    for (let u = 0; u < 4; u++) {
        const b = n * [.73, 1, .48, .86][u],
            d = m => [t + s * ((u - 1.6) * .32 + m * .16 * C(1.7 * u + 4 * m)) + .028 * C(15 * m + i), c - m * b, e + a * (.04 + .029 * C(u + 6 * m) + .021 * u)];
        $1(o, x, Array.from({
            length: 16
        }, (m, h) => d(h / 15)), .0033, 16, 5);
        let p = 0;
        for (let m = .021; m < .967; m += (.047 + .056 * r()) / b) {
            const h = d(m),
                k = p++ % 2 ? -1 : 1,
                y = .055 + r() * .071,
                v = (r() * .85 + .27) * k,
                z = (r() - .5) * 1.9,
                j = (r() - .5) * .043,
                [$, S, T, Y, A, P] = f[r() > .81 ? 2 : r() > .51 ? 1 : 0];
            w(o.g, l, 4, 3, (X, B) => {
                const V = y * (X - (A + (P - A) * B)),
                    D = y * B,
                    _ = V * n0(v) - D * C(v);
                return [
                    [h[0] + _ * n0(z), h[1] - V * C(v) - D * n0(v), h[2] + _ * C(z) + j * B * B + .014 * e2(2 * X - 1) + .012 * C(B * Z0)], ($ + X * (T - $)) / 1080, 1 - (S + B * (Y - S)) / 720
                ]
            })
        }
    }
}

function j5(o) {
    const t = F(o, 0, .421, -12.429);
    t.box("wash", 7630432, -12.769, 0, 0, 3.98, .058, .032);
    for (const [e, n] of [
            [-13.207, 0],
            [-12.282, .1],
            [-11.159, -.12]
        ]) {
        const s = F(t, e, 0, 0, 0, 0, n);
        l1(s, s.mat("ceramic", D0), 0, 0, .018, .118, .121, .011, .036), s.rod("rubber", x0, [0, 0, .032], [0, 0, .086], .033, 16), s.box("plastic", c1, 0, 0, .062, .047, .087, .033);
        for (const i of e0) N0(s, .046 * i, 0, .038, .004)
    }
    t.rod("iron", y0, [-10.97, 0, .028], [-10.97, 2.546, .028], .017, 10), t.box("wash", 6974304, -10.97, 1.753, .047, .177, .204, .082);
    const c = F(t, -10.97, 1.753, .09);
    for (let e = 0; e < 5; e++) c.box("rubber", x0, 0, (e - 2) * .021, 0, .103, .008, .003);
    for (const e of e0)
        for (const n of e0) N0(c, .07 * e, .083 * n, 0, .006);
    $1(o, o.mat("rubber", c1), [
        [-12.456, 2.824, -12.411],
        [-12.397, 2.774, -12.406],
        [-12.64, 2.692, -12.385],
        [-12.46, 2.73, -12.399],
        [-12.42, 2.95, -12.395]
    ], .006, 16)
}

function $5(o) {
    G(o, uo(o, 14601642), -12.412, 1.531, -7.7, 3.276, 3.062, .14), o.block(-12.412, -7.7, 3.276, .14), G(o, uo(o, 11313546), -15.525, 1.535, -7.7, .13, 3.07, .14), o.block(-15.525, -7.7, .13, .14), G(o, uo(o, D0), -14.755, 2.699, -7.7, 1.41, .822, .14);
    const t = mo(o, wo);
    for (const s of [-15.46, -14.05]) G(o, t, s, 1.166, -7.7, .081, 2.332, .188);
    G(o, t, -14.755, 2.303, -7.7, 1.506, .081, .19), Ho(o, -12.415, -7.77, Z0, 3.27, 1.8);
    const c = F(o, -12.41, 0, -7.77, Z0);
    H2(c, .165, 2.169, .018, 2.748, 1.382, 0, 2), H2(c, .93, 2.246, .023, 1.312, 1.21, 0, 0), I2(c, -.216, 1.675, .03, 1.369, .425, [.027, .255, .22, .07], 0, -.045, 4988963), ht(c, -1.427, 2.245, .02, .459, 1.112, [.024, .012, .439, .473]), H0(c, "poster", -1.128, 1.559, .033, .353, .543, U0(c, "paper", D0), 0, 0, .066), H0(o, "clockTag", -14.765, 2.56, -7.775, .524, .184, U0(o), Z0);
    const e = F(o, -12.473, 0, -7.63);
    G(e, e.mat("pine", 8415304), 0, 1.531, .024, 2.866, 1.406, .042);
    for (let s = 0; s < 12; s++) {
        const i = e.mat("pine", [8610116, 8217422, 8942680][s % 3]),
            a = (s - 5.5) * .232;
        St(G(e, i, a, 1.531, .046, .228, 1.318, .023), .96 * C(s), .13 * n0(s));
        for (const r of [.91, 2.14]) N0(e, a, r, .058)
    }
    for (const s of [.867, 2.187]) G(e, t, 0, s, .057, 2.864, .057, .063);
    for (const s of [-1.4, 1.4]) G(e, t, s, 1.528, .06, .053, 1.31, .064);
    e.box("oxide", y0, 0, .807, .099, 2.951, .072, .186), I2(e, .722, 1.599, .063, 1.203, .538, [.011, .672, .475, .148], 0, -.124);
    const n = X1(c, Q4, 10.3, 32);
    c.box("oxide", 4800824, -.125, 2.38, .034, 2.816, .066, .044);
    for (const [s, i] of [
            [-1.19, .079],
            [.17, 1.428]
        ]) {
        for (const l of [s, i]) c.rod("ceramic", 9799545, [l, 2.38, .047], [l, 2.38, .109], .028, 9), c.rod("rubber", c1, [l, 2.38, .081], [l, 2.38, .11], .024, 9);
        const a = s + .052,
            r = i - .052;
        T0(c, n, [a, 2.38, .098], [r, 2.38, .098], .016, 10);
        for (const [l, f] of [
                [s, a],
                [i, r]
            ]) T0(c, c.mat("ceramic", 10845804), [l, 2.38, .098], [f, 2.38, .098], .021, 10);
        for (const l of [s + .24, i - .24]) c.rod("steel", Q0, [l, 2.38, .06], [l, 2.38, .094], .013, 8), d0(c, j0(o), l, 2.38, .098, .017, .0025, "x", 13)
    }
    c.box("oxide", c1, 1.548, 2.37, .043, .126, .243, .098), P0(c.g, c.mat("rubber", x0), [
        [1.548, 2.979, .045],
        [1.548, 2.37, .047],
        [1.421, 2.37, .051]
    ], .009, .08, 7), $1(c, c.mat("rubber", x0), [
        [-1.171, 2.38, .06],
        [-1.285, 2.34, .043],
        [-1.412, 2.48, .055],
        [-1.498, 2.972, .04]
    ], .007, 12)
}

function A5(o) {
    const t = o.kit.rng(93307),
        c = .6,
        e = 7.94 / 13,
        n = z0(o, "metal", "theatre/house-oxide", 9209467, 1.15),
        s = [12627342, 10261373, 13287590, 13022105].map(a => z0(o, "plaster", "surface/ceiling", a, 2.02, .92));
    for (let a = 0; a <= 8; a++) {
        const r = -15.59 + c * a;
        if (G(o, n, r, 2.862, -8.47, .023, .024, 7.94), a === 8) break;
        for (let l = 0; l <= 13; l++) {
            const f = l === 13 ? -4.513 : -12.44 + e * l;
            if (G(o, n, r + .3, 2.864, f, .578, .021, .024), l === 13) break;
            const x = a * 13 + l;
            if ([15, 17, 19, 21, 30, 31, 43, 59, 64, 65, 66, 79, 84, 86, 87, 89, 96, 98].includes(x)) continue;
            const u = St(G(o, s[Math.floor(t() * s.length)], r + .3, 2.889, f + e / 2, .591, .026, e - .008), 1.68 * t(), 1.667 * t());
            [18, 29, 44, 58, 77, 83, 99].includes(x) && (u.rotation.x = -.26 + .66 * t(), u.rotation.z = .173 * t(), u.position.y -= .04), [2, 10, 26, 32, 41, 49, 54, 72, 93, 97].includes(x) && ht(o, r + .3, 2.874, f + e / 2, .57, .566, [.01, .512, .472, .48], 0, u0)
        }
    }
    const i = o.mat("rubber", x0);
    for (const a of [-11.71, -9.41, -8.586, -6.5]) {
        for (const r of [2.961, 3.02]) o.rod("oxide", y0, [-15.601, r, a], [-10.713, r, a], .024, 9);
        for (const r of [-15, -13.1, -11.27]) o.box("wash", 6509640, r, 2.984, a, .035, .142, .065)
    }
    for (const a of [-14.45, -11.62]) $1(o, i, [
        [a, 2.949, -9.311],
        [a - .027, 2.704, -9.112],
        [a - .117, 2.548, -8.954],
        [a - .108, 2.621, -8.83],
        [a - .162, 2.985, -8.521]
    ], .009, 22);
    for (const [a, r, l] of [
            [-12.592, -10.3, 0],
            [-14.385, -6.656, .076]
        ]) {
        const f = F(o, a, 2.805 - l, r, 0, 0, .48 * l),
            x = mo(f, 12038039);
        G(f, x, 0, .034, 0, 1.205, .076, .222);
        for (const u of e0) {
            f.box("oxide", 7103568, 0, .009, u * .116, 1.214, .062, .015), G(f, x, .578 * u, -.023, 0, .038, .072, .21);
            for (const b of e0) f.rod("iron", c1, [u * .562, -.037, b * .05], [u * .537, -.037, b * .05], .023, 9);
            u === 1 && l > 0 || f.rod("frost", 11381146, [-.54, -.037, .05 * u], [.54, -.037, .05 * u], .019, 12), P0(f.g, i, [
                [.507 * u, .052, .045],
                [.507 * u, .214, .045],
                [.424 * u, .29, .041]
            ], .008, .03, 6)
        }
    }
}

function S5(o) {
    const t = o.mat("deckTile", 15260352, {
        map: "/nocturne/arcade-check.webp",
        normalMap: "/surface/tile-n.webp",
        size: 2.4,
        pitch: .24,
        bump: .62,
        repeat: !0,
        roughness: .31,
        finish: 4
    });
    St(G(o, t, -13.2, -.081, -8.55, 5.1, .162, 8.1), -15.75, 4.5), o.box("cast", 6512469, -13.2, 3.16, -8.55, 5.1, .12, 8.1), G(o, uo(o, 13615005), -13.2, 1.55, -12.52, 5.1, 3.1, .16), G(o, uo(o, 13023127), -15.67, 1.55, -8.47, .16, 3.1, 7.94), o.block(-13.2, -12.52, 5.1, .16), o.block(-15.67, -8.47, .16, 7.94), Ho(o, -13.195, -12.44, 0, 4.79), Ho(o, -15.59, -8.47, u0, 7.94, 1.26), H2(o, -13.02, 2.098, -12.421, 4.466, 1.528, 0, 0), H2(o, -11.635, 2.244, -12.417, 1.53, 1.227, 0, 2), H2(o, -15.57, 2.106, -7.653, 4.349, 1.564, u0, 1), I2(o, -13.608, 1.142, -12.415, .671, .35, [.01, .254, .224, .077], 0, .145), I2(o, -13.619, 2.378, -12.411, .434, .363, [.605, .509, .073, .131], 0, .19), I2(o, -11.663, 2.18, -12.414, 1.401, .361, [.01, .673, .477, .139], 0, .114), I2(o, -15.572, 1.852, -9.366, 2.487, .511, [.01, .672, .47, .144], u0, -.055), I2(o, -15.57, 1.645, -8.456, .73, .318, [.256, .246, .217, .092], u0, .144, 9447717), ht(o, -15.569, 1.417, -11.29, 1.192, 2.728, [.038, .017, .399, .465], u0), ht(o, -15.571, .87, -5.796, .742, 1.721, [.013, .522, .428, .454], u0);
    const c = F(o, -13.662, 1.743, -12.409, 0, 0, -.036);
    H0(c, "poster", 0, 0, 0, .415, .642, U0(c, "paper", 15589571));
    for (const e of e0) c.box("paper", 12621401, .154 * e, .311, .002, .033, .074, .002).rotation.z = e * .26;
    i3(o, -13.761, 2.914, -12.372, 1.167, .531, 31, 1), i3(o, -11.206, 2.881, -12.361, .539, .436, 17, 1), j5(o), $5(o), A5(o)
}

function P5(o) {
    const s = z0(o, "metal", "nocturne/diner-nickel", 11643035, 1.04, .57, {
        roughness: .296,
        metalness: .8
    });
    G(o, s, -10.475, 2.918, -8.55, .65, .596, 8.1);
    for (const [r, l, f] of [
            [2.66, .045, 12366500],
            [2.735, .028, Q0],
            [2.822, .028, 10919568],
            [2.909, .028, Q0],
            [2.996, .028, 11905425],
            [3.147, .045, 11904918],
            [3.208, .009, _1]
        ]) {
        const x = -10.15 + (l > .04 ? .004 : .03);
        o.rod("chrome", f, [x, r, -12.6], [x, r, -4.5], l, 10)
    }
    for (const [r, l] of [
            [2.604, .026],
            [3.055, .043],
            [3.098, .013]
        ]) o.box("oxide", y0, -10.145, r, -8.55, .027, l, 8.1);
    for (let r = 0; r < 8; r++) {
        const l = -12.565999999999999 + r * 8.029 / 7;
        o.box("metal", 5786946, -10.148, 2.911, l, .012, .579, .012);
        for (const f of [2.613, 3.105]) o.rod("bronze", _1, [-10.154, f, l], [-10.127, f, l], .007, 6);
        G(o, s, -10.444, 2.611, l, .586, .018, .009)
    }
    for (const [r, l, f] of [
            [-12.412, -10.538, 0],
            [-10.424, -9.288, 0],
            [-9.14, -6.84, 32],
            [-6.74, -4.64, 33]
        ]) {
        const x = f === 32 ? X1(o, Q4, 8.8, f) : f === 33 ? X1(o, I4, 8.35, f) : o.mat("ceramic", y0);
        for (const u of [r + .045, l - .045]) o.rod("ceramic", D0, [-10.117, 2.91, u], [-10.044, 2.91, u], .023, 8), o.rod("rubber", x0, [-10.053, 2.91, u], [-10.032, 2.91, u], .017, 8);
        P0(o.g, x, [
            [-10.075, 2.91, r],
            [-10.026, 2.91, r],
            [-10.026, 2.91, l],
            [-10.075, 2.91, l]
        ], .013, .017, 8)
    }
    for (const r of [-11.014, -11.19, -9.839, -6.793]) $1(o, o.mat("rubber", x0), [
        [-10.126, 3.055, r],
        [-10.077, 2.976, r + .033],
        [-10.026, 2.783, r + .037],
        [-10.063, 2.723, r - .075]
    ], .009, 11);
    const i = F(o, -10.591, 2.427, -9.47, u0),
        a = j0(o, 8417120);
    l1(i, a, 0, 0, 0, 1.551, .286, .054, .041, .005), H0(i, "sign", 0, 0, .03, 1.474, .241);
    for (const r of e0) N0(i, .714 * r, 0, .033), G(i, a, .591 * r, .107, 0, .024, .213, .015)
}

function Nt(o, t, c, e, n, s, i, a) {
    const r = F(o, t, n, c, -u0),
        l = e - c,
        f = s - n,
        x = o.mat(a ? "viewGlass" : "iceglass", a ? 11322559 : 9678764, {
            opacity: a ? .161 : .238,
            roughness: a ? .125 : .256,
            map: "/nocturne/hall-verriere.webp",
            normalMap: "/nocturne/hall-verriere-n.webp",
            bump: a ? .183 : .311
        }),
        u = o.mat("glass", 10734284, {
            opacity: .513,
            roughness: .071
        }),
        b = o.mat("metal", 8624282, {
            metalness: .57,
            roughness: .19
        });
    if (!i) {
        I1(r, x, l * .5, f * .5, 0, l, f);
        return
    }
    const d = o.kit.rng(Math.floor(-713 * c));
    for (const p of e0) {
        const m = [.886, .725, .311, .192, .305, .233, .193, .054, .091, .143, .493, .182, .284, .476, .657],
            h = m.map((k, y) => {
                const v = l * (y + (y && y < m.length - 1 ? .312 * (d() - .5) : 0)) / (m.length - 1),
                    z = f * k * (.286 + .224 * d());
                return [v, p < 0 ? z : f - z, 0]
            });
        w(r.g, x, m.length - 1, 1, (k, y, v) => {
            const [z, j] = h[v], $ = y ? j : p < 0 ? 0 : f;
            return [
                [z, $, 0], z / l, $ / f
            ]
        }, p > 0), w(r.g, u, m.length - 1, 1, (k, y, v) => [
            [h[v][0], h[v][1], -.006 * y], k, y
        ]), P0(r.g, b, h, .0013, 0, 4);
        for (let k = 1; k < h.length - 1; k += 3) {
            const [y, v] = h[k], z = p > 0 ? f - v : -v;
            P0(r.g, u, [
                [y, v, .002],
                [y + .017, v + .233 * z, .002],
                [y - .025, v + .761 * z, .002]
            ], .0015, 0, 4)
        }
    }
}

function T5(o) {
    const n = F(o, -10.761, .023, -8.6, 2.4),
        s = mo(o, 2652787);
    o.block(-10.761 + .444 * n0(2.4), -8.6 - .444 * C(2.4), .896, .076, 2.4, 0, 2.248);
    const i = j0(n, 11904655);
    for (const r of [.052, .834]) G(n, s, r, 1.089, 0, .11, 2.176, .062);
    for (const [r, l] of [
            [.055, .107],
            [.972, .16],
            [2.116, .122]
        ]) G(n, s, .443, r, 0, .677, l, .062);
    G(n, mo(n, 3442558), .443, .501, .002, .679, .785, .033);
    for (const r of e0) {
        const l = F(n, .443, 0, .032 * r, r < 0 ? Z0 : 0);
        for (const f of [-.322, .322]) {
            for (const [x, u] of [
                    [.504, .799],
                    [1.552, 1]
                ]) G(l, s, f, x, -.007, .035, u, .03);
            for (const x of [.136, .858, 1.076, 2.022]) N0(l, f, x, .011, .005)
        }
        for (const f of [.131, .868, 1.068, 2.035]) G(l, s, 0, f, -.008, .625, .031, .029);
        G(l, i, 0, .088, .004, .849, .126, .012), G(l, i, .393 * r, 1.006, .005, .052, .223, .01), P0(l.g, i, [
            [.393 * r, 1.024, .009],
            [.393 * r, 1.024, .082],
            [.267 * r, 1.024, .082]
        ], .013, .019, 10), l.rod("rubber", x0, [.393 * r, .951, .006], [.393 * r, .951, .014], .014, 10), H2(l, 0, .432, -.011, .591, .713, 0, 1)
    }
    const a = n.mat("iceglass", 10795439, {
        map: "/nocturne/hall-verriere.webp",
        normalMap: "/nocturne/hall-verriere-n.webp",
        bump: .36,
        opacity: .302,
        roughness: .255
    });
    I1(n, a, .443, 1.552, 0, .67, 1.004);
    for (const r of [.206, 1, 1.956]) {
        n.rod("oxide", y0, [0, r - .09, 0], [0, r + .09, 0], .024, 9), G(n, n.mat("oxide", y0), .039, r, .034, .069, .132, .007);
        for (const l of [-.043, .043]) N0(n, .048, r + l, .039)
    }
}

function Y5(o) {
    const c = mo(o, 3758937),
        e = mo(o, 5589051),
        n = (i, a, r, l, f = .126, x = c) => G(o, x, -10.72, (r + l) / 2, (i + a) / 2, f, l - r, a - i),
        s = [
            [-12.44, -10.34, 4],
            [-8.6, -7.7, 2],
            [-7.7, -4.5, 6]
        ];
    for (const [i, a, r] of s) {
        o.block(-10.72, (i + a) * .5, .14, a - i);
        const l = a > -7.69 ? 1.981 : .731;
        n(i, a, 0, l, .14, uo(o, 12430995)), Ho(o, -10.72 - .07, (i + a) * .5, -u0, a - i, l < 1 ? .72 : 1.26), Ho(o, -10.72 + .0699, (i + a) * .5, u0, a - i, l < 1 ? .72 : 1.62), n(i, a, l - .053, l + .024, .206, e), n(i, a, l + .022, l + .058, .166);
        for (let f = 0; f < r; f++) {
            const x = i + (a - i) * f / r,
                u = i + (a - i) * (f + 1) / r,
                b = i === -12.44 && f === 1 || i === -8.6 && f === 1;
            Nt(o, -10.72, x + .018, u - .018, l + .046, 2.245, b, i !== -7.7), Nt(o, -10.72, x + .018, u - .018, 2.254, 2.609, i === -7.7 && f === 2, !1), f && n(x - .022, x + .022, l + .038, 2.609, .074, e);
            for (const d of [x + .024, u - .024]) n(d - .008, d + .008, l + .038, 2.604, .024, o.mat("rubber", c1));
            l < 1 && (H2(o, -10.72 - .088, .453, (x + u) * .5, .387, .496, -u0, f % 3), b || n(x, u, 1.416, 1.448, .064, e))
        }
    }
    for (const i of [-12.405, -10.368, -8.572, -7.715, -4.541]) n(i - .04, i + .04, 0, 2.623, .148);
    for (let i = 0; i < 4; i++) {
        const a = -10.34 + .435 * i,
            r = a + .435;
        Nt(o, -10.72, a + .015, r - .015, 2.279, 2.61, i === 0, !1), i && n(a - .019, a + .019, 2.267, 2.608, .091, e)
    }
    for (const [i, a] of [
            [2.211, 2.288],
            [2.576, 2.649]
        ]) n(-12.44, -4.5, i, a, .146, e);
    n(-12.44, -4.5, 2.646, 3.1, .14, o.mat("wash", wo)), n(-10.34, -8.6, 0, .012, .146, j0(o, 8678744));
    for (const i of [-10.254, -8.683])
        for (const a of [.178, 2.013]) o.rod("metal", y0, [-10.72 - .051, a, i], [-10.72 + .015, a, i], .005, 7);
    for (const [i, a, r] of [
            [-12.002, .718, 21],
            [-11.26, 1.434, 37],
            [-10.675, 1.102, 18],
            [-9.883, .447, 94],
            [-8.903, .754, 16],
            [-8.209, .582, 19],
            [-5.501, .817, 78]
        ]) i3(F(o, -10.81, 0, i, -u0), 0, 2.738, 0, a, .54, r, 1);
    T5(o), P5(o)
}

function X5(o) {
    S5(o), Y5(o)
}
const L1 = o => (o - 328) * .001,
    b1 = o => (o - 620) * .001,
    Xo = .092;

function B5(o, t, c, e) {
    const n = F(o, L1(t), 0, b1(c));
    n.rod("rubber", c1, [0, .001, 0], [0, .008, 0], .053, 28), n.rod("paint", B1, [0, .008, 0], [0, .011, 0], .049, 28), n.rod("plastic", D0, [0, .011, 0], [0, .016, 0], .042, 26), d0(n, j0(n), 0, .017, 0, .042, .0025, "y");
    for (const s of e0) n.rod("steel", Q0, [.027 * s, .014, 0], [.027 * s, .042, 0], .0032, 8), n.rod("steel", Q0, [0, .014, .026 * s], [0, .042, .026 * s], .0032, 8);
    T0(n, X1(n, e, 4.23), [0, .017, 0], [0, .049, 0], .021, 22), d0(n, j0(n), 0, .034, 0, .036, .0034, "y"), a1(n, X1(n, e, 1.1), 0, 0, 0, [
        [.031, .044],
        [.049, .046],
        [.049, .05],
        [.046, .054],
        [.023, .059],
        [.001, .059]
    ], 32), d0(n, j0(n), 0, .051, 0, .048, .0021, "y", 32), n.rod("plastic", D0, [0, .058, 0], [0, .06, 0], .026, 24), n.rod("metal", y0, [0, .059, 0], [0, .062, 0], .007, 10), n.box("matte", x0, 0, .0621, 0, .008, 3e-4, .0013)
}

function D5(o, t, c, e) {
    const n = L1(t),
        s = b1(c),
        i = [O2, 16761431, O2, 15547418, 16757816, 12726295, O2][e % 7],
        a = e === 3 || e === 6 || e === 12 || e === 14 ? .054 : 2.47;
    if (o.rod("iron", 6308648, [n, 1e-4, s], [n, .0027, s], .0184, 14), T0(o, X1(o, i, a), [n, .0026, s], [n, .0031, s], .0152, 14), d0(o, o.mat("brass", _1), n, .0031, s, .0159, .0013, "y", 16, 4), e < 5) {
        const r = F(o, n, .0034, s, 0, -u0);
        for (let l = 0; l < 4; l++) {
            const f = F(r, 0, 0, 0, 0, 0, l * u0);
            I1(f, f.mat("plastic", B1), 0, .008, 0, .0036, .0051, 0, 0, .34)
        }
    }
}

function Et(o, t, c) {
    const e = L1(t),
        n = b1(c);
    o.rod("chrome", Q0, [e, .001, n], [e, .035, n], .0068, 12), o.rod("plastic", B1, [e, .008, n], [e, .025, n], .009, 12), o.rod("chrome", Q0, [e, .034, n], [e, .037, n], .009, 12), o.rod("metal", y0, [e, .037, n], [e, .041, n], .0042, 6)
}

function L5(o, t, c, e) {
    const n = F(o, L1(t), 0, b1(c), -.37 * e);
    n.rod("steel", Q0, [0, .001, 0], [0, .041, 0], .0108, 16);
    const s = [];
    for (let i = 0; i < 20; i++) {
        const a = Z0 * (i % 10) / 9 - Z0 * .5 + (i < 10 ? 0 : Z0),
            r = i < 10 ? .012 : .018;
        s.push([e * ((i < 10 ? .099 : 0) + n0(a) * r), C(a) * r])
    }
    for (const [i, a, r, l, f] of [
            [.013, .011, "plastic", D0, .001],
            [.022, .008, "rubber", B1, .003],
            [.031, .007, "plastic", no, .001]
        ]) {
        const x = vt(n.g, n.mat(r, l), s, a, [0, i, 0], 0, f);
        x.rotation.x = -u0
    }
    n.rod("steel", y0, [0, .034, 0], [0, .037, 0], .007, 8)
}

function V5(o) {
    const t = j0(o),
        c = X1(o, O2, 3.8);
    H0(o, "play", 0, 0, 0, .656, 1.24, U0(o, "paint", 16777215, {
        roughness: .279
    }), 0, -u0);
    for (const [i, a, r] of le) B5(o, i, a, r);
    for (const [i, a] of fe) Et(o, i, a);
    xe.forEach(([i, a], r) => D5(o, i, a, r));
    for (const [i, a] of [
            [191, 1044],
            [410, 1044]
        ]) L5(o, i, a, i < 300 ? 1 : -1);
    for (const [i, a] of ue.entries()) {
        const r = a.map(([x, u]) => [L1(x), .019, b1(u)]),
            l = [...r, r[0]];
        P0(o.g, o.mat("rubber", D0), l, .004, .013, 6);
        const f = vt(o.g, o.mat("plastic", i ? 10103840 : 10366231), a.map(([x, u]) => [L1(x), -b1(u)]), .002, [0, .03, 0], 0, .002);
        f.rotation.x = -u0, o.rod("brass", _1, [L1(i ? 474 : 127), .031, b1(921)], [L1(i ? 474 : 127), .033, b1(921)], .019, 15)
    }
    const e = (i, a, r = .003) => P0(o.g, t, i.map(([l, f]) => [L1(l), a, b1(f)]), r, .022, 6),
        n = [
            [29, 778],
            [29, 253],
            [52, 166],
            [111, 102],
            [216, 55],
            [347, 41],
            [468, 57],
            [554, 86],
            [610, 136],
            [624, 232],
            [624, 1148]
        ];
    for (const i of [.012, .03]) e(n, i);
    for (const [i, a] of [n[0], n[2], n[4], n[7], n[9], n[10],
            [554, 811],
            [557, 462],
            [545, 263],
            [502, 151]
        ]) Et(o, i, a);
    for (const i of [5, 51]) {
        const r = [
            [112, 482],
            [125, 390],
            [112, 291],
            [140, 182],
            [197, 138],
            [258, 102],
            [378, 96],
            [453, 122]
        ].map(([l, f], x) => [L1(l + i * (x < 4 ? 1 : 0)), .019 + .0076 * x, b1(f + i * (x < 4 ? 0 : 1))]);
        $1(o, t, r, .0034, 36, 6);
        for (const l of [1, 3, 5, 7]) {
            const [f, x, u] = r[l];
            T0(o, t, [f, .003, u], [f, x, u], .0027, 7)
        }
    }
    for (const i of [
            [
                [54, 818],
                [52, 998],
                [207, 1087]
            ],
            [
                [548, 818],
                [549, 998],
                [396, 1087]
            ],
            [
                [169, 483],
                [207, 569]
            ],
            [
                [518, 454],
                [455, 501]
            ],
            [
                [521, 588],
                [486, 716],
                [448, 788]
            ]
        ]) {
        for (const a of [.014, .026]) e(i, a);
        for (const [a, r] of i) Et(o, a, r)
    }
    for (const i of e0) {
        const a = L1(i < 0 ? 43 : 559);
        o.box("plastic", 13515047, a, .016, b1(645), .012, .03, .184);
        for (let r = 0; r < 3; r++) {
            const l = b1(579 + r * 62);
            o.box("plastic", D0, a - .011 * i, .021, l, .014, .032, .049), G(o, c, a - .0184 * i, .029, l, .003, .008, .027)
        }
    }
    for (let i = 0; i < 4; i++) {
        const a = L1(182 + i * 56);
        o.box("oxide", y0, a, .012, b1(202), .054, .02, .018), o.box("plastic", 15255923, a, .026, b1(204), .042, .034, .017), o.box("paint", B1, a, .029, b1(213), .023, .017, .002)
    }
    G(o, t, .251, .023, .163, .006, .046, .855), G(o, t, .321, .023, .169, .008, .046, .875), o.box("rubber", x0, -.027, .001, .568, .541, .004, .109), G(o, t, -.027, .009, .516, .548, .02, .009), G(o, t, -.027, .011, .619, .548, .019, .01), H0(o, "guide", -.122, .0052, .571, .177, .084, U0(o, "paper", D0, {
        roughness: .65
    }), 0, -u0, .017), H0(o, "price", .157, .0052, .569, .133, .06, U0(o, "paper"), 0, -u0, -.034);
    const s = .286;
    U2(o, j0(o, no), s, .019, .436, .018, .018, .018, 22), T0(o, t, [s, .017, .457], [s, .017, .65], .006, 10), o.rod("rubber", x0, [s, .017, .455], [s, .017, .466], .016, 16), P0(o.g, t, Array.from({
        length: 143
    }, (i, a) => [s + .012 * n0(a * .51), .017 + .012 * C(a * .51), .471 + 94e-5 * a]), .00136, 0, 5);
    for (let i = 0; i < 3; i++) {
        const a = .074 * i - .114;
        o.rod("steel", Q0, [a, .003, -.6], [a, .022, -.6], .009, 10), U2(o, c, a, .023, -.6, .013, .012, .013, 10)
    }
}

function C5(o) {
    const t = o.mat("glass", 10336949, {
        opacity: .093,
        roughness: .079,
        map: "/nocturne/hall-verriere.webp",
        normalMap: "/nocturne/hall-verriere-n.webp",
        bump: .053,
        side: b0
    });
    I1(o, t, 0, Xo, .008, .676, 1.294, 0, -u0).name = "Broken cover glass";
    const c = o.kit.rng(334822),
        e = o.mat("glass", 13033196, {
            opacity: .251,
            roughness: .142,
            side: b0
        }),
        n = o.mat("matte", 4274994, {
            roughness: .61
        }),
        s = o.mat("metal", 12831689, {
            metalness: .71,
            roughness: .231
        });

    function i(a, r, l, f, x = !1) {
        const u = x ? 5 : 10;
        let b = a,
            d = r;
        for (let p = 0; p < u; p++) {
            const m = l + (c() - .5) * .505,
                h = f / u,
                k = b + h * n0(m),
                y = d + h * C(m);
            if (e2(k) > .334 || e2(y) > .62) break;
            const v = (x ? 45e-5 : .00134) * (1 - .69 * p / u),
                z = p % 3 ? s : n;
            w(o.g, z, 1, 1, (j, $) => [
                [b + (k - b) * j + v * C(m) * $, Xo + .001 + 46e-5 * $, d + (y - d) * j - v * n0(m) * $], j, $
            ]), !x && p > 1 && p < 7 && c() > .733 && i(b, d, m + (c() > .5 ? .41 : -.73), f * (.074 + .15 * c()), !0), b = k, d = y
        }
    }
    for (const [a, r, l, f] of [
            [.174, .397, .302, 13],
            [-.064, .207, .19, 9]
        ]) {
        for (let x = 0; x < f; x++) i(a, r, c0 * (x + c() * .65) / f, (.19 + .81 * c()) * l);
        for (let x = 0; x < 16; x++) {
            const u = x / 16 * c0,
                b = .004 + .013 * c();
            P0(o.g, e, [
                [a, Xo + .002, r],
                [a + b * n0(u), Xo + .0026, r + b * C(u)]
            ], 71e-5, 0, 4)
        }
    }
    for (let a = 0; a < 94; a++) {
        const r = (c() - .5) * .66,
            l = (c() - .5) * 1.227,
            f = 83e-5 + .00185 * c() ** 2;
        U2(o, e, r, Xo + 31e-5, l, f, f * .651, f * .97, 5).userData.noShadow = !0
    }
}

function Q5(o) {
    const t = j0(o);
    G(o, t, 0, .724, .709, .686, .322, .032);
    const c = F(o, 0, .726, .729);
    l1(c, c.mat("iron", y0), -.029, 0, 0, .363, .258, .019, .021), l1(c, j0(c, 11184545), -.029, 0, .015, .322, .211, .012, .012);
    for (const n of e0) {
        const s = -.03 + n * .076;
        c.box("rubber", x0, s, .019, .023, .094, .123, .012), c.box("chrome", Q0, s, .056, .031, .067, .028, .009), c.box("iron", x0, s, .056, .036, .05, .004, .002), G(c, X1(c, O2, 3.3), s, .002, .033, .052, .044, .008), c.box("matte", x0, s, -.075, .026, .067, .027, .02);
        for (const i of e0) N0(c, s + i * .052, .079, .023, .004)
    }
    c.rod("chrome", Q0, [-.029, 0, .018], [-.029, 0, .037], .02, 16), c.box("rubber", x0, -.029, 0, .038, .007, .02, .002);
    const e = F(c, .286, .041, 0);
    for (const [n, s, i, a, r] of [
            [-.007, .018, .044, "oxide", y0],
            [.018, .032, .035, "chrome", Q0],
            [.032, .068, .017, "rust", ie],
            [.068, .139, .01, "chrome", no],
            [.131, .144, .022, "steel", y0],
            [.144, .184, .037, "chrome", Q0],
            [.183, .188, .035, "metal", 11379605]
        ]) e.rod(a, r, [0, 0, n], [0, 0, s], i, 24);
    for (let n = 0; n < 6; n++) d0(e, e.mat("steel", Q0), 0, 0, .145 + .0069 * n, .037, .002);
    for (const n of e0) {
        const s = n * .361;
        o.rod("steel", Q0, [s, .776, .461], [s + n * .015, .776, .461], .027, 20), o.rod("plastic", B1, [s + n * .014, .776, .461], [s + n * .023, .776, .461], .021, 20)
    }
    c.rod("paint", B1, [-.282, .032, .003], [-.282, .032, .041], .028, 20), d0(c, c.mat("steel", Q0), -.282, .032, .028, .028, .004)
}

function I5(o) {
    const t = F(o, 0, 0, -.72),
        c = j0(o);
    G(t, z0(o, "wood", "theatre/house-oak", c1, .73), 0, 1.457, 0, .775, .731, .213), G(t, c, 0, 1.463, .111, .781, .726, .018), t.box("rubber", x0, 0, 1.468, .128, .73, .676, .015), H0(t, "coast", 0, 1.469, .136, .704, .648, U0(t, "paint", 16775660, {
        emission: .341,
        roughness: .27
    }));
    for (const s of e0) {
        const i = s * .375;
        G(t, c, i, 1.46, .136, .028, .732, .055), G(t, c, 0, 1.46 + s * .354, .136, .744, .026, .057);
        for (const a of [1.124, 1.392, 1.732, 1.794]) N0(t, i, a, .164);
        H0(t, "wave", s * .388, 1.464, 0, .195, .687, U0(o), s * u0)
    }
    const e = F(t, .173, 1.237, .141);
    l1(e, e.mat("iron", 2695451), 0, 0, 0, .309, .096, .008, .01, .0012), H0(e, "score", 0, 0, .0066, .281, .073, U0(e, "light", 16777215, {
        emission: 8.81,
        finish: 18
    }));
    const n = t.mat("glass", 13031633, {
        opacity: .094,
        map: "/marees/tower-rain.webp",
        roughness: .103
    });
    I1(t, n, 0, 1.466, .155, .718, .673);
    for (const s of [-.244, -.013, .228]) T0(t, X1(t, O2, 3.76), [s - .021, 1.112, .163], [s + .021, 1.112, .163], .005, 8)
}

function _5(o) {
    const n = F(o, -14.165, 0, -11.247, -.086);
    o.block(-14.165, -11.247 + .01, .785, 1.698, -.086, 0, 1.84), o.block(-14.165 + .282 * n0(-.086) + .84 * C(-.086), -11.247 + .84 * n0(-.086) - .282 * C(-.086), .133, .204, -.086, 0, .91);
    const s = F(n, 0, .926, 0, 0, .141),
        i = j0(o);
    n.box("pine", c1, 0, .565, 0, .695, .062, 1.409);
    for (const a of e0) {
        for (const x of e0) {
            const u = [a * .352, .023, x * .649],
                b = [a * .331, .645, x * .571];
            T0(n, i, u, b, .026, 10), n.rod("rubber", 2367003, [u[0], 0, u[2]], [u[0], .024, u[2]], .036, 12), G(n, i, a * .342, .581, x * .567, .046, .191, .057).rotation.x = .076 * x;
            for (const d of [.569, .665]) n.rod("steel", Q0, [a * .354, d, x * .567], [a * .373, d, x * .567], .009, 8)
        }
        const r = F(n, a * .346, 0, 0, a * u0),
            l = [
                [-.708, .551],
                [.708, .551],
                [.708, 1.017 + a * .099],
                [-.708, 1.017 - a * .099]
            ];
        vt(r.g, r.mat("oxide", 9331769), l, .027, [0, 0, 0], 0, .003);
        const f = vo("pin");
        w(r.g, U0(r), 12, 2, (x, u) => {
            const b = .708 * (2 * x - 1);
            return [
                [b, .564 + u * (.441 + b * a * .141), .017], f[0] + x * f[2], f[1] + u * f[3]
            ]
        }), G(r, i, 0, .555, .015, 1.431, .026, .024);
        for (const x of [.587, .7])
            for (const u of [-.672, .672]) N0(r, u, x, .019);
        G(s, i, .345 * a, .086, .003, .034, .046, 1.421), G(s, i, .324 * a, .097, .003, .016, .018, 1.396), G(s, s.mat("iron", y0), .333 * a, .043, .005, .014, .083, 1.38);
        for (let x = 0; x < 7; x++) {
            const u = F(s, .345 * a, .108, -.558 + x * .184, 0, -u0);
            N0(u, 0, 0, 0, .0048)
        }
    }
    n.box("paint", c1, 0, .838, -.679, .69, .518, .037), G(s, z0(o, "wood", "theatre/house-oak", D0, 1.41), 0, -.036, 0, .671, .07, 1.39);
    for (const a of e0) G(s, i, 0, .064, .67 * a, .683, .087, .078);
    G(s, i, 0, .077, .697, .737, .049, .048), G(s, s.mat("rubber", c1), 0, .042, .633, .642, .077, .017), I5(n), Q5(n), V5(s), C5(s), $1(n, n.mat("rubber", c1), [
        [.211, .675, -.68],
        [.271, .325, -.803],
        [.383, .012, -.863],
        [.542, .007, -.948],
        [.747, .01, -.931],
        [.851, .287, -1.136],
        [.859, .422, -1.187]
    ], .006, 28, 5)
}
const f4 = [
    [.309, .065],
    [.332, .096],
    [.343, .708],
    [.405, .732],
    [.453, .843],
    [.453, .892],
    [.442, .908],
    [.273, 1.026],
    [.146, 1.711],
    [.298, 1.773],
    [.307, 1.794],
    [.254, 1.948],
    [.232, 1.963],
    [-.424, 1.963]
];

function G5(o, t, c) {
    const e = F(o, .342 * c, 0, 0, c * u0),
        n = t ? "tuna" : "diver",
        s = [
            [-.424, .065], ...f4
        ].map(([y, v]) => [-y * c, v]),
        i = z0(e, "wood", "theatre/house-oak", 9466963, 1.14);
    vt(e.g, i, s, .023, [0, 0, 0], 0, .0036);
    const [a, r, l, f] = vo(n), x = f4.slice(1, -1), u = U0(e, "paint", t ? 15653825 : 15719357, {
        roughness: .348
    }), b = (y, v) => [-y * c, v, .0162], d = [], p = [], m = [];
    for (const [y, v] of x) {
        for (const j of [-.424, y]) {
            const $ = (j + .424) / .877,
                S = t ? 1 - $ : $,
                T = K1(.003, s2(.997, (v - .388) / 1.573));
            d.push(...b(j, v)), p.push(a + S * l, r + T * f)
        }
        const z = d.length / 3 - 2;
        z > 0 && m.push(z - 2, z - 1, z, z, z - 1, z + 1)
    }
    c > 0 && m.reverse();
    const h = new Mt;
    h.setAttribute("position", new o2(d, 3)), h.setAttribute("uv", new o2(p, 2)), h.setIndex(m), h.computeVertexNormals(), U1(e.g, u, h).name = t ? "Espadon · sérigraphie" : "Ressac · sérigraphie";
    const k = z0(e, "paint", "surface/paint", wo, 1.372);
    G(e, k, -c * -.046, .279, .018, .749, .423, .005), e.box("paint", D0, -c * -.046, .443, .021, .748, .018, .002), e.box("paint", 12093247, -c * -.046, .411, .021, .747, .009, .002);
    for (const y of [-.298, .313])
        for (const v of [.123, .447, 1.855]) - c * y > .18 && v > 1 || N0(e, y, v, .021, .006);
    for (const [y, v, z] of [
            [.016, .0085, j0(o, 12038038)],
            [.005, .009, o.mat("rubber", x0)]
        ]) P0(e.g, z, [...s, s[0]].map(([j, $]) => [j, $, y]), v, .015, 7)
}

function F5(o, t) {
    const c = F(o, 0, 1.373, .198, 0, -.184),
        e = z0(c, "plastic", "surface/paint", 3156522, .91, .235, {
            roughness: .285
        }),
        n = j0(c, 8415316);
    l1(c, e, 0, 0, -.065, .651, .684, .042, .095, .006);
    const s = l1(c, n, 0, .002, -.006, .583, .511, .047, .025, .004);
    s.name = "Bombé · encadrement du tube", l1(c, c.mat("rubber", 1052432), 0, .003, .008, .555, .49, .038, .019);
    const [i, a, r, l] = vo("crt"), f = t ? c.mat("frost", 2700086, {
        roughness: .248
    }) : U0(c, "light", 16777215, {
        emission: 3.34,
        finish: 34,
        roughness: .196,
        bump: .03
    });
    for (const [x, u] of [
            [0, f],
            [.002, c.mat("glass", 9873060, {
                map: "/nocturne/hall-verriere.webp",
                normalMap: "/nocturne/hall-verriere-n.webp",
                bump: .085,
                opacity: t ? .31 : .176,
                roughness: .143
            })]
        ]) w(c.g, u, 24, 20, (b, d) => {
        const p = 2 * b - 1,
            m = 2 * d - 1,
            h = K1(0, e2(m) - .851) / .149,
            k = [.261 * p * (1 - .034 * m * m - .056 * h * h), .005 + .218 * m * (1 - .048 * p * p), .019 + x + .043 * (1 - .471 * p * p - .507 * m * m)],
            y = .98 - .205 * p * p - .174 * m * m;
        return [k, x ? b : i + r * b, x ? d : a + l * d, [y, y, y]]
    }).name = t ? "Espadon · tube éteint" : "Ressac · retour de trame";
    for (const x of e0) {
        for (const u of e0) N0(c, .295 * x, .289 * u, -.01, .006);
        for (let u = 0; u < 8; u++) c.box("rubber", x0, .061 * x + x * .018 * u, -.287, -.012, .008, .039, .005)
    }
}

function Z5(o, t) {
    const c = F(o, 0, .96, .357, 0, -.969),
        e = z0(c, "paint", "theatre/house-oxide", t ? 8693926 : 7971735, 1.16, .914, {
            roughness: .266
        });
    G(c, e, 0, 0, -.023, .653, .223, .048), G(c, j0(c), 0, -.111, -.002, .668, .021, .032);
    for (const i of e0)
        for (const a of e0) N0(c, i * .282, a * .078, .001);
    for (let i = 0; i < 3; i++) {
        const a = .034 + i * .066,
            r = i === 1 ? .021 : .008;
        c.rod("rubber", x0, [a, r, .001], [a, r, .012], .026, 18), d0(c, c.mat("metal", y0), a, r, .014, .021, .0034), c.rod("plastic", [B1, 14059042, 2963517][i], [a, r, .009], [a, r, .022], .019, 18)
    }
    c.rod("steel", Q0, [-.134, -.008, .001], [-.134, -.008, .009], .057, 18);
    const n = c.mat("rubber", x0);
    for (let i = 0; i < 4; i++) d0(c, n, -.134, -.008, .009 + .006 * i, .043 - .0063 * i, .004, "z", 18, 5);
    const s = t ? [-.187, .006, .105] : [-.111, .025, .132];
    T0(c, j0(c), [-.134, -.008, .013], s, .0089, 12), U2(c, c.mat("vinyl", t ? 2368291 : 12986135, {
        roughness: .176
    }), ...s, .036, .036, .036, 20);
    for (let i = 0; i < 2; i++) {
        const a = -.245 + i * .025;
        c.rod("metal", c1, [a, .04, .001], [a, .04, .016], .009, 10), c.rod("plastic", D0, [a, .04, .016], [a, .04, .019], .006, 9)
    }
    H0(c, "start", -.234, .005, .002, .078, .037)
}

function N5(o, t) {
    const c = F(o, 0, .462, .346),
        e = z0(c, "iron", "theatre/house-oxide", 7757129, .847, .913);
    l1(c, e, 0, 0, 0, .339, .371, .023, .022, .004), l1(c, c.mat("metal", c1), 0, 0, .015, .313, .349, .017, .007);
    for (const n of e0) {
        c.box("paint", 3946805, .079 * n, .058, .022, .135, .178, .009), c.box("rubber", x0, .079 * n, .095, .029, .073, .064, .012);
        const s = t ? c.mat("plastic", 7950380) : X1(c, O2, .843, 34);
        G(c, s, .079 * n, .099, .037, .059, .046, .006), c.box("iron", x0, .079 * n, .099, .041, .039, .005, .002), c.box("oxide", y0, .079 * n, .01, .034, .058, .029, .016), c.box("rubber", x0, .079 * n, -.104, .022, .107, .079, .011), c.box("metal", Q0, .079 * n, -.079, .039, .087, .015, .025), N0(c, n * .15, -.153, .021), N0(c, n * .15, .15, .021)
    }
    if (c.rod("brass", _1, [0, -.049, .021], [0, -.049, .035], .015, 16), c.box("matte", x0, 0, -.049, .035, .005, .019, .001), t) {
        H0(c, "sticker", .012, .081, .05, .255, .094, U0(c, "paper"), 0, 0, .135);
        for (const n of e0) c.box("paper", 12755823, n * .103, .082 + n * .015, .051, .016, .133, .001).rotation.z = .101 * n
    } else H0(c, "price", .237, .082, .002, .105, .049)
}

function x4(o, t, c) {
    const e = c ? -.046 : .027,
        n = -11.963,
        s = F(o, t, 0, n, e);
    s.g.name = c ? "Espadon" : "Ressac", o.block(t, n, .742, .907, e, 0, 2);
    const i = z0(o, "paint", "surface/paint", c ? 3167057 : 5457468, 1.163, .63);
    G(s, i, 0, .441, -.041, .659, .738, .742), s.box("oxide", y0, 0, .047, -.045, .636, .089, .709), G(s, z0(s, "wood", "theatre/house-oak", 6312768, 1.23), 0, 1.31, -.236, .66, 1.255, .345), G(s, i, 0, 1.938, -.081, .662, .043, .694), s.box("rubber", x0, 0, .811, .256, .657, .161, .37), s.box("paint", 2703422, 0, .749, .334, .661, .176, .183), s.box("oxide", y0, 0, .864, .425, .664, .09, .047);
    for (const r of e0) {
        G5(s, c, r);
        for (const l of [.146, .661, 1.833]) s.rod("metal", y0, [r * .319, l, -.294], [r * .359, l, -.294], .009, 8);
        for (const l of e0) s.rod("rubber", x0, [r * .279, 0, l * .252], [r * .279, .047, l * .252], .032, 8);
        s.box("oxide", y0, 0, .181 + .499 * (r > 0 ? 1 : 0), .333, .657, .022, .026)
    }
    s.box("iron", 1908765, 0, 1.837, .086, .66, .189, .398);
    const a = F(s, 0, 1.87, .279, 0, -.31);
    G(a, j0(a), 0, 0, -.007, .681, .179, .038), H0(a, c ? "espadon" : "ressac", 0, 0, .013, .624, .133, U0(s, "paint", 16770766, {
        emission: c ? 0 : .146
    }));
    for (const r of e0) G(a, j0(s), 0, .079 * r, .017, .687, .015, .022), N0(a, .326 * r, 0, .014);
    F5(s, c), Z5(s, c), N5(s, c), $1(s, s.mat("rubber", x0), [
        [.304, .427, -.381],
        [.358, .119, -.405],
        [.406, .01, -.39],
        [.511, .007, -.356],
        [.51, .007, -.143],
        [.471, .006, -.209],
        [.456, .41, -.412]
    ], .005, 37, 5)
}

function u4(o, t, c, e) {
    const n = F(o, t, 0, c);
    o.block(t, c, .433, .432, 0, 0, e);
    const s = j0(n, 12627352);
    for (let a = 0; a < 4; a++) {
        const r = Z0 * .25 + a * u0,
            l = n0(r),
            f = C(r),
            x = [.205 * l, .023, .205 * f];
        T0(n, s, x, [.131 * l, e - .081, .131 * f], .013, 10), n.rod("rubber", x0, [x[0], 0, x[2]], x, .019, 10)
    }
    d0(n, s, 0, e * .36, 0, .186, .011, "y", 32, 6), d0(n, s, 0, e - .12, 0, .139, .009, "y", 29), n.rod("oxide", y0, [0, e - .084, 0], [0, e - .062, 0], .204, 27), d0(n, s, 0, e - .062, 0, .212, .014, "y", 38, 7);
    const i = t3(o);
    a1(n, i, 0, e, 0, [
        [.202, -.064],
        [.212, -.053],
        [.218, -.044],
        [.218, -.023],
        [.215, -.011],
        [.204, -.004],
        [.177, -.001],
        [.117, .002],
        [.067, -.001],
        [.001, -.003]
    ], 36), d0(n, i, 0, e - .012, 0, .216, .003, "y", 39);
    for (let a = 0; a < 9; a++) {
        const r = c0 * a / 9;
        T0(n, s, [.207 * n0(r), e - .058, .207 * C(r)], [.228 * n0(r), e - .058, .228 * C(r)], .005, 7)
    }
}

function E5(o) {
    const t = F(o, -12.703, 2.4, -12.342),
        c = j0(o);
    t.rod("oxide", y0, [0, 0, -.082], [0, 0, .015], .34, 54), T0(t, c, [0, 0, .011], [0, 0, .031], .345, 64), t.rod("rubber", x0, [0, 0, .03], [0, 0, .04], .328, 64);
    const e = new X4(.318, 64),
        n = e.attributes.uv,
        [s, i, a, r] = vo("dial");
    for (let p = 0; p < n.count; p++) n.setXY(p, s + a * n.getX(p), i + r * n.getY(p));
    U1(t.g, U0(t, "paint", no, {
        roughness: .508
    }), e, [0, 0, .042]), d0(t, c, 0, 0, .048, .327, .013, "z", 64, 7);
    const l = F(t, 0, 0, .051, 0, 0, 2.004),
        f = F(t, 0, 0, .056, 0, 0, 2.35);
    l.box("iron", x0, 0, .049, 0, .019, .241, .004), f.box("iron", x0, 0, .092, 0, .009, .324, .003), t.rod("brass", _1, [0, 0, .044], [0, 0, .068], .018, 16);
    const x = X1(t, I4, 8.35, 33),
        u = Array.from({
            length: 31
        }, (p, m) => {
            const h = 1.473 + m / 30 * 3.86;
            return [.013 + .09 * n0(h), .093 + .09 * C(h), .084]
        }),
        b = Array.from({
            length: 26
        }, (p, m) => {
            const h = -1.87 - m / 25 * 2.03;
            return [.089 + .096 * n0(h), .115 + .096 * C(h), .084]
        });
    $1(t, x, [...u, ...b, u[0]], .006, 53, 7);
    for (let p = 0; p < 3; p++) {
        const m = Array.from({
            length: 32
        }, (h, k) => [-.171 + k * .011, -.038 - .028 * p + .011 * C(Z0 * 6 * k / 31), .085]);
        P0(t.g, x, m, .005, 0, 6)
    }
    const d = Array.from({
        length: 22
    }, (p, m) => {
        const h = 2.61 + m * .043;
        return [.289 * n0(h), .289 * C(h), .077]
    });
    P0(t.g, X1(t, 16728651, 5.13, 32), d, .006, 0, 6);
    for (const [p, m] of [u[0], u.at(-1), d[0], d.at(-1), [-.169, -.096],
            [.17, -.094]
        ]) t.rod("ceramic", c1, [p, m, .041], [p, m, .079], .009, 8);
    $1(t, t.mat("rubber", x0), [
        [0, .313, -.023],
        [.022, .374, -.036],
        [.091, .403, -.068],
        [.247, .424, -.07]
    ], .006, 15)
}

function R5(o) {
    x4(o, -12.727, !1), x4(o, -11.634, !0), u4(o, -12.736, -11.042, .726), u4(o, -11.489, -11.072, .585), E5(o)
}
const _0 = (o, t, c = .002, e = 10258790, n = 4) => {
        P0(o.g, o.mat("fabric", e), t, c, 0, n)
    },
    T2 = o => {
        const t = new k2(o.map(c => new x2(...c)));
        return c => t.getPoint(K1(0, s2(1, c))).toArray()
    },
    un = (o, t = 14536891) => o.mat("fabric", t, {
        map: "/nocturne/arcade-coverlet.webp",
        normalMap: "/surface/fabric-n.webp",
        bump: .79,
        size: .723,
        repeat: !0,
        side: 2
    }),
    j1 = (o, t = 14600343) => z0(o, "fabric", "surface/fabric", t, .831, .68, {
        side: 2
    }),
    d2 = (o, t) => Array.from({
        length: o + 1
    }, (c, e) => t(e / o)),
    l3 = o => (o = s2(1, K1(0, o)), o * o * (3 - 2 * o));

function b4(o, t, c, e, n, s, i, a) {
    w(o.g, t, s, i, (f, x) => {
        const u = c(f, x),
            b = .86 + .14 * C(23 * x + 4 * f) * C(9 * f + 4 * x);
        return [u, f * e, x * n, [b, b, b]]
    }, !0), _0(o, d2(s, f => c(f, 1)), .0032);
    for (const f of [0, 1]) _0(o, d2(i, x => c(f, x)), .0031, 7757895);
    const r = o.kit.rng(2507),
        l = [13217408, 9664603, 4082777, 2770268];
    for (let f = 0; f < a; f++) {
        const x = (f + r()) / a,
            [u, b, d] = c(x, 1),
            p = s2(b - .006, .018 + .054 * r()),
            m = (r() - .5) * .017,
            h = l[Math.floor(r() * 4)];
        p > .005 && _0(o, [
            [u, b, d],
            [u + m, b - p * .47, d + .009 * r()],
            [u + .83 * m, b - p, d - .011 + .02 * r()]
        ], .0013 + 7e-4 * r(), h)
    }
}

function W5(o) {
    const t = un(o, 14139305),
        c = F(o, -.702, 0, 0);
    for (let s = 0; s < 2; s++) {
        const i = T2([
            [0, .503, .21],
            [0, .54, .27],
            [.03, .582, .426],
            [0, .52, .515],
            [0, .489, .607]
        ]);
        b4(c, t, (r, l) => {
            const [f, x, u] = i(l);
            return [f + .59 * (r - .5) + .028 * n0(l * 11 + s) + .02 * s, x + .035 * s + .018 * C(r * 26 + l * 12) + .025 * C(16 * l + 5 * r) + .008 * n0(r * 22 - l * 14), u + .025 * C(7 * r + s)]
        }, .68, .62, 28, 21, 0)
    }
    const e = T2([
        [-.017, .568, .237],
        [-.046, .721, .284],
        [-.011, .68, .398],
        [.033, .592, .32],
        [.008, .579, .457],
        [.038, .657, .562],
        [.017, .572, .648],
        [-.008, .52, .76],
        [-.024, .406, .797],
        [-.034, .251, .794],
        [-.065, .104, .802]
    ]);
    b4(c, t, (s, i) => {
        const [a, r, l] = e(i), f = C(s * 21 + i * 3.1) + .59 * C(s * 33 - i * 5.7) + .42 * n0(s * 41 + i * 15), x = C(17 * i + 4.4 * s) + C(28 * i - 9 * s), u = l3((i - .59) * 6);
        return [a + (s - .5) * (.646 + .037 * C(i * 16)) + .019 * n0(10 * s + 13 * i) + .014 * C(25 * i - 6 * s), r + (.034 * f + .032 * x) * (1 - u) + .017 * C(11 * s + 3 * i) + .134 * (s - .597) ** 2 * u, l + .011 * x + .019 * n0(s * 8 - 4 * i) + .027 * f * (.21 + u * .79)]
    }, .796, 1.52, 49, 56, 81)
}

function d4(o, t, c, e, n, s, i) {
    const a = o.kit.rng(i),
        r = o.mat("vinyl", 7804686, {
            side: 2
        }),
        l = j1(o, 10187066),
        f = 14,
        x = d2(f, u => {
            const b = .027 + .973 * C(Math.PI * u),
                d = c + b * s * (.18 + a() * .24);
            return [t + (u - .5) * n, d, b * s * (.3 + a() * .78), a() * .005 + .001]
        });
    w(o.g, l, f, 1, (u, b, d) => {
        const [p, m, h] = x[d];
        return [
            [p, m - h * (1 - b), e], p, m - h * (1 - b)
        ]
    }), w(o.g, r, f, 1, (u, b, d) => {
        const [p, m, h, k] = x[d];
        return [
            [p, m - h * (.69 + .66 * b), e + k * (1 + b)], p, m - h * b
        ]
    }), _0(o, x.map(([u, b, d, p]) => [u, b - d * .77, e + p]), .0014, 3872781);
    for (let u = 2; u < f - 1; u += 2) {
        const [b, d, p] = x[u];
        _0(o, [
            [b, d - p * .6, e + .002],
            [b + .003, d - p * 1.41, e + .014],
            [b - .001, d - 1.6 * p - .012 * a(), e + .01]
        ], .0011)
    }
}

function H5(o) {
    const t = F(o, -12.855, 0, -7.803, Math.PI),
        c = j0(o, 11378832),
        e = t3(o, 10692896),
        n = t3(o, 7740181);
    o.block(-12.855, -8.156, 2.284, .71, 0, 0, 1.25), G(t, z0(o, "wood", "theatre/house-oak", 3549990, 1.36), 0, .193, .341, 2.217, .352, .64), t.box("pine", 3680296, 0, .734, .082, 2.243, .973, .13), G(t, e, 0, .781, .123, 2.249, .86, .152), G(t, e, 0, .39, .395, 2.246, .143, .574), G(t, c, 0, .052, .372, 2.24, .036, .604), G(t, c, 0, .322, .389, 2.221, .015, .59);
    const s = T2([
            [0, .344, .682],
            [0, .39, .701],
            [0, .439, .694],
            [0, .46, .66],
            [0, .467, .54],
            [0, .458, .391],
            [0, .454, .185]
        ]),
        i = T2([
            [0, .432, .268],
            [0, .53, .259],
            [0, .861, .23],
            [0, 1.139, .205],
            [0, 1.213, .18],
            [0, 1.227, .113],
            [0, 1.225, .074]
        ]),
        a = 15,
        r = .15,
        l = (f, x, u, b) => {
            const d = (b ? i : s)(u),
                p = (f + x - a / 2) * r,
                m = l3(b ? (u - .52) * 2.1 : (u - .106) * 2.84),
                h = Math.pow(K1(0, C(x * Math.PI)), .54),
                k = (.027 + .005 * n0(f * 36 + u * 5)) * h - .005 + .003 * C(p * 59 + u * 17) * (1 - h),
                y = b ? .006 * C(p * 16 + u * 8) : .007 * C(p * 11 + u * 4.3),
                v = .003 * C(24 * x + 5 * f + 2 * u) * n0(u * 43) * (.26 + .74 * (1 - h));
            return [p, d[1] + k * m + (b ? 0 : y) + v, d[2] + k * (1 - m) + (b ? y : 0) + v]
        };
    for (const f of [!0, !1]) {
        for (let x = 0; x < a; x++) w(t.g, e, 9, 16, (u, b) => {
            const d = l(x, u, b, f),
                p = .632 + .368 * Math.pow(C(u * Math.PI), .26);
            return [d, d[0], (f ? .93 : .63) * b + .12 * n0(x * 7), [p, p, p]]
        }), P0(t.g, n, d2(15, u => l(x, 0, u, f)), .0034, 0, 4);
        for (const x of e0) {
            const u = x < 0 ? 0 : 1,
                b = x < 0 ? 0 : a - 1,
                d = d2(21, p => l(b, u, p, f));
            w(t.g, e, 21, 1, (p, m, h) => {
                const [k, y, v] = d[h], z = .964 * m;
                return [
                    [k, (1 - z) * y + z * (f ? .796 : .369), (1 - z) * v + z * (f ? .06 : .204)], p * .816, m * .207
                ]
            }, x > 0), P0(t.g, c, d, .005, 0, 6)
        }
    }
    for (const [f, x] of [
            [1.222, .209],
            [.467, .676],
            [.338, .695]
        ]) {
        const u = d2(90, b => [2.244 * (b - .5), f + .001 * C(b * 31), x + .0025 * C(b * 43)]);
        P0(t.g, n, u, .0051, 0, 5)
    }
    d4(t, .775, 1.044, .238, .107, .041, 652), d4(t, .483, .396, .722, .104, .039, 718);
    for (let f = 0; f < 21; f++) f === 5 || f === 17 || N0(t, (f - 10) * .103, .308, .666, .0056);
    for (const f of [-.882, .318, .941]) t.box("oxide", y0, f, .155, .662, .09, .127, .013);
    for (const f of [-.882, .318, .941])
        for (let x = 0; x < 4; x++) t.box("matte", x0, f, .115 + .025 * x, .67, .067, .012, .003);
    W5(t)
}

function et(o, t, c, e, n, s, i, a) {
    const r = F(o, c, t, .147),
        l = o.kit.rng(s),
        f = l() * 4,
        x = a ? un(r, 3753561) : j1(r, i),
        u = T2([
            [0, -e * .735, -.047],
            [0, -e * .496, -.036],
            [0, -.093, -.012],
            [0, -.013, -.009],
            [0, .008, 0],
            [0, -.008, .011],
            [0, -.076, .023],
            [0, -e * .431, .041],
            [0, -e * .71, .051],
            [0, -e, .053]
        ]),
        b = (d, p) => {
            const [m, h, k] = u(p), y = C(d * 16 + f + h * .56) + .59 * C(d * 27 - f * 1.442 + h * .99) + .26 * C(d * 49 + h * .58), v = .55 - h * 1.1;
            return [m + n * (d - .5) * (1 - .19 * h) + .014 * C(h * 13 + d * 4 + f) - .035 * h, h + .017 * C(9 * d - f) * e2(h) + .008 * C(21 * d) * e2(h), k + .02 * y * v - .017 * n0(h * 11 + d * 3.6 + f) * h]
        };
    w(r.g, x, 32, 28, (d, p) => [b(d, p), d * n * 1.19, p * e * 1.755]);
    for (const d of [0, 1]) _0(r, d2(30, p => b(p, d)), .0023, i);
    for (const d of [0, 1]) _0(r, d2(28, p => b(d, p)), .0016, i);
    for (const d of [.1, .847]) {
        const [p, m, h] = b(d, .4444444444444444), k = F(r, p, m + .015, h, 0, .137, (l() - .5) * .42);
        for (const y of e0) k.box("pine", 11699536, 0, 0, y * .008, .011, .077, .009).rotation.x = .075 * y;
        k.rod("steel", y0, [-.008, 0, 0], [.008, 0, 0], .006, 7)
    }
}

function O5(o) {
    const t = F(o, -12.415, 0, -7.796, Math.PI),
        c = n => 2.072 + .102 * n * n,
        e = d2(29, n => {
            const s = (n - .5) * 2.963;
            return [s, c(s), .147]
        });
    P0(t.g, t.mat("fabric", 11834472), e, .0033, 0, 6);
    for (const n of e0) P0(t.g, t.mat("oxide", 5981756), [
        [n * 1.479, c(1.479), 0],
        [n * 1.479, c(1.479), .149],
        [n * 1.479, c(1.479) + .036, .15]
    ], .009, .019, 7);
    et(t, c(-.162), -.162, .561, .439, 962, 15655114, !1), et(t, c(.336), .336, .408, .277, 968, 13287858, !1), et(t, c(.905), .905, .51, .406, 953, 14208444, !1), et(t, c(-.631), -.631, .636, .203, 912, 1518398, !0)
}
const g2 = (o, t = 10985103) => z0(o, "steel", "nocturne/diner-nickel", t, .354, .43, {
        roughness: .279,
        metalness: .781
    }),
    F2 = (o, t = 14074259) => z0(o, "paper", "surface/paper", t, .531, .43, {
        side: 2
    }),
    U5 = (o, t = D0) => z0(o, "ceramic", "theatre/house-glaze", t, .43, .48);

function j3(o, t, c, e, n, s, i = 0, a = 12) {
    const [r, l, f, x] = vo(t);
    w(o.g, U0(o, "paper", D0, {
        roughness: .507
    }), a, 1, (u, b) => {
        const d = s * (u - .5) + i;
        return [
            [n * C(d), c + b * (e - c), n * n0(d)], r + f * u, l + x * b
        ]
    })
}

function bn(o, t, c, e, n = 0, s = _1) {
    const i = F(o, t, c, e, n),
        a = g2(o, s);
    i.rod("brass", s, [0, 0, 0], [0, .002, 0], .0145, 22), d0(i, a, 0, .002, 0, .014, 75e-5, "y", 23, 4);
    const r = new X4(.0135, 24),
        l = r.attributes.uv,
        [f, x, u, b] = vo("token");
    for (let p = 0; p < l.count; p++) l.setXY(p, f + l.getX(p) * u, x + l.getY(p) * b);
    const d = new qt(r, U0(i, "brass", 15256995, {
        metalness: .67
    }));
    d.rotation.x = -u0, d.position.y = .0021, i.g.add(d)
}

function K5(o, t, c, e, n, s, i, a, r, l = !1) {
    const f = F(o, t, c, e, n),
        x = F2(o, 14664855);
    G(f, x, 0, i * .5, 0, s - .006, i - .002, a - .006);
    for (const u of [7e-4, i - 7e-4]) G(f, F2(f, r), 0, u, 0, s, .0014, a);
    G(f, F2(f, r), -s / 2 + .001, i * .5, 0, .0036, i, a), l && H0(f, "book", 0, i + 3e-4, 0, s, a, U0(f, "paper", no), 0, -u0);
    for (let u = 1; u < 5; u++) G(f, F2(f, [12627342, 12625794][u % 2]), 0, u * i / 5, 0, s - .005, 63e-5, a - .0038);
    for (const u of e0) f.box("gold", _1, -s / 2 - .001, i * .5, u * a * .36, 6e-4, i * .86, .004)
}

function J5(o, t, c, e, n) {
    const s = F(o, t, c, e, n),
        i = g2(s, 12420949);
    d0(s, i, 0, .001, 0, .009, .0018, "y", 17, 5), G(s, i, 0, .001, .024, .005, .0027, .034);
    for (const a of [.037, .031]) G(s, i, .004, .001, a, .0085, .0029, .0038)
}

function w5(o) {
    const t = F(o, -12.722, .492, -8.355, 2.638),
        c = o.mat("paper", no, {
            map: "/nocturne/arcade-pages.webp",
            side: 2
        }),
        e = F2(o),
        n = .129,
        s = .178;
    for (const i of e0) {
        G(t, F2(t, 8865316), i * (n + .005) * .5, .0015, 0, n + .005, .0026, s + .009), G(t, e, i * .0633, .0075, 0, .125, .01, s);
        const a = (r, l, f = 1) => [i * (8e-4 + r * n), .009 + .004 * (1 - r) + .004 * f + .017 * Math.pow(C(Z0 * (r + .01) * .96), .71) * f + .0055 * n0(l * 5 + i) * r * r * f, (l - .5) * s + .0012 * f * C(r * 7)];
        w(t.g, c, 17, 5, (r, l) => [a(r, l), .5 + .499 * r * i, .998 - .996 * l], i > 0);
        for (const r of [0, 1]) {
            w(t.g, e, 17, 1, (l, f) => [a(l, r, f), l * n, r * s + f * .025]);
            for (let l = 1; l <= 4; l++) _0(t, Array.from({
                length: 17
            }, (f, x) => a(x / 16, r, l * .195)), 45e-5, l % 2 ? 10847841 : 10389614)
        }
        w(t.g, e, 1, 7, (r, l) => [a(1, l, r), r * .08, l * s])
    }
    bn(t, .058, .0322, -.028, .45), J5(t, -.061, .035, .01, 1.43)
}

function f3(o, t, c, e, n, s = Q0) {
    const i = F(o, t, c, e, n),
        a = s === Q0 ? g2(i, 11972257) : U5(i, s);
    a1(i, a, 0, 0, 0, [
        [.001, .002],
        [.032, .001],
        [.039, .004],
        [.041, .083],
        [.04, .086],
        [.037, .085],
        [.036, .01],
        [.001, .009]
    ], 25), P0(i.g, a, [
        [.035, .069, 0],
        [.072, .068, 0],
        [.072, .02, 0],
        [.034, .021, 0]
    ], .0048, .013, 8), d0(i, g2(i, 7953219), 0, .085, 0, .039, .0016, "y", 25, 5), i.rod("plastic", 3480591, [0, .019, 0], [0, .021, 0], .036, 24)
}

function o6(o) {
    const t = F(o, .106, 0, -.116, .38),
        c = g2(t, 12957346);
    a1(t, c, 0, 0, 0, [
        [.001, .003],
        [.094, .002],
        [.109, .007],
        [.117, .02],
        [.121, .158],
        [.125, .167],
        [.13, .168],
        [.129, .176],
        [.116, .173],
        [.114, .144]
    ], 38), d0(t, j0(t), 0, .173, 0, .126, .004, "y", 36, 6), d0(t, g2(t, 9334357), 0, .01, 0, .112, .004, "y", 33, 6);
    for (const n of e0) {
        const s = F(t, 0, .128, 0, n * u0);
        P0(s.g, c, [
            [-.032, 0, .112],
            [-.045, .017, .168],
            [.045, .017, .168],
            [.032, 0, .112]
        ], .005, .014, 7);
        for (const i of e0) G(s, c, .034 * i, -.006, .115, .021, .029, .006), N0(s, .034 * i, -.013, .12, .005)
    }
    const e = F(t, .007, .176, .003, 0, -.014, .028);
    a1(e, c, 0, 0, 0, [
        [.111, -.002],
        [.129, 0],
        [.129, .004],
        [.119, .009],
        [.076, .021],
        [.029, .025],
        [.001, .027]
    ], 39), d0(e, j0(e), 0, .003, 0, .127, .0027, "y", 34, 6), a1(e, e.mat("plastic", x0), 0, .026, 0, [
        [.01, 0],
        [.012, .011],
        [.021, .021],
        [.019, .025],
        [.002, .027]
    ], 17), T0(e, c, [0, .049, 0], [0, .055, 0], .0042, 9)
}

function t6(o) {
    const t = F(o, -.236, 0, -.102, .4),
        c = g2(t, 9471611);
    a1(t, c, 0, 0, 0, [
        [.001, .002],
        [.048, .001],
        [.062, .003],
        [.067, .023],
        [.069, .032],
        [.06, .032],
        [.052, .011],
        [.001, .011]
    ], 29), t.rod("rust", 4340016, [0, .012, 0], [0, .014, 0], .055, 24);
    for (const n of e0) {
        t.rod("steel", Q0, [-.01, .032, .066 * n], [.01, .032, .066 * n], .003, 7);
        for (let s = 0; s < 3; s++) {
            const i = F(t, s * .016 - .018, .018 + .003 * s, .024 * n, n * .73 * s);
            i.rod("paper", 11168049, [-.008, 0, 0], [.006, 0, 0], .004, 7), i.rod("paper", D0, [.006, 0, 0], [.014, 0, 0], .004, 7), i.rod("rust", x0, [.014, 0, 0], [.018, 0, 0], .0046, 7)
        }
    }
    const e = F(t, -.052, .033, 0, .142, 0, -.216);
    e.rod("paper", 11759927, [-.038, 0, 0], [-.021, 0, 0], .0041, 9), e.rod("paper", no, [-.021, 0, 0], [.02, 0, 0], .004, 9), e.rod("iron", 7630438, [.02, 0, 0], [.026, 0, 0], .0042, 9)
}

function n6(o) {
    const t = F(o, -.104, 0, .262, -1.23);
    a1(t, t.mat("glass", 11053981, {
        opacity: .43
    }), 0, 0, 0, [
        [.002, .008],
        [.033, .001],
        [.037, .008],
        [.037, .091],
        [.027, .109],
        [.026, .127],
        [.002, .127]
    ], 20), a1(t, F2(t, 13548437), 0, .006, 0, [
        [.001, 0],
        [.032, 0],
        [.033, .077],
        [.004, .078]
    ], 16), j3(t, "blue", .032, .076, .0375, 1.165);
    const c = g2(t);
    a1(t, c, 0, .12, 0, [
        [.025, 0],
        [.03, .002],
        [.03, .012],
        [.023, .018],
        [.002, .02]
    ], 20);
    for (let e = 0; e < 8; e++) {
        const n = c0 * e / 8;
        t.rod("rubber", x0, [.013 * n0(n), .138, .013 * C(n)], [.013 * n0(n), .141, .013 * C(n)], .0018, 6)
    }
}

function e6(o, t, c, e) {
    const n = F(o, t, 0, c, .51);
    for (let s = 0; s < 3; s++) w(n.g, j1(n, 15128509), 13, 11, (i, a) => {
        const r = .018 + .009 * s + .009 * C(18 * i + 5 * a + s) + .009 * n0(16 * a - 5 * i + e);
        return [
            [(i - .5) * .177 + .013 * n0(7 * a + 2 * s), r, (a - .5) * .145 + .021 * C(4 * i + 3 * a) + .014 * n0(s)], i * .176, a * .17
        ]
    }, !0)
}

function s6(o) {
    const e = F(o, -13.253, 0, -8.74),
        n = j0(e, 12367271),
        s = g2(e, 7498072);
    o.block(-13.253, -8.74, .778, .777, 0, 0, .926), a1(e, s, 0, 0, 0, [
        [.302, .002],
        [.31, .006],
        [.299, .022],
        [.177, .031],
        [.103, .054],
        [.066, .084],
        [.026, .086]
    ], 32), T0(e, n, [0, .061, 0], [0, .743, 0], .052, 21), d0(e, n, 0, .041, 0, .137, .007, "y", 28, 6);
    for (const x of [.082, .693]) d0(e, s, 0, x, 0, .052, .009, "y", 20, 6);
    a1(e, s, 0, .683, 0, [
        [.044, 0],
        [.076, .009],
        [.107, .046],
        [.168, .052],
        [.168, .073]
    ], 24);
    const i = z0(e, "ceramic", "nocturne/diner-laminate", 14664611, .82, .52, {
            roughness: .189
        }),
        a = T0(e, i, [0, .754, 0], [0, .796, 0], .396, 54);
    a.geometry = a.geometry.clone();
    const r = a.geometry.attributes.uv,
        l = a.geometry.attributes.position;
    for (let x = 0; x < r.count; x++) r.setXY(x, l.getX(x), -l.getZ(x));
    a1(e, n, 0, .773, 0, [
        [.391, -.027],
        [.403, -.023],
        [.406, -.018],
        [.406, .017],
        [.401, .023],
        [.393, .025]
    ], 54);
    for (const x of [.758, .766, .777, .786]) d0(e, n, 0, x, 0, .405, .0026, "y", 56, 5);
    const f = F(e, 0, .796, 0);
    o6(f), f3(f, -.134, 0, -.239, .609), f3(f, .231, 0, .102, -.54, 3958119), n6(f), t6(f);
    for (const [x, u, b, d] of [
            [0, 0, .032, -1.54],
            [1, .032, .024, -1.29],
            [2, .056, .021, -1.637]
        ]) K5(f, -.131 + .011 * x, u, .075 + .015 * x, d, .148, b, .209, [3678497, 6965296, 9380893][x], x === 2);
    e6(f, .058, .242, 78), w5(o)
}

function $3(o, t, c, e = 0, n = 0, s = !1) {
    const i = F(o, t, .012, c, e),
        a = [3567959, 7224345, 11117188][n % 3],
        r = o.mat("glass", a, {
            opacity: n % 3 === 2 ? .335 : .604,
            roughness: .146
        }),
        l = o.mat("ceramic", [1524021, 6107932, 7103833][n % 3]);
    a1(i, r, 0, 0, 0, [
        [.001, .006],
        [.027, 0],
        [.032, .003],
        [.034, .009],
        [.034, .113],
        [.031, .133],
        [.02, .148],
        [.014, .158],
        [.012, .192],
        [.014, .199],
        [.014, .207],
        [.011, .209],
        [.008, .208],
        [.008, .201],
        [.011, .196]
    ], 14), a1(i, l, 0, .002, 0, [
        [.002, .007],
        [.027, .001],
        [.032, .002],
        [.033, .013],
        [.003, .014]
    ], 13), d0(i, l, 0, .203, 0, .013, .0015, "y", 14, 4), n % 5 !== 3 && (j3(i, "beer", .032, .105, .0347, 1.306, 0, 7), n % 3 && i.rod("paper", 8935463, [0, .163, 0], [0, .177, 0], .0145, 12)), (n % 5 === 3 || n % 7 === 2) && i.rod("ceramic", 6702114, [0, .009, 0], [0, .05, 0], .031, 13), s && (i.g.scale.y = 1.56)
}

function p4(o, t, c = 0) {
    c === 2 && (o.g.scale.y = .845);
    const e = z0(o, "plastic", "theatre/house-oxide", t, .515, .533, {
        roughness: .347
    });
    G(o, e, 0, .007, 0, .492, .014, .327);
    for (const n of e0) {
        for (const s of e0) G(o, e, .247 * n, .124, .164 * s, .023, .24, .024);
        for (const [s, i, a, r] of [
                [0, .168 * n, n < 0 ? Z0 : 0, 6],
                [.248 * n, 0, u0 * n, 4]
            ]) {
            const l = F(o, s, 0, i, a),
                f = r === 6 ? .494 : .337;
            for (const [x, u, b] of [
                    [.016, .028, .021],
                    [.055, .022, .013],
                    [.155, .017, .013],
                    [.226, .022, .017],
                    [.243, .009, .023]
                ]) G(l, e, 0, x, 0, f, u, b);
            for (let x = 0; x <= r; x++) {
                const u = f * (x / r - .5);
                G(l, e, u, .091, 0, .009, .141, .013), x !== r / 2 && G(l, e, u, .19, .003, .012, .066, .015), (x === 1 || x === r - 1) && G(l, e, u, .122, .009, .005, .23, .015)
            }
            for (const x of e0) G(l, e, (f * .25 + .049) * x, .19, 0, f * .5 - .101, .054, .009);
            r === 6 && (G(l, e, 0, .112, .006, .164, .063, .015), H0(l, "badge", 0, .112, .014, .142, .047))
        }
    }
    for (let n = 1; n < 6; n++) G(o, e, (n - 3) * .082, .054, 0, .006, .079, .322);
    for (let n = 1; n < 4; n++) G(o, e, 0, .053, (n - 2) * .082, .479, .077, .006);
    if (c > 0) {
        const n = c === 1 ? [1, 2, 6, 9, 13, 16, 19, 21, 23] : [0, 2, 4, 5, 7, 9, 16, 17, 19, 21, 22];
        for (const s of n) {
            const i = (s % 6 - 2.5) * .081,
                a = (Math.floor(s / 6) - 1.5) * .081;
            $3(o, i, a, s * 1.713, s + c, c === 2 && s % 6 !== 3), c === 2 && (o.g.children.at(-1).scale.y *= 1.226)
        }
    }
}

function c6(o) {
    o.block(-13.966, -8.79, .539, .387, .043, 0, .589), p4(F(o, -13.966, 0, -8.79, .043), 9909283, 1), p4(F(o, -13.966 + .021, .247, -8.79 + .014, .043 - .119), 2974812, 2)
}

function dn(o, t, c, e, n = 10188886) {
    const s = F(o, t, .008, c, e),
        i = j1(o, n),
        a = (l, f) => {
            const x = c0 * l,
                u = n0(x),
                b = C(x),
                d = .88 + .111 * C(Z0 * f) + .031 * C(f * 10 + 5 * x) + .027 * C(x * 8 - f * 5) + .011 * C(14 * x),
                p = f * (.315 + .017 * C(6 * x) + .013 * C(9 * x)) - .017 * u * u * f,
                m = h => Math.sign(h) * K1(1e-6, e2(h)) ** .645;
            return [.214 * d * m(b) + .028 * f, p, .129 * d * m(u) * (1 - f * .229) + .021 * f * C(5 * x)]
        };
    w(s.g, i, 45, 19, (l, f) => [a(l, f), l * 1.115, f * .36]);
    const r = (l, f) => _0(s, Array.from({
        length: 52
    }, (x, u) => a(u / 51, l)), .0034, f);
    r(.024, 6179126), r(.093, 6641476), r(.903, 7428163), r(.997, 6640192), G(s, j1(s, 3156511), .009, .136, 0, .313, .244, .154);
    for (const l of e0) {
        const f = F(s, l * .032, .271, .028 * l, 0, .094, -.126);
        w(f.g, j1(s, l > 0 ? 12694166 : 2573394), 12, 9, (b, d) => {
            const p = .024 * C(b * 11 + 4 * d) + .013 * C(d * 19 - 3 * b);
            return [
                [(b - .5) * .228, .009 + p, (d - .5) * .117], b * .34, d * .16
            ]
        }, !0);
        const x = z0(s, "vinyl", "nocturne/diner-leather", 4534818, .38),
            u = [
                [-.095, .252, .093 * l],
                [-.129, .151, .132 * l],
                [-.106, .037, .16 * l],
                [.016, .032, .17 * l],
                [.124, .106, .157 * l],
                [.127, .257, .099 * l]
            ];
        $1(s, x, u, .009, 22, 6);
        for (const [b, d, p] of [u[0], u.at(-1)]) {
            const m = F(s, b, d, p, l > 0 ? 0 : Z0);
            G(m, x, 0, 0, 0, .037, .076, .008), d0(m, m.mat("brass", _1), 0, .017, .007, .013, .002, "z", 11), N0(m, 0, -.013, .009, .004)
        }
    }
}

function a6(o) {
    c6(o), dn(o, -11.536, -8.576, -.225), o.block(-11.536, -8.576, .428, .284, -.225, 0, .35)
}
const Z2 = (o, t) => Array.from({
        length: o + 1
    }, (c, e) => t(e / o)),
    st = o => (o = s2(1, K1(0, o)), o * o * (3 - 2 * o));

function m4(o, t, c, e, n, s, i, a, r, l) {
    const f = F(o, t, c, e, n, s),
        x = j1(o, l),
        u = (b, d, p) => {
            const m = 2 * b - 1,
                h = 2 * d - 1,
                k = Math.pow(K1(0, (1 - m * m) * (1 - h * h)), .462),
                y = .014 * C(42 * b + 2 * d) * n0(d * 9 + b * 6) + .012 * C(16 * b + 19 * d);
            return [.5 * m * i * (.928 + h * h * .073) + .008 * C(d * 16), p * ((r + y) * k + .002) + .011 * C(m * 7 + h * 4), .5 * h * a * (.883 + m * m * .111) + .011 * C(m * 9 + h * 5)]
        };
    for (const b of e0) w(f.g, x, 26, 18, (d, p) => [u(d, p, b), d * i, p * a], b > 0), _0(f, Z2(26, d => u(d, b < 0 ? 0 : 1, 0)), .0038, 9732968), _0(f, Z2(18, d => u(b < 0 ? 0 : 1, d, 0)), .0034, 9732968)
}

function r6(o) {
    const t = Mo(o, 13022101, !0),
        [c, e, n, s] = qo("ticking"),
        i = T2([
            [-.503, .065, .028],
            [-.49, .18, .013],
            [-.456, .293, .01],
            [-.416, .328, 0],
            [-.284, .375, 0],
            [-.192, .371, .008],
            [-.04, .349, 0],
            [.129, .398, .009],
            [.253, .392, .026],
            [.354, .326, .032],
            [.394, .31, .05]
        ]),
        a = (l, f) => {
            const [x, u, b] = i(l), d = st((l - .189) * 5.842), p = .021 * C(33 * l + 7 * f) + .012 * C(51 * l - 16 * f) + .014 * n0(21 * l + 33 * f) + .011 * C(51 * f + 6 * l), m = .067 * C(Z0 * f) ** 2 + .048 * n0(11 * f + 5 * l) * C(2 * l + 4 * f) ** 2, h = st((f - .83) * 5.76) * st((l - .56) * 3.1);
            return [x + p * (1 - d) + .026 * C(14 * f + 3 * l) - h * .113, u + p + (.028 * C(17 * l + 6 * f) + m) * d + .031 * n0(f * 5) * (1 - d) - .158 * h, b - .513 + f * 1.438 + .042 * C(16 * l + f * 9) + .113 * n0(5 * l + .87) * st((.42 - f) * 2.621)]
        };
    w(o.g, t, 48, 57, (l, f) => {
        const x = a(l, f),
            u = .9 + .1 * C(f * 24 + 3 * l) * C(32 * l + 6 * f);
        return [x, c + n * l, e + s * (1 - f), [u, u, u]]
    }, !0);
    for (const l of [0, 1]) _0(o, Z2(56, f => a(l, f)), .004), _0(o, Z2(48, f => a(f, l)), .004);
    const r = (l, f) => {
        const x = a(l, f * .2);
        return x[1] += .019 + .084 * C(Z0 * f) + .014 * C(13 * l + f * 5), x[2] -= .015 * n0(Z0 * f), x
    };
    w(o.g, t, 42, 12, (l, f) => [r(l, f), c + n * l, e + s * (.972 - .23 * f)], !0), _0(o, Z2(42, l => r(l, 1)), .003), _0(o, Z2(42, l => r(l, 0)), .003)
}

function i6(o) {
    const e = F(o, -11.396, 0, -6.069);
    o.block(-11.396, -6.069, 1.055, 2.179, 0, 0, .574);
    for (const i of e0) {
        const a = i * .526;
        for (const r of [-.395, 0, .395]) {
            e.box("pine", 8478274, r, .013, a, .111, .025, 1.043);
            for (const l of [-.431, 0, .431]) e.box("pine", 9529669, r, .066, a + l, .111, .085, .127)
        }
        for (let r = 0; r < 8; r++) {
            const l = a + (r - 3.5) * .131;
            e.box("pine", r % 3 === 0 ? 10843204 : 9991763, 0, .123, l, .924, .03, .107);
            for (const f of e0) e.rod("oxide", y0, [f * .415, .136, l], [f * .415, .141, l], .005, 7)
        }
    }
    const n = j1(o, 12036749),
        s = F(e, 0, .212, 0, 0, -u0);
    l1(s, n, 0, 0, 0, .858, 1.983, .061, .092, .026);
    for (const i of e0) {
        const a = [];
        for (let r = 0; r < 4; r++)
            for (let l = 0; l <= 5; l++) {
                const f = u0 * (r + l / 5);
                a.push([.373 * (r === 0 || r === 3 ? 1 : -1) + .065 * n0(f), .929 * (r <= 1 ? 1 : -1) + .064 * C(f), .068 * i])
            }
        _0(s, [...a, a[0]], .004, 7497038)
    }
    m4(e, .014, .366, -.771, .014, .205, .664, .441, .104, 11837828), m4(e, -.049, .463, -.798, -.076, .234, .533, .32, .067, 13746857), r6(e)
}

function l6(o, t, c, e, n) {
    const s = F(o, t, c, e, n),
        i = z0(s, "plastic", "theatre/house-oxide", 3233879, .648, .49),
        a = s.mat("plastic", x0),
        r = j0(o, 11971474);
    l1(s, i, 0, .107, 0, .314, .181, .019, .092, .006), l1(s, a, 0, .111, .049, .294, .155, .014, .013);
    for (const f of e0) {
        s.box("rubber", x0, f * .116, .009, 0, .037, .018, .062), T0(s, r, [.159 * f, .16, 0], [.159 * f, .238, 0], .006, 9), s.rod("oxide", _1, [.15 * f, .161, 0], [.172 * f, .161, 0], .014, 10);
        for (const x of e0) N0(s, .14 * f, .112 + x * .065, .059, .0044)
    }
    P0(s.g, r, [
        [-.159, .238, 0],
        [-.159, .269, 0],
        [.159, .269, 0],
        [.159, .238, 0]
    ], .006, .013, 6), s.rod("rubber", c1, [-.086, .269, 0], [.086, .269, 0], .013, 9), T0(s, r, [-.123, .191, -.033], [-.222, .449, -.03], .0029, 8), T0(s, r, [-.222, .449, -.03], [-.297, .647, -.03], .0018, 7), U2(s, r, -.297, .647, -.03, .004, .004, .004, 7), s.rod("rubber", 921872, [-.067, .107, .057], [-.067, .107, .06], .067, 26), d0(s, r, -.067, .107, .063, .066, .0025);
    for (let f = -9; f <= 9; f++) {
        const x = Math.sqrt(.004096 - (.0066 * f) ** 2);
        s.box("metal", y0, -.067, .107 + .0066 * f, .064, 2 * x, .0036, .003)
    }
    const l = F(s, .067, .135, .063);
    G(l, r, 0, 0, -.002, .119, .052, .006), l.box("paint", 1384226, 0, 0, .003, .11, .041, .002);
    for (let f = -16; f <= 16; f++) l.box("paint", f % 4 ? D0 : B1, f * .003, 0, .0048, 6e-4, f % 4 ? .009 : .025, 7e-4);
    l.box("paint", 12004640, -.009, 0, .0055, .0016, .041, 7e-4);
    for (const f of e0) {
        const x = .067 + f * .031;
        s.rod("rubber", x0, [x, .073, .06], [x, .073, .081], .022, 17), T0(s, r, [x, .073, .08], [x, .073, .086], .019, 15), s.box("iron", x0, x, .086, .086, .002, .009, .001)
    }
}

function f6(o) {
    const e = F(o, -12.265, 0, -7.122);
    o.block(-12.265, -7.122, .553, .397, 0, 0, .893);
    const n = o.mat("oxide", 6116945);
    for (const s of e0) {
        for (const i of e0) G(e, n, s * .228, .287, i * .155, .031, .574, .031);
        G(e, n, 0, .507, s * .157, .488, .046, .026)
    }
    e.box("pine", 8875858, 0, .561, 0, .513, .043, .363), e.box("pine", 7757126, 0, .195, 0, .477, .026, .338), l6(e, .047, .583, -.024, -.443), f3(e, -.173, .583, .073, -2.433, 15062705);
    for (let s = 0; s < 4; s++) {
        const i = F(e, -.025 + .016 * n0(s * 15), .209 + .032 * s, .011, C(s * 6) * .422);
        G(i, j1(i, [8733745, 3495517][s % 2]), 0, .016, 0, .161, .032, .222), i.box("paper", D0, -.002, .016, .002, .154, .027, .221), s === 3 && H0(i, "book", 0, .0327, 0, .159, .219, null, 0, -u0)
    }
    for (let s = 0; s < 2; s++) $3(F(e, 0, .196, 0), .15, s * .096 - .076, -.561, s)
}
const x6 = ["eyes", "pencil", "calendar", "pinned", "wave", "night", "gig", "dive"];

function z2(o, t, c, e, n, s, i, a) {
    const r = qo(x6[n]),
        l = F(o, t, c, e, 0, 0, a),
        f = Mo(l, 15586479);
    I1(l, f, 0, 0, 0, s, i, 0, 0, 0, r), l.rod("bronze", _1, [.009, .43 * i, -.004], [.009, .43 * i, .009], .0051, 8), (n === 6 || n === 7) && (l.box("paper", 12559478, s * .284, -i * .442, .001, .031, .072, 9e-4).rotation.z = .39)
}

function u6(o) {
    const t = F(o, -10.811, 0, -6.073, -u0);
    G(t, z0(t, "wood", "theatre/house-oak", 11309163, 1.139), 0, 1.014, .016, 1.772, .727, .028);
    for (const c of e0) t.box("pine", 6371880, .883 * c, 1.014, .032, .031, .758, .031), t.box("pine", 6371880, 0, 1.014 + c * .363, .032, 1.735, .033, .031);
    z2(t, -.662, 1.043, .034, 4, .304, .473, -.054), z2(t, -.326, 1.149, .035, 0, .252, .252, .014), z2(t, -.362, .873, .039, 2, .246, .246, .104), z2(t, -.016, 1.121, .036, 3, .283, .283, -.044), z2(t, .531, 1.007, .039, 5, .31, .428, .02), z2(t, .217, .942, .041, 1, .245, .243, .102);
    for (let c = 0; c < 3; c++) {
        const e = F(t, -.106 + c * .058, .841, .042 + .0011 * c, 0, 0, .13 * c - .271),
            n = Mo(e, 15255698);
        I1(e, n, 0, 0, 0, .118, .043, 0, 0, 0, qo(c % 2 ? "price" : "entry")), e.rod("iron", y0, [0, .018, -.003], [0, .018, .005], .003, 7)
    }
    z2(F(o, -15.567, 0, -5.99, u0), -.195, 1.699, .004, 6, .391, .584, .035), z2(F(o, -15.567, 0, -5.99, u0), .292, 1.823, .003, 7, .386, .557, -.081)
}

function b6(o) {
    const t = F(o, -11.05, 1.78, -6.03),
        c = t.mat("oxide", 7886645),
        e = j0(o, 11248267);
    t.box("wash", wo, .197, .09, 0, .073, .218, .14), P0(t.g, c, [
        [.238, .142, 0],
        [0, .142, 0],
        [0, .059, 0]
    ], .017, .026, 10), t.rod("ceramic", D0, [0, .04, 0], [0, .103, 0], .034, 16);
    for (let s = 0; s < 3; s++) d0(t, e, 0, .036 + .009 * s, 0, .024, .002, "y", 18, 5);
    U2(t, X1(t, 16759648, 7.9), 0, -.017, 0, .051, .067, .051, 21);
    const n = z0(o, "paint", "theatre/house-oxide", 1986891, .538, .6, {
        side: 2
    });
    a1(t, n, 0, 0, 0, [
        [.136, .008],
        [.13, .016],
        [.071, .06],
        [.055, .084],
        [.034, .093]
    ], 32), d0(t, c, 0, .005, 0, .139, .005, "y", 27, 5), d0(t, c, 0, -.073, 0, .087, .003, "y", 24, 5);
    for (let s = 0; s < 8; s++) {
        const i = c0 * s / 8;
        P0(t.g, c, [
            [.107 * C(i), .022, .107 * n0(i)],
            [.085 * C(i), -.09, .085 * n0(i)],
            [.054 * C(i), -.127, .054 * n0(i)],
            [.012 * C(i), -.13, .012 * n0(i)]
        ], .0025, .018, 5)
    }
    $1(t, t.mat("rubber", x0), [
        [.181, .169, .02],
        [.134, .291, .09],
        [.152, .455, .175],
        [.139, 1.31, .886]
    ], .007, 18), $1(t, t.mat("fabric", 9334345), [
        [.183, .038, -.014],
        [.167, -.136, -.034],
        [.166, -.302, -.039]
    ], .0018, 8, 4), U2(t, c, .166, -.302, -.039, .008, .019, .008, 8)
}

function d6(o) {
    const e = F(o, -15.427, 0, -5.532, u0);
    o.block(-15.427, -5.532, .285, 1.384, 0, 0, .951);
    const n = z0(o, "metal", "theatre/house-oxide", 11707785, .792, .653, {
        metalness: .245
    });
    for (const a of [.185, .742]) {
        T0(e, n, [-.613, a, 0], [.62, a, 0], .049, 14);
        for (const r of e0) d0(e, n, .558 * r, a, 0, .051, .006, "x", 15, 5)
    }
    for (let a = 0; a < 13; a++) {
        const r = (a - 6) * .084;
        for (const l of e0) {
            G(e, n, r, .469, .071 * l, .05, .534, .043);
            for (const f of [.201, .72]) T0(e, n, [r, f, -.072], [r, f, .073], .035, 8)
        }
        for (const l of [.186, .745]) T0(e, n, [r - .024, l, 0], [r + .024, l, 0], .091, 10)
    }
    for (const a of e0) e.box("oxide", y0, .43 * a, .106, 0, .058, .212, .08), e.box("oxide", y0, .43 * a, .016, 0, .082, .026, .161);
    P0(e.g, n, [
        [-.608, .187, 0],
        [-.684, .187, 0],
        [-.684, 0, 0]
    ], .023, .043, 9), P0(e.g, n, [
        [.587, .74, 0],
        [.702, .74, 0],
        [.702, 2.931, 0]
    ], .019, .046, 9), e.rod("bronze", _1, [.623, .74, 0], [.623, .867, 0], .026, 10), d0(e, e.mat("paint", B1), .623, .864, 0, .061, .009, "y", 17, 6);
    for (let a = 0; a < 2; a++) e.box("paint", B1, .623, .864, 0, .107, .009, .009, a * u0);
    const s = T2([
            [0, .653, -.114],
            [0, .815, -.103],
            [0, .856, -.086],
            [0, .867, .017],
            [0, .842, .091],
            [0, .793, .129],
            [0, .61, .112],
            [0, .374, .127]
        ]),
        i = (a, r) => {
            const [l, f, x] = s(r);
            return [(a - .5) * .47 - .133 + .015 * C(14 * r + a), f + .011 * n0(8 * a - 6 * r), x + .016 * C(19 * a + 3 * r) + .011 * n0(39 * a + 11 * r)]
        };
    w(e.g, j1(o, 10395810), 25, 27, (a, r) => [i(a, r), a * .61, r * .942], !0), _0(e, Z2(26, a => i(a, 1)), .003)
}

function p6(o) {
    i6(o), f6(o), u6(o), b6(o), d6(o), dn(o, -14.636, -4.972, .461, 5269073), o.block(-14.636, -4.972, .445, .311, .461, 0, .347)
}
const pn = [
        [-10.982, -8.156, .155, .352, 41, 9],
        [-11.26, -8.701, .348, .283, 19, 6],
        [-11.213, -9.244, .416, .229, 22, 4],
        [-11.638, -9.122, .432, .183, 18, 4],
        [-10.936, -10.714, .123, .456, 44, 8],
        [-11.038, -11.557, .186, .623, 58, 14],
        [-11.749, -10.382, .492, .201, 24, 3],
        [-11.84, -11.452, .397, .204, 34, 10],
        [-12.656, -11.393, .478, .144, 20, 7],
        [-13.455, -11.976, .179, .35, 37, 8],
        [-13.388, -10.938, .202, .668, 46, 8],
        [-14.416, -10.118, .541, .204, 19, 4],
        [-14.954, -11.105, .317, .751, 29, 6],
        [-15.307, -11.942, .212, .403, 55, 11],
        [-15.391, -10.296, .113, .491, 34, 3],
        [-15.287, -8.992, .201, .631, 53, 7],
        [-14.253, -8.578, .234, .517, 42, 8],
        [-13.478, -8.569, .529, .172, 37, 6],
        [-12.287, -8.751, .452, .183, 32, 8],
        [-12.468, -9.098, .524, .203, 13, 3],
        [-14.226, -7.629, .257, .388, 35, 3],
        [-15.221, -6.592, .271, .523, 46, 1],
        [-14.679, -4.821, .516, .164, 33, 1],
        [-13.131, -7.354, .619, .197, 30, 0],
        [-11.315, -4.738, .389, .137, 32, 2],
        [-12.287, -6.822, .453, .21, 26, 2],
        [-11.921, -5.284, .169, .498, 22, 1],
        [-15.226, -5.659, .188, .458, 32, 3]
    ],
    A3 = (o, t) => t[o() * t.length | 0];

function m6(o) {
    const t = o.kit.rng(18111),
        c = ["grit", "leaves", "mud", "sweepings"];
    for (const [e, [n, s, i, a, , r]] of pn.entries()) {
        const l = e % 4 === 0 && r <= 6 ? 2 : r >= 7 ? e % 3 === 0 ? 3 : 1 : e % 3 === 1 ? 0 : 3,
            f = o.mat("matte", A3(t, [D0, 11574393, 12564651, 9009256]), {
                map: "/art/litter-" + c[l] + ".webp",
                roughness: .541,
                alphaTest: l === 2 ? .314 : .42
            }),
            x = e % 3 === 0 ? -1 : 1,
            u = e % 2 === 1 ? -1 : 1,
            b = s2(i * 2.235, 2 * (-10.824 - n), 2 * (n + 15.536)),
            d = s2(a * 2.281, 2 * (s + 12.417), 2 * (-4.515 - s));
        I1(o, f, n, 92e-5 + 81e-6 * (e % 7), s, b, d, 0, -u0, 0, [x > 0 ? 0 : 1, u > 0 ? 0 : 1, x, u]).userData.noShadow = !0
    }
    for (const [e, [n, s, i, a]] of [
            [-13.319, -8.747, 1.022, .524],
            [-11.224, -9.334, .376, .416],
            [-15.052, -11.785, .548, .632],
            [-12.522, -11.11, .755, .514]
        ].entries()) {
        const r = o.mat("matte", 11835509, {
            map: "/theatre/house-leaks.webp",
            alphaTest: .463,
            roughness: .413
        });
        I1(o, r, n, 51e-5, s, i, a, .49 * e, -u0, 0, [.502, .512, .491, .477]).userData.noShadow = !0
    }
}

function h6(o) {
    const t = o.kit.rng(713079),
        c = [],
        e = [],
        n = [],
        s = [7690308, 6644831, 5524802, 9861729, 9738368, 4404005].map(b => new Qo(b)),
        i = [12236191, 3503220, 9677463, 13813679].map(b => new Qo(b)),
        a = new Qo(8804668),
        r = (b, d, p, m, h) => {
            for (const k of [b, d, p]) c.push(...k), e.push(k[0], k[2]), n.push(m.r * h, m.g * h, m.b * h)
        },
        l = (b, d, p, m) => {
            const h = c0 * t(),
                k = .21 + .721 * t(),
                y = 3 + Math.floor((m ? 4 : 3) * t()),
                v = A3(t, m ? i : s),
                z = m ? .004 + .007 * t() : p * (.37 + .464 * t()),
                j = [];
            for (let S = 0; S < y; S++) {
                const T = c0 * (S + t() * .459) / y,
                    Y = p * (.711 + t() * .287) * n0(T),
                    A = p * k * C(T),
                    P = Y * n0(h) - A * C(h),
                    X = Y * C(h) + A * n0(h),
                    B = m ? .931 : .631;
                j.push([
                    [b + P, -8e-5, d + X],
                    [b + B * P, z * (m ? .899 + .16 * t() : .477 + .214 * t()), d + B * X]
                ])
            }
            const $ = [b + .049 * p, z, d];
            for (let S = 0; S < y; S++) {
                const [T, Y] = j[S], [A, P] = j[(S + 1) % y];
                r(T, Y, A, m ? a : v, .582), r(A, Y, P, m ? a : v, .814), r(Y, $, P, v, .903 + .162 * t())
            }
        },
        f = o.mat("leaf", 10979665, {
            map: "/env/yard/ivy.webp",
            normalMap: "/theatre/outside-ivy-n.webp",
            bump: .642,
            alphaTest: .427,
            roughness: .435,
            side: 2
        }),
        x = (b, d) => {
            const p = F(o, b, .0019, d, c0 * t()),
                m = .024 + .067 * t(),
                h = .007 + .012 * t(),
                k = t() * 4,
                [y, v, z, j] = t() > .64 ? [413, 408, 691, 714] : [740, 405, 1053, 714],
                $ = (S, T) => [(S - .5) * m, .001 + h * (.07 + .33 * C(Z0 * T) + .38 * e2(2 * S - 1) + .23 * n0(k + T * 6 + S * 4)), m * (T - .5) + .002 * C(6 * S + T)];
            if (w(p.g, f, 4, 3, (S, T) => [$(S, T), (y + S * (z - y)) / 1080, 1 - (v + T * (j - v)) / 720], !0), t() > .49) {
                const S = $(.5, 0);
                _0(p, [S, [S[0] - .008, .005, S[2] - .01],
                    [S[0] - .023, .004, S[2] - .024]
                ], 9e-4, 5849130, 3)
            }
        };
    for (const [b, d, p, m, h, k] of pn)
        for (let y = 0; y < h + k; y++) {
            const v = t() * c0,
                z = t() ** .563,
                j = b + n0(v) * p * z,
                $ = d + C(v) * m * z;
            if (j > -10.882 || j < -15.501 || $ < -12.372 || $ > -4.571 || e2($ + 7.7) < .104 && j > -14.054) continue;
            if (y >= h) {
                x(j, $);
                continue
            }
            const S = t() < .143;
            l(j, $, S ? .014 + .039 * t() ** 2 : .0018 + .012 * t() ** 2, S)
        }
    for (let b = 0; b < 132; b++) l(-15.53 + 4.581 * t(), -12.359 + 4.428 * t(), .002 + .005 * t(), !1);
    const u = new Mt;
    u.setAttribute("position", new o2(c, 3)), u.setAttribute("uv", new o2(e, 2)), u.setAttribute("color", new o2(n, 3)), u.computeVertexNormals(), U1(o.g, o.mat("matte", 16777215, {
        roughness: .433
    }), u).name = "Débris de faïence"
}

function g6(o, t, c, e, n, s, i, a, r = .0018) {
    const l = F(o, t, r, c, e),
        f = o.kit.rng(a),
        x = o.mat("paper", A3(f, [12954758, 13942437, 14865337, 13287597]), {
            map: "/art/litter-papers.webp",
            side: 2
        }),
        u = Array.from({
            length: 12
        }, () => f() ** 3),
        b = (d, p, m) => {
            const h = K1(0, d + .91 * p - 1.383) ** 2,
                k = .012 * (1 + C(d * 16 + p * 6)) + .006 * (1 + n0(d * 8 - 11 * p)) + .213 * h,
                y = d + .113 * u[m] * (1 - d) ** 4,
                v = p - .041 * p ** 4 * (1 + .791 * C(16 * d));
            return [
                [(y - .5 - .181 * h) * s, s * k, (v - .5) * i], y, v
            ]
        };
    w(l.g, x, 12, 11, (d, p, m, h) => {
        const [k, y, v] = b(d, p, h);
        return [k, (n % 3 + .024 + y * .949) / 3, 1 - (Math.floor(n / 3) + .021 + v * .947) / 2]
    }, !0)
}

function Rt(o, t, c, e) {
    const n = F(o, t, .034, c, e, u0),
        s = j0(o, 13682871),
        i = z0(o, "paint", "theatre/house-oxide", 12267556, .589, .317);
    a1(n, i, 0, 0, 0, [
        [.025, -.058],
        [.032, -.047],
        [.033, .048],
        [.027, .058]
    ], 19);
    for (const a of e0) T0(n, s, [0, .056 * a, 0], [0, .06 * a, 0], .027, 17), d0(n, s, 0, .06 * a, 0, .027, .0015, "y", 18, 4), T0(n, s, [0, .042 * a, 0], [0, .053 * a, 0], .0333, 16);
    n.rod("matte", x0, [.01, .06, 0], [.01, .061, 0], .008, 9), d0(n, s, -.004, .063, 0, .006, .0016, "y", 10, 4), j3(n, "badge", -.027, .025, .0339, 4.466, 2.973, 14)
}

function k6(o) {
    const t = o.kit.rng(6652);
    for (const [c, [e, n, s]] of [
            [-13.722, -10.211, 1.432],
            [-13.513, -10.289, -.381],
            [-11.641, -10.724, .474],
            [-11.824, -9.919, 2.548],
            [-14.438, -8.796, .047],
            [-12.851, -6.981, .273],
            [-12.649, -6.871, .892]
        ].entries()) {
        const i = F(o, e, .00186, n, s),
            a = Mo(o, 13152913),
            [r, l, f, x] = qo(c % 2 ? "price" : "entry");
        w(i.g, a, 6, 2, (u, b) => {
            const d = .002 * C(u * 9 + b * 2) + .0014 * b + .01 * K1(0, u - .5);
            return [
                [(u - .5) * .11, .002 + d, (b - .5) * .042], r + f * u, l + x * (1 - b)
            ]
        }, !0)
    }
    for (const [c, e] of [
            [-13.755, -10.119],
            [-13.654, -10.092],
            [-13.6, -10.141],
            [-13.492, -10.053],
            [-13.519, -10.101],
            [-12.956, -10.612],
            [-12.666, -11.258],
            [-12.301, -10.93]
        ]) bn(o, c, .0014, e, c0 * t(), t() > .5 ? 12756056 : 12298377);
    Rt(o, -13.093, -9.286, -1.123), Rt(o, -14.956, -11.602, -2.62), Rt(o, -11.159, -11.894, 1.061)
}

function y6(o) {
    for (const [t, c] of [
            [-12.516, -8.916, -1.545, 3, .319, .446],
            [-12.319, -8.907, -1.831, 0, .336, .428],
            [-13.882, -9.136, .336, 5, .134, .19],
            [-14.31, -8.608, -.116, 1, .194, .245],
            [-14.442, -8.823, .737, 4, .119, .086],
            [-12.095, -10.982, .327, 2, .119, .162],
            [-11.152, -10.572, 1.728, 4, .134, .097],
            [-11.097, -9.183, 2.194, 3, .097, .238],
            [-15.103, -11.812, -.947, 0, .258, .348],
            [-15.26, -11.93, 2.721, 1, .194, .257],
            [-15.18, -10.883, .326, 5, .161, .21],
            [-15.198, -8.422, -.575, 2, .142, .209],
            [-15.249, -8.054, -.082, 1, .141, .227],
            [-15.112, -6.191, -1.863, 5, .289, .373],
            [-14.953, -6.431, 1.93, 0, .236, .297],
            [-14.167, -4.942, 2.181, 3, .227, .284],
            [-13.924, -5.237, 2.932, 2, .096, .156],
            [-12.021, -6.617, .183, 4, .13, .098],
            [-12.762, -7.224, -.44, 1, .192, .25],
            [-11.68, -4.731, 2.428, 5, .138, .173]
        ].entries()) g6(o, ...c, 10172 + t * 537, t === 1 || t === 9 || t === 14 ? .009 : .0016)
}

function z6(o) {
    m6(o), h6(o), k6(o), y6(o)
}
const gt = (o, t) => Array.from({
        length: o + 1
    }, (c, e) => t(e / o)),
    mn = (o, t = 10985103) => z0(o, "steel", "nocturne/diner-nickel", t, .354, .43, {
        roughness: .279,
        metalness: .781
    }),
    Bo = (o, t = 11569506) => z0(o, "paper", "surface/paper", t, .481, .441, {
        side: 2
    });

function v6(o) {
    const t = F(o, -15.58, 2.214, -9.41, u0),
        c = z0(t, "iron", "theatre/house-oxide", 8227197, .797, .673, {
            metalness: .47
        }),
        e = mn(t, 7497305);
    l1(t, c, 0, 0, .033, .627, .605, .046, .069, .004), l1(t, t.mat("rubber", 1513241), 0, 0, .071, .549, .531, .031, .009), d0(t, e, 0, 0, .091, .245, .023, "z", 39, 7);
    const n = z0(o, "metal", "theatre/house-oxide", 8484195, .761, .638, {
        side: 2
    });
    for (let a = 0; a < 5; a++) {
        const r = F(t, 0, 0, .092, 0, 0, c0 * a / 5);
        w(r.g, n, 8, 7, (l, f) => {
            const x = .049 + .162 * f + .013 * C(Z0 * l),
                u = (l - .5) * (.066 + .132 * f) - .021 * f;
            return [
                [x, u, .011 * C(Z0 * f) + .019 * (l - .5)], x, u
            ]
        })
    }
    T0(t, e, [0, 0, .078], [0, 0, .112], .064, 24), t.rod("oxide", y0, [0, 0, .112], [0, 0, .118], .029, 12);
    for (const a of e0) {
        G(t, c, 0, .262 * a, .111, .557, .044, .032), G(t, c, .267 * a, 0, .111, .033, .509, .032);
        for (const r of e0) N0(t, .263 * a, .261 * r, .129, .009)
    }
    for (const a of [.068, .093, .132, .168, .201, .232]) d0(t, e, 0, 0, .125, a, .0021, "z", 28, 4);
    for (let a = 0; a < 12; a++) {
        const r = c0 * a / 12;
        T0(t, e, [.043 * n0(r), .043 * C(r), .13], [.256 * n0(r), .256 * C(r), .128], .0023, 6)
    }
    for (let a = 0; a < 12; a++) {
        if (a === 3 || a === 4 || a === 8) continue;
        const r = G(t, c, 0, (a - 5.5) * .043, .135, .523, .012, .048);
        r.rotation.x = .397 + .214 * C(a), (a === 2 || a === 9) && (r.rotation.z = a === 2 ? -.138 : .101)
    }
    const s = t.mat("oxide", 6580576);
    P0(t.g, s, [
        [.307, .188, .041],
        [1.042, .188, .041],
        [1.042, -1.167, .041]
    ], .013, .09, 7), P0(t.g, s, [
        [-.284, .221, .041],
        [-1.126, .221, .041],
        [-1.126, .843, .041]
    ], .014, .06, 7);
    for (const a of [-.371, -.682]) G(t, s, 1.04, a, .043, .071, .021, .036);
    const i = F(t, 1.046, -1.116, .038);
    l1(i, i.mat("ceramic", 14799283), 0, 0, 0, .117, .148, .019, .052, .006), i.rod("plastic", x0, [0, 0, .032], [0, 0, .062], .029, 14), i.box("plastic", 6965309, 0, 0, .072, .062, .015, .022).rotation.z = .39;
    for (const a of e0) N0(i, 0, .055 * a, .033, .004)
}

function M6(o) {
    const n = F(o, -15.165, .003, -11.991, -.173),
        s = Bo(o, 11571819);
    o.block(-15.165, -11.991, .496, .351, -.173, 0, .342), G(n, s, 0, .004, 0, .453, .008, .308);
    for (const i of e0) {
        G(n, s, .224 * i, .137, 0, .008, .274, .312), G(n, s, 0, .137, .157 * i, .446, .274, .008);
        const a = F(n, 0, .274, .157 * i, 0, i < 0 ? .069 : -2.152);
        G(a, s, 0, .073, 0, .448, .145, .004), G(a, Bo(o, 8281401), 0, .074, .0021, .037, .144, .001);
        for (const l of e0) G(a, Bo(o, 7689527), .172 * l, .003, .001, .012, .018, .004);
        const r = F(n, .221 * i, .273, 0, 0, 0, -1.1 * i);
        G(r, s, 0, .066, .002, .006, .132, .303), G(r, Bo(o, 9532233), .003 * i, .055, .005, .002, .08, .134)
    }
    H0(n, "guide", -.019, .172, .1617, .218, .115, U0(o, "paper", D0)), G(n, Bo(o, 9925442), .135, .124, .1611, .043, .247, .001);
    for (const i of [-.047, .139]) {
        q6(n, i, .021);
        for (const a of e0) n.rod("paper", D0, [i, .096, a * .075], [i, .23, a * .075], .027, 12), n.rod("matte", c1, [i, .229, a * .075], [i, .231, a * .075], .019, 9)
    }
    for (let i = 0; i < 2; i++) {
        const a = F(n, -.132 + .012 * i, .009, -.064 + .069 * i, -.036, 0, .096);
        a.box("paper", 9470312, 0, .119, 0, .123, .234, .061), H0(a, "ressac", 0, .166, .031, .114, .021)
    }
    for (let i = 0; i < 5; i++) {
        const a = F(n, .08 * C(4 * i), .01, .421 + i * .006, .467 * i);
        d0(a, a.mat("rubber", i % 3 === 0 ? B1 : D0), .093, 0, .009, .038, .003, "y", 17, 5), T0(a, j0(a), [.173, 0, .024], [.221, 0, .013], .005, 7)
    }
    $3(F(o, -15.316, -.012, -11.358, -.638), 0, 0, 1.22, 5, !0)
}

function q6(o, t, c) {
    const e = F(o, t, .012, c, 0, .029, -.094);
    e.rod("iron", y0, [0, 0, 0], [0, .087, 0], .021, 12);
    for (let n = 0; n < 14; n++) d0(e, j0(o), 0, .182 + n * .0057, 0, .016, .0018, "y", 14, 4);
    e.rod("iron", y0, [0, .063, 0], [0, .301, 0], .012, 10), e.rod("plastic", B1, [0, .29, 0], [0, .325, 0], .028, 14), d0(e, j0(e), 0, .321, 0, .027, .006, "y", 19, 6), e.rod("metal", Q0, [0, .322, 0], [0, .332, 0], .018, 14)
}

function h4(o, t, c, e, n) {
    const s = F(o, t, .003, c, e),
        i = j1(o, 3424320),
        a = j1(o, 13943703),
        r = z0(o, "rubber", "theatre/house-glaze", 12037781, .234, .43),
        l = T2([
            [0, .01, -.145],
            [.042, .018, -.133],
            [.053, .028, -.096],
            [.049, .031, -.052],
            [.045, .053, -.003],
            [.041, .07, .038],
            [.039, .061, .084],
            [.034, .063, .119],
            [.007, .064, .13]
        ]),
        f = (x, u) => {
            const [b, d, p] = l(u);
            return [x * b - .005 * n * n0(31 * p), .025 + .005 * n0(p * 29), p]
        };
    for (const x of e0) {
        w(s.g, r, 1, 25, (b, d) => {
            const [p, m, h] = f(x, d);
            return [
                [p, m * b + .001, h], .024 * b, .341 * d
            ]
        }, x < 0), _0(s, gt(25, b => {
            const [d, p, m] = f(x, b);
            return [d, p * .61, m]
        }), .0014, 4080447);
        const u = (b, d) => {
            const [p, m, h] = l(d), [k, y] = f(x, d), z = 1 - s2(1, K1(0, (d - .564) / .17)) * .54;
            return [k - p * x * s2(.99, .88 * b * b * z), y + m * (1 - (1 - b) ** 3) + .002 * C(19 * d + b * 6), h]
        };
        w(s.g, i, 7, 28, (b, d) => [u(b, d), b * .086, d * .326], x < 0), _0(s, gt(17, b => u(1, .54 + b * .457)), .0031, 12627334);
        for (const b of [.38, .421, .466, .511, .556, .603]) {
            const d = u(.752, b);
            d0(s, mn(s), d[0], d[1], d[2], .0035, 9e-4, "y", 9, 4);
            const p = u(.744, b + .0432);
            $1(s, a, [d, [0, d[1] + .007, d[2] + .006],
                [-.91 * p[0], p[1] + .001, p[2]]
            ], .0016, 5, 4)
        }
    }
    w(s.g, i, 8, 9, (x, u) => {
        const b = .287 + u * .38,
            [d, p, m] = l(b),
            [, h] = f(0, b);
        return [
            [(x - .5) * .049, h + p + .001, m], x * .06, u * .098
        ]
    }), w(s.g, r, 10, 9, (x, u) => {
        const b = u * .296,
            [d, p, m] = l(b),
            [h, k] = f(2 * x - 1, b);
        return [
            [h, k + p * (1 - (x * 2 - 1) ** 6) + .002, m], x * .106, u * .074
        ]
    }), G(s, j1(s, x0), 0, .03, .067, .053, .012, .102), s.box("fabric", 11905946, .003, .088, .123, .015, .025, .007)
}

function j6(o) {
    const t = F(o, -12.389, .003, -5.945, .042),
        c = Mo(t, 13745298, !0),
        [e, n, s, i] = qo("runner"),
        a = (l, f) => [(l - .5) * .675 + .017 * C(11 * f + 3 * l), .005 + .003 * C(4 * f + 19 * l) + .018 * C(19 * f + 2 * l) ** 4 * e2(2 * l - 1) ** 7 + (f > .865 ? .012 * C(39 * f) ** 2 : 0), (f - .5) * 1.216 + .022 * n0(5 * l + 2 * f)];
    w(t.g, c, 29, 43, (l, f) => [a(l, f), e + s * l, n + i * f], !0);
    for (const l of [0, 1]) {
        for (let f = 0; f < 37; f++) {
            const [x, u, b] = a(f / 37, l), d = (l - .5) * .07;
            _0(t, [
                [x, u, b],
                [x + .005 * C(21 * f), u * .52, b + .336 * d],
                [x - .011 * n0(44 * f), .002, b + d]
            ], .0018)
        }
        _0(t, gt(31, f => a(f, l)), .0034, 9334863), _0(t, gt(42, f => a(l, f)), .0034, 7361859)
    }
    h4(F(t, 0, .007, 0), -.099, .209, -.8, -1), h4(F(t, 0, .008, 0), .089, .099, -.22, 1);
    const r = F(o, -14.307, .022, -5.158, .346);
    for (let l = 0; l < 3; l++) {
        const f = j1(o, [7955542, 13151357, 9342838][l]);
        w(r.g, f, 19, 21, (x, u) => {
            const b = .012 * C(22 * u + 5 * l + 5 * x) + .015 * n0(31 * x - 3 * l + 4 * u);
            return [
                [(x - .5) * .452 + .033 * C(u * 7 + l), .02 + .037 * l + b + .062 * C(Z0 * u) * C(Z0 * x), (u - .5) * .353 + .044 * n0(x * 3 + u * 4 + l)], x * .53, u * .465
            ]
        }, !0)
    }
}

function Wt(o, t, c, e, n, s) {
    const i = z0(o, "paint", "theatre/house-oxide", n, .618, .455),
        a = F(o, t, c, e, -.193);
    T0(a, i, [0, .002, 0], [0, .118, 0], .042, 21);
    for (const r of [.006, .105, .116]) d0(a, j0(o), 0, r, 0, .041, .002, "y", 21);
    a.rod("iron", 5191465, [0, .117, 0], [0, .121, 0], .036, 17), s && H0(a, s, 0, .061, .043, .051, .041)
}

function $6(o) {
    const t = F(o, -12.473, .844, -7.524);
    Wt(t, .329, 0, .011, wo, "tea"), Wt(t, .218, 0, .006, 11026474, null), Wt(t, .992, 0, .044, 5272426, null);
    const c = F(t, -.779, .015, .013, .166);
    c.box("pine", 5389613, 0, 0, 0, .193, .029, .121), c.box("paper", D0, 0, 0, .003, .189, .023, .121);
    const e = Mo(c);
    I1(c, e, 0, .015, 0, .177, .109, 0, -u0, 0, qo("pencil"));
    for (const n of e0)
        for (let s = 0; s < 4; s++) {
            const i = F(t, (n < 0 ? -.283 : .523) + n * s * .099, .002, .016, .11 * C(s * 5));
            i.rod("pine", 9723967, [0, 0, 0], [0, .048, 0], .024, 14);
            for (const a of [.002, .041]) i.rod("paper", 9929316, [0, a, 0], [0, a + .006, 0], .032, 12);
            i.rod("fabric", [2511725, 12207146, 11308133, 7361607][s], [0, .008, 0], [0, .041, 0], .028, 13), i.rod("rubber", x0, [0, .047, 0], [0, .049, 0], .006, 9)
        }
}

function A6(o) {
    v6(o), M6(o), j6(o), $6(o)
}

function S6(o, t) {
    const c = re(o, t);
    X5(c), _5(c), R5(c), H5(c), O5(c), s6(c), a6(c), p6(c), z6(c), A6(c)
}
const {
    PI: g0,
    sin: I,
    cos: Z,
    min: p2,
    max: n2,
    sqrt: hn
} = Math, H = g0 / 2, q = {
    nickel: 14276811,
    bright: 16379615,
    silver: 11645346,
    smoke: 7894120,
    lead: 5328967,
    coal: 2367003,
    black: 1052432,
    pitch: 2168593,
    bronze: 9859143,
    copper: 9917482,
    brass: 13608805,
    cream: 15390904,
    pearl: 16775402,
    parchment: 13413763,
    chalk: 16774869,
    ivory: 16051938,
    coral: 11416359,
    red: 9249051,
    claret: 6691092,
    oxblood: 4068627,
    walnut: 6633252,
    honey: 10777412,
    teal: 2121057,
    turquoise: 5671810
}, P6 = {
    hide: ["vinyl", "/nocturne/diner-leather", .65, .204, .68],
    chrome: ["chrome", "/nocturne/diner-nickel", 1.04, .132, .57],
    nickel: ["steel", "/nocturne/diner-nickel", .81, .223, .48],
    formica: ["ceramic", "/nocturne/diner-laminate", .82, .149, .52],
    silvering: ["steel", "/nocturne/diner-nickel", 1.63, .078, .235],
    pine: ["wood", "/theatre/house-oak", 1.62, .534, .68],
    ox: ["iron", "/theatre/house-oxide", 1.37, .564, .67],
    paint: ["paint", "/theatre/house-oxide", 1.56, .471, .578],
    bronze: ["bronze", "/theatre/house-patina", 1.08, .384, .69],
    glaze: ["ceramic", "/theatre/house-glaze", .728, .216, .45],
    china: ["porcelain", "/nocturne/diner-laminate", .376, .209, .266],
    rotted: ["plaster", "/surface/damaged", 3.31, .88, .86],
    lightraked: ["plaster", "/surface/ceiling", 3.53, .81, .82],
    grout: ["concrete", "/surface/screed", 1.56, .887, .79],
    paper: ["paper", "/surface/paper", .537, .717, .325],
    canvas: ["fabric", "/surface/fabric", .54, .793, .729],
    towelling: ["towel", "/surface/fabric", .338, .91, .831],
    rust: ["rust", "/surface/rust", .78, .796, .762],
    froth: ["foam", "/surface/fabric", .161, .827, .931]
};

function gn(o, t) {
    const c = En(o, t);

    function e(b, d = 16777215, p = {}) {
        if (b.isMaterial) return b;
        const m = P6[b];
        if (!m || p.map) return t.mat(b, d, p);
        const [h, k, y, v, z] = m;
        return t.mat(h, d, {
            map: k + ".webp",
            normalMap: k + "-n.webp",
            size: y,
            roughness: v,
            bump: z,
            repeat: !0,
            ...p
        })
    }

    function n(b, d, ...p) {
        const m = c.box("matte", 16777215, ...p);
        return m.material = e(b, d), m
    }

    function s(b, d, ...p) {
        const m = c.rod("matte", 16777215, ...p);
        return m.material = e(b, d), m
    }

    function i(b, d, p, m, h, k, y = k, v = k, z = 12) {
        const j = new Hn(1, z, Math.ceil(z * .59)),
            {
                uv: $
            } = j.attributes;
        for (let T = 0; T < $.count; T++) $.setXY(T, $.getX(T) * c0 * k, $.getY(T) * g0 * y);
        const S = U1(o, e(b, d), j, [p, m, h]);
        return S.scale.set(k, y, v), S
    }

    function a(b, d, p, m, h = 7, k = 0) {
        return P0(o, e(b, d), p, m, k, h)
    }

    function r(b, d, p, m, h = 16, k = 6) {
        const y = new k2(p.map(A2));
        return a(b, d, y.getPoints(h).map(v => v.toArray()), m, k)
    }

    function l(b, d, p, m = 0) {
        return gn(Rn(c, b, d, p, m).g, t)
    }

    function f(b, d, p = 18) {
        return t.mat("light", b, {
            emission: d,
            finish: p,
            roughness: .27
        })
    }

    function x(b, d, p, m, h, k, y = 14, v = 0, z = 0) {
        const j = [0];
        for (let Y = 1; Y < k.length; Y++) {
            const [A, P] = k[Y], [X, B] = k[Y - 1];
            j.push(j[Y - 1] + Math.hypot(A - X, P - B))
        }
        const $ = c0 * n2(...k.map(Y => Y[0])),
            S = w(o, e(b, d), y, k.length - 1, (Y, A, P, X) => {
                const [B, V, D = 1] = k[X], _ = Y * c0, R = n2(1e-5, B + (v ? z * Z(_ * v) * D : 0));
                return [
                    [p + R * I(_), m + V, h + R * Z(_)], Y * $, j[X]
                ]
            }),
            T = S.geometry.attributes.normal;
        for (let Y = 0; Y < T.count; Y += y + 1) {
            const A = new x2().fromBufferAttribute(T, Y),
                P = new x2().fromBufferAttribute(T, Y + y);
            A.add(P).normalize(), T.setXYZ(Y, A.x, A.y, A.z), T.setXYZ(Y + y, A.x, A.y, A.z)
        }
        return S
    }

    function u(b, d, p, m, h, k, y, v = 20, z = 5) {
        const j = Array.from({
            length: v + 1
        }, ($, S) => [p + k * I(c0 * S / v), m, h + k * Z(c0 * S / v)]);
        return a(b, d, j, y, z)
    }
    return {
        ...c,
        mat: e,
        box: n,
        rod: s,
        ball: i,
        pipe: a,
        hose: r,
        turn: x,
        hoop: u,
        sub: l,
        light: f
    }
}

function Pt(o, t, c) {
    o.geometry = o.geometry.clone();
    const {
        uv: e
    } = o.geometry.attributes;
    for (let n = 0; n < e.count; n++) e.setXY(n, t + e.getX(n), c + e.getY(n));
    return o
}

function T6(o, t, c, e, n, s, i, a = 0) {
    const r = A2(n).sub(A2(e)),
        l = A2(e).addScaledVector(r, .5),
        f = o.box(t, c, l.x, l.y, l.z, s, r.length(), i);
    return f.quaternion.setFromUnitVectors(new x2(0, 1, 0), r.normalize()), a && f.rotateY(a), f
}

function kn(o, t, c, e = 5) {
    const n = [];
    for (let s = 0; s < 4; s++) {
        const i = (o / 2 - c) * (s < 2 ? 1 : -1),
            a = (t / 2 - c) * (s === 0 || s === 3 ? 1 : -1);
        for (let r = 0; r <= e; r++) {
            const l = (s + r / e) * H;
            n.push([i + c * I(l), a + c * Z(l)])
        }
    }
    return n
}

function E0(o, t, c, e, n, s, i, a, r, l = .05, f = 5, x = !0) {
    const u = kn(i, r, p2(l, i * .4999, r * .4999), f);
    let b = 0;
    for (let m = 0; m <= u.length; m++) {
        const h = u[m % u.length],
            k = u[(m + u.length - 1) % u.length];
        m && (b += Math.hypot(h[0] - k[0], h[1] - k[1])), m < u.length && h.push(b)
    }
    const d = o.mat(t, c),
        p = w(o.g, d, u.length, 1, (m, h, k) => {
            const [y, v, z] = u[k % u.length];
            return [
                [e + y, n + (h - .5) * a, s + v], k === u.length ? b : z, h * a
            ]
        });
    if (x)
        for (const m of [-1, 1]) w(o.g, d, u.length / 2 - 1, 1, (h, k, y) => {
            const [v, z] = u[k ? u.length - 1 - y : y];
            return [
                [e + v, n + m * .5 * a, s + z], e + v, -(s + z) * m
            ]
        }, m < 0);
    return p
}

function ho(o, t, c, e, n, s, i, a, r, l, f = 6, x = 6) {
    const u = kn(i, a, r, f).map(([b, d]) => [e + b, n, s + d]);
    return u.push(u[0]), o.pipe(t, c, u, l, x)
}

function Y2(o, t, c, e) {
    const n = new Mt,
        s = [];
    for (let i = 2; i < c.length; i++) s.push(0, i - 1, i);
    return n.setIndex(s), n.setAttribute("position", new o2(c.flat(), 3)), n.setAttribute("uv", new o2((e || c.map(([i, a, r]) => [i, -r])).flat(), 2)), n.computeVertexNormals(), U1(o.g, t, n)
}
const Y6 = 1792,
    X6 = 2048,
    B6 = {
        board: [0, 0, 1290, 526],
        affiche: [1296, 0, 494, 745],
        private: [0, 530, 600, 154],
        till: [0, 690, 303, 154],
        machine: [310, 690, 290, 154],
        clock: [605, 530, 328, 328],
        cadran: [938, 530, 342, 342],
        sugar: [0, 880, 299, 320],
        soda: [305, 880, 299, 320],
        milk: [610, 880, 299, 320],
        cafe: [914, 880, 360, 315],
        check: [1296, 750, 494, 776],
        token: [0, 1210, 312, 312],
        stain: [318, 1210, 326, 322],
        crate: [650, 1210, 628, 207],
        memo: [650, 1422, 628, 108],
        pointe: [0, 1540, 620, 242],
        ligne: [625, 1540, 592, 242],
        face: [0, 1794, 619, 240],
        rendezvous: [625, 1794, 592, 242],
        perdu: [1225, 1540, 334, 493],
        planning: [1565, 1540, 217, 493]
    };

function X2(o, t = "paper", c = 16777215, e = {}) {
    return o.kit.mat(t, c, {
        map: "/nocturne/diner-prints.webp",
        side: b0,
        alphaTest: .3,
        ...e
    })
}

function co(o, t, c, e = X2(o), n = 0, s = 0, i = 0) {
    const [a, r, l, f] = B6[t], {
        uv: x
    } = c.attributes;
    for (let b = 0; b < x.count; b++) {
        const d = x.getX(b),
            p = x.getY(b);
        x.setXY(b, (a + 2 + (l - 4) * d) / Y6, 1 - (r + 2 + (f - 4) * (1 - p)) / X6)
    }
    const u = U1(o.g, e, c, [n, s, i]);
    return u.userData.noShadow = !0, u
}

function L0(o, t, c, e, n, s, i, a = 0, r = 0, l = 0, f) {
    const x = co(o, t, new to(s, i), f, c, e, n);
    return x.rotation.set(r, a, l, "YXZ"), x
}
const l2 = -11.8,
    Z1 = 9.604,
    yn = (o, t, c, e, n = 0, s = H) => Array.from({
        length: o + 1
    }, (i, a) => {
        const r = n + (s - n) * a / o;
        return [t + e * Z(r), c + e * I(r)]
    });

function kt(o, t, c, e, n, s, i, a, r = 19) {
    const l = (f, x, u) => [c + f * Z(u * H), x, e + f * I(u * H)];
    w(o.g, t, r, 1, (f, x) => [l(s, x ? a : i, f), f * s * H, x * (a - i)], !0), n > 1e-4 && w(o.g, t, r, 1, (f, x) => [l(n, x ? a : i, f), f * n * H, x * (a - i)]);
    for (const f of [i, a]) w(o.g, t, r, 1, (x, u) => {
        const b = l(u ? s : n2(n, 1e-4), f, x);
        return [b, b[0], -b[2]]
    }, f === i)
}

function x3(o, t, c, e, n, s, i, a, r = 8) {
    return o.pipe(t, c, yn(22, e, n, s).map(([l, f]) => [l, i, f]), a, r)
}

function D6(o) {
    const {
        box: t,
        rod: c,
        pipe: e,
        mat: n,
        light: s
    } = o, i = -11.26, a = 9.727, r = 1.11, l = -4.5, f = a - l, x = n("nickel", 11643035, {
        roughness: .296,
        metalness: .8
    });
    t(x, null, i + .565, 2.918, (a + l) / 2, 1.09, .596, f), kt(o, x, i, a, 0, r, 2.62, 3.216, 26);
    for (const [u, b, d] of [
            [2.66, .045, q.nickel],
            [2.735, .028, q.silver],
            [2.822, .028, q.nickel],
            [2.909, .028, q.silver],
            [2.996, .028, q.nickel],
            [3.147, .045, q.nickel],
            [3.208, .009, q.bronze]
        ]) {
        const p = b > .04 ? .004 : .03;
        c("chrome", d, [i + r + p, u, l], [i + r + p, u, a], b, 10), x3(o, "chrome", d, i, a, r + p, u, b, 9)
    }
    for (const [u, b] of [
            [2.604, .026],
            [3.055, .043],
            [3.098, .013]
        ]) t("ox", q.lead, -10.145, u, (l + a) / 2, .027, b, f), kt(o, n("ox", q.lead), i, a, 1.094, 1.137, u - b / 2, u + b / 2);
    for (let u = 0; u < 13; u++) {
        const b = l + .032 + u * (f - .071) / 12;
        t("metal", 5786946, -10.148, 2.911, b, .012, .579, .012);
        for (const d of [2.613, 3.105]) c("bronze", q.bronze, [-10.154, d, b], [-10.127, d, b], .007, 6);
        t("nickel", q.silver, -10.444, 2.611, b, .586, .018, .009)
    }
    for (const [u, b, d] of [
            [-4.43, -2.16, 33],
            [-2.08, -1.69, 0],
            [-1.6, .28, 32],
            [.36, 1.48, 0]
        ]) {
        const p = d === 33 ? s(3407854, 8.35, 33) : d === 32 ? s(16722761, 8.8, 32) : n("ceramic", q.smoke);
        for (const m of [u + .045, b - .045]) c("china", q.chalk, [-10.117, 2.91, m], [-10.044, 2.91, m], .023, 8), c("rubber", q.pitch, [-10.053, 2.91, m], [-10.032, 2.91, m], .017, 8);
        e(p, null, [
            [-10.075, 2.91, u],
            [-10.026, 2.91, u],
            [-10.026, 2.91, b],
            [-10.075, 2.91, b]
        ], .013, 8, .017)
    }
    for (const u of [.63, 2.77, 3.19, 7.99, 9.12]) {
        const b = .134 + .205 * Z(u) * Z(u),
            d = [
                [-10.105, 3.049, u],
                [-10.061, 3.048, u + .015],
                [-10.015, 2.993, u + .033],
                [-10.014, 3.054 - b, u + .13]
            ];
        o.hose("rubber", q.coal, d, .0085, 9), c("bronze", q.copper, d.at(-1), [-10.018, 3.026 - b, u + .13], .005, 6)
    }
    t("nickel", q.smoke, -11.262, 2.907, 10.298, .025, .572, 1.17), t("paint", q.lead, -10.636, 2.611, 10.757, .042, .029, .27)
}

function L6(o) {
    const t = o.kit.mat("viewGlass", 12044734, {
            opacity: .162,
            roughness: .091,
            map: "/nocturne/hall-verriere.webp",
            normalMap: "/nocturne/hall-verriere-n.webp",
            bump: .258
        }),
        c = o.kit.mat("glass", 13756644, {
            map: "/marees/tower-rain.webp",
            normalMap: "/marees/tower-rain-n.webp",
            bump: .35,
            opacity: .545,
            alphaTest: .23,
            roughness: .084
        }),
        e = o.kit.mat("glass", 11854808, {
            opacity: .562,
            roughness: .067
        }),
        n = o.kit.mat("chrome", 10993336, {
            metalness: .59,
            roughness: .17
        }),
        s = o.kit.mat("glass", 15269887, {
            opacity: .535,
            roughness: .052
        }),
        i = o.kit.rng(4428236);

    function a(r, l, f, x, u, b) {
        const d = l - r,
            p = o.sub(-10.793, f, r, -H),
            m = [];
        if (u) {
            const k = [.34, .19, .075, .103, .057, .085, .029, .024, .044, .032, .066, .213, .31, .248, .42];
            for (let y = 0; y < k.length; y++) {
                const v = (y + (y && y < k.length - 1 ? i() * .51 - .255 : 0)) / (k.length - 1),
                    z = k[y] * (.54 + i() * .75);
                m.push([v * d, z])
            }
        }
        const h = [
            [0, 0],
            [d, 0],
            [d, x],
            [0, x]
        ];
        for (const k of u ? [0, 1] : [0]) {
            const y = u ? k ? m.map(([j, $], S) => [j, x - ($ * (S < 4 ? .97 : .56) + .143 * i())]) : m : h,
                v = k ? x : 0,
                z = (j, $) => [j / d, $ / x];
            if (!u) Y2(p, t, y.map(([j, $]) => [j, $, 0]), y.map(j => z(...j))), b && Y2(p, c, y.map(([j, $]) => [j, $, .0019]), y.map(j => z(...j)));
            else {
                for (const [j, $] of [
                        [t, 0],
                        [c, .0019]
                    ]) w(p.g, j, y.length - 1, 1, (S, T, Y) => {
                    const [A, P] = y[Y], X = T ? P : v;
                    return [
                        [A, X, $], ...z(A, X)
                    ]
                }, !!k);
                w(p.g, e, y.length - 1, 1, (j, $, S) => {
                    const [T, Y] = y[S];
                    return [
                        [T, Y, $ ? .0012 : -.007], T, $ * .006
                    ]
                }), p.pipe(n, null, y.map(([j, $]) => [j, $, .0011]), .0015, 4);
                for (let j = 1; j < y.length - 1; j += 2) {
                    const [$, S] = y[j], T = v + (S - v) * i();
                    p.pipe(e, null, [
                        [$, S, .0016],
                        [$ + .014, (S + T) * .5, .0016],
                        [$ - .027, T, .0016]
                    ], .0012, 4)
                }
            }
        }
        if (u)
            for (const k of [-1, 1]) {
                const y = k < 0 ? 0 : d,
                    v = [];
                for (let z = 0; z < 34; z++) {
                    const j = x * (.064 + .867 * (z + (z && z < 33 ? (i() - .5) * .8 : 0)) / 33),
                        $ = .018 + .024 * i() + .047 * i() ** 5 + .14 * (1 - I(z / 33 * g0)) ** 3;
                    v.push([y - k * $, j, 74e-5])
                }
                w(p.g, t, 1, 33, (z, j, $, S) => {
                    const [T, Y, A] = v[S], P = $ ? T : y;
                    return [
                        [P, Y, A], P / d, Y / x
                    ]
                }), w(p.g, e, 1, 33, (z, j, $, S) => {
                    const [T, Y, A] = v[S];
                    return [
                        [T, Y, $ ? A : -.0064], z, j
                    ]
                }), p.pipe(n, null, v, .0014, 4);
                for (let z = 0; z < 12; z++) {
                    const [j, $] = v[1 + Math.floor(30 * i())];
                    p.pipe(e, null, [
                        [j, $, .0013],
                        [(j + y) * .5, $ + .047, .0013],
                        [y, $ + .067, .0013]
                    ], .001, 4)
                }
            }
        if (!u && b) {
            if (r > 3.1) {
                const k = o.kit.rng(9881 + Math.round(r * 1e3));
                for (let y = 0; y < 32; y++) {
                    const v = .055 + .878 * k(),
                        z = d * v,
                        j = .052 + k() * (x - .17),
                        $ = p2(x - j - .016, .028 + .794 * k() ** 2),
                        S = 3 + Math.floor($ * 16),
                        T = .00134 + k() * .0023,
                        Y = Array.from({
                            length: S + 1
                        }, (A, P) => {
                            const X = P / S;
                            return [z + .009 * X * I(11 * X + v * 17) + .0017 * k(), j + $ * X, T * (.77 + .677 * k())]
                        });
                    w(p.g, s, 4, S, (A, P, X, B) => {
                        const [V, D, _] = Y[B], R = g0 * (A - .5), Q = _ * (1 - .67 * P);
                        return [
                            [V + Q * I(R), D, .002 + Q * Z(R)], A * Q * g0, P * $
                        ]
                    }), p.ball(s, null, Y[0][0], j, .003, .004, .0084, .0029, 6)
                }
            }
            for (let k = 0; k < 12; k++) {
                const y = .036 + (d - .072) * i(),
                    v = .052 + i() * (x - .128),
                    z = p2(x - v - .016, .028 + .313 * i() ** 2);
                p.pipe(s, null, [
                    [y, v, .002],
                    [y + .005, v + z * .34, .002],
                    [y - .004, v + z, .002]
                ], .00125 + i() * .0012, 4), p.ball(s, null, y, v, .0028, .0032, .0076, .0023, 6)
            }
        }
    }
    return a
}

function V6(o) {
    const {
        box: t,
        rod: c,
        block: e,
        span: n
    } = o, s = L6(o), i = [
        ["paint", 6440500, -10.764, .166, .167, .332],
        ["glaze", 13747371, -10.747, .469, .187, .417],
        ["glaze", 2257008, -10.744, .198, .189, .124],
        ["paint", q.teal, -10.744, .077, .189, .112],
        ["ox", q.lead, -10.821, .667, .172, .068],
        ["nickel", q.smoke, -10.77, .692, .41, .057],
        ["chrome", q.nickel, -10.738, .737, .446, .032],
        ["formica", q.bright, -10.812, .762, .312, .019],
        ["paint", q.bronze, -10.793, .808, .059, .071],
        ["nickel", q.bronze, -10.793, 2.259, .044, .049],
        ["paint", q.smoke, -10.796, 2.566, .141, .095]
    ];
    for (const r of [
            [-4.45, -3.78],
            [-1.6, -.41, .84, 2.02, 3.21, 4.4],
            [6.67, 7.766, 8.87, Z1]
        ]) {
        const l = r[0],
            f = r.at(-1),
            x = f - l;
        e(-10.746, (l + f) / 2, .431, x);
        for (const [u, b, d, p, m, h] of i)
            if (t(u, b, d, p, (l + f) / 2, m, h, x), f === Z1) {
                const k = d - l2;
                kt(o, o.mat(u, b), l2, Z1, k - m * .5, k + m * .5, p - h * .5, p + h * .5, 19)
            } for (const [u, b, d] of [
                [-10.525, .712, .02],
                [-10.995, .736, .011],
                [-10.805, .842, .01],
                [-10.77, 2.272, .007]
            ]) c("chrome", q.nickel, [u, b, l], [u, b, f], d, 8), f === Z1 && x3(o, "chrome", q.nickel, l2, Z1, u - l2, b, d, 6);
        for (let u = 0; u < x / .172; u++) {
            const b = l + .014 + u * .172;
            b > f || (t("ox", q.smoke, -10.654, .412, b, .007, .518, .005), u % 2 === 0 && t("bronze", 7950657, -10.893, .418, b, .015, .521, .02))
        }
        for (const [u, b] of r.entries()) {
            if ((!u || u === r.length - 1) && b !== Z1 && (t("pine", q.walnut, -10.784, 1.325, b, .181, 2.65, .083), t("nickel", q.nickel, -10.669, 1.321, b, .055, 2.641, .095), t("paint", q.claret, -10.885, 1.326, b, .02, 2.646, .091), e(-10.78, b, .274, .101)), g4(o, -10.796, b), !u) continue;
            const p = r[u - 1];
            s(p, b, .838, 1.401, b === 8.87 || b === -.41, b > 4 || u === 2), s(p, b, 2.268, .294, !1, !1)
        }
    }
    for (const r of [-2.69, 5.535]) {
        const l = r < 0 ? 2.16 : 2.27;
        t("paint", q.teal, -10.765, 2.537, r, .225, .153, l), t("nickel", q.nickel, -10.645, 2.536, r, .042, .062, l);
        for (const f of [.128, 2.41])
            for (const x of [-1, 1]) {
                const u = r + x * (l / 2 - .064);
                t("bronze", q.smoke, -10.786, f, u, .088, .1, .036), c("nickel", q.nickel, [-10.786, f - .06, u], [-10.786, f + .06, u], .015, 8)
            }
    }
    kt(o, o.mat("paint", 6309685), l2, Z1, .962, 1.084, 2.589, 2.811, 24), x3(o, "bronze", q.bronze, l2, Z1, .965, 2.653, .019, 7);
    const a = yn(8, l2, Z1, 1.056);
    for (let r = 0; r < a.length - 1; r++) n(a[r], a[r + 1], .394);
    for (let r = 1; r <= 3; r++) {
        const l = r * H / 3;
        g4(o, l2 + 1.005 * Z(l), Z1 + 1.005 * I(l), -l)
    }
    for (const [r, l, f] of [
            [o.mat("viewGlass", 13031628, {
                opacity: .138,
                roughness: .1,
                map: "/nocturne/hall-verriere.webp",
                normalMap: "/nocturne/hall-verriere-n.webp",
                bump: .245
            }), 1.006, 0],
            [o.mat("glass", 14803131, {
                map: "/marees/tower-rain.webp",
                normalMap: "/marees/tower-rain-n.webp",
                bump: .35,
                opacity: .545,
                alphaTest: .23,
                roughness: .084
            }), 1.003, .016]
        ]) w(o.g, r, 20, 1, (x, u) => [
        [l2 + l * Z(x * H), .84 + 1.71 * u, Z1 + l * I(x * H)], x * .883 + .051, f + .044 + .896 * u
    ]);
    e(-11.82, 10.664, .19, .203), t("paint", q.teal, -11.854, 1.352, 10.673, .168, 2.704, .234), t("nickel", q.silver, -11.861, 1.378, 10.544, .124, 2.731, .024)
}

function g4(o, t, c, e = 0) {
    const n = o.sub(t, 0, c, e);
    n.box("nickel", q.smoke, 0, 1.677, 0, .065, 1.832, .047);
    for (const s of [-1, 1]) {
        n.box("paint", 6507838, .036 * s, 1.674, 0, .017, 1.811, .028), n.box("chrome", q.nickel, .044 * s, 1.67, -.011, .008, 1.8, .009);
        for (const i of [.88, 2.16, 2.392]) n.rod("bronze", q.bronze, [.036 * s, i, 0], [.052 * s, i, 0], .005, 6)
    }
}

function C6(o) {
    D6(o), V6(o)
}

function Q6(o) {
    const t = o.kit.rng(6305186),
        c = 5.1 / 20,
        e = 15.4 / 60,
        n = [15326409, 13945531, 14932937, 14009510, 15194555, 15918548],
        s = [3156262, 2301473, 2499620, 3551276, 2366745];
    o.box("grout", 5786429, -13.2, -.103, 3.2, 5.1, .19, 15.4);
    for (let i = 0; i < 20; i++)
        for (let a = 0; a < 60; a++) {
            const r = -15.75 + (i + .5) * c,
                l = -4.5 + (a + .5) * e,
                f = (i + a) % 2 ? n : s,
                x = f[Math.floor(t() * f.length)],
                u = t() > .968,
                b = .0033 + t() * .0022,
                d = i * c + e * 17,
                p = a * e,
                m = o.mat("glaze", x, {
                    size: 1.021,
                    roughness: .274,
                    metalness: .024
                });
            if (!u) {
                const z = Pt(o.box(m, null, r, -.007, l, c - b, .014, e - b), d, p);
                t() < .022 && z.rotation.set((t() - .5) * .026, .017 * t(), (t() - .5) * .035);
                continue
            }
            const h = c * .49,
                k = e * .49,
                y = [
                    [-h, -k],
                    [-h, k],
                    [h, k],
                    [h, -k]
                ],
                v = [h * (t() - .5), k * (t() - .5)];
            for (let z = 0; z < 4; z++) {
                if (t() < .22) continue;
                const j = y[z],
                    $ = y[(z + 1) % 4],
                    S = [v, j, $].map(([T, Y]) => [r + T * .978, -.001 + (t() - .48) * .006, l + Y * .978]);
                Y2(o, m, S), Y2(o, o.mat("grout", q.parchment, {
                    side: b0
                }), [S[0], S[1],
                    [S[1][0], -.011, S[1][2]],
                    [S[0][0], -.011, S[0][2]]
                ])
            }
        }
}

function I6(o) {
    const {
        box: t,
        block: c,
        rod: e
    } = o;
    t("rotted", q.ivory, -15.668, 1.601, 3.2, .164, 3.202, 15.4), c(-15.666, 3.2, .214, 15.4), t("rotted", 13021332, -13.692, 1.602, 10.821, 3.79, 3.204, .158), c(-13.692, 10.81, 3.79, .215), c(-11.189, 10.846, 1.108, .111), t("rotted", q.cream, -10.709, 1.533, 10.47, .118, 3.066, .85), c(-10.709, 10.47, .118, .85);
    for (const [i, a] of [
            [-15.586, -13.7],
            [-12.1, -10.65]
        ]) t("rotted", 13747377, (i + a) / 2, 1.6, -4.42, a - i, 3.2, .16), c((i + a) / 2, -4.42, a - i, .16), t("paint", q.teal, (i + a) / 2, .47, -4.311, a - i, .94, .052), t("pine", q.walnut, (i + a) / 2, .947, -4.316, a - i, .066, .094);
    t("rotted", 12297349, -12.9, 2.833, -4.42, 1.6, .766, .16);
    for (const [i, a] of [
            [-13.747, -1],
            [-12.053, 1]
        ]) {
        t("paint", q.teal, i, 1.243, -4.383, .094, 2.486, .228), t("nickel", q.silver, i, 1.225, -4.261, .047, 2.45, .017);
        for (const r of [.26, 1.03, 2.05]) {
            t("bronze", 11570776, i + a * .026, r, -4.242, .046, .117, .018);
            for (const l of [-.035, .035]) e("metal", q.lead, [i + a * .021, r + l, -4.23], [i + a * .021, r + l, -4.223], .005, 5)
        }
    }
    t("paint", q.teal, -12.9, 2.513, -4.38, 1.79, .126, .233), t("nickel", q.nickel, -12.9, 2.49, -4.255, 1.677, .02, .026), t("glaze", 8202784, -15.564, .406, 3.19, .053, .808, 15.08);
    for (const [i, a] of [
            [.113, q.coal],
            [.789, q.claret],
            [.833, q.cream]
        ]) t("pine", a, -15.543, i, 3.19, .072, .052, 15.08);
    for (const i of [2.508, 2.536]) {
        e("bronze", q.bronze, [-15.553, i, -4.31], [-15.553, i, 10.751], .011, 9);
        for (let a = -4.16; a < 10.75; a += .897) e("nickel", q.smoke, [-15.553, i, a], [-15.553, i, a + .018], .015, 7)
    }
    const n = o.sub(-11.36, 1.717, -4.32);
    n.box("pine", q.walnut, 0, 0, 0, .79, 1.182, .041), L0(n, "affiche", 0, 0, .022, .76, 1.149);
    for (const i of [-.393, .393]) n.box("bronze", q.bronze, i, 0, .023, .024, 1.202, .037);
    for (const i of [-.589, .589]) n.box("bronze", q.bronze, 0, i, .023, .79, .026, .037);
    const s = o.sub(-13.967, 1.342, -4.261);
    s.box("paint", 6705985, 0, 0, -.013, .217, .289, .133);
    for (const i of [-.048, .048]) s.rod("china", q.chalk, [i, 0, .043], [i, 0, .094], .036, 12), s.rod("plastic", q.pitch, [i, 0, .093], [i, 0, .129], .029, 9), s.box("bronze", q.bronze, i, 0, .128, .031, .009, .006);
    s.pipe("ox", q.smoke, [
        [0, .138, 0],
        [0, 1.136, 0],
        [-.298, 1.148, 0],
        [-.406, 1.492, 0]
    ], .013, 8, .048)
}

function _6(o) {
    const t = o.sub(-14.775, 0, 10.732, g0);
    t.box("pine", 2496013, 0, 1.115, 0, 1.257, 2.239, .024);
    for (const n of [-.593, .593]) t.box("paint", q.teal, n, 1.158, .048, .118, 2.316, .116), t.box("pine", 7490352, n, 1.158, .108, .073, 2.316, .018);
    t.box("paint", q.teal, 0, 2.254, .055, 1.274, .136, .125);
    const c = t.sub(.009, .02, .049, -.043);
    c.box("paint", 3763044, 0, 1.071, 0, 1.031, 2.131, .057), c.box("nickel", 9997167, 0, .158, .036, 1.027, .307, .017);
    for (let n = 0; n < 8; n++) {
        const s = .448 - n * .128;
        for (const i of [.052, .271]) c.rod("ox", q.lead, [s, i, .042], [s, i, .048], .006, 5)
    }
    for (const n of [-.455, .455]) c.box("pine", q.teal, n, 1.217, .035, .038, 1.764, .024);
    const e = c.sub(0, 1.554, .045);
    e.g.rotation.x = H, e.rod("paint", 2042149, [0, -.016, 0], [0, .008, 0], .246, 40), e.hoop("chrome", q.silver, 0, .017, 0, .232, .021, 36, 8), e.hoop("bronze", q.bronze, 0, .014, 0, .254, .008, 36, 6), e.rod("iceglass", 10266506, [0, .008, 0], [0, .013, 0], .218, 28).material = o.mat("iceglass", 11843998, {
        opacity: .524
    });
    for (let n = -6; n <= 6; n++) {
        const s = .032 * n,
            i = hn(.218 ** 2 - s * s);
        e.rod("ox", q.lead, [s, .009, -i], [s, .009, i], .0016, 4), e.rod("ox", q.lead, [-i, .009, s], [i, .009, s], .0016, 4)
    }
    L0(c, "private", 0, 1.104, .032, .51, .133), c.box("nickel", q.smoke, .382, .956, .047, .09, .257, .034), c.pipe("chrome", q.nickel, [
        [.38, 1, .051],
        [.38, 1, .11],
        [.211, .991, .11],
        [.211, .991, .085]
    ], .014, 9, .016), c.rod("metal", q.coal, [.381, .893, .059], [.381, .893, .066], .014, 8);
    for (const n of [.22, 1.941]) t.box("bronze", q.bronze, -.493, n, .093, .149, .123, .021), t.rod("nickel", q.silver, [-.54, n - .091, .117], [-.54, n + .091, .117], .017, 10);
    o.block(-14.775, 10.656, 1.35, .174)
}

function G6(o) {
    const {
        box: i,
        rod: a
    } = o, r = o.kit.rng(7137997);
    i("lightraked", q.smoke, -13.2, 3.122, 3.2, 5.1, .196, 15.4), i("ox", q.coal, -10.784, 2.843, 3.173, .274, .427, 15.23);
    const l = [
        [-12.243, 5.284, .51, .737],
        [-13.523, 7.573, .732, .393],
        [-14.115, -1.276, .294, .443],
        [-11.772, 1.54, .244, .51],
        [-13.443, .883, .71, .582]
    ];
    for (let b = -4.293; b < 10.79; b += .793) i("pine", q.walnut, -13.17, 2.976, b, 4.87, .127, .064);
    const f = new m3([new M2(-15.587, -4.361), new M2(-10.677, -4.361), new M2(-10.677, 10.757), new M2(-15.587, 10.757)]);
    for (const [b, d, p, m] of l) {
        const h = [];
        for (let v = 0; v < 47; v++) {
            const z = c0 * v / 47,
                j = .817 + r() * .281 + .059 * I(z * 4);
            h.push(new M2(b + p * Z(z) * j, d + m * I(z) * j))
        }
        f.holes.push(new On(h));
        const k = o.mat("lightraked", 15982275, {
            side: b0
        });
        w(o.g, k, h.length, 6, (v, z, j, $) => {
            const S = h[j % h.length],
                T = 1 + z * (.18 + .081 * I(v * c0 * 7) + .073 * Z(v * c0 * 9)) - .025,
                Y = b + T * (S.x - b),
                A = d + T * (S.y - d),
                P = 2.803 - .0015 - .009 * (1 - z) * (.5 + .5 * I(v * c0 * 13)),
                X = [.167, .191, .262, .438, .728, .846, 1][$],
                B = p3(X + .057 * (1 - z) * Z(v * c0 * 11 + $));
            return [
                [Y, P, A], Y + .578, A + .734, [B, B * (.716 + .284 * z), B * (.491 + .509 * z)]
            ]
        });
        const y = o.mat("rotted", 7558202, {
            side: b0
        });
        w(o.g, y, h.length, 1, (v, z, j) => {
            const $ = h[j % h.length];
            return [
                [$.x, 2.803 + z * .037, $.y], v * (p + m) * g0, z * .037
            ]
        });
        for (let v = 0; v < h.length; v++) {
            const z = h[v],
                j = h[(v + 1) % h.length],
                $ = r();
            if ($ > .49) continue;
            const S = [
                [z.x, 2.803 + .004, z.y],
                [j.x, 2.803 + .006, j.y],
                [(j.x + z.x) / 2 + (b - z.x) * .182, 2.803 - .19 * r() ** 3, (j.y + z.y) / 2 + (d - j.y) * .18]
            ];
            Y2(o, y, S), $ < .192 && o.pipe("pine", 7754043, [S[0], S[2],
                [S[2][0] + .024, S[2][1] - .052, S[2][2] + .051]
            ], .0024, 4)
        }
        for (let v = -p; v < p + .062; v += .109) {
            const z = 2.886 + r() * .007;
            if (r() < .439) {
                const j = d - m * (r() - .193);
                i("pine", q.honey, b + v, z, d - m - .057 + (j - d + m) / 2, .052, .034, j - d + m + .158);
                const $ = d + m * (.36 + r() * .35);
                T6(o, "pine", q.honey, [b + v, z, d + m + .092], [b + v - .061, z - .104 * r(), $], .025, .062)
            } else i("pine", q.honey, b + v, z, d, .047, .022, 2 * m + .36)
        }
        o.hose("rubber", q.pitch, [
            [b - .092, 2.913, d - m],
            [b - .205, 2.806, d - .083],
            [b + .061, 2.721, d],
            [b + .133, 2.917, d + m]
        ], .008, 13)
    }
    const x = new B4(f);
    x.rotateX(H);
    const u = x.attributes.uv;
    for (let b = 0; b < u.count; b++) u.setXY(b, u.getX(b) + .578, u.getY(b) + .734);
    U1(o.g, o.mat("lightraked", 15982275, {
        side: b0
    }), x, [0, 2.803, 0]);
    for (let b = -3.846; b < 10.74; b += 1.247) l.some(([, d, , p]) => Math.abs(b - d) < p) || i("paint", 12034945, -13.143, 2.803 - .005, b, 4.871, .013, .013);
    for (const [b, d] of [
            [-15.587, 1],
            [-10.677, -1]
        ]) w(o.g, o.mat("lightraked", q.cream, {
        side: b0
    }), 10, 1, (m, h) => {
        const k = H * m;
        return [
            [b + d * (1 - Z(k)) * .23, 2.803 - .23 * (1 - I(k)), h ? 10.757 : -4.361], m * .23 * H, -4.361 + h * (10.757 - -4.361)
        ]
    }), a("bronze", 8410668, [b + .066 * d, 2.803 - .095, -4.361], [b + .066 * d, 2.803 - .095, 10.757], .015, 8)
}

function F6(o) {
    for (const [t, c] of [7.46, 3.8, .85, -2.1].entries()) {
        const e = t === 0 || t === 3,
            n = o.sub(-12.9, 2.03, c),
            {
                turn: s,
                rod: i
            } = n,
            a = e ? q.coal : q.pitch;
        i("ox", q.lead, [0, .755, 0], [0, 1.011, 0], .024, 7), s("bronze", q.smoke, 0, 0, 0, [
            [.019, .669],
            [.058, .685],
            [.083, .752],
            [.082, .783]
        ], 16), i("rubber", a, [0, .187, 0], [0, .761, 0], .008, 8), s("bronze", q.bronze, 0, 0, 0, [
            [.069, .148],
            [.063, .192],
            [.042, .212],
            [.035, .25],
            [.023, .278],
            [.009, .279]
        ], 19);
        for (const f of [.172, .204, .257]) n.hoop("chrome", q.smoke, 0, f, 0, f < .175 ? .068 : f < .24 ? .056 : .032, .005, 15);
        const r = e ? o.kit.mat("light", 16764554, {
            emission: 2.33,
            finish: 18,
            map: "/nocturne/diner-laminate.webp",
            size: .424,
            repeat: !0,
            side: b0
        }) : n.mat("china", q.cream, {
            side: b0
        });
        s(r, null, 0, 0, 0, [
            [.219, -.014],
            [.222, .003],
            [.212, .062],
            [.193, .104],
            [.153, .151],
            [.098, .177],
            [.057, .18]
        ], 34, 17, .0027), n.hoop("bronze", 9925702, 0, -.009, 0, .22, .004, 34);
        for (const f of [.098, .114, .13, .146]) n.hoop("nickel", q.lead, 0, f, 0, .026, .005, 11, 4);
        const l = e ? n.light(16770736, 11.86) : n.mat("china", 11184026);
        s(l, null, 0, 0, 0, [
            [0, -.056],
            [.024, -.047],
            [.039, -.021],
            [.042, .016],
            [.034, .046],
            [.022, .071],
            [.022, .089]
        ], 17)
    }
}

function Z6(o) {
    Q6(o), I6(o), _6(o), G6(o), C6(o), F6(o)
}
const zn = {
        x: -11.49,
        z: 8.875,
        w: 1.064,
        d: 1.29,
        y: .779
    },
    vn = -13.085,
    Mn = 8.89,
    qn = [
        [-11.486, -.052],
        [-11.474, 2.91]
    ];

function Ht(o, t, c, e, n, s, i = !1) {
    const a = o.sub(t, 0, c, e),
        {
            box: r,
            rod: l,
            pipe: f,
            mat: x,
            ball: u
        } = a,
        b = o.kit.rng(i ? 16419 : 121059),
        d = n * .5,
        p = n / s,
        m = i ? 11218980 : 10430495,
        h = 7151897;
    r("pine", q.pitch, 0, .068, -.002, n - .126, .136, .627), r("pine", q.walnut, 0, .207, -.032, n - .059, .185, .689), E0(a, "hide", h, 0, .268, -.011, n - .037, .154, .72, .071);
    for (const A of [.137, .294]) {
        r("chrome", q.nickel, 0, A, .344, n - .071, .016, .024);
        for (const P of [-1, 1]) r("nickel", q.silver, P * (d - .019), A, -.005, .014, .017, .644)
    }
    r("pine", q.pitch, 0, .659, -.318, n - .059, .807, .099).rotation.x = -.028, r("hide", h, 0, .669, -.365, n - .04, .792, .027);
    const k = Math.floor(s * .71),
        y = [
            [.376, -.062],
            [.421, -.073],
            [.473, -.094],
            [.541, -.104],
            [.615, -.107],
            [.678, -.111],
            [.772, -.119],
            [.868, -.132],
            [.934, -.148],
            [1.003, -.16],
            [1.049, -.182],
            [1.078, -.214],
            [1.086, -.266],
            [1.081, -.301],
            [1.059, -.337],
            [1.027, -.37]
        ];

    function v(A) {
        return (1 - f2((d - Math.abs(A)) / .059)) * .048
    }
    const z = [0, 0, .11, .41, .72, .91, 1, .95, .75, .39, .11, 0, 0, 0, 0, 0],
        j = (A, P) => i ? z[A] * (.057 + .008 * I(A * 6.92 + P * 9.131) + .013 * I(A * 4.65 + P * 55)) : 0;
    for (let A = 0; A < s; A++) {
        const P = A === k,
            X = A + 1 === k,
            B = (b() - .5) * .003,
            V = x("hide", [m, 9905177, 11085858, 11415584, 9642007][(A * 7 + 1) % 5]),
            D = (R, Q) => {
                const [o0, U] = y[Q], a0 = -d + (A + R) * p + .0035 * I(Q * .47 + A) * I(g0 * R) + (P ? (1 - R) * j(Q, 1) : X ? -R * j(Q, -1) : 0), k0 = $(R), p0 = I(R * 16.1 + Q * .33) * I(Q * 3.1 + A * .59), l0 = B + I(Q * .8 + A * 2.85) * .002, A0 = f2((Q - 10) / 3), G0 = U + (.029 * k0 + .0029 * p0 + l0 - v(a0)) * (1 - A0), J0 = o0 + (.018 * k0 - v(a0) + l0) * A0, h1 = .81 + k0 * .18 + .04 * p0;
                return [
                    [a0, J0, G0], a0 + .335, o0 + .017 * Q, [h1, h1, h1]
                ]
            };
        w(a.g, V, i ? 10 : 7, y.length - 1, (R, Q, o0, U) => D(R, U));
        const _ = y.map((R, Q) => D(0, Q)[0]);
        A > 0 && (!i || A !== k) && f("vinyl", q.oxblood, _, .0023, 4)
    }

    function $(A) {
        return Math.pow(n2(0, I(g0 * A)), .497)
    }
    if (i) {
        let B = function(D) {
            let _ = 0;
            for (; _ < y.length - 2 && y[_ + 1][0] < D;) _++;
            const R = p3((D - y[_][0]) / (y[_ + 1][0] - y[_][0]));
            return z[_] * (1 - R) + z[_ + 1] * R
        };
        const A = -d + k * p,
            P = x("froth", 15715207, {
                side: b0
            }),
            X = x("hide", 7812385, {
                side: b0
            });
        for (const D of [-1, 1]) {
            const _ = [];
            for (let Q = 2; Q <= 10; Q++) {
                const [o0, U] = y[Q], a0 = j(Q, D);
                _.push([A + D * a0, o0, U + .001]);
                const [k0, p0] = y[Q + 1];
                for (let l0 = 0; l0 < 5; l0++) {
                    const A0 = (l0 + .32 + b() * .53) / 5,
                        G0 = a0 * (1 - A0) + A0 * j(Q + 1, D),
                        J0 = A + D * G0,
                        h1 = (1 - A0) * o0 + A0 * k0,
                        S1 = U * (1 - A0) + A0 * p0,
                        P1 = [J0 - D * .015 * b(), h1 + .007, S1 + .008 + .022 * b()],
                        r2 = [
                            [J0 + D * .003, h1 - .018, S1 - .012], P1, [J0 + D * .005, h1 + .015, S1 + .004]
                        ];
                    Y2(a, X, r2), b() < .63 && u(P, null, J0 - D * .004, h1, S1 - .013, .012, .02, .014, 6)
                }
            }
            f("pine", q.honey, _, .005, 5);
            const R = x("froth", 16239494, {
                side: b0
            });
            w(a.g, R, 5, 41, (Q, o0, U, a0) => {
                const k0 = .426 + .58 * o0,
                    p0 = B(k0),
                    l0 = A + D * (p0 * (.013 + Q * .052) + I(a0 * 1.713) * .007);
                return [
                    [l0, k0, -.186 + .097 * Q - .057 * o0 + .016 * I(U * 3.81 + a0 * 5.72)], l0, k0
                ]
            });
            for (let Q = 0; Q < 24; Q++) {
                const o0 = .493 + b() * .42,
                    U = A + D * j(3 + Q % 6, D);
                f("fabric", q.cream, [
                    [U, o0, -.116],
                    [U - D * .021, o0 - .009, -.104],
                    [U - D * .037, o0 - .027, -.116]
                ], 96e-5, 4)
            }
        }
        const V = [];
        for (let D = 0; D <= 230; D++) {
            const _ = D / 230 * c0 * 15;
            V.push([A + .026 * Z(_), .449 + D / 230 * .563, -.187 + .023 * I(_) - .039 * D / 230])
        }
        f("chrome", 14200444, V, .00276, 5), r("rubber", q.pitch, A, .736, -.255, .149, .637, .018)
    }
    for (const A of [-1, 1]) {
        const P = A * (d - .015),
            X = a.sub(P, 0, 0, A * H),
            B = y.slice(0, 14).map(([_, R]) => [-A * (R - .029), _]);
        B.push([A * .374, 1.021], [A * .373, .365]);
        const V = new B4(new m3(B.map(_ => new M2(..._)))),
            D = new qt(V, x("hide", h, {
                side: b0
            }));
        X.g.add(D), f("chrome", q.nickel, [
            [P, .326, .038],
            [P, .363, -.111],
            [P, .732, -.163],
            [P, .996, -.194],
            [P, 1.067, -.239],
            [P, 1.043, -.354],
            [P, .163, -.36]
        ], .013, 7, .034);
        for (const _ of [.208, .581, .944]) l("bronze", q.bronze, [P - A * .006, _, -.273], [P + A * .018, _, -.273], .009, 6)
    }
    for (const A of [.649, .955]) {
        r("chrome", q.silver, 0, A, -.386, n - .025, .015, .013);
        for (const P of [-1, 1]) l("nickel", q.bronze, [P * (d - .057), A, -.386], [P * (d - .057), A, -.399], .007, 6)
    }
    l("chrome", q.nickel, [-d, 1.064, -.347], [d, 1.064, -.347], .015, 9);
    const S = [
            [-.163, .347],
            [-.103, .412],
            [-.032, .441],
            [.053, .445],
            [.138, .444],
            [.245, .454],
            [.324, .453],
            [.371, .439],
            [.404, .405],
            [.406, .372],
            [.392, .328],
            [.355, .303],
            [.297, .299]
        ],
        T = x("hide", m),
        Y = (A, P) => {
            const X = (A - .5) * n,
                [B, V] = S[P],
                D = I(A * p2(8, s) * g0),
                _ = v(X),
                R = .014 * I(g0 * A) ** 2,
                Q = .0034 * I(A * 49 + P * .67) + .0023 * Z(A * 71 - P) + .0065 * $(D ** 2);
            return [
                [X, V + (Q - R - _) * (1 - f2((P - 6) / 5)), B - _ * f2((P - 5) / 2)], X - .135, B - P * .021
            ]
        };
    w(a.g, T, i ? 69 : 34, S.length - 1, (A, P, X, B) => Y(A, B), !0);
    for (const A of [7, 11]) f("hide", h, Array.from({
        length: 34
    }, (P, X) => Y(X / 33, A)[0]), .0049, 5);
    for (const A of [-1, 1]) {
        const P = A * (d - .004),
            X = S.map((V, D) => Y(A > 0 ? 1 : 0, D)[0]),
            B = x("hide", h, {
                side: b0
            });
        w(a.g, B, X.length - 1, 1, (V, D, _) => [
            [P, D ? X[_][1] : .291, X[_][2]], X[_][2], D * .192
        ]), f("hide", h, X, .0048, 5)
    }
    o.block(t, c, n, .806, e, -.2, 1.143)
}

function k4(o, t, c, e, n, s, i) {
    const a = o.sub(t, 0, c),
        {
            turn: r,
            rod: l
        } = a,
        f = e > 1 && n > 1 ? [-.318, .318] : [0];
    for (const x of f) r("chrome", q.silver, 0, 0, x, [
        [.207, .002],
        [.208, .013],
        [.189, .028],
        [.122, .044],
        [.069, .061],
        [.046, .099],
        [.038, .106],
        [.038, s - .128],
        [.094, s - .093]
    ], 20), l("ox", q.pitch, [0, s - .101, x], [0, s - .073, x], .164, 12), a.hoop("nickel", q.nickel, 0, .073, x, .054, .006, 15);
    E0(a, "pine", q.walnut, 0, s - .063, 0, e - .05, .043, n - .05, i - .02), E0(a, "chrome", q.nickel, 0, s - .032, 0, e, .048, n, i, 8), E0(a, "formica", 16775152, 0, s - .008, 0, e - .009, .016, n - .009, i - .0045, 8);
    for (const [x, u, b] of [
            [-.007, q.bright, .0057],
            [-.027, q.lead, .003],
            [-.043, q.nickel, .0052],
            [-.055, q.smoke, .004]
        ]) ho(a, "chrome", u, 0, s + x, 0, e, n, i, b, 7, 5);
    o.block(t, c, e + .005, n + .005, 0, -.2, s + .018)
}

function Ot(o, t, c, e) {
    const n = o.sub(t, 0, c, e),
        {
            pipe: s,
            rod: i,
            box: a
        } = n;
    for (const r of [-1, 1]) {
        s("nickel", q.nickel, [
            [.218 * r, .016, -.248],
            [.19 * r, .414, -.139],
            [.19 * r, .431, .198],
            [.219 * r, .019, .23]
        ], .014, 8, .044);
        for (const l of [-1, 1]) i("rubber", q.pitch, [.218 * r, 0, l < 0 ? -.249 : .23], [.216 * r, .034, l < 0 ? -.243 : .229], .016, 6);
        s("chrome", q.silver, [
            [r * .185, .398, .14],
            [r * .225, .43, -.084],
            [r * .224, .532, -.182],
            [r * .211, .796, -.246]
        ], .013, 8, .035)
    }
    s("chrome", q.nickel, [
        [-.211, .71, -.214],
        [-.211, .865, -.259],
        [.211, .865, -.259],
        [.211, .71, -.214]
    ], .0125, 8, .059);
    for (const r of [-.117, .02, .157]) {
        const l = a("paint", 9844258, 0, .457, r, .416, .025, .121);
        l.rotation.x = -.023;
        for (const f of [-1, 1]) i("metal", q.nickel, [.183 * f, .464, r], [.183 * f, .471, r], .007, 6)
    }
    for (const r of [.583, .691, .8]) {
        const l = -.155 - .28 * (r - .43),
            f = a("paint", q.coral, 0, r, l, .391, .094, .019);
        f.rotation.x = -.27;
        for (const x of [-1, 1]) i("nickel", q.nickel, [.167 * x, r, l - .021], [.167 * x, r, l + .018], .0068, 6), a("iron", q.smoke, .189 * x, r, l, .058, .035, .017)
    }
    o.block(t, c, .47, .525, e, -.2, .89)
}

function N6(o) {
    Ht(o, vn, Mn, H, 2.29, 13, !0);
    const t = zn;
    k4(o, t.x, t.z, t.w, t.d, t.y, .196);
    for (const [c, e] of qn) k4(o, c, e, 1.008, .722, .758, .109);
    Ht(o, -11.474, -.939, 0, 1.038, 7), Ht(o, -11.474, .852, g0, 1.038, 7), Ot(o, -11.537, 3.827, g0 - .231), Ot(o, -11.504, 2.046, -.139), Ot(o, -11.372, 7.618, .162)
}

function w1(o, t, c, e, n = !1, s = q.pearl) {
    const i = n ? 30 : 14;
    if (o.turn("china", s, t, c, e, [
            [0, .003],
            [.034, .001],
            [.039, 0],
            [.041, .005],
            [.075, .017],
            [.081, .022],
            [.081, .024],
            [.077, .026],
            [.042, .011],
            [0, .01]
        ], i), n) {
        o.hoop("glaze", 8937793, t, c + .025, e, .077, .0012, 29, 4);
        for (const a of [-.7, -.85, 1.56, 1.49]) o.ball("paint", 6632729, t + .05 * Z(a), c + .0143, e + .05 * I(a), .0025, .0011, .005, 7)
    }
}

function t1(o, t, c, e, n = 0, s = !1, i = !1, a = !1) {
    const r = o.sub(t, c, e, n);
    i && (r.g.translateY(.0295), r.g.rotation.x = H - .228);
    const l = s ? 29 : 12,
        f = s ? 16775406 : 15326409,
        x = s ? [
            [0, .003],
            [.019, .003],
            [.02, 3e-4],
            [.024, 3e-4],
            [.025, .004],
            [.024, .007],
            [.03, .013],
            [.037, .028],
            [.043, .05],
            [.046, .072],
            [.0465, .079],
            [.045, .081],
            [.042, .081],
            [.0405, .079],
            [.04, .062],
            [.036, .039],
            [.028, .018],
            [.02, .013],
            [0, .011]
        ] : [
            [0, .001],
            [.023, .001],
            [.029, .013],
            [.042, .051],
            [.046, .079],
            [.041, .08],
            [.036, .04],
            [.019, .013],
            [0, .011]
        ];
    if (r.turn("china", f, 0, 0, 0, x, l), r.hose("china", f, [
            [-.042, .066, 0],
            [-.057, .069, 0],
            [-.069, .063, 0],
            [-.071, .048, 0],
            [-.059, .033, 0],
            [-.036, .024, 0]
        ], .0057, s ? 17 : 8, s ? 8 : 5), a || s) {
        const u = r.mat("paint", a ? 3217415 : 6697492, {
            roughness: .118
        });
        r.rod(u, null, [0, a ? .052 : .012, 0], [0, a ? .054 : .014, 0], a ? .039 : .022, l), a && r.hoop("paint", 9194531, 0, .054, 0, .037, .0016, l, 4)
    }
    if (s) {
        const u = r.mat("paint", 7880989, {
            side: b0,
            roughness: .291
        });
        for (const [d, p, m] of [
                [.42, .094, .064],
                [.317, .043, .037],
                [.256, .014, .025],
                [1.776, .039, .037],
                [-.237, .054, .013]
            ]) {
            const h = [.003, .009, .014, .017, .024, .036, .047, .061, .071];
            w(r.g, u, 3, 7, (k, y, v, z) => {
                const j = .08 - (h[z] - .002) * m / .06,
                    $ = .04698 - .0137 * ((.081 - j) / .067) ** 1.92,
                    S = d + .021 * I(z * 1.07) + (k - .5) * p * (1 - .79 * y);
                return [
                    [I(S) * $, j, Z(S) * $], k, y
                ]
            }, !0)
        }
        const b = [];
        for (let d = 0; d < 42; d++) {
            const p = d / 42 * c0;
            b.push([.0378 * I(p), .047 + .0016 * Z(9 * p), .0378 * Z(p)])
        }
        r.pipe("paint", 6762518, b, .0012, 4);
        for (const d of [.22, .056, -.361, 1.731, 2.883, -2.14]) {
            const p = .044 * Z(d),
                m = .044 * I(d);
            r.ball("paint", 7950380, p, .08073, m, .0027, 98e-5, .0024, 6)
        }
    }
    return r
}

function go(o, t, c, e, n) {
    const s = o.sub(t, c, e, n),
        i = s.mat("chrome", q.nickel, {
            side: b0,
            roughness: .113
        });
    w(s.g, i, 10, 12, (a, r) => {
        const l = g0 * (a - .5),
            f = (g0 - .012) * (r - .5),
            x = .0136 * I(l) * Z(f),
            u = .021 * I(f);
        return [
            [x, .0083 * (1 - Z(l) * Z(f)), u], x, -u
        ]
    }, !0), w(s.g, i, 4, 11, (a, r) => {
        const l = (a - .5) * (.0062 + .0084 * r * r + .0043 * I(r * g0) ** 6);
        return [
            [l, .008 + .005 * I(r * g0) - .003 * r + .0013 * Z(a * g0), .019 + r * .106], l, .106 * r
        ]
    }, !0), s.ball("chrome", q.smoke, 0, .005, .124, .007, .001, .0058, 9)
}

function oo(o, t, c, e, n = 0, s = !1, i = !1) {
    const a = o.sub(t, c, e, n);
    s && (a.g.translateY(.034), a.g.rotation.x = H - .059);
    const r = i ? 30 : 14,
        l = o.kit.mat("glass", 12771035, {
            roughness: .073,
            opacity: i ? .236 : .312,
            side: b0
        });
    a.turn(l, null, 0, 0, 0, [
        [.001, .001, 0],
        [.032, .001],
        [.033, .008],
        [.039, .089],
        [.039, .096, 0],
        [.037, .097, 0],
        [.034, .012, 0],
        [0, .012, 0]
    ], r, r / 2, .0014);
    const f = o.kit.mat("glass", 12245719, {
        opacity: .638,
        roughness: .075
    });
    for (const [x, u, b] of [
            [.097, .038, .0016],
            [.004, .032, .0025]
        ]) a.hoop(f, null, 0, x, 0, u, b, r, 4);
    if (i)
        for (let x = 0; x < 12; x++) {
            const u = c0 * x / 12;
            a.rod(f, null, [.032 * Z(u), .004, .032 * I(u)], [.034 * Z(u), .019, .034 * I(u)], .001, 4)
        }
}

function ko(o, t, c, e, n = !1) {
    const s = o.sub(t, c, e),
        i = n ? 36 : 16,
        a = o.kit.mat("glass", 15264989, {
            opacity: .34,
            roughness: .07
        });
    s.turn(a, null, 0, 0, 0, [
        [0, .004, 0],
        [.036, .002],
        [.042, .004],
        [.046, .012],
        [.051, .042],
        [.05, .066],
        [.041, .102],
        [.038, .124],
        [.037, .136, 0],
        [.032, .132, 0],
        [.034, .11, 0],
        [.043, .079],
        [.048, .043],
        [.039, .009],
        [0, .008, 0]
    ], i, i / 2, .0016);
    const r = s.mat("foam", 15982500, {
        map: "/surface/paper.webp",
        repeat: !0,
        size: .11,
        roughness: .674
    });
    s.turn(r, null, 0, 0, 0, [
        [0, .008],
        [.035, .008],
        [.043, .019],
        [.046, .046],
        [.044, .067],
        [.036, .072],
        [.017, .077],
        [0, .078]
    ], i), s.turn("chrome", q.nickel, 0, 0, 0, [
        [.038, .125],
        [.041, .128],
        [.041, .135],
        [.038, .136],
        [.039, .143],
        [.037, .149],
        [.032, .153],
        [.012, .158],
        [.007, .161],
        [.007, .196],
        [.004, .196],
        [.004, .154]
    ], i), s.rod("metal", q.pitch, [0, .186, 0], [0, .195, 0], .0046, 9);
    for (const l of [.129, .139, .147]) s.hoop("nickel", q.silver, 0, l, 0, l === .147 ? .038 : .041, .0016, i, 5);
    if (n) {
        const l = o.kit.mat("glass", q.bright, {
            opacity: .615,
            roughness: .1
        });
        s.hoop(l, null, 0, .005, 0, .038, .0036, 34, 6), s.hoop(l, null, 0, .119, 0, .039, .0017, 32, 4), s.pipe("chrome", q.nickel, [
            [.004, .179, 0],
            [.011, .185, 0],
            [.002, .196, 0]
        ], .0019, 5, .0029);
        const f = o.kit.rng(25516);
        for (let x = 0; x < 92; x++) {
            const u = f() * c0,
                b = .043 + f() ** 3 * .051;
            s.ball("china", q.chalk, b * Z(u), 66e-5, b * I(u), 66e-5 + f() * 82e-5, 84e-5, .0014, 4)
        }
    }
}

function Oo(o, t, c, e, n = 0, s = .116) {
    L0(o, "stain", t, c + 62e-5, e, s, s, n, -H, 0, X2(o, "paint", 14255426, {
        roughness: .257
    }))
}

function S3(o, t, c, e, n, s = !1) {
    const i = o.sub(t, c, e, n);
    i.box("paper", s ? q.cream : 15591631, 0, .004, 0, .031, .009, .068);
    for (const a of [-1, 1]) i.box("paper", 14403230, 0, .003, a * .036, .03, .004, .009);
    L0(i, "sugar", 0, .00868, 0, .029, .041, 0, -H)
}

function P3(o, t, c, e, n, s = .013) {
    const i = o.sub(t, c, e, n);
    i.rod("bronze", q.brass, [0, 0, 0], [0, .00196, 0], s, 24), L0(i, "token", 0, .00204, 0, s * 2, s * 2, 0, -H, 0, X2(o, "metal", 16769967)), i.hoop("chrome", 14399094, 0, .00192, 0, s * .924, 39e-5, 19, 4)
}
const E6 = [3163436, 4991250, 2439214, 6374177, 1650463, 6370849];

function T1(o, t, c, e, n = 0, s = 0, i = !1, a = !1) {
    const r = o.sub(t, c, e, n);
    a && (r.g.translateY(.034), r.g.rotation.x = H + .047);
    const l = E6[s % 6],
        f = s === 1 || s === 2,
        x = i ? 16 : 9,
        u = f ? .274 : .219,
        b = f ? .034 : .029,
        d = {
            roughness: .086,
            metalness: .31
        },
        p = r.kit.mat("ceramic", l, d),
        m = u * .564;
    if (r.turn(p, null, 0, 0, 0, [
            [0, .004],
            [b * .881, .001],
            [b, .009],
            [b, m],
            [b * .913, m + .014],
            [.015, m + .044],
            [.011, u - .017],
            [.014, u - .014],
            [.014, u - .003],
            [.009, u - .003],
            [.009, u - .014]
        ], x), r.rod("plastic", 1118476, [0, u - .021, 0], [0, u - .013, 0], .01, 6), i && (r.hoop("ceramic", l, 0, u - .007, 0, .014, .0019, x, 4), r.hoop("ceramic", l, 0, .011, 0, b, .0018, x, 4)), s % 6 !== 5) {
        const h = new D4(b + 7e-4, b + 7e-4, .077, i ? 9 : 5, 1, !0, -1.23, 2.46);
        co(r, ["soda", "sugar", "milk", "soda", "soda"][s % 6], h, X2(o), 0, .072, 0)
    }
    return r
}

function T3(o, t, c, e, n, s = "cafe") {
    const i = o.sub(t, c, e, n);
    i.rod("paint", s === "cafe" ? q.honey : q.claret, [0, 0, 0], [0, .167, 0], .06, 13);
    for (const a of [.004, .161, .169]) i.hoop("nickel", q.silver, 0, a, 0, .059, .003, 14, 4);
    i.rod("nickel", q.silver, [0, .161, 0], [0, .168, 0], .061, 15), co(i, s, new D4(.061, .061, .136, 10, 1, !0, -1.211, 2.422), X2(o), 0, .083, 0)
}

function Ut(o, t, c, e, n, s, i = 919) {
    const a = o.sub(t, c, e, n),
        r = o.kit.rng(i),
        l = i % 2 ? 9316636 : 12756336,
        f = i % 2 ? "paint" : "pine";
    a.box(f, l, 0, .014, 0, .433, .026, .316);
    for (const x of [-1, 1]) {
        for (const u of [.041, .166, .223]) a.box(f, l, 0, u, .153 * x, .433, .039, .016), a.box(f, l, .209 * x, u, 0, .016, .039, .308);
        a.box(f, l, 0, .104, .152 * x, .429, .113, .014), L0(a, "crate", 0, .109, .161 * x, .312, .097, x === 1 ? 0 : g0);
        for (const u of [-1, 1]) a.box(f, l, .214 * x, .132, .122 * u, .014, .212, .074), a.box(f, l, .197 * x, .127, .158 * u, .031, .226, .019), a.box("nickel", q.lead, .217 * x, .193, .139 * u, .025, .089, .048);
        for (let u = 0; u < 5; u++) a.box(f, l, .081 * (u - 2), .118, .16 * x, .009, .222, .008);
        for (const u of [.029, .218]) a.box("ox", q.smoke, 0, u, .164 * x, .435, .008, .009)
    }
    for (const x of [-.14, -.07, 0, .07, .14]) a.box(f, q.walnut, x, .083, 0, .006, .136, .303);
    for (let x = 0; x < 5; x++)
        for (let u = 0; u < 3; u++) r() > s || T1(a, (x - 2) * .074, .027, (u - 1) * .081, r() * c0, Math.floor(r() * 6))
}
const {
    exp: R6
} = Math, W6 = o => o.kit.mat("towel", 16777215, {
    map: "/nocturne/debris-linge.webp",
    normalMap: "/nocturne/debris-linge-n.webp",
    size: 1,
    bump: .84,
    repeat: !1,
    side: b0
});

function y4(o, t) {
    const c = t ? .645 : 1.145,
        e = t ? [
            [.041, .071],
            [.067, .099],
            [.084, .119],
            [.051, .176],
            [.035, .243],
            [.056, .29],
            [.03, .347],
            [.026, .398],
            [.026, .464],
            [.039, .516],
            [.047, .564],
            [.033, .614],
            [.019, .662],
            [-.045, .679],
            [-.134, .684],
            [-.205, .707],
            [-.343, .717],
            [-.399, .733]
        ] : [
            [.037, -.354],
            [.056, -.259],
            [.026, -.197],
            [.034, -.108],
            [.047, .018],
            [.021, .151],
            [.036, .261],
            [.027, .387],
            [.023, .637],
            [.021, .789],
            [.024, .986],
            [.031, 1.083],
            [.027, 1.127],
            [-.028, 1.165],
            [-.151, 1.171],
            [-.265, 1.2],
            [-.363, 1.218]
        ],
        n = new k2(e.map(([f, x]) => A2([0, f, x])));
    n.arcLengthDivisions = 512;
    const s = t ? 63 : 36,
        i = t ? 88 : 69,
        a = Array.from({
            length: i + 1
        }, (f, x) => [n.getPointAt(x / i), n.getTangentAt(x / i)]);

    function r(f, x) {
        const u = p3(x) * i,
            [b, d] = a[Math.round(u)],
            p = f - .5,
            m = c0 * f + .305 * Z(8 * x + 3 * f) + .116 * I(29 * x + 6 * f),
            h = 1 - f2((c - b.z) / .156),
            k = f2((c - b.z) * -25),
            y = t ? .417 - .044 * h : .357 + .051 * h,
            z = (t ? .281 + .017 * Z(x * 9) + .013 * I(x * 15) : .168 + .026 * I(14 * x) + .022 * Z(8 * x)) + p * y + .008 * I(3.2 * m + 3.1 * x),
            j = t ? R6(-(((z - .259) / .131) ** 4 + ((b.z - .436) / .073) ** 4)) : 0,
            $ = Z(3.6 * m + 9 * x) + .573 * Z(5.78 * m - 14 * x) + .31 * I(9.71 * m + 3 * x),
            S = I(15.7 * m + 13.97 * x) + .59 * Z(17.2 * m - 39 * x),
            T = (.014 + .008 * h) * (t ? 1 : .868) * $ + .0037 * S,
            Y = I(f * 14 + 6) * .014 + I(f * 35 - 2.213 * x) * .008,
            A = (1 - j) * T;
        let P = b.y + d.z * A + d.y * Y,
            X = b.z - d.y * A + d.z * Y + .018 * I(f * 7.2) * k;
        X < c + .014 && (P = n2(.007, P)), P < .003 && (X = n2(X, c + .014)), t ? P = P * (1 - j) + j * (.026 + .0019 * S) : P += .005;
        const B = (.829 + .063 * $ + .05 * S) * (.97 - .256 * j - .134 * k);
        return [
            [z, P, X], f, x, [B, B, B]
        ]
    }
    w(o.g, W6(o), s, i, r, !0);
    const l = o.mat("towel", 13155242);
    for (const f of [0, 1]) {
        o.pipe(l, null, Array.from({
            length: i + 1
        }, (x, u) => r(f, u / i)[0]), .0028, 5), o.pipe(l, null, Array.from({
            length: s + 1
        }, (x, u) => r(u / s, f)[0]), .0031, 5);
        for (let x = 1; x < (t ? 84 : 35); x++) {
            const u = x / (t ? 84 : 35),
                [b, d, p] = r(u, f)[0],
                m = .0072 * Z(2 * x),
                h = (.011 + .016 * (Z(8.13 * x) * .5 + .5)) * (f ? 1 : -1);
            o.pipe("towel", x % 3 ? 12036751 : 9798509, [
                [b, d, p],
                [b + m * .6, d - .005, p + h * .536],
                [b + m, f ? d - h : n2(d - .022, .003), p + (f ? .004 : h)]
            ], 95e-5, 4)
        }
    }
}

function H6(o) {
    const t = o.sub(.261, .056, .442, -.229);
    t.g.rotation.x = .533;
    const c = 4754297;
    for (const s of [-1, 1]) {
        const i = t.sub(s * .047, 0, 0);
        i.g.rotation.z = s * .079, i.g.scale.set(1.185, 1, .853);
        const a = i.kit.mat("plastic", 4619371, {
            roughness: .335
        });
        i.turn(a, null, 0, 0, 0, [
            [.034, -.019],
            [.037, -.014],
            [.037, -.007],
            [.033, .003],
            [.03, .003],
            [.029, -.011],
            [.034, -.019]
        ], 33);
        const r = i.kit.mat("plastic", 8900537, {
            roughness: .158
        });
        i.turn(r, null, 0, 0, 0, [
            [.032, -.004],
            [.037, -.002],
            [.038, .003],
            [.037, .01],
            [.032, .016],
            [.03, .016],
            [.029, .013],
            [.031, .003],
            [.032, -.004]
        ], 35), i.hoop("chrome", 12036484, 0, .013, 0, .032, .0017, 31, 5);
        const l = i.kit.mat("glass", 4347732, {
            opacity: .481,
            roughness: .053,
            side: b0
        });
        i.turn(l, null, 0, 0, 0, [
            [.031, .011],
            [.025, .013],
            [.013, .015],
            [0, .016]
        ], 34);
        for (let x = 0; x < 5; x++) {
            const u = .017 * Z(13.45 * x),
                b = .014 * I(7.11 * x);
            i.ball("glass", 9688258, u, .015, b, .0014, .0011, .0013, 6)
        }
        const f = t.sub(s * .095, .001, -.002);
        f.box("plastic", 7834737, 0, 0, 0, .023, .009, .023);
        for (const x of [-.012, .012]) f.box("plastic", c, 0, .003, x, .027, .009, .003);
        for (const x of [-.011, .011]) f.box("plastic", c, x, .002, 0, .005, .009, .025);
        for (let x = 0; x < 4; x++) f.box("metal", 9342314, -.006 + x * .004, .005, 0, .0013, .003, .018)
    }
    t.hose("plastic", c, [
        [-.02, .007, 0],
        [-.011, .017, .001],
        [0, .022, .004],
        [.012, .017, .004],
        [.022, .005, .001]
    ], .0054, 13, 7);
    const e = o.kit.mat("rubber", 4288099, {
            side: b0,
            roughness: .404
        }),
        n = new k2([
            [.157, .041, .417],
            [.133, .036, .386],
            [.127, .059, .322],
            [.182, .067, .278],
            [.277, .081, .235],
            [.379, .049, .223],
            [.408, .076, .294],
            [.407, .065, .37],
            [.421, .046, .414],
            [.392, .041, .456],
            [.362, .045, .463]
        ].map(A2));
    w(o.g, e, 38, 3, (s, i) => {
        const a = n.getPointAt(s),
            r = s * 4.8,
            l = (i - .5) * .021;
        return [
            [a.x + l * I(r), a.y + l * Z(r), a.z + l * .44], s * .57, i * .021
        ]
    }), o.box("plastic", 4685677, .145, .05, .403, .023, .012, .02, -.26)
}

function O6(o) {
    const t = o.sub(-13.003, .443, 8.234, -.19),
        c = t.mat("canvas", 16775135, {
            side: b0
        });
    w(t.g, c, 34, 41, (s, i) => {
        const a = (s - .5) * g0,
            r = c0 * (s + .17 * i),
            l = .038 * I(11 * s + 13 * i),
            f = (s - .5) * (.414 + .038 * Z(17 * i)) + .018 * Z(11 * i),
            x = (i - .5) * .658 + .039 * I(9 * s + 3 * i),
            u = I(r * 4.13 + 7 * i) + .63 * Z(r * 7.14 + 29 * i) + .203 * Z(r * 14.64 - 8 * i),
            b = .116 * Z(a) * I(i * g0) + l + .019 * u;
        return [
            [f, n2(.011, b), x], s * .499, i * .727
        ]
    }, !0);
    const e = new k2([
        [-.1, .089, .057],
        [-.072, .14, .088],
        [.012, .128, .085],
        [.082, .111, .025],
        [.161, .103, -.042],
        [.202, .037, -.106]
    ].map(A2));
    w(t.g, c, 26, 28, (s, i) => {
        const a = c0 * s,
            r = e.getPointAt(i),
            l = .063 + .011 * I(5 * a + 11 * i) + .005 * I(14 * a - 2 * i);
        return [
            [r.x + .04 * i * Z(a), r.y + l * .657 * I(a), r.z + l * Z(a)], s * .34, i * .26
        ]
    });
    const n = t.sub(.076, .097, -.162, -.31);
    n.g.rotation.x = .159, n.hoop("fabric", 7503227, 0, 0, 0, .058, .0062, 18), n.hoop("canvas", q.ivory, 0, .004, 0, .062, .007, 22), w(t.g, t.mat("canvas", 4534563, {
        side: b0
    }), 21, 27, (s, i) => {
        const a = s - .5,
            r = i - .5;
        return [
            [.109 + a * .283, .028 + .054 * I(i * g0) + .019 * Z(a * 22 + i * 7) + .009 * I(r * 25 + s * 8), .339 + r * .215 + .045 * Z(s * 8)], s * .32, i * .28
        ]
    }, !0)
}

function u3(o, t, c, e, n, s = 1, i = 9986089) {
    const a = o.sub(t, c, e, n),
        r = a.mat("leaf", i, {
            side: b0
        });
    a.g.scale.setScalar(s);
    const l = [
        [0, -.071],
        [.012, -.037],
        [.022, -.042],
        [.026, -.021],
        [.055, -.033],
        [.048, -.022],
        [.067, -.018],
        [.041, .001],
        [.053, .011],
        [.032, .015],
        [.039, .039],
        [.015, .027],
        [.012, .041],
        [0, .034]
    ];
    for (const f of [-1, 1]) {
        const x = l.map(([u, b], d) => [f * u, .002 + .015 * I(d * .47) ** 2 + .066 * u + .003 * I(d + f), b]);
        for (let u = 1; u < x.length; u++) {
            const b = x[u - 1],
                d = x[u];
            Y2(a, r, [
                [0, .002, 0], b, d
            ]), (u === 4 || u === 7 || u === 10) && a.rod("wood", 8737570, [0, .004, 0], d, 82e-5, 4)
        }
    }
    a.hose("wood", 7622950, [
        [0, .004, -.055],
        [0, .003, .03],
        [.007, .014, .078]
    ], .0012, 5, 4)
}

function U6(o) {
    const {
        x: t,
        y: c,
        z: e
    } = zn, n = o.sub(t, c, e);
    y4(n, !0), H6(n);
    const s = n.sub(-.322, .0013, .257);
    s.g.scale.setScalar(1.16), w1(s, 0, 0, 0, !0), t1(s, 0, .011, 0, .25, !0), go(s, .059, .022, .012, -.48), Oo(n, -.055, 0, .184, .614, .144);
    const i = n.sub(.062, .001, .109, -.861);
    i.g.scale.setScalar(1.122), t1(i, 0, 0, 0, 0, !0, !0), oo(n, -.065, .001, -.079, 1.32, !0, !0), ko(n, .276, .001, -.214, !0);
    for (const [b, d, p] of [
            [-.172, .415, -.324],
            [-.123, .431, .561],
            [-.147, .473, -1.571]
        ]) P3(n, b, 2e-4, d, p, .016);
    S3(n, .212, .001, -.116, .617), u3(n, -.232, .006, -.221, -.462, 1.161), u3(n, .417, .001, -.492, -1.514, .79, 6832671);
    const a = n.mat("paint", 6305046, {
            roughness: .148,
            side: b0
        }),
        r = o.kit.rng(64555);
    for (let b = 0; b < 58; b++) {
        const d = r() * c0,
            p = .096 * r() ** 1.49,
            m = 94e-5 + .013 * r() ** 3,
            h = [-.032 + Z(d) * p, 77e-5 + r() * 58e-5, .178 + I(d) * p];
        n.ball(a, null, ...h, m, 54e-5, m * .714, 6)
    }
    L0(n, "check", .031, .001, -.403, .084, .131, .74, -H);
    const l = n.sub(-.349, .0013, .452, -.092),
        f = new to(.196, .081, 14, 5),
        x = f.attributes.position;
    for (let b = 0; b < x.count; b++) {
        const d = x.getX(b),
            p = x.getY(b);
        x.setZ(b, 75e-5 * Z(138 * d) + .009 * f2((d - .069) / .029) * (.68 + 8 * p))
    }
    f.computeVertexNormals(), co(l, "rendezvous", f).rotation.x = -H;
    const u = o.sub(vn, .443, Mn);
    y4(u, !1), O6(o)
}

function K6(o) {
    U6(o);
    for (const [t, [c, e]] of qn.entries()) {
        const n = o.sub(c, .758, e);
        t1(n, -.25, .011, -.169, .114), w1(n, -.25, 0, -.169), Oo(n, -.079, 0, .012, .335), t ? (ko(n, .263, .001, -.148), oo(n, .14, 0, .047, -1.71), S3(n, -.188, 0, .066, .291), T1(n, .381, 0, .179, -.262, 3)) : (T1(n, .236, .001, -.163, 0, 1, !0), t1(n, .036, .001, .174, -.423, !1, !0), ko(n, .344, 0, .04), L0(n, "check", -.294, .001, .157, .106, .164, .441, -H))
    }
}
const B2 = 1.078,
    y1 = -14.088,
    g1 = 2.315,
    k1 = 9.036,
    Do = .928;

function J6(o) {
    const {
        box: t,
        rod: c,
        pipe: e
    } = o, n = B2;
    E0(o, "pine", 2694680, y1, .086, g1, .682, .172, k1 - .32, .247, 6), E0(o, "pine", 6309684, y1, .573, g1, .748, .841, k1 - .182, .297, 8), E0(o, "paint", 12036487, y1, .572, g1, .764, .811, k1 - .171, .305, 8);
    for (const [l, f, x] of [
            [.155, .017, q.bronze],
            [.208, .009, q.smoke],
            [.954, .026, q.coal]
        ]) ho(o, "nickel", x, y1, l, g1, .773, k1 - .163, .314, f, 8);
    const i = [];
    for (let l = 0; l < 5; l++) {
        const f = H * (1 - l / 5);
        i.push([y1 + .081 + .315 * Z(f), g1 - k1 * .5 + .382 - .315 * I(f), f])
    }
    for (let l = 0; l <= 54; l++) i.push([y1 + .396, g1 - k1 * .5 + .382 + l * (k1 - .764) / 54, 0]);
    for (let l = 1; l <= 5; l++) {
        const f = H * l / 5;
        i.push([y1 + .081 + .315 * Z(f), g1 + k1 * .5 - .382 + .315 * I(f), -f])
    }
    const a = o.kit.rng(44413);
    for (let l = 1; l < i.length; l++) {
        const [f, x, u] = i[l - 1], [b, d, p] = i[l], m = Math.hypot(b - f, d - x), h = (u + p) * .5, k = l === 54 || l === 49 || l === 20, y = k ? .21 * a() : .018 * a(), v = [12891292, 9734524, 11904388, 11180937, 12168342][Math.floor(a() * 5)], z = t("paint", v, (f + b) / 2, .561 + y * .5, (x + d) / 2, .031, .759 - y, m - .0034, h);
        Pt(z, x * .417, .82 * a()), k && z.rotateZ(.076);
        for (const j of [.236 + y, .873]) {
            const $ = f + .013 * Z(u),
                S = x - .013 * I(u);
            c("iron", q.lead, [$, j, S], [$ + .01 * Z(u), j, S - .01 * I(u)], .0059, 6)
        }
    }
    for (let l = 0; l < 15; l++) {
        const f = g1 - 3.858 + l * .551;
        t("pine", q.walnut, -14.481, .568, f, .039, .726, .541), t("paint", 7956050, -14.509, .567, f, .024, .621, .453), t("pine", q.walnut, -14.526, .734, f, .032, .011, .451), e("nickel", q.silver, [
            [-14.53, .825, f + .067],
            [-14.572, .825, f + .067],
            [-14.572, .825, f - .067],
            [-14.53, .825, f - .067]
        ], .0078, 6, .01), l % 2 === 1 && (t("bronze", q.bronze, -14.55, .538, f + .172, .017, .127, .069), c("metal", q.lead, [-14.544, .532, f + .172], [-14.571, .532, f + .172], .018, 7))
    }
    e("chrome", q.nickel, [
        [-13.722, .186, -1.746],
        [-13.469, .186, -1.746],
        [-13.469, .186, 6.36],
        [-13.764, .186, 6.36]
    ], .021, 10, .095);
    for (let l = 0; l < 9; l++) {
        const f = -1.711 + l * .999;
        c("bronze", q.bronze, [-13.724, .191, f], [-13.465, .191, f], .0145, 7), c("chrome", q.nickel, [-13.47, .035, f], [-13.47, .18, f], .017, 7), c("nickel", q.smoke, [-13.47, .001, f], [-13.47, .039, f], .033, 9), c("bronze", q.bronze, [-13.469, .186, f - .016], [-13.469, .186, f + .016], .028, 9)
    }
    E0(o, "pine", q.walnut, y1, .976, g1, .83, .052, k1 - .092, .342, 9), E0(o, "nickel", q.silver, y1, 1.022, g1, Do, .067, k1, .373, 9), E0(o, "formica", 14206638, y1, n - .014, g1, Do - .006, .028, k1 - .006, .37, 11);
    for (const [l, f, x] of [
            [.99, q.lead, .007],
            [1.002, q.bright, .008],
            [1.023, q.lead, .004],
            [1.035, q.nickel, .005],
            [1.052, q.bright, .0078],
            [1.067, q.nickel, .0089]
        ]) ho(o, "chrome", f, y1, l, g1, Do, k1, .373, x, 9, 6);
    const r = o.light(16716601, 10.45, 32);
    for (const [l, f, x] of [
            [-1.6, -.46, 0],
            [-.35, 1.55, 1],
            [1.63, 2.451, 0],
            [3.58, 4.538, 0],
            [4.6, 6.1, 1]
        ]) {
        t("ox", q.pitch, -13.679, .938, (l + f) / 2, .043, .061, f - l + .048);
        for (const u of [l, f]) c("china", q.chalk, [-13.689, .941, u], [-13.642, .941, u], .018, 8), c("rubber", q.pitch, [-13.655, .941, u], [-13.627, .941, u], .015, 6);
        e(x ? r : "glass", x ? null : q.bright, [
            [-13.647, .943, l],
            [-13.615, .943, l],
            [-13.615, .943, f],
            [-13.647, .943, f]
        ], .0118, 9, .013);
        for (let u = l + .141; u < f; u += .495) t("bronze", q.bronze, -13.636, .949, u, .065, .008, .013), t("chrome", q.smoke, -13.608, .94, u, .008, .033, .011)
    }
    o.hose("rubber", q.pitch, [
        [-13.669, .94, 2.453],
        [-13.593, .808, 2.494],
        [-13.62, .729, 2.511],
        [-13.636, .659, 2.654],
        [-13.594, .608, 2.697]
    ], .006, 11);
    for (const l of [-1, 1]) o.hose("bronze", q.copper, [
        [-13.594, .608, 2.697],
        [-13.594 + l * .005, .577, 2.692 + l * .011],
        [-13.604, .546, 2.714 + l * .015]
    ], .0021, 5, 4);
    o.block(y1, g1, Do, k1 - .374, 0, -.2, n + .018);
    for (const l of [-1, 1]) o.block(y1, g1 + l * (k1 - .28) / 2, Do - .262, .286, 0, -.2, n + .018)
}

function z4(o, t, c, e = !1, n = 0) {
    const s = o.sub(t, e ? .192 : 0, c, e ? .067 : .247 * n);
    e && (s.g.rotation.x = H + .007);
    const {
        turn: i,
        hoop: a,
        rod: r
    } = s, l = n % 2 ? q.nickel : q.silver;
    if (i("chrome", l, 0, 0, 0, [
            [.161, .002],
            [.19, .004],
            [.19, .013],
            [.176, .025],
            [.122, .032],
            [.074, .042],
            [.054, .058],
            [.04, .086],
            [.035, .112],
            [.035, .574],
            [.044, .622],
            [.081, .646],
            [.121, .653],
            [.121, .668]
        ], 20), e) {
        r("iron", q.lead, [0, .003, 0], [0, .018, 0], .179, 16), r("ox", q.pitch, [0, -.016, 0], [0, .004, 0], .05, 9);
        for (let f = 0; f < 5; f++) {
            const x = f / 5 * c0;
            r("bronze", q.bronze, [.139 * I(x), -.004, .139 * Z(x)], [.139 * I(x), .011, .139 * Z(x)], .009, 6)
        }
    }
    for (const f of [.108, .266, .559]) r("nickel", q.smoke, [0, f - .007, 0], [0, f + .016, 0], f === .266 ? .057 : .041, 10);
    a("chrome", q.nickel, 0, .273, 0, .147, .011, 21, 6);
    for (let f = 0; f < 4; f++) {
        const x = f * H;
        r("chrome", l, [.044 * I(x), .275, .044 * Z(x)], [.147 * I(x), .273, .147 * Z(x)], .009, 6)
    }
    i("nickel", q.silver, 0, 0, 0, [
        [.051, .647],
        [.158, .652],
        [.181, .663],
        [.183, .691]
    ], 19), a("chrome", q.bright, 0, .682, 0, .18, .006, 21, 5), i("hide", n % 2 ? 11019036 : 10102558, 0, 0, 0, [
        [.155, .684],
        [.18, .685],
        [.187, .697],
        [.188, .739],
        [.184, .758],
        [.175, .774],
        [.133, .779],
        [.082, .775],
        [0, .773]
    ], 26), a("hide", q.claret, 0, .755, 0, .185, .003, 27, 5), e ? o.block(t + .029, c + .39, .399, .795, .067, -.2, .427) : o.block(t, c, .391, .391, 0, -.2, .82)
}

function w6(o) {
    for (const [e, n] of [-1.47, -.38, .71, 1.8, 2.89, 3.98].entries()) z4(o, -13.211, n, !1, e);
    z4(o, -13.071, 4.58, !0, 7);
    const t = o.kit.rng(253179);
    Ut(o, -13.216, 0, 5.951, 1.427, .61, 903), Ut(o, -13.216, .245, 5.951, 1.599, .74, 907), Ut(o, -13.219, 0, 6.442, 1.61, .62, 908), o.block(-13.207, 5.951, .425, .508, 0, -.2, .798), o.block(-13.216, 6.442, .383, .471, 0, -.2, .527), T1(o, -13.158, .006, 6.764, -.421, 2, !0, !0);
    const c = o.sub(y1, B2, 0);
    for (let e = 0; e < 7; e++) w1(c, .063, .0151 * e, 5.678, e === 6, e % 2 ? q.pearl : q.parchment);
    t1(c, -.024, .003, 5.871, .921, !0), ko(c, .204, 0, 5.891), oo(c, -.134, 0, 5.675, .441), Oo(c, .217, 0, 5.466, .871), L0(c, "check", -.08, 83e-5, 6.074, .115, .178, H - .181, -H), P3(c, .07, 1e-4, 6.17, .71), go(c, .164, .0026, 6.252, 1.414);
    for (let e = 0; e < 4; e++) {
        const n = -.067 + .107 * e;
        t1(c, n, .001, .293 + .033 * t(), t() * c0), w1(c, -.099 + e % 2 * .173, .001 + Math.floor(e / 2) * .017, .508 + .008 * t())
    }
    S3(c, .071, .002, .691, 1.272), ko(c, .109, 0, 3.751), T1(c, -.133, .001, 3.942, H, 1, !0), t1(c, .121, .011, 4.014, .513), w1(c, .121, 0, 4.014), Oo(c, .283, .001, 4.224), go(c, .166, .003, 4.235, 2.513);
    for (let e = 0; e < 8; e++) e === 2 || e === 6 || T1(c, -.201 + .128 * (e % 4), 0, -1.744 + Math.floor(e / 4) * .154, 1.1 + t(), e, !0);
    T3(c, .167, .001, -1.172, .921), L0(c, "check", .062, .001, -.499, .118, .181, H - .274, -H), oo(c, -.076, .001, -.693, -.493, !0), t1(c, .23, .012, -.785, 1.161), w1(c, .23, .001, -.785)
}

function oc(o) {
    J6(o), w6(o)
}

function b3(o, t, c, e, n, s = .004) {
    const i = new m3(e.map(([r, l]) => new M2(-r, l))),
        a = new Un(i, {
            depth: n - 2 * s,
            bevelEnabled: s > 0,
            bevelSegments: 1,
            bevelThickness: s,
            bevelSize: s
        });
    return a.translate(0, 0, -n * .5 + s), a.rotateY(H), U1(o.g, t, a, [c, 0, 0])
}

function tc(o) {
    const t = o.sub(-14.062, B2, 4.936, H - .282),
        {
            box: c,
            rod: e,
            pipe: n
        } = t,
        s = t.mat("paint", 15255704, {
            metalness: .224,
            roughness: .359,
            size: .733
        });
    E0(t, "rubber", q.pitch, 0, .014, 0, .474, .024, .493, .033), E0(t, s, null, 0, .064, 0, .471, .083, .492, .032), ho(t, "chrome", q.silver, 0, .108, 0, .464, .486, .032, .0056, 5);
    const i = [
        [-.225, .101],
        [.237, .101],
        [.233, .149],
        [.222, .166],
        [.199, .178],
        [.113, .186],
        [-.046, .319],
        [-.075, .33],
        [-.115, .331],
        [-.138, .356],
        [-.212, .339],
        [-.224, .302]
    ];
    b3(t, s, 0, i, .431, .0036);
    for (const x of [-1, 1]) {
        const u = x * .213;
        n("nickel", q.silver, i.slice(3, 10).map(([b, d]) => [u, d + .003, b]), .0036, 6);
        for (const b of [-.182, -.132, .071]) e("bronze", q.lead, [u, .161, b], [x * .219, .161, b], .005, 6);
        c("ox", q.lead, .218 * x, .23, -.098, .013, .047, .058), e("bronze", q.bronze, [.204 * x, .232, -.098], [.236 * x, .232, -.098], .024, 9), e("metal", q.pitch, [.228 * x, .232, -.098], [.24 * x, .232, -.098], .008, 7)
    }
    t.pipe("chrome", q.silver, [
        [-.229, .231, -.101],
        [-.251, .239, -.105],
        [-.251, .152, -.139],
        [-.302, .152, -.139]
    ], .008, 7, .009), e("plastic", q.pitch, [-.264, .152, -.139], [-.325, .152, -.139], .012, 8);
    const a = t.sub(0, .255, .033);
    a.g.rotation.x = .699, a.box("paint", q.pitch, 0, .002, 0, .342, .011, .186);
    for (let x = 0; x < 8; x++) {
        const u = (x - 3.5) * .0417;
        for (let b = 0; b < 4; b++) {
            const d = (b - 1.5) * .043,
                p = x === 2 && b === 3 ? .017 : .026;
            if (x === 5 && b === 1) continue;
            const m = x === 0 || x === 7 ? b === 2 ? q.coral : 8876113 : q.pitch;
            a.rod("metal", q.smoke, [u, .002, d], [u, p, d], .0042, 6), a.rod("plastic", m, [u, p - .007, d], [u, p + .004, d], .0145, 9), a.rod("bronze", q.brass, [u, p + .003, d], [u, p + .006, d], .0149, 9), a.rod("plastic", m, [u, p + .005, d], [u, p + .007, d], .0128, 9), (b + 2 * x) % 5 && a.box("paint", 14402197, u, p + .0073, d, .005, 8e-4, .0018, (x + b) * .431)
        }
    }
    c("nickel", q.smoke, 0, .183, .173, .341, .011, .063);
    for (const [x, u, b] of [
            [-.116, .047, q.claret],
            [.001, .151, q.pitch],
            [.115, .044, q.lead]
        ]) c("plastic", b, x, .195, .176, u, .019, .042);
    const r = t.sub(0, .066, .254, -.014);
    r.box("paint", q.pitch, 0, 0, 0, .417, .078, .032), r.box("nickel", q.silver, 0, 0, .017, .399, .066, .019), r.rod("bronze", q.bronze, [0, 0, .019], [0, 0, .037], .016, 10), r.box("rubber", q.black, 0, 0, .038, .004, .013, .006);
    for (const x of [-1, 1]) r.pipe("chrome", q.nickel, [
        [x * .069, 0, .02],
        [x * .069, 0, .061],
        [x * .153, 0, .061],
        [x * .153, 0, .02]
    ], .006, 6, .012);
    const l = t.sub(0, .368, -.137);
    l.g.rotation.x = -.171, l.box(s, null, 0, 0, -.008, .335, .106, .114), l.box("chrome", q.nickel, 0, .007, .049, .289, .077, .016), l.box("paint", q.coal, 0, .005, .059, .275, .065, .016), L0(l, "till", 0, .005, .068, .261, .067), l.box("glass", 8681060, 0, .005, .07, .27, .064, .003), c("metal", q.lead, -.161, .33, -.109, .076, .008, .031);
    const f = w(t.g, X2(o), 4, 13, (x, u) => {
        const b = g0 * .912 * u;
        return [
            [-.161 + (x - .5) * .064, .336 + .071 * I(b), -.094 + .041 * (1 - Z(b))], x, 1 - u
        ]
    });
    t.g.remove(f), co(t, "check", f.geometry, X2(o)), t.hose("rubber", q.coal, [
        [.162, .109, -.231],
        [.219, .042, -.267],
        [.267, .007, -.311],
        [.283, .009, -.446],
        [.237, .017, -.484],
        [.208, .009, -.476]
    ], .005, 14)
}

function nc(o, t, c, e) {
    o.rod("nickel", q.silver, [t, c, e], [t, c, e + .036], .024, 10);
    const n = o.sub(t, c, e + .039);
    n.g.rotation.x = H, n.turn("plastic", q.pitch, 0, 0, 0, [
        [.014, -.012],
        [.035, .001],
        [.039, .02],
        [.035, .033],
        [0, .034]
    ], 16, 8, .0032), n.rod("chrome", q.nickel, [0, .034, 0], [0, .036, 0], .014, 9)
}

function v4(o, t, c, e, n) {
    const s = o.sub(t, c, e);
    s.rod("chrome", q.nickel, [0, 0, -.006], [0, 0, .009], n, 20), s.rod("china", q.chalk, [0, 0, .002], [0, 0, .012], n * .869, 20);
    for (let a = 0; a <= 12; a++) {
        const r = -2.36 + a * .383;
        s.rod("paint", a < 10 ? q.pitch : q.coral, [I(r) * n * .58, Z(r) * n * .58, .0121], [I(r) * n * .756, Z(r) * n * .756, .0121], .00135, 4)
    }
    s.rod("paint", q.claret, [n * .11, .003, .013], [-n * .67, -n * .32, .013], .0017, 5), s.rod("metal", q.smoke, [0, 0, .012], [0, 0, .015], .0045, 7);
    const i = s.sub(0, 0, .011);
    i.g.rotation.x = H, i.hoop("chrome", q.bright, 0, .001, 0, n * .909, .0045, 21), s.ball("glass", 10993336, 0, 0, .013, n * .821, n * .821, .006, 12)
}

function ec(o) {
    const t = o.sub(-14.154, B2, 2.84, H - .054),
        {
            box: c,
            rod: e,
            turn: n,
            pipe: s,
            hoop: i
        } = t,
        a = t.mat("paint", 14995374, {
            metalness: .186,
            roughness: .313,
            size: .881
        }),
        r = [
            [-.277, .037],
            [.249, .037],
            [.281, .068],
            [.282, .103],
            [.254, .13],
            [.041, .132],
            [-.011, .168],
            [-.011, .337],
            [.013, .368],
            [.189, .394],
            [.212, .427],
            [.213, .544],
            [.19, .589],
            [.133, .618],
            [-.212, .621],
            [-.266, .573]
        ];
    for (const l of [-.516, .516])
        for (const f of [-.221, .218]) e("rubber", q.pitch, [l, 0, f], [l, .026, f], .041, 9), e("nickel", q.silver, [l, .016, f], [l, .058, f], .036, 10);
    b3(t, a, 0, r, 1.165, .009);
    for (const l of [-1, 1]) {
        b3(t, t.mat("nickel", q.silver), l * .583, r, .018, .004), s("chrome", q.nickel, r.slice(2, 14).map(([x, u]) => [l * .597, u, x]), .008, 7, .015);
        for (let x = 0; x < 8; x++) {
            const u = .188 + x * .022;
            c("iron", q.pitch, l * .598, u, -.145, .009, .009, .136), c("nickel", q.silver, l * .601, u + .005, -.145, .011, .005, .141)
        }
        const f = t.sub(l * .602, .462, -.057, l * H);
        f.box("nickel", q.nickel, 0, 0, 0, .233, .126, .013), L0(f, "machine", 0, 0, .008, .222, .114);
        for (const x of [-.224, .124])
            for (const u of [.094, .492]) e("bronze", q.smoke, [l * .59, u, x], [l * .603, u, x], .006, 6)
    }
    c("chrome", q.silver, 0, .243, -.001, 1.154, .218, .019), c("chrome", q.nickel, 0, .097, .282, 1.119, .061, .024), c("metal", q.coal, 0, .136, .14, 1.087, .012, .232);
    for (let l = 0; l < 15; l++) {
        const f = .034 + l * .015;
        e("nickel", l % 3 ? q.nickel : q.smoke, [-.535, .143, f], [.535, .143, f], .0043, 6)
    }
    for (const l of [-.518, -.277, -.051, .193, .426, .528]) c("nickel", q.smoke, l, .142, .139, .008, .006, .222);
    for (const l of [-.519, -.424, -.105, .161, .336, .502]) c("ox", 7954516, l, .249, .012, .005, .192, .005);
    c("nickel", q.silver, 0, .489, .22, 1.157, .143, .017);
    for (const l of [.407, .439, .534, .561]) e("chrome", q.nickel, [-.578, l, .232], [.578, l, .232], .0078, 8);
    for (const l of [-1, 1]) {
        nc(t, .483 * l, .481, .229);
        const f = l * .497;
        n("chrome", q.nickel, f, .347, .147, [
            [.009, -.013],
            [.023, 0],
            [.024, .033],
            [.04, .061]
        ], 12), s("chrome", q.nickel, [
            [f, .354, .151],
            [f, .327, .172],
            [f + .052 * l, .311, .256],
            [f + .078 * l, .189, .313],
            [f + .079 * l, .169, .321]
        ], .0078, 8, .021), e("rubber", q.pitch, [f + .007 * l, .323, .187], [f + .039 * l, .314, .238], .013, 8), e("chrome", q.silver, [f + .076 * l, .189, .313], [f + .079 * l, .153, .326], .012, 9)
    }
    v4(t, .396, .489, .234, .04), v4(t, -.397, .489, .234, .04);
    for (const [l, f] of [-.277, 0, .277].entries()) {
        n("chrome", q.nickel, f, 0, .132, [
            [.028, .298],
            [.056, .304],
            [.058, .323],
            [.059, .341],
            [.05, .356],
            [.055, .384],
            [.067, .399],
            [.069, .412]
        ], 18), i("metal", q.lead, f, .331, .132, .058, .004, 20), e("nickel", q.bright, [f, .299, .132], [f, .309, .132], .043, 12);
        for (const u of [-1, 1]) t.pipe("bronze", q.brass, [
            [f, .302, .132],
            [f + u * .021, .293, .132],
            [f + u * .021, .277, .137]
        ], .006, 6, .006);
        const x = t.sub(f, .319, .136, (l - 1) * .172);
        x.g.rotation.x = .066, x.rod("chrome", q.nickel, [0, 0, .048], [0, 0, .116], .011, 9), x.rod("plastic", q.pitch, [0, 0, .091], [0, 0, .239], .015, 10), x.rod("metal", q.silver, [0, 0, .239], [0, 0, .243], .015, 8), c("paint", q.lead, f, .484, .237, .166, .057, .016);
        for (let u = 0; u < 4; u++) {
            const b = f - .056 + u * .037;
            e("china", u === 3 ? q.claret : q.cream, [b, .484, .246], [b, .484, .269], .014, 8), e("metal", q.nickel, [b, .484, .268], [b, .484, .271], .0068, 6)
        }
        l !== 1 ? (w1(t, f, .149, .14), t1(t, f, .159, .14, -.38 + 1.835 * l, !1, !1, l === 0)) : Oo(t, f, .149, .14)
    }
    for (const l of [-.204, .126]) {
        s("chrome", q.nickel, [
            [-.557, .617, l],
            [-.557, .696, l],
            [.557, .696, l],
            [.557, .617, l]
        ], .0067, 7, .024);
        for (let f = 0; f < 8; f++) e("nickel", q.silver, [-.47 + .135 * f, .617, l], [-.47 + .135 * f, .694, l], .0058, 6)
    }
    for (let l = 0; l < 8; l++) {
        const f = t.sub(-.472 + .136 * l, .633, l % 2 ? -.096 : .038, .741 * l);
        if (l === 2 || l === 4)
            for (let x = 0; x < 4; x++) w1(f, 0, x * .014, 0);
        else {
            const x = t1(f, 0, .081, 0, .39);
            x.g.rotation.x = g0, (l === 1 || l === 7) && t1(f, 0, .082, 0, .248 * l)
        }
    }
    c("iron", q.pitch, 0, .359, -.289, .685, .044, .014);
    for (const l of [.178, .204, .23, .256, .282]) c("nickel", q.smoke, 0, l, -.286, .823, .009, .018);
    L0(t, "machine", 0, .478, -.291, .296, .149, g0), t.hose("rubber", q.black, [
        [.443, .093, -.28],
        [.449, .015, -.344],
        [.504, -.007, -.457],
        [.496, -.264, -.433],
        [.389, -.609, -.404],
        [.218, -.715, -.391]
    ], .009, 22)
}

function sc(o) {
    const t = o.sub(-14.164, B2, 1.465, H + .162),
        {
            box: c,
            rod: e,
            turn: n,
            hoop: s
        } = t;
    E0(t, "rubber", q.coal, 0, .009, 0, .266, .018, .334, .041), E0(t, "paint", q.claret, 0, .041, 0, .268, .056, .337, .043), n("paint", q.claret, 0, .063, -.043, [
        [.114, 0],
        [.107, .018],
        [.103, .195],
        [.099, .274],
        [.094, .307],
        [.068, .319]
    ], 21);
    for (const [a, r] of [
            [.085, .106],
            [.325, .099],
            [.378, .083]
        ]) s("chrome", q.silver, 0, a, -.043, r, .007, 18);
    n("chrome", q.nickel, 0, .169, .107, [
        [.014, 0],
        [.052, .04],
        [.073, .046],
        [.078, .124],
        [.07, .157],
        [.028, .169]
    ], 18), e("plastic", 5584672, [0, .255, .113], [0, .302, .113], .079, 17), e("chrome", q.nickel, [0, .322, .107], [0, .337, .107], .081, 17), t.pipe("nickel", q.nickel, [
        [-.073, .24, .086],
        [-.091, .24, .091],
        [-.11, .243, .177]
    ], .007, 7), e("rubber", q.pitch, [-.11, .243, .164], [-.11, .246, .224], .012, 9);
    for (const a of [-.031, .031]) c("chrome", q.nickel, a, .159, .123, .012, .014, .152);
    n("glass", 14275514, 0, .373, -.046, [
        [.041, 0],
        [.054, .031],
        [.122, .144],
        [.112, .243]
    ], 22, 11, .003), n("wood", 4203027, 0, .382, -.046, [
        [.036, 0],
        [.107, .128],
        [.109, .153],
        [.056, .167],
        [0, .156]
    ], 21);
    const i = o.kit.rng(98173);
    for (let a = 0; a < 77; a++) {
        const r = i() * c0,
            l = .096 * hn(i());
        t.ball("wood", a % 2 ? 2562576 : 6829340, l * I(r), .554 - l * .166, -.046 + l * Z(r), .009, .006, .006, 5).rotation.y = -r
    }
    n("plastic", q.pitch, 0, .615, -.046, [
        [.111, 0],
        [.118, .006],
        [.112, .02],
        [.029, .026],
        [.014, .042],
        [0, .043]
    ], 21), c("nickel", q.bronze, 0, .043, .169, .132, .043, .012), L0(t, "machine", 0, .045, .176, .108, .038), T3(o, -13.919, B2, 1.211, H + .076)
}

function cc(o) {
    const t = o.sub(-14.29, B2, -.059, H - .431),
        {
            rod: c,
            turn: e,
            pipe: n
        } = t;
    e("paint", q.teal, 0, 0, 0, [
        [.105, .001],
        [.107, .021],
        [.079, .044],
        [.054, .05],
        [0, .054]
    ], 18), n("chrome", q.nickel, [
        [0, .039, -.049],
        [0, .08, -.095],
        [0, .423, -.095],
        [0, .456, -.066],
        [0, .456, .013]
    ], .022, 10, .037), e("paint", q.teal, 0, .335, 0, [
        [.052, .006],
        [.086, .034],
        [.093, .097],
        [.087, .166],
        [.046, .194],
        [0, .198]
    ], 18);
    for (const s of [.407, .424]) t.hoop("chrome", q.nickel, 0, s, 0, .093, .0036, 21);
    c("chrome", q.silver, [0, .197, 0], [0, .35, 0], .005, 6), e("chrome", q.nickel, 0, .054, 0, [
        [.034, 0],
        [.043, .009],
        [.061, .193],
        [.066, .197],
        [.059, .199],
        [.048, .119]
    ], 19), c("metal", q.pitch, [0, .109, 0], [0, .123, 0], .049, 14), t.box("rubber", q.pitch, 0, .469, .087, .033, .019, .018), t.box("paint", q.coral, .003, .468, .096, .018, .013, .007)
}

function ac(o) {
    tc(o), ec(o), sc(o), cc(o)
}

function rc(o) {
    const t = o.sub(-15.531, 1.815, 5.79, H),
        c = t.kit.mat("plastic", 1906452, {
            roughness: .171,
            metalness: .035
        }),
        {
            box: e,
            rod: n,
            pipe: s
        } = t;
    e("pine", q.walnut, 0, -.021, -.021, .319, .481, .091);
    for (const b of [-.118, .118])
        for (const d of [-.214, .19]) n("bronze", q.bronze, [b, d, .021], [b, d, .028], .008, 6);
    const i = t.sub(0, 0, .068);
    i.g.rotation.x = H, E0(i, c, null, 0, 0, 0, .253, .123, .368, .042, 6), E0(i, "rubber", q.pitch, 0, .062, 0, .244, .011, .355, .043, 5), E0(i, c, null, 0, .078, 0, .235, .039, .348, .041, 6), ho(i, "metal", q.lead, 0, .088, 0, .229, .34, .046, .004, 6, 5);
    const a = t.sub(0, .026, .164);
    a.g.rotation.x = -.141, a.rod(c, null, [0, 0, -.011], [0, 0, .011], .106, 26), a.rod("chrome", q.silver, [0, 0, .011], [0, 0, .017], .096, 29), L0(a, "cadran", 0, 0, .0177, .187, .187);
    const r = a.sub(0, 0, .018);
    r.g.rotation.x = H, r.hoop("chrome", q.nickel, 0, .003, 0, .092, .0038, 29, 6), r.hoop("nickel", q.silver, 0, .005, 0, .044, .0041, 28, 5);
    for (let b = 1; b <= 10; b++) {
        const d = c0 * (.33 - .081 * b),
            p = .072 * I(d),
            m = -.072 * Z(d);
        r.hoop("nickel", q.smoke, p, .003, m, .0157, .00194, 12, 4)
    }
    a.box("chrome", q.nickel, .058, -.064, .024, .054, .009, .023).rotation.z = .494, e("nickel", q.smoke, 0, -.121, .173, .084, .028, .018), e("plastic", 14204046, 0, -.121, .184, .073, .018, .006);
    for (let b = 0; b < 5; b++) e("rubber", q.lead, -.018 + .009 * b, -.121, .188, .005, .006, .003);
    s("chrome", q.lead, [
        [-.106, .108, .107],
        [-.182, .108, .116],
        [-.194, .153, .116]
    ], .012, 8, .014), s("chrome", q.silver, [
        [-.125, -.113, .104],
        [-.179, -.113, .114],
        [-.185, -.067, .117]
    ], .012, 8, .019);
    const l = t.sub(-.051, -.541, .103);
    l.g.rotation.z = -.314, l.pipe(c, null, [
        [0, -.12, .021],
        [0, -.087, 0],
        [0, .077, 0],
        [0, .099, .009],
        [0, .128, .021]
    ], .021, 11, .015);
    for (const b of [-1, 1]) {
        const d = l.sub(0, b * .128, .006);
        d.g.rotation.x = H + b * .196, d.turn(c, null, 0, 0, 0, [
            [0, -.039],
            [.021, -.031],
            [.033, -.023],
            [.041, .012],
            [.051, .026],
            [.052, .049],
            [.046, .055],
            [.038, .052],
            [0, .045]
        ], 21), d.hoop("chrome", 9798775, 0, .04, 0, .051, .0021, 21, 5);
        for (let p = 0; p < 12; p++) {
            const m = p / 12 * c0;
            d.rod("rubber", 855566, [.024 * Z(m), .045, .024 * I(m)], [.024 * Z(m), .05, .024 * I(m)], .0026, 4)
        }
    }
    n("metal", q.smoke, [-.021, -.45, -.03], [-.021, -.45, .132], .0068, 6);
    const f = new k2([
            [-.191, .096, .117],
            [-.221, -.172, .108],
            [-.231, -.612, .141],
            [-.231, -.762, .141],
            [-.17, -.859, .159],
            [-.095, -.824, .149],
            [-.093, -.691, .128]
        ].map(A2)),
        x = 518,
        u = [];
    for (let b = 0; b <= x; b++) {
        const d = c0 * 51 * b / x,
            p = f.getPointAt(b / x),
            m = f.getTangentAt(b / x),
            h = .015 * p2(1, b * .071, (x - b) * .084);
        u.push([p.x + m.y * h * I(d), p.y - m.x * h * I(d), p.z + h * Z(d)])
    }
    s("rubber", q.pitch, u, .00372, 5), t.hose("rubber", q.coal, [
        [.114, .114, .036],
        [.182, .104, .01],
        [.184, .312, -.02],
        [.226, .581, -.01],
        [.207, .713, -.021]
    ], .0057, 15), o.block(-15.451, 5.794, .248, .531, 0, .84, 2.185)
}

function ic(o) {
    const t = o.kit.rng(5081977),
        c = o.sub(-15.535, 1.876, 4.695, H);
    c.g.scale.x = 1.63 / 2.394, c.box("pine", q.walnut, 0, 0, -.029, 2.463, 1.234, .069), c.box("silvering", 12040619, 0, 0, .008, 2.394, 1.164, .007);
    for (const x of [-1, 1]) {
        c.box("bronze", q.brass, x * 1.202, 0, .015, .055, 1.226, .044), c.box("nickel", q.nickel, x * 1.165, 0, .022, .013, 1.136, .032), c.box("bronze", q.brass, 0, x * .581, .023, 2.359, .066, .037), c.rod("nickel", q.silver, [-1.177, x * .546, .034], [1.177, x * .546, .034], .006, 9);
        for (let u = 0; u < 6; u++) c.rod("chrome", q.bronze, [-1.164 + u * .469, x * .584, .036], [-1.164 + u * .469, x * .584, .048], .006, 6)
    }
    const e = c.mat("ox", 6638383, {
        side: b0
    });
    for (let x = 0; x < 208; x++) {
        const u = x % 2 ? 1 : -1,
            b = x % 3 ? u * (1.146 - t() ** 3 * .205) : (t() - .5) * 2.281,
            d = x % 3 ? (t() - .5) * 1.062 : u * (.543 - t() ** 3 * .144),
            p = [],
            m = .002 + .026 * t() ** 4;
        for (let h = 0; h < 6; h++) {
            const k = c0 * h / 6;
            p.push([b + m * Z(k) * (.6 + t()), d + m * I(k) * (.64 + t()), .012 + 16e-5 * (x % 7)])
        }
        Y2(c, e, p, p.map(([h, k]) => [h, k]))
    }
    const n = c.mat("nickel", 8680283);
    for (let x = 0; x < 8; x++) {
        const u = [];
        let b = .966,
            d = .33;
        const p = -g0 * .712 + x * .433;
        u.push([b, d, .0135]);
        for (let m = 0; m < (x === 1 ? 10 : 4); m++) b += .062 * I(p) + .024 * (t() - .5), d += .05 * Z(p) + .027 * (t() - .5), u.push([s(b, -1.15, 1.15), s(d, -.54, .54), .0138]);
        c.pipe(n, null, u, .0011, 4)
    }

    function s(x, u, b) {
        return n2(u, p2(b, x))
    }
    const i = o.sub(-15.505, 2.045, 2.903, H);
    i.g.rotation.z = -.0126, i.box("pine", q.walnut, 0, 0, -.022, 1.946, .834, .131), i.box("paint", 1254949, 0, 0, .044, 1.894, .774, .016), L0(i, "board", 0, 0, .053, 1.882, .766);
    for (const x of [-1, 1]) {
        i.box("pine", q.honey, x * .956, 0, .057, .044, .837, .053), i.box("pine", q.honey, 0, x * .397, .057, 1.927, .042, .053), i.rod("bronze", q.bronze, [-.936, x * .372, .061], [.937, x * .372, .061], .004, 6);
        for (const u of [-1, 1]) i.rod("bronze", q.bronze, [.948 * u, x * .398, .079], [.948 * u, x * .398, .089], .0077, 6)
    }
    i.box("pine", 8213034, 0, -.417, .102, 1.837, .028, .101);
    for (const x of [.377, -.143, .469, -.785]) i.rod("porcelain", q.chalk, [x, -.397, .127], [x + .064, -.397, .111], .0056, 7);
    const a = i.sub(-.998, .128, .118, -.06);
    a.g.rotation.z = -.133;
    const r = new to(.178, .306, 5, 11),
        l = r.attributes.position;
    for (let x = 0; x < l.count; x++) l.setZ(x, .014 * Z(l.getX(x) * 38) * (1 - l.getY(x) * 5) + .011 * I(l.getY(x) * 26));
    r.computeVertexNormals(), co(a, "check", r), a.rod("bronze", q.bronze, [0, .131, -.093], [0, .131, .018], .004, 6), a.ball("plastic", q.claret, 0, .131, .02, .009, .009, .005, 7);
    const f = o.sub(-15.549, 0, 3.664, H);
    for (const [x, u] of [
            [.306, .99],
            [.771, .996],
            [1.235, .977]
        ]) {
        f.box("china", q.ivory, x, u, 0, .143, .097, .083);
        for (const b of [-1, 1]) f.rod("rubber", q.pitch, [x + b * .011, u, .035], [x + b * .011, u, .046], .0034, 6)
    }
}

function lc(o) {
    const t = o.sub(-15.57, 0, -.208, H),
        {
            box: c,
            rod: e
        } = t,
        n = o.kit.rng(16419);
    c("pine", q.pitch, 0, 1.698, .022, 4.114, 1.654, .042);
    for (let a = 0; a < 25; a++) {
        const r = -1.988 + a * .165;
        Pt(c("pine", a % 3 ? q.walnut : 6175267, r, 1.656, .046, .159, 1.64, .017), n(), n())
    }
    for (const a of [-2.034, -.648, .677, 2.037]) c("pine", q.walnut, a, 1.717, .172, .051, 1.609, .306), c("bronze", q.brass, a, 1.698, .33, .017, 1.511, .011);
    const s = [
        [-1.337, 1.34],
        [.017, 1.275],
        [1.356, 1.305]
    ];
    for (const [a, r] of [1.029, 1.357, 1.683, 2.037, 2.448].entries())
        for (const [l, [f, x]] of s.entries()) {
            const u = l === 2 && a === 2 ? -.048 : 0,
                b = t.sub(f, r, .187);
            if (b.g.rotation.z = u, b.box("pine", q.honey, 0, 0, 0, x, .038, .297), b.box("chrome", q.silver, 0, .003, .149, x, .021, .015), a < 4) {
                b.rod("bronze", q.bronze, [-x / 2, .081, .138], [x / 2, .081, .138], .0057, 6);
                for (const p of [-.537, 0, .537]) b.rod("nickel", q.smoke, [p, .014, .14], [p, .087, .14], .005, 6)
            }
            if (a === 4 || l === 2 && a === 1) continue;
            if (a === 1 && l === 1) {
                for (let p = 0; p < 7; p++) {
                    if (p === 3) continue;
                    const m = -.471 + p * .16;
                    if (p % 2)
                        for (let h = 0; h < 4; h++) w1(b, m, .02 + h * .014, -.023);
                    else
                        for (let h = 0; h < 2; h++) t1(b, m, .02 + h * .076, -.023, n() * c0)
                }
                continue
            }
            if (a === 2 && l === 2) {
                for (let p = 0; p < 4; p++) T3(b, -.511 + .25 * p, .021, .025, n() - .21, p === 3 ? "sugar" : "cafe");
                continue
            }
            if (l === 1 && a === 3) {
                for (let p = 0; p < 8; p++) oo(b, -.506 + p * .133, .021, .008, n() * .462);
                continue
            }
            const d = a === 3 || l === 0 ? 12 : 9;
            for (let p = 0; p < d; p++) {
                if (n() < (l === 0 ? .146 : .289)) continue;
                const m = -x * .454 + x * .908 * p / (d - 1);
                a === 0 && l !== 1 && p % 3 === 0 ? t1(b, m, .023, n() * .08, n() * c0) : T1(b, m, .021, (n() - .5) * .133, (n() - .49) * 2.633, Math.floor(n() * 6))
            }
        }
    for (const [a, r] of [
            [-1.024, .317],
            [.437, 1.744]
        ]) {
        const l = r - a,
            f = o.sub(-15.221, 1.959, (a + r) * .5);
        f.box("nickel", q.smoke, -.031, .037, 0, .101, .035, l + .027);
        const x = f.light(16761976, 5.724);
        f.rod(x, null, [0, 0, -l / 2], [0, 0, l / 2], .013, 10);
        for (const u of [-1, 1]) f.box("china", q.cream, 0, .008, u * l * .5, .043, .049, .048)
    }
    const i = o.sub(-15.412, 0, -.196, H);
    i.box("pine", q.walnut, 0, .476, 0, 4.135, .94, .301), i.box("formica", 14075563, 0, .939, .002, 4.171, .036, .342);
    for (let a = 0; a < 7; a++) {
        const r = -1.752 + a * .584;
        i.box("paint", a % 2 ? 5796457 : 5534058, r, .485, .178, .578, .813, .035), i.box("pine", 4612953, r, .396, .193, .461, .483, .025), i.box("pine", 4607550, r, .724, .201, .51, .008, .013), i.pipe("chrome", q.nickel, [
            [r - .069, .801, .19],
            [r - .069, .801, .236],
            [r + .069, .801, .236],
            [r + .069, .801, .19]
        ], .0078, 6, .012)
    }
    o.block(-15.384, -.217, .398, 4.173, 0, -.12, 2.531)
}

function fc(o) {
    const t = o.sub(-15.238, 0, -3.526, H + .029),
        c = t.mat("paint", 13944223, {
            metalness: .183,
            roughness: .433
        });
    E0(t, c, null, 0, .912, 0, 1.054, 1.749, .609, .056);
    for (const e of [-1, 1])
        for (const n of [-1, 1]) t.rod("ox", q.pitch, [e * .443, .001, n * .237], [e * .443, .084, n * .237], .032, 8);
    t.box("iron", q.lead, 0, .171, .312, .941, .216, .041);
    for (let e = 0; e < 10; e++) t.box("nickel", q.smoke, 0, .085 + .019 * e, .339, .949, .008, .017);
    for (const e of [-1, 1]) {
        const n = t.sub(e * .257, 1.037, .333);
        n.box("rubber", q.pitch, 0, 0, 0, .519, 1.466, .047), n.box(c, null, 0, .012, .028, .502, 1.436, .049), n.box("paint", q.teal, 0, .187, .055, .504, .069, .014), n.box("chrome", q.nickel, 0, .221, .062, .494, .014, .011), n.pipe("chrome", q.nickel, [
            [-.186 * e, -.131, .056],
            [-.186 * e, -.131, .123],
            [-.186 * e, .121, .123],
            [-.186 * e, .121, .056]
        ], .018, 9, .019);
        for (const s of [-.593, .584]) n.box("nickel", q.silver, .238 * e, s, .059, .067, .089, .027), n.rod("chrome", q.lead, [.253 * e, s - .057, .079], [.253 * e, s + .057, .079], .009, 6);
        e === 1 ? (L0(n, "memo", -.031, .44, .066, .343, .066, 0, 0, .063), n.rod("plastic", q.claret, [.035, .469, .056], [.035, .469, .076], .016, 10)) : L0(n, "machine", -.122, .532, .058, .191, .102)
    }
    for (const e of [-1, 1])
        for (let n = 0; n < 9; n++) t.box("ox", q.lead, e * .53, .118 + n * .022, -.037, .012, .008, .291);
    o.block(-15.198, -3.526, .845, 1.128, .029, -.2, 1.814)
}

function xc(o) {
    const t = o.sub(-14.734, 2.099, -4.329);
    t.rod("paint", q.teal, [0, 0, -.013], [0, 0, .065], .307, 36), t.rod("nickel", q.silver, [0, 0, .042], [0, 0, .078], .283, 36), L0(t, "clock", 0, 0, .079, .551, .551);
    const c = t.sub(0, 0, .086);
    c.g.rotation.x = H, c.hoop("chrome", q.nickel, 0, 0, 0, .278, .011, 39, 7);
    for (const [e, n] of [
            [0, c0 * 11.721 / 12],
            [1, c0 * 43 / 60],
            [2, c0 * 8 / 60]
        ]) {
        const s = [.13, .205, .191][e],
            i = e === 2 ? .003 : .012,
            a = t.sub(0, 0, .084 + e * .002);
        a.g.rotation.z = -n, a.box("paint", e === 2 ? q.coral : q.pitch, 0, s * .437, 0, i, s * 1.123, .003)
    }
    t.rod("bronze", q.brass, [0, 0, .084], [0, 0, .098], .012, 9), t.rod("glass", q.bright, [0, 0, .097], [0, 0, .103], .266, 32), t.hose("rubber", q.pitch, [
        [-.138, .19, .018],
        [-.259, .381, .016],
        [-.401, .418, .01],
        [-.437, .734, .013]
    ], .008, 13)
}

function uc(o) {
    rc(o), ic(o), lc(o), fc(o), xc(o)
}

function bc(o) {
    const t = o.sub(-15.304, 0, 8.514, H),
        {
            box: c,
            rod: e,
            pipe: n
        } = t;
    for (const a of [-1.105, 1.105])
        for (const r of [-.174, .194]) e("nickel", q.silver, [a, 0, r], [a, .842, r], .025, 9), e("ox", q.lead, [a, .002, r], [a, .057, r], .036, 9), e("chrome", q.nickel, [a, .094, r], [a, .128, r], .028, 9);
    for (const a of [-1.104, -.055, 1.104]) c("nickel", q.smoke, a, .822, .012, .043, .039, .452);
    for (const a of [-.177, .179]) e("nickel", q.smoke, [-1.113, .198, a], [1.113, .198, a], .017, 9);
    for (let a = 0; a < 8; a++) {
        const r = -1.071 + .132 * a;
        c("pine", q.walnut, r, .221, 0, .108, .029, .436)
    }
    E0(t, "chrome", q.silver, -.522, .867, .017, 1.304, .051, .477, .042);
    for (let a = 0; a < 16; a++) {
        const r = -1.088 + .068 * a;
        e("chrome", q.silver, [r, .891, -.154], [r, .891, .194], .008, 6)
    }
    const s = t.sub(.587, 0, .025),
        i = t.mat("glaze", q.ivory, {
            roughness: .207
        });
    E0(s, i, null, 0, .707, 0, .795, .041, .342, .047), E0(s, i, null, 0, .796, 0, .865, .201, .397, .069, 5, !1);
    for (const a of [-1, 1]) s.box(i, null, a * .418, .803, 0, .097, .173, .445), s.box(i, null, 0, .812, a * .199, .754, .166, .057);
    ho(s, i, null, 0, .892, 0, .845, .414, .056, .031, 7, 7), s.rod("chrome", q.smoke, [.13, .718, 0], [.13, .729, 0], .047, 15), s.rod("iron", q.pitch, [.13, .728, 0], [.13, .731, 0], .037, 16);
    for (let a = -1; a < 2; a++) s.rod("nickel", q.lead, [.13 + a * .016, .731, -.031], [.13 + a * .016, .731, .031], .003, 6);
    go(s, -.039, .728, .052, 1.904), t1(s, .248, .732, -.046, -.091, !1, !0), T1(s, -.236, .731, -.09, .371, 5, !1, !0);
    for (const a of [-1, 1]) {
        const r = .568 + a * .12;
        n("bronze", q.copper, [
            [r, .046, -.181],
            [r, .63, -.181],
            [r, .761, -.229],
            [r, 1.113, -.229],
            [r, 1.113, -.117]
        ], .013, 8, .021);
        for (const l of [.072, .45, .645, .957]) {
            const f = l > .7 ? -.229 : -.186;
            e("nickel", q.smoke, [r, l, f], [r, l + .025, f], .017, 8)
        }
        e("chrome", q.silver, [r, 1.113, -.244], [r, 1.113, -.158], .033, 9), e("chrome", q.silver, [r, 1.113, -.157], [r, 1.113, -.085], .018, 7);
        for (let l = 0; l < 4; l++) {
            const f = l * H + .59 * a;
            e("china", q.chalk, [r, 1.113, -.081], [r + .043 * I(f), 1.113 + .043 * Z(f), -.081], .008, 6)
        }
        e("paint", a < 0 ? q.coral : q.teal, [r, 1.113, -.089], [r, 1.113, -.068], .011, 9)
    }
    e("chrome", q.nickel, [.455, 1.113, -.147], [.681, 1.113, -.147], .021, 12), n("chrome", q.nickel, [
        [.568, 1.113, -.147],
        [.568, 1.216, -.147],
        [.505, 1.216, .05],
        [.505, 1.129, .05]
    ], .0125, 10, .041), e("nickel", q.silver, [.505, 1.139, .05], [.505, 1.106, .05], .017, 10), n("nickel", q.lead, [
        [.716, .707, .025],
        [.716, .369, .025],
        [.881, .367, .025],
        [.881, .554, .025],
        [.88, .554, -.264]
    ], .0275, 10, .055);
    for (const a of [.511, .615]) e("chrome", q.silver, [.716, a, .025], [.716, a + .028, .025], .035, 9);
    c("grout", q.lead, 0, 1.224, -.232, 2.38, .714, .043);
    for (let a = 0; a < 16; a++)
        for (let r = 0; r < 5; r++) {
            if (a === 2 && r === 3 || a === 7 && r === 4 || a === 4 && r === 4) continue;
            const l = (a - 7.5) * .148,
                f = .941 + r * .143,
                x = c("glaze", !r || a % 4 === 0 && r === 4 ? q.teal : 14275515, l, f, -.211, .145, .14, .023);
            Pt(x, l, f)
        }
    for (const [a, r, l, f] of [
            [-.804, .008, .137, .176],
            [-.441, -.017, .11, .142],
            [-.269, .011, .073, .118]
        ]) {
        const x = t.sub(a, .896, r);
        x.turn("nickel", q.silver, 0, 0, 0, [
            [0, .003],
            [l * .89, .003],
            [l, .03],
            [l, f],
            [l - .006, f],
            [l - .007, .027],
            [0, .012]
        ], 19), x.hoop("chrome", q.nickel, 0, f, 0, l, .005, 21);
        for (const u of [-1, 1]) x.pipe("chrome", q.silver, [
            [u * l * .956, f * .8, -.028],
            [u * (l + .048), f * .84, -.028],
            [u * (l + .048), f * .84, .028],
            [u * l * .956, f * .8, .028]
        ], .005, 6, .007)
    }
    for (let a = 0; a < 4; a++) w1(t, -.055, .902 + a * .016, -.041);
    go(t, -.129, .911, .086, .291), t1(t, -.147, .242, -.058, -.448);
    for (let a = 0; a < 5; a++) T1(t, -1.03 + .111 * a, .242, .029, .317 * a, a % 2 ? 1 : 2);
    o.block(-15.288, 8.514, .593, 2.397, 0, -.2, 1.697)
}

function dc(o) {
    const t = o.sub(-15.565, 0, 8.534, H),
        {
            box: c,
            rod: e
        } = t;
    c("pine", q.walnut, 0, 1.978, .041, 2.547, .174, .071);
    for (let s = 0; s < 10; s++) {
        const i = -1.134 + s * .251;
        t.pipe("nickel", q.nickel, [
            [i, 1.971, .083],
            [i, 1.922, .097],
            [i, 1.921, .159],
            [i, 1.964, .171]
        ], .0078, 6, .022), e("nickel", q.silver, [i, 2.017, .067], [i, 2.017, .099], .006, 6)
    }
    for (const [s, i] of [
            [0, -.883],
            [1, -.632],
            [2, .623]
        ]) {
        const a = t.sub(i, 1.934, .147, .05 * (s - 1));
        if (a.g.rotation.z = .08 * (1 - s), a.pipe("nickel", q.nickel, [
                [0, -.01, -.032],
                [0, .016, -.032],
                [0, .024, .022],
                [0, -.024, .028],
                [0, -.276, .028]
            ], .0056, 7, .011), a.rod("pine", s ? q.walnut : q.claret, [0, -.066, .028], [0, -.189, .028], .0145, 9), s === 2) {
            a.rod("chrome", q.nickel, [0, -.28, .028], [.004, -.36, .028], .025, 8);
            for (let r = 0; r < 12; r++) {
                const l = c0 * r / 12;
                a.ball("canvas", q.parchment, .028 * I(l), -.344, .028 + .028 * Z(l), .007, .048, .009, 5)
            }
        } else {
            const r = a.sub(0, -.354, .04);
            r.g.rotation.x = H + .235;
            const l = s ? .094 : .112;
            r.turn("nickel", q.silver, 0, -.023, 0, [
                [0, 0],
                [.063, 0],
                [l, .011],
                [l, .06],
                [l - .006, .06],
                [l - .009, .021],
                [.055, .008],
                [0, .008]
            ], 21), r.hoop("chrome", q.nickel, 0, .037, 0, l, .003, 21)
        }
    }
    const n = t.mat("canvas", 15255704, {
        side: b0
    });
    w(t.g, n, 32, 34, (s, i) => {
        const a = s - .5,
            r = c0 * s + .523 * I(i * 9),
            l = I(r * 4.731 + i * 3) + .53 * Z(r * 7.921 + 11 * i),
            f = .016 + .45 * f2(i * 2.7),
            x = .122 + a * f + .056 * I(i * 4.39),
            u = 1.938 - i * .735 + .013 * I(9 * r) * i + .031 * Z(s * 8.6) * i,
            b = .134 + .048 * I(i * g0) + .028 * l * f2(i * 7);
        return [
            [x, u, b], s * .46, i * .84
        ]
    }), t.hose("fabric", q.cream, [
        [.126, 1.899, .131],
        [.124, 1.966, .126],
        [.125, 1.968, .153],
        [.126, 1.876, .153]
    ], .006, 12), t.hose("fabric", q.cream, [
        [.039, 1.61, .158],
        [-.081, 1.572, .189],
        [-.211, 1.378, .189],
        [-.297, 1.273, .163],
        [-.278, 1.116, .123]
    ], .008, 13), L0(t, "planning", .959, 1.666, .034, .218, .484, 0, 0, -.077), t.box("paint", q.honey, .961, 1.662, .017, .24, .517, .028).rotation.z = -.077, t.rod("plastic", q.claret, [.997, 1.873, .022], [.997, 1.873, .046], .013, 6), t.pipe("ox", q.smoke, [
        [-1.47, .113, .034],
        [-1.47, 2.402, .034],
        [1.62, 2.41, .034],
        [1.618, 2.625, .034]
    ], .013, 8, .046), t.box("paint", q.lead, -1.46, 1.328, .043, .225, .309, .116), t.box("nickel", q.smoke, -1.46, 1.312, .111, .157, .22, .031);
    for (const s of [-1, 1]) t.rod("rubber", q.pitch, [-1.46, 1.312 + .066 * s, .124], [-1.46, 1.312 + .066 * s, .155], .031, 9), t.rod("paint", s === 1 ? q.red : q.teal, [-1.46, 1.312 + .066 * s, .143], [-1.46, 1.312 + .066 * s, .16], .023, 8)
}

function pc(o) {
    const t = o.sub(-12.841, 0, 10.739, g0);
    t.box("paint", q.teal, 0, .412, .018, 1.947, .824, .034), t.box("pine", q.walnut, 0, .841, .025, 1.962, .059, .044), t.box("chrome", q.smoke, 0, .876, .041, 1.954, .011, .024), t.box("pine", 7356963, -.02, 1.245, .024, 1.372, .162, .042), t.box("paint", q.turquoise, -.321, 1.796, .018, .449, .651, .036).rotation.z = -.018, L0(t, "perdu", -.321, 1.796, .037, .429, .627, 0, 0, -.018);
    for (let c = 0; c < 7; c++) {
        const e = -.585 + c * .188;
        if (t.rod("bronze", q.bronze, [e, 1.249, .043], [e, 1.253, .085], .0078, 7), t.rod("nickel", q.silver, [e, 1.253, .073], [e, 1.253, .087], .0125, 7), c !== 0 && c !== 1 && c !== 5) continue;
        const n = t.sub(e, 1.226, .068);
        n.g.rotation.x = H, n.hoop("chrome", q.silver, 0, 0, 0, .021, .0017, 17, 5);
        for (let s = 0; s < 2; s++) {
            const i = t.sub(e, 1.213, .062 + s * .011);
            i.g.rotation.z = (s ? .136 : -.121) + c * .018, i.rod("bronze", q.brass, [0, -.011, 0], [0, -.011, .003], .0146, 11), i.box("bronze", q.brass, 0, -.041, 0, .008, .06, .003);
            for (const a of [-.061, -.053, -.046]) i.box("bronze", q.brass, .006, a, .001, .012, .004, .004)
        }
        t.box("plastic", c === 1 ? q.teal : q.claret, e - .029, 1.175, .067, .028, .102, .008).rotation.z = -.337
    }
    L0(t, "pointe", .349, 1.805, .004, .94, .46, 0, 0, .117), L0(t, "ligne", .613, 1.559, .005, .582, .239, 0, 0, -.071)
}

function mc(o) {
    bc(o), dc(o), pc(o)
}

function ao(o, t, c, e, n, s, i, a = 0, r = 0, l = 15127736) {
    const f = o.kit.mat("paint", l, {
            map: "/nocturne/hall-signs.webp",
            side: b0,
            roughness: .774,
            metalness: 0,
            alphaTest: .349
        }),
        x = new to(s, i),
        u = x.attributes.uv,
        [b, d, p, m] = so(t);
    for (let k = 0; k < u.count; k++) u.setXY(k, b + (p - b) * u.getX(k), d + (m - d) * u.getY(k));
    const h = U1(o.g, f, x, [c, e, n]);
    h.rotation.set(0, a, r, "YXZ"), h.userData.noShadow = !0
}

function hc(o) {
    const t = o.kit.rng(190549),
        c = X2(o, "paint", 12039596, {
            roughness: .632,
            metalness: .012
        });
    for (const [n, s, i, a, r, l, f, x] of [
            [-15.582, 1.52, 6.572, "face", 1.33, .79, H, .078],
            [-15.582, 1.929, 6.518, "ligne", .783, .386, H, -.29],
            [-15.582, 1.224, -2.631, "pointe", 1.377, .641, H, -.009],
            [-10.645, .414, 8.03, "pointe", 1.324, .395, H, .077],
            [-10.646, .392, -.344, "face", 1.483, .349, H, -.024],
            [-10.647, .36, 3.669, "ligne", .855, .364, H, .015],
            [-13.673, .564, 2.369, "pointe", 1.457, .473, H, -.104],
            [-11.485, .795, 1.231, "ligne", .64, .211, 0, .027]
        ]) L0(o, a, n, s, i, r, l, f, 0, x, c);
    for (let n = 0; n < 15; n++) {
        const s = -3.714 + n * .953,
            i = .483 + t() ** 2 * 1.287;
        ao(o, ["trace", "carbon", "leak", "rust"][n % 4], -15.58, 2.58 - i * .5, s, .517 + .746 * t(), i, H)
    }
    for (const [n, s] of [
            [-13.602, "carbon"],
            [-12.481, "trace"]
        ]) ao(o, s, n, 2.224, 10.736, .926, .989, g0);
    for (const n of [-14.954, -13.968, -11.331]) ao(o, n === -14.954 ? "rust" : "carbon", n, 2.072, -4.336, .791, 1.039, 0);
    for (let n = 0; n < 18; n++) {
        const s = -3.858 + n * .743,
            i = .316 + t() * .229;
        ao(o, n % 3 ? "carbon" : "rust", -10.138, 3.206 - i * .5, s, .533 + t() * .593, i, H)
    }
    for (const n of [-1.12, -.617, .323, 2.256, 3.983, 7.13, 7.998, 8.887, 9.175]) {
        const s = n > 8 ? 1.12 : .771;
        ao(o, n > 3 ? "rust" : "trace", -10.649, .399, n, s * .673, .524, H), ao(o, n > 3 ? "trace" : "rust", -10.86, .397, n - .092, s * .782, .49, -H)
    }
    const e = o.sub(-15.53, 0, 7.133, H);
    e.pipe("ox", q.smoke, [
        [0, .106, .043],
        [0, .917, .043],
        [.024, 1.125, .067],
        [.021, 2.482, .064],
        [.052, 2.513, .037]
    ], .0125, 8, .021);
    for (const n of [.336, .805, 1.173, 1.627, 2.193]) e.box("nickel", q.bronze, n > 1 ? .021 : 0, n, .034, .054, .023, .092)
}

function ct(o, t, c = !1) {
    const e = [],
        n = [],
        s = [],
        i = [],
        a = new Qo;

    function r(x, u, b) {
        const d = e.length / 3;
        a.setHex(u).multiplyScalar(b);
        for (let p = 0; p < x.length; p++) {
            const [m, h, k] = x[p];
            e.push(m, h, k), n.push(m + h, k - h), s.push(a.r, a.g, a.b), p > 1 && i.push(d, d + p - 1, d + p)
        }
    }

    function l(x, u, b, d, p, m, h, k, y, v = 0) {
        const z = d() * c0,
            j = [],
            $ = [];
        for (let S = 0; S < y; S++) {
            const T = (S + .315 * d()) * c0 / y,
                Y = p * Z(T) * (.603 + .408 * d()),
                A = -m * I(T) * (.703 + .378 * d()),
                P = Y * Z(z) + A * I(z),
                X = A * Z(z) - Y * I(z);
            $.push([x + P, u + h * (.511 + .663 * d()) + v * (.5 + .47 * I(T)), b + X]), j.push([x + P * .961, u - 86e-5, b + X * .961])
        }
        r($, k, .711 + d() * .415);
        for (let S = 0; S < y; S++) {
            const T = (S + 1) % y;
            r([j[S], j[T], $[T], $[S]], k, .263 + d() * .467)
        }
    }

    function f() {
        if (!i.length) return;
        const x = new Mt;
        for (const [b, d, p] of [
                ["position", 3, e],
                ["color", 3, s],
                ["uv", 2, n]
            ]) x.setAttribute(b, new o2(p, d));
        x.setIndex(i), x.computeVertexNormals();
        const u = U1(o.g, t, x);
        u.userData.noShadow = !c
    }
    return {
        chip: l,
        done: f,
        face: r
    }
}

function gc(o) {
    const t = o.kit.rng(1706802),
        c = ct(o, o.kit.mat("glass", 15990778, {
            opacity: .588,
            roughness: .064,
            side: b0
        })),
        e = ct(o, o.kit.mat("metal", 16444897, {
            metalness: .63,
            roughness: .08,
            side: b0
        })),
        n = ct(o, o.mat("grout", 16777215, {
            side: b0
        })),
        s = ct(o, o.mat("glaze", 15986143, {
            side: b0
        }), !0),
        i = [14009504, 8415049, 6509372, 4075554, 10918778, 14930867, 9794664, 4088397, 11506793],
        a = [14546414, 12049085, 9213845, 12643301, 15269887, 13162460],
        r = d => d[Math.floor(t() * d.length)],
        l = () => t() + t() + t() - 1.5,
        f = {};
    for (const [d, p, m] of [
            ["grit", .47, .71],
            ["mud", .39, .443],
            ["sweepings", .469, .623],
            ["leaves", .44, .588]
        ]) f[d] = o.kit.mat("matte", d === "mud" ? 11774363 : 15127997, {
        map: "/art/litter-" + d + ".webp",
        alphaTest: p,
        roughness: m
    });
    let x = 0;

    function u(d, p, m, h, k, y) {
        const v = p2(-10.657 - p, p + 15.665),
            z = p2(10.773 - m, m + 4.398),
            j = p2(1, v * 1.97 / (h * Math.abs(Z(y)) + k * Math.abs(I(y))), z * 1.97 / (h * Math.abs(I(y)) + k * Math.abs(Z(y))));
        if (j < .19) return;
        const $ = U1(o.g, f[d], new to(h * j, k * j), [p, 95e-5 + 24e-5 * (x++ % 7), m]);
        $.rotation.set(-H, y, 0, "YXZ"), $.userData.noShadow = !0
    }
    const b = [
        [-14.96, -3.704, .534, .417],
        [-13.799, -3.014, .667, .63],
        [-11.253, -2.19, .636, .596],
        [-11.707, -1.088, .72, .663],
        [-11.537, .912, .581, .756],
        [-12.148, 2.09, .725, .641],
        [-13.223, -1.947, .56, .787],
        [-13.271, -.354, .51, .867],
        [-13.268, 1.533, .41, .724],
        [-13.398, 3.196, .52, .71],
        [-13.181, 4.462, .883, .716],
        [-13.243, 5.742, .678, .866],
        [-12.773, 6.043, .644, .577],
        [-12.166, 5.627, .816, .761],
        [-11.439, 5.417, .617, .906],
        [-11.229, 6.673, .654, .785],
        [-11.807, 7.59, .738, .683],
        [-11.584, 8.318, .595, .996],
        [-11.552, 9.812, .676, .611],
        [-12.972, 9.832, .514, .454],
        [-13.824, 8.719, .569, .994],
        [-14.868, 7.691, .706, .727],
        [-15.17, 9.652, .473, .571],
        [-14.924, 4.465, .279, .716],
        [-14.927, 1.684, .293, .658],
        [-14.983, -1.013, .406, .662]
    ];
    for (const [d, [p, m, h, k]] of b.entries()) {
        const y = (t() - .5) * g0;
        u("grit", p, m, h * 2.868, k * 2.263, y), d % 3 !== 2 && u("mud", p, m, h * 1.527, k * 1.79, y + 2.538), d % 4 !== 1 && u(d % 2 ? "sweepings" : "leaves", p + l() * .177, m + l() * .147, h * (.644 + t()), k * (.841 + t()), y + .968);
        const v = Math.floor(36 + t() * 64);
        for (let z = 0; z < v; z++) {
            const j = p + l() * h,
                $ = m + l() * k;
            if (j > -10.817 || j < -15.497 || $ < -4.296 || $ > 10.582) continue;
            const S = .002 + .031 * t() ** 3;
            (z % 7 === 1 ? s : n).chip(j, .0012, $, t, S, S * (.319 + t() * .673), .0014 + S * .291, r(i), z % 3 ? 4 : 5)
        }
        for (let z = 0; z < 2; z++) {
            const j = p + l() * .31,
                $ = m + l() * .414;
            u3(o, j, .002, $, c0 * t(), .39 + t() * .78, r([7622956, 4732452, 4598559, 7953205]))
        }
    }
    for (let d = 0; d < 12; d++) {
        const p = -12.464 + l() * .12,
            m = -3.78 + d * 1.168;
        u(d % 5 === 0 ? "mud" : "grit", p, m, 1.12 + t() * .56, .911 + .883 * t(), c0 * t())
    }
    for (const [d, p] of [
            [-1.54, 4.32],
            [6.727, 9.554]
        ]) {
        const m = p > 5 ? 317 : 232;
        for (let h = 0; h < m; h++) {
            const k = d + t() * (p - d),
                y = -10.923 + t() * .086,
                v = k > 7.23 && k < 8.959 ? 1.24 : .882,
                z = (.004 + .023 * t() ** 3) * v,
                j = t() < .283 ? n : t() < .23 ? e : c;
            j.chip(y, .77185, k, t, z * .94, z * .596, .0016 + t() * .0086, r(j === n ? i : a), h % 4 === 0 ? 4 : 3, z * .51 * t())
        }
    }
    for (const [d, p, m, h, k, y] of [
            [-11.139, .78, 8.524, .134, .218, 67],
            [-11.417, .78, 8.319, .156, .06, 17],
            [-11.324, .759, -.179, .197, .167, 33],
            [-12.111, .001, 4.409, .61, .66, 105],
            [-12.117, .001, 7.821, .49, .617, 127]
        ])
        for (let v = 0; v < y; v++) {
            const z = .0018 + .0137 * t() ** 2;
            (v % 4 ? c : e).chip(d + l() * h, p, m + l() * k, t, z, z * .651, .0014 + t() * .003, r(a), 3, z * .28 * t())
        }
    for (const [d, p, m] of [
            [-14.032, 4.529, .443],
            [-13.983, 3.773, .708],
            [-13.847, 5.727, .567],
            [-13.944, -.727, 1.737]
        ])
        for (let h = 0; h < 68; h++) {
            const k = 95e-5 + t() ** 2 * .006;
            n.chip(d + l() * .133, B2 + 46e-5, p + l() * m * .5, t, k, k * .618, k * .283 + 6e-4, r(i), 3)
        }
    for (const d of [s, c, e, n]) d.done()
}

function kc(o) {
    const t = o.kit.rng(91270634);
    for (const [s, [i, a, r]] of [
            [-13.029, 5.476, .216],
            [-12.804, 5.972, .414],
            [-13.607, 7.012, -.291],
            [-13.305, 6.845, -.94],
            [-14.398, 8.874, -.377],
            [-12.481, -3.218, 1.91],
            [-11.551, 6.883, .47],
            [-12.938, -1.623, 1.69],
            [-11.983, 2.396, 2.95],
            [-14.952, 3.388, 1.21],
            [-12.661, 7.834, -.118]
        ].entries()) {
        const l = .098 + .126 * t(),
            f = l * 1.46,
            x = o.sub(i, .004, a, r),
            u = new to(l, f, 7, 9),
            b = u.attributes.position;
        for (let p = 0; p < b.count; p++) {
            const m = b.getX(p) / l,
                h = b.getY(p) / f,
                k = (m + .5) ** 4 * .024;
            b.setZ(p, .0033 + .003 * Z(m * 21 + h * 17) + k + .021 * Math.pow(n2(0, h - m), 6))
        }
        u.computeVertexNormals();
        const d = s % 4 === 1 ? "planning" : "check";
        co(x, d, u).rotation.x = -H
    }
    const c = o.sub(-12.781, .001, 6.242, -.4);
    t1(c, .039, .001, -.118, -1.559, !1, !0);
    const e = c.mat("china", q.chalk, {
        side: b0
    });
    for (let s = 0; s < 7; s++) {
        const i = s * c0 / 7,
            a = .744 + t() * .113,
            r = .046 + .061 * t(),
            l = c.sub(Z(i) * r, .005 + t() * .003, I(i) * r, t() * .31);
        l.g.rotation.x = (t() - .5) * .11, w(l.g, e, 5, 4, (f, x) => {
            const u = i + f * a,
                b = .007 + .074 * x;
            return [
                [b * Z(u), .012 * x ** 3, b * I(u)], b * Z(u), b * I(u)
            ]
        })
    }
    go(c, .119, .003, .126, -.229), P3(c, -.128, .004, .046, 1.604), T1(o, -13.154, .003, 1.229, .574, 0, !0, !0), T1(o, -11.815, .003, 6.931, -.863, 1, !0, !0), T1(o, -13.808, .002, 9.924, -2.162, 5, !1, !0), T1(o, -12.279, .002, 2.096, 2.129, 1, !1, !0), t1(o, -15.063, .002, 4.89, .43, !1, !0), oo(o, -11.687, .002, 7.242, -2.77, !0);
    const n = o.sub(-10.903, .772, 0);
    oo(n, 0, 0, 9.192, -.155, !0), t1(n, 0, 0, 3.278, 1.476), ko(n, -.011, 0, -.972)
}

function yc(o) {
    hc(o), gc(o), kc(o)
}

function yt(o, t, c, e, n, s, i, a, r = 0) {
    const l = o.sub(t, c, e, r),
        f = o.kit.rng(i),
        x = 6 + Math.floor(n * 13.4),
        u = f() * c0,
        b = [];
    for (let k = 0; k <= x; k++) {
        const y = k / x;
        b.push([s * y + .028 * I(u + y * 9) * y + .019 * Z(u + y * 17) * y, -n * y, (.032 + .037 * I(6 * y + u)) * (1 - y) + .014 * y * Z(13.13 * y + u)])
    }
    l.pipe("pine", 5784360, b, .0037 + f() * .0023, 5);
    const d = [
            [4, 556, 510, 459],
            [594, 579, 383, 430],
            [1053, 581, 437, 433]
        ],
        p = [11511154, 8427089, 7562051, 13877894, 9995602],
        m = o.kit.mat("leaf", 16777198, {
            map: "/env/yard/ivy.webp",
            normalMap: "/theatre/outside-ivy-n.webp",
            alphaTest: .404,
            bump: .619,
            side: b0
        });

    function h(k, y, v, z) {
        const j = z ? 2 : f() < .723 ? 0 : 1,
            [$, S, T, Y] = d[j],
            A = (f() - .5) * 1.562,
            P = (f() - .5) * .422,
            X = .016 + .028 * f(),
            B = [k[0] + y * (.018 + f() * .028), k[1] - .018 * f(), k[2] + X];
        l.rod("wood", 6968888, k, B, .0014, 4);
        const V = (.058 + f() * .073) * (1 - .479 * v),
            D = V * (.87 + .331 * f()),
            _ = f() * .381 + .061,
            R = new Qo(p[Math.floor(f() * p.length)]).multiplyScalar(.815 + .39 * f()).toArray();
        w(l.g, m, 4, 4, (Q, o0) => {
            const U = (Q - .5) * V,
                a0 = o0 - .026,
                k0 = -a0 * D + U * P,
                p0 = D * (a0 * a0 * _ + .047 * Z(Q * g0 * 2) + .026 * I(4 * g0 * o0 + u));
            return [
                [B[0] + U * Z(A) + p0 * I(A) + y * a0 * V * .342, B[1] + k0, B[2] + p0 * Z(A) - U * I(A)], ($ + Q * T) / 1536, 1 - (S + Y * o0) / 1024, R
            ]
        }, !0)
    }
    for (let k = 0; k < x; k++) {
        const y = k / x,
            v = k % 2 ? 1 : -1,
            z = b[k];
        if (f() > (a ? .481 : .095) && h(z, v, y, a ? f() > .43 : f() > .886), k < x * .682 && f() < .411 && h(z, -v, y, f() > .533), f() < .137) {
            const j = [z[0] + .107 * v, z[1] - .113, z[2] + .057];
            l.pipe("wood", 5325606, [z, [z[0] + .077 * v, z[1] - .031, z[2] + .011], j], .0021, 4), h(j, -v, y, !0)
        }
    }
}

function zc(o) {
    const t = o.kit.rng(520589);
    for (const [e, n, s, i] of [
            [-10.549, 1.942, 2.669, 2.613],
            [-10.287, 3.737, 4.841, 2.612],
            [-10.464, 6.854, 7.416, 2.619],
            [-10.361, -3.285, -2.384, 2.62]
        ]) {
        const a = .077 + t() * .13;
        w(o.g, o.mat("nickel", q.silver, {
            side: b0
        }), 3, 13, (r, l) => {
            const f = Z(l * g0 * 1.14) - 1;
            return [
                [e + (r - .5) * .072 + .019 * f, i + a * f * .443 + (r - .5) * l * .037, n + (s - n) * l], r * .072, l * (s - n)
            ]
        }), o.hose("rubber", q.pitch, [
            [e - .049, i + .005, n],
            [e - .048, i - .063, n + .097],
            [e + .038, i - .097, n + .204],
            [e + .034, i + .008, s - .142]
        ], .0054, 13)
    }
    const c = [
        [-10.356, 2.613, -1.363],
        [-10.356, 2.587, -1.144],
        [-10.354, 2.584, -.94],
        [-10.387, 2.536, -.66],
        [-10.391, 2.551, -.443],
        [-10.37, 2.598, -.162],
        [-10.369, 2.614, .074]
    ];
    o.pipe("pine", 6767913, c, .013, 6);
    for (let e = 0; e < 14; e++) {
        const n = e / 13,
            s = .29 + .341 * I(g0 * n) + t() ** 3 * .541,
            i = -10.396 + .047 * Z(n * c0);
        yt(o, i, 2.593, -1.31 + 1.314 * n, s, (t() - .5) * .358, 82731 + e, t() < .393, H)
    }
    for (let e = 0; e < 4; e++) yt(o, -10.751, 2.603, 3.944 + e * .092, .281 + t() * .296, (t() - .5) * .168, 9617 + e, e % 2 === 0, -H)
}

function vc(o) {
    const t = o.kit.rng(263109),
        c = [
            [-15.552, 2.693, 4.924],
            [-15.548, 2.526, 5.214],
            [-15.499, 2.524, 5.398],
            [-15.548, 2.505, 5.61],
            [-15.537, 2.566, 5.819],
            [-15.54, 2.722, 6.235]
        ];
    o.pipe("pine", 6640435, c, .014, 6);
    for (let n = 0; n < 10; n++) {
        const s = (n === 8 ? .677 : .213) + .21 * t();
        yt(o, -15.521, 2.564, 5.069 + .11 * n, s, (t() - .5) * .163, 64273 + n, n % 3 === 2, H)
    }
    for (const [n, s, i, a] of [
            [0, -11.889, 5.043, .18],
            [1, -11.814, 5.23, .275],
            [2, -13.216, .594, .36],
            [3, -13.436, .468, .249],
            [4, -13.153, 7.37, .153]
        ]) yt(o, s, 2.883, i, a, (t() - .5) * .17, 4299 + n, !0, .86);
    const e = [];
    for (let n = 0; n < 19; n++) {
        const s = 2.597 + n * .064;
        e.push([-13.588 + .009 * I(n * .75), .99 - .121 * I(n / 18 * g0) ** 2, s])
    }
    o.pipe("rubber", 3155235, e, .0061, 5);
    for (const n of [e[0], e[18]]) o.rod("nickel", q.lead, [n[0] - .06, n[1], n[2]], n, .009, 6)
}

function Mc(o) {
    const t = o.kit.rng(7142305),
        c = o.mat("rotted", 7824465, {
            side: b0
        }),
        e = o.mat("lightraked", 15457726, {
            side: b0
        }),
        n = [
            [-12.243, 5.284, .51, .737],
            [-13.523, 7.573, .732, .393],
            [-14.115, -1.276, .294, .443],
            [-11.772, 1.54, .244, .51],
            [-13.443, .883, .71, .582]
        ];
    for (const [s, i, a, r] of n)
        for (let l = 0; l < 16; l++) {
            const f = c0 * (l + t()) / 16,
                x = s + a * (1.09 + t() * .246) * Z(f),
                u = i + r * (1.07 + t() * .314) * I(f),
                b = .022 + .123 * t(),
                d = .011 + .063 * t(),
                p = t() * g0,
                m = .009 + .071 * t() ** 3,
                h = (k, y) => {
                    const v = x + Z(p) * b * k - I(p) * d * y,
                        z = u + I(p) * b * k + Z(p) * d * y,
                        j = 2.809 - m * (k * k + .15 * y);
                    return [
                        [v, j, z], v, z
                    ]
                };
            w(o.g, l % 3 ? e : c, 3, 2, h)
        }
    for (const [s, i, a] of [
            [-13.147, 6.778, 1.11],
            [-12.014, 4.846, .74],
            [-13.031, 2.464, .66],
            [-13.714, -.286, .873]
        ]) {
        const r = [];
        let l = s,
            f = i;
        for (let x = 0; x < 17; x++) {
            l += a / 17 * (.383 + t() * .869), f += (t() - .381) * .126;
            const u = [l, 2.801, f];
            r.push(u), x % 5 === 1 && o.pipe("pine", q.lead, [u, [l + .03, 2.802, f - .042],
                [l + .09, 2.801, f - .061]
            ], .00136, 4)
        }
        o.pipe("pine", q.lead, r, .0022, 4)
    }
}

function qc(o) {
    zc(o), vc(o), Mc(o)
}

function jc(o, t) {
    const c = gn(o, t);
    Z6(c), N6(c), K6(c), oc(c), ac(c), uc(c), mc(c), yc(c), qc(c)
}
const at = 16770758,
    ro = 15977401,
    M4 = 13946305;

function zt(o, t, c, e, n, s, i = 16777215, a = 0, r = 0) {
    const l = K(a, 0, r),
        f = (x, u) => g(e * (x - .5), n * (u - .5), 0).applyQuaternion(l).add(c);
    o.material(t).quad(f(0, 0), f(1, 0), f(1, 1), f(0, 1), i, s)
}

function N2(o, t, c, e, n, s, i, a = 0, r = 0) {
    zt(o, "tag", g(t, c, e), n, s, i, 15326409, a, r)
}

function $c(o, t) {
    for (const n of X0)
        for (const s of X0) {
            const i = g(.411 * n, 0, .264 * s);
            o.turn("rubber", 2959653, i, [
                [0, .039],
                [.009, .041],
                [.023, .04],
                [.027, .023]
            ], 12), o.turn("oxide", 9927004, i, [
                [.022, .022],
                [.044, .022],
                [.047, .031],
                [.107, .031]
            ], 10)
        }
    o.box("iron", 3749425, 0, .107, -.003, .905, .074, .576, .009), o.box("case", ro, 0, 1.015, -.301, .981, 1.771, .078, .024), o.box("case", ro, 0, .315, 0, .966, .39, .66, .019), o.box("case", ro, 0, 1.792, 0, .972, .226, .669, .021);
    for (const n of X0) {
        const s = o.material("case"),
            i = s.count;
        s.box(g(.466 * n, 1.003, -.006), .055, 1.788, .654, ro, .018), jt(s, i, .21 * t(), .7 * t()), o.box("oxide", 13614503, .455 * n, .105, -.023, .052, .043, .539, .006)
    }
    o.box("oxide", 8414292, 0, 1.897, -.007, .951, .018, .622, .005), o.box("case", ro, 0, 1.902, -.004, .932, .021, .592, .006), o.box("iron", 3222564, -.093, 1.094, -.212, .711, 1.204, .126), o.box("case", ro, .352, 1.092, .028, .204, 1.206, .602, .015);
    for (const n of [-.451, .264]) {
        o.box("iron", 6511179, n, 1.117, .066, .016, 1.188, .455);
        for (let s = 0; s < 32; s++) o.box("matte", M1, n - .0093 * Math.sign(n), .536 + s * .0353, .261, .003, .018, .006)
    }
    i1(o, "side", g(-.4942, 1.111, -.024), .568, .992, K(-M0 * .5), 13285806), N2(o, -.495, 1.205, 0, .532, .316, [.505, .224, .741, .316], -M0 * .5, .414), N2(o, -.4951, .718, .068, .134, .459, [.592, .328, .676, .665], -M0 * .5, -.227), N2(o, -.495, .459, -.151, .271, .378, [.258, .004, .473, .211], -M0 * .5), N2(o, -.495, 1.74, .116, .153, .143, [.002, .225, .244, .315], -M0 * .5, -.156);
    for (let n = 0; n < 2; n++)
        for (let s = 0; s < 11; s++) {
            const i = -.126 + n * .247,
                a = .244 + s * .026;
            o.box("iron", 2169881, -.4937, a, i, .003, .016, .208), o.box("flake", 13738891, -.4988, a + .0062, i, .012, .014, .216, 0, K(0, 0, .41))
        }
    for (const n of [.177, .566, 1.75])
        for (const s of [-.276, .24]) m1(o, g(-.494, n, s), g(-1), .006);
    for (let n = 0; n < 6; n++) o.box("oxide", 11438943, .487, .158 + .232 * n, .271, .018, .036, .087, .003);
    const c = o.material("rubber"),
        e = n1([g(.412, .124, -.28), g(.517, .044, -.312), g(.592, .008, -.287), g(.741, .006, -.186), g(.86, .008, -.232), g(.872, .011, -.275)], 17);
    for (const n of e) n.y = Math.max(.0069, n.y);
    c.tube(e, .007, 2170389, 6), o.box("rubber", 4668463, .884, .018, -.302, .041, .032, .052, .005, K(-.36));
    for (const n of [.875, .893]) o.rod("brass", 9863783, g(n, .019, -.321), g(n + .009, .019, -.346), .0025, 6)
}

function Ac(o, t) {
    const c = o.material("zinc");
    for (let e = 0; e < 4; e++) {
        const n = .573 + .267 * e;
        o.box("zinc", 7694679, -.091, n, .074, .697, .014, .443), o.box("oxide", 12556918, -.091, n - .006, .286, .706, .031, .023), o.box("rails", 12037518, -.091, n - .001, .299, .699, .014, .005);
        for (let s = 0; s < 4; s++) {
            const i = s + 4 * e,
                a = -.348 + .17 * s,
                r = i === 1 || i === 11;
            s && o.box("iron", 7498078, a - .085, n + .024, .049, .004, .044, .391), o.box("iron", 3683118, a, n + .071, -.116, .123, .119, .052, .008), o.rod("zinc", h0, g(a, n + .073, -.09), g(a, n + .073, -.046), .017, 9, !0);
            const l = O * t(),
                f = 4.7 + t() * 1.04,
                x = [],
                u = r ? .476 : .294 + .043 * t(),
                b = .057 + t() * .004;
            for (let Y = 0; Y <= 83; Y++) {
                const A = Y / 83,
                    P = A * f * O + l,
                    X = r ? R0(0, (A - .693) * 3.256) ** 1.37 : 0,
                    B = b * (.984 + .017 * E(11 * P)) - .012 * X,
                    V = X * (i === 1 ? -.033 : .02),
                    D = n + .069 - .017 * X - .0062 * A * A;
                x.push(g(a + B * N(P) + V, D + B * E(P), -.051 + A * u))
            }
            const d = c.count;
            if (c.tube(x, .00372, J(15060126, .719 + .261 * t()), 5, {
                    caps: !0,
                    shade: (Y, A) => .483 + .517 * Y + .071 * N(A)
                }), jt(c, d, t() * .31, t() * .2), i === 9 || i === 2 || i === 15 || i === 4 || i === 12) {
                const Y = ["biscuit", "chips", "choco", "bonbon"][s],
                    A = x[34].z + .018;
                Ko(o, Y, g(a, n + .089, A), .107, .146, .039, K(.052, .227, (t() - .5) * .24), .83)
            }
            const p = s === 3 ? 15053163 : 12760211,
                m = g(a, n - .009, .3033);
            o.box("matte", 3946543, a, n - .009, .302, .093, .027, .001);
            const h = (i + 1) % 9,
                [k, y, v, z] = _o("selector"),
                j = (v - k) / 3,
                $ = (z - y) / 3,
                S = h % 3,
                T = Math.floor(h / 3);
            zt(o, "print", M(m, -.027), .023, .021, [k + j * S, z - $ * (T + 1), k + j * (S + 1), z - $ * T], p);
            for (let Y = 0; Y < 5; Y++) o.box("paper", p, a - .006 + Y * .0086, n - .009, .3037, .0025, .0133, 6e-4)
        }
    }
    for (let e = 0; e < 2; e++) {
        const n = e * 2 - 1,
            s = n1([g(-.39, 1.613, .237), g(-.391, 1.563, .269), g(-.379, 1.409, .304), g(-.355, 1.272, .321), g(-.325 - .01 * n, 1.25 + .011 * n, .336), g(-.282, 1.279 + .01 * n, .337), g(-.266, 1.35 + .017 * n, .318)], 23);
        o.material("rubber").tube(s, .0029, e ? 2432022 : 11616813, 6), o.rod("metal", 8876628, s.at(-1), M(s.at(-1), 0, .012), .0044, 6, !0)
    }
}

function Sc(o, t) {
    const c = o.material("cracked"),
        e = o.material("shard"),
        n = -.426,
        s = .239,
        i = .522,
        a = 1.678,
        r = .354;
    for (const [l, f, x, u] of [
            [g(n, i, r), g(s, i, r), 21, .126],
            [g(s, i, r), g(s, a, r), 32, .076],
            [g(s, a, r), g(n, a, r), 19, .16],
            [g(n, a, r), g(n, i, r), 34, .053]
        ]) {
        const b = f.clone().sub(l).normalize(),
            d = o1.clone().cross(b);
        let p = l,
            m = W(l, d, .004);
        for (let h = 1; h <= x; h++) {
            const k = h / x,
                y = m0(l, f, k),
                v = .113 + 1.33 * m2(-((k - .856) ** 2) * 76) + .847 * m2(-((k - .126) ** 2) * 26),
                z = (.38 + .96 * t()) * u * v,
                j = M(W(y, d, z), 0, 0, .006 * (t() - .5)),
                $ = [0, 0, p.distanceTo(y), z];
            if (c.quad(p, y, j, m, 9287356, $, .74 + .21 * t()), e.quad(m, j, M(j, 0, 0, -.003), M(m, 0, 0, -.003), 9612202), h % 3 === 2 && z > .051) {
                const S = m0(p, y, t()),
                    T = m0(j, S, .3 + .44 * t());
                T.x += .011, o.rod("shard", 14144441, j, T, 83e-5, 4), o.rod("shard", 8554102, T, S, 63e-5, 4)
            }
            p = y, m = j
        }
    }
}

function Pc(o, t) {
    for (const [i, a, r, l, f] of [
            [-.452, 1.11, .072, 1.543, at],
            [.267, 1.11, .069, 1.543, at],
            [-.094, 1.762, .759, .186, at],
            [-.094, .469, .702, .123, at],
            [-.095, .385, .74, .075, 12824731]
        ]) o.box("rails", f, i, a, .339, r, l, .064, .009);
    for (const i of [-.423, .237]) o.box("rubber", 3222049, i, 1.1, .358, .013, 1.154, .017, .003), o.box("steel", h0, i, 1.1, .366, .005, 1.154, .008, .001);
    for (const i of [.528, 1.673]) o.box("rubber", 3617066, -.093, i, .357, .679, .019, .018, .004);
    for (const i of [-.457, .271])
        for (const a of [.486, .899, 1.323, 1.804]) m1(o, g(i, a, .371), o1, .0068);
    for (const i of [.557, 1.193, 1.693]) {
        o.rod("zinc", h0, g(-.487, i - .057, .337), g(-.487, i + .057, .337), .016, 10, !0);
        for (const a of [-.041, .039]) o.rod("oxide", $t, g(-.487, i + a, .337), g(-.487, i + a + .009, .337), .018, 10, !0)
    }
    i1(o, "banner", g(-.094, 1.77, .3717), .68, .161, K(), 13680549), zt(o, "print", g(.381, 1.39, .337), .144, .335, _o("coin")), o.box("metal", 11708302, .381, 1.417, .345, .115, .039, .023, .005), o.box("rubber", M1, .381, 1.417, .357, .06, .008, .002), o.turn("zinc", 9734513, g(.381, 1.313, .337), [
        [0, .031],
        [.012, .03],
        [.014, .024],
        [.021, .02]
    ], 13, o1), o.rod("iron", 4995631, g(.381, 1.313, .34), g(.381, 1.313, .36), .022, 10, !0), o.box("paint", 11747879, .381, 1.31, .362, .024, .024, .013, .003), o.box("iron", 3747881, .382, 1.106, .338, .148, .148, .024, .006);
    const [c, e, n, s] = _o("selector");
    for (let i = 0; i < 3; i++)
        for (let a = 0; a < 3; a++) {
            const r = .34 + .041 * i,
                l = 1.147 - .041 * a;
            if (i === 2 && a === 1) {
                o.rod("gilt", h0, g(r, l, .345), g(r, l, .361), .008, 8, !0);
                continue
            }
            const f = (n - c) / 3,
                x = (s - e) / 3,
                u = .009 + (t() - .5) * .004;
            o.box("zinc", M4, r, l, .347 + u, .036, .036, .014, .004), zt(o, "print", g(r, l, .355 + u), .031, .031, [c + f * i, s - x * (a + 1), c + f * (i + 1), s - x * a])
        }
    i1(o, "instructions", g(.38, .968, .337), .149, .051), o.box("iron", 4735029, .379, .857, .342, .143, .085, .029, .008), o.box("matte", 1183500, .379, .856, .357, .097, .038, .004), o.box("zinc", h0, .379, .84, .368, .113, .017, .038, .005), o.rod("zinc", M4, g(.36, .736, .334), g(.36, .736, .372), .021, 12, !0), o.box("iron", M1, .36, .736, .373, .003, .018, .002), N2(o, .401, .642, .339, .113, .148, [.598, .34, .674, .665], 0, .041), o.box("oxide", 10781289, -.059, .341, .341, .63, .156, .036, .009), o.box("matte", 2104341, -.059, .341, .361, .607, .123, .01), o.box("zinc", 10784110, -.06, .378, .395, .574, .094, .011, .004, K(0, -.822, -.011)), o.box("rails", 15256995, -.06, .272, .391, .61, .018, .106, .005), Ko(o, "biscuit", g(-.017, .3, .392), .142, .092, .057, K(-.58, .837, .19), .728), i1(o, "consigne", g(.071, .192, .332), .13, .033, K(0, 0, .104), 12433317), N2(o, -.285, .189, .332, .26, .121, [.254, .223, .48, .316], 0, .172), N2(o, -.427, .238, .343, .103, .207, [.012, .006, .227, .212], 0, -.012)
}

function Tc(o) {
    const t = new H1(new yo, o, "Les Délices de la Jetée · hors service"),
        c = o.rng(9458372);
    return $c(t, c), Ac(t, c), Pc(t, c), Sc(t, c), t.complete()
}
const jn = 15128509,
    Yc = 15326140,
    $n = 6116681,
    An = () => new yo;

function $2(o, t, c, e, n = !1) {
    const s = n ? 8 : 5,
        i = g(N(c), 0, E(c)),
        a = M(t, 0, .0036),
        r = .013 + .005 * e(),
        l = r + .013 * e(),
        f = W(i, r0, e() * .27).normalize(),
        x = W(a, i, r);
    o.rod("paper", L(e, [12617029, 13734734, 11696963, 11708039]), a, x, .0038, s, !0), o.rod("paper", 14406069, x, W(x, f, l - r + .001), .00377, s), o.rod("matte", M1, W(x, f, l - r + .001), W(x, f, l - r + .0033), .00356, s, !0), n && (o.rod("pulp", 9466429, W(a, i, r - .002), W(a, i, r - .001), .00389, s), o.rod("matte", $n, W(x, f, l - r + .0025), W(x, f, l - r + .006), .00346, s, !0), o.rod("paper", 11900261, W(a, i, -15e-5), a, .00311, s, !0))
}

function Sn(o, t, c) {
    const e = o.material("shard"),
        n = [
            [0, .041, .44],
            [.002, .048, .8],
            [.008, .052, .77],
            [.026, .061, .9],
            [.031, .063, 1.3],
            [.033, .062, 1.63],
            [.033, .055, 1.45],
            [.029, .053, .91],
            [.012, .045, .49],
            [.01, .04, .5]
        ],
        s = x1(9527598),
        i = 84;
    for (let a = 0; a < n.length; a++) {
        const [r, l, f] = n[a], x = e.count;
        for (let u = 0; u <= i; u++) {
            const b = u / i * O,
                d = (1 - S0((v0(N(b * 1.5)) - .116) * 11)) * .0093 * S0((r - .011) * 56),
                p = l - (a < 4 ? u % 2 * .0024 : 0);
            e.vertex(M(t, p * N(b), r - d, p * E(b)), u / i, .1 * a, s, f * (a < 4 ? .87 + .31 * (u % 2) : 1))
        }
        a && e.strip(x - i - 1, x, i)
    }
    o.rod("ceramic", 4338207, M(t, 0, .001), M(t, 0, .0101), .044, 18, !0);
    for (let a = 0; a < 29; a++) {
        const r = O * c(),
            l = .037 * c(),
            f = M(t, l * N(r), .011 + .002 * c(), l * E(r));
        o.material("matte").ball(f, .002 + c() * .004, .0013 + .002 * c(), .003, L(c, [$n, M1, 10392964, 4669495]), 5, 3)
    }
    for (const [a, r, l] of [
            [-.024, .021, 1.6],
            [.008, -.01, -2.36],
            [.031, -.018, -.61],
            [-.032, -.005, 2.9]
        ]) $2(o, M(t, a, .0117, r), l, c, !0)
}

function q4(o, t) {
    o.turn("ceramicFlake", 14930871, t, [
        [0, .03, .69],
        [.001, .036],
        [.008, .053],
        [.011, .062],
        [.014, .061],
        [.01, .054],
        [.004, .036],
        [.003, .022]
    ], 22), o.rod("ceramic", 14930871, M(t, 0, .001), M(t, 0, .0037), .024, 14, !0), o.turn("ceramicFlake", 14930871, t, [
        [.003, .019, .7],
        [.008, .022],
        [.011, .023],
        [.035, .029],
        [.055, .033],
        [.06, .033],
        [.061, .0318],
        [.06, .03],
        [.033, .025, .78],
        [.011, .017, .52]
    ], 22), o.turn("paint", 2975586, t, [
        [.048, .03189],
        [.051, .03247]
    ], 22), o.turn("paint", 9655348, t, [
        [.028, .02326],
        [.031, .02431]
    ], 22), o.rod("flask", 3350810, M(t, 0, .011), M(t, 0, .015), .01877, 18, !0);
    const e = [];
    for (let n = 0; n <= 12; n++) {
        const s = M0 * n / 12;
        e.push(M(t, -.026 - .004 * E(s) - .023 * N(s), .035 + .016 * E(s), 0))
    }
    o.material("ceramic").tube(e, .00359, 14930871, 7, {
        ellipse: 1.28
    }), o.rod("steel", h0, M(t, .043, .009, -.018), M(t, .092, .026, .067), .00203, 7, !0), o.material("steel").ball(M(t, .039, .008, -.024), .007, .002, .011, h0, 11, 5, K(.51, -.17))
}

function Xc(o, t, c) {
    const e = (i, a, r) => g(i, a, r).applyQuaternion(c).add(t),
        n = o.material("plastic"),
        s = 13943972;
    for (const i of [-.0084, -.0028, .0028, .0084]) n.tube([e(i, .0025, -.039), e(i, .0013, -.022), e(i, .0023, -.01)], [63e-5, .00145, .00148], s, 4);
    o.material("plastic").box(e(0, .0026, -.005), .019, .002, .01, s, 56e-5, c), n.tube([e(0, .0026, -.002), e(0, .004, .015), e(0, .0015, .063), e(0, .002, .074)], [.0017, .0014, .0014, .0017], s, 5, {
        axis: r0,
        ellipse: 3.36,
        caps: !0
    })
}

function Bc(o, t, c) {
    const e = [12218665, 12679989, 14063947, 10045477],
        n = s => s * (c() - .5);
    for (let s = 0; s < 16; s++) {
        const i = .009 + (s < 8 ? .043 : .014) * c(),
            a = O * c(),
            r = L(c, e),
            l = (s < 7 ? -.073 : .079) + n(.089),
            f = s < 7 ? .037 + n(.051) : n(.127);
        if (s > 10) o.material("matte").ball(M(t, l, .0018, f), .004, .00232, .003, r, 5, 3);
        else {
            const x = s % 2 === 0 ? .0032 : .0038,
                u = b => M(t, l + i * E(a) * b, x + .0029 * E(M0 * b), f + i * N(a) * b);
            o.material("pulp").tube([u(-.5), u(.02), u(.5)], [x, .005, x * .858], r, 5, {
                axis: r0,
                caps: !0
            })
        }
    }
}

function Dc(o, t) {
    const c = g(-.043, .4385, .018),
        e = K(-.126),
        n = 12555092;
    fo(o.material("pulp"), c, [
        [0, .311, .183, .017, .64],
        [.002, .313, .184, .017, .71],
        [.032, .352, .22, .031],
        [.034, .353, .222, .031],
        [.036, .351, .221, .031],
        [.036, .345, .216, .031],
        [.033, .345, .214, .03],
        [.002, .308, .181, .017]
    ], n, 3, e), o.material("pulp").box(M(c, 0, .0015), .306, .00245, .181, n, 0, e);
    const s = (i, a) => {
        const r = (i - .5) * .303,
            l = (.5 - a) * .185,
            f = R0(0, a - .659),
            x = .0019 * E(34 * i + 5 * a) * E(32 * a),
            u = .026 * Math.pow(v0(i - .5) * 2, 9) + .009 * Math.pow(v0(a - .5) * 2, 8),
            b = 1.47 * f * f * m2(-((i - .39) ** 2) * 31);
        return g(r, .00391 + R0(-.0012, x + u + b * .46), l + .061 * (1 - E(f * 5))).applyQuaternion(e).add(c)
    };
    o.material("print").patch(18, 13, s, (i, a) => J(14135939, .781 + .15 * N(i * 6 + 3 * a) + .079 * E(38 * a)), _o("liner")), Bc(o, M(c, 0, .0048), t), Xc(o, M(c, .048, .011, .021), K(-1.3, -.082)), Ko(o, "bonbon", g(-.21, .447, -.123), .068, .046, .013, K(.315, -M0 * .5), .921), R2(o, g(.173, .4387, .098), 9909024, !0), i1(o, "pass", g(.207, .4393, .022), .065, .059, K(.245, -M0 * .5), jn), Sn(o, g(.183, .4385, -.104), t)
}

function Lc(o) {
    const t = o.material("rails"),
        c = 13878693;
    for (const [e, n] of [
            [-.177, 1],
            [.177, -1]
        ]) {
        const s = n > 0 ? .214 : .193;
        o.pipe("rails", c, [g(-s, .016, e), g(-s, .418, -e), g(s, .418, -e), g(s, .016, e)], .0103, 9, .044, 5);
        for (const i of X0) xt(o, g(i * s, .418, -e), g(i * s, .007, e), .0131), o.rod("zinc", h0, g(i * s, .414, -e), g(i * s, .427, -e), .0154, 8);
        o.rod("oxide", 10324850, g(s, .068, e * .748), g(-s, .068, e * .748), .007, 8)
    }
    for (const e of X0) o.rod("oxide", $t, g(e * .181, .217, 0), g(e * .227, .217, 0), .007, 7, !0), m1(o, g(e * .225, .217, 0), g(e), .009), o.box("zinc", 10324853, .193 * e, .422, 0, .026, .018, .379, .003);
    fo(t, g(), [
        [.41, .532, .41, .023, .55],
        [.414, .535, .412, .023],
        [.436, .535, .412, .023],
        [.439, .532, .41, .023],
        [.44, .523, .401, .022],
        [.437, .522, .401, .022]
    ], 16314318, 4), o.box("ceramicFlake", Yc, 0, .429, 0, .522, .019, .401, .0029);
    for (const e of X0)
        for (const n of X0) m1(o, g(.243 * e, .4384, n * .179), r0, .0041)
}

function Vc(o, t) {
    const c = new H1(An(), o, "Le dernier service");
    return Lc(c), Dc(c, t), c.complete()
}

function Cc(o, t, c, e, n = !0) {
    const s = K(c),
        i = (l, f, x) => g(l, f, x).applyQuaternion(s).add(t),
        a = 3352869,
        r = o.material("plastic");
    r.box(i(0, .006, 0), .101, .012, .064, a, .0019, s), r.box(i(0, .007, .024), .08, .014, .017, 2170137, 9e-4, s), i1(o, "cassette", i(0, .01222, -.007), .09, .043, K(c, -M0 * .5), 14075561);
    for (const l of [-.023, .023]) {
        o.rod("plastic", M1, i(l, .0123, 0), i(l, .0128, 0), .0084, 14, !0), W2(r, i(l, .0131, 0), r0, .0069, 87e-5, 15656921, 14, 4);
        for (let f = 0; f < 6; f++) {
            const x = f / 6 * O;
            r.box(i(l + .00589 * E(x), .0131, .00589 * N(x)), .0025, .0012, .0016, jn, 0, K(c - x))
        }
        for (const f of [-.027, .027]) m1(o, i(l * 1.93, .0121, f), r0, .0016, !1)
    }
    if (r.box(i(0, .01274, .001), .019, .001, .005, 3352098, 0, s), o.material("flask").box(i(-.002, .01328, 6e-4), .007, 39e-5, .0042, 8740934, 0, s), n) {
        const l = [
                [.031, .02],
                [.052, .049],
                [.104, .052],
                [.133, .029],
                [.121, .003],
                [.094, .019],
                [.108, .06],
                [.153, .087],
                [.192, .077],
                [.163, .044],
                [.1, .07],
                [.061, .048],
                [.018, .047],
                [-.018, .052],
                [-.033, .023]
            ],
            f = new k2(l.map(([b, d]) => i(b, .0023 + e() * .001, d)));
        o.material("film").patch(89, 1, (b, d) => {
            const p = f.getPoint(b),
                m = f.getTangent(b),
                h = b * 48,
                k = .002 * E(h);
            return M(p, .0019 * (2 * d - 1) * N(h) * m.z, 56e-5 * N(17 * b) + (2 * d - 1) * k, -.0019 * (2 * d - 1) * N(h) * m.x)
        }, 5320744)
    }
}

function Qc(o, t) {
    const n = (l, f, x) => M(t, l, f, x),
        s = (l, f, x, u, b, d, p, m, h) => o.material(l).box(n(x, u, b), d, p, m, f, h);
    for (const l of [-.137, .137])
        for (const f of [-.035, .035]) s("rubber", M1, l, .0043, f, .034, .0086, .018, .0014);
    s("plastic", 2631464, 0, .097, 0, .349, .177, .104, .0051), s("rails", 10654852, 0, .101, .052, .341, .162, .009, .0023), s("rubber", M1, 0, .101, .056, .335, .158, .005, .0024);
    const i = n(-.083, .101, .0586);
    o.turn("matte", 3419686, i, [
        [0, .072],
        [.002, .069],
        [.001, .059],
        [.001, .031],
        [.003, .018]
    ], 32, o1), o.rod("matte", M1, M(i, 0, 0, 1e-4), M(i, 0, 0, .0029), .022, 17, !0), W2(o.material("zinc"), M(i, 0, 0, .004), o1, .069, .0016, h0, 36, 5);
    for (let l = -16; l <= 16; l++) {
        const f = .00397 * l,
            x = 2 * Ic(.0677 * .0677 - f * f);
        s("plastic", 3749940, -.083, .101 + f, .063, x, .00187, .0041)
    }
    for (const l of [-.112, -.083, -.054]) s("plastic", 3354151, l, .101, .062, .0022, .133, .003);
    s("plastic", 4208172, .083, .074, .06, .134, .093, .009, .003), s("zinc", 9668470, .083, .075, .064, .125, .082, .005, .002), s("plastic", 2631464, .083, .075, .067, .12, .078, .003), i1(o, "cassette", n(.083, .075, .0687), .097, .058, K(), 5390898);
    for (const l of [.06, .106]) o.rod("plastic", M1, n(l, .075, .069), n(l, .075, .0697), .009, 11, !0), W2(o.material("plastic"), n(l, .075, .07), o1, .0068, .0011, 8547152, 12, 4);
    s("flask", 2563866, .083, .074, .071, .104, .021, .002), s("rails", 6444870, .084, .149, .061, .149, .049, .004), i1(o, "radio", n(.084, .149, .0632), .144, .044), s("paint", 11875616, .096, .149, .064, 73e-5, .035, 6e-4);
    for (const l of [-.135, -.083]) o.rod("steel", 9668470, n(l, .186, .018), n(l, .196, .018), .013, 22, !0), s("paint", te, l, .1965, .026, .0011, .001, .007);
    for (let l = 0; l < 6; l++) s("plastic", l === 0 ? 11219494 : 9668470, .021 + .022 * l, .189, .026, .021, l === 4 ? .009 : .016, .026, .001);
    for (const l of X0) {
        for (let f = 0; f < 8; f++) s("rubber", M1, .1748 * l, .043 + .013 * f, -.003, .002, .003, .054);
        o.rod("plastic", 3683372, n(.171 * l, .146, -.022), n(.191 * l, .146, -.022), .013, 13, !0), m1(o, n(.191 * l, .146, -.022), g(l), .0042), s("plastic", 3420210, .182 * l, .197, -.021, .014, .111, .018, .0016)
    }
    s("plastic", 2631464, 0, .247, -.021, .375, .017, .024, .004);
    for (let l = 0; l < 12; l++) s("rubber", 2564641, (l - 5.5) * .011, .2386, -.021, .0031, .0036, .019);
    const a = n(.155, .178, -.039),
        r = g(.345, .901, -.242).normalize();
    o.material("metal").ball(a, .011, .014, .012, h0, 12, 5);
    for (let l = 0; l < 3; l++) {
        const f = W(a, r, .087 * l);
        o.rod("steel", 9668470, f, W(f, r, .088), .0039 - l * 87e-5, 8), o.rod("metal", h0, W(f, r, .08), W(f, r, .087), .00427 - l * 8e-4, 8)
    }
    o.material("plastic").ball(W(a, r, .265), .0053, .0075, .0053, 3748659, 8, 4)
}
const Ic = o => Math.sqrt(R0(0, o));

function _c(o, t, c, e) {
    if (e === "radio") {
        Qc(o, M(c, -.016, 0, -.071)), Cc(o, M(c, -.112, 0, .073), -.31, t), Bt(o, M(c, .221, 0, .027), t, !0, "pils"), R2(o, M(c, .181, 0, -.157), 15385714, !0);
        return
    }
    e === "café" ? (q4(o, M(c, .113, 0, -.068)), Sn(o, M(c, -.15, 0, -.084), t), i1(o, "postcard", M(c, -.037, 73e-5, .122), .157, .092, K(-.397, -M0 * .5), 14075036), i1(o, "pass", M(c, .058, .00114, .083), .067, .063, K(.198, -M0 * .5), 13220241), o.rod("plastic", 2311269, M(c, .123, .003, -.012), M(c, .158, .003, .126), .003, 7, !0), o.rod("metal", 12232314, M(c, .158, .003, .126), M(c, .16, .003, .136), .0021, 7, !0)) : e === "apéro" ? (Bt(o, M(c, .078, 0, -.046), t, !0, "pils"), Bt(o, M(c, -.109, 0, -.102), t, !1, "menthe"), Ko(o, "chips", M(c, .021, .018, .119), .141, .089, .031, K(-.203, -M0 * .5), .937), R2(o, M(c, .183, 0, .084), 12010008, !1), R2(o, M(c, .194, 0, .012), 10513972, !1)) : e === "soir" && (q4(o, M(c, -.037, 0, .144)), i1(o, "news", M(c, .001, 89e-5, -.067), .184, .251, K(.873, -M0 * .5), 13154204), $2(o, M(c, .172, 0, -.058), 2.72, t), $2(o, M(c, .145, 0, -.116), -1.39, t))
}

function Gc(o, t, c = "café") {
    const e = new H1(An(), o, "Le zinc · " + c),
        n = L(t, [12960430, 15128502, 12627342]),
        s = .73,
        i = .326,
        a = .033,
        r = g(),
        l = [
            [0, .219, .31],
            [.006, .222, .45],
            [.011, .218],
            [.014, .197],
            [.019, .19],
            [.024, .143],
            [.031, .098],
            [.049, .061],
            [.066, .051],
            [.072, .048],
            [.072, .036],
            [.082, .035],
            [.083, a],
            [s - .093, a],
            [s - .092, .037],
            [s - .061, .039],
            [s - .047, .049],
            [s - .032, .109],
            [s - .028, .109]
        ];
    e.turn("zinc", 9798510, r, l, c === "radio" ? 29 : 23), e.turn("oxide", 867e4, r, [
        [.079, .035],
        [.083, .0349]
    ], 23);
    const f = M(r, 0, s);
    e.rod("plank", 9860441, M(f, 0, -.031), M(f, 0, -.0046), i - .006, 39, !0), e.rod("ceramicFlake", n, M(f, 0, -.005), f, i - .0034, 39, !0), e.turn("zinc", h0, f, [
        [-.032, i - .015],
        [-.032, i - .002],
        [-.029, i],
        [-.022, i],
        [-.021, i - .001],
        [-.017, i],
        [-.006, i],
        [-.005, i - .001],
        [-.001, i],
        [.002, i - .001],
        [.002, i - .006],
        [0, i - .008]
    ], 39);
    for (let x = 0; x < 13; x++) {
        const u = p1(O * x / 13),
            b = W(M(f, 0, -.013), u, i - 3e-4);
        m1(e, b, u, .0025, !1)
    }
    return _c(e, t, f, c), e.complete()
}
const Fc = [
    [-6.2, -5.7, 13.55, 13.85],
    [-3.8, -3.5, 13.35, 13.65],
    [-7.6, -7.2, 15.25, 15.55],
    [1.2, 1.8, 14.05, 14.45],
    [8.6, 9, 15.65, 16.05],
    [-5.8, -5.4, -14.25, -14.05],
    [4.4, 5.1, -13.95, -13.45],
    [-7.8, -7.2, 8.35, 8.85],
    [-8.3, -7.9, 3.55, 3.85],
    [-7.9, -7.4, -6.15, -5.75],
    [-9.4, -8.7, -9.95, -9.55],
    [7.4, 7.8, -9.85, -9.55],
    [8.8, 9.3, -3.85, -3.35],
    [7.2, 7.7, 11.05, 11.35]
];

function d3(o, t, c, e = c) {
    const n = v0(o),
        s = v0(t);
    if (n + c > 10.523 || s + e > 16.26 || n - c < 6.733 && s - e < 12.985 || o - c < -6.62 && o + c > -7 && v0(t + 7.65) < .46 + e || o + c > 6.62 && o - c < 7 && (v0(t + 7.85) < .46 + e || v0(t - 6.45) < .46 + e) || t + e > 12.8 && t - e < 13.331 && (o + c > 3.183 && o - c < 5.941 || v0(o + 4.96) < .435 + c || v0(o + 2.5) < .435 + c) || t - e < -12.8 && t + e > -13.337 && n < 5.416 + c && v0(o - 2.5 * Math.round(o / 2.5)) < .43 + c || t - e < -13.595 && t + e > -15.75 && (o + c > 1.615 && o - c < 4.021 || o + c > -4 && o - c < -2.35)) return !1;
    for (const [i, a, r, l] of Fc)
        if (o + c > i && o - c < a && t + e > r && t - e < l) return !1;
    return !0
}
const Zc = [6916481, 12161383, 14336153, 12627342, 5468530, 10711892],
    Nc = [9336163, 5654328, 12757640, 7630431, 4667181, 5327684, 5455155, 9594951],
    Ec = [7362098, 7618608, 6639908, 10049323, 6898481, 7753776, 4474152, 4144421, 5456674, 4535590],
    P2 = (o, t) => t * (o() - .5),
    Rc = (o, t) => t + P2(o, O);

function Wc(o, t, c, e, n, s, i) {
    const a = s === "glass",
        r = s === "tile",
        l = s === "red",
        x = !(s === "plaster"),
        u = e < .026,
        b = a ? .00263 : r ? Uo(e * .29, .0116) : l ? .0014 : e * (.237 + .358 * n()),
        d = a ? n() < .61 ? 3 : 4 : u ? 3 + Math.floor(n() * 2) : 4 + Math.floor(n() * 3),
        p = Rc(n, i),
        m = a ? .136 + .351 * n() : .316 + .564 * n(),
        h = E(p),
        k = N(p),
        y = o.material(a ? "shard" : l ? "oxide" : r ? "plaster" : "scree"),
        v = x ? o.material(a ? "shard" : l ? "flake" : "ceramicFlake") : y,
        z = a ? L(n, [9939617, 5663079, 5400930, 9149321, 7640723]) : l ? 13937299 : L(n, r ? Zc : Nc),
        j = .632 + .479 * n(),
        $ = J(z, j),
        S = a ? 10267038 : l ? 7879717 : r ? 9859929 : z,
        T = [],
        Y = [];
    for (let B = 0; B < d; B++) {
        const V = (B + P2(n, .446)) / d * O,
            D = e * (.653 + .344 * n()),
            _ = D * E(V),
            R = D * m * N(V),
            Q = g(t + h * _ - k * R, 9e-5, c - h * R - k * _),
            o0 = x ? .965 + .037 * n() : .578 + .383 * n(),
            U = b * (.924 + P2(n, x ? .198 : .869));
        Y.push(g(t + o0 * (Q.x - t), R0(58e-5, U), c + o0 * (Q.z - c))), T.push(Q)
    }
    const A = n() * .51,
        P = n() * .62,
        X = v.count;
    for (let B = 0; B < d; B++) {
        const V = Y[B];
        v.vertex(V, A + V.x - t, P + V.z - c, $, x ? 1 : .688 + .47 * n())
    }
    for (let B = 2; B < d; B++) v.triangles.push(X, X + B - 1, X + B);
    for (let B = 0; B < d; B++) {
        const V = (B + 1) % d,
            D = Y[B],
            _ = Y[V],
            R = [A, P, A + D.distanceTo(_), P + b],
            Q = j * (a ? .91 : .684 + .217 * n());
        if (r && !u) {
            const o0 = m0(T[B], D, .814),
                U = m0(T[V], _, .814);
            y.quad(T[B], T[V], U, o0, S, R, Q), v.quad(o0, U, _, D, z, R, Q * 1.306)
        } else y.quad(T[B], T[V], _, D, S, R, Q)
    }
}

function Hc(o, t, c, e, n) {
    const s = o.material("twig"),
        i = e * (.168 + .27 * n()),
        a = O * n(),
        r = N(a),
        l = E(a),
        f = O * n(),
        x = P2(n, .41),
        u = .037 + .245 * n(),
        b = .019 + .14 * n(),
        d = x1(L(n, Ec)),
        p = e > .068 ? 8 : e > .047 ? 5 : 3,
        m = (v, z) => {
            const j = N(M0 * z),
                $ = v0(v),
                S = z - .5,
                Y = i * (.035 + Math.pow(v0(j), .72) * (.851 + .181 * E(z * 46 + v * 5))) * v + i * x * j,
                A = e * ($ * j * u * (.612 + .346 * E(f + v + z * 7)) + b * (.37 + .349 * E(f + z * 7.9)));
            return g(t + l * Y + r * e * S, 63e-5 + R0(-48e-5, A), c - r * Y + l * e * S)
        };
    let h = 1e3;
    const k = [];
    for (let v = 0; v <= p; v++)
        for (let z = 0; z < 3; z++) {
            const j = m(z - 1, v / p);
            h = Uo(h, j.y), k.push(j)
        }
    const y = s.count;
    for (let v = 0; v <= p; v++) {
        for (let j = 0; j < 3; j++) {
            const $ = k[v * 3 + j];
            $.y += 57e-5 - h, s.vertex($, j / 2, v / p, d, (j === 1 ? .71 : .95) * (.71 + .43 * n()))
        }
        const z = y + v * 3;
        v && s.strip(z - 3, z, 2, !0)
    }
    if (e > .067) {
        const v = k[1],
            z = k[4],
            j = M(v, -r * .014, 8e-4, -l * .014);
        j.y = 74e-5, o.rod("wood", 6309163, j, z, 87e-5, 4)
    }
}

function Oc(o, t, c, e, n) {
    const s = n() * O,
        i = N(s),
        a = E(s),
        r = N((n() + n()) * O),
        l = R0(.00115, e * (.0047 + .0126 * n())),
        f = R0(l, e * (.019 + .089 * n())),
        x = g(t - e * i * .5, l * .904, c - e * a * .5),
        u = g(t + e * i * .501, 79e-5, c + e * a * .47),
        b = [x, g(t + e * .076 * r, f, c + e * .074 * a), u];
    o.material("wood").tube(b, [l, l * .91, 87e-5], L(n, [5715474, 4467996, 7685153]), 5), n() < .324 && o.rod("wood", 7361332, b[1], g(t + e * .34 * a, .00135, c - e * .37 * i), .0014, 4)
}

function j4(o, t, c, e, n, s, i, a, r, l) {
    const f = t === "scum" ? .77 : .92;
    for (let x = 0; x < 5; x++) {
        const u = r() < .5,
            b = a + P2(r, .815) + (u ? 1 : -1) * Math.atan2(i, s),
            d = N(b),
            p = E(b),
            m = .5 * (v0(p * s) + v0(d * i)),
            h = .5 * (v0(d * s) + v0(p * i)),
            k = 71e-5 + c * 413e-6;
        if (d3(e, n, m, h) && !l.some(y => y.id === c && v0(y.x - e) < y.u + m && v0(y.z - n) < y.t + h)) {
            const y = (j, $) => g(e + j * s * p - $ * i * d, k, n - j * s * d - $ * i * p),
                v = J(t === "leaves" ? 15785149 : 16116694, f * (.787 + .352 * r())),
                z = r() < .5 ? [0, 0, 1, 1] : [1, 1, 0, 0];
            u && ([z[0], z[2]] = [z[2], z[0]]), o.material(t).quad(y(-.5, -.5), y(.5, -.5), y(.5, .5), y(-.5, .5), v, z), l.push({
                x: e,
                z: n,
                u: m,
                t: h,
                id: c
            });
            return
        }
        s *= .793, i *= .793, x === 2 && (c = (c + 2) % 5)
    }
}

function Uc(o, t, c, e, n, s, i, a, r, l) {
    const f = E(e),
        x = N(e),
        u = a === 1,
        b = a === 2,
        d = a === 3,
        p = u ? "leaves" : b ? "grit" : d ? "spalls" : "scum";
    j4(o, p, 0, t, c, n * 1.07, s * 1.11, e, r, l);
    for (let m = 0; m < (i > 100 ? 4 : 2); m++) {
        const h = P2(r, n),
            k = P2(r, s),
            y = m === 0 ? "grit" : m === 1 ? p : L(r, ["grit", "leaves", "scum"]),
            v = .489 + .391 * r();
        j4(o, y, m + 1, t + h * f + k * x, c - h * x + k * f, v * n, v * s, e, r, l)
    }
    for (let m = 0; m < i; m++) {
        const h = r(),
            k = h > .82,
            y = r(),
            v = P2(r, 1),
            z = n * ((y - .5) * (k ? 1.26 : 1.88) + .06 * E(24 * v)),
            j = s * (v * (.307 + .92 * r()) + .137 * N(6.6 * y) + .089 * N(16.81 * y)),
            $ = t + f * z + x * j,
            S = c - x * z + f * j;
        if (!d3($, S, .013)) continue;
        const T = r(),
            Y = T < (u ? .704 : b ? .038 : d ? .128 : .231),
            A = T > (u ? .907 : .977),
            X = !Y && !A && b && T < .794 ? "glass" : b && T > .878 ? "red" : T > (d ? .54 : .861) ? "tile" : "plaster",
            B = Y ? .024 + .061 * r() ** 1.43 : A ? .048 + .183 * r() ** 1.88 : .004 + (k ? d ? .072 : .049 : .021) * r() ** 1.441;
        if (!d3($, S, Y || A ? .681 * B : B)) continue;
        const V = $ + 5.211,
            D = S - 13.714;
        v0(.946 * V + .325 * D) < .114 + B * .7 && v0(-.325 * V + .946 * D) < .156 + B * .7 || (Y ? Hc(o, $, S, B, r) : A ? Oc(o, $, S, B, r) : Wc(o, $, S, B, r, X, e))
    }
}
const q0 = M0 / 2,
    Kc = {
        "Frites froides": [
            [-6.219, 13.651, -.178, 1.52, .802, 202, 0],
            [-5.527, 13.526, -.781, .633, .374, 74, 1],
            [-6.227, 14.211, .531, 1.33, .68, 142, 1],
            [-6.901, 13.428, -.9, .813, .6, 64, 3],
            [-6.716, 14.741, .15, .873, .388, 62, 0],
            [-5.287, 13.914, .69, .718, .482, 43, 0],
            [-6.087, 15.954, .121, 1.434, .438, 77, 1],
            [-4.266, 16.135, -.054, 1.218, .391, 39, 3],
            [-7.682, 15.185, .662, .869, .504, 32, 1]
        ],
        "Éclats de vitrine": [
            [-9.634, 10.816, q0, .922, .45, 126, 2],
            [-9.312, 10.713, .43, 1.041, .658, 157, 2],
            [-9.596, 11.229, -.72, .696, .489, 62, 3],
            [-9.121, 10.063, .697, .838, .381, 42, 0],
            [-9.909, 10.005, q0, .835, .408, 73, 1],
            [-10.263, 9.015, q0, 1.113, .49, 121, 3],
            [-9.773, 8.225, .074, 1.078, .57, 107, 0],
            [-10.179, 7.292, q0, .805, .477, 57, 1],
            [-10.319, 12.148, q0, 1.641, .381, 151, 1],
            [-10.125, 13.162, q0, .84, .603, 54, 0],
            [-10.174, 15.13, q0, 1.773, .486, 120, 3],
            [-9.278, 15.971, .109, .771, .312, 44, 1],
            [-7.873, 8.51, .326, .814, .54, 31, 3],
            [-7.442, 11.172, q0, .948, .39, 25, 0]
        ],
        Comptoir: [
            [-10.179, 4.104, -1.01, .71, .393, 49, 1],
            [-9.911, 2.894, q0, 1.071, .448, 53, 0],
            [-9.499, 1.614, -.248, 1.04, .76, 134, 0],
            [-10.13, .442, q0, 1.361, .559, 72, 1],
            [-10.211, -.789, q0, 1.17, .37, 61, 3],
            [-9.714, -.361, .621, .912, .5, 52, 0],
            [-8.41, 3.728, .14, .851, .434, 36, 3],
            [-7.128, 5.24, q0, 1.212, .412, 29, 1],
            [-7.304, -.985, .321, .751, .41, 28, 1],
            [-9.04, -3.951, .284, .45, .43, 19, 0]
        ],
        Foire: [
            [-10.209, -4.485, -.765, .911, .556, 86, 3],
            [-10.047, -5.623, q0, 1.23, .61, 109, 0],
            [-9.183, -6.972, .27, 1.034, .749, 111, 1],
            [-10.177, -7.299, q0, 1.348, .442, 78, 3],
            [-7.882, -5.742, q0, .919, .535, 41, 3],
            [-9.241, -9.538, .819, .837, .523, 34, 0],
            [-9.704, -11.754, -.64, 1.088, .71, 87, 0],
            [-10.074, -12.843, q0, 1.437, .512, 117, 1],
            [-7.256, -13.471, -.702, .875, .45, 62, 1]
        ],
        Lierre: [
            [-9.854, -14.34, q0, 2.372, .84, 134, 1],
            [-8.964, -15.937, .048, 1.924, .531, 138, 3],
            [-8.26, -15.612, -.18, 1.69, .815, 209, 1],
            [-7.036, -15.523, -.536, 1.097, .469, 78, 1],
            [-6.093, -15.906, .147, 1.577, .42, 89, 0],
            [-5.422, -14.352, -.15, .88, .48, 36, 3],
            [-4.612, -13.544, -.548, .912, .518, 47, 1],
            [-2.038, -13.564, .615, .732, .386, 35, 3],
            [-1.483, -15.944, .282, 1.57, .412, 76, 1],
            [.464, -15.974, -.173, 1.388, .34, 55, 0],
            [1.046, -13.621, -.317, .817, .53, 56, 1],
            [4.562, -14.026, .117, .975, .581, 69, 3],
            [5.176, -15.815, .171, 1.373, .574, 94, 0],
            [6.457, -15.939, .023, 1.17, .364, 89, 1],
            [7.771, -15.82, -.247, 1.709, .734, 213, 1],
            [8.729, -15.746, .325, 1.529, .816, 99, 3],
            [9.937, -15.469, q0, 1.516, .615, 129, 1]
        ],
        Vestiaire: [
            [9.739, -13.754, .49, 1.03, .541, 92, 0],
            [10.106, -13.131, q0, 1.49, .572, 74, 3],
            [9.938, -11.762, q0, 1.828, .543, 82, 1],
            [9.313, -11.28, .431, 1.311, .757, 112, 0],
            [9.954, -9.753, q0, 1.248, .421, 63, 0],
            [7.54, -9.369, -.65, .973, .471, 119, 1],
            [7.218, -8.818, -.484, .794, .44, 94, 0],
            [10.222, -7.863, q0, 1.821, .43, 87, 3],
            [9.844, -6.875, -.568, .775, .584, 63, 0],
            [9.933, -5.171, q0, 1.732, .493, 122, 1],
            [9.238, -4.231, -.64, .784, .814, 89, 3],
            [9.531, -3.582, .614, .71, .453, 32, 1],
            [10.115, -1.712, q0, 1.411, .473, 78, 3],
            [9.927, -.326, q0, 1.81, .59, 124, 0],
            [9.303, .234, -.07, 1.136, .714, 84, 1],
            [8.044, -1.997, .39, .713, .474, 31, 1]
        ],
        "Bain de pieds": [
            [10.031, 1.613, q0, 1.526, .481, 122, 1],
            [9.446, 2.623, 1.21, .922, .628, 87, 0],
            [10.112, 3.526, q0, 1.59, .421, 77, 3],
            [9.721, 4.492, q0, 1.011, .699, 49, 0],
            [9.746, 5.717, -.165, 1.287, .863, 166, 1],
            [10.156, 6.678, q0, 1.627, .489, 82, 3],
            [10.037, 8.455, q0, 1.45, .533, 84, 1],
            [9.581, 9.272, -.978, .911, .647, 77, 0],
            [9.925, 10.747, q0, 1.72, .616, 119, 0],
            [7.861, 11.333, -.133, .714, .578, 35, 3],
            [9.984, 12.557, q0, 2.7, .753, 155, 1],
            [9.829, 13.87, .682, 1.437, .822, 133, 3],
            [8.942, 15.637, .342, 1.49, .792, 212, 1],
            [7.452, 15.837, -.106, 1.286, .543, 68, 0],
            [5.623, 15.962, .083, 2.03, .431, 103, 3],
            [2.938, 15.855, .086, 1.653, .591, 94, 1],
            [1.027, 14.391, -.483, .737, .514, 34, 3],
            [.112, 15.865, -.17, 1.483, .753, 153, 0],
            [-1.726, 16.029, .11, 1.383, .417, 103, 3],
            [-3.717, 13.583, -.577, .754, .352, 39, 3]
        ]
    };

function Jc(o, t) {
    const c = t.rng(108187),
        e = [];
    for (const [n, s] of Object.entries(Kc)) {
        const i = new H1(o, t, n + " · balayures");
        for (const r of s) Uc(i, ...r, c, e);
        const a = i.complete();
        for (const r of a.children) r.material.alphaTest > 0 && (r.userData.noShadow = !0)
    }
}

function wc(o) {
    if (o in ne) return ["lost", zo(o)];
    if (typeof o == "number") {
        const t = o % 3 / 3,
            c = o >= 3 ? 0 : .5;
        return ["ragged", [t + .004, c + .006, t + .329, c + .494]]
    }
    return ["print", _o(o)]
}
const Kt = o => m2(-o * o);

function io(o, t, c, e, n, s, i, a, r = 1, l = 59e-5) {
    const [f, x] = wc(s), u = L(t, [15126448, 15061690, 12297868, 13412226]), b = t() * O, d = .72 + .13 * t(), p = .48 + t() * .33, m = .024 + .046 * t(), h = .434 + .123 * t(), k = .48 + .126 * t(), y = E(n), v = N(n), z = s === "news" ? 21 : i > .15 ? 11 : 6, j = s === "news" ? 24 : a > .22 ? 14 : 7, $ = (Y, A, P) => {
        const X = 1 - S0(Uo(A, 1 - A, Y, 1 - Y) * 9),
            B = X * (.013 * E(b + Y * 31 + A * 21) + .006 * N(Y * 57 - A * 43) + .004 * N(73 * Y + 49 * A)),
            V = Y - .5 + B,
            D = A - .5 - .46 * B,
            _ = Kt((A - h - .073 * (Y - .5)) / .108) * (.042 + .018 * N(Y * 17 + b)),
            R = Kt((Y - k - .044 * A) / .057) * (.013 + .006 * E(A * 11 + b)),
            Q = S0((Y - d + .68 * A - .658) / (1 - d)),
            o0 = S0((A - .674 - Y * p) / .29),
            U = .169 * Q * Q + .118 * o0 * o0 - .027 * Kt((Q - .31) * 6),
            a0 = .007 * E(19 * Y + b + 17 * A) * N(21 * A + 43 * Y) + .009 * E(16 * Y - A * 13 + 2 * b),
            k0 = X * (.014 + .021 * E(Y * 21 + A * 37 + b)),
            p0 = .6 + .4 * N(11 * Y + 7 * A + b),
            l0 = R0(0, r * (_ + R + U + a0 + k0 - m * p0 * .29)),
            A0 = i * (V - .114 * Q * Q + .01 * E(7 * A + b) + .006 * P),
            G0 = a * (-D + .068 * Q * Q + .035 * o0 * o0 + .007 * P);
        return g(c + y * A0 + v * G0, l + .0027 * P + i * l0 * (.813 + .187 * P), e - v * A0 + y * G0)
    }, S = s === "news", T = S ? 1 : 0;
    if (o.material(f).patch(z, j, (Y, A) => $(Y, A, T), (Y, A) => {
            const P = S0(.65 * E(7 * Y + 4 * A + b) + N(6 * A + b) * .441 + .321 * E(11 * Y - 8 * A));
            return J(u, .953 - .435 * P - .128 * (.5 + .5 * N(Y * 17 + 2.7 * A)))
        }, x), S) {
        const Y = o.material("pulp");
        Y.patch(z, j, (A, P) => $(A, P, 0), 10784118);
        for (const A of [0, 1]) {
            const P = (X, B) => Y.patch(B, 2, (V, D) => X(V, D), (V, D) => J(13680038, .59 + .37 * D));
            P((X, B) => $(A, X, B), j), P((X, B) => $(X, A, B), z)
        }
    }
}

function Pn(o, t, c, e, n, s, i = !1) {
    const a = (s === "bonbon" ? .086 : s === "chips" ? .155 : .13) * (.86 + .237 * t()),
        r = o.material("film"),
        l = o.material("print"),
        f = [
            [r, r.pos.length],
            [l, l.pos.length]
        ];
    Ko(o, s, g(c, 0, e), a, a * (.597 + .205 * t()), a * (i ? .094 : .21), K(n, -M0 * .5), .767 + .225 * t());
    let x = 1;
    for (const [u, b] of f)
        for (let d = b + 1; d < u.pos.length; d += 3) x = Uo(x, u.pos[d]);
    for (const [u, b] of f)
        for (let d = b + 1; d < u.pos.length; d += 3) u.pos[d] = 29e-5 + Math.pow(u.pos[d] - x, 1.127) * 1.47
}

function Tn(o, t, c, e) {
    const n = E(e),
        s = N(e),
        i = a => g(t - n * a, .0015, c + s * a);
    W2(o.material("steel"), i(-.0056), r0, .0064, .00116, h0, 9, 3), o.material("metal").box(i(.004), .012, .0017, .008, 10261379, 0, K(e)), o.rod("metal", 6311488, i(.006), M(i(.006), 0, .0013), .0024, 6, !0)
}

function Jt(o, t, c, e, n) {
    const s = N(n),
        i = E(n),
        a = (x, u, b) => g(c + i * x + s * u, b, e - s * x + i * u),
        r = .121 + t() * .087,
        l = [a(0, .01, .002), a(r * .12, -.008, .003), a(r * .38, .013, .002), a(r * .71, .018, .004), a(r, -.006, .002)],
        f = new k2(l).getPoints(14);
    o.material("rubber").tube(f, .00198, 11772810, 4), o.rod("iron", 7168849, l[0], a(-.02, .022, .0031), .00256, 5, !0)
}

function o7(o, t) {
    io(o, t, -5.211, 13.714, -.331, "news", .223, .313, 1.092), io(o, t, -5.637, 13.906, .468, "pass", .073, .068, .883), io(o, t, -5.797, 14.078, -.584, "recu", .067, .109, .779), io(o, t, -6.221, 13.13, .536, 1, .149, .143), Pn(o, t, -6.458, 13.729, -.529, "biscuit", !0), io(o, t, -6.458, 14.429, -1.13, 4, .122, .165, .818), $2(o, g(-5.614, 0, 13.739), -.737, t, !0), $2(o, g(-5.852, 0, 14.306), 2.486, t, !0), $2(o, g(-5.358, 0, 13.319), -1.742, t, !0), $2(o, g(-5.814, 0, 14.162), 1.147, t, !0), R2(o, g(-5.593, 0, 13.594), 9973279, !0), R2(o, g(-5.741, 0, 14.241), 13546881, !0), Tn(o, -5.409, 13.435, .73)
}

function t7(o, t) {
    const c = t.rng(1782),
        e = new H1(o, t, "Après minuit · buvette");
    o7(e, c);
    for (const n of [
            [-9.273, 10.816, .334, "bonbon"],
            [-9.486, 10.332, -1.52, "chips", !0],
            [-9.209, 11.433, .62, "choco"],
            [-9.551, 9.041, -.714, "biscuit"],
            [-9.738, 8.107, 1.528, "chips", !0],
            [-9.548, 2.38, 1.105, "bonbon"],
            [-9.817, .051, 1.245, "bonbon", !0],
            [-9.485, -5.822, .932, "chips"],
            [-9.35, -7.734, 1.117, "choco"],
            [-9.516, -11.376, -.485, "biscuit", !0],
            [-9.296, -15.683, .543, "bonbon"],
            [-5.825, -15.292, 2.091, "chips", !0],
            [8.641, -15.73, -.112, "choco"],
            [9.044, -11.522, -.941, "chips"],
            [9.539, -6.092, .77, "bonbon"],
            [9.298, .122, 2.938, "biscuit", !0],
            [9.735, 7.994, 1.611, "chips"],
            [9.371, 12.524, .462, "bonbon"],
            [-.857, 15.542, 1.14, "choco"]
        ]) Pn(e, c, ...n);
    for (const n of [
            [-6.592, 15.998, 1.456, 5, .181, .239],
            [-10.136, 15.707, .821, 1, .133, .195],
            [-9.356, 15.76, -.88, "fete", .159, .216],
            [-9.212, 9.382, .469, "recu", .079, .106],
            [-10.247, 13.284, .312, 3, .229, .264],
            [-9.31, 10.203, .239, "pass", .076, .071],
            [-9.002, 10.944, 1.492, 4, .137, .191],
            [-9.934, 8.608, -.754, 5, .143, .213],
            [-9.654, 7.164, -.135, 1, .143, .146],
            [-9.398, 3.396, -1.814, "postcard", .142, .092],
            [-9.507, 1.047, .357, "pass", .075, .069],
            [-9.641, -1.21, .823, 0, .187, .241],
            [-9.61, -4.711, 1.089, "liner", .248, .186],
            [-9.951, -6.824, -.822, 4, .106, .183],
            [-9.34, -5.193, .617, "fete", .137, .186],
            [-9.553, -8.163, .118, "recu", .068, .094],
            [-9.798, -10.97, -.364, "pass", .064, .062],
            [-9.643, -14.041, .953, 5, .188, .243],
            [-8.524, -14.745, .869, 3, .172, .13],
            [-4.897, -15.477, .353, 4, .189, .246],
            [.818, -15.991, -.164, "pass", .064, .063],
            [7.589, -15.759, .835, 4, .149, .176],
            [9.261, -10.714, .851, 2, .141, .201],
            [7.783, -8.493, -.637, "pass", .068, .064],
            [8.796, -11.646, -.781, "recu", .071, .102],
            [9.132, 5.371, .39, "fete", .143, .204],
            [8.504, -5.696, 1.829, 4, .17, .146],
            [9.798, -2.262, -.292, 5, .185, .239],
            [9.171, -.902, .358, "pass", .062, .056],
            [9.52, 1.657, -2.379, 4, .133, .173],
            [9.431, 4.683, 1.021, 1, .139, .198],
            [9.531, 7.804, -.288, 2, .191, .209],
            [9.497, 9.568, -.827, 4, .182, .237],
            [9.256, 12.91, .713, "liner", .217, .151],
            [9.279, 15.862, 1.413, 1, .158, .18],
            [6.683, 15.934, .74, 4, .093, .173],
            [.183, 15.445, .347, "pass", .068, .065],
            [-1.461, 15.813, 1.207, 3, .189, .245]
        ]) io(e, c, ...n);
    for (const [n, s, i] of [
            [-9.413, 9.031, 5],
            [-9.281, 11.161, 7],
            [-9.623, 7.842, 6],
            [-9.749, 1.191, 9],
            [-9.414, 2.162, 5],
            [-9.734, -6.563, 7],
            [-9.679, -12.143, 4],
            [-8.719, -14.687, 5],
            [-6.601, -15.32, 3],
            [9.031, -11.363, 8],
            [9.519, -10.126, 6],
            [9.305, -5.436, 4],
            [9.453, .315, 11],
            [9.442, 5.662, 6],
            [9.432, 9.915, 4],
            [9.331, 13.136, 3],
            [-.568, 15.433, 5]
        ])
        for (let a = 0; a < i; a++) {
            const r = n + .46 * (c() - .5),
                l = s + .664 * (c() - .5),
                f = c();
            f < .734 ? $2(e, g(r, 0, l), c() * O, c) : f < .854 ? Tn(e, r, l, c() * O) : R2(e, g(r, 0, l), L(c, [11226162, 12822901, 2253386]), !1)
        }
    Jt(e, c, -9.527, 10.492, .58), Jt(e, c, -9.671, -6.792, -.271), Jt(e, c, 9.106, 6.724, 1.124), e.complete()
}

function Vo(o, t, c, e, n, s, i, a = !1, r = !1, l = 76e-5) {
    const f = t === "pas" || t === "tong" ? 15918551 : t === "cafe" ? 12883315 : 13547670,
        x = zo(t);
    a && ([x[0], x[2]] = [x[2], x[0]]);
    const u = N(n),
        b = E(n),
        d = (p, m) => g(c + b * s * p - u * i * m, l, e - u * s * p - b * i * m);
    o.material(r ? "fading" : "stain").quad(d(-.5, -.5), d(.5, -.5), d(.5, .5), d(-.5, .5), f, x)
}

function wt(o, t, c, e, n) {
    for (const [s, i, a, r, l] of n) Vo(o, t, s, i, a, c, e, r, l)
}

function Lo(o, t, c, e, n) {
    const s = o.material("token"),
        [i, a, r, l] = zo("jeton");
    for (let f = 0; f < n; f++) {
        const x = g(c, 31e-5, e),
            u = 16,
            b = t() * O,
            d = .0128;
        o.turn("gilt", 11899216, x, [
            [0, d * .96],
            [4e-4, d],
            [.00198, d],
            [.0024, d * .979],
            [.0025, d * .94],
            [.002, d * .909]
        ], u);
        const p = M(x, 0, .00214),
            m = x1(16641757),
            h = s.vertex(p, (i + r) * .5, (a + l) * .5, m);
        for (let k = 0; k < u; k++) {
            const y = k / u * O,
                v = M(p, .937 * d * E(y), 0, -.937 * d * N(y));
            s.vertex(v, (i + r + (r - i) * E(y + b)) * .5, (a + l + (l - a) * N(y + b)) * .5, m), s.triangles.push(h, h + 1 + k, h + 1 + (k + 1) % u)
        }
        c += .023 + t() * .053, e += (t() - .47) * .163
    }
}

function n7(o, t) {
    const c = new H1(o, t, "Marques humides");
    wt(c, "pas", .119, .259, [
        [4.215, 13.331, 2.775, !1],
        [3.77, 13.664, 2.139, !0],
        [3.548, 14.211, 2.056, !1],
        [2.991, 14.372, 1.775, !0],
        [2.623, 14.748, 1.873, !1, !0],
        [2.122, 14.642, 1.46, !0, !0]
    ]), wt(c, "tong", .124, .244, [
        [7.23, -7.722, -1.59, !0],
        [7.718, -7.559, -1.119, !1],
        [8.111, -7.829, -1.061, !0],
        [8.574, -8.098, -.513, !1, !0],
        [8.599, -8.648, -.387, !0, !0]
    ]), wt(c, "semelle", .143, .29, [
        [-7.091, 9.946, 1.206, !1],
        [-7.763, 9.99, 1.537, !0],
        [-8.23, 9.594, 1.16, !1, !0],
        [-8.812, 9.771, 1.719, !0, !0],
        [-9.281, 9.464, .82, !1, !0]
    ]);
    for (const [s, i, a, r, l] of [
            [-5.746, 13.453, .873, .285, !0],
            [-6.058, 14.526, 1.496, .259, !1],
            [-9.396, 10.272, -.738, .368],
            [-9.311, 2.181, -1.19, .347, !0],
            [-9.885, -6.521, 2.036, .414],
            [-8.571, -14.689, .58, .214],
            [9.451, -10.822, 1.414, .424],
            [9.331, -.145, 2.985, .366, !0],
            [9.222, 2.266, -.841, .442],
            [9.606, 2.827, 1.621, .677],
            [9.097, 3.546, -1.49, .398],
            [8.769, 3.665, .281, .291, !0],
            [9.336, 7.901, .267, .348],
            [.059, 15.438, 1.243, .211]
        ]) Vo(c, "tache", s, i, a, r, r * .833, !1, l, 934e-6);
    for (const s of [-1, 1]) Vo(c, "roue", 9.558 + s * .214, 2.193, .112, .131, .913, s < 0, !1, .00133), Vo(c, "roue", 9.456 + s * .214, 1.371, .193, .131, .732, s < 0, !0, .00139);
    for (const [s, i, a, r] of [
            [-5.648, 14.282, .626, .111],
            [-9.113, 10.348, 1.215, .091],
            [-9.321, 2.021, .89, .114],
            [-8.983, -.292, 2.644, .101],
            [-6.041, -15.253, .28, .089],
            [8.87, -11.291, 2.243, .099],
            [9.373, .634, .895, .138]
        ]) Vo(c, "cafe", s, i, a, r, r, !1, !1, .00127);
    const e = t.rng(17899);
    Lo(c, e, -9.376, 10.556, 3), Lo(c, e, -9.681, -7.918, 4), Lo(c, e, -8.461, -9.098, 1), Lo(c, e, -9.283, -11.953, 3), Lo(c, e, -9.835, -5.339, 2);
    const n = c.complete();
    for (const s of n.children) s.material.alphaTest > 0 && (s.userData.noShadow = !0)
}
const lo = 13343570,
    Yn = 7759707;

function e7(o, t) {
    const c = (y, v, z) => M(t, y, v, z),
        e = o.material("steel"),
        n = o.material("gilt"),
        s = c(.003, .002, .001);
    W2(e, s, r0, .0139, .00109, h0, 24, 5), W2(e, M(s, 28e-5, .00158, 0), r0, .01395, 94e-5, h0, 24, 5);
    const i = c(-.016, .0052, .0061);
    o.turn("gilt", lo, i, [
        [-.001, .005],
        [-.001, .0112],
        [.0014, .0112],
        [.0017, .0109],
        [.0014, .0096],
        [.001, .0091],
        [.001, .005],
        [-.001, .005]
    ], 18);
    const a = K(2.039),
        r = (y, v, z) => g(y, v, z).applyQuaternion(a).add(i);
    n.box(r(0, 0, -.013), .008, .003, .008, lo, 47e-5, a), n.box(r(-9e-4, 0, -.028), .0044, .0029, .024, lo, 43e-5, a), o.rod("bronze", 8610875, r(14e-5, .00145, -.016), r(14e-5, .00145, -.038), 62e-5, 4);
    for (const y of [-.018, -.0245, -.029, -.035, -.038]) n.box(r(.002, 0, y), .0047, .002, .0031, lo, 0, a);
    W2(e, c(.004, .0047, -.015), K0, .00435, 68e-5, h0, 12, 4);
    const l = c(.003, 1e-4, -.036);
    o.turn("paint", 8594968, l, [
        [0, .019],
        [91e-5, .021],
        [.0033, .021],
        [.0042, .02]
    ], 22), o.rod("paint", 6958617, l, M(l, 0, .002, 0), .02, 22, !0);
    const f = o.material("lost"),
        [x, u, b, d] = zo("clef"),
        p = M(l, 0, .00417),
        m = x1(15851452),
        h = 25,
        k = f.vertex(p, (x + b) * .5, (u + d) * .5, m);
    for (let y = 0; y < h; y++) {
        const v = y / h * O,
            z = N(v),
            j = E(v);
        f.vertex(M(p, .0202 * j, 0, -.0202 * z), .5 * (x + b - (b - x) * z), .5 * (u + d + (d - u) * j), m), f.triangles.push(k, k + 1 + y, k + 1 + (y + 1) % h)
    }
    o.rod("brass", lo, c(.003, .003, -.02), c(.003, .005, -.02), .0019, 8, !0)
}

function s7(o, t) {
    const c = o.material("rubber"),
        e = 2181486,
        n = (r, l, f) => M(t, r, l, f),
        s = M(t, 0, .0057),
        i = [
            [0, .016],
            [.0015, .018],
            [.0058, .018],
            [.007, .019],
            [.008, .019],
            [.009, .017],
            [.009, .015]
        ];
    o.turn("plastic", 2571085, t, i, 23), o.rod("steel", 4740970, n(0, .0013), n(0, .0078), .0156, 24, !0), o.turn("metal", h0, t, [
        [.00852, .017],
        [.0092, .0175],
        [.0098, .0174],
        [.0099, .0164],
        [.0095, .0161]
    ], 24), o.rod("matte", 1255468, n(0, .0079), n(0, .0093), .0159, 24, !0);
    for (let r = 0; r < 12; r++) {
        const l = r / 12 * O,
            f = r % 3 ? .0011 : .0017;
        o.box("paint", 13748123, t.x + .013 * E(l), t.y + .00948, t.z - .013 * N(l), .0025, 42e-5, f, 0, K(l))
    }
    o.rod("steel", h0, n(0, .0057, .016), n(0, .0057, .02), .0017, 8, !0);
    for (let r = 0; r < 2; r++) o.rod("matte", 15785385, n(0, .0099, 0), r ? n(-.0059, .0099, .011) : n(.0064, .0099, -.0052), 64e-5, 5, !0);
    o.rod("paint", 14705986, n(.002, .01044, .001), n(-.0123, .01044, -.003), 39e-5, 5), o.rod("gilt", lo, n(0, .0091, 0), n(0, .01077, 0), .00121, 7, !0), o.material("cracked").ball(n(0, .0105), .0162, 52e-5, .0162, 10530221, 22, 4);
    const a = (r, l) => r > 0 ? .003 + .003 * Math.pow(E(l * 103 + 1), 2) : .0021 + .00127 * Math.pow(E(l * 74 - 1), 2);
    for (const r of X0) {
        c.box(M(s, .017 * r, 0), .006, .0054, .019, e, .0016), o.rod("metal", h0, n(.017 * r, .0062, -.01), n(.017 * r, .0062, .01), .0014, 7, !0);
        const l = r > 0 ? .094 : .072,
            f = Array.from({
                length: 15
            }, (x, u) => {
                const b = .018 + l * u / 14;
                return n(b * r, a(r, b), -.126 * b * N(b * 23))
            });
        if (c.tube(f, .00169, e, 8, {
                axis: r0,
                ellipse: 5.793,
                caps: !0
            }), r > 0)
            for (const x of [5, 6, 7, 8, 9, 10, 11, 12]) {
                const u = f[x];
                o.rod("matte", M1, M(u, 0, 1e-4), M(u, 0, .00181), .00131, 6, !0)
            } else {
                const x = f.at(-1),
                    u = f[11];
                o.pipe("steel", h0, [M(x, .003, 0, -.011), M(x, -.008, 0, -.011), M(x, -.008, 0, .011), M(x, .003, 0, .011)], .00106, 5, .0029, 2), c.box(M(u, 0, .00177), .006, .0028, .021, e, 81e-5), o.rod("steel", h0, M(x, .001, .0011), M(x, -.009, .0011), 67e-5, 5)
            }
    }
}

function c7(o, t, c) {
    const e = (a, r, l) => g(a, r, l).applyQuaternion(c).add(t);
    o.material("plank").box(e(0, .0036, 0), .247, .0072, .337, 11766365, .003, c), o.material("pulp").box(e(6e-4, .0102, -.0048), .215, .0058, .294, 13879983, 8e-4, c);
    const n = (a, r) => {
        const l = R0(0, (a - .75) * 4 - r * 5.7),
            f = .031 * l * l,
            x = .00103 * E(r * 17 + 2.7 * a) * N(r * 19 + a * 27);
        return e((a - .5) * .212 - .61 * f, .01433 + f + x, .292 * (.5 - r) - .0043 - .041 * l)
    };
    o.material("lost").patch(19, 23, n, 16116694, zo("ledger")), o.material("zinc").box(e(0, .016, -.143), .117, .0056, .034, h0, .0021, c), o.rod("steel", h0, e(-.061, .021, -.135), e(.061, .021, -.135), .0042, 10, !0), o.pipe("metal", 9008730, [e(-.057, .022, -.134), e(-.049, .016, -.115), e(.049, .016, -.115), e(.057, .022, -.134)], .0017, 7, .009, 3);
    for (const a of [-.049, .049]) m1(o, e(a, .0184, -.15), r0, .0023);
    const s = e(.116, .011, .036),
        i = g(0, 0, -1).applyQuaternion(c);
    o.turn("plastic", 2837109, s, [
        [-.063, .004],
        [-.062, .0037],
        [-.011, .0037],
        [-.009, .004],
        [.045, .004],
        [.047, .0037],
        [.06, .002]
    ], 9, i), o.turn("zinc", h0, s, [
        [.057, .0035],
        [.065, .0011],
        [.067, 6e-4]
    ], 9, i), o.rod("metal", h0, W(s, i, -.049), W(s, i, -.057), .00413, 8), o.rod("zinc", 12233100, M(W(s, i, -.053), 0, .0034), M(W(s, i, -.018), 0, .0054), 88e-5, 6)
}

function a7(o, t, c, e) {
    const n = K(e),
        s = (r, l, f) => g(r, l, f).applyQuaternion(n).add(g(t, 0, c)),
        i = s(0, .049, -.027),
        a = K0.clone().applyQuaternion(n);
    o.turn("rubber", 2763044, i, [
        [-.0125, .018],
        [-.013, .044],
        [-.009, .048],
        [-.005, .049],
        [.005, .049],
        [.009, .048],
        [.013, .044],
        [.0125, .018]
    ], 17, a), o.turn("steel", Yn, i, [
        [-.016, .008],
        [-.014, .018],
        [.014, .018],
        [.016, .008]
    ], 12, a);
    for (const r of X0) {
        const l = s(r * .0202, .047, -.03);
        o.material("zinc").beam(l, s(r * .0202, .109, .002), .007, .022, h0, .0017), m1(o, s(r * .024, .049, -.027), g(r).applyQuaternion(n), .0071, !1)
    }
    o.rod("oxide", $t, s(-.026, .049, -.027), s(.026, .049, -.027), .00567, 8, !0), o.turn("zinc", h0, s(0, 0, 0), [
        [.099, .028],
        [.104, .031],
        [.11, .031],
        [.111, .022],
        [.122, .023],
        [.126, .03]
    ], 12)
}

function r7(o) {
    const t = o.material("rails"),
        c = 10003608,
        e = [
            [-.217, -.371, .17],
            [.217, -.371, -.59],
            [-.217, .371, -.102],
            [.217, .371, .36]
        ];
    for (const [s, i, a] of e) a7(o, s, i, a), o.box("oxide", 7558464, s, .131, i, .084, .013, .087, .0023);
    for (const s of X0) {
        const i = .251 * s;
        o.pipe("zinc", h0, [g(i, .167, .362), g(i, .167, -.371), g(i, .996, -.447)], .0129, 10, .041), o.pipe("zinc", h0, [g(i, .162, .137), g(i, .799, .137), g(i, .799, -.411)], .0129, 10, .049), o.rod("oxide", 7426615, g(.046 * s, .148, -.393), g(.256 * s, .148, -.393), .012, 8);
        for (const a of [-.422, .144]) o.box("rails", c, i, .771, a, .036, .055, .039, .004), m1(o, g(.2675 * s, .77, a), g(s), .0057);
        o.rod("zinc", h0, g(i, .439, .132), g(i, .439, -.395), .0087, 7)
    }
    o.pipe("metal", h0, [g(-.251, .917, -.438), g(-.251, 1.016, -.446), g(.251, 1.016, -.446), g(.251, .917, -.438)], .0128, 10, .041), o.rod("rubber", 3746847, g(-.174, 1.016, -.446), g(.174, 1.016, -.446), .017, 11, !0), fo(t, g(), [
        [.136, .536, .897, .039, .48],
        [.139, .548, .902, .045, .58],
        [.154, .548, .902, .045],
        [.196, .548, .902, .045],
        [.201, .54, .896, .044],
        [.201, .526, .882, .042],
        [.197, .522, .878, .039],
        [.16, .522, .878, .039]
    ], c), o.box("rails", 12040620, 0, .154, 0, .522, .014, .872, .004);
    const n = g(0, .774, -.141);
    fo(t, n, [
        [-.03, .513, .581, .026, .64],
        [-.025, .523, .59, .03, .87],
        [.045, .523, .59, .03],
        [.05, .519, .587, .029],
        [.052, .511, .581, .026],
        [.05, .502, .572, .026],
        [.044, .499, .568, .026],
        [-.001, .499, .568, .026]
    ], 11844527), o.box("rails", 14473406, 0, .768, -.141, .51, .012, .574, .004), c7(o, g(-.034, .774, -.228), K(-1.466)), s7(o, g(.025, .774, .064)), e7(o, g(-.154, .775, -.009)), o.box("ceramicFlake", 10130819, 0, .437, -.134, .477, .015, .511, .003), fo(t, g(0, .438, -.134), [
        [-.016, .487, .515, .025, .75],
        [.043, .487, .515, .025],
        [.046, .481, .513, .025],
        [.046, .475, .507, .026],
        [.002, .475, .507, .026]
    ], c)
}

function i7(o, t, c) {
    const e = K(c),
        n = (l, f, x) => g(l, f, x).applyQuaternion(e).add(t),
        s = o.material("film"),
        i = 14077867,
        a = .207,
        r = .139;
    fo(s, t, [
        [0, a - .017, r - .016, .014, .61],
        [.004, a, r, .019],
        [.017, a, r, .019],
        [.019, a - .006, r - .005, .018],
        [.022, a, r, .019],
        [.034, a, r, .019],
        [.036, a - .002, r - .001, .017],
        [.195, a - .002, r - .001, .017],
        [.199, a, r, .019],
        [.21, a, r, .019],
        [.22, a - .008, r - .01, .021],
        [.242, a - .04, r - .039, .024],
        [.245, a - .063, r - .068, .026]
    ], i, 3, e), s.box(n(0, .239, 0), .128, .01, .067, i, .004, e), s.box(n(0, .004, 0), .185, .006, .12, i, .002, e), o.pipe("film", i, [n(-.048, .241, 0), n(-.044, .283, 0), n(.036, .283, 0), n(.058, .239, 0)], .013, 8, .014, 4), o.turn("plastic", 9909297, n(-.068, .238, .017), [
        [0, .016],
        [.012, .02],
        [.025, .02],
        [.03, .017],
        [.03, .002]
    ], 14), i1(o, "detergent", n(0, .123, r * .5 + 1e-4), .167, .067, e);
    for (const l of [-.03, 0, .03]) s.box(n(-.1031, .121, l), .004, .145, .013, i, .001, e)
}

function l7(o, t) {
    const c = g(0, .161, .28),
        e = 10307377,
        n = (l, f, x) => M(c, l, f, x);
    o.turn("plastic", e, c, [
        [0, .109, .58],
        [.004, .114, .675],
        [.01, .114],
        [.012, .11],
        [.021, .11],
        [.174, .133],
        [.177, .138],
        [.184, .138],
        [.185, .135],
        [.211, .141],
        [.212, .139],
        [.231, .143],
        [.235, .148],
        [.243, .148],
        [.244, .143],
        [.244, .137],
        [.235, .137],
        [.042, .103, .58]
    ], 28), o.turn("flask", 3683624, c, [
        [.133, .12],
        [.137, .122],
        [.136, .119],
        [.136, .002]
    ], 28);
    const s = [];
    for (let l = 0; l < 18; l++) s.push(n(-.146 * E(l / 17 * M0), .198 - .097 * N(l / 17 * M0), .116 * N(l / 17 * M0)));
    o.material("steel").tube(s, .0031, h0, 6), o.material("rubber").tube(s.slice(6, 12), .0077, M1, 8, {
        caps: !0
    });
    for (const l of X0) o.rod("plastic", e, n(.128 * l, .198, 0), n(.153 * l, .198, 0), .0141, 11, !0);
    const i = n(-.008, .03, .039),
        a = g(.415, .892, .193).normalize();
    o.turn("plank", 13085307, i, [
        [0, .014],
        [.017, .014],
        [.11, .013],
        [1.18, .013],
        [1.2, .0123]
    ], 12, a), o.turn("rubber", 2312003, i, [
        [1.138, .014],
        [1.141, .017],
        [1.144, .017],
        [1.154, .016],
        [1.207, .016],
        [1.214, .015],
        [1.218, .009],
        [1.218, .001]
    ], 11, a), o.turn("oxide", $t, i, [
        [.029, .026],
        [.062, .026],
        [.075, .017],
        [.09, .016]
    ], 10, a);
    const r = [n(-.13, .207, -.051), n(-.133, .244, -.06), n(-.106, .266, -.073), n(.106, .266, -.073), n(.133, .244, -.06), n(.13, .207, -.051)];
    o.pipe("zinc", 7891282, r, .006, 6, .015, 3);
    for (let l = 0; l < 65; l++) {
        const f = l / 64,
            x = (f - .5) * .138 + .0073 * E(f * 18) + .009 * (t() - .5),
            u = t() * O,
            b = .167 * t() ** 1.3,
            d = .125 + t() * .041,
            p = [n(.028 + .017 * N(u), .1, .059 + .017 * E(u)), n(.022 + .52 * x, .161 + .073 * t(), -.017), n(x - .004, .268 + .017 * t(), -.056 + .009 * N(u)), n(x * 1.06, .263 + .015 * t(), -.095), n(x * .861, .253 + .013 * t(), -.111), n(x + .023 * N(u), .241 - b, -.105)],
            m = .0026 + t() * .0021;
        if (l % 5 < 2) {
            p[1].z = .372;
            const k = x + .009 * E(u);
            p[2] = n(k, .256 + .017 * t(), .119), p[3] = n(.897 * k, .259 + .011 * t(), d), p[4] = n(.893 * k, .233 + .008 * E(u), .154 - .086 * v0(k)), p[5] = n(.824 * k + .012 * N(u), .191 - .792 * b, .137 + .011 * N(u) + .045 * (.121 - b))
        }
        const h = L(t, [12297855, 9007700, 10457204, 12695447]);
        o.material("towel").tube(n1(p, 12), [m * 1.43, m * .861], h, 4, {
            shade: k => .718 + .154 * k + .193 * N(k * 9.15)
        })
    }
}

function f7(o, t) {
    for (let c = 0; c < 4; c++) {
        const e = o.material("sack"),
            n = g(.111 + .003 * v0(c - 2), .447 + c * .033, -.131 + .047 * t()),
            s = .174 + .033 * t(),
            i = .255 + .038 * t(),
            a = -.107 + .21 * t(),
            r = E(a),
            l = N(a),
            f = t() * O,
            x = L(t, [11908770, 10659466, 6982804, 8815989]),
            u = (b, d, p) => {
                const m = s * (b - .5) + .0045 * E(17 * d + f),
                    h = i * (.5 - d) + .006 * N(12 * b + f),
                    k = .0038 * E(10 * b + f) * E(8 * d + f) + .0034 * N(b * 13 + d * 11 + f);
                return M(n, r * m + l * h, .0365 * p + k, l * -m + r * h)
            };
        e.patch(12, 9, (b, d) => u(b, d, 1), x), e.patch(4, 4, (b, d) => u(b, d, 0), J(x, .611));
        for (const b of [0, 1]) {
            const d = (m, h) => M(u(m, b, h), .003 * E(m * 18 + f), 0, (1 - 2 * b) * .011 * N(M0 * h));
            e.patch(12, 4, d, (m, h) => J(x, .517 + .463 * h)), e.patch(9, 3, (m, h) => M(u(b, m, h), (2 * b - 1) * .008 * N(M0 * h)), (m, h) => J(x, .57 + .436 * h));
            const p = Array.from({
                length: 15
            }, (m, h) => d(h / 14, .277));
            o.material("towel").tube(p, .0015, 7826256, 4)
        }
    }
}

function x7(o, t) {
    const c = new yo,
        e = new H1(c, o, "Le registre des objets trouvés");
    r7(e), i7(e, g(-.117, .4446, -.212), -1.383), l7(e, t), f7(e, t), e.box("pulp", 9666659, 0, .246, -.191, .34, .17, .317, .002), i1(e, "carton", g(-.1704, .254, -.191), .244, .079, K(-M0 * .5));
    for (const n of [-.292, -.093]) e.box("vinyl", 8614998, 0, .2475, n, .343, .173, .027);
    return e.complete()
}

function u7(o) {
    const t = new H1(new yo, o, "Sol glissant"),
        c = g(0, .61, 0),
        e = 14064690,
        n = t.material("plastic");
    for (const s of X0) {
        const i = K(s === 1 ? 0 : M0, -.283),
            a = (r, l, f = 0) => g(r, l, f).applyQuaternion(i).add(c);
        n.box(a(0, -.331), .296, .441, .023, e, .0043, i), n.box(a(0, -.333, .01), .266, .413, .008, 12090913, .0023, i), i1(t, "notice", a(0, -.332, .01443), .251, .378, i, 15325630);
        for (const r of X0) n.box(a(.14 * r, -.308), .032, .597, .032, e, .0046, i), n.box(a(.13 * r, -.594), .052, .069, .038, e, .0043, i), t.material("rubber").box(a(.13 * r, -.625), .051, .012, .034, M1, .0021, i), n.box(a(.102 * r, -.073), .079, .126, .024, e, .0034, i), t.rod("zinc", Yn, a(.146 * r, -.464, .015), a(.146 * r, -.464, .021), .003, 6, !0);
        n.box(a(0, -.025), .283, .034, .036, e, .004, i)
    }
    t.rod("zinc", 10390102, M(c, -.151), M(c, .151), .0111, 9, !0);
    for (const s of X0) t.rod("plastic", e, M(c, .057 * s), M(c, .115 * s), .016, 11), t.rod("rubber", 8216642, g(.116 * s, .194, -.119), g(.116 * s, .194, .119), .0032, 6);
    return t.complete()
}

function b7(o, t) {
    const c = t.rng(17894),
        e = x7(t, c);
    Go(o, e, 9.585, 0, 3.122, .107), t.block(9.585, 3.122, .567, .934, .107, -.08, 1.14), Go(o, u7(t), 8.928, 0, 2.597, -1.908), t.block(8.928, 2.597, .311, .38, -1.908, -.04, .617)
}
const E2 = 2112592,
    $4 = 4086370,
    ft = 11379590,
    A4 = 14136693,
    d7 = 2564896,
    Co = (o, t) => Array.from({
        length: o + 1
    }, (c, e) => t(e / o, e)),
    p7 = o => m2(-o * o),
    v2 = (o, t) => p7(o / t);

function m7(o, t, c) {
    const e = K(c),
        n = (z, j, $) => g(z, j, $).applyQuaternion(e).add(t),
        s = o.material("sack"),
        i = o.material("vinyl"),
        a = o.material("rubber"),
        r = o.material("fabric"),
        l = o.material("zinc"),
        f = 64,
        x = 56,
        u = (z, j, $ = 0) => {
            const S = N(j),
                T = E(j),
                Y = v0(2 * z - 1) ** 4,
                A = (v0(S) ** 3.57 + v0(T) ** 3.57) ** (-1 / 3.57),
                P = S * A,
                X = T * A,
                B = .06 * N(4 * j + z * 5) + .058 * E(9 * z + j),
                V = .016 * N(z * 7) + .008 * E(z * 21 + 1) - .047 * v2(z - .558, .176) + .0075 * E(z * 31 + j),
                D = .012 * (v2(z - .243 + .039 * P, .064) + v2(z - .757 + .029 * P, .052)),
                _ = .0046 * E(38 * z + 2.7 * N(j * 3)) + .0048 * N(24 * z - 4 * P + .7),
                R = .008 * N(12 * P + z * 16) * v2(P + .491, .352) + .0041 * E(28 * P - 13 * z) * v2(P + .688, .23),
                Q = .008 * E(5.2 * P + 17 * z) * v2(P - .55, .252),
                o0 = .143 * (1 - .087 * Y + B) + _ + R + Q - D,
                U = .018 * N(7.7 * z + .2) - .009 * E(9 * z - j),
                a0 = .554 * (z - .5) + .0087 * N(j * 3 + z * 3) * Y + .008 * P,
                k0 = V * (.5 + .5 * P) + .31 * D - .031 * Y + .31 * R + .78 * _,
                p0 = .119 + .137 * P + k0,
                l0 = R0(0, (p0 - .003) * .64) + R0(0, p0) * .36;
            return n(a0, R0(28e-5, 36e-5 + l0 + $ * S), o0 * X + $ * T + U * (.5 + .5 * P))
        },
        b = (z, j) => .741 + .132 * E(z * 11 + N(7 * j)) + .082 * E(17 * z + 13 * j) + .098 * N(j);
    s.patch(f, x, (z, j) => u(z, (j - .5) * O), (z, j) => J(E2, b(z, (j - .5) * O)), [0, 0, .554, .891]);
    for (const z of X0) {
        const j = z > 0 ? 1 : 0,
            $ = n(.278 * z, .112, .002),
            S = Co(x, V => u(j, (V - .5) * O, .001)),
            T = s.count,
            Y = 7;
        for (let V = 0; V < Y; V++) {
            const D = 1 - V / Y;
            for (let R = 0; R <= x; R++) {
                const Q = O * (R / x - .5),
                    o0 = m0($, S[R], D),
                    U = .017 * (1 - D ** 2) + .0059 * N(Q * 5 + j - .315) * D * (1 - D);
                o0.add(g(z * U, 0, 0).applyQuaternion(e)), s.vertex(o0, .142 * (1 + D * E(Q)), .141 * (1 + D * N(Q)), J($4, .78 + .11 * E(Q * 8 + D * 7)))
            }
            const _ = T + (V - 1) * (x + 1);
            V && s.strip(_, _ + x + 1, x, z > 0)
        }
        const A = T + (Y - 1) * (x + 1),
            P = s.vertex(n(.295 * z, .112, .002), .142, .141, x1($4), .81);
        for (let V = 0; V < x; V++) s.triangles.push(P, A + V + (z > 0 ? 1 : 0), A + V + (z > 0 ? 0 : 1));
        a.tube(S.map(V => M(V, 0, R0(.00325 + t.y - V.y, 0))), .00348, d7, 6);
        const X = n(.291 * z, .176, .007),
            B = (V, D, _) => g(V * z, D, _).applyQuaternion(e).add(X);
        o.pipe("steel", h0, [B(0, .009, -.016), B(0, -.013, -.016), B(0, -.013, .016), B(0, .009, .016), B(0, .009, -.016)], .0024, 6, .007, 3), r.box(B(.002, -.033, 0), .005, .047, .021, ft, .001, e), m1(o, B(.0045, -.047, 0), g(z).applyQuaternion(e), .0032, !1)
    }
    for (const z of X0) {
        const j = z > 0 ? 0 : M0,
            $ = (P, X, B = .002) => u(P, j + z * X, B);
        i.patch(f, 4, (P, X) => $(P, (X - 1) * .47 - .521), 7161648, [0, 0, 1, 1], z < 0), r.patch(f, 1, (P, X) => $(P, .381 + X * .116), 12015674, [0, 0, 1, 1], z < 0);
        for (const P of [.506, .358]) r.patch(f, 1, (X, B) => $(X, P + .022 * B, .0038), 14075029, [0, 0, 1, 1], z < 0);
        for (const P of [.227, .783]) {
            const X = (_, R) => $(P + (_ - .5) * .064, -.82 + 1.549 * R, .005);
            r.patch(4, 17, X, (_, R) => J(ft, .783 + .164 * R + .079 * E(_ * 13)), [0, 0, 1, 1], z < 0);
            for (const _ of [.073, .943]) {
                const R = Co(19, Q => X(_, Q));
                a.tube(R, 87e-5, 4469545, 4);
                for (let Q = 0; Q < 17; Q += 2) {
                    const o0 = R[Q],
                        U = m0(o0, R[Q + 1], .842);
                    o.rod("fabric", 14406067, o0, U, 92e-5, 3)
                }
            }
            const B = X(.042, .937),
                V = X(.96, .937);
            o.rod("steel", h0, B, V, .0021, 5);
            const D = g(0, .52, .85 * z).applyQuaternion(e);
            m1(o, X(.5, .888), D, .00397)
        }
        const S = $(.227, .729, .005),
            T = $(.783, .729, .005),
            Y = z > 0 ? [S, M(S, .008, .021, .022), n(-.113, .123, .177), n(-.064, .063, .17), n(.031, .052, .164), n(.108, .105, .169), M(T, -.022, .025, .02), T] : [S, n(-.142, .282, -.106), n(-.09, .323, -.068), n(-.025, .339, -.054), n(.068, .332, -.038), n(.124, .294, -.082), T],
            A = n1(Y, 37);
        r.tube(A, .0029, ft, 9, {
            axis: g(0, .27, z).normalize().applyQuaternion(e),
            ellipse: 5.21
        }), a.tube(A.slice(15, 24), .0069, 5323052, 10, {
            ellipse: 2.012,
            caps: !0
        })
    }
    const d = (z, j) => u(.321 + .36 * z, -.319 + .541 * j, .003);
    o.material("lost").patch(22, 6, d, 15653299, zo("badge"));
    for (const z of [0, 1]) r.tube(Co(22, j => d(j, z)), .001, 6702640, 4);
    const p = (z, j) => u(.068 + .864 * z, M0 * .5 + j, .0032);
    i.patch(56, 2, (z, j) => p(z, .184 * (j - .5)), 5326910);
    for (const z of X0) a.tube(Co(56, j => p(j, z * .022)), .0023, 1973787, 5);
    for (let z = 0; z < 55; z++) {
        const j = (z + .47) / 55,
            $ = p(j, .031),
            S = p(j, -.031);
        l.rod($, S, .00139, 9862235, 4)
    }
    const m = M(p(.697, 0), 0, .0036);
    l.box(m, .017, .0074, .012, h0, .0017, e);
    const h = M(m, -.022, .001, .005);
    o.pipe("zinc", h0, [m, M(h, 0, 0, -.005), M(h, 0, 0, .005), m], .00137, 6, .004, 2);
    const k = [n(-.292, .176, .001), n(-.32, .095, .044), n(-.31, .025, .124), n(-.124, .011, .197), n(.041, .009, .177), n(.204, .004, .146), n(.32, .021, .131), n(.337, .086, .041), n(.292, .176, .002)],
        y = n1(k, 44),
        v = r.count;
    r.tube(y, .00297, 2506307, 8, {
        axis: g(.402, 0, .908).applyQuaternion(e),
        ellipse: 6.42
    });
    for (let z = v; z < r.count; z++) r.pos[z * 3 + 1] = R0(t.y + 61e-5, r.pos[z * 3 + 1])
}

function h7(o, t) {
    o.material("rubber");
    const c = o.material("flask"),
        e = (s, i, a) => M(t, s, i, a);
    for (const s of X0) {
        const i = (r, l, f) => {
                const x = O * r,
                    u = .036 * N(x),
                    b = .024 * E(x);
                return e(s * .044 + u * l, f + .0012 * (1 - E(x)), b * l - .13 * s * u)
            },
            a = [
                [.81, .004],
                [.84, .002],
                [.915, .001],
                [1, .0011],
                [1.01, .003],
                [1, .005],
                [.818, .007],
                [.748, .013],
                [.741, .016],
                [.718, .0195],
                [.767, .021],
                [.724, .023],
                [.605, .021],
                [.65, .018],
                [.661, .014],
                [.728, .009]
            ];
        for (let r = 0; r < a.length; r++) {
            const [l, f] = a[r], x = c.count;
            for (let u = 0; u <= 24; u++) {
                const b = i(u / 24, l, f);
                c.vertex(b, u / 24, f, x1(r < 6 ? 3162445 : 4416105), .728 + .261 * N(r * .36))
            }
            r && c.strip(x - 25, x, 24)
        }
        o.material("cracked").ball(e(.044 * s, .016, .001), .025, .0049, .017, 4484731, 19, 6, K(s * .13)), o.box("rubber", E2, t.x + s * .078, t.y + .006, t.z - .003, .016, .008, .018, .002), o.box("plastic", A4, t.x + s * .083, t.y + .008, t.z - .003, .006, .003, .021, 9e-4)
    }
    o.pipe("film", A4, [e(-.016, .013, .002), e(0, .01, 0), e(.016, .013, .002)], .0026, 7, .009, 3, {
        axis: r0,
        ellipse: 1.75
    });
    const n = o.material("rubber");
    for (const s of X0) {
        const i = [e(-.081, .008, -.011), e(-.096, .006, -.047), e(-.065, .0031, -.078), e(-.057, .006, -.131), e(-.012, .004, -.144), e(.021, .007, -.103), e(.081, .003, -.123), e(.12, .004, -.068), e(.085, .007, -.008)],
            a = n1(i, 31);
        for (let l = 1; l < a.length - 1; l++) {
            const f = a[l],
                x = l / a.length;
            f.y += .0012 * N(.57 * l), f.z += .00673 * s * N(x * 4.771), f.x += .00612 * s * E(x * 4.24)
        }
        let r = n.count;
        n.tube(a, .0011, 1448739, 6, {
            ellipse: 2.43,
            axis: r0
        });
        for (let l = r; l < n.count; l++) n.pos[l * 3 + 1] = R0(t.y + 37e-5, n.pos[l * 3 + 1])
    }
}

function g7(o) {
    const t = o.material("zinc"),
        c = o.material("plank"),
        e = 10128251;
    for (const n of X0) {
        const s = .519 * n;
        o.pipe("zinc", e, [g(s, .013, -.174), g(s, .413, -.144), g(s, .413, .141), g(s, .013, .176)], .0171, 11, .067, 5);
        for (const i of X0) xt(o, g(s, .413, i * .144), g(s, 9e-4, i * .176), .0191, 4668720), o.rod("oxide", 8411457, g(s, .368, i * .149), g(s, .386, i * .147), .023, 8);
        t.box(g(s, .408, -.003), .061, .026, .376, 7628635, .0031), o.rod("oxide", 8806467, g(s, .106, -.167), g(s, .106, .167), .008, 8)
    }
    for (const n of X0) t.box(g(0, .389, n * .124), 1.169, .024, .021, 9930099, .0024);
    o.rod("oxide", 8545867, g(-.522, .106), g(.522, .106), .0114, 8);
    for (let n = 0; n < 4; n++) {
        const s = (n - 1.5) * .103,
            i = .435,
            a = c.count;
        c.box(g(.0014 * E(2 * n), i, s), 1.476 - .0031 * n, .028, .095, 12950384, .0036);
        for (let r = a + 32; r < a + 64; r++) {
            const l = c.uv[r * 2];
            c.uv[r * 2] = c.uv[r * 2 + 1] * .768, c.uv[r * 2 + 1] = l
        }
        jt(c, a, .216 * n, .217 * n);
        for (const r of X0) m1(o, g(.519 * r, .4491, s), r0, .0041);
        for (const r of [-.64, .638]) o.rod("wood", 6964774, g(r, .4477, s - .013), g(r + .037, .4481, s - .015), .0014, 5)
    }
    m7(o, g(-.221, .449, -.013), -.06), h7(o, g(.296, .449, .076)), o.box("vinyl", E2, .546, .453, -.013, .111, .008, .152, .001, K(-.391)), o.box("pulp", ft, .547, .454, -.011, .108, .007, .149, 0, K(-.391)), i1(o, "licence", g(.546, .4578, -.013), .111, .152, K(-.391, -M0 * .5)), i1(o, "pass", g(.619, .4494, .119), .077, .072, K(.175, -M0 * .5))
}

function S4(o, t, c, e) {
    const n = K(e),
        s = (d, p, m) => g(d, p, m).applyQuaternion(n).add(t),
        i = o.material("rubber"),
        a = o.material("plastic"),
        r = (d, p) => {
            const m = d * O,
                h = N(m),
                k = E(m),
                y = .1399,
                v = .0081 * m2(-((k - .125) ** 2) / .126),
                z = .004 * N(3 * m + .038) + .003 * m2(-((k + .65) ** 2) / .032),
                $ = (.054 - .008 * k + z - v * R0(0, h * c)) * Math.sign(h) * v0(h) ** .623 - .0063 * c * k,
                S = y * Math.sign(k) * v0(k) ** .782;
            return [$ * p, S * p]
        },
        l = d => .005 * v2((d + .139) / .139, .193) + .0023 * v2((d - .141) / .139, .147),
        f = [
            [.913, .001, 1910827],
            [.99, 7e-4, 2109748],
            [1, .002, E2],
            [1, .015, E2],
            [1, .016, 11117447],
            [1, .018, 11117447],
            [.998, .019, 2702666],
            [.963, .021, 2177863],
            [.881, .021, 1586496],
            [.743, .018, 2440262],
            [.037, .018, 2966342]
        ],
        x = 36;
    for (let d = 0; d < f.length; d++) {
        const [p, m, h] = f[d], k = i.count;
        for (let y = 0; y <= x; y++) {
            const [v, z] = r(y / x, p);
            i.vertex(s(v, m + l(z), z), v, z, x1(h), .712 + .161 * E(y * .26))
        }
        d && i.strip(k - x - 1, k, x)
    }
    const u = i.vertex(s(0, .018, 0), 0, 0, x1(2966342), .877);
    for (let d = 0; d < x; d++) i.triangles.push(u, u - x - 1 + d, u - x + d);
    for (let d = 0; d < 26; d++) {
        const p = d / 25 * .243 - .121,
            m = .032 + .004 * E(p * 19) - .047 * p - .005 * v0(p / .121) ** 2;
        o.rod("rubber", 2702913, s(-m, .0181 + l(p), p), s(m, .0181 + l(p), p), .0011, 4)
    }
    const b = (d, p, m = 0) => {
        const h = (d - .5) * M0,
            k = (c > 0 ? .019 : .005) * N(M0 * p) * N(M0 * d),
            y = .021 + E(h) * (.057 - .022 * p) - k + m * E(h),
            v = -.021 - .072 * p + .0043 * N(3 * h) + .002 * E(8 * p + h),
            z = N(h) * (.05 + .0021 * p + m) + .003 * c + .0044 * E(h) * N(M0 * p);
        return s(z, y, v)
    };
    a.patch(17, 9, (d, p) => b(d, p), 2970462), a.patch(17, 7, (d, p) => b(d, p, -.0033), 1386804, [0, 0, 1, 1], !0);
    for (const d of [0, 1]) {
        const p = Co(17, m => b(m, d, -.0017));
        i.tube(p, .0024, 4405298, 6)
    }
    for (const [d, p, m] of [
            [.267, .067, 13878165],
            [.363, .247, 11754553],
            [.638, .077, 14866094]
        ]) a.patch(17, 3, (h, k) => b(h, d + k * p, 62e-5), m);
    for (const d of [0, 1]) {
        const p = (m, h) => {
            const k = b(d, m, -2e-4),
                y = g((1 - 2 * d) * .011, -.014, 0).applyQuaternion(n);
            return k.addScaledVector(y, h)
        };
        a.patch(10, 2, p, E2, [0, 0, 1, 1], d === 0);
        for (const m of [0, 1]) o.rod("rubber", E2, p(m, 0), p(m, 1), .0025, 5)
    }
}

function k7(o, t) {
    const c = new H1(o, t, "Club de natation des Ormes", 6.412, -15.865, .014);
    g7(c), c.block(1.47, .412, .814), c.complete();
    const e = new H1(o, t, "Claquettes", 6.462, -15.471, .036);
    S4(e, g(-.157, 0, -.056), -1, -.624), S4(e, g(.042, 0, .098), 1, .276), e.complete()
}

function y7(o, t) {
    const c = t.rng(1781989),
        e = (r, l, f, x, u, b, d) => (Go(o, r, l, 0, f, x), t.block(l, f, u, b, x, -.08, d), r),
        n = (r, l, f, x = {}) => {
            const u = n3(t, {
                hero: !1,
                seed: Math.round(1e6 * c()),
                ...x
            });
            return e(u, r, l, f, .546, .56, .854)
        },
        s = (r, l, f, x = "red", u = 0, b = !1) => e(ce(t, c, x, u, b), r, l, f, .429, .32, u ? .32 : .218),
        i = (r, l, f, x) => e(Gc(t, c, x), r, l, f, .61, .61, x === "radio" ? 1.16 : .91),
        a = (r, l, f, x, u, b) => {
            const d = n3(t, {
                hero: !0,
                seed: Math.round(c() * 1e6),
                ...b
            });
            Go(o, d, r, 0, l, f, x, u), V4(d), d.updateMatrixWorld(!0);
            const p = new Kn().setFromObject(d, !0),
                m = p.getSize(g()),
                h = p.getCenter(g());
            t.block(h.x, h.z, m.x - .027, m.z - .027, 0, -.08, p.max.y)
        };
    n(-6.69, 13.418, .185, {
        hero: !0,
        towel: 1,
        seed: 8917
    }), s(-6.167, 13.791, .137, "red", 8, !0), e(Vc(t, c), -6.132, 14.24, .178, .524, .406, .538), e(Tc(t), -10.095, 10.825, 1.34, .995, .753, 1.913), n(-9.943, 9.561, 1.16, {
        hero: !0
    }), s(-10.261, 8.314, 1.39, "yellow", 8), s(-10.052, 7.805, 1.891, "red", 4), s(-9.964, 7.314, 1.655, "blue"), i(-9.729, 1.434, 1.212, "café"), n(-9.862, .738, .404, {
        hero: !0
    }), n(-9.987, 2.229, 2.914, {
        pale: !0
    }), n(-9.02, 1.171, -1.37), n(-10.06, -.268, 1.33, {
        missingSeat: 3
    }), s(-10.236, -.857, 1.486, "rust", 5), n(-9.91, -5.011, 1.388, {
        bent: !0,
        missingBack: 3
    }), n(-9.972, -5.728, 1.757, {
        missingSeat: 1
    }), s(-10.185, -6.461, 1.75, "yellow", 3), a(-9.125, -7.171, -.255, -1.568, 0, {
        missingSeat: 0,
        missingBack: 2
    }), n(-9.993, -11.342, 1.224, {
        pale: !0
    }), n(-9.95, -12.125, 1.227), s(-10.193, -12.829, -1.359, "red", 6), i(-9.23, -14.876, .356, "apéro"), n(-9.921, -14.564, 1.854), n(-8.749, -15.483, -.74, {
        missingBack: 0
    }), n(-9.027, -14.144, -2.57, {
        pale: !0
    }), n(-6.398, -15.739, .427, {
        missingSeat: 3
    }), s(-5.751, -15.69, .211, "blue", 4), n(7.37, -8.915, -1.481, {
        hero: !0,
        towel: -1,
        seed: 1661
    }), n(9.751, -15.582, -.716, {
        pale: !0
    }), n(9.318, -14.441, -1.653), n(9.646, -13.737, -1.278, {
        bent: !0,
        missingBack: 1
    }), s(9.881, -13.061, -1.14, "blue", 3), i(9.574, -11.317, -1.741, "radio"), n(9.688, -12.123, -.571, {
        hero: !0
    }), n(9.906, -10.536, -2.751), n(9.777, -6.421, -1.655), n(9.828, -5.637, -1.241, {
        pale: !0,
        missingBack: 3
    }), n(9.949, -4.862, -1.428), n(9.867, -3.958, -1.149, {
        missingSeat: 1
    }), i(9.768, -.219, -1.813, "soir"), n(9.934, -.969, -.343), n(9.903, .556, -2.863, {
        missingBack: 1
    }), n(9.034, -.358, 1.191), s(9.961, 1.408, 1.367, "yellow", 6), n(9.987, 5.133, -1.342, {
        hero: !0,
        pale: !0
    }), a(9.777, 6.45, .329, -1.581, .017, {
        missingBack: 2,
        missingSeat: 3
    }), n(9.857, 7.451, -1.658, {
        bent: !0,
        missingSeat: 2
    }), n(9.937, 8.244, -1.783, {
        missingSeat: 4
    }), n(9.785, 8.962, -1.945, {
        pale: !0
    }), s(9.93, 9.77, 1.333, "red", 7), n(9.723, 12.746, -1.43), n(9.733, 13.526, -1.706, {
        missingBack: 1
    }), n(7.749, 15.672, -2.904, {
        bent: !0
    }), s(7.079, 15.842, -.213, "rust"), n(.442, 15.826, -2.952, {
        hero: !0,
        missingSeat: 2
    }), n(-.362, 15.831, -3.227, {
        missingBack: 1,
        pale: !0
    }), s(-1.081, 15.92, -.349, "red", 4)
}

function z7(o, t) {
    const c = t.rng(197605);
    for (const [e, n, s, i, a, r, l] of [
            [-5.542, 13.452, -1.309, "cerise", .196, !1, !0],
            [-6.001, 14.809, .983, "orange", .612],
            [-9.612, 10.042, 2.07, "menthe", .33],
            [-9.174, 10.107, .354, "cerise", .145],
            [-9.626, 7.11, -.88, "citron", .442],
            [-9.517, 2.483, .6, "pils", .091, !0],
            [-9.265, .441, 2.53, "orange", .65],
            [-9.144, -6.024, 2.44, "source", .437],
            [-9.113, -13.266, -.307, "orange", .31],
            [-6.047, -15.424, .619, "pils", .314],
            [-8.514, -15.015, 2.2, "citron", .63],
            [8.805, -11.779, .093, "pils", .083, !0],
            [9.592, -4.263, .463, "cerise", .192],
            [8.988, .201, .322, "menthe", .535],
            [9.157, 7.25, -1.351, "pils", .162],
            [9.469, 9.728, -.115, "orange", .537],
            [9.762, 13.991, 1.569, "cerise", .292, !0],
            [7.019, 15.399, .624, "pils", .265],
            [-.911, 15.348, 1.371, "pils", .38]
        ]) ee(o, t, c, e, n, s, i, l, a, r);
    for (const [e, n, s, i, a, r] of [
            [-6.97, 13.789, 1.168, "pils", !0, !0],
            [-6.629, 14.112, .311, "source", !1, !0],
            [-10.161, 9.092, -2.41, "menthe"],
            [-9.756, 8.512, -.347, "pils", !0],
            [-9.661, 7.416, 1.217, "pils"],
            [-10.152, 2.794, 2.419, "pils", !0],
            [-9.993, -1.149, -2.967, "source"],
            [-9.35, -4.98, 2.95, "menthe"],
            [-9.683, -12.67, -2.805, "pils"],
            [-6.125, -15.184, 1.274, "citron"],
            [9.057, -11.085, -1.292, "pils"],
            [8.991, -11.249, 1.493, "pils", !0],
            [9.739, -4.441, -2.239, "source"],
            [9.469, 1.379, .718, "pils"],
            [9.284, 5.586, 1.793, "pils"],
            [9.512, 9.982, .007, "orange"],
            [10.017, 10.164, 1.683, "menthe", !0],
            [.004, 15.695, -2.933, "source"]
        ]) {
        const l = se(t, c, r ?? !1, i);
        Go(o, l, e, 0, n, s, a ? 0 : M0 * .5 + .013 * c()), V4(l)
    }
}

function v7(o, t) {
    y7(o, t), z7(o, t), Jc(o, t), t7(o, t), n7(o, t), b7(o, t), k7(o, t)
}
const M7 = [
        [
            [70, 54],
            [114, 29, 100, -13, 70, 6],
            [38, 27, 42, 87, 18, 106],
            [-8, 126, -6, 86, 17, 89],
            [39, 92, 55, 120, 75, 97]
        ],
        [
            [112, 74],
            [107, 45, 68, 78, 73, 99],
            [81, 121, 108, 76, 113, 61]
        ],
        [
            [113, 61],
            [105, 80, 87, 136, 135, 88]
        ],
        [
            [168, 107],
            [173, 86, 192, 18, 208, 2],
            [218, -7, 222, 1, 218, 14],
            [206, 54, 201, 87, 211, 108],
            [225, 66, 259, -4, 283, 4]
        ],
        [
            [201, 24],
            [187, 22, 166, 43, 163, 57]
        ],
        [
            [273, 58],
            [257, 45, 228, 88, 242, 104],
            [258, 117, 287, 67, 274, 58],
            [264, 52, 264, 95, 299, 68]
        ],
        [
            [323, 72],
            [337, 42, 305, 56, 293, 84],
            [279, 119, 315, 112, 344, 79]
        ],
        [
            [385, 19],
            [349, 66, 307, 157, 376, 83]
        ],
        [
            [337, 53],
            [362, 50, 383, 46, 407, 48]
        ],
        [
            [387, 59],
            [347, 126, 386, 122, 426, 58]
        ],
        [
            [426, 58],
            [416, 82, 393, 136, 449, 78]
        ],
        [
            [440, 89],
            [459, 61, 462, 44, 449, 51],
            [435, 61, 459, 71, 474, 59],
            [466, 72, 448, 129, 492, 94]
        ],
        [
            [483, 102],
            [489, 91, 497, 72, 502, 60]
        ],
        [
            [488, 96],
            [510, 68, 544, 35, 530, 74],
            [513, 111, 526, 116, 553, 86]
        ],
        [
            [549, 87],
            [590, 79, 589, 45, 565, 59],
            [529, 85, 543, 137, 603, 85]
        ]
    ],
    P4 = [
        [
            [-67, -9],
            [-121, -11, -165, 62, -99, 91],
            [-89, 95, -80, 93, -75, 92]
        ],
        [
            [-67, -9],
            [-104, 33, -105, 65, -51, 87]
        ],
        [
            [-162, 94],
            [-131, 65, -93, 115, -39, 84]
        ],
        [
            [-158, 107],
            [-120, 84, -94, 131, -40, 95]
        ]
    ];

function q7(o) {
    const t = new Jn,
        c = (n, s) => new x2(-10.04, 4.91 - .01385 * s, 6.43 - .01385 * n);
    let e = c(...o[0]);
    for (const [n, s, i, a, r, l] of o.slice(1)) {
        const f = c(r, l);
        t.add(new L4(e, c(n, s), c(i, a), f)), e = f
    }
    return t
}

function j7(o, t) {
    const c = t.mat("rubber", 2957087),
        e = t.mat("iron", 4666932),
        n = t.mat("ceramic", 10914931);

    function s(m, h, k, y) {
        t.rod(o, "iron", 5718070, m, h, k, 8).material = y
    }

    function i(m, h, k, y, v = 7) {
        const z = new qt(new wn(m, y, h, v, !1), k);
        z.userData.noShadow = !0, o.add(z)
    }
    const a = t.mat("iron", 6444104, {
            map: "/surface/iron.webp",
            normalMap: "/surface/iron-n.webp",
            size: 1.55,
            repeat: !0
        }),
        r = (...m) => {
            t.box(o, "iron", 6707525, ...m).material = a
        };
    for (const m of [3.36, 3.98, 4.67]) r(-10.306, m, 3.32, .055, .038, 10.99), r(-10.322, m - .024, 3.32, .026, .021, 10.99);
    for (let m = 0; m < 11; m++) {
        const h = 8.6 - m * 1.058;
        r(-10.37, 4.001, h, .052, 1.58, .054);
        for (const k of [3.385, 4.677]) s([-10.631, k, h], [-10.305, k, h], .021, e);
        r(-10.51, 3.272, h, .244, .065, .132)
    }
    const l = t.mat("light", 16716865, {
            finish: 32,
            emission: 15.4
        }),
        f = t.mat("light", 720883, {
            finish: 33,
            emission: 12.9
        }),
        x = t.mat("steel", 9664609);
    for (const [m, h] of [...P4, ...M7].entries()) {
        const k = q7(h),
            y = m < P4.length ? f : l,
            v = Math.ceil(k.getLength() * 25) + 12;
        i(k, .021, y, v, 10);
        const z = k.getLength(),
            j = Math.max(2, Math.ceil(z / .52));
        for (let $ = 0; $ < j; $++) {
            const S = k.getPointAt($ / (j - 1)),
                {
                    x: T,
                    y: Y,
                    z: A
                } = S,
                P = $ === 0 || $ === j - 1;
            s([T - .238, Y, A], [T - .025, Y, A], P ? .016 : .008, c), s([T - .189, Y, A], [T - .055, Y, A], P ? .026 : .014, n), s([T - .054, Y, A], [T - .02, Y, A], .023, x);
            const X = Y < 3.68 ? 3.36 : Y > 4.32 ? 4.67 : 3.98;
            if (s([T - .255, Y, A], [T - .255, X, A], .009, e), !P) continue;
            const B = new L4(new x2(T - .21, Y, A), new x2(T - .39, Y - .23, A), new x2(-10.48, 3.12, A + .31), new x2(-10.42, 3.24, A + .4));
            i(B, .0085, c, 15)
        }
    }
    const u = t.mat("steel", 2760989),
        b = t.mat("bronze", 8675646),
        d = t.mat("light", 16763527, {
            emission: 6.7,
            finish: 18
        }),
        p = t.mat("light", 9627135, {
            emission: 5.8,
            finish: 18
        });
    for (const [m, h] of [
            [8.81, d],
            [5.3, null],
            [2.25, null],
            [-.95, d],
            [-3.38, null],
            [-6.2, null],
            [-9.5, p]
        ]) {
        const v = (z, j, $, S) => s([-10.396, 2.566 + j, m], [-10.396, 2.566 + $, m], z, S);
        v(.104, .012, .104, u), v(.118, .003, .018, b), v(.099, -.003, .003, u), v(.084, -.014, 0, h || n);
        for (let z = 0; z < 6; z++) {
            const j = z * Math.PI / 3,
                $ = -10.396 + .108 * Math.sin(j),
                S = m + .108 * Math.cos(j);
            s([$, 2.566 + .003, S], [$, 2.566 - .001, S], .0042, x)
        }
    }
    for (const m of [-1.6, 2.1, 7.41]) {
        r(-10.425, 3.397, m, .175, .273, .44);
        for (let h = 0; h < 8; h++) r(-10.331, 3.397, m + .03 * h - .105, .023, .158, .012)
    }
}

function $7(o, t) {
    const e = (r, l, f, x, u, b = {}) => {
            const d = t.box(o, r, l, ...u);
            return d.material = t.mat(r, l, {
                map: "/surface/" + f + ".webp",
                normalMap: "/surface/" + f + "-n.webp",
                size: x,
                repeat: !0,
                ...b
            }), d
        },
        n = (...r) => t.box(o, ...r),
        s = (...r) => t.rod(o, ...r);
    e("deckTile", 10724763, "tile", 1.8, [-8.35, -.081, 18.9, 2.4, .162, 4.8], {
        pitch: 0
    }), e("plaster", 9933196, "damaged", 3.3, [-8.35, 2.845, 18.965, 2.72, .17, 4.93]);
    for (const r of [-1, 1]) {
        const l = -8.35 + 1.2 * r;
        e("plaster", 9665894, "damaged", 3.3, [l + .084 * r, 1.39, 18.944, .168, 2.78, 4.9]), e("ceramic", 10928825, "lagoon", 1.65, [l - .02 * r, .78, 18.944, .049, 1.56, 4.9], {
            pitch: 0
        });
        for (const [f, x, u] of [
                [.06, .115, 1913916],
                [1.458, .089, 1267035],
                [1.554, .027, 15109217]
            ]) n("ceramic", u, l - .05 * r, f, 18.944, .045, x, 4.9);
        for (const f of [16.68, 19.89, 21.13]) {
            e("iron", 4410183, "iron", 1.2, [l - r * .077, 1.37, f, .091, 2.81, .131]);
            for (const x of [.23, 1.64, 2.49]) s("steel", 10122073, [l - r * .107, x, f], [l - r * .129, x, f], .017, 6)
        }
        for (const f of [0, .13, .25]) {
            const x = l - r * (.23 + f);
            s("iron", 9200209, [x, 2.622, 16.51], [x, 2.622, 21.32], f === 0 ? .077 : .035, 12);
            for (let u = 0; u < 4; u++) {
                const b = 16.78 + 1.38 * u;
                s("metal", 4736065, [x, 2.622, b], [x, 2.622, b + .047], f === 0 ? .086 : .046, 12)
            }
        }
    }
    for (const r of [-1, 1]) {
        const l = -8.35 + r * .75;
        s("brass", 10122073, [l, 2.434, 20.892], [l, 2.759, 20.892], .009, 9), n("iron", 3419692, l, 2.727, 20.892, .064, .03, .063)
    }
    n("iron", 3682095, -8.35, 2.383, 20.893, 1.399, .426, .094);
    for (const r of [2.171, 2.592]) n("brass", 10122073, -8.35, r, 20.882, 1.4, .016, .105);
    n("paint", 2711648, -8.35, 2.38, 20.947, 1.216, .282, .024);
    for (const r of [-1, 1])
        for (const l of [2.297, 2.467]) s("brass", 10122073, [-8.35 + r * .56, l, 20.961], [-8.35 + r * .56, l, 20.967], .007, 7);
    const a = new qt(new to(1.356, .398), t.mat("light", 16777215, {
        map: "/nocturne/way-marees.webp",
        emission: .85
    }));
    a.position.set(-8.35, 2.383, 20.844), a.rotation.y = Math.PI, o.add(a);
    for (const r of [17.12, 19.312]) {
        n("paint", 5068368, -8.35, 2.662, r, 1.14, .161, .219);
        const l = s("light", 16747385, [-8.35 - .492, 2.538, r], [-8.35 + .492, 2.538, r], .027, 12);
        l.material = t.mat("light", 16738391, {
            emission: 5.74,
            finish: r > 19 ? 32 : 18
        });
        for (const f of [-.49, .49]) n("ceramic", 7497302, -8.35 + f, 2.563, r, .066, .132, .093);
        for (let f = 0; f < 13; f++) n("metal", 6969928, -8.35 - .45 + f * .075, 2.488, r, .006, .007, .21)
    }
}
const A7 = {
    hall5: M5,
    basin5: ms,
    diner: jc,
    flipper: S6,
    detritus: v7,
    tubes: j7,
    transfer: $7
};

function S7(o, t) {
    const c = new oe,
        e = new yo,
        n = Cn();
    return e.name = o, c.add(e), t(e, n), c.updateMatrixWorld(!0), {
        batches: Array.from(Qn(c), i => In(i)),
        blockers: n.blockers
    }
}

function F7() {
    const o = [],
        t = [],
        c = {};
    for (const [n, s] of Object.entries(A7)) {
        const i = S7(n, s);
        for (const a of i.blockers) t.push({
            ...a,
            x: a.x + Nn,
            z: a.z + Zn
        });
        c[n] = i.batches.reduce((a, r) => a + r.geometry.index.count / 3, 0), o.push(...i.batches)
    }
    const e = Vn(o);
    return {
        batches: o,
        blockers: t,
        summary: c,
        lighting: e
    }
}
export {
    F7 as nocturneBatches
};