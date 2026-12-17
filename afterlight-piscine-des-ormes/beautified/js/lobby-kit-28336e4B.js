import {
    k as Rt,
    j as Pt,
    g as Tt,
    G as St,
    D as yt,
    d as Bt,
    i as Ht,
    o as Ut,
    p as Dt,
    V as _t,
    q as Et,
    L as Ft,
    s as Kt,
    P as Ot,
    b as Wt,
    l as ut
} from "./geometry-DDkuJxGa.js";
import {
    z as Z,
    D as Lt,
    o as rt,
    y as bt,
    f as q,
    u as vt,
    E as st,
    j as tt,
    M as Jt,
    ah as Qt,
    q as Nt,
    h as te,
    B as ee
} from "./teaching-D_acCtQJ.js";
const {
    sin: Mt,
    cos: qt
} = Math, ht = [-1, 1], $e = (o, a) => Array.from({
    length: o
}, (n, e) => a(e / o, e)), je = (o, a) => a[Math.floor(o() * a.length)], Ge = (o, a, n) => a + (n - a) * o(), $t = q(13539410, "brass"), ze = q(10196093, "steel"), Ae = q(4080704, "iron"), ke = q(8668978, "rust"), ct = q(2697251, "iron"), Pe = q(11432e3, "wood"), Se = q(16777215, "ticket"), Be = q(16777215, "bead"), F = (o, a, n, e, t = 3) => (s, r) => [(o + t + (n - 2 * t) * s) / 2048, 1 - (a + e - t - (e - 2 * t) * r) / 2048], Vt = {
    G: F(0, 640, 1024, 448),
    D: F(1024, 640, 1024, 448),
    front: F(0, 1088, 672, 960),
    back: F(672, 1088, 672, 960),
    drink: F(1344, 1088, 704, 384),
    movie: F(1344, 1472, 704, 228),
    wrap: F(1344, 1700, 704, 348)
};

function se(o, a) {
    const n = {
            map: "/theatre/seats.webp",
            normalMap: "/theatre/seats-n.webp"
        },
        e = "/theatre/seats-print.webp",
        t = (s, r) => o.mat(s, 16777215, r);
    switch (a) {
        case "lacquer":
            return t("wood", {
                ...n,
                roughness: .373,
                bump: .91
            });
        case "rubbed":
            return t("wood", {
                ...n,
                roughness: .239,
                bump: .68
            });
        case "oxide":
            return t("wood", {
                ...n,
                roughness: .439,
                bump: .94
            });
        case "chalk":
            return t("wood", {
                ...n,
                roughness: .55,
                bump: .98
            });
        case "wetLacquer":
            return t("wood", {
                ...n,
                roughness: .182,
                bump: .814
            });
        case "edge":
            return t("wood", {
                ...n,
                roughness: .394,
                bump: .87
            });
        case "tear":
            return t("wood", {
                ...n,
                roughness: .712,
                bump: .985
            });
        case "number":
            return t("brass", {
                map: e,
                roughness: .353,
                metalness: .43
            });
        case "ticket":
            return t("paper", {
                map: e,
                side: 2
            });
        case "film":
            return t("plastic", {
                map: e,
                roughness: .247,
                side: 2
            });
        case "waste":
            return t("paper", {
                side: 2
            });
        case "bead":
            return t("bead", {
                transparent: !0,
                opacity: .44,
                roughness: .05
            });
        case "brass":
            return t("brass", {
                roughness: .38
            });
        default:
            return t(a)
    }
}

function dt(o, a, n, e, t) {
    const s = e.map(([i, f, p]) => [i, f, -t * .5, p]),
        r = e.map(([i, f, p]) => [i, f, t * .5, p]),
        u = e.length > 4 && e.some(([i, f], p) => {
            const [g, h] = e[(p + 1) % e.length], [x, M] = e[(p + 2) % e.length];
            return (g - i) * (M - h) - (h - f) * (x - g) < 0
        }) && Rt.triangulateShape(e.map(([i, f]) => new Pt(i, f)), []);

    function m(i, f) {
        if (!u) {
            f && i.reverse(), o.polygon(a, n, i, i.map(([h, x]) => [h, x]));
            return
        }
        const p = o.stock(n.finish),
            g = i.map(h => o.vertex(p, a, h, n.color, h));
        for (const [h, x, M] of u) p.faces.push(g[h], g[f ? M : x], g[f ? x : M])
    }
    for (let i = 0; i < e.length; i++) {
        const f = (i + 1) % e.length;
        o.polygon(a, n, [s[i], s[f], r[f], r[i]], [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1]
        ])
    }
    m(r), m(s, !0)
}

function Xt(o, a, n, e, t, s, r, c, u) {
    const m = e - r * .5,
        i = e + r * .5,
        f = t - c * .5,
        p = t + c * .5;
    dt(o, Z(a, 0, 0, s), n, [
        [m, f, .79],
        [i, f, .79],
        [i, p],
        [m, p]
    ], u)
}

function mt(o, a, n) {
    const e = o * .5,
        t = a * .5;
    return [
        [-e + n, -t],
        [e - n, -t],
        [e, -t + n],
        [e, t - n],
        [e - n, t],
        [-e + n, t],
        [-e, t - n],
        [-e, -t + n]
    ]
}

function Yt(o, a, n, e, t, s, r = 0) {
    const c = Lt(a, e, t);
    if (r > 1) rt(o, c, ct, [
        [1.27 * s, -.36 * s],
        [1.27 * s, .12 * s],
        [1.13 * s, .21 * s],
        [.84 * s, .21 * s]
    ], 10), rt(o, c, n, [
        [s, .11 * s],
        [s, .46 * s],
        [.81 * s, .68 * s],
        [.43 * s, .79 * s]
    ], 12), bt(o, c, n, .43 * s, .79 * s, 12), Xt(o, Z(c, 0, .785 * s, 0, .79), ct, 0, 0, 0, 1.26 * s, .081 * s, .17 * s);
    else {
        const u = r ? 8 : 6,
            m = r ? [
                [s, -.42 * s],
                [.93 * s, .33 * s],
                [.76 * s, .5 * s]
            ] : [
                [s, -.51 * s],
                [.76 * s, .43 * s]
            ];
        rt(o, c, n, m, u), bt(o, c, n, .76 * s, m.at(-1)[1], u)
    }
}

function De(o, a, n, e = 1, t = 0, s = 16777215, r = 0, c = -.764) {
    const u = F(n % 8 * 256, 128 * (n >> 3), 256, 128, 0),
        m = e * .0447,
        i = e * .0237,
        f = Z(a, 0, 0, 0, 0, 0, r),
        p = (k, L, U) => [k, L, U + c * k * k, 1],
        g = t > 1 ? 40 : t ? 24 : 16,
        h = q(s, "number"),
        x = (k, L, U) => p(m * qt(tt * k) * L, i * Mt(tt * k) * L, U),
        M = t ? [
            [1, -.002],
            [1, .0025],
            [.975, .0034]
        ] : [
            [1, -.003],
            [.975, .0033]
        ];
    o.patch(f, $t, g, M.length - 1, (k, L, U, ot) => x(k, ...M[ot]), vt, !1, 1);
    const H = o.stock(h.finish),
        C = M.at(-1)[1],
        R = o.vertex(H, f, [0, 0, C], h.color, u(.5, .5));
    for (let k = 0; k < g; k++) {
        const L = k / g,
            U = o.vertex(H, f, x(L, .975, C), h.color, u(.5 + .466 * qt(tt * L), .5 + .465 * Mt(tt * L)));
        H.faces.push(R, U, R + 1 + (k + 1) % g)
    }
    if (t || n % 3 === 0) {
        const k = q(n === 0 ? 6768690 : 10383935, "brass"),
            L = t === 2 ? .00134 : 94e-5;
        o.patch(f, k, g, 2, (U, ot, wt, b) => x(U, 1.016 - .054 * b, C - 53e-5 + L * (b === 1 ? 1 : b === 0 ? -.63 : 0)), vt, !1, 1)
    }
    if (t)
        for (const k of ht) {
            const L = p(m * .788 * k, 0, .0036);
            Yt(o, f, t > 1 ? $t : ct, L, [0, 0, 1], .00355 * e, t)
        }
}

function Le(o, a, n, e) {
    const t = st(n).normalize(),
        s = t.clone().cross(st(e)).normalize(),
        r = s.clone().cross(t);
    return new Tt().makeBasis(t, r, s).setPosition(...a.slice(0, 3)).premultiply(o)
}
const oe = 3072,
    ne = 2048,
    ae = {
        times: [0, 0, 512, 704],
        order: [512, 0, 512, 704],
        notice: [1024, 0, 512, 704],
        poster: [1536, 0, 512, 704],
        cutting: [2048, 0, 512, 704],
        ledger: [2560, 0, 512, 704],
        pool: [0, 704, 512, 384],
        plunge: [512, 704, 512, 384],
        chimney: [1024, 704, 512, 384],
        birds: [1536, 704, 512, 384],
        can: [2048, 704, 384, 384],
        watch: [2432, 704, 384, 384],
        label: [2816, 704, 256, 192],
        return: [2816, 896, 256, 192],
        up: [0, 1088, 1024, 256],
        back: [1024, 1088, 1024, 256],
        jury: [2048, 1088, 1024, 256],
        exit: [0, 1344, 1024, 256],
        vu: [1024, 1344, 448, 256],
        clock: [1472, 1344, 256, 256],
        intercom: [1728, 1344, 512, 256],
        spool: [2240, 1344, 448, 256],
        bande: [2688, 1344, 384, 256],
        film: [0, 1600, 1024, 256],
        ticket: [0, 1856, 1024, 192],
        slips: [1024, 1600, 512, 448],
        channel: [1536, 1600, 512, 448],
        console: [2048, 1600, 1024, 448]
    },
    et = Math.PI,
    it = .5 * et,
    Ve = 2 * et,
    re = 2302239,
    Xe = 2368288,
    Ye = 3944488,
    Ce = 11569741,
    ce = 11971732,
    Ie = 7815467,
    Ze = 6255972,
    Re = 7942953,
    Te = 13022861,
    He = 5327676,
    ft = -5.03,
    jt = -154.24,
    {
        cos: ue,
        sin: lt,
        max: pt,
        abs: Gt
    } = Math;

function zt(o, a = 0, n = 0, e = 0, t = 0) {
    const s = new St;
    return s.position.set(a, n, e), s.rotation.set(0, t, 0, "YXZ"), o.add(s), s
}

function O(o, a, n, e = 0, t = 0, s = 0) {
    const r = new Bt(a, n);
    return r.position.set(e, t, s), o.add(r), r
}

function Ue(o) {
    return o.userData.noShadow = !0, o
}

function gt(o, a, n, e) {
    const t = new Wt;
    return t.setAttribute("position", new ut(o, 3)), t.setAttribute("uv", new ut(n, 2)), e && t.setAttribute("color", new ut(e, 3)), a && t.setIndex(a), t.computeVertexNormals(), t
}

function ie(o, a, n) {
    const e = [],
        t = [],
        s = [],
        r = [];
    for (let c = 0; c <= a; c++)
        for (let u = 0; u <= o; u++) {
            const [m, i, f, p, g, h = 1] = n(u / o, c / a, u, c);
            if (e.push(m, i, f), s.push(p, g), typeof h == "number" ? r.push(h, h, h) : r.push(...h), u === o || c === a) continue;
            const x = e.length / 3 - 1,
                M = x + o + 1;
            t.push(x, x + 1, M, M, x + 1, M + 1)
        }
    return gt(e, t, s, r)
}

function Ct(o, a, n) {
    const [e, t, s, r] = ae[o];
    return [(e + 3 + a * (s - 6)) / oe, 1 - (t + 3 + (1 - n) * (r - 6)) / ne]
}

function fe(o, a) {
    const {
        uv: n
    } = o.attributes;
    for (let e = 0; e < n.count; e++) n.setXY(e, ...Ct(a, n.getX(e), n.getY(e)));
    return o
}

function _e(o, a) {
    const {
        box: n,
        mat: e
    } = a, t = a.rng(431689), s = zt(o, 0, ft, jt), r = b => b[Math.floor(t() * b.length)], c = (b, l) => b + (l - b) * t(), u = (b, l, d, $, w, v = 0, y = 0) => a.block(b, l + jt, d, $, v, y + ft, w + ft), m = e("paper", 16777215, {
        map: "/theatre/booth-archive.webp",
        side: yt,
        roughness: .5
    }), i = e("paper", 16511193, {
        map: "/theatre/booth-archive.webp",
        side: yt
    });

    function f(b, l, d, $, w, v = {}) {
        const y = "/theatre/booth-" + d;
        return e(b, l, {
            map: y + ".webp",
            normalMap: y + "-n.webp",
            size: $,
            bump: w,
            repeat: !0,
            ...v
        })
    }

    function p(b, l, d, $, w, v, y = 8) {
        const j = a.rod(b, l, d, $, w, v, y);
        return v > .012 && (l === "iron" || l === "pipe" || l === "metal" || l === "rust" || l === "brass" ? j.material = f(l, d, "scale", v < .027 ? .42 : .652, l === "brass" ? .43 : .84) : l === "wood" && (j.material = f(l, 15124888, "lacquer", 1.34, .59))), j
    }

    function g(b, l, d, $, w, v, y, j, G, V = 0) {
        const A = n(b, l, d, $, w, v, y, j, G, V);
        return A.material = f(l, d, "scale", .673, .82), A
    }

    function h(b, l) {
        return fe(b, l)
    }

    function x(b, l, d, $, w, v, y, j = !1) {
        const G = j ? new Kt(v / 2, 36) : new Ot(v, y);
        return O(b, h(G, l), m, d, $, w)
    }

    function M(b, l, d, $, w, v, y, j = .009, G = 6) {
        const V = t() * 24,
            A = t() - .5,
            _ = ie(G, G, (B, D, I, T) => {
                const J = Gt(B - .5) * 2,
                    z = Gt(D - .5) * 2,
                    P = t(),
                    X = lt(B * 16 + V + D) * .04 + lt(D * 12 + V + B * 2) * .028,
                    S = pt(0, (pt(0, B * 2 - 1) ** 5 + .02) * (1 - D) ** 3 + J ** 7 * .31 * (.5 + A) + z ** 6 * (B + .13) * .29 + (.09 + X) + P * .033),
                    Y = I === 0 || I === G ? P * j * .18 : 0,
                    E = T === 0 || T === G ? P * j * .21 : 0;
                return [(B - .5) * v + Y, (D - .5) * y + E, S * j, ...Ct(l, B, D), .93 + .065 * P]
            });
        return O(b, _, i, d, $, w)
    }

    function H(b, l, d, $, w, v, y, j = 0, G = .009, V = 6) {
        const A = M(b, l, d, $, w, v, y, G, V);
        return A.rotation.set(-it, j, 0, "YXZ"), A
    }

    function C(b, l, d, $, w, v, y, j = 16, G = {}) {
        const V = new Ft(y.map(([A, _]) => new Pt(A, _)), j);
        return O(b, V, e(l, d, G), $, w, v)
    }

    function R(b, l, d, $, w, v = 16, y = 6) {
        const j = new Dt($.map(G => new _t(...G)));
        return O(b, new Et(j, v, w, y, !1), e(l, d))
    }

    function k(b, l, d, $, w, v, y, j, G, V, A = 3, _ = {}) {
        const B = [],
            D = [],
            I = [],
            T = 4 * (A + 1);

        function J(z, P) {
            const X = pt(4e-4, G - P),
                S = y * .5 - P - X,
                Y = j * .5 - P - X;
            for (let E = 0; E < 4; E++)
                for (let K = 0; K <= A; K++) {
                    const Q = (E + K / A) * it,
                        nt = (E < 2 ? S : -S) + lt(Q) * X,
                        N = (E === 0 || E === 3 ? Y : -Y) + ue(Q) * X;
                    B.push(nt, z, N), D.push(nt, N)
                }
        }
        for (const [z, P] of V) J(z, P);
        for (let z = 0; z < V.length - 1; z++)
            for (let P = 0; P < T; P++) {
                const X = z * T + P,
                    S = z * T + (P + 1) % T;
                I.push(X, S, X + T, S, S + T, X + T)
            }
        for (const z of [!1, !0]) {
            const [P, X] = V[z ? V.length - 1 : 0], S = B.length / 3;
            J(P, X);
            for (let Y = 1; Y < T - 1; Y++) z ? I.push(S, S + Y, S + Y + 1) : I.push(S, S + Y + 1, S + Y)
        }
        return O(b, gt(B, I, D), e(l, d, _), $, w, v)
    }

    function L(b, l, d, $, w, v, y = 2.2, j = .82) {
        const G = O(b, new Ut(v, 12, 7), e("light", l, {
            emission: y
        }), d, $, w);
        return G.scale.y = j, G
    }

    function U(b, l, d, $, w = .005, v = !0) {
        const y = zt(b, l, d, $);
        return v && (y.rotation.x = it), p(y, "metal", ce, [0, -2e-4, 0], [0, w * .29, 0], w, 8), n(y, "iron", re, 0, w * .299, 0, 1.66 * w, 32e-5, .22 * w, c(-et, et)), y
    }

    function ot(b, l, d, $, w, v, y, j, G, V = 0, A = "iron", _ = .81, B = .52) {
        const D = n(b, l, d, $, w, v, y, j, G, V),
            I = _ * (.9 + .04 * Math.floor(6 * t()));
        return A === "iron" ? D.material = f(l, d, "scale", I, .74, {
            roughness: B
        }) : A === "lacquer" ? D.material = f(l, d, "lacquer", I, .72, {
            roughness: B
        }) : D.material = e(l, d, {
            map: "/surface/" + A + ".webp",
            normalMap: "/surface/" + A + "-n.webp",
            size: I,
            repeat: !0,
            roughness: B
        }), t() < .5 && (D.rotation.y += et), D
    }

    function wt(b, l, d, $, w, v, y, j, G, V = 1) {
        const A = [],
            _ = [],
            B = [],
            D = [];
        for (let I = 0; I < j; I++) {
            const T = w * (t() - .5),
                J = v * (t() - .5),
                z = A.length / 3,
                P = c(-.5, .5),
                X = y * (.17 + .83 * t() ** 2),
                S = new Ht(r(G)),
                Y = t() * .33 + .09,
                E = X * c(.01, .17);
            for (const [K, Q, nt, N] of [
                    [-1, -Y, 0, .81],
                    [-.54, Y, .3, 1],
                    [.42, Y * .64, 1, .97],
                    [1, -.12, .52, .67],
                    [.29, -Y, .15, .7]
                ]) A.push(T + X * (K * V - Q * P), J + X * (Q + K * P), nt * E), _.push(K, Q), B.push(S.r * N, S.g * N, S.b * N);
            D.push(z, z + 4, z + 1, z + 4, z + 2, z + 1, z + 4, z + 3, z + 2)
        }
        return O(b, gt(A, D, _, B), e("matte", 16777215, {
            side: 2
        }), l, d, $)
    }
    return {
        root: s,
        mat: e,
        box: n,
        stockBox: g,
        rod: p,
        finish: f,
        R: t,
        pick: r,
        between: c,
        block: u,
        print: x,
        art: h,
        photo: m,
        sheet: M,
        loose: H,
        lathe: C,
        cable: R,
        casting: k,
        glow: L,
        screw: U,
        distressed: ot,
        flecks: wt
    }
}
const le = 3072,
    pe = 2048,
    be = {
        caisse: [0, 0, 2304, 400],
        sold: [2304, 0, 768, 400],
        tariff: [0, 400, 640, 928],
        plan: [640, 400, 640, 928],
        croquis: [1280, 400, 512, 720],
        tally: [1792, 400, 512, 720],
        crest: [2304, 400, 768, 928],
        costumes: [1280, 1120, 1024, 208],
        trunk: [0, 1328, 768, 336],
        props: [768, 1328, 768, 336],
        billets: [1536, 1328, 448, 168],
        control: [1536, 1496, 448, 168],
        tag: [1984, 1328, 320, 336],
        serial: [2304, 1328, 768, 154],
        dial: [2304, 1482, 768, 182],
        scales: [0, 1664, 1536, 384],
        silk: [1536, 1664, 640, 384],
        powder: [2176, 1664, 384, 384],
        tin: [2560, 1664, 512, 208],
        return: [2560, 1872, 512, 176]
    },
    he = (o, a = 3) => {
        const [n, e, t, s] = be[o];
        return (r, c) => [(n + a + (t - 2 * a) * r) / le, 1 - (e + s - a - (s - 2 * a) * c) / pe]
    },
    {
        sin: At,
        cos: kt,
        PI: W,
        max: me,
        min: xt
    } = Math,
    at = -2.69,
    Ee = q(8794920, "paint"),
    Fe = q(6957600, "wood"),
    Ke = q(2708555, "paint"),
    Oe = q(1785918, "iron"),
    We = q(13217410, "paint"),
    Je = q(11507315, "waste"),
    Qe = q(7885368, "wood"),
    Ne = q(5519142, "wood"),
    ts = q(3548704, "wood"),
    es = q(14989672, "brass"),
    ge = q(9201986, "bronze"),
    ss = q(2040096, "rubber"),
    os = q(3156514, "rubber"),
    ns = q(9418148, "pane"),
    as = q(11768933, "textile"),
    rs = q(9973287, "textile"),
    de = [0, 0, 1],
    cs = [0, 1, 0],
    us = (o, a) => Array.from({
        length: o + 1
    }, (n, e) => a(e / o, e)),
    xe = (o, a, n, e, t = 0, s = 0) => Z(o, a, n, e, t, -W / 2, s);

function we(o, a) {
    const n = "/theatre/lobby-print.webp",
        e = "/theatre/lobby-print-n.webp",
        t = (r, c) => o.mat(r, 16777215, c),
        s = (r, c, u, m = 0) => t(r, {
            map: "/surface/" + r + ".webp",
            normalMap: "/surface/" + r + "-n.webp",
            repeat: !0,
            roughness: c,
            bump: u,
            side: m
        });
    switch (a) {
        case "panel":
        case "flyer":
            return t(a === "flyer" ? "paper" : "wood", {
                map: "/theatre/lobby-board.webp",
                normalMap: "/theatre/lobby-board-n.webp",
                bump: .852,
                roughness: a === "flyer" ? .775 : .589,
                side: a === "flyer" ? 2 : 0
            });
        case "proof":
            return t("paper", {
                map: "/theatre/proofs.webp",
                roughness: .36,
                side: 2
            });
        case "costume":
        case "quill":
            return t("fabric", {
                map: "/theatre/lobby-weave.webp",
                normalMap: "/theatre/lobby-weave-n.webp",
                roughness: a === "quill" ? .47 : .706,
                metalness: a === "quill" ? .21 : .06,
                bump: .89,
                alphaTest: .49,
                side: 2
            });
        case "screen":
            return t("paint", {
                map: n,
                normalMap: e,
                bump: .85,
                roughness: .48,
                metalness: .065
            });
        case "bill":
            return t("paper", {
                map: n,
                normalMap: e,
                bump: .526,
                roughness: .81,
                side: 2
            });
        case "brocade":
            return t("fabric", {
                map: n,
                normalMap: e,
                bump: .81,
                roughness: .52,
                metalness: .18,
                side: 2
            });
        case "planks":
            return s("wood", .66, .84);
        case "textile":
            return s("fabric", .884, .71, 2);
        case "pane":
            return t("glass", {
                roughness: .195,
                opacity: .31,
                side: 2
            });
        case "splint":
            return t("iceglass", {
                roughness: .274,
                opacity: .62,
                side: 2
            });
        case "mercury":
            return t("metal", {
                map: "/theatre/lobby-silver.webp",
                roughness: .288,
                metalness: .613
            });
        case "pilot":
            return t("light", {
                emission: 2.6
            });
        case "filament":
            return t("light", {
                emission: 2.2
            });
        case "opal":
            return t("iceglass", {
                roughness: .36,
                opacity: .37,
                side: 2
            });
        case "squalor":
        case "mud":
        case "grit":
        case "sweepings":
            return t("paper", {
                map: "/art/litter-" + a + ".webp",
                alphaTest: .39,
                roughness: .92
            });
        case "vellum":
            return t("fabric", {
                roughness: .69,
                side: 2
            });
        default:
            return se(o, a)
    }
}

function is(o, a, n, e, t, s, r, c) {
    const u = new Jt,
        m = new St;
    m.position.set(e, at, t), m.rotation.y = s, m.name = n, u.r = a.rng(r), u.base = Z(Nt, e, at, t, s), u.block = (i, f, p, g, h, x = 0, M = -.035) => {
        const [H, , C] = Qt(u.base, [i, 0, f]);
        a.block(H, C, p, g, x + s, at + M, at + h)
    }, c(u), u.build((i, f) => {
        const p = new Bt(i, we(a, f));
        p.name = n + " · " + f, m.add(p)
    }), o.add(m)
}

function fs(o, a, n = 0) {
    const e = new Map;
    for (const [s, r] of o.parts) e.set(s, r.p.length);
    a();
    let t = 1 / 0;
    for (const [s, r] of o.parts)
        for (let c = 1 + (e.get(s) || 0); c < r.p.length; c += 3) t = xt(t, r.p[c]);
    for (const [s, r] of o.parts)
        for (let c = 1 + (e.get(s) || 0); c < r.p.length; c += 3) r.p[c] += n - t
}

function ls(o, a, n, e, t, s, r, c, u) {
    const m = q(n, "planks"),
        i = Z(a, e, t, s),
        f = o.r(),
        p = o.r(),
        g = [
            [Z(i, 0, 0, u * .5), r, c, 1],
            [Z(i, 0, 0, -u * .5, W), r, c, .85],
            [Z(i, r * .5, 0, 0, W * .5), u, c, .84],
            [Z(i, -r * .5, 0, 0, -W * .5), u, c, .84],
            [xe(i, 0, c * .5, 0), r, u, 1.04],
            [Z(i, 0, -c * .5, 0, 0, W * .5), r, u, .68]
        ];
    for (const [h, x, M, H] of g) o.patch(h, m, 1, 1, (C, R) => [(C - .5) * x, (R - .5) * M, 0, H * (.8 + .2 * R)], (C, R) => [f + (x > M ? x * C : M * R), p + (x > M ? M * R : x * C)])
}

function ps(o, a, n, e, t, s, r) {
    const c = st(t).sub(st(e));
    Xt(o, Lt(a, e, c.toArray()), n, 0, c.length() * .5, 0, s, c.length(), r)
}

function bs(o, a, n, e, t, s, r = 8) {
    te(o, a, n, [e, t], s, r)
}

function ye(o, a, n, e, t, s = 14) {
    rt(o, a, n, [
        [e, 0, .68],
        [e, t]
    ], s), bt(o, a, n, e, t, s)
}

function hs(o, a, n, e, t, s = 16) {
    ye(o, Z(a, 0, 0, 0, 0, W / 2), n, e, t, s)
}

function It(o, a = 16777215, n = !1) {
    return q(a, Vt[o] ? "ticket" : n ? "screen" : "bill")
}
const Zt = o => Vt[o] || he(o);

function ve(o, a, n, e, t, s = 16777215) {
    o.patch(a, It(n, s, !0), 1, 1, (r, c) => [(r - .5) * e, (c - .5) * t, 0], Zt(n))
}

function ms(o, a, n, e, t, s = 16777215, r = !0) {
    if (dt(o, Z(a, 0, 0, -.015), ct, mt(e + .02, t + .02, .011), .028), ve(o, a, n, e, t, s), r)
        for (const c of ht)
            for (const u of ht) Yt(o, a, ge, [c * (e * .5 - .015), u * (t * .5 - .013), 0], de, xt(.006, t * .046))
}

function gs(o, a, n, e, t, s = .004, r = 16777215, c = !1) {
    const u = o.r,
        m = tt * u(),
        i = u() < .5 ? 1 : -1,
        f = c ? 9 : 5,
        p = c ? 11 : 6;
    o.patch(a, It(n, r), f, p, (g, h, x, M) => {
        const C = c && M === 0 ? .084 * u() : 0,
            R = me(0, (g - .5) * i + (.5 - h) - .72),
            k = .22 * At(6.8 * g + m) + .13 * kt(3 * g + 5 * h) + .125 * At(13 * g + h) + .094 * u(),
            L = .147 * kt(W * h * 2);
        return [e * (g - .5), t * (h - .5 + C), x === 1 && M === p - 1 ? -6e-4 : s * (.418 + k + L + R * R * 12), .956 - .079 * u()]
    }, Zt(n))
}

function ds(o, a, n, e, t, s, r = .004) {
    const c = xt(r, e * .18, t * .18, s * .23),
        u = mt(e - 2 * c, t - 2 * c, c * .6),
        m = mt(e, t, c * 1.6),
        f = [
            [u, -.5 * s],
            [m, -.5 * s + c],
            [m, .5 * s - c],
            [u, .5 * s]
        ].map(([p, g]) => p.map(([h, x]) => [h, x, g]));
    for (let p = 0; p < 8; p++) o.patch(a, n, 1, 3, (g, h, x, M) => f[M][(p + x) % 8]);
    for (const p of [0, 3]) {
        const g = p ? f[p] : f[p].reverse();
        o.polygon(a, n, g, g.map(h => h.slice(0, 2)))
    }
}

function xs(o, a, n, e, t, s, r = .24, c = 7) {
    const u = o.r,
        m = [];
    for (let i = 0; i <= c; i++) m.push([e * (.5 - i / c), t * (.5 - r * (u() * .57 + u() * .43))]);
    dt(o, a, n, [
        [-e * .5, -t * .5],
        [e * .5, -t * .5], ...m
    ], s)
}

function ws(o, a, n, e, t, s) {
    const r = new Dt(e.map(st));
    for (let c = 0; c <= s; c++) {
        const u = r.getPoint(c / s);
        ee(o, Z(a, u.x, u.y, u.z), n, t, t, t, 6, 3)
    }
}
export {
    ds as $, ie as A, et as B, O as C, it as D, Ve as E, Ie as F, gt as G, jt as H, ft as I, Ce as J, Te as K, Ye as L, Re as M, Ue as N, Ct as O, _e as P, ge as Q, ts as R, Qe as S, ls as T, Je as U, Fe as V, Oe as W, gs as X, bs as Y, de as Z, ye as _, ke as a, xe as a0, Ne as a1, us as a2, rs as a3, ss as a4, Ke as a5, hs as a6, ve as a7, es as a8, as as a9, We as aa, ps as ab, ns as ac, ms as ad, os as ae, xs as af, he as ag, ws as ah, Ee as ai, cs as aj, fs as ak, is as al, ht as b, $t as c, Vt as d, dt as e, Yt as f, Xt as g, ct as h, Pe as i, De as j, Le as k, Ae as l, mt as m, Se as n, se as o, je as p, zt as q, Ge as r, $e as s, ze as t, re as u, Ze as v, Be as w, ce as x, He as y, Xe as z
};