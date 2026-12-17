import {
    Q as $,
    R as ft
} from "./span-transfer-eEsnlPBS.js";
import {
    ab as ut,
    ac as dt,
    ad as pt,
    ae as mt,
    af as ht,
    ag as bt
} from "./teaching-D_acCtQJ.js";
import {
    av as U
} from "./pool-Bq9Pi5Nt.js";
import {
    $ as _
} from "./acoustics-Dt6aS7Gy.js";
import {
    G as k,
    P as E,
    d as L,
    a3 as J,
    M as xt,
    g as gt,
    w as yt,
    R as wt,
    ax as Mt,
    b as vt,
    V as R,
    a as K
} from "./geometry-DDkuJxGa.js";
import {
    a as At,
    c as zt,
    d as Bt,
    e as Tt,
    f as jt
} from "./iris-DwKJuJb9.js";

function It(d, a, t, p, e, n, o, s = 0, f = 0) {
    const l = new k;
    l.position.set(p, e, n), l.rotation.set(0, s, f, "YXZ"), d.add(l);
    const c = o / 4;
    a.box(l, "iron", 3418138, 0, 0, -.013, o + .012, c + .012, .025);
    const m = new E(o, c),
        w = m.attributes.uv;
    for (let i = 0; i < 4; i++) w.setY(i, (7 - t + .007 + w.getY(i) * .986) / 8);
    const z = t === 0 ? "/theatre/enamel.webp" : "/theatre/wayfinding.webp";
    l.add(new L(m, a.mat("paint", 16777215, {
        map: z,
        roughness: .36,
        metalness: .18
    })));
    for (const i of [-1, 1])
        for (const u of [-1, 1]) {
            const r = o * .46 * i,
                b = c * .397 * u;
            a.rod(l, "brass", 9527864, [r, b, 0], [r, b, .005], .009, 10), a.box(l, "iron", 2760985, r, b, .0055, .009, .0018, .001).rotation.z = r * 9.84
        }
    return l
}
const B = 1323863,
    Y = 4365219,
    D = 16116693,
    y = 14080736,
    F = 1780533,
    W = 16235077,
    X = 13029066,
    Gt = 1387328,
    x = _.height;

function Pt(d, a) {
    const t = (...u) => a.box(d, ...u),
        p = (...u) => a.rod(d, ...u),
        {
            left: e,
            right: n,
            start: o,
            end: s,
            run: f,
            count: l
        } = _,
        c = (e + n) * .5,
        m = n - e,
        w = x / l,
        z = U(d, a, 3, c, 2.62, -62.2, 1.78);
    U(d, a, 4, c, 2.62, -62.24, 1.78, Math.PI);
    for (const u of [-1, 1]) {
        const r = c + u * (m * .5 - .014);
        t("paint", B, r, 1.44, -62.22, .059, 2.88, .059), t("paint", W, r, 1.22, -62.22, .061, .17, .061), t("steel", y, r, 2.62, -62.22, .33, .041, .046);
        for (const h of [.067, 2.829]) p("steel", y, [r, h, -62.22], [r, h + .053, -62.22], .05, 16);
        const b = u < 0 ? e - .066 : n + .066,
            A = u < 0 ? -68 : -70;
        t("wallTile", D, b, (x - .26) * .5, (o + A) * .5, .132, -x - .26, o - A), t("mosaic", Y, b - u * .004, -.51, (o + A) * .5, .132, .16, o - A);
        for (let h = 0; h < 5; h++) {
            const M = (o - s) * (h + .32) / 4.3,
                v = o - M,
                j = w * M / f + .78;
            p("chrome", y, [r, j, v], [r - u * .121, j, v], .0145), p("chrome", y, [r - u * .121, j, v], [r - u * .121, j + .11, v], .0145)
        }
        const T = r - u * .121;
        p("chrome", y, [T, .89, o], [T, .89 + x, s], .036, 24);
        for (const [h, M, v] of [
                [o, .89, .23],
                [s, .89 + x, -.23]
            ]) p("chrome", y, [T, M, h], [T, M, h + v], .036, 24), p("chrome", y, [r, M, h + v], [T, M, h + v], .026, 18);
        const I = b - u * .068;
        for (const [h, M, v] of [
                [.805, B, .102],
                [.729, W, .021]
            ]) t("paint", M, I, x * .5 + h, (o + s) * .5, .006, v, Math.hypot(x, s - o)).rotation.x = -Math.atan(x / (s - o));
        for (let h = 0; h < 8; h++) {
            const M = -62.5 - h;
            t("paint", B, r, .558, M, .047, 1.116, .047), p("steel", y, [r, 0, M], [r, .05, M], .061, 16);
            for (const v of [.098, .817]) t("chrome", y, r, v, M + .01, .06, .062, .105);
            t("glass", 6925767, r, .49, M, .011, .884, .965).material = a.mat("glass", 6925767, {
                opacity: .19
            })
        }
        t("steel", y, r, .059, -66, .061, .065, 7.99), p("chrome", y, [r, 1.117, -70], [r, 1.117, -62.013], .036, 18)
    }
    t("wallTile", D, c, (x - .26) * .5, -70.071, m + .33, -.26 - x, .142), t("mosaic", B, c, -.586, -69.996, m, .218, .012);
    for (const u of [.05, 1.1]) t("steel", y, c, u, -70, m, .05, .05);
    for (let u = 0; u <= 16; u++) p("paint", B, [e + u * m / 16, .06, -70], [e + u * m / 16, 1.09, -70], .013);
    const i = _.run;
    for (let u = 0; u < l; u++) {
        const r = o - i * u - i * .5,
            b = w * (u + 1);
        t("deckTile", D, c, b - .102, r, m, .204, i), t("ceramic", B, c, b - .033, r - i * .5 + .011, m, .066, .025);
        for (const A of [.029, .045, .061]) t("rubber", u === 0 || u === l - 1 ? W : 4808811, c, b + .002, r - i * .5 + A, m - .071, .004, .009);
        if (u % 3 === 2)
            for (const A of [e + .109, n - .109]) t("steel", X, A, b - w * .49, r + i * .5 - .007, .146, .069, .023), t("light", 16766618, A, b - w * .49, r + i * .5 - .022, .106, .019, .01)
    }
    t("deckTile", D, c, x - .083, (s - 70) * .5, m, .166, s + 70), U(d, a, 5, c, -1.23, -69.96, 1.39), t("concrete", 9608863, c, x * .5 - .13, o + .073, m, -x, .146), z.name = "Galerie · Escalier"
}

function Dt(d, a) {
    const t = (...o) => a.box(d, ...o),
        p = (...o) => a.rod(d, ...o),
        n = a.mat("viewGlass", 8507629, {
            opacity: .079
        });
    for (let o = 0; o < 6; o++) {
        const s = -70.5 - 3 * o,
            f = -1.41,
            c = o === 0 || o === 5 ? 2.85 : 2.7,
            m = s + (o === 0 ? .075 : o === 5 ? -.075 : 0),
            w = new L(new E(c, 1.88), n);
        w.rotation.y = Math.PI * .5, w.position.set(5.117, f, m), d.add(w);
        for (const z of [-1, 1]) {
            const i = f + z * .881,
                u = m + z * (c * .5 - .053);
            t("paint", B, 5.132, i, m, .28, .118, c), t("steel", 7506579, 5.143, f, u, .281, 1.752, .106);
            for (const r of [-1, 1]) {
                const b = 5.117 + r * .038;
                t("rubber", F, b, i - z * .053, m, .071, .044, c - .08), t("rubber", F, b, f, u - z * .053, .071, 1.612, .044)
            }
            t("chrome", y, 5.279, i - z * .031, m, .022, .026, c);
            for (let r = 0; r < 12; r++) {
                const b = m + (r - 5.5) * (c - .18) / 11;
                p("metal", X, [5.269, i, b], [5.29, i, b], .018, 6)
            }
            for (let r = 0; r < 8; r++) {
                const b = f + (r - 3.5) * .212;
                p("steel", y, [5.282, b, u], [5.3, b, u], .016, 6)
            }
        }
    }
    for (const o of [-1.76, -1.925]) p("chrome", y, [5.513, o, -87.5], [5.513, o, -68.5], o < -1.8 ? .016 : .031, 20);
    for (let o = 0; o < 7; o++) {
        const s = -69 - o * 3;
        p("chrome", y, [5.513, x, s], [5.513, -1.76, s], .022, 16), p("metal", 8227723, [5.513, x, s], [5.513, x + .043, s], .062, 16), t("paint", B, 5.267, -1.39, s, .037, 2.17, .145), t("paint", Y, 5.289, -1.391, s, .009, 2.17, .041);
        for (const f of [-2.26, -.53]) t("steel", y, 5.297, f, s, .025, .089, .161)
    }
}

function St(d, a) {
    const t = (...e) => a.box(d, ...e),
        p = (...e) => a.rod(d, ...e);
    t("deckTile", 12899019, 7.3, x - .095, -78, 4.1, .19, 20), t("mosaic", B, 5.74, x + .001, -78, .15, .003, 20), t("mosaic", Y, 5.876, x + .001, -78, .087, .003, 20);
    for (const [e, n, o, s] of [
            [9.437, -79, .174, 18],
            [5.62, -88.085, 1.06, .17],
            [8.98, -88.085, 1.06, .17],
            [7.3, -67.915, 4.42, .17]
        ]) {
        t("wallTile", 13752529, e, -1.48, n, o, 2.51, s);
        for (const [f, l, c] of [
                [-2.565, .25, B],
                [-2.4, .08, Y],
                [-.493, .35, B],
                [-.706, .065, W]
            ]) t("mosaic", c, e, f, n, o + .008, l, s + .009)
    }
    t("paint", Gt, 7.3, -.294, -78, 4.1, .06, 20);
    for (let e = 0; e < 45; e++) t("paint", 3232106, 7.3, -.341, -68.14 - e * .447, 4.05, .042, .026);
    for (let e = 0; e < 6; e++) {
        const n = -70.5 - 3 * e;
        t("paint", F, 8.94, -.365, n, .161, .074, 2.93);
        for (const o of [-1.06, 1.06]) t("steel", X, 8.94, -.41, n + o, .128, .037, .036);
        t("light", 16768688, 8.94, -.407, n, .074, .019, 2.095).material = a.mat("light", 16768688, {
            emission: 1.55
        });
        for (const o of [-1, 1]) t("paint", B, 8.94 + o * .068, -.409, n, .016, .03, 2.51)
    }
    for (let e = 0; e < 3; e++) {
        const n = -72.42 - e * 5.91,
            o = new E(1.59, .795),
            s = o.attributes.uv;
        for (let l = 0; l < s.count; l++) s.setY(l, (2 - e + s.getY(l)) / 3);
        const f = new L(o, a.mat("paper", 16776943, {
            map: "/second/plates.webp",
            emission: .063
        }));
        f.rotation.y = -Math.PI * .5, f.position.set(9.27, -1.195, n), d.add(f), t("metal", y, 9.309, -1.195, n, .069, .848, 1.645), t("rubber", F, 9.275, -1.195, n, .007, .813, 1.612);
        for (let l = 0; l < 5; l++) t("wood", 12088906, 8.77 + l * .086, -2.253, n, .076, .036, 2.31);
        for (const l of [-.916, .916]) {
            t("paint", B, 8.941, -2.291, n + l, .43, .042, .043);
            for (const c of [8.796, 9.077]) p("steel", y, [c, x, n + l], [c, -2.29, n + l], .024, 14), p("steel", y, [c, x, n + l], [c, x + .035, n + l], .051)
        }
        a.block(8.99, n, .52, 2.3, 0, -2.8, -1.76)
    }
    U(d, a, 6, 6.53, -1.32, -68.041, 1.48, Math.PI), t("paint", B, 7.3, -.45, -88.085, 2.3, .38, .17), It(d, a, 0, 7.3, -.473, -87.951, 1.25), t("deckTile", 8681829, 7.3, x - .087, -89.25, 2.32, .174, 2.5), t("concrete", 7433567, 7.3, -.328, -89.335, 2.64, .15, 2.33);
    for (const e of [-1, 1]) {
        const n = 7.3 + 1.15 * e;
        t("wallTile", 10200983, n + .08 * e, -1.545, -89.335, .16, 2.29, 2.33), t("paint", 3427399, n - .017 * e, -1.657, -88.15, .077, 2.066, .385), t("brass", 10184751, n - .057 * e, -1.65, -87.958, .013, 2.04, .018), t("iron", 4536113, n - .023 * e, -2.59, -89.34, .046, .2, 2.32);
        for (let o = 0; o < 3; o++) t("iron", 6374445, n - .055 * e, -2.43 + o * .75, -88.1, .07, .111, .048)
    }
    for (let e = 0; e < 3; e++) {
        const n = 6.37 + e * .119;
        p("pipe", 7558200, [n, -.531, -88.22], [n, -.531, -90.5], .043, 14)
    }
    t("iron", 6048823, 7.3, -2.683, -88.08, 2.17, .029, .193), t("iron", 3351327, 7.31, -.467, -89.01, .71, .13, .28), t("light", 16756828, 7.31, -.539, -89.01, .64, .035, .18).material = a.mat("light", 16756828, {
        emission: 3.1
    })
}

function Ut(d, a) {
    Pt(d, a), Dt(d, a), St(d, a)
}

function Wt() {
    const d = new J,
        a = $();
    for (const [t, p] of Object.entries({
            approach: ht,
            hall: mt,
            gardens: pt,
            play: dt,
            toys: ut,
            gallery: Ut,
            link: jt,
            court: Tt,
            basin: Bt,
            lantern: zt,
            sculpture: At
        })) {
        const e = new k;
        e.name = t, d.add(e), p(e, a)
    }
    return d.updateMatrixWorld(!0), {
        scene: d,
        ...a
    }
}

function C(d) {
    const a = new Map,
        t = new R;

    function p(e, n, o = 0, s = !1) {
        if (o = e.userData.motionId || o, s = s || !!e.userData.noShadow, e.isMesh) {
            const f = e.geometry,
                l = e.material,
                c = l.userData;
            f.boundingBox || f.computeBoundingBox(), f.boundingBox.getCenter(t).applyMatrix4(e.matrixWorld);
            let m = n;
            n === "approach" && (m = t.z > -41.97 ? "passage" : t.z > -49.5 ? "changing" : "showers"), n === "toys" && (m = t.x > 12 ? "littleToys" : "floats"), n === "gardens" && t.x > 12 && (m = "east");
            const w = !s && !l.transparent && l.name !== "light" && l.name !== "vitrail",
                z = l.alphaTest || 0,
                i = ["gardens", "hall", "east", "play", "floats", "littleToys", "court", "sculpture", "basin"].includes(m) && !c.map ? Math.floor(t.x / 14) + "," + Math.floor((t.z + 61) / 13) : "",
                u = [m, i, +!!o, w, c.map, c.normalMap, l.transparent, l.side, z, !!c.repeat].join("|");
            let r = a.get(u);
            r || (r = {
                part: m,
                map: c.map,
                normalMap: c.normalMap,
                repeat: c.repeat,
                side: l.side,
                cut: z,
                shadow: w,
                dynamic: !!o,
                transparent: l.transparent,
                items: [],
                nv: 0,
                ni: 0
            }, a.set(u, r)), r.items.push({
                o: e,
                id: o
            }), r.nv += f.attributes.position.count, r.ni += f.index?.count ?? f.attributes.position.count
        }
        for (const f of e.children) p(f, n, o, s)
    }
    for (const e of d.children) p(e, e.name);
    return a.values()
}
const P = d => Math.round(Math.max(0, Math.min(d, 1)) * 255),
    O = d => P(Math.sqrt(Math.max(0, d))),
    Yt = new R,
    S = new R,
    Q = new xt;

function N({
    items: d,
    nv: a,
    ni: t,
    ...p
}) {
    const e = new vt,
        n = a > 65535 ? new Uint32Array(t) : new Uint16Array(t);

    function o(r, b, A = Float32Array, T = !1) {
        const I = new A(a * b);
        return e.setAttribute(r, new K(I, b, T)), I
    }
    const s = o("position", 3),
        f = o("normal", 3, Int16Array, !0),
        l = o("uv", 2),
        c = o("tint", 4, Uint8Array, !0),
        m = o("finish", 4, Uint8Array, !0),
        w = o("flags", 4, Uint8Array, !0),
        z = o("extent", 2, Uint16Array, !1);
    let i = 0,
        u = 0;
    for (const {
            o: r,
            id: b
        }
        of d) {
        const {
            geometry: A,
            material: T,
            matrixWorld: I
        } = r, h = A.attributes, M = T.color, v = T.userData, j = v.size || 1, tt = A.type === "BoxGeometry" && h.position.count === 24, {
            width: ot,
            height: et,
            depth: V
        } = A.parameters || {}, nt = P(T.roughness), at = P(T.metalness), rt = v.finish || 0, st = Math.round((v.pitch || 0) * 1e3), it = P(T.opacity), ct = P((v.emission || 0) / 16), Z = I.determinant() < 0;
        Q.getNormalMatrix(I);
        const G = A.index?.array;
        for (let g = 0, lt = G?.length ?? h.position.count; g < lt; g += 3) {
            n[u++] = i + (G ? G[g] : g);
            const q = Z ? g + 2 : g + 1,
                H = Z ? g + 1 : g + 2;
            n[u++] = i + (G ? G[q] : q), n[u++] = i + (G ? G[H] : H)
        }
        for (let g = 0; g < h.position.count; g++, i++) Yt.fromBufferAttribute(h.position, g).applyMatrix4(I).toArray(s, 3 * i), S.fromBufferAttribute(h.normal, g).applyNormalMatrix(Q), f[3 * i] = Math.round(S.x * 32767), f[3 * i + 1] = Math.round(S.y * 32767), f[3 * i + 2] = Math.round(S.z * 32767), l[2 * i] = h.uv ? h.uv.getX(g) / j : 0, l[2 * i + 1] = h.uv ? h.uv.getY(g) / j : 0, c[4 * i] = O(M.r * (h.color ? h.color.getX(g) : 1)), c[4 * i + 1] = O(M.g * (h.color ? h.color.getY(g) : 1)), c[4 * i + 2] = O(M.b * (h.color ? h.color.getZ(g) : 1)), c[4 * i + 3] = it, m[4 * i] = nt, m[4 * i + 1] = at, m[4 * i + 2] = rt, m[4 * i + 3] = Math.min(255, st), w[4 * i] = b, w[4 * i + 1] = ct, w[4 * i + 2] = P(v.bump ?? .7), w[4 * i + 3] = 255, tt && (z[2 * i] = Math.min(65535, Math.round((g < 8 ? V : ot) * 1e3 / j)), z[2 * i + 1] = Math.min(65535, Math.round((g >= 8 && g < 16 ? V : et) * 1e3 / j)))
    }
    return e.setIndex(new K(n, 1)), e.computeBoundingSphere(), e.computeBoundingBox(), p.dynamic && (e.boundingSphere.radius += 3.8), {
        ...p,
        geometry: e
    }
}

function Ft() {
    const {
        scene: d,
        moving: a,
        blockers: t,
        waterToys: p
    } = Wt(), e = Array.from(C(d), N);
    for (const s of a) {
        const f = s.group;
        s.inverse = f.matrixWorld.clone().invert(), f.clear()
    }
    const n = new Set;
    for (const {
            group: s
        }
        of a)
        for (let f = s; f; f = f.parent) n.add(f);
    for (const s of n) s.children = s.children.filter(f => n.has(f));
    const o = ft(e);
    return {
        batches: e,
        blockers: t,
        moving: a,
        waterToys: p,
        lighting: o
    }
}

function Ot(d) {
    const a = new J,
        t = $();
    for (const [p, e] of Object.entries(d)) {
        const n = new k;
        n.name = p, a.add(n), e(n, t)
    }
    if (t.moving.length || t.blockers.length) throw Error("Interactive geometry belongs in the scene layout");
    return a.updateMatrixWorld(!0), Array.from(C(a), N)
}

function _t(d) {
    const a = new Float32Array(4096),
        t = new gt,
        p = new yt(a, 4, 256, wt, Mt);
    p.userData.skin = !0, t.toArray(a);

    function e(n, o) {
        for (const {
                group: s,
                callback: f,
                inverse: l
            }
            of d) {
            f(n, o), s.updateWorldMatrix(!0, !1), s.visible ? t.multiplyMatrices(s.matrixWorld, l) : t.makeTranslation(0, -400, 0);
            const {
                motionId: c,
                skin: m
            } = s.userData;
            t.toArray(a, c * 16), m && bt(a, c * 16, s.position, m)
        }
        p.needsUpdate = !0
    }
    return {
        palette: p,
        animate: e
    }
}
const Nt = Object.freeze(Object.defineProperty({
    __proto__: null,
    actorPalette: _t,
    collect: C,
    fittings: Ot,
    merge: N,
    secondBatches: Ft
}, Symbol.toStringTag, {
    value: "Module"
}));
export {
    _t as a, Nt as b, C as c, It as e, Ot as f, N as m
};