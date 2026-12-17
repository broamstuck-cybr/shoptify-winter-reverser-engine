const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./prepare-D0Lnufef.js", "./span-transfer-eEsnlPBS.js", "./pool-Bq9Pi5Nt.js", "./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./acoustics-Dt6aS7Gy.js", "./textiles-C-hr_vtY.js", "./teaching-D_acCtQJ.js", "./index-CoKVkwCL.js", "./load-CSCIEYIz.js", "./batch-BPzNVgIu.js", "./iris-DwKJuJb9.js", "./plunge-parts-Cs7r2_Zx.js", "./cloth-streams-Dcm3VvdB.js", "./index-0xdNCxmd.css"]))) => i.map(i => d[i]);
import {
    I as E,
    J as h,
    _ as T
} from "./pool-Bq9Pi5Nt.js";
import {
    _ as M,
    a as x,
    b as C,
    c as V
} from "./surfaces-vkh-UNcs.js";
import "./engine-DGWLjpSb.js";
import {
    U as L,
    ap as W
} from "./index-CoKVkwCL.js";
import {
    h as j,
    L as H,
    G as I,
    d as B
} from "./span-transfer-eEsnlPBS.js";
import {
    restore as O
} from "./desktop-model-BJZS8uzA.js";
import {
    W as z,
    w as U,
    X as G,
    x as R,
    ab as P,
    aT as K,
    ac as Q,
    aQ as Y
} from "./geometry-DDkuJxGa.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";
import "./load-CSCIEYIz.js";
import "./teaching-D_acCtQJ.js";
import "./batch-BPzNVgIu.js";
import "./iris-DwKJuJb9.js";
import "./plunge-parts-Cs7r2_Zx.js";
import "./cloth-streams-Dcm3VvdB.js";
const J = "aec44278d721a7f0",
    X = [188, 228, 140],
    $ = [3584, 4096],
    q = [1008, 1792],
    v = {
        version: J,
        volume: X,
        deck: $,
        reflection: q
    };

function N(r) {
    const t = n => "./deluge/gi/" + n + ".bin.gz?v=" + v.version,
        e = {
            corners: t(r ? "corners-s" : "corners"),
            ambient: t("ambient"),
            deck: t("deck")
        };
    return v.reflection && (e.reflection = t("reflection")), e
}

function Z(r) {
    const {
        width: t,
        height: e,
        depth: n
    } = r.image;
    r.image = {
        width: t,
        height: e,
        depth: n
    }, r.onUpdate = null
}
async function ee(r, t) {
    const e = {
        delugeBaked: {
            value: !1
        },
        delugeField: {
            value: null
        },
        delugeDeck: {
            value: null
        },
        delugeHasReflection: {
            value: !1
        },
        delugeAtlas: {
            value: null
        }
    };
    async function n(l, d, c, o, a = !1) {
        const f = await r(l),
            [m, s, p] = o;
        if (f.length !== (a ? 1 : 4) * m * s * (p ?? 1)) throw Error("Incorrect Déluge " + l + " size");
        const i = p ? new z(f, m, s, p) : new U(f, m, s);
        a && (i.format = G), i.name = "Le Déluge · " + c, i.minFilter = i.magFilter = R, i.generateMipmaps = !1, i.unpackAlignment = 1, i.needsUpdate = !0, i.onUpdate = Z, e[d].value = i, await t(d, i)
    }
    return await n("ambient", "delugeField", "atrium irradiance", v.volume), await n("deck", "delugeDeck", "tile contact", v.deck, !0), v.reflection && (await n("reflection", "delugeAtlas", "reflets des vitrines", v.reflection), e.delugeHasReflection.value = !0), e.delugeBaked.value = !0, e
}
const te = Object.assign({
    "../maison/media/relief-s.webp": V,
    "../maison/media/relief.webp": C,
    "../maison/media/surfaces-s.webp": x,
    "../maison/media/surfaces.webp": M
});

function re(r) {
    const t = n => te["../maison/media/" + n + (r ? "-s" : "") + ".webp"],
        e = r ? "./mobile/textures/marees/" : "./marees/";
    return [
        ["cloudDome", e + "cloud-vault.webp", !0],
        ["cloudVeil", e + "low-scud.webp", !1],
        ["surfaces", t("surfaces"), !1],
        ["relief", t("relief"), !1],
        ["storePrint", "./deluge/shops.webp", !0],
        ["deckPrint", "./deluge/deck.webp", !0],
        ["marketPrint", "./deluge/grocer.webp", !0],
        ["gamePrint", "./nocturne/arcade-prints.webp", !0]
    ]
}
async function ae(r, t) {
    const e = await fetch(r, {
        signal: t
    });
    if (!e.ok) throw Error("Missing Déluge asset " + r);
    return e.blob()
}

function A(r, t) {
    const {
        signal: e
    } = t, n = re(r), l = new Map, d = {
        ...N(r),
        plunge: "./deluge/plunge.bin.gz?v=1"
    }, c = s => t.abort(s);
    for (const [s, p] of [...n, ...Object.entries(d)]) {
        const i = ae(p, e);
        i.catch(c), l.set(s, i)
    }

    function o(s) {
        const p = l.get(s);
        return l.delete(s), p
    }
    let a;

    function f() {
        return a || (a = E(() => new Worker(new URL("" + new URL("hall.worker-CPWcEPd_.js", import.meta.url).href, import.meta.url), {
            type: "module"
        }), {
            compact: r
        }, e, o("corners") ?? Promise.resolve(null)).then(s => {
            if (s.error) throw Error(s.error);
            return s
        }), a.catch(c)), a
    }
    async function m(s) {
        const p = await o(s),
            i = await E(() => new Worker(new URL("" + new URL("fields.worker-KVivpV5C.js", import.meta.url).href, import.meta.url), {
                type: "module"
            }), {
                file: s,
                blob: p
            }, e);
        if (i.error) throw Error(i.error);
        return i.data
    }
    return {
        controller: t,
        pages: n,
        take: o,
        assemble: f,
        read: m
    }
}

function ye(r, t) {
    if (t.aborted) return;
    const e = new AbortController;
    let n = A(r, e);
    const l = () => e.abort(t.reason),
        d = () => {
            t.removeEventListener("abort", l), n = null
        };
    return t.addEventListener("abort", l, {
        once: !0
    }), e.signal.addEventListener("abort", d, {
        once: !0
    }), r || n.assemble(), {
        claim(c, o) {
            if (!n) return;
            if (c !== r) {
                e.abort();
                return
            }
            const a = n;
            d();
            const f = () => e.abort(o.reason);
            return o.addEventListener("abort", f, {
                once: !0
            }), a.detach = () => o.removeEventListener("abort", f), a
        }
    }
}

function ne(r) {
    const {
        width: t,
        height: e
    } = r.image;
    r.image.close?.(), r.image = {
        width: t,
        height: e
    }, r.onUpdate = null
}
async function oe(r, t, e, n, l, d) {
    const c = await r?.decode(t, !0);
    h(d);
    const o = c ?? await createImageBitmap(t, {
        imageOrientation: "flipY",
        colorSpaceConversion: "none",
        premultiplyAlpha: "none"
    });
    d.aborted && (o.close?.(), h(d));
    const a = c ? new U(o.data, o.width, o.height) : new K(o);
    return a.flipY = !1, a.minFilter = Q, a.magFilter = R, a.generateMipmaps = !0, a.anisotropy = n ? 3 : 8, l && (a.colorSpace = Y), a.name = "Le Déluge · " + e.split("/").pop(), a.needsUpdate = !0, a.onUpdate = ne, a
}

function se(r) {
    const t = O(r);
    for (const e of t.batches) e.surface && (W(e.geometry, e.surface), delete e.surface);
    for (; t.batches.at(-1)?.effect;) {
        const {
            effect: e,
            geometry: n,
            drawSpans: l
        } = t.batches.pop();
        t[e] = e === "water" ? {
            geometry: n,
            cells: l
        } : n
    }
    return t
}
async function Le(r, t = null, e = new AbortController, n = () => {}, l = null, d) {
    h(e.signal);
    const c = d?.claim(r, e.signal) ?? A(r, e),
        {
            signal: o
        } = c.controller,
        a = new Map,
        f = l && j(l, o),
        m = H(o, {
            parallel: !1
        }),
        s = async (u, g) => {
            a.set(u, g), f && await f(g), h(o)
        }, p = c.assemble().then(se), i = async () => {
            const u = await ee(c.read, s),
                g = await c.read("plunge");
            return {
                bounce: u,
                plunge: g.buffer
            }
        }, F = async () => {
            const u = {};
            for (const [g, [b, y, _]] of c.pages.entries()) {
                const k = await c.take(b);
                h(o);
                const w = await oe(m, k, y, r, _, o);
                (b === "cloudDome" || b === "cloudVeil") && (w.wrapS = P), b === "cloudVeil" && (w.wrapT = P), u[b] = L(w), await s(b, w), n(.14 + .68 * (g + 1) / c.pages.length)
            }
            return u
        }, S = l?.device && T(() => import("./prepare-D0Lnufef.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]), import.meta.url).then(u => u.prepareKernels(l.device, o)), D = [p, i(), F(), t ?? I(!1), S];
    try {
        const [u, {
            bounce: g,
            plunge: b
        }, y, _, k] = await Promise.all(D);
        h(o), u.plunge = b;
        const w = {
            ...g,
            ...y,
            noiseMap: L(_.noise),
            opticsTable: L(_.optics)
        };
        return t ? {
            model: u,
            uniforms: w,
            textures: a,
            kernels: k
        } : {
            model: u,
            uniforms: w,
            kernels: k
        }
    } catch (u) {
        throw e.abort(o.reason ?? u), await Promise.allSettled(D), B({
            textures: a
        }), e.signal.reason ?? u
    } finally {
        m?.close(), c.detach?.()
    }
}
export {
    Le as loadHall, ye as preloadHall, se as restoreHall
};