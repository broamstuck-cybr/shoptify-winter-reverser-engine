const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./layout-Bta6a-Tr.js", "./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./index-CoKVkwCL.js", "./pool-Bq9Pi5Nt.js", "./acoustics-Dt6aS7Gy.js", "./textiles-C-hr_vtY.js", "./span-transfer-eEsnlPBS.js", "./teaching-D_acCtQJ.js", "./load-CSCIEYIz.js", "./batch-BPzNVgIu.js", "./iris-DwKJuJb9.js", "./plunge-parts-Cs7r2_Zx.js", "./cloth-streams-Dcm3VvdB.js", "./index-0xdNCxmd.css", "./repas-DTB_-djl.js", "./surfaces-vkh-UNcs.js", "./desktop-model-BJZS8uzA.js", "./television-Bp_00w9P.js", "./layout-JuyXiHcs.js", "./cells-B103x2QB.js"]))) => i.map(i => d[i]);
import {
    I as v2,
    J as Lo,
    _ as Ri,
    r as b2,
    ad as x2,
    a7 as g2,
    a4 as y2,
    aa as w2,
    a9 as is,
    a6 as xa,
    ab as z2,
    ac as Tf,
    a8 as Sf
} from "./pool-Bq9Pi5Nt.js";
import {
    _ as Pf,
    a as jf,
    b as Rf,
    c as Af
} from "./surfaces-vkh-UNcs.js";
import "./engine-DGWLjpSb.js";
import {
    J as $f,
    H as Cf,
    K as Ff,
    g as Df,
    f as If,
    h as Of,
    L as Vf
} from "./span-transfer-eEsnlPBS.js";
import {
    restore as k2
} from "./desktop-model-BJZS8uzA.js";
import {
    a as pc,
    w as Mr,
    X as q2,
    W as Bf,
    x as lr,
    aT as uc,
    ab as Nf,
    aQ as Ef,
    ac as vc,
    a3 as x1,
    b as bc,
    af as M2,
    D as Ca,
    d as On,
    V as ae,
    C as L2,
    L as _f,
    j as xc,
    R as Uf,
    ax as Wf,
    Q as Ai,
    Z as cs,
    H as $i,
    Y as Jc,
    ae as gc,
    ai as Gf,
    _ as Yf,
    i as T2,
    ap as Hf,
    a6 as Ci,
    a7 as S2,
    a5 as Kf,
    a8 as Zf,
    a9 as Xf,
    ar as Qf,
    l as el,
    as as ai,
    S as tl,
    g as Z0,
    f as g1,
    aA as Jf,
    J as e4,
    s as P2,
    o as Fi,
    p as Di,
    c as nn,
    ak as ls,
    h as y1,
    u as fs,
    aj as j2,
    aU as t4
} from "./geometry-DDkuJxGa.js";
import {
    H as y,
    I as w,
    J as po,
    K as i0,
    g as En,
    U as R,
    L as nl,
    M as q,
    f as W1,
    N as n4,
    i as Os,
    O as o4,
    P as a4,
    t as Ii,
    Q as w1,
    R as r4,
    S as R2,
    T as Nr,
    V as Ya,
    W as s4,
    k as Vs,
    n as A2,
    o as hs,
    z as $2,
    s as i4,
    X as C2,
    Y as Fa,
    Z as G1,
    _ as Oi,
    $ as F2,
    E as fr,
    a0 as c4,
    a1 as l4,
    a2 as f4,
    a3 as h4,
    a4 as ol,
    a5 as d4,
    a6 as m4,
    a7 as p4
} from "./index-CoKVkwCL.js";
import {
    z as D2,
    A as Gn,
    aX as Y1,
    aY as H1,
    aZ as u4,
    a_ as al,
    a$ as v4,
    b0 as Vi,
    b1 as Bi,
    b2 as I2,
    b3 as b4,
    b4 as x4,
    b5 as g4,
    E as y4,
    b6 as w4,
    I as D1,
    J as I1,
    U as z4,
    b7 as k4,
    b8 as O2,
    Y as z1,
    b9 as yc,
    Z as k0,
    ba as ri,
    bb as q4,
    bc as M4
} from "./acoustics-Dt6aS7Gy.js";
import {
    s as L4
} from "./television-Bp_00w9P.js";
const T4 = "" + new URL("channel-DB2nW5R6.webp", import.meta.url).href,
    S4 = "" + new URL("jardin-s-LMlPkri8.webp", import.meta.url).href,
    P4 = "" + new URL("jardin-B2547Sr3.webp", import.meta.url).href,
    j4 = "" + new URL("print-s-CElS2Cow.webp", import.meta.url).href,
    R4 = "" + new URL("print-BRCFVDdh.webp", import.meta.url).href,
    A4 = "" + new URL("transport-CeakARYr.webp", import.meta.url).href,
    $4 = "" + new URL("veines-s-DTvy14p2.webp", import.meta.url).href,
    C4 = "" + new URL("veines-lGEQdfIM.webp", import.meta.url).href,
    F4 = "" + new URL("corners-s-Bq5dRNnx.bin", import.meta.url).href,
    D4 = "" + new URL("corners-DaeOfHN6.bin", import.meta.url).href;

function I4(e) {
    return (e.pass === "solid" || e.pass === "garden" || e.pass === "cut") && (e.actor === 0 || e.actor === 3) && e.part !== "backdrop" && e.part !== "rig"
}

function V2(e, t) {
    if (!t) return e;
    const n = e.batches.filter(I4),
        s = new Uint8Array(t),
        a = new DataView(t);
    let r = n.length * 4;
    if (!(s.byteLength >= r && n.every(({
            geometry: i
        }, c) => {
            const l = i.attributes.normal.count;
            return r += l, l === a.getUint32(4 * c, !0)
        })) || r !== s.byteLength) return e;
    r = n.length * 4;
    for (const {
            geometry: i
        }
        of n) {
        const {
            count: c,
            array: l
        } = i.attributes.normal, f = new Int8Array(c * 4);
        for (let h = 0, d = 0, m = 0; h < c; h++) f[d++] = l[m++], f[d++] = l[m++], f[d++] = l[m++], f[d++] = s[r++];
        i.setAttribute("normal", new pc(f, 4, !0))
    }
    return e
}
const O4 = "3f956279c50653cc",
    V4 = [180, 216, 104],
    B4 = [3584, 3072],
    Ni = {
        version: O4,
        volume: V4,
        deck: B4
    },
    N4 = "./orbit/lighting/",
    Ei = (e, t) => Cf("?v=" + Ni.version, e, N4, t);
async function E4(e, t) {
    return Ei(e ? "corners-s" : "corners", t)
}

function rl(e, t) {
    return t.name = "Apesanteur " + e, t.minFilter = t.magFilter = lr, t.generateMipmaps = !1, t.unpackAlignment = 1, t.needsUpdate = !0, t.onUpdate = () => {
        const {
            width: n,
            height: s,
            depth: a
        } = t.image;
        t.image = {
            width: n,
            height: s,
            depth: a
        }, t.onUpdate = null
    }, {
        value: t
    }
}
async function _4(e) {
    const [t, n] = await Promise.all([Ei("ambient", e), Ei("deck", e)]), s = $f(t), a = new Uint8Array(n), [r, o, i] = Ni.volume, [c, l] = Ni.deck;
    if (s.length !== 4 * r * o * i || a.length !== c * l) throw Error("Incorrect orbital light field size");
    return {
        orbitBaked: {
            value: !0
        },
        orbitField: rl("irradiance", new Bf(s, r, o, i)),
        orbitDeck: rl("occlusion", new Mr(a, c, l, q2))
    }
}
async function U4(e = !1, t) {
    const n = e ? new URL("" + new URL("earth-s-BrfPGJCD.webp", import.meta.url).href, import.meta.url) : new URL("" + new URL("earth-C3hoiVm0.webp", import.meta.url).href, import.meta.url),
        s = await fetch(n.href, {
            signal: t
        });
    if (!s.ok) throw Error("Missing orbital weather field");
    const a = await createImageBitmap(await s.blob(), {
            colorSpaceConversion: "none",
            premultiplyAlpha: "none"
        }),
        r = new uc(a);
    return r.name = "L’Apesanteur · Terre", r.flipY = !1, r.wrapS = r.wrapT = Nf, r.anisotropy = e ? 2 : 4, r.needsUpdate = !0, r.onUpdate = () => {
        r.image = {
            width: a.width,
            height: a.height
        }, a.close(), r.onUpdate = null
    }, {
        earthMap: {
            value: r
        }
    }
}
const B2 = "/second/plates.webp";
async function W4(e, t) {
    const n = E4(e, t);
    if (n.catch(() => {}), typeof Worker == "function") try {
        return k2(await v2(() => new Worker(new URL("" + new URL("hall.worker-6FtJtztS.js", import.meta.url).href, import.meta.url), {
            type: "module"
        }), {
            compact: e
        }, t, n))
    } catch (r) {
        Lo(t), console.info("Building L’Apesanteur on the main thread", r.message)
    }
    const {
        buildOrbit: s
    } = await Ri(async () => {
        const {
            buildOrbit: r
        } = await import("./layout-Bta6a-Tr.js");
        return {
            buildOrbit: r
        }
    }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]), import.meta.url), a = await n;
    return Lo(t), V2(s(e), a)
}
async function G4(e, t) {
    const {
        signal: n
    } = t, s = B2, a = e?.pack?.url(s) ?? "." + s;
    let r;
    if (e?.bundles) await e.bundles.read([a], c => c, (c, l) => {
        r = l
    }, () => n.aborted, t);
    else {
        const c = await fetch(a, {
            signal: n
        });
        if (!c.ok) throw Error("Missing Galerie vitrée print");
        r = await c.blob()
    }
    Lo(n);
    const o = await createImageBitmap(r, {
        imageOrientation: "flipY",
        colorSpaceConversion: "none"
    });
    try {
        e?.pack?.valid(s, o.width, o.height, a)
    } catch (c) {
        throw o.close(), c
    }
    const i = new uc(o);
    return i.colorSpace = Ef, i.flipY = !1, i.anisotropy = 4, i.needsUpdate = !0, i.onUpdate = () => {
        i.image = {
            width: o.width,
            height: o.height
        }, o.close(), i.onUpdate = null
    }, {
        plates: {
            value: i
        }
    }
}
async function Y4(e, t) {
    const n = e ? 1024 : 2048,
        s = n / 2,
        a = e ? "impressions-s" : "impressions",
        r = new Uint8Array(await Ff("?v=1", a, "./orbit/", t));
    if (r.length !== n * s) throw Error("Invalid orbital print sheet");
    const o = new Mr(r, n, s, q2);
    return o.name = "L’Apesanteur · impressions", o.minFilter = vc, o.magFilter = lr, o.anisotropy = 4, o.generateMipmaps = !0, o.needsUpdate = !0, o.onUpdate = () => {
        o.image = {
            width: n,
            height: s
        }, o.onUpdate = null
    }, {
        orbitInk: {
            value: o
        }
    }
}
async function H4(e, t, n, s) {
    const {
        signal: a
    } = t, r = async d => {
        const m = await d;
        for (const [p, {
                value: u
            }] of Object.entries(m)) u?.isTexture && (a.aborted ? (u.onUpdate?.(), u.dispose()) : n.set("orbit/" + p, u));
        return Lo(a), m
    }, o = s?.streamed === !1 && s.textures.get(B2), [i, c, l, f, h] = await Promise.all([W4(e, a), r(_4(a)), r(U4(e, a)), o ? {
        plates: {
            value: o
        }
    } : r(G4(s, t)), r(Y4(e, a))]);
    return {
        model: i,
        uniforms: {
            ...c,
            ...l,
            ...f,
            ...h
        }
    }
}
const K4 = {
    left: [0, 0, 600, 784],
    right: [600, 0, 600, 784],
    land: [1200, 0, 492, 399],
    flower: [1200, 404, 492, 95],
    soap: [1700, 0, 337, 499],
    washer: [1200, 516, 836, 171],
    dial: [1220, 692, 99, 99],
    mark: [1334, 704, 281, 65],
    brand: [1630, 705, 395, 64],
    tv: [0, 800, 506, 680],
    jardin: [512, 800, 507, 680],
    vu: [1032, 800, 493, 298],
    deck: [1032, 1108, 493, 376],
    cereal: [1536, 798, 506, 685],
    diary: [0, 1492, 528, 549],
    drawing: [534, 1492, 541, 549],
    vhs: [1088, 1494, 78, 545],
    film: [1170, 1494, 78, 545],
    book: [1252, 1494, 78, 545],
    board: [1340, 1494, 700, 213],
    box: [1340, 1712, 489, 324],
    clock: [1835, 1730, 201, 201]
};

function wc(e) {
    const [t, n, s, a] = K4[e];
    return [(t + 2) / 2048, (n + 2) / 2048, (s - 4) / 2048, (a - 4) / 2048]
}

function N2(e, t, n, s, a, r, o, i = 16777215, c = {}) {
    e.plane("ink", i, n, s, a, r, o, {
        rect: wc(t),
        ...c
    })
}
const E2 = [
        [28.83, 4.846, 8.85],
        [38.716, 5.21, 1.31],
        [38.245, 4.37, 2.664],
        [20.75, 4.673, 8.85]
    ],
    Da = 1382425,
    K1 = 2369321,
    Z1 = 9209463,
    Z4 = 8414285,
    si = .589,
    ii = .46,
    sl = [4277314, 3487800, 4145981, 4540222, 3290421];

function X4(e, t, n) {
    const s = n ? 16 : 9,
        a = n ? 12 : 7;

    function r(o, i) {
        return [.219 * o * (1 - .052 * i ** 6), .164 * i * (1 - .078 * o ** 6), -.019 * o * o - .014 * i * i]
    }
    e.patch("screen", 1054485, s, a, (o, i) => r(2 * o - 1, 2 * i - 1), {
        fx: 112 + t
    });
    for (const o of y)
        for (const i of [!1, !0]) e.patch("rubber", Da, i ? a : s, n ? 3 : 1, (c, l) => {
            const f = i ? o : 2 * c - 1,
                h = i ? 2 * c - 1 : o,
                [d, m, p] = r(f, h),
                u = n ? Math.max(0, 1.5 * l - .5) : l;
            return [d + (.236 * f - d) * l, m + (.18 * h - m) * l, p + .0017 + (-.022 - p) * u]
        }, {
            u: .4,
            v: .024
        })
}

function Q4(e, t, n) {
    e.box("paint", 4539972, 0, .026, -.058, .544, .38, .034);
    for (const r of y) e.box("rubber", K1, r * .252, .026, -.035, .034, .378, .037), e.box("rubber", K1, 0, .026 + .184 * r, -.035, .47, .011, .036);
    e.box("rubber", 1908767, 0, -.19, -.053, .541, .052, .025);
    const s = t % 7 !== 0;
    if (e.plane("lamp", s ? 10284176 : 15822387, .226, -.186, -.039, .014, .006, {
            glow: 1.55
        }), e.box("paint", 6645857, .247, -.19, -.037, .015, .025, .014), N2(e, "mark", -.205, -.189, -.039, .075, .016, 14866356), !n) {
        e.box("metal", Z1, -.045, -.192, -.035, .153, .008, .01);
        return
    }
    for (const r of y) {
        e.box("zinc", 7960693, .277 * r, 0, -.049, .016, .432, .018), e.box("zinc", po, .28 * r, 0, -.039, .003, .417, .004);
        for (const i of y) {
            const c = r * .277,
                l = i * .178;
            e.rod("satin", Z1, [c, l, -.041], [c, l, -.036], .005, 7), e.at(c, l, -.0357, 0, 0, i * t).plane("rubber", Da, 0, 0, 0, .008, .0016)
        }
        const o = r * .252;
        for (const i of [-.079, .112]) e.rod("metal", 5461589, [o, i, -.024], [o, i, .009], .006, 7);
        e.rod("metal", 7631725, [o, -.085, .009], [o, .118, .009], .006, 7)
    }
    for (let r = 0; r < 5; r++) {
        const o = -.122 + r * .032;
        e.rod("paint", 7829611, [o, -.192, -.041], [o, -.192, -.037], .013, 10), e.rod("rubber", 2499874, [o, -.192, -.037], [o, -.192, -.02], .011, 9), e.at(o, -.192, -.0196, 0, 0, Math.sin(r + t) * 1.3).plane("paint", 13090476, 0, .006, 0, .0016, .009), e.plane("paint", 12433317, o, -.173, -.039, .013, .002)
    }
    for (let r = 0; r < 3; r++) e.box("enamel", r === 1 ? 8601128 : 9604729, .054 + .019 * r, -.192, -.035, .013, .011, .014);
    const a = e.at(.155, -.186, -.038, 0, 0, .047 * Math.sin(t * 27));
    a.plane("sand", t % 3 ? 13944223 : 10654838, 0, 0, 0, .087, .032);
    for (let r = 0; r <= t % 4; r++) a.at((r - t % 4 * .5) * .009, 0, 7e-4, 0, 0, -.139 - .081 * Math.cos(t + r)).plane("rubber", K1, 0, 0, 0, .002, .018);
    for (let r = 0; r < 6; r++) e.plane("rubber", Da, -.251, .146 - .009 * r, -.0158, .019, .004)
}

function _2(e, t, n, s = !1) {
    const a = s ? t % 2 ? 8878944 : 5390387 : sl[t % sl.length];
    if (e.box("paint", a, 0, 0, -.178, .558, .432, .229, n ? .009 : 0, {
            rough: .461
        }), e.box("paint", K1, 0, .005, -.352, .434, .337, .139, n ? .012 : 0), s)
        for (const r of y) {
            e.box("varnish", 9724218, r * .281, 0, -.196, .012, .43, .305, .004);
            for (let o = 0; o < 10; o++) e.at(r * .2873, .153 - o * .011, -.21, r * w).plane("rubber", Da, 0, 0, 0, .11, .005)
        }
    X4(e.at(0, .026), t, n), Q4(e, t, n);
    for (const r of y)
        for (const o of [-.26, -.1]) e.box("rubber", Da, .208 * r, -.222, o, .044, .012, .034)
}

function J4(e, t, n, s, a) {
    const r = !e.compact && a !== 16,
        o = si * t,
        i = s + ii * n,
        c = i0(1947 + a);
    for (const l of y) {
        const f = e.at(l * (o * .5 + .019));
        for (const h of [-.068, -.47]) f.box("zinc", 6577746, 0, i * .5, h, .037, i, .043), f.box("rust", Z4, 0, .02, h, .09, .04, .113), f.box("satin", Z1, .017 * l, i * .5, h + .022, .006, i, .006);
        for (const h of [.13, s - .042, i - .02]) f.box("rust", 7562834, 0, h, -.27, .036, .034, .449);
        f.rod("zinc", 7826266, [.021 * l, .058, -.068], [.021 * l, s - .042, -.47], .013, 5);
        for (let h = 0; h < n; h++) {
            const d = s + .218 + ii * h,
                m = l * (.038 + .043 * c());
            f.tube("rubber", h === 0 ? 7488046 : Da, [
                [-l * .16, d, -.419],
                [m, d - .061, -.546],
                [m, d - .175, -.36],
                [m * 1.04, d - .445, -.097],
                [m, .128, -.179],
                [0, .057, -.271]
            ], .0078, e.compact ? 7 : 14, 5)
        }
    }
    e.box("paint", 3290674, 0, s * .5, -.294, o - .009, s - .042, .31);
    for (let l = 0; l < t; l++) {
        const f = e.at(si * (l - (t - 1) / 2));
        f.box("paint", 3883330, 0, s * .5, -.122, .561, s - .063, .047), f.box("groove", K1, 0, s * .56, -.094, .471, s * .49, .013), f.box("satin", Z1, 0, s * .164, -.094, .532, .033, .016);
        for (let h = 0; h < 4; h++) f.plane("lamp", h === l ? 14911555 : 3904346, .024 * h - .206, s * .164, -.084, .014, .006, {
            glow: .796
        });
        r && N2(f, "deck", .114, s * .169, -.083, .076, .026)
    }
    for (let l = 0; l <= n; l++) {
        const f = s + ii * l;
        if (e.box("metal", 4933957, 0, f - .012, -.267, o, .024, .512), e.box("zinc", Z1, 0, f - .013, -.009, o, .009, .006), l === n) break;
        for (let h = 0; h < t; h++) {
            const d = a + h + l * t;
            _2(e.at(si * (h - (t - 1) / 2), f + .228, -.013 * c()), d, r)
        }
    }
}

function lu(e) {
    const t = e.zone("cases"),
        n = e.zone("stage"),
        s = (r, o, i, c, l, f) => {
            const [h, , d] = E2[o];
            J4(r.at(h, o === 1 ? 3.109 : 3.242, d, o === 1 ? 0 : Math.PI), i, c, l, f)
        };
    s(t, 0, 3, 4, .637, 0), s(t, 3, 2, 2, .924, 12), s(n, 1, 4, 5, .794, 16);
    const a = n.at(38.309, 3.109, 2.402, -.187);
    for (const r of y) {
        const o = a.at(r * .603, 1.026, 0, r * .091).at(0, 0, 0, -.238);
        _2(o.at(0, .228, .189), r > 0 ? 36 : 37, !e.compact, !0), o.tube("rubber", Da, [
            [.114, .176, -.229],
            [.151, .06, -.39],
            [.226, -.239, -.48],
            [.351, -.907, -.452],
            [.409, -1.017, -.637]
        ], .008, 13, 5)
    }
}
const il = [.474, .237, .093],
    ci = [.099, .126, .132],
    li = [.084, .117, .106],
    cl = [.517, .594, .578],
    ll = [.452, .319, .181],
    en = (e, t, n, s) => [...e, t, ...n, s],
    Sr = (e, t, n, s) => en(E2[e], t, n, s),
    U2 = [
        [en([-.866, 1.766, 6.49], .135, il, 4.42), en([.868, 1.766, 10.58], .135, [.212, .139, .073], 3.46), en([-.866, 1.766, 14.3], .135, il, 3.96), en([.868, 1.766, 18.98], .135, ci, 4.14), en([-.866, 1.766, 22.2], .135, li, 3.41), en([.866, 1.766, 25.55], .135, [.116, .155, .147], 3.47), en([-.866, 1.766, 29.96], .135, [.072, .101, .11], 3.54), ...[8.825, 12.2, 17.81, 22.53, 27.2, 31.84].map((e, t) => en([.02, 1.94, e], .127, t === 3 ? ll : t === 0 ? [.621, .478, .284] : t === 1 ? [.154, .185, .172] : cl, 3.63))],
        [...[3.58, 10.69, 17.8, 24.91].map((e, t) => en([e, 1.858, 12.555], .138, t === 2 ? li : ci, 4.54)), ...[1.626, 8.23, 15.34, 22.45, 29.56].map((e, t) => en([e, 1.858, 14.148], .139, t % 2 ? li : ci, 4.19)), ...Array.from({
            length: 6
        }, (e, t) => en([3.21 + 5.21 * t, 2.152, 13.35], .134, t === 2 || t === 5 ? ll : t === 1 ? [.093, .139, .122] : cl, 3.89))],
        [en([35.006, 4.466, 3.196], .091, [1.478, .801, .29], 2.11), Sr(1, .762, [.204, 1.209, .886], 5.69), Sr(2, .412, [.081, .403, .39], 3.61)],
        [Sr(0, .764, [.212, 1.197, .795], -4.91), Sr(3, .41, [.147, .633, .548], -3.76)]
    ],
    ds = U2.flat(),
    eh = new Float32Array(ds.flatMap(e => e.slice(0, 4))),
    th = new Float32Array(ds.flatMap(e => e.slice(4)));
let fi = 0;
const nh = U2.map(e => {
        const t = fi;
        return fi += e.length, "ivec2(" + t + "," + fi + ")"
    }),
    oh = `
#ifndef HOUSE_AIR
uniform vec4 diffuser[${ds.length}],fixturePower[${ds.length}];
const ivec2 wiring[4]=ivec2[4](${nh.join(",")});
#endif
`,
    Sa = {
        x: -.813,
        z: -4.61,
        height: 2.58,
        width: 4.37,
        swing: 1.548
    },
    _i = {
        x: -3.526,
        z: -1.765,
        y: .864,
        height: 1.598,
        width: 2.375
    },
    W2 = {
        x: -1.745,
        z: 3.647,
        y: .995,
        height: 1.42,
        width: 2.358,
        swing: .271
    },
    ah = (e, t) => e === "bath" ? D2.swing : e === "kitchen" && t > 0 ? W2.swing : 0;

function Bs(e, t, n, s = !1) {
    const {
        x: a,
        z: r,
        y: o,
        width: i,
        height: c
    } = e, l = n !== "bath" && !s, f = s ? (i - .12) / 4 : (i - .115) / 2, h = f - (s ? .042 : .014), d = s ? Sa.swing : ah(n, t), m = Math.cos(d), p = Math.sin(d), u = t * (f - (s ? .031 : 0) - m * h * .5 - p * .036), v = (s ? .104 : n === "bath" ? .088 : .055) + p * h * .5 - m * .036;
    return {
        x: a + (l ? v : u),
        z: r + (l ? -u : v),
        y: s ? .419 : o + .109 + (l ? 0 : Gn),
        nx: l ? m : t * p,
        nz: l ? -t * p : m,
        w: h - .13,
        h: c - (s ? .541 : .229)
    }
}
const Ui = (Sa.width - .12) / 4,
    G2 = {
        x: Sa.x,
        z: Sa.z + .016,
        y: .418,
        nx: 0,
        nz: 1,
        w: 4 * Ui - .142,
        h: Sa.height - .539
    },
    rh = [0, 2, 3].map(e => ({
        ...G2,
        x: Sa.x + (e - 1.5) * Ui,
        w: Ui - .142
    })),
    Y2 = [-1, 1].map(e => Bs(D2, e, "bath")),
    H2 = [-1, 1].map(e => Bs(_i, e, "dining")),
    K2 = [-1, 1].map(e => Bs(W2, e, "kitchen")),
    Z2 = Bs(Sa, -1, "living", !0),
    sh = [G2, {
        ...H2[0],
        z: _i.z,
        w: _i.width - .245
    }, Z2],
    hi = ({
        x: e,
        z: t,
        y: n,
        nx: s,
        nz: a,
        w: r,
        h: o
    }) => [e, t, s, a, n, n + o, r * .5],
    Er = {
        salon: [...rh, Z2, ...H2].map(hi),
        kitchen: K2.map(hi),
        bath: Y2.map(hi)
    };

function di(e, t, n, s, a, r, o) {
    const i = s === "z" ? "x" : "z",
        c = a - e[s];
    if (c * (t[s] - a) < 0 || c * (n[s] - a) < 0 || Math.abs(c) < .08) return !0;
    const l = e[i] + c * (t[i] - e[i]) / (t[s] - e[s]),
        f = e[i] + c * (n[i] - e[i]) / (n[s] - e[s]);
    return Math.min(l, f) < o + .065 && Math.max(l, f) > r - .065
}

function fl({
    x: e,
    z: t,
    nx: n,
    nz: s,
    w: a
}) {
    const r = {
            x: e - s * a * .5,
            z: t + n * a * .5
        },
        o = {
            x: e + s * a * .5,
            z: t - n * a * .5
        };
    return i => di(i, r, o, "z", 5.643, -.873, .691) && di(i, r, o, "z", 1.978, -.69, .69) && di(i, r, o, "x", 4.83, .909, 1.987)
}
const zc = 1536,
    X2 = [
        ["home", [-3.46, .077, -4.505],
            [.154, .178, .151],
            [64, 36, 68]
        ],
        ["stage", [-.62, .07, 5.768],
            [.269, .291, .266],
            [128, 30, 28]
        ],
        ["sets", [6.413, 3.289, -.571],
            [.201, .194, .202],
            [128, 16, 32]
        ],
        ["garden", [-7.17, .036, -11.84],
            [.229, .311, .231],
            [64, 20, 32]
        ],
        ["store", [32.05, 1.856, -.376],
            [.274, .254, .255],
            [32, 24, 28]
        ],
        ["trunk", [-.913, .077, 5.766],
            [.166, .156, .179],
            [12, 14, 156]
        ],
        ["return", [1.142, .091, 12.659],
            [.244, .194, .156],
            [128, 12, 10]
        ],
        ["street", [-29.76, .036, -31.92],
            [.49, .363, .475],
            [128, 18, 48]
        ],
        ["yard", [-11.73, .045, -5.25],
            [.17, .292, .286],
            [64, 23, 48]
        ]
    ];
let O0 = 0;
for (const e of X2) {
    const [t, n, s] = e[3], a = Math.floor(zc / (6 * t));
    e.push(a, O0), O0 += Math.ceil(n / a) * s
}
const Q2 = Math.ceil((O0 + 1178) / 16) * 16,
    ih = [
        ["lower", [-3.5, 0, -4.59],
            [9.88, 10.26],
            [0, O0, 564, 596]
        ],
        ["upper", [-3.5, 3.244, -4.59],
            [9.88, 10.26],
            [566, O0, 564, 596]
        ],
        ["table", [-1.52, .776, -1.104],
            [1.514, 1.514],
            [1132, O0, 402, 402]
        ],
        ["counter", [-1.69, .886, 2.08],
            [.71, 3.481],
            [1132, O0 + 404, 396, 102]
        ],
        ["cupboard", [1.058, .888, 2.068],
            [.69, 2.69],
            [1132, O0 + 508, 396, 88]
        ],
        ["grate", [2.428, 3.24, 6.636],
            [29.53, 2.07],
            [0, O0 + 598, 1535, 107]
        ],
        ["copies", [6.43, 3.24, -.65],
            [25.58, 6.561],
            [0, O0 + 707, 1160, 254]
        ],
        ["entryFloor", [-.998, 0, 5.734],
            [1.996, 27.716],
            [0, O0 + 963, 1535, 108]
        ],
        ["returnFloor", [1.005, 0, 12.422],
            [31.11, 1.858],
            [0, O0 + 1073, 1535, 102]
        ],
        ["bench", [32.927, 4.011, 2.504],
            [3.47, 1.943],
            [1164, O0 + 831, 370, 129]
        ],
        ["terrace", [-3.32, 0, -6.25],
            [5.04, 1.64],
            [1162, O0 + 707, 372, 122]
        ]
    ],
    k1 = [
        [
            [-.405, .247, -1],
            [9.44, 6.038, 3.098]
        ],
        [
            [-1, .461, -.414],
            [5.86, 3.746, 1.968]
        ],
        [
            [-.665, .83, .442],
            [2.863, 2.144, 1.31]
        ]
    ],
    hl = [
        [1.526, 1.881, 2.533],
        [.407, .43, .474],
        [1.184, 1.312, 1.668]
    ],
    ch = [.911, .965, .943];
Object.values(Er).flat();

function P0(e) {
    return "vec" + e.length + "(" + e.map(t => Number(t).toFixed(6)).join(",") + ")"
}

function lh([e, t, n, s, a, r, o], i) {
    const [c, l, f] = i.map(b => b / Math.hypot(...i)), h = c * n + f * s;
    if (Math.abs(h) < 1e-4) return "";
    const d = .042 + .958 * Math.pow(1 - Math.abs(h), 5),
        m = ch.map(b => b * (1 - d) / (1 + d)),
        p = P0([e, t]),
        u = P0([n, s]),
        v = P0([c / h, l / h, f / h]);
    return `{
    vec2 a=${p}-p.xz;
    float t=dot(a,${u});
    vec3 b=${v}*t;
    float y=p.y+b.y;
    if(${h<0?"-t":"t"}>.001&&y>${a.toFixed(6)}&&y<${r.toFixed(6)}&&
      abs(dot(b.xz-a,${P0([s,-n])}))<${o.toFixed(6)}) power*=${P0(m)};
  }`
}

function dl(e) {
    const t = e ? 1 : 0,
        n = e ? "westSun" : "filmSun",
        s = a => a.map(r => lh(r, k1[t][0])).join(`
`);
    return `vec3 ${e?"sidePower":"gardenPower"}(vec3 p){
    vec3 power=${n};
    if(p.y<3.04&&p.z>=-4.61&&p.z<1.98&&p.x>=-3.53&&p.x<4.86){
      power*=${P0(hl[t])};
      ${s(Er.salon)}
    }else if(p.y<3.04&&p.z>=1.98&&p.z<5.72&&p.x>=-1.75&&p.x<1.89){
      ${s(Er.kitchen)}
    }else if(p.y>=3.24&&p.z>=-4.62&&p.z<-.74&&p.x>=-2.34&&p.x<=2.42){
      ${e?"":"power*="+P0(hl[2])+";"}
      ${s(Er.bath)}
    }
    return power;
  }`
}
const J2 = `
${oh}
uniform sampler2D transport;
uniform bool developed;
const vec2 plate=vec2(${zc}.,${Q2}.);
const vec3 filmSun=${P0(k1[0][1])},westSun=${P0(k1[1][1])};
${dl(!1)}
${dl(!0)}
vec3 exposureOf(vec2 p,vec3 lobes,vec3 w){
  vec3 x=textureLod(transport,(p+vec2(lobes.x,0.))/plate,0.).rgb;
  vec3 y=textureLod(transport,(p+vec2(lobes.y,0.))/plate,0.).rgb;
  vec3 z=textureLod(transport,(p+vec2(lobes.z,0.))/plate,0.).rgb;
  return (w.x*x*x+w.y*y*y+w.z*z*z)*2.85;
}
vec3 field(vec3 p,vec3 n,vec3 base,vec3 pitch,vec3 size,float count,float row){
  vec3 q=clamp((p+.54*pitch*n-base)/pitch,vec3(0.),size-1.0001);
  float i=floor(q.y);
  vec3 lobes=256.*(vec3(0.,2.,4.)+step(n,vec3(0.)));
  vec2 st=q.xz+vec2(.5,.5+row);
  vec2 a=st+vec2(mod(i,count),floor(i/count))*size.xz;
  vec2 b=st+vec2(mod(i+1.,count),floor((i+1.)/count))*size.xz;
  return mix(exposureOf(a,lobes,n*n),exposureOf(b,lobes,n*n),fract(q.y));
}
${X2.map(([e,t,n,s,a,r])=>"vec3 "+e+"Field(vec3 p,vec3 n){return field(p,n,"+[P0(t),P0(n),P0(s),a+".",r+"."].join(",")+");}").join(`
`)}
float card(vec2 uv,vec4 box){
  vec2 p=(box.xy+.5+clamp(uv,0.,1.)*(box.zw-1.))/plate;
  return textureLod(transport,p,0.).r;
}
float footPrint(vec3 h,vec3 n){
  if(n.y<.962)return 1.;
  ${ih.map(([e,t,n,s])=>{const a="((h.xz-"+P0([t[0],t[2]])+")/"+P0(n)+")"+(e==="counter"||e==="cupboard"||e==="entryFloor"?".yx":"");return"if(abs(h.y-"+t[1].toFixed(4)+")<.0049&&all(lessThan(abs("+a+"-.5),vec2(.5))))return card("+a+","+P0(s)+");"}).join(`
`)}
  return 1.;
}
`, e3 = `// Local return coordinates. The west light crosses the threshold and
// continues down the old tile wall. The second cut is a dim stairwell.
uniform float portalDay;
// The last bank of tired tubes is on a separate circuit. Keep the
// junction at the far stair and the workshop above it at full output.
float returnCircuit(vec3 h){
  return smoothstep(9.8,20.8,h.x)*(1.-smoothstep(30.7,32.3,h.x))
    *(1.-smoothstep(.99,1.14,abs(h.z-13.36)))*(1.-smoothstep(2.48,2.94,h.y));
}
float portalFan(vec3 h){
  float d=14.276-h.z;
  float s=h.x-28.5-1.362*d;
  float top=1.72-.76*d-.36*s;
  float w=.009+.014*d;
  float left=-.527+.253*d;
  float open=smoothstep(left-w,left+w,s)*(1.-smoothstep(.528-w,.528+w,s));
  float penumbra=1.-smoothstep(top-w,top+w,h.y);
  float rib=1.-.94*(1.-smoothstep(.042,.046+w,abs(s-.285)));
  return open*penumbra*rib*smoothstep(-.05,.01,d);
}
float portalFocus(vec2 uv,float t){
  // Narrow folds across the plaster, stretched down the puddle with
  // the shadow of the jamb. Integrate the bright core over a pixel.
  vec2 q=uv*vec2(15.3,17.7);
  q+=.69*cos(q.yx*1.19+vec2(t,-.7*t))+.49*sin(q*.81+1.52*t);
  q+=.154*sin(q.yx*2.7+vec2(.47,-.62)*t);
  float d=sin(q.x+.39*sin(q.y))+.82*sin(q.y+.31*cos(q.x+t))+.27*cos(2.18*q.x-q.y);
  float w=.038+.47*fwidth(d);
  float focus=.057/(.062+abs(d))+1.16*min(1.,.065/w)/(1.+d*d/(w*w));
  return focus*(.6+.43*pow(1.-abs(cos(q.y-.38*q.x)),2.));
}
`, K = 7.74, t3 = 10.9, Kt = 4.9, fh = [-.646, .092, -.762], hh = [7.1, 4.92, 3.15], n3 = `
const float orbitEave=${K.toFixed(3)};
const float orbitSpring=${(K-Kt).toFixed(3)};
const vec2 orbitVaultRadii=vec2(10.,${(t3-K-.06).toFixed(3)});
`;

function dh(e, {
    scene: t,
    key: n,
    opaque: s,
    copy: a,
    mist: r,
    water: o,
    spray: i,
    flux: c,
    fluid: l,
    lamp: f,
    motion: h,
    backing: d,
    sample: m
}) {
    const {
        main: p,
        mirror: u,
        colored: v,
        compact: b,
        splash: g
    } = e, {
        sheet: x,
        body: k,
        free: S,
        reflection: L,
        underside: z,
        back: T
    } = o.warm, {
        field: P,
        atlas: M,
        record: j,
        scene: A,
        lens: F
    } = c.warm, V = u[2], _ = (ee, U) => ({
        geometry: ee,
        material: U,
        matrixWorld: t.matrixWorld,
        warmUniforms: {
            ...U.uniforms,
            orbitMirrorDepth: {
                value: V.depthTexture
            }
        }
    }), E = [
        [p, t.children],
        [n.target, n.scene.children],
        [s, t.children],
        [d, [m.mesh]],
        [v, [r.mesh]],
        [p, [a.mesh, _(l.surface, x)]],
        [P, [_(l.surface, j.material)]],
        [M, A.children],
        [p, [_(l.mass, k), ...S ? [_(l.mass, S)] : []]],
        [V, [_(l.mass, L)]],
        [T, [_(l.mass, z)]],
        [F.interfaces, [_(l.mass, F.mesh.material)]],
        [F.packets, [F.transport.mesh]],
        [p, [...i.meshes, g.mesh]],
        [V, f.children.filter(ee => ee.name === "orbit")]
    ];
    return b || E.push([V, [i.meshes[0]]]), e.settings.advanced && E.push([e.vectors.field, h().actors.children]), E
}

function mh(e, t) {
    const {
        renderer: n
    } = e, s = new AbortController, {
        signal: a
    } = s;
    let r;

    function o() {
        if (!(a.aborted || n.lost || !n.preparePasses)) return r || (n.hints?.staging(128, a), r = n.preparePasses(dh(e, t), a).then(() => {
            n.hints?.mounted(128, a)
        }).catch(i => {
            !a.aborted && !n.lost && console.warn("Orbital pool preparation", i), s.abort()
        }), r)
    }
    return {
        start: o,
        dispose() {
            s.abort()
        }
    }
}
const ph = `
precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
uniform bool basin;
uniform float poolLevel;
in vec3 position,priorPosition;
out vec3 displacement;
void main(){
  displacement=priorPosition-position;
  // The pool uses a radial grid around the opening. When it contracts,
  // vertices on the flat part slide without carrying water sideways.
  if(basin)displacement.xz*=smoothstep(.03,.41,position.y-poolLevel);
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,
    ml = {
        side: Ca,
        depthTest: !1,
        depthWrite: !1
    };

function uh(e, t, n, s, a) {
    const r = new x1,
        o = [],
        i = [],
        {
            data: c,
            width: l,
            height: f
        } = s.orbitLine.value.image,
        h = new Mr(new Float32Array(c.length), l, f, s.orbitLine.value.format, s.orbitLine.value.type);
    h.name = "Ligne d’eau précédente";
    const d = {
        depthTex: R(a),
        priorLine: R(h),
        priorEye: R(new ae),
        priorClock: R(0),
        priorTime: R(0),
        priorImpact: R(0),
        priorLift: R(0)
    };
    for (const v of [n.surface, n.mass]) {
        const b = new bc,
            {
                position: g
            } = v.attributes,
            x = new pc(new Float32Array(g.array.length), 3).setUsage(M2);
        b.setAttribute("position", g), b.setAttribute("priorPosition", x), b.setIndex(v.index), b.boundingSphere = v.boundingSphere;
        const k = v === n.surface,
            S = En(ph, nl, {
                basin: R(k),
                poolLevel: s.poolLevel,
                depthTex: d.depthTex,
                reactive: R(k ? .42 : .57)
            }, ml),
            L = new On(b, S);
        r.add(L), i.push({
            source: v,
            mesh: L,
            prior: x,
            live: !1
        })
    }
    for (const v of e.children) {
        const {
            actor: b
        } = v.material.uniforms;
        if (!b.value) continue;
        const g = En(t, nl, {
                ...s,
                ...d,
                actor: b,
                reactive: R(v.material.transparent ? .64 : .12)
            }, {
                ...ml,
                defines: {
                    ACTOR_MOTION: 1
                }
            }),
            x = new On(v.geometry, g);
        x.frustumCulled = !1, r.add(x), o.push({
            mesh: x,
            source: v
        })
    }
    let m = !1;

    function p(v, b, g, x, k = !0) {
        const S = s.clockTime.value - d.priorClock.value;
        if (m && g && S >= 0 && S < .25) {
            d.depthTex.value = x;
            for (const {
                    source: L,
                    mesh: z
                }
                of o) z.visible = L.visible;
            for (const {
                    source: L,
                    mesh: z,
                    live: T
                }
                of i) z.visible = k && T && L.drawRange.count > 0;
            v.render(r, b)
        }
        for (const L of i) {
            const {
                source: z,
                prior: T
            } = L;
            L.live = k && z.drawRange.count > 0, L.live && (T.array.set(z.attributes.position.array), T.needsUpdate = !0)
        }
        h.image.data.set(c), h.needsUpdate = !0, d.priorEye.value.copy(s.orbitEye.value), d.priorClock.value = s.clockTime.value, d.priorTime.value = s.orbitTime.value, d.priorImpact.value = s.impact.value, d.priorLift.value = s.lift.value, m = !0
    }

    function u() {
        for (const {
                mesh: v
            }
            of i) v.geometry.dispose();
        for (const v of r.children) v.material.dispose();
        h.dispose()
    }
    return {
        actors: r,
        draw: p,
        dispose: u,
        reset() {
            m = !1
        }
    }
}
const X1 = .044,
    Q1 = -.13,
    tn = 176,
    t1 = 25 - 2 * X1,
    Wi = t1 / tn,
    {
        sin: Ha,
        exp: pl,
        min: _r,
        max: jn,
        sqrt: ul
    } = Math,
    ms = e => _r(1, jn(0, e)),
    Ht = e => ms(e) ** 2 * (3 - 2 * ms(e)),
    kc = e => e <= 5 || e >= 171 || (e + 2) % 24 < 5 || e > 141 && e < 165 && e % 2 === 1,
    o3 = e => kc(e) ? .067 : .06;

function vh(e) {
    const t = e ? [
        [.14, -1],
        [.64, -.97],
        [.93, -.65],
        [1, -.28],
        [1, .32],
        [.93, .65],
        [.64, .97],
        [.14, 1],
        [.14, -1]
    ] : [
        [.15, -.93],
        [.24, -.996],
        [.59, -1],
        [.76, -.93],
        [.91, -.76],
        [.986, -.52],
        [1, -.066],
        [1.018, -.034],
        [1.018, .034],
        [1, .066],
        [.986, .52],
        [.91, .76],
        [.76, .93],
        [.59, 1],
        [.24, .996],
        [.15, .93],
        [.15, -.93]
    ];
    return new _f(t.map(n => new xc(...n)), e ? 10 : 16)
}

function fu(e) {
    const t = e.motion(30),
        n = i0(91747),
        s = vh(e.compact),
        a = e.compact ? 6 : 9,
        r = new L2(.008, .008, t1, a, tn, !0);
    for (let c = 0; c <= a; c++) r.attributes.position.setY(c, t1 * .5 - .026), r.attributes.position.setY((a + 1) * tn + c, -t1 * .5 + .026);
    t.at(0, Q1, -12.5, 0, -w).mesh("linen", 10388821, r, 0, 0, 0, 1, 1, 1, {
        rough: .33,
        u: q * .008,
        v: t1,
        size: .079
    });
    const o = [12788504, 13117722, 11082259, 13840927],
        i = [15194805, 14010788, 15589830, 14865071];
    for (let c = 1; c < tn; c++) {
        const l = kc(c) ? o : i,
            f = l[Math.floor(n() * l.length)],
            h = o3(c) * (.987 + .026 * n()),
            d = .0605 - .003 * n();
        t.at(0, Q1, -X1 - Wi * c, 0, -w).mesh("enamel", f, s, 0, 0, 0, h, d, h, {
            size: 1,
            u: q,
            v: 3.55,
            ox: n(),
            oy: n(),
            rough: .124 + n() * .086,
            metal: .006,
            fx: 126
        })
    }
    for (const c of [-1, 1]) {
        const l = c < 0 ? -X1 : X1 - 25,
            f = t.at(0, Q1, l);
        if (c < 0) f.at(0, 0, 0, w).torus("chrome", 12762268, 0, 0, 0, .017, .0042, 20, 6);
        else {
            const h = [];
            for (let d = 0; d <= 12; d++) {
                const m = -.4 + 4.63 * d / 12;
                h.push([0, .02 * Ha(m), -.02 * Math.cos(m)])
            }
            f.tube("chrome", 12762268, h, .0047, 22, 6);
            for (const d of [0, 12]) f.ball("chrome", 13747622, ...h[d], .0048, .0048, .0048, 8)
        }
        f.rod("metal", 9863517, [0, 0, c * .017], [0, 0, c * .061], .011, 12, .009);
        for (const h of [.021, .048, .056]) f.torus("satin", 8877384, 0, 0, c * h, .0105, .0018, 14, 5)
    }
}

function bh(e) {
    const t = tn + 1,
        n = t * 4,
        s = new Float32Array(2 * n),
        a = new Float32Array(n),
        r = new Mr(s, t, 2, Uf, Wf);
    r.name = "Ligne d’eau", e.orbitLine = {
        value: r
    };
    const o = new ae,
        i = new ae,
        c = new Ai,
        l = new Ai,
        f = [0, 0],
        h = new Float32Array(n),
        d = new Float32Array(n),
        m = new Float32Array(n);
    let p = -1,
        u = -1;

    function v(g, x, k, S) {
        const L = g - p;
        if (p = g, L < 0 || L > .32) {
            d.fill(0), m.fill(0), u = -1;
            return
        }
        if (g > u) return;
        S || h.fill(0);
        const z = Math.ceil(L * 90),
            T = L / jn(1, z),
            P = ((3.4 + 2 * k) / Wi) ** 2;
        for (let M = 0; M < z; M++) {
            for (let j = 4; j < n; j += 4) {
                const A = h[j + 2];
                for (let F = j; F <= j + 1; F++) {
                    const V = d[F],
                        _ = m[F],
                        E = F + 4 < n ? d[F + 4] : V * x,
                        ee = P * (d[F - 4] + E - 2 * V),
                        U = A * (580 * (h[F] - V) - 24 * _);
                    m[F] += T * (ee + U - 30 * V - 3.55 * _)
                }
            }
            for (let j = 4; j < n; j += 4)
                for (let A = j; A <= j + 1; A++) d[A] += T * m[A]
        }
        for (let M = 4; M < n; M += 4) {
            const j = M === n - 4 ? x : 1;
            a[M] += j * d[M], a[M + 1] += j * d[M + 1]
        }
    }

    function b(g, x, k) {
        const {
            clockTime: S,
            orbitTime: L,
            lift: z,
            impact: T,
            night: P = 0
        } = g, M = L - 15, j = 1 - pl(-4.4 * jn(0, M)), A = z * j, F = A * A, {
            center: V,
            radii: _
        } = k, E = k.profile.level + .012, ee = k.column(V.x + .6, V.z - .58 * _.z, f), ge = (ee ? .55 * V.y + .45 * ee[1] : V.y + .54 * _.y) - E, Je = (1 - .12 * P) * Ht((z - .79) / .18), de = Je > 0 && k.column(.9 * (V.x - .16), V.z + 1.65, f), et = de ? (de[0] + .37 - E) / ge : 0, ut = Je * _r(1.38, jn(.22, 4 * (et - .264))), Ge = Ht((T + 1.25) / 1.8), Oe = Ht((z - .02) / .69) * j;
        for (let we = 0; we <= tn; we++) {
            const Fe = we * 4,
                Pe = X1 + Wi * we,
                Ke = Ht(we / 6) * (1 - (1 - j) * Ht((we - tn + 6) / 6)),
                Rt = Ht((Pe - 12) / 7),
                mn = Ht((Pe - 17.4) / 7),
                lo = Ht((Pe - 21.25) / 4.47),
                Go = Ht((Pe - 22.9) / 2.2),
                Yo = -Pe + F * (.05 * Rt + .92 * mn + 3.51 * lo + (V.z + 19) * Rt),
                Na = .017 * Ha(.63 * Pe - .86 * S) + .011 * Ha(1.2 * Pe + .59 * S),
                Ho = M - (25 - Pe) / 10.3,
                ua = Ho > 0 ? .075 * pl(-2.65 * Ho) * Ha(22 * Ho) : 0,
                Ko = Ke * (Na + ua + A * ((V.x - .16) * Rt - .36 * mn + 2.92 * lo - .54 * Go) + Ge * Rt * (.81 * Ha(.56 * Pe - .6) + .22 * Ha(.9 * Pe + .28 * S))),
                O = k.height(Ko, Yo) + .012,
                Y = ms((Pe - 11.65) / 12.1),
                I = (Y - 5 * jn(0, Y - .9) ** 2) / .95,
                H = E + ge * (I * (.055 + .945 * I + ut * (1 - I)) - .184 * Go),
                ie = (1 - j) * z * 1.64 * Rt * Ht((25 - Pe) / 4.8),
                ve = O + jn(0, E + ie - O) * Ht(ie / .076);
            let Te = Q1 + Ke * (ve - Q1);
            if (Te += (H - Te) * Oe * Ht((Pe - 11.2) / 4) + .44 * ua * Ke, x?.swimming) {
                const ce = Ko - x.x,
                    tt = Te - x.y + .16,
                    rt = Yo - x.z,
                    qt = Ke * Ht(1 - (ce * ce * 3.1 + tt * tt * 1.72 + rt * rt * .85)),
                    ht = Ht((tt - .03) / .18);
                h[Fe] = qt * (ce / ul(ce * ce + .034) * .33 + .83 * ht * (1 - ht)), h[Fe + 1] = qt * (.52 * ht - .35), h[Fe + 2] = qt, qt > 0 && (u = L + 5)
            }
            a[Fe] = Ko, a[Fe + 1] = Te, a[Fe + 2] = Yo
        }
        const Ye = Ht((L - 11) / 1.6) * (1 - Ht((L - 16.7) / 1.6));
        if (Ye > 0 || T > 0 && T < 1.8) {
            const we = 1 - Ht((T - .79) / 1.01);
            for (let Fe = 4; Fe < n; Fe += 4) {
                let Pe = 0;
                for (let Rt = -6; Rt <= 6; Rt++) Pe += (7 - Math.abs(Rt)) * a[jn(0, _r(n - 4, Fe + Rt * 4)) + 1];
                const Ke = Pe / 49;
                a[Fe + 3] = Ye ? Ke : Ke - .36 * jn(0, Ke - E)
            }
            for (let Fe = 1; Fe <= tn; Fe++) {
                const Pe = Fe * 4,
                    Ke = Ye ? Ye * Ht((Fe - 84) / 10) * Ht((tn - Fe) / 12) : we;
                a[Pe + 1] += Ke * (a[Pe + 3] - a[Pe + 1])
            }
        }
        v(L, j, ut, x?.swimming);
        let D0 = 0;
        for (let we = 4; we < n; we += 4) {
            const Fe = a[we] - a[we - 4],
                Pe = a[we + 1] - a[we - 3],
                Ke = a[we + 2] - a[we - 2];
            D0 += ul(Fe * Fe + Pe * Pe + Ke * Ke), a[we + 3] = D0
        }
        const Pn = (D0 - j * jn(0, D0 - t1)) / tn;
        let Ot = 4;
        for (let we = 0; we <= tn; we++) {
            const Fe = we * Pn,
                Pe = we * 4;
            for (; Ot < n - 4 && a[Ot + 3] < Fe;) Ot += 4;
            const Ke = ms((Fe - a[Ot - 1]) / jn(1e-7, a[Ot + 3] - a[Ot - 1]));
            for (let Rt = 0; Rt < 3; Rt++) s[Pe + Rt] = a[Ot - 4 + Rt] * (1 - Ke) + a[Ot + Rt] * Ke;
            s[Pe + 3] = we === 0 || we === tn ? .008 : o3(we) * (kc(we) ? 1 : -1)
        }
        i.set(0, 0, 1), c.identity();
        for (let we = 0; we <= tn; we++) {
            const Fe = we * 4,
                Pe = jn(Fe - 4, 0),
                Ke = _r(Fe + 4, n - 4);
            o.set(s[Pe] - s[Ke], s[Pe + 1] - s[Ke + 1], s[Pe + 2] - s[Ke + 2]).normalize(), c.premultiply(l.setFromUnitVectors(i, o)), c.toArray(s, n + Fe), i.copy(o)
        }
        r.needsUpdate = !0
    }
    return {
        update: b,
        dispose() {
            r.dispose()
        }
    }
}
const xh = `precision highp float;
precision highp int;
uniform vec3 waterCenter,sunDir;
uniform float clockTime,night,lift,poolLevel;
uniform vec2 fluxPixels;
uniform sampler2D interfaces,freeSurface;
in vec2 uv;
layout(location=0) out vec4 transmitted;
layout(location=1) out vec4 reflected;
#ifdef FOCUSED
layout(location=2) out vec4 ellipses;
#endif
#define ORBIT_CAST
#include <receivers>
#include <slopes>
#include <landing>

// The sign of the power selects wall/deck (+) or vault (-).
vec4 receiver(vec3 p,vec3 ray,float power){
  if(ray.y<-.065&&p.y>poolLevel){
    // A third Snell event when a ray from the lens meets the pool.
    float t=(poolLevel-p.y)/ray.y;
    vec2 a=p.xz+t*ray.xz;
    vec2 uv=(a-orbitPoolMid)/vec2(10.,25.)+.5;
    // A grazing ray can pass over water at the nominal waterline but
    // hit the dry rim first, especially once the basin has drained.
    vec2 rim=p.xz+ray.xz*max(.0,p.y)/(-ray.y);
    if(all(lessThan(abs(uv-.5),vec2(.5)))&&all(lessThan(abs(rim-orbitPoolMid),vec2(5.,12.5)))){
      vec4 wave=textureLod(freeSurface,uv,0.);
      if(wave.y<.55)return vec4(0.);
      t=max(.0,(wave.w-p.y)/ray.y);
      a=p.xz+t*ray.xz;
      vec3 n=poolDetail(vec3(a.x,wave.w,a.y),normalize(wave.xyz),clockTime,.135);
      float c=-dot(n,ray);
      if(c<.02)return vec4(0.);
      vec3 wet=refract(ray,n,1./orbitIOR);
      float d=(2.8+wave.w)/max(.1,-wet.y);
      vec2 bed=a+d*wet.xz;
      if(any(greaterThan(abs(bed-orbitPoolMid),vec2(5.,12.5))))return vec4(0.);
      float f=(1.-orbitFresnel(c))*exp(-.097*d);
      return vec4(bed+orbitReturnOffset,t+d,power*f);
    }
  }
  if(ray.y>.17){
    vec3 crown=orbitCrown(p,ray);
    if(crown.z>.0&&all(lessThan(abs(crown.xy),orbitVaultSpan*.5)))
      return vec4(crown,-power);
  }
  // Continue around the other two sides of the deck, then up the
  // clock wall. Each chart's scale compensates for its packing density.
  float wall=(p.z+28.5)/max(.0001,-ray.z);
  float deck=ray.y<-.001&&p.y>0.?-p.y/ray.y:1e4;
  float t=min(wall,deck);
  vec3 q=p+t*ray;
  if(t<26.&&q.x>=-7.5&&q.x<=(q.y<3.45?9.1:12.5)){
    if(q.z<=-25.&&q.y<=10.9)return vec4(orbitEnd(q),t,power*orbitEndScale);
    if(q.x<=-5.&&q.z<=0.&&t==deck)return vec4(orbitWest(q),t,power*orbitWestScale);
  }
  return vec4(orbitBank(p,ray),power);
}

// A finite pencil of rays, in metres on the receiver. The integrated
// density of the truncated Gaussian is .174 times its diameter squared.
vec4 packet(vec4 hit,out vec2 axis){
  axis=vec2(0.);
  vec2 du=dFdx(hit.xy),dv=dFdy(hit.xy);
  bool high=hit.w<0.;
  float power=abs(hit.w);
  vec2 span=high?orbitVaultSpan:orbitBankSpan;
  vec2 coord=2.*hit.xy/span;
  if(power<.0001||hit.z<=0.||any(greaterThan(abs(coord),vec2(1.))))return vec4(0.);
  vec2 pixels=vec2(textureSize(interfaces,0))*vec2(.5,1.);
  float cell=orbitBeamSpan.x*orbitBeamSpan.y/(pixels.x*pixels.y);
  vec2 density=fluxPixels/span;
  float scale=density.x*density.y;
#ifdef FOCUSED
  // Propagate the beam covariance in receiver pixels. At a fold one
  // direction compresses while the other stretches along the filament.
  // The two diameters and the principal direction specify that ellipse.
  vec2 a=du*density,b=dv*density;
  vec2 blur=(.47*sqrt(cell)+.0026*hit.z)*density;
  vec2 diag=blur*blur+.191*(a*a+b*b);
  float crossTerm=.191*(a.x*a.y+b.x*b.y);
  float gap=length(vec2(diag.x-diag.y,2.*crossTerm));
  float major=.5*(diag.x+diag.y+gap);
  float minor=max(major/256.,major-gap);
  vec2 direction=diag.x>diag.y?vec2(major-diag.y,crossTerm):vec2(crossTerm,major-diag.x);
  float x=max(4.,6.*sqrt(major)),y=max(3.5,6.*sqrt(minor));
  float exposure=power*cell*scale/(.174*x*y);
  if(exposure<.0002)return vec4(0.);
  // Limit overdraw to less than the original 32x32 square. Attenuate
  // using the *full* area, so clipping the wings of a diffuse beam
  // can never promote it to a bright dot.
  x=min(x,74.);
  y=min(y,26.);
  float crop=min(1.,sqrt(980./(x*y)));
  axis=(gap>.00001?normalize(direction):vec2(1.,0.))*(x*crop);
  float size=y*crop;
#else
  float spread=max(length(du),length(dv));
  float stepArea=abs(du.x*dv.y-du.y*dv.x);
  float sigma=.72*sqrt(cell)+.003*hit.z;
  float diameter=6.*sqrt(scale*(sigma*sigma+.217*spread*spread));
  float size=clamp(diameter,4.,32.);
  power*=1.-smoothstep(cell*12.,cell*32.,stepArea);
  power*=1.-smoothstep(size,2.*size,diameter);
  float exposure=power*cell*scale/(.174*size*size);
#endif
  return vec4(coord,size,high?-exposure:exposure);
}

void traceLens(out vec4 through,out vec4 bounce){
  through=vec4(0.);
  bounce=vec4(0.);
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec4 entry=textureLod(interfaces,uv*vec2(.5,1.),0.);
  if(dot(entry.xyz,entry.xyz)<.25)return;
  vec3 local=vec3((uv-.5)*orbitBeamSpan,entry.w);
  vec3 p=waterCenter+frame*local;
  vec3 n=lensDetail(p,normalize(entry.xyz),clockTime,.102);
  bool dark=night>.39;
  vec3 incident=-sunDir;
  float power=smoothstep(.09,.63,lift);
  if(dark){
    // Undo the bend at the pool to find the footprint of the closest
    // projector. Refract through the actual swimmer-disturbed sheet.
    vec2 lamp=orbitLamp(p.xz),source=orbitProjector(lamp);
    vec2 foot=orbitLampFoot(p,source,poolLevel);
    vec4 wave=textureLod(freeSurface,(foot-orbitPoolMid)/vec2(10.,25.)+.5,0.);
    float covered=smoothstep(.25,.88,wave.y)*(1.-smoothstep(.047,.19,length(wave.xz)));
    vec3 base=normalize(mix(orbitZenith,wave.xyz,covered));
    vec3 top=vec3(foot.x,mix(poolLevel,wave.w,covered),foot.y);
    vec3 beam=normalize(vec3(foot.x-source.x,9.+top.y,foot.y-source.y));
    float group=orbitLampGroup(p.xz,lamp);
    vec3 air=refract(beam,-poolDetail(top,base,clockTime,.14),orbitIOR);
    incident=normalize(mix(orbitZenith,air,group));
    power*=smoothstep(.42,.94,night)*(.13+.87*orbitLampWeight(foot-lamp)*group);
  }else{
    power*=orbitAperture(p,sunDir)*(1.-smoothstep(.01,.35,night));
  }
  float c=-dot(n,incident);
  if(c<=.01)return;
  if(power<.005)return;
  float f=orbitFresnel(c);
  bounce=receiver(p,reflect(incident,n),power*f*(dark?1.6:4.));
  vec3 wet=refract(incident,n,1./orbitIOR);
  vec3 d=transpose(frame)*wet;
  float t=0.;
  vec4 exitPoint;
  // Back-surface depth is parameterized along the incident direction.
  // Iterate against its actual tangent planes after the first bend.
  for(int i=0;i<4;i++){
    vec3 q=local+t*d;
    vec2 st=q.xy/orbitBeamSpan+.5;
    if(any(greaterThan(abs(st-.5),vec2(.499))))return;
    exitPoint=textureLod(interfaces,vec2(.5+.5*st.x,st.y),0.);
    float facing=dot(exitPoint.xyz,frame[2]);
    float along=dot(exitPoint.xyz,wet);
    if(facing<=.01||along<=.02)return;
    float coverage=length(exitPoint.xyz);
    float correction=(exitPoint.w/coverage-q.z)*facing/max(.21,along);
    t=clamp(t+correction,.0,11.);
    if(i==3)power*=smoothstep(.24,.88,coverage)*(1.-smoothstep(.025,.19,abs(correction)));
  }
  if(t<.025)return;
  vec3 end=p+t*wet;
  vec3 normal=lensDetail(end,normalize(exitPoint.xyz),clockTime,.105);
  vec3 air=refract(wet,-normal,orbitIOR);
  float cosine=dot(air,normal);
  if(cosine<=.01)return;
  float throughput=(1.-f)*(1.-orbitFresnel(cosine))*exp(-.158*t);
  through=receiver(end,air,power*throughput*(dark?.62:.91));
}

void main(){
  vec4 through,bounce;
  traceLens(through,bounce);
  // Resolve differentials together across each quad, including rays
  // that left the volume early or met total internal reflection.
  vec2 a,b;
  transmitted=packet(through,a);
  reflected=packet(bounce,b);
#ifdef FOCUSED
  ellipses=vec4(a,b);
#endif
}
`,
    gh = `
precision highp float;
precision highp int;
in vec3 position,normal;
uniform vec3 waterCenter,sunDir;
uniform float night;
out vec4 samplePoint;
#define ORBIT_CAST
#include <receivers>
void main(){
  // Fill both halves of the atlas from the same closed surface. Reversing
  // depth on the right keeps the last interface instead of the first.
  vec3 p=transpose(orbitBeamFrame(sunDir,night))*(position-waterCenter);
  float signZ=gl_InstanceID==0?1.:-1.;
  samplePoint=vec4(normal,p.z);
  gl_Position=vec4(p.xy*vec2(1.,2.)/orbitBeamSpan-vec2(.5*signZ,0.),p.z*signZ/8.,1.);
}`,
    yh = `
precision highp float;
precision highp int;
uniform sampler2D transmitted,reflected;
flat out vec2 energy;
#ifdef FOCUSED
uniform sampler2D ellipses;
uniform vec2 fluxPixels;
out vec2 ellipseUV;
#endif
void main(){
#ifdef FOCUSED
  // The GPU renderer submits one four-vertex strip per photon.
  // Orient that strip along the beam, so a stretched caustic still
  // has a small raster footprint and keeps its thin transverse axis.
  int id=gl_InstanceID;
#else
  int id=gl_VertexID;
#endif
  ivec2 size=textureSize(transmitted,0);
  int i=id/2;
  ivec2 q=ivec2(i%size.x,i/size.x);
  vec4 hit=id%2==0?texelFetch(transmitted,q,0):texelFetch(reflected,q,0);
  gl_Position=hit.z>0.?vec4(hit.xy,0.,1.):vec4(-3.,-3.,0.,1.);
  energy=max(vec2(-hit.w,hit.w),0.);
#ifdef FOCUSED
  if(hit.z<=0.)return;
  vec4 axes=texelFetch(ellipses,q,0);
  vec2 major=id%2==0?axes.xy:axes.zw;
  vec2 minor=normalize(vec2(-major.y,major.x))*hit.z;
  ellipseUV=vec2(gl_VertexID&1,gl_VertexID>>1)-.5;
  gl_Position.xy+=2.*(major*ellipseUV.x+minor*ellipseUV.y)/fluxPixels;
#else
  gl_PointSize=hit.z;
#endif
}`,
    wh = `
precision highp float;
flat in vec2 energy;
#ifdef FOCUSED
in vec2 ellipseUV;
#endif
out vec4 result;
void main(){
#ifdef FOCUSED
  vec2 d=ellipseUV;
#else
  vec2 d=gl_PointCoord-.5;
#endif
  result=vec4(0.,0.,energy*max(.0,exp(-17.65*dot(d,d))-.004));
}`;

function zh(e, t, n, s, a) {
    const r = t ? 112 : 208,
        o = t ? "" : `#define FOCUSED
`,
        i = new cs(r * 2, r, {
            type: $i,
            depthBuffer: !0
        }),
        c = new cs(r, r, {
            type: $i,
            depthBuffer: !1,
            count: t ? 2 : 3,
            minFilter: Jc,
            magFilter: Jc
        });
    i.texture.name = "Apesanteur • interfaces", c.textures[0].name = "Apesanteur • transmitted rays", c.textures[1].name = "Apesanteur • reflected rays", t || (c.textures[2].name = "Apesanteur • lens footprints");
    const l = new gc;
    l.instanceCount = 2;
    const f = new On(l, En(a(gh), s, e, {
        side: Ca
    }));
    f.frustumCulled = !1;
    const h = W1(o + a(xh), {
            ...e,
            interfaces: R(i.texture)
        }),
        d = new Gf(new bc, En(o + yh, o + wh, {
            transmitted: R(c.textures[0]),
            reflected: R(c.textures[1]),
            ...t ? {} : {
                ellipses: R(c.textures[2]),
                fluxPixels: e.fluxPixels
            }
        }, n));
    d.frustumCulled = !1, d.geometry.setDrawRange(0, r * r * 2);

    function m(u, v, b, g) {
        l.index || (l.setIndex(b.mass.index), l.setAttribute("position", b.mass.attributes.position), l.setAttribute("normal", b.mass.attributes.normal)), l.setDrawRange(0, b.mainCount), e.waterCenter.value = b.center, d.visible = g.lift > .09, d.visible && (u.setRenderTarget(i), u.render(f, v), h.render(u, c))
    }

    function p() {
        for (const u of [l, f.material, h.material, d.geometry, d.material, i, c]) u.dispose()
    }
    return {
        photons: d,
        update: m,
        dispose: p,
        interfaces: i.texture,
        warm: {
            interfaces: i,
            packets: c,
            mesh: f,
            transport: h
        }
    }
}
const kh = `// Solve the positive root on the upper half of the ceramic barrel.
vec3 orbitCrown(vec3 start,vec3 ray){
  vec2 org=(start.xy-vec2(2.5,orbitEave))/orbitVaultRadii;
  vec2 dir=ray.xy/orbitVaultRadii;
  float a=max(.0001,dot(dir,dir)),b=dot(org,dir);
  float c=dot(org,org)-1.;
  float disc=b*b-a*c;
  float t=clamp((sqrt(max(.0,disc))-b)/a,0.,20.);
  vec3 hit=start+t*ray;
  if(hit.z>5.){
    // The arch stops this beam before it reaches the ceramic barrel.
    t=(5.-start.z)/max(.001,ray.z);
    hit=start+t*ray;
    bool upper=hit.y>orbitEave-.35&&abs(hit.x-2.5)<orbitVaultRadii.x;
    return vec3(orbitEntryArch(hit),upper?t:0.);
  }
  bool valid=hit.y>orbitEave&&disc>0.&&t<20.;
  return vec3(hit.xz-orbitVaultMid,valid?t:0.);
}

// Unfold both banks around their shared vertical. Where the weightless
// lens bends a ray below horizontal, continue the image onto terrazzo.
vec3 orbitBank(vec3 start,vec3 ray){
  vec2 times=(vec2(9.1,5.)-start.xz)/max(ray.xz,vec2(.001));
  float t=min(28.,min(times.x,times.y));
  if(ray.y<-.001)t=min(t,max(.0,start.y)/(-ray.y));
  vec3 hit=start+t*ray;
  // A second wall sits 3.4 m behind the changing stalls, above the
  // promenade. Only light that cleared its brass rail reaches it.
  if(hit.x>=9.099&&hit.y>3.45){
    float t2=(12.5-start.x)/max(.001,ray.x);
    float lip=start.y+(7.55-start.x)*ray.y/max(.001,ray.x);
    vec3 high=start+t2*ray;
    bool lit=lip>3.45&&t2<min(28.,times.y)&&high.y>3.45&&high.y<orbitEave;
    return vec3(vec2(9.1+high.y,high.z)-orbitBankMid,lit?t2:0.);
  }
  bool east=hit.x-9.1>hit.z-5.;
  vec2 unfolded=east?vec2(hit.x+hit.y,hit.z):vec2(hit.z+4.1+hit.y,14.1-hit.x);
  return vec3(unfolded-orbitBankMid,t<28.&&hit.y>=-.01&&hit.y<orbitEave?t:0.);
}
`,
    a3 = `// Short-wave slope spectrum shared with the photons. The mesh carries
// the swell, swimmer and impact. Fade each band as soon as it becomes
// too small for the receiver's footprint (metres per pixel or photon).
vec3 poolDetail(vec3 p,vec3 n,float t,float footprint){
  // Displace wave phase by the long recirculating currents. The two
  // reflected wave trains arrive at different angles and frequencies.
  vec2 q=p.xz;
  t*=.69;
  q+=.28*sin(q.yx*vec2(.93,1.41)+vec2(.63,-.76)*t)
    +.155*cos(mat2(.71,-1.53,1.92,.81)*q+vec2(-.41,.82)*t);
  vec4 band=1.-smoothstep(vec4(.103,.071,.032,.012),vec4(.36,.215,.119,.053),vec4(footprint));
  vec4 a=cos(q.x*vec4(5.1,-7.6,1.31,11.4)+q.y*vec4(-3.4,-2.19,9.3,1.48)
    -t*vec4(7.75,8.82,9.63,10.62)+vec4(0.,.37,4.5,3.1))*
      vec4(.011,.011,.009,.011)*band.x;
  vec4 b=cos(q.x*vec4(7.5,-11.3,-8.7,-13.5)+q.y*vec4(10.36,9.24,-14.1,-12.63)
    -t*vec4(11.22,12.02,12.74,13.49)+vec4(1.2,3.2,.7,4.7))*
      vec4(.0115,.012,.010,.009)*band.y;
  vec4 c=cos(q.x*vec4(21.6,-2.6,-24.1,18.33)+q.y*vec4(-.65,-23.4,12.53,-24.)
    -t*vec4(14.61,15.23,16.4,17.38)+vec4(.3,2.,4.,1.35))*
      vec4(.008,.008,.007,.006)*band.z;
  vec4 d=cos(q.x*vec4(-33.,11.1,33.05,-60.1)+q.y*vec4(-16.,40.7,-43.2,35.2)
    -t*vec4(19.18,20.5,23.32,26.55)+vec4(0.,.89,3.5,5.45))*
      vec4(.004,.004,.0035,.003)*band.w;
  vec2 slope=vec2(
      dot(a,vec4(.832,-.961,.14,.992))+dot(b,vec4(.587,-.774,-.525,-.73))
     +dot(c,vec4(.999,-.11,-.888,.607))+dot(d,vec4(-.90,.263,.608,-.863)),
      dot(a,vec4(-.555,-.277,.99,.129))+dot(b,vec4(.810,.633,-.851,-.683))
     +dot(c,vec4(-.03,-.994,.461,-.795))+dot(d,vec4(-.436,.965,-.794,.505)));
  // Capillary rise along the four tiled edges.
  vec2 nearWall=vec2(5.,12.5)-abs(p.xz+vec2(0.,12.5));
  slope+=.23*sign(p.xz+vec2(0.,12.5))*exp(-168.*max(nearWall,vec2(0.)));
  return normalize(n-vec3(slope.x,0.,slope.y));
}

// Project the gradient of a 3D travelling field into the tangent plane.
// No longitude seam or poles when the neck twists and turns inside out.
vec3 lensDetail(vec3 p,vec3 n,float t,float footprint){
  vec3 q=p+.074*sin(p.yzx*1.73+vec3(.4,-.85,.695)*t);
  vec4 a=cos(q.x*vec4(4.8,-9.7,12.4,21.)+q.y*vec4(-8.6,7.5,21.,-42.)
    +q.z*vec4(3.8,12.9,-22.5,-15.)-t*vec4(1.02,1.88,3.23,5.36));
  a*=vec4(.008,.0055,.004,.0025)*(1.-smoothstep(vec4(.1,.06,.035,.018),
      vec4(.33,.2,.09,.056),vec4(footprint)));
  vec3 slope=vec3(dot(a,vec4(.455,-.545,.37,.426)),dot(a,vec4(-.814,.42,.632,-.853)),
    dot(a,vec4(.36,.724,-.678,-.305)));

  // A second, crossing train carried by the slow recirculation.
  // Fade fully at the coarser photon spacing to conserve its flux.
  vec3 q2=q+.092*sin(q.zxy*3.23+vec3(.71,-.25,.34)*t);
  vec4 b=cos(q2.x*vec4(9.4,-9.4,26.1,-34.4)+q2.y*vec4(4.4,17.8,-16.7,37.8)
       +q2.z*vec4(-6.8,-7.9,-6.2,-21.6)+t*vec4(.84,1.29,-2.94,4.52));
  b*=vec4(.009,.007,.0045,.003)*(1.-smoothstep(vec4(.035,.026,.018,.011),vec4(.101,.087,.071,.043),vec4(footprint)));
  slope+=vec3(dot(b,vec4(.756,-.435,.826,-.618)),dot(b,vec4(.354,.823,-.529,.68)),
            dot(b,vec4(-.547,-.365,-.196,-.389)));
  return normalize(n-slope+n*dot(n,slope));
}
`,
    qc = `// R and G are two planes normal to the pool's vertical, recentered along
// the refracted ray. B wraps the vault and the arch above the green door.
// A unwraps the changing-room
// side of the deck, continuing up the wall and around the near corner.
// The right half of A receives light that traversed the detached mass.
// The strip above the bed holds the clock wall and the remaining deck.
const vec2 orbitPoolSpan=vec2(10.65,25.65);
const vec2 orbitBeamSpan=vec2(11.8,11.);
const vec2 orbitVaultSpan=vec2(20.,37.5);
const vec2 orbitBankSpan=vec2(23.5,51.2);
const vec2 orbitBankMid=vec2(15.75,-2.9);
const vec2 orbitReturnOffset=vec2(22.,0.)-orbitBankMid;
const vec2 orbitPoolMid=vec2(0.,-12.5);
const vec2 orbitVaultMid=vec2(2.5,-9.75);
const vec3 orbitZenith=vec3(0.,1.,0.);
const float orbitIOR=1.3333;
const float orbitShallow=1.02;

// Continue the vault chart down the end wall. A top-down lookup on
// this vertical surface would repeat one row for its entire height.
vec2 orbitEntryArch(vec3 p){
  float x=(p.x-2.5)/orbitVaultRadii.x;
  float arch=orbitEave+orbitVaultRadii.y*sqrt(max(0.,1.-x*x));
  return vec2(p.x,5.+max(.0,arch-p.y))-orbitVaultMid;
}

// Continue the deep end of the deck around the corner and up behind
// the clock. Leave room for the long strip beneath the bronze arches.
const float orbitEndScale=.47;
vec2 orbitEnd(vec3 p){
  return vec2(20.31+orbitEndScale*(p.y-25.-p.z),p.x+8.73)-orbitBankMid;
}
const float orbitWestScale=.8;
vec2 orbitWest(vec3 p){
  return vec2(24.7+p.x,21.23+orbitWestScale*p.z)-orbitBankMid;
}

// First the sun, then the submerged projectors. The silhouette of the
// rolled shoulder must stay inside both half-images as the axis changes.
mat3 orbitBeamFrame(vec3 sun,float state){
  vec3 forward=state>.39?vec3(0.,1.,0.):-sun;
  vec3 right=normalize(vec3(-sun.z,0.,sun.x));
  return mat3(right,cross(forward,right),forward);
}

// Eight recessed lamps. Continue their optical axes to the virtual
// sources at y=-9, then undo the angular magnification at the pool
// surface to find where each ray left the pool.
vec2 orbitLamp(vec2 xz){
  return vec2(xz.x<0.?-2.5:2.5,-5.*clamp(round(-xz.y*.2),1.,4.));
}
vec2 orbitProjector(vec2 lamp){
  return lamp-vec2(.147*lamp.x,.066*(lamp.y+12.5));
}
vec2 orbitLampFoot(vec3 p,vec2 source,float level){
  float run=orbitIOR*max(0.,p.y-level);
  return mix(p.xz,source,run/(run+9.+level));
}
float orbitLampWeight(vec2 offset){
  return 1.-smoothstep(.8,2.43,length(offset));
}
float orbitLampGroup(vec2 xz,vec2 lamp){
  // Adjacent pencils overlap in their penumbra. Blend back to the
  // vertical at a shared edge, without adding seams past the last lamp.
  float dz=abs(clamp(xz.y,-20.,-5.)-lamp.y);
  return smoothstep(.0,.53,min(abs(xz.x),2.5-dz));
}

// Radius and centre measured on the clear side of the bronze putty bead.
// The railing sits a third of a metre in front of the arch. Keep its
// parallax and finite penumbra even for the near-horizontal solar rays.
float orbitAperture(vec3 p,vec3 dir){
  bool deep=(28.5+p.z)*(-dir.x)<(7.5+p.x)*(-dir.z);
  vec2 d=deep?dir.yx/max(-dir.z,.01):dir.yz/max(-dir.x,.01);
  float range=deep?28.5+p.z:7.5+p.x;
  vec2 yz=(deep?p.yx:p.yz)+range*d;
  float blur=.012+.006*range;
  vec2 corner=max(yz-vec2(orbitSpring,deep?-1.73:.1),0.);
  float opening=min(yz.x-.426,4.675-length(corner));
  float bay=deep?5.3:33.5/6.;
  float base=deep?7.5:28.5;
  float jamb=abs(mod(yz.y+base+.5*bay,bay)-.5*bay)-.14;
  float cover=smoothstep(-blur,blur,min(jamb,opening));
  vec2 rail=yz-.327*d;
  float post=abs(mod(rail.y+base+.125*bay,.25*bay)-.125*bay);
  float bar=1.-smoothstep(.0,.023+blur,abs(rail.x-.986));
  float baluster=1.-smoothstep(.0,.012+blur,post);
  return cover*(1.-bar*min(1.,.037/blur))*
    (1.-baluster*min(1.,.015/blur)*(1.-smoothstep(.955,1.01,rail.x)));
}

float orbitFresnel(float c){
  float t=sqrt(1.-(1.-c*c)/(orbitIOR*orbitIOR));
  vec2 r=(vec2(c,t)-orbitIOR*vec2(t,c))/(vec2(c,t)+orbitIOR*vec2(t,c));
  return .5*dot(r,r);
}

#ifndef ORBIT_CAST
uniform sampler2D orbitFlux,orbitInterfaces;
uniform vec3 orbitLensCenter;

// The interface atlas also tells us which solar rays were redirected
// before reaching the wall or the sheet. Test both depths so the pool
// does not lose sunlight when the mass floats clear of the beam.
float orbitLensVisibility(vec3 p){
  if(p.x>12.5)return 1.;
  if(lift<=.09||night>=.38)return 1.;
  vec3 d=transpose(orbitBeamFrame(sunDir,night))*(p-orbitLensCenter);
  vec2 uv=d.xy/orbitBeamSpan+.5;
  if(any(greaterThan(abs(uv-.5),vec2(.495))))return 1.;
  vec4 a=textureLod(orbitInterfaces,uv*vec2(.5,1.),0.);
  vec4 b=textureLod(orbitInterfaces,uv*vec2(.5,1.)+vec2(.5,0.),0.);
  float wet=max(.0,min(d.z,b.w)-a.w);
  float coverage=smoothstep(.07,.96,dot(a.xyz,a.xyz))*smoothstep(.09,.63,lift);
  float redirected=1.-exp(-2.3*wet);
  return 1.-.91*redirected*coverage*(1.-smoothstep(.24,.38,night));
}

float orbitFold(vec2 flux,float depth){
  float w=smoothstep(orbitShallow,2.8+poolLevel,depth);
  return mix(1.,mix(flux.g,flux.r,w),smoothstep(.0,.92,depth));
}

vec3 orbitPoolLight(vec3 p,vec3 n,float pitch,float width){
  float depth=poolLevel-p.y;
  vec3 wet=-refract(-sunDir,orbitZenith,1./orbitIOR);
  float distanceToAir=depth/wet.y;
  vec2 entry=p.xz+distanceToAir*wet.xz;
  vec2 uv=(entry-orbitPoolMid)/orbitPoolSpan+.5;
  float lod=log2(max(1.,max(.76*pitch,.006+.0023*depth)*width/orbitPoolSpan.x));
  vec3 absorb=exp(-vec3(.133,.077,.068)*distanceToAir);
  vec3 light=vec3(0.);
  float nl=max(0.,dot(wet,n));
  if(night<.999&&nl>.001&&all(lessThan(abs(uv-.5),vec2(.5)))){
    // Integrate the changing angular size of the solar disc and split
    // the spectrum slightly after a long run through clear water.
    vec3 top=vec3(entry.x,poolLevel,entry.y);
    float beam=orbitAperture(top,sunDir)*orbitLensVisibility(top);
    vec2 f=textureLod(orbitFlux,uv,lod).rg;
    vec3 focus=vec3(orbitFold(f,depth));
    if(beam>.015&&depth>.47&&lod<2.15){
      // Refraction compresses the solar disc in the plane of incidence.
      // Resolve that ellipse only where a texel is smaller than the disc.
      if(width>=600.){
        vec2 along=normalize(wet.xz);
        float r=max(.43*orbitPoolSpan.x/width,distanceToAir*.0013);
        float t=max(.65*orbitPoolSpan.x/width,distanceToAir*.0027);
        vec2 a=r*along/orbitPoolSpan,b=t*vec2(along.y,-along.x)/orbitPoolSpan;
        float f0=orbitFold(textureLod(orbitFlux,uv+a,lod).rg,depth);
        float f1=orbitFold(textureLod(orbitFlux,uv-a,lod).rg,depth);
        float f2=orbitFold(textureLod(orbitFlux,uv+b,lod).rg,depth);
        float f3=orbitFold(textureLod(orbitFlux,uv-b,lod).rg,depth);
        float mean=.15*(f0+f1+f2+f3)+.4*focus.g;
        float prism=(f0-f1)*distanceToAir*.00041/r;
        // At close range reject the broad wash around a fold while
        // preserving the energy gradient across its thin leading edge.
        float local=orbitFold(textureLod(orbitFlux,uv,lod+1.85).rg,depth);
        vec3 filtered=max(vec3(0.),mean+.52*(mean-local)+vec3(prism,0.,-prism));
        focus=mix(filtered,focus,smoothstep(.67,2.15,lod));
      }else{
        vec2 delta=wet.xz*(.0014*distanceToAir)/orbitPoolSpan;
        focus.r=orbitFold(textureLod(orbitFlux,uv+delta,lod).rg,depth);
        focus.b=orbitFold(textureLod(orbitFlux,uv-delta,lod).rg,depth);
      }
    }
    float incident=sunDir.y*(1.-orbitFresnel(sunDir.y));
    // The brightest narrow folds are smaller than a photon cell.
    // Restore their peak radiance with a shoulder on integrated energy.
    focus=min(focus,vec3(8.));
    vec3 cusp=max(vec3(.0),focus-1.66);
    focus=.048*focus+cusp*(.611+.249*cusp);
    light=sunPower*vec3(1.94,1.,.748)*absorb*(nl*incident*beam/wet.y)*focus;
  }
  if(lift>.09&&p.y< -1.93&&n.y>.01){
    vec2 spot=(p.xz+orbitReturnOffset)/orbitBankSpan+.5;
    float sharp=textureLod(orbitFlux,spot,max(.0,lod-.64)).a;
    float visible=(1.-smoothstep(-2.78,-1.93,p.y))*max(.0,n.y);
    vec3 source=sunPower*vec3(.87,.83,.77)+vec3(.052,1.1,1.33)*night;
    light+=source*(visible*min(sharp,3.));
  }
  // Light from the bright planet reaches the water behind the narrow
  // shadows of the ribs. The same moving folds break up the cyan return
  // from the submerged lenses when the sun disappears.
  vec2 top=(p.xz-orbitPoolMid)/orbitPoolSpan+.5;
  vec2 field=textureLod(orbitFlux,top,max(.92,lod+.21)).rg;
  float broad=orbitFold(field,depth);
  broad=.18*broad+1.45*max(.0,broad-mix(1.69,1.38,night));
  vec3 fill=mix(vec3(.018,.041,.047),vec3(.002,.023,.032),night);
  float facing=.49+.51*max(0.,n.y);
  return light+fill*facing*(.12+.94*min(broad,11.));
}

// A local diffuse return, measured from the current transport maps.
// The coarse levels integrate patches of roughly a metre on the vault
// and bed. Weight their light by the apparent area of the lifted water
// and the cosine seen by the receiving surface, including moving props.
vec3 orbitLensBounce(vec3 p,vec3 n,float width){
  if(lift<=.09||bounce<=0.)return vec3(0.);
  vec3 v=orbitLensCenter-p;
  float d2=dot(v,v);
  float cosine=clamp((dot(v,n)+.92)*inversesqrt(d2+1.),0.,1.);
  if(d2>182.||cosine<=0.)return vec3(0.);
  vec2 q=mix(orbitLensCenter.xz,p.xz,.4);
  vec2 uv=(q-orbitVaultMid)/orbitVaultSpan+.5;
  float dome=textureLod(orbitFlux,uv,log2(width*.96/orbitVaultSpan.x)).b;
  float bed=0.;
  if(width>=600.){
    vec2 floorPoint=clamp(q,vec2(-3.65,-23.65),vec2(3.65,-1.35));
    vec2 spot=(floorPoint+orbitReturnOffset)/orbitBankSpan+.5;
    bed=textureLod(orbitFlux,spot,log2(width*.72/orbitBankSpan.x)).a;
  }
  float flux=.5+min(2.35,3.6*dome+2.1*bed);
  float solid=8.2/(8.2+d2);
  float shelter=smoothstep(7.16,9.26,p.x)*(1.-smoothstep(3.07,4.45,p.y));
  float gain=cosine*solid*(1.-.85*shelter)*(1.-smoothstep(118.,182.,d2));
  vec3 color=sunPower*vec3(.026,.122,.136)+vec3(.012,.205,.235)*night;
  return color*(gain*flux*bounce*smoothstep(.09,.78,lift));
}

vec3 orbitBankLight(vec2 hit,float visible,float pixelWidth,float width){
  if(visible<=0.)return vec3(0.);
  vec2 uv=hit/orbitBankSpan+.5;
  float lod=log2(max(1.,max(pixelWidth,.032)*width/orbitBankSpan.x));
  float fine=textureLod(orbitFlux,uv,lod).a;
  float wide=textureLod(orbitFlux,uv,lod+2.05).a;
  float focus=.13*fine+1.56*max(.0,fine-.98*wide);
  return (sunPower+vec3(.24,2.63,2.92)*night)*(visible*min(2.67,focus));
}

vec3 orbitCaustics(vec3 p,vec3 n){
  if(p.x>12.5||p.x< -7.62||p.z< -28.65||p.z>5.58)return vec3(0.);
  float pitch=max(length(dFdx(p)),length(dFdy(p)));
  float width=float(textureSize(orbitFlux,0).x);
  if(p.y<poolLevel){
    if(abs(p.x)>5.035||abs(p.z+12.5)>12.535||p.y< -2.83)return vec3(0.);
    return orbitPoolLight(p,n,pitch,width);
  }
  vec3 spill=orbitLensBounce(p,n,width);
  bool back=p.z< -27.85&&n.z>max(.15,abs(n.y));
  bool endDeck=p.z< -25.&&p.x<9.1&&p.y<.15;
  if(back||endDeck){
    vec3 end=back?vec3(p.xy,-28.5):vec3(p.x,.0,p.z);
    float face=back?n.z:n.y;
    return spill+orbitBankLight(orbitEnd(end),face*smoothstep(.09,.23,lift),pitch,width);
  }
  if(p.x< -5.&&p.z<=.0&&p.y<.15)
    return spill+orbitBankLight(orbitWest(p),n.y*smoothstep(.09,.23,lift),pitch,width);
  if(p.y>orbitEave-.35){
    // The renderer uses the same ellipse as the crown projection. At
    // the sides of the room its normal is almost horizontal.
    bool entry=p.z>4.58&&-n.z>max(.15,abs(n.y));
    vec2 chart=entry?orbitEntryArch(p):p.xz-orbitVaultMid;
    vec2 uv=chart/orbitVaultSpan+.5;
    float footprint=mix(.08,width>=600.?.046:.064,night);
    float lod=log2(max(1.,max(pitch,footprint)*width/orbitVaultSpan.x));
    float sharp=textureLod(orbitFlux,uv,lod).b;
    // Keep the surrounding patch broad as the focused core narrows.
    float wide=textureLod(orbitFlux,uv,lod+2.42+.44*night).b;
    float fold=max(.0,sharp-.98*wide);
    // The small projector apertures preserve a much tighter core than
    // the broad sky. Keep the penumbra dark between crossing folds.
    float crest=night*smoothstep(.038,.182,fold);
    float focus=(.28-.17*night)*sharp+(1.12+1.52*crest)*fold+.48*max(.0,fold-.43);
    vec2 lamps=clamp(p.xz,vec2(-2.5,-20.),vec2(2.5,-5.));
    vec3 projected=vec3(lamps.x-p.x,-p.y,lamps.y-p.z);
    vec3 light=mix(vec3(-.045*p.x,-1.,-.15),projected/p.y,night);
    float weight=max(0.,dot(n,normalize(light)));
    vec3 tint=mix(vec3(1.,.608,.357),vec3(.016,.99,1.13),night);
    return spill+tint*(weight*smoothstep(orbitEave-.35,orbitEave+.43,p.y)*min(7.5,focus));
  }
  bool upper=p.x>11.77&&p.y>3.45;
  if((p.x<4.&&p.z<-.1)||(p.x>9.68&&!upper))return spill;
  // The same corner bisector as orbitBank, including the open floor
  // between the coping and the threshold of the service door.
  bool front=p.z-5.>p.x-9.1;
  vec2 q=front?vec2(p.z+4.1,14.1-p.x):p.xz;
  float wall=smoothstep(7.95,9.1,q.x)*max(abs(front?n.z:n.x),smoothstep(.025,.28,p.y));
  float bank=mix(q.x,9.1,wall)+p.y;
  float horizon=front?-n.z:-n.x;
  float visible=mix(max(0.,n.y),max(0.,horizon),wall);
  visible*=upper?smoothstep(3.45,3.7,p.y)*(1.-smoothstep(orbitEave-.68,orbitEave-.35,p.y))
    :smoothstep(4.,5.,q.x)*(1.-smoothstep(3.15,3.63,p.y));
  return spill+orbitBankLight(vec2(bank,q.y)-orbitBankMid,visible,pitch,width);
}
#endif
`,
    qh = `precision highp float;
precision highp int;
uniform float clockTime,night,lift,poolLevel;
uniform vec2 fluxPixels;
#ifdef BED
uniform float depthBand;
#endif
uniform vec3 sunDir;
uniform sampler2D freeSurface;
#ifndef LAMPS
uniform sampler2D orbitLine;
#endif
in vec3 position;
out vec3 sourcePoint;
out vec4 incidentFlux;
#define ORBIT_CAST
#include <receivers>
#include <slopes>

#ifndef BED
uniform sampler2D beamInterfaces;
uniform vec3 waterCenter;
// Remove the light that the two-interface pass redirects. The sun has
// a parallel beam. Projector rays fan out, so refine the intersection
// once on the lower surface after crossing the lens's centre plane.
float freeBeam(vec3 p,vec3 ray){
  if(lift<=.09)return 1.;
#ifdef LAMPS
  if(night<=.42||ray.y<.1)return 1.;
  float activeBeam=smoothstep(.42,.94,night);
  const float offset=0.;
#else
  if(night>=.38)return 1.;
  float activeBeam=1.-smoothstep(.24,.38,night);
  const float offset=.5;
#endif
  mat3 view=transpose(orbitBeamFrame(sunDir,night));
  vec3 local=view*(p-waterCenter);
  vec3 d=view*ray;
  vec2 slope=d.xy/d.z;
  vec2 st=(local.xy-local.z*slope)/orbitBeamSpan+.5;
  if(any(greaterThan(abs(st-.5),vec2(.495))))return 1.;
  vec4 hit=textureLod(beamInterfaces,vec2(.5*st.x+offset,st.y),0.);
#ifdef LAMPS
  st+=hit.w*slope/orbitBeamSpan;
  if(any(greaterThan(abs(st-.5),vec2(.495))))return 1.;
  vec4 corrected=textureLod(beamInterfaces,vec2(.5*st.x,st.y),0.);
  hit=mix(hit,corrected,.71);
#endif
  float coverage=smoothstep(.06,.94,dot(hit.xyz,hit.xyz));
  float ahead=smoothstep(-.12,.12,(hit.w-local.z)/d.z);
  return 1.-.9*coverage*ahead*activeBeam*smoothstep(.09,.63,lift);
}
#endif

#ifndef LAMPS
// The first row of the rope atlas holds actual centers and signed
// radii. One correction in sun space follows the strand as the swimmer
// pushes it aside or the hook at the deep end pulls away.
float orbitBeadVisibility(vec3 p){
  if(p.x<-.55)return 1.;
  float pitch=24.912/176.;
  float i=round((-p.z+p.x*sunDir.z/sunDir.x-.044)/pitch);
  if(i<0.||i>176.)return 1.;
  vec4 bead=texelFetch(orbitLine,ivec2(int(i),0),0);
  float dz=dot(bead.xz-p.xz,vec2(-sunDir.z,sunDir.x))/sunDir.x;
  i=clamp(i+round(dz/pitch),0.,176.);
  bead=texelFetch(orbitLine,ivec2(int(i),0),0);
  vec3 path=bead.xyz-p;
  float run=max(0.,dot(path,sunDir));
  float penumbra=.023+.007*run;
  float edge=length(path-run*sunDir)-abs(bead.w);
  return .12+.88*smoothstep(-penumbra,penumbra,edge);
}
#endif

void land(vec3 p,vec2 uv,vec2 span,vec4 energy){
  incidentFlux=energy;
  gl_Position=vec4(2.*uv/span,0.,1.);
  // Source measured in receiver pixels. Isotropic scaling for surface
  // area even if the image of that surface is highly anisotropic.
  vec2 density=fluxPixels/span;
  sourcePoint=p*sqrt(density.x*density.y);
}

#include <landing>
void main(){
  int i=gl_InstanceID;
  vec2 q=position.xy+orbitPoolMid;
#ifdef LAMPS
  vec2 lamp=vec2(i<4?-2.5:2.5,-5.*float(1+i%4));
  q=position.xy+lamp;
#endif
  vec4 wave=textureLod(freeSurface,(q-orbitPoolMid)/vec2(10.,25.)+.5,0.);
  // When the neck is still joined, its footprint has no free surface.
  // Interpolate the nominal waterline across partial coverage instead
  // of turning the hole into a spurious step at the edge of the lens.
  float coverage=smoothstep(.66,.995,length(wave.xyz))*smoothstep(.25,.83,wave.y);
  // Steep, pinching faces are resolved by the two-interface pass. At
  // their join, bound the support of the single-sheet approximation by
  // a ray cell to avoid extruding a thin triangle across the entire tank.
  float slope=length(wave.xz);
  float blend=coverage*(1.-smoothstep(.047,.19,slope));
  float height=clamp(wave.w-poolLevel,-.17,.17);
  vec3 p=vec3(q.x,poolLevel+height*blend,q.y);
  vec3 base=normalize(mix(orbitZenith,wave.xyz,blend));
#ifdef BED
  float depth=depthBand==0.?2.8+poolLevel:orbitShallow;
  // The deep grid resolves the shorter capillaries. Preserve the
  // broader pencil on the half-resolution slice and small screens.
  float footprint=fluxPixels.x>=600.?.047:.065;
  vec3 n=poolDetail(p,base,clockTime,mix(footprint,.09,depthBand));
  vec3 ray=refract(-sunDir,n,1./orbitIOR);
  vec3 flatRay=refract(-sunDir,orbitZenith,1./orbitIOR);
  vec2 hit=p.xz+ray.xz*max(.0,depth-poolLevel+p.y)/max(.28,-ray.y)
    -flatRay.xz*depth/(-flatRay.y);
  float cosine=max(0.,dot(n,sunDir));
  // Normalize by the transmission of calm water, reintroduced along
  // with the Beer term and the window mask in the receiver shader.
  float mean=sunDir.y*(1.-orbitFresnel(sunDir.y));
  float gain=cosine*(1.-orbitFresnel(cosine))/max(.004,mean);
  vec4 layer=vec4(1.-depthBand,depthBand,0.,0.);
  land(p,hit-orbitPoolMid,orbitPoolSpan,min(3.6,gain)*layer*mix(.34,1.,coverage)*orbitBeadVisibility(p));
#endif
#ifdef BANKS
  if(i==0){
    vec3 n=poolDetail(p,base,clockTime,.13);
    vec3 ray=reflect(-sunDir,n);
    float c=max(0.,dot(n,sunDir));
    float f=c*orbitFresnel(c)*orbitAperture(p,sunDir)*coverage*orbitBeadVisibility(p);
    f*=freeBeam(p,sunDir);
    // Rays below the coping hit the tiles, never the timber above.
    vec2 rim=(vec2(5.,0.)-q)/max(vec2(.001),ray.xz);
    float h=p.y+ray.y*min(rim.x,rim.y);
    f*=smoothstep(-.01,.09,h)*(1.-smoothstep(.23,.63,night));
    vec3 hit=orbitBank(p,ray);
    f*=smoothstep(.008,.053,ray.y)*smoothstep(.0,1.,hit.z);
    land(p,hit.xy,orbitBankSpan,vec4(0.,0.,0.,f));
  }else{
    // The sun skims the window almost horizontally. The higher,
    // broader lobe of sky light reflected by the pool reaches the
    // crown. Integrate the capillaries over its larger angular width.
    vec3 n=poolDetail(p,mix(orbitZenith,base,.237),clockTime,.183);
    n=normalize(mix(orbitZenith,n,1.06));
    vec2 cone=vec2(.257,.14)+vec2(.109,.056)*(q-orbitPoolMid);
    vec3 ray=reflect(normalize(vec3(cone.x,-1.,cone.y)),n);
    float edge=min(5.-abs(q.x),12.5-abs(q.y+12.5));
    // The bright cap above the limb occupies more of the sky near
    // the end glazing, where both banks of arched windows meet.
    float endRange=q.y+28.5;
    float sky=.59+1.08/(1.+.012*endRange*endRange);
    float lobe=sky*(.59+.41*orbitAperture(p,sunDir))*mix(.46,1.,coverage);
    vec3 hit=orbitCrown(p,ray);
    float f=(1.-night)*.53*lobe*smoothstep(.0,1.96,edge)*smoothstep(.0,2.,hit.z);
    land(p,hit.xy,orbitVaultSpan,vec4(0.,0.,f,0.));
  }
#endif
#ifdef LAMPS
  // Each recessed lens throws a slightly diverging pencil of light.
  // The virtual source is behind the glass, on the lamp's optical axis.
  vec3 n=poolDetail(p,base,clockTime,.071);
  vec2 source=orbitProjector(lamp);
  vec3 incident=normalize(vec3(q.x-source.x,9.+p.y,q.y-source.y));
  vec3 ray=refract(incident,-n,orbitIOR);
  float rolloff=orbitLampWeight(position.xy)*freeBeam(p,ray);
  vec3 hit=orbitCrown(p,ray);
  float f=night*.39*rolloff*coverage*smoothstep(.0,2.,hit.z);
  land(p,hit.xy,orbitVaultSpan,vec4(0.,0.,f,0.));
#endif
}
`,
    Mh = `precision highp float;
in vec3 sourcePoint;
in vec4 incidentFlux;
out vec4 result;
void main(){
  // The Jacobian is the area of the source per unit area of receiver.
  // A cusp can have several images with either winding. They add, rather
  // than cancel. Limit the energy in a singular sub-pixel fold.
  float density=length(cross(dFdx(sourcePoint),dFdy(sourcePoint)));
  result=incidentFlux*min(18.,density);
}
`,
    Lh = `
precision highp float;
in vec3 position,normal;
out vec4 samplePoint;
void main(){
  samplePoint=vec4(normal,position.y);
  gl_Position=vec4(position.x*.2,1.+position.z*.08,0.,1.);
}`,
    vl = `
precision highp float;
in vec4 samplePoint;
out vec4 field;
void main(){field=samplePoint;}`;

function bl(e, t) {
    const n = new On(e, t);
    return n.frustumCulled = !1, n
}

function Pr(e, t, n, s, a) {
    const r = n4(e, t, n, s),
        o = new gc;
    return o.setIndex(r.index), o.setAttribute("position", r.attributes.position), o.instanceCount = a, Os(o), o
}
const r3 = {
        depthTest: !1,
        depthWrite: !1,
        side: Ca
    },
    xl = {
        ...r3,
        blending: S2,
        blendSrc: Ci,
        blendDst: Ci,
        blendEquation: Hf
    };

function Th(e, t) {
    const n = new Yf,
        s = new x1,
        a = t ? 144 : 256,
        r = {
            type: $i,
            depthBuffer: !1
        },
        o = new cs(a, a * 2.5, r),
        i = new cs(1, 1, {
            ...r,
            generateMipmaps: !0,
            minFilter: vc,
            magFilter: lr
        });
    o.texture.name = "Apesanteur • free surface slopes", i.texture.name = "Apesanteur • transmitted and reflected flux", e.orbitFlux = R(i.texture), e.orbitInterfaces = R(null);
    const c = bl(void 0, En(Lh, vl, {}, r3)),
        l = {
            fluxPixels: R(new xc),
            beamInterfaces: e.orbitInterfaces,
            freeSurface: R(o.texture),
            clockTime: e.clockTime,
            orbitLine: e.orbitLine,
            poolLevel: e.poolLevel,
            sunDir: e.sunDir,
            night: e.night,
            lift: e.lift,
            waterCenter: R(new ae)
        },
        f = z => z.replace("#include <landing>", kh).replace("#include <slopes>", a3).replace("#include <receivers>", n3 + qc),
        h = f(qh);

    function d(z, T, P = 0) {
        const M = T === "BED" ? {
                ...l,
                depthBand: R(P)
            } : l,
            j = bl(z, En("#define " + T + `
` + h, Mh, M, xl));
        return j.material.name = "Apesanteur • " + T, s.add(j), j
    }
    const m = t ? 128 : 224,
        p = m * 1.25,
        u = d(Pr(10, 25, p, p * 2.5, 1), "BED"),
        v = d(Pr(10, 25, p * .5, p * 1.25, 1), "BED", 1),
        b = d(Pr(10, 25, m * .5, m * 1.25, 2), "BANKS"),
        g = d(Pr(4.95, 4.95, m * .375, m * .375, 8), "LAMPS"),
        x = zh(l, t, xl, vl, f);
    e.orbitLensCenter = l.waterCenter, s.add(x.photons);
    const k = new T2;

    function S(z, T, P, M) {
        const j = M?.quality,
            A = t || j === "low" ? 352 : j === "ultra" ? 800 : 608;
        i.width !== A && (i.setSize(A, A * 2.375), l.fluxPixels.value.set(i.width, i.height)), c.geometry = T.surface, g.visible = P.night > .001, b.visible = P.night < .999;
        const F = z.getRenderTarget(),
            V = z.autoClear,
            _ = z.autoClearDepth,
            E = z.getClearAlpha();
        z.getClearColor(k);
        try {
            z.autoClear = z.autoClearDepth = !0, z.setClearColor(0, 0), z.setRenderTarget(o), z.render(c, n), x.update(z, n, T, P), e.orbitInterfaces.value = x.photons.visible ? x.interfaces : null, z.setRenderTarget(i), z.render(s, n)
        } finally {
            z.setRenderTarget(F), z.setClearColor(k, E), z.autoClearDepth = _, z.autoClear = V
        }
    }

    function L() {
        for (const z of [u, v, b, g]) z.material.dispose(), z.geometry.dispose();
        x.dispose(), c.material.dispose(), o.dispose(), i.dispose()
    }
    return {
        update: S,
        dispose: L,
        warm: {
            field: o,
            atlas: i,
            record: c,
            scene: s,
            lens: x.warm
        }
    }
}
const Mc = `uniform sampler3D orbitField;
uniform sampler2D orbitDeck;
uniform bool orbitBaked;

// The square root packs the dark parts of the eclipse more finely.
// Its reversible shoulder retains daylight irradiance up to 6.0 in
// exactly the same 8-bit channels, including the existing alpha mask.
vec3 orbitDecode(vec3 encoded){
  vec3 q=encoded*encoded;
  return .75*q/(1.-.875*q);
}

// Each texel stores incident irradiance / pi for one cardinal hemisphere.
// Decode before combining lobes and before mixing the two exposures.
vec3 orbitLobes(vec3 p,vec3 n,float state,vec2 energy){
  vec3 side=.5*step(n,vec3(0.));
  vec4 a=textureLod(orbitField,p+vec3(side.x,state,0.),0.);
  vec4 b=textureLod(orbitField,p+vec3(side.y,state+1./6.,0.),0.);
  vec4 c=textureLod(orbitField,p+vec3(side.z,state+2./6.,0.),0.);
  vec3 w=n*n*mix(energy.xxx,energy.yyy,vec3(a.a,b.a,c.a));
  return w.x*orbitDecode(a.rgb)+w.y*orbitDecode(b.rgb)+w.z*orbitDecode(c.rgb);
}

// Inverse of the six local grids in the tracer. The height coordinate
// follows the vault, so an outward-facing glass rib never samples the
// cold side of the roof. Keep columns 62 and 63 apart at closed walls.
float orbitArchHeight(float u){
  return sqrt(max(0.,1.-u*u));
}
vec3 orbitSuiteGrid(vec3 q,vec3 hall){
  bool upper=q.y>=3.32;
  bool steam=!upper&&q.z>=-19.52&&q.z< -8.06;
  bool room=q.x>=(steam?14.84:12.59)&&q.y>-.25&&q.z<(upper?4.85:1.25);
  bool opening=upper?
    (abs(q.z+10.2)<.69&&q.y<6.01)||
    (abs(q.z+19.305)<1.34&&q.y<6.13)||
    (abs(q.z+24.355)<2.2&&q.y>4.36&&q.y<6.43)||
    (abs(q.z-3.16)<.93&&q.y<6.28):
    (abs(q.z+26.525)<.71&&q.y>-.13&&q.y<2.5)||
    (abs(q.z+1.39)<.74&&q.y>-.13&&q.y<2.44);
  if(!room&&!opening)return vec3(62.,hall.yz);
  vec3 g;
  g.x=clamp(63.+(q.x-12.9)/.298,steam?70.:63.,88.);
  float x=12.9+(g.x-63.)*.298;
  if(!upper){
    float h=2.95;
    if(steam){
      g.z=clamp(28.+(q.z+19.22)/.32,28.,62.);
      h=1.938+1.02*orbitArchHeight((x-17.77)/2.93);
    }else if(q.z< -19.52)g.z=clamp(27.*(q.z+28.236)/8.401,0.,27.);
    else g.z=clamp(63.+29.*(q.z+7.78)/8.836,63.,92.);
    // The two hammam passages are deeper than a probe spacing.
    // Interpolate between the actual first samples in each room.
    if(abs(q.x-18.04)<.66&&q.y<2.4){
      if(q.z> -19.835&&q.z< -19.22)g.z=27.+(q.z+19.835)/.615;
      if(q.z> -8.34&&q.z< -7.78)g.z=62.+(q.z+8.34)/.56;
    }
    g.y=9.+9.*clamp((q.y-.08)/h,0.,1.);
  }else{
    float rows;
    if(q.z>=-8.405){
      g.z=clamp(62.+41.*(q.z+8.10)/12.61,62.,103.);
      rows=16./(4.03+2.8*orbitArchHeight((x-16.69)/4.01));
    }else{
      bool arch=abs(q.x-16.73)<1.&&q.y<6.03&&q.z> -17.677&&q.z< -17.085;
      bool garden=q.z< -17.41;
      float a=11./(4.02+.944*orbitArchHeight((x-16.69)/3.85));
      vec2 d=vec2(x,q.z)-vec2(16.93,-13.);
      float b=9./(3.697+.289*(1.-smoothstep(2.35,3.7,dot(d,d))));
      if(arch){
        float u=(q.z+17.677)/.592;
        g.z=34.+u;
        rows=mix(a,b,u);
      }else{
        g.z=garden?clamp(34.*(q.z+28.125)/10.448,0.,34.):clamp(hall.z,35.,61.);
        rows=garden?a:b;
      }
    }
    float last=q.z>=-8.405?35.:q.z< -17.41?30.:28.;
    g.y=clamp(19.+rows*(q.y-3.53),19.,last);
  }
  if(opening&&q.x<12.9){
    float u=(q.x-12.418)/.482;
    g=vec3(62.+u,mix(hall.yz,g.yz,u));
  }
  return g;
}

vec3 orbitGI(vec3 p,vec3 n){
  if(!orbitBaked)return mix(vec3(.257,.165,.101),vec3(.008,.028,.035),night);
  // Three vertical bands. No probe crosses the gallery slab or deck
  // when sampling their upper and lower faces. Offset along the actual
  // shaded normal to keep closed wall cavities out of the lookup.
  vec3 q=p+n*vec3(.185,.193,.184);
  // The rising mass drains roughly 30 cm from the basin. Follow that
  // free boundary on the exposed side tiles, keeping the lowest probe
  // and the coping fixed. The dry observation gallery stays independent.
  bool basin=q.y<.08&&abs(q.x)<5.&&abs(q.z+12.5)<12.5;
  if(basin){
    float h=q.y-poolLevel;
    q.y=-.13+h*(h<0.?2.584/(poolLevel+2.714):.21/(.08-poolLevel));
  }
  float y=q.y<-.13?clamp((q.y+2.714)/.304,0.,8.):
    q.y<3.32?9.+clamp((q.y-.08)/.342,0.,9.):
    19.+clamp((q.y-3.53)/.455,0.,16.);
  // Through the open well there is no slab to divide these bands.
  if(basin&&q.y>-.282)y=8.+(q.y+.282)/.362;
  if(q.x<7.&&q.y>3.158&&q.y<3.53)y=18.+(q.y-3.158)/.372;
  vec3 grid=vec3((q.x+7.36)/.319,y,(q.z+28.355)/.322);
  if(grid.x>62.)grid=orbitSuiteGrid(q,grid);
  vec3 uv=(clamp(grid,vec3(0.),vec3(89.,35.,103.))+.5)/vec3(180.,216.,104.);
  // Each state contributes one group of three directional samples.
  // The two groups overlap only while the solar disc is crossing.
  float shadow=smoothstep(.05,.95,night);
  vec3 light=vec3(0.);
  if(night<1.){
    // Deep daylight loses its warm return on the long path to the bed.
    // Apply this only to scattered daylight. The live focused beams and
    // the blue pool lamps retain their full contrast through the eclipse.
    vec3 transmission=vec3(1.);
    if(p.y< -2.58&&abs(p.x)<5.01&&abs(p.z+12.5)<12.51){
      float bed=(1.-smoothstep(-2.797,-2.58,p.y))*smoothstep(.28,.92,n.y);
      transmission=mix(vec3(1.),vec3(.112,.207,.279),bed);
    }
    // Alpha separates direct solar bounce from the broader Earth light.
    vec2 day=night<=0.?vec2(1.):vec2(clamp(sunPower.r/7.1,0.,1.),1.-shadow);
    light=transmission*orbitLobes(uv,n,0.,day);
  }
  if(night>0.)light+=orbitLobes(uv,n,.5,vec2(night,shadow));
  return light;
}

float orbitChart(vec2 q,vec4 frame,vec4 card){
  vec2 uv=clamp((q-frame.xy)/frame.zw,0.,1.);
  return textureLod(orbitDeck,(card.xy+.5+uv*(card.zw-1.))/vec2(3584.,3072.),0.).r;
}

// The tightly framed patch resolves the thin shadow of the goggle strap.
// Other plates cover the broad wet surfaces, independently of camera
// visibility. Handrail feet and chair legs still read in reflections.
float orbitContact(vec3 p,vec3 n){
  if(!orbitBaked||n.y<.925)return 1.;
  vec2 q=p.xz;
  if(q.x>=12.5){
    if(abs(p.y-3.45)<.006){
      if(q.y<=-8.5)return orbitChart(q,vec4(12.5,-28.5,8.2,20.),vec4(1536.,0.,640.,2128.));
      return orbitChart(q,vec4(12.5,-8.5,8.2,13.25),vec4(2560.,0.,768.,1200.));
    }
    if(abs(p.y)<.007){
      if(q.y<=-19.6)return orbitChart(q,vec4(12.5,-28.5,8.2,8.9),vec4(1536.,2128.,640.,944.));
      if(q.y>=-7.98&&q.y<=1.25)return orbitChart(q,vec4(12.5,-7.98,8.2,9.23),vec4(2560.,2224.,768.,848.));
      if(q.x>=14.84&&q.y< -7.98)return orbitChart(q,vec4(14.84,-19.6,5.86,11.62),vec4(2560.,1200.,528.,1024.));
    }
    if(abs(p.y-4.002)<.001&&max(abs(q.x-16.63),abs(q.y+24.07))<.85)
      return orbitChart(q,vec4(15.78,-24.92,1.7,1.7),vec4(2176.,0.,384.,384.));
    if(abs(p.y-4.032)<.0006&&max(abs(q.x-16.6),abs(q.y+24.12))<.395)
      return orbitChart(q,vec4(16.205,-24.515,.79,.79),vec4(2176.,384.,384.,384.));
    if(abs(p.y-4.262)<.0027&&q.x<13.5&&abs(q.y+13.275)<1.44)
      return orbitChart(q,vec4(12.68,-14.715,.82,2.88),vec4(2176.,768.,312.,1096.));
    if(abs(p.y-4.014)<.0008&&max(abs(q.x-14.467),abs(q.y+9.357))<.387)
      return orbitChart(q,vec4(14.08,-9.744,.774,.774),vec4(2176.,1864.,340.,340.));
    if(abs(p.y-.455)<.001&&abs(q.x-16.21)<1.35&&abs(q.y+19.867)<.241)
      return orbitChart(q,vec4(14.86,-20.108,2.70,.482),vec4(2176.,2396.,384.,80.));
    if(abs(p.y-4.098)<.0016&&max(abs(q.x-16.56),abs(q.y+4.8))<.39)
      return orbitChart(q,vec4(16.17,-5.19,.78,.78),vec4(2176.,2496.,384.,384.));
    if(abs(p.y-4.234)<.0016&&q.x>12.8&&q.x<13.44&&abs(q.y+2.8)<1.3)
      return orbitChart(q,vec4(12.8,-4.1,.64,2.6),vec4(3328.,1440.,224.,912.));
    if(abs(p.y-.821)<.0016&&q.x>19.74&&q.x<20.46){
      if(abs(q.y+6.05)<1.)return orbitChart(q,vec4(19.74,-7.05,.72,2.),vec4(3328.,0.,256.,720.));
      if(abs(q.y+.68)<1.)return orbitChart(q,vec4(19.74,-1.68,.72,2.),vec4(3328.,720.,256.,720.));
    }
    if(abs(p.y-.444)<.0016&&abs(q.y+13.79)<5.65){
      if(abs(q.x-15.128)<.288)return orbitChart(q,vec4(14.84,-19.44,.576,11.3),vec4(3088.,1200.,120.,1024.));
      if(abs(q.x-20.412)<.288)return orbitChart(q,vec4(20.124,-19.44,.576,11.3),vec4(3208.,1200.,120.,1024.));
    }
  }
  if(abs(p.y-.505)<.0008){
    if(distance(q,vec2(7.152,-.618))<.2)
      return orbitChart(q,vec4(6.952,-.818,.4,.4),vec4(2176.,2204.,192.,192.));
    if(distance(q,vec2(-6.834,-14.136))<.2)
      return orbitChart(q,vec4(-7.034,-14.336,.4,.4),vec4(2368.,2204.,192.,192.));
  }
  if(abs(p.y)<.007){
    if(q.x>=5.)return orbitChart(q,vec4(5.,-28.5,7.75,33.5),vec4(0.,0.,720.,3072.));
    if(q.x<=-5.)return orbitChart(q,vec4(-7.5,-28.5,2.5,33.5),vec4(720.,0.,160.,2150.));
    if(q.y<=-25.)return orbitChart(q,vec4(-5.,-28.5,10.,3.5),vec4(720.,2304.,816.,288.));
    if(q.y>=0.)return orbitChart(q,vec4(-5.,0.,10.,5.),vec4(720.,2592.,816.,408.));
  }
  if(abs(p.y-3.45)<.004&&q.x>7.)
    return orbitChart(q,vec4(7.,-28.5,5.5,33.5),vec4(880.,0.,368.,2304.));
  if(abs(p.y+2.8)<.003){
    if(max(abs(q.x-1.76),abs(q.y+5.98))<.38)
      return orbitChart(q,vec4(1.38,-6.36,.76,.76),vec4(1248.,2016.,288.,288.));
    return orbitChart(q,vec4(-5.,-25.,10.,25.),vec4(1248.,0.,288.,720.));
  }
  if(abs(p.y+2.69)<.005&&q.x>5.)
    return orbitChart(q,vec4(5.,-25.25,4.1,20.5),vec4(1248.,720.,288.,1296.));
  return 1.;
}
`,
    Sh = `precision highp float;
in vec3 position;
in vec4 launch,path,grain;
uniform float time,clockTime,orbitTime,impact,lift,night,poolLevel,bounce,clipSide,clipY;
uniform vec3 sun,sunPower,cameraPosition,siteOrigin;
uniform mat4 projectionMatrix,viewMatrix,shadowVP;
uniform sampler2DShadow shade;
uniform sampler2D fluxMap;
uniform vec2 pointViewport;
out vec2 sampleXY;
out vec4 waterLight;
flat out vec4 profile;
flat out vec3 halfVector;
out vec4 bead;
flat out vec3 beadRight;

#include <gi>
#include <sprayLight>
#include <airMotion>

// A release is a short row of parcels on the moving crown. At first
// the bottom row follows the lip while the top rows are already in
// free flight. All rows then separate under drag and gravity.
void sprayFilm(float t){
  if(t<=0.||t>=.694)return;
  vec3 p=launch.xyz;
  vec2 away=normalize(p.xz+vec2(0.,19.));
  vec2 side=vec2(-away.y,away.x);
  float u=position.x,k=.5-.5*position.y;
  float phase=6.283*grain.z;
  float lag=k*min(t,.17),age=t-lag,f=lag/.17;
  float corrugation=sin(3.7*u+phase+2.4*k);
  p.xz+=away*(2.74*lag+.042*corrugation)+side*grain.x*u;
  p.y+=path.z*f+.48*f*(1.-f)-.067*u*u;
  vec2 radial=away*(path.x-.96*f+.29*corrugation);
  vec2 dx=radial+side*(.73*u+.51*(grain.w-.5)+.29*corrugation);
  vec3 v=vec3(dx.x,path.y-1.79*f-.64*u*u+.35*corrugation,dx.y);
  vec3 fall=vec3(.086,-9.81/.52,.032);
  p+=fall*age+(v-fall)*((1.-exp(-.52*age))/.52);
  gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.));
  sampleXY=position.xy;
  bead=vec4(p,age);
  profile=vec4(8.,phase,grain.w,clipSide);
  // The entire splash happens in eclipse. Its bright backing is a
  // submerged projector, interrupted by the rolling surface above.
  vec3 axis=vec3(p.x<0.?-2.5:2.5,-2.785,-20.)-p;
  float glow=1./(1.+.031*dot(axis,axis));
  vec3 diffuse=orbitGI(p,normalize(axis));
  vec3 scatter=vec3(.016,.076,.089)+vec3(.178,.624,.702)*glow;
  waterLight=vec4(scatter+bounce*min(.94*diffuse,vec3(.48)),
    grain.y*smoothstep(.0,.073,t)*(1.-smoothstep(.29,.694,t)));
  halfVector=vec3(0.);
  beadRight=vec3(0.);
}

// These quads lie on the actual east-facing or south-facing window
// surface. A drop can stick, drain or leave a short capillary trail.
// It must foreshorten at grazing angles, including when passing a post.
void onGlass(float t){
  if(t<=0.||t>=path.z)return;
  vec3 p=launch.xyz;
  vec3 right=p.x< -7.49?vec3(0.,0.,-1.):vec3(1.,0.,0.);
  float mobility=smoothstep(.002,.007,grain.x);
  float moving=max(0.,t-path.y*(1.-.97*mobility));
  // Capillary pinning intermittently slows the advancing contact line.
  // Integrate a positive speed so a bead can pause but never climb.
  float phase=17.*grain.z,cadence=2.38+4.19*grain.w;
  float slide=moving-.25*(1.-exp(-4.*moving));
  slide+=.87*(sin(cadence*slide+phase)-sin(phase))/cadence;
  float travel=path.x*mobility*slide;
  float run=min(p.y-.432,travel);
  p.y-=run;
  vec3 centre=(viewMatrix*vec4(p,1.)).xyz;
  float d=-centre.z;
  if(d<=.016||d>=21.)return;
  float pixel=2.*d/(pointViewport.y*projectionMatrix[1][1]);
  float r=max(grain.x,pixel*.71);
  float trail=min(run,.008+.153*mobility*grain.w*grain.w);
  float pin=(1.-smoothstep(.65,1.,t/path.z))*(1.-smoothstep(.0,.24,travel-run));
  vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  float margin=trail+2.*r;
  if(pin<.0001||any(greaterThan((abs(centre.xy)-margin)*scale,vec2(d+margin))))return;
  sampleXY=position.xy;
  sampleXY.y+=.5*(1.+position.y)*trail/r;
  vec3 corner=p+right*(r*position.x)+vec3(0.,r*sampleXY.y,0.);
  gl_Position=projectionMatrix*(viewMatrix*vec4(corner,1.));
  // Sample the baked room on the indoor side of the glazing. No
  // additional probes for the thin strand left by this same head.
  vec3 back=cross(right,vec3(0.,1.,0.));
  vec3 diffuse=orbitGI(p,back);
  vec3 light=mix(vec3(.46,.64,.69),vec3(.35,.76,.92),night);
  waterLight=vec4(light+bounce*min(.83*diffuse,vec3(.63)),pin*grain.y*
    grain.x/r*smoothstep(.0,.034,t)*(1.-smoothstep(11.,21.,d)));
  bead=vec4(p,r);
  profile=vec4(9.,phase,trail/r,mobility);
  halfVector=vec3(0.);
  beadRight=right;
}

void main(){
  gl_Position=vec4(3.,3.,1.,1.);
  vec3 p=launch.xyz,v=path.xyz;
  float kind=launch.w;
  float r=grain.x,opacity=grain.y;
  float a=grain.z,b=grain.w,t=impact-path.w;
  if(kind==8.){sprayFilm(t);return;}
  if(kind==9.){onGlass(t);return;}
  float aspect=1.,shutter=.0;
  bool air=kind==6.;
  bool bubble=(kind>=3.&&kind<=5.)||kind==11.;
  bool fog=kind==2.||kind==7.||kind==11.;
  // A rough terrazzo or moving water reflection integrates many tiny
  // beads. Keep a stable subset and broaden its footprint below.
  bool mirror=clipSide>0.;
  if(mirror&&kind<2.&&fract(13.7*b+3.1*a)>.35)return;

  if(kind<2.){
    if(t<=0.)return;
    if(opacity<0.){
      if(t>=-opacity)return;
      opacity=.92;
    }
    // Integrate linear drag and gravity along each exposure. A sheet
    // fragment travels farther than the atomised beads it sheds.
    float drag=kind==1.?.52:1.91-1.43*smoothstep(.001,.0067,r);
    vec3 terminal=vec3(.086,-9.81/drag,.032);
    float decay=exp(-drag*t);
    p+=terminal*t+(v-terminal)*((1.-decay)/drag);
    v=terminal+(v-terminal)*decay;
    bool deck=abs(p.x)>5.||p.z< -25.;
    if(p.y<(deck?0.:-.16)||p.x< -7.497||p.z< -28.497)return;
    opacity*=smoothstep(0.,.038,t);
    if(kind==1.){
      aspect=(2.72+1.14*a)*(1.-.39*smoothstep(.0,.43,t));
      opacity*=1.-smoothstep(.091,.39+.21*a,t);
      r*=.49+1.48*t;
    }
    shutter=.0128;
  }else if(kind==10.){
    if(t<=0.)return;
    float flight=max(0.,t-v.y);
    if(flight>.367)return;
    float gather=smoothstep(.0,.137,t);
    r*=.67+.33*gather;
    p.y-=.47*r+4.905*flight*flight;
    if(p.y<.319)return;
    v=vec3(0.,-9.81*flight,0.);
    aspect=1.+.52*gather+.79*smoothstep(.0,.13,t-path.y+.13);
    aspect-=1.17*smoothstep(.0,.071,flight);
    shutter=.0102;
    opacity*=gather;
  }else if(kind==2.){
    if(t<=0.||t>3.73)return;
    float travel=1.-exp(-t*1.8);
    p+=v*(travel*.724)+vec3(.236*t,.09*t+.084*sin(t*2.7+7.*a),0.);
    r+=.276*t;
    opacity*=smoothstep(.0,.21,t)*(1.-smoothstep(.51,3.73,t))*grain.x/r;
    aspect=1.21;
  }else if(bubble){
    if(kind==3.||kind==11.){
      if(t<=0.)return;
      // In the wake of the impact, buoyancy wins over the descending
      // current after about half a second. Expand on the way back up.
      float travel=(1.-exp(-2.34*t))/2.34;
      p+=v*travel;
      vec2 swirl=normalize(vec2(v.z,-v.x));
      p.xz+=swirl*(.56*travel+.21*sin(3.71*travel+2.9*path.w)*t*exp(-.52*t));
      if(kind==11.){
        p.y+=.18*(t-travel);
        r+=.25*travel+.055*t;
        opacity*=smoothstep(.0,.17,t)*(1.-smoothstep(.78,3.2,t));
      }else{
        p.y+=(.084+15.6*r)*(t-travel);
        opacity*=smoothstep(.0,.13,t)*(1.-smoothstep(12.,21.,t));
      }
    }else{
      float duration=(-.13-p.y)/v.y;
      t=kind==4.?fract(clockTime/(duration+7.*b)+path.w)*(duration+7.*b):orbitTime-path.w;
      if(t<=0.||t>duration)return;
      p+=v*t;
      if(kind==4.)p.x+=v.x*1.91*(1.-exp(-4.7*t));
      opacity*=smoothstep(.0,.11,t);
    }
    p.xz+=vec2(.028*sin(t*6.4+12.*a),.039*cos(t*4.74+18.*b))*(1.-exp(-t*3.));
    // Roll a strand of bubbles aside as the swimmer passes. The wake
    // stays over the travelled path when the player turns around.
    float spin;
    p+=.74*airWake(p+siteOrigin,37.*a,spin);
    if(p.y>poolLevel||p.y< -2.77||abs(p.x)>4.98||p.z< -24.98)return;
    opacity*=1.-smoothstep(poolLevel-.09,poolLevel,p.y);
    r*=1.+.067*p.y;
    v=vec3(0.,1.,0.);
    aspect=.98-.31*smoothstep(.002,.016,r)+.066*sin(21.*t+b*7.+spin);
  }else if(air){
    if(night>=1.)return;
    p+=.169*sin(path.xyz*clockTime+path.www);
    p.y+=lift*.41;
    float tumble;
    p+=airWake(p+siteOrigin,53.*b,tumble);
    opacity*=(1.-night)*(.068+.92*pow(abs(cos(7.8*a+1.27*clockTime+2.7*tumble)),12.));
  }else{
    if(night<=0.)return;
    p.y+=poolLevel+.13;
    p+=sin(path.xyz*clockTime+path.www)*vec3(.46,.065,.41);
    v=vec3(0.,1.,0.);
    aspect=.172+.184*a;
    opacity*=night*(1.-smoothstep(.4,3.5,abs(cameraPosition.y-poolLevel)));
  }
  if(opacity<.0001||(mirror&&p.y<clipY))return;
  if(mirror&&!fog)r*=1.61;
  vec4 centre=viewMatrix*vec4(p,1.);
  float d=-centre.z;
  if(d<.056||d>36.)return;
  float pixel=2.*d/(pointViewport.y*projectionMatrix[1][1]);
  vec3 speed=mat3(viewMatrix)*v;
  vec2 motion=speed.xy+centre.xy*speed.z/d;
  vec2 along=length(motion)>.0001?normalize(motion):vec2(0.,1.);
  vec2 across=vec2(along.y,-along.x);
  float width=max(r,pixel*(kind<1.?.76:1.07));
  // The nearest fine drops blur into the lens. Keep their integrated
  // brightness down as the footprint grows in screen space.
  if(!fog)width+=.0031*(1.-smoothstep(.1,.49,d));
  float height=width*aspect+.5*shutter*length(motion);
  opacity*=min(1.,r/width)*smoothstep(.058,fog?2.*r:.311,d);
  if(air)opacity*=1.-smoothstep(5.1,10.4,d);
  if(kind==7.)opacity*=smoothstep(.61,2.52,d);
  // Skip the irradiance and shadow gathers for whole offscreen quads.
  vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
  if(opacity<.0001||any(greaterThan((abs(centre.xy)-width-height)*scale,vec2(d*1.02))))return;
  centre.xy+=across*(position.x*width)+along*(position.y*height);
  gl_Position=projectionMatrix*centre;

  // Return a pin image of the aperture by day and the nearest submerged
  // projector at night. The half-vector follows the elongated footprint.
  vec3 lamp=vec3(p.x<0.?-2.5:2.5,-2.785,clamp(round(p.z/5.),-4.,-1.)*5.);
  vec3 axis=lamp-p;
  float glow=1./(1.+.126*dot(axis,axis));
  vec3 eyeRay=normalize(cameraPosition-p);
  vec3 source=bubble?-refract(-sun,vec3(0.,1.,0.),1./1.3333):sun;
  vec3 h=normalize(eyeRay+mix(source,normalize(axis),night));
  h=mat3(viewMatrix)*h;
  halfVector=vec3(dot(h.xy,across),dot(h.xy,along),h.z);
  vec3 fill=mix(vec3(.19,.315,.356),vec3(.024,.109,.144)+glow*vec3(.18,.77,.78),night);
  // A curved water film reflects a broad patch of room. Sample on the
  // side visible to the eye, with a bias towards the water it mirrors.
  vec3 indirect=orbitGI(p,normalize(eyeRay+vec3(0.,-.51,0.)));
  fill=fill*mix(.56,.72,night)+bounce*indirect*mix(.81,1.76,night);
  vec3 aperture=beamAt(p,source,bubble,poolLevel,night);
  vec3 pin=sunPower*(bubble?.137:.096)*aperture;
  if(kind<2.||kind==10.){
    // The sconce row gives the occasional warm glint against the blue
    // projectors. Its contribution grows towards the changing rooms.
    float phase=kind==10.?0.:clockTime*(4.+11.*b);
    float flash=pow(.5+.5*sin(29.*a+13.*b+phase),28.);
    float warm=smoothstep(-4.7,7.6,p.x)*pow(a,6.);
    fill=mix(fill,vec3(.52,.188,.061),warm);
    fill*=.71+.61*a;
    pin+=flash*(.19+.74*glow)*mix(vec3(.35,.72,.81),vec3(1.,.67,.28),warm);
    if(kind==10.)fill+=vec3(.074,.193,.204)+.149*vec3(1.,.51,.27)*b;
  }
  if(air){fill*=.13;opacity*=aperture.x;}
  if(fog)fill*=.85;
  if(bubble)fill+=vec3(.053,.084,.107);
  sampleXY=position.xy;
  bead=vec4(p,mirror?0.:r/pixel);
  beadRight=vec3(across,0.)*mat3(viewMatrix);
  waterLight=vec4(fill+pin,opacity);
  profile=vec4(kind,a+17.*b+(fog?.19*clockTime:0.),min(1.,r/pixel),b);
}
`,
    Ph = `precision highp float;
in vec2 sampleXY;
in vec4 waterLight;
flat in vec4 profile;
flat in vec3 halfVector;
in vec4 bead;
flat in vec3 beadRight;
uniform sampler2D orbitOpaque,orbitDepth;
uniform mat4 viewMatrix,projectionMatrix;
uniform vec3 cameraPosition;
uniform float night,poolLevel;
out vec4 result;

float fleck(vec2 p){
  vec3 v=fract(vec3(p.xyx)*vec3(.1831,.1037,.1879));
  v+=dot(v,v.yzx+17.91);
  return fract((v.x+v.z)*v.y);
}
float wisp(vec2 q){
  vec2 a=floor(q),f=fract(q);
  f=f*f*(3.-2.*f);
  return mix(mix(fleck(a),fleck(a+vec2(1.,0.)),f.x),
             mix(fleck(a+vec2(0.,1.)),fleck(a+1.),f.x),f.y);
}

// Resolve both interfaces on a nearby bead. The second normal follows
// from the chord through a unit sphere. A pocket of air minifies the
// tiles, while an airborne drop inverts the window behind it.
vec4 throughBead(vec3 sphere,bool bubble){
  vec3 p=bead.xyz,eye=normalize(cameraPosition-p);
  vec3 up=normalize(cross(eye,beadRight));
  vec3 n=cross(up,eye)*sphere.x+up*sphere.y+eye*sphere.z;
  float eta=bubble?1.3333:1./1.3333;
  vec3 chord=refract(-eye,n,eta);
  if(dot(chord,chord)<.5)return vec4(0.);
  vec3 back=2.*dot(n,chord)*chord-n;
  vec3 ray=refract(chord,back,1./eta);
  vec3 lo=bubble?vec3(-5.,-2.8,-25.):vec3(-7.5,.0,-28.5);
  vec3 hi=bubble?vec3(5.,poolLevel,.0):vec3(12.5,9.,5.);
  vec3 edge=mix(lo,hi,step(vec3(.0),ray));
  vec3 span=abs(p-edge)/max(abs(ray),vec3(.00001));
  float t=min(span.x,min(span.y,span.z));
  vec3 hit=p+t*ray;
  // Skip a second crossing of the free surface. The source contains
  // only the opaque shell and dry gallery.
  if(bubble?hit.y>=poolLevel-.002:hit.y<.002)return vec4(0.);
  vec4 clip=projectionMatrix*(viewMatrix*vec4(hit,1.));
  if(clip.w<.038)return vec4(0.);
  vec2 uv=.5+.5*clip.xy/clip.w;
  float weight=1.-smoothstep(.41,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
  if(weight<=.0)return vec4(0.);
  float z=textureLod(orbitDepth,uv,0.).x*2.-1.;
  float visible=projectionMatrix[3][2]/(z+projectionMatrix[2][2]);
  bool pane=bubble&&hit.x>4.997&&abs(hit.z+9.5)<3.&&abs(hit.y+1.375)<.915;
  float gap=pane?max(.0,clip.w-visible):abs(clip.w-visible);
  weight*=1.-smoothstep(.097,.37,gap);
  vec3 light=textureLod(orbitOpaque,uv,0.).rgb;
  if(bubble){
    // The later water volume pass already absorbs light along the
    // original ray. Correct only the extra path due to refraction.
    vec3 tint=mix(vec3(.009,.097,.128),vec3(.001,.037,.048),night);
    vec3 boundary=mix(lo,hi,step(vec3(.0),-eye));
    vec3 straight=abs(p-boundary)/max(abs(eye),vec3(.00001));
    float extra=max(0.,t-min(straight.x,min(straight.y,straight.z)));
    light=mix(tint,light,exp(-extra*vec3(.302,.069,.049)));
  }
  return vec4(light,weight);
}

// The stretched films narrow and perforate as they leave the crest.
// Resolve the turning face in world space. A cyan backing in one facet
// catches the amber benches in the neighbouring fold.
vec4 sheetLight(vec2 q){
  vec3 p=bead.xyz;
  vec3 face=cross(dFdx(p),dFdy(p));
  vec3 n=face*inversesqrt(max(dot(face,face),1e-18));
  vec3 eye=normalize(cameraPosition-p);
  if(dot(n,eye)<0.)n=-n;
  float age=bead.w;
  vec2 uv=vec2(q.x,q.y*1.56)+vec2(profile.y,-profile.z);
  float ripple=wisp(uv*3.4);
  float holes=wisp(uv*8.8+.86*ripple);
  float edge=abs(q.x)+.27*q.y*q.y+.32*ripple;
  float skin=1.-smoothstep(.86,1.14,edge);
  skin*=1.-smoothstep(.45,1.,abs(q.y)+.19*ripple);
  float tear=.53*ripple+.47*holes+.79*age+.052*q.y;
  float membrane=1.-smoothstep(.69,.84,tear);
  float rim=1.-smoothstep(.0,.099,abs(tear-.718));
  float alpha=waterLight.a*skin*smoothstep(.024,.171,p.y);
  alpha*=smoothstep(.17,.71,distance(cameraPosition,p));
  if(alpha<.001)discard;
  n=normalize(n+.113*vec3(holes-.5,ripple-.5,ripple-holes));
  vec3 ray=reflect(-eye,n);
  float f=pow(1.-clamp(dot(n,eye),0.,1.),4.);
  float streak=.32+.68*abs(ray.y);
  vec3 wet=waterLight.rgb;
  vec3 light=wet*(.33+.86*rim+.68*f+.37*holes);
  if(profile.w==0.){
    vec2 at=gl_FragCoord.xy/vec2(textureSize(orbitOpaque,0));
    vec2 bow=(mat3(viewMatrix)*n).xy;
    vec3 background=textureLod(orbitOpaque,at+.029*bow,0.).rgb;
    light=mix(light,min(vec3(3.),background),.53*membrane*(1.-f));
  }
  float lamp=pow(max(0.,-ray.y),13.);
  float brass=pow(max(0.,ray.x),12.);
  light+=vec3(.28,1.49,1.56)*lamp+vec3(1.44,.61,.14)*brass;
  return vec4(light,alpha*(membrane*(.48+.52*streak)+.21*rim));
}

// A rounded head leaves a thinner, intermittently broken streak.
// The curl is pinned to the height on the glass, so it stays put as
// the drop drains. Deflect the cities and window lights through it.
vec4 runLight(vec2 q){
  float h=bead.y+bead.w*q.y;
  q.x+=.13*sin(83.*h+profile.y)+.082*sin(191.*h-2.*profile.y);
  float slip=profile.w*smoothstep(.12,1.88,profile.z);
  float width=1.-slip*(.11+.37*smoothstep(.03,1.26,q.y));
  vec2 head=vec2(q.x/width,q.y/(1.+.66*slip*step(.0,q.y)));
  float d=dot(head,head);
  float diameter=max(.026,fwidth(q.x));
  float bloom=sin(223.*h+profile.y)*sin(87.*h-2.*profile.y);
  float strand=.097+.055*bloom;
  float thread=1.-smoothstep(max(.0,strand-.5*diameter),strand+.5*diameter,abs(q.x));
  thread*=min(1.,2.*strand/diameter)*smoothstep(.51,1.,q.y)*
    (1.-smoothstep(profile.z-.87,profile.z+.73,q.y));
  float taper=1.-smoothstep(.25,1.25,q.y/max(1.,profile.z));
  thread*=smoothstep(-.34,.51,bloom+.36*taper)*(.31+.69*taper);
  float lens=1.-smoothstep(.77,1.,d);
  if(lens+.7*thread<.01)discard;
  vec3 wall=cross(beadRight,vec3(0.,1.,0.));
  vec3 eye=normalize(cameraPosition-bead.xyz);
  vec3 slope=beadRight*head.x+vec3(0.,clamp(head.y,-1.,1.),0.);
  vec3 n=normalize(slope+wall*sqrt(max(.0,1.-d)));
  vec2 at=gl_FragCoord.xy/vec2(textureSize(orbitOpaque,0));
  vec2 shift=(mat3(viewMatrix)*slope).xy;
  vec3 through=textureLod(orbitOpaque,at-(.003+.028*lens)*shift,0.).rgb;
  vec3 back=normalize(vec3(0.,-.13,-19.)-bead.xyz);
  float lamp=pow(max(0.,dot(n,normalize(eye+back))),49.);
  float rim=1.-smoothstep(.0,.21,abs(d-.64));
  float crescent=1.-smoothstep(-.74,.42,head.y);
  vec3 glint=waterLight.rgb*(.014+(.046+.29*crescent)*rim+1.31*lamp);
  vec3 sconce=normalize(vec3(9.02,2.075,-17.43)-bead.xyz);
  glint+=vec3(1.48,.66,.21)*pow(max(.0,dot(n,normalize(eye+sconce))),63.);
  vec3 glass=.81*min(through,vec3(5.))+glint;
  vec3 line=.56*min(through,vec3(.63))+waterLight.rgb*(.081+.24*strand);
  return vec4(mix(line,glass,lens),waterLight.a*max(.43*thread,.82*lens));
}

void main(){
  vec2 q=sampleXY;
  float kind=profile.x;
  if(kind==8.){result=sheetLight(q);return;}
  if(kind==9.){result=runLight(q);return;}
  float d=dot(q,q);
  if(d>=1.)discard;
  vec3 light=waterLight.rgb;
  float alpha=waterLight.a;
  if(kind==1.||kind==2.||kind==7.||kind==11.){
    // Turning films puncture and tear into groups. A finer cloud
    // expands around each group and catches the blue lamps below.
    vec2 st=q*vec2(2.95,3.41)+profile.y*vec2(1.51,-.97);
    float a=wisp(st);
    float b=wisp(3.2*st+2.11*a);
    float grain=.63*a+.37*b;
    if(kind==1.){
      float skin=smoothstep(.26,.71,grain-.24*d-.11*abs(q.x));
      float flecks=smoothstep(.54,.98,fleck(floor(9.*st)));
      alpha*=(1.-smoothstep(.36,1.,d))*(.52*skin+.48*flecks*grain);
      light*=.43+1.12*b+2.91*flecks;
    }else if(kind==11.){
      // A submerged packet contains points of silver and open holes
      // amongst the unresolved air. Filter these out as it recedes.
      float scale=fwidth(st.x)+fwidth(st.y);
      float fizz=wisp(11.7*st+3.2*a-1.1*b);
      fizz=mix(fizz,.51,smoothstep(.058,.21,scale));
      float edge=1.-smoothstep(.011,1.,d);
      alpha*=edge*edge*smoothstep(.18,.89,grain)*(.44+1.18*fizz);
      light*=.53+.49*fizz+1.26*smoothstep(.59,.89,fizz);
    }else{
      float edge=1.-smoothstep(.011,1.,d);
      alpha*=edge*edge*smoothstep(.11,.83,grain);
    }
  }else if(kind==6.){
    alpha*=1.-smoothstep(.04,.91,d);
  }else{
    vec3 sphere=vec3(q,sqrt(max(0.,1.-d)));
    float spec=pow(max(0.,dot(sphere,halfVector)),126.);
    float gleam=pow(max(0.,dot(sphere,vec3(-.83*halfVector.xy,.54))),44.);
    float arc=pow(max(0.,dot(q,halfVector.xy)),3.);
    float rim=smoothstep(.24,.74,d)*(1.-smoothstep(.87,1.,d));
    float weight=1.-smoothstep(.02,1.,d);
    float flash=pow(profile.w,8.);
    bool bubble=kind>=3.&&kind<=5.;
    if(bubble){
      // Water to air has a critical angle of 48.6 degrees. The bright
      // annulus around the clear centre is internal reflection.
      float silver=smoothstep(.52,.59,d);
      float chord=1.-smoothstep(.0,.066,abs(d-.565));
      float shine=.138+silver*(.36+.93*arc)+.32*chord+7.5*spec+3.2*gleam;
      light*=mix(.89+flash,shine,profile.z);
      alpha*=mix(.61*weight,.049+.59*rim+.29*chord+.68*spec+.58*gleam,profile.z);
    }else{
      light*=mix(.68+3.14*flash,.49+6.13*spec+3.27*gleam+.6*rim,profile.z);
      alpha*=mix(weight,.19+.44*rim+.36*spec,profile.z);
    }
    if(bead.w>2.7){
      vec4 lens=throughBead(sphere,bubble);
      float amount=lens.a*smoothstep(2.7,6.,bead.w)*(1.-smoothstep(.036,.31,spec));
      amount*=bubble?1.-smoothstep(.36,.56,d):1.-smoothstep(.53,.87,d);
      light=mix(light,lens.rgb,.92*amount);
      alpha=mix(alpha,.94*waterLight.a,amount);
    }
    alpha*=1.-smoothstep(.84,1.,d);
  }
  result=vec4(min(light,vec3(20.)),min(1.,alpha));
}
`,
    {
        sin: $t,
        cos: Bt,
        PI: Fn,
        sqrt: Gi,
        hypot: s3
    } = Math,
    Ka = 0,
    jr = 1,
    gl = 2,
    jh = 3,
    Rh = 4,
    Ah = 5,
    $h = 6,
    Ch = 7,
    Fh = 8,
    Dh = 9,
    Ih = 10,
    Oh = 11,
    Lc = e => e ? 31 : 64,
    Tc = e => e ? 8 : 17;

function i3(e, t, n) {
    const s = b2(8162),
        a = Lc(t),
        r = Tc(t);
    for (let o = 0; o < a; o++) {
        const i = o % 4 === 1,
            c = i ? -4.43 + 6.65 * s() : -19 + (s() + s() - 1) * 8.2,
            l = i ? c * .68 : -19 + (c + 19) * .73,
            f = .72 + 1.52 * s() ** 1.65,
            h = .084 + .361 * s(),
            d = .016 + .173 * s();
        for (let m = 0; m < r; m++) {
            const p = m % 6 === 0,
                u = l + .16 * (s() - .5),
                v = i ? u : -4.97,
                b = i ? -24.97 : u,
                g = c + h * (s() + s() - 1),
                x = i ? g : p ? -7.173 : -7.497,
                k = i ? p ? -28.173 : -28.497 : g,
                S = p ? .986 : Math.max(.498, f + .97 * (s() - .5)),
                L = s3(v, b + 19) / 4.4 + d + .072 * s(),
                z = .406 + .12 * s() + (i ? .163 : 0),
                T = .0013 + .0052 * s() ** 2,
                P = .021 + .127 * s(),
                M = .11 + 12.7 * s() ** 3,
                j = 16 + 76 * s();
            if (n) e(p ? Ih : Dh, x, p ? .963 : S, k, P, M, j, L + z, T * (p ? 1.23 : 1.45), p ? .95 : .86);
            else {
                const A = Math.min(1, Math.max(0, (T - .001) / .0057)),
                    F = 1.91 - 1.43 * A * A * (3 - 2 * A),
                    V = -9.81 / F,
                    _ = (1 - Math.exp(-F * z)) / F;
                e(Ka, v, .014, b, .086 + (x - v - .086 * z) / _, V + (S - .014 - V * z) / _, .032 + (k - b - .032 * z) / _, L, T, -z)
            }
        }
    }
}

function c3(e, t, n) {
    const s = n ? 28 : 68,
        a = e(s),
        r = {
            t: 0,
            impact: 0
        };

    function o(i, c) {
        const l = H1(i, c);
        return r.impact = c, Y1(Bt(i) * l, $t(i) * l - 19, r) - .17
    }
    for (let i = 0; i < s; i++) {
        const c = (i + t()) * 2 * Fn / s,
            l = .078 + .257 * t(),
            f = o(c, l),
            h = o(c, l + .17),
            d = H1(c, l);
        if (h < .38 || h < f - .21) continue;
        const m = (o(c, l + .044) - f) / .044,
            p = Math.min(6.64, 1.62 + .67 * m + 1.13 * t());
        a(Fh, d * Bt(c), f, d * $t(c) - 19, 2.45 + 2.32 * t(), p, h - f, l, .08 + .236 * t(), .49 + .28 * t())
    }
}

function Vh(e, t, n) {
    i3(e(Lc(n) * Tc(n)), n, !0)
}

function Bh(e, t, n) {
    const s = n ? 79 : 167,
        a = n ? 39 : 77,
        r = n ? 8 : 16,
        o = n ? 18 : 36,
        i = n ? 850 : 2840,
        c = n ? 41 : 84,
        l = n ? 24 : 54,
        f = n ? 15 : 25,
        h = e(s * a + 2 * r * o + i + c * 13 + Lc(n) * Tc(n) + l * f),
        d = {
            t: 0,
            impact: 0
        };

    function m(p, u) {
        const v = H1(p, u);
        return d.impact = u, Y1(Bt(p) * v, $t(p) * v - 19, d)
    }
    for (let p = 0; p < s; p++) {
        const u = (p + t()) * 2 * Fn / s,
            v = .035 + .42 * t() ** 1.31,
            b = 1.23 + t() * 2.7 + .95 * Bt(u) ** 2,
            g = .038 + .113 * t(),
            x = 2.1 * t() - .22 + .42 * $t(5 * u),
            k = .53 * $t(9 * u - .31),
            S = m(u, v),
            L = m(u, v + .044),
            z = m(u, v + .088),
            T = (z - S) / .088;
        for (let P = 0; P < a; P++) {
            const M = u + (t() - .5) * g,
                j = t() - .5,
                A = v + .044 + .088 * j,
                F = L + .088 * T * j + 2 * (S - 2 * L + z) * j * j,
                V = H1(M, A) + .07 * (t() - .5),
                _ = b + (t() - .38) * 1.76,
                E = .82 * (T - 1.85 * j) + x + 1.99 * (t() - .47),
                ee = t() ** 2,
                U = P % 8 === 0;
            h(U ? jr : Ka, Bt(M) * V, F - .13, $t(M) * V - 19, _ * Bt(M) - k * $t(M), E, _ * $t(M) + k * Bt(M), A, U ? .013 + .053 * ee : 83e-5 + .0051 * ee + .0062 * ee ** 9, U ? .43 : .92)
        }
    }
    for (const [p, u] of [
            [-.35, .58],
            [.24, -.57]
        ])
        for (let v = 0; v < r; v++) {
            const b = 2 * Fn * t(),
                g = .42 + .37 * t(),
                x = .178 * Gi(t()),
                k = .24 + t(),
                S = 1.36 * t(),
                L = p * g + x * Bt(b),
                z = u * g - 19 + x * $t(b);
            d.impact = g;
            const T = Y1(L, z, d);
            d.impact = g + .037;
            const P = (Y1(L + .037 * p, z + .037 * u, d) - T) / .037;
            for (let M = 0; M < o; M++) {
                const j = b + .46 * (t() - .5),
                    A = .051 * (t() - .5),
                    F = M % 9 === 0,
                    V = k + .57 * t();
                h(F ? jr : Ka, L + p * A, T + P * A - .17, z + u * A, p + V * Bt(j), .86 * P + S + 1.76 * t(), u + V * $t(j), g + A, F ? .011 + .032 * t() : .0012 + .004 * t() ** 2, F ? .31 : .74)
            }
        }
    for (let p = 0; p < i; p++) {
        const u = p % 3 === 0,
            v = p % 2 ? 1 : -1,
            b = u ? (t() - .5) * 9.96 : v * 4.973,
            g = u ? -24.977 : -19 + (t() - .5) * 11.7,
            x = s3(b, g + 19) / 4.4 + .28 * t(),
            k = .51 - 2.23 * t(),
            S = t() - .5;
        h(Ka, b, .014, g, u ? S : v * k, 1.03 + 2.51 * t(), u ? -k : S, x, .001 + .0033 * t(), .81)
    }
    for (let p = 0; p < c; p++) {
        const u = (p + t()) * 2 * Fn / c,
            v = .47 + .36 * t(),
            b = m(u, v);
        if (b < .35) continue;
        const g = .26 * b + .39 + .7 * t();
        for (let x = 0; x < 13; x++) {
            const k = u + .071 * (t() - .5),
                S = H1(k, v),
                L = 1.69 + 2.76 * t(),
                z = x % 5 === 0;
            h(z ? jr : Ka, S * Bt(k), b - .188, S * $t(k) - 19, L * Bt(k), g + 1.09 * t(), L * $t(k), v + .036 * t(), z ? .018 + .038 * t() : .0012 + .0043 * t(), z ? .33 : .81)
        }
    }
    i3(h, n, !1);
    for (let p = 0; p < l; p++) {
        const u = 2 * Fn * (p + t()) / l,
            v = -.263 + .182 * t(),
            b = 1.84 + 2.54 * t(),
            g = 2.38 + 2.46 * t();
        for (let x = 0; x < f; x++) {
            const k = u + .146 * (t() - .5),
                S = v + .043 * t(),
                L = x % 6 === 0,
                z = u4(k, S),
                T = Math.min(1, Math.max(0, (-.064 - S) * 5.8)),
                P = z + .31 * T + .052 * (t() - .5),
                M = g + 1.14 * (t() - .5),
                j = .204 - .183 * T + .098 * (t() - .5);
            h(L ? jr : Ka, Bt(k) * P, j, $t(k) * P / .738 - 19, M * Bt(k), b + 1.19 * (t() - .5), M * $t(k), S, L ? .014 + .028 * t() : .001 + .0047 * t() ** 2, L ? .32 : .83)
        }
    }
}

function Nh(e, t, n) {
    const s = n ? 126 : 327,
        a = n ? 21 : 61,
        r = e(s + a);
    for (let o = 0; o < s; o++) {
        const i = t() * 2 * Fn,
            c = 1.6 * t() + 1.1,
            l = 1 + 2.9 * t();
        r(gl, c * Bt(i), .11 + t() ** 2 * 1.13, c * $t(i) - 19, l * Bt(i), 1.41 * t(), l * $t(i), .12 + .69 * t(), .13 + .35 * t(), n ? .073 : .042)
    }
    for (let o = 0; o < a; o++) {
        const i = (o + t()) * 2 * Fn / a,
            c = 2.48 + .39 * t(),
            l = 1.43 + 1.4 * t();
        r(gl, c * Bt(i), .04 + .185 * t(), c * $t(i) / .738 - 19, l * Bt(i), .81 * t(), l * $t(i), -.248 + .178 * t(), .118 + .231 * t(), n ? .059 : .037)
    }
}

function Eh(e, t, n) {
    const s = n ? 31 : 76,
        a = n ? 46 : 62,
        r = e(s * a);
    for (let o = 0; o < s; o++) {
        const i = t() * 2 * Fn,
            c = 2.64 * Gi(t()),
            l = .077 * c + .12 * t() - (o % 4 === 0 ? .263 : 0),
            f = .47 + 1.36 * t(),
            h = 1.48 + 3.66 * t(),
            d = .074 + .294 * t();
        for (let m = 0; m < a; m++) {
            const p = t(),
                u = t() * 2 * Fn,
                v = d * Gi(t()),
                b = i + .41 * p + .26 * (t() - .5),
                g = c * Bt(i) + v * Bt(u),
                x = c * $t(i) - 19 + v * $t(u),
                k = f + .57 * (t() - .5),
                S = m % 16 === 0;
            r(S ? Oh : jh, g, -.265, x, k * Bt(b), -h * (.61 + .48 * p), k * $t(b), l + .38 * p, S ? .122 + .091 * t() : 9e-4 + .016 * t() ** 3, S ? .183 : .83)
        }
    }
}

function _h(e, t, n) {
    const s = n ? 13 : 27,
        a = e(6 * s + 22);
    for (const r of [-1, 1])
        for (const o of [-5.85, -13.15, -21.2])
            for (let i = 0; i < s; i++) a(Rh, 4.968 * r, -1.94, o + (t() - .5) * .13, -r * (.04 + .09 * t()), .15 + .21 * t(), .063 * (t() - .5), t(), .0012 + .0067 * t() ** 3, .72);
    for (let r = 0; r < 22; r++) a(Ah, 1.76 + (r % 2 ? .038 : -.038), -2.753, -5.98 + (r % 2 ? .01 : -.01), -.112 - .083 * t(), .21 + .21 * t(), -.065 * t(), 3.67 + t() ** 2 * 12.4, .0017 + .0081 * t() ** 3, .81)
}

function Uh(e, t, n) {
    const s = n ? 1142 : 2824,
        a = e(s);
    for (let r = 0; r < s; r++) a($h, -7.23 + 14.35 * t(), .21 + 6.64 * t(), -28.1 + 32.74 * t(), .15 + .36 * t(), .15 + .41 * t(), .23 + .19 * t(), t() * 2 * Fn, 7e-4 + .0018 * t(), .43)
}

function Wh(e, t, n) {
    const s = n ? 95 : 245,
        a = e(s);
    for (let r = 0; r < s; r++) a(Ch, (t() - .5) * 8.92, .056 + .13 * t(), -24.4 + 23.8 * t(), .05 + .05 * t(), .13 + .19 * t(), .054 + .07 * t(), t() * 2 * Fn, .59 + .74 * t(), n ? .025 : .012)
}

function Gh(e, t, n, s, a) {
    const r = b2(n);
    let o, i = 0;

    function c(d) {
        return o = new Float32Array(d * 12), (m, p, u, v, b, g, x, k, S, L) => {
            o[i++] = p, o[i++] = u, o[i++] = v, o[i++] = m, o[i++] = b, o[i++] = g, o[i++] = x, o[i++] = k, o[i++] = S, o[i++] = L, o[i++] = r(), o[i++] = r()
        }
    }
    t(c, r, s);
    const l = new Qf(o.subarray(0, i), 12),
        f = new gc;
    if (t === c3) {
        const d = s ? 4 : 7,
            m = s ? 4 : 7,
            p = [],
            u = [];
        for (let v = 0; v <= m; v++)
            for (let b = 0; b <= d; b++) {
                const g = p.length / 3,
                    x = g + d + 1;
                p.push(b * 2 / d - 1, v * 2 / m - 1, 0), b < d && v < m && u.push(g, g + 1, x, x, g + 1, x + 1, x, g + 1, g, x + 1, g + 1, x)
            }
        f.setAttribute("position", new el(p, 3)), f.setIndex(u)
    } else f.setAttribute("position", new el([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3)), f.setIndex([0, 1, 2, 2, 1, 3]);
    f.setAttribute("launch", new ai(l, 4, 0)), f.setAttribute("path", new ai(l, 4, 4)), f.setAttribute("grain", new ai(l, 4, 8)), f.instanceCount = l.count, Os(f);
    const h = new On(f, e);
    return h.frustumCulled = !!a, a && (f.boundingSphere.center.fromArray(a), f.boundingSphere.radius = a[3]), h
}

function Yh(e, t) {
    const n = new x1,
        s = Sh.replace("#include <gi>", Mc).replace("#include <sprayLight>", o4).replace("#include <airMotion>", a4),
        a = {
            ...e,
            sun: e.sunDir,
            shadowVP: e.orbitSunVP,
            shade: e.orbitSunDepth,
            fluxMap: e.orbitFlux
        },
        r = En(s, Ph, a, {
            transparent: !0,
            depthWrite: !1,
            blending: S2,
            blendSrc: Xf,
            blendDst: Zf,
            blendSrcAlpha: Kf,
            blendDstAlpha: Ci
        });
    r.name = "L’Apesanteur · embruns";
    const o = (x, k, S) => Gh(r, x, k, t, S),
        i = o(Uh, 13428),
        c = o(Wh, 8012),
        l = o(_h, 163),
        f = o(Nh, 47805, [0, 1.2, -19, 9.3]),
        h = o(Eh, 16141, [0, -1.45, -19, 6.2]),
        d = o(Bh, 934, [0, 1.2, -19, 13.4]),
        m = o(c3, 412, [0, 1.2, -19, 7.25]),
        p = o(Vh, 295, [-2.41, 1.2, -20.22, 11.65]);
    p.renderOrder = -2, m.renderOrder = -1, n.add(i, c, l, f, h, d, m, p);

    function u(x, k, S) {
        const L = x.autoClear;
        try {
            x.autoClear = !1, x.setRenderTarget(S), x.render(n, k)
        } finally {
            x.autoClear = L
        }
    }

    function v(x, k, S, L) {
        t || L.impact <= -.27 || L.impact >= 2.7 || (i.visible = c.visible = l.visible = h.visible = p.visible = !1, f.visible = d.visible = !0, m.visible = L.impact > 0 && L.impact < 1.05, u(x, k, S))
    }

    function b(x, k, S, L, z, T) {
        const P = k.position.y - (e.poolLevel?.value ?? -.13),
            M = e.liquidDepth?.value ?? -P;
        i.visible = T?.dust !== !1 && L.night < 1 && M < .25, c.visible = L.night > 0 && P > -.24 && P < 3.5 && T?.air !== 0, l.visible = P < .3 || M > 0, f.visible = M < .34 && L.impact > -.27 && L.impact < 4.55, h.visible = l.visible && L.impact > -.27 && L.impact < 22, d.visible = M < .34 && L.impact > -.27 && L.impact < 2.91, m.visible = d.visible && L.impact > 0 && L.impact < 1.05, p.visible = M < .23 && L.impact > 1.54 && L.impact < 96, !(!i.visible && !c.visible && !l.visible && !f.visible && !h.visible && !d.visible && !p.visible) && u(x, k, S)
    }

    function g() {
        for (const x of n.children) x.geometry.dispose();
        r.dispose(), n.clear()
    }
    return {
        draw: b,
        drawMirror: v,
        dispose: g,
        meshes: n.children
    }
}
const {
    sin: bt,
    cos: Rn,
    sqrt: ea,
    min: Za,
    max: ta,
    PI: To,
    floor: Rr
} = Math, r1 = e => Za(1, ta(0, e)), B0 = e => r1(e) ** 2 * (3 - 2 * r1(e));

function Hh() {
    const n = .022222222222222223;
    let s = new Float32Array(5929),
        a = s.slice(),
        r = -1,
        o = !1,
        i = -1,
        c = -1,
        l = 0,
        f = 0;

    function h(m, p, u) {
        (m < r || m - r > .32 || i >= 0 && m > i) && (s.fill(0), a.fill(0), r = m, o = !1, c = -1, i = -1);
        const b = (p?.swimming ? 1 - B0((p.y - u - .2) / .36) : 0) * (1 - B0(((p?.depth ?? 0) - .16) * 1.12));
        if (b && (i = m + 5), m > i) {
            r = m, o = !1;
            return
        }
        for (; m - r >= n;) {
            r += n;
            for (let x = 1; x < 120; x++)
                for (let k = 1; k < 48; k++) {
                    const S = x * 49 + k,
                        L = s[S - 1] + s[S + 1] + s[S - 49] + s[S + 49] - 4 * s[S];
                    a[S] = s[S] + .966 * (s[S] - a[S]) + .084 * L
                }
            if (b) {
                const x = o && c >= 0 && m > c ? r1((m - r) / (m - c)) : 0,
                    k = (p.x + 5 + (l - p.x) * x) * 4.8,
                    S = (p.z + 25 + (f - p.z) * x) * 4.8,
                    L = p.speed ?? 0,
                    z = bt(3.7 * r),
                    T = p.vx ?? 0,
                    P = p.vz ?? 0,
                    M = 1 / ta(.45, ea(T * T + P * P)),
                    j = b * Za(1, L),
                    A = j * (.43 + .57 * z * z),
                    F = 1.32 * z,
                    V = .89 * Rn(7.4 * r);
                for (let _ = ta(1, Rr(S) - 5); _ <= Za(119, S + 6); _++)
                    for (let E = ta(1, Rr(k) - 5); E <= Za(47, k + 6); E++) {
                        const ee = E - k,
                            U = _ - S,
                            ge = _ * 49 + E,
                            Je = ee * ee + U * U,
                            de = (ee * T + U * P) * M,
                            et = (ee * P - U * T) * M,
                            ut = Je - 2 * (de * V + et * F) + V * V + F * F,
                            Ge = .24 * Je + .36 * de * de - 1.68 * de + 1.176,
                            Oe = o ? A * .00182 * Math.exp(-.49 * ut) + j * 94e-5 * Math.exp(-Ge) : .0322 * b * Math.exp(-.44 * Je);
                        a[ge] += 4 * Oe, a[E > 1 ? ge - 1 : ge] -= Oe, a[E < 47 ? ge + 1 : ge] -= Oe, a[_ > 1 ? ge - 49 : ge] -= Oe, a[_ < 119 ? ge + 49 : ge] -= Oe
                    }
            }
            for (let x = 0; x < 49; x++) a[x] = a[x + 49], a[x + 5880] = a[x + 5831];
            for (let x = 0; x < 121; x++) a[x * 49] = a[x * 49 + 1], a[x * 49 + 49 - 1] = a[x * 49 + 49 - 2];
            o = !!b;
            const g = s;
            s = a, a = g
        }
        b ? (c = m, l = p.x, f = p.z) : c = -1
    }

    function d(m, p) {
        if (r > i) return 0;
        const u = r1((m + 5) / 10) * 48,
            v = r1((p + 25) / 25) * 120,
            b = Za(47, Rr(u)),
            g = Za(119, Rr(v)),
            x = g * 49 + b,
            k = u - b,
            S = v - g;
        return (s[x] * (1 - k) + s[x + 1] * k) * (1 - S) + (s[x + 49] * (1 - k) + s[x + 49 + 1] * k) * S
    }
    return {
        update: h,
        value: d
    }
}

function l3(e, t, n) {
    const s = new bc,
        a = (l, f) => {
            const h = new pc(new Float32Array(e * f), f).setUsage(M2);
            return s.setAttribute(l, h), h.array
        },
        r = a("position", 3),
        o = a("normal", 3),
        i = a("foam", 1),
        c = n ? a("droplet", 1) : null;
    return s.setIndex(t), s.boundingSphere = n ? new tl(new ae(0, 3, -19), 9) : new tl(new ae(0, 0, -12.5), 14), {
        g: s,
        p: r,
        n: o,
        foam: i,
        drops: c
    }
}

function Yi(e, t, n, s) {
    for (let a = 0; a < s; a++)
        for (let r = 0; r < n; r++) {
            const o = t + a * n + r,
                i = r === n - 1 ? o + 1 - n : o + 1;
            e.push(o, i, o + n, o + n, i, i + n)
        }
}

function Kh(e, t) {
    const n = e * 4,
        s = [],
        a = [],
        r = [];
    Yi(s, 0, n, t);
    const o = n * t;
    for (let l = 0; l < n; l++) {
        const f = 10 * (l % e) / e;
        a.push(l < e ? f - 5 : l < 2 * e ? 5 : l < 3 * e ? 5 - f : -5), r.push(l < e ? -24 : l < 2 * e ? f - 24 : l < 3 * e ? -14 : -14 - f)
    }

    function i(l, f, h, d) {
        let m = [];
        for (let p = 0; p <= e; p++) m.push(d ? o + 3 * e - p : o + p);
        for (let p = 1; p <= h; p++) {
            const u = [];
            for (let v = 0; v <= e; v++) {
                const b = o + a.length;
                if (u.push(b), a.push(10 * v / e - 5), r.push(l + (f - l) * p / h), v) {
                    const g = m[v - 1],
                        x = m[v];
                    d ? s.push(g, b - 1, x, x, b - 1, b) : s.push(g, x, b - 1, x, b, b - 1)
                }
            }
            m = u
        }
    }
    i(-24, -25, Math.ceil(e / 10), !1), i(-14, 0, Math.ceil(1.4 * e), !0);
    const c = l3(o + a.length, s, !1);
    for (let l = 0; l < a.length; l++) c.p[3 * (o + l)] = a[l], c.p[3 * (o + l) + 2] = r[l];
    return c
}

function Zh(e, t, n) {
    const s = [],
        a = [];
    Yi(s, 0, e, t);
    const r = s.length;
    let o = e * (t + 1);
    const i = new Map;
    for (let c = 0; c < (n ? 32 : 66); c++) {
        const l = c < 8,
            f = c < 11,
            h = f ? n ? 12 : 18 : n ? 6 : 9,
            d = l ? n ? 6 : 9 : f ? n ? 7 : 11 : 5;
        if (!i.has(h)) {
            const b = new Float64Array(2 * h);
            for (let g = 0; g < h; g++) b[2 * g] = Rn(2 * To * g / h), b[2 * g + 1] = bt(2 * To * g / h);
            i.set(h, b)
        }
        const m = c === 0 ? -1.64 : c === 1 ? -2.18 : c * 2.399963,
            p = f ? .092 + .086 * (.5 + .5 * bt(c * 9.22)) : .012 + .036 * (.5 + .5 * bt(43 * c)),
            u = l ? .413 * (.135 / p) ** 1.5 : 0,
            v = (d + 1) * (l ? 2 : 1);
        a.push({
            sides: h,
            rows: d,
            count: v,
            offset: o,
            phase: m,
            radius: p,
            rate: u,
            pair: l,
            seed: c,
            ring: i.get(h),
            section: new Float64Array(3 * v),
            joined: !1
        });
        for (let b = 0; b < v; b += d + 1) Yi(s, o + b * h, h, d);
        o += h * v
    }
    return {
        ...l3(o, s, !0),
        mainCount: r,
        dropsList: a
    }
}

function Xh(e, t, n) {
    const {
        section: s,
        rows: a,
        sides: r,
        phase: o
    } = e, i = ta(0, n), c = ta(0, -n), l = 1 + n * Math.abs(n), f = ea(1 + l), h = .195 * bt(o + 2) * B0(l), d = B0(c / .51);
    e.joined = n < 0;
    let m = 0,
        p = 0;
    for (let b = 0; b <= a; b++) {
        const g = b === a ? 0 : Rn(.5 * To * b / a),
            x = i + (f - i) * g * (d + (1 - d) * g),
            k = b === 0 ? 0 : b === a ? c : ea(ta(0, ea(1 + 4 * l * x * x) - x * x - l)),
            S = h * (c > 0 ? B0(x / c) : 1);
        for (let L = 0; L < 2; L++) {
            const z = L ? -1 : 1,
                T = 3 * (b + L * (a + 1)),
                P = 1 + z * S,
                M = z * (i + (x - i) * P),
                j = k * P;
            if (s[T] = M, s[T + 1] = j, s[T + 2] = t * P * (1 - .206 * B0(1 + n)), b === 0) continue;
            const A = s[T - 3],
                F = s[T - 2],
                V = z * (A - M);
            m += V * (F * F + F * j + j * j), p += V * ((3 * A + M) * F * F + 2 * (A + M) * F * j + (A + 3 * M) * j * j)
        }
    }
    const u = .25 * p / m,
        v = t * Math.cbrt(8 * To / (r * bt(2 * To / r) * m));
    for (let b = 0; b < s.length; b += 3) s[b] = (s[b] - u) * v, s[b + 1] *= v
}

function Qh(e, t) {
    const n = t.t,
        s = e.p;
    for (const a of e.dropsList) {
        const {
            sides: r,
            rows: o,
            count: i,
            offset: c,
            phase: l,
            radius: f,
            rate: h,
            pair: d,
            seed: m,
            ring: p,
            section: u
        } = a, v = d ? -.63 - To * m / 4 + .043 * (n - 18) + .215 * bt(.22 * n + l) + .092 * bt(.61 * n + l) : l + .115 * bt(.53 * n + l) + .053 * n, b = B0((t.k - .19 - .18 * bt(l * 1.8)) / .61);
        let g = .84 + .18 * bt(2.52 * l + .16 * n);
        m < 2 && (g += (1.045 - g) * (1 - B0((n - 24) / 8)));
        let x = 4.1 * g * Rn(v),
            k = -19 + 5.2 * g * bt(v),
            S = t.level + b * (3.65 + 2.26 * bt(l + .131 * n) + .55 * Rn(1.8 * l - .29 * n)),
            L = f * B0(6 * b);
        const z = l + .71 * n,
            T = .13 * n + 2 * l;
        let P = .95 * bt(z) + .7 * bt(.21 * n + l);
        const M = l + h * n + .39 * bt(.72 * n + l);
        let j = -.216 + .865 * bt(M);
        if (m < 2 && n < 24) {
            const ee = n - 16.28 - .63 * m,
                U = B0(ee / 1.15),
                ge = B0((ee - 1.21) / 3.3),
                Je = -.724 - .304 * m,
                de = .966 * Rn(Je),
                et = .966 * bt(Je),
                ut = I2(t, de, et, .966, 0, !1);
            L *= U;
            const Ge = B0((ee - 1.25) / .8),
                Oe = 1 + .111 * Ge,
                Ye = .52 + .82 * U + .48 * B0((ee - .93) / .65) + 1.65 * Ge;
            x += (Vi(t, et) + de * Bi(t, et) * Oe - x) * (1 - ge), S += (ut - L * Ye - S) * (1 - ge), k += (t.cz + et * t.rz * Oe - k) * (1 - ge), P *= ge, j += (-.92 + 1.59 * B0((ee - .52) / 1.69) - j) * (1 - ge)
        }
        const A = Rn(P),
            F = bt(P),
            V = Rn(T),
            _ = bt(T),
            E = d ? 1 + .097 * bt(3.6 * M + l) : 1;
        if (d) Xh(a, L, ta(-1, j));
        else {
            const ee = 1 + .19 * bt(2 * z) + .085 * Rn(3.4 * z);
            for (let U = 0; U <= o; U++) {
                const ge = To * U / o,
                    Je = Rn(ge);
                u[3 * U] = L * (Je * ee + .091 * bt(z) * Je * Je), u[3 * U + 1] = U === o ? 0 : L * bt(ge) / ea(ee), u[3 * U + 2] = L
            }
        }
        for (let ee = 0; ee < i; ee++) {
            const U = 3 * (ee <= o ? ee : o + i - ee),
                ge = u[U],
                Je = u[U + 1];
            for (let de = 0; de < r; de++) {
                const et = c + ee * r + de,
                    ut = 3 * et,
                    Ge = Je * E * p[2 * de],
                    Oe = Je / E * p[2 * de + 1],
                    Ye = A * Ge + F * ge;
                s[ut] = x + V * Ye - _ * Oe, s[ut + 1] = S + A * ge - F * Ge, s[ut + 2] = k + _ * Ye + V * Oe, e.drops[et] = u[U + 2]
            }
        }
    }
}

function yl({
    g: e,
    p: t,
    n
}) {
    const s = e.index.array;
    n.fill(0);
    for (let a = 0; a < s.length; a += 3) {
        const r = 3 * s[a],
            o = 3 * s[a + 1],
            i = 3 * s[a + 2],
            c = t[o] - t[r],
            l = t[o + 1] - t[r + 1],
            f = t[o + 2] - t[r + 2],
            h = t[i] - t[r],
            d = t[i + 1] - t[r + 1],
            m = t[i + 2] - t[r + 2],
            p = l * m - f * d,
            u = f * h - c * m,
            v = c * d - l * h,
            b = 1 / ea(p * p + u * u + v * v + 1e-18),
            g = b * p,
            x = b * u,
            k = b * v;
        n[r] += g, n[r + 1] += x, n[r + 2] += k, n[o] += g, n[o + 1] += x, n[o + 2] += k, n[i] += g, n[i + 1] += x, n[i + 2] += k
    }
}

function ba(e, t, n) {
    const s = 3 * t,
        a = s + n * 3;
    let r = 0,
        o = 0,
        i = 0;
    for (let c = s; c < a; c += 3) r += e[c], o += e[c + 1], i += e[c + 2];
    for (let c = s; c < a; c += 3) e[c] = r, e[c + 1] = o, e[c + 2] = i
}

function wl({
    g: e,
    n: t
}) {
    for (let n = 0; n < t.length; n += 3) {
        const s = t[n],
            a = t[n + 1],
            r = t[n + 2],
            o = 1 / ea(s * s + a * a + r * r || 1);
        t[n] = s * o, t[n + 1] = a * o, t[n + 2] = r * o
    }
    for (const n of Object.values(e.attributes)) n.needsUpdate = !0
}

function Jh(e = !1) {
    const t = e ? 96 : 160,
        n = e ? 25 : 38,
        s = e ? 15 : 22,
        a = Kh(t / 4, n),
        r = Zh(t, s * 2, e),
        {
            p: o,
            n: i
        } = a,
        c = 3 * t * n,
        l = 3 * t * s * 2,
        f = new ae,
        h = new ae,
        d = al({
            orbitTime: 0,
            lift: 0,
            fall: 0,
            impact: -1
        }),
        m = Hh(),
        p = [0],
        u = new Float64Array(n);
    for (let L = 0; L < n; L++) u[L] = (L / n) ** 1.21;
    const v = new Float64Array(s * 2 + 1);
    for (let L = 0; L <= s; L++) v[L] = bt(.5 * To * L / s);

    function b(L, z) {
        return x4(L, z, d) + m.value(L, z)
    }

    function g(L, z, T = [0, 0]) {
        return b4(L, z, d, T)
    }
    let x = -1;

    function k(L, z) {
        if (x === L.orbitTime && d.k === L.lift && d.impact === L.impact) return;
        x = L.orbitTime, al(L, d), m.update(d.t, z, d.level), f.set(d.cx, d.line, d.cz), h.set(d.rx, d.ry, d.rz);
        const T = d.k > 0;
        r.g.setDrawRange(0, T ? r.g.index.count : 0);
        const P = d.join === 0;
        if (!P)
            for (let M = s + 1; M <= 2 * s; M++) {
                const j = .5 * To * (M - s) / s,
                    A = Rn(j);
                v[M] = M === s * 2 ? 0 : A * (1 - d.join + d.join * A)
            }
        for (let M = c; M < o.length; M += 3) o[M + 1] = b(o[M], o[M + 2]);
        for (let M = 0; M < t; M++) {
            const j = c + 3 * M,
                A = (o[j + 2] - d.cz) / d.rz,
                F = (o[j] - d.cx - d.lean * A) / d.rx,
                V = ea(F * F + A * A),
                _ = F / V,
                E = A / V,
                ee = .67 * _ - .7424 * E,
                U = v4(d, ee),
                ge = Vi(d, U * E) + U * _ * Bi(d, U * E),
                Je = d.cz + d.rz * U * E;
            for (let de = 0; de < n; de++) {
                const et = 3 * (de * t + M),
                    ut = u[de],
                    Ge = ge + ut * (o[j] - ge),
                    Oe = Je + ut * (o[j + 2] - Je),
                    Ye = b(Ge, Oe);
                o[et] = Ge, o[et + 1] = Ye, o[et + 2] = Oe, a.foam[et / 3] = d.impact > 0 ? r1((Ye - d.level - .15) * .237) : 0
            }
            if (T) {
                for (let de = 0; de <= (P ? s : s * 2); de++) {
                    const et = de <= s ? v[de] : U + (1 - U) * v[de],
                        ut = 3 * (de * t + M),
                        Ge = et * E,
                        Oe = et * _,
                        Ye = Vi(d, Ge) + Oe * Bi(d, Ge),
                        D0 = d.cz + d.rz * Ge,
                        Pn = d.join > 0 ? d.join * (Y1(Ye, D0, d) + m.value(Ye, D0) * (1 - d.k)) : 0;
                    if (r.p[ut] = Ye, r.p[ut + 1] = I2(d, Oe, Ge, et, Pn, de <= s, P ? p : null), r.p[ut + 2] = D0, P && de < s) {
                        const Ot = 3 * ((s * 2 - de) * t + M);
                        r.p[Ot] = Ye, r.p[Ot + 1] = p[0], r.p[Ot + 2] = D0
                    }
                }
                d.neck > 0 && (r.p[l + M * 3 + 1] = o[3 * M + 1])
            }
        }
        if (yl(a), T) {
            Qh(r, d), yl(r), ba(r.n, 0, t);
            for (const M of r.dropsList)
                if (ba(r.n, M.offset, M.sides), ba(r.n, M.offset + (M.count - 1) * M.sides, M.sides), M.pair) {
                    const j = M.offset + M.rows * M.sides,
                        A = j + M.sides;
                    if (M.joined)
                        for (let F = 0; F < 3 * M.sides; F++) r.n[3 * j + F] = r.n[3 * A + F] = r.n[3 * j + F] + r.n[3 * A + F];
                    else ba(r.n, j, M.sides), ba(r.n, A, M.sides)
                } if (d.neck > 0)
                for (let M = 0; M < 3 * t; M++) r.n[l + M] = i[M] = r.n[l + M] + i[M];
            else ba(r.n, l / 3, t);
            wl(r)
        }
        d.neck === 0 && ba(i, 0, t), wl(a)
    }

    function S() {
        a.g.dispose(), r.g.dispose()
    }
    return {
        surface: a.g,
        mass: r.g,
        profile: d,
        mainCount: r.mainCount,
        center: f,
        radii: h,
        height: b,
        column: g,
        update: k,
        dispose: S
    }
}
const O1 = `precision highp float;
invariant gl_Position;
uniform mat4 projectionMatrix,viewMatrix;
in vec3 position,normal;
in float foam;
out vec3 wetPoint,wetNormal;
out float wetFoam;
#ifdef VOLUME
in float droplet;
out float dropRadius;
#endif
void main(){
  wetPoint=position;
  wetNormal=normal;
  wetFoam=foam;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
#ifdef VOLUME
  dropRadius=droplet;
  #ifdef EXIT
    if(droplet>0.)gl_Position=vec4(2.,2.,2.,1.);
  #endif
#endif
}
`,
    ed = `precision highp float;
precision highp int;
precision highp sampler2D;
uniform vec3 cameraPosition,sunDir,sunPower;
uniform float clockTime,orbitTime,lift,impact,fall,night,poolLevel;
in vec3 wetPoint,wetNormal;
in float wetFoam;
out vec4 result;

#include <earth>
#include <ripples>
#ifndef SECONDARY
uniform float bounce;
uniform sampler2D orbitOpaque,orbitDepth;
uniform mat4 wetVP,wetInv;
#include <gi>
#include <caustics>
#endif

const vec3 wetIndex=vec3(1.331,1.333,1.337);
const vec3 wetCritical=sqrt(1.-1./(wetIndex*wetIndex));
const float waterIOR=wetIndex.g;
const vec3 waterUp=vec3(0.,1.,0.);

// Both polarizations. In particular the silver boundary of Snell's
// window must close completely when seen from within the water.
float wetFresnel(float c,float eta){
  c=clamp(c,0.,1.);
  float q=1.-eta*eta*(1.-c*c);
  if(q<=0.)return 1.;
  float t=sqrt(q);
  vec2 a=vec2(eta*c-t,c-eta*t)/max(vec2(.00001),vec2(eta*c+t,c+eta*t));
  return .5*dot(a,a);
}

// Red reaches the boundary with a slightly larger cone of escape
// than blue. Resolve both polarizations near the critical angle. The
// geometric ray and depth test always follow the green wavelength.
vec3 wetSilver(float c,float reflection){
#if !defined(SMALL) && !defined(SECONDARY)
  if(c>wetCritical.g&&c<.78){
    float red=wetFresnel(c,wetIndex.r),blue=wetFresnel(c,wetIndex.b);
    // The geometric continuation vanishes before the last red ray.
    // Converge smoothly onto the reflected branch as that happens.
    float transmitted=smoothstep(wetCritical.g,wetCritical.b,c);
    return mix(vec3(reflection),vec3(red,reflection,blue),.68*transmitted);
  }
#endif
  return vec3(reflection);
}

// Radiance transported from the far side of a segment, with an
// independent extinction length for each channel. The camera's own
// submerged segment is integrated later by the immersion pass.
vec3 wetPath(vec3 color,float metres){
  vec3 tint=mix(vec3(.009,.097,.128),vec3(.001,.037,.048),night);
  vec3 tr=exp(-vec3(.302,.069,.049)*max(metres,0.));
  return mix(tint,color,tr);
}

vec2 wetUV(vec4 h){return .5+.5*h.xy/max(.00001,h.w);}
float wetFrame(vec2 uv){
  vec2 edge=min(uv,1.-uv);
  return smoothstep(.001,.029,min(edge.x,edge.y));
}
#ifndef SECONDARY
float axialDepth(vec2 uv){
  float z=textureLod(orbitDepth,uv,0.).x;
  return 1./max(.00001,(wetInv*vec4(2.*vec3(uv,z)-1.,1.)).w);
}

// A curved interface can compress a whole sunlit railing into a few
// pixels. Integrate along the long axis of that footprint, bounded
// at folds and disocclusions. The source is the unmipped HDR buffer.
vec3 wetScreen(vec2 uv){
  vec3 c=textureLod(orbitOpaque,uv,0.).rgb;
#if defined(VOLUME) && !defined(SMALL)
  vec2 dims=vec2(textureSize(orbitOpaque,0));
  vec2 x=dFdx(uv)*dims,y=dFdy(uv)*dims;
  vec2 axis=dot(x,x)>dot(y,y)?x:y;
  float extent=length(axis);
  if(extent>1.1){
    vec2 stepUV=(.32*min(1.,10./extent))*axis/dims;
    vec3 pair=textureLod(orbitOpaque,uv+stepUV,0.).rgb+
              textureLod(orbitOpaque,uv-stepUV,0.).rgb;
    c=mix(c,.5*pair,.64*smoothstep(1.1,3.,extent));
  }
#endif
  return c;
}

#ifdef VOLUME
// The real cord is in front of the back interface when swimming
// inside the lens. Its opaque depth rejects the wall behind it. Cross
// the narrow occluder at its measured diameter to avoid a second,
// displaced silhouette on the wall.
vec4 wetOccluded(vec2 uv,float distance,float wall){
  vec2 sx=vec2(length(vec3(wetVP[0].x,wetVP[1].x,wetVP[2].x)),0.);
  vec2 sy=vec2(0.,length(vec3(wetVP[0].y,wetVP[1].y,wetVP[2].y)));
  float scale=.06/max(.034,distance);
  vec3 color=vec3(0.);
  float weight=.0;
  for(int i=0;i<4;i++){
    vec2 st=uv+scale*(i==0?sx:i==1?-sx:i==2?sy:-sy);
    float z=axialDepth(st)/wall;
    float w=wetFrame(st)*smoothstep(.71,.91,z)*(1.-smoothstep(1.04,1.28,z));
    color+=textureLod(orbitOpaque,st,0.).rgb*w;
    weight+=w;
  }
  return vec4(color/max(.001,weight),min(1.,weight));
}
#endif
#endif

// In metres along a bent ray. The floor behind the near coping is
// normally hidden in the dry camera. Use the actual three-dimensional
// intersection rather than dragging the coping across the pool.
float wetLimit(vec3 p,vec3 r){
  vec3 edge=mix(vec3(-5.,-2.80,-25.),vec3(5.,1.e4,0.),step(vec3(0.),r));
  vec3 t=abs(edge-p)/max(abs(r),vec3(.00001));
  return max(.001,min(t.x,min(t.y,t.z)));
}

// Same ceramic layout, indigo targets, projector positions, light field
// and moving caustic irradiance as the submerged parts of pool.js.
vec3 wetCeramic(vec3 p){
  bool bed=p.y< -2.799;
  bool end=!bed&&(p.z< -24.998||p.z>-.002);
  vec3 n=bed?waterUp:end?vec3(0.,0.,p.z< -12.?1.:-1.):vec3(-sign(p.x),0.,0.);
  vec2 q=bed?p.xz:end?p.xy:p.zy;
  if(bed||end)q.x+=.05;
#ifdef SMALL
  vec2 seam=abs(fract(q*10.)-.5);
  float grout=smoothstep(.465,.5,max(seam.x,seam.y));
#else
  // The off-camera continuation is visible across the near coping
  // and inside the lens. Integrate the 2.2 mm joint over the same
  // footprint as the glazed tiles of the real tank.
  vec2 pitch=max(fwidth(q),vec2(.0002));
  vec2 low=10.*q+.011-5.*pitch,high=low+10.*pitch;
  vec2 seam=.022*(floor(high)-floor(low))+min(fract(high),.022)-min(fract(low),.022);
  vec2 tile=1.-clamp(seam/(10.*pitch),0.,1.);
  float grout=1.-tile.x*tile.y;
#endif
  float lane=abs(fract(p.x*.4)-.5)*2.5;
  float dz=min(-p.z,25.+p.z);
  float stroke=max(lane-.1,bed?1.4-dz:p.y+.3);
  float crossbar=max(lane-.5,abs(bed?dz-1.5:p.y+.6)-.1);
  float stripe=bed||end?min(stroke,crossbar):abs(abs(p.y+1.4)-1.05)-.05;
  float penumbra=clamp(.49*fwidth(stripe),.001,.12);
  vec3 glaze=bed?vec3(.59,.79,.74):vec3(.42,.68,.64);
  vec3 base=mix(vec3(.006,.024,.078),glaze,smoothstep(-penumbra,penumbra,stripe));
  base=mix(base,vec3(.088,.107,.102),grout);
  float d=length(vec2(abs(p.x)-2.5,p.z+clamp(round(-p.z*.2),1.,4.)*5.));
  if(!bed&&p.x< -4.998){
    float row=clamp(round((-p.z-5.)/7.5),.0,2.);
    d=length(vec2(p.y+1.35,p.z+5.+7.5*row));
  }
  vec3 lamp=vec3(.13,1.,.95)*(.19+.81*night);
#ifdef SECONDARY
  vec3 light=mix(vec3(.14,.31,.35),vec3(.002,.021,.028),night);
#else
  vec3 light=orbitGI(p,n)*bounce+orbitCaustics(p,n);
#endif
  light+=lamp*.27/(1.+2.1*d*d);
  float disc=1.-smoothstep(.106,.14,d);
#if !defined(SMALL) && !defined(SECONDARY)
  if(d<.27){
    // The three concentric pressings and the steel bezel continue
    // around the three projectors on the west wall.
    float aa=clamp(.41*length(pitch),.0017,.104);
    vec3 rings=abs(d-vec3(.065,.103,.126));
    float nearest=min(rings.x,min(rings.y,rings.z));
    float rib=(.0017/aa)*(1.-smoothstep(.0,aa,nearest));
    disc=(1.-smoothstep(.13-aa,.13+aa,d))*(1.-.74*rib);
    float bezel=(1.-smoothstep(.16-aa,.16+aa,d))*(1.-disc);
    base=mix(base,vec3(.186,.277,.266),bezel);
  }
#endif
  return base*light+lamp*(8.*disc+.105/(.08+8.*d*d));
}

vec3 wetBed(vec3 p,vec3 ray){
  float path=wetLimit(p,ray);
  vec3 hit=p+ray*path;
#ifndef SECONDARY
  vec4 clip=wetVP*vec4(hit,1.);
  vec2 uv=wetUV(clip);
  float available=wetFrame(uv)*step(.01,clip.w);
  vec3 color=vec3(0.);
  if(available>0.){
    float delta=axialDepth(uv)-clip.w;
    // At the observation window the first object is in the dry room.
    bool gallery=hit.x>4.998&&abs(hit.z+9.5)<3.&&abs(hit.y+1.375)<.915;
    float gap=gallery?max(0.,-delta):abs(delta);
    // Keep a submerged fitting if present. A deck post or the deck
    // itself may be aligned with the same texel from the dry camera.
    if(delta<-.035){
      vec3 first=hit+(hit-cameraPosition)*(delta/max(.01,clip.w));
      if(first.y<poolLevel-.013&&abs(first.x)<5.03&&abs(first.z+12.5)<12.53){
        path=min(path,length(first-p));
        gap=0.;
      }
    }
    available*=1.-smoothstep(.042,.22,gap);
    color=textureLod(orbitOpaque,uv,0.).rgb;
  }
  if(available<.999)color=mix(wetCeramic(hit),color,available);
  return wetPath(color,path);
#else
  return wetPath(wetCeramic(hit),path);
#endif
}

// The six bays are clipped by the quarter circles of the fluted vault.
// Keep the mullions and handrail in the reflected and inverted planet
// even when the ray points outside both camera images.
float wetPane(vec2 yz,float jamb){
  vec2 corner=max(yz-vec2(orbitSpring,jamb),vec2(0.));
  float edge=min(yz.x-.426,4.675-length(corner));
  return smoothstep(-.016,.018,edge);
}
float brassDistance(float z){
  return abs(fract((z+28.5)*(6./33.5)+.5)-.5)*(33.5/6.);
}
float wetSunlit(vec3 p){
  float tx=(-7.5-p.x)/sunDir.x,tz=(-28.5-p.z)/sunDir.z;
  vec3 q=p+min(tx,tz)*sunDir;
  float opening=tx<tz?wetPane(q.yz,.1):wetPane(q.yx,-1.73);
  float bar=tx<tz?brassDistance(q.z):min(abs(q.x+2.2),q.x+7.36);
  return opening*smoothstep(.071,.176,bar);
}

// Specular microfacets. Integrate the solar disc against the variance
// of a pixel's slopes rather than showing sub-pixel white noise.
vec3 wetSun(vec3 p,vec3 n,vec3 v,float variance){
  float nl=dot(n,sunDir);
  if(nl<=0.||night>.999)return vec3(0.);
  vec3 halfRay=normalize(v+sunDir);
  float nv=max(.018,dot(n,v)),nh=clamp(dot(n,halfRay),0.,1.);
  float g=.000024+clamp(variance*.34,.0,.006);
  float d=1.-nh*nh*(1.-g);
  float vis=nl*sqrt(nv*nv+g)+nv*sqrt(nl*nl+g);
  float power=nl*g*.5/max(1.e-9,d*d*vis);
#ifdef VOLUME
  // The fine capillary tips riding the stretched skin catch a little
  // sunlight either side of the unresolved geometric solar image.
  float crest=g+.00125;
  float rim=1.-nh*nh*(1.-crest);
  float spread=nl*sqrt(nv*nv+crest)+nv*sqrt(nl*nl+crest);
  power=mix(power,nl*crest*.5/max(1.e-9,rim*rim*spread),.016);
#endif
  power*=wetFresnel(dot(v,halfRay),1./waterIOR);
  return sunPower*(wetSunlit(p)*min(27.,power));
}

// The image in the curved water can cover several centimetres on the
// bed per pixel. Filter the diffuser at its real radius before focusing
// its light onto the moving skin. This works outside the camera as well.
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
vec3 wetProjector(vec3 hit,vec3 down){
  vec2 bed=hit.xz+down.xz*((2.785+poolLevel)/max(.01,-down.y));
  vec2 delta=bed-orbitLamp(bed);
  float d2=dot(delta,delta);
  float spread=.33*(dot(dFdx(bed),dFdx(bed))+dot(dFdy(bed),dFdy(bed)));
  float width=.012+spread;
  float spot=exp(-d2/width)*(.012/width);
  float scatter=.006/(.077+d2+spread);
  return vec3(.16,1.1,1.32)*(night*(5.6*spot+scatter));
}
#endif

// Look up opaque room detail if the ray survives reprojection. A second
// continuation against the room's envelope covers rays behind the eye
// including the folded highlights around the edge of the lens.
vec3 wetRoom(vec3 p,vec3 r,bool sharp,vec3 prism){
  vec3 wall=mix(vec3(-7.5,0.,-28.5),vec3(12.5,10.85,5.),step(vec3(0.),r));
  vec3 reach=abs(wall-p)/max(vec3(.00001),abs(r));
  if(r.x>.0&&p.y+reach.x*r.y<3.45)reach.x=max(.0,9.1-p.x)/max(.00001,r.x);
  if(r.y<0.)reach.y=max(0.,p.y-poolLevel)/max(.00001,-r.y);
  // Keep the same half-ellipse as the caustic map in reflections
  // of the ceramic vault beyond the camera frustum.
  if(r.y>.001&&p.y+min(reach.x,reach.z)*r.y>orbitEave){
    vec2 q=(p.xy-vec2(2.5,orbitEave))/orbitVaultRadii;
    vec2 d=r.xy/orbitVaultRadii;
    float a=max(dot(d,d),.000001),b=dot(q,d);
    reach.y=(sqrt(max(.0,b*b+a*(1.-dot(q,q))))-b)/a;
  }
  float path=min(reach.x,min(reach.y,reach.z));
  vec3 hit=p+r*path;
  if(path==reach.y&&r.y<0.&&abs(hit.x)<5.&&abs(hit.z+12.5)<12.5){
    vec3 down=refract(r,waterUp,1./waterIOR);
    vec3 under=wetBed(hit,down);
    float skin=wetFresnel(-r.y,1./waterIOR);
    vec3 up=reflect(r,waterUp);
    vec3 world=orbitalEnv(up);
    vec3 shade=mix(vec3(.76,.68,.64),vec3(.54,.27,.39),night);
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
    if(night>.01)under+=wetProjector(hit,down);
#endif
    return mix(under*shade,world*.89,skin);
  }
  float bar=brassDistance(hit.z);
  bool farGlass=hit.z< -28.495;
  if(hit.x< -7.495||farGlass){
    float opening=farGlass?wetPane(hit.yx,-1.73):wetPane(hit.yz,.1);
    if(opening>.002){
      if(farGlass)bar=min(abs(hit.x+2.20),hit.x+7.36);
      // A whole handrail can fall between two rays in the inverted
      // view. Broaden the coverage there while preserving its energy.
#if defined(VOLUME) && !defined(SMALL) && !defined(SECONDARY)
      float web=clamp(.46*fwidth(bar),.021,.34);
      float cap=clamp(.46*fwidth(hit.y),.012,.25);
#else
      const float web=.021,cap=.012;
#endif
      float mullion=1.-min(1.,.123/web)*(1.-smoothstep(.123-web,.123+web,bar));
      float rail=1.-min(1.,.034/cap)*(1.-smoothstep(.034-cap,.034+cap,abs(hit.y-.986)));
      float gilding=(.021/web)*(1.-smoothstep(.0,web,abs(bar-.096)));
      vec3 bronze=mix(vec3(.044,.021,.009),vec3(.001,.002,.003),night);
      bronze+=vec3(1.,.64,.29)*gilding*(1.44-1.27*night);
      vec3 sky;
#ifdef SMALL
      sky=orbitalEnv(r);
#else
      if(sharp)sky=orbitalSky(r);
      else sky=orbitalEnv(r);
#endif
#ifdef VOLUME
      if(sharp&&gl_FrontFacing){
        // The two bends compress the limb and the bright cloud tops
        // into a narrow band. Retain its contrast across the exit.
        vec3 axis=earthAxis();
        float h=dot(r,axis)-limbCos;
#if !defined(SMALL) && !defined(SECONDARY)
        // Differential Snell ray. Resolve only the high frequency
        // atmospheric band in three colours, keeping the full cloud
        // and city sample shared by all three.
        float aa=min(.02,fwidth(h));
        float dw=clamp(dot(prism,axis),-.0035,.0035);
        if(abs(h)<.032&&abs(dw)>.00003){
          vec3 shifted=vec3(earthAir(h-.5*dw,aa).r,0.,earthAir(h+dw,aa).b);
          vec3 central=earthAir(h,aa)*vec3(1.,0.,1.);
          sky=max(vec3(.0),sky+.61*(shifted-central));
        }
#endif
        sky*=1.+(.56-.29*night)*(1.-smoothstep(.01,.21,abs(h)));
      }
#endif
      return mix(bronze,sky*.944,opening*mullion*rail);
    }
  }
  vec3 image=vec3(.0);
  float coverage=.0;
#ifndef SECONDARY
  vec4 clip=wetVP*vec4(hit,1.);
  vec2 uv=wetUV(clip);
  if(clip.w>.05&&wetFrame(uv)>.0){
    float z=axialDepth(uv)/clip.w;
    coverage=wetFrame(uv)*smoothstep(.72,.95,z)*(1.-smoothstep(1.04,1.28,z));
    if(coverage>.0)image=wetScreen(uv);
#ifdef VOLUME
    if((sharp||!gl_FrontFacing)&&z<.72){
      vec3 first=mix(cameraPosition,hit,z);
      if(abs(first.x)<2.36&&first.y>poolLevel-.12&&abs(first.z+18.)<7.1){
        vec4 other=wetOccluded(uv,clip.w*z,clip.w);
        image=other.rgb;
        coverage=wetFrame(uv)*other.a;
      }
    }
#endif
    if(coverage>.999)return image;
  }
#endif
  bool east=hit.x>9.09;
  bool ceiling=hit.y>orbitEave-.02;
  vec3 fill=mix(vec3(.162,.097,.051),vec3(.002,.010,.015),night);
  if(east&&!ceiling){
    // Walnut booths and repeated amber sconces along the gallery.
    float dz=abs(fract((hit.z-1.31)/3.75+.5)-.5)*3.75;
    vec2 q=max(vec2(0.),vec2(dz-.059,abs(hit.y-2.075)-.183));
    vec3 candle=vec3(1.,.47,.12);
    fill=.19*fill+candle*(.021/(.011+dot(q,q))+7.*exp(-1375.*dot(q,q)));
    return mix(fill,image,coverage);
  }
  float rib=smoothstep(.043,.12,bar);
#ifndef SECONDARY
  if(ceiling){
    vec3 n=normalize(vec3((2.5-hit.x)*.043,-1.,.0));
    fill+=.29*orbitCaustics(hit,n);
  }
#endif
  vec3 tint=fill*(.5+.5*rib)*(.89+.11*cos(hit.z*27.));
  return mix(tint,image,coverage);
}

vec3 wetRoom(vec3 p,vec3 r,bool sharp){
  return wetRoom(p,r,sharp,vec3(.0));
}
`,
    zl = `uniform sampler2D orbitMirror,orbitMirrorDepth;
uniform bool orbitReflect;
uniform mat4 orbitMirrorVP,reflectedInv;

// Reproject at the reflected hit's own depth. A ladder stays pinned
// where it enters the water while the window behind it travels metres.
float reflectedPath(vec2 uv,vec3 p){
  float z=textureLod(orbitMirrorDepth,uv,0.).x;
  vec4 q=reflectedInv*vec4(uv*2.-1.,2.*z-1.,1.);
  return z<.999999?clamp(length(q.xyz/max(.00001,q.w)-p),.012,38.):38.;
}

vec3 wetMirror(vec3 p,vec3 ray,bool below){
  if(!orbitReflect)return below?wetBed(p,ray):wetRoom(p,ray,false);
  vec2 base=wetUV(orbitMirrorVP*vec4(p.x,poolLevel,p.z,1.));
  float path=reflectedPath(base,p);
  vec4 h=orbitMirrorVP*vec4(p,1.);
  vec4 stepRay=orbitMirrorVP*vec4(ray,0.);
  vec2 uv=wetUV(h+stepRay*path);
  float next=reflectedPath(uv,p);
  if(wetFrame(uv)>.01){
    path=mix(path,next,.74);
    uv=wetUV(h+stepRay*path);
  }
  vec2 delta=uv-base;
  vec2 room=mix(base,1.-base,step(vec2(0.),delta));
  // Compress only the outer few percent of the footprint.
  vec2 span=abs(delta)/max(vec2(.001),room);
  vec2 more=max(vec2(0.),span-.84);
  uv=base+sign(delta)*room*(min(span,.84)+more/(1.+more/.16));
  vec2 dims=vec2(textureSize(orbitMirror,0));
  vec2 dx=dFdx(uv)*dims,dy=dFdy(uv)*dims;
  float lod=clamp(.5*log2(max(.01,max(dot(dx,dx),dot(dy,dy))))-.7,0.,1.83);
  vec3 color=textureLod(orbitMirror,uv,lod).rgb;
  return below?wetPath(color,min(path,wetLimit(p,ray))):color;
}
`,
    td = `uniform sampler2D orbitLine;

// Rolled shoulders at the crown of a float pull up a narrow ring of
// water. The curvature follows the horizontal and vertical displacement
// of each knot as a stroke pushes the cord to one side.
float floatContact(vec3 p,inout vec3 n){
  if(abs(p.x)>1.46||(p.z< -15.&&lift>.7))return 1.;
  // Knots distributed by arc length slide along Z by as much as a
  // metre when a swimmer pushes the released end near the surface.
  const float pitch=24.912/176.;
  int i=clamp(int(round((-p.z-.044)/pitch)),1,175);
  vec4 knot=texelFetch(orbitLine,ivec2(i,0),0);
  for(int stepIndex=0;stepIndex<2;stepIndex++){
    int next=clamp(i+int(round((knot.z-p.z)/pitch)),1,175);
    if(i==next)break;
    i=next;
    knot=texelFetch(orbitLine,ivec2(i,0),0);
  }
  vec3 d=p-knot.xyz;
  if(abs(d.x)>.24||abs(d.y)>.104)return 1.;
  float r=abs(knot.w);
  float z=max(.0,abs(d.z)-.039);
  float gap=length(vec3(d.xy,z))-r;
  float contact=1.-smoothstep(.049,.104,abs(d.y));
  float meniscus=exp(-max(.0,gap)*74.)*contact;
  vec3 radial=vec3(d.x,0.,sign(d.z)*z);
  n=normalize(n+.27*meniscus*radial/max(.018,length(radial)));
  return 1.-.51*exp(-max(.0,gap)*24.)*contact;
}

// At the silver edge of Snell's window the low orbital horizon spills
// through. Fold only this band of the view back toward the glass,
// keeping the real window positions, ribs, moving sun and cloud field.
vec3 wetHorizon(vec3 p,vec3 n,vec3 v,vec3 silver){
  float cosine=mix(-v.y,dot(n,v),.76);
  float edge=smoothstep(.33,.49,cosine)*(1.-smoothstep(.69,.823,cosine));
  // A breaking sheet over the swimmer can face sideways. Keep the
  // horizon on the upper interface as the crest overturns.
  edge*=smoothstep(.04,.32,-v.y)*(1.-smoothstep(.14,.74,abs(p.y-poolLevel)));
  if(edge<.001)return silver;
  vec2 bearing=normalize(-v.xz+.73*n.xz-vec2(.264,0.));
  vec2 reach=(p.xz+vec2(7.5,28.5))/max(vec2(.001),-bearing);
  vec3 r=vec3(bearing.x,.19+.55*(cosine-.51),bearing.y);
  bool end=reach.y<reach.x;
  vec3 hit=p+r*min(reach.x,reach.y);
  float opening=end?wetPane(hit.yx,-1.73):wetPane(hit.yz,.1);
  float bar=end?min(abs(hit.x+2.2),hit.x+7.36):brassDistance(hit.z);
  float spread=clamp(.44*fwidth(bar),.012,.125);
  float clear=smoothstep(.164-spread,.164+spread,bar);
  float trim=exp(-abs(bar-.124)/spread)*(.019/spread);
  float edgeLight=clamp(.72+6.2*dot(n.xz,sunDir.xz),.41,1.);
  vec3 mullion=mix(vec3(.021,.009,.005),vec3(.002,.005,.009),night)
    +vec3(2.96,1.13,.37)*trim*edgeLight*(1.-.94*night);
  // The rib samples a single fold. The much more distant horizon is
  // resolved over a wider footprint. Preserve the broad displacement
  // of the mesh while averaging the last few capillary bands.
  vec3 fold=mix(-normalize(wetNormal),n,.26);
  float height=mix(-v.y,dot(fold,v),.55);
  vec2 distant=normalize(-v.xz+.57*fold.xz-vec2(.325,0.));
  r=normalize(vec3(distant.x,.89*(height-.776),distant.y));
#ifdef SMALL
  vec3 sky=orbitalEnv(r);
  vec3 glass=vec3(1.08,1.17,1.68);
#else
  vec3 sky=orbitalSky(r);
  float sea=smoothstep(.011,.087,dot(r,earthAxis())-limbCos)*(1.-night);
  vec3 glass=mix(vec3(1.32,1.18,1.58),vec3(.73,1.15,1.85),sea);
#endif
  vec3 window=mix(mullion,sky*glass,clear);
  return mix(silver,window,.967*edge*opening);
}

void main(){
  vec3 p=wetPoint,v=normalize(cameraPosition-p);
  float width=max(length(dFdx(p)),length(dFdy(p)));
  bool below=!gl_FrontFacing;
  vec3 n=poolDetail(p,normalize(wetNormal),clockTime,width);
  float surge=smoothstep(-.32,-.02,impact)*(1.-smoothstep(1.65,3.,impact));
  float crest=surge*smoothstep(.055,.53,abs(p.y-poolLevel));
  if(crest>.001)n=wetCrest(p,n,crest,width);
  float contact=floatContact(p,n);
  if(below)n=-n;
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
  float eta=below?waterIOR:1./waterIOR;
  float f=wetFresnel(dot(v,n),eta);
  vec3 r=reflect(-v,n);
  vec3 color=wetMirror(p,r,below);
  // Tall breaking sheets can see the lamps and the pool at once,
  // well outside the coverage of the horizontal reflection camera.
  if(!below&&crest>.001)color=mix(color,wetRoom(p,r,false),crest);
  if(f<.99999){
    vec3 ray=refract(-v,n,eta);
    vec3 through=below?wetRoom(p,ray,true):wetBed(p,ray);
    // The near side of a partly submerged float occludes the pool
    // within centimetres of entry. Keep it joined at the waterline.
    if(abs(p.x)<1.4||abs(p.x)>4.47){
      vec4 clip=wetVP*vec4(p,1.);
      vec2 uv=wetUV(clip);
      float gap=axialDepth(uv)-clip.w;
      float close=1.-smoothstep(.028,.128,gap);
      if(close>0.)through=mix(through,textureLod(orbitOpaque,uv,0.).rgb,close);
    }
    // In a grazing view the short ripples expose a greater projected
    // area of the window than the smooth tangent plane would.
    if(!below){
      float grazing=1.-clamp(dot(v,n),0.,1.);
      f+=.19*grazing*grazing*(1.-f);
      float across=crest*smoothstep(-.39,.06,ray.y);
      if(across>.001)through=mix(through,wetPath(wetRoom(p+.36*ray,ray,false),.48),across);
      through*=mix(vec3(.93,.78,.70),vec3(.62,.46,.54),night);
    }
    color=mix(through*contact,color,below?wetSilver(dot(v,n),f):vec3(f));
  }
  if(below)color=wetHorizon(p,n,v,color);
  else color+=wetSun(p,n,v,variance);
  vec4 foam=breakerFroth(p,wetFoam);
  color=mix(color,foam.rgb,foam.a);
  result=vec4(clamp(color,vec3(0.),vec3(2048.)),.24);
}
`,
    mi = `uniform vec3 wetRadii;
uniform vec4 wetWarp;
in float dropRadius;
#ifndef SECONDARY
uniform sampler2D wetExit,orbitLine;
uniform vec4 wetThroat;
uniform float wetTilt;

// The far side of a folded lip can be hidden from the camera, or a
// reflected ray can turn right around inside the drop. The caustic
// pass has a second view of both faces. Ease it out at grazing angles
// and while the atlas turns towards the lamps during the eclipse.
float wetFoldVisibility(vec3 ray){
  float aligned=abs(dot(ray,night>.39?waterUp:sunDir));
  float steady=1.-smoothstep(.29,.39,night)+smoothstep(.39,.51,night);
  return smoothstep(.09,.15,lift)*steady*smoothstep(.025,.21,aligned);
}

vec4 wetFold(vec3 p,vec3 ray,float path,out float weight){
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec3 start=transpose(frame)*(p-orbitLensCenter),d=transpose(frame)*ray;
  float face=step(.0,d.z);
  float t=.105*path;
  vec4 surface=vec4(0.);
  weight=.0;
  for(int i=0;i<4;i++){
    vec3 q=start+d*t;
    vec2 st=q.xy/orbitBeamSpan+.5;
    if(wetFrame(st)<.001)break;
    vec4 hit=textureLod(orbitInterfaces,vec2(.5*(st.x+face),st.y),0.);
    float coverage=length(hit.xyz);
    if(coverage<.19)break;
    vec3 n=hit.xyz/coverage;
    float side=dot(ray,n);
    float dt=(hit.w/coverage-q.z)*dot(n,frame[2])/max(.15,side);
    t=clamp(t+clamp(dt,-path*.56,path*.73),.002,10.6);
    float w=wetFrame(st)*smoothstep(.16,.73,coverage)*smoothstep(.01,.43,side);
    if(i>0&&w>.001){
      surface=vec4(n,t);
      weight=w*(1.-smoothstep(.047,.61,abs(dt)));
    }
  }
  return surface;
}
#endif

// A local continuation of a fold must match its entry tangent and
// the skew of the principal axes. Inverse shear takes the ray into the
// current ellipsoid, inverse transpose carries the gradient back.
vec4 wetTangent(vec3 n,vec3 ray){
  if(dropRadius>0.){
    float diameter=-2.*dot(ray,n);
    return vec4(normalize(n+diameter*ray),dropRadius*diameter);
  }
  vec3 radii=max(wetRadii,vec3(.025));
  float shear=wetWarp.x/radii.z;
  vec3 support=radii*n;
  support.z+=wetWarp.x*n.x;
  vec3 start=n/length(support);
  vec3 d=vec3(ray.x-shear*ray.z,ray.yz)/(radii*radii);
  d.z-=shear*d.x;
  float span=clamp(-2.*dot(start,ray)/max(.0001,dot(d,ray)),.001,10.6);
  return vec4(normalize(start+d*span),span);
}

// Trace from the front face through the moving body. Reproject the
// refracted ray into its far-side normal/depth map, then intersect its
// tangent plane. The refinement follows the actual folds on the far side
// even as the body comes off the pool.
vec4 wetChord(vec3 p,vec3 n,vec3 ray){
  vec4 estimate=wetTangent(n,ray);
  vec3 exitN=estimate.xyz;
  float path=estimate.w;
#ifndef SECONDARY
  if(dropRadius<=0.){
    vec4 start=wetVP*vec4(p,1.),delta=wetVP*vec4(ray,0.);
    float t=path*.26;
    vec4 remote=estimate;
    float confidence=0.;
    #ifdef SMALL
      const int steps=3;
    #else
      const int steps=4;
    #endif
    for(int i=0;i<steps;i++){
      vec4 clip=start+delta*t;
      vec2 uv=wetUV(clip);
      vec4 sampleBack=textureLod(wetExit,uv,0.);
      float coverage=length(sampleBack.xyz);
      if(coverage<.19||clip.w<.003)break;
      vec3 normal=sampleBack.xyz/coverage;
      float side=dot(ray,normal);
      // Back pixels are premultiplied by their geometric coverage.
      // Unproject along the ray to *this* texel, not the entry texel.
      float shift=sampleBack.w/(coverage*clip.w)-1.;
      vec3 residual=(p+ray*t-cameraPosition)*shift;
      float dt=dot(normal,residual)/max(.15,side);
      t=clamp(t+clamp(dt,-path*.56,path*.73),.002,10.6);
      float w=wetFrame(uv)*smoothstep(.16,.73,coverage)*smoothstep(.01,.43,side);
      if(i>0&&w>.001){
        // Keep distance and tangent from the same iteration when a
        // subsequent sample disappears past the edge of the image.
        remote=vec4(normal,t);
        confidence=w*(1.-smoothstep(.15,1.86,abs(dt)));
      }
    }
#ifndef SMALL
    float visible=wetFoldVisibility(ray);
    if(confidence<.9&&visible>.001){
      float weight;
      vec4 fold=wetFold(p,ray,path,weight);
      float fade=visible*(1.-smoothstep(.58,.9,confidence));
      float extra=max(.0,weight-confidence)*fade;
      confidence+=extra;
      remote=mix(remote,fold,extra/max(.0001,confidence));
    }
#endif
    path=mix(path,remote.w,confidence);
    exitN=normalize(mix(exitN,remote.xyz,confidence));
  }
#endif
  return vec4(exitN,path);
}

#ifndef SECONDARY
// A narrow rope is missed by coarse screen-space ray steps. Project
// broad chords of the live centreline into the plane normal to the ray,
// then test the nearest individual float, including its rolled shoulder.
vec4 wetKnot(int index){
  return texelFetch(orbitLine,ivec2(index,0),0);
}
vec4 wetStrand(vec3 p,vec3 r,float path,float width){
  vec3 end=p+r*path;
  if(min(p.x,end.x)>2.81||max(p.x,end.x)< -1.45||min(p.z,end.z)> -10.)return vec4(0.);
  float best=.42*.42;
  int id=0,previous=72;
  vec3 a=wetKnot(72).xyz-p;
  // The released end curls back over less than half a metre. Tighten
  // the chord spacing there so the floating eye stays visibly joined
  // to the rope even when viewed end-on through a magnifying fold.
  for(int segment=0;segment<22;segment++){
    int i=previous+(previous<144?8:previous<156?4:2);
    vec3 b=wetKnot(i).xyz-p;
    vec3 d=b-a,ortho=d-r*dot(d,r);
    float u=clamp(-dot(a,ortho)/max(.00001,dot(ortho,ortho)),0.,1.);
    vec3 v=a+u*d;
    float along=dot(v,r);
    if(along<0.||along>path){
      vec3 endPoint=r*clamp(along,0.,path);
      u=clamp(dot(endPoint-a,d)/max(.00001,dot(d,d)),0.,1.);
      v=a+u*d;
    }
    v-=r*clamp(dot(v,r),0.,path);
    float error=dot(v,v);
    if(error<best){
      best=error;
      id=previous+int(round(float(i-previous)*u));
    }
    previous=i;
    a=b;
  }
  if(id==0)return vec4(0.);
  id=clamp(id,1,175);
  vec4 bead=wetKnot(id);
  vec3 axis=normalize(wetKnot(id+1).xyz-wetKnot(id-1).xyz);
  vec3 offset=bead.xyz-p;
  float t=clamp(dot(offset,r),0.,path);
  vec3 delta=t*r-offset;
  float radius=abs(bead.w),along=dot(delta,axis);
  vec3 radial=delta-along*axis;
  float gap=length(radial);
  float bevel=max(0.,abs(along)-.033);
  float axisCos=dot(axis,r);
  float run=clamp(along/max(.001,1.-axisCos*axisCos),-.081,.081);
  vec3 filament=delta-axis*run;
  filament-=r*clamp(dot(filament,r),t-path,t);
  float cord=length(filament)-.008;
  float dist=min(length(vec2(max(.0,gap-radius+.027),bevel))-.027,cord);
  float aa=clamp(.43*width,.001,.023);
  float cover=1.-smoothstep(-aa,aa,dist);
  if(cover<=0.)return vec4(0.);
  // Reconstruct the moulded shell at the near intersection. The central
  // part is almost cylindrical. Its raised seam and rolled ends pick up
  // separate highlights as each buoy turns on the tightening cord.
  bool wire=cord<dist+.001;
#ifdef SMALL
  vec3 shell=delta-r*sqrt(max(.000001,radius*radius-dot(delta,delta)));
#else
  // Start on a bounding sphere and close the last few millimetres to
  // the rounded cylinder. A spherical normal alone leaves a flat halo
  // across both shoulders. Only pixels on a float enter this loop.
  float nearSide=sqrt(max(.0,.079*.079-dot(delta,delta)));
  for(int j=0;j<4;j++){
    vec3 q=delta-r*nearSide;
    float depth=dot(axis,q);
    vec2 profile=vec2(length(q-depth*axis)-radius+.027,abs(depth)-.033);
    nearSide=max(.0,nearSide+.027-length(max(profile,vec2(0.))));
  }
  vec3 shell=delta-r*nearSide;
#endif
  float axial=dot(axis,shell);
  float roll=smoothstep(.027,.057,abs(axial));
  float seam=1.-smoothstep(.001,.003+aa,abs(abs(axial)-.0028));
#ifdef SMALL
  vec3 n=normalize(shell+axis*(axial*(1.27*roll-.79)+.00086*seam*axial/(aa+.002)));
#else
  vec3 side=shell-axis*axial;
  float coat=max(0.,1.-(radius-.027)/max(.001,length(side)));
  float cap=sign(axial)*max(.0,abs(axial)-.033);
  float crown=.043*axial+.00092*seam*axial/(aa+.002);
  vec3 n=normalize(side*coat+axis*(cap+crown)-.00013*r);
#endif
  if(wire)n=normalize(filament-.003*r);
  vec3 mirror=reflect(r,n);
  vec3 c=bead.w>0.?vec3(.588,.018,.009):vec3(.826,.681,.409);
  c*=.86+.18*fract(float(id)*.382);
  if(wire)c=vec3(.337,.202,.078);
  vec3 power=mix(vec3(.24,.224,.214),vec3(.025,.026,.034),night);
  power+=.173*sunPower*max(0.,dot(n,sunDir));
  vec3 spec=sunPower*.63*pow(max(0.,dot(mirror,sunDir)),153.);
#ifndef SMALL
  // Continue the west-wall light and wet-film reflection seen on the
  // exposed floats. Only the two deep fixtures reach this span.
  vec3 wall=vec3(-4.985,-1.35,-20.)-bead.xyz;
  vec3 west=normalize(wall);
  float wrap=clamp(.44+.56*dot(n,west),0.,1.);
  float western=max(dot(mirror,west),dot(mirror,normalize(wall+vec3(0.,0.,7.5))));
  vec3 incident=-refract(-sunDir,waterUp,1./waterIOR);
  power+=vec3(.016,.054,.058)*(night*wrap);
  spec+=sunPower*(.17*pow(max(0.,dot(mirror,incident)),218.));
  spec+=vec3(.067,.39,.44)*(night*pow(max(.0,western),146.));
#endif
  if(night>.001){
    // Never swap the source on the centreline. Both banks of lamps
    // light the raised span, with a broad enamel lobe under the pin.
#ifdef SMALL
    const int count=2;
#else
    const int count=4;
#endif
    for(int k=0;k<count;k++){
      float z=count==2?clamp(bead.z,-20.,-15.):k<2?-20.:-15.;
      vec3 d=vec3(k%2==0?-2.5:2.5,-2.785,z)-bead.xyz;
      vec3 incoming=normalize(d);
      float alignment=max(0.,dot(mirror,incoming));
      vec3 flux=vec3(.089,.263,.302)*(night*16./(12.+dot(d,d)));
      power+=flux*max(.0,dot(n,incoming));
      spec+=flux*(.17*pow(alignment,18.)+4.8*pow(alignment,197.));
    }
  }
  float facing=clamp(-dot(r,n),0.,1.);
  c*=power*(.37+.63*facing)*(1.-.31*roll);
  c+=spec*(wire?.06:1.-.45*roll);
  c+=vec3(.34,.75,.84)*pow(1.-facing,5.)*(.036+.011*night);
  return vec4(wetPath(c,.24*t),cover);
}

// Entrained gas is advected in the local frame of the moving volume.
// Resolve the bright rim of a pocket close up. At distance conserve
// its projected area as it and the smaller trailing beads disappear.
float wetPocket(vec3 radial,float radius,float pixel){
  float d=length(radial);
  float cover=1.-smoothstep(max(0.,radius-pixel),radius+pixel,d);
  float area=radius/max(radius,pixel);
  float rim=smoothstep(.24,.91,d/radius);
  return cover*area*area*(1.+area*(rim-.57));
}
float wetInclusions(vec3 p,vec3 ray,float travel,float width,float scale){
  vec3 body=p-orbitLensCenter+ray*travel;
  vec3 swirl=sin(body.yzx*1.31+vec3(.28,-.42,.17)*clockTime);
  vec3 drift=.145*swirl-vec3(0.,.033*clockTime,0.);
  vec3 q=(body+drift)*scale;
  vec3 h=fract(floor(q)*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  vec3 seed=fract((h.xxy+h.yzz)*h.zyx);
  vec3 d=.24+.52*seed-fract(q);
  float z=dot(d,ray);
  vec3 radial=d-z*ray;
  float pixel=clamp(.53*scale*width,.004,.35);
  float radius=.01+.027*seed.z*seed.z;
  float focus=1.-smoothstep(.082,.221,abs(z));
  float current=smoothstep(-.75,.71,swirl.x+.65*swirl.y);
  float light=wetPocket(radial,radius,pixel);
#ifndef SMALL
  if(dot(radial,radial)<.071&&focus>.001){
    vec3 flow=normalize(vec3(.12+.37*swirl.z,.46+.25*swirl.x,.41*swirl.y));
    vec3 trail=(flow-ray*dot(flow,ray))*(.056+.047*seed.x);
    light+=.79*wetPocket(radial-trail,.54*radius,pixel);
    light+=.59*wetPocket(radial-trail*(1.25+.53*seed.y),.38*radius,pixel);
  }
#endif
  return light*current*focus*smoothstep(.14,.53,seed.x);
}

// While the throat remains open the ray may still arrive at the tiled
// bed without passing a second interface. Invert sliceX and sliceWidth
// from fluid-field.js at the moving cross-section of the neck.
float wetConnection(vec3 p,vec3 ray){
  if(dropRadius>0.||wetThroat.w<=0.||ray.y>=-.0001)return 0.;
  float tilt=.0,radius=.0;
  for(int i=0;i<2;i++){
    float level=wetThroat.y+wetTilt*tilt;
    vec2 q=p.xz-wetThroat.xz+ray.xz*max(.0,(level-p.y)/ray.y);
    float z=q.y/wetRadii.z;
    float x=(q.x-z*(wetWarp.x+z*wetWarp.y))/(wetRadii.x*(1.+wetWarp.z*(z*z-.28)));
    radius=length(vec2(x,z));
    tilt=dot(vec2(.67,-.7424),vec2(x,z))/max(.001,radius);
  }
  float d=wetThroat.w-wetWarp.w*tilt-radius;
  return max(smoothstep(-.028,.028,d),1.-smoothstep(.0,.066,lift));
}

// Use the same light-space interface as the hall caustics. At a
// sample within the fluid, compare the area of a narrow pencil of
// incident rays to the area after refraction at the illuminated skin.
// The projector axes, refraction and envelope follow caustic-lens.frag.
float wetBeam(vec3 p,vec3 ray){
  mat3 frame=orbitBeamFrame(sunDir,night);
  vec3 q=transpose(frame)*(p-orbitLensCenter);
  vec2 uv=q.xy/orbitBeamSpan+.5;
  vec4 hit=textureLod(orbitInterfaces,uv*vec2(.5,1.),0.);
  float seen=smoothstep(.32,.86,dot(hit.xyz,hit.xyz))*wetFrame(uv);
  vec3 n=normalize(mix(-frame[2],hit.xyz,seen));
  vec3 entry=p+frame[2]*(hit.w-q.z);
  vec3 incident=-sunDir;
  float beam;
#ifndef SMALL
  if(night>.39){
    vec2 lamp=orbitLamp(entry.xz),source=orbitProjector(lamp);
    vec2 foot=orbitLampFoot(entry,source,poolLevel);
    vec3 axis=normalize(vec3(foot.x-source.x,9.+poolLevel,foot.y-source.y));
    float group=orbitLampGroup(entry.xz,lamp);
    incident=normalize(mix(waterUp,refract(axis,-waterUp,orbitIOR),group));
    beam=.13+.87*orbitLampWeight(foot-lamp)*group;
  }else
#endif
  beam=orbitAperture(entry,sunDir);
  vec3 bent=refract(incident,n,1./waterIOR);
  vec3 d=transpose(frame)*bent;
  float path=max(.0,q.z-hit.w)/max(.1,d.z);
  vec2 bend=q.xy+path*d.xy;
  float before=abs(determinant(mat2(dFdx(q.xy),dFdy(q.xy))));
  float after=abs(determinant(mat2(dFdx(bend),dFdy(bend))));
  float focus=clamp(before/max(.000001,after),.15,6.);
  float c=dot(-bent,ray);
  float phase=.28+.074*pow(max(.09,1.36-1.2*c),-1.5);
  return beam*phase*seen*focus*smoothstep(.0,.2,path);
}

// The strand and its bubble wake remain visible through the throat
// before the last sheet parts. Sample sunlight along the submerged
// path so a mullion casts through it as the mass slides past the bay.
vec3 wetInterior(vec3 color,vec3 p,vec3 ray,float path,float width){
  vec4 bead=wetStrand(p,ray,path,width);
  color=mix(color,bead.rgb,bead.a);
  float depth=path;
  if(ray.y<-.001)depth=min(path,max(.0,(p.y-poolLevel)/-ray.y));
  if(depth<.01)return color;
  float air=wetInclusions(p,ray,min(.46,.19*depth),width,5.2);
#ifndef SMALL
  air+=.78*wetInclusions(p,ray,min(1.72,.56*depth),width,9.9);
#endif
  air*=smoothstep(.01,.52,depth)*(1.-.61*bead.a);
  color+=mix(vec3(8.19,5.12,2.77),vec3(.54,1.65,1.93),night)*air;
  if(lift>.09){
    vec3 trans=1.-exp(-vec3(.056,.121,.175)*depth);
    float fade=smoothstep(.09,.46,lift)*(1.-.84*bead.a);
    if(night<.39){
      float exposure=wetBeam(p+.35*depth*ray,ray);
#ifndef SMALL
      exposure=.5*(exposure+wetBeam(p+.72*depth*ray,ray));
#endif
      float beam=min(2.8,exposure+.73*max(.0,exposure-.74));
      color+=sunPower*trans*(.0040*fade*beam*(1.-smoothstep(.2,.39,night)));
    }
#ifndef SMALL
    else if(night>.42){
      float exposure=wetBeam(p+.42*depth*ray,ray);
      color+=vec3(.0018,.028,.031)*trans*(exposure*fade*smoothstep(.42,.94,night));
    }
#endif
  }
  return color;
}
#endif

// A reflected ray is still in the water. Continue to the next exit
// before looking up the room. Rays trapped a second time graze that
// exit. Limit the travel at the last tangent of a thinning fold.
vec3 wetRelease(vec3 ray,vec4 next,out float travel){
  float cosine=dot(ray,next.xyz);
  float weight=smoothstep(.08,.25,cosine);
  vec3 tangent=waterIOR*(ray-cosine*next.xyz);
  vec3 direction=tangent+next.xyz*sqrt(max(.0001,1.-dot(tangent,tangent)));
  travel=next.w*weight;
  return normalize(mix(ray,direction,weight));
}

vec3 wetAttenuate(vec3 light,float travel){
  vec3 sigma=mix(vec3(.254,.101,.069),vec3(.225,.111,.091),night);
  vec3 ambient=mix(vec3(.0009,.006,.0074),vec3(.00032,.0027,.0038),night);
  return mix(ambient,light,exp(-sigma*travel));
}

vec3 wetLens(vec3 p,vec3 n,vec3 v,float width){
  vec3 ray=refract(-v,n,1./waterIOR);
#if !defined(SECONDARY) && !defined(DETACHED)
  float connection=wetConnection(p,ray);
  if(connection>.999)return wetInterior(wetBed(p,ray),p,ray,wetLimit(p,ray),width);
#endif
  vec4 chord=wetChord(p,n,ray);
  vec3 exitPoint=p+ray*chord.w;
  vec3 exitN=lensDetail(exitPoint,chord.xyz,clockTime,width);
#if !defined(SMALL) && !defined(SECONDARY)
  // Waves on the far side of the lens span a larger pixel footprint.
  // Keep the silhouette sharp where that face is seen edge-on.
  float cone=smoothstep(.68,.98,dot(ray,chord.xyz))*smoothstep(.37,2.1,chord.w);
  exitN=normalize(mix(exitN,chord.xyz,.48*cone));
#endif
  float internal=wetFresnel(dot(ray,exitN),waterIOR);
  vec3 bounced=reflect(ray,exitN);

  float extra=.0;
  vec3 reflectedAt=exitPoint;
  if(internal>.08&&dropRadius<=0.){
    vec4 next=wetTangent(exitN,bounced);
#if !defined(SECONDARY) && !defined(SMALL)
    float visible=wetFoldVisibility(bounced)*smoothstep(.09,.42,internal);
    if(visible>.001){
      float confidence;
      vec4 actual=wetFold(exitPoint,bounced,max(.32,next.w),confidence);
      confidence*=visible*(1.-.54*smoothstep(.031,.107,width));
      next=mix(next,actual,confidence);
      next.xyz=normalize(next.xyz);
    }
#endif
    vec3 released=wetRelease(bounced,next,extra);
    reflectedAt+=extra*bounced;
    bounced=released;
  }
  vec3 outRay=internal>=.99999?bounced:refract(ray,-exitN,waterIOR);
  vec3 prism=vec3(0.);
#if !defined(SMALL) && !defined(SECONDARY)
  // Trace the blue end of the spectrum through the same pair of
  // tangent planes. Near internal reflection the critical cone below
  // handles its loss, with no invented second image of the planet.
  if(dropRadius<=0.&&internal<.28){
    vec3 blue=refract(-v,n,1./wetIndex.b);
    vec3 outBlue=refract(blue,-exitN,wetIndex.b);
    if(dot(outBlue,outBlue)>.8)prism=outBlue-outRay;
  }
#endif
  vec3 light=wetRoom(internal>=.99999?reflectedAt:exitPoint,outRay,dropRadius<=0.,prism);
  if(internal>.08&&internal<.99999){
    float branch=smoothstep(.08,.13,internal);
    vec3 weight=wetSilver(dot(ray,exitN),internal)*branch;
    light=mix(light,wetRoom(reflectedAt,bounced,false),weight);
    extra*=branch;
  }
  vec3 color=wetAttenuate(light,chord.w+internal*extra);
#ifndef SECONDARY
  if(dropRadius<=0.){
    // Short, unresolved paths along the rear wall of the water have
    // lower angular deviation. Sample behind the exit, excluding the
    // foreground rope. This lets the real jambs remain legible through
    // the body even when its central image is completely inverted.
    vec4 h=wetVP*vec4(exitPoint,1.);
    vec2 uv=wetUV(h);
    float live=wetFrame(uv)*smoothstep(.1,.52,axialDepth(uv)-h.w);
    float fringe=1.-smoothstep(.08,.89,abs(dot(ray,exitN)));
    vec3 behind=wetScreen(uv);
    float partial=mix(.021+.062*internal+.116*fringe,.043+.068*internal+.072*fringe,night);
    // A direct view of the sun in the background is a different path
    // from the transmitted disc. Keep that second exposure out of it.
    float attenuate=min(1.,.142/max(.001,max(behind.r,max(behind.g,behind.b))));
    color=mix(color,wetAttenuate(behind,.32*chord.w),live*partial*attenuate);
    // A submerged projector or the window makes the critical angle
    // visible as a fine, bright fold just inside the contour.
    float angle=dot(ray,exitN);
    vec3 cusp=abs(angle-wetCritical);
    float spread=.003+clamp(.55*fwidth(angle),.001,.095);
    vec3 line=.0038*exp(-cusp/spread)/spread;
    // The fold concentrates the light reaching it. The indigo vault
    // leaves most of it dark, with glints only on the lamp images.
    vec3 incident=mix(vec3(.69,.49,.28),vec3(.0007,.005,.007),night);
    color+=(incident+min(.39*light,vec3(.154)))*line;
    // A pencil of sunlight can reach the eye through both moving
    // surfaces without reflecting off the near face. Broaden the
    // transmitted solar image by the unresolved rear-face slopes.
    if(sunPower.r>.0&&dot(exitN,sunDir)>.0){
      vec3 source=-refract(-sunDir,exitN,1./waterIOR);
      float offset=max(0.,1.-dot(source,ray));
      float blur=.000082+min(.001,.36*fwidth(offset));
      float glint=.000133*exp(-offset/blur)/blur+.0022*exp(-180.*offset);
      color+=sunPower*(glint*wetSunlit(exitPoint)*(1.-internal));
    }

    // The interior skin facing the pool catches the moving return
    // on the tile bed. Retain the high-frequency ridges nearest the
    // water and integrate the footprint as the suspended mass lifts.
    vec3 samplePos=mix(p,exitPoint,.62);
    float height=max(.0,samplePos.y-poolLevel);
    vec2 foot=samplePos.xz+1.37*exitN.xz;
    float px=float(textureSize(orbitFlux,0).x)/orbitPoolSpan.x;
    float scale=log2(max(1.,px*(.022+height*.014+1.31*width)));
    vec2 bed=(foot-orbitPoolMid)/orbitPoolSpan+.5;
    float source=textureLod(orbitFlux,bed,scale).x;
    float caustic=.19+.48*source+1.35*max(.0,source-1.1);
    float aperture=smoothstep(.08,.43,height)/(1.+.45*height*height);
    vec3 tint=mix(vec3(.041,.112,.108),vec3(.002,.027,.038),night);
    color+=tint*(.18+.82*fringe)*aperture*min(3.,caustic);
#ifndef SMALL
    // The inner face looking down into each projector has a narrow
    // cyan return. Break up its footprint with the live caustic map.
    if(night>.42&&n.y<.0){
      vec2 lamp=orbitLamp(p.xz);
      vec2 base=orbitLampFoot(p,orbitProjector(lamp),poolLevel);
      float weight=orbitLampGroup(p.xz,lamp)*orbitLampWeight(base-lamp);
      float low=-n.y/(1.+.35*max(.0,p.y-poolLevel));
      float fine=textureLod(orbitFlux,bed,max(.0,scale-1.31)).x;
      float fold=.15*max(.0,caustic-.82)+1.21*max(.0,fine-1.08*source);
      color+=vec3(.0013,.041,.053)*(smoothstep(.42,.94,night)*low*weight*min(3.,fold));
    }
#endif
#ifndef DETACHED
    if(connection>.001){
      color=mix(color,wetBed(p,ray),connection);
      chord.w=mix(chord.w,wetLimit(p,ray),connection);
    }
#endif
    color=wetInterior(color,p,ray,chord.w,width);
  }
#endif
  return color;
}

void main(){
  vec3 p=wetPoint,v=normalize(cameraPosition-p);
  float width=max(length(dFdx(p)),length(dFdy(p)));
#ifdef DETACHED
  const bool inside=false;
#else
  bool inside=!gl_FrontFacing;
#endif
  vec3 normal=normalize(wetNormal);
  vec3 n=lensDetail(p,normal,clockTime,width);
#if !defined(SECONDARY) && !defined(DETACHED)
  // The last pockets close onto water, not onto a second air interface.
  // Blend towards the pool's optical path as pressure builds on the lip.
  float landing=dropRadius>0.?0.:smoothstep(-.312,-.076,impact);
  float continuity=dropRadius>0.?0.:max(landing,1.-smoothstep(.016,.39,abs(p.y-poolLevel)));
  if(continuity>.001)n=normalize(mix(n,poolDetail(p,normal,clockTime,width),continuity));
  if(landing>.001)n=wetCrest(p,n,landing*smoothstep(.055,.53,abs(p.y-poolLevel)),width);
#endif
  if(inside)n=-n;
  n=normalize(n+v*max(.0,.012-dot(n,v)));
  float variance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
  float f=wetFresnel(dot(v,n),inside?waterIOR:1./waterIOR);
  vec3 r=reflect(-v,n);
  vec3 reflected;
#if !defined(SMALL) && !defined(SECONDARY) && !defined(DETACHED)
  if(inside&&dropRadius<=0.&&continuity<.999){
    // Looking out from a suspended lobe, the bright silver fringe
    // sees the opposite side of that same lobe. Trace it through the
    // live back face, including the rope caught between the two.
    float travel;
    vec3 outRay=wetRelease(r,wetChord(p,-n,r),travel);
    reflected=wetAttenuate(wetRoom(p+r*travel,outRay,false),travel);
    float lower=wetConnection(p,r);
    if(lower>.001){
      reflected=mix(reflected,wetBed(p,r),lower);
      travel=mix(travel,wetLimit(p,r),lower);
    }
    if(f>.08){
      vec3 nearSide=wetInterior(reflected,p,r,travel,width);
      reflected=mix(reflected,nearSide,smoothstep(.08,.23,f));
    }
  }else
#endif
  reflected=wetRoom(p,r,false);
#if !defined(SECONDARY) && !defined(DETACHED)
  if(continuity>.001)reflected=mix(reflected,wetMirror(p,r,inside),continuity);
#endif
  vec3 color=reflected;
  if(f<.99999){
#ifdef DETACHED
    vec3 through=wetLens(p,n,v,width);
#else
    vec3 through=inside?wetRoom(p,refract(-v,n,waterIOR),true):wetLens(p,n,v,width);
#endif
#if !defined(SECONDARY) && !defined(DETACHED)
    if(landing>.001&&!inside){
      vec3 ray=refract(-v,n,1./waterIOR);
      vec3 bed=wetBed(p,ray)*mix(vec3(.93,.78,.70),vec3(.62,.46,.54),night);
      through=mix(through,bed,landing);
      float grazing=1.-clamp(dot(v,n),0.,1.);
      f+=landing*.19*grazing*grazing*(1.-f);
    }
#endif
    color=mix(through,reflected,inside?wetSilver(dot(v,n),f):vec3(f));
  }
  if(!inside){
    color+=wetSun(p,n,v,variance);
    // Only the grazing, sun-facing corrugations catch a strong rim.
    // Fade the edge of the sheet into the undisturbed water below.
    float nv=clamp(dot(v,n),0.,1.);
    float arc=.092+.62*sqrt(min(.13,variance));
    float rim=.083/arc*exp(-max(.0,nv-.027)/arc)*smoothstep(.022,.42,abs(p.y-poolLevel));
    float field=.4+.6*pow(max(.0,dot(-sunDir,v)),3.);
    float caught=exp(-6.*abs(dot(n,sunDir)));
    float imprint=abs(dot(n-normal,sunDir));
    float crests=.41+.59*smoothstep(.001,.012,imprint)*(1.-smoothstep(.018,.104,width));
    vec3 beam=sunPower*wetSunlit(p)*(.012+.27*caught)*field*crests;
    vec3 blue=vec3(.004,.115,.156)*(night+.43)*crests;
    color+=rim*(beam+blue);
  }
  color=mix(color,mix(vec3(.68,.86,.88),vec3(.061,.258,.28),night),.65*clamp(wetFoam,0.,1.));
#if !defined(SECONDARY) && !defined(DETACHED)
  if(landing>.001){
    vec4 foam=breakerFroth(p,wetFoam);
    color=mix(color,foam.rgb,foam.a*landing);
  }
#endif
  result=vec4(clamp(color,vec3(0.),vec3(2048.)),.24);
}
`,
    kl = `// Bubbles arrive on the same front as the displacement wave, but move
// with the water parcels afterwards. The dark holes are gaps in the
// froth, so they still show the refracted pool.
// Evaluate the four corners of one horizontal cut together. Carry the
// third coordinate through the hash so vertical films keep the same
// grain size as the low wake and never stretch into streaks.
vec4 foamPlane(vec3 p){
  vec4 x=fract((p.x+vec4(0.,1.,0.,1.))*.1031);
  vec4 y=fract((p.y+vec4(0.,0.,1.,1.))*.11369);
  float z=fract(p.z*.13787);
  vec4 h=x*(y+19.19)+y*(z+19.19)+z*(x+19.19);
  return fract((x+y+2.*h)*(z+h));
}

float sprayNoise(vec3 v){
  vec3 a=floor(v),f=fract(v);
  f=f*f*(3.-2.*f);
  vec4 cell=mix(foamPlane(a),foamPlane(a+vec3(0.,0.,1.)),f.z);
  vec2 pair=mix(cell.xy,cell.zw,f.y);
  return mix(pair.x,pair.y,f.x);
}

// Once the rim has drained, thin islands of bubbles drift into the
// eddies under the coping. Their coordinates travel with the current,
// so fading them out does not dissolve stationary noise on the pool.
float foamPatch(vec2 uv){
  vec4 corners=foamPlane(vec3(floor(uv),.71));
  vec2 f=fract(uv);
  f=f*f*(3.-2.*f);
  vec2 pair=mix(corners.xy,corners.zw,f.y);
  return mix(pair.x,pair.y,f.x);
}

// Resolve the rounded cells near the swimmer. Average them back into
// their parent patches in the distance, especially at grazing angles.
float bubbleRims(vec2 uv,float pixel){
  if(pixel>=.013)return 0.;
  // Stagger the cells and give small bubbles more room to move. Hold
  // the rims inside their cells to keep the optical crescents intact.
  vec2 q=mat2(.8,.6,-.6,.8)*uv*37.;
  q.x+=fract(.618*floor(q.y));
  vec4 seed=foamPlane(vec3(floor(q),4.8));
  float radius=.068+.276*seed.x*seed.x;
  vec2 delta=fract(q)-.5-(.73-1.72*radius)*(seed.yz-.5);
  float d=length(delta);
  float w=.021+15.*pixel;
  float rim=(1.-smoothstep(.0,w+.017,abs(d-radius)))*
    (.65+.35*clamp(dot(delta,vec2(-.61,.79))/radius,-1.,1.));
  float lens=1.-smoothstep(radius-w,radius+w,d);
  float raft=smoothstep(.18,.58,seed.w)*(1.-smoothstep(.004,.013,pixel));
  return (rim*.061/w-.44*lens)*raft;
}

vec4 breakerFroth(vec3 p,float aeration){
  if(impact<=-.37||impact>=108.)return vec4(0.);
  vec2 q=p.xz+vec2(0.,19.);
  float d=length(q);
  float edge=min(5.-abs(p.x),min(p.z+25.,-p.z));
  if(impact>=12.&&(d>10.3||(edge>.35&&impact>37.)))return vec4(0.);
  float pixel=max(length(dFdx(p)),length(dFdy(p)));
  float t=impact-d/4.4;
  if(t<-.58&&d>=4.95)return vec4(0.);
  float wake=max(0.,t);
  float cling=1.-smoothstep(.0,.79,edge);
  vec2 flow=q/max(.01,d);
  // The first returning wave breaks up the outer lip. Its timing
  // matches the nearest two image sources of the free surface.
  float echo=impact-min(length(vec2(10.-abs(q.x),q.y)),length(vec2(q.x,q.y+12.)))/4.4;
  vec2 st=p.xz-.35*flow*(1.-exp(-2.1*wake));
  st+=flow*(.25*smoothstep(-.11,1.42,echo))*(1.-smoothstep(4.2,7.6,d));
  float travel=6.*(1.-exp(-wake*.22))+.079*wake;
  st+=vec2(.157,-.212)*sin(st.yx*vec2(1.74,1.3)+vec2(.43,-.52)*travel);
  st+=.047*sin(3.8*st.yx+.69*travel)+.023*sin(6.91*st+vec2(.56,-.24)*travel);
  float skim=0.;
  if(wake>.11&&d<10.3){
    // Broad streaks on the returning wave last a few seconds, finer
    // rafts outlive them in the lee of the overflow lip.
    float film=exp(-.086*wake)*(1.-smoothstep(21.,34.,wake));
    float trapped=(1.-smoothstep(23.,104.,wake))*exp(-.013*wake);
    float band=1.-smoothstep(.09,1.35,abs(length(st+vec2(0.,19.))-3.58));
    float waterline=1.-smoothstep(.016,.34+.51*film,edge);
    float bank=(.32+.36*cling)*waterline*trapped+(.17+.42*band)*film;
    if(bank>.009){
      float patchiness=foamPatch(st*1.91);
      float ridges=foamPatch(6.27*st+2.1*patchiness);
      float vein=foamPatch(23.2*st+2.7*ridges);
      float islands=.5*patchiness+.33*ridges+.17*vein;
      float life=smoothstep(.11,1.6,wake)*(1.-smoothstep(6.65,10.3,d));
      float density=smoothstep(.58-.19*bank,.81-.23*bank,islands);
      skim=life*bank*density*(.34+.81*vein);
    }
  }
  if(impact>=12.&&skim<.001)return vec4(0.);
  float cells=bubbleRims(st,pixel);
  skim=min(.77,skim*max(0.,1.+cells));
  vec2 lamp=vec2(abs(p.x)-2.5,p.z+clamp(round(-p.z/5.),1.,4.)*5.);
  float lit=1./(1.+.43*dot(lamp,lamp));
  vec3 scatter=vec3(.042,.114,.137)+vec3(.161,.278,.289)*lit;
  if(night<1.){
    // Only the last islands see the sun return. The low opening casts a
    // sharp shadow across the western edge while the ceramic stays bright.
    vec3 day=vec3(.48,.59,.63);
    day+=sunPower*wetSunlit(p)*(.068+.081*max(.0,cells));
#ifndef SMALL
    if(skim>.006){
      vec3 indirect=orbitGI(p,waterUp);
      day+=.64*bounce*min(indirect,vec3(.84))*smoothstep(.006,.046,skim);
    }
#endif
    scatter=mix(day,scatter,night);
  }
  if(impact>=12.)return vec4(scatter*(.88+.24*cells),skim);

  // Carry a second material velocity up the crest and into the
  // descending stream. Keep the foam sparse in the hollows.
  float face=1.-smoothstep(.05,.57,abs(t));
  float reflected=1.-smoothstep(.0,.48,abs(echo));
  float crest=smoothstep(-.1,.27,p.y);
  float crown=(1.-smoothstep(2.4,3.95,d))*smoothstep(.0,.22,impact);
  float contact=smoothstep(-.36,-.12,impact)*(1.-smoothstep(.046,.29,impact));
  float foot=0.;
  if(contact>.001){
    // The outside of the elliptical skirt is rolling sideways rather
    // than up. The air sheared off there spreads even in shallow water.
    float rim=length(q*vec2(1.,.738))-2.83-2.88*impact;
    float skirt=1.-smoothstep(.16,.72,abs(rim));
    float ink=smoothstep(.025,.53,p.y-.27*max(0.,-impact));
    foot=contact*(1.-smoothstep(4.13,4.94,d))*max(.84*ink,skirt*(.52+.49*ink));
    st-=flow*skirt*contact*1.95*impact;
  }
  float cap=(face+.54*reflected)*(.17+.63*crest)+crown*(.31+.52*crest)+foot;
  float spume=smoothstep(-.19,.15,t)*(1.-smoothstep(1.9,7.6,wake));
  float strength=(cap+.65*spume+.47*cling*spume)*exp(-.109*d-.27*wake);
  float alive=smoothstep(-.346,-.066,impact)*(1.-smoothstep(8.2,12.,impact));
  if(strength+.42*aeration<.009)return vec4(scatter*(.88+.24*cells),skim);
  float height=max(0.,p.y+.13);
  float strand=height-1.92*impact*max(0.,1.-abs(impact));
  vec3 parcel=vec3(st,strand);
  float coarse=sprayNoise(parcel*5.18);
  float churn=sprayNoise(parcel*17.73+.86*coarse);
  float grit=sprayNoise(parcel*42.7+vec3(.51,-.32,.13)*churn);
  grit=mix(grit,.5,.89*smoothstep(.024,.076,pixel));
  float density=.46*coarse+.35*churn+.19*grit;
  float cover=smoothstep(.57-.17*strength,.8-.14*strength,density);
  float air=smoothstep(.21,.8,.58*grit+.42*churn);
  float milk=crest*(.103+.33*aeration+.26*foot)*air;
  float foam=alive*(strength+.42*aeration)*(.033+milk+cover*(.18+.59*air));
  float glitter=crest*smoothstep(.64,.91,.8*grit+.2*churn);
  vec3 white=scatter*(.57+.79*air)+glitter*vec3(.238,.43,.457);
  float mixin=alive*smoothstep(.0,.25,strength);
  vec3 color=mix(scatter*(.88+.24*cells),white,mixin);
  return vec4(color,min(.93,foam*(1.+.44*cells)+skim));
}

// Corrugations carried up the walls of the falling splash. Sample in
// three dimensions so even near-vertical sheets keep fine structure.
vec3 wetCrest(vec3 p,vec3 n,float strength,float width){
  p.y-=.86*impact;
  vec3 q=p+.04*sin(p.yzx*14.+impact*6.5);
  vec3 a=sin(q.zxy*vec3(31.,51.,29.)+q.yzx*vec3(22.,13.,39.));
  vec3 b=cos(q.yzx*vec3(-17.,18.,31.)+q*vec3(12.,-36.,-15.));
  float breakup=sprayNoise(q*11.7);
  vec3 slope=(.098*a+.073*b)*strength*(.46+1.08*breakup)*(1.-smoothstep(.033,.125,width));
  return normalize(n+slope-n*dot(n,slope));
}
`,
    nd = `
precision highp float;
in vec3 wetNormal;
out vec4 result;
void main(){
  result=vec4(normalize(wetNormal),1./gl_FragCoord.w);
}`;

function od(e, t, n, s) {
    const a = Ii(1, 1, !0);
    a.texture.name = "L’Apesanteur · interface arrière";
    const r = {
            wetVP: {
                value: new Z0
            },
            wetInv: {
                value: new Z0
            },
            reflectedInv: {
                value: new Z0
            }
        },
        o = {
            poolLevel: {
                value: -.13
            },
            orbitReflect: {
                value: !0
            },
            ...e,
            ...r,
            wetExit: {
                value: a.texture
            },
            wetThroat: {
                value: new g1
            },
            wetWarp: {
                value: new g1
            },
            wetTilt: {
                value: 0
            },
            wetRadii: {
                value: s?.radii ?? new ae(2.55, 2.05, 3.85)
            }
        },
        i = ed.replace("#include <earth>", n.earth).replace("#include <gi>", n.gi).replace("#include <caustics>", n.caustics).replace("#include <ripples>", a3),
        c = t ? `#define SMALL
` : "",
        l = `#define VOLUME
`;

    function f(T, P, M, j = Ca) {
        const A = En(P, c + M, o, {
            side: j
        });
        return A.name = "L’Apesanteur · " + T, A
    }
    const h = f("surface", O1, i + zl + kl + td),
        d = f("suspension", l + O1, l + i + zl + kl + mi),
        m = t ? null : f("suspension libre", l + O1, `#define DETACHED
` + l + i + mi, e4),
        p = f("contrechamp", l + O1, `#define SECONDARY
` + l + i + mi),
        u = f("sortie", `#define EXIT
` + l + O1, nd, Jf),
        v = new T2;
    let b, g;

    function x(T) {
        b || (b = new On(T.surface, h), g = new On(T.mass, d));
        const P = T.profile;
        return P && (o.wetThroat.value.set(P.cx, P.level + P.lip, P.cz, P.neck), o.wetWarp.value.set(P.lean, P.bow, P.pinch, P.shift ?? 0), o.wetTilt.value = P.lip * P.steer), T.radii && (o.wetRadii.value = T.radii), T.mass.drawRange.count > 0
    }

    function k(T, P) {
        const M = T.profile,
            j = T.mass.boundingSphere;
        if (!m || !j || !M || M.neck > 0 || M.join > 0 || M.impact >= -.37) return !1;
        const A = T.mass.attributes.position.array;
        let F = 1 / 0;
        for (let E = 1; E < A.length; E += 3) F = Math.min(F, A[E]);
        if (F < M.level + .391) return !1;
        const V = P.projectionMatrix.elements,
            _ = P.near * Math.hypot(1, (1 + Math.abs(V[8])) / V[0], (1 + Math.abs(V[9])) / V[5]);
        return P.position.y + _ < F || P.position.distanceTo(j.center) > j.radius + _
    }

    function S(T, P, M, j = s) {
        if (!x(j)) return;
        const A = T.autoClear;
        try {
            T.autoClear = !1, T.setRenderTarget(M), g.material = p, T.render(g, P)
        } finally {
            T.autoClear = A
        }
    }

    function L(T, P, M, j = s, A = null) {
        const F = x(j) && (!A || A.intersectsSphere(j.mass.boundingSphere)),
            V = T.autoClear,
            _ = T.autoClearDepth;
        if (F) {
            const ee = Math.min(1, (t ? 512 : 1024) / Math.max(M.width, M.height));
            a.setSize(Math.ceil(M.width * ee), Math.ceil(M.height * ee));
            const U = T.getClearAlpha();
            T.getClearColor(v);
            try {
                T.setClearColor(0, 0), T.autoClear = T.autoClearDepth = !0, g.material = u, T.setRenderTarget(a), T.render(g, P)
            } finally {
                T.setClearColor(v, U), T.autoClearDepth = _, T.autoClear = V
            }
        }
        const E = r.wetVP.value;
        E.multiplyMatrices(P.projectionMatrix, P.matrixWorldInverse), r.wetInv.value.copy(E).invert(), o.orbitReflect.value && r.reflectedInv.value.copy(e.orbitMirrorVP.value).invert();
        try {
            T.autoClear = !1, T.setRenderTarget(M), T.render(b, P), F && (g.material = k(j, P) ? m : d, T.render(g, P))
        } finally {
            T.autoClear = V
        }
    }

    function z() {
        for (const T of [a, h, d, p, u]) T.dispose();
        m?.dispose()
    }
    return {
        draw: L,
        drawMirror: S,
        dispose: z,
        warm: {
            sheet: h,
            body: d,
            free: m,
            reflection: p,
            underside: u,
            back: a
        }
    }
}
const hu = 15129802,
    Sc = 16511970,
    ad = 15726323,
    ql = 16775151,
    du = 16773084,
    Hi = 15717035,
    pi = 12095854,
    Ml = 11041353,
    Ur = 4602160;

function Ll(e, t, n, s, a, r) {
    const o = e.pose.elements[12] * 2.37 + e.pose.elements[14] * .77 + e.pose.elements[13] * 1.51,
        i = t * .5,
        c = n * .5,
        l = r ? 0 : Math.min(.036, .109 * t),
        f = r ? Math.min(n / .196, 1) : 1,
        h = s ? .045 : .071,
        d = e.compact ? [
            [0, -.021],
            [0, -.003],
            [.004, 0],
            [.026, 0],
            [.033, .005],
            [.043, -.009]
        ] : [
            [0, -.022],
            [0, -.003],
            [.002, -6e-4],
            [.004, 0],
            [.024, 0],
            [.027, .001],
            [.03, .0045],
            [.033, .005],
            [.036, .0033],
            [.039, -.003],
            [.043, -.009]
        ];
    s ? d.push([h, -.011]) : d.push([.049, -.009], [.068, -.001], [h, -5e-4]);
    const m = (b, g) => c - g * f - l * Math.min(g / .03, 1) * (.5 + .435 * Math.cos(q * b) + .065 * Math.cos(2 * q * b)),
        p = r ? 1 : e.compact ? 9 : 21,
        u = a ? 15002600 : ad;
    for (let b = 0; b < 4; b++) {
        const g = b % 2 === 0;
        e.patch("merisier", u, b === 2 ? p : 1, d.length - 1, (x, k) => {
            const [S, L] = d[Math.round(k * (d.length - 1))], z = -c + S * f, T = m(0, S), P = i - S, M = g ? (b === 0 ? 2 * x - 1 : 1 - 2 * x) * P : b === 1 ? P : -P, j = g ? b === 0 ? z : m(1 - x, S) : z + (T - z) * (b === 1 ? x : 1 - x);
            return [M, j, L, M, j]
        }, {
            fx: g ? 78 : 0,
            ox: o + b * .751,
            oy: o * .441 + b * .239
        })
    }
    const v = s ? "window" : a ? "paint" : "merisier";
    if (e.patch(v, s ? 11322559 : a ? 16180428 : 15986658, p, 1, (b, g) => {
            const x = (2 * b - 1) * (i - h),
                k = g ? m(b, h) : -c + h * f;
            return [x, k, s ? -.011 : -5e-4, x, k]
        }, {
            ox: .47 + o * .541,
            oy: .203 + o * .591,
            rough: s ? .141 : a ? .346 : .31,
            alpha: .056
        }), s)
        for (const b of [-c * .369, c * .238]) e.box("merisier", Hi, 0, b, -.004, t - .083, .016, .019, e.compact ? 0 : .0016, {
            fx: 78,
            oy: o * .543
        })
}

function Tl(e) {
    const t = e.compact ? 6 : 10;
    for (const n of y) {
        e.at(0, n * .058, 0, 0, w).lathe("metal", Ml, 0, 0, 0, e.compact ? [
            [.014, -.002],
            [.014, .004],
            [.006, .008],
            [.005, .019]
        ] : [
            [.0145, -.002],
            [.0145, .002],
            [.013, .004],
            [.009, .005],
            [.008, .008],
            [.006, .01],
            [.005, .019]
        ], t);
        const a = e.at(0, n * .058, .016);
        a.tube("metal", w1, [
            [0, 0, 0],
            [0, 0, .011],
            [0, -n * .003, .018],
            [0, -n * .011, .021],
            [0, -n * .023, .021]
        ], .0055, e.compact ? 5 : 10, 6), a.at(0, 0, .021, 0, 0, n < 0 ? Math.PI : 0).lathe("metal", Ml, 0, 0, 0, [
            [.008, -.022],
            [.009, -.021],
            [.005, -.016]
        ], t), e.compact || a.at(0, -n * .025, .021, 0, 0, n < 0 ? Math.PI : 0).lathe("metal", w1, 0, 0, 0, [
            [.008, 0],
            [.0099, .001],
            [.0099, .003],
            [.008, .004]
        ], t)
    }
    e.lathe("pottery", 16773071, 0, 0, .037, e.compact ? [
        [.008, -.036],
        [.01, 0],
        [.008, .036]
    ] : [
        [.007, -.036],
        [.0082, -.03],
        [.0096, -.019],
        [.0101, 0],
        [.0096, .019],
        [.0082, .03],
        [.007, .036]
    ], t)
}

function rd(e, t) {
    e.lathe("metal", w1, 0, t, 0, e.compact ? [
        [0, -.03],
        [.004, -.03],
        [.004, .03],
        [0, .03]
    ] : [
        [0, -.03],
        [.0047, -.03],
        [.0047, -.019],
        [.0038, -.018],
        [.0038, .018],
        [.0047, .019],
        [.0047, .03],
        [0, .03]
    ], e.compact ? 6 : 8)
}

function mu(e, t, n, {
    doors: s = 2,
    glass: a = !1,
    pale: r = !1,
    drawers: o = 0,
    upper: i = !1,
    depth: c = .55,
    well: l = !1,
    hand: f = 1
} = {}) {
    const h = n - (l ? .203 : 0);
    if (a) {
        e.box("merisier", pi, 0, n * .5, -c + .008, t, n, .016);
        for (const p of y) e.box("merisier", Hi, p * (t / 2 - .01), n * .5, -c * .5 - .015, .02, n, c - .031);
        for (const p of [.012, n * .315, n * .618, n - .012]) e.box("merisier", Hi, 0, p, -c * .5 - .021, t - .04, .022, c - .054, 0, {
            fx: 78,
            oy: p
        })
    } else e.box("merisier", pi, 0, h / 2, -(c + .024) / 2, t, h, c - .024), l && e.box("merisier", pi, 0, (h + n) / 2, -.032, t, n - h, .014);
    const d = o && s ? .144 : n / Math.max(o, 1),
        m = n - o * d;
    for (let p = 0; p < s; p++) {
        const u = t / s,
            v = (p - (s - 1) / 2) * u,
            b = e.at(v, m * .5),
            g = s === 1 ? f : p % 2 ? -1 : 1;
        Ll(b, u - .0045, m - .005, a, r, !1), Tl(b.at(g * (u / 2 - .022), i ? -.289 * m : .249 * m));
        for (const x of y) rd(b.at(-g * (u / 2 - .003)), x * m * .347)
    }
    for (let p = 0; p < o; p++) {
        const u = e.at(0, n - (p + .5) * d);
        Ll(u, t - .0045, d - .005, !1, r, !0), Tl(u.at(0, 0, -5e-4, 0, 0, w))
    }
}

function pu(e, t, n, s, a, r = !0) {
    const o = r ? [
            [a - .019, -.038],
            [a - .01, -.037],
            [a - .004, -.034],
            [a, -.027],
            [a, -.013],
            [a - .002, -.006],
            [a - .006, -.002],
            [a - .013, 0]
        ] : [
            [a, -.038],
            [a, 0]
        ],
        i = [
            [s, -.038], ...o, [s, 0]
        ];
    e.patch("granite", ql, 1, i.length - 1, (c, l) => {
        const [f, h] = i[Math.round(l * (i.length - 1))], d = t + c * (n - t);
        return [d, h, f, d, -f + h]
    });
    for (const c of [t, n]) e.patch("granite", ql, 1, o.length - 1, (l, f) => {
        const [h, d] = o[Math.round(f * (o.length - 1))];
        return [c, d, s + l * (h - s), l * (h - s), d]
    })
}

function Ns(e, t = .374, n = .497, s = 15388084, a = "terry", r = 45) {
    const o = e.at(0, 0, .022),
        i = n + .006,
        c = (d, m) => {
            const p = d - .5,
                u = 1 - m,
                v = u * (.81 + .196 * Math.sin(3.461 * u)),
                b = p * u,
                g = 15.19 * d + .013 * r - .712 * m + 1.211 * Math.sin(p * 11.43 + m * .73),
                x = .025 * Math.sin(8.25 * p + r) + .007 * Math.sin(18.15 * p);
            return [t * p * (v + .043) + .045 * u * Math.sin(r * .4 + d * 3.19) + .029 * Math.sin(m * 4.79) * u, -u * (i + x - .043 * Math.abs(b)) + .026 * Math.sin(u * 5.6) * Math.cos(g) * u, .032 * u * (1 + Math.sin(g)) + .019 * u * Math.sin(32.1 * d - m * 1.81) + .033 * u * u, d * t * 1.19, m * i * 1.21]
        },
        l = e.compact && e.part === "pantry",
        f = l ? 24 : 39,
        h = l ? 14 : 24;
    o.patch(a, s, f, h, c);
    for (const d of [.026, .124]) o.patch("linen", s, f, l ? 1 : 3, (m, p) => {
        const u = c(m, d + p * .021);
        return u[2] += .003, u
    });
    for (const d of y) o.patch("linen", s, 2, h, (m, p) => {
        const u = c(d > 0 ? 1 - .012 * m : .012 * m, p);
        return u[2] += .0014, u
    });
    o.rod("metal", w1, [0, 0, -.031], [0, .019, .026], .007, 10), o.ball("metal", w1, 0, .02, .026, .014, .013, .01)
}

function sd(e) {
    const t = [
            [.296, 1.453, -.537, -.022, .027, -.003],
            [.295, 1.454, -.538, -.021, .028, .005],
            [.298, 1.451, -.535, -.024, .029, .011],
            [.303, 1.446, -.53, -.029, .03, .013],
            [.311, 1.438, -.522, -.037, .032, .013],
            [.323, 1.426, -.51, -.049, .03, .007],
            [.801, 1.378, -.452, -.055, .063, .007],
            [.819, 1.36, -.44, -.071, .061, .004],
            [.827, 1.352, -.433, -.078, .06, -.002],
            [.834, 1.345, -.426, -.085, .057, -.017],
            [.842, 1.337, -.415, -.096, .055, -.124],
            [.848, 1.331, -.41, -.101, .054, -.138],
            [.865, 1.314, -.393, -.118, .053, -.148],
            [.884, 1.295, -.374, -.137, .05, -.152],
            [1.055, 1.136, -.326, -.245, .04, -.158],
            [1.059, 1.132, -.322, -.249, .036, -.161]
        ],
        n = e.compact ? 4 : 8;
    e.patch("enamel", 16774883, 4 * (n + 1), t.length - 1, (r, o) => {
        const [i, c, l, f, h, d] = t[Math.round(o * (t.length - 1))], m = Math.round(r * 4 * (n + 1)), p = Math.floor(m / (n + 1)) % 4, u = (p + m % (n + 1) / n) * w, v = (p === 1 || p === 2 ? i + h : c - h) + Math.cos(u) * h, b = (p < 2 ? f - h : l + h) + Math.sin(u) * h;
        return [v, d, b, v, -b]
    }, {
        rough: .162
    });
    for (let r = 0; r < 9; r++) {
        const o = .361 + r * .052;
        e.patch("enamel", 16774883, e.compact ? 4 : 8, e.compact ? 6 : 10, (i, c) => {
            const l = -.081 - .384 * c;
            return [o + (i - .5) * .042, .0069 + .008 * Math.sin(Math.PI * i) ** 2 * Math.sin(Math.PI * c) ** .47, l, o + .042 * i, -l]
        }, {
            rough: .14
        })
    }
    const s = e.at(1.0955, -.16, -.2855);
    s.lathe("chrome", po, 0, 0, 0, [
        [.044, -.005],
        [.045, .001],
        [.043, .004],
        [.037, .006],
        [.031, .003],
        [.028, 0],
        [.028, -.012]
    ], e.compact ? 18 : 32), s.rod("rubber", Ur, [0, -.016, 0], [0, -.01, 0], .03, 15);
    for (let r = 0; r < 8; r++) s.at(0, 0, 0, r * w * .5).box("chrome", po, 0, -.002, .018, .0045, .004, .022);
    s.rod("satin", po, [0, -.007, 0], [0, .001, 0], .011, 12), s.box("metal", Ur, 0, .001, .001, .014, .001, .0016);
    const a = e.at(1.039, -.048, -.422, 0, .092);
    a.rod("chrome", po, [0, 0, -.006], [0, 0, .005], .019, 16), a.rod("rubber", Ur, [0, 0, .005], [0, 0, .0056], .014, 16);
    for (const r of [-.006, .006]) a.box("chrome", po, r, 0, .006, .003, .026, .002);
    if (!e.compact) {
        const r = [
            [1.04, -.06, -.416],
            [1.04, -.123, -.401],
            [1.013, -.147, -.362],
            [.957, -.149, -.321],
            [.937, -.149, -.283],
            [.972, -.15, -.239],
            [.996, -.127, -.214]
        ];
        e.tube("metal", 11050117, r, .0014, 22, 4);
        for (let o = 1; o < r.length; o++) {
            const i = r[o - 1],
                c = r[o],
                l = Math.ceil(Math.hypot(...i.map((f, h) => c[h] - f)) / .009);
            for (let f = 0; f < l; f++) {
                const [h, d, m] = i.map((p, u) => p + (c[u] - p) * f / l);
                e.ball("chrome", po, h, d, m, .0025, .0025, .0025, 5)
            }
        }
        e.rod("rubber", 4278601, [.996, -.153, -.214], [.996, -.138, -.214], .021, 15, .026), e.torus("metal", w1, .996, -.132, -.214, .007, .0018, 12, 4)
    }
    id(e.at(.988, .007, -.484))
}

function id(e) {
    const t = e.compact ? 12 : 20;
    for (const s of [-1, 0, 1]) {
        const a = e.at(s * .088);
        if (a.rod("rubber", Ur, [0, -.002, 0], [0, .002, 0], .031, t), a.lathe("chrome", 14736589, 0, 0, 0, [
                [.031, .002],
                [.031, .006],
                [.028, .008],
                [.019, .011],
                [.016, .021],
                [.016, .053],
                [.021, .057],
                [.021, .066],
                [.012, .07]
            ], t), !!s) {
            a.rod("metal", 11447964, [0, .064, 0], [0, .082, 0], .011, t), a.ball("chrome", 15327949, 0, .083, 0, .017, .016, .017, t), a.rod("enamel", s > 0 ? 2779288 : 12273200, [0, .096, 0], [0, .101, 0], .008, t);
            for (let r = 0; r < 4; r++) {
                const o = a.at(0, .083, 0, r * w + s * .261);
                o.rod("chrome", po, [0, 0, .009], [0, 0, .037], .0068, 8, .0045), o.ball("chrome", 13947079, 0, 0, .036, .007, .007, .008, 7)
            }
        }
    }
    const n = e.at(0, 0, 0, .282);
    if (n.tube("chrome", 14473160, [
            [0, .065, 0],
            [0, .162, 0],
            [0, .219, .009],
            [0, .244, .038],
            [0, .25, .114],
            [0, .248, .16],
            [0, .238, .19],
            [0, .218, .201],
            [0, .193, .201]
        ], .012, e.compact ? 19 : 31, e.compact ? 8 : 16), n.lathe("chrome", 15657178, 0, 0, .201, [
            [.013, .166],
            [.016, .168],
            [.016, .18],
            [.017, .18],
            [.017, .194],
            [.011, .199]
        ], t), n.rod("metal", 4275255, [0, .166, .201], [0, .169, .201], .013, t), !e.compact)
        for (let s = 0; s < 23; s++) n.at(0, .174, .201, q * s / 23).rod("satin", po, [0, -.006, .0158], [0, .005, .0158], 83e-5, 4)
}

function cd(e, t = Sc, n = !1, s = !1) {
    const a = e.compact ? 12 : 22;
    e.lathe("pottery", t, 0, 0, 0, e.compact ? [
        [0, .001],
        [.03, 0],
        [.037, .018],
        [.039, .034],
        [.04, .09],
        [.037, .093],
        [.035, .029],
        [.029, .012],
        [0, .01]
    ] : [
        [.002, .005],
        [.023, .004],
        [.024, 0],
        [.03, 0],
        [.031, .004],
        [.031, .01],
        [.036, .016],
        [.039, .034],
        [.04, .089],
        [.039, .092],
        [.037, .093],
        [.036, .09],
        [.035, .031],
        [.03, .012],
        [0, .01]
    ], a), e.tube("pottery", t, [
        [.034, .017, 0],
        [.055, .029, 0],
        [.064, .049, 0],
        [.059, .071, 0],
        [.038, .075, 0]
    ], .0067, e.compact ? 8 : 14, 6), n && e.patch("ink", 16774366, a, 1, (r, o) => {
        const i = (r - .5) * q,
            c = .03938 + 75e-5 * o;
        return [c * Math.sin(i), .036 + .035 * o, c * Math.cos(i)]
    }, {
        rect: wc("flower"),
        rough: .211
    }), e.at(0, .086, 0, 0, w).torus("pottery", 11500352, 0, 0, 0, .0396, .0012, a, 4), s && (e.rod("enamel", 4268562, [0, .053, 0], [0, .054, 0], .0359, a, .036, {
        rough: .094
    }), e.at(0, .054, 0, 0, w).torus("pottery", 9394480, 0, 0, 0, .0346, .0012, a, 4))
}

function ld(e, t = Sc, n = .114, s = !1) {
    const a = e.compact ? 15 : s ? 20 : 27,
        r = s ? [
            [0, 0],
            [n * .61, .005],
            [n * .85, .016],
            [n, .024],
            [n, .027],
            [n * .86, .023],
            [n * .62, .01],
            [0, .01]
        ] : e.compact ? [
            [0, .004],
            [n * .51, 0],
            [n * .68, .007],
            [n, .024],
            [n, .027],
            [n * .857, .023],
            [n * .625, .01],
            [0, .01]
        ] : [
            [0, .005],
            [n * .47, .004],
            [n * .48, 0],
            [n * .55, 0],
            [n * .57, .005],
            [n * .68, .007],
            [n * .85, .016],
            [n, .024],
            [n, .027],
            [n * .978, .028],
            [n * .857, .023],
            [n * .684, .012],
            [n * .599, .01],
            [0, .01]
        ];
    e.lathe("pottery", t, 0, 0, 0, r, a), s || e.at(0, .0261, 0, 0, w).torus("pottery", 11635542, 0, 0, 0, n * .94, .0014, a, 4)
}

function uu(e, t = Sc, n = .088, s = !1) {
    const a = e.compact ? 14 : 24;
    e.lathe("pottery", t, 0, 0, 0, e.compact ? [
        [0, .003],
        [n * .49, 0],
        [n * .74, .019],
        [n * .876, .039],
        [n, .079],
        [n * .934, .081],
        [n * .832, .042],
        [n * .55, .012],
        [0, .008]
    ] : [
        [0, .005],
        [n * .45, .003],
        [n * .47, 0],
        [n * .55, 0],
        [n * .55, .006],
        [n * .74, .019],
        [n * .876, .039],
        [n, .075],
        [n, .082],
        [n * .967, .083],
        [n * .934, .08],
        [n * .832, .042],
        [n * .669, .023],
        [n * .461, .011],
        [0, .008]
    ], a), s && e.patch("ink", 16774110, a, 3, (r, o) => {
        const i = (r - .5) * q,
            c = n * (.878 + .119 * o) + 5e-4;
        return [c * Math.sin(i), .039 + .035 * o, c * Math.cos(i)]
    }, {
        rect: wc("flower"),
        rough: .19
    }), e.at(0, .08, 0, 0, w).torus("pottery", 9798494, 0, 0, 0, n, .0015, a, 4)
}
const nt = 15062976,
    o0 = 16116436,
    so = 3167569,
    hr = 14207152,
    Se = 12420937,
    ot = 14923374,
    ct = 8673592,
    Pc = 4533532,
    Ia = 7356709,
    Es = 9590834,
    $0 = 5385499,
    Ki = 2169880,
    N1 = [1.31, -2.43, -6.18, -9.93, -13.68, -17.43, -21.18, -24.93, -28.12],
    f3 = [1.31, -6.18, -13.68, -21.18, -27.16],
    fd = [...N1.map(e => [9.02, 2.075, e]), ...f3.map(e => [12.31, 5.43, e]), [10.45, 1.9, -19.3],
        [11.14, 2.075, -.374],
        [12.31, 2.075, -23.055]
    ];

function C1(e) {
    const t = e.compact ? 10 : 20;
    e.box("metal", ct, 0, 0, .018, .167, .555, .036, e.compact ? 0 : .009), e.box("metal", Se, 0, 0, .037, .112, .61, .012), e.box("metal", Pc, 0, 0, .046, .079, .638, .009), e.rod("lamp", 16762235, [0, -.19, .19], [0, .19, .19], .08, t, .08, {
        glow: 11
    });
    for (const n of y) {
        e.box("metal", ct, 0, .203 * n, .111, .044, .031, .16), e.at(0, 0, .19, 0, n < 0 ? Math.PI : 0).lathe("metal", Se, 0, 0, 0, e.compact ? [
            [.085, .184],
            [.085, .208],
            [.071, .222],
            [.001, .222]
        ] : [
            [.084, .181],
            [.086, .185],
            [.086, .19],
            [.083, .194],
            [.083, .21],
            [.069, .21],
            [.065, .22],
            [.053, .222],
            [.053, .231],
            [.021, .238],
            [.001, .238]
        ], t), e.compact || (e.rod("metal", ot, [0, n * .275, .047], [0, n * .275, .056], .008, 8), e.rod("metal", ot, [0, n * .166, .19], [0, n * .17, .19], .082, t));
        for (const a of [n * .61, n * 1.77]) {
            const r = .081 * Math.sin(a),
                o = .19 + .081 * Math.cos(a);
            e.rod("metal", ct, [r, -.186, o], [r, .186, o], .0047, 5)
        }
    }
}

function Ar(e) {
    const t = Math.max(0, Math.min(1, e / 1.2));
    return t * t * (3 - 2 * t)
}

function _a(e) {
    return 7.64 - .42 * (Ar(e + 27.5) * Ar(-20.5 - e) + Ar(e + 8.5) * Ar(-2.5 - e))
}

function hd(e) {
    const t = [-28.5],
        n = e.compact ? 5 : 12;
    for (const o of [-27.5, -21.7, -8.5, -3.7])
        for (let i = 0; i <= n; i++) t.push(o + 1.2 * i / n);
    t.push(5);
    const s = t.length - 1,
        a = o => t[Math.round(s * o)],
        r = (o, i, c, l, f, h, d) => {
            e.patch(o, i, s, 1, (m, p) => {
                const u = a(m);
                return [_a(u) + (p ? f : c), p ? h : l, u, u, .13 + Math.hypot(f - c, h - l) * p]
            }, {
                rough: d
            })
        };
    for (const o of [!1, !0]) e.patch(o ? "granite" : "faience", o ? hr : nt, s, 1, (i, c) => {
        const l = a(i),
            f = o === !!c ? 9.6 : _a(l) - .067;
        return [f, o ? 3.45 : 3.23, l, l, f]
    }, {
        rough: o ? .21 : .245
    });
    r("faience", nt, .043, 3.23, .043, 3.15), r("enamel", nt, .043, 3.15, -.072, 3.15), r("enamel", nt, -.072, 3.15, -.09, 3.168), r("faience", nt, -.09, 3.168, -.09, 3.233), r("metal", Se, -.091, 3.233, -.091, 3.246), r("faience", o0, -.09, 3.246, -.09, 3.391), r("metal", ot, -.091, 3.391, -.091, 3.399), r("enamel", nt, -.09, 3.399, -.09, 3.427), r("enamel", o0, -.09, 3.427, -.067, 3.45), r("metal", Se, .224, 3.451, .239, 3.451), r("metal", ot, .266, 3.451, .271, 3.451);
    for (const [o, i] of [
            [3.58, .014],
            [3.92, .0125],
            [4.26, .014],
            [4.49, .035]
        ]) e.patch("metal", i > .03 ? ot : Se, e.compact ? 7 : i > .03 ? 16 : 10, s, (c, l) => {
        const f = a(l);
        return [_a(f) + i * Math.cos(q * c), o + .93 * i * Math.sin(q * c), f, i * q * c, f]
    }, {
        rough: i > .03 ? .19 : .246
    });
    for (let o = 0; o <= 26; o++) {
        const i = 4.5 - o * 1.25;
        Zi(e.at(_a(i), 3.45, i))
    }
    for (let o = 1; o <= s; o++) {
        const i = t[o - 1],
            c = t[o],
            l = _a(i),
            f = _a(c) - l;
        e.at(l + f / 2, 0, (i + c) / 2, Math.atan2(f, c - i)).block(0, 0, .068, Math.hypot(f, c - i), 2.89, 5.1)
    }
}

function Zi(e) {
    const t = e.compact ? 7 : 12;
    if (e.rod("metal", Se, [0, 0, 0], [0, 1.041, 0], .018, t), e.lathe("metal", ct, 0, 0, 0, e.compact ? [
            [.055, 0],
            [.054, .02],
            [.024, .029],
            [.024, .082],
            [.018, .088]
        ] : [
            [.063, 0],
            [.063, .008],
            [.058, .015],
            [.056, .019],
            [.037, .021],
            [.028, .031],
            [.028, .068],
            [.031, .072],
            [.028, .078],
            [.018, .081]
        ], t), !e.compact) {
        for (const n of [.13, .47, .81, 1]) e.rod("metal", ot, [0, n - .016, 0], [0, n + .016, 0], .022, t);
        for (const n of y) e.rod("metal", Se, [.045 * n, .016, 0], [.045 * n, .023, 0], .006, 6)
    }
}

function dd(e) {
    const t = (a, r, o = 9.6, i = 2.2) => {
        e.box("faience", nt, o + i / 2, 3.335, (a + r) / 2, i, .21, r - a), e.box("granite", hr, o + i / 2, 3.445, (a + r) / 2, i, .01, r - a)
    };
    t(-28.5, -17.4), t(-11, -9.4), t(-3, 5), t(-28.5, 5, 11.8, .7);
    const n = (a, r, o, i) => {
        e.box("faience", nt, 12.59, o + i / 2, (a + r) / 2, .18, i, r - a), (o !== 3.23 || i > .221) && e.block(12.59, (a + r) / 2, .18, r - a, o - .1, o + i)
    };
    n(-28.5, -27.275, 0, 3.23), n(-27.275, -25.775, 2.52, .71), n(-25.775, -18.78, 0, 3.23), n(-17.46, -2.17, 0, 3.23), n(-2.17, -.61, 2.46, .77), n(-.61, 1.65, 0, 3.23), n(-18.78, -17.46, 2.23, 1);
    const s = [
        [-28.5, -26.61],
        [-22.1, -20.68],
        [-17.93, -10.93],
        [-9.47, 2.19],
        [4.13, 5]
    ];
    for (const [a, r] of s) n(a, r, 3.23, K - 3.23);
    for (const [a, r, o, i] of [
            [-26.61, -22.1, 4.36, 6.43],
            [-20.68, -17.93, 3.45, 6.15],
            [-10.93, -9.47, 3.45, 6.03],
            [2.19, 4.13, 3.45, 6.3]
        ]) n(a, r, 3.23, o - 3.23), n(a, r, i, K - i);
    for (const a of f3) {
        C1(e.at(12.5, 5.43, a, -w));
        for (const r of y) {
            const o = e.at(12.5, 3.45, a + r * .228, -w),
                i = K - 3.58;
            o.box("faience", o0, 0, i / 2, .021, .198, i, .042);
            for (let c = -1; c <= 1; c++) o.rod("enamel", nt, [.058 * c, .065, .041], [.058 * c, i - .01, .041], .028, e.compact ? 6 : 10);
            for (const c of [.17, i - .15]) o.box("metal", Se, 0, c, .041, .21, .021, .08)
        }
    }
    for (const [a, r, o, i, c] of [
            [3.536, .172, 12.464, so, "faience"],
            [3.63, .018, 12.455, ot, "metal"],
            [4.375, .012, 12.472, Se, "metal"],
            [4.406, .032, 12.467, nt, "enamel"],
            [K - .41, .022, 12.467, Se, "metal"]
        ])
        for (const [l, f] of a > 6.44 ? [
                [-28.5, 5]
            ] : a < 4.35 ? [
                [-28.5, -20.68], ...s.slice(2)
            ] : s) e.box(c, i, o, a, (l + f) * .5, .071, r, f - l)
}
const md = 3.45 / 20,
    $r = 6.4 / 20;

function Sl(e, t, n) {
    const s = n > 0 ? 0 : 3.45,
        a = t - 6.4,
        r = (t + a) / 2;
    for (let c = 0; c < 20; c++) {
        const l = s + n * (c + 1) * md,
            f = t - (c + .5) * $r;
        if (l < .01) continue;
        const h = e.at(10.7, l, f, n > 0 ? 0 : Math.PI);
        if (h.box("faience", nt, 0, -.5 * l, 0, 2.2, l, $r), h.box("granite", hr, 0, -.017, .007, 2.2, .035, $r + .014, e.compact ? 0 : .004), h.box("metal", Se, 0, -.018, .175, 2.2, .024, .004), h.box("groove", so, 0, .0015, .105, 2.058, .004, .069), !e.compact) {
            for (const d of y) h.box("metal", ot, d * 1.04, .0015, 0, .017, .003, $r), h.rod("metal", ct, [d * .997, .003, .102], [d * .997, .006, .102], .008, 7);
            h.box("metal", ct, 0, .003, .056, 2.058, .002, .005)
        }
    }
    for (const c of y) {
        const l = 10.7 + c * 1.1;
        e.block(l, r, .152, 6.4, -.2, 5.2), e.box("enamel", o0, l + c * .026, 3.452, r, .132, .044, 6.4);
        const f = l - .119 * c,
            h = s + .965,
            d = h + n * 3.45;
        e.rod("metal", ot, [f, h, t], [f, d, a], .031, e.compact ? 8 : 16);
        for (const [m, p, u, v] of [
                ["faience", so, .17, .164],
                ["metal", Se, .334, .024]
            ]) e.patch(m, p, 1, 1, (b, g) => {
            const x = u + g * v,
                S = (c * n > 0 ? 1 - b : b) * (1 - x / 3.45);
            return [l - c * .002, x + S * 3.45, (n > 0 ? t : a) - n * S * 6.4, b * 6.4, x]
        });
        for (let m = 0; m <= 5; m++) {
            const p = t - 1.28 * m,
                u = h + n * 3.45 * m / 5;
            m === 0 || m === 5 ? (e.rod("metal", Se, [f, u, p], [f, u - .958, p], .019, 10), e.rod("metal", ct, [f, u - .957, p], [f, u - .92, p], .047, 10), e.ball("metal", ot, f, u, p, .033, .033, .033, 10)) : (e.rod("metal", Se, [l, u - .086, p], [f, u - .086, p], .012, 8), e.rod("metal", ct, [f, u - .086, p], [f, u, p], .012, 8), e.rod("metal", Se, [l, u - .086, p], [l - c * .028, u - .086, p], .044, 10))
        }
        if (c < 0) {
            for (let m = 0; m <= 5; m++) Zi(e.at(l - .023, 3.46, t - 1.28 * m));
            for (const [m, p] of [
                    [3.59, .014],
                    [3.93, .012],
                    [4.27, .014],
                    [4.5, .033]
                ]) e.rod("metal", ot, [l - .023, m, t], [l - .023, m, a], p, e.compact ? 7 : 12)
        }
    }
    const o = (n > 0 ? t : a) + .035 * n;
    e.block(10.7, o, 2.28, .075, 2.95, 5.2);
    for (const [c, l] of [
            [3.59, .014],
            [3.93, .012],
            [4.27, .014],
            [4.5, .033]
        ]) e.rod("metal", ot, [9.577, c, o], [11.86, c, o], l, e.compact ? 7 : 12);
    for (const c of [10.7, 11.83]) Zi(e.at(c, 3.45, o));
    const i = e.at(11.81, 3.45, r, -w);
    i.box("faience", nt, 0, .442, -.316, 6.47, .884, .63), i.box("granite", o0, 0, .902, -.303, 6.49, .044, .661, .01), i.box("metal", ct, 0, .876, .014, 6.49, .015, .033), i.block(0, -.31, 6.47, .64, -.2, 1.5);
    for (let c = -1; c <= 1; c++) {
        const l = i.at(2.077 * c, .429, 0);
        l.box("metal", Se, 0, 0, .009, 1.96, .639, .019), l.box("grate", Pc, 0, 0, .019, 1.923, .605, .007);
        for (let f = -4; f <= 4; f++) l.at(0, .062 * f, .029, 0, -.4).box("metal", ct, 0, 0, 0, 1.917, .036, .021);
        for (const f of y) l.box("metal", Se, f * .813, 0, .039, .029, .627, .016)
    }
}

function pd(e) {
    e.box("faience", nt, 9.524, 1.725, -10.2, .152, 3.45, 14.4), e.box("faience", nt, 12.15, 1.71, -10.2, .7, 3.42, 14.4), e.block(12.17, -10.2, .7, 14.4, -.2, 3.34), e.box("faience", nt, 10.7, 1.61, -10.2, 2.2, 3.22, 1.6), e.block(10.7, -10.2, 2.2, 1.58, -.2, 2.45), Sl(e, -3, 1), Sl(e, -11, -1);
    const t = e.at(10.7, 0, -19.5);
    t.box("metro", so, .35, .621, -.049, 2.9, 1.242, .1), t.box("faience", nt, .35, 2.238, -.049, 2.9, 1.996, .1), t.box("metal", Se, .35, 1.246, .004, 2.9, .023, .026), t.block(.35, -.049, 2.9, .1, -.2, 2.9), C1(t.at(-.25, 1.9, .01))
}

function ud(e) {
    const t = (n, s, a, r, o) => {
        const c = .084 + o,
            l = e.compact ? 4 : 8;
        e.patch(n, s, 2 * l + 1, 1, (f, h) => {
            const d = Math.round(f * (2 * l + 1)),
                m = d <= l,
                p = m ? (d / l - 1) * w : (d - l - 1) * w / l,
                u = .28 + (m ? -.193 : .193) + .085 * p;
            return [(m ? -.193 : .193) + c * Math.sin(p), a + h * r, -.084 + c * Math.cos(p), u, a + h * r]
        }, {
            size: 1.45
        })
    };
    e.box("oak", $0, 0, 1.615, -.213, .547, 3.23, .258), e.box("varnish", Ia, 0, 1.615, -.05, .38, 3.23, .086), e.block(0, -.171, .55, .342, -.2, 2.86), t("varnish", Ia, 0, 3.23, 0), t("metal", ct, .015, .104, .006), t("metal", ot, .119, .011, .008), t("metal", Se, 2.708, .026, .006), t("varnish", $0, 3.155, .075, .01);
    for (const n of y) e.box("metal", Se, n * .163, 1.414, .001, .008, 2.582, .003), e.compact || e.box("varnish", Es, n * .136, 1.414, .002, .014, 2.582, .005);
    C1(e.at(0, 2.075, 0))
}

function vd(e) {
    const t = e.compact ? 8 : 14;
    if (e.box("metal", ct, 0, -.026, .006, .069, .194, .012, e.compact ? 0 : .009), e.rod("metal", ot, [0, 0, .01], [0, 0, .027], .032, t), e.rod("metal", ct, [0, 0, .024], [0, 0, .074], .018, t), e.ball("metal", ot, 0, 0, .076, .035, .035, .031, t), e.rod("metal", Se, [0, -.078, .012], [0, -.078, .023], .019, t), e.rod("rubber", Ki, [0, -.073, .023], [0, -.073, .024], .006, t), e.box("rubber", Ki, 0, -.082, .024, .007, .016, .002), !e.compact)
        for (const n of [-.107, .052]) e.rod("metal", ot, [0, n, .012], [0, n, .016], .004, 7), e.at(0, n, .016, 0, 0, 96 * n).plane("metal", Pc, 0, 0, 0, .006, .0012)
}

function bd(e, t, n, s) {
    const a = e.at(0, 0, 0, s ? w + .032 : n ? 1.4 : 0),
        r = .518 + s,
        o = .169 + s * .4;
    a.box("varnish", t, r, 1.235, 0, 1.035 + 2 * s, 2.328, .067, e.compact ? 0 : .006, {
        size: 1.31
    });
    for (const i of n ? y : [1]) {
        const c = a.at(r, 0, .034 * i, i > 0 ? 0 : Math.PI);
        for (let l = -2; l <= 2; l++) {
            const f = c.at(o * l, 1.235, 0);
            f.box("varnish", l === 0 ? t : Ia, 0, 0, .0035, o - .003, 2.093, .007, 0, {
                ox: Math.cos(l) * .71,
                oy: .15 * l,
                size: 1.62
            }), e.compact || f.box("metal", ct, o * .5, 0, .005, .002, 2.091, .002)
        }
        for (const l of y) c.box("varnish", $0, l * (.431 + s), 1.235, .009, .017, 2.12, .016), c.box("metal", Se, l * (.441 + s), 1.235, .005, .005, 2.115, .009), c.box("varnish", t, 0, 1.235 + l * 1.052, .008, .854 + 2 * s, .018, .016, 0, {
            fx: 122
        });
        vd(c.at(i * (.429 + s), 1.065, .014)), c.box("metal", ct, 0, .127, .003, 1.02 + 2 * s, .087, .006)
    }
    n && a.block(r, 0, 1.035 + 2 * s, .067, -.25, 2);
    for (const i of [.27, 1.18, 2.226]) e.rod("metal", Se, [0, i - .068, .025], [0, i + .068, .025], .013, 9), e.rod("metal", ot, [0, i - .014, .025], [0, i + .014, .025], .014, 9)
}

function ui(e, t, n, s = !1) {
    const a = [8012837, 8735530, 6567456, 7485982][n % 4],
        r = s && n === 7 ? .115 : 0,
        o = .533 + r,
        i = t / 2 - o;
    for (const c of y) {
        if (e.box("varnish", a, c * (o + i / 2), 1.235, -.14, i, 2.47, .137, 0, {
                size: 1.42,
                ox: .127 * n
            }), e.box("varnish", $0, c * (o + .037), 1.231, -.063, .075, 2.462, .092), e.box("metal", Se, c * (o + .003), 1.227, -.024, .012, 2.454, .017), e.box("metal", ct, c * (o + i / 2), .067, -.066, i, .129, .022), i > .22)
            for (let l = 1; l <= 3; l++) e.box("varnish", l === 2 ? $0 : Es, c * (o + l * i / 4), 1.292, -.071, .012, 2.307, .009);
        s && e.block(c * (o + i / 2), -.125, i, .25, -.2, 2.3)
    }
    e.box("varnish", a, 0, 2.83, -.156, t, .8, .185, 0, {
        size: 1.55,
        oy: n * .31
    }), e.box("varnish", $0, 0, 2.431, -.072, 1.21 + 2 * r, .057, .117, 0, {
        fx: 122
    }), e.box("metal", Se, 0, 2.715, -.06, t, .023, .026), e.box("metal", ct, 0, 3.198, -.073, t, .061, .057), s || e.box("oak", Ki, 0, 1.213, -.209, 1.08, 2.426, .056), bd(e.at(-.517 - r, 0, -.101), a, s, r)
}

function Wr(e, t) {
    e.block(0, .264, t, .425, -.15, .58);
    for (let n = -2; n <= 2; n++) e.box("enamel", n === -2 ? nt : o0, 0, .431, .264 + .086 * n, t, .043, .079, e.compact ? 0 : .009);
    e.box("metal", Se, 0, .397, .426, t - .028, .026, .026), e.box("metal", ct, 0, .368, .119, t - .141, .063, .026);
    for (const n of y) {
        const s = n * (t / 2 - .106);
        e.box("metal", ct, s, .389, .264, .049, .042, .403);
        for (const a of [.11, .418]) e.rod("metal", Se, [s, 0, a], [s, .38, a], .017, 9), e.rod("metal", ct, [s, 0, a], [s, .023, a], .038, 10, .029), e.compact || (e.rod("metal", ot, [s, .359, a], [s, .374, a], .022, 10), e.rod("metal", ct, [s, .452, a], [s, .454, a], .009, 8));
        e.rod("metal", Se, [s, .154, .11], [s, .154, .418], .009, 8)
    }
}

function ps(e, t) {
    e.box("varnish", Ia, 0, 0, .027, .37 * t, .135, .043, e.compact ? 0 : .008, {
        fx: 122
    });
    for (let n = 0; n < t; n++) {
        const s = e.at(.37 * (n - (t - 1) / 2), 0, .047);
        s.rod("metal", ct, [0, 0, 0], [0, 0, .015], .044, 12), s.tube("metal", Se, [
            [0, 0, .012],
            [0, -.015, .078],
            [0, -.015, .093],
            [0, .01, .105]
        ], .012, e.compact ? 4 : 8, 6), s.ball("metal", ot, 0, .013, .105, .016, .016, .016, 8)
    }
}

function vi(e, t, n, s) {
    const a = e.compact ? 9 : 16;
    e.lathe("pottery", t, 0, 0, 0, [
        [.91 * n, 0],
        [n, .006],
        [n, s * .75],
        [.94 * n, s * .81],
        [.46 * n, s * .87],
        [.44 * n, s * .95]
    ], a), e.rod("metal", ct, [0, s * .9, 0], [0, s, 0], .57 * n, a), e.rod("metal", ot, [0, s * .88, 0], [0, s * .91, 0], .59 * n, a), e.rod("paper", nt, [0, s * .26, 0], [0, s * .61, 0], n + 7e-4, a), e.rod("paint", so, [0, s * .33, 0], [0, s * .357, 0], n + .001, a)
}

function xd(e) {
    const t = e.at(0, 0, -3.29),
        n = 3.18;
    for (const r of y) t.box("faience", nt, 1.67 * r, 1.615, n / 2, .14, 3.23, n), t.block(1.67 * r, n / 2, .14, n, -.2, 2.68), t.box("metro", so, 1.59 * r, .605, n / 2, .023, 1.21, n), t.box("metal", Se, 1.583 * r, 1.224, n / 2, .042, .027, n);
    t.box("metro", so, 0, .605, .012, 3.2, 1.21, .028), t.box("metal", Se, 0, 1.224, .022, 3.2, .027, .044), t.box("faience", o0, 0, 2.589, .012, 3.2, .045, .044), C1(t.at(0, 2.075, 0)), ps(t.at(0, 1.62, 0), 6), Ns(t.at(-.185, 1.627, .113), .489, .881, 10795447, "terry", 51), Wr(t.at(0, 0, .036), 2.54), vi(t.at(.935, .453, .35), 6961191, .028, .148), vi(t.at(.852, .453, .286), 11582386, .041, .105);
    const s = t.at(1.575, 0, 1.558, -w);
    s.block(0, .32, 1.312, .64, -.2, 1.1), s.box("varnish", Ia, 0, .368, .291, 1.284, .65, .57, 0, {
        fx: 122
    }), s.box("metal", ct, 0, .057, .261, 1.217, .114, .52);
    for (const r of y) s.box("varnish", Ia, .621 * r, .745, .291, .044, .158, .57), s.box("granite", nt, .619 * r, .849, .313, .109, .067, .626), s.box("granite", nt, 0, .849, .313 + r * .276, 1.13, .067, .074), s.box("varnish", Es, .316 * r, .447, .583, .619, .717, .022), s.rod("metal", Se, [.066 * r, .726, .59], [.066 * r, .726, .633], .018, 9);
    sd(s.at(-.874, .889, .579)), vi(s.at(-.377, .904, .173), 7750946, .035, .182), s.at(-.367, .914, .361, .23).box("enamel", 15186817, 0, 0, 0, .108, .034, .064, .016), ps(s.at(0, 1.533, 0), 3);
    const a = t.at(.064, .005, 1.223, -.049);
    a.box("rubber", 8936498, 0, 0, 0, 1.19, .01, .73);
    for (let r = -14; r <= 14; r++) a.box("timber", r % 3 === 0 ? 11302467 : 12025931, r * .041, .017, 0, .034, .024, .745)
}

function gd(e) {
    const {
        sin: t,
        cos: n,
        pow: s
    } = Math, a = 2111820, r = 10502445, o = 14994341, i = e.compact ? 16 : 32, c = (d, m, p = 0) => {
        const u = m * 2 - 1,
            v = .011 * t(6 * d + m * 16) * t(m * Math.PI) + .008 * n(d * 3 - m * 9),
            b = .132 + p + v - .012 * s(u, 6) - .013 * n(8 * m) * t(d),
            g = .032 * (1 - u * u) * s(.5 + .5 * n(d), 3);
        return [.246 * u + .009 * t(2 * d) * u, Math.max(4e-4, .113 + b * n(d) - g), b * t(d), d * .14, m * .49]
    };
    e.patch("linen", a, i, e.compact ? 11 : 20, (d, m) => c(d * q, m));
    for (const d of y) {
        const m = d > 0 ? 1 : 0;
        e.patch("linen", a, i, 2, (b, g) => {
            const [x, k, S] = c(d * b * q, m);
            return [(1 - g) * x + g * .255 * d, .112 * g + (1 - g) * k, S * (1 - g), k, S]
        });
        const p = Array.from({
            length: i
        }, (b, g) => c(g * q / i, m).slice(0, 3));
        e.tube("linen", o, p, .0039, i, 5, !0);
        for (const b of [.266, .734])
            for (const g of [-1, 0, 1]) e.patch("linen", g ? o : r, i / 2, 1, (x, k) => {
                const S = d * (.54 + x * 2.25);
                return c(S, b + (k - .5 + g) * d * .023, .005)
            });
        const u = c(.61 * d, .266, .004),
            v = c(.61 * d, .734, .004);
        e.tube("linen", o, [u, [-.124, .246, d * .039],
            [-.094, .28, d * .022],
            [.055, .285, d * .019],
            [.119, .253, d * .038], v
        ], .012, i, 6)
    }
    e.patch("metal", ct, 1, i, (d, m) => c((d - .5) * .11, m, .005));
    const [l, f, h] = c(0, .81, .004);
    e.box("metal", ot, l, f, h, .023, .009, .013), e.at(l, f + .004, h, 0, w).torus("metal", ot, .013, 0, 0, .011, .002, 10, 5)
}

function yd(e) {
    e.box("paper", nt, 0, .016, 0, .144, .023, .219);
    for (const s of [.002, .03]) e.box("linen", 8665899, 0, s, 0, .151, .004, .225, .0018);
    e.box("linen", 8665899, -.074, .016, 0, .007, .031, .225, .003), e.box("metal", Se, 0, .0321, 0, .087, 4e-4, .046), e.box("linen", 8665899, 0, .0325, 0, .085, 4e-4, .044), e.tube("linen", ot, [
        [.021, .012, .104],
        [.025, .012, .117],
        [.029, .003, .137],
        [.039, .002, .152]
    ], .002, 8, 4);
    const n = e.at(.008, .049, .011, .31, .16);
    for (const s of y) {
        const a = n.at(.032 * s, 0, 0, 0, w);
        a.torus("varnish", $0, 0, 0, 0, .026, .0027, e.compact ? 16 : 30, 5), a.rod("glass", 11060158, [0, 0, -.001], [0, 0, .001], .025, 16, .025, {
            alpha: .17
        }), n.tube("varnish", $0, [
            [.056 * s, 0, 0],
            [.063 * s, -.003, 0],
            [.057 * s, -.01, .008],
            [-.048 * s, -.013, .012 * s],
            [-.063 * s, -.008, .019 * s]
        ], .0026, 10, 5), n.box("metal", ot, .061 * s, 0, 0, .008, .004, .007)
    }
    n.tube("metal", ot, [
        [-.009, 0, 0],
        [-.005, 0, .006],
        [.005, 0, .006],
        [.009, 0, 0]
    ], .0016, 8, 5)
}

function wd(e) {
    const {
        sin: t,
        cos: n
    } = Math, s = 3633546, a = e.compact ? 12 : 28;
    e.tube("linen", o0, [
        [-.037, -.065, 0],
        [-.023, -.023, .005],
        [0, .002, .006],
        [.022, -.019, .004],
        [.027, -.068, .001]
    ], .006, 11, 5);
    const r = (i, c) => {
        const l = i - .5,
            f = .085 + .411 * c ** .61,
            h = q * (3.32 * i + .108 * t(c * 5 + i * 3) + .047 * n(i * 14 + c)),
            d = .018 * t(11 * i - 3 * c) + .011 * t(31 * i + c),
            m = f * l + .059 * t(4.5 * c) * c + .024 * c * t(i * 6.4),
            p = -.054 - .903 * c + .138 * c * l * l + .052 * c * l + c * d,
            u = (.039 * t(h) + .013 * n(53 * i + 2.5 * c)) * (.24 + .76 * c) + .036 * c + .131 * l * c;
        return [m, p, u, .51 * i, c]
    };
    let o = 0;
    for (const [i, c, l] of [
            [.791, s, e.compact ? 8 : 16],
            [.838, o0, 1],
            [.856, s, 1],
            [.879, o0, 1],
            [.971, s, 3],
            [1, 2577514, 1]
        ]) e.patch("terry", c, a, l, (f, h) => r(f, i + (o - i) * h)), o = i;
    if (!e.compact)
        for (let i = 0; i < 33; i++) {
            const [c, l, f] = r((i + .53) / 33, 1);
            e.rod("linen", s, [c, l + .001, f], [c + .005 * t(i), l - .012 - .005 * n(i * 3), f + .003], .0018, 4)
        }
}

function zd(e) {
    const {
        cos: t,
        sin: n
    } = Math, s = e.compact ? 16 : 34, a = (r, o) => {
        const i = q * r,
            c = .88 + .19 * n(o * 4.35) - .289 * o ** 4 + .097 * t(7 * i + .6 * o) + .044 * n(11 * i - 1.7 * o);
        return [.164 * c * n(i) - .026 * o, -.623 + .341 * o + .013 * n(3 * i) * o, .095 * c * t(i) + .044 - .039 * o, r * .81, o * .36]
    };
    for (const [r, o, i, c] of [
            [0, .16, $0, 2],
            [.16, .73, 13084535, e.compact ? 4 : 9],
            [.73, .808, 8992812, 1],
            [.808, .95, 13084535, 2],
            [.95, 1, Ia, 1]
        ]) e.patch(r === 0 ? "varnish" : "linen", i, s, c, (l, f) => a(l, r + (o - r) * f));
    e.patch("linen", $0, s, 1, (r, o) => {
        const i = a(r, 0);
        return [i[0] * o, i[1] - .019 * (1 - o), .044 + o * (i[2] - .044)]
    });
    for (const r of y) {
        const [o, i, c] = a(.25 * r, .952);
        e.tube("linen", hr, [
            [o, i, c],
            [o * 1.04, i + .034, c],
            [.028 * r, -.031, .015],
            [0, .003, .003],
            [-.009 * r, -.008, -.009]
        ], .006, e.compact ? 8 : 14, 5), e.at(o, i, c, r * w).torus("metal", ct, 0, 0, 0, .012, .003, 10, 4)
    }
    if (!e.compact)
        for (let r = 0; r < 16; r++) {
            const o = a(r / 16, .947),
                i = a((r + 1) / 16, .948);
            e.rod("linen", hr, o.slice(0, 3), i.slice(0, 3), .0035, 5)
        }
}

function kd(e) {
    const n = e.compact ? 12 : 24;
    e.patch("varnish", 6368026, n, 5, (r, o) => {
        const i = q * r,
            c = [0, .91, 1, 1, .93, 0][Math.round(o * 5)];
        return [.056 * c * Math.sin(i), .019 * o, .034 * c * Math.cos(i), r * .271, .019 * o]
    }, {
        rough: .176
    });
    const s = e.at(.046, .009, 0, 0, 0, -w);
    s.lathe("varnish", 6368026, 0, 0, 0, [
        [.011, 0],
        [.008, .023],
        [.008, .057],
        [.009, .084],
        [.008, .093],
        [.004, .097],
        [.001, .098]
    ], e.compact ? 7 : 12), s.rod("metal", ot, [0, .017, 0], [0, .023, 0], .0098, 10), e.ball("rubber", 4469810, 0, .019, 0, .05, .006, .029, n);
    const a = e.compact ? 23 : 58;
    for (let r = 0; r < a; r++) {
        const o = Math.sqrt(r / a),
            i = o * Math.sin(r * 2.4),
            c = o * Math.cos(r * 2.4);
        r === 12 || r === 27 || e.rod("linen", r % 3 ? 4795420 : 10384451, [.047 * i, .021, .026 * c], [.051 * i, .048 - .005 * o + .002 * Math.sin(r * 3.7), .029 * c], .0027, 4, .0014)
    }
    if (!e.compact)
        for (const [r, o, i] of [
                [.017, .059, .3],
                [-.058, .071, -.3],
                [.037, .064, .8]
            ]) e.at(r, 5e-4, o, i).rod("linen", $0, [0, 0, 0], [.021, 0, .001], 62e-5, 4, 29e-5)
}

function qd(e) {
    const t = e.compact ? 11 : 20;
    e.lathe("pottery", 14926724, 0, 0, 0, [
        [.026, 0],
        [.031, .006],
        [.031, .097],
        [.028, .107],
        [.014, .114],
        [.014, .128],
        [.011, .128],
        [.011, .109]
    ], t), e.rod("enamel", o0, [0, .115, 0], [0, .12, 0], .011, t), e.rod("paper", o0, [0, .027, 0], [0, .08, 0], .0315, t);
    for (const a of [.031, .074]) e.rod("metal", Se, [0, a, 0], [0, a + .0016, 0], .032, t);
    for (const a of y) e.at(.005 * a, .053, .032, 0, 0, a * .54).ball("paint", a > 0 ? so : Se, 0, 0, 0, .004, .012, .001, 6);
    e.at(0, .12, 0, 0, w).torus("pottery", nt, 0, 0, 0, .014, .0015, t, 4);
    const s = e.at(.061, 0, .01);
    s.lathe("metal", Se, 0, 0, 0, [
        [0, 0],
        [.017, 0],
        [.017, .018],
        [.015, .018],
        [.015, .003],
        [0, .003]
    ], t), s.rod("enamel", nt, [0, .003, 0], [0, .004, 0], .014, t), e.ball("enamel", 16113579, .088, .001, .003, .009, .004, .006, 9), e.ball("enamel", o0, .098, 6e-4, .002, .005, .0016, .003, 7)
}

function Md(e) {
    const {
        sin: t,
        cos: n
    } = Math;
    e.box("varnish", $0, .077, .006, -.012, .147, .004, .012, e.compact ? 0 : .002);
    for (let r = 0; r < 16; r++) {
        const o = .077 + r * .0047;
        e.rod("varnish", r % 4 ? $0 : Es, [o, .006, -.009], [o, .006, .02], .00159, 4, 79e-5)
    }
    const s = (r, o, i) => {
            const c = r * 2 - 1,
                l = o * 2 - 1,
                f = .0011 * t(23 * r + 7 * o) + 7e-4 * t(14 * o - 9 * r) + .0017 * n(9 * r),
                h = (1 - l ** 4) * Math.min(1, 5 * r);
            return [.065 * c + .0017 * n(o * 13), .006 + f + (i ? .006 : -.003) * h, .032 * l + .002 * t(r * 6)]
        },
        a = e.compact ? 5 : 12;
    e.patch("paper", 14531978, a, a, (r, o) => s(r, o, !1), {
        rough: .399
    });
    for (const [r, o, i] of [
            [0, .092, nt],
            [.092, .166, so],
            [.166, .902, 15784625],
            [.902, 1, so]
        ]) e.patch("paper", i, a, o - r > .4 ? a : 1, (c, l) => s(c, o + (r - o) * l, !0), {
        rough: .389
    })
}

function Ld(e) {
    const {
        sin: t,
        cos: n
    } = Math, s = [
        [-.143, 0],
        [.125, 0],
        [.14, .004],
        [.147, .016],
        [.144, .03],
        [.136, .034],
        [.103, .036],
        [.132, .039],
        [.144, .046],
        [.146, .061],
        [.139, .071],
        [.123, .075],
        [-.135, .075],
        [-.151, .07],
        [-.159, .056],
        [-.159, .021],
        [-.154, .006],
        [-.143, 0]
    ];

    function a(c, l) {
        const [f, h] = s[l];
        return [c + .056 * h + .002 * t(32 * f), h * (.92 + .088 * t(c * 29) + .052 * n(61 * c + 8 * f)), f + .006 * t(c * 19) + .003 * n(c * 57 + 11 * h), c, .023 * l]
    }
    const r = s.length - 1,
        o = 10768703;
    let i = -.19;
    for (const [c, l, f] of [
            [-.158, o0, 1],
            [-.143, o, 1],
            [-.134, o0, 1],
            [-.128, o, 1],
            [.128, o0, e.compact ? 4 : 13],
            [.134, o, 1],
            [.143, o0, 1],
            [.158, o, 1],
            [.19, o0, 1]
        ]) e.patch("terry", l, f, r, (h, d) => a(i + (c - i) * h, Math.round(d * r))), i = c;
    for (const c of y) e.patch("terry", nt, r, 1, (l, f) => {
        const [h, d, m] = a(c * .19, Math.round((c > 0 ? 1 - l : l) * r));
        return [h, d * (1 - f) + .035 * f, m * (1 - f), m, d]
    })
}

function Td(e) {
    const {
        sin: t,
        cos: n,
        exp: s,
        PI: a
    } = Math, r = e.compact ? 18 : 44;

    function o(c, l) {
        const f = q * c,
            h = a * l / 2,
            d = .092 * t(f * 6 + .86 * l) + .031 * n(f * 11 - 2 * l),
            m = n(h) * (1 + d + .089 * t(3 * f + l)),
            p = .133 * m * t(f) - .024 * l,
            u = .102 * m * n(f) + .014 * l,
            b = .002 + (.069 - .052 * s(-940 * (p + .32 * u + .018) ** 2)) * t(h) + n(h) * (.006 + .006 * t(4 * f) + l * .017 * n(3 * f + l));
        return [p, b, u, .73 * c, l * .159]
    }
    e.patch("rubber", 12069668, r, e.compact ? 8 : 16, o, {
        rough: .354
    });
    const i = Array.from({
        length: r
    }, (c, l) => o(l / r, 0).slice(0, 3));
    e.tube("rubber", 15849133, i, .003, r, 5, !0), e.patch("rubber", 15387046, r, 1, (c, l) => {
        const [f, h, d] = o(c, .111 + .029 * l);
        return [f * 1.01, h + 9e-4, d * 1.01]
    })
}

function Sd(e) {
    for (const [t, n, s] of [
            [0, 0, Se],
            [.047, .012, ct],
            [.016, .073, ot]
        ]) {
        const a = e.at(t, 0, n, 87 * t);
        if (a.lathe("metal", s, 0, 0, 0, [
                [.015, 0],
                [.015, .0021],
                [.014, .0026],
                [.013, .0026],
                [.012, .002],
                [.003, .002],
                [.003, 0]
            ], e.compact ? 10 : 19), !e.compact)
            for (const r of y) a.tube("metal", ot, [
                [-.007, .002, .006 * r],
                [-.003, .002, .008 * r],
                [.004, .002, .006 * r],
                [.007, .002, .007 * r]
            ], 54e-5, 5, 4)
    }
}

function Pd(e) {
    const t = (o, i = 9.21) => e.at(i, 0, o, -w);
    for (const o of N1) ud(t(o));
    e.box("varnish", $0, 10.99, 1.615, .728, 3.02, 3.23, 1.824), e.block(10.89, .728, 3.22, 1.824, -.2, 2.7), ui(t(.433), 1.209, 3), e.box("faience", nt, 9.524, 1.615, -2.709, .152, 3.23, .582), e.box("faience", nt, 9.524, 1.615, -18.45, .152, 3.23, 2.1), e.block(9.436, -10.97, .272, 17.08, -.2, 2.9);
    for (let o = 1; o < N1.length - 1; o++) {
        const i = N1[o],
            c = N1[o + 1],
            l = i - c - .537,
            f = (i + c) / 2,
            h = t(f);
        if (o === 6 || o === 7) {
            ui(h, l, o, !0), o === 6 && xd(h);
            continue
        }
        const d = l / 2;
        for (const m of y) ui(h.at(m * d / 2), d, o + (m > 0 ? 1 : 0));
        o > 4 && e.block(9.39, f, .289, l, -.25, 2.8)
    }
    e.box("varnish", $0, 9.395, 1.615, -28.444, .38, 3.23, .114), e.block(9.395, -28.444, .38, .114, -.25, 2.8);
    const n = e.at(11.14, 0, -.184, Math.PI);
    C1(n.at(0, 2.075)), ps(n.at(0, 1.579), 4), Ns(n.at(.555, 1.58, .113), .317, .738, 15260091, "terry", 68), Wr(n.at(0, 0, 0), 1.85);
    for (const o of [-4.3, -11.805, -19.305]) Wr(t(o, 9.19), 1.92);
    for (const [o, i] of [
            [-1.17, 2.2],
            [-24.11, 3.52]
        ]) Wr(e.at(12.4, 3.45, o, -w), i);
    gd(t(-4.3, 9.19).at(.33, .453, .261, -.122)), yd(e.at(12.14, 3.903, -23.28, -w + .219));
    const s = e.at(12.5, 5.071, -1.17, -w);
    ps(s, 5), wd(s.at(.37, 0, .12)), zd(s.at(-.74, 0, .119));
    const a = e.at(12.136, 3.903, -24.11, -w);
    kd(a.at(-.37, 0, .013, .31)), qd(a.at(-.083, 0, -.086)), Md(a.at(.065, 0, .065, .12)), Ld(e.at(12.136, 3.903, -1.702, -w - .051));
    const r = e.at(8.926, .453, -11.805, -w);
    Td(r.at(.246, 0, -.015, .35)), Sd(r.at(-.11, 0, .009))
}

function vu(e) {
    const t = e.zone("changing");
    hd(t), dd(t), pd(t), Pd(t)
}
const {
    cos: yt,
    sin: mt,
    PI: Et
} = Math, ya = -7.5, Xi = 12.5, na = -28.5, jc = 5, Zo = jc - na, E1 = Zo / 6, Xa = (na + jc) / 2, J0 = K - Kt, J1 = 3.17, sn = 15656142, C0 = 14602939, Do = 16117213, ia = 3232594, Me = 9265721, cn = 4797478, wt = 14989423, ne = 12684625, $n = 3156261, us = 4678235, h3 = [
    [3.56, 1.88, -27.96],
    [5.16, 1.88, -27.96],
    [-6.15, 1.88, 4.46],
    [5.16, 1.88, 4.46]
];

function Ut(e, t, n, s, a, r, o, i, c, l, f) {
    e.patch(t, n, l, c.length - 1, (h, d) => {
        const m = r + (o - r) * h,
            [p, u] = c[Math.round(d * (c.length - 1))];
        return [s + (i + p) * mt(m), a + (i + p) * yt(m), u, i * h * (o - r), p + u]
    }, f)
}

function jd(e) {
    const t = e.compact ? 16 : 20,
        n = e.compact ? 24 : 46,
        s = [sn, 15392713, 15787473, 15655630, 15919058];

    function a(r, o) {
        const i = Et * r,
            c = yt(i),
            l = mt(i),
            f = o - .887 * c ** 4 * mt(q * o) / q,
            h = .5 + .5 * yt(q * o),
            d = (.103 + .256 * c ** 4) * h ** 3,
            m = (1 - .64 * c ** 6) * (.031 - .029 * yt(q * o * t)),
            p = d + m;
        return [2.5 - (10 - p) * c, K + (t3 - K - p) * l, f * E1]
    }
    for (let r = 0; r < 6; r++) {
        const o = e.at(0, 0, na + E1 * r);
        for (let i = 0; i < t; i++) {
            let c = function(l, f, h, d, m) {
                o.patch("enamel", d, n, h, (p, u) => {
                    const v = (i + l + (f - l) * u) / t,
                        [b, g, x] = a(p, v);
                    return [b, g, x, p * 23, v * E1]
                }, {
                    rough: m
                })
            };
            c(0, .091, 1, 13352103, .41), c(.091, .909, e.compact ? 2 : 4, s[(r * 7 + i * 3) % s.length], .233), c(.909, 1, 1, 13352103, .41)
        }
    }
    for (let r = 0; r <= 6; r++) {
        let i = function(c, l, f) {
            o.patch(c, l, n, f.length - 1, (h, d) => {
                const [m, p] = a(h, 0), [u, v] = f[Math.round(d * (f.length - 1))];
                return [m + v * yt(Et * h), p - v * mt(Et * h), u, h * 23, u]
            })
        };
        const o = e.at(0, 0, na + r * E1);
        i("enamel", Do, [
            [-.086, -.225],
            [-.086, .004],
            [-.078, .029],
            [-.056, .044],
            [.056, .044],
            [.078, .029],
            [.086, .004],
            [.086, -.225]
        ]), i("metal", ne, [
            [-.026, .042],
            [-.02, .056],
            [.02, .056],
            [.026, .042]
        ])
    }
    for (const r of y) {
        const o = r < 0 ? ya : Xi;
        e.box("enamel", C0, o - r * .119, K + .02, Xa, .636, .104, Zo), e.box("enamel", Do, o - r * .118, K - .045, Xa, .535, .071, Zo, .018), e.box("metal", wt, o - r * .357, K - .079, Xa, .03, .019, Zo, .005), r > 0 && (e.box("enamel", sn, o - .089, K - .103, Xa, .283, .108, Zo, .022), e.box("metal", Me, o - .16, K - .149, Xa, .094, .025, Zo, .009))
    }
}

function Qi(e, t, n) {
    const s = t * (n + .116),
        a = K - .219 - n,
        r = t < 0 ? 0 : -w,
        o = e.compact ? 10 : 18;
    if (e.patch("enamel", C0, o, 3, (i, c) => {
            const l = r + w * i,
                f = (n + .123) / Math.max(yt(l), Math.abs(mt(l))),
                h = n + .074 + c * (f - n - .074);
            return [s + mt(l) * h, a + yt(l) * h, .223 + .11 * c, yt(l) * h, mt(l) * h]
        }, {
            rough: .23
        }), Ut(e, "metal", Me, s, a, r, r + w, n, [
            [-.048, -.011],
            [-.048, .112],
            [-.036, .211],
            [-.012, .256],
            [.02, .271],
            [.053, .26],
            [.066, .239],
            [.104, .238],
            [.119, .193],
            [.123, .091]
        ], o, {
            rough: .204,
            metal: .73
        }), Ut(e, "chrome", wt, s, a, r, r + w, n, [
            [-.022, .23],
            [-.013, .268],
            [.002, .277],
            [.014, .267]
        ], o, {
            metal: .68
        }), !(n < .66)) {
        Ut(e, "metal", ne, s, a, r, r + w, n, [
            [.075, .232],
            [.083, .257],
            [.101, .261],
            [.11, .232]
        ], o);
        for (let i = 0; i < 3; i++) {
            const c = r + w * (.23 + .27 * i),
                l = n + .06,
                f = s + mt(c) * l,
                h = a + yt(c) * l;
            e.rod("metal", wt, [f, h, .235], [f, h, .269], .013, 6, .01)
        }
    }
}

function Rd(e, t) {
    const n = i0(t);
    for (let s = 0; s < 18; s++) {
        const a = (n() - .5) * .094,
            r = [.855, 1.522, 2.277][s % 3] - .062 * n(),
            o = .0011 + .0042 * n(),
            i = .021 + .087 * n();
        e.patch("paint", s % 3 === 0 ? 5732710 : 6441262, 1, 4, (c, l) => {
            const f = o * (.61 + .46 * n()) * (.13 + .87 * l);
            return [a + (c - .5) * f, r - i * (1 - l), .18824, o * c, l * i]
        }, {
            rough: .59
        })
    }
    for (const s of y)
        for (let a = 0; a < 8; a++) {
            const r = .91 + 1.32 * n(),
                o = .002 + .005 * n(),
                i = .01 + .041 * n();
            e.at(s * .077, r, .20864, 0, 0, n() * .25 - .125).plane("satin", a % 3 ? 13278296 : us, 0, 0, 0, o, i, {
                rough: .48
            })
        }
}

function Pl(e, t) {
    const s = K - .046,
        a = (K + .26) / 2,
        r = [
            [-.104, .037],
            [-.11, .162],
            [-.098, .195],
            [-.085, .206],
            [-.066, .205],
            [-.057, .188],
            [.057, .188],
            [.066, .205],
            [.085, .206],
            [.098, .195],
            [.11, .162],
            [.104, .037]
        ];
    e.box("rubber", $n, 0, (.307 + s) / 2, .008, .279, s - .307, .052), e.box("metal", cn, 0, (.307 + s) / 2, .059, .239, s - .307, .144), e.patch("metal", Me, r.length - 1, 1, (i, c) => {
        const [l, f] = r[Math.round(i * (r.length - 1))];
        return [l, .307 + c * (s - .307), f, l, c * (s - .307)]
    }, {
        rough: .217
    });
    for (const i of y) {
        e.box("metal", ne, i * .117, a, .074, .019, K - .36, .031), e.box("chrome", wt, i * .077, a, .205, .019, K - .36, .007, 0, {
            metal: .69
        }), e.box("metal", us, i * .048, a, .189, .004, K - .36, .003);
        const c = t === -2 && i < 0 ? .539 : t === 3 && i > 0 ? .34 : 1.26;
        Qi(e, i, c)
    }
    e.box("metal", Me, 0, K - .655, .231, .135, 1.173, .089, .023, {
        metal: .7
    }), e.box("chrome", wt, 0, K - .583, .274, .027, .995, .017), e.box("metal", ne, 0, K - 1.219, .142, .247, .066, .178, .009), e.box("metal", cn, 0, .504, .128, .297, .381, .254, .019), e.box("metal", wt, 0, .677, .145, .281, .024, .264, .008), e.box("metal", Me, 0, .742, .117, .248, .11, .228, .014), e.box("metal", Me, 0, 1.131, .194, .117, .338, .033, .013), e.box("metal", ne, 0, 1.132, .211, .084, .226, .014, .005), e.box("metal", cn, 0, 1.132, .219, .052, .195, .007);
    for (const i of y) {
        e.box("metal", wt, i * .036, .819, .208, .017, .067, .008);
        for (const c of [.404, .606]) e.rod("chrome", ne, [i * .094, c, .251], [i * .094, c, .27], .019, 6), e.rod("metal", Me, [i * .094, c, .27], [i * .094, c, .277], .012, 8)
    }
    const o = e.compact ? [1.004, 1.26] : [.865, 1.004, 1.26, 1.53, 2.419, 3.308, 4.197, 5.086, 5.975, 6.864];
    for (const i of o) {
        const c = i > 1 && i < 1.3 ? .211 : .189;
        e.rod("metal", wt, [0, i, c - .004], [0, i, c + .009], .011, 8, .008), i < 2 && e.at(0, i, c + .009, 0, 0, i * 28).box("rubber", $n, 0, 0, 0, .012, .0018, .001)
    }
    e.compact || Rd(e, 1855 + t * 345)
}

function Ad(e, t, n) {
    const s = e.compact ? 24 : 48,
        a = n < 0 ? -w : 0,
        r = n * (t / 2 - Kt);
    e.patch("enamel", sn, s, 2, (l, f) => {
        const h = a + w * l,
            d = yt(h),
            m = mt(h),
            p = Kt - .064 + f * (Kt / Math.max(d, Math.abs(m)) - Kt + .101);
        return [r + m * p, J0 + d * p, .146 + .035 * f, p * h, p]
    }, {
        rough: .317
    }), Ut(e, "metal", cn, r, J0, a, a + w, Kt, [
        [-.225, -.08],
        [-.225, .025],
        [-.194, .051],
        [-.12, .144],
        [.017, .141],
        [.024, .087]
    ], s), Ut(e, "metal", Me, r, J0, a, a + w, Kt, [
        [-.193, .063],
        [-.19, .112],
        [-.168, .188],
        [-.142, .211],
        [-.121, .217],
        [-.093, .211],
        [-.082, .197],
        [.019, .197],
        [.03, .179],
        [.03, .111]
    ], s);
    for (const l of [-.201, -.036]) {
        const f = l < -.1 ? .086 : .198;
        Ut(e, "chrome", wt, r, J0, a, a + w, Kt + l, [
            [-.012, f - .028],
            [-.008, f + .005],
            [.007, f + .007],
            [.018, f - .01]
        ], s)
    }
    if (Ut(e, "enamel", Do, r, J0, a, a + w, Kt, [
            [.039, .101],
            [.047, .184],
            [.075, .218],
            [.128, .211],
            [.188, .153],
            [.207, .093]
        ], s), !e.compact)
        for (let l = 0; l < 19; l++) {
            const f = a + w * (l + .5) / 19,
                h = Kt - .065,
                d = r + mt(f) * h,
                m = J0 + yt(f) * h;
            e.rod("metal", ne, [d, m, .192], [d, m, .205], .012, 8, .009)
        }
    const o = n * t * .5;
    e.box("metal", cn, o - n * .106, J0 / 2, .05, .236, J0, .221), e.box("metal", Me, o - n * .092, J0 / 2, .137, .19, J0, .152, .022), e.box("chrome", wt, o - n * .202, J0 / 2, .082, .018, J0, .019, .004), e.box("enamel", C0, o - n * .032, J0 + Kt * .5, .054, .133, Kt, .174);
    const i = t - Kt,
        c = -n * Kt / 2;
    e.box("metal", cn, c, K - .103, .039, i, .238, .206), e.box("metal", Me, c, K - .086, .126, i, .206, .151, .021), e.box("chrome", wt, c, K - .201, .088, i, .017, .019, .004), e.box("chrome", wt, c, K - .036, .202, i, .016, .009), e.box("metal", cn, c, K - .098, .237, i, .183, .105, .021), e.box("metal", ne, c, K - .161, .259, i, .058, .129, .018, {
        metal: .65
    }), e.box("chrome", wt, c, K - .188, .298, i, .014, .039, .006), e.box("enamel", C0, c, K - .032, .307, i, .142, .161, .028), e.box("metal", Me, c, K - .068, .388, i, .04, .017, .006)
}

function $d(e, t, n, s) {
    const a = t / n;
    e.box("tile", C0, 0, .149, .103, t, .305, .401), e.box("granite", sn, 0, .285, .131, t, .07, .444, .012), e.box("enamel", ia, 0, .036, .197, t, .087, .261, .008), e.box("metal", Me, 0, .093, .302, t, .017, .018), e.box("metal", cn, 0, .351, .011, t, .093, .267), e.box("metal", Me, 0, .388, .074, t, .048, .154, .011), e.box("chrome", ne, 0, .411, .135, t, .008, .021), e.box("rubber", $n, 0, .414, .022, t, .025, .051);
    const r = t / 2 - .029,
        o = t / 2 - .51;
    e.rod("metal", ne, [-(s > 0 ? o : r), .986, .327], [s > 0 ? r : o, .986, .327], .023, e.compact ? 10 : 16);
    for (let i = -2 * n; i <= 2 * n; i++) {
        if (i === -s * 2 * n) continue;
        const c = e.at(i * a / 4 - (i === s * 2 * n ? s * .095 : 0), 0, .327);
        if (i % 4 === 0) c.rod("metal", Me, [0, .986, -.174], [0, .986, 0], .018, 9), c.rod("metal", wt, [-.031, .986, 0], [.031, .986, 0], .03, 10);
        else if (c.box("metal", Me, 0, .644, 0, .019, .653, .031), c.box("chrome", ne, 0, .667, .016, .009, .593, .003), c.box("metal", cn, 0, .325, -.015, .073, .013, .078), c.rod("metal", wt, [0, .334, 0], [0, .362, 0], .027, 8, .021), c.rod("metal", ne, [0, .941, 0], [0, .97, 0], .015, 8, .023), !e.compact)
            for (const l of y) c.rod("chrome", ne, [l * .026, .33, -.037], [l * .026, .338, -.037], .007, 6)
    }
    if (!e.compact)
        for (let i = -n / 2; i < n / 2; i++)
            for (const c of y) {
                const l = e.at((i + .5) * a + c * .794, .197, .308);
                l.box("metal", Me, 0, 0, 0, .527, .081, .015, .006), l.box("rubber", $n, 0, 0, .008, .487, .053, .005);
                for (let f = -1; f <= 1; f++) l.box("metal", ne, 0, f * .015, .012, .486, .006, .006)
            }
}

function Cd(e) {
    const t = e.at(ya, 0, Xa, w),
        n = J1 - ya,
        s = (ya + J1) * .5,
        a = e.at(s, 0, na);
    for (const [i, c, l, f] of [
            [t, Zo, 6, -1],
            [a, n, 2, 1]
        ]) i.plane("window", 15988725, 0, (K + .32) * .5, 0, c, K - .32, {
        alpha: .053
    }), i.block(0, .145, c, .42, -.35, K), $d(i, c, l, f), Ad(i, c, f);
    for (let i = -2; i <= 2; i++) Pl(t.at(i * E1), i);
    Pl(e.at(-2.2, 0, na), 3), Qi(t.at(Zo / 2 - .14), -1, 1.57), Qi(a.at(-n / 2 + .14), 1, 1.57);
    const r = e.at(ya, 0, na);
    r.box("metal", cn, .073, K / 2, .073, .367, K, .367, .031);
    for (const i of [0, w]) {
        const c = r.at(.105, 0, .105, i);
        c.box("metal", Me, 0, (K + .312) / 2, .144, .306, K - .316, .051, .011), c.box("chrome", wt, i === 0 ? .113 : -.113, (K + .312) / 2, .172, .021, K - .316, .01, .004)
    }
    r.rod("metal", ne, [.25, .317, .25], [.25, K - .007, .25], .052, e.compact ? 10 : 18);
    for (const i of [.352, .692, .986, K - .338, K - .158]) r.rod("metal", wt, [.25, i - .026, .25], [.25, i + .026, .25], .071, e.compact ? 10 : 18);
    const o = Array.from({
        length: 9
    }, (i, c) => {
        const l = c * w / 8;
        return [.51 - .183 * yt(l), .986, .51 - .183 * mt(l)]
    });
    r.tube("metal", ne, o, .023, e.compact ? 8 : 14, e.compact ? 7 : 12), r.rod("metal", Me, [.25, .986, .25], o[4], .019, 10), a.box("enamel", C0, -Kt / 2, K + .042, .11, n - Kt, .127, .475, .029), a.box("chrome", wt, -Kt / 2, K - .017, .295, n - Kt, .024, .031, .008)
}

function Fd(e, t) {
    e.box("enamel", C0, 0, t / 2, .131, .674, t, .282, .027), e.patch("enamel", Do, e.compact ? 24 : 48, 1, (n, s) => {
        const a = .297 + .022 * yt(n * q * 6);
        return [(n - .5) * .592, s * t, a, n * .592, s * t]
    }, {
        rough: .237
    });
    for (const n of y) e.box("metal", ne, n * .305, t * .5, .276, .024, t, .026), e.box("enamel", sn, n * .291, t * .5, .272, .023, t, .086, .007);
    e.box("enamel", sn, 0, .192, .164, .793, .384, .385, .036), e.box("metal", ne, 0, .391, .17, .78, .028, .366, .008), e.box("enamel", ia, 0, .064, .174, .815, .137, .392, .019), e.box("enamel", C0, 0, 1.88, .311, .238, .72, .078, .017), e.block(0, .163, .79, .394, -.3, t), e.block(0, .495, .189, .23, -.3, 2.117), C1(e.at(0, 1.88, .35))
}

function Dd(e) {
    const s = e.compact ? 10 : 18;
    e.block(0, .158, .91, .232, -.49, .56), e.box("satin", Me, 0, .275, .073, .153, .209, .032, .014);
    for (const i of [-.05, .05])
        for (const c of [.211, .34]) e.rod("metal", ne, [i, c, .089], [i, c, .102], .009, 8);
    e.tube("chrome", ne, [
        [0, .235, .084],
        [0, .226, .174],
        [0, .229, .24],
        [0, .258, .256]
    ], .017, 12, 7);
    const a = e.at(0, 0, .171, 0, .041, .077);

    function r(i, c, l, f, h) {
        a.patch("linen", l, h, s, (d, m) => {
            const p = i + (c - i) * d,
                u = -q * m,
                v = .0018 * mt(23 * p + mt(8 * u)) + .001 * yt(42 * p - 2 * u),
                b = .323 + (.084 + f + v) * yt(u);
            return [b * mt(p), b * yt(p), (.067 + f + v) * mt(u), .323 * p, -.074 * u]
        }, {
            rough: .46
        })
    }
    r(0, q, 15392700, 0, e.compact ? 44 : 80);
    for (const i of y) a.torus("linen", 12100988, 0, 0, 0, .323 + i * .084, .0027, e.compact ? 40 : 72, 5);
    for (let i = 0; i < 4; i++) {
        const c = i * w + .22;
        if (r(c - .206, c + .206, 13121570, .004, e.compact ? 5 : 10), !e.compact)
            for (const f of y) {
                const h = c + f * .193;
                r(h - .005, h + .005, 15058847, .0055, 1)
            }
        const l = a.at(0, 0, 0, 0, 0, -c);
        l.box("varnish", 8733223, 0, .414, 0, .037, .053, .041, .006);
        for (const f of y) l.rod("metal", ne, [f * .018, .428, 0], [f * .026, .428, 0], .014, 10)
    }
    const o = [];
    for (let i = 0; i < 40; i++) {
        const c = Et * i / 20 + .22,
            l = mt(2 * c - .44) ** 2,
            f = .428 + .061 * l;
        o.push([f * mt(c), f * yt(c) - .038 * l, .013 * mt(4 * c)])
    }
    a.tube("linen", 12952694, o, .011, e.compact ? 48 : 100, e.compact ? 5 : 8, !0)
}

function Id(e) {
    e.box("satin", Me, 0, 0, .07, 1.46, .32, .036, .016), e.box("rubber", $n, 0, 0, .092, 1.389, .265, .015);
    for (let t = -3; t <= 3; t++) e.at(0, t * .035, .103, 0, -.42).box("satin", t === 3 ? ne : cn, 0, 0, 0, 1.385, .026, .022);
    for (const t of y) {
        e.box("metal", ne, t * .473, 0, .12, .014, .29, .023, .004);
        for (const n of [-.128, .128]) e.rod("metal", ne, [t * .703, n, .088], [t * .703, n, .097], .009, 7)
    }
}

function Od(e) {
    const t = e.compact ? 36 : 72,
        n = 11370576,
        s = 1521218,
        a = 2777700,
        r = {
            fx: 148,
            rough: .239
        };

    function o(i, c, l, f = .006) {
        Ut(e, "metro", l, 0, 0, -w, w, i, [
            [0, f],
            [c - i, f]
        ], t, r)
    }
    for (let i = -10; i <= 10; i++) {
        const c = i * Et / 22,
            l = c - Et / 44,
            f = c + Et / 44,
            h = .978,
            d = (i % 2 ? 2.87 : 3.69) + .29 * yt(c * 4),
            m = d * mt(c),
            p = d * yt(c);
        for (const v of y) {
            const b = v > 0 ? f : l;
            e.patch("metro", v > 0 ? a : s, 3, 1, (g, x) => {
                const k = v > 0 ? g : 1 - g,
                    S = c + k * (b - c),
                    L = h * mt(S),
                    z = h * yt(S),
                    T = m - k * .53 * mt(b),
                    P = p - k * .53 * yt(b);
                return [L + x * (T - L), z + x * (P - z), .005, g * .17, x * (d - h)]
            }, r)
        }
        const u = d - h;
        e.at(0, 0, 0, 0, 0, -c).box("satin", i % 2 ? Me : ne, 0, h + u / 2, .009, .018, u, .012), !(i % 2) && e.at(m, p, .01, 0, 0, -c + Et / 4).box("metal", ne, 0, 0, 0, .079, .079, .017, .004)
    }
    o(.014, .468, 12355152), o(.468, .498, 14728832), o(.498, .613, s), o(.613, .649, n), o(.649, .77, a), o(.77, .892, s), o(.892, .985, 6853252);
    for (const i of [.019, .506, .781, .986]) Ut(e, "metal", ne, 0, 0, -w, w, i, [
        [-.012, .005],
        [-.008, .022],
        [.004, .026],
        [.012, .006]
    ], t);
    for (const i of y) {
        for (let c = 0; c < 5; c++) {
            const l = c * .55,
                f = 4.28 - l;
            e.box("metal", c === 0 ? ne : Me, i * (.044 + f * .5), -.028 - .092 * c, .012, f, .029, .024, .004), e.box("metro", c % 2 ? a : s, i * (.044 + f * .5), -.073 - .092 * c, .007, f, .061, .005, 0, r)
        }
        for (const c of [.91, 3.63]) {
            const l = i * c;
            e.box("satin", Me, l, -1.492, .013, .026, 2.108, .024);
            for (let f = 0; f < 3; f++) e.at(l, -.79 - .146 * f, .019, 0, 0, Et / 4).box("metal", f === 0 ? ne : Me, 0, 0, 0, .092, .092, .024, .007)
        }
    }
}

function Vd(e, t) {
    const s = e.compact ? 36 : 72,
        a = e.at(0, 0, .028);
    Ut(a, "enamel", C0, 0, 2.48, -w, w, t, [
        [-.34, .002],
        [-.34, .173],
        [-.318, .241],
        [-.29, .258],
        [.296, .258],
        [.332, .214],
        [.34, .025]
    ], s);
    const r = e.compact ? 24 : 48,
        o = Array.from({
            length: r + 1
        }, (f, h) => [(h / r - .5) * .592, .269 + .022 * yt(q * 6 * h / r)]);
    Ut(a, "enamel", Do, 0, 2.48, -w, w, t, o, s);
    for (const f of y) Ut(a, "metal", wt, 0, 2.48, -w, w, t + f * .3, [
        [-.016, .24],
        [-.011, .276],
        [.006, .285],
        [.017, .271],
        [.024, .241]
    ], s);
    const i = t - .271,
        c = (f, h) => [f, h, .0255, f + t, h],
        l = 2.48 - .006;
    a.patch("metro", 2443594, s, 1, (f, h) => {
        const d = Et * (f - .5);
        return c(i * mt(d), l + (.006 + i * yt(d)) * h)
    }, {
        rough: .231
    });
    for (const [f, h] of [
            [-i, -.495 - .636],
            [-.495 + .675, i]
        ]) a.patch("metro", 2443594, 1, 1, (d, m) => c(f + (h - f) * d, m * l), {
        rough: .231
    });
    Od(a.at(-.495, 3.06, .0255)), Ut(a, "metal", Me, 0, 2.48, -w, w, t, [
        [-.381, .027],
        [-.381, .067],
        [-.373, .074],
        [-.312, .074],
        [-.3, .025]
    ], s), Ut(a, "chrome", ne, 0, 2.48, -w, w, t, [
        [-.376, .073],
        [-.37, .081],
        [-.359, .073]
    ], s);
    for (const f of y) a.box("metal", Me, f * (t - .349), 2.48 / 2, .052, .064, 2.48, .048, .008)
}

function Bd(e) {
    e.box("metro", 9090728, 0, 1.283, -1.181, 1.64, 2.65, .11), e.box("metro", 13095879, 0, 1.992, -1.114, 1.593, 1.47, .042), e.box("enamel", ia, 0, 1.258, -1.084, 1.6, .057, .034), e.box("satin", 10856090, 0, 1.222, -1.067, 1.6, .013, .038);
    for (const t of y) e.box("metro", 9022371, t * .811, 1.306, -.548, .115, 2.612, 1.31), e.box("paint", 2441529, t * .701, 1.301, -.006, .121, 2.548, .262);
    e.box("tile", 6126967, 0, .027, -.525, 1.681, .08, 1.409), e.box("paint", 5795947, 0, 2.496, -.515, 1.682, .102, 1.374), e.box("satin", 8555648, .089, 2.325, -.317, .924, .111, .219, .009);
    for (const t of [-.276, -.352]) {
        e.rod("lamp", 14876668, [-.315, 2.237, t], [.486, 2.237, t], .023, 9, .023, {
            glow: 2.93
        });
        for (const n of y) e.box("enamel", sn, .085 + n * .41, 2.25, t, .028, .066, .059)
    }
    for (const t of [-.564, -.444]) {
        e.rod("zinc", 6453366, [t, .046, -.981], [t, 2.49, -.981], .031, 8);
        for (const n of [.466, 1.364, 2.181]) e.box("paint", ia, t, n, -1.046, .049, .058, .112), e.rod("metal", Me, [t, n - .02, -.981], [t, n + .02, -.981], .038, 8)
    }
    e.box("paint", 8427921, .59, .985, -.982, .346, .602, .189, .012), e.box("metal", cn, .489, 1.08, -.876, .042, .154, .041), e.box("paint", 3427398, .495, 1.08, -.848, .018, .118, .024)
}

function Nd(e) {
    e.block(0, .107, 1.58, .261, -.25, 2.55), Bd(e);
    for (const o of y) e.box("enamel", ia, o * .765, 1.26, .119, .165, 2.529, .134, .015), e.box("rubber", $n, o * .669, 1.208, .188, .029, 2.416, .017), e.box("paint", 1984828, o * .727, 1.234, .18, .096, 2.468, .112, .008), e.box("metal", ne, o * .707, 1.229, .236, .014, 2.448, .006), e.box("satin", Me, o * .722, .068, .234, .119, .131, .009);
    e.box("enamel", ia, 0, 2.503, .118, 1.692, .113, .126, .017), e.box("paint", 1984828, 0, 2.465, .18, 1.547, .119, .113, .009), e.box("metal", ne, 0, 2.418, .237, 1.473, .015, .006), e.box("metal", ne, 0, .013, .148, 1.384, .024, .184, .004);
    const s = e.at(0, 0, .18),
        a = (o, i, c, l) => s.box("paint", 3303765, o, i, 0, c, l, .054, .005, {
            rough: .289
        });
    a(-.536, 1.207, .249, 2.37), a(.633, 1.207, .077, 2.37), a(.092, .233, 1.017, .445), a(.092, 2.363, 1.017, .078), s.box("satin", 9274990, 0, .066, .029, 1.312, .075, .009, .004), s.box("metal", ne, 0, .109, .033, 1.305, .008, .011);
    for (const o of [.22, 1.185, 2.18]) {
        s.box("metal", Me, -.665, o, .031, .064, .145, .013, .003);
        for (let i = -1; i <= 1; i++) {
            const c = o + i * .046;
            s.rod("metal", i ? ne : Me, [-.669, c - .022, .049], [-.669, c + .022, .049], .013, 9)
        }
    }
    s.box("metal", Me, .09, .264, .029, .824, .231, .011, .004), s.box("rubber", $n, .09, .264, .036, .771, .199, .005);
    for (let o = 0; o < 7; o++) s.at(.09, .185 + .027 * o, .038, 0, .44).box("paint", 3303765, 0, 0, 0, .759, .028, .008);
    const r = s.at(.093, 1.391);
    for (const o of y) r.box("metal", ne, o * .511, 0, .029, .041, 1.928, .019, .006), r.box("rubber", $n, o * .487, 0, .021, .015, 1.866, .024), r.box("metal", ne, 0, o * .941, .029, 1.035, .041, .019, .006), r.box("rubber", $n, 0, o * .916, .021, .961, .018, .024);
    if (r.plane("glass", 9815226, 0, 0, .02, .969, 1.832, {
            rough: .139,
            alpha: .103
        }), s.box("metal", ne, .635, 1.066, .032, .047, .194, .013, .005), s.rod("satin", Me, [.635, 1.066, .036], [.635, 1.066, .055], .019, 10), s.box("rubber", $n, .635, 1.066, .056, .017, .003, .004), s.rod("metal", ne, [.635, 1.119, .045], [.635, 1.119, .114], .014, 10), s.rod("metal", ne, [.635, 1.119, .114], [.478, 1.119, .114], .013, 12, .017), s.rod("satin", Me, [.498, 1.119, .114], [.573, 1.119, .114], .017, 12), !e.compact) {
        for (let o = -5; o <= 5; o++) r.box("metal", us, o * .084, 0, .012, .0019, 1.825, .001);
        for (let o = -10; o <= 10; o++) r.box("metal", us, 0, o * .084, .012, .966, .0019, .001);
        for (const o of y)
            for (const i of [.064, .353, .64, 1.22, 1.68, 2.29]) e.rod("metal", wt, [o * .736, i, .235], [o * .736, i, .241], .0055, 7)
    }
}

function Ed(e) {
    e.block(0, .273, .93, .531, -.31, .475), e.box("enamel", C0, 0, .207, .227, .94, .42, .416, .018), e.box("metal", Me, 0, .249, .428, .809, .276, .035, .012), e.box("rubber", $n, 0, .249, .448, .765, .233, .009);
    for (let t = 0; t < 9; t++) e.at(0, .154 + t * .024, .451, 0, .631).box("metal", ne, 0, 0, 0, .756, .018, .023);
    for (const t of y) e.box("metal", cn, t * .243, .427, .279, .038, .033, .514), e.box("metal", ne, t * .382, .249, .45, .016, .25, .018);
    for (let t = 0; t < 6; t++) {
        const n = .081 + .084 * t;
        if (e.box("varnish", t % 3 ? 9921338 : 9066803, 0, .456, n, .911, .032, .074, .006, {
                rough: .272
            }), !e.compact)
            for (const s of y) e.rod("metal", wt, [s * .243, .469, n], [s * .243, .473, n], .006, 8)
    }
    e.box("enamel", sn, .8, 3.353, .176, .762, .12, .365, .022), e.box("metal", wt, .8, 3.401, .184, .789, .021, .382, .006), e.box("enamel", C0, .8, 3.46, .127, .611, .114, .281, .018), e.box("enamel", Do, .8, 3.543, .085, .457, .081, .204, .012)
}

function _d(e) {
    const t = e.compact ? 54 : 94;
    Ut(e, "enamel", C0, 0, 0, -Et, Et, 1, [
        [.041, .007],
        [.041, .053],
        [.081, .086],
        [.149, .08],
        [.17, .046],
        [.17, .011]
    ], t), Ut(e, "metal", ne, 0, 0, -Et, Et, 1, [
        [.054, .055],
        [.058, .09],
        [.074, .094],
        [.088, .074]
    ], t), Ut(e, "enamel", ia, 0, 0, -Et, Et, 1, [
        [.126, .081],
        [.128, .09],
        [.155, .091],
        [.164, .057]
    ], t);
    const n = 15;
    for (let s = 0; s < n; s++) {
        const a = (s - 7) * .179,
            r = s % 2 === 0 ? .486 : .687,
            o = e.at(0, 0, 0, 0, 0, -a);
        o.patch("enamel", s % 2 === 0 ? C0 : Do, 6, 5, (i, c) => {
            const l = 1.148 + c * r,
                f = (i - .5) * .154,
                h = .002 + .103 * mt(Et * c) ** .5 * mt(Et * i);
            return [mt(f) * l, yt(f) * l, h, f * l, l]
        }, {
            rough: .216
        }), o.patch("metal", s % 2 === 0 ? Me : wt, 4, 5, (i, c) => {
            const l = 1.148 + c * r,
                f = .003 + .122 * mt(Et * c) ** .5;
            return [(i - .5) * (.024 + .042 * c), l, f - .121 * Math.abs(2 * i - 1) ** 4, i * .032, c * r]
        }, {
            metal: .63
        })
    }
    for (const s of y) {
        for (let a = 0; a < 3; a++) {
            const r = 1.06 - .18 * a,
                o = s * (1.157 + r / 2),
                i = .062 - .123 * a;
            e.box("enamel", a === 1 ? C0 : sn, o, i, .043, r, .114, .071, .011), e.box("metal", a === 1 ? ne : Me, o, i, .081, r - .021, .028, .015, .006), e.box("chrome", wt, o + s * (r / 2 - .038), i, .084, .032, .078, .014)
        }
        e.box("metal", Me, s * .182, -1.32, .047, .041, .376, .059, .01), e.box("metal", ne, s * .244, -1.266, .041, .03, .279, .043, .01)
    }
}

function jl(e, t) {
    const n = t ? 1 : -1,
        s = e.at(0, 0, t ? na : jc, t ? 0 : Et);

    function a(r, o, i) {
        const c = 11.05 - i;
        s.box("enamel", sn, (r + o) / 2, i + c / 2, -.101, o - r, c, .202, 0, {
            rough: .33
        });
        const l = Math.round((o - r) * 4);
        s.patch("enamel", sn, l * (e.compact ? 4 : 6), 1, (f, h) => {
            const d = r + (o - r) * f,
                m = i + c * h;
            return [d, m, .013 - .012 * yt(q * l * f), d, m]
        }, {
            rough: .276
        })
    }
    t ? (a(ya, J1, K), a(J1, Xi, -.072)) : (a(-Xi, -.72, -.072), a(.72, -ya, -.072), a(-.72, .72, 2.46), Vd(s.at(.495), 5.655)), s.block(n * 2.5, -.103, 20.14, .221, -.34, 11.1);
    for (const [r, , o] of h3) o < 0 === t && Fd(s.at(r * n), r === 3.56 ? 4.93 : r === 5.16 && t ? 3.36 : 2.48);
    if (t) {
        _d(s.at(6.4, 5.45)), Ut(s, "enamel", Do, 6.4, 4.93, -w, w, 2.84, [
            [-.33, .002],
            [-.33, .122],
            [-.278, .213],
            [-.233, .28],
            [.211, .28],
            [.292, .188],
            [.324, .022]
        ], e.compact ? 32 : 56);
        for (let o = -2; o <= 2; o++) Ut(s, "enamel", o % 2 ? C0 : Do, 6.4, 4.93, -w, w, 2.84 + o * .088, [
            [-.041, .27],
            [-.035, .299],
            [0, .316],
            [.035, .299],
            [.041, .27]
        ], e.compact ? 32 : 56);
        Ut(s, "metal", ne, 6.4, 4.93, -w, w, 2.84, [
            [-.243, .269],
            [-.216, .291],
            [-.199, .291],
            [-.185, .275]
        ], e.compact ? 32 : 56), s.box("enamel", sn, 9.24, 4.18, .148, .615, 1.5, .275, .03), s.block(9.24, .132, .615, .322, 3.31, 5.8), Ed(s.at(4.36))
    } else {
        Nd(s), Dd(s.at(-2.275, 1.599));
        for (const r of y) Id(s.at(r * 2.275, .764))
    }
    for (const [r, o] of t ? [
            [J1, 7.5]
        ] : [
            [-7.5, -.763],
            [.763, 7.5]
        ]) {
        const i = o - r,
            c = (r + o) / 2;
        s.box("enamel", ia, c, .104, .063, i, .209, .057, .013), s.box("chrome", ne, c, .213, .066, i, .014, .048, .004), s.box("enamel", sn, c, .33, .057, i, .223, .047, .008), s.box("metal", Me, c, .454, .069, i, .031, .034, .009), s.box("chrome", ne, c, .46, .087, i, .007, .006)
    }
}

function bu(e) {
    jd(e.zone("canopy")), Cd(e.zone("panorama")), jl(e.zone("clockWall"), !0), jl(e.zone("entryWall"), !1)
}
const d3 = 2249029,
    Oa = 1456434,
    s1 = 2708817,
    yo = 15062976,
    zt = 12420937,
    So = 14989161,
    Dt = 8871994,
    m3 = 9588015,
    bo = 2301207,
    n1 = 8549989,
    Pa = 5327163,
    Gr = 6765863,
    Ud = [
        [10.07, 2.12, 1.94],
        [10.07, 2.12, 4.8]
    ];

function Wd(e) {
    e.box("rust", Oa, 0, 2.215, -.083, 1.499, .108, .242), e.box("zinc", Pa, 0, 2.17, -.023, 1.298, .046, .066), e.box("metal", Dt, 0, 2.188, .046, 1.356, .018, .017), e.box("rubber", bo, 0, 2.15, -.058, 1.208, .019, .031), e.box("metal", Dt, 0, .004, -.046, 1.241, .012, .358, .003);
    for (let n = 0; n < 8; n++) {
        const s = n * .041 - .19;
        e.box("satin", n % 3 === 0 ? zt : n1, 0, .011, s, 1.219, .004, .018), e.box("rubber", bo, 0, .011, s - .013, 1.219, .004, .006)
    }
    for (const n of y) {
        e.box("rust", d3, n * .671, 1.09, -.098, .128, 2.18, .238), e.box("rust", Pa, n * .671, 1.122, -.277, .128, 2.244, .156), e.box("zinc", n1, n * .687, 1.115, -.356, .032, 2.229, .008), e.box("paint", Oa, n * .638, 1.106, .031, .091, 2.212, .036, .004), e.box("metal", Dt, n * .695, 1.112, .015, .023, 2.224, .038), e.box("rubber", bo, n * .592, 1.078, -.058, .024, 2.156, .028), e.box("metal", Pa, n * .605, 1.078, -.014, .026, 2.156, .027), e.box("zinc", n1, n * .657, .089, -.038, .145, .179, .197), e.block(n * .662, -.112, .156, .392);
        for (const [s, a] of [
                [.27, .05],
                [.436, .06],
                [1.41, .037],
                [2.179, .046]
            ]) {
            const r = e.at(n * .731, s, -.282, n * w),
                o = e.compact ? 9 : 15;
            if (r.rod("rubber", bo, [0, 0, -.003], [0, 0, .013], 1.48 * a, o), r.rod("rust", m3, [0, 0, .011], [0, 0, .042], 1.42 * a, o), r.rod("satin", n1, [0, 0, .041], [0, 0, .067], 1.16 * a, o, 1.09 * a), !e.compact)
                for (let i = 0; i < 4; i++) {
                    const c = .77 + i * w,
                        l = Math.cos(c) * 1.261 * a,
                        f = Math.sin(c) * 1.261 * a;
                    r.rod("metal", zt, [l, f, .04], [l, f, .052], .0059, 6)
                }
        }
        if (!e.compact)
            for (const s of [.074, .222, .672, 1.06, 1.655, 2.103]) e.rod("metal", zt, [n * .687, s, -.359], [n * .687, s, -.364], .0067, 6), e.rod("metal", Dt, [n * .675, s, .047], [n * .675, s, .051], .0049, 8)
    }
    const t = e.at(.593, 1.018, .018, -w);
    t.box("metal", zt, 0, -.037, .002, .046, .202, .006);
    for (const n of [0, -.084]) t.box("rubber", bo, 0, n, .0055, .017, .033, .002)
}

function Gd(e, t) {
    const n = e.compact ? 9 : 18;
    e.box("rubber", bo, 0, -.034, 0, .057, .229, .004), e.box("metal", zt, 0, -.034, .004, .054, .226, .008, .0037), e.at(0, 0, 0, 0, w).lathe("metal", zt, 0, 0, 0, [
        [.023, .007],
        [.024, .01],
        [.021, .014],
        [.016, .015],
        [.014, .021],
        [.012, .024],
        [.012, .049],
        [.014, .056],
        [.014, .061]
    ], n), e.rod("satin", Dt, [0, -.082, .006], [0, -.082, .012], .013, n), e.rod("rubber", bo, [0, -.08, .012], [0, -.08, .0135], .0045, n), e.box("rubber", bo, 0, -.087, .0127, .005, .012, .0016);
    for (const a of [.061, -.13]) e.rod("metal", Dt, [0, a, .008], [0, a, .0097], .004, 9), e.at(0, a, .01, 0, 0, .729 + a * 14).box("rubber", bo, 0, 0, 0, .0062, .0011, 5e-4);
    e.ball("metal", So, 0, 0, .061, .0139, .0138, .014, n);
    const s = e.at(0, 0, .061, 0, 0, t * (w + .025));
    if (s.lathe("metal", So, 0, 0, 0, [
            [.011, 0],
            [.012, .016],
            [.01, .025],
            [.01, .046],
            [.012, .105],
            [.012, .131],
            [.01, .136],
            [.005, .14],
            [3e-4, .141]
        ], n, {
            rough: .148
        }), !e.compact)
        for (const a of [.111, .115, .128]) s.rod("metal", zt, [0, a, 0], [0, a + .0014, 0], .0123, n)
}

function Yd(e, t, n) {
    const s = i0(t);
    for (let a = 0; a < (e.compact ? 12 : 39); a++) {
        const r = a % 3 !== 0,
            o = n * ((r ? .566 : -.566) + (s() - .5) * .023),
            i = .087 + Math.pow(s(), 2) * 1.94,
            c = .003 + s() * .008,
            l = .007 + s() * .058;
        e.patch("rust", a % 2 ? m3 : Pa, 1, 5, (f, h) => [o + c * (f - .5) * (.185 + s()), i + l * h, .0246, f * c, l * h])
    }
    if (!e.compact)
        for (let a = 0; a < 5; a++) {
            const r = .056 + s() * .018;
            e.patch("satin", a % 2 ? 6648415 : Pa, 8, 1, (o, i) => {
                const c = o * .82 - .41 + a * .05,
                    l = r + i * 92e-5;
                return [n * .499 + l * Math.sin(c), .936 - l * Math.cos(c), .0245, o * .08, i * .001]
            })
        }
}

function Rl(e, t) {
    Wd(e);
    const n = e.at(-.599, 0, .058, t ? -1.499 : -1.473);
    n.box("paint", t ? 2444354 : d3, .59, 1.082, 0, 1.172, 2.122, .048, .006, {
        rough: .263
    }), n.block(.59, 0, 1.175, .073);
    for (const a of y) {
        const r = n.at(.59, 0, 0, a < 0 ? Math.PI : 0);
        if (Gd(r.at(a * .499, 1.018, .024), a), Yd(r, (t ? 76 : 120) + a, a), r.box("rust", Pa, 0, .048, .025, 1.16, .048, .003), r.box("satin", n1, 0, .075, .026, 1.16, .005, .004), !e.compact)
            for (let o = 0; o < 6; o++) r.rod("metal", n1, [o * .221 - .552, .049, .026], [o * .221 - .552, .049, .029], .004, 7)
    }
    const s = n.at(1.176, 1.018, 0, w);
    s.box("metal", Dt, 0, -.037, .002, .036, .207, .004), s.box("metal", So, 0, 0, .008, .014, .029, .014, .003), s.box("zinc", Pa, 0, -.083, .005, .013, .028, .004);
    for (const a of [.217, 1.2, 1.948]) {
        e.box("metal", Dt, -.629, a, .052, .066, .124, .006), n.box("metal", Dt, .027, a, -.024, .061, .124, .007);
        for (const r of [-1, 0, 1]) e.rod("metal", r === 0 ? Dt : zt, [-.599, a + .042 * r - .02, .058], [-.599, a + .042 * r + .02, .058], .012, 10)
    }
}

function Hd(e) {
    const t = (s, a, r, o, i = o) => {
        e.ball("glass", 13889510, s, a, r, o, i, o, e.compact ? 10 : 18, {
            fx: 112
        })
    };
    for (const [s, a, r, o] of [
            [.002, .085, -.002, .006],
            [.01, .207, .007, .016],
            [-.011, .374, .014, .023],
            [-.076, .495, .031, .008],
            [-.084, .602, .067, .015],
            [-.021, .699, .042, .019],
            [-.1, .828, .139, .009]
        ]) t(s, a, r, o, o * (1 + .066 * Math.sin(23 * a)));
    e.lathe("glass", 13889510, 0, 0, 0, [
        [.036, 0],
        [.017, .002],
        [.009, .008],
        [.005, .023],
        [.003, .044],
        [.006, .053],
        [.005, .058],
        [1e-4, .061]
    ], e.compact ? 10 : 16, {
        fx: 112
    });
    const n = i0(414);
    for (let s = 0; s < (e.compact ? 5 : 13); s++) {
        const a = q * n(),
            r = .018 + .056 * n();
        t(Math.sin(a) * r, .002 + n() * .021, Math.cos(a) * r, .0016 + n() * .0031)
    }
}

function Kd(e) {
    e.box("faience", s1, 1.6, 1.61, 0, 1.161, 3.22, .174), e.block(1.6, 0, 1.161, .174), e.box("metro", s1, -1.089, 1.61, 0, .151, 3.22, .193), e.block(-1.089, 0, .151, .193), e.box("faience", yo, .507, 3.123, 0, 3.346, .22, .184), e.box("metal", Dt, .507, 3.018, 0, 3.345, .035, .193), e.box("metal", Dt, 0, 2.481, 0, 2.048, .145, .179), e.box("lamp", 11920606, 0, 2.776, 0, 2.034, .487, .037, 0, {
        glow: .85
    });
    for (const n of y) {
        const s = e.at(0, 2.533, .021 * n, n < 0 ? Math.PI : 0);
        for (let a = -4; a <= 4; a++) {
            const r = a * .305,
                o = Math.sin(r),
                i = Math.cos(r),
                c = Math.min(.48 / i, 1.012 / Math.max(.001, Math.abs(o)));
            s.rod("metal", Dt, [0, 0, .006], [o * c, i * c, .006], .008, 6)
        }
        for (const a of [.157, .336]) {
            const r = e.compact ? 17 : 28;
            s.patch("metal", zt, r, 4, (o, i) => {
                const c = Math.PI * o,
                    l = q * i,
                    f = a + .009 * Math.sin(l);
                return [f * Math.cos(c), f * Math.sin(c), .022 + .009 * Math.cos(l), o * a * Math.PI, .056 * i]
            })
        }
        s.rod("metal", zt, [0, 0, 0], [0, 0, .033], .103, 20), e.box("enamel", s1, 0, 2.478, .09 * n, 2.012, .089, .015), e.box("metal", So, 0, 2.418, .092 * n, 2.012, .012, .019), e.box("enamel", Oa, 1.605, .104, .088 * n, 1.127, .207, .042);
        for (const a of [.209, .927, 1.431]) e.box("metal", zt, 1.605, a, .092 * n, 1.127, .014, .026);
        for (let a = -1; a <= 1; a++) e.box("enamel", Oa, 1.582 + .09 * a, 2.218, .087 * n, .027, 1.53, .028)
    }
    for (const n of y) {
        e.box("metal", Dt, n * 1.015, 1.506, 0, .047, 3.005, .211, .006);
        for (const s of y) e.box("metal", So, n * 1.015, 1.504, .107 * s, .012, 3.009, .006), e.box("metal", Dt, n * 1.016, .108, .101 * s, .087, .211, .033)
    }
    const t = e.at(1.505, .963, .092);
    t.tube("metal", So, [
        [-.367, 0, 0],
        [-.367, 0, .088],
        [-.32, 0, .129],
        [0, 0, .129],
        [.32, 0, .129],
        [.367, 0, .088],
        [.367, 0, 0]
    ], .022, e.compact ? 11 : 22, 10);
    for (const n of y) t.rod("metal", zt, [n * .367, 0, 0], [n * .367, 0, .028], .051, 14)
}

function Al(e) {
    e.box("metro", s1, 0, .72, -.03, 4.91, 1.44, .06), e.box("faience", yo, 0, 2.335, -.03, 4.91, 1.79, .06), e.box("enamel", Oa, 0, .073, .004, 4.91, .144, .018), e.box("metal", Dt, 0, .148, .016, 4.91, .01, .009), e.box("metal", So, 0, 1.413, .008, 4.91, .018, .017), e.box("enamel", Oa, 0, 1.451, .006, 4.91, .047, .023), e.box("enamel", yo, 0, 2.992, .022, 4.91, .092, .048), e.box("metal", zt, 0, 2.937, .027, 4.91, .013, .058), e.box("faience", yo, 0, 3.119, .062, 4.91, .218, .136);
    for (const t of y) {
        const n = e.at(1.427 * t, 0, 0);
        for (let s = -1; s <= 1; s++) n.rod("enamel", yo, [.079 * s, 1.472, 0], [.079 * s, 2.945, 0], .037, e.compact ? 7 : 13);
        for (const s of [1.497, 2.914]) n.box("metal", zt, 0, s, .022, .253, .027, .049)
    }
}

function $l(e) {
    e.box("metal", Dt, 0, 0, .021, .14, .573, .042, .003), e.rod("lamp", 16764303, [0, -.176, .15], [0, .176, .15], .065, 16, .065, {
        glow: 3.1
    });
    for (const t of y) {
        e.box("metal", zt, 0, t * .187, .096, .046, .025, .127), e.rod("metal", zt, [0, t * .174, .15], [0, t * .208, .15], .076, 16, .071), e.rod("metal", Dt, [0, t * .206, .15], [0, t * .217, .15], .058, 16, .036);
        for (const n of [.647, 1.641]) {
            const s = Math.sin(n) * t * .065,
                a = .15 + .065 * Math.cos(n);
            e.rod("metal", zt, [s, -.175, a], [s, .175, a], .004, 6)
        }
    }
}

function Zd(e) {
    e.box("varnish", Gr, 0, .864, .044, 1.49, 1.452, .067), e.block(0, .226, 1.496, .419);
    for (const n of [-.734, -.244, .244, .734]) e.box("varnish", Gr, n, .858, .23, .038, 1.442, .402), e.box("metal", zt, n, .861, .434, .009, 1.416, .009), e.rod("metal", Dt, [n, .006, .341], [n, .172, .341], .021, 8), e.rod("metal", zt, [n, 0, .341], [n, .055, .341], .033, 10);
    for (const n of [.165, .623, 1.081, 1.539]) e.box("oak", 8145192, 0, n, .221, 1.494, .034, .428), e.box("varnish", Gr, 0, n, .439, 1.501, .044, .029, .005);
    e.box("granite", yo, 0, 1.599, .233, 1.547, .054, .45, .012);
    const t = i0(4281);
    for (let n = 0; n < 9; n++) {
        const s = [3, 0, 2, 4, 3, 1, 2, 1, 3][n],
            a = n % 3 === 2 ? 10859175 : 15194557;
        for (let r = 0; r < s; r++) {
            const o = (n % 3 - 1) * .49 + .04 * (t() - .5),
                i = .185 + Math.floor(n / 3) * .458 + .092 * r,
                c = e.at(o, i, .266 + t() * .037, (t() - .5) * .113);
            c.box("terry", a, 0, .045, 0, .387, .093, .28, .029);
            for (const l of y) c.box("linen", n % 3 === 2 ? 14999245 : 12565417, l * .134, .043, .141, .017, .066, .005), c.rod("terry", a, [-.171, .045 + l * .021, .131], [.171, .045 + l * .021, .131], .018, e.compact ? 6 : 10)
        }
    }
    Ns(e.at(-.136, 1.615, .432, .063), .321, .672, 15196626, "terry", 83)
}

function Xd(e) {
    const t = e.at(12.5, 0, 3.38, -w);
    for (const [r, o] of [
            [-1.73, -.66],
            [.66, 1.62]
        ]) t.box("metro", s1, (r + o) / 2, 1.115, -.052, o - r, 2.23, .104), t.block((r + o) / 2, -.052, o - r, .104);
    t.box("tile", yo, -.055, 2.73, -.052, 3.35, 1, .104), e.box("metro", s1, 10.025, 1.615, 1.698, 4.95, 3.23, .095);
    const n = e.at(8.385, 0, 1.651, Math.PI);
    n.box("enamel", Oa, 0, .089, .008, 1.654, .178, .026), n.box("metal", zt, 0, .18, .013, 1.657, .011, .028), n.box("faience", yo, 0, 2.34, .014, 1.649, 1.733, .032), n.box("metal", So, 0, 1.431, .014, 1.657, .013, .026), n.box("metal", zt, 0, 1.467, .02, 1.657, .025, .038);
    for (const r of y) {
        n.box("metal", zt, .783 * r, 1.573, .029, .018, 3.146, .016);
        for (let o = -1; o <= 1; o++) {
            const i = .655 * r + .043 * o;
            n.rod("enamel", yo, [i, 1.474, .03], [i, 3.168, .03], .02, e.compact ? 6 : 11)
        }
    }
    const s = n.at(.783, 0, .03);
    s.rod("metal", Dt, [0, .006, 0], [0, 3.172, 0], .041, e.compact ? 9 : 16);
    for (const r of [.093, 1.444, 3.026]) s.rod("metal", zt, [0, r - .055, 0], [0, r + .055, 0], .049, e.compact ? 9 : 16);
    e.block(10.025, 1.72, 4.95, .167), Al(e.at(10.045, 0, 1.8)), Al(e.at(10.045, 0, 4.95, Math.PI)), $l(e.at(10.07, 2.12, 1.8)), $l(e.at(10.07, 2.12, 4.95, Math.PI));
    const a = e.at(8.74, 1.52, 1.836);
    a.box("varnish", Gr, 0, 0, 0, 1.28, .102, .024, .007);
    for (const r of [-2, -1, 0, 1, 2]) {
        const o = a.at(.251 * r);
        o.rod("metal", Dt, [0, 0, .011], [0, 0, .019], .026, 12), o.rod("metal", zt, [0, 0, .019], [0, .016, .094], .009, 10), o.ball("metal", So, 0, .019, .094, .013, .013, .013, 10)
    }
    Ns(a.at(.251, .012, .041), .48, .892, 13470501, "terry", 97), Zd(e.at(10.07, 0, 4.95, Math.PI)), Kd(e.at(7.68, 0, 2.81, -w))
}

function xu(e) {
    const t = e.zone("threshold");
    Xd(t), Rl(t.at(12.5, 0, 3.38, -w), !1), Rl(t.at(12.5, 0, -18.12, -w), !0), Hd(t.at(13.42, .003, 3.48))
}
const {
    cos: Mn,
    sin: Io,
    abs: bi,
    max: Qd
} = Math, er = 16.19, mo = -24.04, rn = 12.68, An = 20.7, g0 = 18.88, _0 = -28.5, U0 = -19.6, V0 = 3.23, w0 = 15918542, Xo = 16445656, Jd = 14269314, Vn = 15580786, Xt = 12091463, Ft = 14197845, wa = 7623734, Yr = 1976359, _s = 5150608, q1 = 1662057, vs = 1588295, e5 = 8895920, ln = {
    size: 1,
    fx: 148,
    rough: .18
}, p3 = {
    size: 1,
    fx: 102,
    rough: .17
}, u3 = [14.39, 17.99].flatMap(e => [-26.7, -21.38].map(t => [e, 2.87, t]));

function vn(e, t, n, s, a, r = {}) {
    const o = a.length - 1,
        i = [0];
    for (let c = 1; c <= o; c++) {
        const [l, f] = a[c], [h, d] = a[c - 1];
        i.push(i[c - 1] + Math.hypot(l - h, f - d))
    }
    e.patch(t, n, s, o, (c, l) => {
        const f = Math.round(l * o),
            [h, d] = a[f],
            m = q * c;
        return [h * Mn(m), d, h * Io(m), a[0][0] * m, i[f]]
    }, r)
}

function t5(e, t, n, s) {
    for (const [a, r, o, i] of s) e.patch(a, r, t, 1, (c, l) => {
        const f = q * c,
            h = l ? o : n,
            d = typeof h == "number" ? h : h(f),
            m = d * Mn(f),
            p = d * Io(f);
        return [m, 0, p, er + m, -mo - p]
    }, i), n = o
}

function n5(e, t) {
    e.at(0, -.06, 0, 0, -w).mesh("window", 15136749, new P2(1.74, t), 0, 0, 0, 1, 1, 1, {
        fx: 150,
        size: 0
    }), vn(e, "rubber", Yr, t, [
        [1.697, -.061],
        [1.697, -.048],
        [1.737, -.048],
        [1.743, -.029]
    ]), vn(e, "chrome", Vn, t, [
        [1.704, -.049],
        [1.705, -.043],
        [1.715, -.04],
        [1.719, -.048]
    ]), vn(e, "metal", Xt, t, [
        [1.729, -.048],
        [1.729, -.028],
        [1.746, -.021],
        [1.764, -.02],
        [1.771, -.014],
        [1.847, -.014],
        [1.858, -.009],
        [1.868, -.009]
    ]), vn(e, "chrome", Ft, t, [
        [1.868, -.009],
        [1.874, -.002],
        [1.892, -.002],
        [1.896, -.031]
    ]);
    for (let o = 0; o < 32; o++) {
        const i = e.at(0, 0, 0, o * q / 32);
        i.box("metal", wa, 1.693, -.047, 0, .084, .012, .061), i.box("metal", Ft, 1.694, -.039, 0, .072, .007, .045), i.rod("metal", wa, [1.806, -.015, 0], [1.806, -.01, 0], .023, e.compact ? 8 : 14), i.rod("metal", Vn, [1.806, -.01, 0], [1.806, -.004, 0], .019, 8, .016), e.compact || (i.at(1.806, -.004, 0, o * 2.3).box("rubber", Yr, 0, 0, 0, .022, .001, .004), i.rod("satin", Xt, [1.671, -.036, 0], [1.671, -.033, 0], .009, 8))
    }
    vn(e, "rubber", Yr, t, [
        [1.895, -.029],
        [1.896, -.05],
        [2.014, -.05],
        [2.015, -.005]
    ]);
    for (const o of [1.936, 1.974]) vn(e, "metal", wa, t, [
        [o, -.021],
        [o, -.008],
        [o + .006, -.008]
    ]);
    const n = e.compact ? 192 : 352;
    for (let o = 0; o < n; o++) {
        const i = q * o / n,
            c = o % (n / 16) === 0 ? .022 : .012,
            l = e.at(0, 0, 0, i);
        e.compact ? l.patch("satin", Xt, 1, 3, (f, h) => [1.894 + .122 * f, h === 0 || h === 1 ? -.029 : -.005, h < .5 ? .82 * c : -.82 * c, .122 * f, h * .064]) : l.patch("metal", o % 11 ? Xt : Ft, 1, 4, (f, h) => {
            const d = bi(h - .5),
                m = h === .5 ? 0 : Math.sign(.5 - h) * c / 2;
            return [1.894 + .122 * f, d > .4 ? -.03 : d > .1 ? -.005 : -.003, m, .122 * f, h * .04]
        })
    }
    vn(e, "metal", Ft, t, [
        [2.009, -.035],
        [2.009, -.006],
        [2.014, 0],
        [2.039, 0]
    ]);
    const s = o => (.5 - .5 * Mn(16 * o)) ** 1.85,
        a = o => .052 * (.5 - .5 * Mn(48 * o)),
        r = o => 2.142 + .175 * s(o) + a(o);
    t5(e, t, 2.039, [
        ["tile", vs, 2.07, ln],
        ["metal", Vn, 2.082],
        ["tile", _s, o => 2.104 + .079 * s(o) + .38 * a(o), ln],
        ["tile", q1, r, ln],
        ["metal", Ft, o => r(o) + .012],
        ["granite", w0, 2.4],
        ["tile", vs, 2.432, ln],
        ["metal", Ft, 2.445],
        ["granite", 14272429, o => 2.52 / Qd(bi(Mn(o)), bi(Io(o))), p3]
    ])
}

function o5(e) {
    const t = e.compact ? 96 : 288;
    n5(e.at(er, 0, mo), t);

    function n(s, a, r, o) {
        e.at((s + a) / 2, 0, (r + o) / 2, 0, -w).plane("granite", 14272429, 0, 0, 0, a - s, o - r, {
            ...p3,
            ox: s,
            oy: -o
        })
    }
    n(rn, g0, _0, mo - 2.52), n(rn, g0, mo + 2.52, U0), n(rn, er - 2.52, mo - 2.52, mo + 2.52), n(er + 2.52, g0, mo - 2.52, mo + 2.52), e.box("tile", _s, (g0 + An) / 2, -.071, (_0 + U0) / 2, An - g0, .1, U0 - _0, 0, ln), e.box("metal", Xt, g0 + .004, -.016, (_0 + U0) / 2, .008, .032, U0 - _0);
    for (const s of y) {
        const a = s < 0 ? _0 : U0;
        for (const [r, o, i] of [
                [.19, .012, Ft],
                [.244, .088, q1],
                [.299, .007, Xt]
            ]) e.box(i === q1 ? "tile" : "metal", i, (g0 + rn) / 2, 0, a - s * r, g0 - rn, .002, o, 0, ln)
    }
}

function a5(e) {
    const t = e.compact ? 16 : 36;
    e.lathe("metal", Xt, 0, 0, 0, [
        [.065, .131],
        [.097, .167],
        [.098, .224],
        [.182, .254],
        [.193, .262],
        [.197, .299],
        [.262, .318],
        [.264, .368]
    ], t);
    for (const [n, s] of [
            [.273, .34],
            [.108, .193],
            [.191, .269]
        ]) e.lathe("chrome", Vn, 0, 0, 0, [
        [n - .018, s - .01],
        [n, s],
        [n, s + .013]
    ], t);
    e.lathe("lamp", 16767648, 0, 0, 0, [
        [.049, -.154],
        [.167, -.131],
        [.228, -.094],
        [.247, -.071],
        [.255, -.045],
        [.256, -.014]
    ], t, {
        glow: 3.35
    }), e.lathe("lamp", 16769983, 0, 0, 0, [
        [.253, -.019],
        [.267, -.004],
        [.267, .055],
        [.254, .07],
        [.242, .078],
        [.231, .1],
        [.215, .116],
        [.088, .157]
    ], t, {
        glow: 6.72
    }), e.lathe("metal", Xt, 0, 0, 0, [
        [.003, -.194],
        [.043, -.19],
        [.045, -.161],
        [.116, -.153],
        [.122, -.142],
        [.119, -.132]
    ], t);
    for (const [n, s] of [
            [-.016, .268],
            [.058, .272]
        ]) e.lathe("metal", Ft, 0, 0, 0, [
        [s - .025, n - .013],
        [s, n - .007],
        [s, n + .004],
        [s - .02, n + .009]
    ], t);
    for (let n = 0; n < 4; n++) {
        const s = e.at(0, 0, 0, n * w + w * .5);
        s.tube("metal", Xt, [
            [.04, -.176, 0],
            [.151, -.153, 0],
            [.241, -.111, 0],
            [.273, -.045, 0],
            [.273, .041, 0],
            [.214, .146, 0],
            [.095, .2, 0]
        ], .007, e.compact ? 9 : 19, 5), e.compact || s.rod("metal", Vn, [.265, .021, 0], [.284, .021, 0], .013, 8)
    }
}

function r5(e) {
    const t = V0 - .006;
    e.box("enamel", w0, (rn + An) / 2, t + .042, (_0 + U0) / 2, An - rn, .084, U0 - _0);
    const n = e.at(er, t, mo, 0, Math.PI),
        s = n.compact ? 96 : 192;
    vn(n, "enamel", Xo, s, [
        [.46, .139],
        [.486, .156],
        [.531, .157],
        [.583, .112],
        [.91, .082],
        [1.36, .049],
        [1.617, .041],
        [1.665, .071],
        [1.68, .08]
    ]), vn(n, "metal", Ft, s, [
        [1.676, .076],
        [1.69, .088],
        [1.713, .079],
        [1.73, .064]
    ]), n.patch("enamel", w0, s, 4, (a, r) => {
        const o = q * a,
            i = 1.717 + .482 * r,
            c = .065 + .047 * r - .046 * (1 - .94 * r) * (1 - Mn(32 * o)) * .5;
        return [i * Mn(o), c, i * Io(o), o * 1.9, r * .48]
    }, {
        rough: .22
    }), vn(n, "enamel", Xo, s, [
        [2.17, .097],
        [2.177, .116],
        [2.206, .129],
        [2.254, .131],
        [2.269, .124],
        [2.279, .085],
        [2.348, .073],
        [2.4, .036],
        [2.421, 0]
    ]), vn(n, "metal", Ft, s, [
        [2.267, .127],
        [2.28, .124],
        [2.284, .098],
        [2.29, .083]
    ]), vn(n, "metal", Xt, s, [
        [.233, .156],
        [.338, .177],
        [.451, .172],
        [.48, .151]
    ]), n.rod("enamel", _s, [0, .141, 0], [0, .183, 0], .337, s / 3, .33), n.lathe("metal", Ft, 0, 0, 0, [
        [.333, .161],
        [.34, .177],
        [.332, .193],
        [.316, .196],
        [.301, .179]
    ], s / 2), n.lathe("enamel", Xo, 0, 0, 0, [
        [.166, .18],
        [.162, .228],
        [.135, .25],
        [.054, .277]
    ], s / 2), n.rod("metal", Xt, [0, .269, 0], [0, .293, 0], .07, 16, .051);
    for (let a = 0; a < 16; a++) {
        const r = n.at(0, 0, 0, a * q / 16);
        r.patch("enamel", Xo, 4, 5, (o, i) => {
            const [c, l] = [
                [.498, .151],
                [.583, .112],
                [.91, .082],
                [1.36, .049],
                [1.617, .041],
                [1.68, .08]
            ][Math.round(i * 5)];
            return [c, l - .012 + Io(o * Math.PI) * (.034 + .027 * i), c * (o - .5) * .16, c, .16 * o * c]
        }), n.compact || r.tube("metal", Vn, [
            [.523, .175, 0],
            [.602, .139, 0],
            [.915, .115, 0],
            [1.36, .087, 0],
            [1.615, .084, 0],
            [1.678, .129, 0]
        ], .005, 14, 4)
    }
    for (const [a, r, o] of u3) a5(e.at(a, r, o))
}

function s5(e, t, n) {
    const s = t / (n * 2),
        a = e.compact ? 8 : 16;
    e.box("tile", vs, t / 2, 1.35, .003, t, .19, .012, 0, ln);
    for (let r = 0; r < n; r++) {
        const o = e.at(s * (2 * r + 1), 1.274, .01);
        let i = () => .007;
        for (const [c, l, f] of [
                ["enamel", Jd, () => .21],
                ["tile", _s, h => .53 + .125 * Mn(h * 8)],
                ["metal", Ft, h => .594 + .125 * Mn(h * 8)],
                ["tile", q1, () => .881],
                ["metal", Vn, () => .924]
            ]) o.patch(c, l, a, 1, (h, d) => {
            const m = Math.PI * (1 - h),
                p = s * (d ? f : i)(m),
                u = p * Mn(m),
                v = p * Io(m);
            return [u, v, .001 * Io(m), u, v]
        }, ln), i = f
    }
}

function i5(e) {
    const s = 1.3699999999999999;
    e.plane("window", 14808811, (.36 + 5.84) * .5, 2.52, -.04, 5.84 - .36, .74), e.box("granite", w0, 3.1, 2.119, .046, 5.74, .062, .296, .012), e.box("chrome", Ft, 3.1, 2.111, .191, 5.66, .013, .012);
    for (const a of y) {
        const r = 2.52 + a * .366;
        e.box("metal", wa, 3.1, r, -.016, 5.565, .056, .149), e.box("metal", Xt, 3.1, r, .053, 5.6, .081, .028), e.box("metal", Vn, 3.1, r - .031 * a, .069, 5.58, .013, .01)
    }
    for (let a = 0; a <= 4; a++) {
        const r = e.at(.36 + a * s, 2.52);
        r.box("metal", wa, 0, 0, -.018, .066, .73, .139), r.box("metal", Xt, 0, 0, .045, .094, .699, .062), r.box("metal", Ft, 0, 0, .075, .047, .655, .019);
        for (const o of y) r.box("metal", Vn, 0, o * .291, .073, .117, .03, .034), r.rod("metal", wa, [0, o * .254, .082], [0, o * .254, .099], .012, 6)
    }
    for (let a = 0; a < 4; a++) {
        const r = e.at(.36 + s * (a + .5), 2.52);
        for (const o of y) {
            r.box("rubber", Yr, 0, o * .311, -.02, s - .06, .02, .047), r.box("metal", Ft, 0, o * .302, .011, s - .056, .016, .037), r.box("metal", Xt, o * (s / 2 - .045), 0, .022, .018, .615, .045);
            for (const i of y) r.at(o * (s / 2 - .18), i * .169, .032).patch("metal", Vn, e.compact ? 6 : 12, 1, (l, f) => {
                const h = w * (o === i ? 1 - l : l),
                    d = .127 + .012 * f;
                return [o * d * Mn(h), i * d * Io(h), 0, h * .13, d]
            });
            if (!e.compact) {
                r.box("metal", Xt, o * .446, -.322, .083, .133, .072, .025), r.rod("chrome", Ft, [o * .446 - .082, -.323, .103], [o * .446 + .082, -.323, .103], .017, 10);
                for (const i of [-1, 0, 1]) r.rod("metal", wa, [o * .446 + i * .05 - .003, -.323, .103], [o * .446 + i * .05 + .003, -.323, .103], .019, 9)
            }
        }
        r.box("metal", Xt, 0, .312, .072, .193, .053, .028), r.rod("chrome", Ft, [0, .311, .08], [0, .286, .206], .017, 10), r.torus("metal", Ft, 0, .25, .206, .043, .007, e.compact ? 9 : 18, 5)
    }
}

function Cl(e) {
    const t = e.compact ? 4 : 8;
    e.box("enamel", w0, 0, 1.605, .034, .223, 3.21, .106), e.box("tile", q1, 0, .125, .058, .273, .25, .128, 0, ln);
    for (let n = -2; n <= 2; n++) e.patch("enamel", Xo, t, 1, (s, a) => {
        const r = (s - .5) * Math.PI;
        return [n * .04 + .02 * Io(r), .237 + a * 2.707, .087 + .021 * Mn(r), r * .02, a * 2.707]
    }, {
        rough: .256
    });
    for (const [n, s, a, r] of [
            [.261, .244, Xt, "metal"],
            [.304, .226, w0, "enamel"],
            [2.92, .228, Ft, "metal"],
            [2.97, .265, w0, "enamel"],
            [3.02, .312, Xo, "enamel"]
        ]) e.box(r, a, 0, n, .067, s, .049, s * .49)
}

function Fl(e, t) {
    const n = g0 - rn,
        s = (r, o, i, c, l, f) => {
            e.box("tile", l, (r + o) / 2, (i + c) / 2, -.071, o - r, c - i, .142, 0, {
                ...f,
                ox: r,
                oy: i
            })
        },
        a = t ? 0 : g0 - 17.34;
    s(a, n, 0, .145, vs, ln), s(a, n, .145, 1.269, e5, ln), s(a, n, 1.269, t ? 2.15 : V0, w0, {
        size: 1,
        rough: .2
    }), t || (s(0, g0 - 18.74, 0, V0, w0, ln), s(g0 - 18.74, a, 2.42, V0, w0)), t && (s(0, .36, 2.15, 2.89, w0), s(n - .36, n, 2.15, 2.89, w0), s(0, n, 2.89, V0, w0), i5(e)), s5(e.at(a), n - a, t ? 20 : 15);
    for (const [r, o, i, c] of [
            [.151, .015, Xt, "metal"],
            [1.231, .066, q1, "tile"],
            [1.26, .014, Ft, "metal"],
            [1.442, .012, Vn, "metal"],
            [1.478, .059, Xo, "enamel"]
        ]) e.box(c, i, (n + a) / 2, r, i === Ft ? .011 : .009, n - a, o, .025, 0, ln);
    t && Cl(e.at(.157)), Cl(e.at(n - .157)), e.box("enamel", w0, n / 2, 3.13, .047, n, .186, .108), e.box("metal", Xt, n / 2, 3.076, .104, n, .022, .021), e.box("enamel", Xo, n / 2, 3.183, .087, n, .073, .146)
}

function gu(e) {
    const t = e.zone("baths");
    o5(t), r5(t), Fl(t.at(rn, 0, _0), !0), Fl(t.at(g0, 0, U0, Math.PI), !1);
    for (const n of y) {
        const s = (n < 0 ? _0 : U0) + n * .071;
        if (t.box("tile", w0, (An + g0) / 2, V0 / 2, s, An - g0, V0, .142), n < 0) t.block((rn + An) / 2, s, An - rn, .142, -.25, V0), t.block(g0 - .157, s - n * .139, .254, .142, -.25, V0);
        else
            for (const [a, r, o] of [
                    [rn, 17.34, 0],
                    [18.74, An, 0],
                    [17.34, 18.74, 2.42]
                ]) t.block((a + r) / 2, s, r - a, .16, o - .08, V0);
        t.block(rn + .157, s - n * .139, .254, .142, -.25, V0)
    }
    t.box("tile", w0, An + .071, V0 / 2, (_0 + U0) / 2, .142, V0, U0 - _0), t.block(An + .071, (_0 + U0) / 2, .142, U0 - _0, -.25, V0)
}
const {
    sin: q0,
    cos: z0,
    PI: i1
} = Math, Kn = 15787209, ja = 16774366, Us = 3500390, dr = 5869184, Dn = 1456448, ue = 12750929, mr = 8675648, Rc = 15582338, m0 = 14013898, c1 = 9735809, Ra = 3157545, xi = 11887172, Po = {
    fx: 148,
    size: .8,
    rough: .174
}, v3 = [-27, -25, -23, -21], c5 = v3.map(e => [20.31, 2.935, e]);

function l5(e) {
    e.box("tile", 10993328, 19.79, -.0085, -23.995, 1.82, .025, 8.31, 0, {
        ...Po,
        rough: .096
    }), e.box("metal", ue, 18.9015, .002, -23.995, .045, .009, 8.31), e.box("tile", Dn, 18.98, .004, -23.995, .112, .003, 8.31, 0, Po), e.box("enamel", Kn, 19.012, .005, -23.995, .013, .003, 8.31), e.box("faience", Kn, 20.666, 1.615, -23.995, .068, 3.23, 8.31), e.box("tile", Us, 20.603, .095, -23.995, .06, .19, 8.31, 0, Po), e.box("enamel", Dn, 20.587, .192, -23.995, .095, .031, 8.31), e.block(20.64, -23.995, .12, 8.31, 0, 3.23);
    for (const [s, a, r, o] of [
            [2.942, .082, .046, dr],
            [2.977, .11, .024, Dn],
            [3.022, .154, .066, Kn],
            [3.11, .203, .11, ja],
            [3.197, .272, .066, Kn]
        ]) e.box("enamel", o, 20.686 - a * .5, s, -23.995, a, r, 8.31);
    e.box("metal", ue, 20.482, 3.153, -23.995, .026, .013, 8.31)
}

function f5(e, t) {
    e.box("tile", Us, 20.63, 1.089, 0, .038, 1.778, 1.48, 0, {
        ...Po,
        oy: t * .137
    });

    function s(o, i, c, l, f, h, d, m, p = f) {
        e.patch(h, d, m, 1, (u, v) => {
            const b = o + (i - o) * u,
                g = c + (l - c) * v;
            return [f + v * (p - f), 1.978 + g * z0(b), g * q0(b), b * l, g]
        }, h === "tile" ? Po : {})
    }
    for (let o = 0; o < 13; o++) {
        const i = i1 * (o / 13 - .5),
            c = i + i1 / 13;
        s(i, c, .043, .738, 20.611, "tile", o % 2 ? 3762532 : o === 6 ? 7709844 : dr, e.compact ? 2 : 4), o && s(i - .01, i + .01, .105, .742, 20.608, "metal", Rc, 1)
    }
    let a = 20.611;
    for (const [o, i, c, l, f] of [
            [.738, .028, 20.605, "enamel", Dn],
            [.766, .063, 20.603, "tile", Kn],
            [.829, .017, 20.601, "metal", ue],
            [.846, .056, 20.611, "tile", dr],
            [.902, .022, 20.632, "enamel", Dn]
        ]) {
        s(-w, w, o, o + i, a, l, f, e.compact ? 26 : 52, c), a = c;
        for (const h of y) e.box(l, f, Math.min(c, 20.608) + .016, 1.089, h * (o + i * .5), .032, 1.778, i, 0, l === "tile" ? Po : {})
    }
    const r = e.at(20.61, 1.978, 0);
    r.rod("metal", ue, [.01, 0, 0], [-.025, 0, 0], .128, e.compact ? 18 : 36, .12), r.rod("enamel", Dn, [-.025, 0, 0], [-.034, 0, 0], .103, e.compact ? 18 : 36);
    for (const o of y) {
        const i = o * .766;
        e.rod("metal", ue, [20.59, .201, i], [20.59, 1.978, i], .011, e.compact ? 5 : 9), e.box("enamel", Dn, 20.59, .272, o * .822, .059, .128, .206), e.box("metal", ue, 20.581, .339, o * .822, .072, .015, .213), e.box("enamel", Kn, 20.59, 1.978 - .03, o * .822, .06, .067, .208), e.box("metal", ue, 20.577, 1.978 - .072, o * .822, .079, .016, .222)
    }
    if (!e.compact) {
        const o = Array.from({
            length: 27
        }, (i, c) => {
            const l = i1 * (c / 26 - .5);
            return [20.59, 1.978 + .766 * z0(l), .766 * q0(l)]
        });
        e.tube("metal", ue, o, .011, 52, 6)
    }
    e.box("metal", mr, 20.414, 3.054, 0, .376, .039, 1.043), e.box("enamel", ja, 20.325, 3.03, 0, .193, .016, .982), e.rod("lamp", 16770232, [20.31, 2.935, -.416], [20.31, 2.935, .416], .053, 12, .053, {
        glow: 2.76
    });
    for (const o of y) e.box("metal", ue, 20.31, 2.984, .429 * o, .056, .101, .027), e.rod("metal", ue, [20.31, 2.935, .415 * o], [20.31, 2.935, .455 * o], .064, 12, .06), e.rod("satin", mr, [20.31, 2.935, .454 * o], [20.31, 2.935, .467 * o], .049, 10, .032)
}

function h5(e) {
    const t = e.compact ? 14 : 42;
    e.rod("rubber", 1515035, [0, .003, 0], [0, .0055, 0], .135, t), e.lathe("satin", ue, 0, 0, 0, [
        [.143, .004],
        [.137, .009],
        [.111, .009],
        [.109, .005]
    ], t), e.rod("metal", c1, [0, .005, 0], [0, .009, 0], .032, t);
    for (const n of [.064, .096]) e.lathe("satin", c1, 0, 0, 0, [
        [n + .006, .005],
        [n + .006, .009],
        [n, .009],
        [n, .005]
    ], t);
    for (let n = 0; n < 16; n++) {
        const s = e.at(0, 0, 0, n * q / 16);
        s.box("satin", m0, 0, .007, .071, .007, .0037, .083), !(e.compact || n % 4 !== 0) && (s.rod("satin", c1, [0, .009, .123], [0, .01, .123], .006, 7), s.box("rubber", Ra, 0, .0103, .123, .008, 7e-4, .0013))
    }
    for (let n = 0; n < 4; n++) {
        const s = e.at(0, 0, 0, n * w);
        for (const a of y) {
            const r = s.at(0, .0044, .534, a * w * .5);
            r.box("tile", Us, .09 * a, 0, 0, .216, 7e-4, .056, 0, Po), r.box("tile", Dn, .076 * a, 6e-4, -.062, .164, 7e-4, .044, 0, Po)
        }
    }
}

function d5(e) {
    const t = e.compact ? 17 : 36;
    if (e.lathe("chrome", m0, 0, 0, 0, [
            [.141, .001],
            [.154, 0],
            [.159, .004],
            [.161, .014],
            [.156, .027],
            [.138, .038],
            [.094, .052],
            [.053, .073],
            [.04, .084],
            [.035, .105],
            [.02, .11]
        ], t), e.rod("metal", ue, [0, .019, 0], [0, .027, 0], .159, t, .158), e.rod("satin", c1, [0, 0, 0], [0, .009, 0], .149, t), e.rod("metal", ue, [0, .102, 0], [0, .135, 0], .031, 8), e.rod("metal", m0, [0, -.006, 0], [0, .001, 0], .015, 10), e.box("rubber", Ra, 0, -.006, 0, .018, .001, .003), !e.compact)
        for (const n of [.026, .138]) e.lathe("chrome", m0, 0, 0, 0, [
            [n, .001],
            [n + .002, -.002],
            [n + .005, 0]
        ], 36);
    for (const [n, s] of [
            [.036, 8],
            [.064, 14],
            [.094, 20],
            [.124, 26]
        ])
        for (let a = 0; a < s; a++) {
            const r = q * (a + .5) / s,
                o = n * z0(r),
                i = n * q0(r);
            e.compact ? e.at(o, -.005, i, 0, w).plane("rubber", Ra, 0, 0, 0, .007, .007) : e.rod("rubber", Ra, [o, 5e-4, i], [o, -.005, i], .005, 6, .0032)
        }
}

function m5(e) {
    const t = e.compact ? 7 : 14,
        n = [
            [20.492, 1.104, 0],
            [20.492, 2.219, 0]
        ];
    for (let s = 0; s <= 6; s++) {
        const a = w * s / 6;
        n.push([20.322 + .17 * z0(a), 2.391 + .17 * q0(a), 0])
    }
    for (let s = 0; s <= 6; s++) {
        const a = w * (1 + s / 6);
        n.push([20.04 + .14 * z0(a), 2.421 + .14 * q0(a), 0])
    }
    n.push([19.9, 2.309, 0]), e.tube("chrome", m0, n, .023, e.compact ? 22 : 47, t), e.rod("metal", ue, [20.588, 1.978, 0], [20.498, 1.978, 0], .036, t, .021);
    for (const s of [1.204, 1.978, 2.339])
        if (e.rod("metal", ue, [20.492, s - .025, 0], [20.492, s + .025, 0], .031, t), !e.compact)
            for (const a of y) e.rod("chrome", m0, [20.492, s + a * .019, 0], [20.492, s + a * .022, 0], .033, t), e.rod("metal", mr, [20.492, s, a * .029], [20.492, s, a * .035], .009, 6);
    d5(e.at(19.9, 2.191, 0))
}

function p5(e, t, n) {
    const s = e.compact ? 6 : 16;
    e.rod("metal", ue, [.075, 0, 0], [.023, 0, 0], .042, s, .032), e.rod("chrome", m0, [.029, 0, 0], [-.014, 0, 0], .025, s), e.rod("metal", c1, [.022, 0, 0], [.002, 0, 0], .029, 6);
    const a = e.at(-.017, 0, 0, 0, n);
    for (let r = 0; r < 4; r++) {
        const o = a.at(0, 0, 0, 0, r * w);
        o.rod("chrome", m0, [0, .012, 0], [0, .054, 0], .012, s, .008), o.rod("enamel", ja, [0, .049, 0], [0, .073, 0], .011, s, .013), e.compact || o.ball("enamel", ja, 0, .072, 0, .012, .011, .012, 8)
    }
    a.rod("metal", ue, [.018, 0, 0], [-.019, 0, 0], .027, s), a.rod("enamel", ja, [-.018, 0, 0], [-.023, 0, 0], .021, s), a.rod("enamel", t < 0 ? 9976874 : 2249335, [-.023, 0, 0], [-.026, 0, 0], .012, s)
}

function u5(e, t) {
    const n = e.compact ? 7 : 14;
    e.rod("chrome", m0, [20.492, 1.086, -.189], [20.492, 1.086, .189], .033, n), e.rod("metal", ue, [20.492, 1.044, 0], [20.492, 1.156, 0], .047, n, .035), e.rod("chrome", m0, [20.492, 1.152, 0], [20.492, 1.182, 0], .037, n);
    for (const s of y) {
        const a = .181 * s;
        e.rod("metal", m0, [20.492, .025, a], [20.492, 1.073, a], .017, n), e.rod("enamel", Kn, [20.492, .004, a], [20.492, .044, a], .061, n, .031), e.rod("metal", ue, [20.492, .042, a], [20.492, .058, a], .031, n);
        for (const r of [.333, .968]) e.rod("metal", ue, [20.492, r - .035, a], [20.492, r + .035, a], .024, n), e.rod("metal", m0, [20.492, r - .015, a], [20.492, r + .015, a], .029, 6);
        for (const [r, o] of [
                [.333, .036],
                [1.086, .058]
            ]) e.rod("satin", c1, [20.614, r, a], [20.578, r, a], o, n, o * .8), e.rod("metal", m0, [20.581, r, a], [20.483, r, a], o * .53, n);
        e.rod("metal", ue, [20.492, 1.086, a - .036], [20.492, 1.086, a + .036], .045, n), p5(e.at(20.411, 1.086, a), s, t === 1 ? .47 + s * .28 : .09 * s + .037 * t)
    }
    e.block(20.488, 0, .264, .538, -.05, 1.18), m5(e)
}

function Hr(e, t) {
    return 1.876 + .202 * Math.sqrt(Math.max(0, 1 - (1 - e / t) ** 8)) + .075 * e / t
}

function v5(e, t, n) {
    const s = e.compact ? 9 : 20,
        a = 20.635 - t,
        r = t + .5 * a;
    e.block(r - .039, 0, a + .078, .156, 0, 2.17), e.box("tile", Kn, r, .558, 0, a, 1.108, .132, 0, Po), e.rod("enamel", Kn, [t, .005, 0], [t, 1.112, 0], .068, s);
    for (const [f, h, d, m] of [
            [.069, .13, .152, Dn],
            [.148, .028, .15, dr],
            [.17, .016, .142, ue],
            [.984, .032, .14, dr],
            [1.018, .036, .14, Us],
            [1.049, .016, .14, ue],
            [1.11, .077, .152, Dn]
        ]) {
        const p = m === ue ? "metal" : "enamel";
        e.box(p, m, r, f, 0, a, h, d), e.rod(p, m, [t, f - h * .5, 0], [t, f + h * .5, 0], d * .5 + .001, s)
    }
    const o = e.at(t, 0, 0);
    o.box("metal", ue, a * .5, 1.162, 0, a, .027, .054), o.box("rubber", Ra, a * .5, 1.176, 0, a, .009, .031);
    const i = Math.round(a / .043),
        c = e.compact ? 3 : 6;
    o.patch("glass", 10869199, i * c, e.compact ? 1 : 2, (f, h) => {
        const d = a * f;
        return [d, 1.17 + (Hr(d, a) - 1.17) * h, .0042 * z0(q * i * f), d, h]
    }, {
        alpha: .8,
        rough: .163
    });
    const l = Array.from({
        length: 25
    }, (f, h) => {
        const d = a * (h / 24) ** 2;
        return [d, Hr(d, a), 0]
    });
    o.tube("metal", ue, l, .022, e.compact ? 15 : 37, e.compact ? 6 : 11);
    for (const f of [0, a - .031]) {
        const h = Hr(f, a);
        o.rod("metal", ue, [f, 1.17, 0], [f, h, 0], .027, s);
        for (const d of y) o.rod("chrome", m0, [f, 1.203, .026 * d], [f, h - .034, .026 * d], .005, 5);
        for (const d of [1.197, h - .035]) o.rod("metal", mr, [f, d - .02, 0], [f, d + .02, 0], .034, s)
    }
    o.lathe("metal", ue, 0, 1.124, 0, [
        [.06, 0],
        [.06, .029],
        [.053, .04],
        [.035, .047],
        [.028, .108]
    ], s), o.ball("enamel", ja, 0, 1.89, 0, .041, .049, .041, s), o.rod("metal", Rc, [0, 1.865, 0], [0, 1.878, 0], .043, s), n === 2 && b5(o, a)
}

function b5(e, t) {
    const n = e.compact ? 15 : 31;

    function s(a, r, o) {
        const i = .155 + .442 * a + .034 * r * q0(6 * a + 1.5 * r) + .022 * o * r,
            c = Hr(i, t),
            l = 2 * a - 1,
            f = r * (o > 0 ? .638 : .953) + r ** 4 * (.061 * l - .013 * q0(a * 11)),
            h = .5 + .5 * Math.tanh(11 * (r - .82)),
            d = .032 * q0(17 * a + 2 * r + .53 * z0(4 * a + r)) + .014 * z0(33 * a + r * 3) + .008 * q0(54 * a + r * 2),
            m = .026 + .027 * r + .094 * h + (1 - Math.exp(-r * 4.5)) * d + .012 * l ** 6;
        return [i, c - f, o * m, a * .512, r]
    }
    e.patch("terry", 15325886, n, e.compact ? 4 : 8, (a, r) => {
        const [o, i, c, l] = s(a, 0, 1);
        return [o, i + c * q0(i1 * r), c * z0(i1 * r), l, -r * .124]
    }, {
        size: .311
    });
    for (const a of y) {
        const r = [
            [0, .722, 14],
            [.722, .748, 1, xi],
            [.748, .763, 1],
            [.763, .819, 2, xi],
            [.819, .849, 1],
            [.849, .861, 1, xi],
            [.861, .981, 5],
            [.981, 1, 1, 12430736]
        ];
        for (const [i, c, l, f] of r) e.patch(f ? "linen" : "terry", f ?? 15325886, n, e.compact ? Math.ceil(l * .5) : l, (h, d) => s(a > 0 ? 1 - h : h, i + d * (c - i), a), {
            size: .311
        });
        const o = Array.from({
            length: n + 1
        }, (i, c) => s(c / n, 1, a).slice(0, 3));
        e.tube("linen", 12234132, o, .0038, n, 5)
    }
}

function gi(e, t, n) {
    const s = e.compact ? 8 : 16,
        a = n ? .155 : .114;
    if (e.lathe("enamel", t, 0, 0, 0, [
            [.001, 0],
            [.033, 0],
            [.039, .005],
            [.04, .02],
            [.04, a - .026],
            [.038, a - .017],
            [.021, a - .006],
            [.02, a + .007]
        ], s, {
            rough: .109
        }), e.rod("paper", 15783335, [0, .031, 0], [0, a - .04, 0], .0408, s), !e.compact) {
        for (const r of [.037, a - .047]) e.rod("metal", ue, [0, r, 0], [0, r + .002, 0], .0412, s);
        e.rod("enamel", t, [-.037, a * .46, 0], [-.042, a * .46, 0], .014, 12), e.rod("metal", Rc, [-.042, a * .46, 0], [-.043, a * .46, 0], .008, 10)
    }
    e.rod("metal", ue, [0, a, 0], [0, a + .017, 0], .025, s), n ? (e.rod("enamel", Ra, [0, a + .017, 0], [0, a + .043, 0], .009, s), e.rod("metal", ue, [0, a + .042, 0], [0, a + .061, 0], .016, s), e.tube("metal", ue, [
        [0, a + .052, 0],
        [-.042, a + .052, 0],
        [-.055, a + .05, 0],
        [-.061, a + .042, 0]
    ], .006, e.compact ? 4 : 9, e.compact ? 5 : 8)) : e.rod("enamel", Dn, [0, a + .017, 0], [0, a + .026, 0], .024, s, .02)
}

function x5(e) {
    e.rod("metal", ue, [.108, .211, 0], [.084, .211, 0], .034, 12), e.tube("chrome", m0, [
        [.089, .211, 0],
        [0, .2, 0],
        [-.027, .207, 0],
        [-.037, .237, 0]
    ], .009, 8, 7), e.tube("linen", Kn, [
        [.002, .051, -.033],
        [-.009, .165, -.015],
        [-.011, .217, 0],
        [-.008, .167, .021],
        [.001, .046, .033]
    ], .0034, e.compact ? 9 : 18, 5);
    const t = i0(137),
        n = Array.from({
            length: 26
        }, () => [3.4 * t() - 1.7, t() * 2.22 - 1.11, .09 + .11 * t()]);

    function s(a, r) {
        const o = .094 * q0(7 * a + 4 * r) * z0(11 * r) + .043 * z0(21 * a - r) * q0(28 * r) + .063 * q0(19 * r + 3 * a);
        let i = 1 + z0(r) * o;
        for (const [c, l, f] of n) {
            const h = ((c - a) ** 2 + (l - r) ** 2) / (f * f);
            h < 1 && (i -= .125 * (1 - h) ** 2)
        }
        return [-.065 * z0(a) * z0(r) * i, .094 * q0(r) * i, .087 * q0(a) * z0(r) * i, a * .086, r * .091]
    }
    if (e.patch("sand", 15315278, e.compact ? 16 : 42, e.compact ? 10 : 26, (a, r) => s(q * (a - .5), (i1 - .005) * (r - .5)), {
            size: .108
        }), !e.compact)
        for (const [a, r, o] of n) e.patch("sand", 10446119, 5, 2, (i, c) => {
            const l = o * (.05 + .38 * c),
                [f, h, d, m, p] = s(a + l * z0(i * q), r + l * q0(i * q));
            return [f - .0044, h, d, m, p]
        }, {
            size: .112
        })
}

function g5(e, t) {
    const n = [-.516, .54, .522, -.526][t],
        s = e.at(20.5, 1.073, n);
    e.block(20.5, n, .18, .323, -.05, 1.307);
    for (const a of [.004, .068]) {
        const r = [
            [-.07, -.151],
            [-.082, -.138],
            [-.082, -.079],
            [-.082, .079],
            [-.082, .138],
            [-.07, .151],
            [.057, .151],
            [.073, .138],
            [.073, .06],
            [.073, -.06],
            [.073, -.138],
            [.057, -.151]
        ];
        s.tube("metal", ue, r.map(([o, i]) => [o, a, i]), .0055, e.compact ? 12 : 28, e.compact ? 4 : 7, !0)
    }
    for (const a of y) s.rod("metal", mr, [.114, .068, .11 * a], [.099, .068, .11 * a], .026, e.compact ? 7 : 12), s.rod("metal", ue, [.103, .068, .11 * a], [.072, .068, .11 * a], .009, 6), s.rod("metal", ue, [-.082, .003, .101 * a], [-.082, .068, .101 * a], .004, 6), s.rod("metal", ue, [.073, .003, .11 * a], [.073, .068, .11 * a], .005, 6);
    for (let a = -5; a <= 5; a++) e.compact ? s.box("metal", ue, -.004, .004, a * .026, .152, .006, .006) : s.rod("metal", ue, [-.081, .004, a * .026], [.073, .004, a * .026], .0035, 6);
    if (t === 1 && (gi(s.at(-.011, .007, -.085, .35), 10440990, !0), gi(s.at(.014, .007, .015, -.37), 4749162, !1), x5(e.at(20.505, 1.13, -.505)), e.block(20.525, -.505, .185, .177, -.05, 1.377)), t === 3 && (y5(e.at(20.517, 1.527, .528)), e.block(20.535, .53, .16, .134, -.05, 1.56)), t === 0 && gi(s.at(.002, .007, .08, -.56), 2441811, !1), t !== 2) {
        const a = s.at(-.02, .021, t === 1 ? .1 : -.066, .25);
        a.ball("pottery", t === 0 ? 8497046 : 15914429, 0, 0, 0, .046, .016, .03, e.compact ? 9 : 18, {
            rough: .28
        }), a.ball("pottery", t === 0 ? 7050883 : 15184280, 0, .015, 0, .018, .0019, .009, 8)
    }
    if (t === 1) {
        const a = e.at(19.347, .007, .452, .33);
        a.box("enamel", 7220251, 0, 0, 0, .184, .005, .015, e.compact ? 0 : .0023);
        for (let r = 0; r < 28; r++) {
            if (r === 9 || r === 10) continue;
            const o = r === 0 || r === 27 ? .0043 : .0025;
            a.box("enamel", r % 4 === 2 ? 11559729 : 8535073, r * .00652 - .088, 0, .02, o, .004, .029)
        }
    }
}

function y5(e) {
    e.rod("metal", ue, [.096, 0, 0], [.078, 0, 0], .037, 12), e.tube("chrome", m0, [
        [.085, 0, 0],
        [0, -.017, 0],
        [-.026, -.012, 0],
        [-.035, .022, 0]
    ], .009, 8, 7), e.tube("linen", 13151882, [
        [-.02, -.117, 0],
        [-.029, -.074, 0],
        [-.009, 0, 0],
        [.012, -.068, 0],
        [.011, -.117, 0]
    ], .0024, 12, 5);
    const t = e.at(0, -.104, 0, .246, -.061);
    t.box("oak", 12683598, 0, -.156, 0, .019, .323, .043, .009), t.rod("rubber", Ra, [-.01, -.014, 0], [.01, -.014, 0], .006, 8), t.ball("oak", 11892288, 0, -.32, 0, .019, .079, .049, e.compact ? 10 : 18);
    for (let n = -4; n <= 4; n++)
        for (let s = -2; s <= 2; s++) {
            const a = n * n * .046 + s * s * .155;
            if (a > 1) continue;
            const r = n * .014 - .32,
                o = (s + .25 * (n % 2)) * .014;
            t.rod("linen", a > .62 ? 12816723 : 14925443, [-.008, r, o], [-.046 + .008 * a, r, o], .006, e.compact ? 4 : 7, .0074)
        }
}

function w5(e) {
    const t = e.compact ? 8 : 12,
        n = [
            [-.32, 0, .073],
            [-.32, 0, .154],
            [-.302, 0, .184],
            [-.268, 0, .192],
            [.268, 0, .192],
            [.302, 0, .184],
            [.32, 0, .154],
            [.32, 0, .073]
        ];
    e.tube("chrome", m0, n, .021, e.compact ? 14 : 29, t);
    for (const s of y) e.rod("metal", ue, [.32 * s, 0, .066], [.32 * s, 0, .089], .057, t, .049), e.rod("enamel", ja, [.32 * s, 0, .089], [.32 * s, 0, .109], .034, t, .027)
}

function yu(e) {
    l5(e), [19.16, 19.04, 18.975, 19.04, 19.16].forEach((n, s) => v5(e.at(0, 0, -28 + s * 2), n, s));
    for (const n of [-28, -22]) w5(e.at(19.84, .882, n)), e.block(19.84, n + .143, .725, .138, -.05, .939);
    v3.forEach((n, s) => {
        const a = e.at(0, 0, n);
        f5(a, s), h5(a.at(19.9, 0, 0)), u5(a, s), g5(a, s)
    })
}
const {
    PI: uo,
    cos: a0,
    sin: p0
} = Math, Zn = 3.45, Ac = 12.68, Ws = 20.7, za = -28.5, pr = -17.5, oa = Ws - Ac, on = pr - za, vo = (Ac + Ws) / 2, tr = (za + pr) / 2, ka = oa / 2, Qa = 1.08, Cr = on / 4, ur = 16768929, Xn = 15985107, vr = 14338992, bs = 12817222, Tt = 2708045, xo = 4683115, Oo = 8955795, wo = 2241587, Ji = 2366743, Cn = 5849132, Gt = 9857085, pe = 13341776, It = 15384952, Ce = {
    rough: .179,
    metal: .73
}, $e = {
    rough: .294,
    metal: .72
}, Kr = {
    fx: 148,
    size: .754,
    rough: .214
}, b3 = [
    [14.5, 6.62, -25.53],
    [18.88, 6.62, -25.53],
    [14.5, 6.62, -20.47],
    [18.88, 6.62, -20.47]
];

function jo(e, t, n, s, a, r, o, i, c, l) {
    const f = i.length - 1;
    e.patch(t, n, c, f, (h, d) => {
        const [m, p] = i[Math.round(f * d)], u = r + h * (o - r);
        return [s + m * p0(u), a + m * a0(u), p, m * u, m + p]
    }, l)
}

function z5(e) {
    const t = e.at(vo, Zn, tr, 0, -w);
    t.box("granite", 11708049, 0, 0, -.072, oa, on, .14);
    const n = [16050642, 15656139, 16183003, 15721418, 15984590],
        s = oa / 8,
        a = on / 11;
    for (let h = 0; h < 8; h++)
        for (let d = 0; d < 11; d++) t.at((h - 3.5) * s, (d - 5) * a, 0, 0, 0, h % 2 * uo).plane("granite", n[(h * 3 + d * 7) % 5], 0, 0, 0, s - .0032, a - .0032, {
            rough: .181 + d % 3 * .007,
            size: 1.21,
            ox: .39 * d,
            oy: -.92 * h
        });

    function r(h, d, m, p, u, v) {
        function b(g, x) {
            const k = ka - x,
                S = on * .5 - x,
                L = .816 - .586 * x;
            return [
                [k - L, S],
                [k, S - L],
                [k, L - S],
                [k - L, -S],
                [L - k, -S],
                [-k, L - S],
                [-k, S - L],
                [L - k, S]
            ][g % 8]
        }
        t.patch(h, d, 8, 1, (g, x) => {
            const [k, S] = b(Math.round(g * 8), x ? m : p);
            return [k, S, u, k, S]
        }, v)
    }
    r("metal", pe, .267, .284, .001, $e), r("granite", wo, .328, .354, .001), r("tile", Tt, .354, .565, .001, Kr), r("metal", It, .396, .407, .002, Ce), r("metal", It, .512, .523, .002, Ce), r("granite", wo, .565, .591, .001), r("metal", pe, .634, .65, .001, $e);
    for (let h = 0; h < 2; h++)
        for (const d of y) {
            const m = t.at(0, 0, 0, 0, 0, h * w + (d < 0 ? uo : 0)),
                p = h ? 14 : 9,
                u = (h ? on : oa) - 2.06,
                v = (h ? ka : on * .5) - .46;
            for (let b = 0; b < p; b++) {
                const g = u * ((b + .5) / p - .5);
                m.patch("granite", b % 2 ? vr : Oo, 1, 1, (x, k) => [g + .157 * (x + k - 1), v + .044 * (k - x), .0025, x * .16, k * .044]);
                for (const x of y) m.plane("metal", pe, g + x * .222, v, .0023, .015, .101, Ce)
            }
        }
    const o = e.at(16.63, Zn, -24.07, 0, -w),
        i = 32,
        c = q / i,
        l = e.compact ? 96 : 192;

    function f(h, d, m, p, u, v) {
        jo(o, h, d, 0, 0, 0, q, [
            [m, u],
            [p, u]
        ], l, v)
    }
    f("tile", Tt, 1.995, 2.296, .001, Kr), f("granite", wo, 1.954, 1.995, .001), f("granite", wo, 2.296, 2.337, .001), f("metal", pe, 1.925, 1.939, .0015, $e), f("metal", It, 2.022, 2.036, .002, Ce), f("metal", It, 2.255, 2.269, .002, Ce), f("metal", pe, 2.353, 2.367, .0015, $e), f("metal", pe, 1.271, 1.284, .0015, $e), f("granite", xo, 1.244, 1.263, .0015);
    for (let h = 0; h < i; h++) {
        const d = c * h;
        for (const m of y) o.patch("tile", m < 0 ? Oo : 14208162, e.compact ? 3 : 6, 1, (p, u) => {
            const v = d + c * ((m > 0 ? p : p - 1) * .461),
                b = m > 0 ? p : 1 - p,
                x = 2.053 + .068 * b + u * (.185 - .181 * b * b - .068 * b * (1 - b));
            return [x * p0(v), x * a0(v), .0027, 2.14 * v, x]
        }, Kr);
        if (jo(o, "metal", It, 0, 0, d - .0032, d + .0032, [
                [2.057, .0034],
                [2.236, .0034]
            ], 1, Ce), h % 4 === 0) {
            const m = o.at(0, 0, 0, 0, 0, -d);
            for (const p of y) m.patch("granite", p < 0 ? Tt : bs, 1, 1, (u, v) => {
                const b = (u - .5) * (.132 - .129 * v) + p * (.067 - .0645 * v);
                return [b, 1.296 + .616 * v, .0018, b, v * .616]
            })
        }
    }
}

function Dl(e, t) {
    const s = -t * .7110000000000001,
        a = 4.036 - .646,
        r = t === 1 ? 0 : -w,
        o = e.compact ? 7 : 14,
        i = c => (.646 + .1) / Math.max(a0(c), Math.abs(p0(c)));
    e.patch("metal", Cn, o, 1, (c, l) => {
        const f = r + c * w,
            h = .646 + .033 + l * (i(f) - .646 - .033);
        return [s + p0(f) * h, a + a0(f) * h, .063, p0(f) * h, a0(f) * h]
    }, $e), jo(e, "metal", Gt, s, a, r, r + w, [
        [.646 - .027, .001],
        [.646 - .027, .078],
        [.646 - .01, .119],
        [.646 + .024, .119],
        [.646 + .043, .093],
        [.646 + .055, .058]
    ], o, $e), jo(e, "metal", It, s, a, r, r + w, [
        [.646 - .019, .108],
        [.646 - .009, .132],
        [.646 + .005, .134],
        [.646 + .016, .113]
    ], o, Ce);
    for (let c = 0; c < 7; c++) {
        const l = r + w * (.112 + c * .111);
        e.patch("enamel", [xo, Oo, Tt, Xn, Tt, Oo, xo][c], 2, 2, (f, h) => {
            const d = l + w * .099 * f,
                m = 1 - Math.abs(2 * f - 1),
                p = .646 + .058 + h * (i(d) - .646 - .099 + .011 * m);
            return [s + p0(d) * p, a + a0(d) * p, .073 + .032 * m + .012 * h, f * .095, p]
        })
    }
}

function k5(e) {
    e.box("rubber", Ji, 0, 2.195, .028, .146, 3.66, .053), e.box("metal", Cn, 0, 2.19, .059, .111, 3.676, .112, 0, $e);
    const t = [
        [-.059, .092],
        [-.059, .126],
        [-.041, .146],
        [-.027, .146],
        [-.018, .133],
        [.018, .133],
        [.027, .146],
        [.041, .146],
        [.059, .126],
        [.059, .092]
    ];
    e.patch("metal", Gt, t.length - 1, 1, (n, s) => {
        const [a, r] = t[Math.round(n * (t.length - 1))];
        return [a, .401 + 3.591 * s, r, a + r, s * 3.591]
    }, $e), e.box("metal", It, 0, 2.185, .136, .011, 3.534, .014, 0, Ce);
    for (const n of y) e.plane("metal", pe, n * .034, 2.19, .147, .013, 3.524, Ce), e.compact || e.rod("metal", pe, [n * .057, .43, .108], [n * .057, 3.416, .108], .008, 7, .008, Ce);
    for (const [n, s, a, r, o] of [
            [.478, .121, .176, .168, Cn],
            [.551, .022, .152, .174, pe],
            [.587, .047, .134, .153, Gt],
            [.617, .009, .13, .16, It],
            [3.317, .021, .151, .161, pe],
            [3.375, .09, .169, .164, Cn],
            [3.438, .04, .172, .171, pe],
            [3.508, .084, .122, .155, Gt]
        ]) e.box("metal", o, 0, n, r / 2 + .004, a, s, r, 0, $e);
    for (const n of [.48, 1.42, 2.43, 3.375]) {
        const s = n < .61 ? .173 : n > 3 ? .169 : .152;
        n > .61 && n < 3 && e.box("metal", Gt, 0, n, s - .006, .086, .084, .012, 0, $e);
        for (const a of y) {
            if (e.compact && n > 2) continue;
            const r = a * .026;
            e.rod("metal", pe, [r, n, s - .002], [r, n, s + .006], .008, e.compact ? 5 : 8, .0063, Ce), e.compact || e.at(r, n, s + .0063, 0, 0, a * n).plane("rubber", Ji, 0, 0, 0, .002, .009)
        }
    }
}

function Il(e, t = !1) {
    const n = e.compact ? 7 : 12;
    e.lathe("metal", Gt, 0, 0, .261, [
        [.049, .39],
        [.049, .426],
        [.041, .434],
        [.024, .451],
        [.018, .476],
        [.014, .803],
        [.021, .817],
        [.021, .852],
        [.028, .866],
        [.028, .889]
    ], n, $e);
    for (const s of [.44, .823]) {
        const a = s < .7 ? .039 : .023;
        e.rod("metal", It, [0, s - .004, .261], [0, s + .006, .261], a, n, a, Ce)
    }
    if (!e.compact) {
        t || e.at(0, .888, .261, 0, 0, -w).lathe("metal", Gt, 0, 0, 0, [
            [.027, -.041],
            [.034, -.035],
            [.034, -.023],
            [.031, -.018],
            [.031, .018],
            [.034, .023],
            [.034, .035],
            [.027, .041]
        ], 14, $e);
        for (const s of y) e.rod("metal", pe, [s * .042, .422, .261], [s * .042, .434, .261], .005, 6, .004, Ce), e.rod("metal", pe, [0, .697, .261], [s * .105, .873, .261], .008, 7, .008, Ce), e.rod("metal", Gt, [s * .105, .863, .261], [s * .105, .904, .261], .015, 7, .015, $e)
    }
}

function Ol(e, t, n, s) {
    const a = t / 2;

    function r(l) {
        return [-a + (s < 0 ? l : 0), a - (s > 0 ? l : 0)]
    }

    function o(l, f, h, d) {
        const m = h.length - 1;
        e.patch(l, f, 1, m, (p, u) => {
            const [v, b] = h[Math.round(u * m)];
            return [r(b)[p], v, b, p * t, v - b]
        }, d)
    }
    e.block(0, .157, t, .314, -.07, K - Zn), e.plane("window", 15988725, 0, 2.213, 0, t, 3.714, {
        alpha: .053
    }), o("granite", Tt, [
        [-.04, .203],
        [.065, .203],
        [.076, .182],
        [.246, .182],
        [.274, .203],
        [.322, .203]
    ]), o("metal", Gt, [
        [.017, .202],
        [.023, .214],
        [.059, .214],
        [.066, .202]
    ], $e), o("metal", It, [
        [.273, .198],
        [.277, .212],
        [.29, .212],
        [.296, .203]
    ], Ce), o("granite", Xn, [
        [.306, .194],
        [.313, .292],
        [.329, .31],
        [.385, .31],
        [.41, .282],
        [.41, 0]
    ], {
        rough: .165
    }), o("metal", pe, [
        [.34, .308],
        [.345, .314],
        [.357, .314],
        [.363, .308]
    ], Ce), o("metal", Cn, [
        [.4, .07],
        [.444, .07],
        [.467, .041],
        [.467, 0]
    ], $e);
    const i = e.compact ? 8 : 16;
    for (const [l, f, h] of [
            [.888, .029, pe],
            [.784, .009, Gt]
        ]) {
        const d = [];
        for (let m = 0; m <= i; m++) d.push([l + f * p0(m * q / i), .261 + f * a0(m * q / i)]);
        o("metal", h, d, Ce)
    }
    o("metal", Cn, [
        [4.011, 0],
        [4.011, .084],
        [4.036, .117],
        [4.143, .117],
        [4.178, .183]
    ], $e), o("metal", It, [
        [4.018, .088],
        [4.026, .128],
        [4.038, .131],
        [4.052, .094]
    ], Ce), o("metal", pe, [
        [4.106, .107],
        [4.119, .153],
        [4.147, .153],
        [4.15, .103]
    ], $e);
    for (const l of y) l !== s && (e.box("metal", Cn, l * (a - .034), 2.232, .053, .068, 3.68, .105, 0, $e), e.box("metal", pe, l * (a - .029), 2.232, .107, .018, 3.666, .026, 0, Ce));
    const c = Array.from({
        length: n + 1
    }, (l, f) => t * (f / n - .5) + (f === 0 ? .092 : f === n ? -.092 : 0));
    for (const [l, f] of c.entries()) {
        const h = e.at(f);
        k5(h), l > 0 && Dl(h, 1), l < n && Dl(h, -1);
        const d = l === n && s > 0,
            m = d ? a - .261 : l === 0 ? .154 - a : l === n ? a - .154 : f;
        if (l === 0 && s < 0 || Il(e.at(m), d), l === n) continue;
        const p = c[l + 1] - f,
            u = e.at(f + p * .5);
        Il(u);
        const v = p - .396;
        u.box("metal", Cn, 0, .171, .187, v, .153, .019, 0, $e), u.plane("rubber", Ji, 0, .168, .198, v - .056, .116);
        for (let b = -2; b <= 2; b++) u.at(0, .17 + b * .022, .201, 0, -.32).box("metal", b === 2 ? pe : Gt, 0, 0, 0, v - .061, .009, .022, 0, $e);
        for (const b of y) u.box("metal", pe, b * (v / 2 - .018), .17, .203, .015, .143, .024, 0, $e), u.box("metal", Cn, b * v * .191, .17, .206, .012, .139, .016)
    }
}

function x3(e, t, n) {
    const s = [Xn, Oo, xo, Tt, Oo, bs],
        a = .238;
    for (let i = -5; i <= 5; i++) {
        const c = i * a,
            l = Math.abs(i),
            f = 1 - l * .064;
        if (e.patch(n ? "lamp" : "enamel", s[l], 2, 3, (h, d) => {
                const m = 1 - Math.abs(2 * h - 1),
                    p = c + a * .93 * (h - .5),
                    u = t * (.094 + d * (f - .094 + .063 * m * d ** 4));
                return [u * p0(p), u * a0(p), .014 + .043 * m + .017 * d, h * .159, d * .96]
            }, n ? {
                glow: l === 0 ? .94 : .63
            } : {
                rough: .206
            }), !e.compact || !n) {
            const h = c + a * .5;
            e.rod("metal", It, [.092 * t * p0(h), .092 * t * a0(h), .033], [t * f * p0(h), t * f * a0(h), .034], .012, 6, .006, Ce)
        }
    }
    const r = .101 * t,
        o = e.compact ? 10 : 18;
    jo(e, "metal", pe, 0, 0, -w, w, [
        [r, .027],
        [r, .081],
        [r + .037, .081],
        [r + .047, .02]
    ], o, Ce), n || e.rod("metal", ur, [0, 0, .009], [0, 0, .073], r, o, r, $e)
}

function Fr(e, t, n) {
    function s(a, r, o, i) {
        const c = o.length - 1;
        e.patch(a, r, 1, c, (l, f) => {
            const [h, d] = o[Math.round(f * c)];
            return [(l - .5) * (t - 2 * d), h, d, l * t, h - d]
        }, i)
    }
    n && (s("enamel", Xn, [
        [3.826, 0],
        [3.848, .072],
        [3.934, .072],
        [3.987, .097],
        [4.04, .102],
        [4.116, .148],
        [4.171, .171]
    ]), s("metal", pe, [
        [3.88, .068],
        [3.892, .081],
        [3.91, .081],
        [3.918, .068]
    ], Ce), s("enamel", Tt, [
        [3.98, .091],
        [3.987, .13],
        [4.052, .13],
        [4.09, .11]
    ])), s("enamel", Tt, [
        [4.134, .104],
        [4.143, .184],
        [4.175, .203],
        [4.226, .212],
        [4.246, .196],
        [4.319, .136],
        [4.319, 0]
    ]), s("metal", It, [
        [4.146, .17],
        [4.156, .205],
        [4.168, .213],
        [4.176, .197]
    ], Ce), s("lamp", ur, [
        [4.227, .218],
        [4.244, .228],
        [4.274, .228],
        [4.286, .206]
    ], {
        glow: 1.1
    }), s("enamel", vr, [
        [4.279, .209],
        [4.285, .277],
        [4.306, .295],
        [4.336, .295],
        [4.357, .26],
        [4.357, 0]
    ]), s("metal", Gt, [
        [4.293, .269],
        [4.303, .31],
        [4.322, .31],
        [4.334, .29]
    ], $e)
}

function q5(e) {
    const t = e.compact ? 16 : 32,
        n = e.compact ? 7 : 9,
        s = [Xn, 16117724, 15786956, 15261386];
    for (let r = 0; r < 4; r++) {
        const o = e.at(vo, K, za + r * Cr);
        for (let i = 0; i < n; i++) {
            const c = s[(i + 3 * r) % 4];
            o.patch("enamel", c, t, e.compact ? 3 : 6, (l, f) => {
                const h = (l - .5) * uo,
                    d = (i + f) / n * Cr,
                    m = .032 * (1 - a0(q * f));
                return [(ka - m) * p0(h), (Qa - m) * a0(h), d, 9 * l, d]
            }, {
                rough: .225
            })
        }
    }
    for (let r = 0; r <= 4; r++) {
        let i = function(c, l, f, h) {
            const d = f.length - 1;
            e.patch(c, l, t, d, (m, p) => {
                const u = (m - .5) * uo,
                    [v, b] = f[Math.round(d * p)];
                return [vo + (ka - b) * p0(u), K + (Qa - b) * a0(u), o + v, 9 * m, v + b]
            }, h)
        };
        const o = za + r * Cr + (r === 0 ? .101 : r === 4 ? -.101 : 0);
        if (i("enamel", Tt, [
                [-.094, 0],
                [-.094, .09],
                [-.073, .124],
                [.073, .124],
                [.094, .09],
                [.094, 0]
            ]), i("metal", pe, [
                [-.04, .119],
                [-.029, .145],
                [.029, .145],
                [.04, .119]
            ], Ce), !e.compact)
            for (const c of y) {
                const l = .071 * c;
                i("metal", It, [
                    [l - .009, .112],
                    [l, .133],
                    [l + .009, .112]
                ], Ce)
            }
    }
    for (const r of y) {
        const o = e.at(vo, K, r < 0 ? za : pr, r < 0 ? 0 : uo);
        o.patch("enamel", 14075812, t, 1, (i, c) => {
            const l = (i - .5) * uo;
            return [ka * p0(l), c * (Qa * a0(l) + .027) - .017, 0, i * oa, c * Qa]
        });
        for (let i = -9; i <= 9; i++) {
            const c = i * .145,
                l = (ka - .069) * p0(c),
                f = (Qa - .014) * a0(c);
            o.patch("metal", i % 2 ? Gt : pe, 1, 1, (h, d) => [(l + (h - .5) * .046) * (.43 + .57 * d), .061 + d * (f - .061), .012, h * .046, d], $e)
        }
    }
    const a = e.at(vo, 8.643, tr, 0, w);
    a.box("enamel", wo, 0, 0, -.054, 1.372, on, .107);
    for (const r of y) a.box("metal", pe, .669 * r, 0, .012, .044, on, .042, 0, $e), a.box("enamel", Oo, .603 * r, 0, .003, .076, on, .016), a.box("metal", It, .557 * r, 0, .012, .015, on, .014, 0, Ce);
    for (let r = 0; r < 4; r++) {
        const o = a.at(0, (r - 1.5) * Cr);
        o.rod("lamp", ur, [0, 0, .009], [0, 0, .073], .084, e.compact ? 10 : 18, .084, {
            glow: 1.57
        });
        for (const i of y) x3(o.at(0, 0, 0, 0, 0, i < 0 ? uo : 0), .824, !0), o.box("metal", Gt, 0, i * 1.315, .017, 1.334, .072, .034, 0, $e), o.box("lamp", ur, 0, i * 1.208, .017, 1.074, .034, .017, 0, {
            glow: .78
        })
    }
    Fr(e.at(vo, Zn, za), oa, !1), Fr(e.at(Ws, Zn, tr, -w), on, !1), Fr(e.at(vo, Zn, pr, uo), oa, !0), Fr(e.at(Ac, Zn, tr, w), on, !0)
}

function M5(e, t, n, s) {
    const a = e.at(t, n, s),
        r = e.compact ? 12 : 24,
        o = K + Qa * Math.sqrt(1 - ((t - vo) / ka) ** 2) - n;
    a.rod("metal", Gt, [0, .111, 0], [0, o, 0], .012, r, .012, $e), a.lathe("metal", Cn, 0, o, 0, [
        [.018, -.186],
        [.041, -.157],
        [.053, -.109],
        [.087, -.086],
        [.12, -.079],
        [.126, .008]
    ], r, $e), a.rod("metal", It, [0, o - .086, 0], [0, o - .077, 0], .123, r, .123, Ce), a.lathe("metal", pe, 0, 0, 0, [
        [.088, .068],
        [.088, .084],
        [.068, .093],
        [.062, .117],
        [.037, .127],
        [.026, .164],
        [.024, .205],
        [.012, .218]
    ], r, Ce), a.lathe("lamp", ur, 0, 0, 0, [
        [.014, -.112],
        [.057, -.096],
        [.058, -.083],
        [.081, -.081],
        [.09, -.069],
        [.091, -.049],
        [.107, -.046],
        [.116, -.029],
        [.116, .036],
        [.11, .05],
        [.09, .058],
        [.088, .071]
    ], r, {
        glow: 5.8
    }), a.rod("metal", pe, [0, -.117, 0], [0, -.105, 0], .01, r, .032, Ce);
    for (const [i, c, l] of [
            [.059, .065, .092],
            [-.037, -.032, .116]
        ]) a.rod("metal", Gt, [0, i, 0], [0, c, 0], l, r, l, $e);
    for (let i = 0; i < (e.compact ? 4 : 8); i++) {
        const c = a.at(0, 0, 0, i * q / (e.compact ? 4 : 8));
        c.rod("metal", pe, [0, .071, .087], [0, .037, .118], .0035, 6, .0035, Ce), c.rod("metal", pe, [0, .037, .118], [0, -.035, .118], .0035, 6, .0035, Ce), e.compact || c.rod("metal", pe, [0, -.035, .118], [0, -.081, .078], .0035, 6, .0035, Ce)
    }
}

function L5(e, t, n) {
    const s = -t;

    function a(o, i, c) {
        const l = c.length - 1;
        e.patch("enamel", o, l, e.compact ? 1 : 2, (f, h) => {
            const d = Math.round(l * f),
                [m, p, u] = c[d],
                v = c[Math.max(0, d - 1)],
                b = c[Math.min(l, d + 1)],
                g = s * (b[0] - v[0]),
                x = b[1] - v[1],
                k = u * (h - .5) / Math.hypot(g, x);
            return [s * m - k * x, p + k * g, .061 + (i - .06) * .147 + (h === .5 ? Math.min(2e-4, u * .012) : 0), f, h * u]
        }, {
            rough: .26
        })
    }
    const r = n === 0;
    if (r) {
        const o = e.compact ? 14 : 28;
        e.rod("metal", bs, [-s * .044, 2.691, .057], [-s * .044, 2.691, .0616], .207, o, .207, $e), jo(e, "metal", pe, -s * .044, 2.691, 0, q, [
            [.228, .0614],
            [.236, .0614]
        ], o, Ce), a(Tt, .074, [
            [-.108, 2.103, .022],
            [-.077, 1.78, .014],
            [-.162, 1.426, .01]
        ]), a(Tt, .075, [
            [.033, 2.026, .024],
            [.062, 1.771, .017],
            [.053, 1.405, .009]
        ]), a(xo, .076, [
            [-.303, 1.871, .004],
            [-.128, 2.056, .194],
            [.046, 2.115, .268],
            [.154, 2.19, .124],
            [.167, 2.259, .004]
        ]), a(xo, .077, [
            [.182, 2.201, .017],
            [.176, 2.271, .111],
            [.138, 2.345, .1],
            [-.003, 2.436, .081],
            [-.111, 2.531, .072],
            [-.141, 2.616, .067],
            [-.125, 2.696, .062],
            [-.061, 2.747, .078],
            [.01, 2.761, .005]
        ]), a(Xn, .082, [
            [-.282, 1.907, .004],
            [-.121, 2.061, .162],
            [.042, 2.115, .237],
            [.15, 2.198, .125],
            [.175, 2.271, .087],
            [.138, 2.345, .077],
            [-.003, 2.436, .06],
            [-.111, 2.531, .053],
            [-.141, 2.616, .047],
            [-.125, 2.696, .042],
            [-.06, 2.746, .063],
            [.001, 2.749, .079],
            [.064, 2.74, .009]
        ]), a(Tt, .089, [
            [-.21, 2.669, .003],
            [-.083, 2.761, .029],
            [.001, 2.784, .026],
            [.048, 2.761, .006]
        ]), a(Gt, .091, [
            [.013, 2.739, .034],
            [.285, 2.673, .002]
        ]), e.rod("metal", wo, [0, 2.754, .064], [0, 2.754, .068], .011, 8);
        for (let i = 0; i < 5; i++) {
            const c = i * .029;
            a(i % 2 ? vr : 15392449, .098 + .002 * i, [
                [-.276 + .014 * i, 1.89 + c, .003],
                [-.122, 2.024 + c, .031],
                [.044, 2.074 + c * .79, .043],
                [.109, 2.157 + c * .33, .004]
            ])
        }
    } else
        for (let o = 0; o < 2; o++) {
            const i = n * (o ? .092 : -.065),
                c = 2.84 + o * .218 - n * .065;
            a(o ? xo : Tt, .066, [
                [i - .17, c + .063, .003],
                [i - .06, c + .018, .026],
                [i, c - .036, .031],
                [i + .056, c + .048, .027],
                [i + .162, c + .126, .002]
            ])
        }
    for (let o = 0; o < 6; o++) {
        const i = (o - 2.5) * .104,
            c = 1.21 + .04 * (o % 3),
            l = r ? 1.565 + .33 * (o % 2) : 2.523 - .421 * a0(o * 2.43 + n),
            f = i + .041 * p0(4 * o);
        a(o % 3 === 0 ? Tt : xo, .107 + o * .002, [
            [i, c, .024],
            [.975 * i, (l + c) * .5, .027],
            [f, l, .004]
        ]);
        const h = (o % 2 ? 1 : -1) * (.135 + .052 * a0(o * .82 - n)),
            d = (l - c) * (.55 + .12 * p0(3 * o + n));
        if (a(o % 2 ? Oo : 7901828, .122 + o * .005, [
                [i, c, .003],
                [i - h * .19, c + d * .47, .045],
                [i - h * .502, c + .815 * d, .031],
                [i - h, c + d, .002]
            ]), !e.compact) {
            const m = .104 * a0(2.415 * o - n);
            a(11975572, .124 + o * .005, [
                [i, c, .004],
                [i + .008, c + .63 * d, .041],
                [i + m * .32, c + .95 * d, .03],
                [i + .64 * m, c + 1.19 * d, .021],
                [i + m, c + 1.34 * d, .002]
            ])
        }!r && o % 2 === 0 && a(bs, .078, [
            [f, l - .103, .014],
            [f, l, .04],
            [f + .009, l + .074, .018]
        ])
    }
    for (let o = 0; o < 4; o++) {
        const i = 1.178 + .079 * o,
            c = .094 * p0(o + n);
        a(o % 2 ? xo : Tt, .159 + o * .001, [
            [c - .224, i, .004],
            [c, i + .017, .02],
            [c + .224, i, .004]
        ])
    }
}

function T5(e) {
    for (const s of y) {
        const a = e.at(s * 1.239);
        a.block(0, .099, .374, .198, -.04, 2.82), a.box("granite", Tt, s * .004, 1.369, .058, .364, 2.738, .115), a.box("metal", Cn, -s * .159, 1.308, .071, .054, 2.616, .132, 0, $e), a.box("metal", It, -s * .176, 1.308, .136, .015, 2.616, .018, 0, Ce), a.box("enamel", vr, 0, 1.474, .119, .237, 2.316, .036);
        for (let c = -3; c <= 3; c++) {
            const l = .032 * c;
            a.rod("enamel", Xn, [l, .344, .135], [l, 2.57, .135], .0151, e.compact ? 6 : 12)
        }
        for (const [c, l, f, h, d, m] of [
                [.121, .366, .195, .242, "granite", wo],
                [.253, .365, .199, .025, "metal", pe],
                [.293, .324, .172, .059, "granite", Tt],
                [.338, .292, .179, .036, "metal", It],
                [.376, .274, .161, .041, "enamel", Xn],
                [2.466, .253, .151, .021, "metal", pe],
                [2.513, .263, .164, .048, "enamel", Tt],
                [2.572, .313, .183, .074, "metal", Gt],
                [2.618, .371, .193, .023, "metal", It]
            ]) a.box(d, m, 0, c, f / 2 + .001, l, h, f, e.compact ? 0 : .004);
        const r = s < 0 ? 3.97 : 4.05,
            o = r - 1.43,
            i = e.at(s * (1.43 + o / 2));
        i.box("granite", wo, 0, .083, .046, o, .166, .09), i.box("metal", pe, 0, .171, .048, o, .019, .093), i.box("tile", Tt, 0, .544, .027, o, .716, .052, 0, Kr), i.box("granite", Xn, 0, .937, .049, o, .074, .096, 0, {
            rough: .168
        }), i.box("metal", pe, 0, .986, .042, o, .019, .081), i.box("enamel", vr, 0, 2.399, .016, o, 2.818, .029);
        for (let c = 0; c < 3; c++) {
            const l = o / 3,
                f = i.at((c - 1) * l);
            f.box("enamel", Oo, 0, 2.296, .032, l - .094, 2.412, .029, 0, {
                rough: .263
            }), L5(f, s, c - 1), f.box("enamel", 14606537, 0, 2.296, .045, l - .152, 2.336, .029, 0, {
                rough: .302
            });
            for (const h of y) f.plane("metal", pe, h * (l / 2 - .062), 2.296, .049, .013, 2.39, $e), f.plane("metal", pe, 0, 2.296 + h * 1.191, .049, l - .131, .013, $e)
        }
        i.box("enamel", Tt, 0, 3.697, .035, o, .268, .069);
        for (const c of [3.572, 3.799]) i.box("metal", pe, 0, c, .051, o, .019, .053, 0, $e)
    }
    e.box("enamel", Tt, 0, 3.22, .045, 2.868, 1.217, .089);
    for (const [s, a, r, o, i, c] of [
            [2.626, .047, 2.893, .21, "metal", pe],
            [2.693, .096, 2.921, .198, "granite", Xn],
            [2.752, .023, 2.798, .18, "metal", Gt],
            [2.787, .045, 2.697, .17, "metal", It]
        ]) e.box(i, c, 0, s, o / 2 + .001, r, a, o, e.compact ? 0 : .005);
    const t = e.at(0, 2.808, .104),
        n = e.compact ? 18 : 36;
    jo(t, "granite", wo, 0, 0, -w, w, [
        [.052, 0],
        [.973, 0]
    ], n), jo(t, "metal", pe, 0, 0, -w, w, [
        [.94, 0],
        [.947, .065],
        [.97, .076],
        [.993, .067],
        [1, .003]
    ], n, Ce), jo(t, "metal", It, 0, 0, -w, w, [
        [.88, 0],
        [.891, .024],
        [.902, .001]
    ], n, Ce), x3(t, .821, !1);
    for (const s of y)
        for (let a = 0; a < 4; a++) {
            const r = .121 + a * .169,
                o = Math.sqrt(1 - r * r),
                i = 1.385 - .05 * a - o;
            t.box("metal", a % 2 ? pe : Gt, s * (o + i / 2), r, .012, i, .052, .039, 0, $e)
        }
}

function wu(e) {
    const t = e.zone("orangery");
    z5(t), Ol(t.at(vo, Zn, za), oa, 3, 1), Ol(t.at(Ws, Zn, tr, -w), on, 4, -1), q5(t), T5(t.at(16.73, Zn, pr, uo));
    for (const n of b3) M5(t, ...n)
}
const {
    sin: he,
    cos: Ue,
    PI: Yt,
    atan2: S5,
    hypot: g3
} = Math, y3 = 3.45, ec = 4.29, w3 = 16.93, z3 = -13, Jt = 9196336, Ze = 3679257, eo = 12022853, Vo = 8994347, Q = 13934165, Le = 15318904, xe = 11433795, e0 = 7557169, v0 = 2181445, xs = 3368281, P5 = 1322030, gs = 1516843, io = 14729877, l1 = 16772041, Zt = 15390904, W0 = {
    fx: 122
}, tc = 14.27, j5 = 19.15, ys = .93, k3 = tc + .46 * ys, q3 = 1.99 + .19 * ys, R5 = [
    [19.49, 4.97, -9.24],
    [13.32, 4.87, -13.66],
    [20.03, 5.36, -13.3],
    [k3, y3 + q3, -17.04]
];

function A5(e) {
    const t = i0(3481),
        n = 14,
        s = 44,
        a = 7.28 / n,
        r = 8.08 / s,
        o = [10709566, 9589032, 10773819, 9853746, 11694661, 9853489],
        i = e.at(16.69, 0, -12.91);
    i.box("granite", v0, 0, -.092, 0, 8.02, .18, 8.82, 0, {
        rough: .192
    });
    for (let f = 0; f < n; f++)
        for (let h = -1; h < s; h++) {
            const d = f % 2 ? -1 : 1;
            i.patch("varnish", o[Math.floor(t() * o.length)], 1, 1, (m, p) => {
                const u = d > 0 ? m : 1 - m,
                    v = (f + m - n * .5) * a + .0016 * (.5 - m),
                    b = (h + 1 - p + u - s * .5) * r + .0022 * (p - .5);
                return [v, 0, b, m * a, (p - .5) * r]
            }, {
                ...W0,
                ox: t(),
                oy: t(),
                size: .932,
                rough: .27 + t() * .094
            })
        }
    for (const f of y) {
        i.box("varnish", Ze, 0, -.008, f * 4.222, 7.28, .018, .364, 0, W0);
        for (const h of [0, .065, .287]) i.box("metal", h ? xe : Le, f * (3.64 + h), 0, 0, .014, .004, 8.08 + 2 * h), i.box("metal", h ? xe : Le, 0, 0, f * (4.04 + h), 7.28 + 2 * h, .004, .014)
    }
    const c = e.at(w3, 0, z3),
        l = e.compact ? 48 : 128;
    c.rod("granite", P5, [0, 0, 0], [0, .0015, 0], 1.4, l);
    for (const [f, h, d] of [
            [1.16, 1.193, Le],
            [1.213, 1.223, xe],
            [1.385, 1.414, Q]
        ]) c.lathe("metal", d, 0, 0, 0, [
        [h, .0026],
        [f, .0026]
    ], l);
    for (let f = 0; f < 64; f++) {
        const h = c.at(0, 0, 0, f * q / 64),
            d = f % 4 === 0,
            m = d ? .128 : f % 2 ? .042 : .076;
        if (h.box("metal", d ? Le : xe, 0, .00235, 1.378 - m / 2, d ? .016 : .008, .0014, m), d)
            for (const p of y) {
                const u = f % 8 === 0 ? 2.07 : 1.73;
                h.patch(p > 0 ? "varnish" : "metal", p > 0 ? Ze : Q, 1, 1, (v, b) => [p * (1 - v) * (.138 * (1 - b) + .001), .0023, 1.41 + (u - 1.41) * b, .13 * v, .61 * b]), h.patch("granite", p > 0 ? Zt : xs, 1, 1, (v, b) => [p * v * (.146 * (1 - b) + .001), .0026, .707 + .45 * b, .16 * v, .43 * b])
            }
    }
}

function $5(e) {
    const t = e.at(w3, ec, z3),
        n = e.compact ? 48 : 160,
        s = [
            [3.77, 4.5],
            [3.77, -4.32],
            [-4.25, -4.32],
            [-4.25, 4.5]
        ];
    for (let o = 0; o < 4; o++) {
        const [i, c] = s[o], [l, f] = s[(o + 1) % 4];
        t.patch("plaster", Zt, n / 4, 1, (h, d) => {
            const m = i + h * (l - i),
                p = c + h * (f - c),
                u = d ? 1 : 3.06 / g3(m, p);
            return [u * m, -.331, u * p, u * m, u * p]
        })
    }
    t.patch("window", 14148861, n, 1, (o, i) => [1.978 * he(q * o) * i, 0, 1.978 * Ue(q * o) * i]), t.lathe("metal", e0, 0, 0, 0, [
        [1.98, .004],
        [1.939, -.024],
        [1.939, -.131],
        [1.971, -.167],
        [2.109, -.167],
        [2.126, -.136],
        [2.186, -.136],
        [2.211, -.104]
    ], n), t.lathe("metal", Le, 0, 0, 0, [
        [1.943, -.107],
        [1.914, -.12],
        [1.914, -.154],
        [1.94, -.18],
        [1.976, -.18],
        [1.981, -.166]
    ], n), t.lathe("enamel", v0, 0, 0, 0, [
        [2.19, -.106],
        [2.308, -.165],
        [2.424, -.165],
        [2.54, -.227],
        [2.69, -.299],
        [2.845, -.349],
        [3.08, -.378],
        [3.124, -.33]
    ], n), t.lathe("metal", xe, 0, 0, 0, [
        [2.928, -.36],
        [2.946, -.386],
        [3.04, -.386],
        [3.064, -.371],
        [3.09, -.37]
    ], n), t.lathe("lamp", 16767634, 0, 0, 0, [
        [2.103, -.158],
        [2.164, -.158]
    ], n, {
        glow: .76
    });
    const a = e.compact ? 64 : 96,
        r = e.compact ? 3 : 6;
    t.patch("enamel", Zt, a * r, e.compact ? 3 : 6, (o, i) => {
        const c = o * q + .035 * i,
            l = 2.201 + .73 * i,
            f = -.137 - .229 * Math.sqrt(i) + .023 * Ue(a * q * o);
        return [l * he(c), f, l * Ue(c), 15 * o, i * .79]
    }, {
        rough: .33
    }), t.lathe("metal", e0, 0, 0, 0, [
        [1.35, -.018],
        [1.35, -.059],
        [1.386, -.059],
        [1.386, -.018]
    ], n);
    for (let o = 0; o < 48; o++) {
        const i = t.at(0, 0, 0, o * q / 48);
        o % 4 === 0 ? (i.box("metal", xe, 0, -.037, 1.66, .033, .053, .61), i.box("metal", Le, 0, -.065, 1.66, .009, .008, .627), i.box("metal", xe, 0, -.138, 2.04, .092, .083, .171), i.box("metal", Q, 0, -.183, 2.02, .036, .01, .084)) : i.box("metal", Q, 0, -.025, 1.882, .013, .028, .12), (!e.compact || o % 2 === 0) && (i.rod("metal", Le, [0, -.191, 2.039], [0, -.166, 2.039], .018, 6), i.rod("metal", xe, [0, -.391, 2.99], [0, -.383, 2.99], .012, 6))
    }
}

function yi(e, t) {
    for (const [s, a, r, o, i] of [
            [3.177, .17, .067, "varnish", Ze],
            [3.223, .192, .023, "metal", Q],
            [3.441, .132, .42, "varnish", Jt],
            [3.657, .179, .034, "metal", xe],
            [3.731, .224, .122, "enamel", v0],
            [3.812, .267, .049, "metal", Q],
            [3.897, .362, .123, "enamel", Zt]
        ]) e.box(o, i, 0, s, a * .5, t, r, a, 0, W0);
    const n = Math.ceil(t / .104);
    e.patch("varnish", eo, n * (e.compact ? 3 : 5), 1, (s, a) => {
        const r = .145 + .011 * Ue(q * s * n);
        return [t * (s - .5), 3.253 + a * .38, r, t * s, .38 * a]
    })
}

function C5(e) {
    const t = e.at(20.7, 0, -12.91, -w),
        n = e.at(16.69, 0, -8.5, Yt),
        s = e.at(16.69, 0, -17.32);
    for (const [r, o] of [
            [t, 8.82],
            [n, 8.02]
        ]) r.box("varnish", Jt, 0, 2, -.095, o, 4, .19), r.block(0, -.095, o, .19, -.2, 4.31), yi(r, o);
    yi(e.at(12.68, 0, -12.91, w), 8.82), yi(s, 8.02);
    for (const [r, o] of [
            [12.68, 15.68],
            [17.78, 20.7]
        ]) {
        const i = e.at((r + o) * .5, 0, -17.32),
            c = r < 16 ? -1 : 1;
        i.box("varnish", Jt, c * .004, ec / 2, -.09, o - r - .008, ec, .18), i.block(0, -.09, o - r, .18, -.2, 4.31), i.box("varnish", Ze, c * .022, .126, .041, o - r - .044, .252, .082), i.box("metal", Q, c * .022, .262, .048, o - r - .044, .026, .103), i.box("enamel", v0, 0, 1.979, .012, o - r - .212, 2.179, .036);
        for (const l of y) i.box("varnish", eo, l * ((o - r) / 2 - .124), 1.732, .041, .143, 2.87, .081), i.box("metal", Q, l * ((o - r) / 2 - .124), 1.732, .086, .014, 2.87, .012);
        i.box("varnish", Ze, c * .022, .853, .034, o - r - .044, .115, .108, 0, W0), i.box("metal", xe, c * .022, .917, .067, o - r - .044, .017, .054)
    }
    const a = e.at(16.73, 0, -17.32);
    a.box("varnish", Ze, 0, 3.445, -.09, 2.116, 1.69, .18), a.box("granite", v0, 0, -.062, -.09, 2.1, .124, .18);
    for (const r of y) {
        a.box("metal", Q, 0, .001, -.09 + r * .059, 2.095, .002, .012);
        const o = a.at(r * 1.05);
        for (const [i, c, l, f, h] of [
                [.018, .036, .11, "metal", Q],
                [.112, .153, .143, "varnish", Ze],
                [.215, .053, .096, "metal", xe],
                [.281, .076, .069, "varnish", eo]
            ]) o.box(f, h, r * i, 1.4, l / 2, c, 2.8, l);
        for (let i = -1; i <= 1; i++) o.rod("metal", e0, [r * .114 + .039 * i, .14, .14], [r * .114 + .039 * i, 2.723, .14], .016, e.compact ? 6 : 10);
        o.box("metal", Le, r * .004, 1.3, -.09, .008, 2.6, .18), o.box("varnish", Ze, r * .185, .147, .091, .371, .294, .183)
    }
    for (const [r, o, i, c, l, f] of [
            [2.621, 2.6, .042, .15, "metal", Q],
            [2.717, 2.79, .161, .16, "varnish", Ze],
            [2.847, 2.48, .095, .117, "metal", e0],
            [2.956, 2.127, .133, .093, "varnish", eo],
            [3.046, 1.862, .036, .096, "metal", Q]
        ]) a.box(l, f, 0, r, c / 2, o, i, c, 0, W0)
}
const o1 = [10373424, 6435878, 2312011, 11762502, 7483434, 4283206, 8668982, 11965801, 2638937];

function F5(e, t, n, s, a) {
    const r = a % 5 === 1 ? Le : Q,
        o = a % 3 === 1,
        i = (h, d, m) => {
            const p = 5 * h,
                u = Math.min(4, Math.floor(p)),
                v = t(u / 5, n * d),
                b = t((u + 1) / 5, n * d);
            return [(h - .5) * s, d * n, v[2] + (b[2] - v[2]) * (p - u) + m, h * s, d * n]
        },
        c = (h, d, m, p, u, v, b, g) => e.patch(h, d, m, 1, (x, k) => i(p + (u - p) * x, k ? b : v, g)),
        l = [Ze, Vo, 3165252, 5584163][a % 4];
    c("linen", l, 5, 0, 1, .554, .715, 73e-5);
    for (const h of [.567, .694]) c("metal", r, 5, 0, 1, h, h + .006, 99e-5);
    const f = 3 + a % 4;
    e.patch("metal", r, f * 5, 1, (h, d) => {
        const m = q * h,
            p = .72 + .28 * Ue(f * m),
            u = d ? .025 : .127 * p;
        return i(.5 + u * he(m), .629 + s / n * u * Ue(m), .0013)
    });
    for (let h = 0; h < 1 + a % 4; h++) {
        const d = .5 + (h - .5 * (a % 4)) * .092;
        c("metal", r, 1, d - .016, d + .016, .666, .684, .00144)
    }
    if (o)
        for (const h of y) {
            const d = h < 0 ? .08 : .92;
            for (const m of [.046, .952]) e.patch("metal", e0, 1, 1, (p, u) => i(d + h * (.08 - .15 * p) * (.055 + .945 * u), m + (m > .5 ? 1 : -1) * (.042 - .044 * u), .00147))
        }
}

function wi(e, t, n, s, a, r, o) {
    const i = .016 + r() * .008,
        c = !e.compact && !o,
        l = c ? 5 : 2,
        f = r(),
        h = Math.floor(f * 8371),
        d = (p, u, v = 0) => [(p - .5) * t, u, s - i * (2 * p - 1) ** 2 + v, p * t, u],
        m = f > .77 ? 3 : o1.indexOf(a) % 3;
    if (e.patch("linen", a, l, 1, (p, u) => {
            const [v, b, g] = d(p, u * n);
            return [v, b, g, p - 4, u + 2 * m + 8 * (1 + h % 16)]
        }, {
            rough: .52,
            size: 0
        }), e.compact) {
        e.at(0, n - .003, (s - i) / 2, 0, -w).plane("paper", io, 0, 0, 0, t - .004, s - i);
        for (const p of y) e.at(p * (t - .004) * .5, n / 2, (s - i) * .5, p * w).plane("linen", a, 0, 0, 0, s - i, n)
    } else e.box("paper", [io, Zt, 13610361, 12621925][h % 4], 0, n / 2, (s - i) * .5, t - .004, n - .006, s - i);
    if (c)
        for (const p of y) e.box("linen", a, p * (t - .002) * .5, n / 2, (s - i) * .5, .002, n, s - i + .002);
    if (f < .73) {
        const p = c ? [.092, .14, .73, .88, .918] : [.146, .862];
        for (const u of p) e.patch("metal", f > .52 ? e0 : Q, l, 1, (v, b) => d(v, n * u + .0032 * b, 9e-4))
    }
    if (c && f < .58 && F5(e, d, n, t, h), c && h % 11 === 4) {
        const p = .011 * he(13 * h);
        e.patch("linen", h % 2 ? 9906721 : v0, 1, 9, (u, v) => {
            const b = Math.max(0, 2 * v - 1),
                g = Math.min(1, 2 * v);
            return [p + .007 * (u - .5) - .022 * b * p / t, n - .002 + .007 * Math.sin(.73 * Yt * g) - .063 * b + .005 * u * b, s - .073 + .077 * g + .004 * he(Yt * b), .007 * u, .14 * v]
        })
    }
}

function M3(e, t, n) {
    const s = i0(5603 + n);
    e.block(0, .252, t, .504, -.2, 3.14), e.box("varnish", Ze, 0, 1.581, .042, t, 3.162, .085), e.box("varnish", Ze, 0, .417, .25, t, .835, .5), e.box("metal", Q, 0, .143, .502, t, .017, .015), e.box("varnish", eo, 0, .836, .258, t, .06, .516, 0, W0), e.box("metal", e0, 0, .832, .52, t, .012, .012);
    for (const r of y) {
        const o = e.at(r * (t * .5 - .042));
        o.box("varnish", Jt, 0, 1.616, .249, .083, 3.111, .498), o.box("metal", Q, 0, 2.009, .502, .009, 2.269, .009), o.box("varnish", Ze, 0, 3.077, .502, .081, .168, .042);
        const i = e.at(r * (t * .25 - .019), .485, .497);
        i.box("varnish", Jt, 0, 0, .016, t * .5 - .063, .563, .034), i.box("varnish", eo, 0, 0, .033, t * .5 - .143, .472, .012), i.box("varnish", Jt, 0, 0, .041, t * .5 - .168, .447, .006);
        const c = -r * (t * .25 - .094);
        i.rod("metal", e0, [c, 0, .039], [c, 0, .069], .021, 8, .011), i.ball("metal", Le, c, 0, .074, .019, .019, .016, 7);
        for (let l = -1; l <= 1; l++) i.box("varnish", Ze, 0, .151 + l * .024, .045, t * .25, .01, .004)
    }
    const a = t - .177;
    for (let r = 0; r < 5; r++) {
        const o = e.at(0, .867 + r * .454, .103);
        o.box("varnish", Jt, 0, .434, .165, t - .144, .038, .346, 0, W0), o.box("metal", xe, 0, .44, .341, t - .157, .009, .009);
        const i = r === 3 || r === 0 ? 4 : 0;
        let c = -a * .5 + .009;
        if (i && n % 2 === 0) {
            let l = 0;
            for (let f = 0; f < i; f++) {
                const h = .047 + s() * .042;
                wi(o.at(c + .274, l + h * .5, .032 + .014 * s(), 0, 0, w), h, .26 + .015 * s(), .265, o1[Math.floor(s() * o1.length)], s, r > 2), l += h + .002
            }
            c += .33
        }
        for (; c < a / 2 - .062;) {
            const l = .237 + s() * .142,
                f = .035 + s() * .043,
                h = .198 + s() * .081,
                d = 1 + Math.floor(s() * 5),
                m = o1[Math.floor(s() * o1.length)];
            for (let p = 0; p < d && !(c + f > a * .5 - .004); p++) wi(o.at(c + f / 2, 0, .019 + .019 * s()), f, l + .006 * s(), h, m, s, r > 2), c += f + .003;
            if (c + f > a * .5 - .004) break;
            if (s() < .33 && c < a * .5 - .25) {
                const p = .15 + s() * .261;
                wi(o.at(c + .037, .036 * he(p), .025, 0, 0, -p), .058, .279, h, m, s, r > 2), c += .112 + .28 * he(p)
            }
        }
    }
}

function D5(e) {
    const t = e.at(20.7, 0, -13.3, -w);
    for (const [s, a, r] of [
            [1, -4.014, -2.378],
            [2, -2.378, -.832],
            [3, .832, 2.165],
            [4, 2.165, 3.462],
            [5, 3.462, 4.795]
        ]) M3(t.at((a + r) / 2), r - a, s);
    const n = t.at(0, 0, .03);
    n.block(0, .246, 1.664, .492, -.2, 3.18), n.box("enamel", v0, 0, 1.567, .048, 1.661, 3.134, .104), n.box("varnish", Ze, 0, .43, .245, 1.661, .86, .49), n.box("granite", v0, 0, .876, .252, 1.666, .059, .507), n.box("metal", xe, 0, .858, .501, 1.668, .027, .017), n.box("grate", e0, 0, .462, .491, 1.506, .594, .036);
    for (let s = -10; s <= 10; s++) {
        const a = s * .071;
        n.box("metal", xe, a, .46, .52, .017, .596, .022);
        const r = 1.477 + .565 * Math.sqrt(1 - (a / .754) ** 2);
        n.rod("varnish", s % 2 ? Jt : eo, [a, .903, .178], [a, .903 + r, .178], .033, e.compact ? 6 : 10)
    }
    for (const s of y) n.box("metal", Le, 0, .46 + s * .311, .52, 1.536, .026, .021), n.box("varnish", Jt, s * .791, 1.986, .294, .076, 2.169, .383);
    n.tube("metal", xe, [
        [0, 2.781, .17],
        [0, 2.736, .417],
        [0, 2.655, .579],
        [0, 2.502, .64],
        [0, 2.167, .64]
    ], .022, e.compact ? 9 : 18, 8), L3(n.at(0, 1.91, .64), .184), X5(n.at(0, .906, .357))
}

function L3(e, t) {
    const n = e.compact ? 10 : 24;
    e.ball("lamp", 16766103, 0, 0, 0, t, t * 1.16, t, n, {
        glow: 5.3
    });
    for (const s of y) e.at(0, 0, 0, 0, s > 0 ? 0 : Yt).lathe("metal", xe, 0, 0, 0, [
        [.553 * t, .978 * t],
        [.55 * t, 1.067 * t],
        [.341 * t, 1.119 * t],
        [.26 * t, 1.217 * t],
        [.139 * t, 1.229 * t],
        [.12 * t, 1.419 * t],
        [0, 1.419 * t]
    ], n);
    if (e.rod("metal", e0, [0, -.006, 0], [0, .006, 0], t + .004, n), !e.compact)
        for (let s = 0; s < 4; s++) {
            const a = e.at(0, 0, 0, s * w + .41),
                r = Array.from({
                    length: 14
                }, (o, i) => {
                    const c = (i / 13 - .5) * 2.11;
                    return [0, 1.16 * t * he(c), t * Ue(c) + .003]
                });
            a.tube("metal", Q, r, .003, 13, 4)
        }
}

function I5(e) {
    const t = e.at(0, 1.083, .043);
    t.box("velvet", v0, 0, .484, -.015, 5.82, 3.118, .032);
    const n = (s, a, r) => {
        const o = Yt * (s - .5);
        return [a * he(o), a * Ue(o), r, a * he(o), a * Ue(o)]
    };
    for (let s = 0; s < 32; s++) {
        const a = s / 32,
            r = (s + 1) / 32;
        t.patch("varnish", s % 2 ? Jt : eo, 2, 1, (o, i) => [...n(a + (r - a) * o, .286 + i * 1.578, .007).slice(0, 3), o * (.03 + i * .36) + .23 * s, i * 1.617], {
            size: 1.69
        }), t.patch("metal", Q, 1, 1, (o, i) => n(a + o * .0015, .289 + i * 1.574, .011)), !e.compact && s % 2 === 0 && t.patch("metal", xe, 1, 1, (o, i) => n(a + (.5 + (o - .5) * i) * .03125, 1.68 - i * .882, .012))
    }
    for (const [s, a, r, o] of [
            [.253, .104, .013, Le],
            [1.833, .051, .008, Q],
            [1.885, .046, .012, Ze],
            [1.921, .014, .016, xe],
            [1.956, .011, .013, e0]
        ]) t.patch(o === Ze ? "varnish" : "metal", o, e.compact ? 44 : 92, 1, (i, c) => n(i, s + a * c, r));
    t.rod("metal", Le, [0, 0, -.001], [0, 0, .037], .264, e.compact ? 24 : 56);
    for (const s of y) {
        const a = e.at(s * 2.637, 0, 0),
            r = (i, c) => {
                const l = Math.exp(-((c - .416) ** 2) * 23),
                    f = (1.313 - .805 * l) * (i - .5) + s * l * .187,
                    h = 38 * i + 1.18 * he(6 * i + 2 * c) - 1.14 * l + .29 * s * c,
                    d = .207 + .096 * Ue(h) + .021 * he(h * 2 + 4.48 * c) - .038 * l + .036 * he(c * 9.74);
                return [f, .054 + 3.048 * c + .018 * he(32 * i) * (1 - c), d, 1.641 * i, 3.11 * c]
            };
        a.patch("linen", 15517840, e.compact ? 22 : 61, e.compact ? 10 : 25, r);
        for (const i of [0, .966]) a.at(0, 0, .004).patch("linen", 13212504, e.compact ? 22 : 61, 1, (c, l) => r(c, i + .034 * l));
        const o = s * .187;
        if (a.tube("metal", xe, [
                [o - .289, 1.369, .149],
                [o - .23, 1.29, .307],
                [o + .028, 1.225, .339],
                [o + .196, 1.3, .311],
                [o + .291, 1.368, .134]
            ], .017, e.compact ? 9 : 19, 5), a.rod("linen", Q, [o, 1.23, .339], [o, .973, .367], .009, 6), a.lathe("linen", Q, o, 0, .367, [
                [.057, .822],
                [.032, .952],
                [.018, .959],
                [.032, .988],
                [.009, 1.012]
            ], 10), !e.compact)
            for (let i = 0; i < 10; i++) {
                const c = (i - 4.5) * .126;
                a.at(c, 3.139, .217, w).torus("metal", Q, 0, 0, 0, .06, .006, 12, 5)
            }
        a.rod("metal", e0, [-.705, 3.18, .217], [.705, 3.18, .217], .028, 9)
    }
}

function O5(e) {
    const t = e.compact ? 22 : 56,
        n = (r, o, i) => [(2.113 - i * .132) * r, o, i + .194 + .519 * r * r],
        s = (r, o, i, c) => {
            e.patch(r, o, t, i.length - 1, (l, f) => {
                const [h, d] = i[Math.round(f * (i.length - 1))];
                return [...n(2 * l - 1, h, d), 4.5 * l, h - d]
            }, c)
        };
    s("varnish", Jt, [
        [.069, .103],
        [.069, .947],
        [.089, .96],
        [.146, .96],
        [.167, .924],
        [.263, .924],
        [.281, .898],
        [.282, .031],
        [1.165, .013],
        [1.193, .038],
        [1.196, .116],
        [1.164, .146],
        [.246, .179]
    ], W0), s("metal", Le, [
        [.091, .962],
        [.117, .962]
    ]), s("metal", Q, [
        [1.168, .145],
        [1.179, .142]
    ]), s("velvet", 2711636, [
        [.237, .297],
        [.241, .922],
        [.265, .972],
        [.348, .993],
        [.413, .984],
        [.453, .953],
        [.469, .867],
        [.466, .41],
        [.481, .286]
    ], {
        rough: .71
    });
    for (const r of [.287, .424]) {
        const o = Array.from({
            length: t + 1
        }, (i, c) => n(c / t * 2 - 1, r, r > .3 ? .982 : .986));
        e.tube("linen", 11834716, o, .005, t, 5)
    }
    const a = 28;
    e.patch("velvet", xs, (e.compact ? 3 : 7) * a, e.compact ? 4 : 10, (r, o) => {
        const i = .021 * (1 - Ue(q * a * r)),
            c = .08 * he(o * Yt) ** .65 + .161 * (1 - o) + .014 * Ue(2 * Yt * o);
        return [...n(r * 2 - 1, .431 + .736 * o, .138 + c + i), 4.4 * r, .762 * o]
    });
    for (const r of y) {
        const o = e.at(2.066 * r, 0, .676, -.132 * r);
        o.box("varnish", Jt, 0, .422, .452, .233, .717, 1.051, .099, {
            segments: e.compact ? 1 : 3
        }), o.box("metal", e0, 0, .78, .454, .235, .024, 1.047, .009), o.box("velvet", xs, 0, .823, .45, .238, .109, 1.038, .05, {
            segments: e.compact ? 1 : 3
        }), o.box("varnish", Jt, 0, .988, .064, .219, .416, .26, .075);
        const i = e.at(r * 1.493, .706, .903 + (r > 0 ? .056 : 0), .44 * r, -.3, .196 * r);
        if (i.box("velvet", r > 0 ? 11429183 : 15116890, 0, 0, 0, .525, .505, .222, .106, {
                segments: e.compact ? 1 : 4
            }), i.ball("velvet", r > 0 ? Vo : Jt, 0, 0, .111, .027, .027, .01, 8), !e.compact) {
            const c = [];
            for (let l = 0; l < 4; l++) {
                const f = l === 0 || l === 3 ? .1565 : -.1565,
                    h = l < 2 ? .1465 : -.1465;
                for (let d = 0; d <= 7; d++) {
                    const m = (l + d / 7) * w;
                    c.push([f + .108 * Ue(m), h + .108 * he(m), 0])
                }
                for (let d = 1; d < 8; d++) {
                    const m = 1 - d / 4;
                    c.push(l % 2 ? [f + Math.sign(f) * .108, h * m, 0] : [f * m, h + Math.sign(h) * .108, 0])
                }
            }
            i.tube("linen", Le, c, .0046, 68, 5, !0)
        }
    }
    for (let r = -2; r <= 2; r++) {
        const o = r * .4,
            i = .519 * o * o;
        e.block(2.131 * o, .688 + i, .894, 1.074, -.12, 1.29), e.rod("metal", e0, [2.118 * o, 0, .975 + i], [2.118 * o, .073, .975 + i], .055, 10, .076), e.rod("varnish", Ze, [2.113 * o, 0, .496 + i], [2.113 * o, .076, .496 + i], .061, 8)
    }
}

function V5(e) {
    const t = e.compact ? 14 : 24;
    e.block(0, 0, .415, .415, -.15, 1.86), e.lathe("metal", xe, 0, 0, 0, [
        [.189, 0],
        [.204, .017],
        [.187, .051],
        [.121, .059],
        [.056, .098],
        [.033, .148],
        [.021, .193],
        [.021, 1.306],
        [.045, 1.333],
        [.045, 1.447]
    ], t), e.ball("lamp", 16764036, 0, 1.52, 0, .093, .138, .093, t, {
        glow: 7.8
    }), e.rod("metal", e0, [0, 1.594, 0], [0, 1.847, 0], .012, t), e.ball("metal", Le, 0, 1.847, 0, .026, .032, .026, 9);
    const n = e.compact ? 36 : 60,
        s = (a, r) => {
            const o = a * q,
                i = .334 - .111 * r + .009 * Ue(o * n);
            return [he(o) * i, 1.322 + .418 * r, Ue(o) * i, 1.72 * a, .42 * r]
        };
    e.patch("lamp", 16766366, n * 2, 1, s, {
        glow: 1.65
    });
    for (const a of [0, 1])
        if (e.at(0, 1.322 + .418 * a, 0, 0, w).torus("metal", xe, 0, 0, 0, a ? .221 : .334, .009, t * 2, 5), !a && !e.compact)
            for (let r = 0; r < n; r++) {
                const o = r / n;
                e.rod("linen", io, s(o, 0), s(o, 1), .0017, 4)
            }
    for (let a = 0; a < 3; a++) e.at(0, 1.793, 0, q * a / 3).rod("metal", e0, [0, 0, 0], [0, -.053, .222], .004, 6);
    e.rod("metal", Q, [0, 1.449, 0], [.071, 1.431, .021], .008, 6), e.rod("metal", Le, [.071, 1.431, .021], [.071, 1.079, .021], .002, 6), e.ball("metal", Le, .071, 1.081, .021, .016, .031, .016, 8)
}

function B5(e) {
    const t = e.compact ? 15 : 34;
    e.block(0, 0, .664, .664, -.2, .804), e.lathe("metal", e0, 0, 0, 0, [
        [.223, 0],
        [.227, .026],
        [.174, .052],
        [.082, .064],
        [.043, .093],
        [.038, .395],
        [.094, .452],
        [.273, .514],
        [.373, .517],
        [.373, .537]
    ], t), e.rod("granite", l1, [0, .525, 0], [0, .564, 0], .371, t), e.at(0, .562, 0, 0, w).torus("metal", Q, 0, 0, 0, .372, .007, t * 2, 5);
    const n = e.at(.095, .565, .084, -.05);
    ld(n, l1, .088), cd(n.at(.007, .01, -.004), l1, !1, !0);
    const s = e.at(-.046, .57, .097, .301);
    s.rod("satin", Le, [0, 0, -.052], [0, 0, .064], .004, 6, .006), s.ball("metal", xe, 0, 0, -.076, .014, .005, .025, 9);
    const a = e.at(-.129, .566, -.095, -.148);
    for (let r = 0; r < 3; r++) {
        const o = a.at(.005 * r, .005 * r, 0, .097 * r);
        o.box("paper", Zt, 0, .002, 0, .148, .004, .198), o.box("linen", [Ze, Vo, v0][r], 0, .004, 0, .149, .001, .197), o.box("paper", io, 0, .0048, 0, .116, 5e-4, .168)
    }
    for (let r = 0; r < 8; r++) a.at(.01, .015, .011, .194).box("paint", v0, .018, 8e-4, (r - 3.5) * .016, .055, 8e-4, .003)
}

function N5(e) {
    const t = e.at(17, 0, -8.5, Yt);
    I5(t), O5(t), Q5(t), V5(e.at(19.49, 0, -9.24, Yt)), B5(e.at(14.467, 0, -9.357, Yt))
}

function E5(e) {
    const t = i0(6173),
        n = e.compact ? 18 : 60;
    e.box("varnish", Ze, 0, 0, .031, 2.479, 1.493, .066), e.box("metal", xe, 0, 0, .059, 2.416, 1.439, .019), e.box("varnish", eo, 0, 0, .068, 2.384, 1.407, .025), e.box("paper", io, 0, 0, .082, 2.293, 1.316, .011), e.box("paper", gs, 0, 0, .087, 2.173, 1.194, .005);
    for (const s of y) {
        const a = e.at(.531 * s, 0, .09);
        for (const [i, c] of [
                [.503, .008],
                [.481, .003],
                [.199, .0025]
            ]) a.patch("metal", Q, n * 2, 1, (l, f) => [(i + c * f) * he(q * l), (i + c * f) * Ue(q * l), .001]);
        for (let i = 0; i < 48; i++) a.at(0, 0, 0, 0, 0, q * i / 48).plane("metal", Le, 0, .493, .002, .003, i % 4 ? .009 : .021);
        for (let i = -3; i <= 3; i++) {
            const c = i * Yt / 8;
            a.plane("paint", 9214333, 0, .48 * he(c), .001, .957 * Ue(c), .002), a.patch("paint", 10661520, n, 1, (l, f) => [.48 * he(c) * he(Yt * l) + .002 * f, .48 * Ue(Yt * l), .0014])
        }
        for (let i = 0; i < (e.compact ? 55 : 206); i++) {
            const c = t() * q,
                l = .468 * Math.sqrt(t()),
                f = .002 + .016 * t() ** 4,
                h = a.at(l * he(c), l * Ue(c), .0021, 0, 0, .785);
            h.plane("paint", Zt, 0, 0, 0, f, f), f > .015 && h.at(0, 0, 4e-4, 0, 0, -.785).plane("metal", Q, 0, 0, 0, .003, f * 2.1)
        }
        const r = [
            [-.37, .07],
            [-.287, .138],
            [-.131, .105],
            [-.036, .226],
            [.027, .087],
            [.16, .014],
            [.279, -.211]
        ];
        let o;
        for (const [i, c] of r) {
            const l = s * c + .037;
            if (a.at(i, l, .003, 0, 0, Yt * .25).plane("metal", Le, 0, 0, 0, .024, .024), o) {
                const [f, h] = o;
                a.at((f + i) / 2, (h + l) / 2, .0024, 0, 0, S5(l - h, i - f)).plane("paint", Zt, 0, 0, 0, g3(i - f, l - h), .003)
            }
            o = [i, l]
        }
    }
}

function _5(e) {
    const t = e.compact ? 12 : 26;
    e.lathe("metal", xe, 0, 0, 0, [
        [.134, 0],
        [.136, .015],
        [.119, .025],
        [.11, .029],
        [.107, .047],
        [.061, .057],
        [.035, .091],
        [.023, .112],
        [.017, .118],
        [.017, .379],
        [.031, .389],
        [.023, .414],
        [0, .415]
    ], t), e.rod("enamel", v0, [0, .14, 0], [0, .342, 0], .018, t);
    const n = e.at(0, .571, .11, 0, -.169);
    for (const a of y) e.tube("metal", Le, [
        [.013 * a, .393, 0],
        [a * .179, .408, .004],
        [a * .217, .464, .029],
        [a * .217, .56, .094],
        [a * .217, .571, .11]
    ], .009, t, 6), n.rod("metal", e0, [.188 * a, 0, 0], [a * .239, 0, 0], .021, t), n.ball("metal", Le, a * .238, 0, 0, .014, .022, .022, 8);
    const s = (a, r, o) => {
        const i = (a - .5) * 3.45;
        return [o, r * Ue(i), r * he(i), .39 * a, o]
    };
    n.patch("enamel", 2846803, t, 1, (a, r) => s(a, .116, (r - .5) * .38), {
        rough: .12
    }), n.patch("lamp", 16771517, t, 1, (a, r) => s(a, .113, (r - .5) * .38), {
        glow: 2.7
    });
    for (const a of y) n.patch("enamel", v0, t, 1, (r, o) => s(r, .116 * o, a * .19)), n.rod("metal", Q, [-.19, -.018, a * .114], [.19, -.018, a * .114], .004, 7);
    n.ball("lamp", 16768425, 0, .025, 0, .147, .043, .043, t, {
        glow: 6.5
    }), e.rod("metal", Q, [.132, .6, .147], [.132, .387, .147], .002, 6), e.ball("metal", xe, .132, .382, .147, .009, .015, .009, 7), e.compact || e.tube("rubber", Ze, [
        [.05, .018, -.108],
        [.13, .004, -.186],
        [.375, .004, -.252],
        [.453, .004, -.32],
        [.571, .005, -.439],
        [.749, .004, -.52],
        [.849, .002, -.619],
        [.849, -.102, -.62]
    ], .004, 23, 6)
}

function U5(e) {
    const t = e.compact ? 6 : 16;
    e.box("linen", Vo, 0, .004, 0, .414, .008, .284, .003), e.box("linen", 7675419, -.041, .013, .158, .017, .001, .091);
    for (const s of y) {
        e.box("paper", io, .102 * s, .019, 0, .194, .025, .271);
        const a = e.compact ? 1 : 4;
        for (let r = 0; r < a; r++) e.patch("paper", r === 3 ? l1 : Zt, t, e.compact ? 3 : 8, (o, i) => {
            const c = .011 * he(Yt * o) ** .73 + .009 * o ** 5 * i ** 4 * r,
                l = s * (.002 + o * (.197 - .002 * r)),
                f = .27 * (i - .5) + 6e-4 * r;
            return [l, .032 + .0012 * r + c, f, r === a - 1 ? l - 2 : .19 * o, r === a - 1 ? f : .27 * i]
        }, r === a - 1 ? {
            size: 0
        } : {})
    }
    if (!e.compact) {
        const s = e.at(0, .036);
        for (let a = 0; a < 10; a++) {
            const r = -.085 + a * .017;
            s.patch("paint", 9214344, t, 1, (o, i) => {
                const c = .138 + .736 * o;
                return [-.197 * c, .011 * he(Yt * c) ** .73 + 4e-4, r + 6e-4 * i]
            })
        }
        for (const a of [.029, .068]) s.patch("paint", v0, 44, 1, (r, o) => {
            const i = .103 + (a + 9e-4 * o) * Ue(q * r);
            return [i, .011 * he(Yt * i / .197) ** .73 + 6e-4, .011 + (a + 9e-4 * o) * he(q * r)]
        })
    }
    const n = [.067, .069, -.078];
    for (const s of y) {
        const a = [.11 + .049 * s, .053, .073 - .018 * s];
        e.rod("metal", xe, n, a, .0052, 7, .0034), e.rod("chrome", Zt, a, [a[0] + .004 * s, .047, a[2] + .015], .0033, 6, 5e-4)
    }
    e.rod("metal", Le, [.067, .061, -.078], [.067, .077, -.078], .012, 12), e.rod("varnish", Ze, n, [.056, .07, -.104], .0058, 7)
}

function W5(e) {
    const t = e.compact ? 20 : 42;

    function n(s, a, r, o, i) {
        s.patch("metal", Q, t, 1, (c, l) => {
            const f = q * c;
            return [(a + l * i) * he(f), (r + l * i) * Ue(f), o, .31 * c, .001 * l]
        }, {
            rough: .38,
            metal: .78
        })
    }
    for (const s of y) {
        for (const r of [0, 1]) {
            const o = .134 - .004 * r,
                i = .086 - .004 * r;
            e.plane("metal", r ? xe : Q, 0, s * i, 0, o * 2, r ? 62e-5 : .00117), e.plane("metal", r ? xe : Q, s * o, 0, 0, r ? 62e-5 : .00117, i * 2)
        }
        const a = e.at(.056 * s, 0, 0);
        if (n(a, .049, .049, 4e-5, .0016), n(a, .046, .046, 6e-5, 68e-5), n(a, .025, .046, 13e-5, 87e-5), n(a, .046, .015, 17e-5, 69e-5), a.plane("metal", Le, 0, 0, 19e-5, .0013, .095), a.plane("metal", Le, 0, 0, 22e-5, .095, .001), !e.compact) {
            a.at(0, 0, 25e-5, 0, 0, .374).plane("metal", xe, 0, 0, 0, .001, .113);
            for (let r = 0; r < 41; r++) {
                const o = r * 2.39996,
                    i = .044 * Math.sqrt((r + .68) / 41),
                    c = .00107 + 63e-5 * (1 + Ue(2.17 * r));
                a.at(i * he(o), s * i * Ue(o), 29e-5, 0, 0, Yt / 4).plane("metal", Le, 0, 0, 0, c, c)
            }
            for (const r of y) {
                const o = e.at(s * .119, r * .067, 18e-5, 0, 0, .785);
                o.plane("metal", Le, 0, 0, 0, .007, .007), o.plane("metal", Q, 0, 0, 13e-5, .018, .0012), o.plane("metal", Q, 0, 0, 15e-5, .0012, .018)
            }
        }
    }
}

function G5(e) {
    U5(e.at(-.147, .005, .042, .124));
    const t = e.at(-.519, .005, -.093);
    t.box("enamel", gs, 0, .036, 0, .089, .068, .093, .017), t.lathe("metal", Q, 0, 0, 0, [
        [.037, .069],
        [.038, .079],
        [.035, .083],
        [.029, .083],
        [.028, .067]
    ], 12), t.rod("enamel", 1053472, [0, .07, 0], [0, .074, 0], .029, 12), t.rod("metal", xe, [-.069, 0, .065], [-.069, .017, .065], .037, 12);
    const n = e.at(-.446, .013, .093, -.587);
    n.rod("enamel", gs, [0, 0, -.071], [0, 0, .068], .007, 8, .009), n.rod("metal", Le, [0, 0, .024], [0, 0, .032], .0097, 9), n.rod("metal", Le, [0, 0, -.071], [0, 0, -.086], .0044, 7, 8e-4), n.rod("metal", Le, [0, .008, .033], [0, .009, .065], .0017, 6);
    for (let s = 0; s < 3; s++) {
        const a = e.at(.873 - s * .041, .004 * s, .079 - s * .016, -.117 + s * .163);
        a.box("paper", s === 2 ? l1 : io, 0, .002, 0, .238, .004, .131);
        for (const o of y) a.rod("paper", 13019778, [o * .119, .004, -.065], [0, .0045, .014], .001, 4);
        if (s !== 2) continue;
        const r = a.at(0, .004, .014, .23);
        if (r.patch("enamel", 11350301, e.compact ? 16 : 37, 3, (o, i) => {
                const c = q * o,
                    f = [.0167, .0161, .0122, 8e-5][Math.round(i * 3)] * (1 + (.072 * Ue(5 * c) + .031 * he(9 * c)) * (1 - i)),
                    h = i === 0 ? 0 : i < .5 ? .0032 + 5e-4 * he(3 * c) : .003;
                return [f * he(c), h, f * Ue(c), .114 * o, .025 * i]
            }, {
                rough: .41
            }), r.at(0, .0035, 0, 0, w).torus("enamel", 8396313, 0, 0, 0, .011, .0015, e.compact ? 13 : 27, 5), !e.compact)
            for (let o = -2; o <= 2; o++) {
                const i = .419 * o,
                    c = .008 - 64e-5 * Math.abs(o);
                r.rod("enamel", 14046255, [0, .00345, .005], [c * he(i), .00366, -c * Ue(i)], 58e-5, 5, .0011)
            }
    }
    for (let s = 0; s < 3; s++) {
        const a = e.at(-.94 + s * .019, s * .044, -.026, .043 - .117 * s),
            r = s === 2 ? 2115659 : o1[3 * s + 1],
            o = {
                size: 0,
                ox: -4,
                oy: 6
            };
        a.box("paper", io, 0, .022, 0, .298, .04, .213);
        for (const i of y) a.box("linen", r, 0, .022 + .02 * i, 0, .307, .004, .224, .001, o);
        a.box("linen", r, 0, .022, .11, .308, .044, .008, .003, o);
        for (const i of y) a.box("metal", Q, .117 * i, .024, .114, .004, .042, .002);
        s === 2 && W5(a.at(0, .04432, 0, 0, -w))
    }
}

function Y5(e) {
    e.block(0, .403, 2.854, .806, -.16, .844), e.box("varnish", Ze, 0, .742, .399, 2.854, .085, .79, 0, W0), e.box("metal", xe, 0, .784, .403, 2.854 + .006, .014, .796), e.box("varnish", Jt, 0, .799, .405, 2.854 + .013, .022, .799, .009, W0);
    const n = e.at(0, .81, .465);
    n.box("velvet", v0, 0, .002, 0, 1.243, .004, .564);
    for (const r of y) {
        n.box("metal", Q, 0, .004, r * .264, 1.209, 8e-4, .003), n.box("metal", Q, r * .605, .004, 0, .003, 8e-4, .532);
        const o = e.at(r * .998, 0, .024);
        o.box("varnish", Ze, 0, .352, .338, .747, .704, .676), o.box("metal", Q, 0, .066, .339, .751, .011, .681);
        for (let i = 0; i < 3; i++) {
            const c = o.at(0, .193 + .199 * i, .682);
            c.box("varnish", Jt, 0, 0, 0, .717, .186, .044, 0, W0), c.box("varnish", eo, 0, 0, .022, .636, .121, .011, 0, W0), c.box("varnish", Jt, 0, 0, .028, .61, .098, .009, 0, W0), c.box("metal", xe, 0, 0, .043, .107, .032, .021, e.compact ? 0 : .007), c.rod("metal", Le, [-.081, 0, .058], [.081, 0, .058], .011, 8)
        }
    }
    const s = e.at(-.23, 0, 1.05, .17),
        a = e.compact ? 14 : 32;
    s.block(0, 0, .514, .514, -.14, .59), s.lathe("varnish", Ze, 0, 0, 0, [
        [.241, 0],
        [.241, .028],
        [.225, .047],
        [.126, .064],
        [.071, .107],
        [.053, .321],
        [.088, .36],
        [.24, .37],
        [.249, .401]
    ], a), s.rod("metal", Q, [0, .388, 0], [0, .411, 0], .252, a), s.lathe("velvet", Vo, 0, 0, 0, [
        [.21, .41],
        [.25, .421],
        [.258, .461],
        [.244, .505],
        [.212, .514],
        [0, .522]
    ], a), s.at(0, .436, 0, 0, w).torus("linen", Q, 0, 0, 0, .257, .004, a, 5), _5(e.at(.385, .81, .53, -.134)), G5(n)
}

function H5(e) {
    const t = e.at(12.68, 0, -13.275, w);
    t.box("varnish", Jt, .017, 1.566, .013, 4.345, 3.132, .026), t.box("enamel", v0, 0, 1.971, .036, 3.376, 2.287, .048);
    for (const n of y) {
        t.box("varnish", Ze, n * 1.733, 1.56, .038, .128, 3.12, .072), t.box("metal", Q, n * 1.733, 1.56, .076, .016, 3.12, .015);
        for (let s = -2; s <= 2; s++) t.box("metal", xe, n * 1.461 + s * .041, 1.935, .066, .009, 1.965 - .135 * Math.abs(s), .015)
    }
    t.box("varnish", Ze, 0, .123, .04, 4.21, .246, .08), t.box("metal", xe, 0, .259, .042, 4.24, .026, .09), E5(t.at(0, 1.98, .062)), M3(t.at(2.902), 2.149, 9), Y5(t)
}

function K5(e, t) {
    const n = e.compact ? 16 : 46,
        s = e.at(t ? .46 : -.426, .19, .002);
    for (const i of y) e.plane("metal", Q, i, 0, 0, .013, 1.963), e.plane("metal", Q, 0, .988 * i, 0, 2.013, .013), e.at(.913 * i, .885, .001, 0, 0, Yt * .25).plane("metal", Q, 0, 0, 0, .075, .075);
    t || (s.patch("metal", Le, n * 2, 1, (i, c) => [.191 * c * Ue(q * i), .191 * c * he(q * i), .001]), s.patch("enamel", v0, n * 2, 1, (i, c) => [.16 * c * Ue(q * i) + .03, .16 * c * he(q * i) + .019, .002]));
    for (const [i, c] of [
            [.254, .018],
            [.32, .004],
            [.343, .005]
        ]) s.patch("metal", Q, n * 2, 1, (l, f) => [(i + c * f) * Ue(q * l), (i + c * f) * he(q * l), .003]);
    const a = (i, c) => -.385 - .079 * c + (.021 + .005 * c) * he(7.5 * i + c * .872) + .046 * he(2.73 * i - .62 * c),
        r = [3696737, 4948855, 2775388, 2441803, 4424570, 2179912, 4420452];
    for (let i = 0; i < 7; i++) {
        const c = .003 + .002 * i;
        e.patch("varnish", r[i], n, 1, (l, f) => [1.984 * (l - .5), f ? a(l, i) : -.98, c, 1.984 * l, f * .51], W0), e.patch("metal", i % 2 ? xe : Q, n, 1, (l, f) => [1.984 * (l - .5), a(l, i) + .009 * f, c + .001])
    }
    const o = e.at(t ? -.366 : .364, -.487, .023);
    o.patch("varnish", Ze, 6, 1, (i, c) => [.728 * (i - .5) * (.741 + .259 * c), .128 * c + .157 * (i - .5) ** 2, 0]), o.patch("metal", Q, 6, 1, (i, c) => [.728 * (i - .5), .121 + .157 * (i - .5) ** 2 + .012 * c, .001]), o.plane("metal", Le, -.058, .587, -.0015, .014, .999);
    for (const i of y) {
        const c = i < 0 ? .812 : 1.016;
        o.patch("enamel", i < 0 ? io : l1, n, 1, (l, f) => {
            const h = i * (i < 0 ? .314 : .402) * (1 - l) * (f + .425 * l);
            return [-.058 + i * .015 + h, .179 + .032 * f + (c - .179) * l, .001, .37 * f, l]
        }), e.compact || o.patch("metal", Q, n, 1, (l, f) => {
            const h = i * (i < 0 ? .314 : .402) * (1 - l) * (.841 + .018 * f + .425 * l);
            return [-.058 + i * .015 + h, .206 + (c - .179) * l, .002]
        })
    }
    o.patch("enamel", Vo, 1, 1, (i, c) => [-.06 - .17 * i, 1.036 + .077 * (c - .5) * (1 - i), .002]);
    for (const [i, c, l] of [
            [.55, .719, .236],
            [.165, .58, -.075],
            [.32, .786, -.231]
        ]) {
        const f = e.at(t ? -i : i, c, .006, 0, 0, l);
        for (const h of y) f.patch("enamel", Zt, e.compact ? 5 : 12, 1, (d, m) => [h * .148 * d, .066 * he(d * 2.59) + .032 * d - .022 * m * (1 - d), 0])
    }
    if (!e.compact) {
        const i = i0(t ? 77 : 457);
        for (let c = 0; c < 49; c++) {
            const l = 1.846 * (i() - .5),
                f = .616 + i() * .318,
                h = .003 + .014 * i();
            e.at(l, f, .003, 0, 0, Yt / 4).plane("metal", Le, 0, 0, 0, h, h)
        }
        for (let c = 0; c < 32; c++) {
            const l = 1.667 * (i() - .5),
                f = -.523 - i() * .427;
            (f < -.575 || Math.abs(l) > .612) && e.plane("metal", Le, l, f, .021, .018 + i() * .138, .003)
        }
    }
}

function Z5(e) {
    for (const n of [tc, j5]) {
        const s = e.at(n, 1.99, -17.286);
        s.pose.scale({
            x: ys,
            y: ys,
            z: 1
        }), K5(s, n === tc)
    }
    const t = e.at(k3, q3, -17.04);
    t.rod("metal", xe, [0, -.279, -.26], [0, -.279, -.202], .079, 12, .067), t.tube("metal", e0, [
        [0, -.279, -.204],
        [0, -.283, -.086],
        [0, -.264, -.014],
        [0, -.193, 0]
    ], .021, 8, 6), L3(t, .146)
}

function X5(e) {
    const t = e.compact ? 8 : 24,
        n = e.at(-.179, .042, .011, -.248, -w);
    for (const o of y) {
        const i = n.at(o * .045);
        if (i.lathe("enamel", Zt, 0, 0, 0, [
                [.029, -.066],
                [.036, -.064],
                [.036, -.049],
                [.031, -.044],
                [.024, .017],
                [.021, .028],
                [.021, .048],
                [.017, .051]
            ], t), i.rod("metal", xe, [0, -.071, 0], [0, -.056, 0], .038, t), i.rod("metal", Le, [0, .043, 0], [0, .051, 0], .023, t), i.rod("enamel", gs, [0, .051, 0], [0, .056, 0], .021, t), i.rod("enamel", 1187893, [0, -.071, 0], [0, -.072, 0], .032, t), !e.compact) {
            i.ball("enamel", 1323065, 0, -.071, 0, .029, .006, .029, t, {
                rough: .062,
                metal: .49
            });
            for (const c of [-.04, -.034, .018]) i.at(0, c, 0, 0, w).torus("metal", Q, 0, 0, 0, c > 0 ? .024 : .031, .0018, t, 5)
        }
    }
    if (n.rod("metal", xe, [-.03, -.029, 0], [.03, -.029, 0], .009, 8), n.rod("metal", Q, [0, -.047, 0], [0, .041, 0], .006, 8), n.rod("metal", xe, [0, -.002, 0], [0, .019, 0], .014, t), !e.compact)
        for (let o = 0; o < 22; o++) n.at(0, .008, 0, q * o / 22).box("metal", Q, 0, 0, .014, .002, .021, .002);
    const s = e.at(.139, 0, -.013, .114),
        a = e.compact ? 0 : .018;
    s.box("linen", Vo, 0, .034, 0, .211, .068, .152, a), s.box("metal", xe, 0, .064, 0, .214, .008, .151), s.box("velvet", Ze, 0, .069, 0, .195, .007, .136), s.box("metal", Le, 0, .051, .075, .035, .019, .013);
    const r = s.at(0, .064, -.072, 0, -.212);
    if (r.box("linen", Vo, 0, .068, 0, .208, .139, .025, a), r.box("metal", Q, 0, .068, .013, .191, .126, .003), r.box("velvet", 9062200, 0, .068, .017, .18, .116, .007, a), !e.compact) {
        const o = [
            [-.096, .033, .011],
            [-.062, .005, .058],
            [-.021, .005, .092],
            [.037, .018, .083],
            [.055, .081, .031],
            [.154, .086, -.015],
            [.239, .08, -.031],
            [.289, .021, .017],
            [.335, .005, .061],
            [.412, .005, .026],
            [.349, .005, -.035],
            [.251, .022, -.052]
        ];
        e.tube("linen", Jt, o, .004, 65, 6)
    }
}

function Q5(e) {
    const t = [
            [.494, .497],
            [.495, .695],
            [.489, .852],
            [.461, .961],
            [.411, 1.002],
            [.332, 1.014],
            [.252, 1.023],
            [.184, 1.032],
            [.163, 1.033],
            [.131, 1.036],
            [.102, 1.04]
        ],
        n = (a, r) => {
            const [o, i] = t[r], c = r / (t.length - 1), l = -.831 + (a - .5) * .637 + .043 * he(5 * c) + .03 * a, f = .012 * Ue(19 * a + c) + .009 * he(32 * a - 3 * c);
            return [l, o + .014 + f * (1 - c) + .014 * a * c, .194 + i + .519 * (l / (2.113 - i * .132)) ** 2 + c * f, .65 * a, .87 * c]
        },
        s = [Zt, Zt, Zt, Zt, 14992006, Zt, Vo, Zt, xs, Zt];
    for (let a = 0; a < s.length; a++) e.patch("linen", s[a], e.compact ? 14 : 46, 1, (r, o) => n(r, a + o));
    if (!e.compact)
        for (let a = 0; a < 40; a++) {
            const [r, o, i] = n((a + .5) / 40, 10);
            e.rod("linen", io, [r, o, i], [r + .015 * he(a), o - .057 - .012 * Ue(3 * a), i + .013], .003, 5)
        }
}

function zu(e) {
    const t = e.zone("study").at(0, y3);
    A5(t), C5(t), $5(t), D5(t), N5(t), H5(t), Z5(t)
}
const {
    sin: Pt,
    cos: G0,
    PI: lt
} = Math, J5 = 3.45, qa = 1.55, f1 = .675, Vl = .234, nr = 23.44 * lt / 180, T3 = .324, $c = .108, Cc = T3 + $c, se = 15183453, ke = 16767624, xt = 10379309, Ln = 6570790, gn = 1661270, Gs = 1125175, M1 = 9451048, S3 = 16114104, Zr = 7684899, em = 11102264, Fc = 3874324, _n = {
    rough: .152,
    metal: .81
}, Ys = {
    rough: .239,
    metal: .74
}, ws = [16.93, 5, -13], tm = `
mat2 instrumentTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void orbitInstrument(int id,inout vec3 p,inout vec3 n,float t){
  if(id<50||id>54||id==53)return;
  const vec3 sunAt=vec3(${ws.map(e=>e.toFixed(3)).join(",")});
  const vec3 globe=vec3(0.,0.,${f1});
  float year=.05235987756*t;
  p-=sunAt;
  if(id==54){
    vec2 arbor=vec2(sign(p.x)*${Cc},0.);
    mat2 gear=instrumentTurn(-3.*year);
    p.xz=arbor+gear*(p.xz-arbor);
    n.xz=gear*n.xz;
  }else{
    if(id==51||id==52){
      p-=globe;
      if(id==51){
        mat2 align=instrumentTurn(${nr});
        p.xy=align*p.xy;
        n.xy=align*n.xy;
      }
      mat2 spin=instrumentTurn((id==51?6.:5.)*year);
      p.xz=spin*p.xz;
      n.xz=spin*n.xz;
      if(id==51){
        mat2 polar=instrumentTurn(-${nr});
        p.xy=polar*p.xy;
        n.xy=polar*n.xy;
      }
      p+=globe;
    }
    mat2 annual=instrumentTurn(year);
    p.xz=annual*p.xz;
    n.xz=annual*n.xz;
  }
  p+=sunAt;
}`;

function u0(e, t, n) {
    for (let s = 0; s < t; s++) n(e.at(0, 0, 0, s * q / t), s)
}

function at(e, t, n, s, a = se, r = .009, o = e.compact ? 32 : 64, i = "metal") {
    const c = Math.min(s * .22, r * .25, .002),
        l = e.compact ? [
            [t, n],
            [t, n + s]
        ] : [
            [t - c, n],
            [t, n + c],
            [t, n + s - c],
            [t - c, n + s]
        ];
    e.lathe(i, a, 0, 0, 0, [
        [t - r, n], ...l, [t - r, n + s],
        [t - r, n]
    ], o, Ys)
}

function J(e, t, n, s, a, r = e.compact ? 10 : 18, o = "metal") {
    e.rod(o, t, [0, s, 0], [0, a, 0], n, r, n, o === "metal" ? _n : {
        rough: .219
    })
}

function s0(e, t, n = ke) {
    J(e, n, t, -.0018, .0022, e.compact ? 6 : 10), e.compact || e.box("enamel", Ln, 0, .00232, 0, t * .26, 45e-5, t * 1.59)
}

function Qn(e, t, n, s, a, r, o, i = 0) {
    e.patch(t, n, 1, 1, (c, l) => {
        const f = (c - .5) * (l ? i : o),
            h = l ? r : a;
        return [f, s, h, f, h]
    }, t === "metal" ? _n : {})
}

function nm(e) {
    const t = e.compact ? 40 : 80;
    e.lathe("granite", 2700081, 0, 0, 0, [
        [0, 2e-4],
        [.579, 2e-4],
        [.588, .009],
        [.588, .045],
        [.576, .055],
        [.545, .055],
        [.545, .068],
        [0, .068]
    ], t, {
        rough: .196
    }), at(e, .586, .014, .009, ke, .006, t), e.lathe("varnish", Fc, 0, 0, 0, e.compact ? [
        [.54, .064],
        [.54, .112],
        [.469, .144],
        [.434, .157],
        [.434, .579],
        [.513, .634],
        [.513, .663]
    ] : [
        [.54, .064],
        [.54, .102],
        [.536, .111],
        [.512, .117],
        [.506, .13],
        [.479, .138],
        [.462, .155],
        [.434, .157],
        [.434, .586],
        [.478, .601],
        [.489, .622],
        [.512, .627],
        [.513, .663]
    ], t);
    for (const n of [.069, .133, .57, .621]) at(e, n < .1 ? .546 : n < .2 ? .497 : n < .6 ? .451 : .504, n, .011, se, .019, t);
    u0(e, 12, (n, s) => {
        n.patch("varnish", s % 2 ? Zr : em, e.compact ? 3 : 7, 3, (c, l) => {
            const f = (c - .5) * .492,
                h = .158 + l * .408,
                d = .436 + .007 * Pt(c * lt) + .002 * Pt(l * lt);
            return [d * Pt(f), h, d * G0(f), f * .436 + .216 * s, h]
        }, {
            rough: .27
        });
        const r = n.at(0, 0, 0, lt / 12);
        r.box("varnish", Zr, 0, .364, .434, .061, .42, .041);
        for (const c of y) r.box("metal", xt, c * .025, .362, .454, .008, .412, .014), e.compact || r.box("metal", ke, c * .019, .37, .457, .0033, .393, .006);
        r.box("enamel", gn, 0, .357, .456, .029, .368, .006);
        for (const c of [.186, .539]) r.at(0, c, .46, 0, 0, lt * .25).box("metal", se, 0, 0, 0, .019, .019, .004);
        const o = e.compact ? 2 : 4;
        for (let c = -o; c <= o; c++) {
            const l = c / o;
            n.patch("metal", Math.abs(c) % 2 ? se : ke, 1, 2, (f, h) => {
                const d = l * (.024 + .174 * h) + (f - .5) * (.006 + .018 * h),
                    m = .217 + .001 * c + (.309 - .075 * l * l) * h,
                    p = .436 + .007 * Pt((.5 + d / .492) * lt) + .0032;
                return [p * Pt(d), m, p * G0(d), d * .436, m]
            }, Ys)
        }
        const i = n.at(0, .214, .445, 0, w);
        J(i, se, .022, -.004, .002, 12), J(i, M1, .015, .002, .004, 10, "enamel")
    }), e.lathe("varnish", Zr, 0, 0, 0, e.compact ? [
        [.48, .64],
        [.594, .661],
        [.664, .699],
        [.742, .713],
        [.768, .73],
        [.768, .807],
        [.752, .819],
        [0, .819]
    ] : [
        [.48, .64],
        [.568, .654],
        [.599, .663],
        [.633, .692],
        [.661, .696],
        [.672, .708],
        [.721, .708],
        [.74, .712],
        [.752, .725],
        [.762, .727],
        [.768, .734],
        [.768, .796],
        [.757, .81],
        [.749, .819],
        [0, .819]
    ], t), at(e, .772, .74, .013, xt, .011, t), at(e, .771, .785, .009, ke, .011, t), at(e, .771, .754, .028, gn, .006, t, "enamel"), u0(e, e.compact ? 12 : 36, (n, s) => {
        const a = n.at(0, .768, .772, 0, w);
        s % 3 === 0 ? s0(a, .008) : a.at(0, 0, 0, lt * .25).box("metal", se, 0, 3e-4, 0, .009, .002, .009)
    })
}

function om(e) {
    const t = e.compact ? 44 : 88;
    at(e, .751, .812, .014, se, .189, t), at(e, .742, .825, .004, Gs, .055, t, "enamel"), at(e, .674, .825, .013, ke, .023, t), at(e, .633, .825, .004, gn, .059, t, "enamel");
    const n = e.compact ? 120 : 360;
    u0(e, n, (s, a) => {
        const r = a % (n / 12) === 0,
            o = a % (n / 60) === 0;
        Qn(s, "metal", r ? ke : se, .82965, .739, r ? .692 : o ? .706 : .724, r ? .008 : o ? .004 : .0017, r ? .003 : .0013)
    }), u0(e, 8, (s, a) => {
        const r = s.at(0, .8297, .603);
        u0(r, 8, (o, i) => {
            const c = i % 2 === 0;
            Qn(o, "metal", c ? ke : se, 0, 0, c ? .026 : .016, c ? .011 : .007)
        }), J(r, a % 2 ? S3 : M1, .0055, 0, .0019, 8, "enamel")
    }), u0(e, 48, (s, a) => {
        a % 6 && Qn(s, "metal", se, .8298, .627, .607, .011, .002), a % 2 === 0 && Qn(s, "metal", xt, .8201, .556, .514, .006, .002)
    })
}

function am(e) {
    const t = e.compact ? 14 : 28;
    for (const n of [.366, .543]) at(e, n, .818, .002, se, .004, t * 3);
    u0(e.at(0, 0, 0, lt / 8), 8, (n, s) => {
        const a = n.at(0, .8205, .453),
            r = t / 2;
        J(a, se, .068, -.003, 0, t);
        const o = (i, c, l, f) => {
            const h = G0(f),
                d = f > lt ? -1 : 1;
            a.patch("enamel", i, 1, r, (m, p) => {
                const u = lt * p;
                return [l * Pt(u) * d * (m ? h : 1), c, l * G0(u), m * .12, p * .12]
            })
        };
        if (o(Gs, 4e-4, .063, lt), s && o(S3, 9e-4, .051, s * lt / 4), !e.compact)
            for (const i of y) s0(a.at(0, 0, i * .0595, s + i), .002), Qn(n, "metal", ke, .8197, .453 + i * .071, .453 + i * .085, .007, 7e-4)
    }), u0(e, 48, (n, s) => {
        s % 6 !== 0 && Qn(n, "metal", se, .8195, .342, .36, .003, 4e-4)
    })
}

function rm(e) {
    const t = e.at(Cc, 0, 0),
        n = e.compact ? 10 : 18;
    J(t, Ln, .039, .818, .857, n), J(t, se, .022, .856, .879, n);
    const s = t.motion(54);
    Dc(s.at(0, .885, 0, lt / 24), $c, 24, 5), J(s, Ln, .012, .897, .987, n);
    const a = s.at(0, .955, 0);
    at(a, .093, -.006, .012, se, .009, n * 2), u0(a, 3, o => {
        o.rod("metal", se, [0, 0, 0], [0, 0, .096], .006, n);
        const i = o.at(0, 0, .088);
        J(i, xt, .016, -.022, .023, n), J(i, M1, .017, -.011, .011, n, "enamel"), s0(i.at(0, .023), .006)
    }), s0(s.at(0, .987), .01);
    const r = t.at(0, 0, .137);
    J(r, Ln, .011, .819, .911, n), Qn(r, "metal", ke, .911, .005, -.048, .021, 5e-4), s0(r.at(0, .911), .0052)
}

function Dc(e, t, n, s) {
    const a = e.compact ? 4 : 7;
    e.patch("metal", se, n * 4, a, (i, c) => {
        const l = Math.round(i * n * 4),
            f = l % 4,
            h = (Math.floor(l / 4) + [-.301, -.155, .155, .301][f]) * q / n,
            d = f === 0 || f === 3 ? t - .0104 : t + .009,
            [m, p] = (e.compact ? [
                [t * .8, -.012],
                [d, -.012],
                [d, .012],
                [t * .8, .012],
                [t * .8, -.012]
            ] : [
                [t * .8, -.012],
                [d, -.012],
                [d, .0099],
                [d - .0017, .012],
                [t * .81, .012],
                [t * .8, .0103],
                [t * .8, -.01],
                [t * .8, -.012]
            ])[Math.round(c * a)];
        return [Pt(h) * m, p, G0(h) * m, h * t, m + c * .054]
    }, Ys);
    const r = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
        [-1, -1]
    ];
    u0(e, s, (i, c) => {
        i.patch("metal", xt, e.compact ? 3 : 8, 4, (l, f) => {
            const h = .115 * Pt(l * lt),
                [d, m] = r[Math.round(4 * f)],
                p = t * (.17 + .66 * l);
            return [p * Pt(h) + d * t * (.067 - .033 * l), .008 * m, p * G0(h), p, t * f * .23]
        }, _n), !e.compact && t > .2 && (i.patch("metal", ke, 8, 1, (l, f) => {
            const h = t * (.225 + .586 * l),
                d = .115 * Pt((h / t - .17) / .66 * lt);
            return [h * Pt(d) + .0037 * (f - .5), .0083, h * G0(d), h, f * .004]
        }), s0(i.at(0, .0121, t * .874, c * .638), .0064))
    });
    const o = e.compact ? 16 : 32;
    J(e, xt, t * .226, -.012, .012, o), at(e, t * .217, .01, .011, ke, t * .074, o), e.compact || at(e, t * .848, .0115, .0021, ke, .003, o * 2)
}

function sm(e) {
    const t = e.at(-Cc, 0, 0),
        n = e.compact ? 12 : 20;
    J(t, Ln, .055, .819, .85, n), J(t, se, .028, .847, .871, n);
    for (const o of y) {
        const i = t.at(0, .82, o * .068);
        i.box("metal", xt, 0, .008, -o * .015, .047, .014, .052), s0(i, .007)
    }
    const s = t.motion(54);
    Dc(s.at(0, .885, 0, lt / 24), $c, 24, 5), J(s, Gs, .018, .856, .991, n, "enamel");
    for (const o of [.921, .97]) at(s, .026, o, .012, se, .011, n);
    const a = s.at(0, .98, 0);
    at(a, .153, -.01, .02, se, .023, e.compact ? 28 : 52), at(a, .154, -.005, .009, Fc, .005, e.compact ? 24 : 52, "varnish"), e.compact || at(a, .148, .009, .0026, ke, .004, 48), u0(a, 6, (o, i) => {
        o.rod("metal", se, [0, .001, .016], [0, 0, .135], .009, e.compact ? 5 : 9, .0067), i && !e.compact && s0(o.at(0, .0101, .138, i), .0048)
    }), J(a, ke, .021, .01, .019, n), s0(a.at(0, .019, 0, .672), .009, Ln);
    const r = a.at(0, 0, .142);
    J(r, ke, .012, .01, .028, n), r.lathe("varnish", Zr, 0, 0, 0, [
        [.01, .022],
        [.019, .026],
        [.019, .033],
        [.016, .045],
        [.015, .061],
        [.019, .073],
        [.018, .079],
        [.011, .082]
    ], n), J(r, se, .012, .081, .085, n), s0(r.at(0, .085, 0), .006)
}

function im(e) {
    const t = e.compact ? 18 : 36;
    e.lathe("metal", xt, 0, 0, 0, [
        [.117, .818],
        [.117, .834],
        [.092, .839],
        [.086, .855],
        [.055, .859],
        [.055, .871]
    ], t), J(e, Ln, .039, .855, 1.222, t);
    for (const s of [.858, 1.202]) at(e, .069, s, .012, se, .031, t);
    e.lathe("metal", se, 0, 0, 0, [
        [.052, 1.211],
        [.052, 1.232],
        [.038, 1.238],
        [.031, 1.269],
        [.03, 1.334],
        [.043, 1.346],
        [.044, 1.36],
        [.067, 1.375],
        [.068, 1.397],
        [.057, 1.403]
    ], t, _n), at(e, .07, 1.38, .009, xt, .007, t);
    const n = e.motion(50);
    Dc(n.at(0, .885, 0), T3, 72, 8), J(n, xt, .054, .901, 1.132, t), J(n, gn, .056, .947, 1.064, t, "enamel");
    for (const s of [.917, .941, 1.064, 1.107]) at(n, .065, s, .012, ke, .012, t);
    J(n, se, .083, 1.114, 1.194, t), at(n, .086, 1.149, .018, Ln, .007, t), u0(n, 8, (s, a) => s0(s.at(0, 1.194, .069, a + 1), .0066))
}

function cm(e) {
    const t = e.motion(50),
        n = e.compact ? 12 : 22;
    for (const i of y) {
        const c = t.at(0, 1.153, 0, i < 0 ? lt : 0),
            l = i < 0 ? .436 : f1;
        for (const f of y) {
            const h = [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1],
                [-1, -1]
            ];
            c.patch("metal", se, e.compact ? 6 : 14, 4, (d, m) => {
                const [p, u] = h[Math.round(4 * m)], v = f * (.023 + .019 * Pt(d * lt) + .006 * Pt(3 * lt * d)), b = .014 + .014 * (1 - d) ** 2 + .009 * d ** 4;
                return [v + p * .007, u * b, .05 + d * (l - .05), d * l, m * .078]
            }, _n), e.compact || c.patch("enamel", gn, 18, 1, (d, m) => [f * (.0305 + .019 * Pt(d * lt) + .006 * Pt(3 * lt * d)), .007 * (m - .5), .05 + d * (l - .05), d * l, m * .007])
        }
        for (const f of [.33, .73]) {
            const h = .05 + f * (l - .05);
            if (c.rod("metal", xt, [-.046, 0, h], [.046, 0, h], .009, 8), !e.compact)
                for (const d of y) s0(c.at(d * .046, 0, h, .43, 0, -d * w), .006)
        }
    }
    const s = t.at(0, .865, .662, 0, w);
    J(s, xt, .027, -.013, .013, n), J(s, ke, .017, -.016, .016, n), J(s, Ln, .009, -.027, .034, n), t.rod("metal", ke, [-.049, 1.148, .568], [.049, 1.148, .568], .009, n);
    for (const i of y) t.rod("metal", se, [0, .866, .662 + i * .022], [0, 1.115, f1 + i * .017], .008, n, .013), t.rod("metal", xt, [0, .977, .662 + i * .022], [0, 1.148, .568], .007, n, .009);
    const a = t.at(0, 0, f1);
    J(a, xt, .042, 1.102, 1.201, n), J(a, Ln, .015, 1.198, 1.391, n);
    for (const i of [1.1, 1.181]) at(a, .046, i, .012, se, .012, n);
    const r = t.at(0, 1.153, -.347, 0, -w);
    r.lathe("varnish", Fc, 0, 0, 0, [
        [.032, 0],
        [.061, .003],
        [.073, .021],
        [.075, .037],
        [.075, .099],
        [.072, .117],
        [.054, .13],
        [.029, .132],
        [.014, .134]
    ], n), J(r, xt, .046, -.004, .009, n);
    for (const i of [.022, .093]) at(r, .078, i, .014, se, .009, n);
    J(r, ke, .015, .13, .169, n), J(r, xt, .024, .167, .18, n), s0(r.at(0, .18), .009);
    const o = t.at(0, .851, .719);
    J(o.at(0, 0, -.03), xt, .007, 0, .016, n), o.box("metal", se, 0, 0, 0, .014, .006, .082), Qn(o, "enamel", M1, .0034, .001, .045, .022, .001), s0(o.at(0, .0033, -.03), .0041)
}

function lm(e) {
    for (const t of y) {
        const n = e.at(0, 0, 0, t < 0 ? lt : 0),
            s = e.compact ? 12 : 22;
        for (const o of y) {
            const i = [
                [.173, .615, .421],
                [.169, .675, .581],
                [.145, .701, .759],
                [.108, .786, .888],
                [.052, .913, .943],
                [.026, 1.057, .974],
                [.012, 1.143, .976]
            ];
            n.tube("metal", se, i.map(([l, f, h]) => [l * o, f, h]), .022, e.compact ? 10 : 19, e.compact ? 5 : 9, !1, Ys), e.compact || n.tube("metal", ke, i.map(([l, f, h]) => [l * o, f + .013, h + .014]), .004, 17, 5);
            const c = n.at(.145 * o, .734, .76, 0, w);
            J(c, xt, .034, -.016, .02, s), s0(c.at(0, .021), .012)
        }
        const a = n.at(0, 0, .978);
        a.lathe("metal", xt, 0, 0, 0, [
            [.008, 1.032],
            [.029, 1.051],
            [.034, 1.079],
            [.033, 1.148],
            [.026, 1.167],
            [.02, 1.18],
            [.02, 1.462],
            [.027, 1.47],
            [.03, 1.497],
            [.024, 1.521]
        ], s, _n), J(a, gn, .022, 1.199, 1.438, s, "enamel");
        for (const o of [1.099, 1.161, 1.195, 1.436, 1.473]) at(a, o < 1.18 ? .036 : .029, o, .011, ke, .012, s);
        e.compact || u0(a, 8, o => o.rod("metal", se, [0, 1.195, .022], [0, 1.444, .022], .0029, 5));
        const r = n.at(0, qa, .981, 0, w);
        J(r, xt, .043, -.021, .028, s), J(r, ke, .034, .028, .031, s), J(r, gn, .028, .031, .032, s, "enamel"), s0(r.at(0, .032, 0, 1.3), .014)
    }
}

function fm(e) {
    const t = e.compact ? 56 : 104,
        n = .986,
        s = .866,
        a = e.at(0, qa, 0, 0, 0, -.336);
    if (at(a, 1.005, -.017, .034, se, .034, t * 2), a.patch("enamel", Gs, t * 2, 1, (f, h) => [1.0057 * Pt(q * f), (h - .5) * .021, 1.0057 * G0(q * f), q * f, h * .021]), !e.compact)
        for (const f of y) a.patch("enamel", gn, t * 2, 1, (h, d) => {
            const m = .977 + .021 * d;
            return [m * Pt(h * q), f * .0175, m * G0(h * q), h * q, m]
        });
    const r = e.compact ? 120 : 360;
    u0(a, r, (f, h) => {
        const d = h % (r / 12) === 0,
            m = h % (r / 60) === 0;
        if (d) {
            const p = f.at(0, 0, 1.006, 0, 0, lt / 4);
            p.box("metal", ke, 0, 0, 0, .021, .021, .006), p.box("enamel", h % 2 ? gn : M1, 0, 0, .003, .013, .013, .002)
        } else f.plane("metal", ke, 0, m ? 0 : -.004, 1.0062, m ? .004 : .002, m ? .018 : .009);
        if (!e.compact)
            for (const p of y) Qn(f, "metal", m ? ke : se, p * .018, .996, m ? .977 : .986, .0029, .0017)
    }), a.patch("enamel", gn, t * 2, 1, (f, h) => [.9702 * Pt(q * f), (h - .5) * .019, .9702 * G0(q * f), q * f, h * .019]), u0(a, e.compact ? 60 : 180, (f, h) => {
        const d = h % (e.compact ? 5 : 15) === 0;
        f.plane("metal", ke, 0, 0, .9697, d ? .006 : .002, d ? .018 : .01)
    });
    const o = e.compact ? [
            [-.012, -.021],
            [-.012, .021],
            [.012, .021],
            [.012, -.021],
            [-.012, -.021]
        ] : [
            [-.01, -.021],
            [-.012, -.019],
            [-.012, .019],
            [-.01, .021],
            [.01, .021],
            [.012, .019],
            [.012, -.019],
            [.01, -.021],
            [-.01, -.021]
        ],
        i = (f, h, d) => [f, qa + (s + h) * Pt(d), (n + h) * G0(d), d, h];
    e.patch("metal", se, t, o.length - 1, (f, h) => {
        const [d, m] = o[Math.round(h * (o.length - 1))];
        return i(d, m, f * lt)
    }, _n);
    for (const f of y) {
        e.patch("enamel", gn, t, 1, (d, m) => i(f * .0124, (m - .5) * .027, d * lt));
        const h = e.compact ? 60 : 180;
        for (let d = 1; d < h; d++) {
            const m = lt * d / h;
            if (d % (h / 6) === 0) {
                const p = e.at(f * .0124, qa + s * Pt(m), n * G0(m), 0, 0, -f * w);
                J(p, ke, .016, -.001, .0025, 12), J(p, M1, .011, .0025, .005, 10, "enamel"), s0(p.at(0, .005), .005)
            } else {
                const p = d % (h / 30) === 0;
                e.patch("metal", ke, 1, 1, (u, v) => i(.0129 * f, .012 - (p ? .024 : .014) * v, m + (u - .5) * (p ? .0045 : .0019)))
            }
        }
    }
    const c = e.at(0, qa + s, 0),
        l = e.compact ? 12 : 22;
    J(c, xt, .031, .011, .03, l), J(c, ke, .025, .03, .037, l), c.ball("enamel", gn, 0, .053, 0, .019, .02, .019, l), J(c, ke, .011, .068, .077, l)
}

function hm(e) {
    const t = e.at(0, qa, 0),
        n = .167;
    t.motion(53).ball("lamp", 16766360, 0, 0, 0, n, n, n, e.compact ? 26 : 48, {
        fx: 153,
        glow: 3.6,
        size: 0
    });
    const s = e.compact ? 18 : 34;
    t.lathe("metal", se, 0, 0, 0, [
        [.049, .159],
        [.048, .165],
        [.031, .17],
        [.03, .178],
        [.013, .183],
        [.008, .214],
        [.002, .224]
    ], s, _n);
    const a = t.at(0, 0, 0, w);
    a.torus("metal", ke, 0, 0, 0, .215, .0048, e.compact ? 40 : 76, e.compact ? 5 : 8, _n), e.compact || a.torus("metal", xt, 0, 0, 0, .227, .0022, 76, 5);
    const r = a.at(0, 0, 0, 0, w);
    u0(r, 32, (o, i) => {
        if (i % 16 === 0) return;
        const c = i % 4 === 0 ? .261 : i % 2 === 0 ? .244 : .23;
        for (const l of y) Qn(o, "metal", i % 2 ? se : ke, l * .001, .214, c, i % 4 === 0 ? .015 : .009, 5e-4)
    })
}

function dm(e) {
    const t = e.motion(50).at(0, qa, f1),
        n = .144,
        s = t.at(0, 0, 0, 0, 0, -nr),
        a = s.motion(51),
        r = e.compact ? 26 : 48;
    a.ball("enamel", 2386079, 0, 0, 0, n, n, n, r, {
        fx: 151,
        rough: .165,
        size: 0
    });
    for (const o of e.compact ? [0] : [-nr, 0, nr]) a.patch("metal", ke, r, 1, (i, c) => {
        const l = o + (c - .5) * (o ? .008 : .014),
            f = (n + 42e-5) * G0(l);
        return [f * Pt(q * i), (n + 42e-5) * Pt(l), f * G0(q * i), i, c * .002]
    }, _n);
    s.torus("metal", se, 0, 0, 0, .172, .0051, e.compact ? 32 : 60, e.compact ? 5 : 8, _n), e.compact || (s.torus("metal", xt, 0, 0, 0, .181, .0029, 60, 6), u0(s.at(0, 0, 0, 0, w), 48, (o, i) => {
        o.box("metal", ke, 0, 0, .176, i % 4 === 0 ? .0045 : .002, .003, .011)
    }));
    for (const o of y) {
        const i = s.at(0, 0, 0, 0, o < 0 ? lt : 0),
            c = e.compact ? 10 : 18;
        J(i, se, .024, .141, .147, c), J(i, xt, .006, .147, .188, c), J(i, ke, .012, .166, .18, c), s0(i.at(0, .188, 0), .008)
    }
    J(t, ke, .02, -.193, -.166, e.compact ? 10 : 18)
}

function mm(e) {
    const t = e.motion(52).at(0, 1.265, f1),
        n = e.compact ? 10 : 18;
    J(t, xt, .028, -.038, .029, n), at(t, .035, -.028, .011, se, .009, n), at(t, .032, .009, .01, ke, .006, n);
    for (const o of y) t.rod("metal", se, [.013 * o, 0, -.085], [.008 * o, 0, Vl], .0056, n, .0044);
    const s = t.at(0, 0, -.086);
    J(s, Ln, .023, -.027, .027, n), at(s, .026, -.011, .022, se, .006, n);
    const a = t.at(0, 0, Vl);
    J(a, se, .019, -.015, .015, n), J(a, Ln, .0051, .015, .282, n), J(a, se, .0095, .248, .275, n);
    const r = a.at(0, .318, 0);
    if (r.ball("enamel", 15916203, 0, 0, 0, .048, .048, .048, e.compact ? 14 : 24, {
            fx: 152,
            size: 0,
            rough: .294
        }), J(r, se, .009, .046, .056, n), !e.compact)
        for (const [o, i, c] of [
                [-1.3, .16, .009],
                [-1.03, .29, .004],
                [-.34, -.6, .0048],
                [1.67, 0, .0063],
                [.07, .36, .006],
                [.47, -.43, .0036],
                [2.51, .51, .009],
                [2.25, .7, .0035],
                [-2.06, -.47, .0071]
            ]) r.at(0, 0, 0, o, i).torus("enamel", 12823419, 0, 0, Math.sqrt(.048 ** 2 - c * c), c, 81e-5, 10, 4)
}

function ku(e) {
    const t = e.zone("tellurium").at(ws[0], J5, ws[2]);
    nm(t), om(t), am(t), rm(t), lm(t), fm(t), sm(t), im(t), cm(t), hm(t), dm(t), mm(t), t.block(0, 0, 1.48, 1.48, 0, 2.485);
    for (const n of y) t.block(0, n * .886, .292, .248, -.05, 2.03)
}
const {
    sin: _e,
    cos: St,
    PI: br,
    abs: zi,
    sqrt: pm
} = Math, to = 15852994, nc = 16182490, L1 = 2057833, Ic = 8557699, zs = 10041644, A0 = 14459992, oc = 13596995, ac = 14860158, um = 11056042, T1 = 13544798, Oc = 8338718, Bl = 4926235, rc = 2250105, Nl = 5334339, vm = 2760216, bm = 9455395, Y0 = {
    fx: 169,
    size: 1,
    rough: .153,
    metal: .744
}, or = {
    rough: .281,
    fx: 122
}, Ne = (e, t, n) => e.compact ? t : n;

function xm(e, t, n) {
    const s = e.at(0, 1.192, .146),
        a = (t - .36) / 2;
    s.rod("metal", A0, [-a, 0, 0], [a, 0, 0], .018, Ne(s, 7, 14), .018, Y0);
    const r = Ne(s, 8, 16);
    for (const o of y) {
        const i = s.at(a * o, 0, 0, 0, w);
        i.lathe("metal", A0, 0, 0, 0, [
            [.057, -.127],
            [.057, -.117],
            [.044, -.11],
            [.042, -.104],
            [.022, -.094],
            [.014, -.067],
            [.015, -.031],
            [.022, -.025],
            [.022, .007],
            [.016, .02]
        ], r, Y0), i.rod("enamel", L1, [0, .018, 0], [0, .026, 0], .016, r, .011), s.rod("metal", ac, [(a - .046) * o, 0, 0], [(a - .026) * o, 0, 0], .021, r, .021, Y0)
    }(n === 0 || n === 3) && gm(s.at(n ? .098 : -.126), n ? .413 : .492, n ? .547 : .693, n ? Ic : nc, n ? to : L1, n), n === 2 && ym(s.at(-.188, 0, 0))
}

function gm(e, t, n, s, a, r) {
    const o = Ne(e, 14, 32),
        i = Ne(e, 5, 11),
        c = f => .61 * St(23 * f + r) + .32 * _e(39 * f) + .26 * _e(17 * f + 1),
        l = f => .027 + .004 * c(f);
    e.patch("terry", s, o, Ne(e, 4, 8), (f, h) => {
        const d = w * (2 * h - 1),
            m = l(f);
        return [(.5 - f) * t, m * St(d), m * _e(d), f * t, .085 * h]
    });
    for (const f of y) {
        const h = n * (f < 0 ? .737 : 1),
            d = (p, u, v = 0) => {
                const b = f > 0 ? p : 1 - p,
                    g = .825 * c(b + .023 * u) + .175 * St(51 * b + u * 5),
                    x = (.5 - b) * t + .024 * u * _e(7.55 * b + r + .83 * u),
                    k = -h * u + .022 * u * u * _e(9 * b + r) + .005 * u * g,
                    S = l(b) + .017 * u * g + .013 * u * u + .014 * _e(u * br + .11 * r) * u;
                return [x, k, f * (S + v), b * t, h * u]
            };
        if (e.patch("terry", s, o, i, (p, u) => d(p, u)), f < 0) continue;
        for (const [p, u] of [
                [.018, .023],
                [.029, .038],
                [.046, .079],
                [.086, .095],
                [.101, .106]
            ]) e.patch("linen", a, o, 1, (v, b) => d(v, 1 - (u + b * (p - u)) / n, .0019));
        const m = Ne(e, 15, 33);
        for (let p = 0; p < m; p++) {
            const [u, v, b] = d((p + .5) / m, 1);
            e.rod("linen", s, [u, v + .003, b], [u + .004 * _e(p), v - .027 - .005 * St(p), b + .004], .003, Ne(e, 3, 5), .001)
        }
    }
}

function ym(e) {
    e.tube("linen", T1, [
        [-.004, -.126, .008],
        [-.015, -.093, -.015],
        [-.009, 0, -.025],
        [0, .022, .001],
        [.01, 0, .024],
        [.016, -.106, .018],
        [.004, -.126, .008]
    ], .0032, Ne(e, 15, 26), Ne(e, 4, 6));
    const t = e.at(0, -.139, 0, -.247, 0, -.128);
    t.box("varnish", 11495744, 0, -.106, 0, .038, .272, .018, .008, or), t.torus("metal", A0, 0, .012, .009, .007, .002, Ne(e, 7, 15), 4, Y0), t.ball("varnish", Oc, 0, -.271, .003, .067, .093, .022, Ne(e, 10, 18), or);
    const n = Ne(e, 2, 4);
    for (let s = -n; s <= n; s++)
        for (let a = -n; a <= n; a++) {
            if (s * s + a * a > n * n) continue;
            const r = .056 * s / n,
                o = .078 * a / n;
            t.rod("terry", (s + a) % 2 ? T1 : to, [r, o - .271, .01], [1.06 * r, 1.06 * o - .271, .046 + .002 * _e(s + a)], .036 / n, Ne(e, 4, 7), .042 / n)
        }
}

function wm(e) {
    const t = Ne(e, 17, 34);
    e.lathe("metal", oc, 0, 0, 0, [
        [.048, 0],
        [.051, .005],
        [.044, .014],
        [.037, .02],
        [.073, .045],
        [.083, .079],
        [.086, .112],
        [.081, .139],
        [.059, .17],
        [.029, .194],
        [.023, .229],
        [.028, .251],
        [.04, .259],
        [.042, .27],
        [.034, .275]
    ], t, Y0), e.lathe("metal", A0, 0, 0, 0, [
        [.039, .261],
        [.046, .267],
        [.046, .273],
        [.041, .277],
        [.031, .283],
        [.019, .294],
        [.011, .311],
        [.004, .313]
    ], t, Y0), e.ball("enamel", L1, 0, .313, 0, .014, .016, .014, Ne(e, 7, 12));
    for (const [a, r, o] of [
            [.08, .071, .014],
            [.087, .109, .008],
            [.068, .161, .007],
            [.029, .223, .012]
        ]) e.lathe("metal", A0, 0, 0, 0, [
        [a - .004, r - o],
        [a, r - .5 * o],
        [a, r + .5 * o],
        [a - .004, r + o]
    ], t);
    const n = [
        [.076, .096, 0],
        [.112, .081, 0],
        [.147, .114, 0],
        [.142, .176, 0],
        [.092, .214, 0],
        [.063, .241, 0],
        [.025, .236, 0]
    ];
    e.tube("metal", A0, n, .007, Ne(e, 13, 29), Ne(e, 5, 9), !1, Y0), e.ball("metal", A0, -.078, .109, 0, .018, .029, .024, Ne(e, 7, 12));
    const s = [
        [.079, .106, .018, .18],
        [.111, .123, .016, .56],
        [.132, .151, .012, 1.04],
        [.153, .193, .009, 1.17],
        [.166, .228, .008, .92],
        [.181, .242, .01, .56],
        [.196, .24, .013, .028],
        [.201, .243, .015, .082],
        [.202, .243, .011, .082],
        [.193, .241, .008, .11],
        [.176, .229, .005, .62]
    ];
    e.patch("metal", oc, Ne(e, 8, 14), s.length - 1, (a, r) => {
        const [o, i, c, l] = s[Math.round(r * (s.length - 1))];
        return [-o + c * St(q * a) * _e(l), i + c * St(q * a) * St(l), c * _e(q * a), .082 * a, .24 * r]
    }, Y0), e.rod("rubber", vm, [-.182, .234, 0], [-.188, .236, 0], .006, 8);
    for (let a = 0; a < 12; a++) e.at(0, .132, 0, q * a / 12).patch("enamel", L1, 1, 1, (o, i) => [.009 * (o - i), .014 * (o + i - 1), .084 - .005 * (o + i - 1)])
}

function El(e) {
    const t = Ne(e, 14, 26);
    e.lathe("metal", oc, 0, 0, 0, [
        [.034, 0],
        [.037, .006],
        [.064, .019],
        [.079, .042],
        [.081, .071],
        [.076, .076]
    ], t), e.lathe("satin", um, 0, 0, 0, [
        [.075, .076],
        [.074, .051],
        [.066, .032],
        [.049, .017],
        [.002, .012]
    ], t), e.lathe("metal", A0, 0, 0, 0, [
        [.082, .067],
        [.085, .075],
        [.08, .081],
        [.073, .079],
        [.073, .073]
    ], t, Y0);
    const n = e.at(.078, .055, 0, 0, 0, -1.33);
    n.lathe("metal", A0, 0, 0, 0, [
        [.014, -.006],
        [.017, .009],
        [.007, .034],
        [.008, .083]
    ], 9, Y0), n.lathe("varnish", Oc, 0, 0, 0, [
        [.008, .064],
        [.012, .072],
        [.009, .129],
        [.014, .165],
        [.013, .173],
        [.001, .18]
    ], t), n.rod("metal", A0, [0, .15, 0], [0, .154, 0], .013, 10)
}

function zm(e) {
    const t = Ne(e, 14, 27),
        n = e.at(0, .001);
    n.patch("enamel", to, t, 2, (f, h) => {
        const [d, m] = [
            [.003, .001],
            [.909, .001],
            [1, .029]
        ][Math.round(2 * h)];
        return [.223 * d * _e(q * f), m, .158 * d * St(q * f), .97 * f, .04 * h]
    }), n.patch("metal", A0, t, 1, (f, h) => {
        const d = 1 - .026 * h;
        return [.223 * d * _e(q * f), .029 + .004 * h, .158 * d * St(q * f), .89 * f, .007 * h]
    }, Y0), n.patch("enamel", to, t, 2, (f, h) => {
        const [d, m] = [
            [.974, .033],
            [.902, .005],
            [.003, .005]
        ][Math.round(2 * h)];
        return [.223 * d * _e(q * f), m, .158 * d * St(q * f), .97 * f, .04 * h]
    });
    const s = n.at(.081, .005, .011);
    s.lathe("enamel", rc, 0, 0, 0, [
        [.051, 0],
        [.066, .014],
        [.067, .071],
        [.059, .083],
        [.059, .096],
        [.051, .096],
        [.05, .079]
    ], t), s.lathe("metal", ac, 0, 0, 0, [
        [.0675, .051],
        [.0675, .054],
        [.068, .055],
        [.068, .056]
    ], t, Y0), s.patch("enamel", 6047009, t, 4, (f, h) => {
        const d = .001 + .052 * h;
        return [d * St(f * q), .081 + .004 * _e(2 * q * f) * h - .011 * (1 - h), d * _e(q * f), .24 * f, .09 * h]
    }, {
        rough: .153
    });
    const a = e.at(.302, 0, .074, .16);
    a.lathe("metal", A0, 0, 0, 0, [
        [.059, 0],
        [.063, .004],
        [.063, .018],
        [.057, .021],
        [.037, .022],
        [.031, .026],
        [.001, .025]
    ], t, Y0), a.lathe("enamel", rc, 0, 0, 0, [
        [.033, .026],
        [.029, .027],
        [.001, .027]
    ], t);
    for (let f = 0; f < 7; f++) a.at(0, .027, 0, f * q / 7).patch("metal", ac, 1, 1, (d, m) => [.006 * (d - m), .001, .016 + .009 * (d + m - 1)]);
    const r = n.at(-.037, .005, -.053);
    r.lathe("enamel", bm, 0, 0, 0, [
        [.024, 0],
        [.031, .005],
        [.031, .088],
        [.027, .096],
        [.015, .107],
        [.013, .123],
        [.017, .127],
        [.017, .134],
        [.011, .137]
    ], t, {
        rough: .086
    }), r.rod("metal", A0, [0, .124, 0], [0, .133, 0], .018, t), r.rod("cork", T1, [0, .134, 0], [0, .148, 0], .011, t, .013), r.lathe("linen", to, 0, 0, 0, [
        [.0316, .019],
        [.0316, .072]
    ], t);
    for (const f of [.023, .067]) r.lathe("enamel", zs, 0, 0, 0, [
        [.032, f],
        [.032, f + .002]
    ], t);
    const o = n.at(-.114, .044, .016, -.47);
    o.ball("terry", T1, 0, 0, 0, .067, .041, .048, Ne(e, 9, 16));
    const i = i0(517);
    for (let f = 0; f < Ne(e, 6, 23); f++) {
        const h = q * i(),
            d = .014 + .012 * i(),
            m = .02 * i();
        o.ball("terry", f % 3 ? 13872738 : 14728575, .044 * St(h), m, .034 * _e(h), d, d * .82, d, Ne(e, 5, 7))
    }
    const c = n.at(-.033, .023, .069, .122);
    c.box("enamel", Ic, 0, 0, 0, .083, .034, .063, .014, {
        rough: .331,
        segments: Ne(e, 1, 2)
    });
    const l = c.at(0, .0174, 0, 0, -w);
    l.patch("enamel", Nl, t, 1, (f, h) => [.022 * St(q * f) * (1 + .095 * h), .014 * _e(q * f) * (1 + .147 * h), 0]);
    for (let f = -2; f < 3; f++) l.at(0, 0, 0, 0, 0, f * .45).plane("enamel", Nl, 0, .007, 1e-4, .0016, .008)
}

function _l(e, t, n, s, a, r) {
    const o = Ne(e, 16, 36),
        i = Ne(e, 7, 14),
        c = (h, d, m) => {
            const p = h - .5,
                u = t * p,
                v = 11.78 * h + r + 1.11 * d + 1.22 * _e(15.4 * h + 3.45 * d),
                b = .69 * _e(v) + .37 * St(23.4 * h + r + d) + .29 * _e(39.5 * h - .483 + 3.78 * d),
                g = Math.min(w, Math.max(0, (d - .364) / .036)),
                x = Math.max(0, d - .364 - .036 * w),
                k = x / n,
                S = .046 + .009 * b + m,
                L = Math.min(.364, d) + S * _e(g) + .041 * k * (.71 + b),
                z = -.022 + S * St(g) - x + .012 * k * _e(13.72 * h + r);
            return [u + .052 * k * _e(6.1 * p + r) + .015 * _e(4.71 * d + r), z, L, h * t, d]
        },
        l = .364 + .036 * w + n;
    for (const [h, d, m] of [
            [0, .364, i],
            [.364, .364 + .036 * w, 6],
            [.364 + .036 * w, l, i]
        ]) e.patch("terry", s, o, m, (p, u) => c(p, h + (d - h) * u, 0));
    for (const [h, d] of [
            [.015, .025],
            [.035, .061],
            [.07, .076],
            [.084, .091]
        ]) e.patch("linen", a, o, 1, (m, p) => c(m, l - d + (d - h) * p, .002));
    const f = Ne(e, 17, 34);
    for (let h = 0; h < f; h++) {
        const [d, m, p] = c((h + .5) / f, l, 4e-4), u = .007 * _e(3.92 * h);
        e.rod("linen", s, [d, m + .004, p], [d + u, m - .037 - .006 * St(h), p + .005], .0028, Ne(e, 4, 6), .0013)
    }
}

function ki(e, t, n) {
    const s = Ne(e, 14, 28);
    e.at(0, 0, 0, 0, w).lathe("terry", t, 0, 0, 0, [
        [.079, -.14],
        [.087, -.129],
        [.089, -.07],
        [.087, .103],
        [.083, .13],
        [.078, .137]
    ], s);
    for (const [a, r] of [
            [.051, .017],
            [.079, .009],
            [-.11, .017]
        ]) e.at(0, 0, 0, 0, w).lathe("linen", n, 0, 0, 0, [
        [.089, a],
        [.089, a + r]
    ], s);
    for (const a of y) e.rod("terry", t, [0, 0, a * .13], [0, 0, a * .136], .082, s);
    e.patch("terry", t, Ne(e, 43, 92), 3, (a, r) => {
        const o = q * 3.1 * a,
            i = .008 + .069 * a + .008 * r;
        return [i * _e(o), i * St(o), .137 + .003 * _e(r * br), a * .75, .012 * r]
    })
}

function km(e, t) {
    const n = Ne(e, 20, 36);

    function s(o) {
        const i = St(o);
        return [_e(o) * (.058 + .017 * i + .024 * i * i) + .007 * t * i, .139 * i]
    }
    const a = [
        [.94, .045],
        [1, .048],
        [1, .063],
        [.96, .068],
        [.005, .068]
    ];
    e.patch("varnish", Oc, n, 4, (o, i) => {
        const [c, l] = a[Math.round(i * 4)], [f, h] = s(o * q);
        return [f * c, l, h * c, f * c, -h * c]
    }, or), e.patch("varnish", Bl, n, 1, (o, i) => {
        const [c, l] = s(q * o), f = i ? .94 : .01;
        return [c * f, .045, l * f, c * f, l * f]
    }, or);
    for (const o of [-.094, .063]) e.box("varnish", Bl, 0, .024, o, .084, .046, .026, e.compact ? 0 : .003, or), e.box("metal", A0, 0, .009, o, .0846, .005, .0266);
    for (const o of y) e.patch("metal", A0, n, 1, (i, c) => {
        const [l, f] = s(i * q), h = .799 + .102 * o + .031 * c;
        return [l * h, .0686, f * h, l * h, f * h]
    }, Y0);

    function r(o, i, c) {
        const l = br * (o - .5);
        return [(.061 + .002 * i + c) * _e(l), .057 + (.068 + c) * St(l), .025 + .053 * i + .005 * St(l), o * .2, i * .053]
    }
    e.patch("velvet", zs, n, 2, (o, i) => r(o, i, 0));
    for (const o of [.035, .89]) e.patch("linen", T1, n, 1, (i, c) => r(i, o + .077 * c, .0013));
    for (let o = -3; o <= 3; o++) {
        const i = o * .274;
        e.at(.062 * _e(i), .057 + .069 * St(i), .051 + .005 * St(i), 0, 0, -i).patch("enamel", to, 1, 1, (l, f) => [.006 * (l - f), .001, .012 * (l + f - 1)])
    }
}

function qm(e) {
    const t = i0(1563);
    for (let n = -2; n <= 2; n++) {
        if (e.compact && zi(n) === 2) continue;
        const s = e.at(0, .012, 0, .15 * n, 0, .094 + .046 * zi(n)),
            a = .374 + .09 * t();
        s.rod("timber", 7291941, [0, 0, 0], [a, 0, 0], .0036, 5, .0013);
        for (let r = 0; r < 7; r++) {
            const o = .085 + r * (a - .091) / 6,
                i = (r * .561 + .163 * n + .12 * t()) * br;
            for (const c of y) {
                const l = s.at(o, 0, 0, .355 * c, c * (.22 + .51 * _e(.82 * i))),
                    f = [7704954, 6520672, 9215349, 10466718][(r + n + 2) % 4],
                    h = .016 + .007 * t(),
                    d = c * (.036 + .029 * t()),
                    m = l.pose.elements,
                    p = e.pose.elements[13];
                l.patch("leaf", f, 2, Ne(e, 3, 7), (u, v) => {
                    const b = h * (2 * u - 1) * (.076 + .924 * pm(1 - (1 - 2 * v) ** 2)),
                        g = .009 * _e(v * br) - .006 * zi(2 * u - 1),
                        x = d * v,
                        k = m[1] * b + m[5] * g + m[9] * x + m[13] - p,
                        S = Math.max(0, .001 + .003 * v ** 4 - k);
                    return [b, g + S / m[5], x, u, v]
                }, {
                    rough: .413
                })
            }
        }
    }
    for (let n = 0; n < 3; n++) e.at(.048 + n * .004, .021, 0, w).torus("linen", to, 0, 0, 0, .022, .0025, Ne(e, 8, 14), 4)
}

function Mm(e, t) {
    const n = t.at(-2.825, .444);
    _l(n.at(-.22, 0, .158), .684, .283, to, zs, 1.81), wm(n.at(.358, 0, .217, -.228)), El(n.at(.569, 0, .35, -.265));
    const s = e.at(-2.825, .444);
    for (const r of y) ki(s.at(.393 + r * .088, .089, .228, -.049), r > 0 ? L1 : nc, r > 0 ? to : Ic);
    ki(s.at(.392, .241, .243, .073), to, zs);
    for (const r of y) km(e.at(-2.82 + .088 * r, 0, .859 + r * .053, .068 * r + .173), r);
    const a = e.at(.832, .444, .29, .026);
    zm(a), qm(e.at(-.482, .444, .354, .16)), _l(t.at(.675, .444, .156), .547, .195, 12173218, L1, 2.11), El(e.at(-4.69, .444, .307, .411));
    for (const r of [-1, 0, 1]) ki(t.at(4.85 + r * .18, .533, .278, .034 * r), nc, r === 1 ? rc : T1)
}
const {
    PI: Mt,
    sin: kt,
    cos: Qt,
    sqrt: ks,
    abs: N0,
    hypot: xr
} = Math, Xr = 17.77, Qr = -13.79, sc = 5.86, h0 = 11.3, In = sc / 2, Vc = h0 / 2, qs = 2.16, Jr = 1.02, H0 = 15787469, Bo = 13226432, gr = 6787971, co = 2454377, ic = 1275767, h1 = 1462634, ca = 1130826, K0 = 1058865, jt = 9593649, be = 14133862, Be = 15387273, Lm = 4797218, cc = 16768414, yr = 8512991, Ba = {
    fx: 160,
    size: 1,
    rough: .163
}, Ie = {
    fx: 161,
    size: 1,
    rough: .172
}, Z = {
    fx: 169,
    size: 1,
    rough: .18,
    metal: .82
}, P3 = {
    fx: 170,
    size: 0,
    rough: .186
}, Bc = {
    fx: 148,
    size: 1,
    rough: .183
}, es = [];
for (const e of y) {
    for (const t of y) es.push([
        [Xr + e * 2.628, 1.71, Qr + t * 1.74, .205],
        [.298, .155, .063, 4.21]
    ]);
    es.push([
        [Xr, 2.72, Qr + e * 3.654, .24],
        [.731, .404, .156, 5.67]
    ]), es.push([
        [Xr, .402, Qr + e * .745, .211],
        [.095, .591, .537, 4.42]
    ])
}

function M0(e, t, n, s, a, r, o = 0, i = q) {
    const c = s.length - 1;
    e.patch(t, n, a, c, (l, f) => {
        const [h, d] = s[Math.round(c * f)], m = o + (i - o) * l;
        return [h * kt(m), h * Qt(m), d, m * h, h + d]
    }, r)
}

function Tm(e) {
    const t = e.at(0, 0, 0, 0, -w);
    t.box("granite", K0, 0, 0, -.068, sc, h0, .131);
    const n = [10791841, 10265756, 11449256, 11318698, 11055273, 10530215],
        s = sc / 8,
        a = h0 / 16;
    for (let o = 0; o < 8; o++)
        for (let i = 0; i < 16; i++) t.at(s * (o - 3.5), a * (i - 7.5), 0, 0, 0, o % 2 * Mt).plane("granite", n[(o * 3 + i * 7) % 6], 0, 0, 0, s - .003, a - .003, Ie);
    for (const o of y) {
        const i = t.at(0, 0, 0, 0, 0, o > 0 ? 0 : Mt),
            c = In - .691;
        i.plane("granite", K0, c, 0, 9e-4, .218, h0 - .82, Ie);
        for (const f of [-.12, .12]) i.plane("metal", be, c + f, 0, .001, .013, h0 - .82);
        i.plane("tile", gr, c, 0, .0015, .18, h0 - .86, Bc), i.plane("rubber", K0, c, 0, .002, .111, h0 - .89);
        for (const f of [-.059, .059]) i.plane("metal", be, c + f, 0, .0028, .011, h0 - .89);
        const l = e.compact ? 216 : 380;
        for (let f = 0; f < l; f++) i.plane("metal", f % 7 ? jt : be, c, (h0 - .89) * ((f + .5) / l - .5), .0036, .111, .57 * (h0 - .89) / l, Z)
    }
    const r = e.compact ? 64 : 160;
    for (const [o, i, c, l, f] of [
            ["granite", ca, .86, 1.888, Ie],
            ["metal", be, 1.888, 1.9],
            ["tile", co, 1.9, 2.003, Ba],
            ["granite", K0, 2.003, 2.034, Ie],
            ["metal", Be, 2.034, 2.047]
        ]) M0(t, o, i, [
        [c, .001],
        [l, .001]
    ], r, f);
    for (let o = 0; o < 16; o++) {
        const i = t.at(0, 0, .0021, 0, 0, o * q / 16),
            c = o % 2 ? 1.646 : 1.865;
        for (const l of y) i.patch("granite", l < 0 ? o % 2 ? co : Bo : o % 2 ? be : gr, 1, 2, (f, h) => {
            const d = Math.round(2 * h),
                m = d === 1 ? .196 : .003,
                p = d === 0 ? 1.05 : d === 1 ? 1.414 : c;
            return [l * (l < 0 ? 1 - f : f) * m, p, 0, f * m, p]
        }, Ie), i.patch("metal", Be, 1, 1, (f, h) => [l * ((l < 0 ? 1 - f : f) * .012 + .203 * (1 - h)), 1.414 + h * (c - 1.406), 3e-4, f * .012, h * .47], Z);
        o % 2 && i.at(0, 1.764, 2e-4, 0, 0, w / 2).plane("metal", be, 0, 0, 0, .047, .047, Z)
    }
}

function Sm(e) {
    const t = e.compact ? 24 : 72,
        n = [0];
    for (let o = 0; o < t; o++) {
        const i = Mt * ((o + .5) / t - .5);
        n.push(n[o] + Mt / t * xr(In * Qt(i), Jr * kt(i)))
    }
    const s = (o, i = 0) => [(In - i) * kt(o), qs + (Jr - i) * Qt(o)];
    e.patch("tile", 1602170, t, 1, (o, i) => [...s((o - .5) * Mt), (i - .5) * h0, n[Math.round(o * t)], i * h0], Ba);
    const a = (o, i, c, l, f) => {
        const h = l.length - 1;
        e.patch(i, c, t, h, (d, m) => {
            const [p, u] = l[Math.round(m * h)];
            return [...s((d - .5) * Mt, u), o + p, n[Math.round(t * d)], p + u]
        }, f)
    };
    for (const o of y)
        for (const i of [1.74, 3.91, Vc - .127]) {
            const c = o * i;
            a(c, "granite", K0, [
                [-.088, -.006],
                [-.088, .041],
                [.088, .041],
                [.088, -.006]
            ], Ie), a(c, "granite", H0, e.compact ? [
                [-.061, .04],
                [-.053, .082],
                [.053, .082],
                [.061, .04]
            ] : [
                [-.061, .04],
                [-.061, .068],
                [-.053, .082],
                [.053, .082],
                [.061, .068],
                [.061, .04]
            ], Ie), a(c, "metal", Be, [
                [-.011, .0825],
                [.011, .0825]
            ], Z);
            for (const l of [-.112, .112]) a(c, "metal", be, [
                [l - .009, .01],
                [l + .009, .01]
            ])
        }
    for (const o of y)
        for (const i of [.178, .91, 1.346]) {
            const c = i * o,
                l = (f, h, d, m, p) => e.patch(f, h, 4, 1, (u, v) => [...s(c + (u - .5) * d, m), h0 * (v - .5), u * d * In, v * h0], p);
            l("tile", ca, .059, .008, Bc), l("metal", Be, .006, .013, Z)
        }
    const r = i0(27146);
    for (let o = -10; o <= 10; o++) {
        const i = o * .128;
        if (N0(o) === 7 || N0(o) === 1) continue;
        const [c, l] = s(i, .009), f = -Math.atan2(Jr * kt(i), In * Qt(i));
        for (let h = -10; h <= 10; h++) {
            const d = (h + .5 * (N0(o) % 2)) * .504;
            if (N0(N0(d) - 1.74) < .217 || N0(N0(d) - 3.91) < .203 || N0(d) > 5.32) continue;
            const m = !(o % 3 || h % 3);
            if (!m && r() < (e.compact ? .73 : .53)) continue;
            const p = e.at(c, l, d, 0, 0, f).at(0, 0, 0, 0, w),
                u = (m ? .081 : .023) * (1 + .31 * r());
            if (m) {
                const v = (b, g, x, k, S, L, z) => {
                    p.patch(b, g, 16, 1, (T, P) => {
                        const M = T * q,
                            j = (Math.round(16 * T) % 2 ? .46 : 1) * u * (P ? k : x);
                        return [j * kt(M), j * Qt(M), P ? L : S]
                    }, z)
                };
                v("metal", be, .66, 1, .004, .011, Z), v("metal", jt, 1, 1, .011, -.016), v("lamp", cc, .006, .66, .008, .004, {
                    glow: 4.6
                })
            } else {
                const v = e.compact ? 5 : 9;
                M0(p, "metal", jt, [
                    [u * .55, .005],
                    [u, .008],
                    [u, -.014]
                ], v), M0(p, "lamp", o % 2 ? cc : 11862015, [
                    [1e-4, .004],
                    [u * .556, .005]
                ], v, {
                    glow: 1.6 + r() * 2.9
                })
            }
        }
    }
}

function Pm(e) {
    const t = e.compact ? 8 : 16,
        n = e.at(0, 1.71, .302);
    n.box("metal", jt, 0, 0, -.133, .092, .475, .047), n.box("metal", Lm, 0, 0, -.107, .065, .494, .009), n.rod("lamp", cc, [0, -.169, 0], [0, .169, 0], .066, t, .066, {
        glow: 6.2
    });
    for (const s of y) {
        const a = n.at(0, .162 * s, 0, 0, s > 0 ? 0 : Mt);
        a.lathe("metal", be, 0, 0, 0, e.compact ? [
            [.081, -.004],
            [.078, .023],
            [.025, .046]
        ] : [
            [.078, -.006],
            [.084, 0],
            [.084, .008],
            [.074, .011],
            [.074, .026],
            [.049, .031],
            [.025, .049],
            [.018, .049]
        ], t, Z), n.box("metal", jt, 0, .18 * s, -.077, .062, .03, .154), a.rod("metal", Be, [0, .042, 0], [0, .104, 0], .026, t, .004)
    }
    for (let s = -2; s <= 2; s++) {
        const a = s * .874;
        n.rod("metal", be, [.07 * kt(a), -.166, .07 * Qt(a)], [.07 * kt(a), .166, .07 * Qt(a)], .004, e.compact ? 4 : 7)
    }
}

function jm(e) {
    const t = e.compact ? 16 : 32;
    e.lathe("metal", jt, 0, 0, 0, [
        [.022, .217],
        [.022, .402],
        [.055, .413],
        [.062, .432],
        [.154, .442],
        [.154, .464]
    ], t), e.lathe("lamp", 16768680, 0, 0, 0, [
        [.019, -.186],
        [.157, -.147],
        [.219, -.056],
        [.219, .051],
        [.176, .095],
        [.174, .135],
        [.065, .191]
    ], t, {
        glow: 4.9
    }), e.lathe("metal", be, 0, 0, 0, [
        [.064, .181],
        [.082, .191],
        [.063, .209],
        [.027, .223],
        [.018, .223]
    ], t, Z), e.lathe("metal", be, 0, 0, 0, [
        [.003, -.257],
        [.035, -.198],
        [.095, -.17],
        [.044, -.176]
    ], t, Z);
    for (const [n, s] of [
            [.176, .112],
            [.225, .043],
            [.225, -.051],
            [.161, -.138]
        ]) e.lathe("metal", jt, 0, 0, 0, [
        [n - .013, s - .013],
        [n, s - .008],
        [n, s + .008],
        [n - .012, s + .012]
    ], t);
    for (let n = 0; n < 12; n++) {
        const s = e.at(0, 0, 0, q * n / 12);
        if (s.patch("metal", be, 1, 6, (a, r) => {
                const [o, i] = [
                    [.039, -.19],
                    [.16, -.148],
                    [.223, -.056],
                    [.223, .051],
                    [.18, .095],
                    [.178, .135],
                    [.066, .195]
                ][Math.round(r * 6)];
                return [.011 * (a - .5), i, o, a * .011, r * .42]
            }, Z), !e.compact) {
            const a = s.at(0, 0, 0, Mt / 12);
            a.patch("metal", be, 1, 1, (r, o) => [.049 * (r - o), .047 * (o + r - 1), .224], Z), a.patch("enamel", co, 1, 1, (r, o) => [.032 * (r - o), .032 * (r + o - 1), .225])
        }
    }
}

function Rm(e, t) {
    e.box("granite", K0, 0, 1.073, .048, .232, 2.146, .104, 0, Ie), e.box("granite", H0, 0, 1.131, .095, .188, 1.978, .055, 0, Ie);
    for (let n = -2; n <= 2; n++) e.patch("granite", n === 0 ? Bo : H0, e.compact ? 3 : 6, 1, (s, a) => {
        const r = (s - .5) * Mt;
        return [.035 * n + .0175 * kt(r), .264 + 1.674 * a, .121 + .018 * Qt(r), .018 * r, 1.674 * a]
    }, Ie);
    for (const [n, s, a, r, o, i] of [
            [.095, .19, .249, .174, ca, "granite"],
            [.192, .018, .254, .179, be, "metal"],
            [.222, .044, .246, .156, H0, "granite"],
            [.25, .022, .229, .165, jt, "metal"],
            [1.917, .021, .239, .145, be, "metal"],
            [1.966, .077, .25, .157, ca, "enamel"],
            [2.022, .048, .251, .183, H0, "granite"],
            [2.048, .014, .254, .189, Be, "metal"]
        ]) e.box(i, o, 0, n, r / 2, a, s, r, 0, i === "granite" ? Ie : i === "metal" ? Z : {});
    t && Pm(e)
}

function qi(e, t) {
    const n = t > 1.25,
        s = e.compact ? 18 : 36,
        a = t - .103,
        r = (f, h = 0) => {
            const d = Mt * (f - .5);
            return [(a + h) * kt(d), 1.342 + (.597 + h) * Qt(d)]
        };
    e.patch("tile", co, s, 1, (f, h) => {
        const [d, m] = r(f), p = h ? m : .382;
        return [d, p, .014, d, p]
    }, Ba);
    const o = (f, h, d, m) => {
        const p = d.length - 1;
        e.patch(f, h, s, p, (u, v) => {
            const [b, g] = d[Math.round(v * p)], x = u * Mt;
            return [...r(u, b), g, a * x, b + g]
        }, m)
    };
    o("granite", K0, [
        [.051, .001],
        [.051, .054],
        [-.066, .054],
        [-.066, .011]
    ], Ie), o("granite", Bo, [
        [-.025, .056],
        [-.015, .079],
        [.021, .079],
        [.037, .056]
    ], Ie), o("metal", Be, [
        [-.054, .047],
        [-.054, .061],
        [-.043, .066],
        [-.031, .063],
        [-.031, .051]
    ], Z);
    const i = n ? 19 : 13,
        c = (f, h, d) => {
            const [m, p] = r((f + .014 + .972 * h) / i, -.071), u = .084 / xr(m, p - 1.342), v = u + (1 - u) * d, b = (.008 + .033 * d + .012 * kt(d * Mt)) * kt(h * Mt);
            return [m * v, 1.342 + v * (p - 1.342), .023 + b, h, d]
        };
    for (let f = 0; f < i; f++) {
        const h = f - (i - 1) / 2;
        e.patch("enamel", f % 2 ? ic : h % 4 ? h1 : gr, e.compact ? 3 : 6, e.compact ? 2 : 4, (d, m) => c(f, d, m), P3), !(f === 0 || !n && e.compact) && e.patch("metal", f % 2 ? be : Be, e.compact ? 1 : 3, 1, (d, m) => {
            const [p, u] = c(f, -.01440329218106996, m), v = xr(p, u - 1.342), b = (d - .5) * (.003 + .006 * m) / v;
            return [p + b * (u - 1.342), u - b * p, .026 + .003 * kt(Mt * d), d * .009, m * v]
        }, Z)
    }
    const l = e.at(0, 1.344, .038);
    if (M0(l, "metal", be, [
            [.004, .056],
            [.095, .038],
            [.127, .046],
            [.133, .011],
            [.139, -.03]
        ], s, Z), M0(l, "metal", Be, [
            [.115, .043],
            [.117, .05],
            [.123, .05],
            [.125, .044]
        ], s, Z), n) {
        for (const f of y)
            for (let h = 0; h < 3; h++) {
                const d = f * (a - .095 - .047 * h);
                e.box(h === 0 ? "metal" : "enamel", h ? h1 : Be, d, .915, .028, .025, .859, .033)
            }
        M0(l, "enamel", h1, [
            [.003, .059],
            [.097, .056],
            [.102, .034]
        ], s);
        for (let f = 0; f < 8; f++) l.at(0, 0, .06, 0, 0, f * fn).patch("metal", Be, 2, 2, (d, m) => {
            const p = .024 - .022 * N0(2 * m - 1);
            return [(2 * d - 1) * p, .021 + .062 * m, .008 * (1 - N0(2 * d - 1)), d * .041, m * .062]
        }, Z);
        l.ball("enamel", ic, 0, 0, .064, .027, .027, .022, e.compact ? 7 : 12)
    }
    for (const [f, h, d, m] of [
            [.091, .143, "granite", K0],
            [.168, .014, "metal", be],
            [1.32, .08, "tile", ca],
            [1.37, .016, "metal", be],
            [1.259, .018, "metal", Be]
        ]) e.box(d, m, 0, f, d === "metal" ? .04 : .038, 2 * a, h, .051, 0, d === "tile" ? Bc : d === "granite" ? Ie : Z);
    for (const f of [1.374, 1.263]) e.patch("metal", Be, 1, e.compact ? 2 : 5, (h, d) => {
        const m = Mt * (d - .5);
        return [(2 * h - 1) * a, f + .005 * kt(m), .063 + .006 * Qt(m), 2 * h * a, d * .017]
    }, Z)
}

function Mi(e, t) {
    e.box("tile", h1, 0, .198, .233, t - .044, .396, .455, 0, Ba), e.box("metal", jt, 0, .338, .452, t - .027, .038, .059, 0, Z), e.box("granite", K0, 0, .055, .26, t - .018, .11, .493, 0, Ie), e.box("metal", Be, 0, .11, .262, t - .013, .009, .494, 0, Z), e.box("granite", H0, 0, .444 - .048, .281, t, .096, .522, e.compact ? 0 : .017, Ie), e.box("metal", be, 0, .379, .542, t - .032, .008, .002, 0, Z);
    const s = [
        [.443, .123],
        [.461, .094],
        [.496, .078],
        [.584, .059],
        [.632, .06],
        [.684, .081],
        [.711, .063],
        [.711, .012]
    ];
    if (e.patch("granite", Bo, 1, s.length - 1, (a, r) => {
            const [o, i] = s[Math.round(r * (s.length - 1))];
            return [(a - .5) * t, o, i, a * t, o - i]
        }, Ie), e.rod("metal", be, [-t / 2, .683, .08], [t / 2, .683, .08], .007, e.compact ? 5 : 10, .007, Z), t > 3.1) {
        const a = e.at(0, .249, .464);
        a.box("rubber", K0, 0, 0, 0, 1.97, .095, .009);
        for (const o of y) a.box("metal", jt, 0, o * .044, .004, 2, .017, .023);
        const r = e.compact ? 43 : 79;
        for (let o = -r; o <= r; o++) a.plane("metal", o % 9 ? jt : be, .982 * o / r, 0, .012, .315 / r, .072)
    }
    for (const a of y) e.patch("granite", Bo, 1, s.length - 2, (r, o) => {
        const [i, c] = s[Math.round(o * (s.length - 2))];
        return [a * t / 2, i, (a > 0 ? 1 - r : r) * (c - .014) + .014, c, i]
    }, Ie), e.box("granite", co, a * (t / 2 - .091), .444 - .003, .281, .038, .007, .494, 0, Ie);
    e.block(0, .271, t, .542, -.1, .49)
}

function Am(e, t) {
    const n = e.at(0, 0, t * Vc, t > 0 ? Mt : 0),
        s = -t * .27,
        a = e.compact ? 10 : 22,
        r = n.at(s, 2.255);
    for (const o of [0, .041]) r.patch("metal", o ? jt : be, a * 2, e.compact ? 1 : 3, (i, c) => {
        const l = Mt * (i - .5),
            f = o + .016 * c;
        return [kt(l) * (1.442 + f), Qt(l) * (.723 + f), .024 + .009 * kt(Mt * c), i * 3.49, c * .016]
    }, Z);
    for (const o of y) {
        const i = s + o * 1.046,
            c = o * (In - .455),
            l = N0(i - c),
            f = n.at((i + c) / 2);
        f.box("tile", h1, 0, 1.14, .011, l, 2.28, .022, 0, Ba);
        for (const p of y) {
            const u = f.at(p * (l / 2 - .032));
            u.box("granite", Bo, 0, 1.119, .031, .067, 2.238, .036, 0, Ie), u.box("metal", Be, 0, 1.111, .052, .011, 2.228, .009)
        }
        for (const [p, u, v, b] of [
                [.067, .134, "granite", K0],
                [.147, .027, "metal", be],
                [1.404, .063, "granite", H0],
                [1.45, .011, "metal", Be],
                [2.229, .08, "granite", Bo],
                [2.268, .012, "metal", be]
            ]) f.box(v, b, 0, p, v === "metal" ? .043 : .041, l + (v === "metal" ? .043 : .04), u, .047, 0, v === "granite" ? Ie : Z);
        const h = f.at(0, 1.851, .027),
            d = l > .99 ? .32 : .268;
        M0(h, "metal", jt, [
            [d - .037, .023],
            [d - .032, .049],
            [d, .057],
            [d + .018, .011],
            [d + .021, -.01]
        ], a * 2), M0(h, "metal", Be, [
            [d - .018, .056],
            [d - .01, .062],
            [d - .003, .059]
        ], a * 2, Z), M0(h, "rubber", K0, [
            [1e-4, .004],
            [d - .029, .004]
        ], a * 2);
        for (let p = -10; p <= 10; p++) {
            const u = (d - .039) * p / 10,
                v = ks((d - .03) ** 2 - u * u);
            h.at(0, u, .021, 0, -.54).plane("metal", jt, 0, 0, 0, v * 2, .018)
        }
        for (const p of y) h.at(p * .077).box("metal", be, 0, 0, .032, .014, 2 * d - .087, .014);
        M0(h, "metal", be, [
            [.002, .052],
            [.098, .047],
            [.108, .038],
            [.108, .03]
        ], a), M0(h, "enamel", co, [
            [.002, .059],
            [.071, .055],
            [.083, .046]
        ], a), h.at(0, 0, .063).patch("metal", Be, 2, 2, (p, u) => [.045 * (p - u), .063 * (p + u - 1), .013 * (1 - N0(2 * p - 1))]), xm(f, l, t < 0 ? o < 0 ? 0 : 1 : o < 0 ? 2 : 3), f.box("granite", K0, 0, .313, .028, l - .211, .179, .012, 0, Ie);
        for (let p = -3; p <= 3; p++) {
            const u = f.at(p * (l - .28) / 7, .313, .04, 0, 0, w * .5);
            u.plane("metal", be, 0, 0, 0, .059, .059), u.plane("granite", gr, 0, 0, .001, .039, .039, Ie)
        }
    }
}

function $m(e, t) {
    const n = e.at(t * In, 0, 0, -t * w);
    n.box("tile", ca, 0, qs * .5, -.054, h0, qs, .108, 0, Ba), n.block(0, -.05, h0, .1, -.18, 2.22);
    for (const [s, a, r, o, i] of [
            [2.092, .057, .096, H0, "granite"],
            [2.136, .03, .13, ca, "enamel"],
            [2.155, .017, .145, Be, "metal"],
            [2.181, .041, .126, co, "enamel"],
            [2.208, .017, .155, jt, "metal"]
        ]) n.box(i, o, 0, s, r * .5, h0, a, r, 0, i === "granite" ? Ie : {});
    for (const s of y) {
        for (const a of [1.74, 3.91, Vc - .127]) Rm(n.at(s * a), a === 1.74);
        qi(n.at(2.825 * s), 1.085), qi(n.at(4.7165 * s), .8065), Mi(n.at(4.7165 * s), 1.37)
    }
    qi(n, 1.74), Mi(n, 3.235), Mi(n.at(-2.825), 1.931)
}
const Nc = {
        fx: 162,
        size: 1,
        rough: .048
    },
    fn = Mt / 4,
    Cm = e => Qt((e + fn * 8.5) % fn - fn * .5);

function Fm(e) {
    const t = (s, a, r, o) => {
        for (let i = 0; i < 8; i++) {
            const c = e.at(0, 0, 0, i * fn),
                l = r.length - 1;
            c.patch(s, a, 1, l, (f, h) => {
                const [d, m] = r[Math.round(h * l)], p = (2 * f - 1) * d * Math.tan(fn * .5);
                return [p, m, d, p, m - d]
            }, o)
        }
    };
    t("granite", K0, [
        [1.102, 0],
        [1.102, .065],
        [1.086, .08],
        [1.058, .08],
        [1.058, .152]
    ], Ie), t("metal", be, [
        [1.06, .092],
        [1.07, .098],
        [1.07, .109],
        [1.06, .115]
    ], Z), t("granite", Bo, [
        [1.046, .133],
        [1.095, .154],
        [1.095, .174],
        [1.079, .19]
    ], Ie), t("tile", ic, [
        [1.079, .185],
        [1.079, .372]
    ], Ba), t("metal", jt, [
        [1.064, .354],
        [1.114, .365],
        [1.117, .381],
        [1.121, .388]
    ], Z), t("granite", H0, [
        [1.079, .388],
        [1.128, .388],
        [1.146, .415],
        [1.146, .477],
        [1.14, .487],
        [1.13, .492],
        [1.117, .492],
        [1.032, .492],
        [1.021, .492],
        [1.009, .486],
        [1.004, .475],
        [1.004, .413],
        [1.029, .396],
        [1.032, .332]
    ], Ie), t("metal", Be, [
        [1.145, .422],
        [1.149, .426],
        [1.149, .435],
        [1.145, .439]
    ], Z), t("metal", jt, [
        [1.048, .491],
        [1.049, .493],
        [1.058, .493],
        [1.059, .491]
    ], Z), t("metal", Be, [
        [1.066, .493],
        [1.069, .493]
    ], Z);
    for (let s = 0; s < 8; s++) {
        const a = e.at(0, 0, 0, s * fn);
        for (const r of y) a.rod("metal", Be, [.416 * r, .188, 1.079], [.416 * r, .372, 1.079], .009, e.compact ? 5 : 9, .009, Z);
        for (let r = -2; r <= 2; r++) {
            const o = a.at(r * .15, .274, 1.081);
            if (M0(o, "metal", be, [
                    [.059, .006],
                    [.065, .011],
                    [.073, .008],
                    [.073, -.003]
                ], 4, Z), o.patch("granite", r % 2 ? gr : ca, 2, 2, (i, c) => {
                    const l = 2 * i - 1,
                        f = 2 * c - 1;
                    return [(l - f) * .031, (l + f) * .031, .006 + .005 * (1 - N0(l)) * (1 - N0(f)), l * .042, f * .042]
                }, Ie), !r) {
                for (let i = 0; i < 8; i++) o.at(0, 0, .011, 0, 0, i * fn).patch("metal", Be, 2, 1, (l, f) => {
                    const h = .009 + .03 * f,
                        d = .003 + .004 * f;
                    return [(2 * l - 1) * d, h, .002 * kt(l * Mt) - .003 * f, l * .011, h]
                }, Z);
                o.ball("metal", Be, 0, 0, .012, .012, .012, .007, e.compact ? 5 : 8, Z)
            }
        }
        for (const r of y) {
            const o = a.at(r * .38, .4936, 1.082, 0, -w, w / 2);
            o.plane("metal", Be, 0, 0, 0, .052, .052, Z), o.plane("granite", co, 0, 0, 7e-4, .04, .04, Ie)
        }
        a.block(0, .563, .951, 1.166, -.19, .49)
    }
    e.at(0, .437, 0, 0, -w).patch("enamel", yr, 16, 1, (s, a) => {
        const r = s * q,
            o = (a ? 1.004 : .14) / Cm(r),
            i = o * kt(r),
            c = o * Qt(r);
        return [i, c, 0, i, c]
    }, Nc);
    for (const s of y) {
        const a = e.at(0, .402, .745 * s, 0, -w);
        M0(a, "metal", jt, [
            [.063, .011],
            [.081, .016],
            [.099, .009],
            [.099, -.074]
        ], 16), M0(a, "lamp", 7798776, [
            [.001, .021],
            [.063, .011]
        ], 16, {
            glow: 6
        })
    }
}

function Dm(e) {
    const t = e.compact ? 24 : 56;
    if (e.lathe("granite", H0, 0, 0, 0, [
            [.261, .418],
            [.257, .482],
            [.226, .512],
            [.185, .525],
            [.185, .547],
            [.142, .559],
            [.132, .623],
            [.14, .677],
            [.196, .694]
        ], t, Ie), e.lathe("metal", Be, 0, 0, 0, [
            [.186, .519],
            [.197, .53],
            [.197, .544],
            [.187, .55]
        ], t, Z), e.lathe("metal", be, 0, 0, 0, [
            [.144, .667],
            [.18, .683],
            [.19, .689],
            [.19, .707],
            [.164, .731]
        ], t, Z), !e.compact)
        for (let a = 0; a < 18; a++) e.at(0, 0, 0, q * a / 18).patch("granite", H0, 4, 4, (o, i) => {
            const [c, l, f] = [
                [.146, .555, .011],
                [.139, .58, .017],
                [.132, .622, .017],
                [.14, .67, .018],
                [.146, .678, .008]
            ][Math.round(4 * i)], h = (o - .5) * Mt;
            return [f * kt(h), l, c + .014 * Qt(h), .045 * o, .122 * i]
        }, Ie);
    const n = [
        [.164, .716, 0],
        [.194, .748, .031],
        [.305, .781, .042],
        [.379, .836, .026],
        [.408, .899, .004],
        [.413, .956, 0]
    ];
    e.patch("granite", Bo, e.compact ? 48 : 96, n.length - 1, (a, r) => {
        const [o, i, c] = n[Math.round(r * (n.length - 1))], l = a * q, f = o + c * (1 - Qt(24 * l)) * .5;
        return [f * kt(l), i, f * Qt(l), l * .38, i]
    }, Ie), e.lathe("metal", be, 0, 0, 0, [
        [.41, .909],
        [.423, .917],
        [.423, .932],
        [.417, .936],
        [.408, .938]
    ], t, Z), e.lathe("granite", H0, 0, 0, 0, [
        [.413, .936],
        [.427, .946],
        [.427, .964],
        [.413, .976],
        [.396, .976],
        [.392, .968],
        [.392, .936]
    ], t, Ie), e.lathe("metal", be, 0, 0, 0, [
        [.426, .948],
        [.429, .951],
        [.43, .957],
        [.429, .963],
        [.426, .964]
    ], t, Z);
    const s = e.at(0, .963, 0, 0, -w);
    M0(s, "enamel", yr, [
        [.061, 0],
        [.394, 0]
    ], t, Nc), e.lathe("metal", jt, 0, 0, 0, [
        [.106, .952],
        [.096, .988],
        [.061, 1.017],
        [.042, 1.084],
        [.057, 1.151],
        [.066, 1.17],
        [.071, 1.204],
        [.06, 1.241],
        [.026, 1.263]
    ], t, Z), e.lathe("metal", Be, 0, 0, 0, [
        [.063, 1.146],
        [.069, 1.154],
        [.069, 1.164],
        [.061, 1.172]
    ], t, Z), e.lathe("metal", Be, 0, 0, 0, [
        [.029, 1.254],
        [.04, 1.26],
        [.042, 1.27],
        [.038, 1.274]
    ], t, Z), e.ball("enamel", co, 0, 1.281, 0, .039, .049, .039, e.compact ? 9 : 18, {
        rough: .121
    }), e.lathe("metal", Be, 0, 0, 0, [
        [.018, 1.322],
        [.019, 1.33],
        [.005, 1.35],
        [.001, 1.352]
    ], e.compact ? 8 : 16, Z);
    for (let a = 0; a < 8; a++) {
        const o = e.at(0, .941, 0, fn * (a + .5)).at(0, 0, 0, 0, w);
        if (o.lathe("metal", jt, 0, 0, 0, [
                [.034, .413],
                [.037, .429],
                [.029, .439],
                [.029, .443],
                [.034, .448],
                [.034, .457],
                [.031, .462],
                [.016, .462],
                [.016, .437]
            ], e.compact ? 8 : 16, Z), o.lathe("metal", Be, 0, 0, 0, [
                [.032, .449],
                [.036, .452],
                [.036, .455],
                [.033, .458]
            ], e.compact ? 8 : 16, Z), e.compact || o.patch("metal", be, 40, 3, (c, l) => {
                const [f, h] = [
                    [.044, .399],
                    [.048, .426],
                    [.039, .436],
                    [.029, .438]
                ][Math.round(3 * l)], d = q * c, m = f + .003 * Qt(10 * d);
                return [m * kt(d), h, m * Qt(d), .24 * c, .041 * l]
            }, Z), a % 2) continue;
        e.at(0, 1.211, 0, fn * a, w).lathe("metal", be, 0, 0, 0, [
            [.013, .059],
            [.015, .074],
            [.007, .074],
            [.007, .053]
        ], e.compact ? 6 : 11, Z)
    }
}

function Im(e) {
    const t = e.at(0, 0, .36),
        n = t.compact ? 20 : 40;
    t.lathe("granite", co, 0, 0, 0, [
        [.206, 0],
        [.206, .061],
        [.183, .081],
        [.144, .091],
        [.105, .29],
        [.149, .387],
        [.176, .416]
    ], n, Ie), t.lathe("metal", be, 0, 0, 0, [
        [.118, .288],
        [.129, .3],
        [.12, .31]
    ], n), t.lathe("granite", H0, 0, 0, 0, [
        [.149, .388],
        [.193, .409],
        [.253, .445],
        [.295, .51],
        [.309, .581],
        [.304, .632],
        [.333, .644],
        [.333, .683],
        [.321, .697],
        [.285, .697],
        [.269, .675],
        [.269, .62]
    ], n, Ie), t.lathe("metal", Be, 0, 0, 0, [
        [.334, .656],
        [.334, .665]
    ], n, Z), M0(t.at(0, .66, 0, 0, -w), "enamel", yr, [
        [5e-4, 0],
        [.271, 0]
    ], n, Nc);
    for (let r = 0; r < 16; r++) t.at(0, 0, 0, r * fn / 2).patch("enamel", r % 2 ? 2720384 : h1, t.compact ? 3 : 7, 6, (i, c) => {
        const [l, f, h] = [
            [.177, .4, .003],
            [.25, .437, .026],
            [.299, .511, .05],
            [.316, .577, .055],
            [.315, .604, .043],
            [.31, .625, .023],
            [.306, .637, .002]
        ][Math.round(6 * c)], d = (2 * i - 1) * h;
        return [d, f, ks(l * l - d * d) + .017 * kt(i * Mt) * kt(c * Mt), i, c]
    }, P3);
    t.lathe("metal", be, 0, 0, 0, [
        [.21, .414],
        [.241, .427],
        [.244, .434],
        [.229, .435]
    ], n, Z), t.lathe("metal", Be, 0, 0, 0, [
        [.299, .618],
        [.31, .627],
        [.309, .636],
        [.301, .639]
    ], n, Z), e.block(0, .36, .667, .664, -.1, .702);
    const s = e.at(0, 1.223),
        a = e.compact ? 10 : 19;
    s.at(0, 0, 0, 0, w).lathe("metal", jt, 0, 0, 0, [
        [.088, .014],
        [.088, .071],
        [.073, .084],
        [.039, .086],
        [.029, .131],
        [.02, .176],
        [.021, .197]
    ], a, Z), s.tube("metal", be, [
        [0, 0, .186],
        [0, 0, .249],
        [0, -.015, .276],
        [0, -.041, .281]
    ], .018, t.compact ? 6 : 12, t.compact ? 6 : 10, !1, Z), s.lathe("metal", Be, 0, 0, .281, [
        [.013, -.045],
        [.023, -.045],
        [.023, -.031],
        [.018, -.024]
    ], a, Z), s.lathe("metal", jt, 0, 0, .186, [
        [.025, -.018],
        [.031, .018],
        [.02, .027],
        [.015, .064],
        [.009, .071],
        [.009, .113]
    ], a);
    for (const r of [0, w]) {
        const o = s.at(0, .107, .186, r + .31);
        o.rod("metal", be, [-.052, 0, 0], [.052, 0, 0], .006, 8);
        for (const i of y) o.ball("enamel", H0, i * .054, 0, 0, .012, .012, .012, t.compact ? 5 : 9)
    }
    s.ball("metal", Be, 0, .112, .186, .018, .012, .018, t.compact ? 7 : 11)
}

function Om(e) {
    const t = e.motion(71),
        n = t.compact,
        s = i0(17),
        [a, r, o, i] = (n ? [
            [4, 3],
            [6, 3],
            [8, 4],
            [10, 6]
        ] : [
            [5, 3],
            [8, 5],
            [12, 7],
            [16, 11]
        ]).map(([f, h]) => new Fi(1, f, h).deleteAttribute("uv")),
        c = (f, h, d, m, p, u, v) => {
            const b = (p >= 8 && p < 12 ? .62 : 1) * (.008 + .031 * u * u),
                g = p === 14 ? i : v >= 3 ? a : b > .022 ? i : b > .012 ? o : r;
            f.mesh("glass", yr, g, h, d, m, .006, .006, .006, {
                fx: 163,
                metal: p / 255,
                ox: u,
                oy: v
            })
        };

    function l(f, h, d, m, p, u, v) {
        const b = n ? 5 : 8,
            g = n ? 9 : 16,
            x = h >= 12 ? .128 : 0,
            k = L => [0, m - L * (x + (u - x) * L), d + p * L];
        f.patch("glass", yr, b, g, (L, z) => {
            const T = q * L,
                P = x + 2 * (u - x) * z,
                M = xr(P, p),
                j = v * ks(xr(p, x) / M),
                [, A, F] = k(z);
            return [j * Qt(T), A + j * kt(T) * p / M, F + j * kt(T) * P / M, L, z]
        }, {
            fx: 163,
            metal: h / 255,
            size: 0
        });
        const S = h < 8 ? 9 : h < 12 ? 5 : 10;
        for (let L = 0; L < S; L++) {
            const z = (L + .28 + .44 * s()) / S,
                T = s();
            (!n || L % 2 === 0) && c(f, ...k(z), h, T, 2 + z)
        }
        for (let L = 0; L < 5; L++) {
            const z = (L + s()) / 5,
                T = s();
            (!n || L % 3 === 0) && c(f, ...k(1), h, T, 3 + z)
        }
    }
    for (let f = 0; f < 8; f++) l(t.at(0, 0, 0, (f + .5) * fn), f, .46, .941, .279, .504, .012), f % 2 === 0 && l(t.at(0, 0, 0, f * fn), 8 + f / 2, .073, 1.211, .149, .248, .0058);
    for (const f of y) l(t.at(f * 2.57, 0, f * 2.825, -f * w), f < 0 ? 12 : 13, -.079, 1.179, .079, .519, .011);
    for (const {
            x: f,
            z: h,
            seed: d,
            phase: m
        }
        of g4) {
        const p = qs + Jr * ks(1 - (f / In) ** 2) - .007;
        c(t, f, p, h, 14, d, 4 + m)
    }
}
const Vm = `
void orbitBathJets(inout vec3 p,inout vec3 n,float t,float rise,float age){
  float id=round(finish.z*255.);
  bool stream=uv.y<1.5;
  float seed=stream?fract(.61803399*id):uv.x;
  float phi=6.2831853*seed;
  vec3 axis=vec3(0.,1.,0.);
  float radius=0.,stretch=1.;
  if(id>13.5){
    // The condensate accelerates only during the final fraction of each
    // cycle. When gravity fails the still attached bead lets go.
    p-=n*.006;
    float rate=.114+.046*seed;
    float u=fract(uv.y+t*rate);
    float drop=clamp(1.-(1.-u)/(.748*rate),0.,1.);
    float h=p.y-.437;
    float loose=age> -1.5?1.:smoothstep(.06+.28*seed,.37+.28*seed,rise);
    float release=smoothstep(-.85+.29*seed,.1+.44*seed,age);
    float d=.26+.52*seed+.052*sin(t*.7+phi);
    float restart=.67+.26*seed;
    if(age>restart)loose=0.;
    p.y-=.009+mix(drop*drop*h,mix(d,h,release*release),loose);
    p.xz+=loose*.125*vec2(sin(t*.57+phi),cos(t*.79+2.*phi));
    radius=mix(.011*smoothstep(.02,.82,u),.018+.015*seed,loose);
    radius*=1.-smoothstep(-.06+.44*seed,.1+.44*seed,age)*(1.-smoothstep(restart,restart+.42,age));
    stretch=1.+(1.-loose)*(.41+.79*drop);
  }else{
    bool upper=id>=8.&&id<12.,tap=id>=12.;
    float a=(upper?(id-8.)*2.:id+.5)*.785398163;
    float side=id<13.?-1.:1.;
    vec2 origin=vec2(17.77,-13.79)+(tap?side*vec2(2.57,2.825):vec2(0.));
    vec2 outwards=tap?vec2(-side,0.):vec2(sin(a),cos(a));
    vec2 tangent=vec2(outwards.y,-outwards.x);
    float start=tap?-.079:upper?.073:.46;
    float run=tap?.079:upper?.149:.279;
    float h=tap?1.179:upper?1.211:.941;
    float fall=tap?.519:upper?.248:.504;
    float kick=tap?.128:0.;
    float phase=fract(.61803399*id);
    float begin=tap?(id<13.?.34:.48):.2+.33*phase;
    float loose=smoothstep(begin,begin+.25,rise);
    // Hold off the pressure until the main wave has struck the pool.
    float resume=smoothstep(.26+.54*phase,1.01+.44*phase,age);
    if(age> -1.5)loose=1.;
    float pressure=1.-loose*(1.-resume);
    if(stream){
      if(pressure<=0.){p=vec3(origin.x,h,origin.y);return;}
      float u=uv.y*(age>0.?sqrt(pressure):1.);
      float r=kick+2.*u*(fall-kick),d=length(vec2(r,run));
      float wave=24.*u-t*(17.+3.7*phase)+phi;
      float width=(tap?.011:upper?.0058:.012)*sqrt(length(vec2(run,kick))/d);
      width*=pressure*(1.+.07*sin(wave)+.064*u*cos(wave*2.11));
      vec2 q=vec2(cos(6.2831853*uv.x),sin(6.2831853*uv.x));
      vec2 across=q.x*tangent+q.y*r/d*outwards;
      n=normalize(vec3(across.x,q.y*run/d,across.y));
      p.xz=origin+outwards*(start+u*run)+tangent*(.002*u*sin(wave*.63));
      p.y=h-u*(kick+u*(fall-kick));
      p+=n*width;
      return;
    }
    float b=fract(uv.y);
    if(uv.y<3.){
      // Break each stream into its own parcels. Their outward velocity
      // remains visible through the transition, with a slower thermal drift.
      float release=smoothstep(-1.21+.35*seed,-.11+.35*seed,age);
      float v=loose*(1.-resume);
      float swing=.78*t+phi+3.4*b;
      float breadth=tap?.072:upper?.048:.147;
      vec2 d=outwards*(start+run*b+breadth*v*(.72+.35*sin(swing)));
      p.xz=origin+d+tangent*breadth*v*cos(.673*t+phi);
      float y=h-b*(kick+b*(fall-kick))+v*(.17+.34*seed+.106*sin(swing*.71));
      p.y=mix(y,h-fall,release*release);
      radius=(upper?.62:1.)*(.008+.031*seed*seed)*v*(1.-smoothstep(.88,1.,release));
      axis=normalize(vec3(.38*cos(swing),1.,.34*sin(swing)));
      stretch=1.+.174*sin(2.*swing)+.48*(1.-v);
    }else{
      // Small ballistic crowns, phased by each nozzle's own pressure.
      float high=.012+.043*seed,period=sqrt(.816*high);
      float v=fract(b+t/period);
      p.xz=origin+outwards*(start+run)+vec2(sin(phi),cos(phi))*(.027+.054*b)*v;
      p.y=h-fall+4.*high*v*(1.-v);
      radius=(.0017+.0029*b)*pressure*smoothstep(0.,.11,v)*(1.-smoothstep(.87,1.,v));
      stretch=1.+1.52*abs(1.-2.*v);
    }
  }
  // The detached beads conserve volume as the capillary mode swells
  // across one axis. Apply the inverse stretch to their shading normals.
  vec3 along=axis*dot(axis,n),across=n-along;
  float squeeze=uv.y<3.?inversesqrt(stretch):1.;
  p+=radius*(across*squeeze+along*stretch);
  n=normalize(across/squeeze+along/stretch);
}
`;

function qu(e) {
    const t = e.zone("hammam").at(Xr, 0, Qr);
    Tm(t), Sm(t);
    for (const n of y) $m(t, n), Am(t, n), Im(t.at(n * In, 0, 2.825 * n, -n * w)), jm(t.at(0, 2.72, n * 3.654));
    Fm(t), Dm(t), Mm(t.at(-In, 0, 0, w), t.at(In, 0, 0, -w)), Om(t)
}
const {
    PI: Bm,
    cos: j3,
    sin: R3
} = Math, L0 = 9851697, X0 = 12154440, Lt = 5186844, Ro = 2759707, W = 15977091, B = 14066264, Ee = 10050869, Wt = 16049868, Xe = 15324857, No = 12944499, Un = 8399667, F0 = 1201744, gt = 3372396, b0 = 1062201, Eo = 1514011, _o = {
    fx: 161,
    rough: .176
}, no = {
    fx: 165,
    rough: .562
}, $ = (e, t, n) => e.compact ? t : n;

function Bn(e, t, n, s, a, r, o) {
    const i = o.length - 1,
        c = (l, f) => {
            const h = s / 2 - l,
                d = a / 2 - l,
                m = Math.max(1e-4, r - (2 - Math.SQRT2) * l);
            return [
                [-h + m, -d],
                [h - m, -d],
                [h, -d + m],
                [h, d - m],
                [h - m, d],
                [-h + m, d],
                [-h, d - m],
                [-h, -d + m]
            ][f % 8]
        };
    for (let l = 0; l < 8; l++) e.patch(t, n, 1, i, (f, h) => {
        const [d, m] = o[Math.round(i * h)], [p, u] = c(d, l + f);
        return [p, u, m, l % 4 === 0 ? p : u, d]
    }, {
        ox: l * .374,
        oy: l * .31,
        fx: t === "varnish" ? 122 : 0
    })
}

function Sn(e, t, n, s, a, r = .008) {
    Bn(e, "metal", t, n, s, a, [
        [0, 0],
        [r, 0]
    ])
}

function Hs(e, t, n = 5, s = W) {
    const a = 1.36 / n;
    for (let o = -n; o <= n; o++) {
        const i = e.at(0, 0, 0, 0, 0, o * a),
            c = t * (1 - .041 * Math.abs(o) / n - .055 * (o % 2) ** 2);
        i.patch("metal", o % 2 ? B : s, 2, 1, (l, f) => {
            const h = .155 * t + f * (c - .155 * t);
            return [(l - .5) * h * a * .71, h - .047 * t * f * Math.abs(l - .5), 0, l * t, f * t]
        })
    }
    const r = t > .19 ? 12 : $(e, 6, 8);
    e.rod("metal", Ee, [0, 0, -.001], [0, 0, .003], .205 * t, r), e.rod("metal", s, [0, 0, .003], [0, 0, .006], .154 * t, r)
}

function A3(e) {
    const t = $(e, 6, 12);
    for (const n of y) e.rod("metal", Ee, [0, .072 * n, -.003], [0, .072 * n, .019], .018, t, .009), e.rod("metal", W, [0, .072 * n, .019], [0, .072 * n, .039], .0075, t), e.rod("metal", B, [0, .066 * n, .034], [0, .086 * n, .034], .0118, t, .009);
    if (e.rod("metal", B, [0, -.071, .034], [0, .071, .034], .0078, t), e.rod("enamel", b0, [0, -.047, .034], [0, .047, .034], .0092, t), !e.compact)
        for (const n of [-2, -1, 1, 2]) {
            const s = Math.sign(n) * (.036 + .005 * Math.abs(n));
            e.rod("metal", W, [0, s, .034], [0, s + .0017, .034], .0097, t)
        }
}

function S1(e, t, n, s, a, r, o) {
    const i = r4(s, a, r),
        c = i.attributes.normal;
    for (let l = 0; l <= a; l++) {
        const f = l * (s + 1),
            h = f + s,
            d = c.getX(f) + c.getX(h),
            m = c.getY(f) + c.getY(h),
            p = c.getZ(f) + c.getZ(h),
            u = Math.hypot(d, m, p);
        u > .001 && (c.setXYZ(f, d / u, m / u, p / u), c.setXYZ(h, d / u, m / u, p / u))
    }
    e.mesh(t, n, i, 0, 0, 0, 1, 1, 1, o)
}

function Ao(e, t, n, s, a, r, o, i) {
    const c = o.length - 1,
        l = [0];
    for (let f = 1; f <= c; f++) l.push(l[f - 1] + Math.hypot(s * (o[f][0] - o[f - 1][0]), o[f][1] - o[f - 1][1]));
    S1(e, t, n, r, c, (f, h) => {
        const d = Math.round(c * h),
            [m, p] = o[d],
            u = q * f;
        return [s * m * R3(u), p, a * m * j3(u), u * (s + a) * .5, l[d]]
    }, i)
}

function wr(e, t, n, s, a, r, o, i) {
    const c = Array.from({
        length: i
    }, (l, f) => [s * R3(q * f / i), r, a * j3(q * f / i)]);
    e.tube(t, n, c, o, i, $(e, 4, 6), !0)
}

function Ec(e, t, n, s) {
    const a = $(e, 8, 16);
    e.rod("varnish", Lt, [0, 0, 0], [0, s, 0], n, a);
    for (const r of y) {
        const o = r < 0 ? 0 : s;
        e.rod("metal", B, [0, o, 0], [0, o - r * .032, 0], n + .006, a, n + .002), e.rod("metal", W, [0, o - r * .033, 0], [0, o - r * .041, 0], n + .003, a)
    }
    for (let r = -2; r <= 2; r++) e.at(0, 0, 0, t * r * Bm / 6).box("metal", r === 0 ? B : Ee, 0, s / 2, n, .006, s - .067, .003)
}
const {
    PI: Nm,
    sin: Yn,
    cos: bn,
    pow: Em
} = Math, $3 = 16051674, _m = 7444886, Li = 10966056, Um = 7819635, Wm = .821;

function Gm(e, t) {
    e.box("varnish", Lt, 0, .428, .499, .488, .685, .735), e.box("varnish", Ro, 0, .054, .483, .439, .108, .681), e.box("metal", B, 0, .102, .489, .499, .022, .738);
    for (let n = 0; n < 3; n++) {
        const s = e.at(0, .225 + n * .211, .875);
        s.box("varnish", n === 1 ? L0 : X0, 0, 0, 0, .452, .198, .034, .007, {
            ox: t + n * .73,
            oy: .138 * n
        }), Sn(s.at(0, 0, .018), B, .406, .157, .033, .004), A3(s.at(0, 0, .018, 0, 0, w))
    }
    for (const n of y) e.compact || e.box("metal", Ee, n * .238, .43, .877, .012, .637, .013);
    e.block(0, .515, .506, .806, -.09, .781)
}

function Ym(e) {
    e.box("varnish", Lt, 0, 1.402, .099, 2.189, 2.698, .198), e.box("enamel", b0, 0, 1.781, .202, 2.018, 1.845, .014, 0, {
        rough: .353
    });
    const t = e.at(0, 1.785, .21);
    Bn(t, "varnish", X0, 2.213, 1.906, .175, [
        [0, -.066],
        [.02, .021],
        [.037, .026],
        [.083, .024],
        [.1, .004]
    ]), Sn(t.at(0, 0, .027), B, 2.141, 1.836, .165, .023), Sn(t.at(0, 0, .007), W, 1.921, 1.612, .128, .007);
    const n = t.at(0, -.336, .013),
        s = 25;
    for (let a = 0; a < s; a++) {
        const r = (a + .5 - s * .5) * (Nm / s),
            o = n.at(0, 0, 0, 0, 0, r),
            i = .866 + .173 * bn(r) ** 4 - .042 * (a % 2);
        o.patch("enamel", a % 2 ? F0 : gt, 4, 2, (c, l) => {
            const f = c - .5,
                h = .082 + l * (i - .082 - .53 * f * f);
            return [h * f * .122, h, .009 * l * (1 - 4 * f * f), c, l]
        }, {
            fx: 170,
            size: 0,
            rough: .186
        }), o.patch("metal", a % 2 ? Ee : W, 2, 1, (c, l) => [(.008 + .022 * (c === .5 ? 1 : 0)) * (l - .5), .092 + (i - .147) * c, .011])
    }
    for (const [a, r, o, i] of [
            [.161, .0125, Ee, "metal"],
            [.149, .016, W, "metal"],
            [.13, .02, Xe, "enamel"]
        ]) n.rod(i, o, [0, 0, r - .006], [0, 0, r], a, $(e, 16, 32));
    n.ball("enamel", 14654304, 0, 0, .017, .097, .097, .017, $(e, 8, 14));
    for (const a of y) e.box("varnish", L0, 1.066 * a, 1.522, .183, .074, 1.856, .076), e.box("metal", W, 1.066 * a, 1.528, .224, .013, 1.893, .013)
}

function Hm(e) {
    Ym(e);
    for (const t of y) Gm(e.at(.719 * t), t);
    e.box("varnish", L0, 0, .686, .549, .967, .134, .634, 0, {
        fx: 122
    }), e.box("varnish", X0, 0, .702, .884, .941, .102, .043, .006, {
        fx: 122
    });
    for (const t of y) {
        const n = e.at(.331 * t, .693, .915);
        n.rod("metal", B, [0, 0, -.012], [0, 0, .009], .017, 8, .007), n.ball("metal", W, 0, 0, .013, .016, .016, .013, 8)
    }
    e.box("metal", B, 0, .763, .567, 1.965, .019, .728, .004), e.box("granite", Wt, 0, .797, .555, 1.98, .048, .77, .01, _o), e.box("metal", Ee, 0, .884, .235, 2.012, .122, .046), e.box("granite", b0, 0, .89, .244, 1.979, .107, .044, .005, _o), e.box("metal", W, 0, .936, .259, 1.985, .016, .021), e.block(0, .565, 1.971, .736, -.06, .858), e.block(0, .089, 2.186, .178, -.13, 2.719)
}

function ts(e, t, n, s, a, r = !1) {
    const o = $(e, 8, 12),
        i = [
            [.78, 0],
            [1, .072],
            [1, .698],
            [.754, .819],
            [.365, .871]
        ];
    for (let l = 0; l < o; l++) {
        const f = q * l / o,
            h = q * (l + 1) / o;
        e.patch("glass", t, 1, i.length - 1, (d, m) => {
            const [p, u] = i[Math.round(m * (i.length - 1))];
            return [a * p * Yn(d ? h : f), u * s, a * p * bn(d ? h : f), a * q * (l + d) / o, u * s]
        }, {
            fx: 168,
            alpha: .224,
            rough: .052
        })
    }
    const c = .43 + .183 * Yn(313 * a + s * 5);
    e.rod("enamel", n, [0, s * .12, 0], [0, s * c, 0], .86 * a, o, .86 * a, {
        rough: .067,
        metal: .2
    });
    for (const l of [.096, .697]) e.rod("metal", B, [0, l * s, 0], [0, l * s + .002, 0], a * 1.01, o);
    if (e.rod("metal", W, [0, .851 * s, 0], [0, s, 0], .44 * a, o, .352 * a), r) {
        const l = s + .005;
        e.rod("metal", B, [-.013, l, 0], [.023, l, 0], .006, o), e.rod("enamel", Eo, [-.0135, l, 0], [-.012, l, 0], .003, 6);
        const f = [
            [.021, l, 0],
            [.06, l + .016, .008],
            [.098, l - .026, .06],
            [.104, .042, .096],
            [.117, .024, .077]
        ];
        if (e.tube("linen", 9657134, f, .005, $(e, 9, 17), 5), e.ball("velvet", Un, .148, .023, .059, .042, .023, .026, $(e, 10, 16)), e.rod("metal", W, [.179, .023, .047], [.192, .021, .042], .009, 9, .007), !e.compact)
            for (let h = -4; h <= 4; h++) e.tube("linen", No, [
                [.191, .022, .043],
                [.206, .005, .04 + h * .001],
                [.225, .003, .035 + h * .002],
                [.247, .0018, .03 + h * .0029]
            ], .0015, 6, 4)
    } else e.ball("enamel", n, 0, s + .011, 0, .029, .024, .016, $(e, 7, 12), {
        rough: .088,
        metal: .24
    }), e.torus("metal", W, 0, s + .011, 0, .025, .0019, $(e, 8, 16), 4);
    e.box("paper", Wt, 0, .36 * s, a, .913 * a, .315 * s, .002), Sn(e.at(0, .36 * s, a + .0014), B, .797 * a, .274 * s, .003, .0012), e.at(0, .36 * s, a + .0018, 0, 0, .7854).plane("metal", Ee, 0, 0, 0, .008, .008)
}

function Km(e) {
    const t = $(e, 16, 32);
    for (const n of y) {
        const s = e.at(.034 * n, .027, 0, -.042 * n, -.096, -n * .217),
            a = Array.from({
                length: t
            }, (r, o) => {
                const i = o * q / t,
                    c = bn(i),
                    l = Yn(i);
                return [.029 * c * (1 + .109 * l), .021 * l + .009 * Em(Math.max(0, c * n), 3), 0]
            });
        s.tube("enamel", 4661793, a, .0028, t, 5, !0), s.ball("glass", 12097919, 0, 0, 0, .027, .021, .0023, $(e, 7, 12), {
            alpha: .389,
            rough: .093
        }), s.box("metal", W, n * .03, .008, 0, .009, .008, .005), e.tube("enamel", 3677469, [
            [.067 * n, .032, -.002],
            [.067 * n, .031, -.013],
            [.041 * n, .018, -.083],
            [.039 * n, .009, -.103],
            [.029 * n, .002, -.129]
        ], .002, $(e, 8, 17), 5)
    }
    e.tube("metal", W, [
        [-.008, .032, 0],
        [0, .0365, .001],
        [.008, .032, 0]
    ], .0017, 7, 4)
}

function Zm(e) {
    const t = $(e, 15, 28),
        n = (r, o, i, c, l, f, h) => r.rod(o, i, [0, c, 0], [0, c + l, 0], f, t, f, h);
    n(e, "metal", B, 0, .016, .056), n(e, "enamel", Ro, .015, .002, .052), n(e, "velvet", 14323305, .017, .002, .046), e.box("metal", Ee, 0, .017, -.056, .038, .009, .01);
    const s = e.at(0, .017, -.056, 0, -1.787).at(0, 0, .056);
    n(s, "metal", B, 0, .009, .056), n(s, "chrome", 13554643, -.001, .001, .05, {
        rough: .054
    }), e.ball("terry", Xe, .06, .036, .035, .049, .017, .048, $(e, 8, 14)), e.box("linen", No, .06, .052, .035, .093, .002, .019);
    const a = e.at(-.094);
    n(a, "enamel", Ro, 0, .037, .011), n(a, "metal", W, .036, .017, .011), n(a, "enamel", Un, .053, .008, .007), a.patch("enamel", 11741493, t, 1, (r, o) => {
        const i = .007 * bn(q * r);
        return [i, .06 + o * (.012 - i * .73), .007 * Yn(q * r)]
    }), a.at(0, .072, 0, 0, 0, -.63).ball("enamel", 11741493, 0, 0, 0, .0086, .0011, .007, $(e, 6, 10)), e.rod("enamel", Ro, [-.122, .011, .023], [-.14, .011, -.014], .011, t)
}

function Xm(e) {
    e.box("enamel", Li, 0, .004, -.016, .182, .008, .015, .003);
    for (const n of y) e.box("enamel", Li, n * .088, .004, .006, .006, .008, .039, .002);
    const t = $(e, 21, 42);
    for (let n = 0; n < t; n++) {
        const s = ((n + .5) / t - .5) * .167;
        e.rod("enamel", n % 7 === 1 ? 7815709 : Li, [s, .004, -.009], [s, .003, .023 - .002 * bn(7 * n)], .00154, 4, 71e-5)
    }
    e.box("metal", W, 0, .0083, -.017, .091, .001, .002)
}

function Qm(e) {
    const t = e.at(-.504, 0, .51, .072);
    t.box("metal", Ee, 0, .007, 0, .699, .014, .336, .007), t.box("enamel", gt, 0, .016, 0, .668, .006, .304), t.box("enamel", b0, 0, .019, 0, .64, .003, .279), ts(t.at(-.116, .0205, -.042, .117), 16373135, 13201952, .172, .057, !0), ts(t.at(-.236, .0205, .073, -.198), 12771284, 2391669, .085, .044), ts(t.at(.21, .0205, .026, -.296), 14989998, 11158086, .127, .053), Zm(e.at(.341, 0, .742, .062)), Km(e.at(-.054, 0, .811, -.123)), Xm(e.at(-.474, 0, .811, .127));
    const n = e.at(.776, 0, .428);
    n.lathe("enamel", $3, 0, 0, 0, [
        [.056, 0],
        [.063, .008],
        [.067, .073],
        [.058, .083],
        [.058, .092],
        [.053, .092],
        [.052, .032],
        [.001, .031]
    ], $(e, 12, 28)), n.rod("metal", W, [0, .075, 0], [0, .082, 0], .066, $(e, 12, 26));
    for (let r = 0; r < 5; r++) {
        const o = n.at(.029 * Yn(r * 1.18), .039, .027 * bn(r * 1.18), r * .793, r * .139 - .244, r * .067 - .135),
            i = .097 + r * .017;
        o.rod("varnish", Lt, [0, 0, 0], [0, i, 0], .0057, 8, .009), o.rod("metal", W, [0, i, 0], [0, i + .042, 0], .009, 8, .014), o.ball("velvet", r % 2 ? 12687727 : 7819331, 0, i + .055, 0, .017, .028, .017, $(e, 6, 10))
    }
    const s = e.at(.683, 0, .732).motion(75),
        a = 42;
    for (let r = 0; r < a; r++) {
        const o = q * r / a,
            i = .093 + .018 * bn(3 * o),
            c = .0071 + 9e-4 * Yn(o);
        s.ball("enamel", 16180681, i * bn(o), c, .67 * i * Yn(o), c, c, c, $(e, 5, 9), {
            rough: .156,
            metal: .19,
            size: 0,
            ox: r * 2 + .25
        })
    }
    s.patch("metal", B, a, 4, (r, o) => {
        const i = Math.round(a * r) % a,
            c = q * i / a,
            l = .093 + .018 * bn(3 * c) + .0011 * bn(q * o);
        return [l * bn(c), .0071 + 9e-4 * Yn(c) + .0011 * Yn(q * o), .67 * l * Yn(c), 2 * i + .5, o]
    }, {
        size: 0
    }), s.box("metal", W, .111, .008, 0, .013, .013, .026, 0, {
        size: 0
    })
}

function Jm(e) {
    const t = e.at(-.164, 0, .611),
        n = $(e, 22, 49);
    Ao(t, "enamel", $3, .443, .247, n, [
        [.819, 0],
        [.894, .011],
        [.987, .104],
        [1, .148],
        [.986, .163],
        [.94, .164],
        [.925, .155],
        [.84, .08],
        [.612, .037],
        [.289, .026],
        [.005, .021]
    ]), wr(t, "metal", W, .436, .243, .144, .005, n), t.rod("chrome", 11317673, [0, .02, 0], [0, .028, 0], .038, $(e, 9, 17)), t.rod("enamel", Eo, [0, .028, 0], [0, .029, 0], .031, 14);
    for (let o = -2; o <= 2; o++) {
        const i = .059 * bn(o * .291);
        t.box("chrome", 13817553, o * .01, .029, 0, .004, .002, i)
    }
    const s = e.at(-.164, 0, .321);
    s.rod("metal", B, [0, 0, 0], [0, .05, 0], .044, 14, .028), s.tube("chrome", W, [
        [0, .03, 0],
        [0, .276, 0],
        [0, .35, .059],
        [0, .344, .177],
        [0, .317, .233],
        [0, .258, .249]
    ], .017, $(e, 17, 33), $(e, 7, 12)), s.rod("metal", B, [0, .269, .249], [0, .236, .249], .023, 16), s.rod("rubber", Eo, [0, .236, .249], [0, .235, .249], .016, 10);
    for (const o of y) {
        const i = s.at(o * .214, 0, .021);
        i.lathe("metal", B, 0, 0, 0, [
            [.045, 0],
            [.044, .012],
            [.024, .029],
            [.014, .031],
            [.014, .127],
            [.021, .135],
            [.022, .152],
            [.001, .159]
        ], $(e, 8, 16));
        for (let c = 0; c < 4; c++) {
            const l = i.at(0, .14, 0, c * w + .153);
            l.rod("chrome", W, [.007, 0, 0], [.061, 0, 0], .007, 7, .011), l.ball("enamel", Wt, .062, 0, 0, .012, .012, .012, $(e, 5, 9))
        }
        i.rod("enamel", o < 0 ? _m : Un, [0, .156, 0], [0, .16, 0], .013, 9)
    }
    const a = e.at(-.758, 0, .65, -.24);
    Ao(a, "enamel", b0, .123, .09, n, [
        [.84, 0],
        [1, .031],
        [.916, .034],
        [.781, .01],
        [.002, .008]
    ]), a.box("enamel", 14861460, 0, .031, 0, .118, .042, .073, .02, {
        segments: 2
    }), ts(e.at(.451, 0, .412, .345), 13951964, Um, .133, .048);
    const r = e.at(.667, 0, .642, -.141);
    for (let o = 0; o < 2; o++) {
        const i = r.at(0, o * .062, .001, -o * .076);
        i.box("terry", o === 0 ? Xe : gt, 0, .031, 0, .372, .062, .241, .021);
        for (const c of y) {
            const l = .123 + .013 * c;
            i.box("linen", o === 0 ? gt : Xe, l, .062, 0, .012, .001, .214), i.box("linen", o === 0 ? gt : Xe, l, .031, .121, .012, .036, .002)
        }
    }
}

function e6(e) {
    const t = $(e, 21, 41),
        n = (s, a, r, o) => e.lathe(s, a, 0, 0, 0, r, t, o);
    n("varnish", Lt, [
        [.216, 0],
        [.222, .022],
        [.202, .04],
        [.109, .067],
        [.071, .103],
        [.061, .201],
        [.097, .276],
        [.259, .321],
        [.26, .358]
    ]), n("metal", W, [
        [.224, .009],
        [.224, .018],
        [.21, .037],
        [.197, .041]
    ]), n("metal", B, [
        [.088, .079],
        [.081, .126],
        [.068, .142],
        [.089, .269]
    ]), n("varnish", X0, [
        [.262, .317],
        [.268, .328],
        [.267, .38],
        [.226, .395]
    ]), n("metal", W, [
        [.27, .331],
        [.271, .342]
    ]), n("velvet", Un, [
        [.249, .366],
        [.264, .382],
        [.272, .4],
        [.272, .448],
        [.256, .476],
        [.197, .486],
        [.089, .486],
        [.023, .467],
        [.003, .459]
    ], no), wr(e, "linen", No, .27, .27, .453, .004, t), e.ball("velvet", No, 0, .467, 0, .019, .009, .019, 8), e.block(0, 0, .466, .466, -.01, .511)
}

function t6(e, t) {
    Hm(e);
    const n = e.at(0, Wm);
    t < 0 ? Jm(n) : (Qm(n), e6(e.at(.089, 0, 1.341)))
}
const {
    sin: V1,
    cos: Ul,
    abs: C3,
    sign: n6
} = Math;

function F3(e, t) {
    e.box("varnish", L0, 0, 1.439, .031, t, 2.878, .061, 0, {
        fx: 122
    }), e.box("granite", b0, 0, .087, .071, t, .174, .086, 0, _o), e.box("metal", B, 0, .175, .071, t, .016, .093);
    const n = e.at(0, 1.508, .069);
    Bn(n, "varnish", X0, t - .062, 2.514, .174, [
        [0, -.014],
        [.016, .014],
        [.053, .011],
        [.077, -.011]
    ]), Sn(n.at(0, 0, .015), B, t - .117, 2.459, .144, .007), Sn(n, Ee, t - .281, 2.292, .132, .013), Hs(n.at(0, .738), .246, 6), e.block(0, .047, t, .094, -.097, 2.883)
}

function o6(e) {
    const t = $(e, 24, 62),
        n = (a, r, o, i, c, l = c, f) => e.rod(a, r, [0, 0, o], [0, 0, o + i], c, t, l, f);
    n("enamel", gt, -.086, .062, .181, .254), n("metal", W, -.025, .016, .252, .262), n("enamel", F0, -.01, .06, .261, .25), n("metal", B, .048, .011, .251, .237), n("enamel", Xe, .058, .004, .224), e.torus("metal", Ee, 0, 0, .06, .227, .008, t, 5);
    for (let a = -28; a <= 28; a += e.compact ? 2 : 1) {
        const r = e.at(0, 0, .063, 0, 0, a * .095),
            o = a % 4 === 0;
        r.box("enamel", a % 8 === 0 ? Un : Eo, 0, o ? .183 : .193, 0, o ? .004 : .002, .018 + (o ? .022 : 0), .001), o && !e.compact && r.rod("metal", Ee, [0, .144, 0], [0, .144, .002], .006, 6)
    }
    e.at(0, 0, .067, 0, 0, -.027).rod("enamel", Un, [0, -.053, 0], [0, .188, 0], .007, 5, .002), n("metal", Ee, .062, .013, .019), n("enamel", F0, .073, .006, .011, .007), e.rod("glass", 13164244, [0, 0, .079], [0, 0, .083], .223, t, .222, {
        alpha: .082,
        rough: .104
    })
}

function a6(e) {
    F3(e, 1.609);
    const t = e.at(-.339, 0, .484),
        n = $(e, 14, 31);
    t.box("enamel", F0, 0, .053, 0, .482, .104, .672, .047, {
        segments: $(e, 1, 3)
    }), t.box("metal", B, 0, .091, 0, .478, .018, .659, .008), t.box("enamel", gt, 0, .112, 0, .461, .034, .641, .015), t.box("rubber", Eo, 0, .132, .049, .424, .032, .472, .014);
    for (let a = -11; a <= 11; a++) t.box("rubber", 3224366, .017 * a, .149, .048, .011, .005, .397 - .024 * C3(a) / 11, e.compact ? 0 : .002);
    const s = t.at(0, 0, -.236);
    s.lathe("enamel", F0, 0, 0, 0, [
        [.113, .106],
        [.126, .134],
        [.12, .155],
        [.089, .196],
        [.079, .263],
        [.061, .856],
        [.074, .925],
        [.107, .971],
        [.089, 1.119]
    ], n);
    for (const [a, r] of [
            [.171, .112],
            [.242, .086],
            [.861, .069],
            [.93, .084]
        ]) s.rod("metal", W, [0, a, 0], [0, a + .014, 0], r, n, r - .003);
    for (let a = -3; a <= 3; a++) s.at(0, 0, 0, a * .277).rod("metal", a ? Ee : B, [0, .27, .078], [0, .841, .061], .0035, 5);
    o6(s.at(0, 1.173, .066, 0, -.262)), t.block(0, 0, .532, .68, -.066, 1.439)
}

function r6(e) {
    const t = $(e, 24, 55),
        n = $(e, 7, 19),
        s = 12943456,
        a = o => n6(o) * C3(o) ** .638,
        r = (o, i) => {
            const c = q * o,
                l = .007 * V1(17 * c + .849) * i ** 3 + .005 * Ul(11 * c - 1.884 * i),
                f = .64 + .331 * V1(1.072 + i * 2.087),
                h = f * (.913 + .117 * V1(i * 9.7));
            return [(.198 * f + l) * a(V1(c)), .218 * i + .013 * V1(c) * i * (1 - i), (.089 * h + l) * a(Ul(c)), .91 * o, i * .214]
        };
    e.patch("velvet", Un, t, n, r, no);
    for (const o of y) {
        const i = e.at(o * .134, .212);
        i.rod("metal", B, [0, 0, -.052], [0, 0, .052], .005, 7), i.torus("metal", W, 0, .014, 0, .015, .003, 9, 4), e.ball("metal", W, o * .009, .232, 0, .011, .011, .011, $(e, 6, 11))
    }
    e.box("velvet", Lt, 0, .002, 0, .333, .014, .147, .006, no), e.box("metal", B, 0, .214, 0, .272, .012, .104, .005), e.box("enamel", Ro, 0, .22, 0, .248, .006, .081);
    for (const [o, i] of [
            [.013, s],
            [.936, B]
        ]) {
        const c = Array.from({
            length: t
        }, (l, f) => r(f / t, o).slice(0, 3));
        e.tube(o < .5 ? "velvet" : "metal", i, c, .003, t, 4, !0)
    }
    for (const o of y) {
        const i = [o * .007, .717, .012],
            c = [o * .133, .239, 0];
        if (e.tube("metal", Ee, [c, [o * .064, .487, .011], i, [0, .723, .012]], .0027, 12, 4), !e.compact)
            for (let l = 0; l < 31; l++) {
                const f = l / 31;
                e.at(o * (.133 - .126 * f), .239 + .478 * f, .012 * f, l % 2 ? 1.18 : .14, 0, o * .259).torus("metal", W, 0, 0, 0, .0089, .0017, 8, 4)
            }
    }
}

function s6(e) {
    F3(e, 1.452);
    const t = e.at(0, 1.792, .079);
    t.box("varnish", Lt, 0, 0, 0, 1.038, .183, .052, .017), t.box("varnish", X0, 0, 0, .029, .996, .138, .017, .006);
    for (const n of [-1, 0, 1]) {
        const s = t.at(n * .378, 0, .037);
        s.rod("metal", Ee, [0, 0, 0], [0, 0, .012], .061, $(e, 9, 17), .046), s.tube("metal", B, [
            [0, .006, 0],
            [0, -.029, .064],
            [0, -.024, .109],
            [0, .025, .134]
        ], .011, $(e, 6, 13), 6), s.ball("enamel", Wt, 0, .026, .134, .022, .022, .022, $(e, 6, 13));
        for (const a of [-.041, .041]) s.rod("metal", W, [0, a, .009], [0, a, .017], .006, 6)
    }
    r6(t.at(0, 1.06 - 1.792, .108, -.079)), t.block(0, .103, 1.047, .228, -1.927, .092)
}
const {
    PI: la,
    sin: te,
    cos: st,
    exp: D3,
    sqrt: I3,
    max: fa,
    min: O3,
    abs: $o
} = Math, P1 = 15050302, zr = 15850926, _1 = 1453635, ar = 6104625, y0 = e => D3(-e * e), zn = (e, t, n) => e + n * (t - e), yn = (e = .68) => ({
    size: .29,
    rough: e
});

function kn(e, t, n, s, a, r, o = !1) {
    const i = Array.from({
        length: o ? a : a + 1
    }, (c, l) => s(l / a).slice(0, 3));
    e.tube(t, n, i, r, a, $(e, 4, 6), o)
}

function V3(e) {
    const t = $(e, 7, 13);
    e.tube("metal", B, [
        [0, -.105, 0],
        [0, -.063, 0],
        [0, -.046, -.019],
        [0, -.014, -.029],
        [0, .022, -.016],
        [0, .023, .012],
        [0, .003, .027],
        [0, -.012, .025]
    ], .0037, t * 2, 5);
    for (const n of y) {
        const s = e.at(0, -.086, 0, 0, 0, -n * .277);
        s.box("varnish", X0, .118 * n, 0, 0, .235, .027, .039, e.compact ? 0 : .009), e.compact || s.rod("metal", W, [n * .17, .009, 0], [n * .17, .018, 0], .0043, 7)
    }
    e.rod("varnish", L0, [-.213, -.153, 0], [.213, -.153, 0], .008, t)
}

function i6(e) {
    const t = $(e, 19, 50),
        n = $(e, 10, 26);

    function s(o, i, c = 0) {
        const l = q * o,
            f = y0(i * 6.8),
            h = y0((i - .356) * 16),
            d = .044 * h,
            m = .221 + .034 * i + .025 * f - d,
            p = (.008 + .017 * i) * te(11 * l + 4 * i) + .008 * st(18 * l - 5 * i) + .007 * st(l * 6 + 12 * i),
            u = te(l) * (m + p) + .018 * te(3 * i),
            v = fa(0, st(l)) ** 11 * fa(0, 1 - i / .446) ** 2,
            b = -.082 - .067 * $o(te(l)) * f - 1.151 * i + i * (.019 * te(l * 7) + .017 * st(l * 3)) - .169 * v,
            g = st(l) * (.108 + p - .031 * h - .067 * f + c) + .051 * i;
        return [u, b, g, l * .183, i * 1.193]
    }
    S1(e, "terry", Xe, t, n, (o, i) => s(1 - o, i), yn()), e.patch("linen", gt, t, 1, (o, i) => s(1 - o, .347 + .021 * i, .008), yn());
    for (const o of y) {
        const i = (f, h) => s(o * (.145 * D3(-h * 9) + .039 * f + (o < 0 ? .014 : -.037)), h, .014 + .007 * te(la * f));
        e.patch("terry", Wt, 4, n, (f, h) => i(f, h), yn()), kn(e, "linen", gt, f => i(1, f), n, .0046);
        const c = e.at(o * .221, -.145, 0, 0, 0, .129 * o),
            l = (f, h) => {
                const d = q * f,
                    m = y0(h * 9),
                    p = .077 + .034 * h + .011 * te(7 * d + h * 12) - .034 * m;
                return [p * te(d) - .026 * o * m, -.605 * h + .01 * h * st(4 * d) - .018 * m * o * te(d), .092 * h + p * st(d), d * .09, h * .6]
            };
        for (const [f, h, d] of [
                [0, .918, Xe],
                [.918, .942, gt],
                [.942, 1, Xe]
            ]) S1(c, "terry", d, $(e, 10, 28), Math.ceil(n * (h - f)), (m, p) => l(1 - m, zn(f, h, p)), yn());
        kn(c, "terry", Wt, f => l(f, 1), $(e, 10, 30), .007, !0)
    }
    const a = o => s(o, .356, .019).slice(0, 3);
    kn(e, "terry", gt, a, t, .025, !0);
    const r = e.at(...a(.048));
    r.ball("terry", gt, 0, 0, .013, .058, .041, .028, $(e, 7, 13));
    for (const o of y) r.patch("terry", gt, 3, n, (i, c) => [.075 * o * te(la * c) + .042 * (i - .5), -(.29 + o * .066) * c - .038 * i, .033 + .014 * te(12 * c) + .048 * c, i * .042, c * .32], yn())
}

function c6(e) {
    const n = {
        fx: 165,
        rough: .372
    };
    e.box("velvet", 10838071, 0, .097, 0, .633, .192, .373, .043, {
        ...n,
        segments: $(e, 1, 3)
    }), e.box("varnish", Ro, 0, .134, 0, .635, .009, .375, .004);
    for (const s of y) {
        const a = e.at(.207 * s);
        a.box("velvet", Lt, 0, .097, 0, .043, .198, .378, .015, n), a.box("metal", B, 0, .114, .194, .064, .075, .011, .004), a.box("metal", W, 0, .125, .204, .042, .039, .011), a.rod("rubber", Eo, [0, .134, .206], [0, .134, .214], .005, 7), e.box("metal", W, .076 * s, .111, .187, .026, .025, .014);
        for (const r of y)
            for (const o of [.027, .167]) e.compact || e.box("metal", Ee, s * .293, o, r * .16, .058, .043, .062, .015)
    }
    e.tube("velvet", Lt, [
        [-.076, .111, .19],
        [-.069, .089, .212],
        [-.041, .076, .221],
        [.041, .076, .221],
        [.069, .089, .212],
        [.076, .111, .19]
    ], .012, $(e, 9, 20), 6)
}

function l6(e) {
    const t = e.at(0, 2.062, .382);
    t.rod("metal", B, [-.698, 0, 0], [.698, 0, 0], .019, $(e, 8, 16));
    for (const [n, s] of [
            [-.521, 1.4],
            [-.435, 1.34],
            [-.319, 1.268],
            [.07, -.372],
            [.535, 1.289]
        ]) {
        const a = t.at(n, 0, 0, s);
        V3(a), n === .07 && i6(a)
    }
    e.box("varnish", X0, 0, 2.38, .351, 1.37, .134, .575), e.box("lamp", 16767387, 0, 2.312, .58, 1.16, .019, .09, .006, {
        glow: 3.43
    }), e.box("metal", Ee, 0, 2.334, .63, 1.32, .065, .016), c6(e.at(-.22, .256, .398, .04));
    for (let n = 0; n < 3; n++) {
        const s = [gt, Xe, No][n],
            a = e.at(.343, .259 + .081 * n, .37, .052 * te(n * 2.61));
        a.box("terry", s, 0, .039, 0, .391, .081, .434, .022);
        for (const r of y) a.box("linen", n === 1 ? gt : Xe, -.131 + r * .014, .039, .218, .014, .047, .002)
    }
}

function f6(e) {
    const t = $(e, 17, 42),
        n = $(e, 12, 28);

    function s(a, r, o, i = 0) {
        const c = 2 * a - 1,
            l = fa(0, (r - .77) / .23),
            d = (.189 + .03 * y0((r - .683) * 5) - .034 * y0((r - .34) * 8)) * (1 - .671 * l ** 1.8) * c - .031 * r + .009 * te(c * 8 + r * 3),
            m = o < 0 ? .129 : .081,
            p = -.373 + .089 * c * c + m * (c * c - 1) - r * (.58 + .085 * c * c - m * (1 - c * c)),
            u = .013 * te(c * 11 + 7 * r) + .006 * st(21 * c - 3 * r) + .004 * te(45 * c + 6 * r),
            v = .024 + o * .028 * (1 - c * c) + u + .066 * r * c + .032 * te(r * 4) - .017 * d + i;
        return [d, p, v, .423 * a, .611 * r]
    }
    for (const a of y) {
        for (const [r, o, i] of [
                [0, .123, _1],
                [.123, .142, Wt],
                [.142, .171, P1],
                [.171, .199, Wt],
                [.199, .218, P1],
                [.218, 1, _1]
            ]) {
            const c = fa(1, Math.ceil((o - r) * n));
            e.patch("linen", i, t, c, (l, f) => s(a > 0 ? 1 - l : l, zn(r, o, f), a), yn(.211))
        }
        kn(e, "linen", Wt, r => s(r, 0, a), t, .004), kn(e, "linen", _1, r => s(r, 1, a), t, .0034)
    }
    for (const a of y) {
        const r = a > 0 ? 1 : 0,
            o = (i, c) => {
                const l = c * la,
                    f = te(l),
                    h = c < .5 ? 1 : -1,
                    d = s(a > 0 ? 1 - .094 * i : .094 * i, 0, h),
                    m = a * (.19 - .037 * i);
                return [zn(d[0], m, f), zn(d[1], -.067 - .277 * $o(m), f), d[2] * (1 - f) + .032 * te(2 * l), i * .037, c * .365]
            };
        e.patch("linen", _1, 3, n, o, yn(.197));
        for (const i of [0, 1]) kn(e, "linen", Wt, c => o(i, c), n, .0028);
        kn(e, "linen", Wt, i => s(r, i, 1), n, .004)
    }
    if (!e.compact) {
        for (let a = 0; a < 24; a++) {
            const r = .235 + .547 * $o(te(a * 42.77)),
                o = .331 + .662 * $o(te(a * 21.41)),
                [i, c, l] = s(r, o, 1, .002),
                f = .002 + .0023 * st(a * .26) ** 2;
            e.ball("glass", 10538169, i, c, l, f, f * 1.46, f, 6, {
                alpha: .259
            })
        }
        for (let a = 0; a < 3; a++) {
            const [r, o, i] = s(.338 + a * .117, 1, 1);
            e.ball("glass", 10339771, r, o - .007, i, .005, .011, .0055, 8, {
                alpha: .62
            })
        }
    }
}

function h6(e) {
    const t = $(e, 15, 36),
        n = (s, a) => {
            const r = s - .5,
                o = (a - .47) / .06,
                i = Ja(o),
                c = la * i,
                l = $o(a - .5) * 2,
                f = .031 * te(22 * s + a * 4) + .021 * st(29 * s - 7 * a) + .01 * st(48 * s + a),
                h = .028 * te(c) - fa(0, l - .06) * (.935 + .127 * r + .016 * te(s * 13)) - .064 * (1 - i) * l;
            return [r * (.721 + .114 * l), h, -.036 * st(c) + l * (.029 + f), s * .766, a * 1.914]
        };
    for (const [s, a, r, o] of [
            [0, .47, 10, Xe],
            [.47, .53, 9, Xe],
            [.53, .908, 11, Xe],
            [.908, .916, 1, F0],
            [.916, .934, 1, Xe],
            [.934, .96, 1, gt],
            [.96, .969, 1, P1],
            [.969, .98, 1, F0],
            [.98, 1, 1, Xe]
        ]) e.patch("terry", o, t, e.compact ? Math.ceil(r / 2) : r, (i, c) => n(1 - i, zn(s, a, c)), yn());
    kn(e, "linen", Xe, s => n(s, 1), t, .0052)
}
const Ja = e => O3(1, fa(0, e));

function d6(e) {
    e.box("granite", b0, 0, 1.32, .036, 2.923, 2.635, .069, 0, _o);
    const t = e.at(0, 1.363, .077);
    t.plane("tile", 5540220, 0, 0, 0, 2.742, 2.372, {
        fx: 148,
        size: 1
    }), Bn(t, "metal", B, 2.867, 2.512, .118, [
        [0, 0],
        [.019, .015],
        [.034, .02],
        [.042, .011],
        [.083, .004]
    ]);
    for (const a of y) {
        Ec(e.at(1.448 * a, .105, .086), a, .072, 2.386);
        for (const r of [.313, 1.991]) {
            const o = e.at(a * 1.251, r, .081);
            o.rod("metal", B, [0, 0, 0], [0, 0, .292], .017, $(e, 7, 12)), o.rod("metal", Ee, [0, 0, 0], [0, 0, .033], .049, $(e, 9, 17), .034)
        }
        e.ball("metal", W, a * 1.254, 1.991, .368, .033, .033, .033, $(e, 7, 13))
    }
    const n = e.at(0, 1.991, .368);
    n.rod("metal", B, [-1.25, 0, 0], [1.25, 0, 0], .017, $(e, 9, 16)), n.rod("metal", B, [-1.25, -1.681, 0], [1.25, -1.681, 0], .017, 9);
    const s = n.at(-.63, 0, 0, -.163);
    V3(s), f6(s), h6(n.at(.593)), e.box("granite", b0, 0, .036, .309, 2.789, .072, .592, .021, _o), e.box("metal", B, 0, .072, .326, 2.666, .011, .478), e.box("rubber", Eo, 0, .079, .332, 2.571, .009, .411);
    for (let a = 0; a < 19; a++) e.box("metal", a % 4 === 1 ? W : Ee, 0, .085, .139 + a * .021, 2.57, .008, .012);
    for (let a = -4; a <= 4; a++) e.box("metal", B, a * .289, .089, .327, .018, .013, .402);
    for (let a = 0; a < 10; a++) {
        const r = -.709 + .243 * te(a * 15.3),
            o = .353 + .111 * st(a * 8.33),
            i = .008 + .004 * st(a * .911);
        e.ball("glass", 10472385, r, .092, o, i, .003, .97 * i, $(e, 5, 9), {
            alpha: .37
        })
    }
    e.box("varnish", Lt, 0, 2.397, .255, 2.947, .179, .538, .021), e.box("metal", B, 0, 2.325, .266, 2.968, .034, .552), e.box("lamp", 16773084, 0, 2.298, .423, 1.42, .021, .125, e.compact ? 0 : .007, {
        glow: 4.2
    }), e.box("metal", B, 0, 2.286, .489, 1.551, .049, .029), e.block(0, .251, 2.952, .521, -.096, 2.309)
}

function m6(e, t) {
    l6(e), d6(t)
}

function p6(e, t, n, s, a) {
    const r = $(e, 10, 23),
        o = (c, l, f) => {
            const h = c * 2 - 1,
                d = l * 2 - 1,
                m = I3(d * d + h * h),
                p = fa(0, (1 - h ** 4) * (1 - d ** 4)) ** .46,
                u = .007 * te(12 * Math.atan2(d, h) + m * 3) * y0((m - .365) * 5),
                v = .013 * te(24 * h + 9 * d) * y0(($o(d) - .841) * 12),
                b = .128 * p - .059 * y0(m * 5) + u + v;
            return [t * h * (.473 + .028 * d * d), n * d * (.473 + .028 * h * h), f * b, c * t, l * n]
        };
    for (const c of y) e.patch("velvet", s, r, r, (l, f) => o(c > 0 ? l : 1 - l, f, c), no), e.ball("velvet", a, 0, 0, c * .072, .019, .019, .013, 8);
    const i = [];
    for (let c = 0; c < 4; c++)
        for (let l = 0; l < 7; l++) {
            const f = l / 7;
            i.push(o([f, 1, 1 - f, 0][c], [0, f, 1, 1 - f][c], 1).slice(0, 3))
        }
    e.tube("linen", a, i, .005, $(e, 17, 43), 4, !0)
}

function u6(e) {
    const n = .08900000000000001,
        s = (r, o, i = 0) => {
            const c = (r - 12) * n;
            return [o * te(c), .004 + i + r % 2 * .061 * o, -o * st(c), o * c, o]
        },
        a = (r, o, i, c, l) => {
            e.patch(o, i, 1, 1, (f, h) => s(r + f, h ? l : c), {
                rough: o === "metal" ? .212 : .6
            })
        };
    for (let r = 0; r < 24; r++)
        if (a(r, "linen", zr, .122, .143), a(r, "metal", B, .143, .148), a(r, "velvet", r % 2 ? _1 : 2180960, .148, .267), a(r, "metal", W, .267, .273), a(r, "linen", zr, .273, .281), !e.compact) {
            const o = 1 - 2 * (r % 2),
                i = r + r % 2,
                c = .253 - .033 * $o((i - 12) / 12);
            e.patch("metal", i % 4 ? W : B, 1, 4, (l, f) => {
                const h = .158 + (c - .158) * f,
                    d = l * (.008 + .614 * te(la * f)),
                    [m, p, u] = s(i, h),
                    [v, b, g] = s(i + o, h);
                return [zn(m, v, d), zn(p, b, d) + 8e-4, zn(u, g, d), l * .013, f * .089]
            })
        } for (let r = 0; r <= 24; r += 2) {
        const o = e.at(0, .004, 0, (12 - r) * n),
            i = r === 0 || r === 24,
            c = i ? .283 : .128;
        o.box("varnish", i ? Ro : X0, 0, 0, -.5 * c, i ? .014 : .009, .006, c), i && o.box("metal", W, 0, .0038, -.146, .004, .001, .257)
    }
    if (e.rod("metal", B, [0, -.001, 0], [0, .012, 0], .014, $(e, 7, 12), .011), e.ball("enamel", Un, 0, .011, 0, .008, .006, .008, $(e, 6, 10)), !e.compact) {
        e.tube("linen", No, [
            [0, .003, 0],
            [.024, .003, .019],
            [.042, .003, .052],
            [.083, .003, .066],
            [.106, .003, .041],
            [.053, .003, .033],
            [0, .003, 0]
        ], .0021, 19, 4), e.rod("metal", W, [.096, .004, .058], [.114, .004, .058], .006, 7);
        for (let r = -3; r <= 3; r++) e.rod("linen", Un, [.11, .004, .058], [.159 + .006 * st(3 * r), .003, .06 + .004 * r], .002, 4)
    }
}

function v6(e) {
    e.box("varnish", Lt, 0, .131, .351, 4.34, .258, .632, .027), e.box("varnish", L0, 0, .264, .376, 4.34 + .121, .102, .706, .022, {
        fx: 122
    });
    for (const n of [.082, .217, .295]) e.box("metal", B, 0, n, .723, 4.34 + .079, .013, .017);
    for (let n = -2; n <= 2; n++) {
        const s = e.at(n * .864);
        if (s.box("velvet", F0, 0, .391, .361, .857, .165, .676, .073, {
                ...no,
                segments: $(e, 1, 3)
            }), s.box("velvet", gt, 0, .572, .111, .857, .422, .193, .076, {
                ...no,
                segments: $(e, 1, 2)
            }), !e.compact)
            for (const a of y) s.rod("linen", Xe, [-.379, .39 + a * .029, .697], [.379, .39 + a * .029, .697], .0028, 5), s.ball("velvet", b0, .163 * a, .622, .209, .016, .016, .006, 8);
        Hs(s.at(0, .111, .67), .092)
    }
    for (const n of y) e.box("varnish", Lt, n * 2.195, .458, .348, .131, .461, .711, .032), e.box("metal", B, n * 2.195, .663, .348, .142, .014, .724, .006), e.box("velvet", F0, n * 2.195, .721, .348, .162, .106, .724, .046, no), p6(e.at(1.695 * n, .708, .379, -n * .351, -.234, n * .083), .448, .452, n < 0 ? P1 : No, zr);
    u6(e.at(-.832, .474, .563, -.264)), e.block(0, .361, 4.34 + .182, .722, -.12, .789)
}

function b6(e) {
    const t = $(e, 24, 48),
        n = $(e, 6, 11);

    function s(r, o) {
        const i = q * r,
            c = .114 + o * (.104 + .018 * st(i + .521) + .006 * te(2 * i)),
            l = o * o * (.034 * te(2 * i - .337) + .017 * st(3 * i + 1.51) + .033);
        return [c * te(i), .038 + l, .94 * c * st(i), r * .988, o * .121]
    }
    if (S1(e, "linen", zr, t, n, (r, o) => s(1 - r, o), yn()), kn(e, "linen", Lt, r => s(r, 1), t, .004, !0), !e.compact)
        for (let r = 1; r <= 10; r++) S1(e, "linen", 13411177, t, 1, (o, i) => {
            const c = s(1 - o, (r + .141 * i) / 11);
            return c[1] += 86e-5, c
        }, yn());
    Ao(e, "linen", zr, .125, .11, t, [
        [1, .036],
        [.97, .134],
        [.932, .153],
        [.812, .166],
        [.491, .175],
        [.211, .178],
        [.002, .178]
    ], yn()), Ao(e, "velvet", ar, .125, .11, t, [
        [1.014, .046],
        [1.01, .088]
    ]);
    const a = e.at(0, .079, .113, 0, .038, .114);
    for (const r of y) {
        const o = (i, c) => {
            const l = la * c,
                f = i - .5,
                h = te(l);
            return [r * (.006 + .059 * h + .008 * f * h), f * (.017 + .038 * h) + .011 * h, .014 + .012 * st(l) - .01 * h * h + .004 * h * te(f * 8), .049 * i, .151 * c]
        };
        if (a.patch("velvet", Un, $(e, 3, 9), $(e, 7, 17), o, no), !e.compact) {
            for (const i of [0, 1]) kn(a, "linen", No, c => o(i, c), 22, .0011);
            a.patch("velvet", ar, 4, 11, (i, c) => {
                const l = i - .5;
                return [r * (.07 * c + .017 * l), -.029 * c - .009 * $o(l) * c - .013 * l, .003 + .014 * te(la * c) + .004 * l, .032 * i, .082 * c]
            }, no)
        }
    }
    a.ball("metal", B, 0, .002, .023, .014, .014, .009, $(e, 6, 11)), a.ball("enamel", Wt, 0, .002, .03, .009, .009, .006, $(e, 5, 10))
}

function x6(e) {
    const t = $(e, 64, 119),
        n = $(e, 4, 9),
        s = .85,
        a = 1.13,
        r = 24;
    Ao(e, "varnish", Lt, s, a, t, [
        [.871, .001],
        [.871, .071],
        [.968, .079],
        [.968, .113]
    ]), Ao(e, "metal", B, s, a, t, [
        [.86, .011],
        [.887, .018],
        [.887, .045],
        [.858, .056]
    ]), Ao(e, "metal", W, s, a, t, [
        [.932, .074],
        [.977, .082],
        [.982, .096],
        [.961, .104]
    ]);
    const o = [
            [.944, .088],
            [.968, .105],
            [.979, .147],
            [.977, .307],
            [.973, .364],
            [.992, .387],
            [1, .416],
            [.989, .451],
            [.936, .473],
            [.816, .487],
            [.753, .489],
            [.681, .493],
            [.598, .495],
            [.328, .495],
            [.082, .473],
            [.002, .462]
        ],
        i = (f, h) => {
            const d = q * f,
                [m, p] = o[Math.round(h * (o.length - 1))],
                u = r * f,
                v = .961 + .051 * $o(te(la * u)) ** .375,
                b = Ja((.403 - p) / .082) * Ja((p - .091) / .04),
                g = m * zn(1, v, b),
                x = p > .38 ? .028 * y0((m - .681) * 15) * st(6 * d) ** 16 : 0,
                k = .006 * y0((m - .96) * 18) * te(11 * d + 8 * m) * st(47 * d);
            return [s * g * te(d), p - x + k, a * g * st(d), d, p > .39 ? m : p]
        };
    S1(e, "velvet", Un, r * n, o.length - 1, i, no);
    for (const f of [.382, .418]) wr(e, "linen", f < .4 ? No : ar, s * .999, a * .999, f, .006, t);
    for (let f = 0; f < 12; f++) {
        const h = f * q / 12;
        e.ball("velvet", ar, .681 * s * te(h), .467, .681 * a * st(h), .021, .012, .021, $(e, 5, 11))
    }
    e.ball("velvet", ar, 0, .465, 0, .032, .017, .032, $(e, 7, 12)), b6(e.at(.242, .477, .33, -.437));
    const c = [
            [.103, .502],
            [.39, .504],
            [.732, .499],
            [.934, .488],
            [.993, .469],
            [1.024, .412],
            [1.023, .34],
            [1.024, .25],
            [1.026, .128],
            [1.068, .056],
            [1.136, .026],
            [1.27, .008]
        ],
        l = (f, h) => {
            const d = O3(c.length - 2, Math.floor(h * (c.length - 1))),
                m = h * (c.length - 1) - d,
                [p, u] = c[d],
                [v, b] = c[d + 1],
                g = f - .5,
                x = -1.37 + .117 * h,
                k = y0(8 * h),
                S = zn(p, v, m) + k * (.069 * g + .032 * te(9 * f + .137)),
                L = zn(u, b, m),
                z = .583 * g + .053 * te(7 * h + .344) + .014 * te(11 * f + h * 6) + .036 * y0((h - .236) * 7),
                T = f + .023 * te(h * 7 + f * 5) + .014 * st(11 * f - h * 6),
                M = .006 + (.036 * y0((T - .183 - .084 * h) * 16) + .049 * y0((T - .371) * 23) + .027 * y0((T - .637 - .062 * te(4 * h)) * 11) + .038 * y0((T - .848) * 18)) * (.529 + .4 * h + .137 * te(3 * h + 5 * f)) + .004 * te(41 * f + h * 17) + .007 * k * te(13 * f) ** 2,
                j = Ja((L - .019) * 7) * Ja((S - .94) * 15),
                A = I3(S * S - z * z * Ja(2 * S - .55)) + j * M;
            return [s * (A * te(x) + z * st(x)), fa(.003, L + (1 - j) * M), a * (A * st(x) - z * te(x)), .566 * f, h * 1.565]
        };
    for (const [f, h, d] of [
            [0, .018, Xe],
            [.018, .022, gt],
            [.022, .029, Xe],
            [.029, .038, F0],
            [.038, .042, P1],
            [.042, .841, Xe],
            [.841, .857, gt],
            [.857, .889, Xe],
            [.889, .927, F0],
            [.927, .941, P1],
            [.941, .957, F0],
            [.957, 1, Xe]
        ]) e.patch("terry", d, $(e, 16, 45), Math.ceil((h - f) * $(e, 16, 38)), (m, p) => l(m, zn(f, h, p)), yn());
    if (!e.compact)
        for (const f of [0, 1]) kn(e, "linen", Xe, h => l(f, h), 40, .004), kn(e, "linen", Wt, h => l(h, f), 45, .003);
    e.block(0, 0, 1.657, 1.463, -.088, .571), e.block(0, 0, 1.228, 2.014, -.088, .571), e.block(0, 0, .746, 2.218, -.088, .571)
}
const {
    sin: hn,
    cos: wn,
    PI: zo
} = Math, Lr = 12.68, Ks = 20.7, Tr = -7.98, _c = 1.25, j1 = .5 * (Lr + Ks), oo = .5 * (Tr + _c), Hn = Ks - Lr, ko = _c - Tr, Zs = 16.085, Aa = {
    x: 20.48,
    rect: [.12, -4.585, 2.68, -2.145]
}, g6 = [...y.map(e => [
        [Zs, 2.823, oo + e * .895, .484],
        [.921, .628, .388, 7.8]
    ]), ...y.map(e => [
        [20.201, 1.565, oo + e * 1.46, .183],
        [.526, .359, .251, 5.4]
    ]), ...y.map(e => [
        [j1 + e * 2.766, 1.942, .935, .159],
        [.455, .224, .096, 5.33]
    ]), [
        [15.418, 2.265, -7.557, .201],
        [.498, .372, .269, 5.7]
    ],
    [
        [13.26, 2.282, -5.08, .174],
        [.357, .211, .116, 4.56]
    ]
], y6 = `
void orbitCabine(inout vec3 p,inout vec3 n,float t,float rise,float age){
  float a=6.28318530718*floor(.5*uv.x)/42.;
  float r=.093+.018*cos(3.*a);
  vec2 delta=vec2(-.67*r*sin(a),r*cos(a));
  float drop=.18+.043*(1.-cos(a));
  float weight=smoothstep(.157,.785,rise);
  if(age> -1.45)weight=1.-pow(clamp((age+1.45)/(drop+1.45),0.,1.),2.);
  float yaw=weight*(1.06+.57*sin(.284*t)+.173*sin(1.69*t));
  float tilt=weight*(.71+.37*sin(.76*t+.186));
  vec2 shifted=vec2(delta.x,delta.y*cos(tilt));
  shifted=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*shifted;
  p.xz+=shifted-delta+weight*vec2(.021*sin(1.36*t),.017*cos(.814*t));
  p.y+=weight*(.31+.036*sin(1.13*t))-delta.y*sin(tilt);
  float bounce=clamp((age-drop)/.11,0.,2.);
  p.y+=abs(sin(3.14159265*bounce))*.016*exp(-1.2*bounce);
}
`;

function w6(e) {
    const t = Hn / 8,
        n = ko / 9;
    e.box("metal", Ee, j1, -.065, oo, Hn, .127, ko);
    for (let o = 0; o < 8; o++)
        for (let i = 0; i < 9; i++) e.at(Lr + (o + .5) * t, 0, Tr + (i + .5) * n, 0, -w).plane("granite", (o + i) % 2 ? 14797229 : 14994096, 0, 0, 0, t - .002, n - .002, {
            ..._o,
            rough: .196,
            ox: o * .739,
            oy: i * 1.199
        });
    for (const [o, i, c, l] of [
            [.41, .024, Ee, "metal"],
            [.479, .075, b0, "granite"],
            [.522, .011, W, "metal"],
            [.577, .019, F0, "granite"]
        ]) {
        const f = e.at(j1, c === W ? .002 : .001, oo, 0, -w);
        Bn(f, l, c, Hn - 2 * o, ko - 2 * o, .61, [
            [0, 0],
            [i, 0]
        ])
    }
    const s = e.at(Zs, .001, oo, 0, -w),
        a = $(s, 80, 160),
        r = (o, i, c, l, f = 0) => s.patch(o, i, a, 1, (h, d) => {
            const m = -h * q,
                p = d ? l : c;
            return [p * wn(m), 1.216 * p * hn(m), f, p * wn(m), p * hn(m)]
        }, o === "granite" ? _o : void 0);
    r("metal", B, 1.121, 1.142), r("granite", b0, 1.142, 1.302), r("granite", gt, 1.302, 1.347), r("metal", B, 1.347, 1.357), r("granite", F0, 1.383, 1.401);
    for (let o = 0; o < 40; o++) {
        const i = q * o / 40,
            c = s.at(1.225 * wn(i), 1.225 * 1.216 * hn(i), .001, 0, 0, i);
        c.patch("metal", o % 2 ? Ee : W, 2, 1, (l, f) => [(f - .5) * (l === .5 ? .105 : .006), .154 * (l - .5), 0]), o % 2 === 0 && c.at(0, 0, 8e-4, 0, 0, zo / 4).plane("enamel", Wt, 0, 0, 0, .038, .038)
    }
}

function Uc(e, t, n, s) {
    const a = n / t;
    e.patch("varnish", X0, t * $(e, 3, 6), 1, (r, o) => {
        const i = (r - .5) * n;
        return [i, o * s, .009 - .232 * a * wn(t * q * r), i, o * s]
    }, {
        fx: 122
    })
}

function z6(e) {
    e.box("plaster", Wt, j1, 3.249, oo, Hn, .098, ko);
    const t = e.at(j1, 3.2, oo, 0, w);
    for (const [h, d, m, p, u] of [
            [0, Lt, .212, .16, "varnish"],
            [.12, W, .18, .054, "metal"],
            [.158, L0, .148, .124, "varnish"],
            [.259, B, .116, .116, "metal"],
            [.288, Xe, .093, .185, "enamel"],
            [.439, gt, .079, .043, "enamel"],
            [.472, Wt, .052, .119, "enamel"],
            [.581, B, .027, .024, "metal"]
        ]) Bn(t, u, d, Hn - 2 * h, ko - 2 * h, .216, [
        [0, .003],
        [0, m - .018],
        [.017, m],
        [p, m],
        [p, 0]
    ]);
    const n = e.at(Zs, 0, oo),
        s = $(e, 44, 86),
        a = 1.473,
        r = 2.161,
        o = (h, d, m, p) => Ao(n, h, d, a, r, s, m, p);
    o("enamel", Xe, [
        [1.17, 3.205],
        [1.169, 3.176],
        [1.124, 3.143],
        [1.017, 3.143],
        [1, 3.114],
        [.004, 3.114]
    ]), o("metal", W, [
        [1.089, 3.147],
        [1.083, 3.137],
        [1.071, 3.137],
        [1.068, 3.145]
    ]), o("varnish", L0, [
        [.984, 3.119],
        [.952, 3.051],
        [.941, 3.04],
        [.863, 3.04],
        [.854, 3.062]
    ]), o("metal", B, [
        [.958, 3.055],
        [.949, 3.031],
        [.934, 3.03],
        [.93, 3.048]
    ]), o("enamel", b0, [
        [.886, 3.091],
        [.866, 3.01],
        [.737, 3.01],
        [.669, 3.066],
        [.001, 3.066]
    ]);
    for (let h = 0; h < 60; h++) {
        const d = h * q / 60;
        n.at(a * .8 * hn(d), 3.008, r * .8 * wn(d), Math.atan2(hn(d) * a, wn(d) * r)).box("metal", h % 3 ? Ee : W, 0, 0, 0, .014, .007, h % 3 ? .084 : .139)
    }
    o("metal", Ee, [
        [.699, 3.074],
        [.689, 2.978],
        [.671, 2.967],
        [.656, 3.014]
    ]);
    const i = 18,
        c = i * $(e, 2, 6),
        l = [],
        f = [
            [.663, 3.033, .47],
            [.661, 2.907, .94],
            [.626, 2.838, 1.37],
            [.584, 2.816, 1.57],
            [.539, 2.811, 1.51],
            [.522, 2.794, 1.23],
            [.519, 2.769, 1.36],
            [.456, 2.755, 1.87],
            [.121, 2.737, 1.97],
            [.008, 2.734, .89]
        ];
    for (const [, , h] of f)
        for (let d = 0; d <= c; d++) {
            const m = q * d / c,
                p = .962 - .262 * ((1 + wn(i * m)) * .5) ** 3;
            l.push(h * p * (1 + .064 * wn(2 * m) - .027 * hn(7 * m + 1.36)) / 40)
        }
    Ao(n, "lamp", 16768947, a, r, c, f, {
        weights: l
    }), wr(n, "metal", B, a * .527, r * .527, 2.796, .013, s), wr(n, "metal", B, a * .641, r * .641, 2.865, .014, s);
    for (let h = 0; h < i; h++) {
        const d = q * h / i,
            m = [
                [.1, 2.728],
                [.469, 2.748],
                [.521, 2.761],
                [.532, 2.798],
                [.605, 2.816],
                [.63, 2.837],
                [.664, 2.901],
                [.666, 2.987]
            ];
        n.tube("metal", Ee, m.map(([p, u]) => [a * p * hn(d), u, r * p * wn(d)]), .0095, $(e, 9, 18), 4)
    }
    n.lathe("metal", B, 0, 0, 0, [
        [.282, 2.76],
        [.283, 2.736],
        [.178, 2.709],
        [.16, 2.697],
        [.106, 2.684],
        [.086, 2.657],
        [.004, 2.624]
    ], $(e, 18, 36)), n.ball("enamel", gt, 0, 2.634, 0, .056, .048, .056, $(e, 7, 16))
}

function B3(e, t, n) {
    const s = $(e, 8, 18);
    e.box("varnish", Lt, 0, 0, -.171, t * 2.37, n + .296, .081), e.box("metal", B, 0, 0, -.127, t * 2.01, n + .244, .01), e.box("enamel", F0, 0, 0, -.119, t * 1.81, n + .187, .011);
    for (const a of y) {
        const r = e.at(0, a * n / 2, 0, 0, a < 0 ? zo : 0);
        r.box("metal", Ee, 0, .018, -.076, .061, .041, .167), r.lathe("metal", W, 0, 0, 0, [
            [t, -.014],
            [t + .011, 0],
            [t + .005, .033],
            [t - .008, .036],
            [t - .024, .071],
            [t * .34, .091],
            [t * .16, .117],
            [.001, .121]
        ], s), e.compact || r.rod("enamel", Eo, [0, .028, 0], [0, .033, 0], t + .005, s)
    }
    e.rod("lamp", 16768949, [0, -n * .5, 0], [0, n * .5, 0], t, s, t, {
        glow: 4.85,
        fx: 153
    });
    for (let a = -2; a <= 2; a++) {
        const r = a * .611,
            o = hn(r) * (t + .003),
            i = wn(r) * (t + .003);
        e.rod("metal", W, [o, -n * .494, i], [o, n * .494, i], .0036, 5)
    }
    for (const a of y) e.rod("metal", B, [0, a * n * .377, 0], [0, a * (n * .377 + .016), 0], t + .004, s);
    e.block(0, -.055, t * 2.4, .325, -2.072, n / 2 + .123)
}

function k6(e) {
    const t = e.at(0, 1.4, Ks - Aa.x);
    t.box("varnish", Ro, 0, 0, -.108, 3.331, 2.8, .207), t.plane("window", 15460318, 0, 0, 0, 2.44, 2.56, {
        fx: 167,
        size: 0
    });
    const n = 2.642,
        s = 2.762,
        a = .369;
    Bn(t, "varnish", L0, n, s, a, [
        [0, -.019],
        [0, .037],
        [.014, .05],
        [.056, .045],
        [.078, .014],
        [.118, .002]
    ]), Bn(t, "metal", W, n, s, a, [
        [.021, .052],
        [.023, .055],
        [.033, .055],
        [.042, .048]
    ]), Bn(t, "metal", B, n, s, a, [
        [.071, .027],
        [.078, .03],
        [.116, .018],
        [.117, .004]
    ]), Sn(t.at(0, 0, .002), Ee, n - .249, s - .249, .296, .005);
    for (const r of y)
        for (const o of y) t.at(r * 1.221, o * 1.281, .003).patch("varnish", L0, 1, 1, (c, l) => [-r * .333 * c, -o * (.332 * (1 - c) + .001) * l, 0]);
    for (const r of y) B3(e.at(r * 1.46, 1.565, .499), .092, 1.257), Ec(e.at(r * 1.683, .081, .272), r, .067, 2.671), Uc(e.at(r * 1.477, .156, .214), 6, .287, 2.514), e.box("metal", Ee, r * 1.478, .091, .21, .349, .13, .068);
    e.box("granite", b0, 0, .042, .227, 2.12, .084, .158, .009, _o), e.block(0, .17, 3.51, .34, -.14, 2.856)
}

function N3(e) {
    e.box("varnish", Lt, 0, 1.479, .068, .413, 2.958, .136), Uc(e.at(0, .189, .143), 7, .339, 2.467);
    for (const [t, n, s, a, r] of [
            [.08, b0, "granite", .466, .16],
            [.175, B, "metal", .457, .03],
            [2.688, B, "metal", .45, .064],
            [2.807, L0, "varnish", .476, .168],
            [2.913, W, "metal", .503, .044]
        ]) e.box(s, n, 0, t, .113, a, r, .118);
    for (const t of y) e.box("metal", B, t * .195, 1.439, .141, .014, 2.482, .01)
}

function q6(e) {
    const t = e.at(Ks, 0, oo, -w);
    t.box("varnish", L0, 0, 1.611, -.068, ko, 3.222, .136), t.block(0, -.066, ko, .132, -.11, 3.223), k6(t);
    for (const n of y) N3(t.at(n * 4.145)), t6(t.at(n * 2.695), n);
    t.box("varnish", Lt, 0, 2.834, .151, ko - .647, .227, .298, 0, {
        fx: 122
    });
    for (const n of y) t.box("metal", B, 0, 2.836 + n * .092, .306, ko - .653, .013, .017);
    for (let n = -7; n <= 7; n++) Hs(t.at(.492 * n, 2.772, .306), .113, 4, n % 2 ? Ee : W)
}

function M6(e, t) {
    const n = e.at(t * .029, -.102, .008, 0, 0, -t * .261),
        s = (o, i, c, l, f, h) => {
            o.at(0, 0, h, 0, 0, l).patch("enamel", f, $(e, 6, 14), 1, (m, p) => {
                const u = Math.pow(Math.max(0, hn(m * zo)), .7);
                return [-m * i, (p - .5) * c * (.001 + u) + .084 * hn(zo * m), 0, m * i, p * c]
            })
        };
    for (const o of y) {
        const i = -t * .244,
            c = .367 + .054 * o,
            l = e.at(0, 0, .002);
        l.rod("metal", W, [i, .017, 0], [i - t * .077 * o, -c, 0], .009, 5), l.rod("metal", W, [i - t * .077 * o, -c, 0], [i - t * .092 * o, -.676, 0], .007, 5)
    }
    s(n, .741, .291, t > 0 ? 0 : zo, Wt, .004);
    for (let o = 0; o < 5; o++) {
        const i = t > 0 ? 0 : zo;
        s(n.at(-.058 * t, .018 + .026 * o), .754 - o * .063, .084, i + t * (.005 + .039 * o), [Xe, 13872244, 8368540, Wt, 14469537][o], .007 + .003 * o)
    }
    const a = t > 0 ? [
        [-.151, .002, 0],
        [.026, .146, 0],
        [-.044, .437, 0],
        [.067, .589, 0],
        [.189, .6, 0]
    ] : [
        [.106, -.023, 0],
        [-.018, .173, 0],
        [-.135, .292, 0],
        [-.26, .245, 0],
        [-.295, .141, 0]
    ];
    e.tube("enamel", Wt, a, .041, $(e, 13, 24), 6);
    const r = e.at(...a.at(-1)).at(0, 0, .016, 0, 0, t > 0 ? -.044 : -1.901);
    r.ball("enamel", Wt, 0, 0, 0, .095, .052, .029, $(e, 7, 13)), r.rod("metal", B, [.061, 0, 0], [.354, -.019, 0], .024, 7, .002), r.ball("enamel", Eo, .012, .012, .028, .009, .009, .004, 6)
}

function L6(e) {
    e.box("varnish", Lt, 0, 0, .051, 5.065, 1.933, .093), e.box("enamel", b0, 0, 0, .104, 4.891, 1.792, .016, 0, {
        rough: .467
    });
    const t = e.at(0, 0, .12);
    Bn(t, "varnish", X0, 5.058, 1.933, .147, [
        [0, -.053],
        [.012, .017],
        [.025, .025],
        [.08, .019],
        [.094, -.004]
    ]);
    for (const [n, s] of [
            [.022, .008],
            [.062, .015],
            [.131, .005]
        ]) Sn(t.at(0, 0, .027), W, 5.058 - 2 * n, 1.933 - 2 * n, .127, s);
    t.rod("metal", Ee, [0, .153, -.004], [0, .153, .002], .597, $(e, 36, 72)), t.rod("enamel", 14725990, [0, .153, .001], [0, .153, .005], .562, $(e, 36, 72));
    for (const n of y) {
        M6(t.at(-n * 1.198, -.021, .039), n);
        for (let s = 0; s < 9; s++) {
            const a = .125 + s * .119,
                r = t.at(n * 2.29, -.781, .014 + s * .001, 0, 0, n * a),
                o = 1.45 - .629 * a + .126 * hn(27 * a);
            r.patch("enamel", s % 2 === 0 ? gt : 5410421, 1, 7, (i, c) => {
                const l = .07 * (.043 + hn(c * zo));
                return [n * .314 * c * c + l * (i - .5), c * o, 0, i * .07, c * o]
            })
        }
    }
    for (let n = 0; n < 10; n++) {
        const s = 1.823 + .493 * wn(n * 2.41),
            a = -.782 + .037 * n;
        t.patch("metal", n % 3 ? B : Ee, 38, 1, (r, o) => {
            const i = (r - .5) * 2 * s;
            return [i, a + .041 * hn(3.718 * i + n * .45) + o * .006, .029, i, o * .006]
        })
    }
}

function T6(e) {
    const t = e.at(j1, 0, _c, zo);
    t.box("varnish", L0, 0, 1.622, -.074, Hn, 3.244, .148), t.block(0, .022, Hn, .34, -.11, 3.221), L6(t.at(0, 1.801, 0));
    for (const n of y) {
        const s = t.at(n * 2.766);
        B3(s.at(0, 1.942, .315), .097, .571), N3(s);
        const a = t.at(n * 3.413);
        a.box("varnish", X0, 0, 1.416, .078, .758, 2.774, .145), Sn(a.at(0, 1.411, .155), W, .676, 2.64, .107), Sn(a.at(0, 1.411, .156), Ee, .61, 2.574, .084, .018), Hs(a.at(0, 1.28, .161), .291, 8)
    }
    t.box("varnish", Lt, 0, .379, .083, Hn, .758, .117), t.box("metal", W, 0, .718, .147, Hn, .013, .009), t.box("granite", b0, 0, .06, .114, Hn, .12, .115, 0, _o), v6(t.at(0, 0, .154))
}

function S6(e, t, n) {
    const i = e.at(-t * .326, 0, 0, n ? -.96 * t : 0).at(t * .326, 0, 0);
    i.box("varnish", L0, 0, 0, -.021, .652, 2.207, .042, .003, {
        fx: 122,
        ox: t * .493
    }), Bn(i, "varnish", X0, .652 - .048, 2.207 - .048, .078, [
        [0, 0],
        [.022, .006],
        [.041, .003],
        [.053, 0]
    ]), Sn(i.at(0, 0, .006), B, .652 - .099, 2.207 - .099, .078 - .014, .008), Sn(i.at(0, 0, .002), W, .652 - .207, 2.207 - .264, .131, .004), i.at(0, .524, .004, 0, 0, zo / 4).plane("metal", W, 0, 0, 0, .096, .096), A3(i.at(t * .249, -.114, .004)), n && i.block(0, -.014, .652, .069, -1.49, 1.1)
}

function P6(e) {
    const t = e.at(Lr, 0, -5.08, w);
    t.box("varnish", Lt, 0, 1.338, .047, 4.914, 2.67, .086), t.box("varnish", L0, 0, 2.71, .344, 5.02, .445, .685, 0, {
        fx: 122
    }), Uc(t.at(0, 2.55, .692), 86, 4.93, .323);
    for (const n of y) t.box("metal", B, 0, 2.71 + n * .156, .715, 4.99, .018, .021);
    for (const [n, s, a, r, o] of [
            [.065, .13, b0, "granite", .598],
            [.137, .018, W, "metal", .652],
            [.202, .108, Lt, "varnish", .681],
            [2.484, .068, Lt, "varnish", .692],
            [2.516, .013, W, "metal", .718]
        ]) t.box(r, a, 0, n, o / 2, 4.938, s, o);
    for (const n of [-2.385, -.787, .787, 2.385]) t.box("varnish", L0, n, 1.366, .337, .237, 2.221, .674), Ec(t.at(n, .253, .682), 1, .087, 2.225);
    for (const n of y) {
        const s = t.at(n * 1.586, 1.365, .677);
        if (n < 0) s.box("rubber", Ro, 0, 0, -.095, 1.36, 2.22, .08);
        else {
            for (const a of [-.734, -.279, .177, .622]) s.box("varnish", X0, 0, a, -.325, 1.362, .033, .532);
            for (let a = 0; a < 4; a++) {
                const r = s.at(-.303, -.715 + a * .456, -.299, .109 * wn(4.89 * a));
                for (let o = 0; o <= a % 3; o++) {
                    const i = r.at(.003 * o, .052 + o * .104, .013 * o);
                    i.box("terry", o % 2 ? Xe : gt, 0, 0, 0, .456, .103, .391, .022), i.box("linen", o % 2 ? gt : Xe, -.156, 0, .196, .027, .069, .002)
                }
            }
        }
        for (const a of y) S6(s.at(-a * .329), a, n === 1 && a === 1)
    }
    t.block(0, .355, 4.953, .71, -.147, 2.815), m6(t, e.at(15.418, 0, Tr))
}

function Mu(e) {
    const t = e.zone("cabine");
    w6(t), z6(t), q6(t), T6(t), P6(t), s6(t.at(Lr, 0, .316, w)), a6(t.at(19.727, 0, Tr)), x6(t.at(Zs, 0, oo))
}
const {
    sin: Wn,
    cos: Uo,
    PI: ha
} = Math, Wc = 15327170, j6 = 16051148, E3 = 1389897, R1 = 2367257, pt = 10643767, Qe = 15316329, Xs = 12763050, _t = 6505517, R6 = 3301469, _3 = 462103, d0 = {
    rough: .167,
    metal: .814
}, r0 = {
    rough: .263,
    metal: .702,
    fx: 169
}, qo = -.419, rr = .43, U3 = 18.38, Ms = 1.125, W3 = .56, Ls = Ms - 1.31, ns = [-.364, 1.112, -.271];

function G3(e, t, n) {
    return [U3 + Uo(qo) * e + Wn(qo) * n, 3.45 + t, W3 - Wn(qo) * e + Uo(qo) * n]
}
const A6 = [
    [...G3(ns[0], ns[1] + Ls, ns[2]), .082],
    [.127, .048, .017, 2.48]
];

function ye(e, t, n, s, a, r, o = n, i = d0) {
    e.rod("metal", t, [0, s, 0], [0, a, 0], n, r, o, i)
}

function Qs(e, t, n = 0) {
    ye(e, Qe, t, n - .002, n + .003, e.compact ? 6 : 9, .89 * t), e.compact || e.box("rubber", R1, 0, n + .0031, 0, 1.57 * t, 5e-4, .25 * t)
}

function Y3(e, t, n, s) {
    for (let a = 0; a < s; a++) {
        const r = a % 6 ? a % 3 ? .008 : .011 : .017,
            o = e.at(0, 0, 0, a * q / s);
        o.box("enamel", R1, 0, n, t - r / 2, .0016, 4e-4, r), a % 6 === 0 && o.box("enamel", R1, 0, n, t - .022, .004, 5e-4, .004)
    }
}

function $6(e) {
    const t = e.compact ? 16 : 32;
    e.lathe("metal", pt, 0, 0, 0, [
        [.414, 0],
        [.414, .021],
        [.396, .032],
        [.351, .032],
        [.344, .039],
        [.334, .049],
        [.326, .066],
        [.229, .113],
        [.214, .134],
        [.214, .142],
        [.187, .159]
    ], t, r0), ye(e, Qe, .333, .046, .055, t, .329), ye(e, _t, .218, .128, .151, t, .212);
    for (let s = 0; s < 12; s++) {
        const a = e.at(0, 0, 0, q * s / 12);
        ye(a.at(0, 0, .371), _t, .018, .031, .041, 6), Qs(a.at(0, 0, .371, s * 1.322), .013, .04)
    }
    const n = s => s > .5 ? s + Ls : s;
    e.lathe("enamel", E3, 0, 0, 0, [
        [.203, .151],
        [.207, .182],
        [.198, .189],
        [.16, .206],
        [.156, .221],
        [.114, .711],
        [.127, .741],
        [.14, .762],
        [.164, .772],
        [.175, .805]
    ].map(([s, a]) => [s, n(a)]), t, {
        rough: .211
    });
    for (const [s, a, r, o] of [
            [.152, .166, .211, Qe],
            [.18, .194, .202, pt],
            [.212, .228, .163, Qe],
            [.716, .731, .131, Qe],
            [.759, .777, .169, pt],
            [.786, .818, .177, Qe]
        ]) ye(e, o, r, n(s), n(a), t);
    for (let s = 0; s < 12; s++) {
        const a = e.at(0, 0, 0, s * q / 12);
        a.rod("metal", pt, [0, .226, .157], [0, n(.72), .115], .008, e.compact ? 4 : 7, .004, r0), s % 3 === 0 && a.patch("metal", Qe, 2, 2, (r, o) => {
            const i = (2 * r - 1) * [.034, .026, .001][o * 2];
            return [i, .238 + (.398 + Ls) * o, .158 - .034 * o - .015 * i * i + .008 * Wn(ha * r), i, .39 * o]
        }, d0)
    }
}

function C6(e) {
    const t = e.compact ? 16 : 32;
    e.lathe("metal", _t, 0, 0, 0, [
        [.161, .805],
        [.187, .824],
        [.213, .832],
        [.263, .833],
        [.268, .845],
        [.266, .883],
        [.241, .892],
        [.197, .905]
    ], t, r0), ye(e, Qe, .269, .838, .846, t), ye(e, Xs, .263, .881, .89, t), ye(e, pt, .224, .892, .921, t, .217), Y3(e, .259, .8903, e.compact ? 60 : 120), ye(e, R6, .196, .922, .944, t, .187, r0), ye(e, Qe, .188, .943, .956, t, .166), e.box("metal", pt, 0, .904, .226, .023, .009, .067), e.box("enamel", Wc, 0, .909, .236, .003, .002, .041)
}

function F6(e) {
    const t = e.compact ? 10 : 20,
        n = Math.atan2(.364, .271),
        s = e.at(...ns, n, -.913);
    s.ball("lamp", 16756086, 0, -.012, 0, .061, .063, .061, t, {
        glow: 7.65
    }), s.lathe("metal", pt, 0, 0, 0, [
        [.064, -.008],
        [.071, -.003],
        [.071, .012],
        [.063, .017],
        [.057, .039],
        [.039, .056],
        [.031, .064],
        [.031, .089],
        [.021, .095]
    ], t, r0), ye(s, Qe, .072, .001, .007, t), ye(s, _t, .024, .089, .122, t, .018), ye(s, Qe, .018, .117, .127, t, .017);
    const a = e.at(0, 0, 0, n);
    a.tube("metal", pt, [
        [0, .685, -.102],
        [0, .698, -.25],
        [0, .741, -.401],
        [0, .882, -.546],
        [0, 1.091, -.607],
        [0, 1.185, -.572],
        [0, 1.183, -.536]
    ], .012, e.compact ? 12 : 27, e.compact ? 6 : 10, !1, r0);
    for (const [r, o, i] of [
            [.693, -.21, .024],
            [.812, -.49, .022],
            [1.183, -.55, .021]
        ]) {
        a.rod("metal", _t, [-.021, r, o], [.021, r, o], i, t, i, r0);
        for (const c of y) a.rod("metal", Qe, [c * .02, r, o], [c * .028, r, o], i * .57, t, i * .48, d0)
    }
}

function lc(e, t) {
    const n = e.compact ? 10 : 16;
    if (e.lathe("metal", pt, 0, 0, 0, [
            [t * .5, 0],
            [t, .008],
            [t, .048],
            [t * .86, .053],
            [t * .49, .053]
        ], n, d0), ye(e, _t, .42 * t, .051, .06, n), !e.compact)
        for (let s = 0; s < 20; s++) {
            const a = s * q / 20;
            e.rod("metal", Qe, [t * Wn(a), .009, t * Uo(a)], [t * Wn(a), .047, t * Uo(a)], .0022, 4, .002, d0)
        }
    Qs(e, .007, .059)
}

function D6(e) {
    const t = e.compact ? 12 : 24;
    ye(e, _t, .167, .952, .969, t);
    for (const s of y) {
        const a = e.at(0, 0, 0, s < 0 ? ha : 0),
            r = e.compact ? 8 : 16;
        a.patch("metal", pt, 8, r, (i, c) => {
            const l = (1 - c) ** 3,
                f = .18 - .092 * l,
                h = .056 + .063 * l + .028 * c ** 7,
                [d, m] = [
                    [-.031, -h + .007],
                    [-.031, h - .007],
                    [-.021, h],
                    [.028, h],
                    [.039, h - .009],
                    [.039, -h + .009],
                    [.028, -h],
                    [-.021, -h],
                    [-.031, -h + .007]
                ][i * 8];
            return [f + d, .962 + .348 * c, m, d + m, .348 * c]
        }, r0), a.patch("enamel", E3, 1, r, (i, c) => {
            const l = (1 - c) ** 3;
            return [.2205 - .092 * l, .989 + .237 * c, (i - .5) * (.059 + .062 * l), i * .09, c * .237]
        });
        const o = a.at(0, 1.31, 0, 0, 0, -w);
        ye(o, _t, .049, .067, .218, t), ye(o, pt, .091, .148, .206, t), ye(o, Qe, .094, .188, .197, t), ye(o, Xs, .089, .202, .216, t, .087), Y3(o, .084, .2162, e.compact ? 36 : 72), ye(o, pt, .059, .214, .225, t), ye(o, _t, .034, .222, .243, t), lc(o.at(0, .239), .037);
        for (let i = 0; i < 4; i++) {
            const c = o.at(0, 0, 0, ha * .25 + i * w);
            Qs(c.at(0, 0, .048), .006, .225)
        }
    }
    const n = e.at(-.236, .887, .116, 0, .945);
    n.rod("metal", _t, [0, -.077, 0], [0, .208, 0], .009, 9, .009, d0), ye(n, pt, .027, -.035, .029, 12), ye(n, Qe, .018, .032, .067, 10), lc(n.at(0, .194), .037)
}

function Ts(e, t, n, s, a = 0) {
    const r = e.at(0, n, 0);
    r.rod("enamel", 529190, [0, -.17 * t, 0], [0, -.063 * t, 0], t, s, .992 * t, {
        rough: .112,
        metal: .39
    }), r.lathe("enamel", 1919054, 0, 0, 0, [
        [t * .986, -t * .076],
        [t * .822, -t * .052],
        [t * .415, -t * .025],
        [t * .013, -t * .019]
    ], s, {
        rough: .083,
        metal: .52
    });
    const o = {
        alpha: .55,
        rough: .049,
        fx: a
    };
    r.patch("glass", 5483443, s, e.compact ? 2 : 5, (i, c) => {
        const l = i * q,
            f = t * (1 - .98 * c);
        return [Wn(l) * f, .068 * t * (1 - f * f / (t * t)), Uo(l) * f, i * q * t, c * t]
    }, o), r.at(0, .068 * t * .9996, 0, 0, -w).mesh("glass", 5483443, new P2(.02 * t, s, -w), 0, 0, 0, 1, 1, 1, o), r.lathe("rubber", _3, 0, 0, 0, [
        [t * 1.07, -.092 * t],
        [t * 1.08, .101 * t],
        [t * .925, .101 * t],
        [t * .929, 0]
    ], s)
}

function I6(e) {
    const t = e.compact ? 8 : 16;
    for (const n of [-.234, .116]) {
        const s = e.at(0, n);
        if (s.box("metal", pt, 0, 0, .087, .066, .03, .084, 0, r0), ye(s, Qe, .056, -.014, .014, t), !e.compact)
            for (let a = 0; a < 3; a++) {
                const r = s.at(0, 0, 0, ha + a * q / 3).at(0, 0, 0, 0, w);
                ye(r, _t, .0045, .047, .065, 7), ye(r, Qe, .008, .063, .071, 9)
            }
    }
    e.rod("enamel", Wc, [0, -.313, 0], [0, .177, 0], .029, t, .037, {
        rough: .197
    }), ye(e, pt, .024, -.394, -.308, t, .033), ye(e, _t, .018, -.426, -.373, t), e.rod("rubber", R1, [0, -.436, 0], [0, -.411, 0], .022, t, .018), Ts(e.at(0, 0, 0, 0, ha), .017, .438, t), ye(e, Qe, .044, .166, .199, t, .045), e.lathe("metal", _t, 0, 0, 0, [
        [.045, .197],
        [.045, .254],
        [.039, .254],
        [.039, .197]
    ], t, r0), Ts(e, .035, .201, t)
}

function O6(e) {
    const t = e.compact ? 18 : 32;
    e.lathe("metal", pt, 0, 0, 0, [
        [.122, .728],
        [.131, .744],
        [.139, .766],
        [.151, .813],
        [.158, .833],
        [.153, .852],
        [.153, 1.045],
        [.16, 1.06],
        [.16, 1.079],
        [.154, 1.088],
        [.142, 1.088],
        [.142, .831]
    ], t, d0);
    for (const n of [.788, .834, .884, 1.061]) {
        const s = n < .8 ? .152 : .161;
        e.lathe("metal", Qe, 0, 0, 0, [
            [s - .011, n],
            [s, n + .005],
            [s, n + .014],
            [s - .011, n + .02]
        ], t, d0)
    }
    if (e.lathe("rubber", _3, 0, 0, 0, [
            [.139, 1.083],
            [.139, .923],
            [.13, .917],
            [.13, .889],
            [.126, .884],
            [.126, .835]
        ], t), e.lathe("metal", Xs, 0, 0, 0, [
            [.13, .887],
            [.122, .893],
            [.116, .873],
            [.116, .846]
        ], t, r0), Ts(e, .117, .861, t), !e.compact)
        for (let n = 0; n < 12; n++) {
            const s = e.at(0, 0, 0, q * n / 12);
            Qs(s.at(0, 0, .149, n * .174), .0046, 1.088)
        }
}

function V6(e) {
    const t = e.compact ? 24 : 48;
    e.lathe("rubber", 3944747, 0, 0, 0, [
        [.035, .772],
        [.04, .78],
        [.05, .796],
        [.056, .804],
        [.056, .808],
        [.049, .814],
        [.049, .821],
        [.054, .826],
        [.055, .83],
        [.054, .834],
        [.05, .837],
        [.047, .837],
        [.045, .835],
        [.044, .831],
        [.044, .821]
    ], t, {
        rough: .376
    }), e.lathe("metal", _t, 0, 0, 0, [
        [.0445, .81],
        [.0455, .833],
        [.044, .834],
        [.039, .834],
        [.0385, .833],
        [.0385, .821]
    ], t, r0);
    for (const n of [.039, .044]) e.lathe("metal", Qe, 0, 0, 0, [
        [n - 5e-4, .8337],
        [n - 4e-4, .8344],
        [n + 3e-4, .8344],
        [n + 6e-4, .8337]
    ], t, d0);
    if (!e.compact)
        for (let n = 0; n < 3; n++) {
            const s = e.at(0, 0, 0, q * n / 3 + .314).at(0, .834, .0415, .762 * n);
            ye(s, pt, .0014, -3e-4, 6e-4, 10, .0012), s.box("rubber", R1, 0, 6e-4, 0, .0023, 2e-4, 4e-4)
        }
    Ts(e, .036, .829, t, 171)
}

function B6(e) {
    const t = e.compact ? 16 : 32;
    e.rod("enamel", j6, [0, -.376, 0], [0, .74, 0], .099, t, .124, {
        rough: .149
    }), e.rod("metal", pt, [0, -.508, 0], [0, -.37, 0], .082, t, .106, r0);
    for (const n of [-.404, -.371, -.313, .083, .124, .67, .709]) {
        const s = .112 + .022 * n;
        ye(e, n === .083 ? _t : Qe, s, n - .009, n + .009, t, s + .002)
    }
    for (const n of [-.234, .116]) {
        const s = .116 + .022 * n;
        ye(e, pt, s, n - .028, n + .028, t, s, r0);
        for (const a of y) ye(e, Qe, s + .005, n + .025 * a - .004, n + .025 * a + .004, t), e.box("metal", _t, a * .119, n, 0, .041, .069, .071, 0, r0)
    }
    for (const n of y) e.box("metal", pt, n * .121, -.057, 0, .031, .422, .066, 0, r0);
    I6(e.at(0, 0, -.211)), O6(e), ye(e, _t, .077, -.535, -.501, t), ye(e, Xs, .052, -.687, -.527, t), ye(e, pt, .058, -.693, -.638, t), ye(e, _t, .037, -.773, -.691, t), ye(e, Qe, .042, -.761, -.748, t), V6(e.at(0, 0, 0, 0, ha)), e.box("metal", pt, 0, -.566, .064, .087, .087, .064, 0, r0);
    for (const n of y) {
        const s = e.at(0, -.566, .073, 0, 0, -w * n);
        ye(s, _t, .012, 0, .118, 9), lc(s.at(0, .094), .043)
    }
    if (!e.compact)
        for (let n = 0; n < 17; n++) {
            const s = -.621 + n * .004;
            e.box("metal", _t, 0, s, -.052, n % 5 ? .011 : .021, .0015, .0015)
        }
}
const H3 = -.183,
    Ss = .858,
    N6 = G3(H3, Ms - Ss * Wn(rr), Ss * Uo(rr));

function E6(e) {
    const t = e.compact ? 12 : 26;
    e.rod("metal", pt, [.038, 0, 0], [0, 0, 0], .011, t, .014, d0);
    const n = e.motion(76);
    n.torus("metal", Qe, 0, -.011, 0, .013, .0029, t, 5, d0);
    const s = n.at(0, -.028, 0);
    for (const o of y) s.tube("velvet", 9518897, [
        [0, .009, 0],
        [.002, -.011, .004 * o],
        [.001, -.049, .006 * o],
        [.002, -.127, .004 * o],
        [0, -.144, 0]
    ], .0027, 7, 5);
    for (const o of [-.009, -.126]) s.rod("metal", Qe, [0, o, 0], [0, o - .009, 0], .0085, 8, .0085, d0);
    const a = n.at(0, -.34, 0, 0, 0, w);
    a.torus("metal", Qe, .169, 0, 0, .011, .0029, t, 5, d0), a.rod("metal", pt, [0, .011, 0], [0, .02, 0], .163, t, .16, r0), a.rod("velvet", 8668981, [0, .02, 0], [0, .024, 0], .153, t, .149, {
        rough: .312,
        fx: 165
    }), a.lathe("metal", pt, 0, 0, 0, [
        [.154, .023],
        [.166, .019],
        [.166, -.011],
        [.16, -.011],
        [.16, .016]
    ], t, d0), a.rod("velvet", R1, [0, .003, 0], [0, .014, 0], .163, t);
    const r = n.at(-.0243, -.34, 0, -w);
    for (const o of [.066, .141]) r.torus("metal", Qe, 0, 0, 0, o, .0019, t, 4, d0);
    for (let o = 0; o < 8; o++) r.at(0, 0, 4e-4, 0, 0, o * ha / 4).patch("metal", o % 2 ? pt : Qe, 2, 1, (c, l) => [(c - .5) * (.027 - .026 * l), .007 + l * (o % 2 ? .041 : .078), .002 * Wn(c * ha), c * .031, l * .073], d0);
    _6(r, t)
}

function _6(e, t) {
    if (e.rod("metal", Qe, [0, 0, -.001], [0, 0, .005], .012, t, .009, d0), !e.compact)
        for (let n = 0; n < 36; n++) e.at(0, 0, 0, 0, 0, n * q / 36).plane("linen", Wc, 0, .133, 5e-4, .009, .0014)
}
const U6 = `
void orbitCap(inout vec3 p,inout vec3 n,float t,float rise,float age){
  if(rise<=.0001&&(age<0.||age>4.))return;
  const vec3 pin=vec3(${N6.map(e=>e.toFixed(7)).join(",")});
  const mat2 local=mat2(${[Uo(qo),Wn(qo),-Wn(qo),Uo(qo)].map(e=>e.toFixed(7)).join(",")});
  float lift=smoothstep(.037,.914,rise),elapsed=max(0.,age);
  float angle=lift*(1.365+.102*sin(.518*t)+.041*cos(.241*t))
    +.217*exp(-1.736*elapsed)*sin(5.365*elapsed);
  float twist=lift*(.27*sin(.61*t)+.157*cos(.464*t));
  mat2 swing=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
  mat2 turn=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*local;
  p-=pin;
  p.xz=turn*p.xz;
  n.xz=turn*n.xz;
  p.xy=swing*p.xy;
  n.xy=swing*n.xy;
  p.xz=transpose(local)*p.xz;
  n.xz=transpose(local)*n.xz;
  p+=pin;
}
`;

function W6(e) {
    const t = e.at(U3, 0, W3, qo);
    $6(t);
    const n = t.at(0, Ls);
    C6(n), D6(n), F6(n), B6(t.at(0, Ms, 0, 0, rr).at(0, 0, 0, 0, w)), E6(t.at(H3, Ms - Ss * Wn(rr), Ss * Uo(rr))), t.block(0, 0, .686, .686, -.02, 1.186), t.block(-.334, -.245, .349, .237, -.02, 1.125), t.block(0, .157, .354, 1.79, -.02, 1.625)
}
const {
    PI: a1,
    cos: Co,
    sin: j0,
    abs: G6
} = Math, Gc = 15984583, fc = 16770221, Ma = 14602171, Ae = 11695674, fe = 15845234, E0 = 12895421, Js = 2242638, Wl = 2056535, Tn = 5715753, qn = 8472877, an = 10242351, Y6 = 12152898, da = 1908260, t0 = 5586219, un = 1590108, T0 = {
    fx: 165,
    rough: .334,
    size: .38
}, me = {
    rough: .183,
    metal: .827
}, R0 = {
    rough: .289,
    metal: .715
};

function Jn(e, t, n = 0) {
    e.rod("metal", fe, [0, 0, n - .001], [0, 0, n + .005], t, e.compact ? 6 : 10, t * .83, me), e.compact || e.box("enamel", Tn, 0, 0, n + .005, t * 1.12, .0029, 7e-4)
}

function Gl(e, t) {
    const n = new Di([
            [.994, .256],
            [.912, .284],
            [.553, .413],
            [.371, .443],
            [.181, .393],
            [-.149, .332],
            [-.311, .346],
            [-.423, .497],
            [-.628, .812],
            [-.941, 1.175],
            [-1.06, 1.246]
        ].map(([h, d]) => new ae(0, d, h))),
        s = e.compact ? 22 : 44,
        a = e.compact ? 3 : 7,
        r = Array.from({
            length: s + 1
        }, (h, d) => {
            const m = d / s,
                p = n.getPointAt(m),
                u = n.getTangentAt(m);
            return [p.y, p.z, -u.z, u.y]
        });

    function o(h, d, m) {
        const [p, u, v, b] = r[Math.round(d * s)];
        return [h, p + v * m, u + b * m]
    }

    function i(h, d, m, p) {
        const u = m.length - 1;
        e.patch(h, d, u, s, (v, b) => {
            const [g, x] = m[Math.round(v * u)];
            return [...o(g, b, x), g + x, b * 2.3]
        }, p)
    }
    i("velvet", t, [
        [.364, .099],
        [.379, .085],
        [.379, .015],
        [.356, 0],
        [-.356, 0],
        [-.379, .015],
        [-.379, .085],
        [-.364, .099]
    ], T0);
    for (let h = 0; h < 7; h++) {
        const d = m => .728 * ((h + m) / 7 - .5);
        e.patch("velvet", t, a, s, (m, p) => {
            const u = d(m),
                v = Math.min(p, 1 - p),
                b = .099 + .021 * Math.pow(Math.max(0, j0(a1 * m)), .48) + .012 * j0(a1 * p) * Co(u * a1) - .019 * Math.exp(-91 * v) + .002 * j0(68 * p + h) * Math.exp(-8 * v);
            return [...o(u, p, b), u, 2.3 * p]
        }, {
            ...T0,
            fx: 172
        })
    }
    for (const h of y) {
        const [d, m, p, u] = r[h > 0 ? 0 : s], v = e.at(0, d, m, 0, Math.atan2(u, p));
        v.box("velvet", t, 0, .047, 0, .756, .096, .051, e.compact ? 0 : .022, T0), v.rod("linen", Ma, [-.368, .081, .02 * h], [.368, .081, .02 * h], .0036, 6);
        const b = (z, T, P, M) => i(z, T, P.map(([j, A]) => [j * h, A]), M);
        b("varnish", qn, [
            [.356, .014],
            [.382, .017],
            [.397, .006],
            [.397, -.062],
            [.389, -.073],
            [.357, -.073],
            [.349, -.065],
            [.349, .004],
            [.356, .014]
        ], {
            fx: 122
        }), b("metal", Ae, [
            [.3975, -.031],
            [.3975, -.018]
        ], me), b("metal", fe, [
            [.354, -.074],
            [.362, -.075]
        ], me);
        const g = r.map((z, T) => o(h * .364, T / s, .099));
        e.tube("linen", Ma, g, .0042, s, e.compact ? 4 : 7);
        const x = e.at(h * .412, 0, 0, h * w),
            S = [
                [-.543, .398],
                [-.597, .28],
                [-.647, .176],
                [-.646, .098],
                [-.584, .061],
                [-.32, .055],
                [.305, .055],
                [.604, .061],
                [.676, .123],
                [.576, .294],
                [.43, .467],
                [.373, .641],
                [.317, .69],
                [.136, .705],
                [-.385, .705],
                [-.544, .684],
                [-.59, .603],
                [-.551, .44]
            ].map(([z, T]) => [-z * h, T, 0]);
        x.tube("metal", Ae, S, .024, e.compact ? 32 : 72, e.compact ? 6 : 11, !0, me);
        for (const z of [-.54, .532]) x.box("rubber", da, z, .02, 0, .136, .04, .057, e.compact ? 0 : .009), x.box("metal", t0, z, .053, 0, .103, .053, .062, e.compact ? 0 : .012, R0);
        if (x.box("varnish", qn, h * .123, .716, .002, .751, .059, .098, .022, {
                fx: 122
            }), x.box("velvet", t, h * .123, .756, .002, .674, .055, .087, .022, T0), !e.compact)
            for (let z = 0; z < 26; z++) x.box("linen", Ma, h * (.414 - .023 * z), .759, .0454, .014, .0012, .0014);
        const L = x.at(.446 * h, .299, 0, 0, 0, -h * .123);
        L.box("metal", t0, 0, 0, -.019, .319, .035, .018, 0, R0), L.box("metal", fe, 0, 0, -.009, .303, .013, .003, 0, me);
        for (const [z, T] of [
                [-.6, .28],
                [-.292, .318],
                [.475, .406],
                [-.555, .675]
            ]) {
            const P = x.at(-h * z, T);
            P.rod("metal", Ae, [0, 0, -.036], [0, 0, .024], .038, e.compact ? 7 : 14, .036, R0), P.rod("metal", E0, [0, 0, .022], [0, 0, .033], .028, e.compact ? 7 : 12, .024, me), Jn(P.at(0, 0, 0, 0, 0, h * z * 3), .011, .031)
        }
        if (!e.compact) {
            const z = x.at(.292 * h, .318, 0, 0, 0, -.286 * h);
            z.box("metal", t0, 0, .146, -.027, .033, .304, .016, .004, R0);
            for (let T = 0; T < 6; T++) z.rod("enamel", da, [0, .057 * T, -.021], [0, .057 * T, -.018], .006, 7)
        }
    }
    const c = e.at(0, 1.216, -.686, 0, 0, -w),
        l = e.compact ? 10 : 20,
        f = new Di([
            [1.337, -.65],
            [1.341, -.687],
            [1.344, -.821],
            [1.347, -.994],
            [1.343, -1.035],
            [1.312, -1.061],
            [1.258, -1.092],
            [1.231, -1.065],
            [1.208, -1.008],
            [1.162, -.931]
        ].map(([h, d]) => new ae(0, h, d)));
    c.rod("velvet", t, [0, -.327, 0], [0, .327, 0], .123, l, .123, T0);
    for (const h of y) {
        const d = c.at(0, h * .327, 0, 0, h > 0 ? 0 : a1);
        d.lathe("velvet", t, 0, 0, 0, [
            [.123, -.009],
            [.122, .003],
            [.112, .018],
            [.087, .023],
            [.026, .022],
            [.006, .004]
        ], l, T0), d.rod("linen", Ma, [0, -.019, 0], [0, -.011, 0], .124, l), d.rod("velvet", Tn, [0, .004, 0], [0, .023, 0], .017, 8, .012, T0), d.rod("velvet", Tn, [0, -.263, 0], [0, -.229, 0], .124, l, .125, T0);
        const m = e.at(h * .081);
        m.patch("velvet", Tn, 4, l, (p, u) => {
            const v = f.getPoint(u),
                b = f.getTangent(u),
                g = p === 0 || p >= .75 ? -.017 : .017,
                x = p > .25 && p < 1 ? -.003 : .003;
            return [g, v.y - b.z * x, v.z + b.y * x, g, u * .51]
        }, T0), Jn(m.at(0, 1.164, -.933, 0, 2.298), .008, 0)
    }
    e.block(0, .33, .865, 1.379, -.05, .785), e.block(0, -.687, .8, .774, -.05, 1.369)
}

function H6(e) {
    const t = new Di([
            [.296, .583],
            [.351, .579],
            [.473, .57],
            [.656, .523],
            [.858, .45],
            [.988, .402],
            [1.059, .363],
            [1.076, .241],
            [1.073, .098]
        ].map(([r, o]) => new ae(0, o, r))),
        n = e.compact ? 14 : 34,
        s = (r, o, i = 0) => {
            const c = t.getPoint(o),
                l = t.getTangent(o),
                f = q * (r + .059 * o),
                h = .009 * Co(f * 4.8 + .56 * o) + .005 * j0(8 * f - o),
                d = Math.min(1, Math.max(0, (o - .715) * 4.3)),
                m = Math.max(-.038 * d, .022 * (1 - d) + .024 * Co(f * 1.8 + .37 * o) + h + .018 * (.5 - r)) + i;
            return [-.043 + (r - .5) * (.578 + .02 * j0(13 * o)) + .066 * o, c.y + l.z * m + .037 * o ** 4 * j0(f), c.z - l.y * m + .021 * j0(f + .38) * o ** 2, r * .69, o]
        };
    e.patch("terry", 15783586, n, e.compact ? 14 : 28, (r, o) => s(r, o));
    for (const [r, o, i] of [
            [.676, .705, an],
            [.72, .864, Js],
            [.877, .899, an],
            [.954, .988, Tn]
        ]) e.patch("linen", i, n, o - r > .07 ? 6 : 2, (c, l) => s(c, r + (o - r) * l, .0037));
    const a = e.compact ? 16 : 48;
    for (let r = 0; r < a; r++) {
        const o = s((r + .5) / a, 1).slice(0, 3),
            i = [o[0] + .007 * j0(r), o[1] - .043 - .01 * Co(r * 2.615), o[2] - .003];
        e.rod("linen", Gc, o, i, e.compact ? .0045 : .003, 4, .0013)
    }
}

function K6(e) {
    const t = e.compact ? 15 : 32;
    e.block(0, 0, .645, .644, -.02, .82), e.lathe("metal", Ae, 0, 0, 0, [
        [.269, 0],
        [.267, .039],
        [.253, .048],
        [.193, .061],
        [.107, .084],
        [.062, .154],
        [.046, .44],
        [.064, .49],
        [.143, .532],
        [.161, .54]
    ], t, R0);
    for (const [s, a, r, o] of [
            [.029, .039, .27, fe],
            [.163, .171, .065, E0],
            [.43, .448, .059, fe],
            [.537, .594, .338, t0],
            [.579, .6, .371, Ae],
            [.598, .609, .376, fe],
            [.639, .647, .372, fe]
        ]) e.rod("metal", o, [0, s, 0], [0, a, 0], r, t, r, me);
    e.rod("varnish", qn, [0, .603, 0], [0, .64, 0], .372, t), e.rod("granite", Gc, [0, .64, 0], [0, .648, 0], .352, t, .35, {
        rough: .192
    });
    const n = e.at(0, .648);
    n.lathe("metal", Ae, 0, 0, 0, [
        [.118, 0],
        [.118, .021],
        [.104, .03],
        [.077, .033],
        [.058, .051],
        [.047, .059],
        [.038, .079],
        [.019, .114],
        [.015, .293],
        [.041, .304],
        [.047, .322]
    ], t, me), n.lathe("enamel", Js, 0, 0, 0, [
        [.035, .083],
        [.032, .106],
        [.028, .245],
        [.035, .265]
    ], t), n.lathe("lamp", 16767901, 0, 0, 0, [
        [.004, .284],
        [.143, .303],
        [.18, .322],
        [.188, .354],
        [.179, .394],
        [.146, .451],
        [.097, .48],
        [.045, .499],
        [.004, .505]
    ], t, {
        glow: 5.92
    });
    for (const [s, a, r] of [
            [.324, .187, fe],
            [.337, .191, Ae],
            [.494, .059, fe]
        ]) n.rod("metal", r, [0, s, 0], [0, s + .008, 0], a, t, a, me);
    n.ball("metal", fe, 0, .512, 0, .023, .023, .023, e.compact ? 7 : 13, me), n.rod("metal", Ae, [-.106, .307, 0], [-.106, .141, 0], .0018, 5), n.ball("metal", t0, -.106, .127, 0, .008, .016, .008, 7), n.tube("linen", Tn, [
        [-.073, .009, -.045],
        [-.171, .005, -.091],
        [-.198, .006, -.215],
        [-.144, .004, -.331],
        [-.141, -.065, -.366],
        [-.068, -.19, -.287],
        [-.034, -.272, -.039],
        [-.023, -.515, -.103],
        [.036, -.644, -.279]
    ], .0046, e.compact ? 14 : 26, 5), Z6(n.at(.039, 0, .232, -.325))
}

function Z6(e) {
    const t = e.compact ? 10 : 20,
        n = e.at(0, .008, 0);
    n.box("velvet", da, 0, .039, 0, .147, .065, .039, .009, T0);
    for (const r of [.007, .068]) n.box("metal", E0, 0, r, 0, .148, .013, .041, .005, me);
    for (const r of [-.053, .058]) {
        const o = n.at(r);
        o.rod("metal", E0, [0, .072, 0], [0, .083, 0], .014, t, .014, me), o.rod("metal", t0, [0, .081, 0], [0, .084, 0], .008, t, .009, R0);
        for (const i of y) e.compact || o.box("metal", E0, i * .014, .079, 0, .002, .007, .004)
    }
    n.rod("metal", E0, [.03, .072, 0], [.03, .078, 0], .007, t), n.box("enamel", an, .039, .046, .02, .006, .006, .002);
    const s = n.at(-.005, .034, 0, 0, w);
    for (const [r, o, i, c, l] of [
            [.03, .019, .005, E0, "metal"],
            [.024, .024, .019, da, "rubber"],
            [.025, .028, .006, E0, "metal"],
            [.021, .043, .012, t0, "metal"],
            [.022, .045, .002, fe, "metal"],
            [.019, .055, .003, Ae, "metal"],
            [.016, .058, .0017, un, "enamel"]
        ]) s.rod(l, c, [0, o, 0], [0, o + i, 0], r, t, r, me);
    s.ball("glass", 3499171, 0, .059, 0, .015, .004, .015, t, {
        alpha: .57
    }), n.box("metal", E0, -.018, .077, 0, .056, .017, .034, .003, R0), n.box("enamel", Js, -.04, .078, .017, .009, .009, .002), n.box("enamel", un, -.023, .078, .017, .016, .008, .002);
    const a = [
        [-.071, .049, 0],
        [-.092, .025, -.002],
        [-.127, .004, -.003],
        [-.159, .004, -.033],
        [-.185, .004, .014],
        [-.172, .004, .054],
        [-.067, .004, .051],
        [.074, .004, .072],
        [.13, .007, .014],
        [.127, .004, -.059],
        [.089, .02, -.028],
        [.072, .049, 0]
    ];
    e.tube("velvet", Tn, a, .0045, e.compact ? 22 : 47, 5, !1, T0)
}

function X6(e) {
    const t = e.compact ? 6 : 12;
    e.block(0, .39, 2.53, .74, -.065, .807), e.box("varnish", Tn, 0, .421, .422, 2.456, .593, .517, 0, {
        fx: 122
    }), e.box("varnish", qn, 0, .142, .421, 2.483, .093, .557, e.compact ? 0 : .009, {
        fx: 122
    }), e.box("metal", fe, 0, .114, .421, 2.497, .012, .559, 0, me);
    for (const n of [-1.151, -.406, .406, 1.151]) {
        for (const r of [.244, .623]) e.rod("varnish", Tn, [n, .022, r], [n, .111, r], .066, t, .106), e.rod("metal", Ae, [n, 0, r], [n, .025, r], .069, t, .067, me);
        const s = e.at(n, .447, .7),
            a = G6(n) > 1 ? .153 : .078;
        s.box("varnish", qn, 0, 0, -.014, a, .537, .066);
        for (let r = -1; r <= 1; r++) s.rod("metal", r ? t0 : Ae, [a * .24 * r, -.249, .021], [a * .24 * r, .248, .021], .007, t)
    }
    e.box("varnish", qn, 0, .716, .441, 2.531, .072, .571, 0, {
        fx: 122
    }), e.box("metal", Ae, 0, .742, .444, 2.537, .014, .589, 0, me), e.box("granite", 4020308, 0, .766, .445, 2.54, .036, .59, .009, {
        rough: .157
    });
    for (const n of [-.757, 0, .757])
        for (const s of [-1, 0, 1]) {
            const a = e.at(n, .434 + .163 * s, .694),
                r = n ? .601 : .712;
            a.box("varnish", s ? qn : 9852984, 0, 0, 0, r, .146, .055, e.compact ? 0 : .006, {
                fx: 122,
                ox: n + .07 * s
            });
            for (const o of y) a.box("metal", fe, 0, .059 * o, .028, r - .035, .004, .003, 0, R0), a.box("metal", fe, o * (r / 2 - .019), 0, .028, .004, .115, .003, 0, R0);
            a.box("metal", Ae, 0, .014, .033, .113, .035, .014, 0, me), a.box("enamel", da, 0, .016, .042, .008, .014, .003);
            for (const o of y) Jn(a.at(.044 * o, .016, 0, 0, 0, n - s), .007, .042);
            a.tube("metal", fe, [
                [-.044, .017, .038],
                [-.047, .004, .053],
                [-.031, -.025, .063],
                [0, -.035, .064],
                [.031, -.025, .063],
                [.047, .004, .053],
                [.044, .017, .038]
            ], .0047, e.compact ? 7 : 14, t, !1, me)
        }
}

function Q6(e) {
    const t = e.compact ? 7 : 14,
        n = e.at(0, .014);
    n.box("varnish", qn, 0, 0, 0, .492, .028, .388, e.compact ? 0 : .005);
    for (const d of y) {
        if (n.box("varnish", qn, d * .239, .041, 0, .014, .082, .389), n.box("varnish", qn, 0, .041, d * .186, .467, .082, .014), n.box("metal", fe, d * .239, .082, 0, .006, .003, .389), n.box("metal", fe, 0, .082, d * .186, .473, .003, .006), n.box("metal", Ae, .18 * d, .057, .195, .048, .057, .005, e.compact ? 0 : .002), n.box("metal", t0, .18 * d, .061, .203, .023, .021, .014), n.box("metal", fe, .18 * d, .068, .21, .016, .027, .003, 0, me), n.rod("metal", fe, [.18 * d - .014, .058, .214], [.18 * d + .014, .058, .214], .003, t), !e.compact)
            for (const m of y) Jn(n.at(.18 * d + .019 * m, .042), .0024, .196);
        n.rod("metal", Ae, [.178 * d - .031, .081, -.187], [.178 * d + .031, .081, -.187], .012, t)
    }
    n.box("velvet", 2375744, 0, .023, 0, .462, .019, .359, 0, {
        rough: .744
    }), n.tube("velvet", Tn, [
        [-.071, .056, .189],
        [-.062, .07, .228],
        [.057, .07, .228],
        [.071, .056, .189]
    ], .008, 9, t, !1, T0);
    const s = n.at(0, .081, -.188, 0, -.192);
    s.box("varnish", qn, 0, .192, -.009, .492, .384, .03, e.compact ? 0 : .004), s.box("velvet", Wl, 0, .192, .005, .454, .348, .015, 0, {
        rough: .783
    });
    for (const d of y) s.box("metal", Ae, d * .178, .358, .02, .036, .046, .013), s.box("metal", t0, d * .178, .356, .028, .015, .008, .004), s.box("metal", fe, d * .212, .192, .013, .004, .318, .003), s.box("metal", fe, 0, .156 * d + .192, .013, .422, .004, .003), n.rod("metal", Ae, [.223 * d, .069, -.031], [.223 * d, .206, -.203], .004, 6), n.rod("metal", fe, [.223 * d, .164, -.146], [.223 * d, .299, -.219], .002, 5);
    const a = s.at(0, .184, .014);
    for (const d of [.089, .094]) a.torus("metal", fe, 0, 0, 0, d, .0019, e.compact ? 18 : 36, 4, me);
    for (let d = 0; d < 8; d++) a.at(0, 0, 7e-4, 0, 0, d * a1 / 4).patch("metal", d % 2 ? Ae : fe, 2, 1, (p, u) => [(p - .5) * (.034 - .033 * u), .008 + u * (d % 2 ? .048 : .098), .002 * j0(p * a1), p * .03, u * .11], me);
    a.rod("metal", fe, [0, 0, 0], [0, 0, .004], .011, t);
    const r = n.at(.004, .034, -.116, 0, -w),
        o = (d, m, p, u, v) => r.patch(d, m, e.compact ? 16 : 32, 1, (b, g) => {
            const x = (b - .5) * 1.35,
                k = p + (u - p) * g;
            return [k * j0(x), -k * Co(x), v, x * k, k]
        }, me);
    o("metal", t0, .217, .258, .014), o("metal", E0, .226, .256, .015);
    for (const d of y) {
        const m = r.at(0, 0, .011, 0, 0, d * .664);
        m.box("metal", Ae, 0, -.125, 0, .014, .247, .021, 0, me), m.box("metal", fe, 0, -.125, .012, .005, .243, .004, 0, me), r.rod("metal", Ae, [0, -.211, .011], [d * .098, -.127, .011], .007, t), r.rod("metal", Ae, [d * .098, -.127, .011], [0, -.062, .011], .007, t)
    }
    const i = e.compact ? 30 : 60;
    for (let d = 0; d <= i; d++) r.at(0, 0, 0, 0, 0, (d / i - .5) * 1.314).plane("enamel", t0, 0, -.249, .016, 9e-4, d % 5 ? .007 : .013);
    const c = r.at(0, 0, .03, 0, 0, .285);
    c.box("metal", fe, 0, -.127, 0, .013, .261, .011, 0, me), c.box("metal", Ae, 0, -.236, .002, .054, .025, .024, 0, me), c.rod("metal", E0, [-.024, -.255, 0], [.044, -.255, 0], .008, t), c.rod("metal", t0, [.03, -.255, 0], [.053, -.255, 0], .012, t), Jn(c.at(0, -.236), .007, .013), r.rod("metal", Ae, [0, 0, 0], [0, 0, .044], .027, t);
    const l = r.at(0, 0, .059, 0, 0, .285);
    l.box("metal", Ae, 0, 0, 0, .008, .054, .033), l.box("mirror", E0, -.004, 0, 0, .002, .047, .029);
    const f = r.at(0, -.117, .049, 0, 0, .024);
    f.box("metal", Ae, -.091, 0, -.025, .018, .021, .04), f.rod("metal", t0, [-.1, 0, 0], [-.083, 0, 0], .019, t), f.rod("metal", Ae, [-.153, 0, 0], [.091, 0, 0], .013, t, .019, me), f.rod("rubber", da, [-.178, 0, 0], [-.14, 0, 0], .016, t), f.rod("metal", fe, [.059, 0, 0], [.098, 0, 0], .022, t), f.rod("enamel", un, [.098, 0, 0], [.099, 0, 0], .016, t, .016, {
        rough: .069,
        metal: .39
    });
    for (const d of [-.127, -.115, -.083, .053, .09]) {
        const m = d > .08 ? .023 : d > 0 ? .02 : .016;
        f.rod("metal", d > .08 ? t0 : fe, [d, 0, 0], [d + .004, 0, 0], m, t, m, me)
    }
    r.rod("metal", Ae, [.091, -.118, .012], [.163, -.115, .011], .009, t), r.rod("metal", t0, [.133, -.115, .011], [.133, -.115, .051], .009, t);
    const h = r.at(.133, -.115, .051, 0, 0, -.369).at(0, 0, 0, w);
    h.torus("metal", Ae, 0, 0, 0, .027, .004, t, 6, R0), h.rod("mirror", E0, [0, 0, -.003], [0, 0, .003], .024, t), r.rod("metal", fe, [.145, -.115, .014], [.178, -.115, .014], .007, t);
    for (const d of y) {
        const m = r.at(.162 + .006 * d, -.115, .014, w, d > 0 ? -.54 : .144);
        m.box("metal", t0, -.011, 0, 0, .023, .009, .005), m.torus("metal", fe, -.037, 0, 0, .021, .0028, t, 5, me), m.rod("enamel", d < 0 ? Wl : an, [-.037, 0, -.001], [-.037, 0, .001], .02, t, .02, {
            rough: .071,
            metal: .37
        })
    }
    if (!e.compact)
        for (let d = 0; d < 13; d++) {
            const m = .029 + d * .002;
            c.rod("metal", fe, [m, -.255, 0], [m + 8e-4, -.255, 0], .0125, 9, .0125, me)
        }
}

function J6(e) {
    const t = e.compact ? 22 : 48;
    e.box("varnish", Tn, 0, .011, 0, .257, .022, .257, e.compact ? 0 : .004), e.box("velvet", 1591108, 0, .026, 0, .239, .008, .239);
    for (let a = 0; a < 4; a++) {
        const r = e.at(0, 0, 0, a * w);
        r.box("varnish", qn, -.008, .07, .121, .242, .112, .016, e.compact ? 0 : .002, {
            fx: 122
        }), r.box("metal", Ae, -.008, .126, .121, .241, .006, .015, 0, R0);
        for (const o of [.021, .109]) {
            r.box("metal", fe, 0, o, .129, .256, .006, .002, 0, me);
            for (const i of y) r.box("metal", Ae, .111 * i, o, .131, .035, .026, .004, 0, me)
        }
        if (r.box("metal", Ae, -.12, .064, .13, .017, .11, .004, 0, me), r.rod("metal", fe, [0, .093, .126], [0, .093, a % 2 ? .096 : .076], .008, 8), a % 2 && r.tube("metal", fe, [
                [-.051, .083, .132],
                [-.045, .051, .151],
                [.045, .051, .151],
                [.051, .083, .132]
            ], .004, 8, 5), !e.compact)
            for (const o of y) Jn(r.at(.103 * o, .109, .13), .0026)
    }
    e.box("metal", Ae, 0, .074, .13, .067, .033, .005, e.compact ? 0 : .003, R0), e.box("enamel", da, 0, .074, .133, .007, .014, .001);
    for (const a of y) Jn(e.at(.022 * a, .074, .132), .003);
    e.lathe("metal", fe, 0, 0, 0, [
        [.102, .086],
        [.103, .101],
        [.102, .103],
        [.095, .103],
        [.094, .102],
        [.094, .086],
        [.102, .086]
    ], t, me), e.lathe("metal", Ae, 0, 0, 0, [
        [.073, .036],
        [.079, .043],
        [.081, .09],
        [.087, .098],
        [.087, .117],
        [.083, .121],
        [.077, .121],
        [.075, .117],
        [.075, .097]
    ], t, R0), e.rod("enamel", Js, [0, .094, 0], [0, .102, 0], .077, t, .077, {
        rough: .257
    });
    const n = e.at(0, .102, 0, 0, -w);
    n.torus("metal", fe, 0, 0, .012, .078, .002, t, 4, me), n.torus("metal", Ae, 0, 0, .001, .058, 75e-5, t, 4, R0);
    for (let a = 0; a < 60; a++) {
        const r = n.at(0, 0, 0, 0, 0, -a * q / 60),
            o = !(a % 5);
        r.plane("enamel", fc, 0, .068, 6e-4, o ? .0036 : .001, o ? .011 : .004), o && r.plane("metal", fe, 0, .053, 7e-4, .0035, .008, me)
    }
    for (const a of y) {
        const r = n.at(0, a * .03, .001);
        r.rod("enamel", Ma, [0, 0, 0], [0, 0, .001], .015, t / 2);
        for (let c = 0; c < 12; c++) r.at(0, 0, 0, 0, 0, c * q / 12).plane("enamel", un, 0, .012, .0012, .001, .003);
        r.at(0, 0, 0, 0, 0, a > 0 ? -.648 : 2.3).plane("enamel", an, 0, .004, .0014, .0017, .015), r.rod("metal", Ae, [0, 0, 0], [0, 0, .002], .002, 7);
        const o = n.at(0, 0, a > 0 ? .006 : .004, 0, 0, a > 0 ? .919 : -1.064),
            i = a > 0 ? .043 : .064;
        o.box("metal", fe, 0, .5 * i - .007, 0, .0032, i + .014, .001, 0, me), o.at(0, .717 * i, 0, 0, 0, .785).box("enamel", fc, 0, 0, 0, .008, .008, .0013)
    }
    Jn(n, .004, .006), e.patch("glass", 11855855, t, 3, (a, r) => {
        const o = .076 * (1 - .998 * r),
            i = q * a;
        return [o * j0(i), .116 + .006 * r * (2 - r), o * Co(i), a * .23, o]
    }, {
        alpha: .18,
        rough: .087
    });
    const s = e.at(.012, .007, .201, -.31);
    s.rod("metal", fe, [-.041, 0, 0], [.019, 0, 0], .005, 9, .0045, me), s.box("metal", Ae, -.041, 0, 0, .019, .013, .013, 0, R0), s.at(.032, 0, 0, 0, w).torus("metal", fe, 0, 0, 0, .014, .003, t / 2, 5, me), e.tube("velvet", an, [
        [.045, .007, .215],
        [.072, .004, .242],
        [.131, .004, .232],
        [.135, .004, .191],
        [.087, .005, .173],
        [.072, .037, .145],
        [.071, .072, .13]
    ], .0025, e.compact ? 12 : 25, 5, !1, T0), Jn(e.at(.071, .072, .13), .005)
}

function ep(e) {
    const t = e.compact ? 9 : 16,
        n = e.at(0, .024, 0, 0, -w);
    n.box("velvet", un, 0, 0, -.012, .492, .362, .024, .006, T0), n.box("paper", Ma, 0, 0, .006, .478, .337, .011), n.plane("paper", Gc, 0, 0, .012, .476, .336);
    for (const i of y) n.plane("enamel", un, 0, i * .146, .0122, .429, .0013), n.plane("enamel", un, i * .213, 0, .0123, .0014, .291), n.plane("enamel", an, .204 * i, 0, .0124, .001, .271);
    const s = n.at(-.053, 0, .0126);
    for (const i of [.04, .086, .121, .125]) s.patch("paper", un, t * 3, 1, (c, l) => [(i + .00135 * l) * j0(c * q), (i + .00135 * l) * Co(c * q), 0]);
    for (let i = 0; i < 12; i++) {
        const c = s.at(0, 0, 1e-4, 0, 0, i * q / 12);
        c.plane("paper", un, 0, .079, 0, .00145, .085), c.plane("paper", i % 3 ? un : an, 0, .132, 0, .005, .006)
    }
    s.patch("paper", an, t * 2, 1, (i, c) => {
        const l = 5.13 * i;
        return [.139 * i - .077 + .044 * Co(l), .097 * j0(l) + .003 * c, 3e-4]
    });
    for (let i = 0; i < 7; i++) {
        const c = i / 6,
            l = 5.13 * c;
        s.at(.139 * c - .077 + .044 * Co(l), .097 * j0(l), 4e-4, 0, 0, w * .5).plane("paper", an, 0, 0, 0, .006, .006)
    }
    for (let i = 0; i < 16; i++) {
        const c = n.at(.141, .109 - .014 * i, .0127);
        if (c.plane("paper", i % 5 ? un : an, 0, 0, 0, .088, .0014), !e.compact)
            for (let l = 0; l < 6; l++) {
                const f = .008 + .004 * j0(4 * l + i);
                c.plane("paper", un, .015 * l - .038, .006, 0, f, .0025)
            }
    }
    const a = n.at(.093, .052, .021, 0, 0, -.938);
    for (const i of y) {
        const c = a.at(0, 0, 0, 0, 0, i * .298);
        c.rod("metal", fe, [0, 0, 0], [0, -.118, 0], .005, 7, .003, me), c.rod("metal", E0, [0, -.118, 0], [0, -.171, -.006], .0027, 6, 3e-4)
    }
    a.rod("metal", t0, [0, 0, -.006], [0, 0, .007], .011, t), Jn(a, .007, .006);
    const r = e.at(-.103, .004, .211, -.24);
    r.rod("paint", an, [-.063, 0, 0], [.068, 0, 0], .004, 6), r.rod("enamel", 13015409, [.068, 0, 0], [.084, 0, 0], .004, 6, 9e-4), r.rod("metal", da, [.082, 0, 0], [.086, 0, 0], .001, t, 4e-4);
    const o = e.at(.402, .047, .015, -.216);
    o.rod("paper", Ma, [0, 0, -.222], [0, 0, .222], .045, t);
    for (const i of y)
        for (const c of [.018, .029, .038]) o.torus("paper", fc, 0, 0, .222 * i, c, .0016, t, 4);
    o.rod("velvet", Tn, [0, 0, -.031], [0, 0, .029], .047, t, .047, T0), o.box("metal", fe, 0, .047, .003, .029, .005, .034, 0, me)
}

function tp(e) {
    const t = e.at(15.37, 0, -4.72, .235);
    Gl(t, an), H6(t), Gl(e.at(17.75, 0, -4.72, .379), Y6), K6(e.at(16.56, 0, -4.8));
    const n = e.at(12.68, 0, -2.8, w);
    X6(n), J6(n.at(-.934, .784, .438, -.129)), Q6(n.at(-.393, .784, .481, -.063)), ep(n.at(.409, .784, .442, .054))
}
const {
    sin: Ct,
    cos: Nt,
    PI: S0
} = Math, d1 = 12.68, La = 20.7, Fo = -8.31, A1 = 4.75, K3 = 3.45, dt = 7.74 - K3, sr = La - d1, Mo = A1 - Fo, pn = sr * .5, ho = 2.8, ga = d1 + pn, m1 = Fo + Mo * .5, Ps = [-8.236, -5.258, -2.28, 1.69, 4.676], Yl = .11, Ti = 14.8, Dr = 1.75, Qo = 1321794, Z3 = 2311268, np = 4286850, kr = 2184037, Ta = 15524291, js = 15266545, ze = 11171137, dn = 6308661, X = 15449963, ir = 13751242, Ir = 7356458, Ua = 5385505, hc = 2563612, qe = {
    rough: .19,
    metal: .79
}, it = {
    rough: .28,
    metal: .73
}, Rs = {
    fx: 164,
    size: 1
}, os = {
    fx: 166,
    rough: .168,
    size: 1
}, X3 = [-6.55, -2.75, .965], op = [14.02, 19.36], ap = [...X3.map(e => [
    [12.968, 5.55, e, .159],
    [.584, .311, .123, 5.6]
]), ...op.map(e => [
    [e, 5.5, -8.046, .165],
    [.612, .332, .146, 5.1]
]), ...Ps.slice(2, 4).map(e => [
    [20.435, 4.7, e, .127],
    [.352, .206, .089, 4.31]
]), [
    [16.56, 4.464, -4.8, .202],
    [.382, .226, .107, 3.55]
], A6];

function xn(e, t, n, s, a, r = 0, o = q, i = "metal", c = qe) {
    const l = s.length - 1;
    e.patch(i, t, a, l, (f, h) => {
        const [d, m] = s[Math.round(h * l)], p = r + (o - r) * f;
        return [(n + d) * Ct(p), (n + d) * Nt(p), m, n * p, d + m]
    }, c)
}

function rp(e) {
    const t = e.compact ? 28 : 64;
    e.patch("window", js, t, 1, (n, s) => {
        const a = (n - .5) * S0;
        return [ga + pn * Ct(a), dt + ho * Nt(a), Fo + s * Mo, n * 10.8, s * Mo]
    }, Rs);
    for (const n of Ps) {
        const s = (a, r, o, i = it) => {
            const c = o.length - 1;
            e.patch(a, r, t, c, (l, f) => {
                const [h, d] = o[Math.round(f * c)], m = (l - .5) * S0;
                return [ga + (pn - d) * Ct(m), dt + (ho - d) * Nt(m), n + h, l * 10.8, h + d]
            }, i)
        };
        if (s("rubber", hc, [
                [-.069, -.012],
                [-.069, .033],
                [.069, .033],
                [.069, -.012]
            ]), s("metal", dn, [
                [-.061, .023],
                [-.061, .079],
                [-.038, .089],
                [-.038, .118],
                [.038, .118],
                [.038, .089],
                [.061, .079],
                [.061, .023]
            ]), s("metal", ze, [
                [-.048, .111],
                [-.048, .132],
                [-.038, .145],
                [.038, .145],
                [.048, .132],
                [.048, .111]
            ]), s("metal", X, [
                [-.008, .144],
                [0, .151],
                [.008, .144]
            ], qe), !e.compact)
            for (const a of y) s("metal", X, [
                [.063 * a, .046],
                [.065 * a, .059]
            ], qe);
        for (const a of [-.25, 0, .25]) {
            const r = a * S0,
                o = e.at(ga + (pn - .15) * Ct(r), dt + (ho - .15) * Nt(r), n, 0, 0, -Math.atan2(ho * Ct(r), pn * Nt(r)));
            o.box("metal", ze, 0, .023, 0, .222, .079, .154, 0, it), o.box("enamel", kr, 0, -.021, 0, .136, .014, .126), o.at(0, -.031, 0, w * .5).box("metal", X, 0, 0, 0, .064, .009, .064, 0, qe)
        }
    }
    for (const n of [-.25, 0, .25]) {
        const s = n * S0,
            a = e.at(ga + (pn - .023) * Ct(s), dt + (ho - .023) * Nt(s), m1, 0, 0, -Math.atan2(ho * Ct(s), pn * Nt(s)));
        a.box("metal", dn, 0, 0, 0, .044, .063, Mo, 0, it), a.box("metal", X, 0, -.034, 0, .014, .008, Mo, 0, qe)
    }
    for (const n of y) {
        const s = e.at(ga, dt, n < 0 ? Fo : A1, n < 0 ? 0 : S0);
        s.patch("window", js, t, 1, (r, o) => {
            const i = (r - .5) * S0,
                c = pn * Ct(i),
                l = o * (ho * Nt(i) + .005) - .004;
            return [c, l, 0, c, l]
        }, Rs);
        const a = (r, o, i) => {
            const c = e.compact ? 18 : 44;
            s.patch("metal", i, c, 1, (l, f) => {
                const h = (l - .5) * S0;
                return [(pn * r + .034 * f) * Ct(h), (ho * r + .034 * f) * Nt(h), o, l * 7, f * .034]
            }, qe)
        };
        a(.336, .182, X), a(.359, .166, ze);
        for (let r = -5; r <= 5; r++) {
            const o = S0 * r / 12,
                i = (pn - .066) * Ct(o),
                c = (ho - .066) * Nt(o),
                l = Math.hypot(i, c),
                f = s.at(0, 0, .038, 0, 0, -Math.atan2(i, c));
            f.box("metal", dn, 0, .626 * l, .039, .051, .748 * l, .054, 0, it), f.box("metal", X, 0, .626 * l, .07, .012, .748 * l, .009, 0, qe), f.rod("metal", X, [0, .121, .141], [0, .344 * l, .141], r % 2 ? .006 : .022, 6, .005, qe)
        }
        for (let r = -9; r <= 9; r++) {
            const o = (r - .45) * .158,
                i = (r + .45) * .158,
                c = r % 2 ? .46 : .77;
            s.patch("enamel", r % 2 ? Ta : kr, 2, 1, (l, f) => {
                const h = o + (i - o) * l,
                    d = .147 + f * c;
                return [d * Ct(h), d * Nt(h), .154 + .021 * Ct(S0 * l), l * .06, d]
            })
        }
        xn(s, X, .163, [
            [-.053, .141],
            [-.044, .207],
            [0, .217],
            [.046, .173],
            [.054, .069]
        ], 20, -w, w), s.rod("lamp", 16765079, [0, 0, .168], [0, 0, .21], .127, 20, .123, {
            glow: 1.55
        })
    }
}

function Hl(e, t, n, s) {
    const a = e.compact ? 7 : 14,
        r = dt - Yl;
    e.plane("window", js, 0, Yl + r / 2, 0, t, r, Rs), e.block(0, .113, t, .226, -.12, 4.5);
    for (const [o, i, c, l, f, h] of [
            [.128, .144, .072, .048, Qo, "enamel"],
            [.022, .167, .083, .108, X, "metal"],
            [.018, .135, .068, .13, ze, "metal"],
            [.127, .126, .064, dt - .043, dn, "metal"],
            [.03, .146, .073, dt - .094, X, "metal"],
            [.014, .137, .069, dt - .058, X, "metal"]
        ]) e.box(h, f, 0, l, c, t, o, i, 0, it);
    for (const o of n) {
        const i = e.at(o);
        if (i.box("rubber", hc, 0, dt * .5, .012, .14, dt, .033), i.box("metal", dn, 0, dt * .5, .051, .105, dt, .088, 0, it), i.box("metal", ze, 0, dt * .5, .104, .076, dt, .049, 0, it), i.box("metal", X, 0, dt * .5, .129, .014, dt, .008, 0, qe), !e.compact)
            for (const c of y) {
                i.rod("metal", X, [c * .043, .14, .111], [c * .043, dt - .11, .111], .006, 6, .006, qe);
                for (const l of [.387, 1.915, 3.59]) i.rod("metal", ze, [c * .033, l, .128], [c * .033, l, .139], .013, 9, .011, qe), i.at(c * .033, l, .14, 0, 0, 2.78 * l * c).plane("rubber", hc, 0, 0, 0, .0028, .015)
            }
        for (const [c, l, f, h, d] of [
                [.188, .19, .125, .191, dn],
                [.262, .198, .023, .208, X],
                [.326, .147, .108, .143, ze],
                [.389, .15, .021, .171, X],
                [dt - .195, .145, .112, .144, ze],
                [dt - .136, .161, .018, .179, X],
                [dt - .06, .159, .135, .146, ze]
            ]) i.box("metal", d, 0, c, l / 2, h, f, l, 0, it)
    }
    for (const [o, i, c] of [
            [.782, .009, ze],
            [.894, .027, X]
        ]) {
        const l = t * .5 - .194;
        e.rod("metal", c, [-l, o, .194], [l, o, .194], i, a, i, qe)
    }
    for (let o = 0; o < n.length - 1; o++)
        for (let i = s && o === 0 ? 1 : 0; i < (o === n.length - 2 ? 3 : 2); i++) {
            const c = n[o] + .5 * i * (n[o + 1] - n[o]),
                l = Math.max(-t * .5 + .194, Math.min(t * .5 - .194, c)),
                f = e.at(l, 0, .194);
            if (f.lathe("metal", ze, 0, 0, 0, [
                    [.038, .137],
                    [.043, .167],
                    [.032, .178],
                    [.019, .243],
                    [.014, .261],
                    [.013, .757],
                    [.027, .771],
                    [.022, .849],
                    [.036, .861],
                    [.029, .898]
                ], a, it), f.rod("metal", X, [0, .167, 0], [0, .186, 0], .035, a, .037, qe), f.rod("metal", dn, [0, .139, -.134], [0, .139, .021], .021, a), !e.compact)
                for (const h of y) f.rod("metal", ze, [0, .712, 0], [h * .071, .885, 0], .007, 7, .009, it), f.rod("metal", X, [h * .071, .874, 0], [h * .071, .899, 0], .014, 7, .014, qe)
        }
}

function Kl(e) {
    const t = e.compact ? 10 : 18;
    for (const [n, s, a, r, o] of [
            [.034, .35, .872, dn, "metal"],
            [.071, .279, .943, ze, "metal"],
            [.096, .237, 1.019, X, "metal"],
            [.109, .209, 1.05, kr, "enamel"]
        ]) e.box(o, r, 0, 0, n, s, a, .041, 0, it);
    for (const n of y) {
        const s = e.at(0, n * .252, .264, 0, n < 0 ? S0 : 0);
        s.box("metal", ze, 0, .03, -.104, .126, .071, .254, 0, it), s.lathe("metal", ze, 0, 0, 0, [
            [.117, -.018],
            [.122, .016],
            [.109, .027],
            [.095, .034],
            [.095, .046],
            [.079, .056],
            [.061, .058],
            [.061, .088],
            [.025, .151]
        ], t, qe), s.rod("metal", X, [0, .017, 0], [0, .03, 0], .116, t, .116, qe), s.ball("metal", X, 0, .147, 0, .025, .028, .025, t, qe)
    }
    e.rod("lamp", 16767635, [0, -.243, .264], [0, .243, .264], .089, t, .089, {
        glow: 13.2
    });
    for (let n = -2; n <= 2; n++) {
        const s = .099 * Ct(.829 * n),
            a = .264 + .099 * Nt(.829 * n);
        e.rod("metal", n ? ze : X, [s, -.248, a], [s, .248, a], .0054, e.compact ? 4 : 7, .0054, qe)
    }
    for (const n of [-.193, .193]) e.rod("metal", ze, [0, n - .008, .264], [0, n + .008, .264], .1, t, .1, qe)
}

function sp(e) {
    const t = e.at(d1, 0, 0, w);
    t.box("metal", dn, -m1, dt + .015, .061, Mo, .156, .122, 0, it), t.box("metal", ze, -m1, dt + .018, .127, Mo, .096, .026, 0, it), t.box("metal", X, -m1, dt + .009, .141, Mo, .015, .006, 0, qe);
    for (const [s, a] of [
            [Fo, 2.028],
            [4.292, A1]
        ]) {
        const r = t.at(-(s + a) * .5),
            o = a - s;
        r.box("varnish", Ir, 0, dt * .5, .012, o, dt, .024);
        for (const [c, l, f, h, d] of [
                [.145, .29, .077, Qo, "granite"],
                [.283, .019, .081, X, "metal"],
                [.967, .031, .066, ze, "metal"],
                [1.028, .084, .087, Ua, "varnish"],
                [1.073, .015, .089, X, "metal"],
                [3.789, .093, .067, Ua, "varnish"],
                [3.876, .076, .095, X, "metal"],
                [4.079, .321, .071, kr, "enamel"]
            ]) r.box(d, h, 0, c, f * .5, o, l, f, 0, {
            fx: d === "varnish" ? 122 : 0
        });
        const i = Math.round(o / .417);
        r.box("timber", 3677977, 0, .623, .035, o, .645, .025);
        for (let c = 0; c < i; c++) {
            const l = ((c + .5) / i - .5) * o;
            r.box("varnish", c % 2 ? Ir : 8209192, l, .623, .032, o / i - .008, .648, .035)
        }
        if (!(o < 1))
            for (const [c, l] of [
                    [Fo + .087, -6.55],
                    [-6.55, -2.75],
                    [-2.75, .965],
                    [.965, 1.947]
                ]) {
                const f = t.at(-(c + l) * .5, 2.406, .028),
                    h = (l - c) / 2;
                f.box("enamel", Qo, 0, 0, .006, h * 2, 2.623, .012);
                for (const d of y) f.box("metal", ze, d * (h - .123), 0, .022, .024, 2.491, .027, 0, it), f.box("metal", X, d * (h - .153), 0, .02, .009, 2.424, .018, 0, qe), f.box("metal", ze, 0, 1.235 * d, .022, 2 * h - .229, .024, .027, 0, it), f.box("metal", X, 0, 1.208 * d, .02, 2 * h - .298, .009, .018, 0, qe);
                h > .72 && ip(f, h - .175)
            }
    }
    t.box("varnish", Ir, -3.16, 3.735, .012, 2.264, 1.11, .024);
    for (const s of [3.466, 3.834, 4.03, 4.175]) t.box("metal", X, -3.16, s, .03, 2.264, .018, .037);
    for (const s of X3) {
        const a = t.at(-s, 2.1);
        a.box("varnish", Ua, 0, 0, .052, .224, 4.2, .104);
        for (const r of y) a.rod("metal", ze, [r * .102, -2.1, .108], [r * .102, 2.1, .108], .016, a.compact ? 6 : 10);
        Kl(a.at(0, 0, .024))
    }
    const n = e.at(ga, 0, Fo);
    n.block(0, .025, sr, .238, -.06, 4.42), n.box("varnish", Ir, 0, 2.145, -.03, sr, 4.29, .071);
    for (const [s, a, r, o, i] of [
            [.135, .27, .086, Qo, "granite"],
            [.298, .058, .083, X, "metal"],
            [.923, .094, .163, Ua, "varnish"],
            [.984, .021, .161, X, "metal"],
            [3.986, .139, .184, Ua, "varnish"],
            [4.065, .027, .191, X, "metal"],
            [4.185, .218, .121, kr, "enamel"]
        ]) n.box(i, o, 0, s, .5 * r, sr, a, r, 0, it);
    for (const s of y) {
        const a = n.at(s * 2.67, 2.05);
        a.box("enamel", Qo, 0, .396, .043, .677, 2.893, .086);
        for (const r of y)
            for (let o = 0; o < 3; o++) {
                const i = r * (.367 + o * .066);
                a.rod("metal", o ? ze : X, [i, -1.147, .093], [i, 1.89, .093], .024, e.compact ? 5 : 9, .021, it)
            }
        Kl(a)
    }
    for (let s = -14; s <= 14; s++) {
        const a = n.at(.241 * s, .612);
        a.box("varnish", Ua, 0, 0, .047, .224, .518, .065), a.box("metal", ze, 0, 0, .086, .012, .492, .014, 0, it)
    }
    cp(n.at(0, 2.434, .024))
}

function Jo(e, t, n, s, a, r, o = "metal") {
    e.patch(o, r, 16, 1, (i, c) => {
        const l = Math.round(i * 16),
            f = i * q,
            h = a * (l % 2 ? .229 : l % 4 ? .514 : 1) * (.021 + .979 * c);
        return [t + h * Ct(f), n + h * Nt(f), s + a * .121 * (1 - c), h * Ct(f), h * Nt(f)]
    }, o === "lamp" ? {
        glow: 1.78
    } : qe)
}

function Zl(e, t, n, s, a, r, o, i) {
    const c = a[0] - s[0],
        l = a[1] - s[1],
        f = Math.hypot(c, l);
    e.patch(t, n, 1, 1, (h, d) => {
        const m = (d - .5) * o / f;
        return [s[0] + h * c - m * l, s[1] + h * l + m * c, r, h * f, d * o]
    }, i)
}

function ip(e, t) {
    const n = e.compact ? 8 : 18;
    for (const a of [-.755, .755]) {
        for (const r of y) e.patch("metal", r < 0 ? ze : X, n, 1, (o, i) => {
            const c = (2 * o - 1) * 1.077;
            return [t * .991 * Ct(c), a + Math.sign(a) * (.118 * r * Nt(c) + .008 * i), .031, o * 2 * t, i * .008]
        }, qe), Jo(e, r * t * .88, a, .039, .059, X);
        Jo(e, 0, a, .042, .061, ir)
    }
    const s = t > 1 ? 7 : 3;
    for (let a = 0; a < s; a++) {
        const r = a / (s - 1),
            o = (r - .5) * 2 * t * .759,
            i = e.at(o, .116 * Nt(r * q), .039),
            c = .102 + .043 * Ct(r * S0);
        if (i.rod("enamel", Z3, [0, 0, -.021], [0, 0, .007], c, n * 2, c, os), xn(i, ze, c, [
                [.026, .007],
                [.031, .007]
            ], 2 * n), i.patch("enamel", Ta, 1, n, (l, f) => {
                const h = (f - .5) * (S0 - .007),
                    d = r < .5 ? l : 1 - l,
                    m = d - (1 - d) * Nt((r - .5) * q * .82);
                return [(r < .5 ? 1 : -1) * c * m * Nt(h), c * Ct(h), .01, l * .22, f * .22]
            }), a && a + 1 < s)
            for (const l of y) {
                const f = .159 + c;
                i.plane("metal", X, 0, l * (f + .091), .01, .006, .28, qe), Jo(i, 0, l * (f + .245), .012, .034, X)
            }
    }
}

function cp(e) {
    const t = e.compact ? 52 : 112;
    e.box("enamel", Qo, 0, 0, .006, 4.17, 2.924, .051, 0, os);
    for (const r of y) {
        e.box("metal", ze, 0, 1.418 * r, .038, 4.17, .043, .041, 0, it), e.box("metal", X, 0, 1.341 * r, .038, 4.127, .012, .037, 0, qe);
        for (const o of y)
            for (let i = 0; i < 3; i++) {
                const c = 1.967 - .096 * i,
                    l = 1.296 - .078 * i;
                Zl(e, "metal", X, [r * c, o * .633], [r * (c - .625), o * l], .06, .013, qe)
            }
        for (const o of [-.47, 0, .47]) Jo(e, r * 1.782, o, .059, o ? .063 : .134, ir);
        for (let o = 0; o < 4; o++) e.plane("metal", ze, 1.516 * r, 0, .063 + o * .001, .137 - .034 * o, 2.047 - o * .15, it)
    }
    e.rod("enamel", Z3, [0, 0, .047], [0, 0, .097], 1.348, t, 1.34, os), xn(e, ze, 1.341, [
        [-.047, .084],
        [-.042, .128],
        [-.012, .142],
        [.025, .142],
        [.032, .119],
        [.062, .098],
        [.062, .021]
    ], t, 0, q, "metal", it), xn(e, X, 1.345, [
        [0, .143],
        [.019, .145],
        [.023, .135]
    ], t), xn(e, dn, 1.279, [
        [0, .098],
        [.019, .105]
    ], t), xn(e, Qo, 1.186, [
        [0, .102],
        [.097, .102]
    ], t, 0, q, "enamel", os);
    for (let r = 0; r < 120; r++) {
        const o = r % 10 === 0,
            i = e.at(0, 0, 0, 0, 0, q * r / 120);
        i.plane("metal", o ? X : ir, 0, 1.231, .11, o ? .025 : .007, o ? .093 : r % 2 ? .031 : .047, qe), o && (Jo(i, 0, 1.122, .113, .038, Ta), i.plane("lamp", 16768943, 0, 1.236, .111, .011, .076, {
            glow: .46
        }))
    }
    for (const r of [.161, .543, .822, 1.046, 1.185]) xn(e, r > .96 ? X : np, r, [
        [0, .103],
        [.009, .103]
    ], t), r === 1.185 && xn(e, 16108425, r, [
        [.002, .104],
        [.007, .104]
    ], t, 0, q, "lamp", {
        glow: .16
    });
    const n = e.at(0, 0, 0, 0, 0, -.455);
    for (const r of [-.094, .094]) n.patch("metal", X, t, 1, (o, i) => {
        const c = o * q,
            l = 1.106 + .011 * i;
        return [l * Ct(c), r + .437 * l * Nt(c), .116, o * 6, i * .011]
    }, qe);
    const s = [
        [
            [-.992, .114],
            [-.791, .357],
            [-.576, .287],
            [-.514, .36],
            [-.322, .546],
            [-.21, .879]
        ],
        [
            [.421, .922],
            [.274, .846],
            [.33, .683],
            [.406, .48],
            [.579, .608],
            [.624, .712],
            [.421, .922]
        ],
        [
            [.406, .48],
            [.29, .253],
            [.32, .142]
        ],
        [
            [.917, -.303],
            [.82, -.135],
            [.664, -.299],
            [.571, -.146],
            [.503, -.42],
            [.241, -.486]
        ],
        [
            [-.639, -.678],
            [-.46, -.396],
            [-.398, -.484],
            [-.267, -.318],
            [-.45, -.148],
            [-.714, -.281],
            [-.639, -.678]
        ],
        [
            [-.184, -.821],
            [.024, -.934],
            [.181, -.75],
            [.235, -.841]
        ]
    ];
    for (const r of s)
        for (let o = 0; o < r.length; o++) {
            const [i, c] = r[o];
            o && Zl(e, "lamp", 11388633, r[o - 1], r[o], .117, .007, {
                glow: .32
            }), !(o === r.length - 1 && i === r[0][0]) && Jo(e, i, c, .122, o % 3 ? .039 : .067, 16768158, "lamp")
        }
    const a = i0(85211);
    for (let r = 0; r < (e.compact ? 51 : 122); r++) {
        const o = a() * q,
            i = .242 + .817 * Math.sqrt(a()),
            c = e.at(i * Ct(o), i * Nt(o), .112, 0, 0, w * .5),
            l = .009 + a() * .016;
        r % 4 === 0 ? c.plane("lamp", 12243176, 0, 0, 0, l, l, {
            glow: .31
        }) : c.plane("metal", r % 3 ? ir : X, 0, 0, 0, l, l, qe)
    }
    Jo(e, 0, 0, .143, .328, X), e.rod("metal", ze, [0, 0, .134], [0, 0, .207], .068, 22, .059, qe), e.ball("lamp", 16767890, 0, 0, .216, .044, .044, .027, 10, {
        glow: 2.84
    })
}

function lp(e) {
    function t(c, l, f, h, d, m) {
        const p = (l - c) / d,
            u = (h - f) / m;
        e.box("metal", dn, (c + l) * .5, -.086, (f + h) * .5, l - c, .168, h - f, 0, it);
        const v = [3228756, 3689302, 3557203, 3294291, 3622739];
        for (let b = 0; b < d; b++)
            for (let g = 0; g < m; g++) {
                const x = c + p * (b + .5),
                    k = f + u * (g + .5);
                e.at(x, 0, k, 0, -w, (b + g) % 2 * S0).plane("granite", v[(b * 3 + g) % 5], 0, 0, 0, p - .0024, u - .0024, {
                    rough: .186 + b % 3 * .008,
                    ox: x,
                    oy: k,
                    size: 1.5
                })
            }
    }
    t(d1, La, Fo, Dr, 8, 10), t(d1, Ti, Dr, A1, 2, 3);
    const n = e.at(0, 0, 0, 0, -w);
    for (const c of [.285, .364, .547]) {
        const l = d1 + c,
            f = La - c,
            h = Fo + c,
            d = Dr - c,
            m = c === .364 ? .068 : .012,
            p = c === .364 ? "granite" : "metal";
        n.plane(p, c === .364 ? Ta : ze, (l + f) * .5, -h, .001, f - l + m, m), n.plane(p, c === .364 ? Ta : ze, (l + f) * .5, -d, .001, f - l + m, m);
        for (const u of [l, f]) n.plane(p, c === .364 ? Ta : ze, u, -(h + d) * .5, .001, m, d - h - m)
    }
    const s = n.at(18.38, -.56, .0016),
        a = e.compact ? 48 : 96;
    xn(s, Qo, .464, [
        [0, 0],
        [.482, 0]
    ], a, 0, q, "granite", {
        rough: .145
    });
    for (const c of [.462, .548, .869, .936, 1.005]) xn(s, X, c, [
        [0, 8e-4],
        [c > .9 ? .012 : .008, 8e-4]
    ], a);
    for (let c = 0; c < 48; c++) {
        const l = c * q / 48,
            f = s.at(0, 0, .001, 0, 0, -l);
        if (f.plane("metal", c % 2 ? X : ir, 0, .904, 0, .009, c % 2 ? .027 : .056, qe), !(c % 3)) {
            const h = c % 6 ? .191 : .291;
            for (const d of y) f.patch("metal", d > 0 ? ze : X, 1, 1, (m, p) => [(d * .042 + (m - .5) * .084) * (1 - .984 * p), .559 + h * p, 4e-4, .084 * m, p * h], qe)
        }
        c % 12 || Jo(f, 0, .973, 6e-4, .024, Ta)
    }
    const r = La - Ti,
        o = A1 - Dr,
        i = n.at((La + Ti) * .5, -6.5 * .5);
    i.plane("window", js, 0, 0, -.055, r, o, Rs);
    for (let c = 0; c < 4; c++) {
        const l = c % 2 ? r : o,
            f = c % 2 ? o : r,
            h = i.at(0, 0, 0, 0, 0, c * w).at(0, l * .5),
            d = [
                [-.047, -.058],
                [-.047, -.021],
                [-.036, -.012],
                [-.036, -.006],
                [-.028, -.001],
                [.036, -.001],
                [.04, .004],
                [.069, .004],
                [.082, -.008],
                [.135, -.009]
            ];
        h.patch("metal", ze, 1, d.length - 1, (u, v) => {
            const [b, g] = d[Math.round((d.length - 1) * v)];
            return [(u - .5) * (f + 2 * b), b, g, u * f, b + g]
        }, it), h.patch("metal", X, 1, 1, (u, v) => {
            const b = .042 + v * .019;
            return [(u - .5) * (f + 2 * b), b, .005, u * f, b]
        }, qe);
        const m = Math.round(f / .213);
        for (let u = 0; u < m; u++) {
            const v = (u + .5) * f / m - f * .5;
            h.rod("metal", dn, [v, 0, -.008], [v, 0, .0015], .015, e.compact ? 5 : 9, .013, it), e.compact || h.at(v, 0, .002, 0, 0, u * .713).plane("metal", X, 0, 0, 0, .018, .003, qe)
        }
        const p = h.at(-f * .5, 0, -.032, 0, 0, -w);
        xn(p, dn, .031, [
            [0, 0],
            [.32, 0]
        ], 15, 0, w, "metal", it), xn(p, X, .351, [
            [0, -.011],
            [.005, .007],
            [.017, .01],
            [.026, -.011]
        ], 16, 0, w);
        for (let u = 0; u < 7; u++) p.at(0, 0, .003, 0, 0, -w * (u + .5) / 7).patch("metal", u % 2 ? X : ze, 2, 2, (b, g) => [(b - .5) * (.017 + .042 * g), .091 + .231 * g, .006 * Ct(b * S0), b * .043, g * .172], qe)
    }
}

function Lu(e) {
    const t = e.zone("belvedere").at(0, K3, 0);
    lp(t), rp(t), Hl(t.at(La, 0, m1, -w), Mo, Ps.map(n => n - m1), !1), Hl(t.at(ga, 0, A1, S0), sr, [-pn + .074, 0, pn - .074], !0);
    for (const n of Ps.slice(2, 4)) {
        const s = t.at(La, 1.25, n, -w),
            a = e.compact ? 10 : 16;
        s.rod("metal", ze, [0, 0, .086], [0, 0, .231], .036, a, .036, qe), s.rod("metal", ze, [0, -.098, .265], [0, .098, .265], .051, a, .051, it), s.ball("lamp", 16768689, 0, 0, .265, .103, .112, .103, a, {
            glow: 9.6
        });
        for (const r of y) s.rod("metal", X, [0, r * .093, .265], [0, r * .115, .265], .064, a, .032, qe)
    }
    sp(t), W6(t), tp(t)
}
const Wa = (e, t, n, s, a, r) => [
        [...e, t],
        [n, s, a, r]
    ],
    as = [...u3.map(e => Wa(e, .24, .77, .497, .267, 6.45)), ...c5.map(e => Wa(e, .237, .442, .365, .254, 3.22)), ...b3.map(e => Wa(e, .243, .82, .418, .154, 7.85)), ...R5.map((e, t) => t === 2 ? Wa(e, .168, .61, .293, .119, 5.61) : Wa(e, .136, .421, .206, .073, 4.85)), Wa(ws, .168, .796, .394, .124, 6.85), ...es, ...g6, ...ap];

function Tu(e) {
    const t = e.zone("baths").at(19.9, 0, -25),
        n = e.compact,
        s = t.motion(55),
        a = t.motion(56),
        r = t.motion(57),
        o = t.motion(58),
        i = new L2(1, 1, 1, n ? 4 : 6, n ? 6 : 10, !0),
        c = new Fi(1, n ? 4 : 5, 3),
        l = new Fi(1, n ? 6 : 9, n ? 4 : 6);
    for (const h of [i, c, l]) h.deleteAttribute("uv");
    const f = i0(8054115);
    for (const [h, d] of [
            [.036, 8],
            [.064, 14],
            [.094, 20],
            [.124, 26]
        ])
        for (let m = 0; m < d; m++) {
            let g = function(L, z, T, P) {
                L.mesh("glass", 12641257, z, u, T, v, .003, .003, .003, {
                    fx: 156,
                    ox: b,
                    oy: P
                })
            };
            const p = q * (m + .5) / d,
                u = h * Math.cos(p),
                v = h * Math.sin(p),
                b = f();
            s.mesh("glass", 12379884, i, u, 1.0975, v, .002, 2.177, .002, {
                fx: 155,
                ox: b
            });
            for (let L = 0; L < 5; L++) {
                const z = (L + f()) / 5;
                (!n || L % 3 === 0) && g(a, c, 2.186 - z * 2.177, z)
            }
            const x = f(),
                k = f();
            g(r, c, .013 + x * .08, 1 + x), n || g(r, c, .013 + k * .08, 1 + k);
            const S = .045 + .925 * f();
            g(o, l, 2.186 - S * 2.177, 2 + S), m % 3 === 0 && g(o, l, 2.181, 2)
        }
}
const Q3 = `
float showerFlight(float y,float gravity){
  float d=clamp((2.186-y)/2.177,0.,1.);
  float initial=1.-gravity;
  return 2.*d/(initial+sqrt(initial*initial+4.*gravity*d));
}
`,
    fp = Q3 + `
void orbitShower(int id,inout vec3 p,inout vec3 n,float t,float lift){
  float seed=uv.x;
  // Individual feeds lose pressure at different times inside the
  // same envelope as the sound. A final bead stays on the rubber.
  float loose=smoothstep(.14+.42*seed,.45+.42*seed,lift);
  if(id==58?loose==0.:loose==1.){
    p=vec3(19.9,id==57?.011:2.186,-25.);
    return;
  }
  bool strand=id==55;
  vec2 origin=vec2(19.9,-25.);
  vec2 hole=p.xz-origin-n.xz*(strand?.002:.003);
  float radius,stretch=1.;
  float phi=6.2831853*seed;
  float rate=1.93+.235*seed;
  float gravity=9.81/(2.*2.177*rate*rate);
  vec2 across=vec2(-hole.y,hole.x);
  vec2 splay=hole*(1.28+.62*seed)+across*(.22*cos(phi*3.));
  vec3 elongation=vec3(0.,1.,0.);
  float u,emission=t;
  if(id==58){
    // These drops never wrap a particle clock. Arrest a parcel on its
    // own stream, then carry it free on a slow, slightly elliptic drift.
    float d=uv.y-2.;
    u=showerFlight(2.186-2.177*d,gravity);
    float swing=.64*t+phi+2.5*d;
    float drift=loose*4.*d*(1.-d);
    radius=loose*(d==0.?.004+.002*seed:.004+.019*seed*seed);
    stretch=1.+.12*sin(1.63*t+phi)+.6*(1.-loose);
    p.xz=drift*vec2(.106*cos(swing)-.084,.123*sin(.79*t+phi));
    p.y=2.186-2.177*d*(1.-.28*loose)+drift*.071*sin(swing*1.34);
    if(d==0.)p.y-=radius*stretch*.74;
    else{
      elongation=normalize(vec3(.53*cos(swing),1.,.47*sin(phi+.58*t)));
      stretch+=.068*cos(.81*t-8.3*d);
      radius*=inversesqrt(stretch);
    }
  }else{
    p.xz=vec2(0.);
    if(strand){
      p.y=2.186-(2.186-p.y)*(1.-loose);
      u=showerFlight(p.y,gravity);
      // Conserve flux as the jet accelerates.
      radius=(.00162+.00053*seed)*inversesqrt(1.+2.*gravity*u/(1.-gravity))*(1.-loose);
    }else if(id==56){
      u=fract(uv.y+t*rate);
      p.y=2.186-2.177*u*(1.+gravity*(u-1.));
      float birth=smoothstep(.06,.39,u)*(1.-smoothstep(.978,1.,u));
      radius=(.00145+.0021*uv.y)*birth*(1.-loose);
      stretch=2.6+3.1*u;
    }else{
      u=1.;
      // Short ballistic arcs off the drain, pitching out in all directions.
      float h=.024+.104*seed*seed,period=sqrt(.816*h);
      float v=fract(uv.y+t/period);
      emission-=v*period;
      float angle=phi+uv.y*13.7;
      vec2 kick=vec2(cos(angle),sin(angle))*(.067+.125*seed);
      p.xz+=kick*v;
      p.y=.011+4.*h*v*(1.-v);
      radius=(.0016+.0017*seed)*(1.-loose)*smoothstep(0.,.075,v)*(1.-smoothstep(.78,1.,v));
      stretch=1.+1.68*abs(1.-2.*v);
      elongation=normalize(vec3(kick.x,4.*h*(1.-2.*v),kick.y));
    }
  }
  // The same two transverse modes travel down the jet, offset an
  // escaping bead and fix the launch point of its splash at impact.
  float phase=u-rate*emission;
  float a=13.7*phase+phi*4.,b=9.4*phase-phi*2.;
  vec2 bend=.084*across*sin(a)+.058*hole*sin(b);
  p.xz+=origin+hole+u*(splay+u*bend*(id==58?1.-loose:1.));
  // The grate stands 5 mm proud of the mosaic. Carry the outer jets
  // and their splash roots down to the tile beyond its brass lip.
  if(id!=58&&p.y<.128){
    float tile=smoothstep(.139,.146,length(p.xz-origin));
    p.y-=.005*tile*(1.-smoothstep(.012,.128,p.y));
  }
  if(strand||id==56){
    vec2 slope=splay+u*(2.*bend+u*(.084*13.7*across*cos(a)+.058*9.4*hole*cos(b)));
    slope/=2.177*(1.+gravity*(2.*u-1.));
    if(strand){
      p.xz+=radius*n.xz*(1.+.21*u*sin(a-b));
      n=normalize(vec3(n.x,dot(n.xz,slope),n.z));
      return;
    }
    elongation=normalize(vec3(-slope.x,1.,-slope.y));
  }
  vec3 along=dot(n,elongation)*elongation;
  p+=radius*(n+along*(stretch-1.));
  n=normalize(n+along*(1./stretch-1.));
}
`,
    hp = Q3 + `
vec4 orbitShowerGlass(int fx,vec3 p,vec3 n,vec3 v,vec2 coords,float t,float lift,float night){
  if(!gl_FrontFacing)discard;
  float seed=coords.x,film=1.,flare=0.;
  if(fx==155){
    float rate=1.93+.235*seed;
    float u=showerFlight(p.y,9.81/(2.*2.177*rate*rate));
    float phase=u-rate*t;
    float pulse=sin(22.5*phase+37.*seed)+.61*sin(36.8*phase-17.*seed)+.23*cos(11.7*phase+19.*seed);
    float broken=smoothstep(.16+.18*seed,.76,u);
    film=mix(1.,smoothstep(-.52,.25,pulse),broken);
    flare=smoothstep(.99,1.71,pulse)*(.24+.76*u);
    float contact=(1.-smoothstep(.01,.042,p.y))*smoothstep(-.67,.95,pulse);
    film=mix(film,1.,contact);
    flare+=.44*contact;
    n=normalize(n+vec3(0.,(.034+.157*u)*pulse,0.));
    film*=1.-smoothstep(.14+.42*seed,.45+.42*seed,lift);
  }
  float f=clamp(abs(dot(n,v)),0.,1.);
  float edge=pow(1.-f,3.);
  vec3 r=reflect(-v,n);
  // The opal tube runs along z, above and behind the rose. Resolve
  // the closest point to the reflected ray for a long warm highlight.
  float z=p.z+r.z*(2.935-p.y)/max(.04,r.y);
  vec3 lamp=normalize(vec3(20.31,2.935,clamp(z,-25.416,-24.584))-p);
  float bar=pow(max(0.,dot(lamp,r)),118.);
  vec3 oculus=normalize(vec3(16.19,0.,-24.04)-p);
  float cool=pow(max(0.,dot(r,oculus)),23.);
  vec3 silver=mix(vec3(.174,.287,.327),vec3(.076,.159,.184),night);
  float alpha=.18+.39*edge+.13*flare;
  if(fx==156){
    // The lit fan of tile turns upside down in the suspended drops.
    vec3 q=refract(-v,n,.7502);
    vec3 exitN=normalize(n-2.*dot(q,n)*q);
    vec3 ray=refract(q,-exitN,1.333);
    float fan=smoothstep(.28,.84,ray.x);
    float top=smoothstep(-.06,.22,ray.y+(p.y-1.978)*.95);
    float milk=pow(max(0.,dot(ray,lamp)),18.);
    silver=mix(silver,mix(vec3(.028,.104,.101),vec3(.372,.353,.252),top),fan);
    alpha=.38+.44*edge+.16*milk;
    // Only the slow suspended lenses are large enough to resolve the
    // thirteen rays of the tiled arch. Follow the transmitted ray back
    // to that wall or out into the room, lit by the local probe field.
    if(coords.y>=2.){
      vec3 through=suiteRay(p,ray,.061);
      vec2 tile=p.zy-vec2(-25.,1.978)+ray.zy*((20.61-p.x)/max(.001,ray.x));
      float radius=length(tile);
      float arch=smoothstep(-.007,.007,tile.y)*(1.-smoothstep(.736,.749,radius));
      float angle=atan(tile.x,max(.001,tile.y));
      float fanlight=.5+.5*cos(angle*13.)*(1.-smoothstep(.04,.26,fwidth(angle)));
      vec3 jade=mix(vec3(.077,.196,.171),vec3(.609,.529,.315),arch*fanlight);
      float frame=1.-smoothstep(.027,.046,abs(length(vec2(tile.x,max(0.,tile.y)))-.79));
      jade=mix(jade,vec3(.936,.819,.563),frame);
      vec3 energy=.32+min(vec3(.72),orbitGI(p,n)*bounce);
      float wall=smoothstep(.014,.13,ray.x)*(1.-smoothstep(.826,.958,abs(tile.x)));
      wall*=smoothstep(-1.984,-1.94,tile.y)*(1.-smoothstep(1.06,1.2,tile.y));
      silver=mix(through,jade*energy,wall);
      alpha+=.24;
    }else if(coords.y>=1.){
      silver+=vec3(.335,.32,.243)*(.55+.45*seed);
      alpha+=.21;
    }
    silver+=vec3(2.35,1.68,.96)*milk;
  }
  vec3 rim=mix(vec3(.189,.396,.455),vec3(.939,.691,.36),smoothstep(-.33,.85,r.y));
  vec3 color=silver+rim*(edge+.73*flare);
  color+=vec3(4.87,3.84,2.24)*bar+vec3(.99,1.83,2.52)*cool*(1.-.72*night);
  if(p.y>1.64&&dot(r,sunDir)>.94&&sunPower.r>.01){
    color+=sunPower*pow(max(0.,dot(r,sunDir)),181.)*shadow(p,n);
  }
  return vec4(color,film*min(.96,alpha+.61*bar+.31*cool));
}
`,
    {
        sin: go,
        cos: aa,
        PI: dp,
        abs: As,
        hypot: J3
    } = Math,
    B1 = 15252850,
    p1 = 10975549,
    mp = 6373668,
    ef = 16773070,
    pp = 6631198,
    up = 4793625,
    vp = 15320720,
    Xl = 1649973,
    bp = 2314071,
    xp = 4990999,
    tf = e => e.at(12.68, 3.45, -13.275, w).at(0, .81, .465),
    Yc = e => tf(e).at(-.902, .133, -.026, -.191),
    nf = [16.63, 0, -24.07, -.664],
    of = [1.176, 0, 1.046, -2.244],
    af = [.023, .455, .078, .313],
    rf = e => e.at(0, 3.45).at(...nf).at(...of).at(...af);

function sf(e, t) {
    const n = e(new R2).at(t).pose.elements;
    return [n[12], n[14], n[0], n[2]].map(s => s.toFixed(7)).join(",")
}
const Ql = (e, t) => e(new R2).at(0, t).pose.elements[13].toFixed(7);

function Jl(e, t) {
    const n = e.compact ? 16 : 36,
        s = (o, i, c = 0) => {
            const l = o * q,
                f = h => Math.sign(h) * As(h) ** .61;
            return [(i * .095 + c) * f(aa(l)), (i * .045 + c) * f(go(l))]
        };

    function a(o, i, c, l = {}) {
        e.patch(o, i, n, c.length - 1, (f, h) => {
            const [d, m, p = 0] = c[Math.round(h * (c.length - 1))], [u, v] = s(f, d, p);
            return [u, m, v, .464 * f, .052 * h]
        }, l)
    }
    if (a("varnish", pp, [
            [.02, .001],
            [.79, .001],
            [.948, .007],
            [.997, .014],
            [1, .017]
        ], {
            rough: .42
        }), a("metal", p1, [
            [1, .017],
            [1, .02, 5e-4],
            [1, .021, -.003],
            [1, .015, -.004]
        ]), a("velvet", t ? vp : up, [
            [1, .018, -.004],
            [.93, .01, -.002],
            [.74, .008],
            [.002, .008]
        ]), !e.compact) {
        a("linen", 12686425, [
            [.979, .0108],
            [.979, .0113]
        ]);
        const o = 96;
        for (let i = 0; i < o; i++) {
            const [c, l] = s(i / o, .994), [f, h] = s((i + .6) / o, .994);
            e.at((c + f) / 2, .014, (l + h) / 2, Math.atan2(c - f, l - h)).box("linen", 12486480, 0, 0, 0, 63e-5, 54e-5, J3(c - f, l - h))
        }
    }
    if (!t) return;
    const r = e.at(0, .0085, 0, 0, -w);
    for (let o = -4; o <= 4; o++) r.at(0, -.011, 0, 0, 0, .275 * o).plane("metal", p1, 0, .011, 0, 88e-5, .024 - .0013 * As(o));
    r.rod("enamel", bp, [0, -.011, 0], [0, -.011, .0011], .004, 12);
    for (const o of y)
        for (const i of [-.008, .008]) r.plane("metal", p1, o * .046, i, 0, .035, 51e-5)
}

function gp(e) {
    Jl(e, !1), Jl(e.at(0, .021, -.045, 0, -1.36).at(0, .021, .045, 0, dp), !0);
    for (const a of y) {
        const r = e.at(.054 * a, .021, -.044);
        r.rod("metal", p1, [-.015, 0, 0], [.015, 0, 0], .0037, 8);
        for (const o of y) r.rod("metal", B1, [o * .006, 0, 0], [o * .008, 0, 0], .0041, 8)
    }
    e.box("metal", p1, 0, .014, .046, .031, .012, .004, .002), e.rod("metal", B1, [0, .014, .047], [0, .014, .05], .004, 10);
    const t = e.compact ? 14 : 36,
        n = e.compact ? 4 : 7,
        s = e.at(-.004, .019, 0, .073);
    for (const a of y) {
        const r = s.at(.033 * a, 0, 0, 0, 0, -.044 * a),
            o = .0261,
            i = .0197;
        r.patch("metal", B1, t, n, (l, f) => {
            const h = q * l,
                d = .00115 * aa(q * f);
            return [(o + d) * aa(h), .00114 * go(q * f), (i + d) * go(h), l * .144, f * .007]
        }, {
            rough: .178
        }), r.patch("glass", 13755870, t, e.compact ? 3 : 6, (l, f) => {
            const h = q * l,
                d = 1 - .994 * f;
            return [o * d * aa(h), .0032 * (1 - d * d), i * d * go(h), l * .144, f * .022]
        }, {
            alpha: .27,
            rough: .051
        }), r.tube("metal", B1, [
            [a * o, 0, 0],
            [.034 * a, 0, 0],
            [.034 * a, -.002, -.004]
        ], .0014, 5, 5), r.rod("metal", mp, [a * .034, -.005, -.004], [a * .034, .001, -.004], .00183, 6), r.ball("pottery", ef, -a * .028, -.004, .005, .0027, .004, .004, 7);
        const c = -.006 - .0016 * a;
        s.tube("metal", p1, [
            [.067 * a, -.004, -.004],
            [.059 * a, c, -.001],
            [.018 * a, c, .004 * a],
            [-.029 * a, c, .008 * a]
        ], 99e-5, e.compact ? 5 : 12, 5), s.tube("varnish", xp, [
            [-.028 * a, c, .008 * a],
            [-.049 * a, c, .01 * a],
            [-.059 * a, c + 7e-4, .014 * a]
        ], .00177, 7, 6)
    }
    s.tube("metal", B1, [
        [-.009, 0, .004],
        [-.005, .002, .008],
        [0, .002, .009],
        [.005, .002, .008],
        [.009, 0, .004]
    ], .0012, e.compact ? 6 : 12, 6)
}

function $s(e, t) {
    const n = Math.min(As(t - .033), As(t + .033)),
        s = Math.max(0, (e - .043) / .05) ** 3;
    return 34e-5 + .00146 * Math.exp(-n * 99) + 71e-5 * aa(47 * t) * s + 8e-4 * s + .0012 * (t / .095) ** 6
}

function yp(e) {
    const t = i0(43829);
    ((s, a, r, o) => {
        let i = 0;
        const c = [];
        for (let f = 0; f < o; f++) {
            const h = t() < .21 ? 1.8 : 1,
                d = t() < .17 ? .6 : 0,
                m = .8 + t() * .55,
                p = e.compact ? 6 : 9;
            for (let u = 0; u < p; u++) {
                const v = u / p,
                    b = q * v,
                    g = .49 * (1 - aa(b)) * h - d * Math.max(0, go(b * 2));
                c.push([s + r * (i + m * v + .29 * go(b) + .45 * g), a + r * (-g + .11 * go(.87 * (i + v))), 23e-5 + 14e-5 * (1 - aa(b + .2))])
            }
            i += m
        }
        const l = c.length - 1;
        e.patch("paper", Xl, l, 1, (f, h) => {
            const d = Math.round(f * l),
                m = c[Math.max(0, d - 1)],
                p = c[Math.min(l, d + 1)],
                u = p[0] - m[0],
                v = p[1] - m[1],
                b = (h - .5) * c[d][2] / Math.max(1e-5, J3(u, v)),
                g = c[d][0] + b * v,
                x = c[d][1] - b * u;
            return [g, $s(g, x) + 49e-5, x, g, x]
        })
    })(.017, .067, .0066, 7), e.patch("paper", Xl, 30, 1, (s, a) => {
        const r = .046 + .037 * go(5.7 * s),
            o = .069 + .0039 * aa(5.7 * s) + .004 * go(5.7 * s) + 57e-5 * a;
        return [r, $s(r, o) + 6e-4, o, r, o]
    })
}

function wp(e) {
    e.patch("paper", ef, e.compact ? 7 : 15, e.compact ? 15 : 30, (t, n) => {
        const s = (t - .5) * .186,
            a = (.5 - n) * .193;
        return [s, $s(s, a), a, s, a]
    }, {
        rough: .87,
        size: 0,
        ox: -10
    });
    for (const t of y) e.patch("paper", 12490607, 6, 1, (n, s) => {
        const a = (n - .5) * .154,
            r = t * (.084 + 7e-4 * s);
        return [a, $s(a, r) + 57e-5, r, a, r]
    });
    yp(e)
}

function Su(e) {
    const t = e.zone("study");
    wp(Yc(t).motion(72)), gp(tf(t).at(1.163, -.001, .013, .135))
}
const zp = sf(Yc, .093),
    kp = sf(rf, .001),
    qp = `
mat2 leafCurl(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void orbitPersonal(int actor,inout vec3 p,inout vec3 n,float clockTime,float t,float rise,float age){
  if(actor==72){
    bool loose=p.x<14.5;
    vec4 pivot=loose?vec4(${zp}):vec4(${kp});
    vec2 u=pivot.zw,v=vec2(-u.y,u.x);
    vec2 q=p.xz-pivot.xy;
    float x=dot(q,u),z=dot(q,v);
    float settle=smoothstep(-.42,1.82,age);
    float bend=smoothstep(loose?.15:.35,.91,rise)*(1.-smoothstep(-1.3,.68,age));
    float angle=bend*(loose?.71+.29*cos(.76*clockTime):2.09+.68*cos(.57*clockTime+2.31));
    angle+=loose?.21*settle:.09*settle;
    if(!loose&&x<-.001){
      // The opposite leaf remains bound along the left of the gutter.
      // Use its own hinge and a much smaller curl than the illustration.
      x+=.002;
      angle=bend*(.235+.107*cos(.68*clockTime+1.66))+.022*settle;
    }
    angle*=1.+.21*sin(.77*clockTime+12.*z)*bend;
    if(angle<.0001)return;
    // Use arc length along the page so the painted plate follows
    // the bound leaf around the fold.
    float k=angle/(loose?.186:.163);
    float height=p.y-(loose?${Ql(Yc,.001)}:${Ql(rf,.023)});
    float radius=1./k-height,theta=k*x;
    vec2 local=vec2(dot(n.xz,u),n.y);
    // Roll all the pigment through the same local angle. Its distance
    // from the neutral sheet survives even a turn through 180 degrees.
    p.xz+=u*(sin(theta)*radius-x);
    float chord=sin(.5*theta);
    p.y+=2.*chord*chord*radius;
    vec2 normal=leafCurl(theta)*local;
    n.xz+=u*(normal.x-local.x);
    n.y=normal.y;
    if(loose){
      float unbound=smoothstep(.28,.97,bend);
      p.y+=unbound*(.213+.019*cos(.88*clockTime));
      p.xz+=unbound*(v*(.064+.028*cos(.48*clockTime))+u*(.047*sin(.73*clockTime)));
      p.xz+=settle*(.019*u-.023*v);
    }
    return;
  }
  if(actor==73){
    // Flexible palm rachises and young fern blades unload from the
    // tips inward. The trunk, root and petioles stay pinned.
    if(rise<=.001)return;
    bool palm=p.y>4.67;
    float side=p.x<16.6?1.:-1.;
    vec2 stem=palm?vec2(side>0.?13.52:19.61,-27.27):
      p.z> -24.?vec2(19.878,-19.584):vec2(side>0.?13.284:19.826,-26.76);
    vec2 arm=p.xz-stem;
    float r=length(arm),s=palm?1.45:.44;
    float f=clamp((r-(palm?.29:.073))/s,0.,1.);
    float release=smoothstep(.08,.97,rise);
    float h=release*(.122+.019*cos(clockTime*.86+side+1.22*arm.y));
    float dy=h*s*f*f;
    n=normalize(n-vec3(arm.x,0.,arm.y)*n.y*(2.*h*f/max(r,.02)));
    p.y+=dy;
    p.xz-=arm*(.118*h*f*f);
    return;
  }
  // Each blossom has a single encoded seed, including the pollen
  // and all five petals. The last flower lands beside the fallen fruit.
  float i=round(finish.w*255.)-180.;
  bool branch=i>8.5,pot=i>4.5;
  float a=i*2.399963+.37;
  vec3 anchor=branch?vec3(18.785,4.572,-19.229):
    pot?vec3(19.425,3.969,-18.813)+.292*vec3(sin(a),0.,cos(a)):
        vec3(18.984,3.452,-19.362)+vec3(.283*sin(a),0.,.222*cos(a));
  float flight=smoothstep(10.+i*.71,15.+i*.71,t)*max(smoothstep(.08,.96,rise),smoothstep(-7.,-5.,age));
  float lag=sin(i*1.7);
  float landed=smoothstep(-.97+lag*.21,2.22+lag*.48,age);
  float air=flight*(1.-landed);
  if(air+landed<.00001)return;
  float phase=clockTime*(.38+.057*lag)+a;
  p-=anchor;
  float unbound=smoothstep(.07,.52,air);
  mat2 turn=leafCurl(air*(1.94*lag+.64*cos(phase))+.5*landed);
  mat2 tilt=leafCurl(unbound*(1.08+.91*sin(phase)));
  p.xz=turn*p.xz;n.xz=turn*n.xz;
  p.xy=tilt*p.xy;n.xy=tilt*n.xy;
  p+=anchor;
  p.y+=air*(.87+.28*lag+.086*sin(phase));
  p.xz+=air*(vec2(-.31,-.206)+.13*vec2(cos(phase),sin(phase)));
  if(branch)p+=landed*vec3(-.194,-1.119,-.054);
  else if(!pot)p.xz+=landed*vec2(-.104+.054*lag,-.118+.063*cos(a));
}
`,
    {
        sin: oe,
        cos: le,
        abs: $1,
        sqrt: Mp,
        max: cf,
        exp: Lp,
        PI: Nn
    } = Math,
    Wo = 9655866,
    ei = 11629899,
    ao = 4598052,
    ft = 11302723,
    We = 15384182,
    lf = 3176047,
    ma = 2116945,
    Tp = 9846579,
    rs = 14063954,
    Va = 15588032,
    $a = 16446175,
    ss = 1841434,
    ra = 14276294,
    re = (e, t, n) => e.compact ? t : n,
    ro = e => Lp(-e * e),
    pa = (e, t, n) => [e * oe(n), t, -e * le(n)],
    e2 = e => Math.sign(e) * $1(e) ** .52;

function ff(e, t, n, s, a, r, o, i = () => 0, c = !1) {
    const l = o.length - 1,
        f = o[0][0],
        h = (m, p) => {
            const u = s + (a - s) * m,
                [v, b, g = 0] = o[p];
            return [v, b + g * i(m), u]
        },
        d = [0];
    for (let m = 0; m < l; m++) d.push(d[m] + Math.hypot(o[m][0] - o[m + 1][0], o[m][1] - o[m + 1][1]));
    if (e.patch(t, n, r, l, (m, p) => {
            const u = Math.round(l * p),
                [v, b, g] = h(m, u);
            return [...pa(v, b, g), g * f, d[u]]
        }), !!c)
        for (const m of [0, 1]) {
            let p = 0,
                u = 0;
            for (let v = 0; v < l; v++) {
                const [b, g] = h(m, v);
                p += b / l, u += g / l
            }
            e.patch(t, n, l, 1, (v, b) => {
                const [g, x, k] = h(m, Math.round(l * (m ? 1 - v : v)));
                return [...pa(b ? p : g, b ? u : x, k), b ? p : g, b ? u : x]
            })
        }
}

function hf(e, t, n, s, a) {
    const r = t ? 1.85 : .493,
        o = t ? 1.105 : .926,
        i = t ? .362 : .305,
        c = u => -i * Math.pow($1(2 * u - 1), t ? 3.1 : 2.4),
        l = re(e, 3, 6) * s,
        f = (u, v, b, g = !1) => ff(e, u, v, -n, n, s * 2, b, c, g);
    f("varnish", Wo, [
        [r - .065, .142],
        [r - .065, o - .035, 1],
        [r - .052, o - .009, 1],
        [r - .016, o, 1],
        [r - .002, o - .009, 1],
        [r, o - .036, 1],
        [r, .14],
        [r - .065, .142]
    ], !0);
    for (const u of [.044, .067]) f("metal", u < .05 ? We : ft, [
        [r - .001, o - u, 1],
        [r + .004, o - u, 1],
        [r + .004, o - u - .009, 1],
        [r - .001, o - u - .009, 1]
    ]);
    f("varnish", ei, [
        [r - .024, .223],
        [r + .003, .218],
        [r + .003, .153],
        [r - .032, .145]
    ]), f("metal", We, [
        [r, .187],
        [r + .005, .185],
        [r + .005, .173],
        [r, .171]
    ]);
    for (let u = 1; u < s; u++) {
        const v = u / s,
            b = n * (2 * v - 1),
            g = e.at(0, 0, 0, -b),
            x = o + c(v) - .122;
        g.box("metal", ft, 0, (x + .254) * .5, -r, .007, x - .254, .004), e.compact || g.at(0, x, -r, 0, 0, Nn / 4).box("metal", We, 0, 0, 0, .018, .018, .004)
    }
    const h = e.compact ? [
            [-.153, .314, 0, .012],
            [-.169, .421, 0, .02],
            [-.136, o - .076, 1, .032],
            [-.106, o - .034, 1, .014],
            [-.048, o - .033, 1, 0]
        ] : [
            [-.115, .309, 0, 0],
            [-.163, .388, 0, .013],
            [-.168, .421, 0, .025],
            [-.158, .463, 0, .029],
            [-.152, o * .63, .43, .042],
            [-.139, o - .104, 1, .037],
            [-.131, o - .066, 1, .027],
            [-.113, o - .04, 1, .014],
            [-.093, o - .027, 1, .005],
            [-.065, o - .028, 1, 0],
            [-.045, o - .043, 1, 0]
        ],
        d = h.length - 1,
        m = (u, v) => {
            const b = (u * 2 - 1) * (n + .002),
                [g, x, k, S] = h[Math.round(v * d)],
                L = u * s,
                z = $1(oe(Nn * L)) ** .56,
                T = 1 + .091 * oe(L * 2.5 + v * .6) + .084 * le(v * 14.4 + 3 * L),
                P = ro((u - .5) * 2.4),
                M = r + g - S * z * T,
                j = x + c(u) * k + .007 * z * k + .002 * oe(b * 53) * P;
            return [...pa(M, j, b), b * r, j]
        };
    e.patch("velvet", a, l, d, m, {
        size: .53
    });
    for (const u of [0, 1])
        if (e.patch("velvet", a, d, 1, (v, b) => {
                const g = u ? 1 - v : v,
                    x = m(u, g);
                return b ? [...pa(r - .046, x[1], (u ? 1 : -1) * (n + .002)), .18, x[1]] : x
            }), !e.compact) {
            const v = h.map((b, g) => m(u, g / d).slice(0, 3));
            e.tube("velvet", a, v, .0056, 13, 5)
        } const p = Array.from({
        length: l + 1
    }, (u, v) => m(v / l, (d - 1) / d).slice(0, 3));
    e.tube("linen", t ? 13480311 : 12747339, p, .005, l, 4)
}

function dc(e, t) {
    for (let n = -5; n <= 5; n++) {
        const s = e.at(0, 0, 0, 0, 0, n * .266),
            a = n % 2 ? .77 : 1;
        s.patch("metal", n % 2 ? ft : We, 1, 1, (r, o) => {
            const i = t * (.071 + o * (a - .071));
            return [(r - .5) * i * .122, i, .002, i * r, i]
        })
    }
    e.rod("metal", We, [0, 0, -.001], [0, 0, .005], t * .139, 12)
}

function Sp(e) {
    const n = re(e, 22, 47),
        s = 1.094 - .002,
        a = (o, i, c) => ff(e, o, i, -s, s, n, c, void 0, o !== "metal");
    a("varnish", ao, [
        [1.148, 0],
        [1.148, .083],
        [1.799, .083],
        [1.799, 0],
        [1.148, 0]
    ]), a("metal", ft, [
        [1.144, .011],
        [1.144, .065],
        [1.802, .065],
        [1.802, .011],
        [1.144, .011]
    ]), a("varnish", Wo, [
        [1.097, .084],
        [1.076, .105],
        [1.076, .28],
        [1.091, .293],
        [1.827, .293],
        [1.846, .268],
        [1.846, .095],
        [1.097, .084]
    ]), a("metal", We, [
        [1.073, .1],
        [1.073, .119],
        [1.082, .119],
        [1.082, .1],
        [1.073, .1]
    ]), hf(e, !0, 1.094, 21, lf);
    for (let o = 0; o < 4; o++) {
        const i = -1.03 + o * 1.03 * .5,
            c = i + (1.094 - .064) * .5,
            l = [3106143, 3765096, 3371113, 3569006][o],
            f = e.at(0, 0, 0, -(i + c) * .5),
            h = (c - i) * .5,
            d = re(e, 8, 16),
            m = [
                [1.11, .282],
                [1.075, .293],
                [1.055, .322],
                [1.051, .393],
                [1.074, .431],
                [1.12, .447],
                [1.268, .457],
                [1.466, .457],
                [1.585, .449],
                [1.698, .433],
                [1.733, .391],
                [1.739, .286],
                [1.11, .282]
            ],
            p = m.length - 1,
            u = (b, g) => {
                const [x, k] = m[Math.round(g * p)], S = oe(Nn * b), L = .019 * ro((x - 1.354) / .153) * S * S * (o === 1 ? 1 : .43), z = .004 * oe(51 * b + 19 * x) * ro((x - 1.095) / .152), T = k > .39, P = T ? k - L - .016 * (1 - S) ** 5 + z : k, M = (2 * b - 1) * (h - (T ? .002 : .001));
                return [...pa(x, P, M), M * x, x + k]
            };
        f.patch("velvet", l, d, p, u);
        for (const b of [0, 1]) f.patch("velvet", l, p, 1, (g, x) => {
            const k = u(b, b ? 1 - g : g);
            return x ? [...pa(1.377, .353, (b ? 1 : -1) * (h - .001)), 0, 0] : k
        });
        const v = Array.from({
            length: d + 1
        }, (b, g) => u(g / d, 4 / p).slice(0, 3));
        f.tube("velvet", 5674377, v, .006, d, 5), dc(f.at(0, .142, -1.065), .108)
    }
    for (const o of y) {
        const i = e.at(0, 0, 0, -o * 1.068);
        i.box("varnish", Wo, 0, .447, -1.384, .117, .431, .616, .036), i.box("metal", We, 0, .632, -1.384, .12, .012, .614, .005), i.box("velvet", ma, 0, .676, -1.385, .133, .081, .612, .035), i.box("metal", ft, 0, .393, -1.075, .016, .314, .005);
        const c = i.at(.059 * o, .354, -1.383, w * o);
        dc(c, .165);
        for (const [l, f] of [
                [-.031, .473],
                [.197, .229]
            ]) c.box("metal", ft, 0, l, 0, f, .005, .002)
    }
    const r = 10;
    for (let o = 0; o < r; o++) {
        const i = 1.094 * (2 * (o + .5) / r - 1);
        e.at(0, 0, 0, -i).block(0, -1.44, .405, .795, -.08, 1.19)
    }
}

function t2(e, t, n, s, a) {
    const r = re(e, 8, 22),
        o = (c, l, f) => {
            const h = c * (2 * l - 1),
                d = 2 * f - 1,
                m = cf(0, (1 - h ** 4) * (1 - d ** 4)) ** .39,
                p = Mp(h * h + d * d),
                u = .005 * le(Math.atan2(d, h) * 13 + p * 1.23) * ro((p - .16) / .21) + .011 * oe(34 * h + 17 * d) * ro(($1(d) - 1) / .193) * h * h,
                v = .098 * m - .041 * ro(7 * p) + m * u;
            return [n * h * (.477 + .031 * d * d), s * d * (.465 + .038 * h * h), c * v, l * n, f * s]
        };
    for (const c of y) e.patch("velvet", t, r, r, (l, f) => o(c, l, f)), e.ball("velvet", a, 0, 0, c * .063, .016, .016, .008, re(e, 6, 12));
    const i = [];
    for (let c = 0; c < 4; c++)
        for (let l = 0; l < 5; l++) {
            const f = l * .2;
            i.push(o(1, [f, 1, 1 - f, 0][c], [0, f, 1, 1 - f][c]).slice(0, 3))
        }
    e.tube("linen", a, i, .0053, re(e, 20, 52), 5, !0)
}

function n2(e, t) {
    const n = re(e, 22, 42);
    e.lathe("varnish", ao, 0, 0, 0, [
        [.408, 0],
        [.409, .077],
        [.39, .109],
        [.466, .13],
        [.471, .15],
        [.458, .276],
        [.433, .306],
        [.002, .306]
    ], n), e.lathe("metal", We, 0, 0, 0, [
        [.408, .029],
        [.413, .031],
        [.413, .049],
        [.408, .051]
    ], n), e.lathe("metal", ft, 0, 0, 0, [
        [.461, .153],
        [.47, .155],
        [.47, .172],
        [.458, .173]
    ], n), hf(e, !1, 2.06, 13, t);
    const s = [
            [.01, .291],
            [.86, .291],
            [.958, .302],
            [1, .339],
            [1, .398],
            [.963, .431],
            [.86, .449],
            [.59, .456],
            [.282, .446],
            [.091, .437],
            [.017, .428],
            [0, .428]
        ],
        a = s.length - 1,
        r = (o, i) => {
            const c = q * o,
                [l, f] = s[Math.round(i * a)],
                h = .367 * e2(oe(c)) * l,
                d = .086 + .376 * e2(le(c)) * l,
                m = .0045 * oe(13 * c + l * 7) * ro((l - .89) / .229);
            return [h, f + m, d, h, d]
        };
    e.patch("velvet", t, n, a, r), e.patch("velvet", rs, n, re(e, 4, 6), (o, i) => {
        const [c, l, f] = r(o, 5 / a), h = q * o, d = oe(h) * $1(oe(h)) ** .48, m = le(h) * $1(le(h)) ** .48, p = (82e-5 + .0045 * le(i * q)) / Math.hypot(d, m);
        return [c + p * d, l + .001 + .0045 * oe(i * q), f + p * m, 2.55 * o, .028 * i]
    }), e.ball("velvet", t, 0, .432, .086, .014, .006, .014, 8), dc(e.at(0, .178, .467), .094), e.block(0, 0, .658, .919, -.12, 1), e.block(0, 0, .962, .513, -.12, 1)
}
const df = 3.45,
    sa = .552,
    mf = nf,
    pf = [-.053, sa, -.023, .089],
    uf = [-.423, .0209, .087, .372, 0, -w - .063],
    cr = [-.472, 0, -.179, 2.46],
    u1 = [
        [.012, -.012, .012],
        [-.005, .019, .0075],
        [.019, .012, .005]
    ];

function U1(e, t, n, ...s) {
    for (const [a, r, o, i, , c = 0] of [...s, mf]) {
        const l = e * le(c) - t * oe(c);
        t = r + e * oe(c) + t * le(c), e = a + l * le(i) + n * oe(i), n = o + n * le(i) - l * oe(i)
    }
    return [e, t + df, n].map(a => a.toFixed(7)).join(",")
}
const Or = e => U1(u1[e][0], sa + .052, u1[e][1], cr),
    Pp = `
mat2 teaTurn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}

vec2 teaFlight(int actor,float time,float rise,float age){
  bool spoon=actor==61;
  float i=float(actor-62);
  float lead=spoon?10.8:actor==60?13.6:14.5+1.26*i;
  float lag=spoon?1.05:actor==60?.39:.17*i;
  float flight=smoothstep(lead,lead+7.,time)*smoothstep(0.,.86,rise)
    *(1.-smoothstep(-3.84+lag,-.57+.44*lag,age));
  return vec2(flight,(time-lead)*(.36+.033*i)+1.91*i);
}

// Radius, height gained, stretch along the vertical. The two transverse
// axes contract in response, preserving volume through separation.
vec3 teaBead(int actor,vec2 travel){
  float r=actor==62?${u1[0][2]}:actor==63?${u1[1][2]}:${u1[2][2]};
  float neck=smoothstep(0.,.064,travel.x)*(1.-smoothstep(.103,.242,travel.x));
  float stretch=1.+.42*neck+.076*travel.x*sin(5.4*travel.y);
  float h=travel.x*(.249-.067*float(actor-62)+.011*sin(travel.y));
  return vec3(r,h,stretch);
}

void orbitTea(int actor,inout vec3 p,inout vec3 n,float time,float rise,float age){
  bool spoon=actor==61;
  bool coffeeSurface=spoon&&int(round(finish.x*255.))==28;
  bool escaped=age> -4.&&(actor==64||coffeeSurface);
  if(!escaped&&(rise<=0.||age>=0.))return;
  vec2 travel=teaFlight(actor,time,rise,age);
  float flight=travel.x,phase=travel.y;
  if(flight<=0.&&!escaped)return;
  vec3 cup=vec3(${U1(0,sa,0,cr)});
  if(coffeeSurface){
    // The liquid and the spoon share one draw. Each bead pulls a tiny
    // peak from the surface. Its exposed cap removes an equal volume
    // from the cup, about two millimetres at full suspension.
    vec2 slope=vec2(0.);
    for(int j=0;j<3;j++){
      vec3 origin=j==0?vec3(${Or(0)}):j==1?vec3(${Or(1)}):vec3(${Or(2)});
      vec3 bead=teaBead(62+j,teaFlight(62+j,time,rise,age));
      float r=bead.x,h=r*bead.z;
      float outOfCup=smoothstep(-h,h,bead.y-r-.0007);
      if(j==2)outOfCup=max(outOfCup,smoothstep(-4.,-2.95,age));
      vec2 delta=p.xz-origin.xz;
      float k=.73/(r*r);
      float peak=1.53*r*outOfCup*(1.-outOfCup)*exp(-k*dot(delta,delta));
      p.y+=peak-4.*r*r*r*outOfCup/(3.*.038*.038);
      slope+=delta*(2.*k*peak);
    }
    // A pair of small capillary rings dissipate against the glaze.
    if(age> -1.61&&age<2.1){
      vec2 d=p.xz-cup.xz;
      float radius=length(d);
      float wave=.00142*smoothstep(-1.61,-.99,age)*(1.-smoothstep(-.82,2.1,age));
      float a=radius*292.-age*10.4;
      p.y+=wave*sin(a);
      slope-=wave*292.*cos(a)*d/max(.003,radius);
    }
    n=normalize(n+vec3(slope.x,0.,slope.y));
    return;
  }
  if(actor>=62){
    vec3 bead=teaBead(actor,travel);
    // The smallest bead misses the cup. Spread it along the slope of
    // the saucer after contact, keeping the same volume as it settles.
    bool spilled=actor==64&&escaped;
    float land=spilled?smoothstep(-2.77,-1.81,age):0.;
    bead.z*=1.-.65*smoothstep(.91,1.,land);
    float width=inversesqrt(bead.z),i=float(actor-62);
    vec3 shape=vec3(width,bead.z,width);
    p+=bead.x*n*(shape-1.);
    n=normalize(n/shape);
    vec2 drift=smoothstep(.35,.95,flight)*vec2(.083-.036*i+.014*sin(.76*phase),
      .031+.017*i+.011*cos(phase));
    if(spilled){
      vec3 start=vec3(${Or(2)})-vec3(0.,bead.x+.0007,0.);
      vec3 saucer=vec3(${U1(-.035,sa+.01394,-.051,cr)});
      p.xz+=mix(drift,saucer.xz-start.xz,smoothstep(-4.,-2.95,age));
      vec2 pos=p.xz-cup.xz;
      float gradient=.409*land;
      p.y+=mix(bead.y,saucer.y-start.y,land)+gradient*(length(pos)-length(saucer.xz-cup.xz));
      n.xz-=gradient*n.y*pos/max(.001,length(pos));
      n=normalize(n);
    }else{
      p.y+=bead.y;
      p.xz+=drift;
    }
    return;
  }
  // The bowl must clear the porcelain lip before the handle can turn.
  // Only the captured ivory queen moves. All occupied squares stay put.
  vec3 centre=spoon?vec3(${U1(-.027,sa+.072,-.011,cr)})
                   :vec3(${U1(0,.034,0,uf,pf)});
  float freeTurn=smoothstep(spoon?.279:.04,.93,flight);
  mat2 tip=teaTurn(freeTurn*(spoon?.38+.24*sin(phase):.875+.41*cos(.71*phase)));
  mat2 yaw=teaTurn(freeTurn*(spoon?.72+.53*sin(.69*phase):.44*sin(phase)));
  p-=centre;
  p.xy=tip*p.xy;
  n.xy=tip*n.xy;
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p+=centre;
  p.y+=flight*(spoon?.283+.018*cos(phase):.21+.024*sin(.93*phase));
  p.xz+=freeTurn*(spoon?vec2(-.079+.014*sin(phase),-.051+.021*cos(phase)):
                       vec2(-.068+.016*cos(phase),-.066+.022*sin(.68*phase)));
}
`,
    jp = `
vec4 orbitCoffee(vec3 N,vec3 V,vec3 sunDir,float night,vec3 reflected,vec3 color){
  vec3 R=reflect(-V,N);
  float facing=clamp(dot(V,N),0.,1.);
  float edge=pow(1.-facing,3.);
  // Refraction shortens the path at the rim, letting copper light
  // through the espresso there. A small inverted caustic faces the sun.
  vec3 q=refract(-V,N,.75);
  vec3 attenuation=exp(vec3(-2.4,-4.4,-7.7)*abs(dot(q,N)));
  float focus=pow(max(0.,dot(-R,sunDir)),38.)*(1.-night);
  float glint=pow(max(0.,dot(R,sunDir)),107.)*(1.-night);
  vec3 transmitted=attenuation*(.16+.18*(1.-night)+5.7*focus);
  vec3 silver=reflected*(.026+.78*edge)+glint*vec3(3.7,2.3,1.2);
  return vec4(color+transmitted+silver,.92+.07*edge);
}
`;

function Rp(e) {
    const t = re(e, 29, 64),
        n = (s, a, r, o = .827, i = .608) => {
            const c = r.length - 1;
            e.patch(s, a, t, c, (l, f) => {
                const [h, d] = r[Math.round(f * c)];
                return [o * h * oe(q * l), d, i * h * le(q * l), l * Nn * (o + i), d]
            })
        };
    n("varnish", ao, [
        [1, 0],
        [1, .033],
        [.962, .044],
        [.923, .068],
        [.85, .087],
        [.006, .087]
    ], .657, .415), n("metal", ft, [
        [1, .017],
        [1.006, .019],
        [1.006, .028],
        [1, .031]
    ], .657, .415);
    for (const s of y) {
        const a = e.at(.324 * s),
            r = re(e, 12, 25);
        a.lathe("varnish", Wo, 0, 0, 0, [
            [.186, .082],
            [.186, .111],
            [.123, .143],
            [.113, .198],
            [.099, .354],
            [.118, .381],
            [.188, .417],
            [.22, .46],
            [.218, .485]
        ], r), a.lathe("metal", We, 0, 0, 0, [
            [.184, .084],
            [.189, .089],
            [.189, .103],
            [.183, .106]
        ], r), a.lathe("metal", ft, 0, 0, 0, [
            [.119, .143],
            [.129, .143],
            [.129, .156],
            [.116, .162]
        ], r), a.lathe("metal", We, 0, 0, 0, [
            [.106, .365],
            [.122, .37],
            [.122, .38],
            [.119, .382]
        ], r);
        for (let o = 0; o < 12; o++) a.at(0, 0, 0, o * q / 12).rod("metal", We, [0, .154, .113], [0, .372, .098], .008, 5)
    }
    n("varnish", ei, [
        [.001, .445],
        [.866, .445],
        [.907, .47],
        [.972, .48],
        [.974, .522],
        [.001, .522]
    ]), n("metal", ft, [
        [.957, .483],
        [.99, .491],
        [1, .515],
        [1, .532],
        [.986, .542],
        [.971, .542]
    ]), n("metal", We, [
        [.983, .487],
        [.994, .488],
        [.994, .497],
        [.991, .5]
    ]), n("granite", Va, [
        [.981, .523],
        [.981, .541],
        [.967, .552]
    ]), e.patch("granite", Va, t, 1, (s, a) => {
        const r = (1 - a) * .8 * oe(q * s),
            o = (1 - a) * .588 * le(q * s);
        return [r, sa, o, r, -o]
    }, {
        rough: .156,
        size: .91
    });
    for (const [s, a, r] of [
            [.944, .014, ao],
            [.93, .006, We],
            [.902, .005, ft]
        ]) n(r === ao ? "enamel" : "metal", r, [
        [s, .5527],
        [s - a, .5527]
    ]);
    e.block(0, 0, .663, 1.189, -.08, .89), e.block(0, 0, 1.203, .973, -.08, .89), e.block(0, 0, 1.508, .643, -.08, .89), e.block(0, 0, 1.648, .303, -.08, .89)
}

function Ap(e, t) {
    const n = [
        [.021, 0, .013, .013, 0],
        [.031, -.001, .012, .012, 0],
        [.043, -.004, .008, .012, 0],
        [.054, -.006, .008, .012, -.34],
        [.062, -.004, .009, .011, -.9],
        [.064, .004, .009, .009, -1.55],
        [.061, .013, .006, .007, -2.17],
        [.055, .019, .005, .006, -2.29],
        [.053, .021, .004, .004, -2.3],
        [.052, .022, 1e-4, .001, -2.3]
    ];
    e.patch("pottery", t, re(e, 6, 12), n.length - 1, (s, a) => {
        const [r, o, i, c, l] = n[Math.round((n.length - 1) * a)], f = q * s;
        return [i * oe(f), r + c * le(f) * oe(l), o + c * le(f) * le(l), s * .073, a * .083]
    });
    for (const s of y) e.rod("pottery", t, [s * .004, .067, -.004], [s * .006, .079, -.008], .0035, 6, 5e-4), e.ball("metal", We, s * .0087, .065, .005, .0013, .0015, .0015, 5);
    if (!e.compact)
        for (let s = 0; s < 7; s++) {
            const a = .034 + .005 * s;
            e.rod("pottery", t, [0, a, -.01], [0, a - .004, -.019 - .003 * oe(s * .52)], .0035, 5, .0013)
        }
}

function Si(e, t, n) {
    const s = n ? 16245689 : 3746086,
        a = t === "P",
        r = e.compact,
        o = a ? .016 : .02,
        i = {
            K: .074,
            Q: .067,
            B: .057,
            R: .049,
            P: .033
        } [t] ?? .022,
        c = r ? [
            [.931 * o, 0],
            [o, .007],
            [.684 * o, .015]
        ] : [
            [0, 0],
            [.91 * o, 0],
            [o, .002],
            [o, .007],
            [.91 * o, .009],
            [.72 * o, .012],
            [.692 * o, .015]
        ];
    r && t === "Q" && c.unshift([0, 0]);
    const l = re(e, 7, a ? 12 : 16),
        f = t === "N" ? [] : [
            [.356 * o, i * .711],
            [.355 * o, i - .007],
            [.697 * o, i - .004],
            [.71 * o, i - .001],
            [.54 * o, i]
        ];
    if (a) f.push([.008, .034], [.011, .04], [.01, .046], [.006, .05], [0, .051]);
    else if (t === "B") f.push([.012, .062], [.01, .069], [.0028, .078], [.0036, .081], [0, .084]), e.at(0, .068, .0092, 0, 0, .58).box("metal", ft, 0, 0, 0, .0014, .014, .002);
    else if (t === "R") {
        f.push([.016, .05], [.016, .061], [.01, .061], [.01, .057], [0, .057]);
        for (let h = 0; h < 6; h++) e.at(0, 0, 0, h * q / 6).box("pottery", s, 0, .064, .012, .007, .007, .006)
    } else if (t === "K") f.push([.013, .079], [.009, .085], [0, .086]), e.box("pottery", s, 0, .095, 0, .005, .022, .005), e.box("pottery", s, 0, .098, 0, .015, .0045, .005);
    else if (t === "Q") {
        f.push([.011, .073], [.014, .08], [.011, .08], [0, .076]), e.ball("pottery", s, 0, .081, 0, .006, .007, .006, 8);
        for (let h = 0; h < 8; h++) e.at(0, 0, 0, h * q / 8).rod("pottery", s, [0, .079, .012], [0, .085, .014], .0025, 5, 5e-4)
    } else f.push([.013, .022]), Ap(e, s);
    e.lathe("pottery", s, 0, 0, 0, [...c, ...f], l, {
        rough: .224
    }), r || e.rod("metal", ft, [0, .003, 0], [0, .0045, 0], o + 3e-4, l)
}

function $p(e) {
    e.box("varnish", Wo, 0, .013, 0, .529, .026, .529, .006), e.box("varnish", ao, 0, .027, 0, .491, .005, .491, .002);
    for (let a = 0; a < 4; a++) {
        const r = e.at(0, 0, 0, w * a);
        r.box("metal", We, 0, .03, .238, .479, .001, .003), r.box("varnish", ei, 0, .028, .25, .513, .004, .009), r.rod("metal", ft, [.252, .025, .252], [.252, .031, .252], .006, 8)
    }
    const n = ["R.BbK..R", "PPPP.PPP", "..N.....", "..B.P...", "....N...", "..np....", "ppp..ppp", "r..qkbnr"],
        s = .058;
    for (let a = 0; a < 8; a++)
        for (let r = 0; r < 8; r++) {
            const o = (r - 3.5) * s,
                i = (3.5 - a) * s,
                c = (r + a) % 2;
            e.at(o, .03, i, 0, -w).plane(c ? "pottery" : "varnish", c ? 15059100 : 7030062, 0, 0, 0, s, s, {
                rough: .254,
                ox: o,
                oy: i
            });
            const l = n[a][r];
            if (l === ".") continue;
            const f = l.toUpperCase(),
                h = l === f,
                d = r * 53.7 + a * 178.1,
                m = (h ? Nn : 0) + .158 * le(d);
            Si(e.at(o + .003 * oe(d), .0301, i + .003 * le(d * .71), m), f, h)
        }
    Si(e.motion(60).at(...uf), "Q", !0), Si(e.at(.091, 0, -.328, .133), "P", !1)
}

function Cp(e) {
    e.box("varnish", Wo, 0, .055, 0, .2, .108, .058, e.compact ? 0 : .007), e.box("varnish", ao, 0, .004, 0, .206, .008, .063);
    for (const t of y) {
        const n = e.at(t * .047, .056, .03),
            s = re(e, 12, 23);
        n.rod("metal", We, [0, 0, -.002], [0, 0, .005], .045, s, .044), n.rod("pottery", Va, [0, 0, .005], [0, 0, .006], .039, s);
        const a = t > 0 ? .006 : .015;
        n.rod("metal", ft, [0, .051, -.03], [0, .052 + a, -.03], .005, 6), n.rod("metal", We, [0, .052 + a, -.03], [0, .056 + a, -.03], .012, 7);
        for (let r = 0; r < 12; r++) n.at(0, 0, 0, 0, 0, r * q / 12).plane("paper", ss, 0, .032, .0065, r % 3 ? .0014 : .0038, .006);
        n.at(0, 0, 0, 0, 0, t * .921).box("enamel", ss, 0, .012, .007, .0018, .037, .001), n.at(0, 0, 0, 0, 0, -2.16).box("enamel", ss, 0, .009, .008, .003, .026, .001), e.compact || n.rod("metal", ft, [0, 0, .007], [0, 0, .01], .0032, 8)
    }
}

function o2(e, t) {
    const n = re(e, 12, 28),
        s = t ? ma : $a;
    e.lathe("pottery", $a, 0, 0, 0, [
        [.03, 0],
        [.063, .004],
        [.082, .014],
        [.082, .018],
        [.072, .017],
        [.05, .008],
        [.033, .007],
        [0, .007]
    ], n), e.lathe("metal", We, 0, 0, 0, [
        [.081, .014],
        [.083, .015],
        [.083, .018],
        [.081, .019]
    ], n), e.lathe("pottery", ma, 0, 0, 0, [
        [.079, .0187],
        [.076, .0182],
        [.075, .0178]
    ], n), e.lathe("pottery", s, 0, 0, 0, [
        [.022, .007],
        [.027, .008],
        [.027, .014],
        [.036, .02],
        [.042, .034],
        [.045, .068],
        [.045, .077],
        [.043, .078],
        [.041, .076],
        [.04, .069],
        [.037, .036],
        [.027, .022],
        [0, .017]
    ], n), e.lathe("metal", We, 0, 0, 0, [
        [.045, .073],
        [.0456, .076],
        [.044, .079],
        [.041, .079],
        [.041, .076]
    ], n), e.rod("metal", We, [0, .01, 0], [0, .013, 0], .0275, n), e.lathe("pottery", t ? $a : lf, 0, 0, 0, [
        [.0444, .054],
        [.0449, .061]
    ], n), e.tube("pottery", s, [
        [.04, .067, 0],
        [.061, .066, 0],
        [.068, .06, 0],
        [.064, .045, 0],
        [.037, .026, 0]
    ], .0047, re(e, 9, 17), 6);
    const a = t ? .024 : .052,
        r = t ? .031 : .039,
        o = t ? e : e.motion(61);
    if (t) e.lathe("pottery", 4136979, 0, 0, 0, [
        [r, a + .002],
        [r - .002, a],
        [0, a]
    ], n, {
        rough: .081
    });
    else {
        const i = re(e, 7, 15);
        o.patch("pottery", 4136979, n, i, (c, l) => {
            const f = l === 0 ? r : (r - .002) * (1 - .999 * (l * i - 1) / (i - 1));
            return [f * oe(q * c), a + (l === 0 ? .002 : 0), f * le(q * c), c * .241, l * r]
        }, {
            rough: .081
        })
    }
    if (o.lathe("pottery", 12023865, 0, 0, 0, [
            [r, a + .0024],
            [r - .0018, a + 5e-4]
        ], n, {
            rough: .259
        }), t) e.patch("pottery", 8734768, n, 1, (i, c) => {
        const l = 1.421 + i * 3.127,
            f = .044 + .0013 * le(l * 11) + .002 * c;
        return [...pa(.0369 + .091 * (f - .036), f, l), i * .139, f]
    });
    else {
        const i = o.at(.006, .031, .003, -.419),
            c = [
                [0, -.0048],
                [.36, -.00393],
                [.71, -.00132],
                [.948, .00186],
                [1, .00285],
                [.995, .00355],
                [.928, .0026],
                [.671, -69e-5],
                [.323, -.00294],
                [0, -.00378]
            ];
        i.at(0, 0, 0, 0, 0, -.34).patch("chrome", ra, re(e, 10, 26), c.length - 1, (f, h) => {
            const [d, m] = c[Math.round(h * (c.length - 1))];
            return [.018 * d * oe(q * f), m, .011 * d * le(q * f), f * .093, h * .042]
        });
        const l = [
            [-.013, .004, 3e-4],
            [-.014, .0059, .0024],
            [-.016, .0086, .0025],
            [-.021, .014, .0019],
            [-.033, .03, .0017],
            [-.061, .07, .002],
            [-.073, .087, .0027],
            [-.079, .095, .0044],
            [-.0837, .1023, .0045],
            [-.086, .105, .0036],
            [-.087, .106, 1e-4]
        ];
        i.patch("chrome", ra, re(e, 8, 14), l.length - 1, (f, h) => {
            const [d, m, p] = l[Math.round(h * (l.length - 1))], u = oe(q * f) * Math.min(.0012, p);
            return [d + .814 * u, m + .581 * u, p * le(q * f), f * .021, h * .134]
        });
        for (const [f, [h, d, m]] of u1.entries()) e.motion(62 + f).ball("glass", 7419925, h, a - m - 7e-4, d, m, m, m, re(e, 7, 17 - f * 2), {
            fx: 157,
            rough: .068
        });
        if (!e.compact)
            for (let f = 0; f < 12; f++) {
                const h = f * .37,
                    d = .035 - .004 * oe(h * 4.3),
                    m = .0021 + .0011 * oe(3.1 * h);
                o.ball("pottery", 12089155, d * le(h), a, d * oe(h), m, m * .361, m, 5)
            }
    }
}

function Fp(e) {
    const t = re(e, 14, 32);
    e.lathe("chrome", ra, 0, 0, 0, [
        [.052, 0],
        [.065, .004],
        [.068, .012],
        [.064, .023],
        [.091, .047],
        [.098, .082],
        [.092, .134],
        [.081, .161],
        [.061, .173],
        [.061, .186]
    ], t, {
        rough: .16
    }), e.lathe("metal", ft, 0, 0, 0, [
        [.096, .088],
        [.099, .092],
        [.095, .117],
        [.093, .122]
    ], t), e.lathe("pottery", ma, 0, 0, 0, [
        [.099, .095],
        [.096, .115]
    ], t), e.lathe("chrome", We, 0, 0, 0, [
        [.061, .172],
        [.065, .174],
        [.065, .182],
        [.059, .183]
    ], t), e.lathe("chrome", ra, 0, 0, 0, [
        [.062, .184],
        [.066, .188],
        [.062, .194],
        [.031, .203],
        [.013, .204],
        [.011, .211],
        [0, .213]
    ], t), e.lathe("varnish", ao, 0, 0, 0, [
        [.009, .21],
        [.019, .218],
        [.017, .23],
        [0, .233]
    ], t);
    for (const s of [.051, .151]) e.rod("metal", ft, [-.086, s, 0], [-.112, s, 0], .012, 8, .009), e.rod("metal", We, [-.111, s, 0], [-.118, s, 0], .012, 8);
    e.tube("varnish", ao, [
        [-.115, .151, 0],
        [-.151, .151, 0],
        [-.163, .135, 0],
        [-.16, .096, 0],
        [-.145, .059, 0],
        [-.115, .051, 0]
    ], .01, re(e, 9, 21), 8);
    const n = [
        [.076, .079, .036, .2],
        [.109, .089, .029, .407],
        [.128, .108, .021, .854],
        [.14, .137, .014, 1.13],
        [.15, .165, .012, 1.05],
        [.163, .181, .013, .576],
        [.173, .184, .014, .387],
        [.173, .184, .011, .387],
        [.161, .177, .009, .632]
    ];
    e.patch("chrome", ra, t, n.length - 1, (s, a) => {
        const [r, o, i, c] = n[Math.round(a * (n.length - 1))], l = -oe(q * s) * i;
        return [r - l * oe(c), o + l * le(c), i * le(q * s), s * .117, a * .143]
    }, {
        rough: .143
    }), e.rod("rubber", ss, [.158, .176, 0], [.162, .178, 0], .009, 9)
}

function Dp(e) {
    o2(e.at(...cr), !1), o2(e.at(.392, 0, .197, .38), !0), Fp(e.at(.479, 0, -.117, -.33));
    const t = e.at(-.421, 0, .276, -.229);
    for (const s of [0, 1]) t.at(0, s * .002, 0, .042 * s).box("linen", $a, 0, .001, 0, .211, .002, .132);
    for (const s of y) t.box("linen", ma, s * .086, .0042, 0, .003, 45e-5, .13);
    for (const s of [-.035, -.011]) t.at(s, .004, .021, s * 5).box("pottery", 16773068, 0, .009, 0, .019, .018, .02, .002, {
        rough: .87
    });
    const n = t.at(-.006, .008, -.018, -.143);
    if (n.rod("chrome", ra, [-.052, 0, 0], [.069, .002, 0], .00193, 7, .0028), n.ball("chrome", ra, .069, .002, 0, .009, .0027, .0056, 9), n.patch("chrome", ra, re(e, 10, 20), 4, (s, a) => {
            const r = 1 - .98 * a;
            return [-.062 + .021 * oe(q * s) * r, .007 * r * r - .003, .013 * r * le(q * s), s * .131, a * .031]
        }), !e.compact)
        for (let s = 0; s < 14; s++) {
            const a = .001 + 5e-4 * oe(s * 3.77);
            t.at(.018 + .016 * oe(s * 4), .005, .025 + .014 * le(s * 5), s * 1.73).box("pottery", $a, 0, 0, 0, a, a, a)
        }
}

function Ip(e) {
    e.box("linen", 1586769, 0, .001, 0, 2 * .163 + .014, .009, .228 + .014, e.compact ? 0 : .002), e.rod("linen", 1586769, [0, .003, -.228 * .54], [0, .003, .228 * .54], .009, 9);
    for (const r of y) {
        const o = (m, p) => .027 - .012 * ro(m / .13) + .007 * oe(m * Nn) - .008 * m + .002 * r * le(27 * p) * m,
            i = (m, p) => e.compact ? 0 : .0014 * oe(m * Nn) + .002 * m * ro((p - .118) / .053),
            c = (m, p, u = 0) => [r * (.001 + m * .163), o(m, p) + u + (u ? i(m, p) : 0), p, m * .163, p];
        e.patch("paper", 16246983, re(e, 6, 16), 6, (m, p) => c(m, r * .228 * (.5 - p)));
        for (const m of y) e.patch("paper", Va, re(e, 5, 12), 1, (p, u) => {
            const [v, b, g] = c(r === m ? p : 1 - p, .228 * m * .5);
            return [v, u ? b : .005, g, v, b * u]
        });
        if (e.patch("paper", Va, 6, 1, (m, p) => {
                const [u, v, b] = c(1, r * .228 * (.5 - m));
                return [u, p ? v : .005, b, b, v * p]
            }), !e.compact) {
            for (let m = 1; m < 6; m++) {
                const p = .006 + .002 * m;
                e.box("paper", 13809552, r * .163, p, 0, .003, 64e-5, .228 - .001)
            }
            e.patch("paper", 16246983, 11, 4, (m, p) => {
                const u = (.5 - p) * r * .228;
                return c(m * 1.009, u, 26e-5)
            })
        }
        if (r < 0) {
            const m = re(e, 14, 23);
            for (let p = 0; p < m; p++) {
                const u = p % 6 === 5 ? .34 : .11 + .024 * le(7 * p),
                    v = -.081 + .159 * p / m;
                e.patch("paper", 9204561, 7, 1, (b, g) => c(u + (.87 - u) * b, v + .00155 * g, .0014))
            }
            e.motion(72).patch("paper", 16246983, re(e, 16, 36), re(e, 7, 14), (p, u) => c(p * 1.007, (u - .5) * .228, .00265), {
                size: 0,
                ox: -6
            });
            continue
        }
        const l = e.motion(72),
            f = re(e, 12, 30),
            h = re(e, 6, 12);
        l.patch("paper", 16246983, f, h, (m, p) => c(m, (.5 - p) * .228, .00136)), l.patch("paper", 2181467, f, h, (m, p) => c(.1 + .803 * m, .087 - .174 * p, .0023));
        const d = 15044921;
        l.patch("paper", d, f, h, (m, p) => {
            const u = (m - .5) * (Nn - .007);
            return c(.56 + .033 * oe(u) / .163, -.026 + .03299 * (1 - 2 * p) * le(u), .00321)
        });
        for (let m = 0; m < 6; m++) l.patch("paper", m === 0 ? d : 12245449, f, 1, (p, u) => {
            const v = .014 + m * .0125 + .0042 * le(11 * p + m) - .0045 * u;
            return c(.138 + .726 * p, v, .0037)
        });
        l.patch("paper", $a, f, 1, (m, p) => c(.23 + m * .165, -.036 + .038 * m + .038 * (1 - .99 * m) * p, .004)), l.patch("paper", $a, f, 1, (m, p) => c(.145 + m * .068, .002 - .029 * (.01 + .99 * m) * p, .004)), l.patch("paper", 13918007, f, 1, (m, p) => c(.119 + .309 * m + .022 * p * (1 - 2 * m), .003 + .005 * p, .004))
    }
    e.patch("linen", 12535074, 2, 9, (r, o) => {
        const i = cf(0, (o - .414) / .586);
        return [.011 * r - .006 - .028 * i * i, .022 - .015 * i, .061 + .147 * o + .004 * r, r * .011, o * .147]
    })
}

function Op(e) {
    const n = re(e, 10, 24);
    for (const s of y) {
        const a = e.at(.033 * s, .011, 0, 0, -w);
        a.torus("varnish", 7091225, 0, 0, 0, .026, .0026, n, re(e, 4, 8)), a.rod("enamel", 1453868, [0, 0, -.001], [0, 0, .001], .025, n, .025, {
            rough: .085
        }), a.box("metal", We, s * .028, 0, 0, .006, .004, .005);
        const r = s * .0015 + .004;
        e.tube("varnish", 7091225, [
            [s * .063, .011, 0],
            [s * .063, r, .01],
            [s * .038, r, .012],
            [-s * .04, r, -.006],
            [-s * .055, r, -.019]
        ], .0019, re(e, 5, 12), 5)
    }
    e.tube("metal", We, [
        [-.01, .011, .007],
        [0, .014, .011],
        [.01, .011, .007]
    ], .0016, 6, 5)
}

function Vp(e) {
    const n = 8 * re(e, 3, 7),
        s = 2111808;
    e.rod("varnish", Wo, [0, .012, 0], [0, .821, 0], .008, 9, .011), e.rod("metal", ft, [0, 0, 0], [0, .075, 0], .004, 8, .009), e.rod("metal", We, [0, .073, 0], [0, .092, 0], .014, 10);
    const a = (r, o) => {
        const i = .012 + .024 * o ** .41 + .016 * o * o - .007 * ro((o - .572) / .124),
            c = .004 * oe(r * 8) * o ** 1.53,
            l = (1 - le(r * 8)) * .006 * o ** .51,
            f = .079 + .634 * o + .019 * le(r * 8) * o ** 6;
        return [...pa(i + c - l, f, Nn - r + o * .746), r * i, f]
    };
    e.patch("linen", s, n, re(e, 8, 17), (r, o) => a(r * q, o));
    for (let r = 0; r < 8; r++) {
        const o = r * q / 8,
            [i, c, l] = a(o, 1);
        if (e.rod("metal", ft, [i, c - .01, l], [i, c + .009, l], .0028, 5), !e.compact) {
            const f = Array.from({
                length: 12
            }, (h, d) => a(o, d / 11).slice(0, 3));
            e.tube("linen", ma, f, .0017, 12, 4)
        }
    }
    e.lathe("velvet", ao, 0, 0, 0, [
        [.034, .429],
        [.034, .452]
    ], n), e.box("metal", We, 0, .44, .035, .017, .016, .003), e.rod("metal", ft, [0, .76, 0], [0, .794, 0], .013, 10), e.rod("metal", We, [0, .772, 0], [0, .78, 0], .014, 10), e.tube("varnish", ei, [
        [0, .78, 0],
        [0, .854, 0],
        [-.025, .889, 0],
        [-.067, .891, 0],
        [-.095, .86, 0],
        [-.086, .823, 0]
    ], .0126, re(e, 10, 26), 8), e.rod("metal", ft, [-.087, .825, 0], [-.084, .816, 0], .013, 9)
}

function Bp(e) {
    const s = re(e, 20, 42),
        a = [
            [.15, -.027, 1],
            [.145, -.018, .92],
            [.121, .009, .48],
            [.114, .032, .16],
            [.112, .068, .08],
            [.103, .102, 0],
            [.082, .125, 0],
            [.045, .138, 0],
            [0, .142, 0]
        ],
        r = (c, l) => {
            const f = q * c,
                [h, d, m] = a[Math.round(l * (a.length - 1))],
                p = d + m * (.012 * le(f) - .023 * oe(f) + .007 * le(3 * f));
            return [.984 * h * oe(f), p, 1.07 * h * le(f), c * .71, l * .214]
        };
    e.patch("linen", 14989687, s, a.length - 1, r, {
        size: .28
    });
    const o = Array.from({
        length: s
    }, (c, l) => r(l / s, 0).slice(0, 3));
    e.tube("velvet", 8662055, o, .0037, s, 5, !0), e.patch("velvet", 8662055, s, 1, (c, l) => {
        const f = q * c,
            h = .117 - .002 * l;
        return [.984 * h * oe(f), .029 + .033 * l + .004 * le(f), 1.07 * h * le(f), c * .706, l * .033]
    });
    const i = e.at(0, .044, 0, .793).at(0, 0, .122);
    for (const c of y) i.at(0, 0, 0, 0, 0, .138 * c).ball("velvet", 8662055, c * .024, 0, -.001, .025, .019, .011, re(e, 6, 15));
    if (i.ball("metal", We, 0, 0, .009, .01, .012, .006, re(e, 7, 14)), !e.compact)
        for (const c of [1, 4, 6]) {
            const l = Array.from({
                length: s
            }, (f, h) => r(h / s, .029 * c).slice(0, 3));
            e.tube("linen", 12884578, l, .0016, s, 4, !0)
        }
}

function Np(e) {
    const n = re(e, 12, 28),
        s = (r, o, i) => {
            const c = i * .84 + r * .75,
                l = (r - .5) * (.081 + .134 * oe(1.53 * i)),
                f = .016 * oe(19 * r + c) + .009 * oe(42 * r - i * 1.44);
            return [.028 * o + i * (o * .041 - .045 * oe(i * 5.47 + o) + f + l * oe(i * 1.47 + o * .52)), 1.512 + .012 * le(q * r) - i * (o > 0 ? .59 : .792) - i * i * (.027 * (r - .5) + .011 * le(7.1 * r)), .161 + l * le(i * 1.67 + o * .35) + .039 * i + .035 * i * oe(5.3 * i + o) + f * i, r * .22, i * .86]
        };
    e.patch("linen", 12992555, n, re(e, 4, 8), (r, o) => {
        const i = Nn * (o - .5),
            [c, l, f] = s(r, 1, 0);
        return [c * oe(i), l + .038 * le(i), f, r * .22, o * .094]
    });
    const a = [
        [.805, 12992555],
        [.824, rs],
        [.853, 12992555],
        [.91, Va],
        [.945, ma],
        [1, 12992555]
    ];
    for (const r of y) {
        let o = 0;
        for (const [c, l] of a) e.patch("linen", l, n, o ? 1 : re(e, 8, 17), (f, h) => s(f, r, o + (c - o) * (r > 0 ? h : 1 - h))), o = c;
        const i = re(e, 8, 19);
        for (let c = 0; c < i; c++) {
            const [l, f, h] = s((c + .5) / i, r, 1), d = .038 + .012 * le(7 * c + r), m = [l + .005 * oe(2.37 * c), f - d, h + .007 * le(4 * c)], p = c % 4 === 0 ? rs : 12992555;
            e.compact ? e.rod("linen", p, [l, f, h], m, .0027, 4, .0016) : e.tube("linen", p, [
                [l, f, h],
                [l + .002, f - d * .38, h - .002], m
            ], .0021, 4, 4)
        }
        if (!e.compact)
            for (const c of [0, 1]) {
                const l = Array.from({
                    length: 25
                }, (f, h) => s(c, r, h / 24).slice(0, 3));
                e.tube("linen", rs, l, .0025, 25, 4)
            }
    }
}

function Ep(e) {
    const t = re(e, 16, 36);
    e.lathe("enamel", 2236188, 0, 0, 0, [
        [.229, 0],
        [.253, .017],
        [.261, .043],
        [.254, .061],
        [.236, .061],
        [.214, .037],
        [.105, .037],
        [.083, .061],
        [.075, .107]
    ], t), e.lathe("metal", ft, 0, 0, 0, [
        [.26, .045],
        [.261, .056],
        [.252, .065],
        [.237, .065],
        [.232, .054]
    ], t), e.lathe("varnish", Wo, 0, 0, 0, [
        [.082, .059],
        [.077, .152],
        [.044, .228],
        [.034, .397],
        [.031, 1.368],
        [.056, 1.454],
        [.054, 1.556],
        [.042, 1.682],
        [.024, 1.818],
        [.006, 1.862]
    ], t);
    for (const [n, s, a] of [
            [.094, .082, .045],
            [.512, .039, .031],
            [1.325, .037, .043],
            [1.452, .06, .024],
            [1.57, .058, .029],
            [1.681, .044, .037],
            [1.784, .032, .028]
        ]) e.lathe("metal", ft, 0, 0, 0, [
        [s * .856, n],
        [s, n + .006],
        [s, n + a - .005],
        [s * .856, n + a]
    ], t), e.compact || e.lathe("metal", We, 0, 0, 0, [
        [s + .001, n + .008],
        [s + .001, n + .013]
    ], t);
    e.ball("metal", We, 0, 1.84, 0, .037, .039, .037, re(e, 8, 21)), e.lathe("metal", ft, 0, 0, 0, [
        [.225, .508],
        [.232, .513],
        [.232, .535],
        [.225, .54],
        [.225, .508]
    ], t);
    for (let n = 0; n < 6; n++) {
        const s = e.at(0, 0, 0, .076 + n * q / 6);
        n % 2 === 0 && s.rod("metal", ft, [0, .525, .031], [0, .525, .229], .007, 6), s.tube("varnish", Wo, [
            [0, 1.641, .022],
            [0, 1.55, .086],
            [0, 1.51, .16],
            [0, 1.554, .223],
            [0, 1.674, .251],
            [0, 1.757, .248]
        ], .0163, re(e, 9, 23), re(e, 6, 10)), s.rod("metal", ft, [0, 1.719, .25], [0, 1.758, .248], .0182, 8), s.ball("metal", We, 0, 1.769, .248, .024, .025, .024, re(e, 6, 16)), n === 1 && Np(s), n === 5 && Bp(s.at(0, 1.677, .207, .029, .548, .079))
    }
    Vp(e.at(-.113, .037, .086, -.456, .058, .045)), e.block(0, 0, .536, .38, -.05, 1.95), e.block(0, 0, .38, .536, -.05, 1.95)
}

function Pu(e) {
    const t = e.zone("salon").at(0, df, 0);
    Ep(t.at(14.16, 0, -17.914, Nn));
    const n = t.at(...mf);
    Sp(n), t2(n.at(0, 0, 0, .801).at(0, .638, -1.514, 0, -.245, .14), 14456118, .42, .427, 16109187), t2(n.at(0, 0, 0, -.667).at(0, .594, -1.529, .09, -.313, -.083), Va, .51, .323, ma), Rp(n), $p(n.at(...pf)), Cp(n.at(.332, sa, -.018, -w + .126)), Dp(n.at(0, sa, 0)), n2(n.at(-1.26, 0, .95, 2.27), Tp);
    const s = n.at(...of);
    n2(s, 11227966), Ip(s.at(...af)), Op(s.at(-.07, .453, .281, -.37))
}
const n0 = 0,
    Cs = 1,
    v1 = 2,
    Fs = 3,
    Ds = 4,
    b1 = 5,
    Is = 6,
    qr = 7;

function vf(e) {
    return e === "baths" ? Cs : e === "orangery" || e === "salon" || e === "orchard" ? v1 : e === "study" || e === "tellurium" ? Fs : e === "hammam" ? Ds : e === "cabine" ? b1 : e === "belvedere" ? Is : n0
}
const mc = () => Array.from({
    length: 8
}, () => []);

function _p(e) {
    const t = mc(),
        n = mc();

    function s(c, l, f, h, d, m) {
        const p = (b, g) => c === "x" ? new ae(l, g, b) : new ae(b, g, l),
            u = new nn(p(f, d), p(h, m)).expandByScalar(.07);
        e !== void 0 && e === 0 == d < 3 && (u.min.y = 2 * e - u.max.y);
        const v = c === "x" && d > 3 && e !== 3.45;
        return {
            axis: c,
            at: l,
            box: u,
            width: c === "x" ? "z" : "x",
            slab: v
        }
    }

    function a(c, l, ...f) {
        const h = s(...f);
        t[c].push({
            gate: h,
            to: l,
            sign: 1
        }), t[l].push({
            gate: h,
            to: c,
            sign: -1
        })
    }
    a(n0, qr, "x", 9.29, -27.173, -25.877, .012, 2.47), a(qr, Cs, "x", 12.59, -27.275, -25.775, 0, 2.52), a(Cs, Ds, "z", -19.52, 17.34, 18.74, 0, 2.42), a(Ds, b1, "z", -8.06, 17.34, 18.74, 0, 2.42), a(n0, b1, "x", 12.59, -2.17, -.61, 0, 2.46), a(n0, v1, "x", 12.59, -20.68, -17.93, 3.45, 6.15), a(n0, v1, "x", 12.59, -26.61, -22.1, 4.36, 6.43), a(n0, Fs, "x", 12.59, -10.93, -9.47, 3.45, 6.03), a(v1, Fs, "z", -17.41, 15.68, 17.78, 3.45, 6.07), a(n0, Is, "x", 12.59, 2.19, 4.13, 3.45, 6.3);

    function r(c, l, f, h) {
        for (const d of t[l]) {
            if (h & 1 << d.to) continue;
            const m = [...f, d];
            n[c].push(m), d.to !== n0 && r(c, d.to, m, h | 1 << d.to)
        }
    }
    for (let c = 0; c < t.length; c++) r(c, c, [], 1 << c);
    const o = {
            gate: s("x", 9.5, -2.156, -.184, 0, 3.23),
            sign: 1
        },
        i = n[n0].map(c => c[0].to === b1 ? [o, ...c] : c);
    return {
        paths: n,
        deck: i
    }
}

function a2(e, t, n) {
    if (n === void 0 && e.y !== t.y) return n0;
    const s = t.y > 3.26;
    return e.x > 20.47 && e.x > t.x ? s ? e.z < -8.41 ? v1 : Is : b1 : e.x < 12.59 || t.x < 12.59 ? !s && e.x >= 9.29 && e.z < -24.8 && e.z > -28.32 ? qr : n0 : s ? e.z < -17.41 ? v1 : e.z < -8.41 ? Fs : Is : e.z < -19.52 ? Cs : e.z < -8.06 ? Ds : b1
}

function bf(e, t, {
    axis: n,
    at: s,
    width: a,
    box: r
}) {
    const o = s - e[n];
    if (Math.abs(o) < .13) return !0;
    const i = (t.min[n] - e[n]) / o,
        c = (t.max[n] - e[n]) / o,
        l = Math.max(0, Math.min(i, c)),
        f = Math.max(i, c);
    if (f < 0) return !1;
    const h = r.min[a] - e[a],
        d = r.max[a] - e[a];
    if (t.max[a] < e[a] + Math.min(h * l, h * f) || t.min[a] > e[a] + Math.max(d * l, d * f)) return !1;
    const m = r.min.y - e.y,
        p = r.max.y - e.y;
    return t.max.y >= e.y + Math.min(m * l, m * f) && t.min.y <= e.y + Math.max(p * l, p * f)
}

function r2(e, t, n) {
    for (let s = 0; s < n.length; s++) {
        const {
            gate: a,
            sign: r
        } = n[s], {
            axis: o,
            at: i,
            box: c
        } = a;
        if ((i - e[o]) * r < -.13 || !t.intersectsBox(c) || a.slab && e.x < 7.88 && e.y < 3.4 && e.y + (c.max.y - e.y) * (7.88 - e.x) / (c.min.x - e.x) < 3.4) return !1;
        for (let l = 0; l < s; l++)
            if (!bf(e, c, n[l].gate)) return !1
    }
    return !0
}

function Pi(e) {
    const {
        paths: t,
        deck: n
    } = _p(e), s = mc();
    let a, r;

    function o(l, f, h) {
        const d = l.position,
            m = a2(d, h, e);
        if (m === n0) return !0;
        for (const p of t[m])
            if (p[p.length - 1].to === n0 && r2(d, f, p)) return !0;
        return !1
    }

    function i(l, f, h, d) {
        a = l.position, r = h ? a2(a, d, e) : n0;
        for (const p of s) p.length = 0;
        if (!h) return !0;
        const m = r === n0 && a.x < 9.37 && a.y < 3.23 ? n : t[r];
        for (const p of m) r2(a, f, p) && s[p[p.length - 1].to].push(p);
        return r === n0 || s[n0].length > 0
    }

    function c(l) {
        const {
            box: f,
            wing: h = n0
        } = l.userData;
        if (r === h) return !0;
        const d = l.name === "changing";
        if (d && (!f || f.max.x >= 12.55) || (d || l.name === "terrazzo") && (r === qr || s[qr].length)) return !0;
        e: for (const m of s[h]) {
            if (f) {
                for (const p of m)
                    if (!bf(a, f, p.gate)) continue e
            }
            return !0
        }
        return !1
    }
    return {
        update: i,
        visible: c,
        poolVisible: o
    }
}
const Up = `uniform vec3 orbitEye,sunDir;
uniform float clockTime,night,liquidDepth,poolLevel,lift;
uniform bool orbitMotes;
uniform sampler2D orbitFlux;
uniform mat4 orbitSunVP;
uniform sampler2DShadow orbitSunDepth;

// Henyey-Greenstein scattering per steradian. A narrow forward lobe
// sits inside the broad, warm wash from the whole glazed wall.
float lobe(float c,float g){
  float a=max(.001,1.+g*g-2.*g*c);
  return .07957747*(1.-g*g)/(a*sqrt(a));
}

// Path through the cones of the actual underwater projectors. Outside
// their central spots, keep only a soft halo in the surrounding water.
float projectors(vec3 p){
  vec2 lens=vec2(p.x<0.?-2.5:2.5,clamp(5.*round(p.z*.2),-20.,-5.));
  vec2 offset=p.xz-lens;
  float height=p.y+2.785;
  float a=.022+height*height;
  float d2=dot(offset,offset);
  float cone=a/(a+7.*d2);
  float deck=cone*cone/(a+d2);
  vec3 wall=p-vec3(-4.985,-1.35,clamp(7.5*round((p.z+5.)/7.5)-5.,-20.,-5.));
  float side=.023+dot(wall,wall);
  float forward=(.013+wall.x*wall.x)/side;
  return deck+.58*forward*forward*forward/side;
}

// The water shader integrates the second, reflected or transmitted leg.
// Stop this one at the first interface, including the glass in front of
// the dry gallery. In the detached volume its actual back surface wins.
void submerged(vec3 rd,float d,float jitter,float occ,vec3 bounce){
  float suspended=smoothstep(poolLevel+.04,poolLevel+.74,orbitEye.y);
  float path=min(d,27.);
  if(rd.x>.0001)path=min(path,max(0.,(5.035-orbitEye.x)/rd.x));
  // At a breach the skin can briefly be nearer than the 38 mm
  // projection plane. A ray to the vault then has only millimetres
  // of water in front of it. Use the sampled surface under the lens
  // for that missing hit, preserving the real depth on oblique views.
  if(liquidDepth<.09&&orbitEye.y<poolLevel+.09&&rd.y>.12){
    float toSkin=liquidDepth/rd.y;
    float clipped=1.-smoothstep(.032,.09,toSkin);
    path=mix(path,min(path,toSkin),clipped);
  }
  // Clear nearby water should preserve the walnut and the brass behind
  // the glass. The longer the sightline, the more of that red is lost.
  vec3 sigma=vec3(.206,.14,.145)*(1.-.38*suspended);
  vec3 trans=exp(-path*sigma);
  vec3 tint=mix(vec3(.00072,.013,.0184),vec3(.001,.014,.019),night);
  vec3 light=bounce*trans+tint*(1.-trans);

  // Follow the refracted sunlight to the moving caustic field. Its two
  // channels are depth slices, both registered on the plane of entry.
  vec3 wet=-refract(-sunDir,vec3(0.,1.,0.),1./1.3333);
  float c=dot(wet,rd);
  // Narrow the broad lobe at constant peak. Strong shafts still reach
  // the pool floor while the quieter gaps show the folded sky above.
  float phase=.0016+.236*lobe(c,.82)+.39*lobe(c,.668);
  vec3 source=sunPower*vec3(.0275,.0178,.0108)*phase;
  vec2 pitch=-sunDir.y/sunDir.xz;
  // Rays from this eye fan out from one point on the caustic atlas.
  // Fix the daytime sample radii on that plane. Basing them on the
  // distance to a moving wave instead leaves bands across the shaft.
  // As sunlight fades, follow the entire path to the underwater lamps.
  float day=1.-smoothstep(.33,.53,night);
  float projection=max(.28,length(rd.xz-wet.xz*(rd.y/wet.y)));
  float budget=float(min(38,steps));
  float count=mix(clamp(ceil(5.5*path),6.,budget),budget,day);
  // In a long sightline most of the visible gold comes from the first
  // few metres. Space the samples on a quadratic curve. Each step is
  // longer by a constant, so eye-path loss needs just two multiplies.
  float invCount=1./count;
  float span=mix(path,6.4/projection,day);
  float ds=span*invCount;
  float curve=mix(.77*smoothstep(3.,13.,path),.76,day);
  float growth=2.*curve*ds*invCount;
  float stride=ds*(1.-curve)+.5*growth;
  jitter=mix(.5,jitter,1.-.91*day);
  float stepLength=stride+jitter*growth;
  float t=jitter*(ds*(1.-curve)+.5*jitter*growth);
  vec3 energy=exp(-sigma*t),decay=exp(-sigma*stepLength),rate=exp(-sigma*growth);
  // Project the entire step onto the entry plane along the refracted
  // solar ray. Thin caustic shafts stay sharp when viewed end-on, but
  // horizontal views can cross many folds in a single interval.
  float texels=float(textureSize(orbitFlux,0).x)/10.65;
  float bound=0.;
  vec3 integral=vec3(0.);
  if(air>0.||torchPower>0.)for(int i=0;i<38;i++){
    if(float(i)>=count||bound>=path)break;
    vec3 p=orbitEye+min(t,path)*rd;
    vec3 incoming=vec3(0.);
    if(sunPower.r>0.&&air>0.){
      float depth=max(.0,poolLevel-p.y);
      float travel=depth/wet.y;
      vec3 entry=p+wet*travel;
      vec3 q=(orbitSunVP*vec4(entry+sunDir*.025,1.)).xyz;
      float direct=textureLod(orbitSunDepth,q,0.);
      // The solar aureole remains visible through the pressure panes
      // even when the lower edge of the disc slips behind the sill.
      vec2 reach=(entry.xz+vec2(7.5,28.5))*pitch;
      float sill=entry.y+min(reach.x,reach.y)-.426;
      float visible=mix(.52*smoothstep(-.45,.04,sill),1.,direct);
      vec2 extent=vec2(5.,12.5)-abs(entry.xz+vec2(0.,12.5));
      visible*=smoothstep(-.014,.09,min(extent.x,extent.y));
      vec2 uv=(entry.xz+vec2(0.,12.5))/vec2(10.65,25.65)+.5;
      float footprint=projection*stride;
      float lod=clamp(log2(max(1.,.33*footprint*texels)),.45,4.25);
      float contrast=1.-smoothstep(.15,.66,footprint);
      vec2 flux=textureLod(orbitFlux,uv,lod).rg;
      float focus=mix(flux.g,flux.r,smoothstep(1.02,2.8+poolLevel,depth));
      float beamlet=max(0.,1.87*focus-1.41);
      float focused=mix(clamp(focus,.06,3.),clamp(beamlet*beamlet,.04,8.),contrast);
      float fold=mix(.31,focused,smoothstep(.0,.31,depth));
      incoming=source*exp(-sigma*travel)*(visible*fold*air);
    }
    if(night>.001&&air>0.)
      incoming+=vec3(.001,.025,.034)*(night*air*projectors(p));
    if(torchPower>0.){
      vec4 h=torchVP*vec4(eye+(p-orbitEye),1.);
      incoming+=vec3(.0035,.0078,.0096)*energy*beam(h);
    }
    integral+=incoming*energy*min(stride,path-bound);
    bound+=stride;
    t+=stepLength;
    stepLength+=growth;
    stride+=growth;
    energy*=decay;
    decay*=rate;
  }
  // Signed transmission is the same convention as the Bassin n° 2
  // resolve. Preserve each colour's independent extinction length.
  result=vec4(occ*trans*vec3(-1.,1.,1.),d);
  chroma=vec4(light+integral,1.);
}

// A sightline through both doors can contain three different media.
// Preserve entry distance as well as length, including for an eye in
// the next room. The depth buffer stops the ray at the actual surface.
vec2 roomSpan(vec3 inv,float limit,vec3 lo,vec3 hi){
  vec3 a=(lo-orbitEye)*inv,b=(hi-orbitEye)*inv;
  vec3 nearT=min(a,b),farT=max(a,b);
  float t=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
  return vec2(t,max(0.,min(limit,min(farT.x,min(farT.y,farT.z)))-t));
}

// Schlick phase for the lit side of a roll of steam. The opal emitters
// have a finite radius. Fade to diffuse beyond each lamp's own bay,
// before we change which of the mirrored fixtures supplies the light.
float opal(vec3 delta,vec3 rd,float radius2){
  float d2=dot(delta,delta);
  float light=1./(radius2+d2);
  if(steps>19){
    float angle=1.+.53*dot(rd,delta)*sqrt(light);
    float forward=.67+.237/(angle*angle);
    light*=mix(forward,1.,smoothstep(.42,2.95,d2));
  }
  return light;
}

// Front-to-back single scattering from the pool, wall bowls and warm
// opal lamps. The two feeds below the water colour the *same* column
// as the pendants. Dense wisps hide parts of the room behind them.
vec4 steamColumn(vec3 rd,vec2 segment,float jitter){
  float cells=clamp(segment.y*(steps>19?4.7:2.9),4.,float(steps));
  float stride=segment.y/cells;
  vec3 start=orbitEye+segment.x*rd-vec3(17.77,0.,-13.79);
  // Filter at the width of a march interval. A long view through both
  // doors on the compact path must not sparkle as the sample phase turns.
  float lod=clamp(log2(max(.001,39.*stride)),2.25,4.6);
  float phase=mix(.5,jitter,.17);
  vec3 sum=vec3(0.);
  float trans=1.;
  for(int i=0;i<34;i++){
    if(float(i)>=cells)break;
    float fraction=min(1.,cells-float(i));
    vec3 q=start+rd*((float(i)+phase*fraction)*stride);
    // The denser, colder vapour in the return rolls towards the walls.
    // Warm mist above the eight jets moves up faster. Use a second
    // oblique projection to break up the folds when looking down.
    vec2 uv=q.xz*.148+q.y*vec2(.072,-.174)+clockTime*vec2(-.014,.029);
    vec4 roll=textureLod(noiseMap,uv,lod);
    float vapour=roll.g+.54*(roll.r-.5);
    if(steps>19){
      vec2 layer=q.zy*vec2(-.22,.235)+q.x*vec2(.089,.136)
        +.117*(roll.gb-.5)+clockTime*vec2(.004,-.049);
      vec4 grain=textureLod(noiseMap,layer,lod+.23);
      vapour+=.61*(grain.g-.5)+.25*(grain.a-.5);
    }
    float curl=smoothstep(.28,.87,vapour);
    float h=q.y-.437;
    vec2 lateral=(roll.rg-.5)*(.087+.43*max(h,0.));
    vec2 plume=q.xz+lateral;
    vec2 bowl=plume-(q.z<0.?-1.:1.)*vec2(2.57,2.825);
    // In free fall buoyancy disappears. Steam spreads out at the
    // spouts and stops piling up under the barrel vault.
    float height=max(0.,h)+.46*lift;
    float jet=exp(-dot(plume,plume)/(.69+height*.66)-height*1.18)*smoothstep(-.035,.059,h);
    float feed=exp(-dot(bowl,bowl)/(.085+height*.20)-height*1.32)*smoothstep(.14,.29,h);
    float roof=smoothstep(1.92,3.1,q.y)*(1.-.78*lift);
    // Condensation peaks where the warm feed and cooler room air
    // mix. Broaden that interval when marching the coarser field.
    float fold=1.-smoothstep(.016,steps>19?.13:.20,abs(vapour-.646));
    float density=.009+(.007+.030*roof)*(.29+1.99*curl*curl)
      +(.31*jet+.56*feed)*(.1+.95*curl*curl+3.45*fold*fold);
    // Symmetric lamp pairs allow a single distance test per fixture.
    vec3 a=abs(q);
    vec3 side=a-vec3(2.628,1.71,1.74);
    vec3 ceiling=a-vec3(0.,2.72,3.654);
    vec3 blue=a-vec3(0.,.402,.745);
    vec3 ray=sign(q)*rd;
    float warm=.093*opal(side,ray,.081)+.193*opal(ceiling,ray,.135);
    float pool=smoothstep(-.035,.12,h)/(.32+dot(blue,blue));
    vec3 light=vec3(.044,.061,.056)+vec3(1.,.572,.256)*warm+vec3(.021,.163,.185)*pool;
    float path=density*(air*stride*fraction);
    float opacity=1.-exp(-path);
    sum+=trans*opacity*light;
    trans*=1.-opacity;
  }
  return vec4(sum,trans);
}

// Integrate the spray column analytically. Perpendicular distance fixes
// the Gaussian cross-section, the two ends clip it to visible water.
float sprayMist(vec3 rd,vec2 segment){
  vec3 scale=vec3(2.18,.87,2.18);
  vec3 base=orbitEye+rd*segment.x-vec3(19.9,.98,-25.);
  vec3 from=base*scale,dir=rd*scale;
  float speed=length(dir);
  float t=-dot(from,dir)/dot(dir,dir);
  vec3 q=from+dir*t;
  if(dot(q,q)>6.||t< -2.||t>segment.y+2.)return 0.;
  vec3 hit=base+rd*clamp(t,0.,segment.y);
  vec2 eddy=hit.xz*.41+vec2(.23,-.51)*hit.y+clockTime*vec2(-.028,.061);
  vec4 steam=textureLod(noiseMap,eddy,2.);
  vec2 fold=hit.zy*vec2(-.325,.27)+hit.x*vec2(.124,.173)+.16*steam.rg;
  float roll=textureLod(noiseMap,fold-clockTime*vec2(.009,.048),2.).g;
  float curl=.44+.44*steam.r+.77*smoothstep(.36,.77,roll+.61*(steam.g-.5));
  float mist=.098*curl*exp(-dot(q,q))*(tanh(1.12*t*speed)+tanh(1.12*(segment.y-t)*speed))/speed;
  return sat(mist*air*(1.-smoothstep(.32,.98,lift)));
}

// Test each dust cell once on its central plane along the dominant
// ray axis. Drift leaves the mote within .64*.18+.018 = .1332 m of
// its cell centre per axis. At the plane, even a diagonal ray plus
// the widest visible blur stays within .267+.050 < .32 m. Keep the
// original two sample positions for each actual hit, including the
// axial filter. Very short viewports need the old, denser search.
vec3 studyDust(vec3 rd,vec2 segment){
  vec3 drift=vec3(.055*sin(.331*clockTime),.014*clockTime-.263*lift,.019*clockTime);
  vec3 stir=.018*sin(vec3(.47,.31,.39)*clockTime);
  vec3 base=orbitEye+rd*segment.x+drift;
  float grain=0.;
  bool byCell=pixel.y<=1./320.;
  float first=.084,stride=.168;
  if(byCell){
    vec3 v=abs(rd);
    int axis=v.x>v.y?(v.x>v.z?0:2):(v.y>v.z?1:2);
    float plane=(floor(base[axis]/.64)+.5)*.64;
    first=(plane-base[axis])/rd[axis];
    stride=.64/v[axis];
  }
  float last=min(segment.y,5.51-segment.x)+.31;
  float radius=.0016+5.52*pixel.y*1.96;
  for(int i=0;i<34;i++){
    float u=first+float(i)*stride;
    if(u>last)break;
    vec3 p=base+rd*u;
    vec3 cell=floor(p/.64);
    vec3 seed=fract(cell*vec3(.1031,.103,.0973));
    seed+=dot(seed,seed.yxz+33.33);
    seed=fract((seed.xxy+seed.yxx)*seed.zyx);
    vec3 mote=.64*(cell+.32+.36*seed)+stir*(2.*seed.yzx-1.);
    vec3 delta=mote-p;
    float offset=dot(delta,rd);
    vec3 gap=delta-rd*offset;
    if(dot(gap,gap)>radius*radius)continue;
    int index=byCell?int(floor((u+offset)/.168-.5)):i;
    for(int j=index;j<index+(byCell?2:1);j++){
      float tap=(float(j)+.5)*.168;
      float t=segment.x+tap;
      if(j<0||j>=34||tap>segment.y+.168||t>=5.7)continue;
      vec3 d=mote-(base+rd*tap);
      float along=dot(d,rd);
      vec3 side=d-rd*along;
      float z=t+along;
      float blur=.0011+z*pixel.y*1.96;
      float coverage=1.-dot(side,side)/(blur*blur);
      if(coverage<=0.||abs(along)>=.168)continue;
      vec3 at=orbitEye+z*rd;
      vec3 glow=at-vec3(16.93,5.,-13.);
      vec3 desk=at-vec3(13.32,4.87,-13.66);
      float falloff=.17+.69/(.34+dot(glow,glow))+.19/(.36+dot(desk,desk))
        +.39*(1.-night)*smoothstep(4.63,6.5,at.y);
      float tumbling=.62+.38*sin(clockTime*(.73+seed.r)+seed.b*18.);
      float weight=(1.-abs(along)/.168)*smoothstep(0.,.10,min(tap+along,segment.y-tap-along));
      float focus=smoothstep(.31,.93,z)*(1.-smoothstep(3.6,5.51,z));
      grain+=weight*focus*coverage*coverage*falloff*tumbling*(.035+seed.g*seed.g);
    }
  }
  return grain*vec3(.364,.232,.126);
}

void main(){
  vec2 coord=(floor(uv/pixel)+.5)*pixel;
  float jitter=samplePhase(gl_FragCoord.yx+vec2(23.,71.),int(frame));
  vec3 p=position(coord);
  float d=length(p);
  vec3 rd=p/max(.0001,d),bounce;
  float occ=ambient(p,d,coord,jitter,bounce);
  if(liquidDepth>0.){
    submerged(rd,d,jitter,occ,bounce);
    return;
  }
  // Clip the atmosphere explicitly at the glass. A ray that continues
  // to the planetary limb should never integrate a kilometre of mist.
  vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),rd))/max(abs(rd),vec3(.000001));
  float limit=min(d,40.);
  float len=airSpan(orbitEye,inv,limit,vec3(-7.5,-2.8,-28.5),vec3(12.68,11.,5.));
  vec2 bath=vec2(0.),showers=vec2(0.),study=vec2(0.);
  // The opaque window surfaces write the true depth of the elliptic
  // roof and both walkable glass panels. Split adjoining rooms in the
  // middle of each jamb to avoid holes in the optical path.
  if(max(orbitEye.x,orbitEye.x+limit*rd.x)>12.68){
    float endY=orbitEye.y+limit*rd.y;
    if(max(orbitEye.y,endY)>3.39){
      len+=airSpan(orbitEye,inv,limit,vec3(12.68,3.45,-28.5),vec3(20.7,8.82,-17.41));
      study=roomSpan(inv,limit,vec3(12.68,3.45,-17.41),vec3(20.7,7.74,-8.5));
      len+=study.y+airSpan(orbitEye,inv,limit,vec3(12.68,3.395,-8.31),vec3(20.7,10.54,4.75));
    }
    if(min(orbitEye.y,endY)<3.23){
      showers=roomSpan(inv,limit,vec3(12.68,0.,-28.5),vec3(20.7,3.23,-19.52));
      bath=roomSpan(inv,limit,vec3(14.84,0.,-19.52),vec3(20.7,3.18,-8.06));
      len+=showers.y+bath.y+airSpan(orbitEye,inv,limit,vec3(12.68,0.,-8.06),vec3(20.7,3.23,1.25));
    }
  }
  int count=clamp(int(ceil(len*2.1)),5,min(52,steps));
  float ds=len/float(count);
  vec3 stepRay=rd*ds;
  vec3 start=orbitEye+jitter*stepRay;
  // During totality the lamps only pick up vapour over the pool.
  // Keep the ordinary sample locations, stopping as a rising ray
  // leaves the top of the wisps. Never clip the hand lamp.
  float plumeTop=poolLevel+1.78;
  if(torchPower<=0.){
    // The entirely enclosed bathing vault has its own light integral.
    if(bath.y>0.&&bath.y>=len-.001)count=0;
    else if(sunPower.r<=0.&&stepRay.y>0.)
      count=int(clamp(ceil((plumeTop-start.y)/stepRay.y),0.,float(count)));
  }
  vec3 shadow=(orbitSunVP*vec4(start,1.)).xyz;
  vec3 slide=(orbitSunVP*vec4(stepRay,0.)).xyz;
  float shaft=0.,haze=0.,cones=0.,hand=0.;
  if(air>0.||torchPower>0.)for(int i=0;i<52;i++){
    if(i>=count)break;
    float t=(float(i)+jitter)*ds;
    vec3 a=start+float(i)*stepRay;
    if(sunPower.r>0.&&(t<bath.x||t>bath.x+bath.y)){
      float direct=textureLod(orbitSunDepth,shadow+float(i)*slide,0.);
      shaft+=direct*smoothstep(.08,1.56,t);
    }
    if(night>.001&&a.y<plumeTop&&abs(a.x)<5.68){
      vec2 margin=vec2(5.,12.5)-abs(a.xz+vec2(0.,12.5));
      float edge=smoothstep(-.68,.55,min(margin.x,margin.y));
      float rise=max(.0,a.y-poolLevel);
      // Shear a single octave stack through the waterline. Heat
      // above each submerged lens also catches the rising vapour.
      vec2 eddy=a.xz*.156+vec2(.0086,-.004)*clockTime+vec2(.06,-.194)*rise;
      vec4 pattern=textureLod(noiseMap,eddy,2.);
      float roll=smoothstep(.51,.84,pattern.g+.72*(pattern.r-.5)+.34*(pattern.a-.5));
      float wisp=exp(-rise*(5.3-4.01*roll))*(1.-smoothstep(.9,1.78,rise));
      vec2 lamp=vec2(abs(a.x)-2.5,a.z-clamp(5.*round(a.z*.2),-20.,-5.));
      float r2=dot(lamp,lamp);
      float glow=1./(1.+1.28*r2);
      float cloud=edge*wisp*smoothstep(.72,2.3,t);
      haze+=cloud*(.16+1.88*roll+1.69*glow);
      // Surface waves steer each submerged projector. Preserve the
      // luminous core above the lens without lifting the black ceiling.
      vec2 centre=lamp+(.18+.26*rise)*(pattern.rg-.5);
      float width=.114+.233*rise;
      float cone=width/(width+dot(centre,centre));
      cones+=cloud*cone*cone*(.63+.86*roll);
    }
    if(torchPower>0.)hand+=luminance(beam(torchVP*vec4(eye+t*rd,1.)));
  }
  float c=dot(sunDir,rd);
  float phase=.011+.38*lobe(c,.71)+.015*lobe(c,.9);
  float plume=1.-exp(-.062*haze*ds*night*air);
  float extinction=exp(-.0034*len*air)*(1.-.76*plume);
  vec3 fill=mix(vec3(.026,.034,.039),vec3(.0022,.012,.019),night);
  vec3 color=bounce+fill*(1.-extinction);
  color+=ds*air*sunPower*(.00052*shaft*phase)+vec3(.006,.089,.0965)*plume;
  color+=vec3(.004,.049,.066)*(1.-exp(-cones*ds*air*night));
  color+=ds*hand*vec3(.00116,.00137,.00161);
  if(air>0.){
    if(study.y>0.&&orbitMotes&&steps>19)color+=air*studyDust(rd,study);
    if(bath.y+showers.y>0.){
      // Depth order reverses when the bather looks back towards the
      // shower from the cabin. Steam must then attenuate the spray.
      float mist=showers.y>0.&&lift<.98?sprayMist(rd,showers):0.;
      vec4 steam=bath.y>0.?steamColumn(rd,bath,jitter):vec4(0.,0.,0.,1.);
      float transmission=(1.-mist)*steam.a;
      vec3 spray=vec3(.205,.18,.15)*mist;
      color=color*transmission+(bath.x<showers.x?
        steam.rgb+steam.a*spray:spray+(1.-mist)*steam.rgb);
      extinction*=transmission;
    }
  }
  chroma=vec4(color,1.);
  result=vec4(0.,occ*extinction,0.,d);
}
`,
    Wp = `// Distances in orbital radii. Sweep the attitude of the hall through the
// very narrow arc where the solar disc disappears behind the atmosphere.
// This frame also drives all the reflected and refracted views.
uniform sampler2D earthMap;
const float limbCos=.266;
vec3 earthAxis(){
  vec3 pole=normalize(mix(vec3(-.371,-.925,-.082),vec3(-.603,-.789,.119),night));
  // Transport the whole orbit into the key light's frame. A change of
  // solar elevation leaves the angular gap and contact times invariant.
  vec3 reference=normalize(vec3(-.72,.085,-.68));
  vec3 k=cross(reference,sunDir);
  pole+=cross(k,pole)+cross(k,cross(k,pole))/(1.+dot(reference,sunDir));
  // Roll about the incoming light, keeping the distance between sun and
  // horizon exact as the daylight arc slips below the upper gallery.
  float angle=(.446-.581*smoothstep(12.,42.,orbitTime))*(1.-night);
  vec3 tangent=cross(sunDir,pole);
  return pole+sin(angle)*tangent+(1.-cos(angle))*cross(sunDir,tangent);
}
vec2 earthChart(vec3 rd,vec3 pole){
  // Carry all shells with the same rotation about the centre of the
  // Earth. Project only the visible cap into a periodic chart at nadir.
  vec3 datum=normalize(vec3(-.371,-.925,-.082));
  vec3 k=cross(pole,datum);
  vec3 v=rd+cross(k,rd)+cross(k,cross(k,rd))/(1.+dot(pole,datum));
  float angle=.00029*clockTime;
  vec2 axis=vec2(cos(angle),sin(angle));
  return -3.56*mat2(axis,-axis.y,axis.x)*v.zx;
}
vec2 earthOrigin(){
  return vec2(.47,.25)+vec2(.00051,-.00023)*clockTime;
}
float earthRange(float q,float shell){
  // Stable near root of the ray/sphere quadratic.
  float a=limbCos*limbCos-shell;
  return a/max(.01,q+sqrt(max(0.,q*q-a)));
}
vec3 sunThroughLimb(vec3 rd,vec3 axis,float edge,float pixels){
  float occultation=dot(sunDir,axis)-limbCos;
  if(occultation>.017)return vec3(0.);
  float r=length(rd-sunDir);
  if(r>.89)return vec3(0.);
  float aa=clamp(.62*pixels,.00023,.007);
  float visible=1.-smoothstep(-.009,.006,occultation);
  float disc=(1.-smoothstep(.0048-aa,.0048+aa,r))*
    (1.-smoothstep(-.0014-aa,.0001+aa,edge));
  vec3 rim=mix(vec3(1.,.715,.443),vec3(1.,.358,.112),smoothstep(-.016,.001,edge));
  float halo=11.*exp(-r*r*5100.)+2.4*exp(-r*48.)+.295*exp(-r*11.);
  vec3 radiance=rim*(156.*disc+visible*halo);
  // The last sunlit air is seen edge-on. Keep this narrow arc tied to
  // the actual line of contact so it travels through every reflection.
  if(occultation>-.013&&r<.28){
    float contact=smoothstep(-.013,.001,occultation)*(1.-smoothstep(.004,.017,occultation));
    float along=abs(dot(rd,cross(axis,sunDir)));
    float width=.00065+aa;
    float arc=exp(-abs(edge+.0011)/width-31.*along)*(.001/width);
    float glint=arc*exp(-185.*along);
    float veil=exp(-abs(edge+.0028)/.0052-23.*along);
    radiance+=contact*(vec3(9.1,3.72,.65)*arc+vec3(24.,9.4,3.8)*glint+vec3(1.33,.423,.069)*veil);
  }
  return radiance;
}
vec3 earthAir(float edge,float pixelWidth){
  // Average the narrow blue line over the pixel footprint so its energy
  // survives sub-pixel motion. The scattered halo falls off more slowly.
  float h=abs(edge);
  float falloff=mix(271.,702.,night);
  float halfWidth=max(.00001,.5*pixelWidth);
  vec2 x=(h+vec2(-halfWidth,halfWidth))*falloff;
  vec2 integral=sign(x)*(1.-exp(-abs(x)));
  float thin=(integral.y-integral.x)/(2.*falloff*halfWidth);
  float halo=exp(-h*mix(78.,124.,night));
  return mix(vec3(.64,1.01,1.58),vec3(.065,.238,.422),night)*thin+
         mix(vec3(.072,.172,.415),vec3(.009,.027,.067),night)*halo;
}
// Integer cells remain the same under the small changes in direction
// between a sharp ray, its reflection and the next shutter sample.
vec3 orbitalSeed(vec2 cell,int stream){
  uvec3 h=uvec3(ivec3(ivec2(cell),stream));
  h=h*1664525u+1013904223u;
  h.x+=h.y*h.z;
  h.y+=h.z*h.x;
  h.z+=h.x*h.y;
  h^=h>>16u;
  h.x+=h.y*h.z;
  h.y+=h.z*h.x;
  h.z+=h.x*h.y;
  return vec3(h>>9u)*(1./8388608.);
}
vec3 stellarLight(vec2 p,float pixels,float scale,int stream){
  // Let the continuous band carry the light once even the cell cannot
  // be resolved, e.g. in highly curved areas of the suspended lens.
  float pitch=pixels*scale;
  if(pitch>=.414)return vec3(0.);
  vec2 cell=p*scale;
  vec3 star=orbitalSeed(floor(cell),stream);
  vec2 d=fract(cell)-(.36+.28*star.xy);
  float power=pow(star.z,14.);
  float sigma=scale*(.00034+.00026*power);
  // Integrate the photosite into the point spread and conserve its
  // flux as the viewport shrinks. Taper the far tails before cell edges.
  float width2=sigma*sigma+.45*pitch*pitch;
  // In the Lambert chart, radial and transverse lengths scale by
  // cos(theta/2) and its reciprocal. Recover the angular size of each
  // footprint to keep the lights circular next to the horizon.
  float k2=max(.05,1.-.25*dot(p,p));
  float radial=dot(d,p);
  float r2=k2*dot(d,d)+radial*radial*(.25+.25/k2);
  float density=exp(-r2/width2)*sigma*sigma/width2*(1.-smoothstep(.074,.1296,dot(d,d)));
  density*=1.-smoothstep(.24,.414,pitch);
  vec3 temperature=mix(vec3(.56,.76,1.),vec3(1.,.796,.522),star.y);
  return temperature*(power*(.069+1.14*power*power*power*power))*density;
}
vec3 earthStars(vec3 rd,float pixels){
  // Lambert equal-area chart with its antipode hidden inside the Earth
  // throughout the orbit. No pole or longitude seam lies over the roof.
  vec3 zenith=normalize(vec3(.365,.922,.136));
  vec3 west=normalize(vec3(.922,-.365,0.));
  vec2 map=vec2(dot(rd,west),dot(rd,cross(zenith,west)))*
    inversesqrt(max(.05,.5+.5*dot(rd,zenith)));
  vec3 stars=stellarLight(map,pixels,84.,23);
  vec3 pole=normalize(vec3(.43,-.16,.888));
  float latitude=dot(rd,pole);
  if(abs(latitude)>.48)return stars;
  // A cooler unresolved star field around the bulge, split by two
  // dark dust lanes. The weather atlas supplies the small-scale
  // structure, sampled at fixed celestial coordinates, never Earth UVs.
  vec3 east=normalize(cross(vec3(.7,.69,-.214),pole));
  float core=dot(rd,cross(pole,east));
  float lon=atan(dot(rd,east),core)*.159154943;
  float lod=log2(max(1.,pixels*float(textureSize(earthMap,0).x)));
  vec3 dust=textureLod(earthMap,vec2(2.*lon+.412,.68+latitude*.57),lod).rgb;
  float lane=latitude+.125*(dust.b-.52)+.023*(dust.g-.3);
  vec2 knots=textureLod(earthMap,vec2(5.*lon+.231,1.76*lane+.857),lod+.75).rg;
  float bulge=smoothstep(.26,1.,core);
  float width=mix(21.,11.,bulge);
  float disc=exp(-width*abs(lane));
  float split=lane+.008+.018*knots.g;
  float extinction=1.-(.58+.38*dust.g)*exp(-1800.*split*split);
  float veil=disc*extinction*(.18+.64*dust.r+.73*knots.r);
  float falloff=1.-smoothstep(.28,.48,abs(latitude));
  vec3 cloud=mix(vec3(.014,.02,.034),vec3(.062,.052,.057),bulge);
  vec3 faint=stellarLight(map,pixels,147.,67);
  return stars+falloff*(cloud*veil+faint*(.05+.96*veil));
}
vec3 earthCities(float emission,float cloud,float air){
  float e=max(0.,2.*emission-1.006);
  // Preserve the fine lines between towns when the horizon foreshortens
  // them to a fraction of a pixel. The densest cores approach warm white.
  float radiance=e*(.344+e*e*(.37+2.58*e*e));
  vec3 hue=mix(vec3(1.,.306,.074),vec3(1.,.823,.57),e*e);
  return hue*radiance*(1.-.945*cloud)*air;
}
vec3 stormLight(vec2 low,vec2 storm,vec2 cells,float opacity){
  // One small patch of towering cloud can light up from within.
  // Schedule the return stroke on the same moving cell as the first.
  vec2 front=low*13.7;
  vec3 seed=orbitalSeed(floor(front),31);
  float rate=.042+.04*seed.x;
  float t=(fract(clockTime*rate+seed.z)-.5)/rate;
  vec2 d=fract(front)-(.26+.48*seed.xy);
  d+=vec2(.046,.039)*(cells-vec2(.25,.33));
  float flash=exp(-87.*t*t)+.34*exp(-65.*(t-.259)*(t-.259));
  float spread=exp(-123.*dot(d,d));
  float cloud=opacity*(.11+.43*storm.g+.63*cells.g)*(.24+storm.r);
  return vec3(.17,.246,.421)*cloud*flash*spread;
}
// The terminator crosses the near side of the planet first. Distant
// cloud tops retain their copper light while the coasts have lit up.
vec3 earthTwilight(vec3 day,vec3 dark,float edge,float solarHeight){
  float shade=smoothstep(-.086,.088,.615*night-.236-solarHeight);
  vec3 warm=vec3(1.+.32*shade,1.-.69*shade,1.-.81*shade);
  return mix(day*warm,dark,shade)*smoothstep(0.,.006,edge);
}
vec3 orbitalSky(vec3 rd){
  vec3 axis=earthAxis();
  float q=dot(rd,axis),edge=q-limbCos;
  float footprint=max(length(dFdx(rd)),length(dFdy(rd)));
  vec3 sky=earthAir(edge,min(.02,fwidth(edge)))+sunThroughLimb(rd,axis,edge,footprint);
  if(edge<0.)return sky+vec3(.0016,.0024,.0042)+earthStars(rd,footprint);
  float grazing=exp(-edge*14.);
  float sunAngle=dot(rd,sunDir);
  float light=.26+.74*smoothstep(.6,.999,sunAngle);
  float range=earthRange(q,0.);
  vec2 base=earthOrigin(),chart=earthChart(rd,axis);
  vec2 ground=base+chart*range;
  vec2 wind=vec2(.000017,.000002)*clockTime;
  vec2 low=base+chart*earthRange(q,.0013)+wind;
  vec2 high=base+chart*earthRange(q,.0034)+vec2(.000035,.000008)*clockTime;
  // Subdivide the coastal shelf with smaller islands, using a second
  // scale of the same relief and its matching road and settlement map.
  vec4 relief=texture(earthMap,ground,-.32);
  vec4 islands=texture(earthMap,mat2(1.766,1.432,-1.432,1.766)*ground+vec2(.083,.605),-.48);
  vec2 storm=texture(earthMap,low).rg;
  vec2 leeSide=texture(earthMap,mix(low,ground+wind,.35)).rg;
  vec2 cells=texture(earthMap,low*5.3+vec2(.125,.637),-.38).rg;
  vec2 wisps=texture(earthMap,high*vec2(2.72,5.68)+vec2(.76,.43),-.31).rg;
  float lee=texture(earthMap,ground+wind+vec2(.004,.005)).g;
  float cover=smoothstep(.14,1.,storm.g);
  float cumulus=.95*max(0.,cells.g-.14)*(.46+.54*storm.g);
  float cirrus=.205*wisps.g*wisps.g;
  float flank=(1.-cover)*.54*leeSide.g;
  float opacity=1.-(1.-cover-flank)*(1.-cumulus)*(1.-cirrus);
  float direct=clamp(storm.r+.428*(cells.r-.243),0.,1.);
  direct=mix(cumulus*cells.r,direct,cover)*(1.-cirrus)+cirrus*wisps.r;
  direct+=.31*flank*leeSide.r;
  float shelf=smoothstep(.205,.382,relief.b);
  float land=max(smoothstep(.488,.517,relief.b),shelf*smoothstep(.506,.546,islands.b));
  vec3 ocean=mix(vec3(.014,.034,.065),vec3(.031,.081,.127),smoothstep(.395,.501,relief.b));
  vec3 coast=mix(vec3(.048,.065,.067),vec3(.021,.033,.047),smoothstep(.515,.684,relief.b));
  vec3 daylight=mix(ocean,coast,land);
  daylight*=.88-.61*lee+.26*light;
  // Reflected sunlight from a rough ocean, broken by the wind field and
  // absent on the land. It follows the underlying ocean as it rotates.
  float sunTrack=dot(rd,cross(sunDir,axis));
  float glint=exp(-178.*sunTrack*sunTrack-10.*abs(edge-.086))*smoothstep(.9,.98,sunAngle);
  float glitter=1.61*cells.r*cells.r+.17*wisps.r;
  daylight+=vec3(4.2,2.31,.952)*glint*(1.-land)*(1.-.86*lee)*(.092+glitter);
  daylight+=vec3(.049,.102,.186)*grazing;
  vec3 white=mix(vec3(.77,.85,1.),vec3(1.,.817,.627),light);
  // Blue self-shadow below the warm sun-facing lip. The fine high
  // wisps parallax against a separately advected lower cloud deck.
  vec3 vapour=vec3(.021,.042,.08)*opacity+white*direct*direct*(.55+.45*light+.81*grazing);
  vapour+=white*light*(.21*flank*leeSide.r+.15*cirrus*wisps.r)*(1.-cover);
  daylight=daylight*(1.-opacity)+vapour;
  daylight+=grazing*grazing*vec3(.183,.321,.524);
  daylight+=vec3(.42,.218,.112)*grazing*exp(-28.*(1.-sunAngle));
  vec3 nightside=vec3(.0024,.0036,.0051)+vec3(.018,.022,.024)*direct;
  nightside+=vec3(.003,.005,.009)*grazing;
  nightside+=earthCities(relief.a,opacity,1.-grazing*grazing)*(.31+.83*islands.r);
  nightside+=earthCities(islands.a,opacity,1.-grazing*grazing)*shelf*1.47;
  if(night>.38){
    // The orange, diffuse reflection on a cloud base survives even
    // where the streets themselves disappear behind the denser layer.
    float soft=textureLod(earthMap,ground,log2(.004*float(textureSize(earthMap,0).x))).a;
    vec3 backlight=vec3(.47,.146,.038)*max(0.,soft-.504)*opacity;
    nightside+=smoothstep(.38,.81,night)*(1.-grazing)*(backlight+stormLight(low,storm,cells,opacity));
  }
  return sky+earthTwilight(daylight,nightside,edge,range*sunAngle);
}
// One filtered tap for rough metals, the moving water skin and the many
// smaller drops. Keep silhouettes, coastlines and the sun co-registered.
vec3 orbitalEnv(vec3 rd){
  vec3 axis=earthAxis();
  float q=dot(rd,axis),edge=q-limbCos;
  vec3 sky=earthAir(edge,.0024)+sunThroughLimb(rd,axis,edge,.0024);
  if(edge<0.)return sky+vec3(.0016,.0024,.0042);
  float grazing=exp(-edge*14.);
  float range=earthRange(q,.0013);
  vec4 m=textureLod(earthMap,earthOrigin()+earthChart(rd,axis)*range,.65+2.*grazing);
  vec3 day=vec3(.017,.041,.083)+vec3(.583,.551,.524)*m.r*m.r;
  day+=vec3(.177,.284,.466)*grazing;
  vec3 dark=vec3(.0029,.0047,.008)+vec3(.014,.021,.033)*m.r;
  dark+=earthCities(m.a,m.g,1.-grazing);
  return sky+earthTwilight(day,dark,edge,range*dot(rd,sunDir));
}
`,
    Gp = `uniform sampler2D surfaces,relief,plates,orbitInk;

// Pavillon's 5 x 5 sheet includes a 1/32 wrap border. Keep the derivatives
// of the unwrapped cloth so each turn of a tube uses the same mip.
vec2 finishAtlas(int layer,vec2 uv){
  float row=floor(float(layer)*.2);
  return (vec2(float(layer)-5.*row,4.-row)+.03125+.9375*fract(uv))*.2;
}

vec3 finishGradient(vec3 p,vec3 n,vec2 u,vec2 v,vec2 slope){
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 a=cross(dy,n),b=cross(n,dx);
  vec3 t=a*u.x+b*v.x,s=a*u.y+b*v.y;
  float norm=inversesqrt(max(1e-18,max(dot(t,t),dot(s,s))));
  return normalize(n+sign(dot(dx,a))*norm*(slope.x*t+slope.y*s));
}

vec3 finishNormal(vec3 p,vec3 n,vec2 uv,vec2 slope){
  return finishGradient(p,n,dFdx(uv),dFdy(uv),slope);
}

// Integrate both axes of the recessed joint over the projected pixel.
// A distant strip of glazed tiles keeps its colour when the pitch falls
// below a pixel, without the grout swallowing every other reflection.
vec2 jointArea(vec2 p,float gap){
  return floor(p)*gap+min(fract(p),gap);
}
vec2 jointCover(vec2 grid,vec2 span,float gap){
  vec2 a=grid+.5*gap;
  return clamp((jointArea(a+.5*span,gap)-jointArea(a-.5*span,gap))/span,0.,1.);
}

vec4 materialSeed(vec2 cell){
  // The 512² repeating pattern is a power of two, including on compact.
  ivec2 mask=textureSize(noiseMap,0)-ivec2(1);
  return texelFetch(noiseMap,(ivec2(floor(cell))*ivec2(137,273))&mask,0);
}

// The copied observation gallery is translated from Bassin n° 2.
// Tile centres, rust rings and drying patches keep the original phase.
const vec3 galleryOffset=vec3(.25,0.,-63.12);

// Two leaves of a hand-coloured ephemeris on the reading desk. Work
// in millimetres and widen the ink as the page recedes to keep thin
// rulings stable. The asymmetric penumbra follows the green desk lamp.
float penLine(float d,float width,float aa){
  return min(1.,width/aa)*(1.-smoothstep(0.,max(width,aa),abs(d)));
}
float armShade(vec2 p,vec2 end){
  vec2 a=vec2(46.,-82.),v=end-a;
  float t=clamp(dot(p-a,v)/dot(v,v),0.,1.);
  vec2 d=p-a-t*v;
  return (1.-smoothstep(2.,16.-7.*t,length(d)))*(.24+.23*t);
}
vec3 almanac(vec2 q,vec3 base){
  vec2 p=(q+vec2(2.,0.))*1000.;
  float aa=max(.38,.91*length(fwidth(p)));
  vec2 a=vec2(abs(p.x)-99.,p.y);
  vec2 edge=abs(a)-vec2(79.,116.);
  float box=max(edge.x,edge.y);
  float ink=.7*penLine(box,1.25,aa)+.47*penLine(box+3.,.74,aa);
  float red=0.,shade=1.;
  if(p.x<0.){
    // First to last contact, with the middle disc dark. Register the
    // progression above the ten curved rulings and the unfinished trace.
    vec2 phase=vec2(mod(a.x+14.,28.)-14.,p.y+98.);
    float shift=.34*(a.x-phase.x);
    if(abs(a.x)<70.){
      float sun=length(phase),moon=length(phase-vec2(shift,1.8));
      red=1.-smoothstep(9.-aa,9.+aa,sun);
      ink+=.97*red*(1.-smoothstep(8.-aa,8.+aa,moon));
    }
    vec2 g=a+vec2(69.,85.);
    if(abs(a.x)<69.&&abs(p.y+8.5)<77.){
      ink+=.52*penLine(mod(g.y+8.5,17.)-8.5,.99,aa);
      ink+=.32*penLine(mod(g.x+5.75,11.5)-5.75,.71,aa);
      red+=.74*penLine(g.y-76.5,1.1,aa);
      float trace=g.y-76.5+48.*sin(.042*g.x+.51);
      if(g.x<117.)ink+=penLine(trace,2.29,aa);
      float x=round(g.x/11.5)*11.5;
      if(x<117.)ink+=1.-smoothstep(.95,2.15+aa,length(vec2(x-g.x,g.y-76.5+48.*sin(.042*x+.51))));
    }
    vec2 seal=a-vec2(-48.,89.);
    float r=length(seal);
    red+=penLine(r-13.,1.87,aa)+penLine(r-9.,.68,aa);
    red+=penLine(abs(seal.x)+abs(seal.y)-6.,1.25,aa);
  }else{
    vec2 dial=a-vec2(4.,11.);
    float r=length(dial);
    float turn=atan(dial.y,dial.x)/6.2831853;
    float tick=abs(fract(72.*turn+.5)-.5);
    float major=abs(fract(12.*turn+.5)-.5);
    if(r<68.&&r>(major<.064?60.:64.))
      ink+=penLine(tick*5.69,.97,aa);
    ink+=penLine(r-68.,1.31,aa)+penLine(r-29.,1.3,aa);
    ink+=.61*penLine(r-59.,.86,aa);
    if(r<72.)red=.74*penLine(min(abs(dial.x),abs(dial.y)),.93,aa);
    float ellipse=length(vec2(.86*dial.x,.52*dial.x+1.44*dial.y));
    red+=penLine(ellipse-46.,1.64,aa);
    float bead=length(dial-vec2(-25.,37.));
    ink+=1.-smoothstep(5.-aa,5.+aa,bead);
    red+=penLine(bead-8.,.99,aa);
    shade-=armShade(p,vec2(54.,66.))+armShade(p,vec2(153.,50.));
  }
  base=mix(base,vec3(.44,.077,.025),min(.87,red));
  return shade*mix(base,vec3(.014,.044,.056),min(.96,ink));
}

// Gilding on curved morocco spines. Follow the series colour on the
// shelf, leave a few volumes plain and wear the foil at the hinges.
void goldLeaf(vec2 st,vec4 grain,inout vec3 base,inout float rough,inout float metal){
  float band=floor((st.y+.25)/8.);
  st.y-=8.*band;
  int die=int(floor((st.y+.25)*.5));
  vec2 p=vec2((st.x+3.5)*56.,(st.y-2.*float(die))*310.);
  vec2 a=abs(p-vec2(0.,110.));
  float aa=max(.46,.75*length(fwidth(p)));
  float rub=smoothstep(19.,28.,a.x);
  base*=mix(1.12,.59,rub)*(.85+.31*grain.b);
  rough=.53+.14*grain.r;
  if(die==3)return;
  float line=penLine(max(a.x-21.,a.y-59.),1.4,aa);
  line+=penLine(max(a.x-18.,a.y-55.),.83,aa);
  float corner=length(a-vec2(18.,55.));
  if(a.x<18.&&a.y<55.)line+=penLine(corner-8.,1.48,aa);
  vec2 b=vec2(p.x,p.y-110.);
  float dist=length(b);
  if(die==0){
    line+=penLine(dist-13.,1.54,aa);
    line+=penLine(length(b-vec2(3.9,1.4))-9.,1.98,aa);
  }else if(die==1){
    line+=penLine(a.x+.31*a.y-11.,1.48,aa);
    line+=penLine(a.x+.31*a.y-6.,.82,aa);
  }else{
    line+=penLine(dist-14.,.91,aa);
    line+=penLine(dist-8.-3.*cos(6.*atan(b.y,b.x)),1.47,aa);
  }
  line+=penLine(length(a-vec2(0.,42.))-2.,1.68,aa);
  if(band>0.){
    float title=band-1.;
    vec2 tile=vec2(1712.+mod(title,2.)*168.,floor(title*.5)*128.);
    vec2 q=vec2(st.x+4.,(.862-p.y/310.)/.132);
    vec2 at=(tile+clamp(q,.01,.99)*vec2(168.,128.))/vec2(2048.,1024.);
    line+=texture(orbitInk,at).r*1.32*step(abs(q.y-.5),.5);
  }
  float foil=clamp(line,0.,1.)*(.51+.49*grain.a);
  base=mix(base,vec3(.78,.46,.135),foil);
  rough=mix(rough,.286,foil);
  metal=.71*foil;
}

void ceramicFinish(vec3 p,vec3 n,vec2 st,int fx,vec3 glaze,
  inout vec3 base,inout vec2 slope,inout float rough){
  bool basin=fx==100;
  bool observation=p.x>5.11&&p.y<-.24;
  vec2 grid=st*(basin?10.:fx==2?8.:fx==148?20.:4.);
  float gap=basin?.022:fx==2?.024:fx==148?.061:fx==1?.016:.011;
  if(observation){
    vec3 world=p+galleryOffset;
    vec2 face=abs(n.y)>.76?vec2(world.x,-world.z):abs(n.x)>.6?world.zy:world.xy;
    grid=face*(fx==1?40.:5.);
    gap=fx==1?.086:.0176;
  }
  vec2 span=max(fwidth(grid),vec2(.002));
  vec2 seam=jointCover(grid,span,gap);
  float tile=(1.-seam.x)*(1.-seam.y);
  vec2 q=fract(grid)-.5;
  vec2 roll=smoothstep(vec2(.46-.5*gap),vec2(.5-.5*gap),abs(q))*sign(q);
  vec2 visible=1.-smoothstep(vec2(.02),vec2(.24),span);
  vec3 firing=textureLod(noiseMap,(floor(grid)+.5)/83.,0.).rgb-.5;
  firing*=1.-smoothstep(.37,1.55,max(span.x,span.y));
  vec4 flecks=texture(noiseMap,st*1.772)-.5;
  // A slight crown on each biscuit, brighter along the rounded edges.
  // Individual courses lean a fraction of a degree in the mortar bed.
  slope=.19*slope+tile*(.42*roll*visible+.038*q*visible+.023*firing.xy+.028*flecks.xy);
  vec3 enamel=base*glaze*(1.+(observation?.263:.157)*firing.r+.055*flecks.g);
  vec3 joint=basin?vec3(.088,.107,.102):vec3(.285,.256,.202);
  if(fx==148){
    joint*=.24;
    enamel*=.88+.47*firing.r;
    slope+=.073*firing.gb;
  }else if(observation)joint*=.34;
  else if(fx==2)joint*=.59;
  base=mix(joint*(.91+.174*flecks.r),enamel,tile);
  rough=mix(.76,rough+.084*firing.b+.048*flecks.g,tile);
  if(observation){
    // Dirt lodges in the unglazed edge, with a little more in the
    // corners. Average the shoulders when a joint is narrower than a pixel.
    vec2 shoulder=jointCover(grid,span,fx==1?.18:.106);
    float soil=smoothstep(-.12,.28,.48*flecks.g+.52*flecks.a+.23*firing.r);
    float grit=clamp(.62*(shoulder.x+shoulder.y)+.56*(1.-tile),0.,1.)*soil*(.48+.52*abs(n.y));
    base*=1.-vec3(.48,.68,.78)*grit;
    rough+=.145*grit;
    if(all(bvec2(n.y>.8,p.y< -2.65))){
      // Rust leaches from the four steel shoes of each bench.
      float bay=abs(p.z+9.3+5.91*clamp(round((-p.z-9.3)/5.91),0.,2.));
      float leg=length(vec2(abs(p.x-8.6865)-.1405,bay-.916));
      float spread=1.-smoothstep(.052,.174,leg+.066*flecks.g+.024*flecks.a);
      base*=1.-vec3(.57,.84,.95)*spread;
    }
  }else if(basin){
    // Tiny deposits in the shoulder of the grout remain visible through
    // the water even when the joints themselves are in shadow.
    vec2 bed=jointCover(grid,span,.069);
    float deposit=smoothstep(.062,.284,.54*flecks.a+.37*flecks.g+.21*firing.r);
    base*=1.-vec3(.195,.241,.26)*min(1.,bed.x+bed.y)*deposit;
    if(all(bvec2(p.y>-.68,abs(n.y)<.5))){
      // The old tide line stays on the wall. As the water rises out of
      // the basin, it leaves a draining film on the newly exposed rows.
      float trail=texture(noiseMap,st*vec2(3.81,.116)).a-.5;
      float h=p.y+.13+.021*flecks.r+.006*trail;
      float chalk=(1.-smoothstep(.002,.047,abs(h)))*smoothstep(-.11,.23,trail+.42*flecks.a);
      float drain=smoothstep(-.029,.007,p.y-poolLevel)*(1.-smoothstep(-.068,.014,h-.085*trail));
      base=mix(base,vec3(.52,.57,.542),.29*chalk);
      base*=1.-(.06+.16*(1.-tile))*drain;
      slope*=1.-.346*drain;
      rough=mix(rough+.21*chalk,.074+.045*trail,drain*(.47+.53*tile));
    }
  }
}

// Localised scale follows the pressed collars, holes in the rain rose
// and floor grates. The origin of each is the stall plumbing centreline.
void showerScale(vec3 p,inout vec3 base,inout float rough,inout float metal,inout vec2 slope){
  float z=abs(p.z+27.-2.*clamp(round((p.z+27.)*.5),0.,3.));
  float d;
  if(p.y<.068){
    float grate=length(vec2(p.x-19.9,z));
    float pipe=length(vec2(p.x-20.492,z-.181));
    d=min(abs(grate-.139),abs(pipe-.061));
  }else if(p.x>20.574){
    float foot=length(vec2(z-.181,p.y-.333));
    float valve=length(vec2(z-.181,p.y-1.086));
    float boss=length(vec2(z,p.y-1.978));
    d=min(min(abs(foot-.036),abs(valve-.058)),abs(boss-.128));
  }else if(abs(p.y-2.191)<.014&&p.x<20.1){
    float r=length(vec2(p.x-19.9,z));
    float row=clamp(round((r-.034)/.03),0.,3.);
    float holes=8.+6.*row;
    float sector=fract(holes*atan(z+.0000001,p.x-19.9)/6.2831853)-.5;
    vec2 centre=vec2(r-(row<.5?.036:.034+.03*row),r*sector*6.2831853/holes);
    d=min(abs(r-.145),abs(length(centre)-.004)*2.);
  }else return;
  vec2 uv=p.zy+vec2(.52,1.14)*p.x;
  vec4 grit=texture(noiseMap,uv*3.2);
  float band=1.-smoothstep(.001,.019,d+.011*(grit.g-.5));
  float crust=band*smoothstep(.39,.725,.58*grit.a+.42*grit.g);
  base=mix(base*(1.-.157*band),vec3(.586,.526,.384),.43*crust);
  slope+=.18*crust*(grit.ag-.5);
  rough+=.224*crust;
  metal*=1.-.57*crust;
}

void deckFinish(vec3 p,vec2 st,bool print,vec3 aggregate,
  inout vec3 base,inout vec2 slope,inout float rough){
  vec4 drift=texture(noiseMap,st*vec2(.071,.063));
  vec4 film=texture(noiseMap,st*vec2(.331,.432)+.144*(drift.rb-.5));
  vec4 bead=texture(noiseMap,st*vec2(1.72,1.41));
  vec2 edge=max(abs(p.xz-vec2(0.,-12.5))-vec2(5.,12.5),vec2(0.));
  float rim=1.-smoothstep(.42,2.2,length(edge));
  // At impact the deep end floods the nearest bays. The thinnest parts
  // of the film break up first and leave pockets of water in the grain.
  float wash=0.;
  if(all(bvec2(impact>-.1,impact<46.))){
    float arrive=impact-.32*max(0.,distance(p.xz,vec2(0.,-19.))-4.);
    wash=smoothstep(-.1,.6,arrive)*(1.-smoothstep(2.,38.,arrive))*
      (1.-smoothstep(4.,12.,abs(p.z+19.)))*rim;
  }
  // A second damp patch feeds out from the hem of the bath sheet.
  float hem=1.-smoothstep(.13,.61,distance(p.xz,vec2(6.64,.977))+.17*(film.g-.5));
  float depth=.55*film.g+.32*film.r+.13*bead.g+.079*(bead.a-.5)+.238*rim+.27*wash+
    .193*hem+.099*(drift.g-.5);
  float feather=max(.03,.5*fwidth(depth));
  float flood=smoothstep(.614-feather,.614+feather,depth);
  float damp=smoothstep(.394,.635,depth);
  float wet=print?1.:flood;
  float quartz=smoothstep(.659,.954,aggregate.g);
  // Fine cleaning marks run across the chips. Chalk outlines the former
  // waterline where evaporation has exposed the polished cement again.
  vec2 sweep=mat2(.8,.6,-.6,.8)*st;
  vec2 marks=sweep*vec2(6.33,.187)+.012*drift.rb;
  vec2 mx=dFdx(marks),my=dFdy(marks);
  float scuff=0.;
  if(all(bvec2(wet<1.,film.a>.44))){
    float scratch=textureGrad(noiseMap,marks,mx,my).a;
    scuff=smoothstep(.638,.894,scratch)*smoothstep(.44,.711,film.a)*(1.-wet);
  }
  float chalk=(1.-smoothstep(.005,.059,abs(depth-.563)))*smoothstep(.43,.74,bead.r)*(1.-wet);
  // The chips in the source sheet are cream. Balance their white point
  // against the cooler cement and let the window supply the ochre cast.
  base*=aggregate*aggregate*vec3(.533,.618,1.081);
  if(print){
    // The sole touches high chips first. The last few steps leave a
    // discontinuous trace as the film drains out between the toes.
    float contact=smoothstep(.29,.633,.56*bead.a+.44*bead.g+.12*quartz+.039*p.z);
    base*=1.36-.51*contact;
    rough+=.128*(1.-contact);
  }else{
    base*=1.-.356*damp+.184*chalk+.16*scuff;
    rough=mix(rough+.134-.103*damp+.068*(bead.g-.5)-.046*quartz,
      .047+.028*bead.g,flood)+.118*chalk+.173*scuff;
  }
  // The thin lip of each island of water bends the reflected mullions.
  // Its interior is much flatter than the chips in the poured stone.
  float lip=print?0.:flood*(1.-flood);
  slope*=mix(.179,.011,wet);
  slope+=(.018-.008*wet)*(film.rb-.5)+(.009+.208*lip)*(bead.gb-.5);
  // Rounded beads between the footprints and the drain. Resolve their
  // meniscus only while several pixels still fit across each drop.
  vec2 cell=st*24.;
  float width=max(fwidth(cell).x,fwidth(cell).y);
  if(all(bvec3(wet<1.,rim>.01,width<.31))){
    vec4 seed=materialSeed(cell);
    vec2 delta=fract(cell)-.5-.51*(seed.xy-.5);
    float r=.034+.161*seed.w*seed.w;
    float drop=(1.-smoothstep(r-.5*width,r+.5*width+.001,length(delta)))*
      smoothstep(.51,.73,seed.z+.14*wash)*rim*(1.-wet)*(1.-smoothstep(.055,.31,width));
    slope+=.63*drop*delta/r;
    rough=mix(rough,.051,drop);
    base*=1.-.237*drop;
  }
}

// Finger oil is a variation in gloss, with only a trace of colour.
// Integrate the ridge pattern down to a soft oval as the view recedes.
float fingerOil(vec2 q,vec4 marks){
  vec2 cells=q*vec2(19.7,23.1);
  float aa=max(fwidth(cells).x,fwidth(cells).y);
  if(aa>.147)return 0.;
  vec4 seed=materialSeed(cells);
  vec2 mm=(fract(cells)-.5-.435*(seed.xy-.5))*vec2(50.76,43.29);
  float tilt=1.23*(seed.g-.5);
  mm=mat2(1.,tilt,-tilt,1.)*mm;
  float tip=1.-smoothstep(.56,1.1,length(mm*vec2(.134,.094)));
  float glaze=smoothstep(.46,.78,seed.a+.37*(marks.g-.5));
  float phase=length(vec2(mm.x+.033*mm.y*mm.y,.78*mm.y+.24*abs(mm.x)))*2.18;
  float ridge=cos(phase*6.2831853)*(1.-smoothstep(.17,.53,fwidth(phase)));
  return tip*glaze*(.67+.33*ridge)*(1.-smoothstep(.048,.145,aa));
}

void metalFinish(vec3 p,vec2 st,vec3 tint,vec3 grain,
  inout vec3 base,inout vec2 slope,inout float rough,inout float metal){
  // The worn edge of a handrail is continuous across splices, whereas
  // machining follows each separate piece of brass or stainless steel.
  vec2 q=vec2(p.z+.847*p.x,p.y-.513*p.x+.17*p.z);
  vec4 touch=texture(noiseMap,q*vec2(.83,1.76));
  vec4 marks=texture(noiseMap,st*vec2(4.67,.31));
  float line=marks.a-.5;
  float brass=smoothstep(.028,.193,tint.r-tint.b);
  float oxidation=.438*touch.g+.34*touch.a+.222*marks.g;
  float bloom=smoothstep(.548,.716,oxidation)*brass;
  float dulled=.151*touch.g+.118*marks.r+.109*line-.126;
  slope*=.041+.226*rough+.421*bloom;
  slope.x+=.034*line;
  slope+=.087*brass*(marks.ga-.5);
  rough+=dulled+.32*bloom;
  base*=grain*(1.11-.29*dulled+.48*brass*(touch.r-.5));
  base=mix(base,vec3(.071,.235,.204),bloom);
  metal*=1.-.81*bloom;
  if(all(bvec3(steps>24,brass>.2,abs(p.y-1.05)<.336||abs(p.y-4.52)<.379))){
    float oil=fingerOil(q,marks)*(1.-bloom);
    base*=1.-.073*oil;
    rough+=.201*oil;
    metal*=1.-.121*oil;
  }
}

// A small satin-stitched sunrise near the hanging corner of the yellow
// bath sheet. The embroidery follows the pleats in the cloth's own UVs.
float towelCrest(vec2 st){
  vec2 mm=(st-vec2(.457,3.163))*vec2(360.,-360.);
  float aa=max(.43,.68*length(fwidth(mm)));
  if(any(greaterThan(abs(mm),vec2(44.)))||aa>12.)return 0.;
  float x=abs(mm.x),h=mm.y,r=length(mm);
  float disk=penLine(r-15.4,2.43,aa)+.7*penLine(r-11.3,1.2,aa);
  float theta=atan(x+.00001,h);
  float ray=penLine(sin(10.*theta)*r*.1,1.6,aa);
  float rim=30.7+3.4*cos(20.*theta);
  float fan=disk+ray*smoothstep(17.,21.,r)*(1.-smoothstep(rim-2.,rim+1.,r));
  float line=penLine(h,1.93,aa)*(1.-smoothstep(34.,38.,x));
  float wake=abs(h+10.5-1.27*cos(x*.319))-3.34;
  line+=penLine(wake,1.81,aa)*(1.-smoothstep(24.,29.,x));
  return sat(line+fan*smoothstep(.1,3.1,h))*(1.-smoothstep(4.5,12.,aa));
}

// As in Bassin n° 2, broaden highlights on a subpixel roll of chrome
// or glaze while keeping a polished flat film sharp.
void filterFinish(vec3 n,inout vec3 base,inout float rough){
  vec3 gx=dFdx(n),gy=dFdy(n);
  float variance=max(dot(gx,gx),dot(gy,gy));
  rough=max(.046,rough);
  rough=min(sqrt(rough*rough+min(.038,.24*variance)),.975);
  base=clamp(base,0.,.978);
}

void orbitCraft(int fx,vec3 p,inout vec3 n,vec2 st,inout vec3 base,inout float rough,inout float metal);

void orbitFinish(vec3 p,inout vec3 n,vec2 st,vec4 mat,vec4 tint,
  inout vec3 base,inout float rough,inout float metal){
  int id=int(mat.x),fx=int(mat.w);
  if(id==18||id==19||id==20||id==21)return;
  if(id==16&&fx==109){
    base*=texture(plates,st).rgb;
    return;
  }
  // All opaque tags in this range belong to the three suites.
  // The glass variants were handled by the early return above.
  if(fx>=160&&fx<=172){
    orbitCraft(fx,p,n,st,base,rough,metal);
    filterFinish(n,base,rough);
    return;
  }
  bool deck=all(bvec2(id==40,fx==102||fx==121));
  bool carpentry=id==1||id==41;
  bool walnut=all(bvec2(p.x>7.2,p.y>-.01));
  bool crossGrain=all(bvec2(carpentry,fx==122||fx==78));
  // Shared Shop material IDs map to the original baked sheet, even
  // when several finishes use the same underlying porcelain or grain.
  int layer=id;
  if(id>=12){
    layer=id<16?id:10;
    layer=id==40?18:layer;
    layer=deck?16:layer;
    layer=id==23?24:layer;
    layer=id==24||id==12?2:layer;
    layer=id==26?0:layer;
    layer=id==29?6:layer;
    layer=id==25?8:layer;
    layer=id==30||id==35||id==36?11:layer;
  }
  int wood=walnut?17:1;
  layer=carpentry?wood:layer;
  bool leather=all(bvec3(id==6,st.x>=-4.01,st.x<=-2.99));
  vec2 uv=mix(st,st.yx,bvec2(crossGrain));
  uv=mix(uv,st*vec2(.106,.603),bvec2(leather));
  vec2 coord=finishAtlas(layer,uv),dx=dFdx(uv),dy=dFdy(uv);
  vec3 albedo=textureGrad(surfaces,coord,.1875*dx,.1875*dy).rgb;
  vec2 slope=2.*textureGrad(relief,coord,.1875*dx,.1875*dy).rg-1.;
  switch(id){
    case 1: case 41: {
      // Balance the warm atlas to retain the fitted joinery's walnut stain.
      vec3 timber=albedo*(walnut?vec3(.824,1.244,2.269):vec3(1.04,1.42,2.14));
      vec4 oil=texture(noiseMap,uv*(walnut?vec2(3.97,.612):vec2(.612,3.97)));
      float pore=oil.a-.5;
      base*=timber*timber*(.838+.313*oil.g+.207*pore);
      slope*=.07+.27*rough;
      slope+=vec2(.028,.007)*pore;
      rough+=.108*(oil.r-.51)+.129*((walnut?.68:.82)-timber.g);
      if(walnut&&steps>24){
        // Fine open vessels running with the grain. Worn lacquer at
        // hand height leaves glossy islands between the exposed fibres.
        vec2 cut=uv*vec2(10.2,.474)+.024*(oil.rg-.5);
        vec4 vessel=texture(noiseMap,cut);
        float pits=smoothstep(.672,.93,vessel.a+.082*(oil.g-.5));
        float polish=smoothstep(.443,.703,.61*oil.r+.39*vessel.r);
        float height=min(abs(p.y-1.06),abs(p.y-4.51));
        float satin=polish*(1.-smoothstep(.088,.429,height));
        base*=1.-vec3(.143,.207,.238)*pits+.037*satin;
        slope.x+=.021*(vessel.a-.5)+.018*pits;
        rough+=.092*pits-.063*satin;
      }
      break;
    }
    case 2: {
      ceramicFinish(p,n,st,fx,albedo*albedo,base,slope,rough);
      break;
    }
    case 10: {
      metalFinish(p,st,tint.rgb,albedo*albedo,base,slope,rough,metal);
      break;
    }
    case 40: {
      if(deck){
        deckFinish(p,st,fx==121,albedo,base,slope,rough);
      }else{
        vec3 marble=texture(noiseMap,uv*vec2(.364,.743)).rgb;
        float vein=abs(.211*uv.x+.453*uv.y+.32*marble.r+.083*marble.g);
        float line=1.-smoothstep(.0004,.003+fwidth(vein),abs(fract(vein)-.5));
        base*=albedo*vec3(1.,1.048,1.126)*(1.-line*.193*marble.g);
        rough+=.065*(marble.g-.47);
        slope=.19*slope+.017*(marble.rg-.5);
      }
      break;
    }
    case 24: case 27: case 28: {
      if(fx==142){
        // The silicone gasket has a duller grain than the polished eye cup.
        // Fine rub marks run along the circumference of the moulded frame.
        vec4 scuff=texture(noiseMap,st*vec2(1.71,4.86));
        float grit=smoothstep(.69,.94,.71*scuff.a+.29*scuff.r);
        base=mix(base,vec3(.583,.424,.177),.43*grit);
        rough+=.059*(scuff.r-.5)+.122*grit;
        slope=(id==27?.203:.057)*slope+(.017+.096*grit)*(scuff.ga-.5);
      }else if(id==24&&fx==126){
        // Mineral freckles cluster around the scuffed shoulders of the
        // rotating lane floats. Both scales travel with the individual float.
        vec4 stain=texture(noiseMap,st*1.72);
        vec4 pit=texture(noiseMap,st*5.41);
        float mineral=smoothstep(.581,.776,.39*stain.a+.26*stain.g+.35*pit.a);
        base=mix(base*(.947+.116*stain.r),vec3(.043,.053,.024),.72*mineral);
        rough+=.253*mineral+.052*(pit.g-.5);
        slope=.13*slope+(.038+.113*mineral)*(pit.ga-.5);
      }else if(id==24||id==28){
        vec3 glaze=texture(noiseMap,uv*vec2(.76,1.31)).rgb-.5;
        slope=.147*slope+.036*glaze.rg;
        rough+=.047*glaze.g;
        base*=.974+.042*glaze.b+.074*(albedo.g-.73);
        if(fx==147){
          // Polished crests and hairline scratches on the moulded loungers.
          float scratches=texture(noiseMap,st*vec2(7.4,.417)).a;
          float wear=smoothstep(.592,.88,scratches);
          base*=.297+.098*wear+.074*glaze.r;
          rough+=.106+.136*wear;
          slope+=vec2(.049*(scratches-.5),.014*glaze.b);
        }
      }else{
        base*=mix(vec3(1.),albedo*albedo,.22);
        slope*=.22;
      }
      break;
    }
    case 12: {
      // Curved ivy blades already have a folded midrib in the mesh.
      float w=abs(st.x-.5),t=st.y;
      float rib=1.-smoothstep(.001,.017,w);
      float d=fx==114?min(abs(t-.15*w),abs(t-.91*w)):abs(fract(8.*t-3.6*w)-.5)*.21;
      rib+=.55*(1.-smoothstep(.001,.014,d))*(1.-smoothstep(.1,.46,w));
      rib*=1.-smoothstep(.033,.23,fwidth(st.x));
      // Smaller branches of the veins show on the thin, sunlit edge.
      // The same pigments modulate the light transmitted from behind.
      vec4 wax=texture(noiseMap,st*.743+tint.rg*4.16);
      float cut=fract(9.*t-3.4*w+wax.r*.38)-.5;
      float vein=penLine(cut,.053,max(.016,8.*fwidth(t)+2.7*fwidth(w)));
      float yellow=smoothstep(.51,.82,wax.g+.153*(t-.5));
      base*=.78+.24*t+.19*w+.33*(wax.r-.5);
      base+=vec3(.112,.105,.022)*(rib+.29*vein)+vec3(.038,.026,.003)*yellow;
      rough+=.136*(wax.g-.5)-.083*rib-.033*vein;
      slope=.52*slope+.068*(wax.ga-.5);
      break;
    }
    case 6: case 23: case 29: {
      if(leather){
        vec4 grain=texture(noiseMap,uv*1.79+.117*p.zy);
        goldLeaf(st,grain,base,rough,metal);
        slope=.11*slope+.069*(grain.rb-.5);
      }else{
        // Cloth colour is woven in. Let the yarn texture lift along the nap.
        vec4 pile=texture(noiseMap,st*2.71);
        float tuft=pile.a-.5;
        base*=albedo*albedo*(id==23?1.26:1.14)*(1.+.19*tuft);
        slope*=id==23?1.31:.66;
        rough+=.076*tuft;
        if(steps>24){
          vec2 weave=st*(id==23?193.:319.);
          vec2 yarn=1.-smoothstep(vec2(.137),vec2(.52),fwidth(weave));
          if(max(yarn.x,yarn.y)>0.){
            vec2 phase=6.2831853*(weave+.12*(pile.ga-.5));
            vec2 loop=yarn*cos(phase);
            base*=1.+.063*(loop.x+loop.y)+.081*loop.x*loop.y;
            slope+=.236*yarn*sin(phase)*(.61+.39*loop.yx);
          }
        }
        if((id==23||id==6)&&p.y>0.){
          // Broad clumps of loops cast small shadows between the finer yarns.
          // Filter the two scales separately as the towel recedes.
          float dye=smoothstep(.17,.37,tint.r-tint.b)*(1.-smoothstep(.12,.34,tint.b));
          float loops=texture(noiseMap,st*vec2(.887,.728)).a-.5;
          float dense=.176*(pile.g-.5)+.412*loops+.093*tuft;
          base*=1.-dye*(.42+dense);
          slope+=dye*.42*vec2(loops,tuft);
          if(all(bvec4(p.x>6.32,p.x<7.77,p.z>.23,p.z<1.33))&&all(bvec3(id==23,tint.r>.4,dye>.8))){
            float stitch=towelCrest(st);
            base=mix(base,vec3(.647,.481,.257)*(1.+.67*tuft),.86*stitch);
            rough-=.173*stitch;
            slope*=1.-.61*stitch;
          }
          // The hem touching the wet stone draws water up into the pile.
          float wick=1.-smoothstep(.061,.178,p.y+.036*tuft+.071*(pile.r-.5));
          base*=1.-vec3(.432,.386,.299)*wick;
          slope*=1.-.38*wick;
          rough-=.238*wick;
        }
      }
      break;
    }
    case 26: {
      vec4 streak=texture(noiseMap,uv*vec2(2.31,.367));
      float rub=smoothstep(.45,.92,streak.g*.71+streak.r*.29);
      float chip=1.-smoothstep(.54,.725,albedo.r+.049*(streak.a-.5));
      base=mix(base*(.96+.153*streak.r-.225*rub),vec3(.135,.071,.037),chip);
      rough+=.067*(streak.a-.5)+.14*rub+.26*chip;
      slope*=.173+.43*chip;
      slope+=vec2(.028,.008)*(streak.ga-.5);
      break;
    }
    case 34: {
      // Nine ribs across the narrow anti-slip insert on each stair tread.
      float row=st.y*30.;
      float fade=1.-smoothstep(.13,.67,fwidth(row));
      float crest=fade*cos(6.283185*row);
      slope=.14*slope+vec2(0.,.37*fade*sin(6.283185*row));
      base*=.85+.15*crest;
      rough+=.04-.13*crest;
      break;
    }
    case 25: {
      // A woven wire screen behind the tilted louvers of the stair vents.
      vec2 grid=st*10.;
      vec2 bars=jointCover(grid,max(fwidth(grid),vec2(.002)),.126);
      float wire=1.-(1.-bars.x)*(1.-bars.y);
      base*=.104+1.23*wire;
      metal*=wire;
      rough+=.46*(1.-wire);
      slope*=.42*wire;
      break;
    }
    case 30: {
      vec3 grit=texture(noiseMap,p.xz*3.84).rgb-.5;
      base*=albedo*(1.+.83*grit.g);
      slope+=.38*grit.rb;
      rough+=.16*grit.g;
      break;
    }
    case 7: case 8: {
      base*=mix(vec3(1.),albedo*albedo*1.34,id==7?.72:.45);
      slope*=id==7?.7:.32;
      rough+=.13*(.58-albedo.r);
      break;
    }
    default: {
      if(id==3&&(abs(st.x+5.92)<.09||abs(st.x+10.)<.1)){
        // Use the flat paper coordinates on the two moving leaves.
        // Texture origins follow the upper left corner of each print.
        bool note=st.x< -9.;
        vec2 q=note?vec2(.5+(st.x+10.)/.186,.5+st.y/.193):
          vec2(1.-(st.x+6.)/.163,.5+st.y/.228);
        q=clamp(q,.005,.995);
        q.x=(note?720.+992.*q.x:720.*q.x)/2048.;
        float ink=clamp(1.16*texture(orbitInk,q).r,0.,1.);
        vec3 paper=note?vec3(.99,.883,.68):vec3(.927,.801,.566);
        base=mix(paper*(.81+.18*albedo),note?vec3(.019,.047,.066):vec3(.017,.033,.031),ink);
        slope*=.12;
        rough+=.035-.16*ink;
      }else if(all(bvec3(id==3,st.x< -1.75,st.x> -2.25))){
        base=almanac(st,base)*(.83+.16*albedo);
        slope*=.133;
      }else{
        float weight=id==35||id==36||id==11?.72:.22;
        base*=mix(vec3(1.),albedo*albedo,weight);
        slope*=weight;
      }
      break;
    }
  }
  if(all(bvec4(p.x>19.54,p.z< -19.87,p.y<2.21,id==2||id==10||id==24)))
    showerScale(p,base,rough,metal,slope);
  vec3 normal=n;
  n=finishGradient(p,n,dx,dy,slope);
  if(all(bvec3(p.x>5.11,p.y<-.24,id==2||id==7||id==8||id==26))){
    // Reuse the gallery's actual film and oxidation maps. In a puddle
    // the water bridges the glaze and the rough grout becomes visible below.
    vec3 bump=vec3(0.);
    float wet=serviceFinish(p+galleryOffset,normal,id==2,id==7||id==8,id==7,
      base,metal,rough,bump);
    if(all(bvec3(id==2,normal.y>.8,p.y< -2.65))){
      rough*=1.-.253*wet;
      bump*=1.-.347*wet;
    }
    n=normalize(mix(n,normal,.89*wet)+bump-normal*dot(normal,bump));
  }
  filterFinish(n,base,rough);
}
`,
    Yp = `// The mosaic is set in courses measured along the vault, so the joints
// retain their width even on the steep haunches. The random draw belongs
// to the individual tessera, not the pixel, for stable colour in motion.
void hammamEnamel(vec2 uv,inout vec3 base,inout float rough,out vec2 slope){
  vec2 grid=uv*32.;
  vec2 span=max(vec2(.0005),fwidth(grid));
  vec2 face=1.-jointCover(grid,span,.055);
  vec2 q=fract(grid)-.5;
  vec4 fired=materialSeed(grid);
  vec4 salt=texture(noiseMap,uv*vec2(1.37,1.06));
  float detail=1.-smoothstep(.29,1.31,max(span.x,span.y));
  vec2 relief=1.-smoothstep(vec2(.012),vec2(.19),span);
  // A small number of hard-fired corners have flaked off, exposing
  // the unglazed clay. Lime collects in these chips and in the joints.
  vec2 edge=.5-abs(q);
  float chip=(1.-smoothstep(.056,.102,edge.x+edge.y+.034*(salt.a-.5)))*
    smoothstep(.68,.87,fired.a)*relief.x*relief.y;
  float glaze=face.x*face.y*(1.-chip);
  float chalk=smoothstep(.54,.717,.48*salt.r+.39*salt.a+.13*fired.b);
  vec3 variation=(fired.rgb-.5)*detail;
  base*=1.+.77*variation.r+vec3(.28,.27,-.19)*variation.g+.23*(salt.g-.5);
  vec3 joint=mix(vec3(.016,.026,.024),vec3(.163,.128,.083),chip);
  base=mix(joint+vec3(.09,.084,.071)*chalk,base,glaze);
  float condensate=smoothstep(.28,.67,salt.g+.083*(salt.a-.5));
  rough=mix(.59,.193+.124*variation.b-.081*condensate,glaze);
  vec2 lip=sign(q)*(1.-smoothstep(.034,.102,edge))*relief;
  slope=glaze*(.371*lip+.093*variation.bg+.054*q*relief+.028*(salt.ga-.5));
}

// A cut continues around the bullnose of the slab. Coarse veining,
// narrow calcite fractures and the condensation film use independent
// scales so a polished seat remains legible at grazing incidence.
void cutMarble(vec3 p,vec3 normal,inout vec3 base,inout float rough,out vec2 slope){
  vec2 uv=p.xz+vec2(.61,-.87)*p.y;
  vec4 plume=texture(noiseMap,uv*vec2(.259,.197));
  vec4 crack=texture(noiseMap,uv*vec2(.954,.58)+.121*plume.rg);
  vec4 fine=texture(noiseMap,uv*vec2(4.61,3.18));
  float band=dot(uv,vec2(.983,.646))+.62*plume.g+.153*crack.r+.031*fine.g;
  float aa=max(.0009,.51*fwidth(band));
  float line=fract(band)-.5;
  float branch=fract(band+.133*(crack.b-.51)+.036*fine.g)-.5;
  float vein=(penLine(line,.008,aa)+.58*penLine(branch,.003,aa))*(.19+.69*crack.a);
  vein+=.29*penLine(line,.073,aa)*plume.r;
  float pale=smoothstep(.09,.53,luminance(base));
  base*=.91+.125*plume.g+.117*(crack.a-.27)+.062*(fine.g-.5);
  vec3 mineral=mix(vec3(.279,.252,.182),base*vec3(.57,.53,.49),pale);
  base=mix(base,mineral,min(.78,vein));
  rough+=.047*(crack.g-.5)+.032*vein;
  slope=.022*(fine.ga-.5)+.008*(plume.gb-.5);
  if(p.z< -8.&&p.y<.54&&normal.y>.71){
    float d=distance(p.xz,vec2(17.77,-13.79));
    float bowl=1.-smoothstep(1.32,2.78,d);
    float film=smoothstep(.44,.59,.54*plume.g+.33*crack.r+.13*fine.g+.23*bowl);
    base*=1.-.263*film;
    rough=mix(rough,.055+.038*fine.g,film);
    slope+=.203*film*(1.-film)*(crack.rg-.5);
  }
}

// The outer octagon has two outlets in each quadrant, the upper dish
// has one on each axis. Both ripple fields fold across the centreline.
const vec2 fountainCentre=vec2(17.77,-13.79);
vec2 bowlRipple(vec2 delta,float phase,float t){
  float r=length(delta);
  float aa=1.-smoothstep(.006,.026,fwidth(r));
  float wave=cos(129.*r-22.7*t+phase)+.71*sin(74.8*r-18.4*t-.79*phase);
  return delta*(aa*wave/(max(.016,r)*(1.+6.8*r)));
}

void fountainSkin(vec3 p,inout vec3 n,inout vec3 base,inout float rough){
  vec2 q=p.xz-fountainCentre;
  bool outer=p.y<.55,top=p.y>.83;
  float t=clockTime;
  vec2 crest;
  if(outer||top){
    vec2 j=top?vec2(.222,0.):vec2(.68275,.28280);
    vec2 s=step(vec2(0.),q)*2.-1.;
    vec2 fold=smoothstep(vec2(0.),vec2(top?.074:.164),abs(q));
    // Taper only the normal component across a fold. Tangential
    // wavelets pass through it without forming a cross on the surface.
    vec2 phase=fold*s*vec2(2.17,1.23);
    crest=fold*(bowlRipple(q-s*j,dot(j,phase),t)+bowlRipple(q-s*j.yx,dot(j.yx,phase),t));
  }else{
    vec2 origin=sign(q.x)*vec2(2.57,2.825);
    crest=bowlRipple(q-origin,.6,t);
  }
  // The slow circulation survives the loss of pressure at the nozzle.
  vec2 curl=texture(noiseMap,q*.82+vec2(.031,-.068)*t).ga-.5;
  float flow=impact> -1.5?smoothstep(.62,1.61,impact):1.-smoothstep(.28,.79,lift);
  if(impact>0.&&impact<3.8){
    float ring=length(q);
    float recoil=sin(23.*ring-16.*impact)*smoothstep(0.,.21,impact)*(1.-smoothstep(.36,3.8,impact));
    curl+=.85*recoil*q/max(.2,ring);
  }
  vec2 slope=.081*flow*crest+.062*curl;
  if(!outer){
    vec2 local=top?q:q-sign(q.x)*vec2(2.57,2.825);
    float r=length(local);
    float lip=1.-smoothstep(.001,.017,(top?.392:.269)-r);
    if(top)lip-=1.-smoothstep(.001,.014,r-.105);
    slope-=.192*lip*local/max(.02,r);
  }
  n=normalize(n+vec3(slope.x,0.,slope.y));
  rough=.058+.038*length(crest)*flow;
  base*=vec3(.41,.69,.67);
}

// The shallow depressions of the hammer head follow staggered rows.
// Elongated marks left by polishing cut across them. Keep both on the
// same projected sheet as it rolls around the ends of the moulding.
void planishedBrass(vec3 p,vec3 n,vec2 uv,inout vec3 base,inout float rough,
  inout float metal,out vec2 slope){
  vec4 age=texture(noiseMap,uv*vec2(.467,.819));
  vec4 rub=texture(noiseMap,uv*vec2(.25,9.73)+.062*age.rg);
  vec2 cell=uv*vec2(49.,55.)+.41*age.rg;
  float aa=max(fwidth(cell).x,fwidth(cell).y);
  cell.x+=.5*mod(floor(cell.y),2.);
  vec4 seed=materialSeed(cell);
  vec2 q=fract(cell)-.5+.145*(seed.rg-.5);
  float r=length(q);
  float dent=(1.-smoothstep(.218,.428,r))*(.34+.66*seed.b)*(1.-smoothstep(.08,.49,aa));
  float mark=smoothstep(.638,.894,rub.a)*smoothstep(.279,.71,age.g);
  float curve=length(fwidth(n))/max(.00012,length(fwidth(p)));
  float edge=smoothstep(4.,39.,curve);
  float stain=.37*age.a+.27*age.g+.36*rub.r+.109*edge-.079*max(0.,n.y);
  float patina=smoothstep(.682,.852,stain);
  base*=vec3(1.,.958,.864)*(.963+.278*(age.g-.5)-.053*dent+.112*mark);
  base=mix(base,vec3(.047,.181,.145),.77*patina);
  rough=clamp(rough+.088*(age.g-.5)+.067*(rub.a-.5)+.024*dent-.034*edge,.094,.37);
  rough+=.149*mark+.29*patina;
  metal=mix(max(.867,metal),.26,patina);
  slope=-.528*q*dent+vec2(.014,.065)*(rub.ga-.5)+(.023+.089*patina)*(age.ga-.5);
}

// Each fired leaf has a rim where the glaze has crept up the wire and
// a deep pool of colour at its foot. Tiny bubbles catch the copper tint
// of the backing plate through the thin part of the enamel.
void cloisonne(vec3 p,vec2 st,inout vec3 base,inout float rough,inout float metal,out vec2 slope){
  vec4 flow=texture(noiseMap,vec2(.94,.81)*p.zy+p.x*.721);
  vec4 grain=texture(noiseMap,vec2(.389,.623)*st+.163*flow.rg);
  float w=st.x-.5;
  float width=max(.002,fwidth(w));
  float body=smoothstep(.04,.93,st.y);
  float lip=smoothstep(.374,.491,abs(w))*(1.-smoothstep(.067,.25,width));
  float rim=penLine(abs(w)-.439,.027,max(.005,.54*width));
  float flake=smoothstep(.73,.932,grain.a+.22*(flow.g-.5))*(.21+.79*lip);
  float tone=.687+.414*body+.51*(flow.r-.5)+.37*(grain.r-.5);
  base*=vec3(.974,1.014,1.117)*tone*(1.-.277*lip);
  base+=vec3(.051,.132,.118)*rim+vec3(.244,.155,.062)*flake;
  rough=clamp(.128+.079*(flow.g-.5)+.067*(grain.a-.5)-.045*rim+.086*flake,.067,.23);
  metal=.052+.186*rim+.261*flake;
  slope=.051*(grain.ga-.5)+.035*(flow.ga-.5);
  slope.x+=sign(w)*(.21*lip-.098*rim);
}

// On the chaise, each 104 mm run of leather is saddle-stitched on
// either side of the join. Filter the length and width of the thread
// independently so the seam remains continuous end-on.
void seatSeam(vec2 st,vec4 nap,inout vec3 base,inout float rough,inout vec2 slope){
  vec2 mm=st*380.;
  vec2 pixel=max(fwidth(mm),vec2(.035));
  float x=mod(mm.x+416.,104.)-52.;
  float d=abs(x);
  float seam=penLine(d,2.4,.65*pixel.x);
  float inset=penLine(d-4.65,1.75,.65*pixel.x);
  float width=penLine(d-4.65-.125*(nap.a-.5),.81,.55*pixel.x);
  float thread=jointCover(vec2((mm.y+.19*x)/6.4),vec2((pixel.y+.19*pixel.x)/6.4),.697).x;
  float gather=(1.-smoothstep(2.3,36.,d))*smoothstep(.21,.63,nap.r);
  float wrinkle=1.-smoothstep(.008,.106,abs(nap.g-.47+.002*d));
  float rubbed=(1.-smoothstep(159.,303.,abs(mm.x)))*(1.-smoothstep(177.,526.,abs(mm.y-1174.)));
  base*=1.-.451*seam-.174*inset-.096*wrinkle*gather+.067*rubbed;
  base=mix(base,vec3(.474,.268,.116),.57*width*thread);
  rough+=.079*inset+.075*seam-.053*rubbed;
  slope+=vec2(sign(x)*(.064*inset-.131*seam),.118*gather*(nap.a-.5));
}

void orbitCraft(int fx,vec3 p,inout vec3 n,vec2 st,inout vec3 base,inout float rough,inout float metal){
  if(fx==162){
    fountainSkin(p,n,base,rough);
    return;
  }
  vec2 slope,uv=st;
  if(fx==160){
    hammamEnamel(st,base,rough,slope);
  }else if(fx==161){
    uv=p.xz+vec2(.61,-.87)*p.y;
    cutMarble(p,n,base,rough,slope);
  }else if(fx==169){
    uv=p.zy+vec2(.782,.527)*p.x;
    planishedBrass(p,n,uv,base,rough,metal,slope);
  }else if(fx==170){
    cloisonne(p,st,base,rough,metal,slope);
  }else if(fx==165||fx==172){
    // Soft moquette in the changing room and rubbed hide in the lounge.
    // Large folds and button depressions are already in the mesh.
    bool hide=rough<.48;
    vec4 nap=texture(noiseMap,st*vec2(2.18,.941));
    vec4 grain=texture(noiseMap,st*(hide?6.27:12.44));
    float patina=.47*nap.g+.27*nap.a+.26*grain.r-.5;
    float pores=grain.a-.5;
    base*=1.+.48*patina+(hide?.19:.27)*pores;
    slope=(hide?.063:.14)*(grain.ga-.5)+.047*(nap.ga-.5);
    rough+=.173*patina+.09*pores;
    if(fx==172)seatSeam(st,nap,base,rough,slope);
  }else{
    // Inclusions of pyrite in lapis enamel. Limit their contribution
    // to their footprint instead of flashing a full pixel at distance.
    uv=abs(n.x)>.72?p.zy:p.xy;
    vec4 cobalt=texture(noiseMap,uv*vec2(.614,1.28));
    vec2 cell=uv*57.;
    vec4 seed=materialSeed(cell);
    vec2 delta=fract(cell)-.14-.72*seed.xy;
    float aa=max(.005,.49*length(fwidth(cell)));
    float r=.024+.048*seed.z;
    float dust=smoothstep(.687,.862,seed.a)*min(1.,r*r/(aa*aa))*
      (1.-smoothstep(max(0.,r-aa),r+aa,length(delta)));
    base=base*(.79+.42*cobalt.g)+dust*vec3(.395,.244,.103);
    slope=.036*(cobalt.ga-.5);
    rough+=.079*(cobalt.r-.5)-.061*dust;
  }
  n=finishNormal(p,n,uv,slope);
}

// Under grazing light the short nap returns a broad lobe, distinct
// from the polished glint on the arms of a chair. Use the same Charlie
// distribution for the solar disc and the integrated skylight.
vec3 orbitPile(int id,int fx,vec3 base,float nv,vec3 n,vec3 view,vec3 indirect,float visibility){
  if(id==6&&st.x>=-4.01&&st.x<=-2.99)return vec3(0.);
  float nl=sat(dot(n,sunDir));
  vec3 h=sunDir+view;
  float nh=sat(dot(n,h)*inversesqrt(max(.00001,dot(h,h))));
  float weight=(fx==165||fx==172)?(mat.y<122.?.063:.42):id==29?.28:id==23?.20:.135;
  vec3 sky=indirect+.043;
  return weight*sqrt(max(base,vec3(0.)))*(pileReturn(nv)*sky+nl*pileHighlight(nh,nv,nl)*visibility*sunPower);
}

// The shell of each float is hollow. The far wall scatters light into
// the near one, with a longer path at the shoulders. Resolve the two
// lamp rows and the western wall louvres through the curved water film.
vec3 orbitFloat(vec3 p,vec3 n,vec3 view,vec3 base,vec3 dye,float rough,vec3 room,vec3 lit){
  vec3 ray=reflect(-view,n);
  float facing=sat(dot(n,view)),edge=1.-facing;
  // The cable keeps a film as it leaves the tank. On the pulled span
  // the film follows the moving lobe and survives outside its skin.
  float reach=length((p-orbitLensCenter)*vec3(.81,1.,.83));
  float carried=smoothstep(.094,.677,lift)*(1.-smoothstep(2.49,4.81,reach));
  float wet=max(carried,1.-smoothstep(-.025,.157,p.y-poolLevel));
  // Track the reflection through the full arc of the lifted cable.
  // Fading the apparent size of each lens keeps distant sources narrow.
  float row=0.,western=0.;
  vec3 wall=vec3(-4.91,-1.35,p.z)-p;
  for(int i=1;i<=4;i++){
    vec3 d=vec3(ray.x<0.?-2.5:2.5,-2.785,-5.*float(i))-p;
    row=max(row,dot(ray,normalize(d))-.00014*dot(d,d));
  }
  for(int i=-1;i<=1;i++){
    vec3 d=vec3(wall.xy,-12.5+7.5*float(i)-p.z);
    western=max(western,dot(ray,normalize(d))-.00011*dot(d,d));
  }
  vec3 sunBeam=-refract(-sunDir,vec3(0.,1.,0.),1./1.333);
  float wrap=sat(.44+.56*dot(n,normalize(wall)));
  float scatter=sat(.39-.61*dot(n,sunBeam));
  float thin=edge*edge;
  float film=smoothstep(.1,.47,rough);
  float gloss=mix(212.,42.,film);
  float lens=pow(sat(row),gloss)+.84*pow(sat(western),gloss*.75);
  float glint=pow(sat(dot(ray,sunBeam)),gloss*1.33);
  vec3 pigment=base*(.47+.53*dye);
  // Turquoise lamp light penetrates the ivory polymer much deeper
  // than the vermilion. The wet underside is lit chiefly from the west.
  vec3 shell=lit*mix(1.,.282+.74*wrap+.119*facing,wet);
  shell+=pigment*sunPower*(.015+.022*wet)*(.21+.56*scatter+.78*thin)*(.38+.62*wrap);
  shell+=pigment*vec3(.019,.063,.057)*night*wet*wrap;
  vec3 light=mix(vec3(.31,.55,.57),vec3(.22,1.14,1.26),night);
  vec3 coat=light*(.68*lens+.079*pow(sat(row),13.))+sunPower*.194*glint;
  coat+=room*(.082*thin+.061*carried);
  return shell+coat*(1.-.73*film)*(.15+.85*wet);
}

// Project the ripple field onto the floor of the octagonal basin.
// A contracting bundle brightens the peacock liner. Its extent comes
// from the change of area between two neighbouring surface samples.
float rippleFocus(vec2 uv,vec2 normal){
  vec2 projected=uv-.095*normal;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec2 a=dFdx(projected),b=dFdy(projected);
  float source=abs(dx.x*dy.y-dx.y*dy.x);
  float area=abs(a.x*b.y-a.y*b.x);
  return clamp(source/max(.000000001,area),.32,2.84);
}

// The stone liner lies 17 cm below the water. Follow the refracted
// ray as far as the octagonal rim, darkening the submerged plinth.
vec3 fountainLiner(vec2 q,vec2 slope,vec3 n,vec3 lit){
  vec2 hit=q+.17*slope;
  vec2 wall=abs(hit);
  float r=max(max(wall.x,wall.y),.70710678*(wall.x+wall.y));
  vec2 cell=hit*27.;
  vec2 span=max(fwidth(cell),vec2(.0001));
  vec2 joint=1.-jointCover(cell,span,.056);
  vec3 seed=(materialSeed(cell).rgb-.5)*(1.-smoothstep(.35,.94,max(span.x,span.y)));
  vec3 glaze=vec3(.31,.85,.87)*(1.+.62*seed.g+vec3(-.18,.08,.32)*seed.r);
  vec3 liner=mix(vec3(.08,.28,.29),glaze,joint.x*joint.y);
  float aa=max(.0008,.53*fwidth(r));
  float brass=penLine(abs(r-.891)-.021,.006,aa);
  liner=mix(liner,vec3(1.38,.94,.38),brass);
  float shade=smoothstep(.225,.337,length(hit))*(1.-.66*smoothstep(.968,1.02,r));
  vec2 lens=vec2(hit.x,abs(hit.y)-.745);
  vec3 scatter=vec3(.016,.195,.174)/(1.+16.*dot(lens,lens));
  float focus=steps>24?rippleFocus(q,n.xz):1.;
  return (lit+.009+scatter)*liner*(.32+.68*shade)*(.57+.43*focus);
}

// Recover the two lamp lenses through the moving surface. Trace to
// the bronze collar and to the convex diffuser just proud of it.
vec3 submergedDisc(vec3 p,vec3 n,vec3 view,vec3 floorLight){
  vec3 ray=refract(-view,n,1./1.333);
  vec2 q=p.xz-fountainCentre;
  vec2 slope=ray.xz/max(.13,-ray.y);
  vec3 liner=fountainLiner(q,slope,n,floorLight);
  vec2 rim=q+(p.y-.413)*slope;
  rim.y-=rim.y<0.?-.745:.745;
  float d=length(rim),aa=max(.0014,.6*fwidth(d));
  float bead=penLine(d-.081,.009,aa);
  vec3 brass=vec3(.183,.115,.044)+bead*vec3(.33,.19,.091);
  float visible=1.-smoothstep(.099-aa,.1+aa,d);
  vec3 bulb=vec3(.63,5.25,4.92);
  float lens=length(rim-.01*slope*(1.-smoothstep(.0,.068,d)));
  float core=1.-smoothstep(.061-aa,.064+aa,lens);
  float frost=.93+.14*texture(noiseMap,rim*8.).a;
  float halo=.127/(1.+255.*d*d);
  return mix(liner,brass,visible)+bulb*(frost*core+halo);
}

// Intersect the ray through the surface with the curved inside of each
// tazza. For a bowl of depth D its depth at radius r is D (1-r²/R²).
// The flutes continue around the rim of the real stonework.
vec3 carvedBowl(vec3 p,vec3 n,vec3 view,vec3 light){
  bool side=p.y<.83;
  vec2 q=p.xz-fountainCentre;
  if(side)q-=sign(q.x)*vec2(2.57,2.825);
  float radius=side?.269:.392,depth=side?.17:.146;
  vec3 ray=refract(-view,n,1./1.333);
  vec2 slope=ray.xz/max(.12,-ray.y);
  float rr=radius*radius;
  float a=depth*dot(slope,slope),b=rr+2.*depth*dot(q,slope);
  float c=depth*max(0.,rr-dot(q,q));
  float travel=2.*c/max(.00001,b+sqrt(b*b+4.*a*c));
  vec2 hit=q+slope*travel;
  float r=length(hit),aa=max(.00065,.56*fwidth(r));
  float flute=(side?16.:24.)*atan(hit.y+.000001,hit.x);
  float grooves=cos(flute)*(1.-smoothstep(.012,.041,aa))*smoothstep(.06,.174,r);
  vec3 glaze=vec3(.817,1.13,1.144)*(1.+.17*grooves);
  float seat=side?.038:.104;
  float brass=penLine(r-seat,.006,aa)+penLine(r-.817*radius,.004,aa);
  vec3 liner=mix(glaze,vec3(1.21,.73,.28),min(1.,brass));
  liner*=.39+.61*smoothstep(seat*.61,seat*1.18,r);
  float focus=steps>24?rippleFocus(q,n.xz):1.;
  vec3 body=liner*(light+vec3(.011,.055,.054))*(.63+.37*focus);
  return body*exp(-travel*vec3(3.82,1.21,.95));
}

// Inversion in the larger beads is sharp enough to pick out the bright
// transverse ribs of the elliptical vault and the two immersed lamps.
vec3 beadView(vec3 p,vec2 q,vec3 ray){
  vec2 o=vec2(q.x,p.y-2.16)/vec2(2.93,1.02);
  vec2 d=ray.xy/vec2(2.93,1.02);
  float a=max(.0001,dot(d,d)),b=dot(o,d);
  float disc=b*b-a*(dot(o,o)-1.);
  float t=clamp((sqrt(max(0.,disc))-b)/a,0.,9.);
  float z=abs(q.y+t*ray.z);
  float roof=step(0.,disc)*smoothstep(2.16,2.34,p.y+t*ray.y)*(1.-smoothstep(5.36,5.65,z));
  float rib=penLine(min(abs(z-1.74),abs(z-3.91)),.107,max(.015,.46*fwidth(z)));
  vec2 bottom=q+ray.xz*max(0.,p.y-.413)/max(.06,-ray.y);
  float lamp=length(vec2(bottom.x,abs(bottom.y)-.745));
  float glow=smoothstep(.0,.24,-ray.y)/(1.+49.*lamp*lamp);
  vec3 room=mix(vec3(.019,.086,.079),vec3(.032,.119,.111),roof);
  return room+vec3(.794,.495,.244)*rib*roof+vec3(.252,1.92,1.84)*glow;
}

vec4 orbitCraftGlass(int fx,vec3 p,vec3 n,vec3 view,vec2 coords,vec4 dye,vec3 reflected,vec3 lit){
  float cosine=sat(dot(n,view)),grazing=pow(1.-cosine,5.);
  vec3 ray=reflect(-view,n);
  if(fx==168){
    // The atomizer has a second, opaque fill behind the cut flacon.
    // Tint the longer oblique path but let the label and meniscus show.
    float f=.042+.958*grazing;
    vec3 filterColor=mix(dye.rgb*dye.rgb,dye.rgb,cosine);
    vec3 film=filterColor*(.057+.26*lit)+lit*.44;
    vec3 glass=mix(film,reflected,f);
    return vec4(glass,clamp(dye.a+.67*f+.18*luminance(lit),.13,.96));
  }
  vec2 q=p.xz-fountainCentre;
  vec3 warm=vec3(1.,.585,.245),cool=vec3(.145,.95,.863);
  float f=.02+.98*grazing;
  if(fx==162){
    vec3 bed=lit*vec3(.41,.78,.74);
    if(p.y<.55)bed=submergedDisc(p,n,view,bed);
    else bed=carvedBowl(p,n,view,bed);
    // The lantern on either end of the vault appears as a broken
    // streak across the surface. Keep both directions in view.
    vec3 a=vec3(-q.x,2.72-p.y,-q.y);
    vec3 lamp=normalize(a+vec3(0.,0.,3.654));
    float spec=max(dot(lamp,ray),dot(normalize(a-vec3(0.,0.,3.654)),ray));
    vec3 light=reflected+warm*(8.4*pow(sat(spec),177.));
    return vec4(mix(bed,light,f)+.19*lit,1.);
  }
  if(dot(view,axis)<0.)discard;
  bool bead=coords.y>=2.;
  float flutter=0.;
  if(!bead){
    float phase=coords.y-.96*clockTime;
    flutter=.61*sin(42.*phase+6.28318*coords.x)+.39*sin(66.*phase-9.14*coords.x);
    n=normalize(n+vec3(.043,.106,-.047)*flutter);
    ray=reflect(-view,n);
  }
  // Trace both sides of a floating bead. As the observer moves the
  // copper lantern slides inverted above the deeper turquoise lamp.
  vec3 toward=vec3(-q.x,2.72-p.y,3.654*sign(ray.z)-q.y);
  vec3 pool=vec3(-q.x,.402-p.y,.745*sign(ray.z)-q.y);
  float opal=pow(sat(dot(ray,normalize(toward))),87.);
  float jade=pow(sat(dot(ray,normalize(pool))),38.);
  vec3 inside=vec3(.074,.186,.174);
  if(bead){
    vec3 t=refract(-view,n,1./1.333);
    vec3 outgoing=refract(t,-normalize(n-2.*dot(t,n)*t),1.333);
    vec3 crown=vec3(-q.x,2.72-p.y,3.654*sign(outgoing.z)-q.y);
    inside=beadView(p,q,outgoing);
    inside+=warm*3.24*pow(sat(dot(outgoing,normalize(crown))),47.);
    inside+=cool*.261*sat(-outgoing.y);
  }
  float tip=bead?0.:max(0.,flutter)*smoothstep(.68,1.,coords.y);
  vec3 color=mix(inside,reflected,f)+.53*lit+warm*(opal*4.9+f*.38)+cool*(jade*2.2+tip*.47);
  float alpha=(bead?.51:.26)+.56*f+.47*(jade+opal)+.18*tip;
  return vec4(color,min(.97,alpha));
}
`,
    Hp = `// Two small sources on the otherwise dry upper level. Drops around the
// gardener's watering can break up in the limestone. Condensation follows
// the cold bronze seam where the belvedere floor changes to glass.
float upperMoisture(vec2 p,vec2 dx,vec2 dy,inout vec3 base,inout float rough,inout vec3 shade){
  bool seam=p.y>0.;
  vec2 d=p-(seam?vec2(14.80,3.42):vec2(18.49,-18.91));
  if(dot(d,d)>(seam?.36:.55))return 0.;
  vec4 grain=textureGrad(noiseMap,.98*p,.98*dx,.98*dy);
  vec4 beads=textureGrad(noiseMap,4.7*p,4.7*dx,4.7*dy);
  vec2 q=d+.15*(grain.rg-.5);
  float reach=seam?length(q*vec2(2.16,.94)):length(q*vec2(1.22,.92));
  float edge=1.-smoothstep(.08,seam?.57:.72,reach);
  float water=smoothstep(.57,.71,.44*grain.g+.28*beads.g+.46*edge);
  float wet=edge*(.16+.7*water);
  base*=1.-.31*wet;
  rough=mix(rough,min(rough,.059),wet);
  shade.xz=mix(shade.xz,.035*(beads.rg-.5),wet);
  shade=normalize(shade);
  return wet;
}

// Use the same pressure and shallow-film pages as the rest of the site.
// Reconstruct the outer face of both laminates: the actual glass mesh
// sits below the walking plane by 55–60 mm. Sampling its raw coordinates
// would slide a footprint under its boot at grazing angles.
float orbitTrace(vec3 p,vec3 G,vec3 view,int fx,
                 inout vec3 base,inout float rough,inout vec3 shade){
  if(siteOrigin.x<100.||p.y<-.08||p.y>3.47||abs(G.y)<.96||shade.y<.8)return 0.;
  if(fx==150||fx==164){
    float top=fx==150?0.:3.45;
    p.xz+=(top-p.y)*view.xz/max(.04,view.y);
    p.y=top;
  }
  vec3 dx=dFdx(p),dy=dFdy(p);
  float spill=0.;
  if(abs(p.y-3.45)<.012&&p.x>14.)spill=upperMoisture(p.xz,dx.xz,dy.xz,base,rough,shade);
  // A deeply polished, already wet patch gets a smaller colour change.
  // The meniscus still bends the reflected sun, room and grazing lights.
  float wet=.7*(1.-smoothstep(.065,.17,rough));
  vec2 coat=contactFilm(p+siteOrigin,G.y<0.?-G:G,dx,dy,wet,base,rough,shade);
  if(fx!=150&&fx!=164)return 0.;
  float rim=min(1.,45.*length(shade.xz));
  float water=max(coat.x,.34*spill);
  return water*(.72+.25*rim)*(1.-.37*water);
}

// Air to water and back through a plane-parallel slab. At the centre
// of each lug the two bends cancel. Its rounded edge shears the clouds
// beneath the print. Retain the unbent ray at total internal reflection.
vec3 throughTrace(vec3 ray,vec3 n,float sole){
  if(sole<=0.)return ray;
  vec3 water=refract(ray,n,1./1.333);
  vec3 bent=refract(water,vec3(0.,1.,0.),1.333);
  return dot(bent,bent)>.5?bent:ray;
}

vec3 orbitGlassTrace(vec3 glaze,vec3 inside,float sole){
  // The glass is transparent. Thin wet ridges break up transmission
  // and pick up the ceiling's light without clipping its HDR highlights.
  return mix(glaze,inside*vec3(.87,.95,.98),sole);
}
`,
    xf = `#ifndef CURTAIN_FINISH
uniform vec3 orbitEye;
uniform float lift;

// The outer two strips are parted by the wash of air from the sill.
// A narrow wedge below knee height keeps the mustard cloth in sight.
vec3 vinylPosition(vec3 p,float i,float u,vec3 orbitEye,float clockTime,float lift){
  float down=max(0.,2.394-p.y);
  float hang=clamp(down/2.32,0.,1.);
  float slit=(1.-smoothstep(.37,1.11,p.y));
  float open=slit*(i<.5?-.018:.243*max(0.,1.-(i-1.)*.34));
  float phase=.86*clockTime+.64*i-1.9*hang;
  float wave=.011*sin(phase)+.009*cos(1.47*phase+i*.74);
  float twist=.078*sin(.75*phase)+.024*cos(i*2.33);
  if(i<.5)twist+=1.08*slit;
  float centre=2.81+(i-4.5)*.196;
  float halfStrip=.107;
  float side=i<5.?-1.:1.;
  float profile=2.*u-1.;
  float edge=pow(abs(profile),6.);
  float freeZ=centre+open+.54*wave*hang;
  float freeX=p.x+hang*(wave+.013*sin(2.3*hang+phase*.24)+.034*lift*sin(phase*.52));
  // Part near the shoulders and roll the free edges onto their sides
  // at the jamb. Keep each strip on the same side throughout a crossing,
  // including when the player turns, crouches or backs out halfway.
  float dx=orbitEye.x-7.68;
  float dz=orbitEye.z-2.81;
  float brush=(1.-smoothstep(.32,1.29,abs(dx)))*(1.-smoothstep(1.09,1.63,abs(dz)));
  float low=max(.06,min(.72,2.394-orbitEye.y-.13));
  float bend=brush*smoothstep(0.,low,down);
  float shoulder=.285+.135*exp(-3.*pow(abs(p.y-orbitEye.y+.45),2.));
  float room=clamp(.982-side*clamp(dz,-.751,.751)-shoulder,.065,.982);
  float gathered=min(halfStrip,room*.123);
  float column=i<5.?i:9.-i;
  float target=2.81+side*(.982-gathered-.25*column*(room-2.*gathered));
  float angle=mix(twist,side*acos(min(1.,gathered/halfStrip)),bend);
  float shove=-(.125+.022*sin(i))*dx*inversesqrt(.045+dx*dx);
  float drift=(target-freeZ)*bend;
  float tuck=shove*bend+.015*sin(phase*1.4)*bend;
  p.x=freeX+profile*halfStrip*sin(angle)+tuck;
  p.x+=.0038*edge+.002*sin(18.85*u+.7*hang);
  p.z=freeZ+drift+profile*halfStrip*cos(angle);
  p.y+=min(.186,.39*(drift*drift+tuck*tuck)/max(.1,down))+.013*lift*hang;
  return p;
}

void orbitCurtain(inout vec3 p,inout vec3 n,vec3 eye,float now,float rise){
  float i=floor((uv.x+.1)*.5),u=uv.x-2.*i;
  vec3 q=vinylPosition(p,i,u,eye,now,rise);
  vec3 down=vinylPosition(p-vec3(0.,.007,0.),i,u,eye,now,rise)-q;
  vec3 across=vinylPosition(p,i,u+.004,eye,now,rise)-q;
  n=normalize(cross(across,down));
  p=q;
}
#else
// Thin clear PVC becomes milky in the path of the vapour. Broad changes
// in transmission come from the film, small changes from rolled ribs.
vec4 curtainFinish(vec3 p,vec3 n,vec3 v,vec2 coords){
  float i=floor((coords.x+.1)*.5),u=coords.x-2.*i;
  vec2 uv=vec2((i+u)*.214,coords.y*2.32);
  vec4 mist=texture(noiseMap,uv*vec2(.74,.29));
  vec4 run=texture(noiseMap,uv*vec2(3.78,.27));
  float line=.5-.5*cos(6.2831853*(u*9.+.038*mist.g));
  float rib=pow(line,7.)*(1.-smoothstep(.018,.08,fwidth(u)));
  float roll=1.-smoothstep(.006,.027,min(min(u,1.-u),10.8*(1.-coords.y)));
  // Skew the dew lattice away from the ribs so the bright pinpoints
  // never resolve into rows when the lights come up behind them.
  vec2 cell=uv*vec2(67.,54.);
  cell.y+=cell.x*.292;
  vec2 size=vec2(textureSize(noiseMap,0));
  vec4 germ=texelFetch(noiseMap,ivec2(mod(floor(cell)*vec2(127.,317.),size)),0);
  vec2 a=fract(cell)-.22-.56*fract(germ.xy*13.);
  a.y-=a.x*.292;
  float radius=.089+.111*fract(germ.b*7.);
  float bead=(1.-smoothstep(radius*.47,radius,length(a)))*smoothstep(.56,.75,germ.a);
  bead*=1.-smoothstep(.12,.86,max(fwidth(cell.x),fwidth(cell.y)));
  n=normalize(n+sign(n.x)*vec3(0.,.045*(mist.r-.5)+bead*a.y*2.,
    .091*(run.b-.5)+.183*rib+.23*roll+bead*a.x*2.));
  float face=min(1.,abs(dot(n,v))),edge=pow(1.-face,4.);
  vec3 r=reflect(-v,n);
  float sheen=exp(-23.*abs(r.y-.136))*(.12+.88*abs(r.x));
  float light=1.-night;
  float wet=smoothstep(.235,.813,.47*mist.r+.33*run.g+.2*mist.b);
  float fog=.51+.44*wet;
  vec3 blue=mix(vec3(.055,.116,.118),vec3(.342,.472,.475),fog);
  vec3 amber=vec3(.82,.493,.218)*(.63+.31*mist.a);
  float horizon=smoothstep(.48,1.59,p.y+.09*run.a);
  vec3 glow=mix(amber,blue,horizon)*(.69+.29*run.r);
  vec3 radiance=mix(vec3(.009,.034,.041),glow,light);
  radiance+=vec3(.18,.23,.216)*(.085+.4*wet)*smoothstep(1.67,2.42,p.y);
  radiance+=vec3(.5,.42,.307)*light*(rib*.32+roll*.54+sheen*.49);
  radiance+=vec3(.32,.56,.6)*(edge+bead*(.18+1.62*smoothstep(.06,.17,a.y)));
  radiance*=.74+.26*smoothstep(-.4,.4,v.x);
  float alpha=mix(.39,.935,horizon)+.13*(wet-.54)+.1*edge+.088*roll-.17*bead;
  // Small keeper plates clamping each strip to the fanlight rail.
  if(uv.y<.053){
    vec2 d=vec2(abs(u-.5)*.214-.068,uv.y-.028);
    float stud=1.-smoothstep(.005,.007,length(d));
    radiance=(vec3(.128,.074,.026)+vec3(.54,.31,.16)*stud)*(.27+.73*light);
    alpha=.998;
  }
  return vec4(radiance,clamp(alpha,.2,.986));
}
#endif
`,
    Kp = `// These first metres of flight follow the pressure release in the deep
// end. The loose gear spins about its own centre of mass. On the return
// the rigid bodies land first, then the two leaves flutter down.
mat2 looseTurn(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
void orbitLoose(int id,inout vec3 p,inout vec3 n,float orbitTime,float impact){
  if(orbitTime<8.)return;
  float i=float(id-40);
  vec3 anchor=id==40?vec3(-5.134,.0485,-16.94):id==41?vec3(5.13,.008,-17.28):
    id==42?vec3(5.157,.0026,-19.271):vec3(5.138,.0026,-21.509);
  float lead=id==40?11.:id==41?14.:8.+i;
  float release=smoothstep(lead,23.+i,orbitTime);
  float t=max(0.,orbitTime-lead);
  float phase=t*(.32+.067*i)+2.7*i;
  float flutter=id>41?.32*sin(phase*4.1):0.;
  float hit=impact-(id==40?-.06:id==41?-.32:id==42?.54:.91);
  float descent=clamp(1.+hit/(id==40?1.43:id==41?1.05:2.34),0.,1.);
  float rise=release*(1.-descent*descent);
  float drift=release*(1.-smoothstep(-3.2,.0,hit));
  float hang=id==40?2.92:id==41?.96:id==42?2.24:3.6;
  float dx=id==40?1.39:id==41?-.73:id==42?-1.78:-1.26;
  float bounce=0.;
  if(hit>0.&&id<42){
    float u=hit/(id==40?.28:.105);
    float v=clamp(u,0.,1.);
    bounce=v*(1.-v)*(id==40?.385:.044);
    v=clamp((u-1.)/.39,0.,1.);
    bounce+=v*(1.-v)*(id==40?.059:.0067);
  }
  float spin=smoothstep(.012,.42,rise);
  float settle=smoothstep(-1.1,0.,hit);
  // Angular drag lets the two heavy objects complete a single turn.
  // By the time they touch down, only a small pitching motion remains.
  float turn=6.2831853*smoothstep(0.,id==41?28.:34.,t);
  mat2 pitch=looseTurn(spin*(.69*sin(phase)+flutter)+bounce*2.4);
  mat2 yaw=looseTurn(spin*.43*cos(phase)+.072*settle-turn);
  mat2 bank=looseTurn(spin*(.91*sin(.62*phase)+.36+flutter));
  p-=anchor;
  p.yz=pitch*p.yz;
  n.yz=pitch*n.yz;
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p.xy=bank*p.xy;
  n.xy=bank*n.xy;
  p+=anchor+vec3(drift*(dx+.159*sin(phase)),rise*(hang+.163*cos(phase)+.33*flutter)+bounce,
    drift*(.26*sin(.61*phase)-.41)+.076*settle);
}
`,
    Zp = `uniform sampler2D orbitLine;
#ifdef ACTOR_MOTION
uniform sampler2D priorLine;
#endif
vec3 cordFrame(vec4 q,vec3 p){
  return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);
}
void orbitRope(inout vec3 pos,inout vec3 n,bool previous){
  const float pitch=24.912/176.;
  int i=int(clamp(round((-pos.z-.044)/pitch),0.,176.));
  vec3 pin=vec3(0.,-.13,-.044-float(i)*pitch);
  vec4 q=texelFetch(orbitLine,ivec2(i,1),0);
  vec3 center=texelFetch(orbitLine,ivec2(i,0),0).xyz;
#ifdef ACTOR_MOTION
  if(previous){
    q=texelFetch(priorLine,ivec2(i,1),0);
    center=texelFetch(priorLine,ivec2(i,0),0).xyz;
  }
#endif
  pos=center+cordFrame(q,pos-pin);
  n=cordFrame(q,n);
}
`,
    Xp = `precision highp float;
invariant gl_Position;
in vec3 position;
in vec4 normal,dye,finish;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform int actor;
uniform float clockTime,orbitTime,impact;
#ifdef ACTOR_MOTION
uniform float priorClock,priorTime,priorImpact,priorLift;
uniform vec3 priorEye;
out vec3 displacement;
#endif
out vec3 point,axis;
out vec2 st;
out vec4 tint;
out float openness;
flat out vec4 mat;
#include <rope>
#include <loose>
#include <curtain>
#include <instrument>
vec3 pose(vec3 eye,float clockTime,float t,float age,float rise,bool previous,inout vec3 n){
  vec3 p=position;
  if(actor==30)orbitRope(p,n,previous);
  if(actor==46)orbitCurtain(p,n,eye,clockTime,rise);
  if(actor>=50&&actor<=54)orbitInstrument(actor,p,n,clockTime);
  if(actor>=55&&actor<=58)orbitShower(actor,p,n,clockTime,rise);
  if(actor>=60&&actor<=64)orbitTea(actor,p,n,t,rise,age);
  if(actor==71)orbitBathJets(p,n,clockTime,rise,age);
  if(actor>=72&&actor<=74)orbitPersonal(actor,p,n,clockTime,t,rise,age);
  if(actor==75)orbitCabine(p,n,t,rise,age);
  if(actor==76)orbitCap(p,n,t,rise,age);
  if(actor>=40&&actor<=43)orbitLoose(actor,p,n,t,age);
  if(actor>=20&&actor<=22){
    float angle=-6.2831853*clockTime/(actor==20?60.:actor==21?3600.:43200.);
    mat2 hand=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    vec2 center=vec2(6.4,5.45);
    p.xy=center+hand*(p.xy-center);
    n.xy=hand*n.xy;
  }
  return p;
}
void main(){
  vec3 n=normal.xyz;
  vec3 p=pose(orbitEye,clockTime,orbitTime,impact,lift,false,n);
#ifdef ACTOR_MOTION
  vec3 priorNormal=normal.xyz;
  displacement=pose(priorEye,priorClock,priorTime,priorImpact,priorLift,true,priorNormal)-p;
#endif
  point=p;
  axis=n;
  openness=normal.w;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  mat=round(finish*255.);
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.);
}
`,
    Qp = `precision highp float;
precision highp int;
uniform float clockTime,orbitTime,lift,impact,fall,night,poolLevel;
uniform float bounce,clipSide,clipY,floorY;
uniform vec3 sunDir,cameraPosition;
uniform sampler2DShadow orbitSunDepth;
uniform mat4 orbitSunVP,deckVP,glassVP;
uniform sampler2D deckImage,glassImage;
uniform int glassSide,steps;
uniform float glassWeight;
uniform bool floorLive;
uniform vec3 amber[32];
uniform int lampCount;
uniform vec3 siteOrigin;
uniform vec3 visitorLeft,visitorRight;
uniform vec4 visitorKey,visitorAxes;
in vec3 point,axis;
in vec2 st;
in vec4 tint;
in float openness;
flat in vec4 mat;
out vec4 result;
#include <earth>
#include <gi>
#include <caustics>
#include <finishes>
#include <curtain>

// The main view gets boot contact in the depth resolve. In a vertical
// reflection that depth belongs to the silver rather than to the marble.
float mirrorContact(vec3 d,vec2 toe){
  d.xz-=toe*clamp(dot(toe,d.xz),-.043,.136);
  float r2=dot(d.xz,d.xz)+2.6*d.y*d.y;
  return .51*(1.-smoothstep(.0019,.006,r2))+.32*(1.-smoothstep(.002,.026,r2))
    +.17*(1.-smoothstep(.009,.196,r2));
}

float shadow(vec3 p,vec3 n){
  vec3 q=(orbitSunVP*vec4(p+n*.009,1.)).xyz;
  vec2 texel=1./vec2(textureSize(orbitSunDepth,0));
  q.z-=.000029;
  vec2 d=texel*vec2(.79,.39);
  float contact=.25*(textureLod(orbitSunDepth,q+vec3(d,0.),0.)+
    textureLod(orbitSunDepth,q-vec3(d,0.),0.)+
    textureLod(orbitSunDepth,q+vec3(-d.y,d.x,0.),0.)+
    textureLod(orbitSunDepth,q+vec3(d.y,-d.x,0.),0.));
  if(steps<25)return contact;
  // Split the silhouette of a distant bronze rib from a contact at
  // the feet. The apparent solar half-angle is 4.7 milliradians.
  float reach=min((p.x+7.5)/-sunDir.x,(p.z+28.5)/-sunDir.z);
  float radius=.0047*clamp(reach,0.,20.);
  if(radius<.009)return contact;
  vec3 sampleAt=q-vec3(0.,0.,.52/175.75);
  float clear=textureLod(orbitSunDepth,sampleAt,0.);
  float nearby=max(0.,clear-contact);
  if(nearby>.997)return 0.;
  // Transfer the disk onto the receiver plane. At this shallow angle a
  // centimetre in light space can cover a hand's breadth of terrazzo.
  const vec2 span=vec2(44.6,18.4);
  vec2 slope=(orbitSunVP*vec4(n,0.)).xy*span;
  float facing=dot(n,sunDir);
  slope*=sign(facing)/(175.75*max(.056,abs(facing)));
  // Rotate equal-area annuli to keep long, slanted shadows from
  // resolving into parallel copies on the polished deck.
  float theta=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.067111,.005837))));
  vec2 spoke=vec2(cos(theta),sin(theta))*radius/span;
  vec2 axis=span/span.yx;
  float disk=0.;
  for(int i=0;i<12;i++){
    vec2 at=spoke*sqrt((float(i)+.5)/12.);
    disk+=textureLod(orbitSunDepth,sampleAt+vec3(at,dot(slope,at*span)),0.);
    spoke=-.737369*spoke+.67549*vec2(-spoke.y,spoke.x)*axis.yx;
  }
  return mix(contact,(disk/12.)*(1.-nearby),smoothstep(.009,.024,radius));
}

vec3 diffuse,f0,V,N;
float a2,nv;
vec3 fresnel(vec3 f,float c){return f+(1.-f)*pow(1.-sat(c),5.);}
vec3 brdf(vec3 L,float size){
  float nl=sat(dot(N,L));
  vec3 h=normalize(L+V);
  float nh=sat(dot(N,h));
  float g=min(a2+size,1.);
  float d=1.-(1.-g)*nh*nh;
  float vis=nl*sqrt(nv*nv*(1.-g)+g)+nv*sqrt(nl*nl*(1.-g)+g);
  vec3 spec=fresnel(f0,dot(V,h))*(.5*nl*g/max(.0000001,vis*d*d));
  return diffuse*nl+min(vec3(28.),spec);
}
vec3 lamp(vec3 toLight,vec3 energy,float area){
  float dist2=max(.001,dot(toLight,toLight));
  return energy*brdf(toLight*inversesqrt(dist2),area/dist2)/(dist2+area);
}
#include <rooms>

// Trace a ceramic glint through the flat observation pane. The far
// wall and the twin fluorescent tubes are in air, so only rays inside
// Snell's window can reach the dry ceiling.
vec3 galleryReturn(vec3 p,vec3 ray,float rough){
  float run=max(.0,5.035-p.x)/ray.x;
  vec2 hit=p.yz+run*ray.yz;
  vec2 corner=max(abs(hit+vec2(1.56,9.5))-vec2(.96,2.86),0.);
  float spread=rough*rough;
  float stop=.015+.45*spread*run;
  float window=1.-smoothstep(.06-stop,.06+stop,length(corner));
  vec2 tangent=ray.yz*1.333;
  float c2=1.-dot(tangent,tangent);
  if(window<=0.||c2<=0.)return vec3(0.);
  float c=sqrt(c2);
  vec2 wall=hit+3.655*tangent/max(.05,c);
  // The extent of the reflection grows with path length and the
  // angular magnification at the pane. Conserve the flux of the tubes.
  float blur=.025+spread*(.62*run+2.26/max(.12,c2));
  float bay=abs(wall.y+9.3-3.*clamp(round((wall.y+9.3)/3.),-5.,1.));
  float tube=(1.-smoothstep(.972-blur,.972+blur,bay))*.032/blur;
  float strip=1.-smoothstep(0.,blur,abs(wall.x+.493));
  float pale=1.-smoothstep(.0,.46+blur,abs(wall.x+.69));
  vec3 tint=vec3(.62,.92,1.)*(.125*pale+3.6*strip*tube);
  float warm=length(vec2(wall.x+.68,max(0.,abs(wall.y+12.26)-.392)));
  tint+=vec3(2.35,1.47,.57)*(.02/blur)*(1.-smoothstep(0.,blur,warm));
  return tint*exp(-run*vec3(.206,.14,.145))*window*smoothstep(.0,.36,c2);
}

// On the small curved eyepieces the bright breaks at the critical
// angle are large enough to read. The water on the far side of the
// pool is much dimmer than a reflection of the silver surface.
vec3 goggleSky(vec3 p,vec3 r){
  if(r.y<.52)return vec3(0.);
  float path=(poolLevel-p.y)/r.y;
  vec2 hit=p.xz+path*r.xz;
  vec2 edge=vec2(5.,12.5)-abs(hit-orbitPoolMid);
  vec2 wave=textureLod(orbitFlux,(hit-orbitPoolMid)/orbitPoolSpan+.5,1.85).rg;
  vec3 n=normalize(vec3(.067*clamp(wave.r-1.,-1.,1.),1.,.043*clamp(wave.g-1.,-1.,1.)));
  float c=dot(n,r);
  float silver=1.-smoothstep(.003,.027,abs(c-.6614));
  vec3 light=vec3(.66,.89,1.)*silver*mix(.52,.065,night);
  if(c>.6615){
    vec3 sky=refract(r,-n,orbitIOR);
    float glass=smoothstep(.06,.35,max(-sky.x,-sky.z));
    vec3 shell=mix(vec3(.25,.21,.134),vec3(.026,.109,.13),night);
    light+=mix(shell,min(vec3(3.5),orbitalEnv(sky)),glass)*smoothstep(.6615,.705,c);
  }
  return light*exp(-path*vec3(.206,.14,.145))*smoothstep(.0,.33,min(edge.x,edge.y));
}

// Fall back to the actual window directions for chrome edges outside
// the planar targets. Local wall intersections keep brass dark indoors.
vec3 roomRay(vec3 p,vec3 ray,float rough){
  if(inSuite(p))return suiteRay(p,ray,rough);
  // At grazing angles on the bed the first return is always water or
  // tiled wall. The dry cabins start above the silver surface.
  if(p.y<poolLevel&&abs(p.x)<5.056&&abs(p.z+12.5)<12.57){
    float up=smoothstep(-.13,.84,ray.y);
    vec3 pool=mix(vec3(.028,.112,.132),vec3(.003,.035,.046),night);
    vec3 water=pool*(.31+1.24*up)+up*vec3(.026,.057,.052)*(1.-night);
    if(ray.x>.655&&p.y< -1.54&&rough<.47)
      water+=galleryReturn(p,ray,rough)*(1.-smoothstep(-2.42,-1.54,p.y))*(1.-smoothstep(.26,.47,rough));
    return water;
  }
  vec3 edge=mix(vec3(-7.5,0.,-28.5),vec3(9.25,9.6,5.),step(vec3(0.),ray));
  vec3 times=abs(edge-p)/max(abs(ray),vec3(.0001));
  vec3 hit=p+ray*min(times.x,min(times.y,times.z));
  bool west=hit.x< -7.49;
  if((west||hit.z< -28.49&&hit.x<3.14)&&hit.y>.39&&hit.y<orbitEave-.08){
    float u=west?(hit.z+28.5)*6./33.5:(hit.x+7.5)/5.3;
    float frame=smoothstep(.011,.025+.07*rough,abs(fract(u+.5)-.5));
    return mix(vec3(.06,.033,.013),min(vec3(3.),orbitalEnv(ray)),frame);
  }
  vec3 shell=mix(vec3(.125,.085,.054),vec3(.008,.048,.056),night);
  if(hit.y<.02&&abs(hit.x)<5.&&abs(hit.z+12.5)<12.5)
    shell=mix(vec3(.043,.183,.203),vec3(.009,.056,.067),night);
  if(hit.x>8.89){
    float l=length(vec2(mod(hit.z+.56,3.75)-1.875,hit.y-2.075));
    vec3 wood=vec3(.029,.012,.006)+vec3(.087,.036,.011)/(.011+l*l);
    shell=mix(shell,wood,smoothstep(8.89,9.24,hit.x));
  }
  return shell;
}

vec3 pane(vec3 p,vec2 warp,vec3 fallback){
  vec4 h=glassVP*vec4(p,1.);
  vec2 at=.5+.5*h.xy/h.w;
  float outer=max(abs(at.x-.5),abs(at.y-.5));
  float valid=1.-smoothstep(.488,.5,outer);
  vec3 sampleGlass=textureLod(glassImage,at+warp,1.12).rgb;
  return mix(fallback,sampleGlass,valid*glassWeight);
}

void main(){
  vec3 p=point;
  int id=int(mat.x),fx=int(mat.w);
  // A vent above the old tiled dado opens onto darkness, never into
  // the second plan. Only rays through the two openings can cross.
  if(siteOrigin.x<100.){
    // The two jambs, drops and folded linen are in the passage itself.
    // Mask the backs of the changing-room walls beyond those jambs.
    if(p.x>=12.695){
      if(fx!=145&&min(abs(p.z-3.38),abs(p.z+18.12))>1.)discard;
    }else if(cameraPosition.x>12.785){
      vec2 sill=mix(p.yz,cameraPosition.yz,(12.695-p.x)/(cameraPosition.x-p.x));
      if(sill.x>2.3||min(abs(sill.y-3.38),abs(sill.y+18.12))>.742)discard;
    }
  }
  if((p.y-clipY)*clipSide<0.)discard;
  if((glassSide==-1&&p.x< -7.49)||(glassSide==-2&&p.x>5.008)||(glassSide==-4&&p.x>20.69))discard;
  if((glassSide==-5&&p.x<12.596)||(glassSide==-6&&p.x>12.584))discard;
  if(glassSide==-7&&p.x>20.478)discard;
  if(glassSide==-8&&p.z< -28.49)discard;
  V=normalize(cameraPosition-p);
  vec3 normal=normalize(axis);
  N=dot(V,normal)<0.?-normal:normal;
  vec3 R=reflect(-V,N);
#ifndef ORBIT_GLAZING
  if(id==18){
    float power=tint.a*40.;
    if(fx==101)power*=.19+.81*night;
    if(fx==153){
      float facing=sat(dot(N,V));
      // A warm central filament, diffused twice by opaline glass. The
      // thicker rolled edges and polar caps read even at high exposure.
      vec4 grain=texture(noiseMap,st*vec2(2.,1.));
      float swirls=.88+.14*grain.a+.1*grain.g;
      float inside=.022+.155*facing*facing+.89*pow(facing,8.);
      float cap=1.-.67*smoothstep(.76,.96,abs(normal.y));
      vec3 milk=mix(vec3(1.,.43,.095),vec3(1.,.714,.346),facing*facing);
      vec3 edge=vec3(.082,.053,.026)*pow(1.-facing,2.);
      result=vec4(milk*power*swirls*inside*cap+edge,1.);
      return;
    }
    if(p.x>12.7&&p.z> -17.42&&p.y>3.45&&power>4.){
      float facing=sat(dot(N,V));
      result=vec4(tint.rgb*power*(.023+.39*facing*facing*facing),1.);
      return;
    }
    result=vec4(tint.rgb*power,1.);
    return;
  }
#endif
  vec3 base=tint.rgb;
  float rough=mat.y/255.,metal=mat.z/255.;
#ifdef ORBIT_GLAZING
  if(fx==146){result=curtainFinish(p,N,V,st);return;}
  if(fx==155||fx==156){result=orbitShowerGlass(fx,p,N,V,st,clockTime,lift,night);return;}
#else
  if(fx==151||fx==152)instrumentPaint(fx,st,base,rough);
  else orbitFinish(p,N,st,mat,tint,base,rough,metal);
  if(p.x>18.88&&abs(p.z+25.)<.92&&p.y<.018&&N.y>.91)showerPan(p,N,rough);
#endif
  float sole=orbitTrace(p,normal,V,fx,base,rough,N);
  bool service=p.x>11.16&&p.x<12.61&&p.z>2.675&&p.z<3.06&&p.y<2.22;
  if(service&&id==26){
    // Paint near the latch has been rubbed smooth by wet palms.
    float hand=1.-smoothstep(.076,.31,length((p.xy-vec2(11.35,1.053))*vec2(1.36,.83)));
    rough+=.18-.19*hand;
    base*=vec3(.81,1.07,1.15);
  }
  R=reflect(-V,N);
  nv=clamp(dot(V,N),.002,1.);
  diffuse=base*(1.-metal);
  f0=mix(vec3(.035),base,metal);
  a2=max(.00002,rough*rough*rough*rough);
  float fc=pow(1.-nv,5.);
#ifdef ORBIT_GLAZING
  if(id==19&&fx!=110){
    vec2 uv=abs(N.y)>.5?p.xz:vec2(p.y,abs(N.x)>.5?p.z:p.x);
    vec4 grime=texture(noiseMap,uv*vec2(.121,.41));
    float film=.009+.031*grime.g+.063*pow(grime.r,4.);
    if(fx==167){
      // A thin silver backing and a second, much weaker front reflection.
      // Keep the projection sharp at the visitor's own reflected face.
      vec4 h=glassVP*vec4(p,1.);
      vec2 pos=.5+.5*h.xy/max(.0001,h.w);
      vec3 inside;
      if(glassSide==7){
        vec2 warp=.00008*(grime.rg-.5);
        vec3 real=textureLod(glassImage,pos+warp,0.).rgb;
        vec3 ghost=textureLod(glassImage,pos-.0009*V.zy,1.12).rgb;
        inside=mix(real,ghost,.041+.09*fc);
      }else inside=silverReturn(p,R,grime);
      float edge=max(abs(p.y-1.4)/1.28,abs(p.z+3.365)/1.22);
      float bloom=smoothstep(.78,.99,edge)*(.073+.43*pow(grime.a,4.));
      vec3 silver=vec3(.878,.916,.908)*inside;
      result=vec4(mix(silver,vec3(.084,.055,.034),bloom)+.018*film,1.);
      return;
    }
    vec3 outside=orbitalSky(throughTrace(-V,N,sole));
    vec3 inside=roomRay(p,R,.23);
    if((glassSide==1&&p.x< -7.49)||(glassSide==4&&p.x>20.69)||
       (glassSide==8&&p.z< -28.49&&p.x>12.68)){
      vec2 bow=.00037*sin(uv*1.36)+.00031*(grime.rg-.5);
      vec3 secondary=pane(p,bow,inside);
      inside=mix(inside,min(vec3(3.7),secondary),.79);
    }
    if(fx==150){
      result=vec4(bathGlass(p,inside,outside,grime.rgb,sole),1.);
      return;
    }
    if(fx==164){
      if(p.y<3.43&&floorLive){
        vec4 h=deckVP*vec4(p.x,3.45,p.z,1.);
        vec2 at=.5+.5*h.xy/max(.0001,h.w);
        float fit=1.-smoothstep(.456,.498,max(abs(at.x-.5),abs(at.y-.5)));
        inside=mix(inside,textureLod(deckImage,at+.0003*(grime.rg-.5)+.63*N.xz,.42+3.*sole).rgb,fit);
      }
      vec3 trans=vec3(.884,.959,.957)*(1.-.34*fc);
      result=vec4(mix(outside*trans,inside,.035+.84*fc)*(1.-.29*film),1.);
      result.rgb=orbitGlassTrace(result.rgb,inside,sole);
      return;
    }
    vec3 glaze=mix(outside*vec3(.95,.976,.99),inside,(.026+.75*fc));
    float scatter=exp(-10.*length(-V-sunDir))*(1.-night);
    result=vec4(glaze*(1.-film)+film*(vec3(.036,.047,.06)*(1.-night)+scatter*vec3(4.5,2.8,1.6)),1.);
    if(p.y>3.8&&p.x>12.69&&p.z< -17.5&&(p.x>20.69||p.z< -28.49))
      result.rgb=gardenDew(result.rgb,p,inside,max(length(dFdx(p)),length(dFdy(p))));
    return;
  }
#endif
  bool submerged=p.y<poolLevel&&abs(p.x)<5.056&&abs(p.z+12.5)<12.57;
  bool gallery=p.x>5.056&&p.x<12.5&&p.y<-.255;
  bool suite=inSuite(p);
  // Backlit leaves and terry cloth transmit the disc. Every other
  // back face has zero direct return, including its pile highlight.
  bool transmit=id==12||id==23;
  float visibility=0.;
  vec3 key=vec3(0.);
  if(sunPower.r>0.&&!gallery&&!submerged&&(transmit||dot(N,sunDir)>0.)){
    visibility=shadow(p,normal);
    if(!suite){
      // The upper promenade shades the woodwork above the sill.
      float booth=smoothstep(7.59,9.2,p.x)*(1.-smoothstep(3.1,3.47,p.y));
      visibility*=(1.-.79*booth)*orbitLensVisibility(p);
    }
    // The two reflecting faces of the glass match the tracer.
    vec3 incident=sunPower*vec3(.851,.883,.873);
    key=brdf(sunDir,.000036)*incident*visibility;
    if(transmit)key+=base*sunPower*visibility*sat(-dot(N,sunDir))*(id==12?.34:.08);
  }
  float ao=clamp(openness,.06,1.)*orbitContact(p,N);
  vec3 indirect=orbitGI(p,N)*ao*bounce;
  // Small objects interrupt the moving light on the bed as well as
  // the diffuse return. The fine contact chart resolves the thin strap.
  float bedShadow=submerged&&p.y< -2.797&&N.y>.925?.09+.91*ao:1.;
  vec3 color=key+diffuse*(indirect+bedShadow*orbitCaustics(p,N));
  if(gallery){
    float z=clamp(round((p.z+9.3)/3.),-5.,1.)*3.-9.3;
    vec3 source=vec3(8.69,-.493,z+clamp(p.z-z,-.93,.93));
    color+=lamp(source-p,vec3(.462,.618,.633),.095);
    color+=lamp(vec3(8.57,-.68,-12.26)-p,vec3(.16,.115,.073),.081);
    color*=galleryContact(p+galleryOffset);
  }else if(suite){
    color+=practicals(p,ao);
  }else if(submerged){
    vec3 under=vec3(.043,.47,.49)*(.19+.81*night);
    float z=clamp(round(p.z*.2),-4.,-1.)*5.;
    vec3 lampPoint=vec3(sign(p.x)*2.5,-2.73,z);
    color+=lamp(lampPoint-p,under,.095);
    color+=lamp(vec3(-4.91,-1.35,-12.5+clamp(round((p.z+12.5)/7.5),-1.,1.)*7.5)-p,under,.16);
  }else{
    for(int i=0;i<lampCount;i++){
      vec3 delta=amber[i]-p;
      float d=dot(delta,delta);
      if(d<24.&&!(p.x>7.6&&p.y>3.45&&amber[i].y<3.)){
        float shade=(1.-smoothstep(9.,24.,d))*(.5+.5*ao);
        // The end caps of the two opal lights shade the laundry jamb.
        if(p.z>1.83&&amber[i].x>10.)shade*=1.-.88*smoothstep(.5,2.11,p.x-10.07);
        color+=shade*lamp(delta,vec3(.59,.235,.065),.030);
      }
    }
  }
  // Cool light falls out of the near transom onto the tiled reveal.
  if(p.z>1.5&&p.x<2.75){
    vec3 cold=vec3(-.085,2.215,5.314)-p;
    float slit=1.-smoothstep(.42,.92,abs(p.x+.09));
    color+=lamp(cold,vec3(.096,.316,.31),.17)*slit;
    color+=diffuse*vec3(.064,.218,.191)/(.39+dot(cold,cold));
  }
  if(fx==145){
    // The laundry trolley stands beyond the jamb, under the last cold
    // batten. Only bounced light from the opening reaches the top folds.
    vec3 lampAt=vec3(13.6,2.15,4.14);
    color=.031*color+diffuse*vec3(.004,.007,.008)+lamp(lampAt-p,vec3(.041,.051,.059),.29)
      +lamp(vec3(12.65,.88,3.32)-p,vec3(.145,.069,.023)*(1.-night),.28);
  }
  if(service){
    // Cold spill from the last batten across the old green leaf.
    vec3 lintel=vec3(13.81,2.27,3.41)-p;
    color*=mix(1.,.48,smoothstep(11.23,12.47,p.x));
    color+=lamp(lintel,vec3(.076,.128,.155),.13);
  }
  if(torchPower>0.){
    vec3 world=p+siteOrigin;
    vec3 d=torchPosition-world,L=normalize(d);
    color+=brdf(L,.006)*directHandLight(world,N,L,length(d));
    color+=diffuse*secondaryHandLight(world,N)*bounce;
  }
  vec3 reflected=roomRay(p,R,rough);
  if(floorLive&&abs(p.y-floorY)<.008&&N.y>.86){
    vec4 h=deckVP*vec4(p,1.);
    vec2 at=.5+.5*h.xy/h.w;
    vec2 warp=N.xz*.18;
    float weight=1.-smoothstep(.43,.499,max(abs(at.x-.5),abs(at.y-.5)));
    vec3 panorama=textureLod(deckImage,at+warp,clamp(rough*9.-.64,0.,5.)).rgb;
    reflected=mix(reflected,panorama,weight);
  }
  vec3 response=fresnel(f0,nv)*(1.-rough*.87)*(.32+.68*ao);
#ifndef ORBIT_GLAZING
  if(fx==126)color=orbitFloat(p,N,V,base,tint.rgb,rough,reflected,color);
#endif
  // Sunlight passing through the thin amber rims of the goggles.
  // The hard coat reflects a wider patch of the wrinkled free surface.
  if(fx>=142&&fx<=144){
    vec3 beam=-refract(-sunDir,vec3(0.,1.,0.),1./1.333);
    vec2 entry=p.xz+beam.xz*((poolLevel-p.y)/beam.y);
    float focus=textureLod(orbitFlux,(entry-orbitPoolMid)/orbitPoolSpan+.5,.85).r;
    vec3 source=vec3(.013,.012,.006)+sunPower*vec3(.112,.121,.078)*(.46+.46*min(3.,focus));
    float cosine=sat(dot(R,beam));
    float glint=pow(cosine,156.)+3.56*pow(cosine,1350.);
    vec3 lampDir=normalize(vec3(2.5,-2.73,-5.)-p);
    vec3 halo=vec3(.063,.52,.57)*pow(sat(dot(lampDir,R)),87.)*(.19+.81*night);
    vec3 returned=goggleSky(p,R)+halo;
    if(fx==142){
      // Approximate the yellow dye's fluorescence under the cyan lamps.
      // Redistribute near-constant luminance, leaving the pale seal cool.
      float absorbed=max(0.,color.g-.52*color.r)*night*smoothstep(.21,.88,tint.r-tint.b);
      color+=vec3(.81,-.24,0.)*absorbed;
      float edge=pow(1.-nv,3.);
      float path=.014+.104*abs(dot(N,beam))+.33*edge;
      float polished=1.-smoothstep(.115,.30,rough);
      color*=.69+.31*nv;
      color+=source*(tint.rgb*path*(.23+.77*ao)+mix(.47,3.4,polished)*glint);
      color+=returned*(.13+.62*edge)*polished;
    }else{
      float edge=pow(1.-nv,2.);
      float bubble=fx==144?1.:0.;
      vec3 flare=source*(.008+.32*edge+6.*glint+.27*bubble);
      float alpha=.27+.40*edge+.21*bubble;
      result=vec4(.081*color+.22*reflected+(.48+.96*edge+.91*bubble)*returned+flare,alpha);
      return;
    }
  }
  if(fx==162||fx==163||fx==168){
    result=orbitCraftGlass(fx,p,N,V,st,tint,reflected,color);
    return;
  }
#ifdef ORBIT_GLAZING
  if(id==19||id==20||id==21){
    if(fx==171){
      // An inverting astronomical eyepiece. From the exit pupil an
      // eightfold magnified field opens up beyond the coated glass.
      vec3 axis=vec3(-.36981013,-.4168708,.8303368);
      float aligned=smoothstep(.887,.974,dot(-V,axis));
      float r=length(p-vec3(18.6865726,4.9205859,-.1283492))/.033;
      float aperture=aligned*(1.-smoothstep(.79,.978,r));
      vec3 image=orbitalSky(normalize(axis+.125*(V+axis)));
      vec3 coating=vec3(.087,.23,.19)*(.21+fc)*reflected;
      result=vec4(mix(.047*color,image*.904,aperture)+coating,1.);
      return;
    }
    if(fx==154){
      vec3 film=texture(noiseMap,p.zy*vec2(.39,.17)).rgb;
      vec3 room=reflected;
      if(glassSide==5||glassSide==6)
        room=pane(p,.0005*(film.rg-.5)+.00025*cos(p.yz*3.4),room);
      float dirt=.083*pow(film.b,4.)+.015*film.g;
      result=vec4(.92*room+vec3(.061,.073,.084)*dirt,.049+.57*fc+dirt);
      return;
    }
    if(fx==157){
      if(dot(V,normal)<0.)discard;
      result=orbitCoffee(N,V,sunDir,night,reflected,color);
      return;
    }
    float alpha=clamp(tint.a*.36+.56*fc,.059,.86);
    if(fx==110){
      alpha=.079+.42*fc;
      if(glassSide==2&&id==19){
        vec3 echo=pane(p,.00084*N.yz,reflected);
        reflected=mix(vec3(.016,.1,.14),echo,vec3(.154,.54,.61));
      }
    }
    if(fx==112){
      // Invert the batten and the sunlit opening through the back of the
      // suspended bead. Its tiny silhouette holds both warm and cool glints.
      if(dot(V,normal)<0.)discard;
      vec3 Q=refract(-V,N,1./1.333);
      vec3 exitN=normalize(N-2.*dot(Q,N)*Q);
      vec3 ray=refract(Q,-exitN,1.333);
      float glow=smoothstep(.57,.99,dot(ray,normalize(vec3(-1.,.19,-.21))));
      vec3 through=vec3(.012,.021,.026)+vec3(.54,.227,.068)*glow;
      if(glassSide==3){
        vec3 farSide=p+.016*(exitN-N);
        vec4 q=glassVP*vec4(farSide+.58*ray,1.);
        vec2 at=.5+.5*q.xy/max(.005,q.w);
        float ok=1.-smoothstep(.403,.495,max(abs(at.x-.5),abs(at.y-.5)));
        through=mix(through,textureLod(glassImage,at,0.).rgb,ok);
      }
      float filament=pow(sat(dot(R,normalize(vec3(.02,1.,.17)))),53.);
      float sun=pow(sat(dot(R,normalize(vec3(-1.,.31,-.37)))),98.);
      float edge=pow(1.-nv,2.6);
      vec3 rim=mix(vec3(.134,.294,.41),vec3(1.21,.65,.184),smoothstep(-.6,.09,-R.x));
      vec3 shine=rim*(.009+.38*edge)+vec3(4.4,5.9,6.3)*filament+vec3(16.,9.45,4.32)*sun*(1.-night);
      result=vec4(through*(.92-.76*fc)+shine+reflected*(.017+.19*fc)+color*.011,.97);
      return;
    }
    if(id==21){color+=vec3(.42,.006,.002);alpha=.77;}
    result=vec4(max(color+reflected*(.3+fc),vec3(0.)),alpha);
    return;
  }
#endif
  color+=reflected*response;
  if(glassSide==-7&&visitorKey.x>0.&&p.y<.042&&N.y>.78){
    vec3 q=p+siteOrigin;
    color*=1.-.86*max(mirrorContact(q-visitorLeft,visitorAxes.xy),
      mirrorContact(q-visitorRight,visitorAxes.zw));
  }
#ifndef ORBIT_GLAZING
  if(id==6||id==23||id==29||fx==165)color+=orbitPile(id,fx,base,nv,N,V,indirect,visibility);
#endif
  if(id==31)color*=.11;
  result=vec4(max(color,vec3(0.)),1.+sat(luminance(key)/max(.01,luminance(color))));
}
`,
    Jp = `// One array split by room. The opal fittings share coordinates, radius
// and colour with the diffuse tracer. Only test the local bank of lamps.
uniform vec4 localLamps[ROOM_LIGHTS],localRadiance[ROOM_LIGHTS];

bool inSuite(vec3 p){
  return p.x>12.59&&(p.y>3.335||p.z< -19.52||p.z<1.36&&(p.x>14.74||p.z> -8.06));
}

// Project the opal bulb onto the plane of the intervening globe. The
// illuminated area falls off over the penumbra. When the little moon
// crosses the Earth, a bright ring can still clear its silhouette.
float discShadow(vec3 light,vec3 centre,float radius){
  vec3 toBody=light+centre;
  float t=dot(light,toBody)/max(.0001,dot(light,light));
  if(t<=0.||t>=1.||dot(toBody,toBody)<1.02*radius*radius)return 0.;
  float d=length(toBody-t*light);
  float r=max(.0005,.167*t);
  return (1.-smoothstep(abs(radius-r),radius+r,d))*min(1.,radius*radius/(r*r));
}

vec3 practicals(vec3 p,float ao){
  bool lower=p.y<3.335,garden=p.z< -17.41;
  int first=lower?(p.z< -19.52?0:p.z< -8.06?17:25):(garden?8:p.z< -8.41?12:33);
  int last=first==8?12:first==12?17:first==33?ROOM_LIGHTS:first+8;
  vec3 light=vec3(0.);
  for(int i=first;i<last;i++){
    vec4 source=localLamps[i],energy=localRadiance[i];
    vec3 delta=source.xyz-p;
    if(i>=4&&i<8)delta.z-=clamp(delta.z,-.325,.325);
    float d=dot(delta,delta),radius=energy.w*energy.w;
    if(d>=radius)continue;
    float exposure=(1.-smoothstep(.41*radius,radius,d))*(.32+.68*ao);
    if(i>=4&&i<8&&p.x>18.85&&abs(delta.z)>.7)exposure*=.09;
    // The bronze lip blocks direct rays from a submerged fitting.
    // Mist, wet tesserae and the vault still catch the transmitted fan.
    if(i==20||i==24){
      vec2 rim=p.xz-vec2(17.77,-13.79);
      float r=length(rim);
      float height=p.y-.402;
      float opening=1.-smoothstep(.61,.93,r/max(.3,height*4.));
      exposure*=mix(.032,1.,max(opening,1.-smoothstep(.98,1.18,r)));
    }
    if(first==25){
      // The shallow canopy of the vanity throws a warm cut-off against
      // the overhead cupboard. The nearby wall shades its brass edging.
      if(i==27||i==28)exposure*=.23+.77*smoothstep(-.1,.34,delta.x);
      if(i<27)exposure*=.19+.81*smoothstep(.024,.38,delta.y);
    }
    if(i==16){
      // The front of the walnut instrument case interrupts the beam
      // from the opal sun long before it reaches the floor.
      float r=length(delta.xz);
      float h=1.55-delta.y*min(1.,1.014/max(.001,r));
      exposure*=.018+.982*smoothstep(.91,1.125,h);
      float angle=.05235987756*clockTime;
      vec3 earth=vec3(-sin(angle),0.,cos(angle))*.675;
      vec3 moon=earth+vec3(-.234*sin(6.*angle),.033,.234*cos(6.*angle));
      exposure*=(1.-discShadow(delta,earth,.144))*(1.-discShadow(delta,moon,.048));
    }
    light+=exposure*lamp(delta,energy.rgb,source.w*source.w);
  }
  return light;
}

// Box projection gives metalwork a local environment even outside a
// planar reflection. Match the pressure windows to their physical cuts.
vec3 suiteRay(vec3 p,vec3 ray,float rough){
  bool lower=p.y<3.335,garden=p.z< -17.41;
  vec3 base=vec3(12.68,lower?0.:3.45,lower||garden?-28.5:-17.32);
  vec3 top=vec3(20.7,lower?3.23:garden?8.37:7.74,lower?-19.6:garden?-17.5:-8.5);
  bool steam=lower&&p.z>=-19.52&&p.z< -8.06;
  bool cabin=lower&&p.z>=-8.06;
  bool sky=!lower&&p.z>=-8.41;
  if(steam){base.xz=vec2(14.84,-19.44);top.z=-8.14;}
  if(cabin){base.z=-7.98;top.z=1.25;}
  if(sky){base.z=-8.31;top.yz=vec2(10.54,4.75);}
  vec3 wall=mix(base,top,step(vec3(0.),ray));
  vec3 t=abs(wall-p)/max(abs(ray),vec3(.00001));
  vec3 q=p+min(t.x,min(t.y,t.z))*ray;
  vec3 glow=vec3(0.);
  float frame=1.;
  bool outside;
  if(steam||cabin||sky){
    int first=steam?17:cabin?25:33;
    vec3 bounce=steam?vec3(.012,.049,.051):cabin?vec3(.073,.032,.016):vec3(.012,.019,.032);
    if(sky){
      bool pane=q.y>7.73||(q.z>4.74||q.x>20.69)&&q.y>3.56||
        (q.y<3.46&&q.z>1.75&&q.x>14.8);
      if(pane){
        float bay=abs(fract((q.z+8.236)/3.+.5)-.5);
        float rib=smoothstep(.009,.021+.08*rough,bay);
        bounce=mix(bounce,min(vec3(8.),orbitalEnv(ray)),rib);
      }
    }
    if(rough<.5)for(int i=first;i<first+8;i++){
      vec3 d=localLamps[i].xyz-p;
      float t=max(dot(ray,d),0.);
      float size=localLamps[i].w+rough*rough*t;
      float w=length(d-ray*t)/size;
      glow+=localRadiance[i].rgb*((sky?.42:2.8)*(1.-smoothstep(.25,1.3,w))/(1.+t*rough));
    }
    return bounce+glow;
  }else if(lower){
    outside=(q.y<.012&&distance(q.xz,vec2(16.19,-24.04))<1.725)||
      (q.z< -28.47&&q.y>2.15&&q.y<2.89&&q.x>13.04&&q.x<18.52);
    vec2 offset=abs(q.xz-vec2(16.19,-24.04))-vec2(1.8,2.66);
    float d=length(vec3(offset,q.y-3.23));
    glow=vec3(2.6,1.56,.91)*(1.-smoothstep(.115,.32+rough,d));
  }else if(garden){
    outside=(q.z< -28.47||q.x>20.68)&&q.y>3.88&&q.y<7.43;
    float strip=q.z< -28.47?(q.x-12.68)*3./8.02:(q.z+28.5)*4./11.;
    frame=smoothstep(.025,.043+rough*.11,abs(fract(strip+.5)-.5));
    float limit=q.z< -28.47?3.:4.;
    float opening=min(min(q.y-3.88,7.43-q.y),2.7*min(strip,limit-strip));
    frame*=smoothstep(.045,.19+1.62*rough,opening);
    frame=mix(frame,0.,.43*rough);
  }else{
    outside=q.y>7.725&&distance(q.xz,vec2(16.93,-13.))<1.946;
    vec3 d=vec3(16.93,5.,-13.)-p;
    float s=max(0.,dot(ray,d));
    glow=vec3(3.4,2.15,.82)*(1.-smoothstep(.13,.183+rough*s*.47,length(d-s*ray)));
  }
  vec3 trim=lower?vec3(.112,.133,.126):garden?vec3(.112,.074,.035):vec3(.053,.022,.008);
  vec3 room=trim*(.54+.46*smoothstep(base.y,top.y,q.y))*(1.-.395*night);
  return glow+(outside?mix(room,min(vec3(5.),orbitalEnv(ray)),frame):room);
}

// Without planar reflections, give the tarnished silver a broad,
// satin return from the ivory floor, walnut presses and opal pendants.
// No extra view or texture allocation on the lowest tier.
vec3 silverReturn(vec3 p,vec3 ray,vec4 grain){
  vec3 wall=mix(vec3(12.68,0.,-7.98),vec3(20.7,3.23,1.25),step(vec3(0.),ray));
  vec3 t=abs(wall-p)/max(abs(ray),vec3(.0001));
  vec3 q=p+ray*min(t.x,min(t.y,t.z));
  float y=q.y+.19*(grain.g-.5);
  float panel=.5+.5*cos(q.z*4.77+.8*grain.b);
  vec3 wood=mix(vec3(.023,.018,.016),vec3(.124,.061,.033),panel);
  float opening=(1.-smoothstep(.14,1.38,abs(q.z+1.39)))*(1.-smoothstep(2.14,2.81,y));
  vec3 room=mix(wood,vec3(.031,.112,.12)*(1.2-.76*night),opening);
  room=mix(room,vec3(.249,.188,.116),smoothstep(2.27,3.38,y));
  room=mix(room,vec3(.417,.307,.226),1.-smoothstep(-.47,.58,y));
  float rug=1.-smoothstep(.59,1.61,distance(q.xz,vec2(16.085,-3.365)));
  room=mix(room,vec3(.164,.023,.018),rug*(1.-smoothstep(.09,.71,y)));
  vec3 toLamp=normalize(vec3(16.085,2.823,-3.365)-p);
  vec3 lobe=(ray-toLamp)*vec3(1.,1.71,.84);
  float d=dot(lobe,lobe);
  room+=vec3(.904,.62,.35)*exp(-6.8*d)+vec3(.23,.125,.046)*exp(-1.61*d);
  return (.86+.2*grain.g)*mix(room,vec3(.095,.122,.136),.29);
}

void instrumentPaint(int fx,vec2 st,inout vec3 base,inout float rough){
  // A printed globe under clear enamel. The graticule is engraved
  // into the map, independent of the raised brass equator and tropics.
  vec4 m=texture(earthMap,st+vec2(.176,.317));
  if(fx==151){
    float land=smoothstep(.492,.504,m.b);
    vec3 coast=mix(vec3(.008,.043,.143),vec3(.024,.266,.502),smoothstep(.2,.495,m.b));
    base=mix(coast,mix(vec3(.562,.384,.172),vec3(.095,.297,.156),m.r),land);
    float ink=1.-smoothstep(.002,.011+fwidth(m.b),abs(m.b-.498));
    base*=1.-.56*ink;
    vec2 grid=st*vec2(24.,12.),aa=max(vec2(.001),fwidth(grid));
    vec2 line=1.-smoothstep(vec2(.003),aa+.008,abs(fract(grid+.5)-.5));
    line*=min(vec2(1.),.049/aa);
    base=mix(base,vec3(.86,.603,.288),max(line.x,line.y)*.53);
    base=mix(base,vec3(.896,.877,.731),.42*smoothstep(.4,.91,m.g));
    rough=.158+.037*m.g+.027*ink;
  }else{
    base=vec3(.84,.69,.465)*(.66+.3*m.r+.14*m.b);
    rough=.28+.26*m.g;
  }
}

// The floor mirror is rendered at the height of the walking surface.
// Intersect the near face there, then return to it after refracting
// through the 60 mm laminate and reflecting from its lower face.
vec3 bathReturn(vec2 q,vec2 ripple,float blur,vec3 fallback){
  vec4 h=deckVP*vec4(q.x,0.,q.y,1.);
  vec2 at=.5+.5*h.xy/max(.0001,h.w);
  float fit=1.-smoothstep(.457,.499,max(abs(at.x-.5),abs(at.y-.5)));
  vec3 reflected=textureLod(deckImage,at+ripple,blur).rgb;
  return mix(fallback,min(vec3(4.2),reflected),fit);
}

vec3 bathGlass(vec3 p,vec3 inside,vec3 outside,vec3 film,float sole){
  vec2 top=p.xz-p.y*V.xz/max(.04,V.y);
  vec3 ray=refract(-V,vec3(0.,1.,0.),1./1.51);
  float lengthInGlass=.06/max(.73,-ray.y);
  vec2 shift=ray.xz*lengthInGlass;
  vec2 centre=vec2(16.19,-24.04);
  float lip=1.697-distance(p.xz,centre);
  float rim=1.-smoothstep(.001,.12,lip);
  float lead=1.-smoothstep(1.68,1.702,distance(top+shift,centre));
  vec3 trans=exp(-lengthInGlass*vec3(.93,.212,.342));
  float f=.032+.968*pow(1.-sat(V.y),5.);
  float ghost=f*(1.-f)*(1.-f)*.23;
  float deposit=rim*(.012+.148*film.b*film.b)+.007*film.g;
  vec3 front=inside,back=inside;
  if(floorLive){
    vec2 bow=.0005*(film.rg-.5);
    front=bathReturn(top,bow+.63*N.xz,.45+.77*rim+3.*sole,inside);
    back=bathReturn(top+2.*shift,bow*2.,1.94+.53*rim,inside);
  }
  vec3 clear=mix(vec3(.006,.013,.012),trans*outside,lead);
  vec3 glazed=front*f+back*trans*trans*ghost+clear*(1.-f-ghost);
  return orbitGlassTrace(mix(glazed,vec3(.093,.116,.138),deposit),front,sole);
}

// On the cold pane over the palms, a bead climbs along the old wet
// track, collects two smaller beads and returns to the sill just before
// impact. Use the hall clock only for the little vibration of the drop.
float rivulet(float y,float side){
  return side*(.142*y+.0039*sin(34.*y)+.0024*sin(66.*y));
}
vec3 gardenDew(vec3 clear,vec3 p,vec3 inside,float pixel){
  bool east=p.x>20.69;
  float side=east?-1.:1.;
  vec2 q=east?vec2(p.z+21.66,p.y-4.82):vec2(p.x-17.018,p.y-4.742);
  vec3 face=east?vec3(-1.,0.,0.):vec3(0.,0.,1.);
  if(dot(V,face)<.07||pixel>.012||abs(q.x)>.72||q.y>.83)return clear;
  float edge=1.-smoothstep(.003,.012,pixel);
  float travel=east?.327:.409;
  float rise=smoothstep(east?.16:.046,.993,lift+fall);
  float peak=travel*rise+.047*(1.-exp(-.076*max(0.,orbitTime-22.)));
  float age=max(0.,impact+(east?.98:1.19));
  float head=peak-.45*age*age;
  float along=q.x-rivulet(q.y,side);
  float path=abs(along);
  float wet=(1.-smoothstep(.11,.75,min(abs(q.y-head),.13*age+.75*abs(q.y-peak))))*
    smoothstep(-.01,.008,q.y-min(0.,head))*(1.-smoothstep(peak-.003,peak+.006,q.y))*
    (1.-smoothstep(.0018,.006+pixel,path))*(1.-smoothstep(2.,19.,age));
  // Tiny, randomly pinned drops leave a clear channel behind the head.
  vec2 bin=q*vec2(31.,37.);
  vec3 seed=orbitalSeed(floor(bin),17);
  vec2 local=(fract(bin)-mix(vec2(.16),vec2(.84),seed.xy))/vec2(31.,37.);
  float moist=1.-smoothstep(.065,.52,length(q*vec2(1.15,.77)-vec2(0.,.14)));
  float r=(.00042+.003*pow(seed.z,4.))*moist*(1.-wet);
  float w=1.-smoothstep(.00026,.0013+pixel,abs(path-.0029));
  clear+=edge*(vec3(.014,.02,.029)*wet*(.136+.46*w)+
    vec3(.003,.004,.005)*moist*(1.-wet));
  // Minimise normalised distance over the travelling and pinned
  // droplets. Collect both pins on the way up, even on a very long visit.
  float size=.0065+.0014*(smoothstep(.29,.34,rise)+smoothstep(.75,.81,rise));
  vec2 drop=q-vec2(rivulet(head,side)+.00074*sin(7.3*clockTime)*lift,head);
  drop.y/=1.17-.17*lift+.53*min(1.,age);
  for(int j=0;j<2;j++){
    float y=travel*(j==0?.314:.782);
    float cap=(j==0?.0034:.0046)*(1.-smoothstep(y-.004,y+.009,peak));
    vec2 offset=q-vec2(rivulet(y,side),y);
    if(cap>0.&&length(offset)-cap<length(drop)-size){drop=offset;size=cap;}
  }
  if(r>0.&&length(local)-r<length(drop)-size){drop=local;size=r;}
  float aa=max(.000039,pixel*.72);
  float amount=edge*(1.-smoothstep(size-aa,size+aa,length(drop)))*smoothstep(.22,1.32,size/aa);
  if(amount<.001)return clear;
  vec2 d=drop/max(size,length(drop));
  vec3 across=east?vec3(0.,0.,1.):vec3(1.,0.,0.);
  vec3 n=face*sqrt(max(0.,1.-.91*dot(d,d)))+.95394*(d.x*across+vec3(0.,d.y,0.));
  vec3 R=reflect(-V,n);
  vec3 under=refract(-V,n,.7502);
  vec3 sky=orbitalEnv(under);
  float rim=pow(1.-sat(dot(n,V)),4.);
  vec3 lamp=localLamps[east?11:9].xyz-p;
  float glint=1.-smoothstep(.066,.13+aa/size,length(normalize(lamp)-R));
  vec3 reflection=mix(inside,vec3(.19,.153,.116),smoothstep(-.1,.52,R.y));
  vec3 dropLight=mix(sky,reflection,.038+.871*rim);
  dropLight+=vec3(5.32,3.47,1.61)*glint+vec3(.18,.14,.112)*smoothstep(.58,1.,-d.y);
  return mix(clear,dropLight,amount);
}

// Decelerate the outgoing capillary waves at the same instant as the
// falling threads, then let the last rings run out beyond the drain.
void showerPan(vec3 p,inout vec3 n,inout float rough){
  vec2 v=p.xz-vec2(19.90,-25.);
  float r=length(v),q=1.-smoothstep(.135,.71,r);
  float run=1.-smoothstep(.14,.87,lift);
  float w=sin(124.*r-23.*clockTime)+.67*sin(91.*r-38.*clockTime+.92*sin(v.y*6.8));
  float bandLimit=1.-smoothstep(.014,.046,fwidth(r));
  vec2 slope=.063*v/max(.01,r)*w*run*q*bandLimit;
  n=normalize(n+vec3(slope.x,0.,slope.y));
  rough=mix(rough,.076,q);
}
`,
    ji = new ae(...fh).normalize(),
    gf = n3 + Wp,
    s2 = [...fd, ...h3, ...Ud],
    i2 = Xp.replace("#include <rope>", Zp).replace("#include <loose>", Kp).replace("#include <curtain>", xf).replace("#include <instrument>", tm + fp + Pp + Vm + qp + y6 + U6),
    yf = Vs + `
#define ORBIT_TRACE
` + i4 + C2 + Qp.replace("#include <earth>", gf).replace("#include <rooms>", Jp.replaceAll("ROOM_LIGHTS", String(as.length)) + hp + jp).replace("#include <gi>", Mc).replace("#include <caustics>", qc).replace("#include <finishes>", Gp + Yp + Hp).replace("#include <curtain>", `#define CURTAIN_FINISH
` + xf + `
#undef CURTAIN_FINISH`),
    e8 = `#define ORBIT_GLAZING
` + yf,
    t8 = Vs + A2 + `
#define HOUSE_AIR
` + hs.slice(0, hs.indexOf("void main()")) + Up,
    n8 = `
precision highp float;
in vec4 tint;
out vec4 result;
void main(){result=vec4(tint.rgb*.66,1./gl_FragCoord.w);}`,
    o8 = `
precision highp float;
uniform sampler2D orbitOpaque,orbitDepth;
out vec4 result;
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy);
  result=texelFetch(orbitOpaque,at,0);
  gl_FragDepth=texelFetch(orbitDepth,at,0).x;
}`,
    e1 = [3.38, -18.12].map(e => new nn(new ae(12.47, 0, e - .68), new ae(13.03, 2.27, e + .68))),
    a8 = e1.map(e => e.clone().expandByVector(new ae(.63, .115, .161))),
    r8 = new nn(new ae(4.97, O2 - .04, -12.52), new ae(5.09, -.42, -6.48)),
    [s8, i8, c8, l8] = Aa.rect,
    c2 = {
        name: "cabine",
        userData: {
            wing: vf("cabine"),
            box: new nn(new ae(Aa.x, s8, i8), new ae(Aa.x, c8, l8)).expandByScalar(.025)
        }
    },
    l2 = ["clockTime", "orbitTime", "night", "lift", "fall", "impact"],
    f8 = new Z0().set(0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
    h8 = new Z0().set(1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1),
    d8 = new Ai(0, 1, 0, 0),
    m8 = [.32, -28.5, K, 5],
    p8 = [O2, -12.5, -.46, -6.5],
    u8 = [-7.5, -28.5, 12.5, 5],
    v8 = [7, -28.5, 20.75, 5],
    b8 = [12.5, -28.5, 20.75, 1.25],
    x8 = [3.82, -28.5, 7.53, -17.5],
    g8 = [12.68, 3.82, 20.7, 7.53],
    y8 = [3.56, -8.31, 7.74, 4.75],
    w8 = [4.36, -26.61, 6.43, -22.1],
    z8 = [5.08, -25.25, 9.15, -4.75];

function f2(e, t, n) {
    if (n.max.x >= 12.695 || e.x < 12.79) return !0;
    const s = (e.x - n.max.x) / (e.x - 12.695),
        a = (e.x - n.min.x) / (e.x - 12.695),
        r = t.min.z - .075 - e.z,
        o = t.max.z + .075 - e.z;
    if (n.max.z < e.z + Math.min(s * r, a * r) || n.min.z > e.z + Math.max(s * o, a * o)) return !1;
    const i = 2.31 - e.y,
        c = -.025 - e.y;
    return n.min.y <= e.y + Math.max(s * i, a * i) && n.max.y >= e.y + Math.min(s * c, a * c)
}

function k8(e, t, n, s) {
    const {
        renderer: a,
        compact: r
    } = e, o = new x1, i = new ls, c = new ls, l = Nr(), f = Nr(), h = Nr(), d = Ii(1, 1, !0);
    a.profile && (d.texture.name = "L’Apesanteur · refraction");
    const m = new j2,
        p = Ya(new ae(6.6, 4, -11.75), ji, 44.6, 18.4, r ? 2048 : 4096, a),
        u = Pi(),
        v = Pi(0),
        b = Pi(3.45),
        g = new y1,
        x = new ae(D1, 0, I1),
        k = new ae(D1 - 100, -2.69, I1),
        S = new y1,
        L = new Z0,
        z = {
            ...e.uniforms,
            ...n.uniforms,
            surfaces: R(t.textures.get("surfaces")),
            relief: R(t.textures.get("relief")),
            orbitSunDepth: R(p.texture),
            orbitSunVP: R(p.matrix),
            sunDir: R(ji),
            sunPower: R(new ae),
            amber: R(s2),
            lampCount: R(s2.length),
            siteOrigin: R(x),
            localLamps: R(as.map(([O]) => O)),
            localRadiance: R(as.map(([, O]) => O)),
            orbitEye: R(i.position),
            steps: R(26),
            ao: R(!0),
            liquidDepth: R(0),
            orbitMotes: R(!0),
            clipY: R(0),
            clipSide: R(0),
            poolLevel: R(-.13),
            bounce: R(1),
            orbitReflect: R(!1),
            orbitMirror: R(null),
            orbitMirrorDepth: R(null),
            orbitMirrorVP: R(l.vp),
            orbitOpaque: R(d.texture),
            orbitDepth: R(d.depthTexture),
            deckVP: R(f.vp),
            deckImage: R(null),
            floorLive: R(!1),
            floorY: R(0),
            glassVP: R(h.vp),
            glassImage: R(null),
            glassSide: R(0),
            glassWeight: R(1)
        };
    for (const O of l2) z[O] = R(0);
    const T = Jh(r),
        P = bh(z),
        M = Th(z, r),
        j = od(z, r, {
            earth: gf,
            caustics: qc,
            gi: Mc
        }, T),
        A = Yh(z, r),
        F = W1(o8, z),
        V = W1(t8, z),
        _ = Ii(r ? 288 : 512, r ? 162 : 288),
        E = W1(s4, {
            sceneColor: R(e.main.texture),
            crop: R(new g1(0, 0, 1, 1))
        });
    F.material.depthTest = F.material.depthWrite = !0;
    const ee = new Map;
    let U, ge;

    function Je(O, Y, I) {
        const H = O * 4 + (I ? 2 : Y ? 1 : 0);
        if (!ee.has(H)) {
            const ie = En(i2, I ? n8 : Y ? e8 : yf, {
                ...z,
                actor: R(O)
            }, {
                side: Ca,
                transparent: Y,
                depthWrite: !Y,
                forceSinglePass: !0
            });
            ie.name = I ? "Ombre orbitale" : "L’Apesanteur", ee.set(H, ie)
        }
        return ee.get(H)
    }
    for (const {
            geometry: O,
            part: Y,
            actor: I,
            pass: H
        }
        of n.model.batches) {
        e.streaming && Os(O);
        const ie = H === "glass",
            ve = new On(O, Je(I, ie, !1));
        ve.name = Y, !I && !ie && a.geometry?.indirect && x2(ve), ve.frustumCulled = !1, I === 46 && (U = ve), Y === "threshold" && ie && (ge = ve);
        const Te = ve.userData.box = O.boundingBox.clone();
        if (ve.userData.wing = vf(Y), I >= 50 && I <= 54 && Te.expandByVector(new ae(1.5, .3, 1.5)), I >= 55 && I <= 58 && Te.expandByVector(new ae(.27, 2.2, .27)), I === 71 && Te.expandByVector(new ae(0, .84, 0)), I === 74 && Te.expandByVector(new ae(.3, 1.2, .3)), I === 30 && Te.set(new ae(-1, -2, -25.3), new ae(1, 7, .1)), I >= 40 && I <= 43 && Te.expandByVector(new ae(2.4, 4.1, 1)), I === 46 && Te.expandByScalar(.36), I >= 20 && I <= 22 && Te.expandByScalar(.92), o.add(ve), ie || H === "lit") continue;
        const ce = Je(I, !1, !0);
        I || p.scene.add(new On(O, ce));
        const tt = new On(O, ce);
        tt.frustumCulled = !I, tt.position.copy(x), tt.name = "orbit", s.add(tt)
    }
    let de, et = !0;

    function ut() {
        return de ??= uh(o, i2, T, z, e.main.depthTexture)
    }

    function Ge(O, Y, I) {
        ut().draw(O, i, Y, I, et)
    }
    const Oe = mh(e, {
        scene: o,
        key: p,
        opaque: d,
        copy: F,
        mist: V,
        water: j,
        spray: A,
        flux: M,
        fluid: T,
        lamp: s,
        motion: ut,
        backing: _,
        sample: E
    });
    let Ye = !1,
        D0, Pn, Ot;
    const we = new w4,
        Fe = {};

    function Pe() {
        Pn && (M.update(a, T, Pn, Ot), Pn = null)
    }

    function Ke(O, Y = !1) {
        S.setFromProjectionMatrix(L.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse));
        const I = z.clipSide.value,
            H = z.clipY.value,
            ie = z.glassSide.value,
            ve = ie === -2 ? 5.008 : ie === -6 ? 12.584 : 1 / 0,
            Te = O === f.camera && z.floorY.value >= 0,
            ce = Te ? z.floorY.value > 3 ? b : v : u,
            tt = ce.update(O, Te ? g : S, z.siteOrigin.value === x, i.position);
        tt && Pe();
        for (const rt of o.children) {
            const qt = rt.userData.box;
            rt.visible = !(Y && rt === U) && !(I > 0 && qt.max.y < H || I < 0 && qt.min.y > H) && qt.min.x <= ve && (ie !== -5 || qt.max.x >= 12.596) && S.intersectsBox(qt) && ce.visible(rt)
        }
        return tt
    }

    function Rt(O, Y, I) {
        const H = e.motion,
            ie = H?.orbit ?? we,
            ve = I ? x : k;
        i.copy(O, !1), i.position.sub(ve), i.updateMatrixWorld();
        const {
            x: Te,
            y: ce,
            z: tt
        } = i.position;
        z.siteOrigin.value = ve;
        const rt = z.night.value !== ie.night;
        for (const ht of l2) z[ht].value = ie[ht];
        return z.poolLevel.value = z4(ie), z.orbitReflect.value = Y.reflections, z.bounce.value = Y.gi, z.ao.value = Y.ao, z.orbitMotes.value = Y.dust !== !1, z.steps.value = r ? 15 : Y.quality === "low" ? 19 : 34, z.sunPower.value.fromArray(hh).multiplyScalar(1 - fs.smoothstep(ie.night, .16, .52)), Object.assign(Fe, {
            x: Te,
            y: ce,
            z: tt,
            vx: H?.vx ?? 0,
            vz: H?.vz ?? 0,
            speed: H?.speed ?? 0,
            swimming: !!H?.swim,
            depth: H?.waterDepth ?? 0
        }), (I || ie.started || rt || D0 !== ie.orbitTime) && (T.update(ie, Fe), P.update(ie, Fe, T), Pn = ie, Ot = Y, D0 = ie.orbitTime), Ye || (a.autoClear = !0, p.render(a), Pe(), Ye = !0), z.liquidDepth.value = Math.max(0, k4(Te, ce, tt, ie)), ie
    }

    function mn() {
        Ke(i);
        const O = i.position,
            {
                x: Y,
                z: I
            } = O,
            H = ce => S.intersectsBox(ce) && Math.abs(I - ce.min.z - .68) < .79 + 4.8 * Math.max(0, Y - 12.53),
            ie = H(e1[0]),
            ve = H(e1[1]),
            Te = a8.some(ce => S.intersectsBox(ce));
        for (const ce of o.children) {
            if (!ce.visible || ce.name === "linen" || ce === ge) continue;
            if (ce.name === "threshold") {
                ce.visible = Te || ie || ve;
                continue
            }
            const {
                box: tt
            } = ce.userData;
            ce.visible = tt.max.y >= -.24 && (ie && f2(O, e1[0], tt) || ve && f2(O, e1[1], tt))
        }
    }

    function lo(O, Y) {
        mn();
        const I = ge?.visible && Y.reflections && Y.quality !== "low" && ge.userData.box.distanceToPoint(i.position) < 3.6;
        I && (ge.visible = !1), a.setRenderTarget(O), a.autoClear = !1, a.render(o, i), I && (E.uniforms.sceneColor.value = O.texture, a.autoClear = !0, E.render(a, _), z.glassSide.value = 3, z.glassImage.value = _.texture, z.glassVP.value = L, ge.visible = !0, a.autoClear = !1, a.setRenderTarget(O), a.render(ge, i), z.glassVP.value = h.vp, z.glassSide.value = 0, z.glassImage.value = null)
    }

    function Go(O, Y, I, H, ie) {
        if (Fa(Y), O.update(i, I, !0, 1.084), O === f && (m.makeEmpty(), G1(I < 0 ? z8 : I > 3 ? v8 : u8, I, O.vp, m), I === 0 && G1(b8, I, O.vp, m), m.isEmpty() || (Y.floorBudget?.fit(m, .068), Oi(O.camera, Y, m, .068), I >= 0 && g.setFromProjectionMatrix(L.multiplyMatrices(O.camera.projectionMatrix, O.camera.matrixWorldInverse)), !F2(O.camera, I + .003)))) return !1;
        z.clipY.value = I + .0025 * H, z.clipSide.value = H, a.autoClear = !0, a.setRenderTarget(Y);
        const ve = Ke(O.camera);
        if (O === f && I < 0) {
            for (const Te of o.children) Te.name !== "gallery" && (Te.visible = !1);
            a.render(o, O.camera)
        } else fr(a, o, O.camera, I, D1, I1, H), ve && H > 0 && I < 3 && (j.drawMirror(a, O.camera, Y, T), A.drawMirror(a, O.camera, Y, ie));
        return z.clipSide.value = 0, !0
    }

    function Yo(O, Y, I) {
        const {
            camera: H,
            vp: ie
        } = h, ve = i.position, Te = ve.x > 12.59, ce = Te && ve.z < -15.3 && ve.y > 3.45, tt = i.matrixWorld.elements, rt = fs.smoothstep, qt = ce ? rt(-ve.z, 21.8, 25.3) * rt(tt[10], .28, .81) : 0, ht = qt > .5, D = !Y && ve.y > 3.45 && ve.z < -16.4 && ve.x > 7.15 && Math.abs(ve.x - 12.59) > .1 ? rt(tt[8] * (Te ? 1 : -1), -.04, .32) : 0, De = D > .5, N = Te && ve.y > 3.45 && ve.z > -8.45, Ve = ce && !De || N, He = Y ? 2 : I ? 7 : ht ? 8 : De ? Te ? 5 : 6 : Ve ? 4 : 1, je = Y ? 5.035 : I ? Aa.x : ht ? -28.5 : De ? 12.59 : Ve ? 20.7 : -7.5;
        H.copy(i, !1), ht ? H.position.z = 2 * je - ve.z : H.position.x = 2 * je - ve.x, H.quaternion.y *= -1, H.quaternion.z *= -1, ht && H.quaternion.premultiply(d8), H.updateMatrixWorld(), ie.multiplyMatrices(H.projectionMatrix, H.matrixWorldInverse), m.makeEmpty();
        const Re = Y ? p8 : I ? Aa.rect : ht ? g8 : De ? w8 : N ? y8 : Ve ? x8 : m8;
        if (G1(Re, je, L.multiplyMatrices(ie, ht ? h8 : f8), m), m.isEmpty()) return;
        Fa(O), Oi(H, O, m, .016), z.glassSide.value = -He, a.autoClear = !0, a.setRenderTarget(O);
        const G = Ke(H);
        fr(a, o, H, -100, D1, I1), G && (He === 1 || He === 6) && j.drawMirror(a, H, O, T), z.glassSide.value = He, z.glassWeight.value = ht ? rt(qt, .5, .91) : (1 - rt(qt, .09, .5)) * rt(Math.abs(D - .5), 0, .44), z.glassImage.value = O.texture
    }

    function Na(O, Y, I, H, ie, ve) {
        const Te = a.autoClear;
        try {
            const ce = Rt(O, H, ie);
            if (z.floorLive.value = !1, z.deckImage.value = null, z.glassSide.value = 0, z.glassImage.value = null, !ie) {
                de?.reset(), lo(Y, H);
                return
            }
            const tt = z.poolLevel.value,
                rt = i.position.y > tt,
                qt = I[2],
                ht = I[0],
                C = i.position;
            S.setFromProjectionMatrix(L.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse));
            const D = et = u.update(i, S, !0, C),
                De = rt && C.x < Aa.x && S.intersectsBox(c2.userData.box) && u.visible(c2),
                N = H.reflections && D;
            N && Go(l, qt, tt, rt ? 1 : -1, ce), z.orbitMirror.value = N ? qt.texture : null, z.orbitMirrorDepth.value = N ? qt.depthTexture : d.depthTexture;
            const Ve = z.floorY.value = rt ? C.x > 7.3 && C.y > 3.52 ? 3.45 : 0 : -2.69,
                He = H.reflections && (rt || S.setFromProjectionMatrix(L.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse)).intersectsBox(r8));
            if (He && i.position.y > Ve + .06 && Go(f, ht, Ve, 1, ce) && (z.deckImage.value = ht.texture, z.floorLive.value = !0), He && (De || !r && H.quality !== "low" && (D || C.y > 3.45)) && Yo(I[1], !rt, De), Ke(i, !0), !D) {
                a.autoClear = !0, a.setRenderTarget(Y), a.render(o, i);
                return
            }
            d.setSize(Y.width, Y.height);
            const je = C.x < 12.59 && C.y < 3.2 && e1.some(Re => S.intersectsBox(Re));
            je && (c.copy(i, !1), c.position.add(k), c.updateMatrixWorld(), ve(c, d)), a.autoClear = !je, a.setRenderTarget(d), a.render(o, i), a.autoClear = !0, F.render(a, Y), j.draw(a, i, Y, T, H.waterWork ? S : null), A.draw(a, i, Y, ce, Fe, H), U && S.intersectsBox(U.userData.box) && (U.visible = !0, a.autoClear = !1, a.setRenderTarget(Y), a.render(U, i))
        } finally {
            a.autoClear = Te
        }
    }

    function Ho() {
        d.width > 1 && d.setSize(1, 1);
        const {
            back: O
        } = j.warm;
        O.width > 1 && O.setSize(1, 1)
    }

    function ua() {
        Oe.dispose(), de?.dispose(), $2(o, p.scene);
        for (const O of [T, j, A, P, M, p, d, _, E.material, V.material, F.material]) O.dispose()
    }

    function Ko(O, Y, I, H) {
        const ie = O.x - D1,
            ve = O.y + .99,
            Te = O.z - I1;
        if (ie < 12.59 || Te < -8.06 || Te > 1.25 || ve > 3.32) return !1;
        Y.set(0, .01, 0), I.set(0, 0, 0);
        for (let ce = 25; ce < 33; ce++) {
            const [
                [tt, rt, qt, ht],
                [C, D, De, N]
            ] = as[ce], Ve = tt - ie, He = rt - ve, je = qt - Te, Re = Ve * Ve + He * He + je * je + ht * ht, G = Math.max(0, 1 - Re / (N * N)) ** 2 / Re, c0 = G * D / Math.sqrt(Re);
            Y.x += Ve * c0, Y.y += He * c0, Y.z += je * c0, I.x += C * G, I.y += D * G, I.z += De * G
        }
        return Y.normalize(), H.set(.425, .266, .152).addScaledVector(I, .21), !0
    }
    return {
        u: z,
        draw: Na,
        drawMotion: Ge,
        warm: Oe,
        mist: V,
        dispose: ua,
        rest: Ho,
        sun: ji,
        key: p,
        cabinLight: Ko
    }
}

function q8(e) {
    const {
        x: t,
        y: n,
        z: s
    } = e.position;
    if (y4(t, s)) return 2;
    const a = s > -54.5 && s < -52.1 && t < 40.24 && n < 2.67;
    return t > 32.97 && s > -83.1 && s < -51.8 && (a || t < 36.53 && n < .41) ? 1 : 0
}

function ju(e) {
    const t = e.geometry;
    !e.actor && e.pass !== "glass" && (e.drawParts = g2(t, 0, t.index.count))
}

function Ru(e, t, n) {
    if (e.actor) return;
    const s = [];
    let a = 0;
    for (const o of t) {
        const i = g2(e.geometry, o.start, o.end);
        if (i) {
            if (!n) {
                o.parts = i;
                continue
            }
            s.push(i), a += i.length, o.offset = a
        }
    }
    if (!a) return;
    e.drawParts = new Float32Array(a);
    let r = 0;
    for (const o of s) e.drawParts.set(o, r), r += o.length
}

function wf(e, t) {
    const n = new Float32Array(t.length),
        {
            x: s,
            y: a,
            z: r
        } = e.position;
    for (let o = 0; o < t.length; o += 6) n[o] = s - t[o + 5], n[o + 3] = s - t[o + 2], n[o + 1] = a + t[o + 1], n[o + 4] = a + t[o + 4], n[o + 2] = r + t[o], n[o + 5] = r + t[o + 3];
    return n
}

function M8(e, t) {
    t && (y2(e, t.length / 6, !0), e.userData.cells = wf(e, t), e.userData.bytes = e.geometry.index.array.BYTES_PER_ELEMENT)
}

function L8(e, t) {
    let n = 0;
    const s = t.map(({
        start: a,
        end: r,
        box: o,
        parts: i
    }) => (n += i ? i.length / 6 : 1, {
        start: a,
        end: r,
        box: o.clone().applyMatrix4(e.matrixWorld),
        parts: i && wf(e, i)
    }));
    y2(e, n, !0), e.userData.cells = {
        batched: !0,
        spans: s,
        bytes: e.geometry.index.array.BYTES_PER_ELEMENT
    }
}

function T8(e, {
    spans: t,
    bytes: n
}, s, a) {
    const {
        planes: r
    } = s;
    let o = 0,
        i = -1,
        c = 5 * xa;
    for (const {
            start: l,
            end: f,
            box: h,
            parts: d
        }
        of t) {
        if (h.max.y < a - .006 || !s.intersectsBox(h)) {
            c = 192, i >= 0 && (f - i > c || !Sf(r, h)) && (i = -1);
            continue
        }
        const m = d && w2(r, h);
        if (!d || !m && h.min.y >= a) {
            o = is(e, o, n, i >= 0 && l - i <= c ? i : l, f), i = f, c = 5 * xa;
            continue
        }
        for (let p = 0, u = l; p < d.length; p += 6, u += xa) {
            if (d[p + 4] < a - .01 || z2(r, m, d, p)) continue;
            const v = p + 6 === d.length ? f : u + xa;
            o = is(e, o, n, i >= 0 && u - i <= c ? i : u, v), i = v, c = 5 * xa
        }
    }
    return e._multiDrawCount = o, o > 0
}

function S8(e, t, n) {
    const {
        cells: s,
        bytes: a,
        bounds: r
    } = e.userData, o = w2(t, r), i = e.geometry.index.count;
    let c = 0;
    if (!o && r.min.y >= n) c = is(e, 0, a, 0, i);
    else
        for (let l = 0, f = 0; l < s.length; l += 6, f += xa) {
            if (s[l + 4] < n - .01 || z2(t, o, s, l)) continue;
            const h = l + 6 === s.length ? i : f + xa;
            c = is(e, c, a, f, h)
        }
    return e._multiDrawCount = Tf(e, c, a, 2048, 3), c > 0
}
const P8 = "" + new URL("vision-XMOGte5r.mp4", import.meta.url).href,
    j8 = typeof document > "u" ? {} : Object.assign({
        "./media/vision.mp4": P8
    }),
    h2 = j8["./media/vision.mp4"];

function R8(e, t) {
    const n = e.channel.value;
    let s = null,
        a = null,
        r = !1,
        o = !1,
        i = 0,
        c = -1,
        l = 0;

    function f() {
        s?.pause(), i = 0
    }

    function h() {
        const v = performance.now() - l;
        v < 600 ? i = setTimeout(h, 630 - v) : f()
    }

    function d() {
        clearTimeout(i), e.channel.value = n, e.recorded.value = !1;
        const v = s;
        s = null, v && (v.onerror = null, v.pause(), v.removeAttribute("src"), v.load()), a?.dispose(), a = null
    }

    function m() {
        r = !0, d()
    }

    function p() {
        const v = document.createElement("video");
        if (!v.canPlayType('video/mp4; codecs="avc1.640028"')) return m();
        v.playsInline = !0, v.muted = !0, v.defaultMuted = !0, v.disableRemotePlayback = !0, v.loop = !0, v.onerror = m, v.src = h2, s = v, a = new t4(s), a.name = "Pavillon • régie"
    }

    function u(v, b, g) {
        if (t || !h2 || r || typeof document > "u") return;
        if (a && (a.userData.holdFrame = !!g), g) {
            s?.pause();
            return
        }
        if (!(v.y < 3.17 ? v.z < 6.42 && v.x < 5.42 : v.z > 3.91 && v.z < 10.3) || document.hidden || (l = performance.now(), i || (i = setTimeout(h, 650)), s || p(), !s)) return;
        const k = b?.seconds ?? -1;
        if (c < 4.94 && k >= 4.94 && s.readyState >= 1 && (s.currentTime = 0), c = k, k >= 0 && k < 4.94) s.paused || s.pause();
        else if (s.paused && !o) {
            o = !0;
            const S = s;
            S.play().catch(L => {
                S === s && L.name !== "AbortError" && m()
            }).finally(() => {
                o = !1
            })
        }
        s.readyState >= 2 && s.videoWidth && s.videoHeight && (a.update(), e.channel.value = a, e.recorded.value = !0)
    }
    return {
        update: u,
        dispose: d
    }
}

function A8() {
    const e = new Z0,
        t = new ae,
        n = new g1,
        s = new Z0,
        a = new g1;
    let r, o, i, c, l, f, h, d;

    function m(u, v, b, g, x, k) {
        r = u, o = u.reflectionVersion, i = g, c = x, l = k, f = b, h = u.width, d = u.height, e.copy(v.vp), t.copy(v.camera.position), n.copy(u.viewport)
    }

    function p(u, v, b, g, x, k, {
        min: S,
        max: L
    }) {
        const z = g - i;
        if (u !== r || !Number.isFinite(o) || o !== u.reflectionVersion || h !== u.width || d !== u.height || f !== b || l !== k || z !== 1 || !(x >= c && x - c <= 1 / 30) || !c4(e, v.vp, v.camera.position, t, z, h, b, d)) return !1;
        s.copy(v.vp).invert().premultiply(e);
        const T = .121;
        for (let P = 0; P < 8; P++) {
            if (a.set(2 * (P & 1 ? L.x : S.x) - 1, 2 * (P & 2 ? L.y : S.y) - 1, P & 4 ? 1 : -1, 1).applyMatrix4(s), !(a.w > 0)) return !1;
            const M = .5 + .5 * a.x / a.w,
                j = .5 + .5 * a.y / a.w;
            if (!(Math.max(0, M - T) * h >= n.x && Math.min(1, M + T) * h <= n.x + n.z && Math.max(0, j - T) * d >= n.y && Math.min(1, j + T) * d <= n.y + n.w)) return !1
        }
        return u.viewport.copy(n), u.scissor.copy(n), v.vp.copy(e), !0
    }
    return {
        save: m,
        reuse: p
    }
}

function $8(e) {
    const t = yc + 4.447,
        n = z1 + Gn + 1.595,
        s = k0 + 1.934,
        a = .594,
        r = .862,
        o = new nn(new ae(t - .01, n - r / 2, s - a / 2), new ae(t + .01, n + r / 2, s + a / 2)),
        i = new ls,
        c = new Z0,
        l = new xc,
        f = new Z0,
        h = new y1;
    i.rotation.set(0, Math.PI / 2, 0);

    function d(m, p, u, v, b, g, x = 0) {
        const k = u.position,
            S = t - k.x;
        if (S < .052 || S > 5.42 || k.y < z1 + Gn || (f.multiplyMatrices(u.projectionMatrix, u.matrixWorldInverse), !h.setFromProjectionMatrix(f).intersectsBox(o))) return !1;
        i.position.set(t + S, k.y, k.z), b.copy(i.position);
        const L = i.near = S + .004,
            z = L / S;
        i.far = 44, i.projectionMatrix.makePerspective((k.z - s - a / 2) * z, (k.z - s + a / 2) * z, (n - k.y + r / 2) * z, (n - k.y - r / 2) * z, L, i.far), i.projectionMatrixInverse.copy(i.projectionMatrix).invert(), i.updateMatrixWorld(), c.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse), Fa(v);
        const T = 1.3 * r * u.projectionMatrix.elements[5] * v.height / S,
            P = Math.min(v.height, e ? 486 : 1152, Math.max(192, Math.ceil(T))),
            M = Math.min(v.width - x, Math.ceil(P * a / r));
        l.set(M / v.width, P / v.height), v.scissor.set(0, 0, M, P), v.viewport.copy(v.scissor), v.scissorTest = !0, m.setRenderTarget(v), g(i);
        try {
            fr(m, p, i)
        } finally {
            Fa(v)
        }
        return !0
    }
    return {
        render: d,
        vp: c,
        region: l
    }
}

function Vr(e, t, n = 0, s = 1, a = null) {
    const r = e.map(({
            x: p,
            z: u,
            y: v,
            nx: b,
            nz: g,
            h: x,
            w: k
        }, S) => {
            const L = new ae(yc - u, z1 + v + x * .5, k0 + p),
                z = new ae(.012 + Math.abs(b) * k * .5, x * .5, .012 + Math.abs(g) * k * .5);
            return {
                centre: L,
                normal: new ae(-g, 0, b),
                w: k,
                h: x,
                share: t[S],
                visible: a?.(e[S]),
                bounds: new nn(L.clone().sub(z), L.clone().add(z)),
                uv: new Z0().makeScale(0, 0, 0),
                last: -1,
                eye: new ae,
                stride: 0,
                rows: 0
            }
        }),
        o = new Z0,
        i = new y1,
        c = new ls,
        l = new ae,
        f = new ae,
        h = new ae;

    function d() {
        for (const p of r) p.last = -1
    }

    function m(p, u, v, b, g, x, k, S, L, z) {
        o.multiplyMatrices(v.projectionMatrix, v.matrixWorldInverse), i.setFromProjectionMatrix(o);
        const T = Math.floor(n * b.height),
            P = n && !a ? .0013 : 32e-6;
        let M = !1,
            j = 0;
        for (const A of r) {
            const {
                h: F,
                w: V
            } = A, _ = Math.min(Math.floor(b.width * A.share), Math.ceil(820 * V / F), 1328), E = Math.min(Math.floor(_ * F / V), Math.floor(s * b.height), 820);
            j += _, f.subVectors(v.position, A.centre);
            const ee = f.dot(A.normal),
                U = Math.abs(ee);
            if (_ < 16 || E < 16 || U < .025 || !i.intersectsBox(A.bounds) || A.visible && !A.visible(z)) {
                A.uv.elements.fill(0), A.last = -1;
                continue
            }
            M = !0;
            const ge = A.eye.distanceToSquared(v.position);
            if (A.last >= 0 && !S && !L && k >= A.last && k - A.last < .083 && A.stride === b.width && A.rows === b.height && ge < P * (1 + U * U)) continue;
            A.stride = b.width, A.rows = b.height, A.eye.copy(v.position), A.last = k, l.copy(A.normal).multiplyScalar(Math.sign(ee)), h.crossVectors(l, c.up);
            const Je = b.width - j,
                de = -f.dot(h),
                et = -f.y;
            c.position.copy(v.position).addScaledVector(l, -2 * U), c.lookAt(c.position.x + l.x, c.position.y, c.position.z + l.z);
            const ut = c.near = U + .002,
                Ge = ut / U;
            c.far = 65, c.projectionMatrix.makePerspective((de - V * .5) * Ge, (de + V * .5) * Ge, (et + F * .5) * Ge, (et - F * .5) * Ge, ut, c.far), c.projectionMatrixInverse.copy(c.projectionMatrix).invert(), c.updateMatrixWorld(), A.uv.set((_ - 2) * .5 / b.width, 0, 0, (Je + _ * .5) / b.width, 0, (E - 2) * .5 / b.height, 0, (T + E * .5) / b.height, 0, 0, 1, 0, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse), g.copy(c.position), b.scissor.set(Je, T, _, E), b.viewport.copy(b.scissor), b.scissorTest = !0, p.setRenderTarget(b), x(c);
            try {
                fr(p, u, c)
            } finally {
                Fa(b)
            }
        }
        return M ? j : 0
    }
    return {
        left: r[0].uv,
        right: r[1].uv,
        leaf: r[2]?.uv,
        render: m,
        invalidate: d
    }
}
const Br = `precision highp float;
precision highp int;
invariant gl_Position;
in vec3 position;
in vec4 normal;
out float openness;
in vec2 uv;
in vec4 dye,finish;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;
uniform float time,wind,reel,hatch,serviceSwing,maintenance,levels;
uniform int motion;
#ifdef ACTOR_MOTION
uniform float prior_time,prior_wind,prior_reel,prior_hatch,prior_serviceSwing,prior_maintenance,prior_levels;
out vec3 displacement;
#endif
out vec3 world,N,house;
out vec2 st;
out vec4 tint;
flat out vec4 mat;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// The colour, depth and motion draws all use exactly the same deformation.
vec3 pose(float time,float wind,float reel,float hatch,float serviceSwing,float maintenance,float levels,inout vec3 n){
  vec3 q=position;
  if(motion==1&&mat.w==44.){
    // The child's pennants and swim ribbons are sewn along their top edges.
    float phase=wind*2.71+q.x*4.2-q.z*2.1-dye.a*1.51;
    vec2 crease=vec2(.008*sin(phase+.78),.014*cos(phase)+.0035*sin(phase*2.15));
    q.xz+=dye.a*crease;
    n.y-=dot(n.xz,crease)*4.81;
  }else if(motion==2&&mat.w==45.){
    // Cloth drop measured from each pair of pegs. Approximate the rise
    // of the hem during a gust and carry the normal with the deformation.
    float h=dye.a;
    float a=wind*1.55+1.72*q.x-2.15*h;
    float b=wind*3.92+6.6*q.x-4.9*h;
    float c=wind*1.23+.72*q.x-1.6*h;
    vec2 d=h*vec2(.093*h*sin(c),.13+.14*sin(a)+.045*h*sin(b));
    q.xz+=d;
    q.y+=.34*dot(d,d)/max(.04,1.5*h);
    n.x-=h*(.067*h*cos(c)*n.x+(.241*cos(a)+.297*h*cos(b))*n.z);
    n.y+=(.093*h*(2.*sin(c)-1.6*h*cos(c))*n.x+
      (.13+.14*sin(a)-.301*h*cos(a)+.045*h*(2.*sin(b)-4.9*h*cos(b)))*n.z)/1.50;
  }else if(motion==1||motion==2){
    float t=wind;
    bool side=motion==1&&(mat.w==41.||mat.w==42.);
    vec2 cut=mat.w==41.?(q.y>3.24?vec2(5.820,1.568):vec2(2.562,1.596)):
             mat.w==42.?vec2(2.515,1.32):mat.w==43.?vec2(5.926,1.83):vec2(2.68,2.652);
    float hem=motion==1?clamp((cut.x-q.y)/cut.y,0.,1.):clamp((2.25-q.y)*.74,0.,1.);
    float x=side?q.z+.28*q.x:q.x+.31*q.z;
    float swell=.44+.28*sin(1.12*t+2.6*x)+.13*sin(t*2.47+5.1*x-hem*4.);
    float a=motion==1?.19:.39;
    float bow=a*hem*(swell+.16*sin(t*4.1+hem*6.43+x*9.));
    float sway=.37*a*hem*hem*sin(t*2.15+hem*4.1);
    if(side){q.xz+=vec2(bow,sway);n.z-=.37*a*hem*cos(1.12*t+2.6*x)*n.x;}
    else{q.xz+=vec2(sway,bow);n.x-=.37*a*hem*cos(1.12*t+2.6*x)*n.z;}
  }else if(motion==3){
    q.xz+=smoothstep(.1,1.55,q.y)*vec2(.028,.036)*sin(wind*2.83+dot(q.xz,vec2(1.4,1.1))+q.y*2.41);
  }else if(motion==4){
    mat2 rot=turn(wind*3.7-.94*cos(2.14*wind));
    q.yz=vec2(.448,4.776)+rot*(q.yz-vec2(.448,4.776));
    n.yz=rot*n.yz;
  }else if(motion==5){
    q.z+=hatch*1.51;
  }else if(motion==6||motion==7){
    vec2 hub=vec2(12.78+(motion==6?.168:-.168),4.674);
    mat2 rot=turn(reel*(motion==6?1.:1.187));
    q.xy=hub+rot*(q.xy-hub);n.xy=rot*n.xy;
  }else if(motion==8||motion==9){
    vec2 pivot=vec2(12.78+(motion==8?.086:-.086),4.393);
    q.xy=pivot+turn(mix(-.579,.27*sin(time*16.+float(motion))+.24*sin(time*3.33),levels))*(q.xy-pivot);
  }else if(motion==10){
    float side=sign(q.x);
    vec2 pin=vec2(side*.748,15.82);
    mat2 swing=turn(side*1.497*serviceSwing);
    q.xz=pin+swing*(q.xz-pin);
    n.xz=swing*n.xz;
  }else if(motion==11){
    vec2 hinge=vec2(3.829,5.7565);
    mat2 move=turn(1.395*(1.-maintenance));
    q.xz=hinge+move*(q.xz-hinge);
    n.xz=move*n.xz;
  }
  return q;
}
void main(){
  // Recover the four exact byte codes from a packed unorm8x4 stream.
  mat=round(finish*255.);
  vec3 n=normal.xyz;
  vec3 q=pose(time,wind,reel,hatch,serviceSwing,maintenance,levels,n);
#ifdef ACTOR_MOTION
  vec3 unusedNormal=normal.xyz;
  vec3 old=pose(prior_time,prior_wind,prior_reel,prior_hatch,prior_serviceSwing,prior_maintenance,prior_levels,unusedNormal);
  // Batch transforms are fixed. Subtract in local space to preserve
  // millimetre-scale motion at the far end of the street.
  displacement=mat3(modelMatrix)*(old-q);
#endif
  openness=normal.w;
  world=(modelMatrix*vec4(q,1.)).xyz;
  house=vec3(world.z+84.12,world.y+2.69,48.45-world.x);
  N=mat3(modelMatrix)*n;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,
    Hc = `in vec3 world,N,house;
in vec2 st;
in vec4 tint;
flat in vec4 mat;
uniform sampler2D fabrics,relief,labels;
// The two sills cut the continuous tiled return, its skirting and the
// pipe runs. Keep the surveyed vertices intact for the contact bake.
bool orbitOpening(vec3 h){
  return h.z>13.97&&h.z<14.55&&h.y>.0004&&h.y<2.23&&
    min(abs(h.x-28.5),abs(h.x-7.))<.66;
}
vec2 atlas(int layer,vec2 p){
  if(layer>=47){
    int n=layer-47;
    vec2 tile=vec2(float(n%3),float(1-n/3));
    return (tile+.03125+.9375*fract(p))/vec2(3.,2.);
  }
  vec2 a=vec2(float(layer%5),float(4-layer/5));
  return (a+.03125+.9375*fract(p))*.2;
}
vec3 fabricSample(sampler2D map,int layer,vec2 p){
  vec2 scale=layer>=47?vec2(.3125,.46875):vec2(.1875);
  // Preserve the cut faces and the outline of the smaller leaves where
  // the relief atlas is minified on a steeply oblique view of the hedge.
  if(layer==52)scale*=.699;
  return textureGrad(map,atlas(layer,p),scale*dFdx(p),scale*dFdy(p)).rgb;
}
vec3 cloth(int layer,vec2 p){return fabricSample(fabrics,layer,p);}
// Integrate a periodic strip over the projected pixel. This remains
// continuous when a single pixel spans several bars at the far end.
vec2 stripIntegral(vec2 p,vec2 width){
  vec2 u=p+width*.5;
  return floor(u)*width+min(fract(u),width);
}
float ironwork(vec2 p,vec2 width,vec2 size){
  vec2 a=stripIntegral(p+size*.5,width)-stripIntegral(p-size*.5,width);
  vec2 v=clamp(a/size,0.,1.);
  return v.x+v.y-v.x*v.y;
}
float cutCoverage(int id,vec2 uv){
  if(id==5)return smoothstep(.125,.66,cloth(5,uv).r);
  if(id==12)return smoothstep(.084,.209,cloth(12,uv).g);
  if(id==49||id==50)return fabricSample(relief,id,uv).b;
  if(id==52&&mat.w==91.){
    float tip=cloth(52,uv).g-(1.-tint.a)*.508;
    return smoothstep(-.04,.08,tip);
  }
  if(id==25){
    vec2 u=uv*vec2(4.,1.);
    return ironwork(u,vec2(.138,.038),max(fwidth(u),vec2(.002)));
  }
  return 1.;
}
`,
    C8 = `out vec4 result;
void main(){
  if(orbitOpening(house))discard;
  int k=int(mat.x);
  if(cutCoverage(k,st)<.33)discard;
  result=vec4(tint.rgb*.68*(1.-.0026*mat.z),1./gl_FragCoord.w);
}
`,
    F8 = `// An air bubble is fused between two pressed half-blocks. The broad
// flutes seen through the front face are shifted by refraction through
// the glass and again by the gap, especially for grazing views.
vec3 pressedGlass(vec3 h,vec3 n,vec3 eyeRay,vec2 uv,float mark){
  vec2 p=uv-.5;
  vec2 cell=h.zy-vec2(-3.278,4.70);
  vec2 q=cell*.207+mark;
  vec3 grit=texture(noiseMap,q+.196*uv).rgb-.5;
  float d=.5-max(abs(p.x),abs(p.y));
  float weld=smoothstep(.012,.075,d);
  float core=smoothstep(.061,.17,d);
  float fold=sin(p.x*13.118+p.y*7.48+mark*5.2)*.052+cos(p.y*18.3-mark)*.012;
  vec2 ribs=p+vec2(fold,.023*sin(17.5*p.x+mark*3.56))+.014*grit.rg;
  vec2 normalWave=vec2(cos(39.81*ribs.x),sin(28.4*ribs.y+3.98*ribs.x));
  vec2 wave=core*(normalWave*vec2(.214,.106)+.071*grit.gb);
  wave+=.18*sin(ribs*11.+ribs.yx*3.56)+(.36-.36*core)*p*1.72;
  vec3 outer=normalize(n+vec3(0.,wave.y,wave.x));
  vec3 through=refract(-eyeRay,outer,.662);
  vec2 second=p+.263*through.zy/max(.29,abs(through.x));
  vec2 rear=sin(31.12*(second.yx+vec2(.063,.032)*sin(second*13.+mark)));
  vec2 apparent=through.zy-.176*rear+.082*normalWave;
  // A deliberately diffuse view through the ridged glass, against a
  // hedge and a cool-white scrim. The lower blocks catch the garden.
  float v=cell.y*.44+apparent.y*2.84+grit.g*.13;
  float outdoors=smoothstep(-.738,.27,v);
  vec3 garden=mix(vec3(.086,.161,.057),vec3(.402,.49,.211),sat(grit.b+mark*.2+.44));
  vec3 sky=mix(vec3(1.84,2.07,1.91),vec3(.744,1.22,1.63),smoothstep(.11,1.25,v));
  vec3 trans=mix(garden,sky,outdoors);
  float sunDistance=dot(apparent-vec2(-.199,.37),apparent-vec2(-.199,.37));
  trans+=vec3(3.61,2.746,1.627)*exp(-sunDistance*14.);
  float l=dot(outer,eyeRay);
  float f=.043+.957*pow(1.-sat(l),5.);
  float wall=smoothstep(.044,.061,d)-smoothstep(.065,.113,d);
  vec3 edge=mix(vec3(.066,.104,.082),vec3(.568,.859,.736),weld);
  float glare=pow(sat(dot(reflect(-eyeRay,outer),normalize(vec3(-1.,.28,-.313)))),124.);
  float trough=dot(rear,normalWave)*.151;
  vec3 ray=trans*mix(edge,vec3(.932,1.,.962),core)*(.913+trough+.058*mark);
  ray*=1.-.673*wall;
  ray+=vec3(.24,.297,.24)*wall*(1.+rear.x);
  return mix(ray,vec3(.203,.155,.111),.84*f)+vec3(1.042,.936,.802)*glare+vec3(.34)*f;
}

// Spread over a few degrees by the paired ribs. The projected joints
// soften as the receiving surface moves away from the glass.
vec3 blockLight(vec3 h){
  float dist=max(0.,6.31-h.x);
  vec2 pos=h.zy-vec2(-3.278,4.7)+vec2(-.34,.746)*dist;
  float w=.015+dist*.093;
  vec2 edge=1.-smoothstep(vec2(1.-w),vec2(1.+w),abs(pos));
  vec2 cells=fract(pos*5.);
  vec2 groove=min(cells,1.-cells);
  float near=1.-smoothstep(.26,2.041,dist);
  float bar=1.-smoothstep(.019,.047+.109*dist,min(groove.x,groove.y));
  float fringe=near*pow(abs(sin(6.2831853*(cells.x+sin(24.11*pos.y)*.026))),8.);
  float extent=edge.x*edge.y*(1.-smoothstep(2.84,3.72,dist));
  return vec3(1.68,1.53,1.207)*extent*((1.-.742*near*bar)+.54*fringe);
}
`,
    D8 = `uniform vec3 eyePoint,courtyard;
uniform mat4 streetVP;
uniform sampler2DShadow streetLight;
uniform bool mirrored,hasMirror;
uniform float planeY,bounce;
uniform mat4 reflectVP;
uniform sampler2D floorReflection,vanity;
uniform vec2 vanitySize;
uniform mat4 vanityVP;
uniform bool silvered;
uniform int sashSet;
uniform mat4 sashLeft,sashRight,sashLeaf,sinkLeft,sinkRight,westTiles,eastTiles;
uniform bool tileReflection;
uniform bool fromOrbit;
in float openness;
out vec4 result;

vec3 norm,V,spec,albedo,acrossGrain;
bool spun,waxed;
float nv,rough,a2,fibre,metal;
vec3 lampBRDF(vec3 L,vec3 power,float w){
  float nl=dot(norm,L);
  vec3 ht=normalize(V+L);
  float nh=sat(dot(norm,ht)),vh=sat(dot(V,ht)),cl=sat(nl);
  float g=min(1.,a2+w);
  float denom=1.+nh*nh*(g-1.);
  // A lathe-cut flange spreads the lamp across the tool marks. As the
  // viewer passes the spools the two lobes rotate around the fixed arbor.
  if(spun||waxed){
    float t=dot(ht,acrossGrain);
    float b=dot(ht,cross(norm,acrossGrain));
    float broad=(waxed?1.83*a2:.084)+w,narrow=(waxed?.711*a2:.0027)+w;
    g=sqrt(broad*narrow);
    denom=g*(nh*nh+t*t/broad+b*b/narrow);
  }
  float vis=cl*sqrt(nv*nv*(1.-g)+g)+nv*sqrt(cl*cl*(1.-g)+g);
  vec3 f=mix(spec,vec3(.97),pow(sat(1.-vh),5.));
  vec3 sheen=fibre*sqrt(albedo)*cl*pileHighlight(nh,nv,cl);
  return power*(albedo*cl+sheen+min(vec3(15.),f*(.5*cl*g/max(.0000001,denom*denom*vis))));
}
vec3 pointSource(vec3 delta,vec3 flux,float r){
  float rr=r*r;
  float l=max(.00001,dot(delta,delta));
  return lampBRDF(dir(delta*inversesqrt(l)),flux/(l+rr),rr/l);
}
// The pressure run has staggered lamps and the tee shares both circuits.
// Fade each emitter at its own throw. Choosing one lamp per fragment left
// hard transverse seams in the floor, especially in the specular lobe.
vec3 bankLight(int index,vec3 p,vec3 refl){
  vec3 total=vec3(0.);
  ivec2 span=wiring[index];
  for(int i=span.x;i<span.y;i++){
    vec4 lamp=diffuser[i],power=fixturePower[i];
    vec3 d=lamp.xyz-p;
    float d2=dot(d,d),reach=power.w,limit=reach*reach;
    if(d2>=limit)continue;
    float mask=1.-smoothstep((index<2?.253:.39)*limit,limit,d2);
    vec3 axis=d*inversesqrt(max(.00001,d2));
    if(index==2&&i==span.x)mask*=smoothstep(.51,.917,dot(-axis,vec3(-.186,-.91,.36)));
    else if(index>=2)mask*=smoothstep(-.01,.54,-d.z*sign(reach))
      *(.94+.043*sin(7.2*sequenceTime+float(i))-.54*tracking);
    vec3 flux=power.rgb*mask;
    bool strip=(index==0&&i-span.x>=7)||(index==1&&i-span.x>=9);
    if(strip){
      vec3 line=index==0?vec3(1.,0.,0.):vec3(0.,0.,1.);
      vec3 halfBar=line*(index==0?.335:.353);
      flux*=smoothstep(-.043,.21,d.y);
      if(index==0&&i-span.x==10)flux*=ballast(time+2.37);
      // Split the diffuse integral, and use the nearest point of the
      // fluorescent line for the glancing highlight on a cylinder.
      vec3 a=d-halfBar,b=d+halfBar;
      float ax=max(.015,dot(a,a)),bx=max(.015,dot(b,b));
      vec3 local=basis(norm);
      float matte=sat(dot(local,a)*inversesqrt(ax))/(ax+.016)
        +sat(dot(local,b)*inversesqrt(bx))/(bx+.016);
      // Recessed strips: a tight downlight pool and a longer wet
      // reflection. Keep the strong grazing lobe on the pipework.
      float louvre=smoothstep(.02,.389,d.y*d.y/max(.007,d2));
      total+=flux*albedo*(.197+.198*louvre)*matte;
      vec3 pick=tubeRay(d,refl,line,index==0?.584:.612);
      float dist=max(.015,dot(pick,pick));
      vec3 L=dir(pick*inversesqrt(dist));
      vec3 gleam=lampBRDF(L,vec3(1.),.0043/dist)-albedo*sat(dot(norm,L));
      float weight=hasMirror&&local.y>.97&&p.y<.027?.085:.63;
      total+=flux*(weight/(dist+.076))*max(vec3(0.),gleam);
    }else{
      if(index==1||index==0&&i>=span.x+3)flux*=.763;
      total+=pointSource(d,flux,lamp.w);
    }
    if(index<2&&!strip){
      total+=albedo*flux*.067*glowFalloff(d,.47)*bounce;
      total+=spec*flux*pow(sat(dot(refl,axis)),max(2.,1.6/(rough*rough)))*.89;
    }
  }
  return total;
}
vec3 surfaceNormal(vec3 n,vec2 d){
  vec3 x=dFdx(world),y=dFdy(world);
  vec2 a=dFdx(st),b=dFdy(st);
  vec3 i=cross(y,n),j=cross(n,x);
  vec3 tangent=i*a.x+j*b.x,bitangent=i*a.y+j*b.y;
  float scale=inversesqrt(max(1e-18,max(dot(tangent,tangent),dot(bitangent,bitangent))));
  return normalize(n+sign(dot(n,cross(x,y)))*scale*(d.x*tangent+d.y*bitangent));
}
float upperRoom(vec3 h){
  float opening=smoothstep(4.74,4.90,h.x)*(1.-smoothstep(.92,1.3,h.z));
  return mix(smoothstep(3.12,3.24,h.y),smoothstep(1.99,3.67,h.y),opening);
}
vec3 roomAmbient(vec3 pos,vec3 n){
  if(pos.z< -4.61||pos.x< -3.59&&pos.z<5.45)return vec3(.381,.419,.511)*(.78+.36*n.y);
  vec3 key=vec3(-.81,1.53,-4.606);
  bool laundry=pos.z>1.98;
  if(laundry)key=vec3(-1.71,1.715,3.66);
  key+=upperRoom(pos)*vec3(.56,3.42,0.);
  vec3 light=key-pos;
  float solid=1./(1.+dot(light,light)*(laundry?.322:.142));
  float sky=.1+.9*sat(dot(n,normalize(light))+.09);
  vec3 energy=vec3(.031,.016,.011)+solid*vec3(.059,.039,.022);
  energy+=solid*sky*vec3(.263,.261,.243);
  return energy;
}
// Project the red liquid and the clear upper wall along each window key.
// A pressed glass has several narrow folds in its solar image. The red
// footprint ends at the meniscus, but the white rim casts farther.
vec3 glassFocus(vec3 total,vec2 delta,vec3 source,float lit){
  vec2 axis=-normalize(source.xz);
  float along=dot(delta,axis),across=dot(delta,vec2(-axis.y,axis.x));
  float rise=along*source.y/length(source.xz);
  float aa=min(.006,.56*fwidth(across));
  float border=abs(across);
  float width=.032+rise*.092;
  float wall=smoothstep(-.012,.007,rise)*(1.-smoothstep(.11,.126,rise));
  float wet=smoothstep(-.004,.018,rise)*(1.-smoothstep(.056,.078,rise));
  float shadow=wall*lit*(1.-smoothstep(width-aa,width+.002+aa,border));
  float taper=border/max(width,.025);
  float angle=across*(216.+622.*rise)+sin(127.*rise+across*77.)*.462+rise*12.;
  float rib=pow(abs(cos(angle)),8.)*(1.-smoothstep(.0018,.006,aa));
  float focus=border-.016*sin(46.*rise)-.003*sin(angle*.573);
  float seam=1.-smoothstep(.0008,.0041+aa,abs(focus));
  float glint=1.-smoothstep(.0015,.0032+aa,abs(border-width+.002));
  float lip=.115-.011*taper*taper-.002*sin(angle);
  float rim=1.-smoothstep(.0002,.0029+aa,abs(rise-lip));
  float gather=.52+.57*pow(abs(cos(angle*1.24)),2.);
  vec3 flash=vec3(1.564,1.181,.672)*(.46*glint+.63*rim+.36*seam)*gather;
  vec3 ruby=vec3(2.039,.022,.008)*(.136+.73*rib+.64*seam+.172*glint)*(1.17-.53*taper);
  return mix(total,total*mix(vec3(.78),vec3(.396,.082,.084),wet)+mix(flash,ruby,wet),shadow);
}
vec3 windowReturn(vec3 c,vec3 ray){
  bool laundry=c.z>1.928;
  vec3 d=laundry?ray.zyx:ray;
  vec3 p=laundry?c.zyx:c;
  float t=((laundry?-1.69:-4.59)-p.z)/min(d.z,-1e-5);
  vec2 hit=p.xy+t*d.xy;
  float top=upperRoom(c)*3.24;
  vec2 v=hit-vec2(laundry?3.65:top>0.?-.23:-.812,top+(laundry?1.707:top>0.?1.669:1.2));
  vec2 ed=(laundry?vec2(1.21,.697):top>0.?vec2(1.284,.86):vec2(2.18,1.211))-abs(v);
  float w=.016+rough*rough*abs(t);
  float panel=smoothstep(-w,w,min(ed.x,ed.y))*(1.-smoothstep(-.075,.016,d.z));
  float bars=smoothstep(.012,.048+w,abs(fract(v.x*.948)-.5));
  vec3 color=mix(vec3(.36,.44,.213),vec3(2.42,2.11,1.67),smoothstep(-.29,.39,ray.y));
  return panel*color*mix(.7,1.,bars)+vec3(.116,.078,.054)*(.85+.49*ray.y);
}
// The chrome tap and shower head see the sun on the opposite tiles,
// even when that wall is behind the camera. Intersect the reflected
// ray with the bathroom shell, then use the real shadow maps at that
// receiver. The estimate only covers the housing of the room.
vec3 tapReflection(vec3 h,vec3 ray,vec3 sky){
  vec3 face=mix(vec3(-2.261,3.245,-4.534),vec3(2.342,6.28,-.826),step(vec3(0.),ray));
  vec3 t=abs(face-h)/max(abs(ray),vec3(.00001));
  float reach=min(t.x,min(t.y,t.z));
  vec3 hit=h+reach*ray;
  bool horizontal=t.y==reach;
  vec3 axis=horizontal?vec3(0.,1.,0.):t.x==reach?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 inside=-sign(ray)*axis;
  vec3 receiver=world+dir(hit-h+.014*inside);
  float a=noon(receiver,hit,false)*sat(dot(dir(inside),afternoon));
  float b=laundryLight(receiver,hit,false)*sat(dot(dir(inside),sideKey));
  float spread=.024+reach*rough*rough;
  float band=1.-smoothstep(.059,.07+spread,abs(hit.y-4.86));
  vec3 wall=mix(vec3(.196,.087,.048),vec3(.336,.241,.148),band);
  if(horizontal)wall=ray.y>0.?vec3(.288,.219,.156):vec3(.247,.195,.147);
  if(t.z==reach&&ray.z>0.){
    vec2 door=vec2(.54,1.09)-abs(hit.xy-vec2(.275,4.33));
    wall=mix(wall,vec3(.03,.02,.015),smoothstep(-spread,spread,min(door.x,door.y)));
  }
  vec3 room=wall*(vec3(.58,.55,.529)+vec3(6.52,5.66,4.2)*a+vec3(3.91,2.85,1.96)*b);
  if(t.z==reach&&ray.z<0.){
    vec2 e=vec2(1.284,.854)-abs(hit.xy-vec2(-.235,4.909));
    float open=smoothstep(-spread,spread,min(e.x,e.y));
    room=mix(room,sky*vec3(1.187,1.32,1.468),open);
  }
  // At the basin the white tap deck fills the lower hemisphere.
  if(h.x>1.56&&h.z< -3.87&&h.y<4.32){
    vec2 china=h.xz+ray.xz*(4.105-h.y)/min(-.001,ray.y);
    float bowl=1.-smoothstep(.83,1.06,length((china-vec2(1.934,-4.247))/vec2(.35,.28)));
    room=mix(room,vec3(.531,.424,.329),bowl*step(ray.y,-.019)*step(4.105,h.y));
  }
  return room;
}
// Fine drag marks follow the back feet of a chair when it is pulled
// out. Filter the scratches at distance so they cannot turn into sparks.
float chairWear(vec2 p,vec2 back,float chatter,float footprint){
  vec2 q=vec2(dot(p,vec2(back.y,-back.x)),dot(p,back));
  float run=smoothstep(-.35,-.04,q.y)*(1.-smoothstep(.25,.51,q.y));
  float track=abs(abs(q.x+q.y*(.037*q.y-.046))-.185);
  float heel=exp(-132.*track*track);
  float score=1.-smoothstep(.0006,.0036+footprint,abs(track-.018*(.4+chatter)));
  return run*(.52*heel+score*(.0034/(.0034+footprint)));
}
void main(){
  if(orbitOpening(house))discard;
  if(fromOrbit){
    // The backstage passage and the side rooms share a projection, but
    // only the two service openings connect them. A wide view can see a
    // green jamb and the private changing suite at the same time.
    float t=clamp((34.09-eyePoint.x)/max(.0001,world.x-eyePoint.x),0.,1.);
    vec2 jamb=mix(eyePoint.yz,world.yz,t);
    if(jamb.x>-.36||min(abs(jamb.y+55.62),abs(jamb.y+77.12))>.74)discard;
  }
  int k=int(mat.x);
  waxed=k==44&&mat.y<76.;
  bool voile=k==5&&mat.w>=40.&&mat.w<=43.;
  bool blade=k==49||k==50;
  bool washing=k==6&&mat.w==45.;
#ifdef OPAQUE_LENS
  float mask=1.;
#else
  if(mirrored&&world.y<planeY+.009)discard;
  float mask=cutCoverage(k,st);
  if(!voile&&k!=25&&mask<.36)discard;
#endif
  vec3 original=normalize(N);
  vec3 h=house,c=roomCoordinates(h);
  V=normalize(eyePoint-world);
  if(dot(original,V)<0.)original=-original;
  vec3 normalLocal=basis(original);
#ifndef PAVILLON_TRANSPARENT
  if(k==39){
    result=vec4(pressedGlass(h,normalLocal,basis(V),st,tint.a),1.);
    return;
  }
#endif
  vec3 pigment=tint.rgb;
  rough=mat.y/255.;metal=mat.z/255.;
  int layer=k>=47?k:k==46?19:k==43||k==44?int(mat.w):k==45?19:k>=40&&k<=42?k-24:k<16?k:k==23?24:k==29?6:k==30||k==35||k==36?11:k==25?8:k==26?0:10;
  vec2 uvBase=k==41&&mat.w==78.?st.yx:st;
  vec3 swatch=cloth(layer,uvBase);
  vec3 reliefTex=fabricSample(relief,layer,uvBase);
  vec2 gradient=2.*reliefTex.rg-1.;
  float grain=signalNoise(floor(st*524.));
  float abrasion=0.;
  if(k==14){
    vec3 sky=pow(swatch,vec3(2.2))*vec3(2.21,2.09,2.19);
    if(mat.w==9.)sky*=mix(.53,1.,smoothstep(.01,.258,tint.a))*(.89+.11*sat(dot(normalLocal,normalize(vec3(-.49,.29,1.)))));
    result=vec4(sky,1.);
    return;
  }
  if(k==18){
    float power=tint.a*40.;
    power*=1.-.56*returnCircuit(h);
    if(abs(h.z-22.53)<.055&&abs(h.y-1.94)<.021&&abs(h.x-.02)<.59)power*=ballast(time+2.37);
    result=vec4(pigment*power,1.);
    return;
  }
  if(k==31){result=vec4(pigment*.012,1.);return;}
  if(k>=47){
    if(blade){
      // Store coverage in the third relief channel and unassociate
      // filtered colour before applying the per-sprig tint.
      swatch=min(vec3(.95),swatch/max(.36,reliefTex.b));
      gradient*=.203;
      reliefTex.b=.5;
      // The curved wax layer reflects the sky more strongly on the
      // leaves at the tips. Inner leaves lose the sky between branches.
      rough+=.096*(.42-swatch.g)-.131*sat(openness*tint.r);
      pigment*=vec3(.94,.886,.975);
    }else if(k==51){
      pigment*=.52+.48*tint.a;
      vec3 verge=texture(noiseMap,h.xz*vec2(.142,.22)+.31).rgb;
      swatch*=mix(vec3(.756,.823,.831),vec3(1.168,1.105,1.046),smoothstep(.217,.768,verge.g));
      swatch=mix(swatch,vec3(.358,.424,.236),.157);
      gradient*=.326;
    }else if(k==52){
      // Recess the backing below the outer sprays of privet. Preserve
      // pockets of dark stems within the soft, filtered foliage texture.
      float canopy=texture(noiseMap,(h.xy+h.zy*vec2(.827,.376))*.535).g;
      float pocket=smoothstep(.26,.566,swatch.g+.257*(canopy-.5));
      pigment*=mix(vec3(.357,.491,.439),vec3(.85,.826,.912),smoothstep(.0,1.56,st.y));
      pigment*=mix(.484,1.16,pocket);
      gradient*=.513;
      rough+=.074*(1.-pocket);
    }else if(k==47){
      // Damp clay between courses and pale mineral dust on the convex
      // tiles. Layer broad discolouration over the small firing defects.
      vec3 chalk=texture(noiseMap,h.xz*vec2(.397,.591)+.35*h.y).rgb;
      float dust=smoothstep(.53,.81,.62*chalk.g+.39*swatch.r);
      swatch=mix(swatch*vec3(.942,.918,.952),vec3(.773,.557,.411),.224*dust);
      swatch*=.805+.287*chalk.r;
      swatch*=vec3(1.029,.936,.913);
      gradient*=.332;
      rough+=.11*dust;
    }else{
      float worn=texture(noiseMap,vec2(h.x+h.z,h.y)*vec2(.742,.117)).g;
      pigment*=.934+.114*worn;
      gradient*=.483;
    }
    pigment*=pow(swatch,vec3(2.2));
  }else if(k==16){
    vec3 ink=texture(labels,st).rgb;
    // Keep blue pen strokes legible in the shutter stripes. Their
    // coverage is mixed with the paper in the filtered label atlas.
    if(st.x<.586&&st.y>.617){
      vec3 sheet=vec3(.959,.918,.835);
      vec3 dye=max(vec3(0.),sheet-ink);
      ink=max(vec3(.024,.062,.121),sheet-1.91*dye);
      pigment*=vec3(.812,.902,1.02);
    }
    pigment*=pow(ink,vec3(2.2));
    gradient*=.08;
  }else if(k==5){
    pigment*=mix(.67,1.,swatch.r);
    gradient*=.11;
  }else if(k==43||k==44||k==45){
    // The amber varnish is thinner on the ends of the parquet. A
    // polished lane has developed in the middle of the tiled kitchen.
    pigment*=pow(swatch,vec3(2.2))*(.812+.314*tint.a);
    float polish=exp(-1.47*c.x*c.x)*smoothstep(.58,2.64,c.z);
    if(k==43){
      gradient*=.146;
      rough+=.046*(tint.a-.5)-.047*polish+.062*(.62-swatch.g);
    }else if(k==44){
      if(waxed){
        // A clear layer over the pores. Buffing follows the boards,
        // while wear on the way to the garden crosses block boundaries.
        vec4 polishMark=texture(noiseMap,c.xz*vec2(.549,.762));
        vec4 pores=texture(noiseMap,st*vec2(.93,13.31));
        float trail=c.x+.263*c.z+.64*smoothstep(1.28,4.55,-c.z)-.25+.23*(polishMark.b-.5);
        float usePath=exp(-1.04*trail*trail);
        vec2 table=c.xz+vec2(.763,.347);
        float footprint=min(.036,length(fwidth(c.xz)));
        float wear=chairWear(table+vec2(.625,.754),vec2(-.535,-.845),polishMark.g,footprint)
          +chairWear(table+vec2(.936,-.028),vec2(-.985,-.175),polishMark.g,footprint)
          +chairWear(table+vec2(.478,-.841),vec2(-.664,.748),polishMark.g,footprint);
        abrasion=sat(.12+.24*polishMark.g+.38*usePath+.534*wear+.295*(pores.r-.5));
        gradient*=vec2(.046,.102);
        gradient.y+=.017*(pores.r-.5)+.006*(pores.a-.5);
        rough+=.016+.142*abrasion+.047*(tint.a-.52)+.079*(polishMark.r-.52)
             +.054*(.45-swatch.g)+.03*(pores.b-.52);
        pigment*=vec3(.914,.99,1.068)*(.906+.139*polishMark.r+.074*abrasion);
      }else{
        gradient*=.086;
        rough+=.086*(tint.a-.5)+.082*(.456-swatch.g);
      }
    }else gradient*=.861;
  }else if(k>=40&&k<=42){
    pigment*=pow(swatch,vec3(2.2));
    gradient*=k==41?.129:k==40?.056:.171;
    if(k==41&&mat.w==78.)gradient=gradient.yx;
    if(k==40)rough+=.08*(swatch.r-.79)+.03*(grain-.5);
  }else if(k<16){
    pigment*=pow(swatch,vec3(2.18));
    if(k==1){
      gradient*=mix(.022,.124,smoothstep(.25,.57,rough));
      pigment=mix(pigment,tint.rgb*.614,.128);
      if(mat.w==7.){
        // The oak is warm but its lacquer is clear. Smears at place
        // settings broaden the reflection without blurring the grain.
        float touch=texture(noiseMap,c.xz*vec2(.584,.846)).r;
        pigment*=vec3(.727,.884,.934);
        rough+=.024+.069*(touch-.5);
      }
    }
    if(k==3||k==4)gradient*=.303;
    if(k==0){
      pigment=mix(pigment,tint.rgb,.64);
      gradient*=.34;
    }
    if(washing){
      // Optical brightener in the white linen. In the folds the visible
      // face receives cool fill while the warm lamp shines through it.
      pigment*=vec3(.692,.833,1.099);
      gradient*=.091;
    }
    if(k==7)gradient*=.56;
    if(k==10)gradient*=.163;
    if(k==8){pigment*=1.48;gradient*=.324;}
    if(k==12){
      // A thin waxy leaf takes its shape from the bend, with softer
      // texture relief than masonry. Keep the underside cool in shade.
      gradient*=mat.w==0.?.235:.31;
      pigment*=vec3(1.51,1.59,1.55);
      rough+=.062*(1.-swatch.g);
      if(mat.w==103.)gradient*=.418;
    }
  }else{
    pigment*=mix(vec3(1.),pow(swatch,vec3(2.2)),k==23||k==35||k==36?.82:.159);
    gradient*=k==23?1.53:k==26?.39:k==35?.98:k==25?.45:.092;
  }
  if(k==26&&h.z< -3.22&&h.z> -4.83&&h.y>3.899&&h.y<5.976&&abs(h.x+.235)<1.52){
    // The sill has been wiped along its length. Dirt caught against
    // the putty remains as broken grey streaks on the external face.
    vec2 q=abs(normalLocal.y)>.58?h.xz:h.yx+vec2(.083,.41)*h.z;
    vec3 worn=texture(noiseMap,q*vec2(.782,3.76)).rgb;
    float grit=smoothstep(.59,.883,worn.r*.84+.28*grain);
    float ledge=1.-smoothstep(.007,.084,abs(h.y-4.013));
    float weather=sat(.17+.67*ledge+.29*smoothstep(4.20,4.62,-h.z));
    pigment*=vec3(.916,.861,.791)*mix(vec3(1.),vec3(.444,.314,.224),weather*grit);
    rough+=weather*(.19*grit+.17*(worn.g-.46));
    gradient+=.038*(worn.gb-.5);
  }
  rough=clamp(rough+(reliefTex.b-.51)*.112,.065,.97);
  fibre=k==23?.39:k==4||k==6||k==29?.23:k==22?.33:0.;
#ifndef PAVILLON_TRANSPARENT
  if(k==29){
    vec3 nap=texture(noiseMap,st*vec2(1.45,.823)).rgb;
    gradient+=.046*(nap.gb-.5);
    fibre=.26+.107*nap.r;
    pigment*=vec3(1.03,.936,.896)*(.795+.308*nap.g);
  }
  if(k==2&&mat.w>=3.){
    // Moulded edges and joints are geometry on the octagonal tiles.
    // Glaze pools over the lip and shows an irregular reflected image.
    vec3 wave=texture(noiseMap,st*.819).rgb;
    gradient=.089*gradient+.043*(wave.rg-.5);
    float wear=smoothstep(.42,.81,wave.b);
    rough+=.052*(tint.a-.52)+.056*(wear-.42);
    pigment*=vec3(.956,.995,1.035)*(.923+.15*tint.a+.061*(wave.g-.53));
  }else if(k==2||k==42){
    vec2 grid=st*4.;
    vec2 p=fract(grid);
    vec2 gap=min(p,1.-p);
    float f=min(.04,.43*max(fwidth(grid).x,fwidth(grid).y));
    float seam=min(gap.x,gap.y);
    float edge=k==42?.009:mat.w==1.?.0064:.005;
    float tile=smoothstep(edge-.001-f,edge+.003+f,seam);
    vec2 roll=(1.-smoothstep(vec2(edge),vec2(.026+f),gap))*sign(p-.5);
    float pick=signalNoise(floor(grid));
    gradient=gradient*.164+(roll*.49+.014*(p-.5))*tile;
    pigment*=mix(vec3(.475,.427,.361),vec3(.947+.101*pick),tile);
    rough=mix(.92,rough*(.965+pick*.11),tile);
    if(k==2&&mat.w==1.){
      vec3 crazing=texture(noiseMap,st*1.98).rgb;
      // A slightly convex meniscus softens and bends the window image
      // on each wall tile. Glaze stops at the creamy recessed grout.
      gradient+=tile*(.034*(p-.5)+.024*(crazing.gb-.5));
      pigment=mix(vec3(.387,.316,.252),pigment*(.89+.096*crazing.r),tile);
      rough+=.047*tile*(crazing.b-.58);
    }
  }else if(k==46){
    vec3 crumb=texture(noiseMap,st*vec2(.87,1.12)).rgb;
    float crust=.58*swatch.r+.29*swatch.g+.16*crumb.g;
    if(mat.w==85.){
      float hole=smoothstep(.28,.466,crust-.188*crumb.b);
      pigment=tint.rgb*vec3(.96,.864,.646)*(.43+.57*hole)*(.69+crumb.r*.53);
      gradient+=.36*(crumb.gb-.5);
    }else{
      float toasted=smoothstep(.343,.868,crust);
      pigment=tint.rgb*mix(vec3(.233,.068,.018),vec3(.911,.533,.172),toasted);
      pigment+=vec3(.315,.284,.219)*smoothstep(.782,.89,swatch.g+.134*crumb.r);
      gradient+=.24*(crumb.gb-.5);
    }
    gradient+=.51*(reliefTex.rg-.5);
  }else if(k==22){
    peachSkin(c,grain,pigment,gradient,rough);
  }
#endif
  // Grating (25) uses the transparent pass but still takes the wet
  // finish from the adjoining pipework and corridor tiles.
  float dampness=0.;
  vec3 pitting=vec3(0.);
  bool wetRun=h.z>5.74&&h.y<2.49&&!onStage(h);
  if(wetRun&&(k==35||k==2||k==26||k==7||k==8||k==10||k==24||k==25)){
    bool bare=k==7||k==8||k==10||k==25;
    dampness=serviceFinish(world,original,k==2,bare,k==7,pigment,metal,rough,pitting);
    gradient*=1.-.86*dampness;
  }
#ifndef PAVILLON_TRANSPARENT
  if(k==10&&mat.w==108.){
    float freq=st.x/.0038+st.y;
    float width=fwidth(freq);
    float groove=sin(freq*6.2831853)*(1.-smoothstep(.14,.56,width));
    gradient.x+=.326*groove;
    pigment*=1.-.132*max(0.,-groove);
    rough+=.083*smoothstep(.12,.54,width);
  }
  if(k==28&&mat.w==105.){
    gradient*=.29;
    rough=clamp(rough+.038*(grain-.5),.108,.198);
  }
  if(k==17){
    gradient*=.023;
    rough=.108;
  }
#endif
  norm=surfaceNormal(original,gradient);
  if(wetRun)norm=normalize(norm+pitting-original*dot(original,pitting));
  if(waxed){
    vec3 u=cross(dFdy(world),original)*dFdx(st.x)+cross(original,dFdx(world))*dFdy(st.x);
    acrossGrain=cross(norm,u)*inversesqrt(max(1e-18,dot(u,u)));
    // Widen sub-pixel highlights where a rounded joint turns away.
    vec3 a=dFdx(norm),b=dFdy(norm);
    rough=min(.548,rough+.347*min(.89,dot(a,a)+dot(b,b)));
  }
  spun=k==10&&mat.w==84.;
  if(spun){
    vec2 hub=vec2(12.78+.168*sign(h.x-12.78),4.674);
    vec2 radial=h.xy-hub;
    float spin=length(radial);
    float fine=1.-smoothstep(.000091,.00057,fwidth(spin));
    float grainCut=sin(5942.*spin+sin(spin*471.));
    float tooling=(.029+.033*grainCut)*fine;
    acrossGrain=dir(vec3(normalize(radial),0.));
    norm=normalize(original+acrossGrain*tooling);
    pigment=tint.rgb*(.772+.026*grainCut*fine+.013*(grain-.5));
    rough=.37+.018*grainCut*fine;
  }
  vec3 localN=basis(norm);
  nv=max(.012,dot(norm,V));
  vec3 R=reflect(-V,norm),r=basis(R);
  bool workshop=onStage(h);
  bool overStreet=h.z< -7.4&&h.y>6.77;
  bool passage=!workshop&&h.z>5.74;
  bool setYard=h.x>6.35&&h.x<31.98&&h.y>3.16&&h.y<6.75&&h.z<-.632;
  bool outdoors=setYard||h.z< -4.634||(h.z<5.67&&(h.x< -3.6||h.z>2.05&&h.x< -1.835&&h.y<3.06));
  vec3 incident=workshop?vec3(.044,.055,.082):passage?vec3(.019,.024,.025):roomAmbient(c,localN);
  if(developed){
    float visibility=footPrint(h,normalLocal);
    if(outdoors){
      // Sky fill only where geometry falls outside the measured fields.
      // Crossfade the overlapping hedges without reading across lobes.
      if(h.y<6.76){
        vec3 sky=vec3(.381,.419,.511)*(.78+.36*localN.y);
        if(h.z< -9.63){
          vec3 edge=min(h-vec3(-29.76,-2.,-31.92),vec3(32.47,6.33,-9.62)-h);
          float covered=smoothstep(0.,.81,min(edge.x,min(edge.y,edge.z)));
          incident=mix(incident,.122*sky+.857*streetField(h,localN),covered);
        }else if(h.z> -5.25&&h.x< -1.08){
          vec3 edge=min(h-vec3(-11.73,-2.,-5.25),vec3(-1.02,6.52,8.19)-h);
          float covered=smoothstep(0.,.54,min(edge.x,min(edge.y,edge.z)));
          incident=mix(incident,.144*sky+.82*yardField(h,localN),covered);
        }
        vec3 inset=min(h-vec3(-7.17,-2.,-11.84),vec3(7.25,5.945,-4.41)-h);
        float gathered=smoothstep(0.,.75,min(inset.x,min(inset.y,inset.z)));
        if(gathered>0.)incident=mix(incident,.174*sky+.81*gardenField(h,localN),gathered);
      }
      incident*=visibility;
    }else{
      vec3 fieldLight;
      float coverage=1.;
      if(storeRoom(h))fieldLight=storeField(h,localN);
      else if(workshop){
        fieldLight=stageField(h,localN);
        vec3 edge=min(h-vec3(-1.24,-1.,5.22),vec3(34.06,9.16,13.93)-h);
        coverage=smoothstep(0.,.59,min(edge.x,min(edge.y,edge.z)));
      }else if(passage&&h.x>1.24&&h.z>12.46)fieldLight=returnField(h,localN);
      else if(passage)fieldLight=trunkField(h,localN);
      else if(h.x>6.35)fieldLight=setsField(h,localN);
      else fieldLight=homeField(h,localN);
      // Partial chromatic adaptation to the daylight falling on cream
      // walls. Deep red light from the terracotta should tint the ceiling
      // without also turning the shade under the sofa into orange velvet.
      if(!workshop&&!passage){
        float energy=luminance(fieldLight);
        if(c.y<3.07&&c.z<1.985&&c.x<4.87)
          fieldLight=.787*(fieldLight*vec3(.748,.791,.846)+energy*vec3(.184,.229,.275));
        else if(c.y>3.22&&c.z<-.747&&abs(c.x)<2.42)
          fieldLight=.799*(fieldLight*vec3(.738,.862,.921)+energy*vec3(.17,.24,.325));
        else fieldLight=fieldLight*vec3(.641,.783,.862)+energy*vec3(.294,.369,.487);
      }
      float base=workshop?.23:passage?.09:.147;
      incident=mix(incident,base*incident+fieldLight*(workshop?.97:passage?.537:1.04),coverage)*visibility;
    }
  }
  if(setYard)incident+=vec3(.27,.32,.37)*(.73+.27*localN.y);
  incident*=openness;
  albedo=pigment*(1.-metal);
  spec=mix(vec3(.042-.017*dampness),pigment,metal);
  a2=rough*rough;a2*=a2;
  vec3 sum=incident*(albedo+sqrt(albedo)*fibre*pileReturn(nv))*(.156+.844*bounce);
  float pour=0.,sunlit=0.;
  if(!workshop&&h.z<8.24){
    vec3 bias=original*(.0018+.005*(1.-sat(dot(original,afternoon))));
    // On a thin two-sided fabric a bias towards the eye may run behind
    // the cloth and cause it to shadow its own transmitted light.
    bool thin=washing||blade||k==12;
    vec3 offset=thin?.0028*sign(dot(original,afternoon))*original+.0054*afternoon:bias+.00165*afternoon;
    float day=noon(world+offset,h,true);
    float west=laundryLight(world+bias+.00155*sideKey,h,true);
    vec3 fromGarden=day>0.?gardenPower(c)*day:vec3(0.);
    if(setYard)fromGarden*=.54;
    vec3 fromWest=west>0.?sidePower(c)*west:vec3(0.);
    sum+=lampBRDF(afternoon,fromGarden,.00008);
    sum+=lampBRDF(sideKey,fromWest,.000106);
    pour=west;sunlit=day;
    if(washing){
      float facing=sat(-dot(norm,afternoon));
      float through=.064+.256*facing*facing;
      sum+=pigment*(vec3(.116,.191,.326)*bounce+fromGarden*through);
    }else if(k==5||k==6||k==12||blade||k==32||k==23){
      vec3 transmit=blade?vec3(.68,.551,.209):vec3(k==23?.187:1.);
      sum+=pigment*transmit*(fromGarden*(.113+.56*sat(-dot(norm,afternoon)))+fromWest*.31);
    }
  }
  if(underDeck(h)){
    vec3 strip=vec3(4.02+8.05*clamp(round((h.x-4.02)/8.05),0.,3.),2.414,7.39);
    strip.x+=clamp(h.x-strip.x,-.54,.54);
    sum+=pointSource(strip-h,vec3(1.89,1.10,.461)*smoothstep(-.16,.29,strip.y-h.y),.206);
    vec3 tank=vec3(clamp(h.x,16.9,20.04),.38,6.99);
    sum+=pointSource(tank-h,vec3(.019,.191,.232),.32);
  }else if(storeRoom(h)){
    sum+=bankLight(2,h,r);
    sum+=pointSource(vec3(34.38,6.13,3.34)-h,vec3(4.62,2.47,.911),.21);
    sum+=pointSource(vec3(39.82,5.76,2.19)-h,vec3(1.45,2.16,2.81),.438);
  }else if(overStreet){
    // Working lights above the painted afternoon. Catch the bottom of
    // the truss, the stiffeners on the rear wall and the traveller wire.
    vec3 practical=vec3(3.216,9.165,-18.61);
    vec3 lamp=vec3(7.6+8.55*round((h.x-7.6)/8.55),9.583,-16.);
    sum+=pointSource(practical-h,vec3(2.31,1.34,.604),.286);
    sum+=pointSource(lamp-h,vec3(3.64,2.643,1.78),.35);
    vec3 hem=vec3(h.x,10.61-.961*atan(.071*h.x),-30.63);
    sum+=pointSource(hem-h,vec3(2.276,2.11,1.96),1.435);
    sum+=lampBRDF(dir(normalize(vec3(-.381,-.748,.636))),vec3(.241,.162,.082),.009);
  }else if(workshop){
    if(h.x>16.6&&h.z<13.8)sum+=bankLight(3,h,r);
    vec3 L=rigLamp(h)-h;
    sum+=pointSource(stageLamp(h)-h,vec3(1.81,1.01,.443),.117);
    vec3 practical=vec3(5.69+8.55*clamp(round((h.x-5.69)/8.55),0.,3.),5.634,6.294);
    sum+=pointSource(practical-h,vec3(.457,.216,.073),.19);
    vec3 deck=vec3(12.90,5.48,6.22)-h;
    sum+=pointSource(deck,vec3(1.98,1.21,.584)*(1.-smoothstep(2.8,4.9,length(deck))),.28);
    sum+=pointSource(L,vec3(18.,18.6,21.4)*coneOfLight(-L),.265);
    if(h.y>5.25&&h.z>7.61){
      float spill=smoothstep(5.25,6.5,h.y)*smoothstep(7.61,9.5,h.z);
      vec3 desk=vec3(8.225+10.008*clamp(round((h.x-8.225)/10.008),0.,2.),7.36,10.12);
      vec3 tube=vec3(6.243+10.008*clamp(round((h.x-6.243)/10.008),0.,2.),8.27,10.56);
      tube.x+=clamp(h.x-tube.x,-.58,.58);
      sum+=pointSource(tube-h,vec3(.427,1.06,1.39)*spill,.287);
      sum+=pointSource(desk-h,vec3(.638,.282,.105)*spill,.158);
    }
    if(h.x<6.24){
      float spill=1.-smoothstep(3.14,6.24,h.x);
      sum+=pointSource(vec3(2.08,5.71,9.14)-h,vec3(1.27,.541,.177)*spill,.147);
      sum+=pointSource(vec3(-.21,6.32,7.72)-h,vec3(.74,1.11,1.39)*spill,.294);
    }
    if(h.x>23.||h.z>12.8){
      vec3 hanging=h.z>10.?vec3(23.+6.5*clamp(round((h.x-23.)/6.5),0.,3.),6.83,15.05):vec3(34.06,6.24,6.67);
      sum+=pointSource(hanging-h,vec3(1.82,2.43,3.02),.29);
    }
  }else if(passage||h.z>4.71&&h.y<2.49&&abs(h.x)<1.3){
    if(h.x<2.72)sum+=bankLight(0,h,r)*(1.-smoothstep(1.34,2.72,h.x))*smoothstep(4.71,5.32,h.z);
    if(h.x>.63&&h.z>11.86&&h.z<14.91)
      sum+=bankLight(1,h,r)*smoothstep(.63,1.17,h.x)*(1.-smoothstep(.981,1.492,abs(h.z-13.39)));
  }else if(!outdoors){
    vec3 spill=tubeColor(patchBay(assignedChannel(h.x,0.)));
    sum+=pointSource(vec3(3.796,1.119,-.599+(h.x>6.35?1.213:0.))-c,spill*(.085-.046*tracking),.23);
  }
  if(outdoors&&h.z< -6.3&&h.y<6.7){
    vec3 q=(streetVP*vec4(world+.012*original+.009*courtyard,1.)).xyz;
    float opened=insideMap(q)?pcf(streetLight,q,.831):1.;
    float street=smoothstep(11.36,14.74,-h.z);
    vec3 power=mix(vec3(2.863,2.144,1.31),vec3(2.65,1.914,1.134),street);
    float strength=smoothstep(6.3,7.64,-h.z)*mix(.138,1.,opened);
    if(k==12||blade)strength*=.87;
    if(washing)strength*=.756;
    // Warm kick from the pavement under the eaves. Keep the joining
    // shadow behind the shutter, even when the sun is grazing the wall.
    if(!developed)sum+=albedo*vec3(.298,.174,.076)*street*sat(.38-.43*localN.y+.5*localN.z)*bounce;
    sum+=lampBRDF(courtyard,power*strength,.0025);
    if(k==12||blade){
      // The low sun rims the translucent, waxy part of the leaf.
      float transmission=.391+.493*pow(sat(dot(-V,courtyard)),4.);
      sum+=pigment*power*strength*transmission*sat(-dot(norm,courtyard));
    }
    if(washing)sum+=pigment*power*strength*(.059+.239*sat(-dot(norm,courtyard)));
    if(k==52)sum+=pigment*power*strength*.12*sat(.66+localN.y);
  }else if(!outdoors&&!workshop&&h.y>1.99&&h.z<5.67&&h.x>1.58&&h.x<6.38){
    float glow=upperRoom(h)*smoothstep(1.58,2.27,h.x);
    sum+=glow*pointSource(vec3(3.69,5.73,-2.45)-h,vec3(.613,.355,.148),.192);
    sum+=glow*pointSource(vec3(4.08,5.73,3.36)-h,vec3(.745,.43,.211),.192);
  }
  if(h.x>2.50&&h.x<6.31&&h.z<.34&&h.z>-4.61&&h.y>1.51&&h.y<6.295){
    vec3 lamp=vec3(6.31,4.70,-3.278)-h;
    vec3 scattered=vec3(.65,.746,.822)*bounce/(.926+.628*dot(lamp,lamp));
    float flight=smoothstep(1.51,3.05,h.y)*(1.-smoothstep(-1.58,.34,h.z))*max(smoothstep(4.855,4.90,h.x),smoothstep(3.06,3.245,h.y));
    sum+=flight*albedo*scattered*(.39+.722*sat(dot(localN,normalize(lamp))));
    sum+=flight*lampBRDF(dir(normalize(vec3(1.,.746,-.34))),blockLight(h),.016);
  }
  // Preserve specular images of the battens in the wet floor, as well
  // as the independent response to the visitor's own light.
  if(passage)sum*=mix(vec3(1.),vec3(.179,.222,.218),returnCircuit(h));
  if(torchPower>0.){
    vec3 l=torchPosition-world;
    vec3 nearest=directHandLight(world,norm,normalize(l),length(l));
    sum+=lampBRDF(normalize(l),nearest,.0016);
    if(bounce>0.)sum+=albedo*secondaryHandLight(world,norm);
  }
#ifndef PAVILLON_TRANSPARENT
  if(k==1&&mat.w==7.&&abs(c.y-.776)<.004){
    vec2 delta=c.xz-vec2(-.687,-.186);
    sum=glassFocus(sum,delta,basis(afternoon),sunlit);
    sum=glassFocus(sum,delta,basis(sideKey),pour);
  }
#endif
  vec3 light=incident;
  if(rough<.76||metal>.55){
    if(!workshop&&!passage)light=outdoors?mix(vec3(.15,.12,.056),vec3(.821,.951,1.2),sat(.5+.52*r.y)):windowReturn(c,r);
    else if(overStreet){
      light+=vec3(.112,.088,.06)*(.35+.65*sat(-r.y));
      light+=vec3(.591,.433,.208)*pow(sat(dot(normalize(vec3(3.216,9.165,-18.61)-h),r)),10.);
    }else if(workshop){
      vec3 loc=stageLamp(h);
      light+=vec3(1.147,.715,.32)*pow(sat(dot(normalize(loc-h),r)),max(2.,1.6/(rough*rough)));
    }
    if(hasMirror&&wetRun&&(k==35||k==2)&&abs(world.y-planeY)<.025&&original.y>.97){
      light=floorFilm(floorReflection,reflectVP,world,norm,rough,length(world-eyePoint),light);
    }else if(hasMirror&&(k==2||k==43||k==44||k==20&&mat.w==75.)&&abs(world.y-planeY)<.025&&original.y>.97){
      vec4 v=reflectVP*vec4(world,1.);
      vec2 uv=.5+.5*v.xy/v.w;
      uv+=norm.xz*(waxed?.089:.052);
      float lod=max(0.,log2(max(1.,rough*rough*length(world-eyePoint)*.009*float(textureSize(floorReflection,0).y))));
      // The reflected image spreads with the distance from the wood
      // to the object. Keep a chair foot sharp at its contact, while
      // diffusing the high window bars and the sky beyond the glass.
      if(waxed){
        float travel=textureLod(floorReflection,uv,1.).a;
        float cone=rough*rough*(.034+.373*travel)*float(textureSize(floorReflection,0).y);
        lod=log2(max(1.,cone));
      }
      vec3 bounceLight=textureLod(floorReflection,uv,min(6.75,lod)).rgb;
      if(waxed)bounceLight*=vec3(1.,.975,.945)*(1.-.37*abrasion);
      light=mix(light,bounceLight,1.-smoothstep(.44,.505,max(abs(uv.x-.5),abs(uv.y-.5))));
    }
  }
#ifndef PAVILLON_TRANSPARENT
  if(h.y>3.24&&h.z<-.74&&abs(h.x)<2.42&&(k==10||k==28||k==2)){
    // Chrome and vitreous enamel curve the bright window across the
    // seam of the bowl. The opposing wall falls away to a darker band.
    float floorReturn=smoothstep(.08,.59,-r.y);
    float edge=1.-smoothstep(.011,.128,abs(r.y-.016));
    vec3 ambient=mix(vec3(.367,.213,.147),vec3(.152,.199,.256),floorReturn);
    ambient*=.62+.44*sat(r.y+.32)-.43*edge;
    float curve=pow(sat(dot(normalize(vec3(-.19,4.942,-4.594)-h),r)),17.);
    if(k==10){
      if(mat.w==106.||mat.w==108.){
        vec3 image=tapReflection(h,r,light);
        light=.819*image+light*.248+ambient*.194+vec3(1.22,1.16,1.04)*curve;
      }else light+=ambient+vec3(1.27,1.08,.861)*curve;
    }
    if(k==28&&mat.w==105.)light+=ambient+.89*curve*vec3(1.21,1.01,.89);
  }
  if(tileReflection&&k==2&&mat.w==1.&&rough<.62&&abs(normalLocal.x)>.96&&
     abs(h.x-(h.x>0.?2.342:-2.261))<.004){
    vec4 image=(h.x>0.?eastTiles:westTiles)*vec4(world,1.);
    if(image.w>.001){
      vec2 texel=1./vec2(textureSize(vanity,0));
      float span=smoothstep(.0,.084,min(min(h.z+4.532,-.833-h.z),min(h.y-3.24,6.28-h.y)));
      vec2 ripple=vec2(localN.z,localN.y)*(h.x>0.?vec2(1.,1.):vec2(-1.,1.));
      vec2 uv=image.xy/image.w+clamp(ripple,-.12,.12)*vec2(.119,.168)*span;
      vec2 d=texel*clamp(rough*length(world-eyePoint)*4.72,.8,4.6);
      vec3 reflected=textureLod(vanity,uv,0.).rgb*.284;
      for(int i=0;i<4;i++){
        vec2 v=i==0?vec2(.84,.43):i==1?vec2(-.51,.97):i==2?vec2(-.92,-.53):vec2(.46,-.83);
        reflected+=.179*textureLod(vanity,uv+d*v,0.).rgb;
      }
      light=mix(light,reflected*vec3(1.12,1.07,.952),span*.94);
    }
  }
  if(k==38&&silvered&&h.y>3.24&&h.z< -4.40){
    vec4 clip=vanityVP*vec4(world,1.);
    vec2 uv=clamp(.5+.5*clip.xy/clip.w,.004,.996);
    vec3 silver=textureLod(vanity,uv*vanitySize,0.).rgb;
    float haze=.037+.114*smoothstep(.44,.503,max(abs(uv.x-.5),abs(uv.y-.5)));
    float scuff=texture(noiseMap,(uv*vec2(.51,.834)+.124)).g;
    vec3 reflection=silver*vec3(.855,.923,.878);
    sum=mix(reflection,light,haze*(.4+.6*scuff))+sum*.036;
    result=vec4(max(vec3(0.),sum),mirrored?1.:.34);
    return;
  }
  if(k==1&&mat.w==7.&&abs(c.y-.776)<.004&&r.y>.005)
    tableReturn(c.xz,r,rough,light,sum);
#endif
  vec3 ret=ggxReturn(spec,integratedGGX(nv,rough));
  // Broad specular lobes lose more of the room to the nearby occluder.
  sum+=light*ret*mix(1.,openness,.39+.53*rough);
  float alpha=voile?.113+.858*mask:1.;
#ifndef PAVILLON_OPAQUE
  if(k==25){
    // Looking along the bridge exposes the vertical faces of its bearing
    // strips. At grazing incidence they hide the workshop beneath them.
    vec2 p=st*vec2(4.,1.);
    vec3 v=basis(V);
    vec2 wall=vec2(.011/.028,.009/.112)*vec2(v.x,-v.z)/max(abs(v.y),.035);
    vec2 width=min(vec2(1.),vec2(.138,.038)+abs(wall));
    alpha=ironwork(p-.5*wall,width,max(fwidth(p),vec2(.002)));
#ifndef OPAQUE_LENS
    if(alpha<.008)discard;
#endif
    float top=sat(mask/alpha);
    // At low angles the exposed webs pick up a reflection from the
    // tungsten bulkhead behind the visitor and the cool ceiling truss.
    vec3 behind=stageLamp(h)-h;
    float face=sat(dot(normalize(behind.xz),normalize(v.xz+vec2(.0001))));
    float returnLight=face/(.84+dot(behind,behind));
    vec3 webs=sum*.308+vec3(.016,.021,.031)*bounce+vec3(.469,.29,.108)*returnLight;
    sum=mix(webs,sum*vec3(1.37,1.279,1.207),top);
  }
#endif
#ifndef PAVILLON_TRANSPARENT
  if(k==16&&mat.w==8.)sum=sum*.16+pigment*vec3(1.69,.618,.162);
  if(k==17){
    vec3 emission=kinescope(st,h.x,mat.w);
    // Curved dark faceplate in front of the phosphor. Catch the window
    // even where the raster is black, and retain a dusty edge on the tube.
    float dust=smoothstep(.73,.99,grain)*smoothstep(.33,.5,max(abs(st.x-.5),abs(st.y-.5)));
    float glass=clamp(.038+.39*pow(1.-sat(nv),3.),.038,.4);
    vec3 sheen=light;
    if(!workshop){
      // Glazing bars and shutter lips reflected in the curved glass.
      vec2 hit=c.xy+r.xy*((-4.61-c.z)/min(-.001,r.z));
      vec2 grill=abs(fract(vec2((hit.x+.807)/1.092,hit.y/.816))-.5);
      vec2 mullion=smoothstep(vec2(.413),vec2(.479),grill);
      float shutter=smoothstep(1.971,2.32,hit.y);
      float trees=textureLod(noiseMap,.089*hit,4.).g;
      float interrupt=max(shutter,max(mullion.x,mullion.y));
      sheen*=mix(.48+.34*trees,.142,interrupt);
    }
    sum=emission*(1.-glass-.102*dust)+.239*sum+sheen*(.494*glass+.032*dust);
  }
  if(k==28&&mat.w==56.)sum+=incident*pigment*.21;
#endif
#ifndef PAVILLON_OPAQUE
  if(k==19||k==20||k==21){
    float f=luminance(ret);
    if(k==21){
      grenadineLight(c,localN,basis(V),incident,light,ret,max(pour,.69*sunlit),sum,alpha);
    }else{
      // The glass silhouette carries reflected radiance. Direct diffuse
      // shading on both faces would make the glass read as white enamel.
      vec3 coating=light*ret;
      vec3 highlight=max(vec3(0.),sum-coating-albedo*incident);
      alpha=clamp(tint.a+f*.91,.031,.97);
      float gloss=k==19?.024:.065;
      vec3 flash=min(vec3(.74),highlight*gloss*pow(f,.61));
      sum=(coating*(k==19?.58:.72)+flash+pigment*tint.a*incident)/alpha;
      if(k==19&&mat.w>=94.&&mat.w<=100.){
        // Two air interfaces separated by ordinary 4 mm float glass.
        // Keep a weak second highlight at grazing angles. Grease and
        // fine wiping marks catch the low sun just above the handle.
        int pane=int(mat.w);
        int group=pane<=95?94:96;
        vec3 film=light;
        vec3 weather=texture(noiseMap,st*vec2(.737,.179)).rgb;
        vec2 paneUv=st*.8;
        vec3 wipe=texture(noiseMap,st*vec2(.29,3.75)+.09*weather.r).rgb;
        if(sashSet==group&&h.x<6.35){
          mat4 camera=pane>=99?(pane==99?sinkLeft:sinkRight):
            (pane==group?sashLeft:pane==97?sashLeaf:sashRight);
          vec4 projected=camera*vec4(world,1.);
          if(projected.w>.001){
            vec2 uv=projected.xy/projected.w;
            vec3 room=textureLod(vanity,uv,0.).rgb;
            vec3 tangent=V-original*dot(V,original);
            vec4 ghost=camera*vec4(world-.0067*tangent,1.);
            vec2 offset=ghost.xy/ghost.w-uv;
            float margin=min(min(paneUv.x,paneUv.y),min(.89-paneUv.x,.611-paneUv.y));
            float edge=smoothstep(.001,.018,margin);
            vec2 bleed=edge*(offset+.00034*(weather.rg-.5));
            film=mix(room,textureLod(vanity,uv+bleed,0.).rgb,.378*(1.-f));
          }
        }
        float dual=2.*f/(1.+f);
        float drip=smoothstep(.732,.93,weather.g)*.052;
        float dust=.019*smoothstep(.459,.927,grain)+drip+.024*smoothstep(.61,.84,wipe.r);
        float glare=pow(sat(dot(-V,afternoon)),21.)*sunlit
          +.43*pow(sat(dot(-V,sideKey)),24.)*pour;
        vec3 flare=vec3(1.,.881,.619)*glare*(.028+1.121*dust);
        alpha=clamp(dual+.024+.431*tint.a+dust,.048,.989);
        sum=(film*dual*vec3(.881,.965,.936)+.29*flash+flare+incident*(.021+dust))/alpha;
      }else if(k==19&&h.z< -13.){
        // The straight street is seen from above. The glazing reflects
        // the heads of the hedges and a stripe of sky above the gardens.
        vec2 g=h.xy+r.xy*clamp((-11.57-h.z)/max(.057,r.z),0.,13.);
        vec3 spray=texture(noiseMap,g*.217).rgb;
        float sky=smoothstep(2.03,2.48,g.y+.54*(spray.g-.5));
        vec3 cloud=mix(vec3(.448,.698,.936),vec3(1.77,1.53,1.237),smoothstep(.45,.697,spray.b));
        vec3 hedge=vec3(.138,.204,.074)*(.289+1.477*spray.g);
        float dual=2.*f/(1.+f);
        alpha=clamp(.103+dual,.117,.98);
        sum=(mix(hedge,cloud,sky)*dual+incident*vec3(.025,.037,.041)+.52*flash)/alpha;
      }else if(k==20&&mat.w==107.){
        float bead=pow(sat(dot(r,normalize(vec3(-.55,.54,-.84)))),21.);
        float glint=pow(sat(dot(r,normalize(vec3(.37,-.42,.61)))),16.);
        alpha=.174+.568*f+.246*bead;
        sum=(light*ret+vec3(2.4,2.16,1.82)*bead+vec3(.49,.33,.16)*glint+.78*flash)/alpha;
      }else if(k==20&&distance(c.xz,vec2(-.687,-.186))<.060&&abs(c.y-.836)<.061){
        grenadineLight(c,localN,basis(V),incident,light,ret,max(pour,.69*sunlit),sum,alpha);
      }else if(mat.w==75.){
        alpha=.195+.77*f;
        sum=(coating+.32*flash+pigment*incident*.018)/alpha;
      }else if(mat.w==74.){
        // Thin turquoise PVC darkens along the double welded edge.
        float creases=texture(noiseMap,st*vec2(10.32,.89)+.44).g-.5;
        vec3 vinyl=mix(pigment,vec3(.009,.389,.352),.37);
        float film=sat(1.-nv);
        alpha=clamp(tint.a*.86+.136+.58*f,.30,.967);
        sum=(coating+flash*(1.24+.52*creases)+vinyl*(incident+.028+highlight*.16)*
          (1.42-.89*film+.21*creases))/alpha;
      }
    }
  }
#endif
  // In the floor pass the unused alpha of an opaque hit stores the
  // fraction of the optical path beyond the reflecting surface.
  if(mirrored&&alpha==1.&&k!=19&&k!=20&&k!=25&&!voile)
    alpha=sat((world.y-planeY)/max(.001,world.y-eyePoint.y));
#ifdef PAVILLON_OPAQUE
  // On opaque, non-mirrored house hits the interval [0,1] has no
  // direct-shadow share. Use it to signal how quickly light can change.
  // Keep the floor reflection's travel and blended coverage untouched.
  if(!mirrored){
    if(k==17)alpha=.015; // the CRT phosphor changes on a fixed pane
    else if(k==16||k==10||tileReflection&&k==2)alpha=.56;
    else if(hasMirror&&abs(world.y-planeY)<.025&&original.y>.97)alpha=.71;
  }
#endif
  if(h.z>12.39&&h.z<14.38&&h.y<2.31&&h.x>26.5&&h.x<32.1){
    float fan=portalFan(h);
    vec3 q=vec3(h.x-28.6,h.y,14.276-h.z);
    float spill=1./(1.+1.7*dot(q,q));
    float lightPool=exp(-.93*dot(q.xz-.412,q.xz-.412));
    vec3 gold=mix(vec3(.004,.031,.036),vec3(1.,.455,.156),portalDay);
    vec2 uv=vec2(q.x-.32*q.z+.27*q.y,q.z*.8+q.y);
    vec4 filmNoise=texture(noiseMap,uv*.87);
    uv+=.071*(filmNoise.gb-.5);
    float caustic=.72*portalFocus(uv,time*.31)+.28*portalFocus(uv.yx*1.76,-time*.24);
    vec3 L=normalize(vec3(-1.362,.592,1.));
    float incidence=max(0.,dot(L,basis(norm)));
    float rim=pow(sat(dot(normalize(L+basis(V)),basis(norm))),137.);
    // Secondary light from the sloping wet floor climbs the old wall
    // on either side of the frame and catches the copper pipe above.
    float wall=1.-smoothstep(.13,.42,q.z);
    float fanWall=wall*(1.-smoothstep(.085,.72,abs(q.x-.881-.469*q.y)))
      *(1.-smoothstep(.57,1.55,h.y));
    float sparkle=caustic*caustic*(.21+.85*filmNoise.r);
    sum+=gold*(albedo*(.021*spill+.62*sparkle*lightPool)+
      fan*(albedo*incidence*(1.94+1.05*caustic)+.003+.21*sparkle+4.7*rim)
      +fanWall*(.0013+.194*sparkle+albedo*(.041+1.53*sparkle)));
    if(h.y<.008){
      vec2 p=q.xz-vec2(0.,.746);
      vec4 wet=texture(noiseMap,h.xz*.61);
      float border=length(p*vec2(.55,.966))+.21*(wet.r-.5)+.089*(wet.g-.5);
      float pool=1.-smoothstep(.301,.316,border);
      float glint=pow(sat(1.-length(p)*1.59),3.);
      float wave=cos(126.*length(p)+1.86*filmNoise.b-time*.68)*exp(-9.*length(p));
      float bevel=4.*pool*(1.-pool);
      sum=mix(sum,sum*(.485+.19*wet.b)+gold*(.001+glint*(.014+.032*wave+.296*sparkle)
        +.079*sparkle+.016*wet.b*wet.b),pool);
      sum+=gold*bevel*(.009+.093*caustic);
    }
  }
  result=vec4(max(vec3(0.),sum),alpha);
}
`,
    zf = `uniform sampler2DShadow nearLight,farLight,sideLight,flutter;
uniform mat4 nearVP,farVP,sideVP,clothVP;
uniform vec3 afternoon,sideKey;
uniform float wind,reel,tracking,sequenceTime;
vec3 coords(vec3 p){return vec3(p.z+84.12,p.y+2.69,48.45-p.x);}
vec3 basis(vec3 n){return vec3(n.z,n.y,-n.x);}
vec3 dir(vec3 n){return vec3(-n.z,n.y,n.x);}
bool insideMap(vec3 t){return max(abs(t.x-.5),abs(t.y-.5))<.497;}
float pcf(sampler2DShadow m,vec3 a,float spread){
  vec2 u=vec2(.42,.945)*spread/vec2(textureSize(m,0));
  vec2 w=vec2(-u.y,u.x);
  return .24*texture(m,a)+.19*(texture(m,a+vec3(u,0.))+texture(m,a-vec3(u,0.))+
    texture(m,a+vec3(w,0.))+texture(m,a-vec3(w,0.)));
}
float noon(vec3 w,vec3 h,bool soft){
  if(h.z>5.75||h.y>7.55)return 0.;
  vec3 q=(nearVP*vec4(w,1.)).xyz;
  float v;
  if(h.x<6.38&&h.z> -11.6&&insideMap(q))v=soft?pcf(nearLight,q,1.14):texture(nearLight,q);
  else {
    q=(farVP*vec4(w,1.)).xyz;
    if(!insideMap(q))return 0.;
    q.z-=.000067;
    v=soft?pcf(farLight,q,.76):texture(farLight,q);
  }
  if(h.x<5.27&&h.z> -10.42){
    vec3 m=(clothVP*vec4(w,1.)).xyz;
    if(insideMap(m))v*=.18+.82*texture(flutter,m);
  }
  return v;
}
float laundryLight(vec3 w,vec3 h,bool soft){
  if(h.x>4.822||h.x< -3.62||h.z< -4.604||h.z>8.2||h.y>6.35)return 0.;
  vec3 q=(sideVP*vec4(w,1.)).xyz;
  if(!insideMap(q))return 0.;
  return soft?pcf(sideLight,q,1.24):texture(sideLight,q);
}
vec3 roomCoordinates(vec3 h){
  if(h.x<6.35||h.z>5.96)return h;
  float bay=clamp(floor((h.x-6.35)/8.55),0.,2.);
  return h-vec3(10.+bay*8.55,3.24,3.98);
}
float glowFalloff(vec3 d,float w){return 1./(w+dot(d,d));}
vec3 cage(vec3 h){
  if(h.x>1.28&&h.z>11.95){
    float right=clamp(round((h.x-3.58)/7.11),0.,3.)*7.11+3.58;
    float left=max(1.626,29.56-clamp(round((29.56-h.x)/7.11),0.,4.)*7.11);
    return abs(right-h.x)<abs(left-h.x)?vec3(right,1.858,12.555):vec3(left,1.858,14.148);
  }
  float z=h.z;
  return z<8.71?vec3(-.866,1.766,6.49):z<12.5?vec3(.868,1.766,10.58):
    z<16.64?vec3(-.866,1.766,14.3):z<20.59?vec3(.868,1.766,18.98):
    z<23.89?vec3(-.866,1.766,22.2):z<27.7?vec3(.866,1.766,25.55):vec3(-.866,1.766,29.96);
}
bool storeRoom(vec3 h){return h.x>32.011&&h.z<6.48&&h.z>-.35;}
bool underDeck(vec3 h){return h.y<2.83&&h.z>6.45&&h.z<9.74&&h.x>2.41&&h.x<29.77;}
bool onStage(vec3 h){
  bool enclosed=h.x<30.03&&abs(h.z-13.35)<1.04&&h.y<2.49;
  return (h.z>5.74&&h.y>2.34&&!enclosed)||h.y>6.77||storeRoom(h)||underDeck(h);
}
vec3 stageLamp(vec3 h){return vec3(4.25+8.55*clamp(round((h.x-4.25)/8.55),0.,3.),5.37,9.69);}
vec3 rigLamp(vec3 h){return vec3(7.6+8.55*round((h.x-7.6)/8.55),9.45,6.04);}
float coneOfLight(vec3 d){
  vec3 axis=vec3(.087,-.925,.369);
  float x=dot(normalize(d),axis);
  return smoothstep(.927,.974,x);
}
`,
    I8 = `void main(){
  vec2 coord=(floor(uv/pixel)+.5)*pixel;
  float jitter=samplePhase(gl_FragCoord.yx+vec2(23.,71.),int(frame));
  vec3 p=position(coord);
  float d=length(p);
  vec3 reflected;
  float occ=ambient(p,d,coord,jitter,reflected);
  vec3 rd=p/max(.002,d),h0=coords(eye);
  vec3 end=coords(eye+p);
  float len=min(35.,d);
  // Cut the ray at the grating where the bearing strips hide the space
  // below. At a steep viewing angle the same gaps still show the workshop.
  // Blended grates don't write depth so the regular fog pass sees beyond.
  if(h0.y>3.24&&end.y<3.24){
    float t=(h0.y-3.24)/(h0.y-end.y);
    vec2 at=mix(h0.xz,end.xz,t);
    if(at.x>2.49&&at.x<32.06&&at.y>6.666&&at.y<8.686){
      vec2 reach=abs((end.xz-h0.xz)/(h0.y-end.y))*vec2(.011/.028,.009/.112);
      vec2 closed=min(vec2(1.),vec2(.138,.038)+reach);
      float gap=(1.-closed.x)*(1.-closed.y);
      len=min(len,mix(d*t,d,gap));
    }
  }
  float stride=len/float(steps);
  vec3 delta=rd*stride,a=eye+jitter*delta;
  vec3 beamSun=vec3(0.),beamWest=vec3(0.);
  float back=0.,hand=0.;
  vec3 scatter=vec3(0.);
  if(air>0.||torchPower>0.)for(int j=0;j<steps;j++,a+=delta){
    vec3 h=coords(a);
    if(h.z>12.39&&h.z<14.4&&h.x>27.7&&h.x<31.4&&h.y<2.3){
      float beam=portalDay*portalFan(h);
      float forward=pow(sat(dot(rd,normalize(vec3(-1.,.592,-1.362)))),6.);
      scatter+=vec3(.0114,.0059,.00219)*beam*(1.+3.1*forward);
    }
    bool cat=onStage(h);
    if(cat&&h.z< -7.4){
      vec3 drop=h-vec3(3.216,9.165,-18.61);
      vec3 rail=h-vec3(7.6+8.55*round((h.x-7.6)/8.55),9.583,-16.);
      scatter+=vec3(.014,.0074,.0033)*glowFalloff(drop,.114)
        +vec3(.011,.0059,.003)*glowFalloff(rail,.287);
      back+=.34;
    }else if(cat){
      vec3 v=h-rigLamp(h);
      float c=coneOfLight(v)*glowFalloff(v,.18);
      scatter+=vec3(.098,.12,.162)*c*(1.+3.*pow(sat(dot(basis(rd),-normalize(v))),8.));
      scatter+=vec3(.019,.009,.003)*glowFalloff(h-stageLamp(h),.11);
      back+=.72;
    }else if(h.z>5.67){
      vec3 nearLamp=cage(h),q=h-nearLamp;
      float fade=1.-smoothstep(.22,2.04,dot(q,q));
      scatter+=(nearLamp.z<17.52&&nearLamp.x<1.42?vec3(.0096,.0048,.0019):vec3(.0011,.00144,.00166))
        *fade*glowFalloff(q,.17)*(1.-.68*returnCircuit(h));
      back+=.161;
    }else if(h.z> -5.16){
      float lit=noon(a,h,false),west=laundryLight(a,h,false);
      vec3 room=roomCoordinates(h);
      if(lit>0.)beamSun+=lit*gardenPower(room)*(h.x>6.35?(room.z< -4.61?0.:.30):1.);
      if(west>0.)beamWest+=west*sidePower(room);
    }
    if(torchPower>0.)hand+=luminance(beam(torchVP*vec4(a,1.)));
  }
  float extinction=exp(-(.004*len+.017*back*stride)*air);
  float sunPhase=1.+5.*pow(sat(dot(rd,afternoon)),6.);
  float westPhase=1.+3.5*pow(sat(dot(rd,sideKey)),6.);
  vec3 shaft=.00159*(sunPhase*beamSun+westPhase*beamWest);
  // Only the near, sunlit slice of the bathroom contains steam.
  // Looking above the street should leave the unlit rig in clear air.
  float opening=smoothstep(3.04,3.91,h0.y)*(1.-smoothstep(-3.28,-.84,h0.z));
  shaft*=1.-opening*.678*smoothstep(4.86,5.6,-coords(eye+p).z);
  vec3 veil=mix(vec3(.047,.066,.089),vec3(.02,.024,.028),
    smoothstep(5.68,7.74,h0.z)*(1.-smoothstep(2.13,3.12,h0.y)));
  vec3 color=reflected+(scatter+shaft)*stride*air+veil*(1.-extinction);
  // Garden haze only across the sunlit gap between hedge and scenery.
  // Integrate the length of the warm air column below the lighting grid.
  if(end.z< -6.24){
    float across=d*sat((-6.24-end.z)/max(.001,h0.z-end.z));
    float distanceSun=min(across,25.)*(1.-smoothstep(6.58,8.812,end.y));
    float forward=pow(sat(dot(rd,afternoon)),4.);
    color+=vec3(.00238,.00183,.00127)*distanceSun*(.456+.947*forward)*air;
    extinction*=exp(-.0046*distanceSun*air);
  }
  vec3 shell;
  float transmit;
  float service=serviceAir(rd,d,shell,transmit);
  color=mix(color,reflected+shell,service);
  extinction=mix(extinction,transmit,service);
  color+=vec3(.00116,.00137,.00161)*stride*hand;
  chroma=vec4(color,1.);
  result=vec4(0.,occ*extinction,0.,d);
}
`,
    O8 = `// The cleft on each fruit is at U=.5 and the stem at V=1. The blush
// follows that individual meridian. The mottling stays in room metres
// so the pore size is constant across the cheeks and around the stem.
void peachSkin(vec3 c,float grain,inout vec3 pigment,inout vec2 gradient,inout float rough){
  vec4 patchy=texture(noiseMap,9.3*(c.xy+c.z*vec2(.51,-.72)));
  vec4 bloom=texture(noiseMap,25.7*(c.zy+c.x*vec2(-.83,.56)));
  vec4 streak=texture(noiseMap,st*vec2(8.,1.24)+.079*patchy.rg);
  float belt=sin(3.141593*st.y);
  float cheek=sin(6.283185*st.x+.54*(patchy.g-.5))*belt;
  float seam=1.-smoothstep(.0,.046,abs(st.x-.5)*belt);
  float stem=smoothstep(.851,.991,st.y);
  float red=.46+.227*cheek+.17*st.y+.76*(patchy.r-.5)+.46*(bloom.g-.5)
            +.45*belt*(streak.g-.5)+.22*(patchy.a-.5)-.121*seam;
  // The translucent yellow ground shows through the red in streaks.
  // Use two transitions so the deepest reds lose brightness as well.
  vec3 skin=mix(vec3(.498,.264,.063),vec3(.417,.072,.022),smoothstep(.175,.57,red));
  skin=mix(skin,vec3(.219,.016,.012),smoothstep(.497,.794,red));
  float bruise=smoothstep(.666,.859,patchy.b+.24*(bloom.r-.5));
  float lenticel=smoothstep(.72,.878,patchy.a+.33*(bloom.a-.5));
  float fine=1.-smoothstep(.00024,.00086,max(length(dFdx(c)),length(dFdy(c))));
  float down=fine*(grain-.5);
  skin*=.993+.42*(bloom.r-.5)+.48*(patchy.a-.5)+.35*(bloom.a-.5)+.16*down;
  skin=mix(skin,vec3(.54,.273,.096),.44*lenticel);
  skin=mix(skin,vec3(.118,.038,.012),.56*bruise);
  pigment=skin*(.83+.24*tint.rgb)*(1.-.41*stem-.19*seam);
  gradient=.147*(patchy.ag-.5)+.196*(bloom.ag-.5)+.123*vec2(down,streak.a-.5);
  rough=clamp(.718+.16*(bloom.r-.5)-.173*bruise+.068*down,.46,.86);
}

// Project the fluted sides onto the two real openings. Narrow dark
// divisions survive on the rim even when most of the reflection is oak.
float tumblerWindows(vec3 c,vec3 ray){
  vec2 garden=c.xy+ray.xy*((4.61+c.z)/max(.015,-ray.z))-vec2(-.813,1.29);
  vec2 blind=c.zy+ray.zy*((3.526+c.x)/max(.015,-ray.x))-vec2(-1.765,1.663);
  vec2 a=vec2(2.185,1.29)-abs(garden),b=vec2(1.187,.799)-abs(blind);
  float door=smoothstep(-.104,.104,min(a.x,a.y))*smoothstep(.1,.18,-ray.z);
  float side=smoothstep(-.074,.074,min(b.x,b.y))*smoothstep(.1,.18,-ray.x);
  float bars=smoothstep(.018,.069,abs(fract(garden.x/1.092+.5)-.5));
  float slats=smoothstep(.22,.74,fract(blind.y*18.62));
  return door*(.46+.54*bars)+side*(1.-.67*slats*smoothstep(-.27,-.18,blind.y));
}

// Distance to the opposite face of the taper or to the bottom of the
// drink, whichever comes first. The model's dimensions are in metres.
float grenadinePath(vec3 p,vec3 ray){
  float radius=.0284+.099*p.y;
  float slope=.099*ray.y;
  float a=dot(ray.xz,ray.xz)-slope*slope;
  float b=dot(p.xz,ray.xz)-radius*slope;
  float k=radius*radius-dot(p.xz,p.xz);
  float side=(sqrt(max(0.,b*b+a*k))-b)/max(.0001,a);
  float cap=(ray.y<0.?p.y-.012:.070-p.y)/max(.001,abs(ray.y));
  return clamp(a>.0001?min(side,cap):cap,.008,.077);
}

void grenadineLight(vec3 c,vec3 localN,vec3 viewLocal,vec3 incident,vec3 reflected,
                    vec3 fresnel,float daylight,inout vec3 sum,inout float alpha){
  vec3 p=c-vec3(-.687,.776,-.186);
  float radius=length(p.xz);
  vec2 radial=p.xz/max(radius,.0001);
  float nearSide=smoothstep(-.005,.005,dot(viewLocal.xz,p.xz));
  float edge=sat(1.-dot(localN,viewLocal));
  float wet=smoothstep(.010,.015,p.y)*(1.-smoothstep(.069,.0715,p.y));
  float sun=.17+.83*daylight;
  if(int(mat.x)==21){
    // Both sides are submitted to a transparent batch. Integrate the
    // liquid only on entry, including when looking down through the top.
    if(!gl_FrontFacing){sum=vec3(0.);alpha=0.;return;}
    float top=smoothstep(.0686,.06905,p.y)*(1.-smoothstep(.0317,.0349,radius));
    vec3 n=normalize(mix(localN,vec3(0.,1.,0.),top));
    vec3 ray=refract(-viewLocal,n,.746);
    float path=grenadinePath(p,ray);
    vec3 optical=exp(-vec3(30.7,175.,144.)*path);
    vec3 exitPoint=p+ray*path;
    float throughRim=smoothstep(.025,.034,length(exitPoint.xz));
    float fold=dot(radial,localN.zx*vec2(1.,-1.));
    // The wall of the tumbler is cut into twelve facets. Ray exit
    // positions carry the back flutes through the syrup to the observer.
    vec2 exitRadial=exitPoint.xz/max(.0001,length(exitPoint.xz));
    float flank=cos(12.*atan(exitRadial.x,exitRadial.y+.00001));
    float lens=exp(-157.*fold*fold)*throughRim;
    float sparkle=smoothstep(.708,.991,flank)*throughRim;
    float transom=tumblerWindows(c+ray*path,ray);
    vec3 daylightIn=vec3(.341,.141,.077)+.87*incident;
    daylightIn+=sun*vec3(1.356,.396,.178)*(.353+.75*lens+.844*sparkle+.613*transom);
    vec3 syrup=optical*daylightIn*(1.-.36*top)+vec3(.017,.0006,.0017);
    float meniscus=smoothstep(.0684,.0705,p.y)*smoothstep(.032,.035,radius);
    float reflectance=.024+.858*pow(1.-sat(dot(n,viewLocal)),5.);
    vec3 surfaceRay=reflect(-viewLocal,n);
    float reflectedWindow=tumblerWindows(c,surfaceRay);
    vec3 glimmer=reflected*(.142+.39*meniscus)+vec3(1.19,.988,.754)*reflectedWindow;
    sum=mix(syrup,glimmer,reflectance);
    sum+=meniscus*sun*vec3(.524,.082,.029)*(.421+.534*abs(flank));
    alpha=.971;
    return;
  }
  // The existing droplets and the wet ring on the wood are separate
  // glass surfaces. They do not have the wall thickness of the tumbler.
  if(tint.a>.08&&p.y<.080)return;
  vec3 ray=reflect(-viewLocal,localN);
  float window=tumblerWindows(c,ray);
  float roll=smoothstep(.111,.117,p.y);
  float foot=1.-smoothstep(.005,.015,p.y);
  float facet=abs(dot(radial,localN.zx*vec2(1.,-1.)));
  float groove=smoothstep(.084,.226,facet);
  float inner=gl_FrontFacing?1.:.42;
  float f=luminance(fresnel);
  vec3 oldGlint=max(vec3(0.),sum*alpha-.72*reflected*fresnel);
  // Light from the far wall of the glass is attenuated behind the red
  // column. The heel below the liquid still throws a clear pale glint.
  float clear=inner*(1.-.969*wet*(1.-nearSide));
  vec3 scene=mix(vec3(.036,.024,.016),vec3(.138,.089,.052),sat(-ray.y));
  scene+=window*vec3(2.8,2.38,1.91)+.37*reflected;
  float glint=pow(sat(dot(ray,basis(sideKey))),243.)*daylight;
  vec3 shine=scene*fresnel*(.84+1.27*roll+.73*foot+.47*groove)+.53*oldGlint;
  shine+=vec3(2.51,1.88,1.3)*glint;
  shine+=vec3(.563,.018,.005)*wet*sun*groove*(.152+.612*edge);
  alpha=clamp(clear*(.027+f*.78+.13*roll+.104*foot+.231*groove+.208*edge*edge),.002,.95);
  sum=clear*shine/alpha;
}

// The lacquer sees nearby tableware before it sees the distant French
// window. Intersect a reflected cone with the taper from foot to rim.
// All sizes follow the profiles in repas.js and repeat with roomCoordinates.
float turnedReturn(vec2 p,vec3 ray,float a,float b,float h,float fuzz){
  vec2 sweep=ray.xz;
  float slope=(b-a)/h*ray.y;
  float t=clamp((a*slope-dot(p,sweep))/max(.0001,dot(sweep,sweep)-slope*slope),0.,h/max(.015,ray.y));
  vec2 nearest=p+sweep*t;
  float sep=length(nearest)-a-slope*t;
  // For a steeper taper than the sightline the closest point is an end.
  float end=h/max(.015,ray.y);
  sep=min(sep,length(p+end*sweep)-b);
  float penumbra=.0016+min(t,end)*fuzz;
  return 1.-smoothstep(-penumbra,penumbra,sep);
}
void tableReturn(vec2 p,vec3 ray,float finish,inout vec3 glossy,inout vec3 body){
  vec2 dish=p+vec2(.99,.256),glass=p+vec2(.687,.186),coffee=p+vec2(.648,.696);
  float fuzz=.038+1.78*finish*finish;
  float fruit=turnedReturn(dish,ray,.082,.151,.091,fuzz);
  float cup=max(turnedReturn(coffee,ray,.039,.075,.016,fuzz),
                turnedReturn(coffee+.004,ray,.021,.035,.069,fuzz));
  float decanter=turnedReturn(glass,ray,.031,.036,.07,fuzz);
  vec3 ceramic=vec3(.156,.089,.037)+glossy*vec3(.094,.066,.042);
  glossy=mix(glossy,ceramic,max(fruit,cup)*.944);
  glossy=mix(glossy,glossy*vec3(.443,.097,.064)+vec3(.227,.008,.004),.91*decanter);
  // Sub-centimetre contact under the china is finer than the lighting
  // probes. The saucer shades a wider penumbra than the crystal foot.
  float d=length(dish),g=length(glass),c=length(coffee);
  float shadow=.63*(1.-smoothstep(.075,.098,d))+.284*(1.-smoothstep(.085,.183,d));
  shadow=max(shadow,.59*(1.-smoothstep(.038,.073,c))+.26*(1.-smoothstep(.062,.111,c)));
  shadow=max(shadow,.48*(1.-smoothstep(.029,.041,g))+.108*(1.-smoothstep(.035,.061,g)));
  body*=1.-shadow;
  glossy*=1.-.71*shadow;
}
`,
    x0 = (e, t, n) => new ae(yc - n, z1 + t, k0 + e),
    Kc = ([
        [e, t, n]
    ]) => new ae(-n, t, e).normalize(),
    Ga = Kc(k1[0]),
    d2 = Kc(k1[1]),
    m2 = Kc(k1[2]),
    V8 = `precision highp float;
precision highp int;
` + Hc + C8,
    B8 = "precision highp float; out vec4 result; void main(){result=vec4(0.);}",
    N8 = `precision highp float;
precision highp int;
` + Hc + `
out vec4 result;
void main(){
  if(cutCoverage(int(mat.x),st)<.36)discard;
  result=vec4(0.);
}`,
    E8 = Vs + d4 + Hc + J2 + zf + L4 + F8 + O8 + C2 + e3 + D8,
    _8 = Vs + A2 + `
#define HOUSE_AIR
` + hs.slice(0, hs.indexOf("void main()")) + J2 + zf + e3 + I8,
    kf = new Set(["wings", "cellar", "stage", "tape", "rig", "flats", "copies", "gantry", "cases", "backyard"]),
    qf = new Set(["salon", "stair", "landing", "upperShell", "bath", "laundry", "bedroom", "hall", "lounge", "pantry", "settee", "television", "table", "balcony"]),
    p2 = new Set([...qf, "service"]),
    U8 = [
        [41.92, k0 - 4.12, 54.14, k0 + 6.44],
        [14.73, k0 - 1.21, 43.27, k0 + 1.33],
        [33.96, k0 + .58, 36.22, k0 + 32.37]
    ],
    W8 = [
        [42.45, k0 - 3.95, 54.14, k0 + 6.48],
        [42.1, k0 + 6.32, 49.7, k0 + 32.47]
    ];

function G8(e, t, n) {
    const s = t.z > 12.26 && t.z < 14.54 && t.y < 3.04;
    if (e === "elbow") return !n && t.z > 12.9 && t.x < 2.7 && t.y < 2.78;
    if (e === "swing") return t.z > -4.62 && t.y < 3.18 && t.x < 4.77;
    if (e === "plant") return t.z > 12.9 && t.x < 4.94 && t.y < 2.74;
    if (e === "service") return !n && (s || t.z > -4.62 && t.y < 3.18 && t.x < 4.77 && t.z < 17.72);
    if (n) return !1;
    if (e === "return") return t.z > 8.08 || t.z > 5.68 && t.x > 1.06;
    if (t.z > 17.72 || t.z > 11.86 && t.y < 2 && t.x > 2.43 && t.x < 28.4) return !1;
    const a = t.x > 4.2 && t.x < 6.42 && t.z < 2.423,
        r = t.y > 3.046;
    return e === "side" && t.z > 5.686 && t.y > 2.65 || e === "cellar" && t.x > 33.4 ? !1 : e === "rig" ? r || t.z < 6.12 || t.x > 19.42 : e === "landing" || e === "upperShell" || e === "bedroom" || e === "bath" ? !r && !a && t.z > -4.48 ? !1 : e === "bedroom" || e === "bath" ? r && t.x < 6.28 && t.z < 6.42 : t.x < 9.4 : e === "salon" || e === "lounge" ? t.y < 3.25 || a : kf.has(e) ? t.x > 6.25 || t.y > 2.6 && t.z > -.82 || t.z > 7.47 && t.x > 1.09 : t.x > 9.4 ? !1 : e === "garden" || e === "neighbours" || e === "outside" || e === "backdrop" ? t.z < 2.3 || t.x < 2 && t.z < 17.72 : e === "laundry" || e === "pantry" ? t.y < 3.69 : !0
}

function Y8(e) {
    const t = new y1,
        n = new Z0,
        s = new Set;
    for (const a of e) {
        n.makeScale(2, 2, 2).setPosition(-1, -1, -1).multiply(a.matrix), t.setFromProjectionMatrix(n);
        for (const r of a.scene.children) t.intersectsObject(r) && s.add(r.geometry)
    }
    return Array.from(s, a => ({
        geometry: a,
        shadow: !0
    }))
}

function H8(e, t, n, s, a) {
    const r = K8(e, t, n, s, !!a);
    return a ? Df(r, a) : If(r)
}

function* K8(e, t, n, s, a) {
    const {
        renderer: r,
        compact: o,
        uniforms: i,
        streaming: c
    } = e, {
        textures: l
    } = n, f = Ya(x0(.67, 2.72, -1.21), Ga, 13.55, 11.9, o ? 2048 : 4096, r), h = Ya(x0(-.44, 2.045, 1.69), d2, 14.62, 10.27, o ? 1536 : 3584, r), d = Ya(x0(10, 4.62, -2), Ga, 57, 25.2, o ? 1536 : 3072, r), m = Ya(x0(.47, 2.71, -17.2), m2, 34, 27, o ? 832 : 2048, r), p = Ya(x0(-.73, 2.61, -4), Ga, 10.82, 8.32, o ? 640 : 1536, r), u = $8(o), v = A8(), b = Vr(Y2, [.29, .29], 0, .584), g = Vr([-2.261, 2.342].map(C => ({
        x: C,
        y: Gn,
        z: -2.677,
        nx: -Math.sign(C),
        nz: 0,
        w: 3.72,
        h: 3.04
    })), [.29, .29], .584, .416), x = .548, k = Vr(sh, [.562, .294, .144], 0, x, fl), S = Vr(K2, [.5, .5], x, 1 - x, fl), L = new x1, z = new x1, T = Nr();
    t.lamp = z;
    const P = {
            ...i,
            portalDay: R(1),
            fromOrbit: R(!1),
            nearVP: R(f.matrix),
            farVP: R(d.matrix),
            sideVP: R(h.matrix),
            clothVP: R(p.matrix),
            nearLight: R(f.texture),
            farLight: R(d.texture),
            sideLight: R(h.texture),
            flutter: R(p.texture),
            afternoon: R(Ga),
            sideKey: R(d2),
            wind: R(0),
            reel: R(0),
            hatch: R(0),
            serviceSwing: R(0),
            maintenance: R(0),
            levels: R(1),
            tracking: R(0),
            sequenceTime: R(0)
        },
        M = {
            ...P,
            diffuser: R(eh),
            fixturePower: R(th),
            streetVP: R(m.matrix),
            streetLight: R(m.texture),
            courtyard: R(m2),
            transport: R(l.get("transport") ?? null),
            developed: R(l.has("transport")),
            fabrics: R(l.get("surfaces")),
            relief: R(l.get("relief")),
            labels: R(l.get("print")),
            channel: R(l.get("channel")),
            recorded: R(!1),
            mirrored: R(!1),
            planeY: R(0),
            floorReflection: R(null),
            reflectVP: R(T.vp),
            sashLeft: R(b.left),
            sashRight: R(b.right),
            sashLeaf: R(k.leaf),
            sashSet: R(0),
            sinkLeft: R(S.left),
            sinkRight: R(S.right),
            westTiles: R(g.left),
            eastTiles: R(g.right),
            tileReflection: R(!1),
            vanityVP: R(u.vp),
            vanitySize: R(u.region),
            vanity: R(null),
            silvered: R(!1),
            hasMirror: R(!1),
            bounce: R(1),
            eyePoint: R(new ae)
        },
        j = R8(M, o),
        A = W1(_8, {
            ...P,
            steps: R(o ? 19 : 38),
            ao: R(!0)
        }),
        F = {
            ...M,
            fabrics: R(l.get("jardin")),
            relief: R(l.get("veines"))
        },
        V = new Map,
        _ = new j2,
        E = new y1,
        ee = new Z0;

    function U(C, D, De, N = !1) {
        const {
            geometry: Ve,
            part: He,
            actor: je,
            pass: Re
        } = D, G = Re === "glass" || Re === "grid" || Re === "voile", c0 = Re === "garden", Q0 = C === L && D.drawSpans, l0 = !N && (Re === "solid" || Re === "lit"), vt = je * 32 + (l0 ? 16 : 0) + (Q0 ? 8 : 0) + (c0 ? 4 : 0) + (N ? 2 : G ? 1 : 0);
        if (!V.has(vt)) {
            const f0 = N ? {} : G ? {
                PAVILLON_TRANSPARENT: 1
            } : {
                PAVILLON_OPAQUE: 1
            };
            l0 && (f0.OPAQUE_LENS = 1), V.set(vt, En(Br, N ? V8 : E8, {
                ...c0 ? F : M,
                motion: R(je)
            }, {
                defines: f0,
                side: Ca,
                transparent: G && !N,
                depthWrite: N || !G,
                forceSinglePass: !0
            }))
        }
        const Vt = new On(Ve, V.get(vt));
        if (C === L && !G && !o && He !== "return") {
            const f0 = vt + 4096;
            V.has(f0) || V.set(f0, En(Br, l0 ? B8 : N8, Vt.material.uniforms, {
                colorWrite: !1,
                side: Ca
            })), Vt.userData.prefill = V.get(f0)
        }
        Vt.name = He, Vt.position.copy(x0(...De)), Vt.rotation.y = -Math.PI / 2, Vt.updateMatrixWorld(), Vt.matrixAutoUpdate = !1, C === L && (!je && !G && x2(Vt), (je || Re === "glass") && (Vt.userData.trackMotion = !0), Vt.userData.bounds = Ve.boundingBox.clone().applyMatrix4(Vt.matrixWorld), Vt.frustumCulled = !1, Q0?.length > 1 ? L8(Vt, Q0) : je || M8(Vt, D.drawParts)), Vt.renderOrder = Re === "voile" ? 4 : Re === "grid" ? 2 : G ? 3 : Re === "cut" || c0 ? 1 : 0, C.add(Vt)
    }
    for (const C of t.batches) {
        yield;
        const {
            part: D,
            actor: De,
            pass: N
        } = C;
        c && Os(C.geometry);
        for (const Ve of C.offsets ?? [
                [0, 0, 0]
            ]) U(L, C, Ve), !(N === "glass" || N === "lit") && (U(z, C, Ve, !0), (D === "neighbours" || D === "garden") && U(m.scene, C, Ve, !0), !(De === 11 || D === "side" || D === "backyard" || D === "plant" || D === "swing" || D === "elbow") && (D === "backdrop" || D === "rig" || D === "outside" || D === "gantry" || (!C.offsets && (De === 1 || De === 2 || De === 3) ? (U(p.scene, C, Ve, !0), p2.has(D) && D !== "side" && U(h.scene, C, Ve, !0)) : ((qf.has(D) || D === "service" || D === "garden") && U(f.scene, C, Ve, !0), p2.has(D) && U(h.scene, C, Ve, !0), D !== "return" && D !== "service" && U(d.scene, C, Ve, !0)))))
    }
    const ge = new nn(x0(2.73, 3.16, 5.79), x0(3.96, 5.52, 5.5)),
        Je = new nn(x0(-3.48, .01, -4.48), x0(1.48, 6.12, -4.72)),
        de = new nn(x0(-.97, .005, 5.76), x0(.81, 2.32, 5.53)),
        et = new nn(x0(29.76, .001, 10.55), x0(32.26, 5.94, 8.32)),
        ut = new nn(x0(29.76, 3.47, 14.44), x0(32.26, 4.34, 10.47));

    function Ge(C, D, De, N = null, Ve = !1) {
        N && E.setFromProjectionMatrix(ee.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse));
        const He = N && D.x < 6.31 && D.z < 5.498 && !E.intersectsBox(ge),
            je = N && D.z > -4.464 && !E.intersectsBox(Je),
            Re = N && D.z < 5.45 && !E.intersectsBox(de),
            G = D.z < 15.1 && q4(D.x + k0, 1.1),
            c0 = N && D.y < 2.37 && D.z > 12.26 && (D.z < 14.44 || G) && D.x > 2.4 && (D.x < 29.97 || !E.intersectsBox(et) && !E.intersectsBox(ut)),
            Q0 = N && D.z > 6.12 && D.z < 16.86 && D.x < 1.14 && D.y < 2.48 && !E.intersectsBox(de);
        for (const l0 of C.children) {
            const vt = l0.name,
                {
                    bounds: Vt,
                    cells: f0
                } = l0.userData;
            l0.visible = (!c0 || vt === "return" || vt === "service") && G8(vt, D, De) && (!N || E.intersectsBox(Vt)) && !(Q0 && vt !== "service" && vt !== "plant" && vt !== "swing" && vt !== "elbow" && vt !== "return") && !(He && kf.has(vt) && vt !== "rig") && !(je && (vt === "neighbours" || vt === "backdrop" || vt === "garden") && D.x > -3.43 && D.z > -4.43) && !(Re && (vt === "service" || vt === "plant" || vt === "swing")) && (!f0 || (f0.batched ? Ve ? T8(l0, f0, E, M.mirrored.value ? M.planeY.value : -1 / 0) : f4(l0, f0, E, null, M.mirrored.value ? 1 : 0, M.planeY.value, null) : S8(l0, E.planes, M.mirrored.value ? M.planeY.value : -1 / 0)))
        }
    }
    let Oe;
    z.userData.prepare = C => {
        Ge(z, ri(C.position), C.position.x < 21.6);
        for (const D of z.children) D.name === "orbit" && (D.visible = C.position.x > 100)
    };
    const Ye = new nn,
        D0 = new nn;

    function Pn(C) {
        return D0.copy(C.geometry.boundingBox).applyMatrix4(C.matrixWorld).applyMatrix4(m.matrix)
    }
    for (const C of m.scene.children) C.material.uniforms.motion.value && Ye.union(Pn(C));
    const {
        width: Ot,
        height: we
    } = m.target;
    Ye.expandByVector(new ae(3 / Ot, 3 / we, 0));
    const Fe = Math.max(0, Math.floor(Ot * Ye.min.x)),
        Pe = Math.max(0, Math.floor(we * Ye.min.y)),
        Ke = new g1(Fe, Pe, Math.min(Ot, Math.ceil(Ot * Ye.max.x)) - Fe, Math.min(we, Math.ceil(we * Ye.max.y)) - Pe);
    Ye.min.z = -1 / 0, Ye.max.z = 1 / 0;
    const Rt = m.scene.children.filter(C => !Ye.intersectsBox(Pn(C))),
        mn = [f, h, d, m, p];
    let lo = 0,
        Go = -100,
        Yo = -100,
        Na = 1,
        Ho, ua, Ko, O;

    function Y(C) {
        const D = r.getRenderTarget(),
            De = r.autoClear,
            N = r.getActiveCubeFace(),
            Ve = r.getActiveMipmapLevel();
        try {
            r.autoClear = !0, C.render(r)
        } finally {
            r.setRenderTarget(D, N, Ve), r.autoClear = De
        }
    }

    function I() {
        return lo < mn.length && (Y(mn[lo]), lo++), lo >= mn.length
    }
    const H = o ? null : m4(r, L);

    function ie(C, D) {
        Ge(L, ri(C.position), !1, C);
        for (const De of L.children) De.name !== "return" && (De.visible = !1);
        M.eyePoint.value.copy(C.position), M.hasMirror.value = M.tileReflection.value = M.silvered.value = !1, M.sashSet.value = 0, r.autoClear = !0, r.setRenderTarget(D), M.fromOrbit.value = !0;
        try {
            r.render(L, C)
        } finally {
            M.fromOrbit.value = !1
        }
    }

    function ve(C, D, De, N, Ve, He, je) {
        const Re = t.orbit ? q8(C) : 0,
            {
                x: G,
                z: c0
            } = C.position;
        M.portalDay.value = 1 - fs.smoothstep(e.motion?.orbit?.night ?? 0, .16, .52);
        const Q0 = C.position.y < .41 && G > 30.8 && G < 39 && Math.abs(c0 - k0) < 1.19;
        t.orbit && (Re || Q0 || G > 33 && G < 44 && c0 > k0 + 1 && c0 < -50) && (Oe ??= ht.orbit = k8(e, n, t.orbit, z), Oe.warm.start()), ht.mist = Re === 2 ? Oe.mist : A, ht.sun = Re === 2 ? Oe.sun : Ga, Re === 2 ? (M.bounce.value = N.gi, e.set.prepareTorch(C, N, i.time.value, Ve, He), Oe.draw(C, D, De, N, !0, ie)) : (Oe && (!Re || G > 34.45) && Oe.rest(), Te(C, D, De, N, Ve, He, je), Re === 1 && Oe.draw(C, D, De, N, !1, ie))
    }

    function Te(C, D, De, N, Ve, He, je) {
        const Re = i.time.value,
            G = ri(C.position),
            c0 = N.reflectionMode !== "reference",
            Q0 = e.motion?.pavillon,
            l0 = Q0?.active ? Q0 : null;
        j.update(G, l0, N.still), M.maintenance.value = M4(G.x, G.y, G.z), M.wind.value = M.sequenceTime.value = l0?.time ?? Re, M.tracking.value = l0?.rewind || 0, M.levels.value = 1 - (l0?.stop || 0), M.reel.value = l0?.reel ?? Re * 3.016, M.hatch.value = e.motion?.hatch || 0;
        const vt = G.z - 15.82;
        if (Math.abs(vt) > 1.46 && (Na = Math.sign(vt)), M.serviceSwing.value = Na * (1 - fs.smoothstep(Math.abs(vt), .934, 1.46)), Q0 && (Q0.hatch = M.hatch.value, Q0.serviceSwing = M.serviceSwing.value), M.bounce.value = N.gi, A.uniforms.ao.value = N.ao, A.uniforms.steps.value = o ? 18 : N.quality === "low" ? 24 : 44, je || e.set.prepareTorch(C, N, Re, Ve, He), G.x < 7.2 && G.z < 9.1 && (He || Math.abs(Re - Go) > 1 / (o ? 20 : 42)) && (Y(p), Go = Re), Ke.z > 0 && Ke.w > 0 && !je && G.z < 2.08 && G.x < 4.84 && (He || Math.abs(M.wind.value - Yo) > 1 / (o ? 12 : 24)) && (E.setFromProjectionMatrix(ee.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse)), G.z < -4.46 || E.intersectsBox(Je))) {
            const At = m.target;
            At.scissor.copy(Ke), At.scissorTest = !0;
            for (const I0 of Rt) I0.visible = !1;
            try {
                Y(m)
            } finally {
                for (const I0 of Rt) I0.visible = !0;
                Fa(At)
            }
            Yo = M.wind.value
        }
        const Vt = r.autoClear;
        r.autoClear = !0, M.vanity.value = null, M.silvered.value = !1, M.sashSet.value = 0, M.tileReflection.value = !1, M.hasMirror.value = !1, M.floorReflection.value = null;
        const f0 = N.reflections && !je && G.y > Gn && G.z < .31 && G.x > -2.4 && G.x < 2.51,
            Mf = G.y < 2.7 && G.z > 5.35 && (G.x < 1.62 || Math.abs(G.z - 13.35) < 1.43),
            Lf = !je && G.x < 5.2 && G.z < 10.35 && G.z > -5.1 && (G.y < 3.04 || G.y > Gn + .025);
        if (N.reflections && G.y > .09 && (Mf || Lf)) {
            const At = De[0];
            Fa(At);
            const I0 = G.y > Gn ? z1 + Gn + .005 : z1;
            T.update(C, I0, !0, 1.069), _.makeEmpty();
            for (const fo of G.y > Gn ? W8 : U8) G1(fo, I0 - .026, T.vp, _), G1(fo, I0 + .026, T.vp, _);
            if (!_.isEmpty()) {
                const fo = !f0 && p4(N.reflectionMode) === "adaptive" && !N.still && !N.torch && !je && !M.hatch.value && (l0?.seconds ?? -1) < 0,
                    va = fo ? .125 : .121;
                f0 ? At.floorBudget?.begin(0) : At.floorBudget?.fit(_, va), Oi(T.camera, At, _, va), F2(T.camera, I0 + .008) && (M.planeY.value = I0, (!fo || He || !v.reuse(At, T, I0, e.frame, Re, N.gi, _)) && (M.eyePoint.value.copy(T.camera.position), M.mirrored.value = !0, r.setRenderTarget(At), Ge(L, G, je, T.camera, c0), H?.(T.camera, At), fr(r, L, T.camera, I0), r.autoClear = !0, M.mirrored.value = !1, fo && v.save(At, T, I0, e.frame, Re, N.gi)), M.floorReflection.value = At.texture, M.hasMirror.value = !0)
            }
        }
        const Zc = N.reflections && !je && !o && N.quality !== "low",
            ti = Zc && G.y < Gn && G.x < 6.36 && G.z < 17.72,
            F1 = Zc && f0 && G.z < -.76,
            Xc = F1 && G.z < -.83 && G.x > -2.245 && G.x < 2.33;
        if (Xc || g.invalidate(), F1 || b.invalidate(), ti || (k.invalidate(), S.invalidate()), f0 || ti) {
            const At = De[2],
                I0 = He || c0 && (Ho !== At || ua !== At.reflectionVersion || O || Ko !== N.gi),
                fo = Ea => Ge(L, G, je, Ea, c0),
                va = Ea => Ea.render(r, L, C, At, M.eyePoint.value, fo, Re, I0, N.torch, G),
                ni = F1 ? va(b) : ti ? Math.max(va(k), va(S)) : 0,
                oi = Xc ? va(g) : 0,
                Qc = f0 && u.render(r, L, C, At, M.eyePoint.value, fo, Math.max(ni, oi));
            if (Ho = At, ua = At.reflectionVersion, O = N.torch, Ko = N.gi, (ni || Qc || oi) && (M.vanity.value = At.texture), M.tileReflection.value = oi > 0, M.silvered.value = Qc, ni) {
                const Ea = F1 ? b : k;
                M.sashSet.value = F1 ? 94 : 96, M.sashLeft.value = Ea.left, M.sashRight.value = Ea.right
            }
        }
        Ge(L, G, je, C), r.setRenderTarget(D), r.autoClear = !je, M.eyePoint.value.copy(C.position), H?.(C, D), r.render(L, C), r.autoClear = Vt
    }
    let ce;

    function tt(C, D, De, N) {
        if (D.position.x > 100) return Oe?.drawMotion(C, De, N);
        ce ??= ol(L, Br, M), ce.draw(C, D, De)
    }

    function rt() {
        ce?.dispose(), Oe?.dispose(), j.dispose(), $2(L, z, ...mn.map(C => C.scene));
        for (const [C, D] of V) C >= 4096 && D.dispose();
        V.clear();
        for (const C of mn) C.dispose();
        A.material.dispose(), t.lamp = null
    }

    function qt({
        main: C,
        mirror: D,
        colored: De,
        settings: N
    }) {
        const Ve = H ? [...L.children, ...h4(L)] : L.children,
            He = [...mn.map(je => [je.target, je.scene.children]), [C, Ve],
                [De, [A.mesh]]
            ];
        return N.reflections && He.push([D[0], Ve]), N.torch && He.push([D[0], z.children.filter(je => je.name !== "orbit")]), N.advanced && (ce ??= ol(L, Br, M), He.push(ce.passes(e.vectors.field))), He
    }
    const ht = {
        orbit: Oe,
        sun: Ga,
        near: f,
        side: h,
        far: d,
        u: M,
        mist: A,
        prepare: I,
        draw: ve,
        drawMotion: tt,
        dispose: rt,
        passes: qt
    };
    try {
        if (s) !o && !a && (ht.prepare = l4(r, Y8(mn), I, 8 * 1024 * 1024));
        else
            for (; !I(););
    } catch (C) {
        throw rt(), C
    }
    return ht
}
const u2 = Object.assign({
        "./media/channel.webp": T4,
        "./media/jardin-s.webp": S4,
        "./media/jardin.webp": P4,
        "./media/print-s.webp": j4,
        "./media/print.webp": R4,
        "./media/relief-s.webp": Af,
        "./media/relief.webp": Rf,
        "./media/surfaces-s.webp": jf,
        "./media/surfaces.webp": Pf,
        "./media/transport.webp": A4,
        "./media/veines-s.webp": $4,
        "./media/veines.webp": C4
    }),
    Z8 = Object.assign({
        "./media/corners-s.bin": F4,
        "./media/corners.bin": D4
    });
async function X8(e, t) {
    const n = await fetch(e, {
        signal: t
    });
    if (!n.ok) throw Error("Missing Pavillon contact data");
    const s = n.body.pipeThrough(new DecompressionStream("gzip"));
    return new Response(s).arrayBuffer()
}
async function Q8(e, t) {
    const n = Z8[e ? "./media/corners-s.bin" : "./media/corners.bin"],
        s = n && typeof DecompressionStream < "u" ? X8(n, t) : null;
    s?.catch(() => {});
    let a;
    if (typeof Worker < "u") try {
        return k2(await v2(() => new Worker(new URL("" + new URL("pavillon.worker-Ck86Y5N0.js", import.meta.url).href, import.meta.url), {
            type: "module"
        }), {
            compact: e,
            waitForContact: !!s
        }, t, s))
    } catch (c) {
        Lo(t), a = c
    }
    const r = await s;
    Lo(t), a && console.info("Assembling Le Pavillon in this thread", a.message);
    const {
        buildPavillon: o
    } = await Ri(async () => {
        const {
            buildPavillon: c
        } = await import("./layout-JuyXiHcs.js");
        return {
            buildPavillon: c
        }
    }, __vite__mapDeps([19, 3, 4, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]), import.meta.url);
    Lo(t);
    const i = V2(o(e), r);
    return (await Ri(async () => {
        const {
            partition: c
        } = await import("./cells-B103x2QB.js");
        return {
            partition: c
        }
    }, __vite__mapDeps([20, 4, 1, 2, 5, 6, 7, 8, 16, 17, 3, 9, 10, 11, 12, 13, 14, 18]), import.meta.url)).partition(i)
}
async function J8(e, t, n, s = () => {}, a = null, r = !1) {
    const {
        signal: o
    } = n, i = new Map, c = Of(e, o), l = t && !r ? null : Vf(o, {
        parallel: !1
    }), f = Q8(t, o), h = H4(t, n, i, a);
    h.catch(d => n.abort(d)), f.catch(d => n.abort(d));
    try {
        const d = ["surfaces", "relief", "print", "channel", "jardin", "veines"];
        u2["./media/transport.webp"] && d.push("transport");
        const m = d.map(u => fetch(u2["./media/" + u + (t && u !== "channel" && u !== "transport" ? "-s" : "") + ".webp"], {
            signal: o
        }).then(v => {
            if (!v.ok) throw Error("Missing Le Pavillon surface " + u);
            return v.blob()
        }));
        for (const u of m) u.catch(() => {});
        for (const [u, v] of d.entries()) {
            const b = await m[u];
            Lo(o);
            const g = l && v !== "channel" ? await l.decode(b, !0) : null;
            Lo(o);
            const x = g ?? await createImageBitmap(b, {
                imageOrientation: "flipY",
                colorSpaceConversion: "none",
                premultiplyAlpha: "none"
            });
            if (v === "transport" && (x.width !== zc || x.height !== Q2)) throw x.close?.(), Error("Incorrect Pavillon transport dimensions");
            const k = g ? new Mr(g.data, g.width, g.height) : new uc(x);
            k.minFilter = v === "transport" ? lr : vc, k.magFilter = lr, k.generateMipmaps = v !== "transport", k.flipY = !1, k.needsUpdate = !0, k.name = "Pavillon " + v, k.anisotropy = v === "transport" ? 1 : t ? 3 : 8, k.onUpdate = () => {
                k.image = {
                    width: x.width,
                    height: x.height
                }, x.close?.(), k.onUpdate = null
            }, i.set(v, k), await c(k), s(.18 + .62 * (u + 1) / d.length)
        }
        const p = await f;
        return p.orbit = await h, p.blockers.push(...p.orbit.model.blockers), p.create = H8, s(.84), {
            model: p,
            assets: {
                textures: i
            }
        }
    } catch (d) {
        n.abort(d);
        for (const m of i.values()) m.onUpdate?.(), m.dispose();
        throw o.reason ?? d
    } finally {
        l?.close()
    }
}
const Au = Object.freeze(Object.defineProperty({
    __proto__: null,
    loadMaison: J8
}, Symbol.toStringTag, {
    value: "Module"
}));
export {
    zu as A, ku as B, qu as C, Mu as D, Lu as E, Su as F, fu as G, xu as H, vu as I, bu as J, Au as K, pu as a, du as b, Sc as c, sd as d, cd as e, Sa as f, ad as g, mu as h, hu as i, ld as j, uu as k, _i as l, W2 as m, lu as n, Ru as o, N2 as p, ju as q, wc as r, ah as s, Ns as t, _a as u, gu as v, yu as w, Tu as x, wu as y, Pu as z
};