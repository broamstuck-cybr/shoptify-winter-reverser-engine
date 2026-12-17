import {
    f as E
} from "./batch-BPzNVgIu.js";
import {
    n as O,
    i as L,
    b as Y,
    r as N,
    c as R,
    d as H
} from "./arcade-palette-BijxMDs_.js";
import {
    bw as J,
    bx as K,
    by as U,
    bz as W,
    bA as _,
    bB as k,
    bC as o0
} from "./acoustics-Dt6aS7Gy.js";
import {
    l as q,
    A as t0
} from "./plunge-parts-Cs7r2_Zx.js";
import {
    d as j,
    o as e0,
    T as s0,
    P as n0,
    D as r0,
    z as a0,
    N as T,
    a$ as c0,
    V,
    q as i0
} from "./geometry-DDkuJxGa.js";
import {
    P as x0,
    l as f0,
    c as b0,
    w as u0,
    a as v,
    i as d0,
    s as G,
    b as l0
} from "./debris-drinks-Ch2uErqA.js";
import {
    a4 as I,
    v as a
} from "./teaching-D_acCtQJ.js";
import "./span-transfer-eEsnlPBS.js";
import "./pool-Bq9Pi5Nt.js";
import "./engine-DGWLjpSb.js";
import "./textiles-C-hr_vtY.js";
import "./iris-DwKJuJb9.js";

function p0(c, n) {
    const o = q(t0(c, n), ...K, U, W),
        i = O(o, 14605256),
        r = n.mat("steel", 6837322),
        f = n.mat("rubber", L);
    for (const [x, t] of [
            [_, 1],
            [k, -1]
        ]) {
        const e = q(o, o0, 0, x, t === 1 ? 0 : Math.PI);
        Y(e, f, 0, .001, 0, .042, .002, .095), Y(e, f, 0, .022, -.042, .044, .044, .005);
        for (const s of [-1, 1]) Y(e, r, .019 * s, .023, 0, .003, .043, .095), Y(e, i, .018 * s, .024, .048, .004, .046, .003), N(e, i, [.017 * s, .046, -.036], [.017 * s, .05, -.036], .0029, 10);
        Y(e, i, 0, .046, 0, .043, .003, .101), Y(e, f, 0, .042, .049, .036, .007, .004);
        for (let s = 0; s < 4; s++) {
            const u = q(e, 0, .048, s * .014 - .014);
            u.box("paint", s === 3 ? R : H, 0, 0, 0, .024, .001, .005), u.box("oxide", L, 0, 62e-5, 0, .016, 5e-4, .001)
        }
    }
    Y(o, r, .248, .01, -.389, .003, .02, .278), Y(o, i, .248, .021, -.389, .006, .003, .278);
    for (const x of [.264, .284]) N(o, i, [x, .0034, -.381], [x, .0034, .309], .00214, 7)
}

function h0(c, n) {
    const o = new j(new e0(J, 32, 20), n.mat("chrome", 15987695, {
        roughness: .083,
        metalness: .97
    }));
    o.userData.noShadow = !0, c.add(o)
}
const m0 = {
    affiche: [0, 0, 960, 1440],
    closed: [960, 0, 576, 240],
    rules: [960, 240, 576, 315],
    fuse: [960, 555, 576, 155],
    staff: [960, 710, 576, 450],
    stub: [960, 1160, 576, 280]
};

function P(c, n, o, i, r, f, x, t, e, s = !1, u = 1) {
    const [y, A, b, d] = m0[o], l = x * d / b, p = o === "affiche" ? 25 : o === "stub" ? 7 : 12, g = new n0(x, l, p, p), {
        uv: D,
        position: C
    } = g.attributes, M = n.rng(19571 + Math.round(Math.abs(f * 231))), h = M() * 21;
    for (let w = 0; w < D.count; w++) {
        const z = D.getX(w),
            X = D.getY(w);
        D.setXY(w, (y + 3 + (b - 6) * z) / 1536, 1 - (A + 3 + (d - 6) * (1 - X)) / 1440);
        const B = Math.max(0, 1.31 - 2.27 * (X + z)) ** 3,
            F = z === 0 || z === 1 || X === 0 || X === 1,
            Q = .58 + .187 * G(33 * X + z * 6) + .153 * G(27 * z + h) + .061 * l0(61 * X + 40 * z + h),
            Z = Math.exp(-53 * Math.abs(z - .5)) + .58 * Math.exp(-52 * Math.abs(X - .5)),
            $ = x * u * (.009 * Q + .006 * Z + B * .071);
        C.setXYZ(w, C.getX(w) + (F ? M() - .5 : 0) * .007 * x, C.getY(w) + (F ? M() - .5 : 0) * .009 * l + B * .049 * x * u, $)
    }
    g.computeVertexNormals();
    const S = n.mat("paper", 15657433, {
            map: "/nocturne/minuit-prints.webp",
            roughness: .597,
            side: r0
        }),
        m = new j(g, S);
    return m.position.set(i, r, f), m.rotation.set(s ? -v / 2 : 0, t, e, "YXZ"), m.userData.noShadow = !0, c.add(m), m
}

function z0(c, n, o) {
    o.box("case", 6130050, -7.312 + .04, 1.673, 17.376, .183, .735, .551, .014), o.box("oxide", 6965298, -7.312 - .043, 1.65, 17.376, .053, .653, .526, .011), o.box("flake", 9213826, -7.312 - .066, 1.65, 17.376, .022, .59, .476, .006), o.box("zinc", 3485995, -7.312 - .072, 1.82, 17.376, .029, .127, .432, .004), P(c, n, "fuse", -7.312 - .089, 1.817, 17.376, .413, -v / 2, 0, !1, 0);
    for (const t of [-1, 1]) {
        for (const e of [1.407, 1.903]) o.rod("gilt", 9204541, a(-7.312 - .069, e, 17.376 + t * .209), a(-7.312 - .086, e, 17.376 + t * .209), .007, 8, !0);
        for (const e of [1.422, 1.91]) o.rod("oxide", 9132598, a(-7.312 - .061, e, 17.376 + .245), a(-7.312 - .061, e + .069, 17.376 + .245), .019, 9, !0)
    }
    for (const [t, e] of [-.135, 0, .135].entries()) {
        const s = 17.376 + e;
        o.box("zinc", 4671298, -7.312 - .089, 1.595, s, .037, .261, .113, .008);
        for (const [y, A, b, d, l] of [
                [-.147, 1.674, .041, 14076330, "ceramicFlake"],
                [-.152, 1.674, .019, 7423289, "rails"],
                [-.129, 1.529, .01, 3157032, "rubber"]
            ]) o.rod(l, d, a(-7.312 - .101, A, s), a(-7.312 + y, A, s), b, 17, !0);
        const u = 1 - 2 * (t % 2);
        o.rod("steel", 10526087, a(-7.312 - .094, 1.529, s), a(-7.312 - .163, 1.529 + u * .023, s), .006, 9, !0), o.rod("rubber", t === 1 ? 7609625 : d0, a(-7.312 - .147, 1.529 + u * .017, s), a(-7.312 - .181, 1.529 + u * .031, s), .013, 11, !0), o.pipe("rubber", 3353640, [a(-7.312 + .019, 2, s), a(-7.312 + .036, 2.185, s), a(-7.312 + .062, 2.304, s + .194), a(-7.312 + .062, 2.337, s + .412), a(-7.312 + .062, 2.345, 19.93)], .012, 8), o.rod("oxide", 10316099, a(-7.312 + .019, 2.026, s), a(-7.312 + .021, 2.111, s), .025, 8, !0)
    }
    for (const t of [17.71, 18.48, 19.64]) o.box("oxide", 7951157, -7.236, 2.329, t, .111, .114, .036, .006), o.rod("gilt", 12098671, a(-7.262, 2.327, t), a(-7.301, 2.327, t), .008, 8, !0);
    for (const t of [-1, 1]) {
        const e = [];
        for (let s = 0; s < 35; s++) {
            const u = s / 34;
            e.push(a(-7.295 - .044 * G(v * u * 2), 2.404 - (.214 + t * .061) * G(v * u), 17.59 + u * 2.35))
        }
        o.pipe("rubber", t > 0 ? 3945776 : 6173736, e, .0068, 6, .007, 2)
    }
}

function w0(c, n, o) {
    const i = v * .5;
    P(c, n, "affiche", -9.451, 1.613, 17.509, .842, i, .033), P(c, n, "closed", -9.435, 1.344, 17.428, .539, i, -.126, !1, .238);
    for (const t of [-1, 1]) {
        for (const e of [2.208, 1.041]) e < 1.6 && t === 1 || o.rod("gilt", 11243600, a(-9.458, e, 17.51 + t * .389), a(-9.429, e, 17.51 + t * .389), .008, 11, !0);
        for (const e of [16.865, 19.526]) {
            const s = -8.35 + 1.062 * t;
            o.rod("zinc", 8484711, a(s, .02, e), a(s, 2.74, e), .023, 12, !0);
            for (const u of [.207, 1.087, 1.873, 2.447]) o.box("rails", 10719346, s + .034 * t, u, e, .089, .036, .091, .005), o.rod("oxide", 7358260, a(s, u, e), a(s - .024 * t, u, e), .032, 10, !0)
        }
    }
    const r = -9.409,
        f = 1.617,
        x = 18.741;
    o.box("plank", 9728070, r - .012, f, x, .075, .873, 1.046, .009), o.box("oxide", 7684403, r + .023, f, x, .009, .81, .978, .002);
    for (const t of [-1, 1]) o.box("zinc", 11905942, r + .039, f + t * .42, x, .042, .034, 1.052, .005), o.box("zinc", 8682351, r + .039, f, x + t * .502, .033, .85, .047, .005);
    P(c, n, "staff", r + .033, 1.724, 18.933, .475, i, -.025), P(c, n, "rules", r + .037, 1.818, 18.474, .374, i, .054), P(c, n, "stub", r + .038, 1.459, 18.491, .167, i, -.197), P(c, n, "stub", r + .041, 1.464, 18.485, .167, i, .101);
    for (const [t, e] of [
            [.33, .29],
            [-.364, .277],
            [-.251, -.119],
            [.131, .272]
        ]) o.rod("ceramicFlake", e > .28 ? 14194745 : 11682360, a(r + .029, f + e, x + t), a(r + .062, f + e, x + t), .009, 11, !0);
    o.box("plank", 8746075, -7.252, 1.738, 18.725, .069, .154, 1.27, .011);
    for (let t = 0; t < 6; t++) {
        const e = 18.231 + t * .198;
        if (o.rod("zinc", 9139552, a(-7.266, 1.75, e), a(-7.303, 1.75, e), .035, 12, !0), t !== 3 && (o.pipe("oxide", 8807492, [a(-7.28, 1.75, e), a(-7.341, 1.721, e), a(-7.388, 1.762, e), a(-7.384, 1.798, e)], .0087, 8, .014, 4), t === 0 || t === 4)) {
            const s = t === 0,
                u = new j(new s0(.051, .0035, 6, 25), n.mat("vinyl", s ? 10236193 : 1996133));
            u.position.set(-7.343, 1.676, e), u.rotation.y = v / 2, c.add(u), o.box("gilt", 11834449, -7.348, 1.6, e, .007, .084, .013, .002);
            for (let y = 0; y < 3; y++) o.box("gilt", 10650441, -7.348, 1.574 - .006 * y, e + .009, .008, .004, .012)
        }
    }
}

function y0(c, n) {
    const o = new x0(c, n, "Les derniers effets"),
        i = n.rng(11475);
    w0(c, n, o), z0(c, n, o);
    for (const [r, f, x, t] of [
            [-9.18, 19.266, 2.34, "menthe"],
            [-9.04, 18.84, .67, "orange"],
            [-7.426, 17.21, .921, "pils"],
            [-9.118, 16.05, -.867, "source"]
        ]) f0(c, n, i, r, f, x, t, !0, .388), b0(o, a(r + .059, .003, f + .156), 12550191, !1), u0(o, "chips", a(r - .023, .019, f - .23), .095, .148, .026, I(.23, -v / 2, .055));
    for (let r = 0; r < 15; r++) {
        const f = r < 10 ? -9.28 + i() * .49 : -7.568 + i() * .223,
            x = 17.149 + 2.993 * i();
        P(c, n, "stub", f, .0026 + i() * .002, x, .104, i() * v, 0, !0, .2 + i())
    }
    for (const [r, f, x] of [
            [-8.63, 19.04, .39],
            [-8.23, 17.996, 1.58],
            [-9.131, 17.386, .112],
            [-9.032, 16.94, -.867],
            [-8.058, 19.55, -.7]
        ]) P(c, n, "rules", r, .00186, f, .246, x, 0, !0, 1.24);
    for (let r = 0; r < 173; r++) {
        const x = -8.35 + (r % 2 ? 1 : -1) * (1.021 - .69 * i() ** 3),
            t = 16.48 + i() * 4.526,
            e = .007 + .042 * i() ** 3,
            s = r % 7 === 0 ? 8889761 : r % 5 === 0 ? 7757905 : 12760996;
        o.box(r % 3 ? "ceramicFlake" : "oxide", s, x, .0022, t, e, .005, .72 * e, .001, I(i() * v, (i() - .5) * .108))
    }
    o.complete()
}
const g0 = [
    [
        [176, 45],
        [55, 7, 9, 207, 172, 221],
        [116, 181, 111, 100, 176, 45]
    ],
    [
        [21, 238],
        [85, 209, 118, 270, 195, 231]
    ],
    [
        [48, 253],
        [91, 239, 130, 280, 175, 252]
    ],
    [
        [392, 121],
        [534, 8, 325, -19, 268, 168],
        [223, 306, 381, 252, 455, 171]
    ],
    [
        [540, 159],
        [501, 113, 429, 208, 456, 239],
        [481, 268, 537, 196, 546, 150]
    ],
    [
        [545, 150],
        [523, 219, 523, 294, 613, 188]
    ],
    [
        [591, 236],
        [665, -1, 784, 9, 642, 162],
        [595, 211, 602, 322, 574, 315],
        [550, 306, 609, 147, 702, 192]
    ],
    [
        [610, 169],
        [636, 164, 659, 161, 681, 161]
    ],
    [
        [705, 200],
        [814, 179, 766, 113, 715, 171],
        [657, 239, 737, 283, 858, 158]
    ],
    [
        [738, 124],
        [758, 104, 778, 95, 790, 82]
    ],
    [
        [814, 232],
        [758, 280, 719, 260, 641, 278]
    ]
];

function M0(c, n) {
    const o = n.mat("light", 16728649, {
            emission: 5.7,
            finish: 32
        }),
        i = n.mat("light", 3010534, {
            emission: 3.58,
            finish: 33
        }),
        r = n.mat("iron", 6636602),
        f = n.mat("rubber", 3221794),
        x = n.mat("ceramic", 12038025),
        t = (b, d, l = 0) => new V(-10.986 - 148e-6 * b - l, 2.211 - .00132 * d - 35e-6 * b, 6.657 + .00128 * b);

    function e(b, d, l, p) {
        n.rod(c, "iron", 5392453, b.toArray(), d.toArray(), l, 8).material = p
    }

    function s(b, d, l, p) {
        const g = new j(new i0(b, d, l, 7), p);
        return c.add(g), g
    }
    const u = [82, 817];
    for (const b of u) {
        e(t(b, -299, -.046), t(b, 261, -.046), .0042, r), e(t(b, -297, -.093), t(b, -297, -.017), .016, f);
        for (const d of [63, 204]) e(t(b, d, -.066), t(b, d, -.021), .0095, x)
    }
    for (const b of [62, 208]) e(t(42, b, -.039), t(838, b, -.039), .006, r);
    for (const [b, d] of g0.entries()) {
        const l = new a0,
            p = b % 2 * .011;
        let g = t(...d[0], p);
        for (const [C, M, h, S, m, w] of d.slice(1)) {
            const z = t(m, w, p);
            l.add(new T(g, t(C, M, p), t(h, S, p), z)), g = z
        }
        const D = Math.max(9, Math.ceil(l.getLength() / .009));
        s(l, D, .0059, b < 3 ? i : o);
        for (const C of [0, 1]) {
            const M = l.getPoint(C),
                h = M.clone();
            h.x += .037 + p, e(h, M, .00565, f), e(h, h.clone().lerp(M, .38), .008, x);
            const S = h.clone();
            S.y = S.y < 1.997 ? 1.921 : 2.112;
            const m = h.clone().lerp(S, .45);
            m.y -= .03, m.z += C ? .039 : -.027, s(new c0(h, m, S), 7, .0025, f)
        }
    }
    const y = t(73, 98, -.054),
        A = new V(-10.87, 2.603, 6.743);
    s(new T(y, t(32, 123, -.092), t(-19, -221, -.104), A), 24, .0063, f), n.box(c, "iron", 4796712, -10.947, 2.545, 6.745, .106, .099, .156)
}

function F0(c) {
    const n = E({
        cafe: M0,
        vestibule: y0,
        ballChute: p0,
        bille: h0
    });
    for (const o of n) o.dynamic = !0, c.batches.push(o), c.summary[o.part] = (c.summary[o.part] || 0) + o.geometry.index.count / 3;
    return c
}
export {
    F0 as dressNight
};