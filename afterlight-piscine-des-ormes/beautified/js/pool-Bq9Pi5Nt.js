const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./desktop-model-BJZS8uzA.js", "./span-transfer-eEsnlPBS.js", "./acoustics-Dt6aS7Gy.js", "./teaching-D_acCtQJ.js", "./textiles-C-hr_vtY.js"]))) => i.map(i => d[i]);
import {
    R as I3
} from "./engine-DGWLjpSb.js";
import {
    V as o0,
    I as Oc,
    F as An,
    a as at,
    b as p1,
    c as Io,
    S as Cc,
    C as on,
    d as L0,
    e as Uc,
    B as Re,
    G as t1,
    P as S1,
    T as Bt,
    f as bs,
    g as p2,
    h as hs,
    i as I0,
    j as U1,
    k as Y3,
    l as v0,
    m as G1,
    E as ln,
    n as $2,
    o as Rc,
    L as un,
    p as o1,
    q as Et,
    D as _t,
    Q as Sn,
    r as ms,
    s as Fe,
    t as P3,
    u as c2,
    U as Fc
} from "./geometry-DDkuJxGa.js";
import {
    p as _c
} from "./acoustics-Dt6aS7Gy.js";
import {
    d as Nc
} from "./textiles-C-hr_vtY.js";
const Zc = "modulepreload",
    Wc = function(n, o) {
        return new URL(n, o).href
    },
    gs = {},
    _e = function(o, t, s) {
        let x = Promise.resolve();
        if (t && t.length > 0) {
            let e = function(r) {
                return Promise.all(r.map(c => Promise.resolve(c).then(a => ({
                    status: "fulfilled",
                    value: a
                }), a => ({
                    status: "rejected",
                    reason: a
                }))))
            };
            const l = document.getElementsByTagName("link"),
                u = document.querySelector("meta[property=csp-nonce]"),
                f = u?.nonce || u?.getAttribute("nonce");
            x = e(t.map(r => {
                if (r = Wc(r, s), r in gs) return;
                gs[r] = !0;
                const c = r.endsWith(".css"),
                    a = c ? '[rel="stylesheet"]' : "";
                if (s)
                    for (let p = l.length - 1; p >= 0; p--) {
                        const b = l[p];
                        if (b.href === r && (!c || b.rel === "stylesheet")) return
                    } else if (document.querySelector(`link[href="${r}"]${a}`)) return;
                const d = document.createElement("link");
                if (d.rel = c ? "stylesheet" : Zc, c || (d.as = "script"), d.crossOrigin = "", d.href = r, f && d.setAttribute("nonce", f), document.head.appendChild(d), c) return new Promise((p, b) => {
                    d.addEventListener("load", p), d.addEventListener("error", () => b(new Error(`Unable to preload CSS for ${r}`)))
                })
            }))
        }

        function i(l) {
            const u = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (u.payload = l, window.dispatchEvent(u), !u.defaultPrevented) throw l
        }
        return x.then(l => {
            for (const u of l || []) u.status === "rejected" && i(u.reason);
            return o().catch(i)
        })
    },
    S7 = new o0(-.873, .29, -.405).normalize(),
    j7 = {
        x: -3.18,
        y: 1.58,
        z: 15.28,
        yaw: .412,
        pitch: -.089
    };

function nn(n) {
    if (n?.aborted) throw n.reason ?? new DOMException("Canceled wing", "AbortError")
}
async function L3(n, o, t, s, x) {
    nn(t);
    const i = n();
    let l = !0,
        u;
    try {
        return await new Promise((f, e) => {
            u = () => e(t.reason ?? new DOMException("Canceled wing", "AbortError")), t?.addEventListener("abort", u, {
                once: !0
            }), i.onmessage = ({
                data: r
            }) => {
                x && r.surfaces ? x(r.surfaces) : f(r)
            }, i.onmessageerror = () => e(Error("Could not transfer desktop geometry")), i.onerror = r => {
                r.preventDefault?.(), e(r.error ?? Error(r.message || "Desktop assembly failed"))
            }, i.postMessage(o), s && s.then(r => {
                l && i.postMessage({
                    contacts: r
                })
            }).catch(e)
        })
    } finally {
        l = !1, t?.removeEventListener("abort", u), i.terminate()
    }
}

function G2(n) {
    if (!n) throw Error("Invalid mobile mesh")
}

function kc({
    metadata: n,
    batches: o,
    meshes: t,
    attributes: s,
    hardwareStart: x
}) {
    for (let i = 0; i < s.length; i++) {
        const [l, u, f, e, r, c] = s[i], a = c ? new Oc(l, u, f) : e ? new An(l.buffer, u, f) : new at(l, u, f);
        r && ([a.name, a.usage, a.gpuType] = r), s[i] = a
    }
    for (let i = 0; i < t.length; i++) {
        const l = t[i],
            u = new p1;
        for (const [f, e] of Object.entries(l.a)) G2(s[e]?.isBufferAttribute), u.setAttribute(f, s[e]);
        l.i !== void 0 && (G2(s[l.i]?.isBufferAttribute), u.setIndex(s[l.i])), l.box && (u.boundingBox = new Io, l.box.length && (u.boundingBox.min.fromArray(l.box), u.boundingBox.max.fromArray(l.box, 3))), l.sphere && (u.boundingSphere = new Cc, u.boundingSphere.center.fromArray(l.sphere), u.boundingSphere.radius = l.sphere[3]), l.range && u.setDrawRange(l.range[0], l.range[1] ?? 1 / 0), l.groups && (u.groups = l.groups), l.name && (u.name = l.name), l.userData && (u.userData = l.userData), t[i] = u
    }
    for (const i of o) G2(t[i.geometry]?.isBufferGeometry), i.geometry = t[i.geometry];
    return x !== void 0 && (n.hardware = o.splice(x)), n.batches = o, n
}
const Ne = 2,
    b2 = 65536,
    Ze = 2,
    h2 = 4,
    m2 = {
        u8: Uint8Array,
        i8: Int8Array,
        c8: Uint8ClampedArray,
        u16: Uint16Array,
        i16: Int16Array,
        f16: Uint16Array,
        u32: Uint32Array,
        i32: Int32Array,
        f32: Float32Array,
        f64: Float64Array
    };

function We(n) {
    const o = Math.min(4, n.BYTES_PER_ELEMENT),
        t = o === 1 ? Uint8Array : o === 2 ? Uint16Array : Uint32Array;
    return new t(n.buffer, n.byteOffset, n.byteLength / o)
}

function Gc(n, o, t, s, x) {
    const i = o.BYTES_PER_ELEMENT;
    for (let l = 0; l < x; l++) {
        const u = l * s * i;
        let f = 0;
        for (let e = 0, r = t + l; e < s; e++, r += x) {
            let c = n[u + e];
            i >= 2 && (c |= n[u + s + e] << 8), i === 4 && (c |= n[u + 2 * s + e] << 16 | n[u + 3 * s + e] << 24), f = f + (c >>> 1 ^ -(c & 1)) | 0, o[r] = f
        }
    }
}

function c1(n, o = "Invalid mobile mesh") {
    if (!n) throw new Error(o)
}
async function* H2(n, o) {
    let t = !1;
    try {
        let s = o ?? await n.read();
        for (; !s.done;) s.value.length && (yield s.value), s = await n.read();
        t = !0
    } finally {
        t || await n.cancel().catch(() => {}), n.releaseLock()
    }
}

function Hc(n) {
    const o = new Uint32Array(256);
    for (let s = 0; s < 256; s++) {
        let x = s;
        for (let i = 0; i < 8; i++) x = x >>> 1 ^ (x & 1 ? 3988292384 : 0);
        o[s] = x
    }
    let t = -1;
    for (let s = 0; s < n.length; s++) t = t >>> 8 ^ o[(t ^ n[s]) & 255];
    return ~t >>> 0
}
async function* Qc(n, o, t) {
    const s = n.body?.getReader();
    let x = s ? await s.read() : {
        value: new Uint8Array(await n.arrayBuffer()),
        done: !1
    };
    for (; s && !x.done && !x.value.length;) x = await s.read();
    if (x.done || !x.value.length) throw s?.releaseLock(), Error("Empty mobile mesh packet");
    if (x.value[0] !== 31) {
        s ? yield* H2(s, x): yield x.value;
        return
    }
    let i;
    if (s && typeof DecompressionStream == "function") try {
        i = new DecompressionStream("gzip")
    } catch {}
    if (i) {
        const c = new ReadableStream({
            start(a) {
                a.enqueue(x.value), x = null
            },
            async pull(a) {
                const {
                    value: d,
                    done: p
                } = await s.read();
                p ? a.close() : a.enqueue(d)
            },
            cancel(a) {
                return s.cancel(a)
            }
        }).pipeThrough(i).getReader();
        try {
            yield* H2(c)
        } finally {
            s.releaseLock()
        }
        return
    }
    const {
        gunzipSync: l
    } = await _e(async () => {
        const {
            gunzipSync: r
        } = await import("./engine-DGWLjpSb.js").then(c => c.f);
        return {
            gunzipSync: r
        }
    }, __vite__mapDeps([0, 1]), import.meta.url);
    let u = x.value;
    if (s) {
        t.packed ??= new Uint8Array(t.inputSize), u = t.packed.subarray(0, o.bytes);
        let r = 0;
        for await (const c of H2(s, x)) u.set(c, r), r += c.length;
        c1(r === u.length, "Short mobile mesh gzip")
    }
    c1(u.length === o.bytes && u.length >= 18, "Short mobile mesh gzip");
    const f = new DataView(u.buffer, u.byteOffset + u.length - 8, 8);
    c1(f.getUint32(4, !0) === o.raw + 4, "Incorrect mobile mesh packet size"), t.raw ??= new Uint8Array(t.outputSize);
    const e = l(u, {
        out: t.raw.subarray(0, o.raw + 4)
    });
    c1(f.getUint32(0, !0) === Hc(e), "Incorrect mobile mesh checksum"), yield e
}

function X3(n) {
    c1(/^mesh-[a-f0-9]{20}\.bin\.gz$/.test(n.file)), c1(Number.isInteger(n.bytes) && n.bytes > 0 && n.bytes < 4 * 1024 * 1024), c1(Number.isInteger(n.raw) && n.raw > 0 && n.raw + 4 < 8 * 1024 * 1024)
}
async function* Jc(n, {
    chunks: o,
    version: t
}, s, x) {
    const i = {
        inputSize: 0,
        outputSize: 0
    };
    for (const r of o) X3(r), i.inputSize = Math.max(i.inputSize, r.bytes), i.outputSize = Math.max(i.outputSize, r.raw + 4);
    const l = new AbortController,
        u = () => l.abort();
    s?.aborted ? u() : s?.addEventListener("abort", u, {
        once: !0
    });

    function f(r) {
        if (r === o.length) return null;
        o[r].file;
        const c = fetch(n + o[r].file, {
            signal: l.signal
        });
        return c.catch(() => {}), c
    }
    let e = f(0);
    try {
        for (let r = 0; r < o.length; r++) {
            const c = o[r],
                a = await e;
            c1(a.ok, "Missing mobile mesh packet " + c.file), e = f(r + 1);
            const d = [65, 76, t, r & 255];
            let p = 0;
            for await (const b of Qc(a, c, i)) {
                let h = 0;
                for (; p < 4 && h < b.length;) c1(b[h++] === d[p++], "Incorrect mobile mesh packet");
                p += b.length - h, c1(p <= c.raw + 4, "Oversized mobile mesh packet"), h < b.length && (yield b.subarray(h))
            }
            c1(p === c.raw + 4, "Short mobile mesh packet")
        }
    } finally {
        s?.removeEventListener("abort", u), e && l.abort()
    }
}

function Kc(n) {
    let o = new Uint8Array(0),
        t = 0;
    return {
        async read(s, x) {
            let i = 0;
            for (; i < x;) {
                if (t === o.length) {
                    o = null;
                    const u = await n.next();
                    c1(!u.done, "Truncated mobile geometry"), o = u.value, t = 0
                }
                const l = Math.min(x - i, o.length - t);
                s.set(l === o.length ? o : o.subarray(t, t + l), i), t += l, i += l
            }
        },
        async json(s) {
            const x = new Uint8Array(s);
            return await this.read(x, s), JSON.parse(new TextDecoder().decode(x))
        },
        async finish() {
            c1(t === o.length && (await n.next()).done, "Trailing mobile geometry")
        }
    }
}
async function $3(n, o, t) {
    c1(typeof n == "string" && /^[a-z0-9_-]+$/i.test(n), "Invalid wing name");
    const s = t + n + "/",
        x = await fetch(s + "manifest.json", {
            cache: "no-cache",
            signal: o
        });
    c1(x.ok, "Missing mobile mesh for " + n);
    const i = await x.json();
    return c1((i.version === Ne || i.version === 1) && i.name === n, "Incorrect mobile mesh version for " + n), c1(i.headerBytes > 0 && i.headerBytes <= 32 * 1024 * 1024), c1(i.chunks.reduce((l, u) => l + u.raw, 0) === i.headerBytes + (i.streamBytes ?? i.geometryBytes)), i
}
async function t4(n, o, t = () => !1) {
    const s = "./mobile/",
        x = await $3(n, o, s),
        i = new Map;
    let l = 6 * 1024 * 1024;
    for (const u of x.chunks) {
        if (X3(u), t() || u.bytes > l || i.size >= 4) break;
        const f = await fetch(s + n + "/" + u.file, {
                signal: o,
                priority: "low"
            }),
            e = f.headers.get("content-length");
        if (!f.ok || f.headers.get("content-encoding") || e !== null && Number(e) !== u.bytes) {
            await f.body?.cancel();
            break
        }
        const r = await f.blob();
        if (r.size !== u.bytes) break;
        i.set(u.file, r), l -= r.size
    }
    return i
}
async function he(n, o, t = "./mobile/", s) {
    const x = await $3(n, o, t),
        i = Jc(t + n + "/", x, o),
        l = Kc(i);
    try {
        const {
            metadata: u,
            batches: f,
            meshes: e,
            attributes: r
        } = await l.json(x.headerBytes), c = new Uint8Array(b2);
        let a = x.geometryBytes;
        for (let d = 0; d < r.length; d++) {
            const [p, b, h, m, w] = r[d], g = m2[p], y = !!(m & 1);
            c1(Object.hasOwn(m2, p) && Number.isInteger(b) && b > 0 && b <= 16), c1(Number.isInteger(m) && m >= 0 && m <= 5);
            const M = b * g.BYTES_PER_ELEMENT;
            c1(Number.isSafeInteger(h) && h >= 0 && h * M <= a), a -= h * M;
            const z = h * b,
                v = new g(z);
            if (m & Ze) c1(g.BYTES_PER_ELEMENT === 1), await l.read(new Uint8Array(v.buffer), z);
            else {
                const A = We(v),
                    j = M / A.BYTES_PER_ELEMENT,
                    S = m & h2 ? 1 : h,
                    T = Math.floor(b2 / M);
                for (let V = 0; V < S; V += T) {
                    const I = Math.min(T, S - V);
                    await l.read(c, I * M), Gc(c, A, V * j, I, j)
                }
                if (m & h2)
                    for (let V = j; V < A.length; V *= 2) A.copyWithin(V, 0, V)
            }
            r[d] = [v, b, y, p === "f16", w]
        }
        return c1(!a && f.length === x.batchCount), await l.finish(), {
            metadata: u,
            batches: f,
            meshes: e,
            attributes: r
        }
    } finally {
        await i.return()
    }
}
const T7 = Object.freeze(Object.defineProperty({
    __proto__: null,
    blockBytes: b2,
    constant: h2,
    decodeWing: he,
    direct: Ze,
    meshTypes: m2,
    meshVersion: Ne,
    meshWords: We,
    previewWing: t4
}, Symbol.toStringTag, {
    value: "Module"
}));
async function o4(n, o, t) {
    if (nn(o), typeof document > "u" || typeof Worker > "u") return he(n, o);
    const s = new URL("./mobile/", document.baseURI).href;
    let x;
    try {
        x = await L3(() => new Worker(new URL("" + new URL("mobile.worker-D3roLPMd.js", import.meta.url).href, import.meta.url), {
            type: "module"
        }), {
            name: n,
            root: s,
            prepare: t
        }, o)
    } catch {
        return nn(o), he(n, o)
    }
    if (x.error) throw Error(x.error);
    return x
}
async function n4(n, o, t) {
    const s = await o4(n, o, t);
    if (nn(o), s.clothData) {
        const {
            restore: x
        } = await _e(async () => {
            const {
                restore: i
            } = await import("./desktop-model-BJZS8uzA.js");
            return {
                restore: i
            }
        }, __vite__mapDeps([2, 0, 1, 3, 4, 5, 6]), import.meta.url);
        return nn(o), x(s)
    }
    return kc(s)
}
let ws = Promise.resolve();
const Kn = new Map;

function q3(n, {
    signal: o,
    prepare: t = !1
} = {}) {
    const s = t ? n + "-prepared" : n,
        x = Kn.get(s);
    if (x && x.signal === o) return x.load;
    const i = ws.then(() => n4(n, o, t));
    Kn.set(s, {
        load: i,
        signal: o
    });
    const l = () => {
        Kn.get(s)?.load === i && Kn.delete(s)
    };
    return ws = i.then(l, l), i
}
const D7 = Object.freeze(Object.defineProperty({
    __proto__: null,
    blockBytes: b2,
    constant: h2,
    direct: Ze,
    meshTypes: m2,
    meshVersion: Ne,
    meshWords: We,
    readWing: q3
}, Symbol.toStringTag, {
    value: "Module"
}));
async function V7(n, o, t = !1) {
    const s = await q3("ruins", {
        signal: o,
        prepare: t
    });
    if (s.clothData) return s;
    for (const x of s.atlas.charts)
        for (const i of ["origin", "normal", "u", "v"]) x[i] = new o0().copy(x[i]);
    for (const x of s.batches)
        if (x.ranges)
            for (const i of x.ranges) {
                const l = i.box;
                i.box = new Io(new o0().fromArray(l), new o0().fromArray(l, 3))
            }
    return s
}
async function I7(n = !1, o) {
    try {
        return await L3(() => new Worker(new URL("" + new URL("scree.worker-BmB8TvoV.js", import.meta.url).href, import.meta.url), {
            type: "module"
        }), n, o)
    } catch {
        return nn(o), (await _e(async () => {
            const {
                buildScree: t
            } = await Promise.resolve().then(() => Nr);
            return {
                buildScree: t
            }
        }, void 0, import.meta.url)).buildScree(n)
    }
}
const Y7 = {
        size: [92, 52, 173],
        corner: [-14.95, -2.91, -31.9],
        spacing: .29
    },
    P7 = [15.8, 8.29, 3.48],
    L7 = [
        [-6.5, -.51, -9],
        [-6.5, -.51, -3],
        [-6.5, -.51, 3],
        [-6.5, -.51, 9],
        [-5.1, 2.14, -12],
        [-5.1, 2.14, -4],
        [-5.1, 2.14, 4],
        [-5.1, 2.14, 12],
        [2.28, 5.97, -.6],
        [7.6, 1.66, -7],
        [7.6, 1.66, 0],
        [7.6, 1.66, 7],
        [-6.45, 1.62, -21.24],
        [-6.49, 1.62, -28.27],
        [-10.84, 1.7, -20.56],
        [-10.84, 1.7, -28.54],
        [.36, 1.64, -21.28],
        [.1, 1.67, -29.17],
        [-17.2, 2.32, -1.69],
        [12.15, 2.38, .22]
    ],
    X7 = {
        size: [128, 32, 112],
        corner: [-38.5, -1.394, -35.9],
        spacing: .52
    },
    $7 = [{
        x: -14.8,
        z: -18.5,
        width: 22.3,
        length: 37,
        density: 19
    }, {
        x: 25.5,
        z: -12,
        width: 15.05,
        length: 24,
        density: 13
    }];

function e4(n) {
    return n.batches.filter(o => o.shadow && !o.wet && !o.material.alphaTest && !o.material.name.startsWith("pane") && !o.material.name.startsWith("yardLeaf"))
}

function s4(n) {
    const o = n.geometry.attributes.position,
        t = [n.material.name, n.material.side, n.outside, o.count, n.geometry.index.count].join("/");
    let s = 2166136261;
    const x = i => {
        s = Math.imul(s ^ i, 16777619)
    };
    for (let i = 0; i < t.length; i++) x(t.charCodeAt(i));
    for (let i = 0; i < o.count; i += Math.max(1, Math.floor(o.count / 23))) x(Math.round(o.getX(i) * 32)), x(Math.round(o.getZ(i) * 32));
    return s >>> 0
}

function q7(n, o) {
    const t = new DataView(o),
        s = new Uint8Array(o),
        x = e4(n);
    if (t.getUint32(0, !0) !== x.length) return !1;
    let i = 4;
    for (const l of x) {
        const u = l.geometry.attributes.position.count;
        if (i + 8 + u > s.length || t.getUint32(i, !0) !== s4(l) || t.getUint32(i + 4, !0) !== u) return !1;
        i += 8 + u
    }
    if (i !== s.length) return !1;
    i = 4;
    for (const l of x) {
        i += 8;
        const u = l.geometry.attributes.lightData.array;
        for (let f = 0; f < u.length; f += 3) {
            const e = s[i++];
            u[f] >= 0 || (u[f] = -1 - (e & 15) / 15, u[f + 1] = (e >>> 4) / 15)
        }
    }
    return !0
}
const ys = {
    ivory: [1.5, .34, 0, .51],
    lagoon: [1.65, .31, 0, .62],
    screed: [1.85, .94, 0, .92],
    scum: [1.7, .52, 0, .75],
    deck: [1.85, .65, 0, .71],
    plaster: [3.8, .91, 0, .74],
    damaged: [4.1, .95, 0, .91],
    floor: [3.2, .79, 0, 1],
    concrete: [2.5, .88, 0, .79],
    ceiling: [4.2, .93, 0, .88],
    paint: [1.95, .77, 0, .8],
    brick: [2.36, .91, 0, 1],
    tile: [1.8, .33, 0, .6],
    dirt: [2, .96, 0, 1.12],
    wood: [1.55, .87, 0, .75],
    iron: [1.15, .59, .63, .53],
    rust: [1.35, .86, .27, .87],
    fabric: [1.35, .92, 0, .6],
    paper: [.63, .78, 0, .26]
};

function Nn(n) {
    let o = n >>> 0;
    return () => {
        o = o + 1831565813 | 0;
        let t = Math.imul(o ^ o >>> 15, 1 | o);
        return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296
    }
}

function c4(n, o, t) {
    const s = new Re(n, o, t),
        {
            uv: x
        } = s.attributes;
    for (let i = 0; i < 24; i++) x.setXY(i, x.getX(i) * (i < 8 ? t : n), x.getY(i) * (i >= 8 && i < 16 ? t : o));
    return s
}

function B7() {
    const n = new Map,
        o = new Map,
        t = new Map,
        s = [];

    function x(e, r = 16777215, c = {}) {
        const a = e + ":" + r + ":" + JSON.stringify(c);
        if (n.has(a)) return n.get(a);
        let [d, p, b, h] = ys[e] ?? ({
            matte: [1, .88, 0, .17],
            metal: [1, .41, .81, .16],
            glass: [1, .18, .05, .05],
            gloss: [1, .2, .04, .05],
            plastic: [1, .48, .03, .13]
        } [e] || [1, .84, 0, .1]);
        const m = new Uc({
            name: e,
            color: r,
            roughness: c.roughness ?? p,
            metalness: c.metalness ?? b,
            side: c.side ?? (e === "glass" ? 2 : 0),
            transparent: c.transparent ?? e === "glass",
            opacity: c.opacity ?? (e === "glass" ? .31 : 1),
            depthWrite: c.depthWrite ?? !(e === "glass" || c.transparent),
            alphaTest: c.alphaTest ?? 0
        });
        return m.userData = {
            size: d,
            bump: h,
            ...ys[e] ? {
                map: "/surface/" + e + ".webp",
                normalMap: "/surface/" + e + "-n.webp"
            } : {},
            ...c
        }, n.set(a, m), m
    }

    function i(e, r, c, a, d = 0, p = -.2, b = 3.9) {
        s.push({
            x: e,
            z: r,
            width: c,
            depth: a,
            rotationY: d,
            minY: p,
            maxY: b
        })
    }

    function l(e, r, c, a, d, p, b, h, m, w = 0) {
        const g = b + "," + h + "," + m;
        let y = o.get(g);
        y || (y = c4(b, h, m), o.size < 640 && o.set(g, y));
        const M = new L0(y, x(r, c));
        return M.position.set(a, d, p), M.rotation.y = w, e.add(M), M
    }
    const u = new o0(0, 1, 0);

    function f(e, r, c, a, d, p, b = 8) {
        const h = new o0().fromArray(a),
            m = new o0().fromArray(d),
            w = m.clone().sub(h),
            g = w.length(),
            y = p + "," + g + "," + b;
        let M = t.get(y);
        if (!M) {
            M = new on(p, p, g, b);
            const v = M.attributes.uv;
            for (let A = 0; A < v.count; A++) v.setXY(A, v.getX(A) * Math.PI * 2 * p, v.getY(A) * g);
            t.size < 640 && t.set(y, M)
        }
        const z = new L0(M, x(r, c));
        return z.position.lerpVectors(h, m, .5), g > 0 && z.quaternion.setFromUnitVectors(u, w.normalize()), e.add(z), z
    }
    return {
        mat: x,
        box: l,
        rod: f,
        block: i,
        blockers: s,
        rng: Nn,
        materials: n
    }
}

function Q2(n, o, t, s, x, i, l, u = 0, f = 0) {
    const e = new t1;
    e.position.set(s, x, i), e.rotation.set(0, u, f, "YXZ"), n.add(e);
    const r = l * .25,
        c = t < 3;
    o.box(e, c ? "iron" : "steel", c ? 5392183 : 14276797, 0, 0, 0, l + .009, r + .009, .032);
    const a = new S1(l, r),
        d = a.attributes.uv;
    for (let b = 0; b < d.count; b++) d.setXY(b, .002 + .996 * d.getX(b), (7 - t + .008 + .984 * d.getY(b)) / 8);
    const p = new L0(a, o.mat("route", 16777215, {
        map: "/second/link.webp",
        roughness: c ? .46 : .31,
        metalness: .035
    }));
    p.position.z = .0168, e.add(p);
    for (const b of [-1, 1])
        for (const h of [-1, 1]) {
            const m = l * .467 * b,
                w = r * .362 * h;
            o.rod(e, c ? "rust" : "steel", c ? 9852726 : 11319739, [m, w, .015], [m, w, .022], l * .0064, 9), o.rod(e, "metal", 9471609, [m, w, .021], [m, w, .026], l * .0039, 6)
        }
    return e
}

function r4(n, o) {
    const s = Q2(n, o, 0, -2.885, 2.652, -31.447, 1.52, 0, .013);
    for (const i of [-1, 1]) {
        o.rod(s, "iron", 6577997, [i * .585, 0, -.013], [i * .585, 0, -.082], .008);
        for (const l of [-31.485, -31.819]) {
            o.box(n, "paint", 5666672, -2.885 + i * .718, 1.18, l, .079, 2.36, .083), o.box(n, "iron", 7227954, -2.885 + i * .688, 1.168, l + .038, .012, 2.336, .016);
            for (const u of [.196, 1.145, 2.123]) o.rod(n, "rust", 12556912, [-2.885 + i * .713, u, l], [-2.885 + i * .713, u, l + .055], .01)
        }
        o.box(n, "iron", 8690060, -2.885 + i * .718, 1.175, -31.665, .042, 2.35, .352);
        for (const l of [.156, .54, 1.88]) o.rod(n, "rust", 10121286, [-2.885 + i * .674, l, -31.44], [-2.885 + i * .674, l + .127, -31.44], .015)
    }
    o.box(n, "paint", 6058089, -2.885, 2.337, -31.664, 1.51, .059, .412), o.box(n, "iron", 11314829, -2.885, -.036, -31.669, 1.437, .072, .351);
    for (const i of [-31.52, -31.564, -31.608, -31.652, -31.696, -31.74, -31.784]) o.box(n, "metal", 9343367, -2.885, .003, i, 1.365, .006, .007);
    for (const i of [-1, 1]) o.box(n, "linkEnvelope", 5265494, -2.885 + 1.53 * i, 1.05, -36.91, .15, 4.2, 10.15);
    o.box(n, "linkEnvelope", 4999492, -2.885, 3.073, -36.91, 3.17, .155, 10.15), o.box(n, "linkEnvelope", 4604726, -2.885, -1.035, -36.91, 3.17, .155, 10.15), o.box(n, "linkEnvelope", 4734512, -2.885, 1.05, -42, 3.17, 4.16, .145);
    const x = Q2(n, o, 1, -6.14, 3.203, -21.414, 1.627, 0, .035);
    for (const i of [-1, 1]) o.rod(x, "iron", 7430734, [i * .592, .2, 0], [i * .592, .91, 0], .006), o.box(x, "iron", 5389871, i * .592, .837, 0, .083, .045, .086);
    Q2(n, o, 2, 3.182, 3.276, -24.454, 1.34, 0, -.009)
}
const a4 = [14.5, .65],
    i4 = [18.5, .93],
    f4 = [20, .91],
    Ms = [15, .76],
    l4 = [20, .72],
    u4 = [27, .96],
    d4 = [28, .82],
    zs = [25, .76],
    x4 = [18, .86],
    vs = [15, .78],
    p4 = [17, .93],
    b4 = [24, .87],
    h4 = [27, .81],
    J2 = [13, .89],
    m4 = [19, .83],
    g4 = [25, .84],
    w4 = [27, .98],
    y4 = [23, .65],
    v1 = (n, o, t) => n + (o - n) * t;

function Z0(n, o, t) {
    const s = (t - n) / (o - n);
    return s <= 0 ? 0 : s >= 1 ? 1 : s * s * (3 - 2 * s)
}

function B3(n, o, t, s) {
    if (o > 7.72 && s < -31.8 && s > -57.45) return zs[n];
    if (s > -38) {
        const f = Z0(-.2, -1.2, t) * Z0(-16, -11, s) * Z0(16, 12, s),
            e = Z0(-8.1, -10.3, o) * Z0(-16.9, -19.2, s) * Z0(-32, -29, s),
            r = v1(v1(a4[n], i4[n], f), f4[n], e);
        return v1(r, Ms[n], Z0(-30.8, -33.5, s))
    }
    if (s > -96) {
        const f = v1(Ms[n], l4[n], Z0(-40, -44, s)),
            e = v1(f, u4[n], Z0(-47.5, -50.5, s)),
            r = v1(e, d4[n], Z0(-56, -59, s)),
            c = Z0(9, 14, o) * Z0(-70, -64, s),
            a = Z0(.12, -1.05, t) * Z0(-60, -65, s),
            d = v1(v1(r, zs[n], c), x4[n], a);
        return v1(d, vs[n], Z0(-88, -96, s))
    }
    if (s > -166) {
        const f = v1(vs[n], p4[n], Z0(-117, -133, s)),
            e = v1(b4[n], h4[n], Z0(11.9, 14.7, o)),
            r = Z0(-1.3, .14, t) * Z0(-119, -128, s),
            c = Z0(15, 18, o) * Z0(-156.9, -164.6, s);
        return v1(v1(f, e, r), J2[n], c)
    }
    if (s > -210) return J2[n];
    const x = _c(o, s),
        i = v1(J2[n], m4[n], Z0(-1, 5, x)),
        l = Z0(1.17, .12, t) * Z0(7.1, 6.1, Math.abs(o - 29)) * Z0(13.5, 12.3, Math.abs(s + 260)),
        u = v1(v1(g4[n], w4[n], l), y4[n], Z0(19.2, 17, o));
    return v1(i, u, Z0(29, 35, x))
}

function M4(n, o, t) {
    return B3(0, n, o, t)
}

function z4(n, o, t) {
    return B3(1, n, o, t)
}

function E7(n, o) {
    const t = Math.log(Math.max(1e-4, o)) + 17.62 * n / (243.12 + n);
    return 243.12 * t / (17.62 - t)
}
const me = -2.645,
    E3 = n => Math.min(-1.12, Math.max(-2.72, -2.72 + (n + 6.5) * (1.6 / 12)));

function O7(n, o) {
    const t = o.rng(662631);

    function s(e, r, c, a, d, p, b, h, m, w = 0) {
        const g = o.box(n, e, 16777215, r, c, a, d, p, b);
        return Object.assign(g.userData, {
            chart: m,
            coating: h,
            wet: w,
            uvOffset: [t(), t()]
        }), g
    }
    for (const [e, r, c, a] of [
            [-13.16, 0, 2.68, 35],
            [2.16, 0, 6.68, 35],
            [-6.5, -15.16, 10.64, 4.68],
            [-6.5, 15.16, 10.64, 4.68]
        ]) {
        const d = s("deck", e, -.124, r, c, .248, a, 0, [2], 1);
        d.userData.density = 25
    }
    s("floor", 8.05, -.1, 0, 4.51, .2, 21, 0, [2], 1).userData.sector = "annex", s("concrete", 5.6475, -.1, 0, .295, .2, 21, 0, [2]).userData.sector = "shell";
    const x = Math.atan(1.6 / 12),
        i = (e, r, c, a = 0) => {
            const d = s("ivory", -6.5, r - .085 * Math.cos(a), e + .085 * Math.sin(a), 10, .17, c, 6, [2], 2);
            d.rotation.x = -a, d.userData.density = 34
        };
    i(-9.5, -2.72, 6), i(-.5, -1.92, Math.hypot(1.6, 12), x), i(9, -1.12, 7);
    const l = (e, r, c, a, d) => {
        const p = s("lagoon", e, -1.43, r, c, 2.69, a, 5, [d]);
        p.userData.density = 32
    };
    l(-11.66, 0, .32, 25, 0), l(-1.34, 0, .32, 25, 1), l(-6.5, -12.66, 10.64, .32, 4), l(-6.5, 12.66, 10.64, .32, 5);
    for (let e = 0; e < 6; e++) {
        const r = -.16 * (e + 1),
            c = 12.5 - .34 * (e + .5),
            a = s("ivory", -6.5, r - .087, c, 5.2, .174, .34, 7, [2, 5, 0, 1]);
        a.userData.density = 35;
        for (let d = 0; d < 20; d++) {
            if (t() < .055) continue;
            const p = o.box(n, "lagoon", t() > .14 ? 2970968 : 11844531, -9.1 + (d + .5) * .26, r + .0017, c - .139, .256, .004, .057);
            p.userData.uvOffset = [t(), t()]
        }
        if (e < 5)
            for (const d of [-9.04, -3.96]) s("lagoon", d, (r - .174 - 1.12) * .5, c, .12, r + 1.12 - .174, .34, 5, [0, 1, 5])
    }
    const u = -6.5 + (me + 2.72) * 7.5,
        f = new L0(new S1(9.998, u + 12.499), o.mat("blackwater", 16777215, {
            transparent: !0,
            opacity: .88,
            depthWrite: !1,
            roughness: .08
        }));
    f.rotation.x = -Math.PI * .5, f.position.set(-6.5, me, (u - 12.499) / 2), f.renderOrder = 9, Object.assign(f.userData, {
        wet: 3,
        noShadow: !0,
        noBake: !0
    }), n.add(f), v4(n, o, t), A4(n, o, t), S4(n, o, t)
}

function v4(n, o, t) {
    function s(x) {
        const i = new I3(x, .099, .324, 1, .018),
            {
                position: l,
                uv: u
            } = i.attributes;
        for (let f = 0; f < l.count; f++) {
            const e = l.getY(f),
                r = l.getZ(f);
            u.setXY(f, l.getX(f) + x * .5 + Math.abs(r) * .17, e + r * .89)
        }
        return i
    }
    for (const [x, i, l, u, f] of [
            [-11.5, 0, Math.PI / 2, 25, 50],
            [-1.5, 0, -Math.PI / 2, 25, 50],
            [-6.5, -12.5, 0, 10.64, 22],
            [-6.5, 12.5, Math.PI, 10.64, 22]
        ]) {
        const e = new t1;
        e.rotation.y = l, e.position.set(x, 0, i), n.add(e);
        const r = u / f,
            c = s(r - .006);
        o.box(e, "screed", 8813421, 0, -.071, -.161, u, .038, .317);
        for (let a = 0; a < f; a++) {
            const d = r * (a + .5) - u * .5,
                p = t() < .085;
            if (!p || t() < .58) {
                const h = new L0(c, o.mat("ivory", t() < .73 ? 14605004 : 12366496));
                h.position.set(d, -.039 - (p ? .027 : 0), -.144), h.rotation.z = (t() - .5) * (p ? .116 : .012), h.rotation.x = (t() - .5) * (p ? .22 : .008), h.userData.uvOffset = [t() * 1.5, t()], e.add(h), !p && t() > .18 && o.box(e, "lagoon", 7776418, d, h.position.y + .047, -.209, r - .009, .008, .036).rotation.copy(h.rotation)
            } else
                for (let h = 0; h < 3; h++) o.box(e, "concrete", 13416084, d + (h - 1) * .153, -.049, -.152, .136, .05 + t() * .028, .235, t() * .12);
            const b = d + (t() - .5) * .013;
            if (o.box(e, "iron", 2630943, d, 8e-4, -.393, r, .003, .117), !(t() < .06)) {
                for (const h of [-1, 1]) o.box(e, "iron", 8681311, b, .0055, -.393 + h * .049, r - .006, .007, .012);
                for (let h = 0; h < 11; h++) {
                    if (t() < .039) continue;
                    const m = b + ((h + .5) / 11 - .5) * r,
                        w = o.box(e, "iron", t() > .23 ? 11315355 : 7558214, m, .005, -.393, .014, .009, .094);
                    w.rotation.y = (t() - .5) * .11
                }
            }
        }
    }
}

function A4(n, o, t) {
    for (const s of [0, 1])
        for (let x = 0; x < 8; x++) {
            const i = -10.89 + x * 3.13,
                l = new t1;
            l.rotation.y = s ? -Math.PI / 2 : Math.PI / 2, l.position.set(s ? -1.5 : -11.5, x % 2 ? -.68 : Math.max(-1.23, E3(i) + .37), i), n.add(l);
            const u = x % 2 ? .064 : .139,
                f = (e, r, c, a = "iron") => {
                    const d = new L0(new Bt(e, r, 6, 22), o.mat(a, c));
                    d.position.z = .013, l.add(d)
                };
            if (o.rod(l, "matte", 2696736, [0, 0, -.01], [0, 0, .012], u, 24), f(u, .012, 7755589, "rust"), f(u * .834, .009, 12627342), x % 2)
                for (let e = -2; e <= 2; e++) o.box(l, "iron", 8674627, 0, .017 * e, .018, .099 - .008 * e * e, .006, .008);
            else if (t() < .73) {
                const e = o.rod(l, "gloss", 9213831, [0, 0, .011], [0, 0, .024], .106, 24);
                e.userData.noShadow = !0;
                for (let r = 0; r < 8; r++) {
                    const c = u * Math.cos(r * Math.PI / 4),
                        a = u * Math.sin(r * Math.PI / 4);
                    o.rod(l, "iron", 5848613, [c, a, .024], [c, a, .031], .008, 6)
                }
            }
        }
    for (const s of [-4.6, -8.4]) {
        o.box(n, "iron", 3683888, s, -2.714, -10.22, .73, .011, .73);
        for (let x = 0; x < 21; x++) o.box(n, "iron", 7690313, s + (x - 10) * .034, -2.7, -10.22, .014, .019, .73)
    }
}

function S4(n, o, t) {
    for (let s = 0; s < 37; s++) {
        const x = t() * 22.7 - 11.9,
            i = t() < .74 ? t() < .5 ? -11.38 : -1.62 : -10.9 + t() * 8.9;
        for (let l = 0; l < 4 + t() * 17; l++) {
            let u = i + (t() + t() - 1) * .74,
                f = x + (t() + t() - 1) * 1.13;
            if (u < -11.42 || u > -1.58 || f < -12.4 || f > 10.15) continue;
            const e = f > -6.5 && f < 5.5,
                r = .028 + t() * .071,
                c = .008 + t() * .006,
                a = o.box(n, t() < .43 ? "lagoon" : "ivory", t() > .22 ? 14669766 : 10001807, u, E3(f) + c * .54, f, r, c, .021 + .077 * t());
            a.rotation.order = "XYZ", a.rotation.x = e ? -Math.atan(1.6 / 12) : 0, a.rotation.y = t() * 6.28, t() < .16 && (a.rotation.z = (t() - .5) * .34, a.position.y += Math.abs(a.rotation.z) * r * .5), a.userData.uvOffset = [t(), t()]
        }
    }
}
const {
    abs: Ct,
    sqrt: j4
} = Math, T4 = 1.12 ** 2 - 1;

function D4(n, o, t, s) {
    const x = n.index.array,
        i = n.attributes.position.array,
        l = new Uint32Array(x.length);
    let u = 0;
    for (let c = 0; c < x.length; c += 3) {
        const a = x[c],
            d = x[c + 1],
            p = x[c + 2];
        !o[a] && !o[d] && !o[p] || (l[u++] = a, l[u++] = d, l[u++] = p)
    }
    const f = new Map;
    if (!s) {
        const c = new Map;
        for (let a = 0; a < o.length; a++)
            if (o[a]) {
                const d = i[3 * a] + "," + i[3 * a + 1] + "," + i[3 * a + 2];
                c.has(d) ? f.set(a, c.get(d)) : c.set(d, a)
            } for (let a = 0; a < u; a++) l[a] = f.get(l[a]) ?? l[a]
    }

    function e(c, a, d) {
        const p = c * 2,
            b = a * 2,
            h = t[p] - t[b],
            m = t[p + 1] - t[b + 1],
            w = Ct(h) + Ct(m);
        if (w === 0) return;
        const g = i[3 * c] - i[3 * a],
            y = i[3 * c + 1] - i[3 * a + 1],
            M = i[3 * c + 2] - i[3 * a + 2],
            z = T4 * (g * g + y * y + M * M),
            v = Ct(g * d.dx + y * d.dy + M * d.dz);
        if (w * (w + 2 * v) <= z) return;
        const A = 1 - (j4(v * v + z) - v) / w;
        Ct(t[p]) + Ct(t[p + 1]) > Ct(t[b]) + Ct(t[b + 1]) ? (t[p] -= A * h, t[p + 1] -= A * m) : (t[b] += A * h, t[b + 1] += A * m)
    }

    function r(c, a, d, p) {
        const b = 3 * c,
            h = 3 * a,
            m = 3 * d,
            w = i[h] - i[b],
            g = i[h + 1] - i[b + 1],
            y = i[h + 2] - i[b + 2],
            M = i[m] - i[b],
            z = i[m + 1] - i[b + 1],
            v = i[m + 2] - i[b + 2],
            A = g * v - y * z,
            j = y * M - w * v,
            S = w * z - g * M,
            T = j * p.dz - S * p.dy,
            V = S * p.dx - A * p.dz,
            I = A * p.dy - j * p.dx,
            D = T * M + V * z + I * v,
            L = -(T * w + V * g + I * y),
            P = -D - L,
            Y = 2 * c,
            X = 2 * a,
            $ = 2 * d,
            E = P * t[Y] + D * t[X] + L * t[$],
            B = P * t[Y + 1] + D * t[X + 1] + L * t[$ + 1],
            q = Ct(E) + Ct(B),
            C = .55 * (A * A + j * j + S * S);
        if (q <= C) return;
        const U = (1 - C / q) / ((o[c] ? P * P : 0) + (o[a] ? D * D : 0) + (o[d] ? L * L : 0));
        o[c] && (t[Y] -= U * P * E, t[Y + 1] -= U * P * B), o[a] && (t[X] -= U * D * E, t[X + 1] -= U * D * B), o[d] && (t[$] -= U * L * E, t[$ + 1] -= U * L * B)
    }
    for (let c = 0; c < 6; c++)
        for (let a = 0; a < u; a += 3) {
            const d = c % 2 ? u - a - 3 : a,
                p = l[d],
                b = l[d + 1],
                h = l[d + 2],
                m = o[p] || o[b] || o[h];
            e(p, b, m), e(b, h, m), e(h, p, m), r(p, b, h, m)
        }
    for (const [c, a] of f) t[2 * c] = t[2 * a], t[2 * c + 1] = t[2 * a + 1]
}
const V4 = {
        west: [.445, .285, 2.71, -.145, .007, .01, .04, .13],
        plank: [.445, .133, 4.89, -.139, .005, .12, .43, .76],
        line: [2.195, .399, 2.866, .075, .011, .54, .74, .94],
        hook: [1.595, .446, -2.189, .091, .009, .04, .06, .29],
        divider: [2.112, 1.503, 4.28, .107, .019, .19, .29, .43]
    },
    {
        min: oo,
        max: mo,
        exp: yn,
        expm1: I4,
        log1p: Y4,
        floor: O3,
        sqrt: ge
    } = Math;

function we(n) {
    if (n.type === "bench") return n.z > 3.5 ? "plank" : "west";
    if (n.type === "towel") return n.x > 0 ? "line" : "hook";
    if (n.type === "curtain") return "divider"
}

function P4(n) {
    return n.sort((o, t) => +!!we(t) - +!!we(o))
}
const As = 74,
    r2 = .043,
    ye = 3300,
    Ss = .61,
    a2 = 4.62,
    L4 = 3.799 - .0017 - (2.199 + .0024),
    js = a2 - ge(L4 / 4.905);

function X4(n, o = {}) {
    const t = -As * I4(-mo(0, n + Ss) / ye),
        s = O3(t / r2 + 1e-10);
    return o.release = s ? -ye * Y4(-s * r2 / As) - Ss : -1 / 0, o.fill = mo(0, t / r2 - s), o
}

function Ts(n, o) {
    const t = o - n.time;
    if (t < 0) n.lower = n.middle = n.upper = 0;
    else if (t > 0 && n.lower + n.middle + n.upper > 1e-5) {
        const s = t / n.wickTime,
            x = yn(-s);
        n.upper = x * (n.upper + s * (n.middle + .5 * s * n.lower)), n.middle = x * (n.middle + s * n.lower), n.lower *= x
    }
    n.time = o
}

function C7(n, o) {
    const t = [];
    let s;
    for (const S of n) {
        const T = we(S);
        if (!T) continue;
        const V = V4[T],
            I = z4(S.x, S.y, S.z),
            D = 1 + .022 * (M4(S.x, S.y, S.z) - 15),
            L = S.type === "bench",
            P = {
                p: S,
                name: T,
                s: V,
                x: L ? -13.56 : V[2],
                y: V[0] - V[1],
                z: L ? V[2] : S.z,
                wickTime: 5.7 + V[1] * 6.4,
                drying: (1 - I) * D / 170,
                upper: 0,
                middle: 0,
                lower: 0,
                time: 0
            };
        T === "line" && (s = P, s.thread = o), S.sag = V[4], t.push(P)
    }
    const x = new Float32Array(t.length * 4),
        i = new Float32Array(x.length);
    for (const [S, {
            s: T
        }] of t.entries()) x.set([T[0], 1 / T[1], T[2], 1 / T[3]], S * 4);
    const l = new Float32Array(4),
        u = new Float32Array([0, 0, 0, -12]),
        f = new Float32Array(3),
        e = new Float32Array(2),
        r = {
            hemTip: {
                value: l
            },
            hemFall: {
                value: u
            },
            hemVelocity: {
                value: f
            },
            pipeDrop: {
                value: e
            }
        },
        c = .98,
        a = a2 * c,
        d = yn(-a),
        p = 1 / (1 - d),
        b = a * d * p,
        h = a * b * p,
        m = a * h * (1 + d) * p;

    function w(S) {
        const T = S - a2 * O3(S / a2);
        e[0] = T - js, e[1] = Math.cbrt(oo(1, T / js));
        for (let V = 0; V < t.length; V++) {
            const I = t[V],
                {
                    p: D,
                    s: L
                } = I;
            Ts(I, S);
            const P = yn(I === s ? -mo(0, S) / ye : -mo(0, S) * I.drying);
            let Y = L[5] * P + I.upper,
                X = L[6] * P + I.middle,
                $ = L[7] * P + I.lower;
            if (I.name === "divider") {
                const B = T * c,
                    q = .64 * yn(-B) * p,
                    C = B + b;
                Y += q * C, X += q * .5 * (C * C + h), $ += q * (C * (C * C + 3 * h) + m) / 6
            }
            const E = 4 * V;
            i[E] = oo(1, Y), i[E + 1] = oo(1, X), i[E + 2] = oo(1, $), D.retained = .21 * i[E] + .32 * i[E + 1] + .47 * i[E + 2], i[E + 3] = D.retained * D.sag
        }
    }

    function g(S, T, V, I, D, L) {
        S === s?.p && (!s.thread || V < s.thread.y) && (s.thread = {
            x: T,
            y: V,
            z: I,
            a: D,
            b: L
        })
    }
    const y = {};
    let M = -1 / 0,
        z = -1 / 0,
        v = 0;

    function A(S, T, V) {
        if (!s?.thread) return !1;
        const {
            p: I,
            thread: D,
            s: L
        } = s;
        if (S < z && (M = -1 / 0), !((T.x - D.x) ** 2 + (T.y - D.y) ** 2 + (T.z - D.z) ** 2 < 81)) return z = -1 / 0, !1;
        const {
            release: Y,
            fill: X
        } = X4(S, y), $ = oo(1, mo(0, (L[0] - D.y) / L[1])), E = (D.x - L[2]) / L[3], B = (.46 + .54 / (1 + E * E)) * mo(0, 1 - .031 * E * E) ** 2, q = D.a * I.a + D.b * I.b;
        if (l[0] = D.x + q * I.dx, l[1] = D.y + q * I.dy - $ * $ * (3 - 2 * $) * I.retained * I.sag * B, l[2] = D.z + q * I.dz, l[3] = Math.cbrt(X), Y === -1 / 0) u[3] = -12;
        else if (Y !== M) {
            const C = S - z,
                U = C > 0 && C <= .18 && z <= Y ? mo(-.065, oo(.065, (q - v) / C)) : 0;
            f[0] = I.dx * U, f[1] = I.dy * U, f[2] = I.dz * U;
            const R = S - Y,
                F = f[1],
                N = l[1] - .0016 - F * R - .002,
                _ = (F + ge(F * F + 19.62 * N)) / 9.81;
            u[0] = l[0] + f[0] * (_ - R), u[1] = _, u[2] = l[2] + f[2] * (_ - R), u[3] = Y + _, Y + _ >= S - .18 && V?.(u[0], 0, u[2], Y + _, r2)
        }
        return M = Y, z = S, v = q, !0
    }

    function j(S, T, V, I, D) {
        if (!(D > 0)) return !1;
        const L = oo(1, D),
            P = .54 + .51 * L;
        let Y = !1;
        for (const X of t) {
            const $ = (S - X.x) ** 2 + (V - X.z) ** 2 + 1.96 * (T - X.y) ** 2;
            if ($ >= P * P) continue;
            const E = 1 - ge($) / P;
            Ts(X, I), X.lower = oo(1, X.lower + .91 * L * E), Y = !0
        }
        return Y
    }
    return {
        path: x,
        water: i,
        spray: r,
        update: w,
        thread: g,
        emit: A,
        splash: j,
        get tipThread() {
            return s?.thread
        }
    }
}
const {
    sin: F1,
    cos: Me,
    abs: K1,
    min: So,
    max: Go,
    round: ze
} = Math, jn = n => So(1, Go(0, n));

function At(n) {
    return n = jn(n), n * n * (3 - 2 * n)
}
const $4 = {
    tie: [23, .31, .32, .89, .31, .023, 8],
    liner: [15, .38, .76, .19, -.62, .029, 11],
    carrier: [19, .36, .15, .97, -.17, .017, 8],
    pennant: [7, .29, .12, .08, -.98, .081, 25],
    bench: [11, .48, .96, .2, -.13, .021, 9],
    towel: [9, .46, .12, .13, -.98, .024, 9],
    curtain: [5, .4, .16, .09, -.98, .07, 13]
};

function q4(n, o, t, s) {
    const [x, i, l, u, f, e, r] = $4[n];
    return {
        type: n,
        x: o,
        y: t,
        z: s,
        omega: x,
        damping: i,
        dx: l,
        dy: u,
        dz: f,
        travel: e,
        reach: r,
        phase: 1.72 * o + 2.53 * s + t * .81,
        primary: 0,
        velocity: 0,
        tip: 0,
        flutter: 0,
        a: 0,
        b: 0
    }
}

function B4({
    index: n,
    attributes: {
        uv: o
    }
}) {
    const t = new Int8Array(o.count),
        s = new Uint8Array(o.count);
    for (let i = 0; i < t.length; i++) {
        const l = (o.getY(i) - .54) * 9 / .21,
            u = ze(l);
        t[i] = u >= 0 && u <= 9 && K1(l - u) < .03 ? u : -1
    }
    const x = n.array;
    for (let i = 0; i < x.length; i += 3) {
        const l = x[i],
            u = x[i + 1],
            f = x[i + 2],
            e = So(t[l], t[u], t[f]),
            r = Go(t[l], t[u], t[f]);
        e >= 0 && r > e && !(e === 6 && r === 9) && (s[l] = s[u] = s[f] = 1)
    }
    for (let i = 0; i < x.length; i += 3) {
        const l = x[i],
            u = x[i + 1],
            f = x[i + 2];
        (s[l] || s[u] || s[f]) && So(t[l], t[u], t[f]) === 6 && Go(t[l], t[u], t[f]) === 9 && (s[l] = s[u] = s[f] = 1)
    }
    return s
}
const E4 = new Set(["fabric", "squat-fabric", "litter-rags", "polyfilm", "litter-polyfilm", "litter-film"]);

function U7({
    material: n,
    geometry: o,
    outside: t
}) {
    if (n.name !== "fabric" || t) return;
    const {
        position: s,
        normal: x
    } = o.attributes;
    for (let i = 0; i < s.count; i++) {
        const l = s.getZ(i),
            u = K1(l - 4.81) < .47 ? .021 : 0;
        if (!u && K1(l - 2.66) > .45) continue;
        const f = s.getX(i),
            e = s.getY(i),
            r = (f + 13.66 - u * (l - 5.23)) / .095,
            c = (e - .468) / .084,
            a = 1 - r * r - c * c;
        if (a <= 0) continue;
        const d = .024 * a * a,
            p = -.096 * a * r / .095,
            b = -.096 * a * c / .084;
        s.setXYZ(i, f + .43 * d, e + d, l);
        const h = x.getX(i),
            m = x.getY(i),
            w = x.getZ(i),
            g = 1 + .43 * p + b,
            y = .43 * h + m,
            M = h * g - p * y,
            z = m * g - b * y,
            v = w * g + u * p * y,
            A = 1 / Math.sqrt(M * M + z * z + v * v);
        x.setXYZ(i, M * A, z * A, v * A)
    }
}

function R7(n, o) {
    const t = new Map,
        s = [];

    function x(l, u, f, e, r) {
        let c = t.get(l);
        return c || t.set(l, c = q4(u, f, e, r)), c
    }
    const i = [];
    for (const {
            geometry: l,
            material: u
        }
        of n)
        if (u.name === "litter-polyfilm") {
            const {
                position: f,
                uv: e
            } = l.attributes;
            for (let r = 0; r < e.count; r++) {
                if (e.getY(r) < .999) continue;
                const c = f.getX(r),
                    a = f.getY(r),
                    d = f.getZ(r);
                i.some(p => (c - p.x) ** 2 + (a - p.y) ** 2 + (d - p.z) ** 2 < .018) || i.push(x("tie" + i.length, "tie", c, a, d))
            }
        } for (const l of n) {
        const {
            geometry: u,
            material: {
                name: f
            },
            outside: e
        } = l;
        if (e || !E4.has(f)) continue;
        const {
            position: r,
            uv: c
        } = u.attributes, a = f === "litter-polyfilm" ? B4(u) : null, d = new Float32Array(r.count * 2), p = [];
        for (let b = 0; b < r.count; b++) {
            const h = r.getX(b),
                m = r.getY(b),
                w = r.getZ(b);
            let g, y = 0,
                M = 0;
            if (a) {
                if (!a[b]) continue;
                let z = .32 ** 2;
                for (const v of i) {
                    const A = (v.x - h) ** 2 + (v.y - m) ** 2 + (v.z - w) ** 2;
                    A < z && (g = v, z = A)
                }
                y = So(At((c.getY(b) - .565) / .185), jn((Math.sqrt(z) - .018) / .103)), M = F1(c.getX(b) * 32 + h * 9 + w * 13)
            } else if (f === "polyfilm") {
                g = h < 0 ? x("laundry", "liner", -10.397, .38, 13.419) : w > 0 ? x("rubbish", "liner", 1.396, .31, 9.694) : x("scraps", "liner", 1.373, .27, -1.134);
                const z = Math.atan2(h - g.x, w - g.z),
                    v = h < 0 ? 1.484 : w > 0 ? -1.137 : -.694,
                    A = At((1 + F1(z - v) - .027) * 6);
                y = At((c.getY(b) - .52) / .433) * A, M = F1(3 * z + g.phase) + .25 * F1(7 * z + g.phase), y *= .69 + .29 * Me(2 * z + g.phase)
            } else if (f === "litter-film" && l.bake && m < .055) {
                const z = m < -.5 ? -1.12 : 0;
                if (m <= z + .002) continue;
                g = s.find(v => (h - v.x) ** 2 + (w - v.z) ** 2 < 1), g || (g = x("carrier" + s.length, "carrier", h, z, w), s.push(g)), y = jn((m - z - .002) / .032), M = F1(16 * h + 9 * w)
            } else if (f === "fabric" && K1(K1(w) - 7) < .39 && m > 2.2 && m < 4.8 && h < 1.2) {
                const z = c.getY(b) * 19.14893617021277;
                if (z < .98 || z > 12.02 || K1(z - ze(z)) > .02) continue;
                const v = ze((h + 13.27) / .47527),
                    A = -13.27 + v * .47527;
                g = x("flag" + (w > 0 ? "s" : "n") + v, "pennant", A, 3.55, w > 0 ? 7 : -7);
                const j = (h + 14.176) / 15.356,
                    S = w > 0 ? 4.719 : 4.335,
                    T = S + (4.82 - S) * j - (w > 0 ? 1.087 : 1.419) * 4 * j * (1 - j);
                y = jn((T - .007 - m) / .58), M = (h - A) * 3.2
            } else if (f === "fabric" && h < -13.46 && h > -14.46 && m > .09 && m < .98 && (K1(w - 2.66) < .45 || K1(w - 4.81) < .47)) {
                const z = w < 3.5 ? 2.66 : 4.81;
                g = x("bench" + z, "bench", -13.92, .5, z), y = h > -13.69 ? At((.445 - m) / .28) : h < -14.29 ? At((.935 - m) / .31) : 0, M = F1(9 * w)
            } else if ((f === "squat-fabric" || f === "fabric") && h > 4 && h < 5.43 && K1(w + 21.15) < .2 && m > .54 && m < 2.17) g = x("divider", "curtain", 4.72, 1.31, -21.15), y = At((2.112 - m) / 1.52) * At((4.9 - h) / .26), M = F1(5 * h + m * .65);
            else if (f === "litter-rags" && w < -17.9 && w > -21.4 && m > .7 && m < 2.3) {
                if (K1(h - 2.78) < .17 && K1(w + 21.24) < .1 && (g = x("line", "towel", 2.78, 2.24, -21.24)), K1(h + 2.2) < .17 && K1(w + 18.04) < .1 && (g = x("hook", "towel", -2.2, 1.64, -18.04)), !g) continue;
                y = At((g.y - m - .045) / .411), M = F1(11 * h)
            }!g || y <= 1e-4 || (p[b] = g, d[2 * b] = g.travel * y * .69, d[2 * b + 1] = g.travel * y * (.1 + .23 * M))
        }
        p.length && (f.endsWith("film") && D4(u, p, d, !!a), o(l, p, d))
    }
    return P4([...t.values()])
}

function O4(n, o, t, s, x, i) {
    const {
        omega: l,
        phase: u
    } = n, f = o - .23 * n.x - .066 * n.z, e = .5 + .5 * F1(f * 1.45 + .88 * F1(f * .83) + .39 * F1(f * 2.7)), r = .16 + .72 * e * e + .16 * F1(f * 3.1), c = r * (.61 + .28 * F1(f * 4.23 + u) + .22 * Me(f * 5.6 - u)) + s, a = r * (F1(o * l * 1.34 + u) + .61 * Me(o * l * .94 - u)), d = l * l * x;
    n.velocity += t * (d * (c - n.primary + .19 * (n.tip - n.primary)) - 2 * l * i * n.velocity), n.primary += t * n.velocity, n.flutter += t * (2.25 * d * (n.primary + .56 * a - n.tip) - 3 * l * i * n.flutter), n.tip += t * n.flutter
}

function F7(n, o, t, s, x) {
    const i = t < 0 || t > .18,
        l = i ? .7 : t,
        u = Math.ceil(l * 120),
        f = u ? l / u : 0;
    for (const e of n) {
        const r = (e.x - s.x) ** 2 + (e.y - s.y) ** 2 + (e.z - s.z) ** 2,
            c = At((1 - r / (e.reach * e.reach)) * 2);
        if (i && (e.primary = e.tip = e.velocity = e.flutter = 0), !i && !c && !e.a && !e.b) continue;
        const a = .47 * At(1 - r / 4.41) * jn((x - .42) / 2.8),
            d = e.retained || 0,
            p = 1 / (1 + 1.25 * d),
            b = (e.damping + .39 * d) * Math.sqrt(p);
        for (let h = 0; h < u; h++) O4(e, o - (u - 1 - h) * f, f, a, p, b);
        e.a = c * Go(-1, So(1, e.primary)), e.b = c * Math.max(-1, So(1, e.tip - e.primary)), e.type === "carrier" && (e.a = Go(0, e.a), e.b = Go(-e.a, So(e.a, e.b)))
    }
}

function C3(n) {
    const o = n.index?.array;
    if (!o) return [];
    const t = new Int32Array(n.attributes.position.count).fill(-1);

    function s(i) {
        if (t[i] === -1) return t[i] = i;
        for (; t[i] !== i;) i = t[i] = t[t[i]];
        return i
    }
    for (let i = 0; i < o.length; i += 3) {
        const l = s(o[i]);
        t[s(o[i + 1])] = l, t[s(o[i + 2])] = l
    }
    const x = new Map;
    for (let i = 0; i < t.length; i++)
        if (t[i] !== -1) {
            const l = s(i);
            x.has(l) || x.set(l, []), x.get(l).push(i)
        } return x.values()
}
const U3 = new WeakSet;

function C4(n) {
    n.userData.gpuRigid = !0, U3.add(n.geometry)
}

function _7(n) {
    return U3.has(n)
}
const fo = 1,
    Zn = 2,
    Lo = 4,
    Wn = 8,
    dn = 16,
    kn = 32,
    Xt = 64,
    R3 = Lo | Wn | dn | kn | Xt,
    g2 = fo | Zn | R3,
    F3 = () => ({
        l: 1,
        r: -1,
        b: 1,
        t: -1
    }),
    ve = Array.from({
        length: Xt + 1
    }, () => []);
let ke = 0;

function po(n, o, t, s, x, i, l = 2.49) {
    const u = (a, d) => t === "x" ? new bs(s, d, a, 1) : new bs(a, d, s, 1),
        f = x - .075,
        e = i + .075,
        r = [u(f, -.06), u(f, l + .07), u(e, l + .07), u(e, -.06)],
        c = {
            corners: r,
            clip: r.map(a => a.clone()),
            rect: F3(),
            projected: 0
        };
    ve[n].push({
        other: o,
        d: c
    }), ve[o].push({
        other: n,
        d: c
    })
}
po(fo, Lo, "z", -17.7, -7.5, -5.3);
for (const n of [-7, 0, 7]) po(fo, Zn, "x", 5.65, n - 1, n + 1);
po(Wn, Lo, "x", -9, -22.15, -20.45);
po(Wn, dn, "x", -9, -29.98, -28.38);
po(kn, Lo, "x", -3.8, -22.15, -20.45);
po(Xt, dn, "x", -3.8, -29.98, -28.38);
po(Lo, dn, "z", -24.6, -7.22, -5.58);
po(kn, Xt, "z", -24.6, 2.26, 4.11);

function Ds(n, o, t, s) {
    n.l = Math.min(n.l, o / s), n.r = Math.max(n.r, o / s), n.b = Math.min(n.b, t / s), n.t = Math.max(n.t, t / s)
}

function U4(n, o, t) {
    n.projected = ke;
    const {
        rect: s,
        clip: x,
        corners: i
    } = n;
    s.l = s.b = 1 / 0, s.r = s.t = -1 / 0;
    for (let f = 0; f < 4; f++) {
        const e = x[f].copy(i[f]);
        (f === 0 || f === 3) && (e.y = t), e.applyMatrix4(o)
    }
    const l = 1e-4;
    let u = x[3];
    for (const f of x) {
        if (u.w < l != f.w < l) {
            const e = (l - u.w) / (f.w - u.w);
            Ds(s, u.x + e * (f.x - u.x), u.y + e * (f.y - u.y), l)
        }
        f.w >= l && Ds(s, f.x, f.y, f.w), u = f
    }
}

function _3({
    x: n,
    z: o
}) {
    let t = 0;
    return o >= -17.94 && (t |= n < 5.85 ? fo : 0), n >= 5.45 && o >= -10.87 && o <= 10.87 && (t |= Zn), o <= -17.46 && (n <= -8.8 && (t |= Wn), n >= -9.2 && n <= -3.6 && (o >= -24.8 && (t |= Lo), o <= -24.4 && (t |= dn)), n >= -4 && (o >= -24.8 && (t |= kn), o <= -24.4 && (t |= Xt))), t || g2
}

function N3(n, o, t, s, x, i, l, u, f) {
    if (f) {
        const r = f[n];
        r.l = Math.min(t, r.l), r.r = Math.max(s, r.r), r.t = Math.max(r.t, i), r.b = Math.min(r.b, x)
    }
    let e = n;
    o |= n;
    for (const {
            other: r,
            d: c
        }
        of ve[n]) {
        if (o & r) continue;
        c.projected !== ke && U4(c, l, u);
        const a = c.rect,
            d = Math.max(t, a.l),
            p = Math.min(s, a.r),
            b = Math.max(x, a.b),
            h = Math.min(i, a.t);
        d <= p && b <= h && (e |= N3(r, o, d, p, b, h, l, u, f))
    }
    return e
}

function Vs(n, o, t = null) {
    const s = Math.min(-.06, (n.y ?? 0) - .02);
    ke++;
    const x = _3(n);
    let i = 0;
    for (let l = 1; l <= Xt; l <<= 1) x & l && (i |= N3(l, 0, -1, 1, -1, 1, o, s, t));
    return i
}
const R4 = {
    hall: fo,
    annex: Zn,
    foyer: Lo,
    lockers: kn,
    showers: Wn,
    infirmary: dn,
    filtration: Xt,
    north: R3,
    shell: g2,
    yard: g2
};

function F4(n, o, t, s, x) {
    for (let i = 1; i <= Xt; i <<= 1) {
        if (!(o & i)) continue;
        const l = n[i];
        if (l.l <= -1 && l.r >= 1 && l.b <= -1 && l.t >= 1) {
            l.clip = x;
            continue
        }
        const u = 1 / Math.max(1e-7, l.r - l.l),
            f = 1 / Math.max(1e-7, l.t - l.b);
        t.set(2 * u, 0, 0, -(l.l + l.r) * u, 0, 2 * f, 0, -(l.b + l.t) * f, 0, 0, 1, 0, 0, 0, 0, 1), l.clip = l.local.setFromProjectionMatrix(t.multiply(s))
    }
}

function Z3(n, o) {
    const t = R4[n] ?? g2;
    return t === fo && o.max.x > 5.65 && o.min.y < 3.51 && o.min.z < 10.5 && o.max.z > -10.5 ? fo | Zn : t
}

function W3(n, o, t) {
    const s = t && o > 1;
    return s && Object.assign(n, {
        isBatchedMesh: !0,
        boundingSphere: n.geometry.boundingSphere,
        _multiDrawCounts: new Int32Array(o),
        _multiDrawStarts: new Int32Array(o),
        _multiDrawCount: 0
    }), s
}
const bo = new Int32Array(7),
    Ut = new Int32Array(bo.length);

function _4(n, o, t, s = 2500, x = 3) {
    if (o < 2) return o;
    const i = n._multiDrawStarts,
        l = n._multiDrawCounts,
        u = Math.min(bo.length, x - 1),
        f = s * 3;
    let e = 0;
    if (u > 0)
        for (let r = 1; r < o; r++) {
            const c = (i[r] - i[r - 1]) / t - l[r - 1];
            if (c < f || e === u && c <= bo[e - 1]) continue;
            let a = Math.min(e, u - 1);
            for (e < u && e++; a > 0 && c > bo[a - 1];) bo[a] = bo[a - 1], Ut[a] = Ut[a - 1], a--;
            bo[a] = c, Ut[a] = r
        }
    if (e === o - 1) return o;
    for (let r = 1; r < e; r++) {
        const c = Ut[r];
        let a = r;
        for (; a > 0 && Ut[a - 1] > c;) Ut[a] = Ut[a - 1], a--;
        Ut[a] = c
    }
    for (let r = 0; r <= e; r++) {
        const c = (r === e ? o : Ut[r]) - 1;
        l[r] = (i[c] - i[r]) / t + l[c], r < e && (i[r + 1] = i[c + 1])
    }
    return e + 1
}
const _o = 256 * 3,
    Is = new WeakMap;

function N4(n, o, t, s = 0) {
    const x = Math.floor((t - o) / _o + .5),
        i = n.attributes?.position,
        l = n.index.array;
    if (x < 2 || !l || !(i?.array instanceof Float32Array) || i.itemSize !== 3 || i.isInterleavedBufferAttribute) return null;
    const u = i.array,
        f = new Float32Array(6 * x);
    for (let e = 0; e < f.length; e += 6) {
        const r = e + 6 === f.length ? t : o + _o;
        let c = 1 / 0,
            a = 1 / 0,
            d = 1 / 0,
            p = -1 / 0,
            b = -1 / 0,
            h = -1 / 0;
        for (; o < r; o++) {
            const m = 3 * l[o],
                w = u[m],
                g = u[m + 1],
                y = u[m + 2];
            c = Math.min(c, w), p = Math.max(p, w), a = Math.min(a, g), b = Math.max(b, g), d = Math.min(d, y), h = Math.max(h, y)
        }
        f[e] = c - s, f[e + 1] = a - s, f[e + 2] = d - s, f[e + 3] = p + s, f[e + 4] = b + s, f[e + 5] = h + s
    }
    return f
}

function Ys(n) {
    let o = Is.get(n);
    if (o) return o;
    const {
        geometry: t
    } = n, s = t.boundingBox, x = t.index.array?.BYTES_PER_ELEMENT ?? t.index.elementBytes;
    let i = 0,
        l = 0;
    const u = (n.ranges ?? [{
            sector: n.sector,
            box: s,
            start: 0,
            end: t.index.count
        }]).map(e => {
            const r = Z3(e.sector, e.box),
                c = e.parts !== void 0 ? e.parts : n.ranges ? N4(t, e.start, e.end, n.motionRadius) : null;
            return l += c ? c.length / 6 : 1, i |= r, {
                start: e.start,
                end: e.end,
                mask: r,
                box: e.box,
                parts: c
            }
        }),
        f = !!(n.paper || n.dynamic || n.cloth && !(n.motionRadius > 0));
    return o = {
        ranges: u,
        count: l,
        mask: i,
        bytes: x,
        box: s,
        water: n.wet === 3,
        moving: f
    }, Is.set(n, o), o
}
const Ge = -.01;

function Z4(n, {
    min: o,
    max: t
}) {
    let s = 0;
    for (let x = 0; x < 6; x++) {
        const {
            normal: {
                x: i,
                y: l,
                z: u
            },
            constant: f
        } = n[x];
        i * (i < 0 ? t.x : o.x) + l * (l < 0 ? t.y : o.y) + u * (u < 0 ? t.z : o.z) + f < Ge && (s |= 1 << x)
    }
    return s
}

function Ps(n, {
    min: o,
    max: t
}) {
    for (let s = 0; s < 6; s++) {
        const {
            normal: {
                x,
                y: i,
                z: l
            },
            constant: u
        } = n[s];
        if (x * (x < 0 ? o.x : t.x) + i * (i < 0 ? o.y : t.y) + l * (l < 0 ? o.z : t.z) + u < Ge) return !0
    }
    return !1
}

function W4(n, o, t, s) {
    for (; o;) {
        const x = 31 - Math.clz32(o),
            {
                normal: {
                    x: i,
                    y: l,
                    z: u
                },
                constant: f
            } = n[x];
        if (i * t[s + (i < 0 ? 0 : 3)] + l * t[s + (l < 0 ? 1 : 4)] + u * t[s + (u < 0 ? 2 : 5)] + f < Ge) return !0;
        o ^= 1 << x
    }
    return !1
}

function Ae(n, o, t, s, x) {
    const i = n._multiDrawStarts,
        l = n._multiDrawCounts;
    return o && i[o - 1] + l[o - 1] * t === s * t ? (l[o - 1] += x - s, o) : (i[o] = s * t, l[o] = x - s, o + 1)
}

function k4(n, o, t) {
    if (t !== 0 && t !== -1.12 && t !== me || n.y >= t) return !1;
    const {
        x: s,
        y: x,
        z: i
    } = o.normal;
    return Math.abs(s) + Math.abs(1 - x) + Math.abs(i) < 1e-7 && Math.abs(o.constant + t + .001) < 1e-5
}

function k3(n, o, t, s, x, i, l) {
    if (t < -.22) return !1;
    const u = (-.248 - n.y) / (i - n.y),
        f = (-.248 - n.y) / (t - n.y),
        e = n.x + (o - n.x) * (o < n.x ? f : u),
        r = n.x + (x - n.x) * (x < n.x ? u : f),
        c = n.z + (s - n.z) * (s < n.z ? f : u),
        a = n.z + (l - n.z) * (l < n.z ? u : f);
    return e > -14.46 && r < 5.46 && c > -17.46 && a < 17.46 && (e > -1.14 || r < -11.86 || c > 12.86 || a < -12.86)
}

function Ls(n, {
    min: o,
    max: t
}) {
    return k3(n, o.x, o.y, o.z, t.x, t.y, t.z)
}

function G4(n) {
    const o = n.position,
        t = n.projectionMatrix.elements;
    if (!n.isPerspectiveCamera || t[11] !== -1 || t[15] !== 0) return null;
    const s = .06 + n.near * Math.hypot((1 + Math.abs(t[8])) / t[0], (1 + Math.abs(t[9])) / t[5], 1);
    return o.x > -14.5 + s && o.x < 5.5 - s && Math.abs(o.z) < 17.5 - s ? o : null
}

function G3(n, o, t, s, x, i, l, u) {
    const f = x < -14.56;
    if (f || o > 5.56) {
        const r = (f ? -14.5 : 5.5) - n.x,
            c = r / ((f ? o : x) - n.x),
            a = r / ((f ? x : o) - n.x),
            d = n.z + (s - n.z) * (s < n.z ? a : c),
            p = n.z + (l - n.z) * (l < n.z ? c : a);
        if (d > -17.45 && p < 17.45) {
            const b = n.y + (t - n.y) * (t < n.y ? a : c),
                h = n.y + (i - n.y) * (i < n.y ? c : a);
            if (b <= u) return !1;
            if (b > -2.89 && h < (f ? -.05 : -.25)) return !0;
            if (f) {
                if (b > .05 && h < 1.33 && (p < -3.55 || d > .05)) return !0
            } else if (b > .05 && h < 5.27 && (b > 2.55 || p < -8.05 || d > 8.05 || d > -5.95 && p < -1.05 || d > 1.05 && p < 5.95)) return !0
        }
    }
    const e = l < -17.56;
    if (e || s > 17.56) {
        const r = (e ? -17.5 : 17.5) - n.z,
            c = r / ((e ? s : l) - n.z),
            a = r / ((e ? l : s) - n.z),
            d = n.x + (o - n.x) * (o < n.x ? a : c),
            p = n.x + (x - n.x) * (x < n.x ? c : a);
        if (d > -14.8 && p < 5.8) {
            const b = n.y + (t - n.y) * (t < n.y ? a : c),
                h = n.y + (i - n.y) * (i < n.y ? c : a);
            if (b <= u) return !1;
            if (b > -2.89 && h < -.05 || b > .05 && h < 7.77 && (!e || p < -7.55 || d > -5.25 || b > 2.5)) return !0
        }
    }
    return !1
}

function K2(n, {
    min: o,
    max: t
}, s) {
    return G3(n, o.x, o.y, o.z, t.x, t.y, t.z, s)
}

function N7({
    fullShell: n = !1,
    multi: o = !0
} = {}) {
    const t = new p2,
        s = new p2,
        x = new hs,
        i = {};
    for (let p = 1; p <= Xt; p <<= 1) i[p] = {
        ...F3(),
        local: new hs
    };
    const l = [];
    let u = 0,
        f = !1,
        e, r = null,
        c = null,
        a;

    function d(p, b, h = r) {
        return f || !!(p & u) && (i[p]?.clip ?? x).intersectsBox(b) && (!h || !Ls(h, b))
    }
    return {
        includes: d,
        prepare: Ys,
        yardHidden(p) {
            return c && K2(c, p, a)
        },
        add(p, b) {
            p.frustumCulled = !1, p.matrixAutoUpdate = !1, p.matrixWorldAutoUpdate = !1, !b.paper && !b.cloth && !b.dynamic && !b.material?.transparent && C4(p);
            const h = Ys(b);
            b.wet === 1 && b.material?.name === "deck" && !b.material.transparent && (e = b.ranges?.find(w => w.sector === "hall")?.box ?? e);
            const m = W3(p, h.count, !0);
            l.push({
                mesh: p,
                batched: m,
                yard: b.outside && !h.moving,
                ...h
            })
        },
        update(p, b = !1, h = !1, m, w) {
            t.multiplyMatrices(p.projectionMatrix, p.matrixWorldInverse), x.setFromProjectionMatrix(t);
            for (let M = 1; M <= Xt; M <<= 1) {
                const z = i[M];
                z.l = z.b = 1, z.r = z.t = -1
            }
            u = Vs(p.position, t, i), f = h, F4(i, u, s, t, x);
            const g = b && !h && e && k4(p.position, x.planes[5], m),
                y = n && g && w !== "reference";
            r = g && m !== 0 && _3(p.position) === fo && x.intersectsBox(e) ? p.position : null, a = b ? m + .05 : -1 / 0, c = n && !h && e && (!b || y) ? G4(p) : null;
            for (const {
                    mesh: M,
                    ranges: z,
                    mask: v,
                    batched: A,
                    bytes: j,
                    box: S,
                    water: T,
                    moving: V,
                    yard: I
                }
                of l) {
                if (M.visible = !1, b && T || !h && (!(v & u) || !x.intersectsBox(S))) continue;
                const D = V ? null : r,
                    L = I && c;
                if (L && K2(L, S, a)) continue;
                if (!A) {
                    M.visible = d(v, z[0].box, D);
                    continue
                }
                let P = 0,
                    Y = z.length - 1,
                    X = 0;
                if (!o && !h) {
                    for (; P <= Y && !d(z[P].mask, z[P].box, null);) P++;
                    for (; Y > P && !d(z[Y].mask, z[Y].box, null);) Y--
                }
                const $ = y && !V && o,
                    E = (D || L || $) && o,
                    B = $ ? _o : 2 * _o;
                let q = 0;
                for (let C = P; C <= Y; C++) {
                    const U = z[C];
                    if (o) {
                        if (E && q && U.start !== z[C - 1].end && (q = 0), !d(U.mask, U.box, null)) {
                            (!$ || !q || !Ps(x.planes, U.box)) && (q = 0);
                            continue
                        }
                    } else if (!h && C > P && C < Y && Ps(x.planes, U.box)) continue;
                    if (D && Ls(D, U.box) || L && K2(L, U.box, a)) continue;
                    const {
                        start: R,
                        end: F,
                        parts: N
                    } = U, _ = N && !h ? Z4(x.planes, U.box) : 0;
                    if (!_ && !((D || L) && N)) {
                        X = Ae(M, X, j, E && q && R - q <= B ? q : R, F), q = F;
                        continue
                    }
                    for (let Z = 0, W = R; Z < N.length; Z += 6, W += _o) {
                        if (W4(x.planes, _, N, Z)) {
                            $ || (q = 0);
                            continue
                        }
                        if (D && k3(D, N[Z], N[Z + 1], N[Z + 2], N[Z + 3], N[Z + 4], N[Z + 5]) || L && G3(L, N[Z], N[Z + 1], N[Z + 2], N[Z + 3], N[Z + 4], N[Z + 5], a)) continue;
                        const G = Z + 6 === N.length ? F : W + _o;
                        X = Ae(M, X, j, E && q && W - q <= B ? q : W, G), q = G
                    }
                }
                M.visible = X > 0, M._multiDrawCount = o ? X : _4(M, X, j)
            }
            return u
        },
        mask(p) {
            return Vs(p.position, t.multiplyMatrices(p.projectionMatrix, p.matrixWorldInverse))
        }
    }
}
const {
    sin: J0,
    cos: D1,
    PI: H3,
    exp: H4,
    max: eo,
    min: i2,
    abs: Xs,
    round: Q4
} = Math, ro = 2 * H3, Tn = n => H4(-n * n);

function qn(n, o, t, s, x, i = 3, l = 0) {
    n.grid(o, s.length - 1, (u, f, e, r) => {
        const [c, a, d = 1] = s[r], p = ro * u, b = c * J0(p), h = c * D1(p), m = l ? Tn(5 * J0(3 * p + l + .002 * a)) * Tn((a - t) / 27) : 0, w = l ? eo(0, J0(9 * p + l) + .34 * J0(17 * p - a * .009) - .5) : 0, g = l && r > 14 ? .56 : 0;
        return [.001 * b, .001 * a, .001 * h, d * (1 - .46 * m - w * (.19 + g)), u, f, u, 1 - a / t]
    }, {
        loop: !0,
        step: i,
        profile: x
    })
}

function f2(n, o, t, s, x = 2) {
    const {
        center: i
    } = n.item, l = Q4(J0(i.z * 14.77 + i.x * 5.31) * 8) / 36, u = D1(l * ro), f = J0(l * ro);
    n.grid(o, t.length - 1, (e, r, c, a) => {
        const [d, p, b, h, m = 1, w = 0] = t[a], g = d * J0(ro * e), y = b + p * D1(ro * e), M = w * (1.17 + 1.4 * l) * y;
        return [.001 * (g * u + y * f), .001 * (h + M), .001 * (y * u - g * f), m, e, r, (e + l + 1) % 1, 0]
    }, {
        loop: !0,
        step: x,
        profile: s
    })
}

function J4(n) {
    const o = n("metal", 13027260);
    f2(o, 20, [
        [5.4, 6.6, 1.3, 139.26, .43],
        [5.62, 6.7, 1.3, 139.78, .76],
        [5.3, 6.34, 1.3, 140.01, .92],
        [3.55, 3.98, .6, 140.09, .84],
        [.03, .03, .6, 140.08, .76]
    ], [0, 2, 4]), f2(o, 24, [
        [6.8, 8.5, -7, 139.46, .38, -.115],
        [7.35, 8.95, -7, 139.89, .71, -.115],
        [7.28, 8.82, -7, 140.37, 1, -.115],
        [6.79, 8.41, -7, 140.71, .98, -.115],
        [5.35, 5.51, -8.5, 140.68, .78, -.115],
        [4.82, 5.05, -8.5, 140.53, 1, -.115],
        [4.57, 4.87, -8.5, 140.08, .38, -.115],
        [4.66, 4.94, -8.5, 139.51, .23, -.115],
        [6.8, 8.5, -7, 139.46, .51, -.115]
    ], [0, 3, 5, 7, 8]), f2(o, 12, [
        [2.26, 2.26, -.77, 139.68, .55],
        [2.25, 2.25, -.77, 140.71, .68],
        [1.96, 1.96, -.77, 141.03, 1],
        [1.14, 1.14, -.77, 141.17, .82],
        [.02, .02, -.77, 141.16, .85]
    ], [0, 2, 4])
}

function Ho(n, o) {
    const s = 5.9 * n.center.x + 2.17 * n.center.z;
    o("litter-packaging", 15457737).grid(36, 10, (l, u) => {
        const f = ro * l,
            e = 1 - u,
            r = J0(H3 * u),
            c = e - .55 - .054 * J0(f * 2 + s),
            a = Tn(5.35 * c) * Tn(2.62 * J0(.5 * f - .333)),
            d = Tn(17 * (c + .046 * D1(f * 3 + s))) * r,
            p = r * (.61 * J0(6 * f - 5.3 * u + s) + .36 * D1(11 * f + 8 * u)),
            b = 32.4 + r * (p - 11.82 * a - 1.42 * d),
            h = 12 + 118 * u + r * (1.68 * p + 4.63 * a);
        return [.001 * b * J0(f), .001 * h, .001 * b * D1(f), 1 - .26 * a - .13 * d + .026 * p, l, e, l, e]
    }, {
        loop: !0,
        step: 3,
        profile: [0, 2, 4, 5, 6, 8, 10]
    });
    const i = o("metal", 11909042);
    qn(i, 36, 143, [
        [.02, 7.8, .5],
        [12, 7, .55],
        [19, 4.75, .65],
        [21.5, 2, .56],
        [22.5, .4, .69],
        [23.9, 0, 1.08],
        [25.4, .28, .97],
        [26, 1.6, .79],
        [27.49, 4.55, .76],
        [31.9, 9.8, .89],
        [32.4, 12, 1]
    ], [0, 2, 4, 6, 9, 10]), qn(i, 36, 143, [
        [32.4, 130, 1],
        [32.22, 131.39, .94],
        [31.27, 133.02, .92],
        [27.31, 137.23, .84],
        [26.24, 138.6, .76],
        [26.21, 139.42, .51],
        [27.02, 139.8, .73],
        [27.38, 140.49, .97],
        [27.39, 142.05, 1],
        [27.1, 142.72, 1.14],
        [26.56, 143, 1.23],
        [25.93, 142.82, 1],
        [25.52, 142.27, .8],
        [24.77, 138.24, .47],
        [24.22, 137.12, .34],
        [23.28, 137.14, .36],
        [22.96, 137.98, .73],
        [22.13, 139.01, 1],
        [21.6, 139.14, .95]
    ], [0, 2, 4, 7, 10, 12, 14, 17, 18]), f2(i, 36, [
        [21.6, 21.6, 0, 139.14, .96],
        [19.9, 19.9, 0, 139.14, .88],
        [16.4, 16.3, 1.5, 139.14, .83],
        [13.2, 13.3, 5.63, 139.23, .7],
        [10.33, 10.36, 9.05, 139.31, .55],
        [9.42, 9.33, 9.56, 139.56, .94],
        [8.78, 8.92, 9.62, 139.29, .34],
        [8.46, 8.35, 10.13, 139.24, 1.1],
        [8.37, 8.24, 10.12, 137.88, .34],
        [8.62, 8.43, 10.96, 135.73, .12],
        [8.43, 8.22, 10.83, 134.76, .054],
        [.02, .02, 10.83, 134.66, .018]
    ], [0, 3, 5, 7, 9, 11], 3), J4(o)
}

function Dn({
    stock: n
}, o) {
    const s = n === 2 ? 39 : 32,
        x = [224, 251, 303][n],
        i = o("gloss", [3743500, 2699544, 2240548][n]);
    qn(i, 24, x, [
        [.02, 12, .49],
        [.5 * s, 8, .56],
        [.74 * s, 1.9, .66],
        [.801 * s, 0, .92],
        [.892 * s, .6, 1],
        [.979 * s, 4.2, 1.06],
        [s, 8],
        [s, .534 * x],
        [s * .995, .563 * x],
        [s * .971, .597 * x],
        [s * .88, .63 * x],
        [s * .68, .66 * x],
        [s * .47, .701 * x],
        [13.2, .73 * x],
        [12, .783 * x],
        [11.52, x - 23],
        [12.52, x - 20],
        [14.2, x - 18, .86],
        [14.2, x - 15, .91],
        [12.46, x - 13, .83],
        [12.26, x - 8, .8],
        [14.75, x - 6.8, 1.07],
        [14.82, x - 3, 1.11],
        [14.24, x - 1, 1.1],
        [12.51, x, 1.08],
        [10.72, x, .81],
        [9.87, x - 1, .52],
        [9.52, x - 7, .3],
        [10.13, x - 23, .22],
        [.03, x - 25, .08]
    ], [0, 2, 4, 6, 8, 10, 12, 14, 16, 19, 21, 24, 26, 28, 29], 2), n === 2 && qn(o("metal", 7813934), 24, x, [
        [12.15, x - 58, .66],
        [12.78, x - 57, .9],
        [12.58, x - 54],
        [12.18, x - 29],
        [14.51, x - 19, .93],
        [14.43, x - 17, .78]
    ], [0, 1, 3, 5]), o("squat-printed", n ? 14800824 : 15323820).grid(16, 3, (l, u) => {
        const f = (l - .5) * 3.664,
            e = (l - .5) ** 8 * 256,
            r = .37 + .47 * e * (1 + J0(8 * u));
        return [.001 * (s + r) * J0(f), .001 * x * (.184 + .372 * u), .001 * (s + r) * D1(f), 1 - .22 * e, l, 1 - u, l, 1 - u]
    }, {
        step: 2,
        profile: [0, 3]
    })
}

function Qo({
    lift: n,
    center: o
}, t) {
    const x = t("metal", 9671044);
    if (qn(x, 36, 112, [
            [.02, 4, .54],
            [37, 4, .58],
            [41, 2.7, .73],
            [42.41, .2, .79],
            [46, .3, .86],
            [47.24, 1, 1],
            [47.7, 2.7, 1.05],
            [47.1, 4.9, .86],
            [46, 7.1, .69],
            [46, 104, .82],
            [47.9, 106.7, .91],
            [48, 110.3, 1.1],
            [47.1, 111.7, 1],
            [45.7, 112, .84],
            [44.2, 111.3, .53],
            [44.4, 107, .28],
            [44.9, 104, .23],
            [44.8, 97, .24],
            [43.9, 95, .29],
            [44.9, 93, .19],
            [44.8, 65, .14],
            [44.8, 34, .09],
            [44, 6, .06],
            [.02, 6, .03]
        ], [0, 2, 4, 6, 8, 9, 10, 13, 16, 22, 23], 3, o.z * .97), t("squat-printed", 14602670).grid(36, 4, (e, r) => {
            const c = (e - .5) * ro,
                a = eo(0, 12 * e - 11) ** 3,
                d = .04645 + a * (7e-4 + .0011 * J0(4 * r) ** 2);
            return [d * J0(c), .012 + .089 * r + .0013 * a * D1(4 * r), d * D1(c), 1 - .17 * a, e, 1 - r, e, 1 - r]
        }, {
            step: 3,
            profile: [0, 4]
        }), !n) return;
    const i = t("metal", 9603193),
        l = D1(n),
        u = J0(n),
        f = [
            [.02, 0, .67],
            [22, 0, .73],
            [24, .49, .82],
            [25, 1.23, .93],
            [26, .34, .65],
            [37, .1, .76],
            [38, .56, .91],
            [40, .16, .71],
            [42.1, 1.1, 1],
            [43.86, .63, .94],
            [43.87, -.84, .77],
            [41.2, -1.43, .67],
            [39.1, -.88, .56],
            [37.1, -1.3, .64],
            [19, -1.05, .55],
            [.02, -1, .53]
        ];
    i.grid(36, f.length - 1, (e, r, c, a) => {
        const [d, p, b] = f[a], h = ro * e, m = d * J0(h), w = 45 + d * D1(h), g = p + .0022 * m * m + .014 * m * J0(h) + (.32 * D1(7 * h) + .41 * J0(11 * h)) * (d / 44) ** 4;
        return [.001 * m, .001 * (111.8 + l * g + u * w), .001 * (-46 - u * g + l * w), b, e, r, e, 0]
    }, {
        loop: !0,
        step: 3,
        profile: [0, 5, 8, 10, 13, 15],
        back: !0
    })
}

function $s(n, o) {
    const t = n * o,
        s = i2(o - 1, t | 0),
        x = t - s,
        i = 1 - x;
    return [
        [s - 1, i * i * i / 6],
        [s, (4 - 6 * x * x + 3 * x * x * x) / 6],
        [s + 1, (4 - 6 * i * i + 3 * i * i * i) / 6],
        [s + 2, x * x * x / 6]
    ]
}

function l2(n, o) {
    const {
        read: t,
        center: s
    } = n, x = s.x * 8.15 + s.z * 1.41, i = Array.from({
        length: 12
    }, (h, m) => Array.from({
        length: 15
    }, (w, g) => t(g, m))), l = t(13, 5).sub(t(1, 5)), u = t(7, 10).sub(t(7, 1)), f = u.clone().cross(l).normalize();
    l.normalize(), u.crossVectors(l, f);
    for (let h = 0; h < 2; h++) {
        const m = i.map(w => w.map(g => g.clone()));
        for (let w = 0; w <= 11; w++)
            for (let g = 0; g <= 14; g++) {
                const y = i[w][g],
                    M = m[w],
                    z = m[w ? w - 1 : 0][g],
                    v = m[w < 11 ? w + 1 : 11][g],
                    A = w === 0 || w === 11;
                y.multiplyScalar(.32), y.addScaledVector(M[g ? g - 1 : 0], A ? .29 : .17).addScaledVector(M[g < 14 ? g + 1 : 14], A ? .29 : .17), y.addScaledVector(z, A ? .05 : .17).addScaledVector(v, A ? .05 : .17)
            }
    }
    const e = s.clone(),
        r = 30,
        c = 24,
        a = [
            [],
            []
        ],
        d = Array.from({
            length: r + 1
        }, (h, m) => $s(m / r, 14)),
        p = Array.from({
            length: c + 1
        }, (h, m) => $s(m / c, 11)),
        b = o("litter-papers", 14734781);
    b.grid(r, c, (h, m, w, g) => {
        const y = d[w],
            M = p[g];
        e.set(0, 0, 0);
        for (let P = 0; P < 4; P++)
            for (let Y = 0; Y < 4; Y++) e.addScaledVector(i[eo(0, i2(11, M[P][0]))][eo(0, i2(14, y[Y][0]))], y[Y][1] * M[P][1]);
        const z = (2 * m - 1) ** 6,
            v = Xs(h - .48 - .12 * J0(x) + .21 * (m - .5)),
            A = Xs(m - .29 - .13 * D1(x) - .26 * h),
            j = eo(0, 1 - 7 * v) ** 2,
            S = eo(0, 1 - 6 * A) ** 2,
            T = eo(0, h + .57 * m - 1.304),
            V = -.018 * T - .197 * T * T,
            I = .0022 * J0(11 * h + x) + .0016 * D1(9 * h + 3 * m - x),
            D = .0073 * j - .0089 * S + 72e-5 * J0(h * 19 + m * 7 + x) + z * I;
        e.addScaledVector(f, V + D), e.addScaledVector(u, z * (.0028 * D1(7 * h + x) + 36e-5 * J0(32 * h + x)) + .006 * T), e.addScaledVector(l, -.011 * T - .0019 * S + .002 * j), (g <= 1 || g >= c - 1) && a[g <= 1 ? 0 : 1].push(e.clone());
        const L = .86 + .08 * j - .24 * S + .037 * J0(17 * m + 8 * h + x) - .084 * z;
        return [e.x, e.y, e.z, L, h, m]
    }, {
        back: !0,
        step: 2,
        profile: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24]
    });
    for (const [h, m] of a.entries()) {
        const w = h ? r + 1 : 0,
            g = h ? 0 : r + 1,
            y = [],
            M = [];
        for (let z = 1; z <= 3; z++) b.grid(r, 2, (v, A, j) => {
            if (!y[j]) {
                y[j] = m[w + j].clone().sub(m[g + j]).normalize();
                const T = m[w + i2(r, j + 1)].clone().sub(m[w + eo(0, j - 1)]);
                M[j] = y[j].clone().cross(T).normalize().multiplyScalar(h ? 1 : -1)
            }
            const S = z * (.0029 + .0013 * D1(5 * v + x) + 65e-5 * J0(17 * v + x * z));
            return e.copy(m[w + j]).addScaledVector(y[j], S * (1 - A) - .004 * A), e.addScaledVector(M[j], -z * (48e-5 + 51e-5 * (1 - A))), [e.x, e.y, e.z, (1.05 - .15 * z) * (1 - .59 * A), v, h ? 1 - A * .054 : A * .054]
        }, {
            back: !h,
            step: 0
        })
    }
}
const {
    abs: a1,
    min: u1,
    max: Zt,
    sin: Q3,
    PI: J3,
    SQRT1_2: go
} = Math, Ot = n => new I0(n), Vn = (n, o, t) => a1(n.getX(o) - t.r) < .0023 && a1(n.getY(o) - t.g) < .0023 && a1(n.getZ(o) - t.b) < .0023, w2 = [13737073, 11045731, 14003077].map(Ot), K4 = Ot(14605004), tr = Ot(12366496), te = Ot(11649189), or = Ot(9336163), nr = Ot(10191980), qs = [13801327, 15058582, 15317905, 13545615].map(Ot), K3 = Ot(16773335), tt = (n, o, t) => new o0(n, o, t), vt = 2048;
class Se {
    constructor(o) {
        this.material = o, this.pages = [], this.count = 0, this.far = [], this.near = [], this.ranges = []
    }
    begin(o, t) {
        this.range = {
            start: this.far.length,
            nearStart: this.near.length,
            box: new Io,
            sector: o,
            distance: t
        }
    }
    end() {
        this.near.length !== this.range.nearStart && (this.range.box.expandByScalar(2e-6), this.range.nearEnd = this.near.length, this.range.end = this.far.length, this.ranges.push(this.range))
    }
    vertex(o, t, s, x, i, l, u, f) {
        const e = this.count++,
            r = e % vt;
        r || this.pages.push({
            position: new Float64Array(3 * vt),
            contact: new Float32Array(2 * vt),
            normal: new Int16Array(3 * vt),
            color: new Uint8Array(3 * vt),
            uv: new An(2 * vt, 2)
        });
        const {
            position: c,
            contact: a,
            normal: d,
            color: p,
            uv: b
        } = this.pages[this.pages.length - 1];
        return this.range.box.expandByPoint(o), o.toArray(c, 3 * r), d[3 * r] = Math.round(t.x * 32767), d[3 * r + 1] = Math.round(t.y * 32767), d[3 * r + 2] = Math.round(t.z * 32767), p[3 * r] = Math.round(255 * u1(1, s.r * x)), p[3 * r + 1] = Math.round(255 * u1(1, s.g * x)), p[3 * r + 2] = Math.round(255 * u1(1, s.b * x)), b.setXY(r, i, l), f ? (a[2 * r] = f[0], a[2 * r + 1] = f[1], this.charted = !0) : (a[2 * r] = -1 - u, a[2 * r + 1] = u), e
    }
    point(o) {
        return new o0().fromArray(this.pages[Math.floor(o / vt)].position, 3 * (o % vt))
    }
    finish() {
        if (!this.far.length) return;
        const o = new p1,
            t = this.far.length,
            s = this.count > 65534 ? Uint32Array : Uint16Array,
            x = new s(t + this.near.length);
        x.set(this.far), x.set(this.near, t);
        for (const r of this.ranges) r.nearStart += t, r.nearEnd += t;
        const i = new Float32Array(3 * this.count),
            l = new Int16Array(i.length),
            u = new Uint8Array(i.length),
            f = new An(2 * this.count, 2),
            e = this.charted ? new at(new Float32Array(2 * this.count), 2) : new An(2 * this.count, 2);
        for (let r = 0; r < this.pages.length; r++) {
            const c = r * vt,
                a = u1(vt, this.count - c),
                d = this.pages[r];
            i.set(d.position.subarray(0, 3 * a), 3 * c), l.set(d.normal.subarray(0, 3 * a), 3 * c), u.set(d.color.subarray(0, 3 * a), 3 * c), f.array.set(d.uv.array.subarray(0, 2 * a), 2 * c);
            for (let p = 0; p < a; p++) e.setXY(c + p, d.contact[2 * p], d.contact[2 * p + 1])
        }
        return this.pages.length = 0, o.setAttribute("position", new at(i, 3)), o.setAttribute("normal", new at(l, 3, !0)), o.setAttribute("color", new at(u, 3, !0)), o.setAttribute("uv", f), o.setAttribute("lightData", e), o.setIndex(new at(x, 1)), o.setDrawRange(0, t), o.computeBoundingBox(), o.computeBoundingSphere(), {
            geometry: o,
            material: this.material,
            sector: "hall",
            shadow: !0,
            detail: !0,
            bake: !1,
            wet: 0,
            outside: !1,
            finished: !1,
            order: 0,
            ranges: this.ranges
        }
    }
}

function so(n, o, t, s, x) {
    o !== t && n.push(o, t, s), s !== x && n.push(s, t, x)
}

function Mo(n, o, t, s = o.length - 1) {
    for (let x = 0; x < s; x++) so(n, o[x], o[x + 1], t[x], t[x + 1])
}

function er(n, o) {
    const t = d => new o0().fromBufferAttribute(n.position, d);
    if (!o.every(d => d >= 0)) return;
    const s = t(o[0]),
        x = t(o[1]).sub(s),
        i = t(o[2]).sub(s),
        l = x.length() * .5;
    if (l < .216 || l > .231 || a1(i.length() - .288) > 2e-5 || t(o[3]).sub(s).sub(x).sub(i).lengthSq() > 1e-10) return;
    const u = s.addScaledVector(x, .5).addScaledVector(i, .5);
    x.normalize(), i.normalize();
    const f = new o0().crossVectors(i, x).normalize();
    u.addScaledVector(f, -.0495);
    const e = n.uv.getX(o[0]),
        r = n.uv.getY(o[0]),
        c = new I0().fromBufferAttribute(n.color, o[0]),
        a = o.map(d => Zt(0, -1 - n.lightData.getX(d)));
    return {
        X: x,
        Y: f,
        Z: i,
        half: l,
        origin: u,
        u: e,
        w: r,
        color: c,
        contact: a
    }
}

function sr(n, o, t) {
    const {
        color: s,
        position: x,
        normal: i
    } = n, l = new Map;
    for (let f = 0; f < x.count; f++) {
        const e = x.getY(f);
        if (e < -.153 || e > .032 || !Vn(s, f, K4) && !Vn(s, f, tr)) continue;
        const r = x.getX(f) + 6.5,
            c = x.getZ(f);
        if (a1(r) > 5.33 || a1(c) > 12.818) continue;
        const a = a1(c) > 12.46,
            d = a ? c > 0 ? 3 : 2 : r > 0 ? 1 : 0,
            p = a ? c > 0 ? -r : r : r > 0 ? c : -c,
            b = a ? 12.5 - a1(c) : 5 - a1(r),
            h = a ? 22 : 50,
            m = a ? 10.64 / 22 : .5,
            w = p / m + h * .5,
            g = Math.floor(w);
        if (g < 1 || g >= h - 1 || b < -.323 || b > .044) continue;
        const y = d * 50 + g;
        let M = l.get(y);
        if (M === void 0) {
            const z = Nn(695150 + y);
            z() < .365 && (M = {
                rand: z,
                corners: [-1, -1, -1, -1],
                vertices: []
            }), l.set(y, M ?? !1)
        }
        M && (M.vertices.push(f), i.getY(f) > .997 && (M.corners[+(w - g > .5) + 2 * +(b > -.144)] = f))
    }
    const u = new Uint8Array(x.count);
    for (const f of l.values()) {
        if (!f) continue;
        const e = er(n, f.corners);
        if (e) {
            for (const r of f.vertices) u[r] = 1;
            cr(e, f.rand, o, t)
        }
    }
    return u
}

function cr(n, o, t, s) {
    const {
        X: x,
        Y: i,
        Z: l,
        half: u,
        origin: f,
        u: e,
        w: r,
        color: c,
        contact: a
    } = n, d = (q, C, U) => f.clone().addScaledVector(x, q).addScaledVector(i, C).addScaledVector(l, U), p = (q, C, U) => x.clone().multiplyScalar(q).addScaledVector(i, C).addScaledVector(l, U).normalize(), b = .018, h = .0315, m = .144, w = .031 + .145 * o() ** 1.25, g = -u + .012 + (2 * u - .024 - w) * o(), y = u1(.084, w * (.32 + .41 * o())), M = u1(.051, w * (.17 + .28 * o())), z = 4 * Math.ceil(w / .036);
    t.begin("hall", 5.2), s.begin("hall", 5.2);

    function v(q, C, U, R = 0, F = 0) {
        const N = [],
            _ = Math.sqrt(Zt(0, 1 - U * U)),
            Z = u1(1, Zt(0, (q / u + 1) * .5)),
            W = a[0] + (a[1] - a[0]) * Z,
            G = a[2] + (a[3] - a[2]) * Z;

        function H(M0, n0, V0, l0, s1) {
            const k = h * n0 + C * l0 - (n0 > 0 && V0 > 0 && s1 === 1 ? F : 0),
                i0 = m * V0 + C * s1 - (n0 > 0 && V0 > 0 && l0 === 1 ? R : 0),
                u0 = u1(1, (V0 > 0 ? G : W) + .15 * a1(U) + (n0 < 0 ? .39 : 0) + (V0 < 0 ? .31 * (1 - l0) : 0));
            N[M0] = t.vertex(d(q, k, i0), p(U, l0 * _, s1 * _), c, 1, e + (q + u + (a1(i0) - m) * .17) / 1.5, r + (k - .0495 + (i0 + m) * .89) / 1.5, u0)
        }
        const r0 = go;
        return H(0, 1, 1, 0, 1), H(1, -1, 1, 0, 1), !F && !R && (H(2, -1, 1, -r0, r0), H(3, -1, 1, -1, 0), H(4, -1, -1, -1, 0), H(5, -1, -1, -r0, -r0), H(6, -1, -1, 0, -1), H(7, 1, -1, 0, -1), H(8, 1, -1, r0, -r0), H(11, 1, 1, r0, r0)), H(9, 1, -1, 1, 0), H(10, 1, 1, 1, 0), N
    }

    function A(q, C, U) {
        Mo(q, C, U), so(q, C[11], C[0], U[11], U[0])
    }

    function j(q, C) {
        const U = v(q * (u + b * go), b * go, q * go),
            R = [];
        for (const [G, H] of [
                [1, 1],
                [-1, 1],
                [-1, -1],
                [1, -1]
            ]) R.push(t.vertex(d(q * (u + b), G * h, H * m), p(q, 0, 0), c, .75, e + .03 * H, r + .04 * G, .64));
        const [F, N, _, Z] = R, W = [F, N, N, N, _, _, _, Z, Z, Z, F, F];
        for (const G of [t.near, t.far]) q > 0 ? (A(G, C, U), A(G, U, W), so(G, F, N, Z, _)) : (A(G, U, C), A(G, W, U), so(G, Z, _, F, N))
    }
    const S = [v(-u, b, 0), v(u, b, 0)];
    j(-1, S[0]), j(1, S[1]);
    const T = [],
        V = [],
        I = [],
        D = [],
        L = qs[Math.floor(o() * qs.length)],
        P = o() - .5;
    for (let q = 0; q <= z; q += 2) {
        const C = q === 0 || q === z ? 0 : Math.pow(Q3(J3 * q / z), .61),
            U = (q / z - .5) * P;
        I[q] = y * C * u1(1.19, .67 + .53 * o() + U), D[q] = M * C * u1(1.14, .66 + .49 * o() - U)
    }
    for (let q = 0; q <= z; q++) {
        const C = q === 0 || q === z,
            U = g + w * q / z,
            R = I[q] ?? (I[q - 1] + I[q + 1]) * .5 + .005 * (o() - .5),
            F = D[q] ?? (D[q - 1] + D[q + 1]) * .5 + .0038 * (o() - .5);
        V.push(v(U, b, 0, R, F));
        const N = [];
        for (const _ of [0, .054, .31, .5, .73, .941, 1]) {
            const Z = C ? 0 : u1(b + R, b + F) * (.088 + .093 * o()),
                W = C ? 2 * u1(_, 1 - _) * b * (go - .5) : -4 * _ * (1 - _) * Z,
                G = h + b - _ * (b + F) + W,
                H = m - R + _ * (b + R) + W;
            N.push(d(U, G, H))
        }
        T.push(N)
    }
    for (const q of [t.far, t.near]) {
        A(q, S[0], V[0]), A(q, V[z], S[1]);
        const C = V[0],
            U = V[z];
        for (let R = 2; R < 8; R++) so(q, C[R], C[R + 1], U[R], U[R + 1])
    }

    function Y(q, C, U) {
        const R = V[0],
            F = V[z],
            N = V[C - U],
            _ = V[C],
            Z = C <= z / 2 ? R : F;
        so(q, N[0], N[1], _[0], _[1]), so(q, N[9], N[10], _[9], _[10]), q.push(N[1], Z[2], _[1], Z[8], N[9], _[9]), C === z / 2 && q.push(_[1], R[2], F[2], R[8], _[9], F[8])
    }

    function X(q, C, U) {
        if (C.length === U.length) {
            Mo(q, C, U);
            return
        }
        const R = C.length === 3,
            F = R ? C : U,
            N = R ? U : C;
        for (let _ = 0; _ < 2; _++) {
            const Z = F[_],
                W = F[_ + 1],
                G = N[3 * _],
                H = N[3 * _ + 1],
                r0 = N[3 * _ + 2],
                M0 = N[3 * _ + 3];
            R ? q.push(Z, W, H, Z, H, G, H, W, r0, r0, W, M0) : q.push(Z, H, W, Z, G, H, H, r0, W, r0, M0, W)
        }
    }
    const $ = o(),
        E = o(),
        B = [];
    for (let q = 0; q <= z; q++) {
        const C = T[q],
            U = [];
        for (let R = 0; R < 7; R += q === 0 || q === z ? 3 : 1) {
            const F = C[R],
                N = T[u1(z, q + 1)][R].clone().sub(T[Zt(0, q - 1)][R]),
                _ = C[u1(R + 1, 6)].clone().sub(C[Zt(R - 1, 0)]).cross(N).normalize();
            _.addScaledVector(i, .25).addScaledVector(l, .25).normalize();
            const Z = R === 0 || R === 6;
            U.push(s.vertex(F, _, Z ? K3 : L, (Z ? 1 : .8) + o() * .32, $ + w * q / z, E + R * .019, Z ? .03 : .24 + o() * .23))
        }
        B.push(U), q > 0 && (Y(t.near, q, 1), X(s.near, B[q - 1], B[q])), q > 0 && q % 2 === 0 && (Y(t.far, q, 2), X(s.far, B[q - 2], B[q]))
    }
    s.range.box.copy(t.range.box), t.end(), s.end()
}

function tc(n, o, t, s, x) {
    const i = [];
    for (let e = 0; e <= o; e++) {
        const r = [];
        for (let c = 0; c <= t; c++) r.push(x(e, c));
        i.push(r)
    }
    const l = [],
        u = tt(),
        f = tt();
    for (let e = 0; e <= o; e++) {
        const r = i[e],
            c = [];
        for (let a = 0; a <= t; a++) {
            const {
                p: d,
                tint: p,
                value: b,
                u: h,
                w: m,
                ao: w,
                light: g
            } = r[a];
            u.subVectors(r[u1(a + 1, t)].p, r[Zt(a - 1, 0)].p), f.subVectors(i[u1(e + 1, o)][a].p, i[Zt(e - 1, 0)][a].p), u.cross(f).normalize().addScaledVector(s, .56).normalize(), c.push(n.vertex(d, u, p, b, h, m, w, g))
        }
        if (l.push(c), e > 0 && Mo(n.near, l[e - 1], c), e > 0 && e % 2 === 0) {
            const a = l[e - 2];
            for (let d = 0; d < t; d += 2) so(n.far, a[d], a[d + 2], c[d], c[d + 2])
        }
    }
}

function rr(n, o) {
    n.begin("showers", 5.6), o.begin("showers", 5.6);
    const t = Nn(2194867),
        s = [],
        x = [1.8, 1.55, 1.425, 1.175, 1.175, 1.05];
    let i = -13.25,
        l = 1.915;

    function u(d, p, b) {
        for (let h = 0; h < b; h++) s.push(tt(i + d * h / b, l + p * h / b, -25.275));
        i += d, l += p
    }
    for (const d of x) l > d && u(0, d - l, 8 * Math.round((l - d) / .125)), u(.125, 0, 8);
    u(0, -.077, 6), s.push(tt(i, l, -25.275));
    const f = s.length - 1,
        e = 10,
        r = [];
    for (let d = 0; d < f; d += 3 + Math.floor(t() * 5)) r.push({
        i: d,
        j: 1 + t() * 8,
        r: 1.9 + t() * 3,
        h: .011 + t() * .028
    });
    const c = o.near.length;
    tc(o, f, e, tt(go, go, 0), (d, p) => {
        const b = u1(d, f - d, p, e - p);
        let h = 0;
        for (const y of r) {
            if (a1(y.i - d) > y.r) continue;
            const M = 1 - ((y.i - d) ** 2 + (y.j - p) ** 2) / (y.r * y.r);
            h = Zt(h, M * y.h)
        }
        const m = s[d].clone();
        if (a1(m.x + 13.125) < .001) {
            const y = m.y - 1.594,
                M = (p - e / 2) * .0123 + .024;
            h = Zt(h, .063 - 15 * (y * y + M * M))
        }
        const w = b ? (.007 + .0085 * t() + h) * u1(1, b * .68) : -.002;
        m.x += w, m.y += w, m.z += (p - e / 2) * .0123 + (b ? (t() - .5) * .004 : 0);
        const g = (.64 + .42 * t()) * (b ? 1 : .55);
        return {
            p: m,
            tint: w2[t() < .25 ? 1 : 2],
            value: g,
            u: .36 + (m.x - m.y + 14.3) * .65,
            w: .12 + m.z + 25.275,
            ao: b ? .21 - .13 * u1(1, h / .024) : .68
        }
    });
    const a = o.near.length;
    for (let d = c; d < a; d += 3)
        if (t() < .093) {
            const p = b => o.point(o.near[d + b]);
            ar(o, t, p(0), p(1), p(2))
        } for (const d of [-1, 1])
        for (const [p, b] of x.entries()) {
            const h = -13.25 + p * .125,
                m = x[p - 1] ?? 1.915;
            t() < .85 && Bs(n, o, t, tt(h, b, -25.275), tt(1, 0, 0), tt(0, 1, 0), .125, d), m > b && t() < .72 && Bs(n, o, t, tt(h, m, -25.275), tt(0, -1, 0), tt(1, 0, 0), m - b, d)
        }
    o.range.box.union(n.range.box), n.range.box.copy(o.range.box), n.end(), o.end()
}

function Bs(n, o, t, s, x, i, l, u) {
    const f = tt(0, 0, u),
        e = f.clone().add(i).normalize(),
        r = f.clone().negate(),
        c = r.clone().add(i).normalize(),
        a = .012 + .025 * t(),
        d = l * (.54 + .34 * t()),
        p = t() * (l - d),
        b = t(),
        h = t(),
        m = [-.001, a * (.18 + .85 * t()), a * (.42 + .67 * t()), a * (.22 + .24 * t()), -.001];
    t() < .5 && m.reverse();
    const w = [],
        g = [];
    for (let y = 0; y <= 8; y++) {
        const M = y / 8,
            z = p + d * (u > 0 ? 1 - M : M),
            v = b + z,
            A = y >> 1,
            j = y % 2 ? (m[A] + m[A + 1]) * .5 + .004 * (t() - .5) : m[A],
            S = s.clone().addScaledVector(x, z),
            T = (X, $) => S.clone().addScaledVector(i, X).addScaledVector(f, $),
            V = j > 0 ? .0634 + t() * .001 : .0615,
            I = T(-.008, .0613),
            D = T(j - .002, V),
            L = T(j, V - .0015),
            P = T(j - .002, .054),
            Y = T(-.009, .054);
        w.push([n.vertex(I, f, te, .83, v, h - .008, .55), n.vertex(D, f, te, .99, v, h + j - .002, .08), n.vertex(L, e, te, 1.08, v, h + j, .04)]), g.push([o.vertex(L, i, K3, 1, v, h, .12), o.vertex(P, c, w2[2], .83, v, h + .009, .27), o.vertex(Y, r, w2[1], .54, v, h + .022 + j, .66)]), y > 0 && (Mo(n.near, w[y - 1], w[y]), Mo(o.near, g[y - 1], g[y]), y % 2 === 0 && (Mo(n.far, w[y - 2], w[y]), Mo(o.far, g[y - 2], g[y])))
    }
}
const Es = [9338998, 13349019, 9008214, 16116687, 5525065].map(Ot);

function ar(n, o, t, s, x) {
    const i = s.clone().sub(t),
        l = x.clone().sub(t),
        u = new o0().crossVectors(i, l),
        f = s.distanceTo(x),
        e = l.length(),
        r = i.length(),
        c = f + e + r,
        a = u.length() / c;
    if (a < .002) return;
    const d = t.multiplyScalar(f).addScaledVector(s, e).addScaledVector(x, r).multiplyScalar(1 / c);
    u.normalize();
    const p = i.normalize(),
        b = new o0().crossVectors(u, p),
        h = Es[Math.floor(o() * Es.length)],
        m = o(),
        w = o(),
        g = n.vertex(d.clone().addScaledVector(u, a * .47), u, h, 1, m, w, .06),
        y = 5,
        M = g + 1;
    for (let z = 0; z < y; z++) {
        const v = (z + .38 * o()) * (2 * J3 / y),
            A = Math.cos(v),
            j = Q3(v),
            S = p.clone().multiplyScalar(A).addScaledVector(b, j),
            T = d.clone().addScaledVector(S, a * (.69 + .29 * o())).addScaledVector(u, -39e-5);
        n.vertex(T, S.addScaledVector(u, 1.3).normalize(), h, .7, m + a * A, w + a * j, .4), n.near.push(g, M + z, M + (z + 1) % y)
    }
}

function ir(n, o, t) {
    const {
        position: s,
        normal: x,
        lightData: i
    } = n.attributes, l = n.index.array, u = f => new o0().fromBufferAttribute(s, f);
    for (let f = 0; f < l.length; f += 3)
        if (!(!o[l[f]] || !o[l[f + 1]] || !o[l[f + 2]]))
            for (let e = 0; e < 3; e++) {
                const r = l[f + e],
                    c = l[f + (e + 1) % 3],
                    a = l[f + (e + 2) % 3],
                    d = u(r),
                    p = u(c);
                if (a1(d.distanceToSquared(p) - .0648) > 1e-5) continue;
                const b = d.clone().lerp(p, .5),
                    h = b.toArray().map(L => Math.round(L * 1e3)).join(",");
                if (t.has(h)) break;
                const m = new o0().fromBufferAttribute(x, r).normalize(),
                    w = tt(m.z, 0, -m.x),
                    g = u(a),
                    [y, M] = a1(d.y - g.y) < .001 ? [r, c] : [c, r],
                    z = u(y).sub(g).dot(w),
                    v = s.getY(M) - g.y;
                if (a1(a1(z) - .18) > 1e-5 || a1(a1(v) - .18) > 1e-5) break;
                const A = i.getX(a),
                    j = i.getY(a),
                    S = i.getX(y) - A,
                    T = i.getX(M) - A,
                    V = i.getY(y) - j,
                    I = i.getY(M) - j,
                    D = (L, P) => [A + S * (.5 + L / z) + T * (.5 + P / v), j + V * (.5 + L / z) + I * (.5 + P / v)];
                t.set(h, {
                    center: b,
                    n: m,
                    t: w,
                    light: D
                });
                break
            }
}
const fr = Ot(13285272);

function lr(n, {
    center: o,
    n: t,
    t: s,
    light: x
}) {
    const i = Nn(Math.round(o.x * 1e3) + Math.round(o.y * 1e3) * 997 + Math.round(o.z * 1e3) * 563),
        l = .1 + .12 * i(),
        u = i(),
        f = i(),
        e = .9 * (i() - .5);
    n.begin("annex", 3.3);
    for (let r = -3; r <= 3; r++) {
        if (i() < .128) continue;
        const c = .0052 + .0027 * i(),
            a = .062 + .098 * i(),
            d = (.171 - a) * (i() - .5),
            p = .0037 + i() * .0026,
            b = 1 + Math.floor(i() * 5),
            h = i() < .48;
        tc(n, 6, 4, t, (m, w) => {
            const g = d + (m / 6 - .5) * a,
                y = .019 * r - l * g + e * g * g + c * (w * .5 - 1) + .0018 * (i() - .5),
                z = m === 0 || m === 6 || w === 0 || w === 4 ? -8e-4 : p * (.49 + .51 * i()) * (m === b ? h ? -.29 : .38 : 1) * (w === 2 ? 1 : .76),
                v = o.clone().addScaledVector(s, y).addScaledVector(t, z);
            v.y += g;
            const A = (.78 + .22 * i()) * u1(1, .57 + z * 96);
            return {
                p: v,
                tint: fr,
                value: A,
                u: u + y,
                w: f + g,
                light: x(y, g)
            }
        })
    }
    n.end()
}

function q2(n, o, t) {
    const s = n.index.array,
        x = [];
    let i = 0;
    for (const l of o) {
        const u = i;
        for (let f = l.start; f < l.end; f += 3) {
            const e = s[f],
                r = s[f + 1],
                c = s[f + 2];
            t[e] && t[r] && t[c] || (s[i++] = e, s[i++] = r, s[i++] = c)
        }
        i > u && x.push({
            ...l,
            start: u,
            end: i
        })
    }
    return n.setIndex(new at(s.subarray(0, i), 1)), x
}

function ur(n, o) {
    if (n.some(c => c.detail)) return;
    const t = n.filter(c => c.shadow && !c.outside && !c.finished && !c.wet && c.material.side === 0),
        s = t.find(c => c.material.name === "ivory"),
        x = t.find(c => c.material.name === "concrete");
    if (!s || !x) return;
    const i = new Se(s.material),
        l = new Se(x.material),
        u = new Map,
        f = new Map;
    let e = !1;
    for (const c of t) {
        const a = c.geometry,
            {
                position: d,
                color: p,
                lightData: b
            } = a.attributes,
            h = c.material.name;
        if (h === "ivory") {
            const m = sr(a.attributes, i, l);
            m.includes(1) && f.set(c, m)
        }
        if (h === "screed" && c.ranges.some(m => m.sector === "showers"))
            for (let m = 0; m < d.count; m++) a1(d.getZ(m) + 25.275) > .123 || a1(d.getX(m) + 12.875) > .512 || d.getY(m) < .926 || d.getY(m) > 1.9 || !w2.some(w => Vn(p, m, w)) || (f.has(c) || f.set(c, new Uint8Array(d.count)), f.get(c)[m] = 1, e = !0);
        if (h === "concrete" && c.ranges.some(m => m.sector === "annex")) {
            let m;
            for (let w = 0; w < d.count; w++) d.getX(w) < 5.7 || d.getY(w) > 2.31 || d.getZ(w) > -3.4 || d.getZ(w) < -10.6 || (Vn(p, w, nr) ? (f.has(c) || f.set(c, new Uint8Array(d.count)), f.get(c)[w] = 1) : b.getX(w) >= 0 && Vn(p, w, or) && (m ??= new Uint8Array(d.count), m[w] = 1));
            m && ir(a, m, u)
        }
    }
    e && rr(i, l);
    for (const c of u.values()) lr(l, c);
    for (const [c, a] of f) c.material.name === "concrete" && !u.size || (c.ranges = q2(c.geometry, c.ranges, a));
    const r = o?.(n, l);
    for (const c of [i.finish(), l.finish(), r]) c && n.push(c)
}
const {
    sin: wo,
    cos: Uo,
    min: Os,
    max: oc,
    abs: dr,
    round: xr
} = Math;

function Jo(n, o, t, s) {
    const x = n.array,
        i = o * 3,
        l = t * 3,
        u = (x[i + 1] + x[l + 1]) * .5;
    if (u < .53 || u > 1.63) return !1;
    const f = (x[i] + x[l]) * .5,
        e = (x[i + 2] + x[l + 2]) * .5;
    return f > -14.46 || f < -14.914 || (e < -1.6 ? e < -1.9 - u : e < -.5 || e > -.235) || s && (e > -2 || u > 1.36 || dr(u - .0846 * xr(u / .0846)) > .004) ? !1 : (x[i] - x[l]) ** 2 + (x[i + 1] - x[l + 1]) ** 2 + (x[i + 2] - x[l + 2]) ** 2 > (s ? .035 : .054) ** 2
}

function oe(n, o, t) {
    const s = n.p.clone().lerp(o.p, .5),
        x = s.x * 131.2 + s.y * 91.7 + s.z * 73.9,
        i = wo(s.x * 63.3 - s.z * 163.2 + s.y * 126.1);
    s.x += (t ? .0046 : .0026) * wo(x), s.y += (t ? .0034 : .0018) * i, s.z += (t ? .0068 : .0031) * Uo(x + i);
    const l = n.tint.clone().lerp(o.tint, .5).multiplyScalar(t ? .71 + .34 * i : .86 + .18 * i);
    return {
        p: s,
        tint: l,
        u: (n.u + o.u) * .5,
        v: (n.v + o.v) * .5,
        ao: (n.ao + o.ao) * .5
    }
}
const Ko = new o0,
    je = new o0,
    nc = new o0;

function ec(n, o, t) {
    return Ko.crossVectors(je.subVectors(o.p, n.p), nc.subVectors(t.p, n.p))
}

function No(n, o, t, s, x) {
    ec(t, s, x).normalize(), o.push(n.vertex(t.p, Ko, t.tint, 1, t.u, t.v, t.ao), n.vertex(s.p, Ko, s.tint, 1, s.u, s.v, s.ao), n.vertex(x.p, Ko, x.tint, 1, x.u, x.v, x.ao))
}

function pr(n, o, t, s, x) {
    const i = ec(o, t, s).length();
    if (i < (x ? 5e-4 : .0012) || Ko.y < .69 * i) return;
    const l = o.p.clone().add(t.p).add(s.p).multiplyScalar(1 / 3),
        u = l.x * 183.4 + l.y * 167.1 + l.z * 327.5;
    if (Uo(u) < (x ? -.42 : .3)) return;
    const f = Ko.clone().normalize(),
        e = je.clone().normalize(),
        r = f.clone().cross(e),
        c = Os(.013, i * (x ? .195 : .111) / oc(je.length(), nc.length(), t.p.distanceTo(s.p)));
    if (c < .002) return;
    const a = wo(u) > .12 ? x ? new I0(.59, .17, .061) : new I0(.31, .77, .94) : o.tint,
        d = l.clone();
    for (let p = 0; p < 2; p++) {
        const b = c * (p ? .32 : .93),
            h = u * 1.41 + p * 2.7;
        p && d.copy(l).addScaledVector(e, Uo(h) * c * 1.4).addScaledVector(r, wo(h) * c * .97);
        const m = [];
        for (let w = 0; w < 4; w++) {
            const g = h + 1.571 * w + .29 * wo(w + u),
                y = Uo(g) * b * (.94 + .34 * Uo(h - w)),
                M = wo(g) * b * .69,
                z = d.clone().addScaledVector(e, y).addScaledVector(r, M),
                v = {
                    p: z.clone().addScaledVector(f, -45e-5),
                    tint: a.clone().multiplyScalar(.49),
                    u: o.u + 2.78 * y,
                    v: o.v + 2.78 * M,
                    ao: Os(1, o.ao + .21)
                },
                A = z.lerp(d, .22 + .15 * Uo(w + h)).addScaledVector(f, b * (.42 + .22 * wo(h + w)));
            m.push([v, {
                ...v,
                p: A,
                tint: a,
                ao: o.ao
            }])
        }
        for (let w = 0; w < 4; w++) {
            const [g, y] = m[w], [M, z] = m[(w + 1) % 4];
            No(n, n.near, g, M, y), No(n, n.near, y, M, z)
        }
        No(n, n.near, m[0][1], m[1][1], m[2][1]), No(n, n.near, m[0][1], m[2][1], m[3][1])
    }
}

function br(n, o, t, s, x, i) {
    const {
        position: l,
        color: u,
        lightData: f,
        uv: e
    } = o, r = g => ({
        p: new o0().fromBufferAttribute(l, g),
        tint: new I0().fromBufferAttribute(u, g),
        u: e.getX(g),
        v: e.getY(g),
        ao: oc(0, -1 - f.getX(g))
    }), c = r(t), a = r(s), d = r(x), p = Jo(l, t, s, i) && oe(c, a, i), b = Jo(l, s, x, i) && oe(a, d, i), h = Jo(l, x, t, i) && oe(d, c, i);
    No(n, n.far, c, a, d);

    function m(g, y, M) {
        No(n, n.near, g, y, M), pr(n, g, y, M, i)
    }

    function w(g, y, M, z, v) {
        m(g, z, M), m(z, y, v), m(z, v, M)
    }
    p && b && h ? (m(c, p, h), m(p, a, b), m(b, d, h), m(p, b, h)) : p && b ? w(c, a, d, p, b) : b && h ? w(a, d, c, b, h) : h && p ? w(d, c, a, h, p) : p ? (m(c, p, d), m(p, a, d)) : b ? (m(a, b, c), m(b, d, c)) : h ? (m(d, h, a), m(h, c, a)) : m(c, a, d)
}

function hr(n, o) {
    let t;
    for (const s of n) {
        const x = s.material.name === "concrete";
        if (!x && s.material.name !== "kilnClay" || s.detail || !s.ranges || s.outside || s.finished) continue;
        const i = s.geometry,
            l = i.attributes.position,
            u = i.index.array,
            f = i.attributes.lightData,
            e = s.ranges.filter(a => a.sector === "shell");
        if (!e.length) continue;
        const r = new Uint8Array(l.count);
        for (const a of e)
            for (let d = a.start; d < a.end; d += 3) {
                const p = u[d],
                    b = u[d + 1],
                    h = u[d + 2];
                x && (f.getX(p) >= 0 || f.getX(b) >= 0 || f.getX(h) >= 0) || (Jo(l, p, b, x) || Jo(l, b, h, x) || Jo(l, h, p, x)) && (r[p] = r[b] = r[h] = 1)
            }
        if (!r.includes(1)) continue;
        const c = x ? o : t ??= new Se(s.material);
        c.begin("shell", 4.6);
        for (const a of e)
            for (let d = a.start; d < a.end; d += 3) {
                const p = u[d],
                    b = u[d + 1],
                    h = u[d + 2];
                r[p] && r[b] && r[h] && br(c, i.attributes, p, b, h, x)
            }
        c.end(), s.ranges = q2(i, s.ranges, r)
    }
    return t?.finish()
}
const {
    sin: Cs,
    cos: Us,
    abs: y2,
    min: Rs,
    max: Fs,
    round: sc,
    floor: ho,
    PI: mr
} = Math, _s = 2 * mr, H0 = 14;

function Ns(n, o, t, s) {
    const {
        uv: x,
        position: i,
        lightData: l
    } = n.attributes, u = new Array(H0), f = new Float32Array(H0), e = new Float32Array(H0);
    let r = 0;
    for (const b of o)
        if (y2(x.getY(b) - s) < 25e-5) {
            const h = (sc(H0 * (x.getX(b) - t) / .486) + H0) % H0;
            u[h] || r++, u[h] = new o0().fromBufferAttribute(i, b), f[h] = l.getX(b), e[h] = l.getY(b)
        } if (r < 9) return;
    const c = new o0;
    for (let b = 0; b < H0; b++) {
        if (!u[b]) {
            const h = (b + H0 - 1) % H0;
            let m = 1,
                w = h;
            for (; !u[w];) w = (w + H0 - 1) % H0;
            for (; !u[(b + m) % H0];) m++;
            const g = (b + m) % H0,
                y = 1 - m / ((b + H0 - w) % H0 + m);
            u[b] = u[w].clone().lerp(u[g], y), f[b] = f[w] + y * (f[g] - f[w]), e[b] = e[w] + y * (e[g] - e[w])
        }
        c.add(u[b])
    }
    c.multiplyScalar(1 / H0);
    const a = new o0,
        d = new o0,
        p = new o0;
    for (let b = 0; b < H0; b++) d.subVectors(u[b], c), p.subVectors(u[(b + 1) % H0], c), a.x += d.y * p.z - d.z * p.y, a.y += d.z * p.x - d.x * p.z, a.z += d.x * p.y - d.y * p.x;
    return a.normalize(), p.subVectors(u[0], c), d.crossVectors(a, p).normalize(), p.crossVectors(d, a), {
        center: c,
        X: d,
        Y: a,
        Z: p,
        loop: u,
        front: f,
        back: e
    }
}

function gr(n) {
    const o = [];
    for (const t of n) {
        if (t.bake || !t.ranges || t.material.name !== "litter-packaging") continue;
        const {
            geometry: s
        } = t, {
            uv: x
        } = s.attributes;
        for (const i of C3(s)) {
            if (i.length < 46 || i.length > 105) continue;
            let l = 1 / 0,
                u = 1 / 0,
                f = -1 / 0,
                e = -1 / 0;
            for (const d of i) l = Rs(l, x.getX(d)), u = Rs(u, x.getY(d)), f = Fs(f, x.getX(d)), e = Fs(e, x.getY(d));
            if (y2(f - l - .486) > 5e-4 || y2(e - u - .236) > 5e-4) continue;
            const r = Ns(s, i, l, e),
                c = Ns(s, i, l, u);
            if (!r || !c || r.Y.dot(c.Y) < .95) continue;
            const a = t.ranges.find(d => d.box.containsPoint(r.loop[0]))?.sector ?? "hall";
            o.push({
                top: r,
                base: c,
                sector: a,
                u0: l,
                v1: e,
                w: f - l,
                h: e - u,
                sample(d, p, b, h) {
                    const m = sc(H0 * d) % H0,
                        w = p === 1 ? c : r;
                    b.setXY(h, w.front[m], w.back[m])
                }
            })
        }
    }
    return o
}

function wr(n, o) {
    const t = new Map;
    for (const {
            top: i,
            base: l
        }
        of o)
        for (const u of [i, l]) {
            const {
                x: f,
                z: e
            } = u.center;
            for (let r = ho((f - .03) * 4); r <= ho((f + .03) * 4); r++)
                for (let c = ho((e - .03) * 4); c <= ho((e + .03) * 4); c++) {
                    const a = r + 256 * c;
                    t.has(a) || t.set(a, []), t.get(a).push(u)
                }
        }
    const s = new o0,
        x = new o0;
    for (let i = n.length - 1; i >= 0; i--) {
        const l = n[i],
            u = l.material;
        if (l.bake || !l.shadow || l.outside || !l.ranges || u.side !== 0 || u.name !== "metal" && u.name !== "matte") continue;
        const {
            geometry: f
        } = l, e = f.attributes.position;
        let r;
        for (let c = 0; c < e.count; c++) {
            const a = t.get(ho(e.getX(c) * 4) + 256 * ho(e.getZ(c) * 4));
            if (a) {
                s.fromBufferAttribute(e, c);
                for (const d of a)
                    if (x.subVectors(s, d.center), !(x.lengthSq() > .0298 ** 2 || y2(x.dot(d.Y)) > .0061)) {
                        r ??= new Uint8Array(e.count), r[c] = 1;
                        break
                    }
            }
        }
        r && (l.ranges = q2(f, l.ranges, r), l.ranges.length || n.splice(i, 1))
    }
}
const yr = [
        [0, 0, 0, 1],
        [27.04, 1.3, 0, .91],
        [27, 3.8, 0, 1.16],
        [25.5, 4, 0, 1.09],
        [24.7, 1.29, 0, .43],
        [22, .45, 0, .29],
        [20, 2.03, 0, .84],
        [9.1, 2.08, 9.7, .74],
        [7.6, 2.43, 10.2, 1.08],
        [7.2, 1.54, 10.3, .28],
        [.04, 1.5, 10.3, .018]
    ],
    Mr = [
        [0, 0, 0, .78],
        [26, -2.61, 0, .83],
        [23.3, -2.6, 0, .76],
        [20, 1.3, 0, .6],
        [.04, 3, 0, .37]
    ],
    Zs = [
        [7.4, 8.6, 2.25, .67],
        [7.5, 8.6, 3.12, .91],
        [5.3, 5.1, 3.16, 1.04],
        [5.2, 5, 2.42, .58]
    ],
    zr = [
        [4.1, 5, 2.28, .6],
        [4.3, 5, 3.27, .85],
        [1.7, 1.7, 3.43, .93],
        [.04, .04, 3.91, .73]
    ];

function vr(n, o) {
    const t = new o0;
    for (const s of [n.top, n.base]) {
        const {
            center: x,
            X: i,
            Y: l,
            Z: u,
            loop: f
        } = s, e = s === n.base, r = e ? Mr : yr;
        if (o.grid(e ? H0 : H0 * 2, r.length - 1, (c, a, d, p) => {
                const [b, h, m, w] = r[p], g = _s * c;
                if (p) t.copy(x).addScaledVector(i, .001 * b * Cs(g)).addScaledVector(l, .001 * h).addScaledVector(u, .001 * (b * Us(g) + m));
                else {
                    const y = ho(H0 * c);
                    t.copy(f[y % H0]).lerp(f[(y + 1) % H0], H0 * c - y)
                }
                return [t.x, t.y, t.z, w, c, a, c, e ? 1 : 0]
            }, {
                loop: !0,
                back: e,
                step: e ? 1 : 2,
                profile: e ? [0, 1, 3, 4] : [0, 2, 4, 6, 8, 10]
            }), !e)
            for (const c of [Zs, zr]) {
                const a = c === Zs;
                o.grid(a ? 12 : 8, 3, (d, p, b, h) => {
                    const [m, w, g, y] = c[h], M = _s * d, z = w * Us(M) - (a ? 6.6 : 0);
                    return t.copy(x).addScaledVector(i, .001 * m * Cs(M)).addScaledVector(l, .001 * (g - .13 * z)).addScaledVector(u, .001 * z), [t.x, t.y, t.z, y, d, p, d, 0]
                }, {
                    loop: !0,
                    step: 2,
                    profile: [0, 1, 3]
                })
            }
    }
}

function Ar(n, o) {
    const t = gr(n);
    if (t.length) {
        wr(n, t);
        for (const s of t) vr(s, o.use(s, 12040627));
        return !0
    }
}
const {
    abs: St,
    min: jt,
    max: Mn,
    round: zo,
    sqrt: Sr
} = Math, B1 = n => new I0(n), Ro = (n, o, t) => St(n.getX(o) - t.r) < .0023 && St(n.getY(o) - t.g) < .0023 && St(n.getZ(o) - t.b) < .0023, jr = B1(15260612), Tr = B1(14602670), Dr = B1(15323820), Ws = B1(14800824), Vr = {
    metal: [B1(10327431)],
    matte: [B1(2366745), B1(1249293), B1(3417370)],
    gloss: [B1(3743500), B1(2699544), B1(2240548)],
    iron: [B1(7615787), B1(12038039), B1(12038039).multiplyScalar(.295)]
};

function Ir(n, o, t) {
    const {
        color: s,
        position: x,
        uv: i,
        lightData: l
    } = n.attributes;
    let u, f, e, r = 0;
    if (t === "litter-papers") {
        if (o.length < 141 || o.length > 180) return;
        u = l2, f = 14, e = 11
    } else if (t === "litter-packaging") {
        if (!Ro(s, o[0], jr)) return;
        u = Ho, f = 11, e = 4
    } else if (Ro(s, o[0], Tr)) u = Qo, f = 11, e = 1;
    else if (Ro(s, o[0], Ws) || Ro(s, o[0], Dr)) u = Dn, f = 6, e = 1;
    else return;
    let c = 1 / 0,
        a = -1 / 0,
        d = 1 / 0,
        p = -1 / 0;
    for (const S of o) c = jt(c, i.getX(S)), a = Mn(a, i.getX(S)), d = jt(d, i.getY(S)), p = Mn(p, i.getY(S));
    const b = a - c,
        h = p - d;
    if (St(b - .976 / (u === Ho ? 2 : 3)) > 5e-4 || St(h - .976 / (u === Ho ? 4 : u === l2 ? 2 : 3)) > 5e-4) return;
    const m = f + 1,
        w = new Int32Array(m * (e + 1)).fill(-1);
    for (const S of o) {
        const T = (i.getX(S) - c) * f / b,
            V = (p - i.getY(S)) * e / h;
        if (St(T - zo(T)) > .012 || St(V - zo(V)) > .012) return;
        w[zo(T) + zo(V) * m] = S
    }
    const g = (S, T) => new o0().fromBufferAttribute(x, w[S + T * m]);
    let y;
    if (u !== l2) {
        if (w[0] < 0 || w[e * m] < 0 || w[f] < 0 || w[3] < 0) return;
        const S = g(0, 0).sub(g(0, e)),
            T = S.length();
        S.normalize();
        let V, I, D;
        if (u === Dn) {
            r = c > .5 ? 2 : Ro(s, o[0], Ws) ? 1 : 0;
            const L = [.224, .251, .303][r];
            if (St(T - .372 * L) > 1e-4) return;
            V = g(f, 0).sub(g(0, 0)).normalize(), I = new o0().crossVectors(V, S).normalize(), D = g(3, 1).addScaledVector(I, r === 2 ? -.0399 : -.0329).addScaledVector(S, -.184 * L)
        } else {
            const L = u === Qo;
            if (St(T - (L ? .089 : .118)) > 1e-4) return;
            D = new o0;
            for (let P = 0; P < f; P++) {
                if (w[P + e * m] < 0) return;
                D.add(g(P, e))
            }
            D.multiplyScalar(1 / f), I = g(0, e).sub(D).normalize().multiplyScalar(L ? -1 : 1), V = new o0().crossVectors(S, I).normalize(), I.crossVectors(V, S), D.addScaledVector(S, -.012)
        }
        y = new p2().makeBasis(V, S, I).setPosition(D)
    }
    for (let S = 0; S < w.length; S++)
        if (w[S] === -1) {
            let T = 1 / 0,
                V;
            for (const I of o) {
                const D = S % m - (i.getX(I) - c) * f / b,
                    L = Math.floor(S / m) - (p - i.getY(I)) * e / h;
                D * D + L * L < T && (T = D * D + L * L, V = I)
            }
            w[S] = V
        } const M = y ? new o0().setFromMatrixPosition(y) : g(7, 5),
        z = new Float32Array(w.length),
        v = new Float32Array(w.length);
    for (let S = 0; S < w.length; S++) z[S] = l.getX(w[S]), v[S] = l.getY(w[S]);

    function A(S, T, V, I) {
        const D = Mn(0, jt(1, S)) * f,
            L = Mn(0, jt(1, T)) * e,
            P = jt(f - 1, D | 0),
            Y = jt(e - 1, L | 0),
            X = Y * m + P,
            $ = D - P,
            E = 1 - $,
            B = L - Y,
            q = 1 - B,
            C = E * q,
            U = $ * q,
            R = E * B,
            F = $ * B;
        V.setXY(I, z[X] * C + z[X + 1] * U + z[X + m] * R + z[X + m + 1] * F, v[X] * C + v[X + 1] * U + v[X + m] * R + v[X + m + 1] * F)
    }
    const j = u === Qo && M.x > 5 && M.z > 5.8 ? 2.127 : 0;
    return {
        build: u,
        stock: r,
        center: M,
        matrix: y,
        read: g,
        sample: A,
        u0: c,
        v1: p,
        w: b,
        h,
        sector: "hall",
        lift: j
    }
}

function Yr(n, o, t, s) {
    const {
        build: x,
        stock: i,
        inverse: l
    } = n;
    if (x === l2 || o === "metal" && x !== Ho || o === "gloss" && (x !== Dn || t !== i) || o === "iron" && (t === 0 ? x !== Dn || i !== 2 : x !== Qo) || o === "matte" && x !== [Ho, Dn, Qo][t] || s.distanceToSquared(n.center) > .1) return !1;
    ks.copy(s).applyMatrix4(l);
    const {
        x: u,
        y: f,
        z: e
    } = ks, r = u * u + e * e;
    if (x === Qo) {
        if (f < -1e-5 || f > .207) return !1;
        if (f <= .11201 && r <= .0481 ** 2) return !0;
        if (o !== "iron") return !1;
        for (const c of [1.396, 2.127, 2.834]) {
            const a = e + .046,
                d = Math.cos(c),
                p = Math.sin(c);
            if (!(St((f - .112) * d - a * p) > .0015 || u * u + ((f - .112) * p + a * d - .044) ** 2 > .0441 ** 2)) return f > .126 && (n.lift = c), !0
        }
        return !1
    }
    return f > -1e-4 && (x === Ho ? f < .145 && r < .0325 ** 2 : f < .304 && r < .0391 ** 2)
}
const ks = new o0;

function Pr(n, o, t) {
    const s = new Float32Array(n.length),
        x = new Int16Array(n.length);
    for (let i = 0; i < o.length; i += 3) {
        const l = 3 * o[i],
            u = 3 * o[i + 1],
            f = 3 * o[i + 2],
            e = n[u] - n[l],
            r = n[u + 1] - n[l + 1],
            c = n[u + 2] - n[l + 2],
            a = n[f] - n[l],
            d = n[f + 1] - n[l + 1],
            p = n[f + 2] - n[l + 2],
            b = r * p - c * d,
            h = c * a - e * p,
            m = e * d - r * a;
        s[l] += b, s[l + 1] += h, s[l + 2] += m, s[u] += b, s[u + 1] += h, s[u + 2] += m, s[f] += b, s[f + 1] += h, s[f + 2] += m
    }
    for (let i = 0; i < t.length; i += 2) {
        const l = t[i] * 3,
            u = t[i + 1] * 3;
        for (let f = 0; f < 3; f++) s[l + f] = s[u + f] = s[l + f] + s[u + f]
    }
    for (let i = 0; i < s.length; i += 3) {
        const l = s[i],
            u = s[i + 1],
            f = s[i + 2],
            e = Sr(l * l + u * u + f * f);
        if (e < 1e-16) {
            x[i + 1] = 32767;
            continue
        }
        const r = 32767 / e;
        x[i] = zo(l * r), x[i + 1] = zo(u * r), x[i + 2] = zo(f * r)
    }
    return new at(x, 3, !0)
}

function Lr(n) {
    const o = [],
        t = new Set;

    function s(i, l) {
        i.ranges = q2(i.geometry, i.ranges, l), i.ranges.length || t.add(i)
    }
    for (const i of n) {
        const {
            material: {
                name: l
            },
            geometry: u
        } = i;
        if (i.detail || i.outside || !i.ranges || !["litter-papers", "litter-packaging", "squat-printed"].includes(l) || l === "litter-packaging" && !i.bake) continue;
        let f;
        for (const e of C3(u)) {
            const r = Ir(u, e, l);
            if (r) {
                r.matrix && (r.inverse = r.matrix.clone().invert()), f ??= new Uint8Array(u.attributes.position.count);
                for (const c of e) f[c] = 1;
                o.push(r)
            }
        }
        f && s(i, f)
    }
    const x = new o0;
    for (const i of n) {
        const {
            material: l,
            geometry: {
                attributes: {
                    color: u,
                    position: f
                }
            }
        } = i, e = Vr[l.name];
        if (i.detail || i.outside || !i.ranges || !e || l.side !== 0) continue;
        let r;
        for (let c = 0; c < f.count; c++) {
            const a = f.getY(c);
            if (!(a < -.001 || a > 1)) {
                for (let d = 0; d < e.length; d++)
                    if (Ro(u, c, e[d])) {
                        x.fromBufferAttribute(f, c);
                        for (const p of o)
                            if (Yr(p, l.name, d, x)) {
                                r ??= new Uint8Array(f.count), r[c] = 1;
                                break
                            }
                    }
            }
        }
        r && s(i, r)
    }
    for (let i = n.length - 1; i >= 0; i--) t.has(n[i]) && n.splice(i, 1);
    return o
}
class Gs {
    constructor() {
        this.grids = [], this.ranges = [], this.vertices = this.near = this.far = 0
    }
    use(o, t) {
        if (this.item !== o) {
            const s = this.far,
                x = this.near;
            this.item = o;
            const i = o.bounds ??= new Io;
            this.span = {
                sector: o.sector,
                start: s,
                end: s,
                nearStart: x,
                nearEnd: x,
                box: i,
                distance: 4.7
            }, this.ranges.push(this.span)
        }
        return this.tint = B1(t), this
    }
    grid(o, t, s, {
        back: x = !1,
        loop: i = !1,
        step: l = 2,
        profile: u
    } = {}) {
        const {
            item: f,
            tint: e,
            span: r
        } = this;
        this.grids.push({
            item: f,
            tint: e,
            span: r,
            cols: o,
            rows: t,
            fn: s,
            back: x,
            loop: i,
            step: l,
            profile: u
        }), this.vertices += (o + 1) * (t + 1), this.near += 6 * o * t, l && (this.far += 6 * Math.ceil(o / l) * (u ? u.length - 1 : t)), r.end = this.far, r.nearEnd = this.near
    }
    batch(o) {
        const t = new p1,
            s = this.vertices,
            x = new Float32Array(s * 3),
            i = new at(new Uint8Array(s * 3), 3, !0),
            l = new at(new Uint16Array(s * 2), 2, !0),
            u = new An(s * 2, 2),
            f = s > 65534 ? Uint32Array : Uint16Array,
            e = new f(this.far + this.near),
            r = [],
            c = new o0;
        let a = 0,
            d = this.far,
            p = 0;
        for (const {
                item: b,
                tint: h,
                span: m,
                cols: w,
                rows: g,
                fn: y,
                back: M,
                loop: z,
                step: v,
                profile: A
            }
            of this.grids) {
            let T = function(V, I, D, L) {
                for (let P = 0; P < w; P += L) {
                    const Y = j + S * I + P,
                        X = j + S * D + P,
                        $ = jt(L, w - P);
                    e[V++] = Y, e[V++] = M ? X : Y + $, e[V++] = M ? Y + $ : X, e[V++] = Y + $, e[V++] = M ? X : X + $, e[V++] = M ? X + $ : X
                }
                return V
            };
            const j = a,
                S = w + 1;
            for (let V = 0; V <= g; V++)
                for (let I = 0; I <= w; I++) {
                    const D = I / w,
                        L = V / g,
                        [P, Y, X, $ = 1, E = D, B = L, q = D, C = L] = y(D, L, I, V);
                    c.set(P, Y, X), b.matrix && c.applyMatrix4(b.matrix), m.box.expandByPoint(c), c.toArray(x, a * 3), i.setXYZ(a, jt(1, $ * h.r), jt(1, $ * h.g), jt(1, $ * h.b)), l.setXY(a, b.u0 + b.w * E, b.v1 - b.h * B), b.sample(q, C, u, a), z && I === w && r.push(a - w, a), a++
                }
            for (let V = 0; V < g; V++) d = T(d, V, V + 1, 1);
            if (v)
                if (A)
                    for (let V = 1; V < A.length; V++) p = T(p, A[V - 1], A[V], v);
                else
                    for (let V = 0; V < g; V++) p = T(p, V, V + 1, v)
        }
        t.setAttribute("position", new at(x, 3)), t.setAttribute("normal", Pr(x, e.subarray(this.far), r)), t.setAttribute("color", i), t.setAttribute("uv", l), t.setAttribute("lightData", u), t.setIndex(new at(e, 1)), t.setDrawRange(0, this.far), t.boundingBox = new Io;
        for (const b of this.ranges) b.nearStart += this.far, b.nearEnd += this.far, b.box.expandByScalar(2e-6), t.boundingBox.union(b.box);
        return t.computeBoundingSphere(), {
            geometry: t,
            material: o,
            ranges: this.ranges,
            sector: "hall",
            shadow: !0,
            bake: !1,
            detail: !0,
            wet: 0,
            outside: !1,
            finished: !1,
            order: 0
        }
    }
}

function Xr(n) {
    const o = new Map;
    for (const {
            material: i,
            outside: l
        }
        of n) !l && !i.transparent && (i.name === "litter-papers" || i.name === "squat-printed" || i.name === "litter-packaging" ? i.side === 2 && o.set(i.name, i) : i.side === 0 && o.set(i.name, i));
    const t = new Gs;
    Ar(n, t) && n.push(t.batch(o.get("metal")));
    const s = new Map,
        x = Lr(n);
    for (const i of x) i.build(i, (l, u) => (s.has(l) || s.set(l, new Gs), s.get(l).use(i, u)));
    for (const [i, l] of s) n.push(l.batch(o.get(i)))
}

function Z7(n, o = !0) {
    n.some(s => s.detail) || (ur(n, hr), Xr(n));
    const t = [];
    return {
        add(s, x) {
            if (!x.detail) return !1;
            const {
                geometry: i,
                ranges: l
            } = x;
            s.frustumCulled = s.matrixAutoUpdate = s.matrixWorldAutoUpdate = !1, W3(s, Mn(2, l.length), !0);
            for (const u of l) u.mask = Z3(u.sector, u.box);
            return t.push({
                mesh: s,
                ranges: l,
                bytes: i.index.array?.BYTES_PER_ELEMENT ?? i.index.elementBytes
            }), !0
        },
        update(s, x) {
            for (const {
                    mesh: i,
                    ranges: l,
                    bytes: u
                }
                of t) {
                let f = 0,
                    e = 0,
                    r, c;
                for (const a of l) {
                    if (!x.includes(a.mask, a.box)) continue;
                    const d = a.box.distanceToPoint(s) < a.distance,
                        p = d ? a.nearStart : a.start,
                        b = d ? a.nearEnd : a.end;
                    b <= p || (!o && r === d && c === a.sector && p - e < 3072 ? i._multiDrawCounts[f - 1] += b - e : f = Ae(i, f, u, p, b), e = b, r = d, c = a.sector)
                }
                i._multiDrawCount = f, i.visible = f > 0
            }
        }
    }
}
const $r = [
        [.65, .78],
        [.94, -.36],
        [-.23, -.88],
        [-.91, -.33],
        [-.73, .62]
    ],
    qr = [
        [.52, .455, .364],
        [.236, .303, .264],
        [.294, .107, .056],
        [.351, .456, .416],
        [.083, .173, .162],
        [.225, .135, .075],
        [.173, .15, .13],
        [.062, .047, .039]
    ],
    Br = [.221, .063, .331, .154, .059, .139, .374, .249],
    Er = [0, 1, 2, 0, 2, 4, 2, 3, 4];
for (let n = 0; n < 5; n++) {
    const o = (n + 1) % 5;
    Er.push(n, n + 5, o + 5, n, o + 5, o)
}
const W7 = `
const vec3 swatch[8]=vec3[](${qr.map(n=>"vec3("+n+")")});
const vec2 corners[5]=vec2[](${$r.map(n=>"vec2("+n+")")});
const float gauge[8]=float[](${Br});
`,
    Or = (n, o, t, s) => n === "hall" && o > 5.85 && t < 3.51 && Math.abs(s) < 10.5 ? "annex" : n;

function ne(n, o, t, s) {
    const x = new Io,
        i = new o0;
    for (let l = t; l < s; l++) x.expandByPoint(i.fromBufferAttribute(n, o[l]));
    return x
}

function k7(n, o, t) {
    const s = n.attributes.position,
        x = s.array,
        i = n.index.array,
        l = new i.constructor(i.length),
        u = [];
    for (const f of o) {
        const {
            sector: e,
            start: r,
            end: c
        } = f;
        if (r === c) continue;
        if (c - r < 3600 && e !== "hall") {
            u.push({
                sector: e,
                start: r,
                end: c,
                box: ne(s, i, r, c)
            });
            continue
        }
        const a = new Map,
            d = new Uint32Array((c - r) / 3),
            p = [],
            b = 1 / (3 * (t ?? (e === "yard" ? 8 : 5.5))),
            h = c - r > 6300;
        for (let g = r, y = 0; g < c; g += 3, y++) {
            const M = 3 * i[g],
                z = 3 * i[g + 1],
                v = 3 * i[g + 2],
                A = x[M] + x[z] + x[v],
                j = x[M + 1] + x[z + 1] + x[v + 1],
                S = x[M + 2] + x[z + 2] + x[v + 2],
                T = Or(e, A / 3, j / 3, S / 3),
                I = (h ? Math.floor(A * b) + Math.floor(S * b) * 256 + Math.floor(j * b) * 65536 : 0) + (T === e ? 0 : 16777216);
            let D = a.get(I);
            D || (D = {
                count: 0,
                id: p.length,
                sector: T,
                key: I
            }, a.set(I, D), p.push(D)), d[y] = D.id, D.count += 3
        }
        if (p.length === 1) {
            u.push({
                sector: p[0].sector,
                start: r,
                end: c,
                box: ne(s, i, r, c)
            });
            continue
        }
        const m = p.slice().sort((g, y) => g.key - y.key);
        let w = r;
        for (const g of m) g.start = g.next = w, w += g.count;
        for (let g = r, y = 0; g < c; g += 3, y++) {
            const M = p[d[y]],
                z = M.next;
            l[z] = i[g], l[z + 1] = i[g + 1], l[z + 2] = i[g + 2], M.next = z + 3
        }
        i.set(l.subarray(r, c), r);
        for (const g of m) {
            const y = ne(s, i, g.start, g.next);
            u.push({
                sector: g.sector,
                start: g.start,
                end: g.next,
                box: y
            })
        }
    }
    return u
}
const cc = 235,
    Oo = 3.5,
    {
        abs: Hs,
        min: Cr,
        max: Ur,
        cos: Qs,
        sin: Js,
        round: zn,
        floor: Zo
    } = Math,
    t2 = [0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 6, 7],
    Ks = [0, 1, 2, 3, 3, 3, 4, 5, 6, 6, 7, 7],
    hn = [0, 0, 1, 1, 1, 2, 3, 5, 5, 6, 7],
    ee = [0, 2, 2, 2, 3, 4, 5, 5, 6, 6, 6, 7, 7],
    Rr = [
        ["hall", 0, [-14.45, -17.46, -11.86, 17.46], 232, t2, [
            [-13.71, -1.62, 2],
            [-13.85, 7.44, 4],
            [-14.21, -7.2, 0],
            [-13.9, 14.4, 2],
            [-13.53, 4.52, 5],
            [-13, -12.76, 3],
            [-13.26, -2.14, 2],
            [-13.35, -.67, 4]
        ]],
        ["hall", 0, [-11.86, -17.46, -1.14, -12.87], 100, t2, [
            [-9.7, -16.8, 5],
            [-9.35, -13.93, 2],
            [-4.97, -15.99, 1],
            [-1.95, -14.5, 0]
        ]],
        ["hall", 0, [-11.86, 12.87, -1.14, 17.46], 142, t2, [
            [-10.37, 14.7, 0],
            [-8.75, 16.33, 1],
            [-2.81, 16.85, 5],
            [-4.82, 14.28, 3],
            [-6.28, 13.57, 6],
            [-1.92, 13.72, 7],
            [-7.44, 16.5, 2]
        ]],
        ["hall", 0, [-1.14, -17.46, 5.46, 17.46], 367, t2, [
            [1.32, -14.15, 0],
            [4.51, -16.65, 2],
            [4.9, -8.6, 4],
            [1.3, -7.44, 1],
            [1.62, -3.69, 1],
            [1.4, 3.54, 2],
            [2.65, 8.81, 5],
            [.31, 7.42, 3],
            [4, 14.1, 0],
            [2.62, 15.77, 2],
            [1.1, 10.64, 1],
            [1.34, .08, 4],
            [3.5, -11.12, 3],
            [-.38, -4.76, 5]
        ]],
        ["hall", 1, [-11.46, -12.46, -1.54, 12.46], 445, Ks, [
            [-9.8, -1.96, 2],
            [-10.7, -3.1, 4],
            [-10.75, 2.52, 3],
            [-8.04, 1.42, 4],
            [-3.13, 7.84, 3],
            [-2.57, 10.46, 3],
            [-10.18, 10.94, 1],
            [-9.03, 4.39, 7],
            [-10.27, -9.6, 6],
            [-7.54, -4.73, 3],
            [-3.87, -4.14, 6],
            [-2.22, 1.32, 1],
            [-5.66, 8.94, 7]
        ]],
        ["hall", 2, [1.21, -17.42, 5.41, 17.42], 196, hn, [
            [4.57, -13.2, 2],
            [4.67, -7.85, 1],
            [1.7, -5.43, 4],
            [3.12, .06, 0],
            [4.43, 7.22, 3],
            [2.77, 12.43, 5],
            [2.54, 16.66, 0]
        ]],
        ["annex", 0, [5.85, -10.46, 10.26, 10.46], 176, hn, [
            [9.58, -8.25, 4],
            [6.76, -9.58, 3],
            [8.65, -4.3, 1],
            [9.61, -1.2, 4],
            [6.3, 2.79, 1],
            [9.47, 6.45, 0],
            [8.46, 9.42, 5]
        ]],
        ["showers", 0, [-14.45, -31.44, -9.13, -17.99], 151, Ks, [
            [-13.1, -19.83, 3],
            [-11.94, -23.9, 4],
            [-13.13, -30.4, 2],
            [-9.47, -27.5, 1],
            [-9.86, -24.86, 6],
            [-11.34, -26.91, 3]
        ]],
        ["infirmary", 0, [-8.87, -31.44, -3.93, -24.71], 69, hn, [
            [-7.2, -28.11, 4],
            [-5.43, -30.5, 1],
            [-8.52, -26.73, 3]
        ]],
        ["foyer", 0, [-8.87, -24.51, -3.93, -17.99], 69, hn, [
            [-7.63, -22.41, 5],
            [-4.71, -19.58, 1],
            [-6.84, -20.4, 4]
        ]],
        ["lockers", 0, [-3.68, -24.49, 5.44, -17.99], 106, hn, [
            [-2.33, -18.96, 1],
            [1.33, -23.55, 0],
            [4.1, -21.59, 2]
        ]],
        ["filtration", 0, [-3.68, -31.44, 5.44, -24.71], 123, ee, [
            [2.41, -29.77, 5],
            [-2.66, -27.36, 2],
            [4.98, -26.31, 6],
            [1.06, -26.32, 7]
        ]],
        ["yard", 3, [-24.55, -17.2, -14.89, 17.23], 164, ee, [
            [-16.95, -2.3, 2],
            [-15.72, -.25, 3],
            [-18.05, 1.24, 2],
            [-21.18, -4.1, 7],
            [-16.79, -7.5, 0],
            [-15.19, 7.81, 4],
            [-16.23, 11.44, 2]
        ]],
        ["yard", 3, [10.61, -11.2, 17.8, 11.2], 60, ee, [
            [11.36, -7.96, 2],
            [12.35, -.62, 6],
            [11.03, 6.87, 4]
        ]]
    ];

function t3(n, o, t) {
    const [, s, [x, i, l, u], f, e, r] = n, c = Nn(1454967321 + o * 17177), a = h => h[Zo(c() * h.length)], d = l - x, p = u - i;
    let b = f * 1e3;
    for (; b > 0;) {
        const h = c(),
            m = a(e);
        let w = x + c() * d,
            g = i + c() * p,
            y = m,
            M = 6.283 * c();
        if (h < .37) {
            const [V, I, D] = a(r);
            y = c() < .67 ? D : m;
            const L = 1.77 * c() ** 1.7;
            w = V + Qs(M) * L, g = I + Js(M) * L, M += (c() - .5) * 1.41
        } else if (h < .7) {
            const V = c() * (d + p),
                I = c() > .5,
                D = .05 + 1.23 * c() ** 2;
            V < d ? (g = I ? u - D : i + D, M = 0) : (w = I ? l - D : x + D, M = 1.571), M += c() * .65 - .325
        }
        const z = .08 + .72 * c(),
            v = .14 + c() * .69,
            A = Qs(M),
            j = Js(M),
            S = 120 + Zo(c() * 552),
            T = h < .37 ? 1.09 : h < .83 ? .96 : .71;
        for (let V = 0; V < S && b > 0; V++) {
            const D = (c() < .15 ? 2.36 : 1) * z,
                L = (c() + c() - 1) * D,
                P = (c() + c() - 1) * D * v,
                Y = w + L * A - P * j,
                X = g + L * j + P * A;
            if (Y < x || Y > l || X < i || X > u || s === 1 && (X > 10.33 && Hs(Y + 6.5) < 2.72 || X < -6.03 && Hs(Y + 6.5) < 3.64 && c() < .964) || s === 2 && Y > 3.4 && X > 8.38 && X < 15.9 || s === 0 && Y > 3.43 && Y < 5.5 && X > 8.34 && X < 15.9) continue;
            const $ = c(),
                E = c(),
                B = ($ < .002 ? 840 + 710 * E * E : $ < .021 ? 370 + 470 * E * E : $ < .086 ? 175 + 195 * E * E : 30 + 145 * E * E * E) * T,
                q = Ur(24, zn(B)),
                C = 64e-6 * q;
            if (Cr(Y - x, l - Y, X - i, u - X) < C) continue;
            const U = c() < .77 ? y : a(e);
            t(Y, X, q, U, c() * 65536), b--
        }
    }
}

function Fr(n, o) {
    return n >= 160 || n >= 74 && !(o & 3) || n >= 43 && !(o & 15)
}

function _r(n = !1) {
    const o = [],
        t = {},
        x = [];
    let i = 0;
    for (const [f, e] of Rr.entries()) {
        const [r, c, [a, d, p, b], h] = e, m = Math.ceil((p - a) / Oo), w = Math.ceil((b - d) / Oo), g = o.length;
        for (let A = 0; A < m * w; A++) o.push({
            sector: r,
            support: c,
            hist: new Uint32Array(2048)
        });
        if (n) {
            const A = S => t3(e, f, (T, V, I, D, L) => {
                    Fr(I, L) && S(g + Zo((V - d) / Oo) * m + Zo((T - a) / Oo), T, V, I, D, L)
                }),
                j = i;
            A((S, T, V, I) => {
                o[S].hist[I]++, i++
            }), t[r] = (t[r] || 0) + i - j, x.push({
                visit: A
            });
            continue
        }
        const y = h * 1e3,
            M = new Uint16Array(y * 4),
            z = new Uint16Array(y);
        let v = 0;
        t3(e, f, (A, j, S, T, V) => {
            const I = g + Zo((j - d) / Oo) * m + Zo((A - a) / Oo);
            z[v] = I, o[I].hist[S]++;
            const D = v++ * 4;
            M[D] = zn((A + 38) * 1e3), M[D + 1] = zn((j + 36) * 1e3), M[D + 2] = S + (T << 11) + (c << 14), M[D + 3] = V
        }), x.push({
            address: z,
            raw: M
        }), t[r] = (t[r] || 0) + y, i += y
    }
    let l = 0;
    for (const f of o) {
        const e = f.hist;
        f.start = l;
        for (let r = 2047; r >= 0; r--) {
            r === cc - 1 && (f.partition = l);
            const c = e[r];
            e[r] = l, l += c
        }
        f.end = l
    }
    const u = new Uint16Array(i * 4);
    for (const {
            address: f,
            raw: e,
            visit: r
        }
        of x) {
        if (r) {
            r((c, a, d, p, b, h) => {
                const m = o[c],
                    w = m.hist[p]++ * 4;
                u[w] = zn((a + 38) * 1e3), u[w + 1] = zn((d + 36) * 1e3), u[w + 2] = p + (b << 11) + (m.support << 14), u[w + 3] = h
            });
            continue
        }
        for (let c = 0; c < f.length; c++) {
            const a = c * 4,
                d = o[f[c]].hist[e[a + 2] & 2047]++ * 4;
            u[d] = e[a], u[d + 1] = e[a + 1], u[d + 2] = e[a + 2], u[d + 3] = e[a + 3]
        }
    }
    for (const f of o) delete f.hist;
    return {
        data: u,
        cells: o.filter(f => f.start !== f.end),
        totals: t,
        count: i
    }
}
const Nr = Object.freeze(Object.defineProperty({
    __proto__: null,
    buildScree: _r,
    split: cc
}, Symbol.toStringTag, {
    value: "Module"
}));

function Bn(n, o, {
    x: t,
    y: s,
    z: x,
    yaw: i,
    width: l,
    height: u,
    cols: f,
    rows: e,
    seed: r,
    loss: c = .34,
    bent: a = !1
}) {
    const d = new t1;
    d.position.set(t, s, x), d.rotation.y = i, n.add(d);
    const p = o.rng(r),
        b = -l / 2,
        h = -u / 2,
        m = l / f,
        w = u / e,
        g = [5589048, 4473668, 5064256, 6314064],
        y = (Y, X, $, E, B, q = 0, C = !1) => {
            const U = g[Math.floor(p() * g.length)];
            return o.box(d, C ? "rust" : "iron", C ? 10261124 : U, Y, X, q, $, E, B)
        };
    for (let Y = 0; Y <= f; Y++) {
        const X = b + Y * m,
            $ = !Y || Y === f,
            E = $ || Y % 3 === 0,
            B = $ ? .055 : E ? .032 : .015;
        if (a && Y === f - 1 ? (y(X - .058, .16, B, u - .26, .045).rotation.z = .041, y(X, -u * .5 + .091, B, .18, .045, .02, !0).rotation.x = .31) : (y(X, 0, B, u, E ? .071 : .038), E && y(X, 0, B + .017, u, .011, .036, !0)), Y === 0 || Y === f || E)
            for (const C of [1, e - 1]) y(X, h + C * w, .055, .094, .019, .042), o.rod(d, "iron", 6967878, [X, h + C * w, .05], [X, h + C * w, .065], .013, 6)
    }
    for (let Y = 0; Y <= e; Y++) {
        const X = h + Y * w,
            $ = !Y || Y === e,
            E = Y === e - 2 || Y === 2;
        y(0, X, l, $ ? .054 : E ? .033 : .018, E || $ ? .068 : .039, -.002), y(0, X + .007, l, .009, .009, E || $ ? .034 : .02, p() < .61)
    }
    const M = [],
        z = [],
        v = [],
        A = [],
        j = [],
        S = [],
        T = [],
        V = [];

    function I(Y, X, $, E, B) {
        const [q, C] = Y, U = X.map(([Z, W]) => new U1(q + Math.max(.003, Math.min(.997, Z)) * m, C + Math.max(.003, Math.min(.997, W)) * w)), R = Y3.triangulateShape(U, []), F = .45 + p() * .45, N = p() * (1 - F), _ = p() * (1 - F);
        for (const Z of R)
            for (const W of Z) {
                const G = U[W];
                M.push(G.x, G.y, -.003), z.push(N + F * (G.x - q) / m, _ + F * (G.y - C) / w), v.push($ * .89, $, $ * .98)
            }
        for (let Z = E; Z < B; Z++) {
            const W = U[Z],
                G = U[Z + 1],
                H = G.clone().sub(W).normalize(),
                r0 = new U1(-H.y, H.x).multiplyScalar(.0018 + p() * .0016);
            for (const [M0, n0] of [
                    [W, 0],
                    [G, 0],
                    [W, 1],
                    [G, 0],
                    [G, 1],
                    [W, 1]
                ]) A.push(M0.x + r0.x * n0, M0.y + r0.y * n0, -.002 + .003 * n0), j.push(M0.x, M0.y)
        }
    }
    for (let Y = 0; Y < f; Y++)
        for (let X = 0; X < e; X++) {
            const $ = [b + Y * m, h + X * w],
                E = p();
            if (E < c * .55 || a && Y >= f - 2 && X < e - 2) continue;
            const B = X / e;
            if (E > .75 + .48 * c - .34 * B) {
                I($, [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1]
                ], .5 + p() * .5, 0, 0);
                continue
            }
            if (p() < .68) {
                const C = Math.floor(p() * 9),
                    U = p() > .5,
                    R = Math.floor(p() * 4),
                    F = .51 + p() * .46;
                for (const [N, _] of [
                        [0, 0],
                        [1, 0],
                        [0, 1],
                        [1, 0],
                        [1, 1],
                        [0, 1]
                    ]) {
                    let Z = U ? 1 - N : N,
                        W = _;
                    for (let G = 0; G < R; G++)[Z, W] = [W, 1 - Z];
                    S.push($[0] + N * m, $[1] + _ * w, -.004), T.push((C % 3 + .009 + Z * .982) / 3, (Math.floor(C / 3) + .009 + W * .982) / 3), V.push(F * .89, F, F * .94)
                }
                continue
            }
            const q = Math.floor(p() * 4);
            for (let C = 0; C < 4; C++) {
                if (C !== q && p() < .72) continue;
                const U = (C + q) % 4,
                    R = C === q ? .17 + p() * .54 : .1 + p() * .22,
                    F = .28 + p() * .72,
                    N = p() < .56 ? 0 : 1 - F,
                    _ = [
                        [N, 0],
                        [N + F, 0]
                    ],
                    Z = 3 + Math.floor(p() * 6),
                    W = 1 + Math.floor(p() * (Z - 1));
                for (let G = 0; G <= Z; G++) {
                    const H = G / Z,
                        r0 = G === 0 || G === Z ? .07 : Math.pow(p(), 3) * .51 + .055;
                    _.push([N + F * (1 - H), Math.min(.84, R * (G === W ? 1 : r0) * (.7 + p() * .6))])
                }
                for (const G of _)
                    for (let H = 0; H < U; H++)[G[0], G[1]] = [1 - G[1], G[0]];
                I($, _, .59 + p() * .4, 2, _.length - 1)
            }
        }

    function D(Y, X, $, E) {
        if (!Y.length) return;
        const B = new p1;
        B.setAttribute("position", new v0(Y, 3)), B.setAttribute("uv", new v0(X, 2)), $ && B.setAttribute("color", new v0($, 3)), B.computeVertexNormals();
        const q = new L0(B, E);
        q.userData.noShadow = q.userData.noBake = !0, q.renderOrder = 5, d.add(q)
    }
    D(S, T, V, o.mat("paneBroken", 16777215, {
        map: "/surface/glassbreak.webp",
        side: 2,
        transparent: !0,
        depthWrite: !1,
        roughness: .36
    })), D(M, z, v, o.mat("pane", 16777215, {
        map: "/surface/glass.webp",
        side: 2,
        transparent: !0,
        depthWrite: !1,
        roughness: .31
    })), D(A, j, null, o.mat("glint", 14084319, {
        side: 2,
        roughness: .15
    }));
    const L = h + w * Math.max(1, Math.floor(e * .42)),
        P = b + m * Math.floor(f * .5);
    return e >= 3 && (y(P, L, .04, .119, .044, .047, !0), o.rod(d, "iron", 6375224, [P, L, .04], [P, L, .12], .013), o.rod(d, "iron", 6768954, [P, L, .12], [P + .096, L - .036, .13], .017, 10)), d
}
const rc = {
        mural: [16, 16, 1888, 786],
        silver: [16, 834, 1730, 865],
        wine: [16, 1731, 1710, 712],
        scrawl: [16, 2475, 1720, 700]
    },
    ac = {};

function B2(n, o, t, s, x, i, l, u, f) {
    for (let e = 0; e < o; e++) ac[n + (e + 1)] = [s + e % t * u, x + Math.floor(e / t) * f, i, l]
}
B2("post", 4, 2, 14, 14, 468, 580, 496, 604);
B2("p", 5, 5, 14, 1218, 171, 810, 198, 0);
B2("t", 12, 3, 1015, 15, 320, 270, 340, 294);
B2("m", 6, 3, 1015, 1194, 320, 401, 340, 425);
const Zr = {
    pieces: {
        width: 1920,
        height: 3200,
        rects: rc
    },
    scraps: {
        width: 2048,
        height: 2048,
        rects: ac
    }
};

function w1(n, o, t, s, x, i, l, u, f, e = 0) {
    const r = !!rc[t],
        c = t.startsWith("post"),
        a = r ? "pieces" : "scraps",
        {
            width: d,
            height: p,
            rects: b
        } = Zr[a],
        [h, m, w, g] = b[t],
        y = new S1(u, f),
        {
            uv: M
        } = y.attributes;
    for (let S = 0; S < M.count; S++) M.setXY(S, (h + M.getX(S) * w) / d, 1 - (m + (1 - M.getY(S)) * g) / p);
    const z = r ? 1 : c ? 2 : 3,
        v = o.mat("graf" + z, 16777215, {
            map: "/art/graf-" + a + ".webp",
            roughness: .92,
            alphaTest: .02,
            opacity: r ? .91 : c ? .98 : .89,
            transparent: !0,
            depthWrite: !1
        }),
        A = new L0(y, v);
    A.name = "graffiti/" + t;
    const j = .00135 + 55e-5 * z;
    return A.position.set(s + Math.sin(l) * j, x, i + Math.cos(l) * j), A.rotation.set(0, l, e), A.userData.noShadow = A.userData.noBake = !0, A.renderOrder = z, n.add(A), A
}

function Wr(n, o) {
    const t = (x, i, l, u, f, e) => w1(n, o, x, 5.5, l, i, -Math.PI / 2, u, f, e);
    t("m2", -5.05, 2.38, 1.32, .9), t("t11", -9.76, 1.11, 1.01, .66, -.13), t("wine", -3.72, 1.4, 3.98, 1.85, -.03), t("t4", -9.07, 1.77, 1.32, .82, .07), t("m6", -1.96, 1.14, 1.19, 1.14, .06), t("silver", 3.48, 1.28, 4.14, 2.03, -.02), t("t8", 4.42, 2.19, 1.72, .8, .14), t("t12", 1.81, 1.03, 1.08, .74, -.08), t("post1", 2.19, 1.85, .43, .56, -.11);
    const s = (x, i, l, u, f, e, r) => {
        const c = l * Math.PI / 2;
        w1(n, o, x, 1.35 + .22 * Math.sin(c), u, i + .22 * Math.cos(c), c, f, e, r)
    };
    s("p1", 7, 0, 1.77, .33, 1.38, .014), s("m3", 7, 2, 1.29, .4, .54), s("t6", 7, -1, .95, .39, .3, -.04), s("p3", 3.5, -1, 1.46, .32, 1.02, -.056), s("p2", 3.5, 0, 1.91, .37, 1.23, .008), s("p5", 0, -1, .85, .31, 1.08, -.03), s("p4", -3.5, 0, 1.41, .36, 1.37, .007), s("t11", -3.5, 1, 1.31, .37, .29, .1), s("t7", -7, -1, 1.59, .41, .37, .03)
}
const e0 = Math.PI,
    {
        sin: d0,
        cos: k0,
        abs: En,
        pow: I1
    } = Math,
    kr = n => new o0(...n);

function J(n, o = 0, t = 0, s = 0, x = 0) {
    const i = new t1;
    return i.position.set(o, t, s), i.rotation.set(0, x, 0, "YXZ"), n.add(i), i
}

function Wt(n, o, t, s, x) {
    const i = n.attributes.uv;
    for (let l = 0; l < i.count; l++) i.setXY(l, o + s * i.getX(l), t + x * i.getY(l));
    return n
}
const Wo = {
    mirror: ["surfaces", 2, 2, 0, .39, .48],
    enamel: ["surfaces", 2, 2, 1, .54, .06],
    steel: ["surfaces", 2, 2, 2, .68, .18],
    ink: ["surfaces", 2, 2, 3, .8, 0]
};
for (let n = 0; n < 8; n++) Wo["doc" + n] = ["papers", 4, 2, n, .94, 0];
for (let n = 0; n < 4; n++) Wo["print" + n] = ["atelier", 4, 1, n, .96, 0];

function se(n, o) {
    const {
        rod: t,
        box: s,
        block: x
    } = n, i = n.rng(o), l = (h, m) => h + (m - h) * i(), u = h => h[Math.floor(h.length * i())];

    function f(h, m, w, g, y, M, z, v = !1) {
        const A = Wo[w];
        let j;
        if (A) {
            const [T, V, I, D, L, P] = A, Y = D % V, X = I - 1 - Math.floor(D / V), $ = .009, E = .008;
            Wt(m, (Y + $) / V, (X + E) / I, (1 - 2 * $) / V, (1 - 2 * E) / I);
            const B = T === "surfaces" ? w : T;
            j = n.mat("annex-" + B, g, {
                map: "/art/annex-" + T + ".webp",
                roughness: L,
                metalness: P,
                side: _t
            })
        } else j = v ? n.mat(w, g, {
            side: _t
        }) : n.mat(w, g);
        const S = new L0(m, j);
        return S.position.set(y, M, z), h.add(S), S
    }

    function e(h) {
        const m = h.material.name;
        return (h.material.transparent || m === "annex-papers" || m === "gloss" || m === "matte") && (h.userData.noBake = h.userData.noShadow = !0), h
    }

    function r(h, m, w, g, y, M, z, v, A, j = 0) {
        if (!j && !Wo[m]) return s(h, m, w, g, y, M, z, v, A);
        const S = j ? new I3(z, v, A, 1, j) : new Re(z, v, A);
        if (Wo[m]) {
            if (["steel", "ink"].includes(m)) {
                const T = Math.min(1, .23 + Math.max(z, A) * .85),
                    V = Math.min(1, .23 + Math.max(A, v) * .72);
                Wt(S, i() * (1 - T), i() * (1 - V), T, V)
            }
        } else {
            const T = S.attributes.uv;
            for (let V = 0; V < T.count; V++) {
                const I = Math.floor(3 * V / T.count);
                T.setXY(V, T.getX(V) * (I === 0 ? A : z), T.getY(V) * (I === 1 ? A : v))
            }
        }
        return f(h, S, m, w, g, y, M)
    }

    function c(h, m, w, g, y, M = 16, z = 6) {
        const v = new o1(g.map(kr)),
            A = new Et(v, M, y, z, !1);
        return Wt(A, i(), i(), v.getLength(), y * 2 * e0), f(h, A, m, w, 0, 0, 0)
    }

    function a(h, m, w, g, y, M, z, v = 14) {
        const A = new un(z.map(([j, S]) => new U1(j, S)), v);
        if (!Wo[m]) {
            const j = z.map(T => T[0]),
                S = z.map(T => T[1]);
            Wt(A, i(), i(), Math.max(...j) * 2 * e0, Math.max(...S) - Math.min(...S))
        }
        return f(h, A, m, w, g, y, M)
    }

    function d(h, m, w, g, y, M, z, v, A) {
        const j = new Rc(1, 10, 6);
        return j.scale(z, v, A), f(h, j, m, w, g, y, M)
    }

    function p(h, m, w, g, y, M, z = 1, v = 1) {
        const A = new S1(1, 1, g, y),
            {
                position: j,
                uv: S
            } = A.attributes;
        for (let T = 0; T < j.count; T++) {
            const V = S.getX(T),
                I = S.getY(T);
            j.setXYZ(T, ...M(V, I)), S.setXY(T, V * z, I * v)
        }
        return A.computeVertexNormals(), f(h, A, m, w, 0, 0, 0, m === "fabric" || m === "paint")
    }

    function b(h, m, w, g, y) {
        h.updateWorldMatrix(!0, !1);
        const M = new o0(m, 0, w).applyMatrix4(h.matrixWorld),
            z = h.matrixWorld.elements;
        x(M.x, M.z, g, y, Math.atan2(z[8], z[10]))
    }
    return {
        kit: n,
        rand: i,
        between: l,
        pick: u,
        place: f,
        detail: e,
        slab: r,
        box: s,
        rod: t,
        tube: c,
        lathe: a,
        orb: d,
        sheet: p,
        footprint: b
    }
}
const Gr = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,;:/-+*<>=#@%?!^ùàèé&Å", "←", "→", "↑", "↓", "↵", "↹", "Ç", "Alt", "Esc", "Fin", "Ins", "Sup", "Vér", "Déf", ...Array.from({
        length: 12
    }, (n, o) => "F" + (o + 1)), "12", "16", "18", "19"],
    He = ["JAN. 1987", "JUIL. 1993", "MARS 1991", "OCT. 1989", "DÉPÔT 05", "ÉMAUX 92", "CAISSE 3", "PORCELAINE", "RÉF. 9535", "ATELIER 4", "BONS 1990", "FACTURES", "ARCHIVES", "VENTES 94", "DÉCLARÉS", "COMMANDES", "SÉRIE 120", "220 V  MONO", "DÉBIT 8 L", "2400 W", "TL 14  RVB", "F.D.O.  07", "LYON  1962", "N° 04372", "TERRE", "NOIR", "SANGUINE", "VERNIS", "05  1979", "MARS 1983", "14  1985", "BRUT"];

function nt(n, o, t, s, x, i, l, u, f, e = !1) {
    const r = Gr.indexOf(t),
        c = r >= 0 ? r : He.indexOf(t);
    if (c < 0) throw new Error("Unmapped control label " + t);
    const a = r >= 0 ? 16 : 4,
        d = r >= 0 ? 0 : 8,
        p = Wt(new S1(l, u), (c % a + .012) / a, 1 - (d + Math.floor(c / a) + .976) / 16, .976 / a, .952 / 16),
        b = new L0(p, n.kit.mat("annex-letters", f, {
            map: "/art/annex-letters.webp",
            alphaTest: .32,
            roughness: .88
        }));
    return b.position.set(s, x, i), e && (b.rotation.x = -e0 / 2), b.userData.noShadow = b.userData.noBake = !0, o.add(b), b
}
const o3 = [
    ["Esc", "", "", "F1", "F2", "F3", "F4", "", "F5", "F6", "F7", "", "F8", "F9", "F10", "F11", "F12", "Ins", "Sup", "Fin", "Déf"],
    [..."<&é34è67ù9à-=", "←", "Ins", "↑", "Fin", "Vér", "/", "*", "-"],
    ["↹", ..."AZERTYUIOP", "^", "=", "↵", "←", "↓", "→", ..."789+"],
    ["↑", ..."QSDFGHJKLM", "ù", "%", "↵", "", "", "", ..."456+"],
    ["↑", "<", ..."WXCVBN", ",", ";", ":", "!", "↑", "", "", "↑", "", ..."123", "↵"],
    ["", "", "Alt", "", "", "", "", "", "", "", "", "Alt", "", "", "←", "↓", "→", "0", "0", ".", "↵"]
];

function It(n, o, t, s, x, i, l, u, f, e = !1, r = .012, c = 16777215) {
    const a = J(o, s, x, i);
    e ? a.rotation.set(-e0 / 2, f, 0, "YXZ") : a.rotation.z = f;
    const d = n.between(-1, 1);
    return n.detail(n.sheet(a, "doc" + t, c, 6, 6, (p, b) => {
        const h = I1(Math.max(0, .66 - b + (p - .5) * d), 3),
            m = 8e-4 * (1 + d0(12 * p + 2 * b + d) * k0(15 * b + d));
        return [(p - .5) * l, (b - .5) * u + h * r * .32, m + h * r]
    })), a
}

function M2(n, o, t, s, x, i, l, u, f = 0) {
    const e = J(o, t, s, x),
        r = (c, a) => {
            const d = 1 - a,
                p = d0(27 * c + f + .7 * a) + .58 * d0(53 * c + f - a * 2.7) + .23 * d0(85 * c + a);
            return [(c - .5) * i * (.5 + d * .55) + i * .045 * d0(a * 6 + f), -.033 - l * d + .017 * d0(17 * c + f) * d * d + i * .15 * I1(En(c - .5) * 2, 2) * d, i * (.061 * p + .15 * d0(d * 4.4 + f) * d + .032 * d0(15 * d + c * 7) * d) + .015]
        };
    n.sheet(e, "fabric", u, 29, 12, r, i, l), n.sheet(e, "fabric", 15256999, 29, 1, (c, a) => {
        const [d, p, b] = r(c, .067 + a * .025);
        return [d, p, b + .001]
    }, i, .018);
    for (const c of [.1, .9]) n.rod(e, "fabric", u, [0, .005, 0], r(c, 1), .012, 5);
    return e
}

function z2(n, o, t, s, x, i, l = 0, u = !1) {
    const f = J(o, t, 3.44, s, l),
        {
            box: e,
            rod: r,
            tube: c,
            slab: a
        } = n;
    for (const p of [-1, 1]) {
        const b = p * x * .33;
        e(f, "rust", 13611416, b, 0, 0, .065, .016, .06), r(f, "metal", 6311488, [b, 0, 0], [b, -i, 0], .0045, 5)
    }
    c(f, "plastic", 3946804, [
        [-.4, 0, .03],
        [-.39, -.14, .02],
        [-.27, -i - .09, .06],
        [.01, -i, .01]
    ], .007, 12);
    const d = J(f, 0, -i, 0);
    a(d, "steel", 13028807, 0, -.025, 0, x, .05, .17, .008), e(d, "iron", 6840409, 0, -.054, 0, x - .03, .01, .155);
    for (const p of [-1, 1]) {
        const b = e(d, "paint", 12041653, 0, -.064, p * .091, x, .068, .008);
        b.rotation.x = -p * .33;
        const h = p * .039;
        for (const m of [-1, 1]) e(d, "plastic", 6709070, m * (x / 2 - .022), -.08, h, .032, .073, .038);
        (!u || p === -1) && r(d, "gloss", 12236197, [-x / 2 + .033, -.092, h], [x / 2 - .033, -.092, h], .015, 10)
    }
    u && (c(d, "plastic", 4536113, [
        [x * .4, -.055, .03],
        [x * .46, -.23, .035],
        [x * .39, -.42, .09],
        [x * .38, -.54, .06]
    ], .004, 10), e(d, "plastic", 10784888, x * .38, -.555, .06, .025, .048, .03).rotation.z = -.16)
}

function Hr(n, o, t, s) {
    const x = J(o, t, 0, .33),
        {
            rod: i,
            box: l,
            tube: u,
            slab: f,
            orb: e,
            lathe: r
        } = n,
        c = [
            [.042, .041, .575, .09],
            [.21, .133, .603, .11],
            [.264, .196, .655, .24],
            [.293, .225, .755, .57],
            [.297, .231, .803, .7],
            [.315, .245, .817, .76],
            [.323, .253, .835, .89],
            [.319, .25, .852, .95],
            [.306, .24, .857, .99],
            [.278, .187, .855, .94],
            [.263, .178, .842, .8],
            [.259, .174, .824, .75],
            [.235, .162, .713, .28],
            [.204, .126, .666, .13],
            [.128, .074, .637, .04],
            [.04, .04, .62, .01],
            [.034, .034, .615, 0]
        ],
        a = [],
        d = [],
        p = [],
        b = 40,
        h = (y, M) => Math.sign(y) * I1(En(y), M);
    c.forEach(([y, M, z, v], A) => {
        const j = A === 0 || A > 13 ? .98 : .53;
        for (let S = 0; S <= b; S++) {
            const T = S / b * 2 * e0 - e0,
                V = h(d0(T), j),
                I = h(k0(T), j),
                D = s === 2 && S === 23 ? Math.max(0, .058 - .015 * En(A - 8)) : 0;
            a.push(y * V, z - D, M * I + (A > 8 ? .019 : 0));
            const L = .052 + v * (s === 2 ? .352 : .432);
            d.push(.5 + L * V * (s === 1 ? -1 : 1), .5 + I * L * (s === 0 ? -1 : 1));
            const P = A * (b + 1) + S;
            A > 0 && S > 0 && p.push(P - b - 2, P - b - 1, P, P - b - 2, P, P - 1)
        }
    });
    const m = new p1;
    m.setAttribute("position", new v0(a, 3)), m.setAttribute("uv", new v0(d, 2)), m.setIndex(p), m.computeVertexNormals(), n.place(x, m, "enamel", [16775664, 14669250, 16248033][s], 0, 0, 0), i(x, "metal", 4669751, [0, .608, .019], [0, .625, .019], .04, 18), i(x, "matte", 1644308, [0, .624, .019], [0, .626, .019], .031, 14);
    for (const y of [-1, 1]) l(x, "iron", 12039586, 0, .627, .019, .062, .003, .004, y * .7);
    const w = s === 2 ? 9535849 : 10722435,
        g = J(x, 0, .855, -.202, s === 0 ? .09 : -.24);
    if (r(g, "metal", w, 0, 0, 0, [
            [.036, 0],
            [.036, .01],
            [.022, .02],
            [.019, .082],
            [.024, .087],
            [.024, .117],
            [.014, .125],
            [.013, .152]
        ], 12), s !== 2) {
        u(g, "metal", w, [
            [0, .087, 0],
            [0, .088, .053],
            [0, .08, .134],
            [0, .063, .149],
            [0, .041, .15]
        ], .013, 10, 9), i(g, "rust", 15254160, [0, .033, .15], [0, .049, .15], .018), i(g, "matte", 3221272, [0, .031, .15], [0, .034, .15], .014);
        for (const y of [0, e0 / 2]) {
            const M = .049 * k0(y + .4),
                z = .049 * d0(y + .4);
            i(g, "metal", w, [-M, .148, -z], [M, .148, z], .007);
            for (const v of [-1, 1]) e(g, "metal", w, M * v, .148, z * v, .009, .009, .009)
        }
        i(g, "gloss", 8230035, [0, .156, 0], [0, .161, 0], .011)
    } else i(g, "rust", 13482655, [0, .132, 0], [.01, .161, 0], .012, 6), i(g, "matte", 2431254, [0, .085, .011], [0, .085, .025], .013), u(x, "metal", 6772796, [
        [0, .844, -.155],
        [.13, .704, -.102],
        [.14, .654, .02],
        [.08, .63, .03]
    ], .002, 11, 4);
    for (const y of [-1, 1]) {
        const M = y * .202;
        l(x, "iron", 13867896, M, .601, -.282, .037, .315, .026), i(x, "rust", 12165521, [M, .474, -.283], [M, .68, .107], .016, 6), l(x, "iron", 9930615, M, .672, -.081, .029, .026, .39), i(x, "rust", 13087379, [M, .53, -.284], [M, .532, -.254], .014, 6)
    }
    r(x, "iron", 13877420, 0, .37, .017, [
        [.031, 0],
        [.035, .014],
        [.037, .1],
        [.044, .11],
        [.044, .125],
        [.027, .137],
        [.027, .21],
        [.04, .22],
        [.04, .245]
    ], 12), u(x, "rust", 12826539, [
        [0, .45, .008],
        [0, .37, .01],
        [0, .337, -.057],
        [0, .36, -.122],
        [0, .44, -.167],
        [0, .448, -.289]
    ], .024, 14, 9), i(x, "iron", 13545615, [0, .448, -.275], [0, .448, -.226], .039), u(x, "metal", w, [
        [0, .825, -.198],
        [0, .55, -.2],
        [0, .31, -.23],
        [.091, .267, -.23]
    ], .009, 10)
}

function Qr(n, o, t, s) {
    const x = J(o, t, 1.598, .04),
        {
            box: i,
            rod: l,
            between: u,
            detail: f,
            slab: e
        } = n,
        r = .307,
        c = .387;
    i(x, "rust", 11309691, 0, 0, .007, r * 2 + .032, c * 2 + .032, .031), e(x, "steel", 6837062, 0, 0, .023, r * 2, c * 2, .016);
    for (const h of [-1, 1]) {
        i(x, "metal", 9534825, h * (r + .006), 0, .031, .013, c * 2 + .026, .018), i(x, "metal", 7693392, 0, h * (c + .006), .031, r * 2, .014, .017);
        for (const m of [-.314, .314]) l(x, "metal", 4799538, [h * (r + .005), m, .038], [h * (r + .005), m, .045], .006, 6)
    }
    const a = s === 1 ? .091 : -.091,
        d = s === 1 ? -.027 : .073,
        p = [];
    for (const h of [-1, 1])
        for (const m of [-1, 1]) p.push(Math.atan2(m * c - d, h * r - a));
    for (let h = 0; h < 15; h++) p.push(-e0 + (h + u(.1, .9)) * e0 * 2 / 15);
    p.sort((h, m) => h - m);
    const b = p.map(h => {
        const m = k0(h),
            w = d0(h),
            g = Math.min((Math.sign(m) * r - a) / m, (Math.sign(w) * c - d) / w),
            y = s === 0 ? 0 : s === 1 ? u(.075, .35) : u(.4, .96);
        return [
            [a + m * g, d + w * g],
            [a + m * g * y, d + w * g * y]
        ]
    });
    if (s === 2) {
        for (let h = 0; h < 5; h++) {
            const m = (h - 2) * .11;
            f(n.tube(x, "concrete", 12036758, [
                [m + .03, -.31, .031],
                [m - .003, -.13, .027],
                [m + .023, .131, .028],
                [m, .312, .032]
            ], .009, 11, 5))
        }
        for (const h of [-1, 1]) f(l(x, "iron", 6309940, [.054, h * .22, .029], [.054, h * .22, .036], .014, 6))
    }
    if (s === 0) n.place(x, new S1(2 * r, 2 * c), "mirror", 12040109, 0, 0, .036);
    else
        for (let h = 0; h < b.length; h++) {
            if (s === 2 && (h < 4 || h === 9 || h === 13)) continue;
            const [m, w] = b[h], [g, y] = b[(h + 1) % b.length], M = [m, g, y, w], z = M.reduce(([S, T], [V, I]) => [S + V * .25, T + I * .25], [0, 0]), v = new p1, A = u(.969, .996), j = u(.001, .009);
            v.setAttribute("position", new v0(M.flatMap(([S, T], V) => [S * A + z[0] * (1 - A), T * A + z[1] * (1 - A), V > 1 ? j : 0]), 3)), v.setAttribute("uv", new v0(M.flatMap(([S, T]) => [S / (2 * r) + .5, T / (2 * c) + .5]), 2)), v.setIndex([0, 1, 2, 2, 3, 0]), v.computeVertexNormals(), f(n.place(x, v, "mirror", n.pick([16182498, 13750983, 12044233, 9016987]), 0, 0, .036)), f(l(x, "gloss", 11379345, [...w, .036 + j], [...y, .036 + j], .0015, 4))
        }
    e(x, "enamel", 15129033, 0, -.441, .072, .67, .031, .17, .011);
    for (const h of [-.21, .21]) i(x, "rust", 10189921, h, -.485, .041, .031, .091, .022)
}

function ic(n, o, t, s, x, i) {
    const {
        box: l,
        rod: u,
        slab: f,
        tube: e,
        footprint: r
    } = n, c = J(o, t, 0, s, x), a = i * .072;
    for (const d of [.205, .739]) {
        u(c, "rust", 13088656, [-a / 2 - .056, d, .157], [a / 2 + .056, d, .157], .034);
        for (const p of [-1, 1]) u(c, "metal", 7695963, [p * a / 2, d, .157], [p * (a / 2 + .03), d, .157], .05, 6), l(c, "rust", 12562058, p * a * .34, d, .064, .043, .045, .112)
    }
    for (let d = 0; d < i; d++) {
        const p = (d - i / 2 + .5) * .072,
            b = d === 3 || d === i - 2 ? "rust" : "paint";
        for (const h of [-1, 1]) f(c, b, 11053728, p, .472, .157 + .05 * h, .056, .643, .064, .023);
        for (const h of [.201, .744]) l(c, "iron", 9536356, p, h, .157, .052, .086, .084)
    }
    for (const d of [-1, 1]) {
        const p = d * (a / 2 + .174),
            b = d === -1 ? .739 : .205;
        e(c, "iron", 13679539, [
            [p, .005, .157],
            [p, b - .045, .157],
            [p - .018 * d, b, .157],
            [d * (a / 2 + .038), b, .157]
        ], .015, 10), u(c, "metal", 8349504, [p - .044 * d, b, .157], [p - .044 * d, b + .052, .157], .018, 6), u(c, "plastic", 5391416, [p - .044 * d, b + .042, .157], [p - .044 * d, b + .078, .157], .031, 10)
    }
    r(c, 0, .153, a + .32, .225)
}

function Jr(n, o) {
    const {
        rod: t,
        box: s,
        slab: x,
        footprint: i
    } = n, l = J(o, 9.34, 0, -3.69, e0);
    i(l, 0, .263, 1.66, .53);
    for (const u of [-1, 1])
        for (const f of [.054, .475]) s(l, "rust", 9660736, u * .748, .069, f, .049, .138, .052);
    s(l, "iron", 4999233, 0, .988, .033, 1.65, 1.786, .03);
    for (const u of [.135, 1.531, 1.887]) x(l, "steel", 8359556, 0, u, .27, 1.666, .05, .537, .006);
    for (let u = 0; u <= 4; u++) x(l, "steel", 11911090, (u - 2) * .409, .995, .256, .023, 1.79, .511);
    for (let u = 0; u < 4; u++) {
        const f = (u - 1.5) * .409;
        if (t(l, "rust", 9991764, [f - .2, 1.411, .251], [f + .2, 1.411, .251], .011), u === 1) {
            M2(n, l, f, 1.411, .267, .304, 1.102, 6713967, .4), x(l, "wood", 11839107, f, 1.613, .27, .325, .111, .307).rotation.y = -.088;
            for (let a = 0; a < 3; a++) x(l, "paper", 11646386, f + .028, 1.676 + a * .017, .284, .253, .017, .302).rotation.y = .14 - a * .115;
            continue
        }
        const e = [0, 0, .139, .846][u],
            r = J(l, f - .197, 0, .529, -e),
            c = u === 0 ? 10135966 : u === 2 ? 7575183 : 7768194;
        x(r, "steel", c, .198, 1.006, 0, .394, 1.696, .032, .006), e && i(r, .194, 0, .402, .045);
        for (const a of [.289, 1.54])
            for (let d = 0; d < 6; d++) {
                const p = a + d * .028;
                s(r, "matte", 2960164, .196, p, .016, .233, .014, .002), s(r, "iron", c, .196, p + .006, .021, .241, .011, .014).rotation.x = .423
            }
        s(r, "metal", 7694681, .198, 1.412, .019, .127, .067, .012), s(r, "paper", 11836293, .198, 1.411, .026, .11, .043, .004), nt(n, r, String(16 + u), .198, 1.411, .0286, .049, .043, 4469545), x(r, "iron", 6971736, .324, 1.054, .02, .061, .17, .025, .008);
        for (const a of [1.01, 1.114]) t(r, "metal", 6837316, [.326, a, .024], [.326, a, .066], .009, 6);
        t(r, "metal", 8550247, [.326, 1.01, .066], [.326, 1.114, .066], .012);
        for (const a of [.354, .997, 1.681]) t(r, "metal", 9733751, [0, a - .045, .023], [0, a + .045, .023], .012)
    }
}

function n3(n, o, t, s, x, i, l, u) {
    const f = u * 3 % 7 * .18,
        e = u * 2 % 9 * .18 + (s === 0 ? .07 : 0),
        r = (d, p, b, h) => {
            if (p - d < .002 || h - b < .002) return;
            const m = n.box(o, "tile", i, (d + p - t) / 2, (b + h) / 2, .016, p - d, h - b, .032);
            m.userData.uvOffset = [f + d, e + b - s], m.userData.coating = 10, m.userData.chart = [4]
        },
        c = new Map;
    for (const [d, p] of l) {
        const b = s + p * .18 - (s === 0 ? .07 : 0);
        b < s || b + .18 > x || d * .18 + .18 > t || (c.has(b) || c.set(b, []), c.get(b).push(d * .18))
    }
    let a = s;
    for (const [d, p] of [...c].sort((b, h) => b[0] - h[0])) {
        r(0, t, a, d);
        let b = 0;
        for (const h of p.sort((m, w) => m - w)) {
            r(b, h, d, d + .18);
            const m = h - t / 2,
                w = n.box(o, "concrete", 9336163, m + .09, d + .09, .009, .18, .18, .018);
            w.userData.uvOffset = [n.rand() * 1.8, n.rand() * 1.8], w.userData.chart = [4];
            for (let v = 0; v < 4; v++) {
                const A = m + .027 + .041 * v,
                    j = n.box(o, "concrete", 10191980, A, d + .078, .018, .021, n.between(.045, .126), .006);
                j.rotation.z = .139, j.userData.uvOffset = [n.rand(), n.rand()]
            }
            const g = new G1,
                y = n.between(.043, .16),
                M = n.between(.028, .12);
            g.moveTo(0, 0), g.lineTo(y, 0), g.lineTo(y * .57, M * .34), g.lineTo(y * .37, M * .312), g.lineTo(0, M), g.closePath();
            const z = new ln(g, {
                depth: .012,
                bevelEnabled: !1
            });
            Wt(z, .007, .006, 1, 1), n.rand() < .5 ? n.place(o, z, "tile", i, m + .001, d + .001, .021) : n.place(o, z, "tile", i, m + .179, d + .179, .021).rotation.z = e0, b = h + .18
        }
        r(b, t, d, d + .18), a = d + .18
    }
    r(0, t, a, x)
}

function Kr(n, o) {
    n.name = "Vestiaires";
    const {
        box: t,
        rod: s,
        slab: x,
        tube: i,
        footprint: l
    } = o;
    let u = 0;

    function f(d, p, b, h, m = [], w = [], g = 2.27) {
        const y = J(n, d, 0, p, h),
            M = Math.min(1.19, g);
        n3(o, y, b, 0, M, 9349025, m, u++), g > M && n3(o, y, b, M, g, 15196885, w, u++), t(y, "iron", 6382425, 0, M - .021, .031, b, .041, .017), t(y, "concrete", 7499881, 0, .057, .027, b, .11, .037), t(y, "paint", 12040097, 0, g, .024, b, .026, .044)
    }
    f(8.05, -10.5, 4.496, 0, [
        [6, 2],
        [6, 3],
        [7, 3],
        [11, 4],
        [12, 4],
        [17, 1],
        [18, 1],
        [18, 2],
        [21, 5]
    ], [
        [19, 4],
        [20, 4],
        [20, 3],
        [7, 5]
    ]), f(5.8, -9.285, 2.351, e0 / 2, [
        [2, 1],
        [2, 2],
        [3, 2],
        [4, 2],
        [8, 5]
    ], [
        [2, 3]
    ]), f(5.8, -4.485, 1.532, e0 / 2, [
        [4, 2],
        [4, 3],
        [5, 3],
        [5, 4]
    ]), f(6.281, -3.65, .897, e0), f(9.348, -3.65, 1.814, e0, [], [
        [1, 4],
        [2, 4],
        [3, 4]
    ]), f(10.3, -9.632, 1.648, -e0 / 2, [
        [4, 2],
        [5, 2],
        [6, 3]
    ], [
        [1, 4]
    ]), f(10.3, -7, 3.616, -e0 / 2, [
        [2, 3],
        [2, 4],
        [3, 4]
    ], [], .91), f(10.3, -4.464, 1.453, -e0 / 2, [
        [4, 3],
        [5, 3]
    ], [
        [1, 1],
        [2, 0],
        [2, 1],
        [3, 1],
        [2, 2]
    ]);
    const e = J(n, 8.36, 0, -10.5);
    l(e, 0, .315, 2.37, .593), l(e, 1.626, .163, .281, .325), l(e, -1.421, .105, .208, .213);
    for (const [d, p] of [-.797, 0, .797].entries()) Hr(o, e, p, d), Qr(o, e, p, [1, 0, 2][d]);
    i(e, "rust", 13286301, [
        [-1.898, .267, .024],
        [-1.89, .267, .091],
        [-1.8, .267, .1],
        [1.57, .267, .1]
    ], .017, 12);
    for (const d of [-1.89, -1.31, -.444, .44, 1.321]) t(e, "iron", 12760747, d, .267, .066, .029, .045, .089);
    for (const d of [.13, .248]) {
        const p = d < .2 ? 1.562 : 1.689;
        s(e, "rust", 13546127, [p, .001, d], [p, 3.45, d], .041, 12);
        for (const b of [.16, .831, 1.635, 2.822]) s(e, "iron", 10391418, [p, b - .032, d], [p, b + .032, d], .057, 10), t(e, "iron", 8087637, p, b, d * .5, .087, .038, d)
    }
    i(e, "iron", 12099720, [
        [1.65, .269, .101],
        [1.72, .269, .103],
        [1.72, .45, .113],
        [1.689, .54, .248]
    ], .022, 10);
    const r = -1.421;
    x(e, "enamel", 13155998, r, 1.335, .119, .201, .341, .169, .028), t(e, "plastic", 8679750, r, 1.381, .206, .042, .152, .008), t(e, "metal", 4274992, r, 1.191, .206, .178, .036, .009), s(e, "metal", 7889751, [r, 1.13, .164], [r, 1.19, .164], .02), It(o, e, 6, -1.994, 1.614, .035, .614, .864, .027);
    const c = x(e, "matte", 10721125, -.102, 1.193, .134, .09, .033, .06, .015);
    c.rotation.y = -.23, s(e, "iron", 12430999, [.998, 1.084, .146], [1.352, 1.084, .146], .011);
    for (const d of [.998, 1.352]) s(e, "rust", 11313027, [d, 1.084, .146], [d, 1.084, .033], .014);
    M2(o, e, 1.238, 1.084, .146, .299, .631, 9596513, 1.83);
    const a = J(n, 5.8, 0, -9.528, e0 / 2);
    l(a, 0, .311, .558, .541), o.lathe(a, "enamel", 15986139, 0, 1.17, .329, [
        [.001, 0],
        [.105, .01],
        [.196, .03],
        [.246, .077],
        [.257, .118],
        [.257, 1.073],
        [.239, 1.114],
        [.207, 1.132],
        [.136, 1.147],
        [.001, 1.153]
    ], 24), x(a, "steel", 13024680, 0, 1.811, .585, .149, .143, .016, .005), nt(o, a, "SÉRIE 120", 0, 1.848, .594, .133, .037, 3688515), nt(o, a, "220 V  MONO", 0, 1.803, .594, .123, .031, 5587761), nt(o, a, "2400 W", 0, 1.766, .594, .091, .022, 5587761), s(a, "iron", 6838088, [0, 1.989, .57], [0, 1.989, .598], .054, 20), s(a, "paper", 13284503, [0, 1.989, .598], [0, 1.989, .601], .045, 20), t(a, "iron", 6697779, .008, 2.001, .602, .004, .043, .002).rotation.z = -.588;
    for (const d of [1.424, 2.086]) s(a, "iron", 7695713, [0, d, .329], [0, d + .032, .329], .261, 24), t(a, "rust", 10060391, 0, d, .089, .34, .087, .156);
    for (const d of [-1, 1]) {
        const p = d * .094;
        i(a, "rust", 11375213, [
            [p, 1.222, .32],
            [p, 1.001, .32],
            [p, .939, .15],
            [p, .875, .111],
            [p, .006, .111]
        ], .019, 15), s(a, "iron", 11242346, [p, 1.04, .316], [p, 1.106, .316], .034, 6), s(a, "metal", 8612179, [p, 1.073, .32], [p, 1.073, .421], .01), s(a, "iron", d === 1 ? 7440523 : 10111289, [p, 1.073, .411], [p, 1.073, .435], .047, 12)
    }
    for (let d = 0; d < 2; d++) {
        const p = 2.67 + d * .21;
        s(n, "rust", 13152152, [5.935, p, -10.397], [10.297, p, -10.397], .044, 10), s(n, "iron", 10590855, [5.92, p, -10.496], [5.92, p, -3.653], .051, 10);
        for (let b = 0; b < 5; b++) {
            const h = -10.001 + b * 1.453;
            s(n, "rust", 10983300, [5.92, p, h], [5.92, p, h + .072], .063), t(n, "iron", 9208437, 5.86, p, h + .035, .12, .038, .06)
        }
    }
    Jr(o, n), ic(o, n, 10.3, -7.314, -e0 / 2, 18), z2(o, n, 8.01, -8.712, 1.589, .32, .021, !0), z2(o, n, 8.01, -5.337, 1.589, .32), p5(o, n)
}

function t5(n, o) {
    const {
        rod: t,
        box: s,
        tube: x,
        sheet: i,
        between: l,
        detail: u,
        slab: f
    } = n;
    for (const e of [-1, 1]) {
        const r = J(o, 10.3, 0, e * .901, -e0 / 2),
            c = e === 1 ? 34 : 19;
        e === 1 && n.footprint(r, .476, .201, .821, .377);
        const a = 1.768;
        f(r, "steel", 13157042, 0, 3.051, .109, a, .081, .082, .009);
        for (const h of [-.792, .792]) s(r, "rust", 15256999, h, 3.057, .05, .077, .117, .088);
        const d = (h, m) => .121 * h * I1(m / c, 1.9) * (e === 1 ? -.61 : 1),
            p = (h, m) => .025 * d0(m * .36 + h * 4.2) * h * h + .016 * d0(3.2 * h) * h * h;
        for (let h = 0; h < c; h++) {
            if ((h === 23 || h === 32) && e === 1) continue;
            const m = e === 1 && [16, 17, 29, 30, 31, 33].includes(h) || e === -1 && [14, 15, 18].includes(h),
                w = l(.56, .74),
                g = h === 31 || h === 18 ? .264 : .049,
                y = n.pick([13749439, 13289920, 12564905, 13619139]);
            i(r, "paint", y, m ? 18 : 9, 2, (M, z) => {
                const v = M * 2 - 1,
                    A = z - .5,
                    j = m ? I1(Math.max(0, .86 - (v - .38) * 2), 2) : 0,
                    S = m ? Math.max(0, 1 - En(v - .37) * 2.7) * .087 : 0,
                    T = w + (m ? Math.sin(4 * v) * .8 : 0),
                    V = m ? g * I1(Math.max(0, v + .19), 2) : 0;
                return [v * a * .5 - V * .19 - S * .05, 2.98 - h * .044 + d(v, h) + .059 * A * d0(T) + v * v * .006 + p(v, h) * .3 - V + S, .11 + .059 * A * k0(T) - .01 * A * A + .009 * d0(2.2 * h) * v * v + V * .6 + j * .002 - S * .28]
            }, a, .061)
        }
        for (const h of [-.774, .713]) {
            const m = h * a * .5,
                w = 2.98 - (c - .5) * .044 + d(h, c);
            for (const g of [-.025, .025]) {
                const M = e === 1 && h > 0 ? [
                    [m, 3.049, .11 + g],
                    [m, 2.38, .11 + g],
                    [m + .085, 2.049, .164 + g],
                    [m + .036, 1.715, .206 + g],
                    [m - .113, 1.061, .199 + g]
                ] : [
                    [m, 3.049, .11 + g],
                    [m, w, .11 + g]
                ];
                M.length === 2 ? u(t(r, "fabric", 10786674, ...M, .005, 4)) : u(x(r, "fabric", 10786674, M, .005, 15, 4))
            }
        }
        const b = e === 1 ? .846 : -.842;
        x(r, "fabric", 13351320, [
            [b, 3.034, .112],
            [b - .006, 2.407, .114],
            [b - .012, 1.931, .144],
            [b - .032, 1.866, .174],
            [b - .047, 1.943, .168],
            [b - .052, 3.027, .149]
        ], .0033, 22, 4), t(r, "wood", 14401696, [b - .032, 1.816, .172], [b - .032, 1.898, .172], .009, 6)
    }
}

function Qe(n, o, t, s, x, i = .143) {
    const {
        box: l,
        rod: u,
        tube: f,
        detail: e
    } = n;
    l(o, "metal", 6445135, t, s + .03, x, .128, .057, .006), l(o, "paper", n.pick([12497818, 13943198, 9671039]), t, s + .03, x + .004, .109, .034, .002);
    const r = Math.abs(Math.round(o.position.y * 163 + o.position.z * 207 + t * 37)) % 16;
    nt(n, o, He[r], t, s + .03, x + .0056, .096, .027, 4997941);
    for (const a of [-1, 1]) e(u(o, "metal", 7564133, [t + a * i * .5, s - .029, x], [t + a * i * .5, s - .029, x + .01], .015, 6));
    const c = i * .5;
    f(o, "metal", 10852997, [
        [t - c, s - .03, x],
        [t - c, s - .03, x + .029],
        [t - c + .013, s - .03, x + .043],
        [t + c - .013, s - .03, x + .043],
        [t + c, s - .03, x + .029],
        [t + c, s - .03, x]
    ], .007, 10, 6)
}

function ce(n, o, t, s, x, i, l, u) {
    const {
        box: f,
        slab: e,
        footprint: r,
        pick: c,
        between: a
    } = n, d = J(o, t, 0, s, x), p = .498, b = .626, h = .101 + .31 * i, m = Math.max(...l);
    r(d, 0, m * .5, p, b + .03 + m), f(d, "iron", 6314055, 0, .048, 0, p - .048, .094, b - .048), e(d, "steel", u, 0, h - .018, 0, p, .036, b, .006);
    for (const w of [-1, 1]) e(d, "steel", u, w * (p / 2 - .012), h / 2 + .033, 0, .024, h - .087, b, .005);
    e(d, "steel", 8682608, 0, h / 2 + .032, -b / 2 + .017, p - .023, h - .096, .034), f(d, "matte", 1907480, 0, (h + .061) / 2, -.228, p - .041, h - .104, .112);
    for (let w = 0; w < i; w++) {
        const g = .224 + w * .31,
            y = J(d, 0, g, .307 + l[w]);
        if (f(d, "metal", 4341299, 0, g - .152, .055, p - .034, .019, .517), !(w === 2 && !l[w] && i === 5) && (e(y, "steel", u, 0, 0, .007, p - .04, .292, .034, .006), Qe(n, y, 0, .034, .026, .172), l[w] > .014)) {
            e(y, "iron", 6051146, 0, -.116, -.255, p - .07, .023, .498);
            for (const M of [-1, 1]) e(y, "steel", 8550504, M * .203, -.027, -.26, .019, .206, .51), f(y, "iron", 8485225, M * .218, -.044, -.247, .018, .024, .487);
            if (w !== 3 || i === 4) {
                const M = Math.floor(a(5, 13));
                for (let z = 0; z < M; z++) {
                    const v = c([13812106, 9873041, 12027492, 14203272, 9860712]),
                        A = J(y, a(-.008, .011), -.091, -.042 - z * .027);
                    A.rotation.x = -.088 - .032 * z;
                    const j = a(.178, .23);
                    f(A, "paper", v, 0, j / 2, 0, .366, j, .025), f(A, "paper", 12893609, 0, j - .007, 0, .356, .027, .014), f(A, "paper", v, a(-.125, .125), j + .009, .009, .087, .027, .004)
                }
            }
        }
    }
    return J(d, 0, h, 0)
}

function o5(n, o) {
    const {
        slab: t,
        rod: s,
        box: x,
        lathe: i,
        tube: l,
        sheet: u,
        detail: f,
        orb: e
    } = n, r = 15195327;
    t(o, "steel", 14801867, 0, .092, 0, .488, .164, .461, .009), t(o, "steel", 15985625, 0, .092, .225, .491, .161, .037, .008);
    for (const h of [-.166, .164])
        for (const m of [-.154, .154]) x(o, "plastic", 2696478, h, .008, m, .041, .016, .045);
    for (const h of [.071, .127]) x(o, "matte", 4538164, .107, h, .244, .203, .049, .006), x(o, "plastic", 10852484, .107, h, .247, .199, .043, .005), x(o, "matte", 2433822, .099, h + .003, .251, .161, .01, .004), x(o, "plastic", 9206889, .179, h - .012, .254, .032, .011, .009);
    for (let h = 0; h < 13; h++) f(x(o, "matte", 5326905, -.208 + .013 * h, .051, .244, .005, .041, .002));
    t(o, "plastic", 6443840, -.188, .129, .247, .046, .032, .009, .003), x(o, "plastic", 10055995, -.092, .129, .247, .017, .007, .004);
    const c = J(o, .007, .174, .008, -.064);
    i(c, "plastic", 9274230, 0, 0, 0, [
        [.153, .001],
        [.152, .02],
        [.134, .028],
        [.122, .048],
        [.118, .071]
    ], 16);
    const a = J(c, 0, .211, .005);
    a.rotation.x = -.058, t(a, "steel", 14800828, 0, 0, .079, .394, .326, .219, .017), t(a, "plastic", 9733743, 0, .005, -.078, .337, .27, .198, .022), t(a, "plastic", 7497818, 0, .004, -.163, .262, .19, .078, .018);
    for (let h = -1; h <= 1; h += 2) {
        for (let m = 0; m < 13; m++) f(x(a, "matte", 4208686, h * .169, .073 - m * .0115, -.102, .003, .004, .094));
        for (let m = 0; m < 9; m++) f(x(a, "matte", 5327422, h * .101, .163, .016 + m * .009, .091, .002, .003))
    }
    t(a, "plastic", 12036748, 0, 0, .164, .4, .331, .093, .017), t(a, "matte", 6248009, 0, .013, .21, .349, .264, .05, .012);
    for (const h of [-1, 1]) t(a, "steel", r, h * .181, .012, .22, .036, .275, .048, .009), t(a, "steel", r, 0, h * .142 + .012, .22, .392, .034, .048, .009);
    t(a, "steel", 16183260, 0, -.141, .225, .378, .043, .048, .007);
    const d = (h, m) => {
        const w = h - .5,
            g = m - .5;
        return [.329 * w, .013 + .249 * g, .251 - .031 * (w * w + g * g)]
    };
    u(a, "mirror", 5068374, 18, 14, d);
    for (let h = 0; h < 7; h++) {
        const m = h * 2 * e0 / 7 + .082,
            w = [];
        for (let g = 0; g < 4; g++) {
            const y = g * .043,
                M = .723 + y * k0(m),
                z = .206 + y * d0(m) * 1.23 + n.between(-.01, .01),
                [v, A, j] = d(M, z);
            w.push([v, A, j + 8e-4])
        }
        f(l(a, "matte", h % 2 === 0 ? 1513493 : 4868931, w, 68e-5, 4, 3))
    }
    for (let h = 0; h < 3; h++) x(a, "plastic", 6839884, .054 + .024 * h, -.141, .251, .017, .008, .007);
    x(a, "plastic", 6315601, .148, -.14, .254, .043, .021, .014), x(a, "plastic", 5595449, .122, -.139, .25, .006, .007, .004), x(a, "iron", 7826007, -.116, -.139, .251, .092, .019, .003), nt(n, a, "TL 14  RVB", -.116, -.139, .253, .08, .019, 12826782), x(o, "paper", 12234129, -.071, .098, .244, .082, .021, .002), nt(n, o, "F.D.O.  07", -.071, .098, .2454, .076, .018, 4537904);
    const p = J(o, -.04, .023, .392, -.075);
    p.rotation.x = .066, t(p, "plastic", 12235164, 0, 0, 0, .474, .033, .17, .011), x(p, "matte", 3354409, 0, .016, 0, .452, .006, .15);
    for (let h = 0; h < 6; h++)
        for (let m = 0; m < 21; m++) {
            if (h === 0 && (m === 2 || m === 7 || m === 11) || m === 9 && h === 3 || h === 4 && m === 5 || h === 5 && m > 3 && m < 11 || h === 3 && m === 16) continue;
            const w = -.212 + m * .0213,
                g = -.063 + h * .0246,
                y = n.pick([12233100, 11707785, 13220767, 12365464]);
            f(x(p, "plastic", m === 16 || h === 0 ? 9536623 : y, w, .025, g, .019, .014, .021)), o3[h][m] && nt(n, p, o3[h][m], w, .0324, g - .001, .015, .013, 5918525, !0)
        }
    x(p, "plastic", 12300698, -.063, .026, .06, .165, .016, .021);
    const b = J(o, .284, 0, .371, .36);
    e(b, "plastic", 11379085, 0, .018, 0, .034, .017, .052), x(b, "plastic", 4472115, 0, .031, -.018, .003, .004, .032), l(o, "plastic", 5326910, [
        [.288, .018, .34],
        [.263, .007, .284],
        [.346, .006, .207],
        [.364, .006, .03],
        [.292, .009, -.058],
        [.277, .004, -.214],
        [.198, .011, -.275],
        [.14, .064, -.237]
    ], .0036, 28), l(o, "plastic", 5130558, [
        [-.128, .027, .321],
        [-.217, .007, .282],
        [-.29, .005, .102],
        [-.272, .005, -.153],
        [-.17, .006, -.284],
        [-.129, .097, -.231]
    ], .0045, 24)
}

function n5(n, o, t, s) {
    const {
        rod: x,
        box: i,
        slab: l,
        lathe: u,
        tube: f,
        footprint: e
    } = n, r = J(o, t, 0, s, 2.13);
    e(r, 0, -.045, .54, .597);
    for (let a = 0; a < 5; a++) {
        const d = J(r, 0, 0, 0, a * 2 * e0 / 5);
        i(d, "iron", 5328452, 0, .109, .141, .04, .031, .308).rotation.x = .174, x(d, "plastic", 3551274, [0, .034, .282], [0, .093, .282], .018);
        for (const p of [-1, 1]) x(d, "plastic", 2564641, [p * .004, .032, .293], [p * .022, .032, .293], .032, 10)
    }
    u(r, "iron", 7959664, 0, .075, 0, [
        [.037, .002],
        [.042, .029],
        [.037, .086],
        [.033, .207],
        [.029, .225],
        [.025, .307],
        [.053, .326]
    ], 12), l(r, "plastic", 3616810, 0, .388, 0, .452, .062, .445, .024), l(r, "fabric", 7172455, 0, .439, .01, .47, .093, .446, .044);
    const c = J(r, 0, .71, -.274, -.11);
    c.rotation.x = -.121, f(r, "metal", 7102806, [
        [0, .364, -.104],
        [0, .357, -.24],
        [0, .415, -.319],
        [0, .659, -.321],
        [0, .706, -.295]
    ], .024, 14), l(c, "plastic", 3616554, 0, 0, -.021, .441, .332, .043, .021), l(c, "fabric", 6908760, 0, 0, .021, .44, .331, .075, .035);
    for (const a of [.366, .476]) x(r, "metal", 5129789, [-.019, a, -.294], [.019, a, -.294], .012, 6);
    x(r, "metal", 8221022, [0, .344, .014], [.289, .321, .046], .009, 6), l(r, "plastic", 3682090, .27, .322, .042, .093, .027, .032, .011)
}

function vo(n, o, t, s, x, i, l = !1) {
    const {
        box: u,
        slab: f,
        between: e
    } = n, r = J(o, t, s, x, i), c = n.pick([12426099, 9600099, 11574656, 12627342]);
    if (l) {
        u(r, "paper", c, 0, .009, 0, .359, .018, .375);
        for (const a of [-1, 1]) u(r, "paper", c, a * .177, .124, 0, .007, .248, .373), u(r, "paper", c, 0, .124, a * .183, .351, .248, .007), u(r, "paper", c, a * .24, .287, 0, .147, .008, .37).rotation.z = a * .533;
        for (let a = 0; a < 9; a++) u(r, "paper", n.pick([13286311, 14405038, 9865328]), e(-.011, .011), .149, -.148 + a * .036, .294, e(.22, .268), .034)
    } else f(r, "paper", c, 0, .122, 0, .36, .244, .367, .005), f(r, "paper", 11968385, 0, .241, 0, .368, .042, .376, .004), u(r, "paper", 11639412, 0, .262, 0, .061, .001, .377);
    u(r, "matte", 3418138, 0, .179, .187, .117, .037, .006), u(r, "paper", 15261901, 0, .091, .188, .144, .082, .003);
    for (let a = 0; a < 3; a++) u(r, "matte", 7234135, -.018, .111 - a * .014, .19, e(.041, .096), .003, .001)
}

function e5(n, o) {
    const {
        box: t,
        rod: s,
        slab: x,
        pick: i,
        between: l,
        footprint: u
    } = n, f = J(o, 5.803, 0, 2.179, e0 / 2);
    u(f, 0, .234, 1.678, .445);
    for (const e of [-1, 1]) {
        for (const r of [.036, .431])
            if (t(f, "iron", 8484711, e * .817, 1.008, r, .035, 2.016, .031), t(f, "rust", 12363411, e * .817, .023, r, .065, .044, .058), r > .2)
                for (let c = 0; c < 18; c++) n.detail(t(f, "matte", 3419946, e * .817, .177 + c * .1, r + .016, .008, .022, .002));
        s(f, "rust", 11773839, [e * .813, .073, .02], [-e * .813, 1.889, .02], .011, 5)
    }
    for (const e of [.08, .53, .968, 1.392, 1.854]) x(f, "steel", 9542031, 0, e, .235, 1.658, .035, .424, .004);
    for (const [e, r, c, a] of [
            [-.521, .098, .237, .01],
            [.521, .098, .227, -.042],
            [.037, .098, .206, .11],
            [-.568, .548, .21, .122],
            [.189, .548, .223, -.036],
            [.54, 1.41, .22, .07]
        ]) vo(n, f, e, r, c, a);
    for (const [e, r, c] of [
            [-.729, .985, 10],
            [.311, .985, 5],
            [-.734, 1.41, 7]
        ])
        for (let a = 0; a < c; a++) {
            const d = a === c - 1 ? -.243 : a === c - 2 ? -.143 : 0,
                p = J(f, e + a * .076, r, l(.081, .123), l(-.027, .023));
            p.rotation.z = d;
            const b = i([5454890, 5002576, 4868929, 6833721, 6645088, 5591108]);
            t(p, "paper", 11445141, 0, .158, .121, .064, .308, .231);
            for (const h of [-1, 1]) t(p, "paper", b, h * .034, .162, .126, .005, .324, .252);
            x(p, "fabric", b, 0, .162, .253, .073, .324, .018, .006), t(p, "paper", i([16770758, 13093042, 11908243]), 0, .212, .263, .052, .164, .003), nt(n, p, He[(Math.round(r * 18) + a) % 16], 0, .212, .265, .133, .037, 5786429).rotation.z = e0 / 2, s(p, "metal", 11511441, [0, .066, .26], [0, .066, .267], .018), s(p, "matte", 2104856, [0, .066, .267], [0, .066, .268], .013)
        }
    vo(n, f, .014, 1.872, .224, -.06, !0), vo(n, f, -.53, 1.872, .252, .032);
    for (let e = 0; e < 7; e++) t(f, "paper", i([11181700, 13351834, 11313031]), .451, 1.886 + e * .028, .248, .308, .028, .274, l(-.13, .061))
}

function s5(n, o) {
    const {
        box: t,
        rod: s,
        between: x
    } = n, i = J(o, 5.8, 1.636, -2.208, e0 / 2);
    t(i, "wood", 12034435, 0, 0, .024, 1.819, 1.151, .046), t(i, "paper", 11967351, 0, 0, .049, 1.8, 1.136, .008);
    for (const u of [-1, 1]) t(i, "iron", 7760993, u * .903, 0, .045, .032, 1.168, .045), t(i, "iron", 7760993, 0, u * .563, .045, 1.806, .03, .045);
    for (const [u, f, e, r, c, a] of [
            [5, -.596, .102, .434, .634, -.051],
            [0, -.335, -.263, .225, .311, .082],
            [2, -.037, .179, .487, .547, -.029],
            [7, .527, .053, .537, .759, .057],
            [1, .178, -.261, .214, .296, -.176],
            [3, -.033, -.126, .261, .313, .161]
        ]) {
        const d = .059 + .003 * u,
            p = It(n, i, u, f, e, d, r, c, a, !1, .013);
        for (const b of [-1, 1]) s(p, "plastic", n.pick([7350306, 11573088, 5534316]), [b * r * .429, c * .418, -.009], [b * r * .429, c * .418, .01], .007)
    }
    for (let u = 0; u < 11; u++) {
        const f = x(-.83, .744),
            e = x(-.502, .498);
        s(i, "metal", 12298609, [f, e, .051], [f, e, .071], .004)
    }
    const l = J(o, 5.82, 2.867, .162, e0 / 2);
    s(l, "iron", 5457468, [0, 0, 0], [0, 0, .08], .235, 32), s(l, "paper", 14866108, [0, 0, .076], [0, 0, .083], .211, 32);
    for (let u = 0; u < 12; u++) {
        const f = e0 * u / 6;
        t(l, "matte", 4406840, d0(f) * .177, k0(f) * .177, .085, .011, .036, .004).rotation.z = -f, u % 3 === 0 && nt(n, l, String(u || 12), d0(f) * .128, k0(f) * .128, .085, .049, .048, 4668982)
    }
    for (const [u, f] of [
            [1.347, .12],
            [4.574, .178]
        ]) t(l, "iron", 5522487, d0(u) * f * .5, k0(u) * f * .5, .087, .013, f, .006).rotation.z = -u;
    s(l, "metal", 6444107, [0, 0, .081], [0, 0, .092], .017, 10)
}

function fc(n) {
    const o = n.geometry.attributes.position;
    for (let t = 0; t < o.count; t++) o.getY(t) < .001 && o.setY(t, .001)
}

function c5(n, o) {
    const {
        slab: t,
        box: s,
        rod: x,
        tube: i,
        footprint: l
    } = n, u = J(o, 9.127, 0, -1.978, -.356);
    l(u, 0, 0, 1.814, .896), t(u, "wood", 8942947, 0, .737, 0, 1.807, .051, .907, .014), s(u, "iron", 5260350, 0, .696, 0, 1.761, .046, .855), s(u, "paint", 8225143, 0, .471, -.372, 1.687, .398, .028);
    for (const c of [-1, 1]) {
        const a = c * .808;
        for (const d of [-.365, .371]) t(u, "steel", 6910830, a, .354, d, .054, .662, .054, .005), s(u, "plastic", 3353636, a, .016, d, .062, .032, .062);
        s(u, "iron", 5921362, a, .179, 0, .045, .068, .731)
    }
    t(u, "steel", 7767932, .569, .417, .027, .421, .539, .694, .008);
    for (let c = 0; c < 3; c++) {
        const a = .247 + c * .171,
            d = c === 1 ? .548 : .371;
        s(u, "matte", 3681568, .569, a, .369, .393, .159, .024), s(u, "wood", 10258546, .569, a - .011, .224, .348, .12, (d - .224) * 2), t(u, "steel", 10068113, .569, a, d, .39, .158, .033, .007), Qe(n, u, .569, a, d + .016)
    }
    const f = J(u, 0, .763, 0);
    b5(n, f);
    const e = J(f, -.163, 0, -.113, -.035);
    o5(n, e), It(n, f, 0, .528, .001, .08, .223, .318, -.121, !0), It(n, f, 1, .628, .006, .134, .224, .304, .19, !0), It(n, f, 3, -.627, .002, .048, .326, .422, -.124, !0), It(n, f, 2, -.61, .008, .116, .232, .297, .171, !0);
    const r = J(f, .462, 0, -.231);
    n.lathe(r, "enamel", 15192747, 0, 0, 0, [
        [.032, 0],
        [.04, .008],
        [.043, .098],
        [.041, .103],
        [.036, .1],
        [.034, .009],
        [.002, .007]
    ], 18), i(r, "gloss", 11708807, [
        [.042, .083, 0],
        [.072, .083, 0],
        [.076, .046, 0],
        [.043, .028, 0]
    ], .006, 9), x(r, "matte", 4535590, [0, .034, 0], [0, .037, 0], .035);
    for (const [c, a, d] of [
            [.352, -.071, .63],
            [.337, .071, -.142],
            [.409, .043, .039]
        ]) {
        const p = J(f, c, .006, a, d);
        x(p, "plastic", 4146500, [0, 0, -.069], [0, 0, .071], .005, 6), x(p, "metal", 12035201, [0, 0, .071], [0, 0, .08], .003, 6)
    }
    for (let c = 0; c < 2; c++) {
        const a = J(f, .692 + .037 * c, .004 + .008 * c, -.197 - .029 * c, .21 - c * .431);
        s(a, "plastic", 4274994, 0, 0, 0, .088, .005, .093), s(a, "paper", 12825237, 0, .003, .014, .078, .001, .049), s(a, "metal", 9933195, 0, .003, -.029, .056, .001, .036)
    }
    for (let c = 0; c < 2; c++) {
        const a = c ? .186 : -.345,
            d = i(u, "plastic", c ? 4933698 : 7957590, [
                [a * .45, .872, -.326],
                [a * .72, .86, -.47],
                [a, .452, -.526],
                [a * .784, .103, -.633],
                [.14 + a * .88, .013, -.67],
                [.543 + a, .012, -.671],
                [.717, .015, -.853],
                [.666, .041, -.817 - .093 * c]
            ], .007, 27);
        fc(d);
        const p = t(u, "plastic", 6050116, .666, .044, -.817 - .093 * c, .061, .038, .06, .006);
        p.rotation.y = .048
    }
    t(u, "plastic", 10655618, .666, .015, -.81, .088, .028, .412, .009), n5(n, o, 8.678, -.878)
}

function r5(n, o) {
    n.name = "Comptabilité";
    const {
        box: t,
        rod: s,
        slab: x,
        tube: i,
        between: l,
        footprint: u
    } = o;
    t5(o, n), s5(o, n), e5(o, n), c5(o, n), ic(o, n, 10.3, .238, -e0 / 2, 15);
    const f = ce(o, n, 9.836, 2.861, e0 + .056, 5, [.244, 0, 0, .297, 0], 8491911),
        e = ce(o, n, 9.294, 2.867, e0 - .018, 4, [0, .306, .103, 0], 10922649);
    ce(o, n, 8.751, 2.817, e0 + .09, 4, [.048, 0, 0, .236], 8948351), vo(o, f, 0, 0, -.036, .151), vo(o, e, 0, 0, 0, -.14);
    for (const r of [8.681, 9.329, 9.631, 10.042]) {
        t(n, "iron", 9208179, r, .347, -3.324, .11, .103, .051);
        for (const c of [-1, 1]) s(n, "plastic", 4340016, [r + c * .019, .349, -3.3], [r + c * .019, .349, -3.288], .006)
    }
    t(n, "paint", 9668470, 9.327, .344, -3.328, 1.769, .079, .04), fc(i(n, "plastic", 4734512, [
        [9.631, .343, -3.288],
        [9.636, .218, -3.201],
        [9.641, .014, -3.127],
        [9.928, .014, -2.987],
        [10.149, .013, -2.701],
        [10.1, .015, -2.688]
    ], .008, 28)), It(o, n, 4, 9.536, 1.768, -3.347, .579, .839, .057);
    for (const [r, c, a, d] of [
            [1, 9.43, 2.031, -.89],
            [0, 9.495, 1.604, .238],
            [0, 9.792, 1.915, -.247],
            [2, 8.579, 1.768, -.311],
            [7, 9.243, 1.393, .918],
            [2, 8.451, 1.116, 1.271],
            [0, 6.937, 1.636, .311],
            [1, 6.431, 2.613, .122],
            [0, 6.579, 2.684, -.332],
            [1, 8.071, -1.604, .766],
            [3, 7.624, -.63, -1.192],
            [0, 7.887, -2.178, .832]
        ]) It(o, n, r, c, l(.004, .012), a, .226, .307, d, !0, l(.01, .056), 11773845);
    vo(o, n, 6.391, 0, 1.711, -.198), vo(o, n, 6.453, .262, 1.73, .074, !0), u(n, 6.391, 1.711, .469, .475), z2(o, n, 8.172, .023, 1.415, .45, e0 / 2, !0), h5(o, n)
}

function a5(n, o) {
    const {
        rod: t,
        slab: s,
        sheet: x,
        tube: i,
        box: l,
        footprint: u
    } = n, f = J(o, 9.832, 0, 7.075, -e0 / 2), e = 3.407, r = p => 2.854 - .329 * (1 - (p / e) ** 2), c = p => .061 * d0(p * .911) * (1 - (p / e) ** 2);
    for (const p of [-1, 1]) {
        const b = p * e;
        s(f, "rust", 12031076, b, 2.857, 0, .033, .154, .118, .008), t(f, "iron", 9862493, [b, 2.854, 0], [b - .094 * p, 2.854, 0], .014)
    }
    i(f, "fabric", 12757623, Array.from({
        length: 17
    }, (p, b) => {
        const h = (b / 8 - 1) * e;
        return [h, r(h), c(h)]
    }), .008, 42, 6);

    function a(p) {
        const b = J(f, p, r(p), c(p), .229 * d0(p * 3));
        b.rotation.z = n.between(-.081, .063);
        for (const h of [-1, 1]) l(b, "wood", 14532757, 0, .018, h * .012, .019, .106, .011).rotation.x = .137 * h;
        t(b, "metal", 8551539, [-.013, .018, 0], [.013, .018, 0], .009, 8)
    }

    function d(p, b, h, m, w, g) {
        const M = (v, A) => {
                const j = 1 - A,
                    S = p + b * (v - .5),
                    T = d0(v * 18 + m + j * 2) + .55 * d0(v * 36 + m * 1.17 - j * 1.3) + .19 * d0(v * 92 + j * 6),
                    V = j ** 4,
                    I = .033 * d0(v * 6 + m) * j * j + .03 * d0(5 * j + m) * j,
                    D = w === 3 ? .045 * I1(En(d0(53 * v) * k0(8 * v)), 8) : 0;
                return [S + I - .049 * j * j, r(S) - h * j + (.032 * d0(15 * v + m) + .055 * k0(5.2 * v + m) + .006 * d0(91 * v) + D) * V - .016 * d0(v * 3.14), c(S) + T * (.003 + b * (.022 * j + .016 * d0(j * e0))) + .133 * d0(3.2 * j + v * 1.2 + m) * j + .063 * d0(5.1 * v + m) * j]
            },
            z = w >= 0 ? "print" + w : "fabric";
        x(f, z, g, 31, 21, M, w >= 0 ? 1 : b, w >= 0 ? 1 : h), w < 0 && x(f, "fabric", 11377522, 31, 1, (v, A) => {
            const [j, S, T] = M(v, .043 + .012 * A);
            return [j, S, T + .0015]
        }, b, .021);
        for (const v of [-1, 1]) a(p + v * b * .432);
        u(f, p, 0, b, .192)
    }
    d(-2.346, .499, 1.116, 2.16, -1, 9007970), d(-1.438, .914, 1.785, 1.3, 1, 16116703), d(-.024, .99, 1.923, 4.6, 0, 16776436), d(1.224, .873, 1.696, 3.54, 2, 16313827), d(2.338, .63, 1.245, .84, -1, 7696225);
    for (const p of [-2.888, -.845, .721, 1.952, 3.016]) a(p)
}

function ht(n, o, t, s, x, i, l, u, f = !1) {
    const {
        lathe: e,
        rod: r,
        box: c,
        tube: a,
        slab: d,
        detail: p
    } = n, b = J(o, t, s, x, n.between(-.88, .914));
    if (e(b, "steel", n.pick([13614225, 9605764, 9667173]), 0, 0, 0, [
            [i * .93, .002],
            [i, .006],
            [i, .013],
            [i * .961, .02],
            [i * .961, l - .012],
            [i, l - .009],
            [i, l],
            [i * .907, l],
            [i * .89, l - .008],
            [i * .927, .018]
        ], 18), r(b, "metal", 6378041, [0, l - .006, 0], [0, l - .002, 0], i * .931, 20), f) r(b, "iron", 8942433, [0, l - .002, 0], [0, l + .006, 0], i * .929, 20), r(b, "gloss", u, [.004, l + .005, 0], [.004, l + .007, 0], i * .551, 15);
    else {
        r(b, "gloss", u, [0, l - .014, 0], [0, l + 3e-4, 0], i * .897, 20);
        for (let h = 0; h < 5; h++) {
            const m = n.between(-1.7, 1.7),
                w = J(b, 0, l, 0, m),
                g = n.between(.03, l * .8),
                y = n.sheet(w, "gloss", u, 2, 6, (M, z) => {
                    const v = (M - .5) * .021 * (.2 + .76 * I1(z, 4) + .138 * k0(z * 5.2)) + .002 * d0(z * 7 + h);
                    return [v, (z - 1) * g + .001, i * (.969 + .035 * z ** 6) - v * v / (2 * i)]
                });
            p(y), p(n.orb(w, "gloss", u, 0, -g, i * .964, .004, .006, .003))
        }
    }
    if (i > .087) {
        for (const m of [-1, 1]) c(b, "iron", 6641219, m * i, l * .801, 0, .019, .043, .039);
        const h = Array.from({
            length: 15
        }, (m, w) => {
            const g = w * e0 / 14;
            return [k0(g) * (i + .008), l * .801 - d0(g) * i * .666, d0(g) * i * 1.031]
        });
        a(b, "metal", 6314062, h, .0038, 17, 5), d(b, "plastic", 3156515, 0, l * .801 - i * .65, i * 1.028, .08, .019, .021, .009)
    }
    return b
}

function e3(n, o, t, s, x, i) {
    const {
        rod: l,
        box: u,
        slab: f
    } = n, e = J(o, t, 0, s, x);
    l(e, "gloss", i, [-.089, .029, 0], [.089, .029, 0], .029, 16), l(e, "metal", 8613979, [-.115, .029, 0], [.115, .029, 0], .007);
    for (const r of [-1, 1]) l(e, "iron", 9996402, [.101 * r, .029, 0], [.081 * r, .021, .07], .006, 5), l(e, "metal", 7430475, [.101 * r, .029, 0], [.111 * r, .029, 0], .012, 6);
    u(e, "iron", 8089946, 0, .022, .069, .174, .017, .018), f(e, "wood", 9462855, 0, .019, .144, .035, .038, .139, .017), l(e, "metal", 7695962, [0, .019, .076], [0, .019, .108], .02, 9)
}

function i5(n, o) {
    const {
        rod: t,
        box: s,
        slab: x,
        tube: i,
        lathe: l,
        footprint: u,
        sheet: f
    } = n, e = J(o, 8.981, 0, 5.121, -.203), r = 6521210;
    u(e, 0, 0, 1.107, 1.454), u(e, -.716, 0, .302, .916);
    for (const d of [-1, 1]) {
        for (const h of [-1, 1]) {
            const m = J(e, d * .418, .362, h * .407);
            m.rotation.x = -h * .137, m.rotation.z = d * .045, x(m, "steel", r, 0, 0, 0, .085, .671, .091, .012), s(m, "iron", 5403242, -d * .032, 0, -h * .056, .054, .662, .042), x(e, "rust", 13084548, d * .435, .019, h * .454, .155, .037, .183, .01);
            for (const w of [-1, 1]) t(e, "iron", 9994849, [d * .435, .031, h * .454 + w * .068], [d * .435, .049, h * .454 + w * .068], .011, 6)
        }
        s(e, "iron", r, 0, .34, d * .425, .836, .074, .054), x(e, "steel", r, d * .424, .692, 0, .12, .154, 1.188, .013), s(e, "iron", 6912872, d * .426, .319, 0, .067, .077, .862);
        for (const h of [-1, 1]) i(e, "iron", 6454131, [
            [d * .438, .398, h * .414],
            [d * .438, .498, h * .276],
            [d * .438, .621, h * .247]
        ], .023, 8), t(e, "metal", 6641735, [d * .322, .774, h * .521], [d * .438, .774, h * .521], .035, 12);
        const p = d * .427;
        for (const h of [-1, 1]) {
            x(e, "steel", r, p, .937, h * .132, .129, .474, .074, .013), s(e, "iron", 7826265, p, .921, h * .101, .094, .418, .031);
            const m = s(e, "iron", 6453103, p, .831, h * .206, .049, .223, .071);
            m.rotation.x = -.57 * h
        }
        x(e, "steel", r, p, 1.178, 0, .157, .093, .341, .015), x(e, "steel", 6185817, p, .953, 0, .122, .138, .191, .011), l(e, "iron", 10918789, p, .99, 0, [
            [.024, 0],
            [.024, .256],
            [.046, .263],
            [.049, .293],
            [.02, .302],
            [.02, .338]
        ], 12);
        for (let h = 0; h < 12; h++) t(e, "metal", 4668725, [p, 1.021 + h * .008, 0], [p, 1.024 + h * .008, 0], .027, 10);
        const b = J(e, p, 1.32, 0, d * .394);
        t(b, "metal", 9599334, [-.173, 0, 0], [.167, 0, 0], .011, 9);
        for (const h of [-1, 1]) n.orb(b, "iron", 6574656, .164 * h, 0, 0, .022, .022, .022);
        for (const h of [.738, .94]) t(e, "iron", 4274994, [d * .449, h, 0], [d * .513, h, 0], .061, 15), t(e, "metal", 9600870, [d * .512, h, 0], [d * .549, h, 0], .038, 10), t(e, "metal", 6902077, [d * .547, h, 0], [d * .56, h, 0], .026, 6)
    }
    for (const d of [.738, .94]) {
        t(e, "metal", d < .8 ? 6643543 : 10194553, [-.377, d, 0], [.377, d, 0], .085, 24);
        for (const p of [-1, 1]) {
            t(e, "iron", 7825751, [p * .306, d, 0], [p * .336, d, 0], .086, 20);
            for (let b = 0; b < 2; b++) t(e, "metal", 4668210, [p * (.274 + b * .018), d, 0], [p * (.28 + b * .018), d, 0], .0854, 20)
        }
    }
    x(e, "steel", 9604735, 0, .831, .036, .687, .021, 1.448, .006), x(e, "ink", 9340023, 0, .845, .273, .568, .008, .933), f(e, "print3", 14669757, 9, 13, (d, p) => {
        const b = I1(1 - p, 5) * I1(d, 3);
        return [(d - .5) * .417, .85 + b * .089, .739 - .857 * p - .042 * b]
    }), x(e, "metal", 9136712, 0, .343, .453, .183, .072, .005, .002), nt(n, e, "LYON  1962", 0, .359, .456, .144, .031, 2696477), nt(n, e, "N° 04372", 0, .329, .456, .119, .026, 3549984);
    for (const d of [-1, 1]) t(e, "iron", 6576197, [d * .077, .343, .455], [d * .077, .343, .458], .005, 6);
    const c = J(e, -.629, .738, 0, -e0 / 2);
    t(c, "metal", 6708301, [0, 0, -.116], [0, 0, .044], .029, 12), t(c, "rust", 10058585, [0, 0, -.034], [0, 0, .029], .078, 16), t(c, "metal", 7364420, [0, 0, .025], [0, 0, .059], .046, 6);
    const a = new Bt(.396, .022, 9, 54);
    Wt(a, 0, 0, 2.49, .136), n.place(c, a, "iron", 6573370, 0, 0, 0);
    for (let d = 0; d < 6; d++) {
        const p = J(c);
        p.rotation.z = d * e0 / 3 + .263, i(p, "iron", 7231554, [
            [.031, 0, 0],
            [.193, .035, 0],
            [.348, .028, 0],
            [.396, 0, 0]
        ], .014, 7), d === 2 && (t(p, "metal", 9596742, [.333, .027, -.023], [.333, .027, .169], .012, 9), t(p, "wood", 9465425, [.333, .027, .042], [.333, .027, .163], .028, 12), t(p, "metal", 7691070, [.333, .027, .163], [.333, .027, .174], .02, 6))
    }
}

function f5(n, o) {
    n.name = "Impressions", a5(o, n), i5(o, n), u5(o, n), d5(o, n), x5(o, n), z2(o, n, 8.088, 7.225, 1.512, .37, e0 / 2), m5(o, n)
}

function l5(n, o, t, s, x) {
    const {
        rod: i,
        box: l,
        lathe: u,
        tube: f,
        orb: e
    } = n, r = J(o, t, 0, s, x), c = 7902856;
    u(r, "steel", c, 0, 0, 0, [
        [.111, 0],
        [.111, .019],
        [.099, .034],
        [.073, .043],
        [.032, .046],
        [.024, .072]
    ], 20);
    const a = [
        [0, .073],
        [-.127, .386],
        [.196, .539],
        [.217, .481]
    ];
    for (let p = 0; p < 3; p++) {
        const [b, h] = a[p], [m, w] = a[p + 1];
        for (const g of [-1, 1]) i(r, "metal", 9469025, [b, h, g * .019], [m, w, g * .019], .008, 6), p < 2 && i(r, "iron", 8881264, [b + .029, h - .013, g * .011], [m + .024, w - .011, g * .011], .005, 6), i(r, "metal", 7890513, [b, h, g * .024], [b, h, g * .032], .01, 6);
        i(r, "iron", c, [b, h, -.024], [b, h, .024], .022, 10)
    }
    f(r, "plastic", 2104856, [
        [.017, .034, .013],
        [.057, .128, .021],
        [-.141, .406, .003],
        [.034, .499, .013],
        [.174, .556, .012],
        [.237, .522, 0]
    ], .004, 22);
    const d = J(r, .267, .372, 0);
    d.rotation.z = .408, u(d, "steel", c, 0, 0, 0, [
        [.101, 0],
        [.105, .007],
        [.096, .036],
        [.084, .062],
        [.057, .082],
        [.036, .093],
        [.033, .144],
        [.027, .158],
        [.003, .161]
    ], 22), u(d, "paint", 12039323, 0, .001, 0, [
        [.099, 0],
        [.094, .035],
        [.081, .059],
        [.032, .081]
    ], 18), i(d, "metal", 9996405, [0, .034, 0], [0, .091, 0], .014), e(d, "gloss", 11446941, 0, .018, 0, .031, .042, .031), l(d, "plastic", 2697509, 0, .162, 0, .016, .018, .02)
}

function u5(n, o) {
    const {
        slab: t,
        box: s,
        rod: x,
        tube: i,
        lathe: l,
        footprint: u,
        sheet: f,
        between: e,
        pick: r
    } = n, c = J(o, 8.118, 0, 9.643, e0 - .064);
    u(c, 0, 0, 2.52, 1.083);
    for (const w of [-1, 1]) {
        const g = w * .931,
            y = J(c, g, 0, 0, w * .035);
        for (const M of [-1, 1]) {
            const z = J(y, 0, .393, M * .241);
            z.rotation.x = -M * .454, t(z, "wood", 11640451, 0, 0, 0, .082, .831, .081, .006), s(z, "rust", 13611153, 0, -.331, 0, .089, .061, .084), x(y, "metal", 6574654, [-.061, .692, M * .099], [.061, .692, M * .099], .014, 6)
        }
        s(y, "wood", 13741709, 0, .246, 0, .069, .083, .695), t(y, "wood", 11769715, 0, .729, 0, .139, .085, .961, .007);
        for (const M of [-1, 1]) {
            const z = s(y, "iron", 10718309, M * .044, .442, 0, .01, .039, .461);
            z.rotation.x = -w * .183
        }
    }
    s(c, "wood", 10126180, 0, .222, .085, 1.886, .086, .099), s(c, "wood", 6969669, 0, .774, 0, 2.528, .038, 1.079), t(c, "ink", 15261646, 0, .801, 0, 2.539, .029, 1.074, .006);
    const a = J(c, 0, .816, 0);
    t(a, "wood", 11835258, -.087, .014, .017, .736, .027, .819, .005), t(a, "ink", 13155481, -.091, .028, .026, .655, .008, .737), f(a, "print2", 13618369, 13, 16, (w, g) => {
        const y = I1(1 - w, 7) * I1(g, 4);
        return [-.268 + w * .396 + y * .017, .036 + .083 * y + .003 * d0(w * 8) * g, .405 - g * .707 + y * .042]
    });
    for (const w of [-1, 1]) s(a, "paper", 13086848, -.073 + w * .191, .035, .398, .098, .002, .033, w * .682);
    e3(n, a, .352, .143, .264, 2564127), e3(n, a, -.617, .159, -.459, 8665387), l5(n, a, -.81, -.281, -.483), i(a, "plastic", 2432537, [
        [-.871, .024, -.293],
        [-1.064, .006, -.459],
        [-1.103, .002, -.543],
        [-1.102, -.019, -.573],
        [-.996, -.521, -.625],
        [-.981, -.784, -.713]
    ], .005, 22), ht(n, a, .661, 0, -.219, .099, .149, 2104603), ht(n, a, .936, 0, -.289, .117, .198, 8794663, !0), ht(n, a, .849, 0, .019, .073, .131, 6892581), ht(n, a, 1.107, 0, .001, .067, .135, 12037268, !0), ht(n, a, -.602, 0, -.121, .064, .071, 2760990);
    const d = J(a, -1.071, 0, .044);
    l(d, "ink", 11178368, 0, 0, 0, [
        [.061, 0],
        [.061, .141],
        [.056, .145],
        [.054, .013]
    ], 15);
    for (let w = 0; w < 11; w++) {
        const g = w * 2 * e0 / 11,
            y = J(d, .009 * d0(g), .009, .009 * k0(g), g);
        y.rotation.x = e(.097, .307);
        const M = e(.196, .317);
        x(y, "wood", r([10582360, 11836279, 8414292]), [0, 0, 0], [0, M, 0], .005, 6), s(y, "metal", 9735029, 0, M + .009, 0, .018, .024, .009), s(y, "fabric", r([3944488, 4664870, 6693145, 12035469]), 0, M + .033, 0, .017, .029, .008)
    }
    for (const w of [-1, 1]) {
        const g = J(a, w * .981, .018, .383, -.093);
        s(g, "iron", 6378567, 0, 0, 0, .267, .038, .031), s(g, "wood", 10716248, 0, .031, 0, .253, .03, .063);
        for (const y of [-1, 1]) x(g, "metal", 11114104, [y * .091, .045, 0], [y * .091, .051, 0], .007, 6)
    }
    const p = J(a, .631, .0014, .192, .209);
    for (let w = 0; w < 19; w++) {
        const g = e(.003, .024),
            y = n.orb(p, "gloss", 2630432, e(-.092, .062), 0, e(-.138, .102), g, .0016, g * .81);
        n.detail(y)
    }
    const b = J(a, .417, 0, -.246);
    l(b, "paper", 13548176, 0, 0, 0, [
        [.054, 0],
        [.054, .034],
        [.038, .034],
        [.038, 0]
    ], 18), f(b, "paper", 12954759, 9, 1, (w, g) => [.054 + .123 * w, .002 + g * .032, .017 * d0(6 * w)], .133, .033), ht(n, c, -.593, 0, .208, .161, .303, 6767915, !0), ht(n, c, -.226, 0, .431, .129, .232, 2366748), f(c, "fabric", 6118483, 29, 25, (w, g) => {
        const y = 1 - g,
            M = .287 + Math.min(y, .518) * .479,
            z = d0(21 * w + 1.6 * g) + .43 * d0(35 * w + g) + .23 * d0(62 * w - 3 * g);
        return [.71 + (w - .5) * .331 + .022 * d0(5 * y + w * 2), .826 - Math.max(0, y - .507) * .752 + (y > .518 ? .017 * k0(17 * w) * y : .004 * z), M + (y > .518 ? .012 * z + .024 + .038 * d0(4 * y + w) : 0)]
    }, .335, .642);
    const m = J(o, 7.574, 0, 8.523, -.498);
    u(m, 0, 0, .423, .423);
    for (let w = 0; w < 4; w++) {
        const g = J(m, 0, 0, 0, w * e0 / 2);
        x(g, "iron", 6905935, [.193, .012, 0], [.113, .587, 0], .015), x(g, "plastic", 2564637, [.193, .001, 0], [.191, .038, 0], .021), x(g, "rust", 12361076, [.165, .194, 0], [0, .194, .165], .009, 6)
    }
    x(m, "wood", 9465670, [0, .579, 0], [0, .619, 0], .197, 24), l(m, "ink", 13150858, 0, .617, 0, [
        [.198, 0],
        [.187, .016],
        [.001, .018]
    ], 24)
}

function d5(n, o) {
    const {
        box: t,
        slab: s,
        footprint: x,
        sheet: i
    } = n, l = J(o, 5.804, 0, 9.238, e0 / 2);
    x(l, 0, .266, 1.79, .587);
    for (const [f, e, r, c, a, d] of [
            [-.267, .286, .991, 1.929, -.118, "fabric"],
            [.389, .379, .876, 1.457, -.174, "paper"],
            [-.381, .506, .851, 1.707, -.183, "print3"],
            [.349, .596, .725, 1.013, -.238, "ink"]
        ]) {
        const p = J(l, f, .004, e);
        p.rotation.x = a;
        for (const m of [-1, 1]) t(p, "wood", 12953214, m * (r - .045) * .5, c * .5, 0, .045, c, .027), t(p, "wood", 13677193, 0, m === 1 ? c - .027 : .027, 0, r - .089, .054, .029);
        if (d === "paper") {
            t(p, "wood", 11835249, 0, c * .5, 0, r - .088, .062, .025);
            continue
        }
        i(p, d, d === "ink" ? 9602151 : 14273465, 4, 8, (m, w) => [(m - .5) * (r - .018), w * (c - .018) + .009, .018 - .007 * d0(m * e0) * d0(w * e0)], d === "fabric" ? r : 1, d === "fabric" ? c : 1)
    }
    const u = J(o, 6.536, 0, 9.486, -.129);
    for (let f = 0; f < 11; f++) {
        const e = (f % 4 - .94) * .077,
            r = (Math.floor(f / 4) - 1) * .083,
            c = n.between(.025, .037),
            a = n.between(.391, 1.053),
            d = J(u, e, 0, r);
        d.rotation.x = r * .542, d.rotation.z = e * .361, n.lathe(d, "paper", n.pick([10059871, 9930097, 15390904, 12490616]), 0, .004, 0, [
            [c, 0],
            [c, a],
            [c - .006, a],
            [c - .006, a - .199]
        ], 12)
    }
    for (const f of [-1, 1]) t(u, "wood", 9924424, 0, .169, f * .15, .38, .338, .018), t(u, "wood", 9992018, f * .182, .169, 0, .018, .338, .295);
    x(u, 0, 0, .382, .338)
}

function x5(n, o) {
    const {
        rod: t,
        box: s,
        slab: x,
        footprint: i,
        tube: l,
        between: u,
        pick: f
    } = n, e = J(o, 6.81, 0, 10.496, e0);
    for (const [a, d, p] of [
            [-1.602, 1.47, 1.39],
            [-2.288, 2.112, 1.643]
        ]) {
        s(e, "wood", 11769713, a, d, .14, p, .036, .274);
        for (const b of [-1, 1]) {
            const h = a + b * p * .408;
            s(e, "iron", 9204830, h, d - .126, .033, .045, .243, .054), t(e, "iron", 8218971, [h, d - .225, .048], [h, d - .024, .223], .014, 6)
        }
        for (let b = 0; b < 7; b++) {
            const h = a + (b - 3.1) * .161,
                m = u(.048, .072),
                w = u(.129, .184);
            if (b === 4 || b === 6) {
                ht(n, e, h, d + .018, .161, m, w, f([6042410, 3221540, 9073740]), !0);
                continue
            }
            const g = J(e, h, d + .018, .116, u(-.09, .146));
            n.lathe(g, "gloss", f([6707004, 6049070, 4341297, 11769965]), 0, 0, 0, [
                [m * .62, 0],
                [m * .71, .01],
                [m * .71, w * .86],
                [m * .47, w * .94],
                [m * .37, w],
                [m * .37, w * 1.13]
            ], 12), t(g, "metal", 8877399, [0, w * 1.08, 0], [0, w * 1.19, 0], m * .439, 10), b % 2 !== 0 && t(g, "paper", 12563866, [0, w * .216, 0], [0, w * .669, 0], m * .722, 12)
        }
    }
    const r = J(o, 5.805, 1.794, 4.876, e0 / 2);
    x(r, "wood", 9269836, 0, 0, .017, 1.612, .102, .034, .005);
    for (let a = 0; a < 5; a++) {
        const d = (a - 2) * .311;
        l(r, "rust", 12293745, [
            [d, 0, .03],
            [d, -.031, .076],
            [d, -.011, .142],
            [d, .023, .163]
        ], .009, 7)
    }
    M2(n, r, -.544, -.01, .119, .45, 1.126, 9336911, 2.21), M2(n, r, .386, -.013, .126, .547, 1.283, 6780281, 3.55);
    const c = J(o, 6.352, 0, 4.837, .137);
    i(c, 0, 0, .893, .743);
    for (let a = 0; a < 2; a++) {
        const d = J(c, 0, .224 * a, 0, a === 0 ? .025 : -.184);
        for (const p of [-1, 1]) {
            for (let b = 0; b < 2; b++) {
                const h = .051 + .113 * b;
                s(d, "wood", 11044190, p * .411, h, 0, .035, .099, .577), s(d, "wood", 12357995, 0, h, p * .295, .806, .098, .036)
            }
            for (const b of [-1, 1]) s(d, "wood", 10188111, p * .366, .112, b * .248, .059, .224, .059)
        }
        for (let p = 0; p < 5; p++) s(d, "wood", 12292712, (p - 2) * .152, .206, 0, .143, .032, .554)
    }
    ht(n, c, -.185, .446, -.031, .155, .258, 3288101, !0), ht(n, c, .142, .446, .013, .141, .217, 3548707), ht(n, o, 6.929, 0, 4.057, .132, .224, 8338219, !0)
}

function co(n, o, t, s, x, i, l, u, f) {
    const e = J(o, t, 0, s, x),
        {
            rand: r,
            between: c
        } = n;
    for (let a = 0; a < f; a++) {
        const d = r() * 2 * e0,
            p = a ? c(.38, 1.66) : 0,
            b = a ? .018 + I1(r(), 3) * .249 : .95,
            h = new G1,
            m = a ? 9 : 73,
            w = r() * e0 * 2;
        for (let M = 0; M < m; M++) {
            const z = M * 2 * e0 / m,
                v = b * (.81 + .12 * d0(5 * z + w) + .057 * d0(12 * z + w) + .08 * k0(4 * z + w) + .103 * r()),
                A = i * v * k0(z),
                j = l * v * d0(z);
            M === 0 ? h.moveTo(A, j) : h.lineTo(A, j)
        }
        h.closePath();
        const g = new $2(h);
        Wt(g, r(), r(), 2, 2);
        const y = n.place(e, g, "concrete", u, p * i * k0(d), .0011 + a * 52e-6, p * l * d0(d));
        y.rotation.x = -e0 / 2, y.material = n.kit.mat("concrete", u, {
            transparent: !0,
            opacity: .699,
            depthWrite: !1
        }), y.renderOrder = 1, n.detail(y)
    }
}

function p5(n, o) {
    const {
        box: t,
        rod: s,
        tube: x,
        lathe: i,
        between: l,
        pick: u,
        detail: f
    } = n, e = J(o, 8.448, 0, -8.887, .042);
    co(n, o, 8.462, -9.491, .146, .293, .51, 6575161, 21), co(n, o, 8.448, -8.887, .11, .342, .314, 5456686, 19), co(n, o, 9.485, -10.111, -.201, .318, .183, 5523251, 14), f(t(e, "iron", 5785916, 0, .005, 0, .333, .009, .328)), f(t(e, "matte", 2169875, 0, .009, 0, .299, .004, .293));
    for (let c = -6; c <= 6; c++) {
        if (c === 2 || c === 3) continue;
        const a = f(t(e, "rust", 12822673, c * .022, .013, 0, .013, .012, .301));
        c === 1 && (a.rotation.y = .041)
    }
    for (const c of [-1, 1]) {
        f(t(e, "iron", 6705986, 0, .011, c * .151, .313, .017, .024)), f(t(e, "iron", 6508610, c * .151, .011, 0, .024, .017, .289));
        for (const a of [-1, 1]) f(s(e, "metal", 6574906, [c * .151, .019, a * .147], [c * .151, .023, a * .147], .008, 6))
    }
    for (const [c, a, d, p] of [
            [6.945, -10.016, .402, 0],
            [7.54, -9.655, .36, 1],
            [9.219, -9.937, .546, 1],
            [9.953, -4.903, .263, 0],
            [6.152, -4.622, .248, 0]
        ])
        for (let b = 0; b < 21; b++) {
            const h = l(-1, 1) * d,
                m = l(-1, 1) * d * .626,
                w = .009 + I1(n.rand(), 2) * .082,
                g = new G1;
            g.moveTo(-w * .754, -w * .7), g.lineTo(w * .66, -w * .705), g.lineTo(w * .38, w * .061), g.lineTo(w * .543, w * .192), g.lineTo(w * .103, w * .719), g.lineTo(-w * l(.3, .88), w * l(.073, .551)), g.closePath();
            const y = p && n.rand() < .534,
                M = y ? .004 : .01,
                z = J(o, c + h, l(7e-4, .002), a + m, n.rand() * e0 * 2);
            z.rotation.x = -e0 / 2;
            const v = new ln(g, {
                depth: M,
                bevelEnabled: !1
            });
            f(n.place(z, v, y ? "metal" : "concrete", y ? 5787205 : 11836285, 0, 0, 0));
            const A = new $2(g);
            Wt(A, y ? .47 : .004, y ? .47 : .004, y ? 3 : 1, y ? 3 : 1), f(n.place(z, A, y ? "mirror" : "tile", y ? 13952220 : u([9675417, 15525850, 12038558]), 0, 0, M + 3e-4))
        }
    const r = J(o, 6.237, 0, -8.793, -.133);
    i(r, "steel", 9344655, 0, .002, 0, [
        [.121, .002],
        [.126, .008],
        [.123, .013],
        [.148, .244],
        [.149, .27],
        [.158, .272],
        [.16, .282],
        [.152, .287],
        [.144, .282],
        [.143, .267],
        [.119, .014],
        [.002, .013]
    ], 22), s(r, "gloss", 3485475, [0, .039, 0], [0, .041, 0], .123, 21);
    for (const c of [-1, 1]) s(r, "iron", 8877654, [c * .138, .228, 0], [c * .164, .228, 0], .018);
    x(r, "rust", 11116943, Array.from({
        length: 13
    }, (c, a) => {
        const d = e0 * a / 12;
        return [.159 * k0(d), .228 - .126 * d0(d), .151 * d0(d)]
    }), .004, 19, 6), s(r, "wood", 12034678, [0, .124, .007], [-.377, 1.441, .086], .014, 9), s(r, "iron", 9209458, [0, .093, .003], [-.024, .209, .013], .026);
    for (let c = 0; c < 18; c++) {
        const a = c * 2 * e0 / 18,
            d = l(.143, .212),
            p = [
                [0, .127, .013],
                [.071 * d0(a), .082, .066 * k0(a)],
                [.092 * d0(a), .048, .095 * k0(a)]
            ];
        c < 5 && p.splice(1, 2, [.088 * d0(a), .196, .08 * k0(a)], [.153 * d0(a), .313, .154 * k0(a)], [.179 * d0(a), .261, .186 * k0(a)], [.184 * d0(a), d, .178 * k0(a)]), x(r, "fabric", u([8681820, 6908760, 11771770]), p, .014, c < 5 ? 12 : 5, 5)
    }
    n.footprint(r, -.146, .025, .541, .338)
}

function b5(n, o) {
    const {
        rod: t,
        slab: s,
        box: x,
        tube: i,
        detail: l
    } = n, u = J(o, -.643, 0, -.276, .237);
    s(u, "plastic", 2959652, 0, .023, 0, .236, .044, .208, .011);
    const f = J(u, 0, .061, 0);
    f.rotation.x = .187, s(f, "steel", 6840148, 0, 0, 0, .231, .063, .196, .013), s(f, "plastic", 4275765, 0, .029, .031, .122, .014, .112, .006);
    for (let c = -1; c <= 1; c++)
        for (let a = 0; a < 4; a++) {
            const d = c * .028,
                p = -.009 + a * .024;
            l(s(f, "plastic", a === 3 && c !== 0 ? 7426626 : 12102548, d, .042, p, .025, .014, .021, .003)), nt(n, f, "123456789*0#" [a * 3 + c + 1], d, .0496, p, .016, .016, 4405553, !0)
        }
    const e = J(f, -.009, .061, -.054, -.116);
    for (const c of [-1, 1]) s(f, "plastic", 2565151, c * .067, .04, -.061, .014, .042, .062, .007), s(e, "plastic", 2499617, c * .093, 0, 0, .064, .046, .069, .021), t(e, "plastic", 1446672, [c * .093, -.025, 0], [c * .093, -.018, 0], .029, 14);
    s(e, "plastic", 3157288, 0, .021, 0, .207, .022, .031, .01), i(u, "plastic", 2433822, [
        [-.091, .084, -.057],
        [-.138, .102, -.043],
        [-.153, .056, .029],
        [-.155, .008, .072]
    ], .0033, 10);
    const r = Array.from({
        length: 73
    }, (c, a) => {
        const d = a / 72;
        return [-.155 - .021 * d0(d * e0) + .008 * d0(a * e0 / 3), .011 + .008 * k0(a * e0 / 3), .072 + .239 * d]
    });
    l(i(u, "plastic", 2959653, r, .0025, 76, 4)), i(u, "plastic", 2433822, [
        [-.155, .012, .311],
        [-.18, .006, .329],
        [-.202, .005, .258],
        [-.196, .008, .119],
        [-.127, .024, .044]
    ], .0033, 16)
}

function h5(n, o) {
    const {
        box: t,
        slab: s,
        between: x,
        pick: i
    } = n, l = J(o, 9.688, 0, 1.179, -1.876);
    s(l, "steel", 8886929, 0, .149, -.257, .458, .297, .031, .005);
    const u = J(l, 0, .172, -.272, e0);
    Qe(n, u, 0, 0, 0);
    for (const r of [-1, 1]) s(l, "steel", 8619379, r * .204, .093, 0, .013, .183, .504);
    t(l, "iron", 9140838, 0, .013, 0, .398, .018, .492);
    for (let r = 0; r < 7; r++) {
        const c = J(l, 0, .025, -.199 + r * .047, x(-.043, .061));
        c.rotation.x = .339 + r * .094;
        const a = x(.187, .244);
        t(c, "paper", i([13940362, 10266008, 11175780]), 0, a * .5, 0, .358, a, .019), t(c, "paper", 11772810, 0, a, .001, .322, .036, .014)
    }
    for (const [r, c, a, d, p] of [
            [0, 9.259, 1.078, .003, -.407],
            [1, 9.197, .975, .006, -.239],
            [0, 9.094, .862, .008, -.15],
            [2, 8.943, .978, .012, .097],
            [1, 8.863, .919, .017, .207],
            [7, 8.796, .78, .024, .446],
            [3, 9.142, .594, .003, .935],
            [1, 8.42, .621, .004, .944]
        ]) It(n, o, r, c, d, a, .198, .287, p, !0, .021, 11511195);
    const f = J(o, 8.493, 0, 1.572, .438);
    s(f, "paper", 7493443, 0, .036, 0, .248, .067, .325, .008), t(f, "paper", 11510152, 0, .069, 0, .239, .018, .301), It(n, f, 0, 0, .079, 0, .223, .299, -.031, !0);
    const e = t(f, "paper", 6965299, -.229, .042, 0, .223, .008, .317);
    e.rotation.z = .352
}

function m5(n, o) {
    const {
        sheet: t,
        rod: s,
        between: x
    } = n;
    co(n, o, 8.632, 8.921, -.27, .241, .374, 2499104, 39), co(n, o, 8.246, 8.93, 1.244, .238, .116, 3417892, 22), co(n, o, 8.348, 5.171, .067, .174, .465, 3288362, 19), co(n, o, 6.627, 4.982, .821, .331, .182, 3748143, 15), co(n, o, 9.65, 7.248, 0, .071, .392, 3681831, 17);
    const i = J(o, 8.974, .088, 8.883, .762);
    i.rotation.z = e0 / 2, n.lathe(i, "steel", 9472376, 0, 0, 0, [
        [.001, 0],
        [.087, .002],
        [.087, .012],
        [.082, .019],
        [.084, .144],
        [.088, .151],
        [.088, .162],
        [.077, .161],
        [.079, .024],
        [.001, .016]
    ], 16), s(i, "gloss", 3090722, [0, .019, 0], [0, .02, 0], .078, 16);
    const l = J(o, 8.994, 0, 8.315, .264);
    t(l, "print1", 9407361, 10, 14, (u, f) => {
        const e = I1(u, 7) * I1(f, 4);
        return [(u - .5) * .291 - .033 * e, .004 + .092 * e + .0013 * k0(f * 21 + u * 4), (.5 - f) * .537 + .022 * e]
    });
    for (let u = 0; u < 6; u++) {
        const f = x(.016, .039),
            e = x(7.668, 8.518),
            r = x(9.263, 9.863),
            c = J(o, e, f, r, x(1.12, 2.52));
        c.rotation.x = e0 / 2;
        const a = x(.267, .426);
        n.lathe(c, "paper", 10260859, 0, -a / 2, 0, [
            [f, 0],
            [f, a],
            [f * .75, a],
            [f * .75, 0]
        ], 10), s(c, "matte", 2695446, [0, .017, 0], [0, .018, 0], f * .747, 10)
    }
}

function g5(n, o) {
    n.name = "Marques";
    const t = -e0 / 2,
        s = e0 / 2;
    w1(n, o, "t1", 5.832, 1.678, -4.801, s, 1.213, .711, .123), w1(n, o, "t12", 6.437, .734, -10.468, 0, .677, .416, -.146), w1(n, o, "t4", 10.268, 1.491, -9.471, t, 1.152, .593, -.075), w1(n, o, "p3", 6.253, 1.267, -3.682, e0, .281, 1.694, .028), w1(n, o, "t6", 6.329, 1.471, -3.35, 0, .797, .561, -.072), w1(n, o, "t3", 10.3, 1.617, 2.62, t, 1.117, .661, .119), w1(n, o, "t8", 8.796, .991, -3.35, 0, .584, .411, -.112), w1(n, o, "t11", 9.222, 1.868, 3.65, 0, 1.461, .866, .067), w1(n, o, "t2", 8.79, 1.533, 3.65, 0, .663, .41, -.163), w1(n, o, "t7", 6.991, 1.701, 10.5, e0, 1.365, .738, -.017), w1(n, o, "p4", 6.23, 1.307, 3.65, 0, .322, 1.516, -.04), w1(n, o, "m1", 5.8, 1.428, 9.481, s, 1.709, 1.376, .051)
}

function G7(n, o) {
    Kr(J(n), se(o, 86645123)), r5(J(n), se(o, 109833762)), f5(J(n), se(o, 19221698)), g5(J(n), o)
}
const {
    PI: wt,
    sin: Te,
    cos: Je,
    min: w5
} = Math, lc = 2 * wt, jo = n => new o0(...n);

function k1(n, o = 0, t = 0, s = 0, x = 0) {
    const i = new t1;
    return i.position.set(o, t, s), i.rotation.y = x, n.add(i), i
}

function E2(n, o, t, s = 0, x = 0, i = 0) {
    const l = new L0(o, t);
    return l.position.set(s, x, i), n.add(l), l
}

function Ke(n, o, t, s, x, i, l, u) {
    n.updateMatrixWorld(!0);
    const f = [],
        e = new o0;
    n.traverse(m => {
        if (!m.isMesh) return;
        const w = m.geometry.attributes.position;
        for (let g = 0; g < w.count; g++) e.fromBufferAttribute(w, g).applyMatrix4(m.matrixWorld).sub(u), f.push(e.x, e.y, e.z)
    });
    const r = new o0,
        c = new Sn;

    function a(m) {
        r.set(0, 1, 0).applyQuaternion(c.copy(m).invert());
        let w = 1 / 0;
        for (let g = 0; g < f.length; g += 3) w = w5(w, f[g] * r.x + f[g + 1] * r.y + f[g + 2] * r.z);
        return -w
    }
    const d = new Sn().setFromEuler(new ms(0, x, i, "YXZ"));
    let p = a(d);
    const b = new Sn;
    for (let m = .069; m > 24e-5; m *= .42)
        for (let w = 0; w < 10; w++) {
            let g = !1;
            for (const [y, M] of [
                    [m, 0],
                    [-m, 0],
                    [0, m],
                    [0, -m]
                ]) {
                b.setFromEuler(new ms(y, 0, M)).multiply(d);
                const z = a(b);
                z < p - 1e-7 && (p = z, d.copy(b), g = !0)
            }
            if (!g) break
        }
    const h = -Math.atan(l);
    n.quaternion.setFromAxisAngle(jo([1, 0, 0]), h).multiply(d), n.position.set(o, t + (p - .001) / Je(h), s).sub(u.clone().applyQuaternion(n.quaternion))
}

function ts(n, o) {
    const t = n.rng(o),
        s = [13218971, 12038045, 13287597, 13877926, 13219228];

    function x() {
        return t() < .28 ? ["rust", 13611413] : ["iron", s[Math.floor(t() * s.length)]]
    }

    function i(u, f, e, r = .003, c = 6, a = x()) {
        const d = n.rod(u, ...a, f, e, r, c);
        d.userData.uvOffset = [t(), t()], r < .012 && (d.userData.noBake = !0)
    }

    function l(u, f, e, r, c = x(), a = !1, d = 6) {
        const p = new o1(f.map(jo), a),
            b = new Et(p, r, e, d, a),
            h = b.attributes.uv,
            m = p.getLength(),
            w = t(),
            g = t();
        for (let M = 0; M < h.count; M++) h.setXY(M, w + h.getX(M) * m, g + h.getY(M) * e * lc);
        const y = E2(u, b, n.mat(...c));
        return e < .012 && (y.userData.noBake = !0), y
    }
    return {
        ...n,
        rand: t,
        bar: i,
        bend: l
    }
}

function s3(n, o, t, s, x, i = !1) {
    const {
        bar: l,
        bend: u,
        box: f,
        mat: e
    } = o, r = k1(n, t, 0, s, x), c = ["iron", 12037016], a = ["metal", 8812905];
    l(r, [0, .118, 0], [0, .176, 0], .014, 10, a), l(r, [0, .127, 0], [0, .142, 0], .031, 12, c), l(r, [0, .122, 0], [0, .129, 0], .026, 12, ["rust", 11766365]);
    for (const p of [-1, 1]) {
        const b = f(r, "iron", 9865078, p * .018, .094, .018, .004, .079, .031);
        b.rotation.x = -.494, i && p === 1 && (b.rotation.z = .42)
    }
    if (l(r, [-.027, .058, .037], [.027, .058, .037], .006, 9, a), i) {
        u(r, [
            [.015, .057, .032],
            [.049, .039, .061],
            [.068, .015, .057],
            [.098, .013, .064]
        ], .0033, 8);
        return
    }
    const d = E2(r, new Bt(.045, .012, 8, 17), e("matte", 3288876), 0, .058, .037);
    d.rotation.y = wt / 2, l(r, [-.012, .058, .037], [.012, .058, .037], .043, 14, ["plastic", 7432023]), l(r, [-.016, .058, .037], [.016, .058, .037], .014, 10, c);
    for (const p of [-1, 1]) {
        const b = p * .013;
        for (let h = 0; h < 5; h++) {
            const m = lc * h / 5;
            l(r, [b, .058, .037], [b, .058 + .039 * Je(m), .037 + .039 * Te(m)], .0025, 5, c)
        }
    }
}

function y5(n, o, t) {
    const s = ts(o, 5643),
        {
            bar: x,
            bend: i,
            box: l,
            rand: u
        } = s,
        f = k1(n);
    f.name = "Abandoned market trolley";
    const e = ["iron", 12101513],
        r = ["plastic", 8204323],
        c = ["plastic", 6104864],
        a = ["rust", 8150597];

    function d(g, y, M) {
        const z = g === 1 ? Math.exp(-((y - .34) ** 2 * 54 + (M - .75) ** 2 * 14)) : 0,
            v = .181 + .052 * y + .042 * M - .063 * z,
            A = .526 - .143 * y + M * (.337 + .131 * y) - .032 * z,
            j = -.416 + y * .709 + M * (y * .088 - .067);
        return [g * v, A, j]
    }

    function p(g, y, M) {
        const z = [];
        for (const v of [1, -1]) {
            for (let T = 0; T <= 10; T++) z.push(d(v, v === 1 ? T * .1 : 1 - T * .1, g));
            const [A, j, S] = d(v, v === 1 ? 1 : 0, g);
            z.push([A - v * .034, j, S + v * .003], [-A + v * .034, j, S + v * .003])
        }
        i(f, z, y, M, e, !0)
    }
    p(1, .0065, 68), p(.78, .0037, 58), p(.46, .0037, 58), p(.16, .0036, 58), p(0, .0063, 64);
    for (const g of [-1, 1]) {
        for (let v = 0; v < 23; v++) {
            const A = v / 22,
                j = d(g, A, 0),
                S = d(g, A, 1);
            g === 1 && v >= 5 && v <= 10 ? i(f, [j, d(g, A, .46), d(g, A, .78), S], .0023, 6) : x(f, j, S, v === 0 || v === 22 ? .005 : .0024)
        }
        i(f, [
            [g * .18, .163, -.43],
            [g * .18, .163, -.34],
            [g * .212, .164, .14],
            [g * .216, .165, .33],
            [g * .222, .171, .39],
            [g * .223, .221, .393],
            [g * .251, .814, .379],
            [g * .251, .916, .396],
            [g * .232, .941, .421],
            [g * .196, .942, .424]
        ], .014, 26, e, !1, 9), i(f, [
            [g * .216, .174, .298],
            [g * .213, .22, .262],
            [g * .19, .461, -.261],
            [g * .184, .519, -.401]
        ], .011, 12, e), x(f, [g * .18, .514, -.403], [g * .233, .371, .305], .009, 8), x(f, [g * .212, .169, .034], [g * .232, .392, .264], .008, 8, a), x(f, [g * .221, .322, .389], [g * .242, .611, .382], .019, 9, c), x(f, [g * .226, .873, .387], [g * .275, .873, .387], .025, 10, r), x(f, [g * .224, .873, .387], [g * .28, .873, .387], .011, 8);
        const [y, M, z] = d(g, 0, 1);
        x(f, [y, M - .057, z + .012], [y, M + .004, z], .011, 8, c), s3(f, s, g * .181, -.382, g === 1 ? 1.24 : -.43, g === 1), s3(f, s, g * .216, .336, g === 1 ? -.78 : .12)
    }
    for (let g = 0; g <= 20; g++) {
        const y = g / 20,
            M = d(-1, y, 0),
            z = d(1, y, 0);
        x(f, M, z, .0027)
    }
    for (let g = -6; g <= 6; g++) {
        const y = g / 6;
        x(f, [y * .18, .525, -.416], [y * .223, .862, -.483], .0024), x(f, [y * .18, .525, -.416], [y * .233, .383, .293], .0023), x(f, [y * .233, .383, .293], [y * .275, .85, .314], .0027)
    }
    for (const g of [-.411, .326]) x(f, [-.199, .166, g], [.199, .166, g], .011, 8, e);
    for (const g of [-.16, -.08, 0, .08, .16]) x(f, [g, .163, -.402], [g, .163, .311], .0042);
    const b = k1(f, 0, .641, .29);
    b.rotation.x = .417, l(b, "plastic", 7549221, 0, 0, -.077, .368, .014, .194), i(b, [
        [-.189, .002, -.006],
        [-.185, .002, -.164],
        [-.168, .002, -.178],
        [.168, .002, -.178],
        [.185, .002, -.164],
        [.189, .002, -.006]
    ], .008, 17, e);
    for (let g = -5; g <= 5; g++) x(b, [g * .032, .004, -.178], [g * .032, .17, -.113], .0027);
    x(b, [-.171, .17, -.113], [.171, .17, -.113], .006), x(f, [-.231, .942, .423], [.231, .942, .423], .016, 12, e), x(f, [-.22, .942, .423], [.138, .942, .423], .019, 12, r), x(f, [.165, .942, .423], [.221, .942, .423], .019, 12, r);
    for (const g of [-.21, -.202, -.194, -.186, .104, .112, .12, .128]) x(f, [g, .942, .423], [g + .003, .942, .423], .02, 10, c);
    l(f, "plastic", 5721408, -.186, .944, .395, .071, .051, .056), l(f, "metal", 9732460, -.186, .944, .364, .044, .009, .006);
    for (let g = 0; g < 9; g++) {
        const y = -.145 + .0165 * g,
            M = E2(f, new Bt(.0065, .0018, 4, 8), o.mat("iron", 9205850), y, .943 - .003 * u(), .386 - .003 * u());
        M.scale.x = 1.56, M.rotation.x = g % 2 ? wt / 2 : .13, M.userData.noBake = !0
    }
    const h = -9.28,
        m = 4.51,
        w = -.26;
    Ke(f, h, t(h, m), m, w, -wt / 2, 1.6 / 12, jo([0, .446, .016])), o.block(h, m, 1.03, 1.06, w, -3.2, -.25)
}

function M5(n, o, t) {
    y5(n, o, t), z5(n, o), v5(n, o, t)
}
const uc = [9610642, 12038042, 7767690, 7973023],
    De = ["rust", 12558205],
    u2 = ["metal", 9795146];

function dc(n, o, t, s) {
    const {
        box: x,
        bar: i,
        bend: l,
        mat: u
    } = o, f = k1(n, -.181, .929, .258, s);
    t === 1 && (f.rotation.z = -.048);
    const e = k1(f, .181),
        r = uc[t],
        c = .361,
        a = 1.617,
        d = new S1(c, a, 11, 30),
        {
            position: p,
            uv: b
        } = d.attributes;
    for (let w = 0; w < p.count; w++) {
        const g = b.getX(w),
            y = b.getY(w),
            M = Te(wt * g) * Te(wt * y),
            z = Math.exp(-((g - .71) ** 2 * 17 + (y - .41) ** 2 * 67));
        p.setZ(w, .008 + M * (.004 * Je(y * 27 + g * 4) - z * (t === 2 ? .049 : .009))), b.setXY(w, (t + .012 + .976 * g) / 4, .006 + .988 * y)
    }
    d.computeVertexNormals();
    const h = E2(e, d, u("litter-doors", 16513005, {
        map: "/art/litter-doors.webp",
        side: _t,
        roughness: .71,
        metalness: .27
    }));
    h.name = "Dent in door " + (t + 6);
    for (const w of [-1, 1]) {
        x(e, "iron", r, w * c * .5, 0, -.005, .006, a, .026), x(e, "iron", r, w * (c * .5 - .007), 0, -.016, .016, a, .005), x(e, "rust", 10255443, 0, w * a * .5, -.004, c, .009, .026);
        for (let g = 0; g < 5; g++) {
            const y = w * (.492 + g * .036);
            if (x(e, "matte", 2433822, 0, y, .013, .222, .019, .005), t === 1 && g === 2 && w === -1) continue;
            const z = x(e, (g + t) % 4 === 0 ? "rust" : "iron", r, 0, y + .004, .021, .229, .018, .012);
            z.rotation.x = -.41, z.rotation.z = t === 2 && w === -1 && g === 3 ? -.061 : .004, x(e, "rust", 12036496, 0, y - .003, .029, .225, .003, .004)
        }
    }
    for (const w of [-.67, .66]) {
        i(e, [-.182, w - .067, .005], [-.182, w + .066, .005], .009, 10, De), i(e, [-.182, w - .022, .005], [-.182, w + .022, .005], .011, 10), x(e, "rust", 11903618, -.159, w, .013, .041, .045, .009);
        for (const g of [-.012, .012]) i(e, [-.143, w + g, .016], [-.143, w + g, .02], .004, 6, u2)
    }
    const m = k1(e, .119, .021, .013);
    m.rotation.z = t === 1 ? -.116 : .023, x(m, "iron", 9931118, 0, 0, 0, .063, .17, .011);
    for (const w of [-1, 1]) i(m, [0, w * .072, .006], [0, w * .072, .009], .0045, 7, u2), x(m, "rust", 15254673, 0, w * .072, .009, .006, .001, .001);
    i(m, [0, .037, .005], [0, .037, .023], .019, 12, u2), i(m, [0, .037, .023], [0, .037, .027], .014, 12, ["metal", 13153161]), x(m, "matte", 2169880, 0, .037, .028, .004, .014, .002), l(m, [
        [0, .003, 0],
        [0, .002, .023],
        [0, -.007, .035],
        [0, -.044, .035],
        [0, -.054, .024],
        [0, -.054, .002]
    ], .0057, 15, ["iron", 12960428]);
    for (const w of [-.001, -.054]) i(m, [0, w, .005], [0, w, .011], .011, 8, De);
    for (const w of [-1, 1]) {
        x(e, "iron", r, 0, w * .562, -.012, .277, .189, .009);
        for (let g = 0; g < 5; g++) x(e, "matte", 1644562, 0, w * (.49 + g * .036), -.018, .221, .013, .006)
    }
}

function c3(n, o, t, s) {
    const {
        box: x,
        bar: i,
        bend: l
    } = o, u = uc[t];
    for (const e of [-1, 1]) {
        x(n, "iron", u, .205 * e, .928, 0, .012, 1.743, .49), x(n, "iron", u, .194 * e, .928, .242, .029, 1.705, .026), x(n, "rust", 13021593, .188 * e, .928, .257, .008, 1.661, .004);
        for (const r of [.137, 1.747]) i(n, [.193 * e, r, .25], [.193 * e, r, .263], .0053, 7, u2);
        for (const r of [-1, 1]) x(n, "rust", 11769207, .179 * e, .035, .206 * r, .044, .069, .056), x(n, "iron", 6641228, .179 * e, .004, .206 * r, .052, .008, .062)
    }
    x(n, "iron", u, 0, .93, -.243, .411, 1.76, .013), x(n, "iron", u, 0, 1.79, 0, .418, .031, .507), x(n, "iron", u, 0, .082, 0, .416, .062, .507), x(n, "rust", 10784115, 0, .128, .241, .374, .013, .018);
    for (const e of [1.737, .124]) x(n, "iron", u, 0, e, .225, .364, .023, .051);
    const f = k1(n, 0, 1.453, -.009);
    if (t === 1 && (f.rotation.x = .12), x(f, "iron", u, 0, 0, 0, .404, .013, .461), x(f, "iron", 13089183, 0, -.009, .229, .407, .031, .013), i(f, [-.202, -.054, -.02], [.202, -.054, -.02], .011, 9, ["iron", 11117202]), t === 1) {
        const e = k1(f, -.033, -.054, -.029, -1.23);
        l(e, [
            [.024, -.023, 0],
            [.019, .011, 0],
            [.003, .022, 0],
            [-.015, .009, 0],
            [-.011, -.024, 0],
            [0, -.062, 0],
            [-.052, -.079, 0],
            [-.154, -.113, 0],
            [-.171, -.133, 0],
            [-.154, -.143, 0],
            [.178, -.146, 0],
            [.186, -.126, 0],
            [.152, -.116, 0],
            [0, -.067, 0]
        ], .0026, 38, De);
        const r = x(n, "rust", 11441010, 0, .25, .006, .389, .021, .419);
        r.rotation.z = .24, r.rotation.x = -.251
    }
    s !== null && dc(n, o, t, s)
}

function z5(n, o) {
    const t = ts(o, 36112),
        s = wt - .026,
        x = k1(n, -11.08, 0, 17.063, s);
    x.name = "Casiers 06–08";
    for (const [c, a] of [
            [0, -.054],
            [1, -1.28],
            [2, -.198]
        ]) {
        const d = k1(x, (c - 1) * .426);
        c3(d, t, c, a)
    }
    o.block(-11.08, 17.063, 1.28, .56, s), o.block(-10.985, 16.62, .414, .046, s - 1.28);
    const i = k1(n);
    i.name = "Casier 09", c3(i, t, 3, null);
    const l = -10.03,
        u = 15.99,
        f = .27;
    Ke(i, l, 0, u, wt / 2, -wt / 2, 0, jo([0, .899, 0]));
    const e = new Sn().setFromAxisAngle(jo([0, 1, 0]), f - wt / 2),
        r = jo([l, 0, u]);
    i.position.sub(r).applyQuaternion(e).add(r), i.quaternion.premultiply(e), o.block(l, u, 1.836, .524, f)
}

function v5(n, o, t) {
    const s = ts(o, 2144),
        x = -2.86,
        i = -1.31,
        l = k1(n);
    l.name = "Detached locker front";
    const u = k1(l, 0, -.929, -.258);
    dc(u, s, 3, 0);
    const f = k1(n);
    f.add(l), l.rotation.x = -wt / 2, Ke(f, x, t(x, i), i, -.24, 0, 1.6 / 12, jo([0, 0, 0]))
}
const {
    abs: h0,
    sin: Q,
    cos: t0,
    min: C0,
    max: z0,
    sqrt: xc,
    PI: m1,
    floor: y1
} = Math, q0 = 2 * m1, Ve = 16777215, r3 = {
    squalor: {
        alphaTest: .39,
        roughness: .88
    },
    kraft: {
        map: "/surface/kraft.webp",
        normalMap: "/surface/kraft-n.webp",
        roughness: .86,
        metalness: 0,
        bump: .62
    },
    leaves: {
        alphaTest: .35,
        roughness: .61
    },
    mud: {
        alphaTest: .11,
        roughness: .63,
        opacity: .66,
        transparent: !0,
        depthWrite: !1
    },
    clear: {
        side: _t,
        roughness: .193,
        opacity: .53,
        metalness: .07,
        transparent: !0,
        depthWrite: !1,
        map: null
    },
    film: {
        side: _t,
        roughness: .34,
        map: "/art/litter-rags.webp"
    },
    polyfilm: {
        side: _t,
        map: "/surface/polyfilm.webp",
        normalMap: "/surface/polyfilm-n.webp",
        roughness: .36,
        metalness: 0,
        bump: .89,
        repeat: !0
    },
    rags: {
        side: _t,
        roughness: .72
    },
    sweepings: {
        alphaTest: .39,
        roughness: .96
    },
    grit: {
        alphaTest: .37,
        roughness: .96
    },
    papers: {
        side: _t,
        roughness: .81
    },
    packaging: {
        side: _t,
        roughness: .49,
        metalness: .07
    }
};

function g1(n, o) {
    const t = n.rng(1930255900 ^ o);
    return {
        rand: t,
        range: (l, u) => l + t() * (u - l),
        pick: l => l[y1(t() * l.length)],
        scatter: () => (t() + t() + t() + t() - 2) * .5
    }
}
class A5 {
    constructor(o) {
        this.altitude = o, this.position = [], this.uv = [], this.color = [], this.index = [], this.tint = new I0
    }
    vertex(o) {
        const t = this.position.length / 3,
            s = o[5] ?? 1;
        return this.position.push(o[0], o[1] + this.altitude(o[0], o[2]), o[2]), this.uv.push(o[3], o[4]), this.color.push(this.tint.r * s, this.tint.g * s, this.tint.b * s), t
    }
    polygon(o) {
        const t = this.vertex(o[0]);
        this.vertex(o[1]);
        for (let s = 2; s < o.length; s++) {
            const x = this.vertex(o[s]);
            this.index.push(t, x - 1, x)
        }
    }
    link(o, t) {
        for (let s = 1; s < o.length; s++) this.index.push(t[s - 1], o[s - 1], o[s], o[s], t[s], t[s - 1])
    }
    geometry() {
        const o = new p1;
        for (const [t, s] of [
                ["position", 3],
                ["uv", 2],
                ["color", 3]
            ]) o.setAttribute(t, new v0(this[t], s));
        if (o.setIndex(this.index), o.computeVertexNormals(), this.seams) {
            const t = o.attributes.normal,
                s = new o0,
                x = new o0;
            for (const [i, l] of this.seams) s.fromBufferAttribute(t, i).add(x.fromBufferAttribute(t, l)).normalize(), t.setXYZ(i, s.x, s.y, s.z), t.setXYZ(l, s.x, s.y, s.z)
        }
        return o
    }
}

function v2(n, o, t = pc) {
    const s = new Map;

    function x(l, u = Ve, f = 0) {
        const e = l + f;
        let r = s.get(e);
        return r || (r = new A5(t), r.type = l, r.policy = f, s.set(e, r)), r.tint.setHex(u), r
    }

    function i() {
        for (const l of s.values()) {
            if (!l.index.length) continue;
            const u = l.type,
                f = r3[u] ? o.mat("litter-" + u, Ve, {
                    map: "/art/litter-" + u + ".webp",
                    ...r3[u]
                }) : o.mat(u),
                e = new L0(l.geometry(), f);
            e.name = "Floor debris · " + u, l.policy >= 1 && (e.userData.noBake = !0), l.policy >= 2 && (e.userData.noShadow = !0), n.add(e)
        }
    }
    return {
        use: x,
        finish: i
    }
}
const a3 = -2.645;

function Xo(n, o) {
    return n > -11.5 && n < -1.5 && h0(o) < 12.5
}

function pc(n, o) {
    return Xo(n, o) ? o > 10.12 && n > -9.1 && n < -3.9 ? -.16 * (1 + y1((12.5 - o) / .34)) : -1.12 - (5.5 - C0(5.5, z0(-6.5, o))) * (1.6 / 12) : 0
}
const S5 = [
    [-14.45, -1.92, 1.81, 1.63, .43, -.16],
    [-14.12, -2.62, 1.48, .96, .31, .25],
    [-14.47, -.82, 1.57, .85, .25, .49],
    [-14.51, 7.07, .91, 1.17, .145, -.2],
    [-13.84, 17.52, 1.69, 1.17, .23, .11],
    [4.81, -17.51, 1.86, 1.25, .25, -.2],
    [-13.62, -17.58, 2.38, 1.29, .29, .13],
    [-11.48, -1.59, 1.38, 1.54, .21, .38],
    [-11.42, 3.36, .74, 1.55, .14, -.27],
    [-10.49, 12.49, 1.02, 1.12, .19, .15],
    [-1.52, 1.73, .63, 2.34, .097, -.12],
    [-2.26, 12.45, 1.18, 1.04, .154, .24],
    [-1.62, -11.89, 1.5, 2.01, .26, .18],
    [-11.43, -11.96, 2.49, 1.73, .31, .1],
    [-3.02, 17.42, 2.75, .95, .18, .13],
    [-.95, -17.45, 2.69, .75, .22, -.13],
    [-.71, 10.36, .59, 1.07, .136, .07],
    [5.43, -11.64, .77, 2.21, .11, .21]
];

function j5(n, o) {
    let t = 0;
    for (const [s, x, i, l, u, f] of S5) {
        const e = (n - s) / i,
            r = (o - x - f * (n - s)) / l;
        if (h0(e) > 1 || h0(r) > 1) continue;
        const c = xc(e * e + r * r);
        t = z0(t, u * (1 - c) * (1 - .34 * c))
    }
    return t * (1 + .14 * Q(16 * n + 3 * o) * Q(11 * o - 5 * n) + .09 * t0(23 * n - 38 * o))
}

function Ie(n, o, t) {
    return Math.hypot(n - 2.37, o + 9.22) < .29 + t || Math.hypot(n - 2.93, o + 8.79) < .21 + t || Math.hypot(n + 12.55, o + 8.99) < .28 + t || Math.hypot(n + 3.46, o - 6.04) < .27 + t || Math.hypot(n - 2.11, o + 1.13) < .18 + t
}

function T5(n, o, t) {
    const s = h0(n + 6.5),
        x = h0(o);
    return s < 5 + t && x < 12.5 + t && (s > 5 - t || x > 12.5 - t) ? !0 : s < 2.6 + t && o > 10.12 - t && o < 12.5 + t
}

function On(n, o, t = 0) {
    return n - t < -14.49 || n + t > 10.29 || h0(o) + t > 17.49 || n > 5.5 && h0(o) + t > 10.49 || n + t > 5.5 && n - t < 5.8 && (h0(o) > 8 || h0(o - 7 * Math.round(o / 7)) + t > .97) || n > 5.5 && h0(h0(o) - 3.5) < .15 + t && h0(n - 7.6) + t > .71 || h0(n - 1.35) < .26 + t && h0(o - 3.5 * Math.round(o / 3.5)) < .26 + t && h0(o) < 15 || o > 8.38 && o < 15.84 && n > 3.46 && n < 5.5 ? !0 : T5(n, o, t)
}

function Ye(n, o) {
    return n > 1.94 && n < 5.28 && (o > 1.61 && o < 5.45 || o < -1.61 && o > -5.4) || h0(n + 9) < .33 && h0(o + 1.05) < .34 || h0(n + 9.28) < .71 && h0(o - 4.64) < .61 || h0(n + 2.86) < .47 && h0(o + 1.34) < 1.17
}

function D5(n, o) {
    const {
        range: t
    } = g1(n, 87), s = o("dirt", 14538185), x = [];
    for (const [i, l, u, f] of [
            [-14.505, -3.83, -12.41, .29],
            [-14.505, 5.51, -13.51, 8.52],
            [-14.505, 15.92, -11.91, 17.505],
            [2.91, -17.505, 5.505, -15.91],
            [-14.505, -17.505, -10.93, -15.81],
            [-11.499, -3.66, -9.91, .56],
            [-11.499, 1.36, -10.61, 5.32],
            [-11.499, 10.96, -9.27, 12.499],
            [-2.35, -.84, -1.501, 4.52],
            [-3.61, 10.92, -1.501, 12.499],
            [-3.29, -12.499, -1.501, -9.21],
            [-11.499, -12.499, -8.56, -9.76],
            [-6.06, 16.18, -.07, 17.505],
            [-3.99, -17.505, 1.98, -16.39],
            [-1.42, 8.96, .14, 11.74],
            [4.51, -14.16, 5.505, -9.2]
        ]) {
        let d = function(p) {
            if (a[p] === -1) {
                const b = i + (u - i) * (p % (e + 1)) / e,
                    h = l + (f - l) * y1(p / (e + 1)) / r;
                a[p] = s.vertex([b, c[p], h, b * 1.54, h * 1.54, t(.62, 1)])
            }
            return a[p]
        };
        const e = Math.ceil((u - i) / .096),
            r = Math.ceil((f - l) / .096),
            c = new Float32Array((e + 1) * (r + 1)),
            a = new Int32Array(c.length).fill(-1);
        for (let p = 0; p <= r; p++)
            for (let b = 0; b <= e; b++) {
                const h = j5(i + (u - i) * b / e, l + (f - l) * p / r),
                    m = p * (e + 1) + b,
                    w = m - e - 1;
                c[m] = h - .008 + C0(h, .08) * t(-.16, .16), !(!b || !p || z0(c[m], c[m - 1], c[w], c[w - 1]) <= 0) && s.index.push(d(w - 1), d(m - 1), d(m), d(m), d(w), d(w - 1))
            }
        x.push({
            x0: i,
            z0: l,
            x1: u,
            z1: f,
            nx: e,
            nz: r,
            heights: c
        })
    }
    return n.block(-13.97, -1.82, 1.05, 2.77), (i, l) => {
        for (const u of x) {
            if (i < u.x0 || i >= u.x1 || l < u.z0 || l >= u.z1) continue;
            const {
                x0: f,
                z0: e,
                x1: r,
                z1: c,
                nx: a,
                nz: d,
                heights: p
            } = u, b = a * (i - f) / (r - f), h = d * (l - e) / (c - e), m = b - y1(b), w = h - y1(h), g = y1(b) + (a + 1) * y1(h);
            return z0(0, p[g] * (1 - z0(m, w)) + p[g + a + 2] * C0(m, w) + p[g + (m > w ? 1 : a + 1)] * h0(m - w))
        }
        return 0
    }
}

function Nt(n, o, t, s) {
    const x = [];
    let i = n.at(-1);
    for (const l of n) {
        const u = (i[o] - t) * s >= 0,
            f = (l[o] - t) * s >= 0;
        if (u !== f) {
            const e = (t - i[o]) / (l[o] - i[o]);
            e > 1e-7 && e < .9999999 && x.push(i.map((r, c) => r + e * (l[c] - r)))
        }
        f && x.push(l), i = l
    }
    return x
}
const V5 = [
        [-14.51, -17.51, -11.501, 17.51],
        [-1.499, -17.51, 5.51, 17.51],
        [-11.501, -17.51, -1.499, -12.501],
        [-11.501, 12.501, -1.499, 17.51]
    ],
    bc = [
        [-11.499, -12.499, -1.501, -6.5],
        [-11.499, -6.5, -1.501, 5.5],
        [-11.499, 5.5, -1.501, 10.119],
        [-11.499, 10.119, -9.101, 12.499],
        [-3.899, 10.119, -1.501, 12.499]
    ];
for (let n = 0; n < 6; n++) bc.push([-9.099, 12.161 - .34 * n, -3.901, 12.499 - .34 * n]);
const I5 = [
        [-11.499, -12.499, -1.501, -5.956]
    ],
    Y5 = [
        [5.79, -10.51, 10.31, 10.51]
    ];

function rt(n, o, t, s, x, i, l, u, f = 0, e = !1) {
    const r = t0(l),
        c = Q(l),
        a = u !== "grit" && u !== "mud",
        d = 75e-5 + f * 71e-5 + o.range(0, 48e-5),
        p = u === "mud" ? .74 : o.range(.47, .98),
        b = o.rand() < .5,
        h = [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1]
        ].map(([w, g]) => {
            const y = x * (a ? w + g - 1 : w - .5),
                M = i * (a ? w - g : .5 - g);
            return [t + r * y + c * M, d, s + r * M - c * y, b ? 1 - w : w, b ? 1 - g : g, p * o.range(.8, 1)]
        }),
        m = e ? I5 : Xo(t, s) ? bc : t > 5.51 ? Y5 : V5;
    for (const [w, g, y, M] of m) {
        if (t + x + i < w || t - x - i > y || s + x + i < g || s - x - i > M) continue;
        let z = Nt(h, 0, w, 1);
        z = Nt(z, 0, y, -1), z = Nt(z, 2, g, 1), z = Nt(z, 2, M, -1), z.length >= 3 && n(u, Ve, 2).polygon(z)
    }
}

function P5(n) {
    const o = g1(n, 34),
        t = [
            [-13.81, -1.86, 2.1, 1.22, 1.62, 2.41, "fall"],
            [-13.05, -2.66, 1.46, .65, .25, 1.15, "fall"],
            [-13.22, -1.08, 1.4, .74, -.46, 1.17, "fall"],
            [-11.84, -1.68, 1.36, .45, -.08, .61, "fall"],
            [-11.15, -1.65, 1.72, .87, 1.23, 1.05, "fall"],
            [-13.67, 7.04, 1.72, .53, .26, .73, "window"],
            [-13.21, 6.53, 1.46, .63, .36, .33, "window"],
            [-13.12, -6.11, 1.35, .8, .38, .32, "window"],
            [-13.26, 16.81, 1.76, .94, .33, .79, "edge"],
            [-13.41, -16.93, 2.25, .84, -.23, 1.04, "edge"],
            [4.37, -16.92, 1.85, .78, .36, .92, "edge"],
            [1.74, 5.76, 1.46, .82, .37, .45, "trash"],
            [1.94, -4.56, 1.83, .77, 1.1, .48, "trash"],
            [3.56, 1.33, 1.31, .53, -.17, .23, "trash"],
            [.17, 6.32, 1.26, .71, .24, .21, "trash"],
            [-.86, -4.05, 1.27, .55, .37, .24, "trail"],
            [-1.02, 5.55, 1.44, .48, -.16, .29, "trail"],
            [3.81, -7.41, 1.14, .74, .12, .19, "trail"],
            [.55, -8.01, 1.66, .66, -.18, .23, "trail"],
            [-11.41, 16.56, 2.49, .89, .1, .76, "trash"],
            [-3.72, 16.86, 2.57, .82, -.21, .98, "edge"],
            [.33, -16.95, 2.67, .63, .12, .93, "edge"],
            [-2.15, 13.36, 2.12, .77, .24, .63, "trash"],
            [-8.94, 14.18, 1.72, .95, -.47, .33, "trash"],
            [-.72, 10.31, 1.26, .91, -1.25, .79, "edge"],
            [4.81, -11.33, 2.21, .77, 1.34, .63, "edge"],
            [-9.44, 4.52, 1.78, 1.07, .45, .6, "trash"],
            [-2.11, 12.07, 1.25, 1.07, .36, .72, "edge"],
            [-10.59, 12.17, 1.38, .95, .07, .87, "edge"],
            [-10.39, -11.98, 2.35, .91, .41, .83, "edge"],
            [-2.01, -11.71, 1.75, 1.25, -.32, .81, "edge"],
            [-9.14, -1.06, 1.61, .62, 1.08, .53, "trash"],
            [-2.85, -1.22, 2.04, .93, 1.41, .63, "trash"],
            [-5.64, 4.03, 1.77, .67, 1.14, .31, "trail"],
            [-8.86, 8.52, 1.65, .64, .04, .48, "trash"],
            [-3.98, 8.96, 2.44, .49, -1.18, .39, "trash"],
            [-6.46, 2.16, 1.9, .45, -.43, .22, "trail"],
            [-5.92, -3.11, 2.51, .74, -.12, .31, "trail"],
            [-8.19, -4.76, 2.27, .49, 1.31, .34, "trash"],
            [1.91, -9.47, 1.54, .86, .27, .54, "trash"]
        ];
    for (let s = -5; s < 5; s++) {
        const x = (s + .5) * 3.5;
        t.push([-14.22, x, 2.51, o.range(.39, .79), m1 / 2, o.range(.49, .85), "window"]);
        for (const l of [-1, 1]) t.push([-4.5 + x * .55, l * 17.24, 1.46, .61, o.range(-.16, .16), o.range(.22, .44), "edge"]), (s === -3 || s === 2) && t.push([l === 1 ? 10 : 6.14, x, 1.8, .4, m1 / 2, .27, "annex"]);
        if (s === -5) continue;
        const i = s * 3.5;
        t.push([1.13, i + o.range(-.25, .25), 1.16, 1.23, o.range(0, m1), o.range(.35, .68), "column"])
    }
    for (const s of [-11.21, -1.79, -11.82, -1.17]) {
        const x = Xo(s, 0);
        for (let i = 0; i < 9; i++) {
            const l = -11.66 + i * 2.85 + o.range(-.44, .44),
                u = o.range(1.47, 2.38),
                f = x ? o.range(.49, 1.28) : o.range(.24, .62),
                e = x ? o.range(.41, .69) : o.range(.14, .41);
            t.push([s, l, u, f, m1 / 2 + o.range(-.14, .14), e, x ? "tiles" : "rim"])
        }
    }
    for (const s of [-14.41, -9.52, -5.51, -1.44, 1.48, 5.51]) t.push([5.29, s, .77, .56, m1 / 2, .28, "edge"]);
    for (const s of [-7, 0, 7]) {
        const x = s === 0 ? -1 : 1;
        t.push([6.18, s - .77, 1.42, .51, -.19, .25, "annex"]), t.push([9.84, s + x * 1.14, 1.64, .62, m1 / 2, .23, "annex"]), t.push([8.91, s - x * 2.85, 1.36, .47, .12, .21, "annex"])
    }
    return t
}

function L5(n, o, t) {
    for (const [i, [l, u, f, e, r, c, a]] of t.entries()) {
        const d = g1(n, 3100 + i),
            p = a === "trash" || a === "tiles";
        a !== "trail" && (c > .34 || d.rand() < .58) && rt(o, d, l, u, f * d.range(.51, .89), e * d.range(.92, 1.84), r + d.range(-.24, .24), p ? "squalor" : "sweepings", 2 + i % 2), (c >= .29 || d.rand() < .72) && rt(o, d, l, u, C0(3.21, f * 1.46), C0(2.42, e * 2.64), r + d.range(-.51, .51), "grit", 1 + i % 2), (p || a === "fall" || d.rand() < .44) && rt(o, d, l, u, f * d.range(1.41, 2.44), e * d.range(1.75, 2.9), r + d.range(-.26, .26), "mud"), (p || a === "window") && rt(o, d, l + d.scatter() * .67, u + d.scatter() * .77, f * .53, e * .87, r + d.range(-.74, .74), "leaves", 3)
    }
    const s = g1(n, 221);
    for (const [i, l] of [
            [-14.14, 17.24],
            [-11.14, 12.23],
            [-1.77, 12.23]
        ])
        for (let u = -l; u < l; u += s.range(.47, 1.22)) {
            if (i > -11.5 && u < -6.39) continue;
            const f = s.pick(["sweepings", "squalor", "leaves", "leaves"]);
            rt(o, s, i + s.scatter() * .51, u, s.range(.54, 1.23), s.range(.36, .88), m1 / 2 + s.range(-.47, .47), f, 3)
        }
    for (let i = 0; i < 7; i++) rt(o, s, -14.37 + .45 * i, 7.49 + s.scatter() * .25, s.range(.59, 1.12), s.range(.32, .68), s.range(-.22, .27), "leaves", 3 + i % 2);
    const x = g1(n, 4401);
    for (let i = 0; i < 280; i++) {
        const l = x.range(-14.35, 10.25),
            u = x.range(-17.35, 17.35);
        if (On(l, u, .19) || l > 5.5 && x.rand() < .52) continue;
        const f = x.pick(["grit", "grit", "grit", "mud", "mud", "leaves"]),
            e = f === "mud" ? x.range(1.34, 3.55) : x.range(.64, 1.83);
        rt(o, x, l, u, e, e * x.range(.56, 1.2), x.range(0, q0), f, f === "mud" ? 0 : 1 + i % 2)
    }
}
const X5 = [14723725, 13407092, 11895146, 12095102, 13081218, 14391928, 12749684],
    $5 = [9809567, 8230799, 5340283, 13223607, 14538953, 13483172, 11709344, 15722969],
    q5 = [8483686, 10064002, 10390903, 7169367, 6904396, 10065034, 5656393],
    B5 = [15260612, 14930877, 10458248, 11709088, 12365468, 12696756, 16116695];

function hc(n, o, t) {
    if (t) {
        const x = () => n.range(.05, .46);
        return [
            [-1 + x(), -1],
            [-1, -1 + x()],
            [-1, 1 - x()],
            [-1 + x(), 1],
            [1 - x(), 1],
            [1, 1 - x()],
            [1, -1 + x()],
            [1 - x(), -1]
        ]
    }
    const s = [];
    for (let x = 0; x < o; x++) {
        const i = q0 * (x + n.range(-.21, .21)) / o,
            l = n.range(.67, 1.12);
        s.push([l * t0(i), -l * Q(i)])
    }
    return s
}

function Pe(n, o, t, s, x, i, l = !1) {
    const u = i === "brick",
        f = i === "glass",
        e = i === "flake",
        r = i === "tile",
        c = i === "plaster" || e || f || r,
        a = r ? t.range(.041, .114) : l ? t.range(.105, .288) : f ? .023 + .137 * t.rand() ** 2 : e ? .009 + .049 * t.rand() ** 3 : c ? .038 + .129 * t.rand() ** 2 : .019 + .066 * t.rand() ** 2,
        d = r ? .012 : u ? t.range(.036, .073) : f ? .003 : e ? .001 : a * (c ? t.range(.064, .17) : t.range(.17, .43)),
        p = u ? 8 : l ? t.pick([5, 6, 6, 7]) : f ? t.pick([3, 3, 3, 4, 4, 5]) : t.pick([3, 3, 4, 4, 4, 5]),
        b = a / 2,
        h = b * (u ? t.range(.39, .75) : t.range(.47, 1)),
        m = t.range(0, q0),
        w = t0(m),
        g = Q(m),
        y = t.range(.1, 2.4),
        M = t.range(.1, 2.4),
        z = u ? t.pick(X5) : f ? t.pick([9946818, 7511456, 11785926]) : c ? t.pick($5) : t.pick(l || t.rand() > .34 ? B5 : q5),
        v = e || f ? 2 : l || u ? 0 : 1,
        A = r ? t.pick(["ivory", "ivory", "lagoon"]) : f ? "clear" : e ? "paper" : c ? "paint" : "concrete",
        j = t.range(.61, 1.18) * (e ? .76 : 1),
        S = [],
        T = [],
        V = [],
        I = t.range(-.45, .45),
        D = t.range(-.29, .29),
        L = hc(t, p, u);
    for (const [$, E] of L) {
        const B = $ * b * w + E * h * g,
            q = E * h * w - $ * b * g,
            C = o(s + B, x + q),
            U = d * (1 + I * $ + D * E + t.range(-.18, .18)),
            R = C + (e ? S.length ? t.range(.0017, .004) : 83e-5 : z0(.0016, U)),
            F = l || u ? t.range(.64, .98) : 1;
        if (S.push([s + B * F, R, x + q * F, y + $ * b * 1.76, M - E * h * 1.76, j * t.range(.8, 1.03)]), e) continue;
        T.push([s + B, R - d * t.range(.08, .31), x + q, y + $ * b, M - E * h, j * .81]);
        const N = f ? 1 : t.range(.91, 1.23);
        V.push([s + B * N, C - (C > 0 ? .021 : 9e-4), x + q * N, y + $ * b, M - E * h, j * .34])
    }
    const P = u && t.rand() < .41,
        Y = n(P ? "plaster" : A, P ? 13943982 : z, v);
    if (l) {
        const $ = Y.vertex([s, o(s, x) + d * 1.15, x, y, M, j]),
            E = S.map(B => Y.vertex(B));
        for (let B = 0; B < p; B++) Y.index.push($, E[B], E[(B + 1) % p])
    } else Y.polygon(S);
    if (e) return;
    const X = n(f ? "gloss" : "concrete", f ? 7374721 : c ? 15655368 : z, v);
    for (let $ = 0; $ < p; $++) {
        const E = ($ + 1) % p,
            B = S[$],
            q = S[E],
            C = V[$],
            U = V[E];
        (l || u) && X.polygon([B, T[$], T[E], q]);
        const R = l || u ? T[$] : B,
            F = l || u ? T[E] : q,
            N = y + Math.hypot(F[0] - R[0], F[2] - R[2]) * 1.44;
        X.polygon([
            [R[0], R[1], R[2], y, M + d, R[5]],
            [C[0], C[1], C[2], y, M, C[5]],
            [U[0], U[1], U[2], N, M, U[5]],
            [F[0], F[1], F[2], N, M + d, F[5]]
        ])
    }
}

function In(n, o, t, s, x, i, l, u, f) {
    const e = t0(u),
        r = Q(u),
        c = t.range(.1, 1.2),
        a = t.range(.1, 1.2),
        d = [],
        p = [],
        b = t.pick([13939865, 10457212, 9601393, 15390385, 12038050]),
        h = n("wood", b, i < .45 ? 1 : 0),
        m = l > .055 ? 6 : 3,
        w = t.range(-.5, .5),
        g = A => [A[0], A[1] - f * 2.7, A[2], A[3], A[4] - f, .37];
    for (let A = 0; A <= m; A++) {
        const j = l * (A / m - .5);
        for (const S of [-1, 1]) {
            const T = S * (i * .5 - C0(.22 * i, .14) * t.rand() ** 1.36),
                V = s + T * e + j * r,
                I = x + j * e - T * r,
                D = o(V, I) + f * (1 + w * (A / m - .5)),
                L = [V, D, I, c + T, a - j, t.range(.61, .91)],
                P = S < 0 ? d : p;
            if (A) {
                const Y = P[A - 1];
                h.polygon(S < 0 ? [Y, g(Y), g(L), L] : [L, g(L), g(Y), Y])
            }
            P.push(L)
        }
        A && h.polygon([d[A - 1], d[A], p[A], p[A - 1]])
    }
    const y = d[0],
        M = p[0],
        z = d[m],
        v = p[m];
    h.polygon([M, g(M), g(y), y]), h.polygon([z, g(z), g(v), v])
}

function E5(n, o, t, s) {
    for (const [i, [l, u, f, e, r, c, a]] of t.entries()) {
        const d = g1(n, 1167 + i),
            p = a === "fall",
            b = a === "edge",
            h = a === "window",
            m = a === "trash" || a === "annex" || a === "trail" || a === "rim",
            w = a === "tiles",
            g = t0(r),
            y = Q(r),
            M = [
                ["brick", p ? l < -12 ? 31 : 9 : h || b ? 3 : 0],
                ["stone", p ? 25 : b || h ? 6 : 1],
                ["plaster", m ? 7 : p ? 33 : 16],
                ["tile", w ? 43 : m ? 4 : 11],
                ["gravel", m ? 29 : 54],
                ["flake", 114],
                ["glass", p || h ? 32 : m ? 2 : 7],
                ["wood", p ? 5 : b || h ? 3 : 1]
            ];
        for (const [z, v] of M) {
            const A = z === "stone" || z === "brick",
                j = Math.round(v * c);
            for (let S = 0; S < j; S++) {
                const T = d.rand() < .19 ? 1.92 : A ? .88 : 1,
                    V = d.scatter() * f * T,
                    I = d.scatter() * e * T,
                    D = l + g * V + y * I,
                    L = u + g * I - y * V;
                On(D, L, A ? .243 : z === "wood" ? .31 : z === "flake" ? .046 : .137) || Ie(D, L, A ? .133 : .013) || Xo(D, L) && L < -6.03 && h0(D + 6.5) < 3.2 && L > -11.37 || Ye(D, L) && (A || d.rand() > .21) || A && h0(L) < 11.65 && (m || w || D > -12.68 && !p && h0(D - 1.35) > .68) || (z === "wood" ? In(o, s, d, D, L, d.range(.14, .57), d.range(.016, .052), r + d.range(-.88, .88), d.range(.008, .023)) : Pe(o, s, d, D, L, z, A))
            }
        }
    }
    const x = g1(n, 2394);
    for (const [i, l, u, f, e] of [
            [-13.21, -1.84, 1.68, .084, .56],
            [-13.32, -1.62, 1.02, .051, .23],
            [-13.82, -.67, 1.34, .054, -.41],
            [-12.39, -2.36, 1.09, .071, 1.14],
            [-13.76, 3.8, 1.09, .065, -.14],
            [-13.88, 4.52, .98, .061, 1.44],
            [-13.41, 6.42, 1.78, .07, .35],
            [-13.81, 6.84, 1.03, .094, -.17],
            [-12.88, 15.33, 1.92, .109, .74],
            [-13.33, 15.56, 1.62, .107, .63],
            [-12.63, -16.41, 1.57, .081, .22],
            [-13.28, -16.31, 1.08, .094, -.62],
            [1.73, 8.29, 1.61, .084, 1.11],
            [2.45, 8.89, .83, .068, -.24],
            [3.89, -9.2, 1.77, .091, -.26],
            [1.24, -3.02, 1.05, .076, .25],
            [-10.49, -1.13, 1.44, .082, -.21],
            [-10.69, -1.17, 1.49, .067, .37],
            [-9.66, -2.03, 1.33, .087, -.37],
            [-2.17, 1.15, .88, .056, -1.19],
            [-3.86, 8.93, 1.38, .054, -.14],
            [-5.46, 6.68, 1.15, .078, 1.04],
            [-10.16, 10.33, 1.25, .091, .2],
            [-8.75, 7.88, 1.12, .071, .38],
            [-7.32, 3.1, .84, .075, .22],
            [-6.93, 2.7, .71, .051, .31],
            [-3.02, 10.66, 1.19, .084, 1.23],
            [-.44, 12.24, 1.46, .092, 1.14],
            [-3.29, 13.58, 1.72, .071, -.64],
            [-4.48, 14.61, 1.14, .085, .31]
        ]) In(o, s, x, i, l, u, f, e, x.range(.015, .031));
    for (let i = 0; i < 2450; i++) {
        const l = x.range(-14.35, 10.26),
            u = x.range(-17.44, 17.44);
        On(l, u, .13) || Ye(l, u) || Ie(l, u, .013) || Pe(o, s, x, l, u, x.pick(["flake", "flake", "flake", "flake", "gravel", "glass"]))
    }
}

function en(n, o, t, s, x, i, l, u, f, e = !1) {
    const r = n("papers", t.pick([16775920, 15263198, 13945273, 12630189, 14734793]), 1),
        c = t0(u),
        a = Q(u),
        d = f === 2,
        p = i > .19 ? 12 : i > .11 ? 6 : 3,
        b = i > .19 ? 16 : i > .11 ? 7 : 3,
        h = e ? .25 : f === 4 ? .021 : .045,
        m = t.range(.12, .37),
        w = t.range(0, q0),
        g = t.pick([-1, 1]),
        y = t.pick([-1, 1]),
        M = e ? t.range(.24, .91) : .962,
        z = e ? t.range(.27, .75) : .968,
        v = (f % 3 + .017 + t.rand() * (.963 - M)) / 3,
        A = (1 - y1(f / 3) + .014 + t.rand() * (.969 - z)) / 2;
    let j;
    for (let S = 0; S <= b; S++) {
        const T = [];
        for (let V = 0; V <= p; V++) {
            let I = V / p,
                D = S / b;
            (!V || V === p) && (I += (V ? -1 : 1) * C0(h * t.rand() ** 2, .89 / p)), (!S || S === b) && (D += (S ? -1 : 1) * C0(h * t.rand() ** 2, .88 / b));
            const L = z0(0, (I - .5) * g + (D - .5) * y - .61),
                P = L * L * m * 4,
                Y = i * (I - .5 - g * P * .59),
                X = l * (.5 - D + y * P * .61),
                $ = s + c * Y + a * X,
                E = x + c * X - a * Y,
                B = Q(I * 18 + D * 7 + w) * t0(D * 20 + I * 4 + w),
                q = d ? .22 * (1 - h0(I * 2 - 1)) * (1 - h0(D * 2 - 1)) : 0,
                C = z0(0, .01 + B * .012 + t.range(-.012, .013) + P + q + (d ? .06 : .021) * (1 - h0(I * 2 - 1)) * z0(0, Q(D * 13 + w))),
                U = o($, E) + .00118 + i * C,
                R = !V || !S || V === p || S === b ? .69 : 1,
                F = (.85 + .08 * B + t.range(-.12, .09)) * R;
            T.push(r.vertex([$, U, E, v + I * M / 3, A + D * z / 2, F])), V && S && r.index.push(j[V - 1], j[V], T[V], T[V], T[V - 1], j[V - 1])
        }
        j = T
    }
}

function O5(n, o, t, s) {
    const x = g1(n, 741);
    for (const [i, l, u, f, e] of [
            [.19, 5.29, .306, -.31, 0],
            [-4.22, 5.65, .174, .37, 4],
            [-4.84, 6.12, .246, .94, 3],
            [-1.18, 5.49, .123, 1.05, 2],
            [-2.84, 7.44, .182, -.22, 5],
            [1.24, 6.45, .125, .86, 2],
            [1.73, 4.14, .238, -.43, 3],
            [2.67, 1.49, .146, -.52, 4],
            [1.63, -1.69, .144, 1.03, 5],
            [2.48, -5.47, .144, -1.1, 2],
            [3.8, -6.84, .198, .84, 1],
            [-3.13, -4.91, .158, 1.43, 4],
            [-.86, -6.51, .196, -.84, 3],
            [-12.81, -9.41, .181, 1.62, 1],
            [-4.45, 8.36, .184, 1.83, 1],
            [2, 11.81, .192, -.66, 5],
            [-7.83, 14.41, .216, .12, 3],
            [-5.56, 13.21, .171, 1.26, 1],
            [-2.37, 14.43, .166, .32, 4],
            [-3.39, 13.33, .173, 2.24, 2],
            [-5.86, 6.87, .194, .77, 5],
            [-10.25, -2.57, .175, -.79, 4],
            [-12.35, 10.27, .197, -.72, 1],
            [-13.22, 1.67, .212, 1.13, 3],
            [5.82, -.26, .162, .72, 1],
            [6.36, 8.62, .224, .38, 3],
            [8.73, -2.14, .143, .88, 4]
        ]) en(o, t, x, i, l, u, u * x.range(1.34, 1.56), f, e);
    for (const [i, [l, u, f, e, r, c, a]] of s.entries()) {
        const d = g1(n, 6123 + i),
            p = t0(r),
            b = Q(r);
        for (let h = 0; h < Math.round(c * (a === "trash" ? 17 : a === "fall" ? 1 : 4.7)); h++) {
            const m = d.scatter() * f,
                w = d.scatter() * e,
                g = l + p * m + b * w,
                y = u + p * w - b * m;
            if (On(g, y, .169) || Ye(g, y) || Ie(g, y, .063) || t(g, y) > .01) continue;
            const M = d.pick([0, 1, 1, 2, 3, 3, 3, 4, 4, 4, 5]),
                z = d.range(.034, .144);
            en(o, t, d, g, y, z, z * d.range(.48, 1.81), r + d.range(-1.6, 1.6), M, !0)
        }
    }
}

function st(n, o, t, s = 0, x = !1) {
    const i = t0(s),
        l = Q(s);
    return (u, f, e) => {
        const r = x ? f : u;
        return [n + i * r + l * e, o + (x ? -u : f), t - l * r + i * e]
    }
}

function _1(n, o, t, s, x, i = !0, l = 0, u = 0, f = 1, e = 1) {
    const r = [];
    for (let c = 0; c < x; c++) {
        const a = q0 * c / x,
            d = s * t0(a),
            p = (i ? -1 : 1) * s * Q(a) * f;
        r.push([...o(l + d, t, u + p), d, p, e])
    }
    n.polygon(r)
}

function N1(n, o, t, s, x = [0, 0, 1, 1], i = 0, l) {
    let u;
    for (let f = 0; f < s.length; f++) {
        const [e, r, c, a = 1] = s[f], d = [];
        for (let p = 0; p <= t; p++) {
            const b = p / t,
                h = q0 * b + i,
                m = l ? l(e, h, r) : r;
            d.push(n.vertex([...o(m * t0(h), e, -m * Q(h)), x[0] + b * x[2], x[1] + c * x[3], a]))
        }
        f && n.link(u, d), u = d
    }
}

function mc(n) {
    return [.007 + n % 2 * .5, .007 + (1 - y1(n / 2)) * .25, .486, .236]
}

function O2(n, o, t, s, x, i, l = !0, u = 0) {
    const f = o.range(.111, .148),
        e = o.range(-1.35, 1.35),
        r = o.range(0, q0),
        c = st(t, l ? .0325 : 3e-4, s, x, l),
        a = (h, m, w) => {
            const g = m / f,
                y = m * (1 - .37 * u) - u * .009 * g * t0(r);
            return c(h + u * .019 * Q(g * m1) * z0(0, -h / .033), y, w + .012 * g * u)
        },
        d = (h, m, w) => {
            const g = h / f,
                y = u * z0(0, 1 - h0(g - .49 + .12 * t0(m * 3 + r)) * 2);
            return w * (1 + y * (.26 * Q(5 * m + r + g * 7) - .11))
        },
        p = n("packaging", 15259846, 1);
    N1(p, a, 14, [
        [.003, .027, 0, .54],
        [.009, .033, .055, .9],
        [f * .29, .033, .29, .88],
        [f * .48, .033, .48, .92],
        [f * .61, .033, .61, .89],
        [f - .011, .033, .93, .97],
        [f - .004, .026, 1, .91]
    ], mc(i), e, d);
    const b = n("metal", 13090222, 1);
    N1(b, a, 14, [
        [.004, .022, 0, .63],
        [.001, .024, .21, .76],
        [0, .025, .3],
        [0, .026, .44],
        [.001, .0275, .76],
        [.003, .027, 1]
    ]), N1(b, a, 14, [
        [f - .004, .026, 0],
        [f - .002, .027, .31],
        [f, .027, .48],
        [f, .0255, .75],
        [f - .002, .025, 1]
    ]), _1(b, a, .004, .022, 14, !1, 0, 0, 1, .55), N1(b, a, 14, [
        [f - .002, .025, 0, .88],
        [f - .004, .022, .2, .3],
        [f - .002, .021, .5, .75],
        [f - .002, .019, 1, .73]
    ]), _1(b, a, f - .002, .019, 14, !0, 0, 0, 1, .77), _1(n("matte", 1513241, 1), a, f - .00168, .0072, 10, !0, -.0125, 0, .8), N1(n("metal", 14075576, 1), (h, m, w) => a(h + .003, m, w * .49), 10, [
        [f - .0018, .011, 0],
        [f - 9e-4, .011, .36],
        [f - 7e-4, .009, 1]
    ]), _1(n("metal", 15194313, 1), a, f - 7e-4, .009, 10, !0, .003, 0, .49), _1(n("matte", 5721668, 1), a, f - 46e-5, .005, 8, !0, .007, 0, .53)
}

function Yn(n, o, t, s, x, i, l, u) {
    const f = st(t, l ? u ? .038 : .033 : 3e-4, s, x, l),
        e = 14,
        r = u ? .284 : .227,
        c = o.pick([5058595, 3752484, 4536350, 2440482]),
        a = u ? n("clear", 12243400, 1) : n("gloss", c),
        d = u ? [
            [0, .029, 0],
            [.009, .039, .05],
            [.031, .039, .08],
            [.035, .035, .11],
            [.039, .039, .13],
            [.052, .039, .2],
            [.056, .035, .22],
            [.061, .039, .24],
            [.084, .038, .29],
            [.093, .035, .32],
            [.175, .035, .64],
            [.182, .039, .67],
            [.194, .039, .72],
            [.199, .035, .74],
            [.204, .039, .77],
            [.224, .037, .81],
            [.245, .024, .88],
            [.251, .015, .92],
            [r, .014, 1]
        ] : [
            [0, .027, 0],
            [.005, .032, .024],
            [.011, .033, .04],
            [.114, .033, .45],
            [.126, .031, .51],
            [.148, .018, .73],
            [.168, .014, .84],
            [r - .018, .0115, .91],
            [r - .012, .014, .95],
            [r - .007, .013, .97],
            [r - .004, .0145, .98],
            [r, .014, 1]
        ];
    N1(a, f, e, d), _1(a, f, 3e-4, .027, e, !1);
    const p = u ? .176 : .104,
        b = u ? .092 : .03,
        h = u ? .0369 : .03368;
    if (N1(n("packaging", 11973535, 1), f, e, [
            [b, h, 0],
            [p, h, 1]
        ], mc(i), o.range(-1.14, 1.42)), u) {
        const m = n("plastic", o.pick([2639472, 9188131, 4286555]));
        N1(m, f, e, [
            [r - .017, .015, 0],
            [r - .016, .016, .1],
            [r, .016, .88],
            [r + .001, .015, 1]
        ]), _1(m, f, r + .001, .015, e)
    } else N1(a, f, e, [
        [r, .014, 0],
        [r, .009, .29],
        [r - .018, .009, .98]
    ]), _1(n("matte", 855560, 1), f, r - .017, .009, e)
}

function C5(n, o) {
    const t = g1(n, 8692);
    for (const [s, x, i, l, u] of [
            [.51, 6.14, 1, .74],
            [1.82, 5.3, 0, .09, 1],
            [1.57, 5.72, 0, .62],
            [1.69, 5.84, 0, .88],
            [2.38, 1.42, 2, .56],
            [1.34, 1.13, 3, .87],
            [3.11, -5.39, 1, .23, 1],
            [2.04, -3.87, 1, .04],
            [1.06, -3.01, 2, .92],
            [-1.6, -4.37, 3, .56],
            [-4.47, -5.71, 0, .15],
            [-4.66, 5.28, 3, .38],
            [-3.13, 6.83, 1, .89],
            [-4.8, 8.43, 2, .92],
            [-11.41, 15.97, 0, .63],
            [-10.62, 16.35, 0, .47],
            [-12.16, 16.16, 1, .88],
            [-2.46, 14.56, 0, .73],
            [-3.42, 13.34, 1, .28],
            [-3.55, 13.72, 1, .71],
            [-5.14, 15.04, 3, .48],
            [-8.71, 7.9, 0, .31],
            [-6.88, 6.92, 1, .21],
            [-4.19, 7.52, 2, .56],
            [-3.88, 8.12, 2, .87],
            [-3.57, 9.34, 1, .76],
            [-9.75, -1.06, 1, .25],
            [-2.34, -2.57, 2, .21],
            [-5.13, 2.41, 3, .84],
            [-10.24, 8.48, 0, .37],
            [-12.43, 6.64, 1, .75],
            [-13.34, 11.97, 2, .62],
            [1.73, -9.73, 2, .27],
            [.78, -9.5, 2, .65],
            [6.33, 1.12, 3, .72],
            [9.46, 6.15, 0, .77]
        ]) O2(o, t, s, x, t.range(0, q0), i, !u, l);
    for (const [s, x, i, l, u] of [
            [1.97, 4.42, 1, 1, 1],
            [1.88, 4.26, 2, 1],
            [2.02, 4.02, 2],
            [1.15, 5.52, 0, 0, 1],
            [-2.91, 5.15, 3, 0, 1],
            [-4.09, 6.87, 2],
            [-4.41, -5.17, 0],
            [1.6, -3.07, 0, 1],
            [2.05, -2.58, 2, 1],
            [2.17, -2.37, 0],
            [1.04, -1.51, 0, 0, 1],
            [4.12, -6.14, 0],
            [-2.05, 13.33, 1, 1, 1],
            [-2.32, 13.11, 1],
            [-2.04, 13.81, 0],
            [-8.71, 15.27, 3, 0, 1],
            [-6.31, 8.84, 1, 0, 1],
            [-10.22, 3.28, 1],
            [-3.19, 5.56, 0, 0, 1],
            [-8.93, -.33, 2],
            [-10.21, 16.32, 2],
            [-1.4, -9.72, 2],
            [6.91, -8.25, 1, 0, 1]
        ]) Yn(o, t, s, x, t.range(0, q0), i, !l, u)
}
const i3 = [
    [0, .643],
    [.003, .776],
    [.011, .872],
    [.026, .937],
    [.055, .979],
    [.092, .988],
    [.142, .985],
    [.195, .998],
    [.246, 1],
    [.302, .999],
    [.349, .994],
    [.397, .985],
    [.446, .968],
    [.491, .946],
    [.537, .918],
    [.582, .878],
    [.625, .828],
    [.665, .764],
    [.701, .695],
    [.736, .617],
    [.767, .529],
    [.793, .436],
    [.813, .345],
    [.832, .255],
    [.85, .178],
    [.865, .126],
    [.88, .097],
    [.891, .087],
    [.904, .08]
];

function gc(n, o, t, s, x, i, l) {
    const u = n("polyfilm", o.pick([16186111, 16776437, 15922676, 16777215])),
        f = o.range(0, q0),
        e = o.range(-.65, .96),
        r = o.range(-.69, .69),
        c = o.range(.73, 1.08),
        a = o.rand(),
        d = o.rand(),
        p = o.range(0, q0),
        b = st(t, 0, s, l),
        h = u.seams ??= [],
        m = t < -13.6 && s > 12 && s < 13,
        w = m ? z0(0, x * .5 - (t + 14.054)) : 0,
        g = C0(1, 2.1 * w / x + z0(0, i / x - .92) * .27);

    function y(D, L, P) {
        const Y = b(D, L, P);
        if (m) {
            const X = Y[0] + 14.054 + w * (.749 + .09 * L / i);
            Y[0] = -14.054 + .5 * (X + xc(X * X + 36e-5))
        }
        return Y
    }

    function M(D, L, P, Y, X) {
        let $, E;
        for (let B = 0; B <= L; B++) {
            const q = [];
            for (let C = 0; C <= D; C++) q.push(u.vertex(X(C / D, B / L, B)));
            P && h.push([q[0], q[D]]), B === 0 ? $ = q : u.link(E, q), E = q
        }
        if (Y)
            for (let B = 0; B <= D; B++) h.push([$[B], E[B]])
    }
    const z = D => x * (r * .31 * D * D + .029 * Q(4 * D + f) * D),
        v = D => x * .057 * D * t0(3 * D + f),
        A = Array.from({
            length: 6
        }, (D, L) => {
            const P = f + L * q0 / 6;
            return [P + .207 * t0(3 * P + d), .158 + .032 * t0(5 * P + p), .39 + .19 * Q(2 * P + f), .95 + .19 * t0(P * 3 + f)]
        }),
        j = Array.from({
            length: 4
        }, (D, L) => {
            const P = f + 2.42 * L + d;
            return [P, .34 + .184 * Q(2 * P + p), .385 + .081 * t0(P + f), .168 + .068 * Q(P + e), .13 + .042 * t0(3 * P - p)]
        });
    M(56, i3.length - 1, !0, !1, (D, L, P) => {
        const [Y, X] = i3[P], $ = q0 * D, E = $ + e * Y * Y, B = Y / .904, q = 4 * B * (1 - B), C = Y * Y / (Y * Y + .005);
        let U = 0;
        for (const [b0, X0, s0, w0] of A) {
            const R0 = E - b0 + .16 * Q(4 * Y + b0) + .052 * Q(11 * Y + f + b0),
                G0 = z0(0, (Y - s0) / (.904 - s0));
            U += w0 * G0 * Math.exp((t0(R0) - 1) / (X0 * X0))
        }
        let R = 0,
            F = 0,
            N = 0;
        for (const [b0, X0, s0, w0, R0] of j) {
            const G0 = (Y - X0) / w0,
                b1 = (1 - t0($ - b0 + .21 * G0)) / (s0 * s0) + G0 * G0;
            R += R0 * Math.exp(-b1)
        }
        for (const b0 of [-1, 1]) {
            const X0 = E - f - b0 * m1 * .5 + .227 * Q(4 * Y + p + b0) - .24 * r,
                s0 = C * C * (1 - .74 * B ** 4) * (.83 + b0 * .19 * e + .19 * Q(7 * Y + b0));
            F += s0 * Math.exp((t0(X0) - 1) / .034), N += s0 * Math.exp((t0(X0 + .343 * b0) - 1) / .059)
        }
        const _ = .073 * Q(3 * $ + 3 * Y + f) + .058 * t0(2 * E - 4 * Y - f) + .032 * Q(4 * $ - 3 * Y + p),
            Z = Math.exp(-18 * Y * Y),
            W = .194 + .068 * Q(2 * $ + f) + .038 * t0(3 * $ + p),
            G = (Y - W) / .063,
            H = Math.exp(-G * G) * (.61 + .39 * t0($ + p)),
            M0 = (.5 + .5 * t0(25 * Y + 1.48 * Q(2 * $ + f) + 2.4 * Q($ + 3 * Y + p))) ** 3 * (1 - B) * (.59 + .41 * Q(3 * $ - 8 * Y + f)),
            n0 = Q(7 * E + f + 1.16 * Q(2 * $ - 7 * Y)) + .53 * t0(9 * $ - 12 * Y + p),
            V0 = 1 + _ + .163 * (a - .5) * q + R - .049 * q - .194 * F + .085 * N - .127 * H + .058 * Z * g - .181 * U - .109 * M0 + (.012 + .026 * B * B) * n0,
            l0 = .5 * x * X * V0,
            s1 = .057 * Q(2 * $ + f) + .035 * t0(3 * $ - p) - .052 * U - .019 * M0 - .048 * F - .019 * H + .137 * R,
            k = i * (Y + q * (.072 * (a - .5) + C * (.31 + .69 * B) * s1)),
            i0 = (.16 + .84 * C) * (1 - .41 * U - .24 * M0 - .37 * F - .31 * H + .043 * n0),
            u0 = c + (1 - c) * g * Z * .92;
        return [...y(z(Y) + l0 * t0($), k, v(Y) - l0 * Q($) * u0), d + D, L, z0(.15, i0)]
    });
    const S = .904,
        T = C0(x, i * 1.12),
        V = st(z(S), i * .892, v(S), p),
        I = (D, L, P) => y(...V(x * (D + .28 * r * L), T * L, x * (P + .21 * e * L)));
    _1(u, I, .011, .054, 12, !0, 0, 0, 1, .43), M(28, 8, !0, !0, (D, L) => {
        const P = D * q0,
            Y = L * q0,
            X = .023 * Q(P + f) + .006 * t0(2 * P + p),
            $ = .056 + .024 * t0(Y) + .0027 * Q(3 * Y + 2 * P);
        return [...I($ * t0(P), X + .024 * Q(Y), -$ * Q(P) * .91), d + .19 * D, .68 + .101 * L, .78 + .19 * t0(Y) + .046 * Q(P)]
    }), M(8, 10, !0, !1, (D, L) => {
        const P = D * q0,
            Y = L * m1,
            X = .046 + .022 * t0(P) + .003 * t0(3 * P + 2 * Y);
        return [...I(-X * t0(Y), .012 + X * Q(Y), .031 * Q(P) + .012 * t0(Y + f)), d + .093 * D, .43 + .109 * L, .67 + .24 * Q(Y) + .083 * t0(P)]
    });
    for (const D of [-1, 1]) {
        const L = D === 1,
            P = .5 + .5 * Q(f),
            Y = L ? .242 + .066 * t0(p - 1) : .159 + .043 * t0(p + 2) - .024 * P,
            X = D * .51 + e * .31;
        M(9, 9, !1, !1, ($, E) => {
            const B = $ - .5,
                q = E * (2 - E),
                C = Q(11 * B + f + D * 2 * E) + .45 * Q(6 * B - 3 * E + p),
                U = .034 + q * (.116 + .027 * t0(5 * E + p)),
                R = B * .052 + .009 * t0(7 * B + f),
                F = .014 + (Y + R) * E + (L ? 0 : .006 * Q(m1 * E)),
                N = Y * E * E * i / T,
                Z = (L ? .022 + .052 * Q(m1 * E) - .57 * N : .022 + .031 * Q(m1 * E) + .086 * P * E - .59 * N * (1 - P)) + .019 * C * q + .059 * B * Q(4 * E + f),
                W = .014 * Q(4 * E) + B * U + E * E * .018 * t0(f);
            return [...I(D * F * t0(X) - W * Q(X), Z, D * F * Q(X) + W * t0(X)), d + .087 * $, .54 + .21 * E, .68 + .173 * q + .084 * C]
        })
    }
}

function U5(n, o) {
    const t = g1(n, 412);
    for (const [s, x, i, l, u] of [
            [-12.68, 16.84, .59, .62, .24],
            [-12.18, 16.67, .48, .33, -.76],
            [-12.62, 16.41, .41, .42, .49],
            [-1.97, 13.98, .47, .36, .78],
            [-2.11, 14.37, .39, .33, .23],
            [-10.89, 8.42, .51, .42, .34],
            [-10.44, 8.41, .49, .28, .84],
            [-2.03, 4.78, .36, .28, .22],
            [-10.83, -3.07, .33, .25, .19],
            [-13.81, 12.84, .47, .44, .47],
            [3.17, -16.78, .64, .59, .22],
            [1.01, -10.07, .58, .67, .67],
            [1.41, -9.93, .41, .356, -.51],
            [2.28, 5.63, .406, .33, -.46],
            [1.99, -4.88, .37, .31, .49],
            [-14.05, 12.34, .37, .45, .25]
        ]) gc(o, t, s, x, i, l, u), l > .34 && (Xo(s, x) ? n.block(s, x, i * .76, i * .68, u, -3.2, -.25) : n.block(s, x, i * .76, i * .68, u))
}

function f3(n, o, t, s, x, i) {
    const l = st(t, s + .0037, x, i, !0),
        u = 6,
        f = o.range(.012, .019),
        e = f + o.range(.004, .016),
        r = n("matte", o.pick([12552529, 10121031, 13869915]), 1);
    N1(r, l, u, [
        [0, .0036, 0, .7],
        [f, .004, 1]
    ]), _1(r, l, 0, .0036, u, !1), N1(n("matte", 14075561, 1), l, u, [
        [f, .004, 0, .8],
        [e, .0037, 1, .48]
    ]);
    const c = n("matte", 5787205, 1);
    N1(c, l, u, [
        [e, .0037, 0],
        [e + .002, .0031, 1]
    ]), _1(c, l, e + .002, .0031, u)
}

function R5(n, o) {
    const t = g1(n, 1024),
        s = 2.023,
        x = 4.94,
        i = st(s, 1e-4, x),
        l = o("iron", 9998468);
    N1(l, i, 26, [
        [0, .061, 0, .55],
        [.002, .066, .007, .73],
        [.023, .074, .025],
        [.025, .078, .028],
        [.027, .077, .037],
        [.026, .072, .04],
        [.022, .069, .046],
        [.007, .06, .062, .5]
    ], [.23, .54, .43, 1]), _1(o("dirt", 8222576), i, .008, .061, 27);
    for (let u = 0; u < 14; u++) f3(o, t, s + t.scatter() * .069, .008, x + t.scatter() * .066, t.range(0, q0));
    for (const [u, f, e] of [
            [s, x, 16],
            [.89, -3.04, 7],
            [-3.94, 14.19, 6],
            [1.68, 5.67, 6],
            [2.12, -2.61, 8]
        ])
        for (let r = 0; r < e; r++) {
            const c = t.range(0, q0),
                a = t.range(.086, .39);
            f3(o, t, u + a * t0(c), 0, f + a * Q(c), t.range(0, q0))
        }
}

function mn(n, o, t, s, x, i, l) {
    const u = x / .126,
        f = o.range(0, q0),
        e = o.pick([3823982, 3493445, 4547699]),
        r = [
            [.014, .008, 0],
            [.056, .008, 0],
            [.082, .011, 0],
            [.096, .019, 0],
            [.108, .025, 1],
            [.111, .026, 0],
            [.116, .027, 1],
            [.118, .027, 0],
            [.125, .026, 0],
            [.126, .024, 0],
            [.124, .021, 0],
            [.112, .021, 0],
            [.094, .014, 0],
            [.079, .006, 0],
            [.063, .004, 0],
            [.061, 4e-4, 0],
            [.056, 4e-4, 0],
            [.055, .004, 0],
            [.014, .004, 0],
            [.014, .008, 0]
        ];
    let c = f;
    for (let a = 0; a < i; a++) {
        const d = f + q0 * (a + 1 + (a + 1 === i ? 0 : o.range(-.29, .29))) / i,
            p = (d + c) * .5,
            b = o.range(.022, l),
            h = o.range(-.42, .43),
            m = st(t + b * t0(p), 0, s - b * Q(p), h),
            w = z0(3, Math.ceil((d - c) * 5)),
            g = o.pick([15591638, 16116694, 14605263, 15526367]);
        let y;
        const M = [
            [],
            []
        ];
        for (const [v, [A, j]] of r.entries()) {
            const S = [],
                T = A * 1.17;
            for (let V = 0; V <= w; V++) {
                const I = c + (d - c) * V / w + T * (V / w - .5) + .061 * Q(75 * A + 3 * V / w),
                    D = A * t0(I) * u,
                    L = -A * Q(I) * u,
                    P = .508 - .65 * j,
                    Y = [...m(D, j * u, L), .18 * (a + .5) + D * P, .18 * ((a * 3 + 2) % 9 + .5) + L * P, z0(.38, .93 - (.015 - j) * 21 + .08 * Q(V * 1.6 + v * .4))];
                V === 0 && M[0].push(Y), V === w && M[1].push(Y), S.push(Y)
            }
            if (y) {
                const V = n("tile", r[v - 1][2] ? e : g, 1);
                for (let I = 0; I < w; I++) V.polygon([y[I], S[I], S[I + 1], y[I + 1]])
            }
            y = S
        }
        const z = n("concrete", 15255199, 1);
        for (const [v, A] of M.entries())
            for (const [j, S] of [
                    [0, 17],
                    [1, 14],
                    [2, 13],
                    [3, 12],
                    [4, 11],
                    [5, 11],
                    [6, 11],
                    [7, 10],
                    [8, 9]
                ]) {
                const T = j + 1,
                    V = [14, 13, 12, 11, 11, 11, 10, 9, 9][j],
                    I = [j, T];
                V !== T && V !== S && I.push(V), S !== T && I.push(S), v === 0 && I.reverse(), I.length >= 3 && z.polygon(I.map(D => {
                    const L = A[D];
                    return [L[0], L[1], L[2], r[D][0], r[D][1], .81]
                }))
            }
        c = d
    }
}

function Co(n, o, t, s, x, i, l, u) {
    const f = st(t, 0, s, x),
        e = [
            [-i / 2, -l / 2],
            [-i / 2, l / 2],
            [i / 2, l / 2],
            [i / 2, -l / 2]
        ],
        r = e.map(([I, D]) => [I + o.range(-.033, .013), u * o.range(.65, 1.04), D + o.range(-.024, .027)]),
        c = e.map(() => Array.from({
            length: 22
        }, o.rand)),
        a = .0046 + .0011 * c[0][2],
        d = n("kraft", [16776698, 16776435, 16184814][y1(c[1][2] * 3)]),
        p = (I, D, L) => I + (D - I) * L,
        b = (I, D, L) => I.map((P, Y) => p(P, D[Y], L)),
        h = I => {
            const D = Q(I * 76.343 + s * 13.9 + t * 3.1) * 851.219;
            return D - y1(D)
        },
        m = Xo(t, s) && t < -10;

    function w(I, D, L, P, Y, X) {
        if (m) {
            const $ = z0(0, C0(1, (.031 - I) / .117, (I + .426) / .143));
            L -= .045 * $ * z0(0, (L - .056) / .164)
        }
        return [...f(I, D, L), P, Y, X]
    }

    function g(I, D, L = !1) {
        let P;
        for (const Y of D) {
            const X = Y.map($ => I.vertex($));
            if (P)
                for (let $ = 1; $ < X.length; $++) {
                    const E = P[$ - 1],
                        B = P[$],
                        q = X[$],
                        C = X[$ - 1];
                    L ? I.index.push(E, q, B, E, C, q) : I.index.push(E, B, q, E, q, C)
                }
            P = X
        }
    }

    function y(I, D, L, P = !1) {
        const Y = P ? z0(1, Math.round(Math.hypot(I[0][0] - D[0][0], I[0][1] - D[0][1], I[0][2] - D[0][2]) / .0068)) : 1,
            X = [],
            $ = [];
        for (let E = 0; E <= Y; E++) {
            const B = b(I[0], D[0], E / Y),
                q = b(I[1], D[1], E / Y),
                C = P ? E % 2 ? .54 : 1.41 : .993;
            B[4] += .01, B[5] = .556 * C, q[5] = 1.431 * C, X.push(B), $.push(q)
        }
        g(d, [X, $], L)
    }

    function M(I) {
        g(d, I.map(D => D.map(L => L[0]))), g(d, I.map(D => D.map(L => L[1])), !0)
    }

    function z(I, D, L, P, Y) {
        const X = C0(I[0].length - 2, y1(L)),
            $ = C0(I.length - 2, y1(P)),
            E = L - X,
            B = P - $;

        function q(F, N) {
            const _ = I[N][F];
            return b(_[D], _[1 - D], -Y / a)
        }
        const C = q(X, $),
            U = E > B ? q(X + 1, $) : q(X, $ + 1),
            R = q(X + 1, $ + 1);
        return C.map((F, N) => F * (1 - z0(E, B)) + U[N] * h0(E - B) + R[N] * C0(E, B))
    }

    function v(I, D, L, P, Y, X, $, E, B) {
        const q = X * $ + E * E;

        function C(R, F) {
            const N = ((R - P) * $ + (F - Y) * E) / q,
                _ = ((F - Y) * X - (R - P) * E) / q;
            return [N, _, N + _, R, F]
        }

        function U(R) {
            if (R = Nt(Nt(R, 0, 0, 1), 0, 1, -1), R = Nt(Nt(R, 1, 0, 1), 1, 1, -1), R = Nt(R, 2, 1.936, -1), R.length < 3) return;
            const F = R.map(([N, _, , Z, W]) => {
                const [G, H, r0, M0] = B(N, _), n0 = z(D, L, Z, W, M0);
                return n0[3] = G, n0[4] = H, n0[5] = r0, n0
            });
            I.polygon(L ? F.reverse() : F)
        }
        for (let R = z0(0, y1(P - h0(E))); R < C0(D[0].length - 1, P + X + h0(E)); R++)
            for (let F = z0(0, y1(Y - h0(E))); F < C0(D.length - 1, Y + $ + h0(E)); F++) {
                const N = C(R, F),
                    _ = C(R + 1, F),
                    Z = C(R + 1, F + 1),
                    W = C(R, F + 1);
                U([N, _, Z]), U([N, Z, W])
            }
    }

    function A(I, D, L, P, Y, X, $, E) {
        v(n("papers", 15984595, 1), I, D, L, P, Y, X, E, (B, q) => {
            const C = C0(1, 9 * C0(B, 1 - B, q, 1 - q)),
                U = z0(0, B + q - 1.42) ** 2;
            return [p($[0], $[2], B), p($[1], $[3], D ? 1 - q : q), .831 + .492 * C + .112 * Q(7 * B + q), .0014 + .027 * U]
        })
    }

    function j(I, D, L, P) {
        v(n("film", P, 1), I, 1, D, 3.319, L - D, 1.512, .062, (Y, X) => {
            const $ = z0(0, (Y - .656) * 2.91);
            return [.019 + .282 * Y, .526 + .064 * X, .934 + .211 * Q(27 * Y + 4 * X) - .142 * X, .0014 + .038 * $ ** 2 + .005 * Q(14 * X + Y * 5) * $]
        })
    }

    function S(I, D) {
        const L = n("paper", 6837305, 1),
            P = (Y, X) => {
                const $ = z(I, 0, D + Y, 2.053 + X, .0015);
                return $[5] = .769 + .239 * Q(Y * 7 + X * 4), $
            };
        for (const Y of [0, .449]) L.polygon([P(Y - .057, .126), P(Y + .057, .126), P(Y + .057, .634), P(Y - .057, .634)]), L.polygon([P(Y - .184, .629), P(Y + .172, .629), P(Y, .854)]);
        L.polygon([P(-.21, 0), P(.652, 0), P(.652, .084), P(-.21, .084)])
    }

    function T(I, D) {
        const L = I.at(-1),
            P = I.at(-2);
        for (const Y of [D - 1, D]) {
            let $ = function(E, B) {
                const q = b(L[Y][0], L[Y + 1][0], E),
                    C = b(L[Y][1], L[Y + 1][1], E);
                return b(q, C, B)
            };
            const X = Y + 11 * D;
            for (let E = 0; E < 8; E++) {
                const B = (E + .479) / 8,
                    q = .26 + 1.182 * h(E + X * 3),
                    C = .023 + .046 * h(E * 4 + X),
                    U = $(z0(0, B - C), .723),
                    R = $(C0(1, B + C), .813),
                    F = b($(B, .926), b(P[Y][1], P[Y + 1][1], B), -q);
                F[1] = z0(.002, F[1] + .005 * h(E + X)), F[3] = U[3], F[4] = U[4] - .012, U[5] = .812, R[5] = .947, F[5] = 1.216 + h(E * 3 + X), d.polygon([U, F, R]), d.polygon([U, R, F])
            }
        }
    }
    const V = (I, D, L, P) => w(I, L, D, .5 + I / i * .924, .5 - D / l * .935, P);
    d.polygon(e.map(([I, D]) => V(I, D, .001, .374)).reverse()), d.polygon(e.map(([I, D]) => V(I, D, .002, .274)));
    for (const I of [-1, 1]) {
        const D = [];
        for (const P of [0, .45, .937, 1]) {
            const Y = [];
            for (let X = 0; X <= 7; X++) {
                const $ = X / 7,
                    E = Q(21 * $ + P * 3.62),
                    B = ($ - .5) * (i - .006),
                    q = I * ((1 - P) * (l * .5 - .004) + (.003 + .0017 * E) * P),
                    C = .007 + .0015 * E + .005 * P * P * $ + .018 * z0(0, $ + P - 1.6) ** 2,
                    U = .73 + .15 * E - .237 * (h0($ - .5) * 2) ** 3 - .161 * (1 - P),
                    R = V(B, q, C, U),
                    F = V(B, q, C - .0036, .44);
                Y.push([R, F])
            }
            D.push(Y)
        }
        if (g(d, D.map(P => P.map(Y => Y[0])), I < 0), I < 0 && c[0][5] < .332) {
            const P = [];
            for (let Y = 0; Y <= 7; Y++) {
                const X = [];
                for (let $ = 0; $ <= 7; $++) {
                    const E = $ / 7,
                        B = Y / 7,
                        q = $ === 0 || Y === 7 ? .153 * h(Y * 4 + $) : 0,
                        C = z0(0, E + B - 1.383) ** 2,
                        U = Q(E * 14 + B * 7.338) + .751 * t0(B * 21 + E * 6),
                        R = z(D, 0, 2.525 + E * 1.635 - B * .481 + q, .224 + B * 1.333 + .331 * E - q, .005 + .002 * U + .086 * C);
                    R[3] = .046 + .141 * (E + q), R[4] = .301 - .159 * (B - q), R[5] = (Y === 7 || $ === 0 ? .563 : .946) + .069 * U, X.push(R)
                }
                P.push(X)
            }
            g(n("papers", 13877928, 1), P, !0)
        }
        if (I > 0 && c[0][7] < .68)
            for (const [P, Y] of [
                    [.031, 2.273],
                    [2.614, 3.291]
                ]) {
                const X = [
                    [],
                    []
                ];
                for (let $ = 0; $ <= 14; $++) {
                    const E = P + Y * $ / 14;
                    for (const B of [0, 1]) {
                        const q = .046 + .006 * h($) - B * (.002 + .008 * h($ * 9)),
                            C = z(D, 0, 4.671 + 7 * q * t0(E) / i, .981 - 4.126 * q * Q(E) / l, .001);
                        C[5] *= .506 + .261 * h(13 * $), X[B].push(C)
                    }
                }
                g(d, X, !0)
            }
        const L = D.at(-1);
        for (let P = 1; P < L.length; P++) y(L[P - 1], L[P], I < 0)
    }
    for (let I = 0; I < 4; I++) {
        const D = (I + 1) % 4,
            L = c[I],
            [P, Y] = e[I],
            [X, $] = e[D],
            E = Math.hypot(X - P, $ - Y),
            B = (X - P) / E,
            q = ($ - Y) / E,
            C = -q,
            U = B,
            R = m && I === 1 ? 2.871 : [-.716, -.397, .278, .449, 1.811][y1(L[0] * 5)],
            F = (I % 2 ? l : i) * (.359 + .132 * L[1]),
            N = C0(.964, E / .56),
            _ = C0(1 / .56, .943 / (u + F)),
            Z = .013 + (.974 - N) * L[6],
            W = .011 + (.969 - _ * (u + F)) * L[9],
            G = L[2] * q0,
            H = I % 2 ? 11 : 9,
            r0 = L[3] > .491 ? 2 + y1(L[4] * (H - 4)) : -3,
            M0 = Array.from({
                length: 6
            }, () => []),
            n0 = Array.from({
                length: 6
            }, () => []);
        for (let l0 = 0; l0 <= H; l0++) {
            const s1 = h0(l0 - r0) === 1,
                k = (s1 ? p(l0, r0, .678) : l0) / H,
                i0 = l0 === 0 ? -1 : l0 === H ? 1 : 0,
                u0 = Z + N * k,
                T0 = n1 => W + _ * n1,
                [b0, X0, s0] = b(r[I], r[D], k),
                w0 = Q(m1 * k),
                R0 = Q(k * 8.02 + G),
                G0 = z0(0, 1 - h0(k - .192 - .597 * L[12]) * 4.41),
                b1 = .022 * G0 + .014 * w0 * (1 + R0),
                L1 = X0 - b1,
                X1 = (C + i0 * B) * a,
                j1 = (U + i0 * q) * a,
                Q1 = .184 + .086 * Q(k * 15 + G) + .064 * L[11],
                r1 = z0(0, 1 - h0(k - .188 - .651 * L[7]) * 4);
            for (const [n1, Y0] of [0, .131, .32, .685, .952, 1].entries()) {
                const J1 = b1 * Y0 * (.75 + .25 * Y0) + Q(m1 * Y0) * w0 * (.018 * R0 - .004),
                    l1 = p(p(P, X, k), b0, Y0) - C * J1,
                    q1 = p(p(Y, $, k), s0, Y0) - U * J1,
                    bt = L1 * Y0,
                    zt = z0(0, 1 - Y0 / Q1),
                    Eo = .258 * r1 * z0(0, 1 - h0(Y0 - .59) * 1.71),
                    bn = (.997 + .077 * R0 - .121 * G0 - .48 * zt - Eo) * (n1 === 5 ? .687 : 1);
                M0[n1].push([w(l1, bt, q1, u0, T0(Y0 * u), bn), w(l1 - X1, bt, q1 - j1, u0, T0(Y0 * u), bn * (.716 + .374 * Y0))])
            }
            n0[0].push(M0.at(-1)[l0]);
            const $1 = l0 === r0 ? .211 + .201 * L[8] : .003 + (s1 ? .069 : .029) * h(l0 + I * .47),
                pt = i0 ? .025 + .168 * L[i0 > 0 ? 16 : 17] : 0,
                ct = F * (1 - $1 - pt),
                pn = (k - .5) * (.522 * L[10] - .185),
                W2 = i0 || l0 === 1 || l0 === H - 1 ? k > .5 ? L[20] - .54 : L[21] - .48 : 0;
            let to = 0,
                Bo = 0,
                F0 = 0;
            for (const [n1, Y0] of [0, .057, .379, .708, .941, 1].entries()) {
                if (!n1) continue;
                const J1 = z0(0, Y0 - .38);
                let l1 = R + pn - .118 * R0 + .347 * G0 + J1 * (1.17 * (L[13] - .58) + W2 * 1.873) + (n1 === 5 ? .346 * (L[5] - .5) : 0);
                const q1 = ct * (Y0 - F0);
                L1 + Bo + Q(l1) * q1 < .003 && (l1 = Math.asin((.003 - L1 - Bo) / q1)), to += t0(l1) * q1, Bo += Q(l1) * q1, F0 = Y0;
                const bt = to - b1,
                    zt = (k - .5) * (.011 + .031 * Y0) * Y0 + i0 * .0024 + (l0 === r0 ? .002 * Y0 * Y0 : 0),
                    Eo = b0 + C * bt - B * zt,
                    bn = s0 + U * bt - q * zt,
                    ds = z0(.003, L1 + Bo),
                    xs = (1 + .103 * R0 - .093 * G0 - .168 * r1) * [0, .807, 1, .928, .996, 1.172][n1],
                    k2 = a * (l0 === r0 ? .624 : 1),
                    Bc = C * Q(l1) * k2,
                    Ec = U * Q(l1) * k2,
                    ps = T0(u + ct * Y0);
                n0[n1].push([w(Eo, ds, bn, u0, ps, .851 * xs), w(Eo - Bc, ds + t0(l1) * k2, bn - Ec, u0, ps, 1.193 * xs)])
            }
        }
        if (M(M0), M(n0), r0 > 0 && T(n0, r0), I === 1 && (A(M0, 0, 2.91, 2.14, 3.44, 1.667, [.349, .523, .629, .703], .148), (L[8] > .542 || L[4] < .061) && A(n0, 1, 1.36, 1.77, 2.01, .993, [.871, .544, .977, .617], -.126), j(n0, .587, H - 1.519, 15120253)), I === 3) {
            const l0 = L[11] > .759 ? [.349, .523, .629, .703] : L[11] > .348 ? [.018, .146, .271, .259] : [.422, .361, .647, .491];
            A(n0, 1, 3.156 + .472 * L[10], 1.323, 3.047, 1.178, l0, .152), L[16] < .722 && j(n0, 1.887, H - 1.038, 14136720)
        }(I === 2 || I === 0 && L[9] > .359) && S(M0, 2.264);
        const V0 = n0.at(-1);
        for (let l0 = 1; l0 <= H; l0++) y(V0[l0 - 1], V0[l0], !1, !0);
        for (let l0 = 1; l0 < n0.length; l0++) y(n0[l0 - 1][0], n0[l0][0], !1), y(n0[l0 - 1][H], n0[l0][H], !0)
    }
}

function F5(n, o) {
    const t = g1(n, 41205);
    Co(o, t, 2.14, -9.87, .13, .495, .39, .273), Co(o, t, -12.86, -9.38, -.31, .445, .311, .183), Co(o, t, -1.25, 14.46, -.41, .63, .36, .25), Co(o, t, -10.36, 7.94, .37, .53, .44, .22), Co(o, t, -3.05, 11.68, .19, .52, .33, .16), Co(o, t, -13.06, 12.83, -.17, .54, .39, .18), mn(o, t, 2.37, -9.22, .132, 5, .141), mn(o, t, 2.93, -8.79, .102, 4, .111), mn(o, t, -12.55, -8.99, .127, 6, .193), mn(o, t, -3.46, 6.04, .119, 5, .162), mn(o, t, 2.11, -1.13, .098, 4, .095)
}

function l3(n, o, t, s, x, i, l) {
    const u = [
            [-1.12, -.42],
            [-.93, -.33],
            [-.73, -.12],
            [-.36, .018],
            [-.13, .175],
            [.28, .19],
            [.4, .042],
            [.35, -.18],
            [.05, -.27],
            [-.205, -.29],
            [-.31, -.2],
            [-.37, -.01, .018],
            [-.265, .128],
            [-.045, .22, .021],
            [.255, .16],
            [.376, .06, .021],
            [.369, -.085, .024],
            [.131, -.19],
            [-.16, -.15],
            [-.236, -.04],
            [-.197, .205, .021],
            [.177, .367],
            [.72, .389],
            [1.01, .24],
            [1.098, -.098],
            [1.282, -.376]
        ],
        f = st(t, 0, s, x),
        e = u.map(([y, M, z = .0057]) => new o0(...f(y * i, z, M * i))),
        r = new o1(e),
        c = new Et(r, 125, .0061, 7),
        a = new L0(c, o.mat("plastic", l));
    a.userData.noBake = !0, n.add(a);
    const d = e[0],
        p = e[1].clone().sub(d).normalize().negate(),
        b = (y, M = .017, z = 0) => [d.x + p.x * y + z * p.z, M, d.z + p.z * y - z * p.x];

    function h(y, M, z, v, A = 8, j = "plastic") {
        o.rod(n, j, y, M, z, v, A).userData.noBake = !0
    }
    h(3814444, b(-.015, .0056), b(.027), .008);
    for (let y = 0; y < 5; y++) h(3288103, b(.006 + y * .004, .011 + y * .001), b(.009 + y * .004, .012 + y * .001), .01);
    h(3616810, b(.025), b(.069), .017, 12), h(6640961, b(.063), b(.068), .018, 12);
    for (const y of [-.0095, .0095]) h(11707768, b(.068, .017, y), b(.088, .017, y), .0025, 6, "metal");
    const m = e.at(-1),
        w = m.clone().sub(e.at(-2)).normalize(),
        g = (y, M) => [m.x + w.x * y, M, m.z + w.z * y];
    h(3616810, g(-.018, .006), g(.018, .021), .009), h(5064256, g(.015, .021), g(.071, .021), .021, 12), h(9338211, g(.063, .021), g(.069, .021), .022, 12), h(1578259, g(.071, .021), g(.072, .021), .017, 12)
}

function os(n, o, t, s, x, i, l, u = !1) {
    const f = u ? [9200695, 9856055, 7753780, 12162906, 6574647, 12094273, 7762496] : [9597508, 11892790, 10851169, 11176272, 8348216, 7628859, 6770989, 9539659, 6707007],
        e = n("paper", t.pick(f), 2),
        r = l * t.range(.154, .36),
        c = l * t.range(.034, u ? .09 : .27),
        a = r * t.range(-.69, .64),
        d = t.range(0, q0),
        p = t.rand(),
        b = t.rand(),
        h = u ? -3e-4 : .001,
        m = st(s, 0, x, i),
        w = (z, v, A, j) => {
            const [S, , T] = m((z - .5) * l, 0, v * r + z * z * a);
            return e.vertex([S, o(S, T) + h + c * A, T, p + z * l, b - v * r, j])
        },
        g = w(1, 0, t.range(.13, 1.14), .89),
        y = w(0, 0, 0, .62),
        M = w(.45, 0, 0, .68);
    for (const z of [-1, 1]) {
        const v = w(t.range(.14, .36), z * t.range(.56, 1), .6 + .47 * z * Q(d), .95),
            A = w(t.range(.54, .77), z * t.range(.59, .93), .51 + .5 * z * t0(d), .86);
        z < 0 ? e.index.push(y, M, v, v, M, A, M, g, A) : e.index.push(y, v, M, v, A, M, M, A, g)
    }
    if (l > .088) {
        const z = w(-.17, .23, .09, .7),
            v = w(.097, -.19, .156, .98);
        e.index.push(y, v, z)
    }
}

function _5(n, o, t) {
    const s = g1(n, 2261);
    for (const [x, i, l, u, f] of [
            [-13.12, 7.53, 3.54, .51, 225],
            [-13.84, 7.15, .85, 1.34, 67],
            [-11.11, 7.31, .79, 2.24, 109],
            [-10.09, 6.83, 1.81, 1.46, 64],
            [-13.55, -1.92, 1.37, 3.32, 68],
            [-11.12, -1.69, 1.15, 3.06, 82],
            [-10.26, -2.16, 1.83, .64, 83],
            [-4.6, 7.37, 2.08, .64, 48],
            [-2.15, 8.29, .88, 2.14, 54],
            [-5.62, 3.82, 1.98, .49, 71],
            [-6.94, 1.39, 3.86, .51, 72],
            [-5.81, -3.16, 3.82, .74, 71],
            [-8.25, -4.88, 1.55, 1.1, 53],
            [-9.36, 4.36, 1.79, 1.08, 58],
            [-2.18, -1.14, 1.04, 2.73, 57],
            [-12.22, 15.92, 3.62, .73, 46],
            [-13.75, -12.16, .81, 4.66, 68],
            [-1.17, 4.93, .79, 2.11, 29],
            [.16, -5.64, 1.64, .52, 35],
            [-5.3, 14.89, 6.22, 3.41, 59],
            [-7.38, 7.21, 6.6, 7.35, 84]
        ])
        for (let e = 0; e < f; e++) {
            const r = x + s.scatter() * l,
                c = i + s.scatter() * u;
            On(r, c, .106) || x < -11.5 != r < -11.5 || c < -5.88 && Xo(r, c) || os(o, t, s, r, c, s.range(0, q0), s.range(.03, .138))
        }
}

function N5(n, o) {
    const t = g1(o, 5071),
        s = () => 0,
        {
            use: x,
            finish: i
        } = v2(n, o, () => a3);
    for (const [u, f, e, r, c, a] of [
            [-11.18, -7.59, 1.73, .65, 1.72, 44],
            [-11.04, -10.65, 1.85, .78, 1.21, 56],
            [-10.49, -11.68, 1.21, .87, -.25, 41],
            [-8.09, -12.22, 1.55, .59, .08, 41],
            [-4.32, -12.18, 1.66, .47, -.15, 39],
            [-2.58, -11.79, 1.61, .71, .65, 52],
            [-1.94, -10.36, 1.38, .33, 1.67, 28],
            [-1.88, -8.19, 1.36, .63, 1.37, 48],
            [-2.49, -6.29, 1.22, .55, .13, 38],
            [-3.73, -6.11, .86, .27, .12, 32],
            [-5.68, -6.05, 1.14, .36, .19, 21],
            [-8.87, -6.22, 1.22, .38, .16, 39],
            [-10.39, -6.24, 1.42, .77, -.27, 46],
            [-9.32, -8.17, .8, .44, -.64, 14],
            [-3.35, -8.72, .66, .29, 1.05, 13],
            [-5.46, -10.81, .59, .22, -.13, 11],
            [-7.34, -7.16, .34, .14, -.38, 9]
        ]) {
        const d = t0(c),
            p = Q(c);
        rt(x, t, u, f, e, r, c, "leaves", 0, !0), a > 36 && rt(x, t, u + t.scatter() * .42, f + t.scatter() * .73, e * .63, r * .76, c + t.range(-.52, .62), "squalor", 1, !0);
        for (let b = 0; b < a; b++) {
            const h = t.scatter() * e * 2.35,
                m = t.scatter() * r * 2.47,
                w = u + d * h + p * m,
                g = f - p * h + d * m;
            h0(w + 6.5) > 4.91 || g < -12.4 || g > -6.03 || os(x, s, t, w, g, t.range(0, q0), t.range(.034, .12), !0)
        }
    }
    for (const [u, f, e, r, c] of [
            [-2.31, -8.25, .148, -.46, 2],
            [-2.21, -8.16, .061, .14, 4],
            [-3.92, -6.46, .124, .85, 3],
            [-10.76, -7.35, .177, -.15, 1],
            [-9.03, -6.28, .074, -.57, 5],
            [-10.29, -10.88, .123, -.53, 0],
            [-6.92, -11.86, .107, .52, 0],
            [-8.33, -9.6, .063, .87, 3],
            [-9.44, -7.13, .089, 2.62, 4],
            [-2.54, -11.51, .121, .46, 1],
            [-5.03, -10.1, .109, .44, 2]
        ]) en(x, s, t, u, f, e, e * t.range(.73, 1.41), r, c, !0);
    In(x, s, t, -3.61, -11.49, .62, .053, .71, .009), In(x, s, t, -9.97, -6.44, .72, .066, -.49, .008), In(x, s, t, -8.61, -6.74, .44, .037, -.42, .006), wc(x, s, t, -3.18, -8.19, .329, .617, -1.27, 0, 11907998, 17, 20, .35), i();
    const l = v2(n, o, () => a3 - .035);
    for (const [u, f, e, r] of [
            [-9.51, -6.63, -1.39, 3],
            [-2.54, -9.23, 1.14, 0],
            [-6.89, -11.92, -.33, 1],
            [-2.44, -7.17, .47, 1]
        ]) O2(l.use, t, u, f, e, r, !0, t.range(.08, .47));
    Yn(l.use, t, -4.92, -6.61, .97, 2, !0, !1), Yn(l.use, t, -10.23, -7.34, -1.26, 1, !0, !1), Yn(l.use, t, -2.93, -10.57, .14, 3, !0, !1), Le(l.use, t, -9.41, -8.51, .21, !1, 6571827), Le(l.use, t, -5.51, -10.38, .69, !1, 7430734), l.finish()
}

function Z5(n, o) {
    const t = g1(n, 1669),
        s = () => 0;
    for (let x = 0; x < 6; x++) {
        const i = 12.5 - .34 * (x + .5);
        for (const l of [-1, 1]) {
            const u = -6.5 + l * t.range(2.06, 2.43);
            rt(o, t, u, i, .71, .34, 0, "grit"), (x !== 3 || l === 1) && rt(o, t, u, i, .48, .29, 0, t.pick(["leaves", "sweepings", "squalor"]), 1);
            for (let f = 0; f < 7; f++) {
                const e = u + t.scatter() * .46,
                    r = i + t.range(-.063, .073);
                h0(e + 6.5) > 2.51 || (t.rand() < .5 ? Pe(o, s, t, e, r, t.pick(["flake", "gravel", "tile"])) : os(o, s, t, e, r, t.range(0, q0), t.range(.036, .105)))
            }
        }
    }
    O2(o, t, -8.54, 11.31, .09, 1, !0, .62), en(o, s, t, -4.87, 10.96, .122, .136, -.17, 1, !0), en(o, s, t, -8.73, 12.33, .16, .193, -.16, 4, !0)
}

function wc(n, o, t, s, x, i, l, u, f, e, r, c, a = 1) {
    const d = f === 0,
        p = f === 1,
        b = f === 2,
        h = f === 3,
        m = n(d ? "film" : "rags", e),
        w = t0(u),
        g = Q(u),
        y = t.range(0, q0),
        M = t.range(0, q0),
        z = t.pick([-1, 1]),
        v = t.range(-.29, .29),
        A = t.range(1.68, 3.8) * q0,
        j = d ? t.range(.178, .239) : p ? .142 : h ? .125 : .122,
        S = C0(i, l) * j * a,
        T = t.range(.2, .48),
        V = t.pick([-1, 1]),
        I = Math.round(.72 * c);

    function D($, E) {
        if ($ < 0 || E < 0 || $ >= r || E >= c) return !1;
        const B = ($ + .5) / r - .5,
            q = (E + .5) / c;
        if (d) {
            if (E >= I || q < .068 && h0(B) > .455) return !1
        } else if (p) {
            if (q < .59 && h0(B) > .337 || q > .59 && q < .65 && h0(B) > .448 || q > .843 && h0(B) > .44 - (q - .843) * .72 || q > .851 && B * B + ((q - 1) * .86) ** 2 < .0144) return !1
        } else if (h) {
            if (q < .673 && h0(B) < .029 + .083 * (.674 - q) || q < .77 && h0(B) > .482 - (.77 - q) * .048 || h0(q - .381) < .023 && h0(B - V * .263) < .085) return !1
        } else if (b && h0(q - T) < .043 && h0(B - V * .417) < .059) return !1;
        return !0
    }

    function L($, E) {
        for (let B = 0; B < 4; B++)
            for (let q = -B; q <= B + 1; q++)
                if (!D($ + q - 1, E - B - 1) || !D($ + q - 1, E + B) || !D($ - B - 1, E + q - 1) || !D($ + B, E + q - 1)) return B;
        return 4
    }
    const P = [];
    for (let $ = 0; $ <= c; $++)
        for (let E = 0; E <= r; E++) {
            const B = E / r,
                q = $ / c,
                C = B - .5,
                U = q - .5,
                R = L(E, $),
                F = R === 0,
                N = .5 + .5 * t0(q * 5.3 + y),
                _ = Q(q * 5.94 + M + C * 1.67),
                Z = t0(B * 5.2 + q * 3.1 + M),
                W = A * (C + .049 * _ + .066 * U) + .84 * Q(4 * U + M) - y,
                G = Q(W),
                H = z0(0, G * .57 + .43),
                r0 = Q(29 * q + 16 * B + 1.85 * Z + y) * t0(16 * B - 8 * q + M),
                M0 = z0(0, 1.08 - 3.1 * C ** 2 - 2.37 * U ** 2),
                n0 = C * z + U,
                V0 = z0(0, n0 - .519),
                l0 = z0(0, .35 - n0 - .9),
                s1 = C0(.194, V0 * V0 * 1.28);
            let k = (.92 - .24 * N) * C + .12 * _ + .031 * t0(W) + v * U + .11 * Z * U,
                i0 = -U + .086 * Z + .07 * _ * C;
            k -= z * (.88 * s1 - .48 * l0), i0 += .41 * s1 - .29 * l0;
            let u0 = .45 * H ** 1.3 * (.57 + .65 * N) + .14 * r0 + .22 * Z * _;
            if (u0 += .56 * z0(0, Q(V0 * 7.04)) + .57 * l0, d && (k = (.873 - .123 * N) * C + .068 * _ + .005 * t0(W) + v * .67 * U + .041 * Z * U, k -= z * (.25 * s1 - .12 * l0), i0 = -U + .031 * Z + .017 * _ * C + .056 * ($ / I) ** 5 * (1 - 4 * C * C) + .11 * s1 - .074 * l0, u0 = .31 * M0 + .113 * _ * Z + .038 * r0 + .263 * H ** 1.25 * (.72 + .35 * N) + .22 * z0(0, Q(V0 * 7.04)) + .23 * l0), p) {
                const r1 = z0(0, h0(C) - .283);
                i0 += r1 * (.86 + .44 * t0(6 * q + M)), k -= r1 * C * 1.04, u0 += .12 * M0 + 1.93 * r1
            }
            if (h) {
                const r1 = z0(0, .64 - q);
                k += r1 * (.27 * Q(q * 7 + M) + .23 * Math.sign(C)), i0 += .22 * r1 * t0(5 * C + M), u0 += .29 * z0(0, 1 - h0(h0(C) - .238) * 4.3)
            }
            b && (k += .18 * U * Q(q * 5.39 + M), u0 += .14 * M0);
            const T0 = d ? .034 : .109;
            k += t.range(-T0, T0) / r, i0 += t.range(-T0, T0) / c;
            const b0 = i * k,
                X0 = l * i0,
                s0 = s + w * b0 + g * X0,
                w0 = x - g * b0 + w * X0,
                R0 = o(s0, w0),
                G0 = C0(1, d ? .022 + R * .244 : .073 + R * .422),
                b1 = S * G0 * C0(1.17, z0(0, u0 + t.range(-T0, T0) * .48 - .046)),
                L1 = R0 + (d ? 93e-5 : .0017) + b1,
                X1 = d ? .43 + .56 * C0(1, b1 / S * 2.35) + .12 * H + .073 * r0 : z0(.27, .73 + .54 * C0(1.14, b1 / S * 1.63) + .079 * r0 + (F ? -.085 : .06)),
                j1 = (f % 2 + .015 + .97 * B) * .5,
                Q1 = (1 - y1(f / 2) + .015 + .97 * q) * .5;
            P.push({
                p: [s0, L1, w0, j1, Q1, X1],
                base: R0,
                id: -1
            })
        }
    if (d)
        for (const $ of [-1, 1]) {
            const E = F => P[I * (r + 1) + ($ > 0 ? F : r - F)].p,
                B = E(Math.round(r * .73)),
                q = E(r - 1),
                C = h0(w * (q[0] - B[0]) - g * (q[2] - B[2])),
                U = l * (.23 + .028 * t0(M + $));
            let R;
            for (let F = 0; F <= 16; F++) {
                const N = [],
                    _ = F / 16,
                    Z = Q(_ * m1),
                    W = .5 - .5 * t0(_ * m1),
                    G = Q(5 * _ + y + $);
                for (let H = 0; H <= 4; H++) {
                    const r0 = H / 4,
                        M0 = r0 - .5,
                        n0 = C0(i * .112, C * .51) * (.82 + .18 * t0(q0 * _ + M)) * M0,
                        V0 = Q(M0 * 7 + 4 * _ + M),
                        l0 = Z * (i * .083 * Q(M + $) + C * .071 * t0(5 * _ + y)) + n0 * t0(m1 * _),
                        s1 = -Z * (U - $ * n0) + .002,
                        k = B[0] + (q[0] - B[0]) * W + w * l0 + g * s1,
                        i0 = B[2] + (q[2] - B[2]) * W - g * l0 + w * s1,
                        u0 = .141 + .076 * G + .091 * M0 * G + .032 * V0 + .043 * t0(10 * _ + y),
                        T0 = o(k, i0) + 86e-5 + S * Z * z0(0, u0),
                        b0 = .49 + .46 * C0(1, Z * z0(0, u0) * 6.7) + .09 * V0;
                    N.push(m.vertex([k, T0, i0, .25 + $ * .159 + M0 * .067, .844 + _ * .139, b0]))
                }
                R && m.link(R, N), R = N
            }
        }

    function Y($) {
        return P[$].id < 0 && (P[$].id = m.vertex(P[$].p)), P[$].id
    }

    function X($, E) {
        const B = P[$],
            q = P[E];

        function C(F, N) {
            const [_, Z, W, G, H, r0] = F.p, M0 = Z - F.base, n0 = d ? .012 : .009, V0 = _ + (s - _) * n0, l0 = W + (x - W) * n0;
            return [V0, d ? o(V0, l0) - 1e-4 : Z - M0 * .94, l0, G + .31 * (H - N.p[4]), H + .31 * (N.p[3] - G), r0 * .6]
        }
        const U = C(B, q),
            R = C(q, B);
        if (R[3] = q.p[3] + U[3] - B.p[3], R[4] = q.p[4] + U[4] - B.p[4], m.polygon([B.p, U, R, q.p]), b && t.rand() < .68) {
            const F = B.p[0],
                N = B.p[2],
                _ = (F - s) * t.range(.03, .092),
                Z = (N - x) * t.range(.03, .109),
                W = [F + _, o(F + _, N + Z) + 74e-5, N + Z, U[3] + .002, U[4] + .017, .61];
            m.polygon([B.p, U, W])
        }
    }
    for (let $ = 0; $ < c; $++)
        for (let E = 0; E < r; E++) {
            if (!D(E, $)) continue;
            const B = E + $ * (r + 1),
                q = B + r + 1,
                C = Y(B),
                U = Y(B + 1),
                R = Y(q),
                F = Y(q + 1);
            ($ + E) % 2 ? m.index.push(C, U, F, F, R, C) : m.index.push(C, U, R, U, F, R), D(E, $ - 1) || X(B, B + 1), D(E + 1, $) || X(B + 1, q + 1), D(E, $ + 1) || X(q + 1, q), D(E - 1, $) || X(q, B)
        }
}

function W5(n, o, t) {
    const s = g1(n, 1684);
    for (const x of [
            [-8.04, 7.85, .518, .708, -1.32, 0, 16776438, 26, 28, 1.04],
            [-10.64, 2.1, .624, 1.131, .47, 2, 15985623, 24, 31, 1.16],
            [-4.78, 8.86, .68, .776, -.51, 1, 13424612, 26, 25, 1.35],
            [-3.15, 3.38, .483, .957, -1.19, 3, 14340031, 20, 29, 1.09],
            [-10.67, -2.62, .31, .422, -.84, 0, 14934475, 16, 19, .72],
            [-3.71, -4.71, .518, .773, -.78, 2, 12038030, 18, 23, .71],
            [-8.17, -1.09, .472, .616, .78, 1, 12627352, 20, 22, .86],
            [-10.74, 9.19, .413, .493, 1.31, 0, 15328203, 18, 19, .86],
            [-2.27, 11.31, .282, .566, -.56, 2, 12433317, 14, 20, .89],
            [-12.18, 16.19, .52, .814, -1.31, 3, 10992317, 20, 26, .76],
            [-11.48, 15.92, .441, .683, .69, 1, 13153451, 20, 19, 1.2],
            [-13.84, -7.76, .428, .713, .15, 2, 15254949, 14, 20, .87],
            [-13.57, 13.43, .364, .514, -1.19, 0, 11711385, 18, 19, .73],
            [-2.63, 13.79, .402, .603, -.34, 0, 16116695, 22, 22, .92],
            [-2.62, 14.57, .428, .668, -.39, 1, 11906710, 18, 23, 1.19],
            [1.73, 5.99, .336, .531, 1.07, 0, 14802896, 16, 21, 1.08],
            [1.77, -4.46, .382, .51, -1.07, 2, 14405036, 16, 18, .83],
            [3.84, 1.32, .414, .8, 1.37, 3, 12102550, 18, 25, .75],
            [4.67, -11.02, .531, .644, -.62, 1, 11778732, 17, 19, 1.17],
            [-1.04, -6.76, .272, .476, .39, 0, 11258028, 17, 19, .56],
            [-10.58, -14.16, .518, .821, 1.31, 2, 10203043, 16, 22, .68],
            [-3.11, -16.71, .328, .476, -.79, 0, 14144702, 16, 16, .91],
            [7.03, 7.95, .329, .461, -1.45, 0, 13945261, 14, 14, .62]
        ]) wc(o, t, s, ...x)
}

function Le(n, o, t, s, x, i, l) {
    const u = o.range(.088, .117),
        f = 14,
        e = .026,
        r = .041,
        c = i ? 0 : Math.atan((r - e) / u),
        a = t0(c),
        d = Q(c),
        p = st(t, i ? 0 : e * a - 45e-5, s, x, !i),
        b = (y, M, z) => p(a * y - d * M, d * y + a * M, z),
        h = n("paper", 15985627, 1),
        m = y => e + .001 + (r - e - .003) * y,
        w = n("matte", l, 1),
        g = [
            [0, e, .59],
            [.044, e, .72],
            [.065, m(.065), .77],
            [.3, m(.3), .87],
            [.326, m(.326), .97],
            [.35, m(.35), .86],
            [.686, m(.686), 1],
            [.706, m(.706), .86],
            [.728, m(.728), .92],
            [.949, r - .002, .96],
            [.963, r, .86],
            [1, r, .97],
            [1.013, r - .001, .84],
            [1, r - .003, .9],
            [.955, r - .0035, .84],
            [.33, .028, .53],
            [.053, e - .002, .25]
        ];
    for (let y = 0; y < g.length - 1; y++) {
        const [M, z, v] = g[y], [A, j, S] = g[y + 1];
        N1(y === 3 || y === 5 || y === 7 ? w : h, b, f, [
            [M * u, z, 0, v],
            [A * u, j, 1, S]
        ], [0, M * u, .19, (A - M) * u])
    }
    _1(h, b, .003, e * .99, f, !1, 0, 0, 1, .62), _1(n("dirt", 9466961, 1), b, u * .054, e - .0019, f, !0, 0, 0, 1, .49)
}

function k5(n, o, t, s, x) {
    const i = st(t, 0, s, x),
        l = n("paper", 15261646, 1),
        u = 24,
        f = .115,
        e = .088,
        r = o.range(.46, .93),
        c = b => Math.sign(b) * h0(b) ** .41;
    for (const b of [-1, 1]) {
        l.tint.setHex(15261646);
        const h = b === 1 ? .86 : 1,
            m = o.rand(),
            w = o.rand(),
            g = [];
        let y;
        const M = [
            [.019, 0, .37],
            [.015, .006, .56],
            [.009, .03, .87],
            [.008, .036, .81],
            [-.001, .036, .76],
            [-.001, .04, .96],
            [.011, .04, .92],
            [.012, .035, .68],
            [.02, .007, .57],
            [.023, .004, .59]
        ];
        for (const [v, [A, j, S]] of M.entries()) {
            const T = [];
            for (let V = 0; V < u; V++) {
                const I = q0 * (V + .5) / u,
                    D = (f - A) * c(t0(I)),
                    L = -(e - A) * c(Q(I)),
                    P = j * (h + r * D * 6 * z0(0, -L * b / e) * .61),
                    Y = z0(0, P + Q(I * 7 + b) * j * .09),
                    X = L + b * (e + .001),
                    $ = .74 + .24 * t0(I * 3 + b),
                    E = [...i(D, Y, X), w + V / u * .56, m + v * .011, S * $];
                T.push(l.vertex(E)), v === M.length - 1 && g.push([...i(D, .0045, X), w + D, m - L, .52])
            }
            T.push(T[0]), y && l.link(y, T), y = T
        }
        l.polygon(g);
        const z = n("paper", b === 1 ? 13941142 : 10642492, 1);
        for (let v = 0; v < 17; v++) {
            const A = o.range(-.061, .059),
                j = o.range(-.038, .041),
                S = .0049 + o.range(0, .0013),
                T = .001 + .023 * o.rand() ** 2.5,
                V = hc(o, 7, !1);
            z.polygon(V.map(([I, D]) => [...i(A + I * T, S, j + b * (e + .001) + D * T), w + I * .071, m + D * .064, o.range(.42, .86)]))
        }
    }
    l.tint.setHex(15261646), l.polygon([
        [-.064, -.005],
        [-.064, .005],
        [.064, .005],
        [.064, -.005]
    ].map(([b, h]) => [...i(b, .038, h), b, h, .71]));
    const a = n("plastic", 13615785, 1),
        d = st(...i(.163, 0, -.013), x + 1.12);

    function p(b, h, m, w, g, y, M, z) {
        a.polygon([
            [b, g, m - M],
            [b, g, m + M],
            [h, y, w + z],
            [h, y, w - z]
        ].map(([v, A, j]) => [...d(v, A, j), v, j, .82]))
    }
    p(-.083, .014, 0, 0, .001, .005, .006, .0044), p(.014, .032, 0, 0, .005, .007, .0044, .011);
    for (const b of [-.008, 0, .008]) p(.032, b < 0 ? .045 : .066, b, b, .007, 8e-4, .0029, .0013)
}

function G5(n, o) {
    const t = g1(n, 781785);
    for (const [s, x, i] of [
            [-3.34, 14.18, 1.06],
            [-10.03, 7.53, -.42],
            [-8.26, -.33, 1.38],
            [1.95, 5.51, -.66]
        ]) k5(o, t, s, x, i), rt(o, t, s, x, .64, .78, i, "mud");
    for (const [s, x, i, l, u] of [
            [-3.78, 14.14, -.27, !1, 8471863],
            [-3.29, 13.95, .15, !0, 9716783],
            [-2.56, 13.41, .63, !1, 6767163],
            [-9.65, 7.61, -1.23, !1, 6714198],
            [-8.14, -.69, .67, !1, 8475705],
            [1.66, 5.13, -.39, !1, 6440499],
            [1.59, 5.34, .73, !0, 4875359],
            [-2.63, -3.41, -.38, !1, 6579813]
        ]) Le(o, t, s, x, i, l, u)
}

function H5(n, o, t, s = 1829) {
    const {
        use: x,
        finish: i
    } = v2(n, o, () => t), l = g1(o, s), u = () => 0;
    return {
        can: (f, e, r, c, a = !0, d = 0) => O2(x, l, f, e, r, c, a, d),
        sheet: (f, e, r, c, a, d, p = !1) => en(x, u, l, f, e, r, c, a, d, p),
        sack: (f, e, r, c, a) => gc(x, l, f, e, r, c, a),
        bottle: (f, e, r, c, a = !0, d = !1) => Yn(x, l, f, e, r, c, a, d),
        finish: i
    }
}

function H7(n, o) {
    const {
        use: t,
        finish: s
    } = v2(n, o), x = P5(o), i = D5(o, t);
    L5(o, t, x), E5(o, t, x, i), O5(o, t, i, x), C5(o, t), G5(o, t), _5(o, t, i), W5(o, t, i), N5(n, o), Z5(o, t), U5(o, t), R5(o, t), M5(n, o, pc), F5(o, t), l3(n, o, -4.52, 14.74, -.33, 1.02, 8798762), l3(n, o, -13.11, 2.24, 1.77, .82, 2959395), s()
}
const C2 = {
        dial: [15, 15, 980, 980]
    },
    $o = {
        metro: [14, 14, 1e3, 490],
        wave: [1034, 14, 1e3, 490],
        roller: [14, 527, 1e3, 505],
        ochre: [1034, 527, 1e3, 505]
    };

function qo(n, o, t, s, x, i, l, u, f = 0) {
    o.forEach((e, r) => n[e] = [s + r % t * u, x + Math.floor(r / t) * f, i, l])
}
qo(C2, ["cabins", "dive", "wash", "run"], 2, 1028, 15, 491, 481, 510, 500);
qo(C2, ["d100", "d140", "d180", "d220", "d260", "d260b", "shallow", "showers", "cloak", "deep", "learner", "exit"], 4, 15, 1018, 485, 210, 510, 232);
qo(C2, ["gala", "notice", "times", "concert"], 4, 15, 1717, 485, 697, 510);
qo($o, ["silverStrip", "fence", "moss"], 1, 14, 1054, 1174, 335, 0, 357);
qo($o, ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], 4, 1214, 1054, 187, 512, 211, 533);
qo($o, ["bubble", "navy", "blaze", "grape"], 4, 15, 2120, 485, 305, 510);
qo($o, ["runs", "leak", "lime", "scar"], 4, 15, 2448, 485, 640, 510);
const Q5 = {
        enamel: {
            width: 2048,
            height: 2432,
            rects: C2
        },
        sprays: {
            width: 2048,
            height: 3104,
            rects: $o
        }
    },
    lo = Math.PI / 2,
    yc = new Set(["runs", "leak", "lime", "scar"]),
    J5 = new Set(["bubble", "navy", "blaze", "grape"]);

function Cn(n, o, t, s, x = 0, i = 0) {
    const l = new t1;
    return l.position.set(o, t, s), l.rotation.set(0, x, i), n.add(l), l
}

function U2(n, o, t, s, x, i, l = 16777215, u) {
    const f = $o[t] ? "sprays" : "enamel",
        {
            width: e,
            height: r,
            rects: c
        } = Q5[f],
        [a, d, p, b] = c[t],
        h = u ?? new S1(s, x),
        {
            uv: m
        } = h.attributes;
    for (let M = 0; M < m.count; M++) m.setXY(M, (a + p * m.getX(M)) / e, 1 - (d + b * (1 - m.getY(M))) / r);
    const w = f === "sprays",
        g = o.mat(i, l, {
            map: "/art/graf-" + f + ".webp",
            roughness: w ? .87 : i === "poolPaper" ? .83 : .44,
            alphaTest: w ? .025 : .4,
            transparent: w,
            depthWrite: !w,
            opacity: w ? yc.has(t) ? .69 : .88 : 1
        }),
        y = new L0(h, g);
    return y.name = "Ormes/" + t, y.userData.noShadow = y.userData.noBake = !0, n.add(y), y
}

function yt(n, o, t, s) {
    const x = Math.abs(t) === lo,
        i = (u, f) => x ? [s, f, u, t] : [u, f, s, t],
        l = (u, f, e, r, c, a = 0, d = 16777215) => {
            const [p, , b] = i(f, e);
            if (!$o[u]) return w1(n, o, u, p, e, b, t, r, c, a);
            const h = yc.has(u) ? 0 : J5.has(u) || u.startsWith("v") ? 2 : 1,
                m = U2(n, o, u, r, c, "grafBasin" + h, d);
            m.renderOrder = h, m.rotation.set(0, t, a);
            const w = .002 + h * 55e-5;
            return m.position.set(p + Math.sin(t) * w, e, b + Math.cos(t) * w), m
        };
    return l.plate = (u, f, e, r, c, a = 0) => {
        const d = Cn(n, ...i(f, e), a);
        K5(d, o, u, r, c)
    }, l.paper = (u, f, e, r, c, a = 0) => {
        const d = Cn(n, ...i(f, e), a);
        Mc(d, o, u, r, c)
    }, l
}

function K5(n, o, t, s, x) {
    const i = x < .24 ? .007 : .014,
        l = t.startsWith("d") && /[0-9]/.test(t),
        u = (d, p) => .0031 * (1 - 4 * d * d) * (1 - 4 * p * p),
        f = new S1(s, x, 6, 4),
        e = f.attributes.position;
    for (let d = 0; d < e.count; d++) e.setZ(d, u(e.getX(d) / s, e.getY(d) / x));
    f.computeVertexNormals();
    const r = o.box(n, "rust", 8937536, 0, 0, i / 2, s * .959, x * .919, i);
    r.userData.uvOffset = [s, x];
    const c = U2(n, o, t, s, x, "poolEnamel", 15985628, f);
    c.position.z = i + 9e-4;
    const a = Math.min(.012, s * .019);
    for (const d of [-1, 1])
        for (const p of [-1, 1]) {
            const b = s * .445 * d,
                h = x * (x / s > .62 ? .429 : .386) * p,
                m = c.position.z + u(b / s, h / x);
            o.rod(n, "iron", 8870466, [b, h, m - .003], [b, h, m + .002], a * 1.25, 8), o.rod(n, "metal", 7824465, [b, h, m + .002], [b, h, m + .006], a * .84, 8), l || (o.box(n, "matte", 3221021, b, h, m + .0064, a * 1.42, .0024, 9e-4).rotation.z = d * .37 + p * 1.33)
        }
}

function Mc(n, o, t, s, x) {
    const i = new S1(s, x, 10, 14),
        l = i.attributes.position,
        u = t === "notice" || t === "concert" ? 1 : -1;
    for (let e = 0; e < l.count; e++) {
        const r = l.getX(e) / s,
            c = l.getY(e) / x,
            a = Math.max(0, (u * r - c - .62) / .38),
            d = 8e-4 * Math.sin(53 * r + 5 * c) + 85e-5 * Math.sin(39 * c + 7 * r);
        l.setZ(e, .003 + a * a * .055 + d), l.setY(e, l.getY(e) + .012 * a * a)
    }
    i.computeVertexNormals(), U2(n, o, t, s, x, "poolPaper", t === "notice" || t === "times" ? 12566200 : 16777215, i);
    for (const e of [-1, 1]) {
        const r = s * .41 * e,
            c = x * .444;
        o.rod(n, "iron", 7749159, [r, c, 0], [r, c, .008], .0078, 7), o.rod(n, "metal", 10585708, [r, c, .008], [r, c, .01], .0042, 7)
    }
}

function ta(n, o) {
    const t = Cn(n, -1.24, 1.51, 17.5, Math.PI, -.014),
        {
            box: s,
            rod: x
        } = o,
        i = 1.68,
        l = 1.08;
    s(t, "wood", 7754043, 0, 0, .026, i, l, .052), s(t, "fabric", 7694675, 0, 0, .055, i - .054, l - .056, .012);
    for (const e of [-1, 1]) {
        s(t, "paint", 6517612, 0, e * l / 2, .055, i + .061, .067, .117), s(t, "paint", 7701880, i / 2 * e, 0, .055, .062, l - .062, .117), s(t, "iron", 11639929, 0, e * (l / 2 - .022), .113, i + .042, .011, .014), s(t, "iron", 8680277, e * (i / 2 - .018), 0, .113, .011, l - .049, .014);
        for (const r of [-1, 1]) {
            const c = e * (i / 2 - .005),
                a = r * (l / 2 - .005);
            x(t, "iron", 9334346, [c, a, .105], [c, a, .117], .013, 7)
        }
    }
    const u = (e, r, c, a, d, p) => Mc(Cn(t, r, c, .062, 0, p), o, e, a, d);
    u("gala", -.526, .019, .443, .626, .047), u("times", .553, .029, .383, .595, -.029), u("notice", .02, -.018, .497, .718, -.018);
    for (const e of [-1, 1]) s(t, "rust", 11373155, -.844, e * .362, .088, .088, .096, .037), x(t, "metal", 9530951, [-.859, e * .362 - .066, .107], [-.859, e * .362 + .066, .107], .013, 10);
    const f = [
        [
            [-.81, .47],
            [-.81, .16],
            [-.739, .267],
            [-.749, .354],
            [-.69, .341],
            [-.607, .47]
        ],
        [
            [-.81, -.49],
            [-.81, -.176],
            [-.67, -.397],
            [-.563, -.36],
            [-.571, -.422],
            [-.356, -.49]
        ],
        [
            [.81, -.49],
            [.81, -.302],
            [.707, -.405],
            [.722, -.382],
            [.53, -.49]
        ]
    ];
    for (const e of f) {
        const r = new G1(e.map(([a, d]) => new U1(a, d))),
            c = new L0(new $2(r), o.mat("glass", 10401711));
        c.position.z = .103, c.renderOrder = 5, c.userData.noShadow = c.userData.noBake = !0, t.add(c);
        for (let a = 2; a < e.length; a++) {
            const d = x(t, "metal", 10136743, [...e[a - 1], .103], [...e[a], .103], .0017, 4);
            d.userData.noShadow = d.userData.noBake = !0
        }
    }
}

function oa(n, o) {
    const {
        box: t,
        rod: s
    } = o, x = Cn(n, -6.5, 6.17, 17.5, Math.PI, -.018);
    x.name = "Horloge municipale";
    const i = (d, p, b, h) => {
        const m = new L0(d, o.mat(p, b));
        return m.position.z = h, x.add(m), m
    };
    s(x, "iron", 5460042, [0, 0, -.008], [0, 0, .151], .767, 64);
    for (const d of [-1, 1]) t(x, "rust", 10190947, .75 * d, 0, .02, .192, .192, .052), s(x, "iron", 12035975, [.817 * d, 0, .043], [.817 * d, 0, .067], .02, 6);
    const l = [
            [.77, .015],
            [.796, .021],
            [.813, .049],
            [.803, .067],
            [.793, .073],
            [.795, .164],
            [.814, .183],
            [.824, .203],
            [.819, .223],
            [.804, .241],
            [.78, .244],
            [.755, .229],
            [.738, .215],
            [.734, .18]
        ],
        u = new un(l.map(([d, p]) => new U1(d, p)), 80);
    u.rotateX(lo);
    const {
        uv: f
    } = u.attributes;
    for (let d = 0; d < f.count; d++) f.setXY(d, f.getX(d) * 3.3, f.getY(d) * .45);
    i(u, "iron", 7373942, 0);
    for (const [d, p, b, h, m] of [
            [.797, .009, .169, 7754043, "rust"],
            [.795, .008, .245, 12362870, "metal"],
            [.749, .007, .221, 8213047, "rust"],
            [.737, .009, .183, 2763043, "matte"]
        ]) i(new Bt(d, p, 6, 72), m, h, b);
    const e = U2(x, o, "dial", 0, 0, "poolEnamel", 15457736, new Fe(.758, 80));
    e.position.z = .174, s(x, "metal", 5720894, [0, 0, .141], [0, 0, .252], .023, 18);
    for (let d = 0; d < 12; d++) {
        const p = Math.PI * (d + .5) / 6,
            b = .766 * Math.sin(p),
            h = .766 * Math.cos(p);
        s(x, "iron", 10061164, [b, h, .227], [b, h, .241], .0102, 7)
    }
    const r = (d, p, b, h, m) => {
        const w = [
                [-.45, -.37],
                [-.83, -.31],
                [-.68, -.1],
                [-1, .012],
                [-.68, .112],
                [-.41, .63],
                [-.63, .65],
                [0, 1],
                [.63, .65],
                [.41, .63],
                [.68, .112],
                [1, .012],
                [.68, -.1],
                [.83, -.31],
                [.45, -.37]
            ],
            g = new G1(w.map(([M, z]) => new U1(M * b, z * p))),
            y = new ln(g, {
                depth: .006,
                bevelSegments: 1,
                bevelSize: .002,
                bevelThickness: .002
            });
        i(y, "iron", m, h).rotation.z = -d
    };
    r(5.7 * Math.PI / 6, .408, .047, .186, 3156517), r(42 * Math.PI / 30, .607, .031, .202, 2500901), s(x, "iron", 10433826, [-.17, -.017, .222], [.482, .059, .222], .008, 6), s(x, "iron", 10433826, [.482, .059, .222], [.728, .027, .207], .006, 6), s(x, "metal", 11574904, [0, 0, .217], [0, 0, .25], .044, 24), s(x, "rust", 7493694, [0, 0, .25], [0, 0, .264], .023, 8);
    const c = [
            [0, .69, .067],
            [0, 1.12, .06],
            [.13, 1.22, .041],
            [1.04, 1.245, .041],
            [1.73, 1.18, .098],
            [2.12, 1.24, .043],
            [2.22, 1.19, .043]
        ],
        a = new o1(c.map(([d, p, b]) => new o0(d, p, b)));
    i(new Et(a, 42, .014, 7), "iron", 8155489, 0), t(x, "iron", 8812645, 2.273, 1.191, .046, .16, .152, .093), t(x, "rust", 11310966, 2.273, 1.191, .097, .167, .162, .014), t(x, "iron", 7892057, 1.031, 1.243, .032, .037, .106, .066)
}

function na(n, o) {
    const t = yt(n, o, Math.PI, 17.5);
    oa(n, o), ta(n, o), t("leak", -6.48, 4.78, 1.18, 2.16), t("runs", -8.78, 6.7, .42, 1.55), t("scar", -3.21, 1.38, 1.12, 1.84), t("mural", -6.64, 1.56, 6.44, 2.55, .007), t("t9", -3.57, 1.84, .85, .66, -.13), t("t3", -2.8, .99, 1.21, .95, .18), t("scrawl", -12.02, 1.32, 4.17, 1.92, .025), t("t1", -10.39, 1.1, 1.54, .87, .115), t("m4", -12.59, 2.08, .97, .96, -.1), t("post2", -13.45, 1.75, .41, .58, .087), t("m1", -.63, .61, .77, .71, .18), t("p3", .72, 1.43, .44, 1.34, .04), t("m5", 2.67, 1.53, 1.72, 1.41, -.09), t("grape", 4.42, 1.14, 1.68, 1.07, .06), t("post3", 4.87, 1.97, .41, .53, .04), t("wave", 3.53, 5.99, 3.54, 1.93, -.023), t("t11", 2.18, 5.11, .75, .49, .11), t("m6", 4.26, 6.58, 1.06, 1.03, -.05), t.plate("dive", -3.01, 2.28, .55, .54, -.055), t.plate("learner", -10.91, 2.66, 1.04, .435, .009)
}

function ea(n, o) {
    const t = yt(n, o, 0, -17.5);
    t("lime", -11.16, 2.62, 1.19, 1.96), t("fence", -10.23, 2.79, 3.59, 1.25, -.018), t("t5", -11.33, 2.08, 1.38, .83, .097), t("ochre", -10.11, 1.16, 3.97, 1.83, -.026), t("m1", -8.53, .81, .82, .9), t("bubble", -13.25, 1.24, 1.6, 1.19, .066), t("t4", -13.77, 1.87, .76, .53, -.11), t("moss", -2.85, 2.77, 4.15, 1.48, .017), t("grape", -3.19, 1.18, 3.54, 1.57, .026), t("t7", -1.42, 1.26, 1.37, .89, -.18), t("t2", -2.36, 2.08, 1.18, .75, .132), t("p4", -.96, 2.75, .41, 1.56), t("v7", .23, 1.27, .41, 1.3, -.04), t("t12", .42, 2.14, .91, .66, .08), t("runs", -.03, 3.39, .38, .53), t.plate("exit", -8.13, 2.13, .77, .337, -.055), t.plate("deep", -13.25, 2.42, 1.1, .451, .023), t.paper("concert", -4.43, 1.58, .44, .6, -.15)
}

function sa(n, o) {
    const t = yt(n, o, lo, -14.5),
        s = yt(n, o, lo, -14.27);
    t("blaze", 5.18, .966, 2.19, .718, -.023), t("t8", 2.523, 1.036, .976, .519, .1), t("metro", 8.82, .744, 2.59, 1.18, -.026), t("p5", 7.72, .79, .24, .85), t("scar", 12.23, .86, 1.14, .92), t("t10", 11.58, .958, 1.15, .66, .082), t("t2", 12.83, .953, 1.06, .54, -.052), t("lime", 15.17, 1.55, .87, 2.11), t("navy", 15.73, 1.045, 2.4, 1.38, -.045), t("t3", 15.1, 1.86, .97, .6, .131), t("m6", 16.2, 1.26, .89, .92, .117), t.plate("shallow", 16.27, 2.33, 1.06, .456, -.033), t("t5", .97, .94, 1.06, .69, -.027), t("t11", -4.75, .922, 1.411, .625, -.086), t("t6", -6.02, 1.04, 1.02, .52, .064), t("bubble", -8.79, .889, 2.41, .869, .036), t("t9", -7.81, .94, .71, .58), t("lime", -11.28, .831, .7, 1.04), t("t1", -12.83, .967, 1.28, .633, .06), t("t7", -11.69, .874, 1.11, .69, -.035), t("t2", -15.59, .758, 1.74, .9, .095), t("post3", -16.48, 1.014, .4, .545, .057), s("v6", 14, 1.74, .433, 1.64, .017), s("t9", 14, .714, .443, .39, -.06), s("v5", 10.5, 2.297, .411, 1.09, .009), s("p4", 3.5, 1.75, .432, 1.43, -.019), s("t3", 3.5, .81, .45, .44, .077), s("v2", 0, 1.1, .46, 1.29, -.014), s("v1", 0, 2.32, .42, .99, .058), s("t10", -3.5, .901, .44, .427, -.05), s("v4", -7, 1.95, .42, 1.35, -.021), s("t6", -7, .852, .46, .44, .02), s("p1", -10.5, 1.83, .39, 1.56, .024), s("v8", -14, 1.41, .47, 1.54, .014), s("t2", -14, 2.31, .45, .33, -.07)
}

function ca(n, o) {
    Wr(n, o);
    const t = yt(n, o, -lo, 5.5),
        s = yt(n, o, -lo, 1.13);
    t.plate("showers", 0, 2.842, 1.02, .418, .016), t.plate("cloak", 7, 2.84, 1.15, .42, -.01), t.plate("wash", -11.18, 1.79, .596, .602, .021), t("runs", -11.17, 1.25, .78, .951), t("navy", -12.65, 1.16, 2.38, 1.445, -.022), t("t1", -12.65, 1.99, 1.09, .77, .097), t("post4", -14.11, 1.48, .41, .56, -.054), t("t6", -7.06, 2.968, 1.38, .72, .094), t("t3", 3.04, 2.588, .857, .62, .045), t("scar", 5.38, 1.47, .65, 1.15), t("post2", 5.42, 1.91, .37, .45, .153), t.plate("run", 9.18, 2.277, .525, .522, -.019), t("lime", 10.22, 2.77, .66, 1.35), t("t7", 10.27, 3.073, 1.29, .927, .39), t("bubble", 11.92, 4.087, 1.9, 1.19, .47), t("t8", 13.37, 5.11, 1.29, .84, .285), t("m1", 13.69, 5.41, .84, .846, -.023), t.plate("cabins", 14.82, 5.976, 1.02, .754, .009), t("runs", 14.82, 5.387, 1.02, .698), t("v4", 15.74, 6.12, .392, 1.288, .018), t("t6", 16.461, 6.414, 1.015, .731, -.079), s("v3", 14, 1.74, .412, 1.322, .008), s("v2", 10.5, 1.062, .381, 1.115, -.03), s("t12", 10.5, 1.966, .381, .36, .069), s("v7", 7, 1.848, .373, 1.26, .012), s("t2", 3.5, 2.144, .392, .355, -.031), s("v8", 0, 2.092, .39, 1.39, -.029), s("v6", -3.5, 1.711, .388, 1.58, -.021), s("t4", -3.5, .792, .376, .34, .051), s("p5", -7, 1.039, .319, 1.015, .016), s("p1", -10.5, 1.275, .378, 1.355, .015), s("t8", -10.5, 2.166, .404, .369, -.031), s("v1", -14, 1.61, .381, 1.23, .019);
    for (const [x, i, l, u, f, e, r] of [
            [14, 1, "p4", 1.8, .36, 1.19, -.04],
            [10.5, 1, "v4", 1.52, .4, 1.37, .015],
            [10.5, -1, "t5", 1.65, .39, .33, .15],
            [3.5, -1, "t1", 1.56, .392, .316, .04],
            [0, 1, "v5", 1.713, .39, 1.49, -.011],
            [-3.5, -1, "p3", 1.66, .35, 1.12, -.037],
            [-7, 1, "v6", 1.23, .38, 1.33, .012],
            [-10.5, -1, "t3", 1.38, .387, .382, -.031],
            [-14, 1, "v2", 1.89, .34, 1.53, .014]
        ]) yt(n, o, i === 1 ? 0 : Math.PI, x + i * .22)(l, 1.35, u, f, e, r)
}

function ra(n, o) {
    const t = yt(n, o, lo, -11.5),
        s = yt(n, o, -lo, -1.5),
        x = yt(n, o, 0, -12.5),
        i = yt(n, o, Math.PI, 12.5);
    for (const [l, u] of [
            [9.55, "d100"],
            [2.5, "d140"],
            [-.5, "d180"],
            [-3.5, "d220"],
            [-7.14, "d260"]
        ]) u === "d180" ? t("scar", l, -.36, .52, .309) : t.plate(u, l, -.35, .485, .21, u === "d220" ? -.048 : .001), u === "d220" ? s("runs", l, -.47, .65, .521) : s.plate(u === "d260" ? "d260b" : u, l, -.35, .485, .21, u === "d140" ? .035 : 0);
    x.plate("d260b", -6.5, -.35, .488, .21, -.019), i.plate("d100", -10.93, -.35, .48, .21, .01), t("leak", -10.879, -1.744, .39, 1.241), t("lime", -7.748, -1.194, .42, 1.166), t("runs", -1.49, -.989, .35, .707), t("lime", 4.76, -.876, .362, .49), s("lime", -4.635, -1.74, .45, 1.34), s("leak", -1.493, -1.144, .38, 1.023), s("runs", 1.616, -1.325, .31, .421), s("lime", 7.9, -.85, .296, .459), x("leak", -7.96, -1.32, .4, 2.12), x("lime", -3.3, -1.29, .54, 2.18), t("silverStrip", -6.36, -1.58, 4.19, 1.23, -.063), t("t11", -4.04, -1.34, .957, .704, .017), t("t8", -7.99, -1.036, .72, .54, .105), t("t1", -11.25, -1.993, 1.73, 1.045, -.032), t("grape", -.5, -1.093, 2.184, .78, -.079), t("t7", 4.172, -.795, 1.158, .546, .014), t("m1", 10.11, -.711, .685, .59, -.009), s("roller", -5.978, -1.472, 3.667, 1.509, .081), s("m6", -4.562, -1.496, .811, .736, .094), s("t12", -10.777, -1.71, 1.983, 1.193, -.127), s("t3", -2.854, -1.228, 1.521, .91, .065), s("navy", 2.596, -.858, 1.817, .637, .053), s("t4", 10.188, -.777, .694, .47, -.02), x("t6", -9.041, -1.84, 1.645, .99, -.11), x("t9", -8.736, -1.093, .789, .611, .033), x("blaze", -6.473, -1.537, 1.686, 1.187, .09), x("t10", -4.026, -1.829, 1.655, 1.17, .071), x("t2", -4.044, -.999, 1.218, .595, -.045), i("t5", -1.893, -.754, .594, .471, -.016)
}

function Q7(n, o) {
    na(n, o), ea(n, o), sa(n, o), ca(n, o), ra(n, o)
}
const R1 = 5.53,
    Rt = 1.42,
    aa = Math.PI / 2;

function Xe(n, o, t, s, x, i = 0) {
    const l = new G1(t.map(([e, r]) => new U1(e, r))),
        u = new ln(l, {
            depth: x,
            bevelEnabled: !1
        }),
        f = new L0(u, o);
    return f.position.z = s - x, f.userData.uvOffset = [i, .113], n.add(f), f
}
const zc = (n, o) => [n * Math.cos(o), R1 + n * Math.sin(o)],
    sn = (n, o = 0, t = Math.PI, s = 32) => Array.from({
        length: s + 1
    }, (x, i) => zc(n, o + (t - o) * i / s));

function Pn(n, o, t, s, x, i, l, u, f = 0, e = 0, r = Math.PI, c = 32) {
    return Xe(n, o.mat(t, s), [...sn(x, e, r, c), ...sn(i, r, e, c)], l, u, f)
}

function ia(n, o, {
    plaster: t,
    solid: s,
    rough: x
}) {
    const i = o.rng(414181);
    for (let l = 0; l < 10; l++) {
        const u = -15.75 + 3.5 * l,
            f = l === 4,
            e = l === 9,
            r = new t1;
        r.rotation.y = aa, r.position.set(-14.5, 0, u), n.add(r);
        const c = [
            [-1.75, 7.85],
            [1.75, 7.85],
            [1.75, R1], ...sn(Rt), [-1.75, R1]
        ];
        Xe(r, o.mat(l % 3 ? "plaster" : "damaged", 15261646), c, 0, .4, i() * 3.8), Pn(r, o, "concrete", 9538426, Rt - .015, Rt + .173, .038, .06, i());
        for (let a = 0; a < 19; a++) {
            if (i() < .09) continue;
            const d = a * Math.PI / 19,
                p = (a + 1) * Math.PI / 19,
                b = a === 9;
            Pn(r, o, a % 7 === 0 ? "plaster" : "paint", b ? 12038039 : 14274488, Rt - .017 - (b ? .046 : 0), Rt + .171 + (b ? .079 : 0), .057 + (b ? .047 : i() * .025), .085, i() * 3, d + .002, p - .002, 4)
        }
        if (Pn(r, o, "paint", 12035462, Rt + .15, Rt + .19, .091, .132), e) {
            Xe(r, o.mat("brick", 9535862), sn(Rt), -.147, .23, i() * 1.8);
            const a = t(-14.7, R1 * .5, u, .4, R1, 3.5, 3, l === 0 ? "damaged" : "plaster");
            a.userData.chart = [0], x(-14.45, R1 - .046, u, .1, .092, 2.77);
            for (let d = -1; d <= 1; d += 2) x(-14.454, 3.1, u + d * 1.35, .1, 4.87, .094);
            continue
        }
        for (const a of [-1, 1]) {
            if (f && a === 1) continue;
            const d = t(-14.7, R1 * .5, u + a * (1.75 - .165), .4, R1, .33, 3, l % 2 ? "plaster" : "damaged");
            d.userData.chart = [0, a > 0 ? 5 : 4]
        }
        if (f) da(r, o, i);
        else {
            const a = s(l === 1 ? "brick" : "plaster", 14209473, -14.7, .69, u, .4, 1.38, 2.84, l === 1 ? 0 : 4);
            a.userData.chart = [0], x(-14.663, 1.439, u, .548, .123, 2.856), o.box(n, "paint", 13747373, -14.39, 1.427, u, .034, .057, 2.893), Bn(r, o, {
                x: 0,
                y: (R1 + 1.5) / 2,
                z: -.22,
                yaw: 0,
                width: 2.84,
                height: R1 - 1.5,
                cols: 5,
                rows: 7,
                seed: 83531 + l,
                loss: [.66, .48, .37, .31, 0, .41, .29, .26, .27, 0][l],
                bent: l === 5 || l === 1
            }), (l === 2 || l === 8) && la(r, o, i, l), (l === 3 || l === 6) && ua(r, o, i, l)
        }
        fa(r, o, i, l)
    }
    for (let l = -5; l <= 5; l++) {
        const u = l * 3.5,
            f = t(-14.385, 3.91, u, .23, 7.82, .52, 3, l % 2 ? "paint" : "plaster");
        f.userData.pillar = !0, f.userData.chart = [0, 4, 5], o.block(-14.385, u, .23, .52), o.box(n, "concrete", 13617075, -14.33, .142, u, .36, .284, .661);
        for (const [e, r, c, a] of [
                [.28, .071, .392, .715],
                [5.41, .2, .39, .61],
                [5.54, .07, .416, .729],
                [7.28, .36, .451, .694]
            ]) {
            const d = s("paint", 12171429, -14.5 + c * .5, e, u, c, r, a);
            d.userData.chart = [0, 2, 3, 4, 5]
        }
        for (const e of [-1, 1]) {
            const r = o.box(n, "paint", 12298646, -14.268, 4.23, u + .206 * e, .044, 2.1, .048);
            r.userData.uvOffset = [i(), i()]
        }
        if (l !== 5) {
            const e = o.box(n, "concrete", 11445908, -14.393, 7.604, u + 1.75, .214, .155, 3.504);
            e.userData.uvOffset = [l, .2], o.box(n, "paint", 11705204, -14.37, 7.494, u + 1.75, .27, .059, 3.5)
        }
    }
}

function fa(n, o, t, s) {
    const x = s % 2 ? 6771002 : 5985093,
        i = (l, u) => [...zc(l, u), -.218];
    Pn(n, o, "rust", 9925977, 1.36, 1.426, -.175, .107), Pn(n, o, "iron", x, .593, .627, -.188, .068);
    for (let l = 0; l <= 8; l++) {
        const u = l * Math.PI / 8;
        o.rod(n, "iron", x, i(.067, u), i(Rt, u), l === 4 ? .029 : .019, 6), l > 0 && o.rod(n, "rust", 8084032, i(1.34, u), i(1.425, u), .032)
    }
    o.rod(n, "iron", 6967101, [0, R1, -.28], [0, R1, -.151], .103, 16);
    for (let l = 0; l < 8; l++) {
        if (t() < .47) continue;
        const u = l * Math.PI / 8,
            f = (l + 1) * Math.PI / 8,
            e = [...sn(.61, u, f, 5), ...sn(1.38, f, u, 5)],
            r = new $2(new G1(e.map(d => new U1(...d)))),
            c = r.attributes.uv;
        for (let d = 0; d < c.count; d++) c.setXY(d, (c.getX(d) + 1.4) / 2.8, (c.getY(d) - R1) / 1.44);
        const a = new L0(r, o.mat("pane", 12037514, {
            map: "/surface/glass.webp",
            side: 2,
            transparent: !0,
            depthWrite: !1,
            roughness: .31
        }));
        a.position.z = -.212, a.renderOrder = 5, a.userData.noShadow = a.userData.noBake = !0, n.add(a)
    }
}

function la(n, o, t, s) {
    const x = s === 2 ? 5 : 8,
        i = s === 2 ? -1 : 1;
    for (let u = 0; u < x; u++) {
        const f = .125 + t() * .106,
            e = 2.35 + t() * .58,
            r = 1.71 + u * .196,
            c = i * (1.49 - e / 2);
        if (u === 2 && s === 8) continue;
        const a = o.box(n, "wood", u % 3 ? 11244926 : 7430734, c, r, -.289 - u * .002, e, f, .032);
        a.rotation.z = (t() - .5) * .11 + .056 * i, a.userData.uvOffset = [t(), t()];
        for (const d of [-.84, .84]) {
            const p = r + (d - c) * Math.tan(a.rotation.z);
            o.rod(n, "rust", 9203274, [d, p, -.348], [d, p, -.268], .009, 7)
        }
    }
    const l = o.box(n, "wood", 8218708, -.14, 2.19, -.346, 2.96, .14, .043);
    l.rotation.z = -.47 * i
}

function ua(n, o, t, s) {
    const i = (R1 - 1.5) * 2 / 7,
        l = new t1;
    l.position.set((s === 3 ? -1 : 1) * .852, 1.5 + 5 * i / 2, -.146), l.rotation.x = s === 3 ? -.52 : -.224, l.rotation.z = s === 3 ? -.06 : .01, n.add(l);
    for (const u of [-1, 1]) o.box(l, "rust", 9400657, 1.136 * .5 * u, -i * .5, 0, .031, i, .046), o.box(l, "iron", 5325106, 0, u === -1 ? -i : 0, 0, 1.136, .039, .036), o.rod(l, "iron", 7953205, [1.136 * .5 * u, -.073, -.044], [1.136 * .5 * u, .073, -.044], .026);
    o.box(l, "iron", 6771770, 0, -i * .5, 0, 1.136, .022, .031), o.box(l, "iron", 5064766, 0, -i * .5, 0, .022, i, .031);
    for (let u = 0; u < 2; u++) {
        const f = o.box(l, "rust", 9597530, .041 * u, -i, .061, .019, .046, .09);
        f.rotation.x = t() * .09
    }
}

function da(n, o, t) {
    const {
        min: s,
        max: x,
        abs: i,
        sin: l,
        cos: u,
        floor: f
    } = Math, e = o.rng(7460386), r = (U, R) => U + (R - U) * e(), c = U => U[f(e() * U.length)], a = .0846, d = [], p = [];

    function b(U) {
        const R = t(),
            F = t(),
            N = t(),
            _ = t(),
            Z = t() - .5,
            W = t() - .5,
            G = t() - .5;
        return {
            width: U,
            depth: R,
            shade: F,
            face: N,
            height: _,
            yaw: Z,
            lean: W,
            fall: G,
            u: t(),
            v: t()
        }
    }
    for (let U = 0; U < 65; U++) {
        const R = i(.043 + a * U - 2.27),
            F = x(0, f((R - .25) * 1.13 + t() * .93)),
            N = [];
        for (let _ = 0; _ < s(5, F + 1 + (U < 7 ? 3 : 0)); _++) N.push(b(_ === 0 && U % 2 ? .109 : .209 + t() * .034));
        if (d.push(N), U < 17) {
            const _ = [];
            for (let Z = 0; Z < f((18 - U) * .37 + t() * 1.27); Z++) _.push(b(Z === 0 && U % 2 ? .126 : .252));
            _.length && p.push(_)
        }
    }
    const h = o.mat("kilnClay", 16777215, {
            map: "/art/breach-clay.webp",
            normalMap: "/art/breach-clay-n.webp",
            repeat: !0,
            size: .36,
            roughness: .92,
            bump: .84
        }),
        m = [15327434, 13745068, 15244931, 12030073, 14075052, 13346714, 16175284, 12889510];

    function w(U, R, F = 0) {
        const N = [],
            _ = [],
            Z = [],
            W = new I0,
            G = new o0,
            H = new o0,
            r0 = new o0;
        let M0 = 0,
            n0 = 0;

        function V0(i0, u0 = 0, T0 = 0) {
            W.setHex(i0), M0 = u0, n0 = T0
        }

        function l0(i0, u0, T0, b0 = 1, X0 = 1) {
            G.fromArray(i0), H.fromArray(u0).sub(G), r0.fromArray(T0).sub(G);
            const s0 = H.cross(r0);
            if (s0.lengthSq() < 1e-17) return;
            const w0 = i(s0.x),
                R0 = i(s0.y),
                G0 = i(s0.z),
                b1 = w0 > x(R0, G0) ? 2 : 0,
                L1 = R0 > x(w0, G0) ? 2 : 1;
            for (const X1 of b0 > 0 ? [i0, u0, T0] : [i0, T0, u0]) {
                N.push(X1[0], X1[1], X1[2]), _.push(M0 + X1[b1], n0 + X1[L1]);
                const j1 = (X1[3] ?? 1) * X0;
                Z.push(j1 * W.r, j1 * W.g, j1 * W.b)
            }
        }

        function s1(i0, u0, T0, b0, X0 = 1, s0 = 1) {
            l0(i0, u0, T0, X0, s0), l0(T0, b0, i0, X0, s0)
        }

        function k() {
            const i0 = new p1;
            for (const [T0, b0, X0] of [
                    ["position", N, 3],
                    ["uv", _, 2],
                    ["color", Z, 3]
                ]) i0.setAttribute(T0, new v0(b0, X0));
            i0.computeVertexNormals();
            const u0 = new L0(i0, R);
            u0.name = U, u0.userData.coating = F, n.add(u0)
        }
        return {
            color: V0,
            triangle: l0,
            quad: s1,
            finish: k
        }
    }
    const g = w("Spalled red clay", h),
        y = w("Lime and aggregate", o.mat("concrete")),
        M = w("Broken render", o.mat("plaster"), 3),
        z = w("Exposed scratch coat", o.mat("screed"));
    y.color(13482656), M.color(15721163), z.color(14337701);

    function v(U, R) {
        const F = R > 0 ? -1.75 : 1.42,
            N = R > 0 ? .286 : .049,
            _ = (k, i0, u0, T0 = 1) => [F + R * k, i0, u0, T0],
            Z = U.map(k => k.reduce((i0, u0) => i0 + u0.width, 0)),
            W = U.length - 1,
            G = Z.map((k, i0) => x(N, k * .68 + (Z[i0 - 1] ?? k) * .16 + (Z[i0 + 1] ?? k) * .16 + r(-.026, .028)));
        for (let k = 1; k <= W; k++) G[k] = s(G[k], G[k - 1] + .139);
        const H = R === 1 ? 5.535 : U.length * a - .005;

        function r0(k) {
            return x(0, s(W, f(k / a)))
        }

        function M0(k) {
            return G[r0(k)]
        }
        let n0;

        function V0(k, i0) {
            const u0 = [],
                T0 = x(N - .013, G[k] - .064),
                b0 = r(-.018, -.012),
                X0 = r(.52, .77);
            u0.push(_(-.009, i0, b0, X0));
            for (const s0 of [0, .16, .29, .48, .72, .84, 1]) {
                const w0 = T0 + r(-.021, .013) - s0 * .044,
                    R0 = b0 + (-.384 - b0) * s0;
                u0.push(_(x(N - .016, w0), i0, R0, s0 === 0 ? X0 : r(.53, .96)))
            }
            if (u0.push(_(-.009, i0, -.384, .77)), n0)
                for (let s0 = 0; s0 < u0.length; s0++) {
                    const w0 = (s0 + 1) % u0.length;
                    y.quad(n0[s0], n0[w0], u0[w0], u0[s0], R)
                } else
                    for (let s0 = 2; s0 < u0.length; s0++) y.triangle(u0[0], u0[s0 - 1], u0[s0], -R);
            n0 = u0
        }
        for (let k = 0; k <= W; k++) V0(k, k ? k * a + .001 : -.008), V0(k, k * a + .042), V0(k, k === W ? H : (k + 1) * a - .003);
        for (let k = 2; k < n0.length; k++) y.triangle(n0[0], n0[k - 1], n0[k], R);

        function l0(k, i0, u0, T0, b0, X0 = !1) {
            const s0 = u0 - i0,
                w0 = .071 + k.height * .006,
                R0 = T0 * a + .042,
                G0 = b0 ? r(-.013, .018) : 0,
                b1 = X0 ? -.117 - k.depth * .017 : -.003 + k.face * .011 + G0 * .38,
                L1 = X0 ? -.392 : b0 ? -.108 - k.depth * .015 : -.045,
                X1 = (b0 ? .038 : .008) * k.fall,
                j1 = b0 ? s(s0 * .27, .045) : .014,
                Q1 = [
                    [r(.002, .012), 0],
                    [.47 * s0, r(-.002, .003)],
                    [s0 - r(.006, j1), r(-.002, .003)],
                    [s0, .006 + r(0, j1 * .46)],
                    [s0 + r(-j1 * .4, .005), w0 * .51],
                    [s0 - r(.001, .006), w0 - .004 - r(.001, j1 * .48)],
                    [s0 - r(.006, j1 * 1.14), w0],
                    [s0 * .43, w0 - r(0, b0 ? .009 : .003)],
                    [r(.004, .015), w0],
                    [0, w0 - r(.006, .016)],
                    [0, r(.004, .01)]
                ],
                r1 = m[f(k.shade * m.length)];
            g.color(r1, .36 * k.u, .36 * k.v);
            const $1 = [],
                pt = [],
                ct = [],
                pn = r(.73, 1.08);
            for (const [F0, n1] of Q1) {
                const Y0 = F0 / s0,
                    J1 = n1 / w0 - .5,
                    l1 = b1 + .008 * (k.yaw * J1 + k.lean * (Y0 - .5)),
                    q1 = r(.0015, .0067),
                    bt = i0 + F0 + J1 * X1 * Y0,
                    zt = R0 + J1 * w0 + (Y0 - .5) * k.fall * .019;
                $1.push(_(bt + q1 * (1 - 2 * Y0), zt - 2 * q1 * J1, l1 + r(-.001, .001), pn * r(.76, 1))), pt.push(_(bt, zt, l1 - q1 * 1.2, pn * r(.69, 1.03)));
                const Eo = b0 ? Y0 * Y0 * r(-.035, .025) : .001;
                ct.push(_(bt + Eo, zt + r(-.003, .003), L1 + r(-.007, .003), b0 ? .88 : .43))
            }
            const W2 = _(i0 + s0 * .5, R0, b1 - 6e-4, pn);
            for (let F0 = 0; F0 < $1.length; F0++) {
                const n1 = (F0 + 1) % $1.length;
                g.triangle(W2, $1[F0], $1[n1], R), g.quad($1[F0], pt[F0], pt[n1], $1[n1], R, r(.84, 1.17)), (!b0 || F0 < 2 || F0 > 5) && g.quad(pt[F0], ct[F0], ct[n1], pt[n1], R, .79)
            }
            if (!b0) return;
            let to = pt;
            for (let F0 = 1; F0 <= 4; F0++) {
                const n1 = F0 === 4 ? ct : [];
                if (F0 < 4)
                    for (let Y0 = 2; Y0 <= 6; Y0++) {
                        const J1 = F0 * .25,
                            l1 = pt[Y0],
                            q1 = ct[Y0],
                            bt = r(-.027, .023) * R,
                            zt = r(-.005, .005);
                        n1[Y0] = [l1[0] + J1 * (q1[0] - l1[0]) + bt, l1[1] + J1 * (q1[1] - l1[1]) + zt, l1[2] + J1 * (q1[2] - l1[2]) + r(-.004, .004), r(.62, 1.11)]
                    }
                for (let Y0 = 2; Y0 < 6; Y0++) g.quad(to[Y0], n1[Y0], n1[Y0 + 1], to[Y0 + 1], R, r(.81, 1.19));
                F0 > 1 && (g.triangle(pt[2], n1[2], to[2], R, .86), g.triangle(pt[6], to[6], n1[6], R, .87)), to = n1
            }
            const Bo = _(i0 + s0 * .5, R0, L1, .71);
            for (let F0 = 0; F0 < ct.length; F0++) g.triangle(Bo, ct[F0], ct[(F0 + 1) % ct.length], -R)
        }
        for (const [k, i0] of U.entries()) {
            const u0 = G[k];
            let T0 = 0;
            for (let b0 = 0; b0 < i0.length; b0++) {
                const X0 = i0[b0],
                    s0 = b0 === i0.length - 1 || u0 - T0 - X0.width < .083,
                    w0 = s0 ? u0 : T0 + X0.width;
                if (w0 > N - .058 && (l0(X0, T0 + .004, w0 - .004, k, s0), s0 && l0(X0, x(0, w0 - .216), w0 + r(-.045, .027), k, !0, !0)), s0) break;
                T0 = w0
            }
        }
        for (let k = 1; k < U.length; k++) {
            const i0 = s(G[k - 1], G[k]) - .061;
            if (i0 < N) continue;
            const u0 = k * a;
            let T0;
            for (let b0 = N - .037; b0 < i0; b0 += r(.019, .046)) {
                const X0 = r(.004, .011),
                    s0 = r(-.011, -.003),
                    w0 = r(-.005, .009),
                    R0 = [_(b0, u0 + s0, -.024, .5), _(b0, u0 + s0, w0 - .003, .74), _(b0, u0 + r(-.003, .003), w0, r(.8, 1.06)), _(b0, u0 + X0, w0 - .004, .83), _(b0, u0 + X0, -.024, .6)];
                if (T0)
                    for (let G0 = 1; G0 < R0.length; G0++) y.quad(T0[G0 - 1], R0[G0 - 1], R0[G0], T0[G0], R);
                T0 = R0
            }
        }

        function s1(k, i0, u0) {
            const T0 = Math.ceil((i0 - k) / .021),
                b0 = R > 0 ? .21 : -.017;
            let X0;
            for (let s0 = 0; s0 <= T0; s0++) {
                const w0 = k + s0 * (i0 - k) / T0,
                    R0 = u0(w0) + .016 * l(w0 * 34) + .014 * l(w0 * 67) + r(-.017, .017),
                    G0 = s(M0(w0), M0(w0 + .021), M0(w0 - .021)) - .032,
                    b1 = x(b0 + .032, s(R0, G0)),
                    L1 = b1 - r(.005, .023),
                    X1 = .031 + .0029 * l(w0 * 18) + r(-.001, .002),
                    j1 = r(.012, .019),
                    Q1 = [_(b0, w0, .026, .87), _(L1 - .005, w0, X1, .95), _(L1, w0, X1 - .005, .72), _(L1 + r(-.004, .005), w0, j1, .7), _(b1, w0, j1 - .002, .96), _(b1 + r(-.013, .018), w0, -.012, .73), _(b1 - .002, w0, -.043, .55)];
                if (X0)
                    for (let r1 = 0; r1 < Q1.length - 1; r1++)(r1 < 2 ? M : z).quad(X0[r1], X0[r1 + 1], Q1[r1 + 1], Q1[r1], R);
                if (!s0 || s0 === T0) {
                    const r1 = _(b0, w0, -.041);
                    for (let $1 = 1; $1 < Q1.length; $1++) z.triangle(r1, Q1[$1 - 1], Q1[$1], s0 ? R : -R)
                }
                X0 = Q1
            }
        }
        return R > 0 ? (s1(-.011, .841, k => .36 + .38 * x(0, 1.07 - k * 1.43) + .079 * l(16 * k) + .12 * l(k * 8 + .4)), s1(.83, 3.456, k => .296 + .054 * l(7 * k) + .066 * u(10 * k + .15)), s1(3.45, 5.547, k => .31 + .24 * (k - 3.45) + .106 * l(8 * k) + .046 * u(19 * k))) : s1(-.012, H - .034, k => .083 + .49 * x(0, 1.18 - k) + .096 * l(11 * k) + .061 * u(28 * k)), k => F + R * M0(k)
    }
    const A = v(d, 1),
        j = v(p, -1);
    for (const U of [y, g, M, z]) U.finish();
    const S = [12886666, 9598302, 11636598, 12621947],
        T = () => o.mat("rust", c(S));

    function V(U, R, F, N = T(), _ = 6) {
        const Z = new o1(U.map(V0 => new o0(...V0))),
            W = new Et(Z, F, R, _),
            G = W.attributes.uv,
            H = Z.getLength(),
            r0 = e(),
            M0 = e();
        for (let V0 = 0; V0 < G.count; V0++) G.setXY(V0, r0 + G.getX(V0) * H * 2, M0 + G.getY(V0) * R * 8);
        const n0 = new L0(W, N);
        return R < .006 && (n0.userData.noBake = !0), n.add(n0), Z
    }

    function I(U, R, F, N) {
        const _ = new o0(...U),
            Z = new o0(...R),
            W = _.clone().lerp(Z, .5),
            G = Z.sub(_),
            H = o.box(n, "rust", c(S), W.x, W.y, W.z, F, G.length() + .008, N);
        H.quaternion.setFromUnitVectors(new o0(0, 1, 0), G.normalize()), H.userData.uvOffset = [e(), e()];
        const r0 = o.box(n, "iron", 7694421, 0, 0, N * .46, F + .017, H.geometry.parameters.height, .006);
        H.add(r0), r0.userData.uvOffset = [e(), e()]
    }
    o.box(n, "iron", 4931891, 0, 5.51, -.186, 2.94, .09, .07), o.box(n, "rust", 12031095, 0, 5.481, -.142, 2.94, .017, .022);
    const D = [
            [],
            []
        ],
        L = [];
    for (let U = 0; U < 6; U++) {
        const R = t() * 1.53 + .62,
            F = t() - .5,
            N = t() - .5;
        L.push([t(), t()]);
        const _ = -1.42 + .568 * U,
            Z = [_, 5.525, -.187],
            W = [_ + N * .045, 4.83 + _ * .078, -.186],
            G = [_ + N * .17, 4.12 - _ * .265, -.191 + F * .138];
        D[0].push(W), D[1].push(G), I(Z, W, .021, .051), U !== 3 && I(W, G, .019, .049);
        const H = U === 3 ? W : G,
            r0 = U === 3 ? .475 : .074 + x(0, R - (5.53 - H[1])),
            M0 = [H[0] + N * .48 * r0, H[1] - r0, H[2] + F * r0 * .52];
        I(H, M0, .017, .039);
        const n0 = o.rod(n, "iron", 6967877, [W[0], W[1], W[2]], [W[0], W[1], W[2] + .042], .012, 8);
        n0.userData.uvOffset = [e(), e()]
    }
    for (const U of D)
        for (let R = 1; R < U.length; R++) I(U[R - 1], U[R], .023, .047);

    function P(U, R, F, N, _) {
        const Z = U === 1 ? A(R) : j(R),
            W = ([n0, V0, l0]) => [Z + U * n0, R + V0, F + l0],
            G = [
                [-.157, 0, 0],
                [-.041, 0, 0], ...N
            ].map(W),
            H = V(G, _, 21, T(), 8);
        for (let n0 = .24; n0 < .96; n0 += .026 / H.getLength()) {
            const V0 = H.getPointAt(n0),
                l0 = H.getPointAt(n0 + .004);
            o.rod(n, "rust", c(S), V0.toArray(), l0.toArray(), _ + .0017, 6).userData.noBake = !0
        }
        const r0 = H.getPointAt(1),
            M0 = o.rod(n, "iron", 10253912, H.getPointAt(.989).toArray(), r0.toArray(), _ * 1.03, 7);
        return M0.userData.uvOffset = [e(), e()], H
    }
    const Y = P(-1, a * 9, -.094, [
            [.13, .004, .012],
            [.259, -.034, .09],
            [.39, -.051, .15],
            [.55, .007, .21]
        ], .011),
        X = P(-1, a * 12, -.22, [
            [.098, .013, .017],
            [.255, .047, .021],
            [.324, .031, .083],
            [.461, -.072, .174]
        ], .0083);
    P(-1, a * 7, -.31, [
        [.11, .005, .014],
        [.147, .052, .041],
        [.151, .103, .08]
    ], .0078);
    const $ = P(1, a * 6, -.12, [
        [.083, .002, .003],
        [.165, .071, .089],
        [.168, .126, .093],
        [.145, .162, .113]
    ], .009);
    P(1, a * 10, -.23, [
        [.091, -.011, .005],
        [.198, -.013, .018],
        [.259, -.098, .033]
    ], .007), P(1, a * 47, -.136, [
        [.114, .022, .005],
        [.233, .002, .088],
        [.28, -.091, .23]
    ], .009);
    const E = (U, R) => U.getPointAt(R).toArray(),
        B = E(Y, .43),
        q = E(X, .66);
    V([q, [q[0] + .018, q[1] + .044, q[2]],
        [q[0] + .007, q[1] + .047, q[2] - .032],
        [q[0] - .009, q[1] - .115, q[2] - .03],
        [B[0] - .018, B[1] + .024, B[2]], B, [B[0] + .097, B[1] - .07, B[2] + .026],
        [B[0] + .093, B[1] - .14, B[2] + .112],
        [B[0] - .095, B[1] - .159, B[2] + .164],
        [B[0] - .19, B[1] - .271, B[2] + .214]
    ], .0033, 42);
    const C = E($, .52);
    V([C, [C[0] + .042, C[1] + .062, C[2] + .004],
        [C[0] + .098, C[1] + .042, C[2] + .027],
        [C[0] + .059, C[1] - .009, C[2] + .044],
        [C[0], C[1] - .015, C[2] - .006],
        [C[0] - .095, C[1] - .121, C[2] + .127]
    ], .0031, 24)
}

function xa(n, o) {
    const t = o.rng(13697290),
        s = (u, f, e, r, c, a, d, p, b = 0) => {
            const h = o.box(n, u, f, e, r, c, a, d, p);
            return Object.assign(h.userData, {
                coating: b,
                chart: !0,
                uvOffset: [t() * 4, t() * 3]
            }), h
        };
    return {
        solid: s,
        beam: (u, f, e, r, c, a) => s("ceiling", 15263200, u, f, e, r, c, a),
        rough: (u, f, e, r, c, a) => s("concrete", 15724004, u, f, e, r, c, a),
        plaster: (u, f, e, r, c, a, d = 1, p = "plaster", b = 15920870) => s(p, b, u, f, e, r, c, a, d)
    }
}

function J7(n, o) {
    const t = xa(n, o),
        {
            plaster: s,
            beam: x,
            solid: i,
            rough: l
        } = t,
        u = Math.PI / 2;
    for (const [f, e, r, c, a = 0] of [
            [-14.695, 0, .39, 35],
            [5.65, 0, .3, 35, -.2],
            [-4.5, -17.7, 20.8, .4],
            [-4.5, 17.7, 20.8, .4],
            [8.2, 0, 4.78, 21.6, -.2]
        ]) o.box(n, "concrete", 9468777, f, (a - 2.94) / 2, e, r, 2.94 + a, c);
    for (const f of [-14, 14]) o.box(n, "concrete", 9468777, 5.65, -.1, f, .3, .2, 6.6);
    o.box(n, "concrete", 9468777, 10.45, -.1, 0, .29, .2, 21.6);
    for (const f of [-10.65, 10.65]) o.box(n, "concrete", 9468777, 8.05, -.1, f, 4.51, .2, .3);
    ia(n, o, t);
    for (const f of [-1, 1]) {
        const e = f === -1 ? 4 : 5,
            r = f < 0 ? [
                [-14.9, -7.5],
                [-5.3, 5.9]
            ] : [
                [-14.9, 5.9]
            ];
        for (const [c, a] of r) {
            const d = (c + a) * .5,
                p = a - c,
                b = s(d, 3.91, 17.7 * f, p, 7.82, .4, 3, "damaged");
            b.userData.chart = f < 0 ? [0, 1, 4, 5] : [e], b.userData.density = 22, b.userData.uvOffset[1] = .44;
            const h = i("concrete", 9996405, d, .073, 17.473 * f, p, .146, .054);
            h.userData.chart = [e], o.block(d, 17.7 * f, p, .4)
        }
        if (f < 0) {
            const c = s(-6.4, 5.135, -17.7, 2.2, 5.37, .4, 3, "damaged");
            c.userData.chart = [3, 4, 5]
        }
        for (let c = 0; c < 32; c++) {
            const a = (c + .5) / 16 - 1,
                d = 3.4 * (1 - a * a) + .21,
                p = s(-4.5 + a * 10, 7.82 + d * .5, 17.7 * f, .625, d, .4, 0, "ceiling");
            p.userData.chart = [e], p.userData.uvOffset = [c * .625, 0]
        }
    }
    ba(n, o);
    for (const [f, e] of [
            [-12.75, 9.5],
            [-3.5, 5],
            [3.5, 5],
            [12.75, 9.5]
        ]) {
        const r = s(5.65, 2.66, f, .3, 5.32, e, 1, Math.abs(f) < 5 ? "damaged" : "plaster");
        r.userData.uvOffset = [f * .76 + .3, 2.99], r.userData.chart = [0, 1, 4, 5], o.block(5.65, f, .3, e)
    }
    for (const f of [-7, 0, 7]) s(5.65, 3.9, f, .3, 2.84, 2, 1, "plaster"), A2(n, o, 5.65, f, 2, -u, f + 24);
    pa(n, o, t), x(8.15, 3.575, 0, 5.02, .25, 21.67).userData.chart = [3];
    for (const f of [-10.65, 10.65]) s(8.2, 1.725, f, 4.8, 3.45, .3, 2, "plaster");
    for (const f of [-3.5, 3.5]) {
        for (const [e, r] of [
                [6.325, 1.05],
                [9.325, 1.95]
            ]) s(e, 1.725, f, r, 3.45, .3, 2, "paint"), o.block(e, f, r, .3);
        s(7.6, 2.965, f, 1.5, .97, .3, 0, "paint"), A2(n, o, 7.6, f, 1.5, 0, f * 4 + 77)
    }
    for (const f of [-7, 0, 7]) {
        s(10.45, .455, f, .3, .91, 7, 2), s(10.45, 3.225, f, .3, .45, 7, 0, "ceiling");
        for (const e of [-1, 1]) s(10.45, 1.955, f + e * 2.64, .3, 2.09, 1.72, 2, "paint");
        l(10.45, .95, f, .42, .08, 3.56), Bn(n, o, {
            x: 10.49,
            y: 1.995,
            z: f,
            yaw: -u,
            width: 3.56,
            height: 2.01,
            cols: 6,
            rows: 4,
            seed: 170 + f * 5,
            loss: f === 0 ? .12 : .29
        }), x(8.05, 3.356, f, 4.5, .188, .18)
    }
    o.block(10.45, 0, .3, 21.6);
    for (const f of [-10.65, 10.65]) o.block(8.2, f, 4.8, .3);
    o.block(-14.69, 0, .38, 35.6)
}

function pa(n, o, {
    plaster: t,
    rough: s
}) {
    const x = o.rng(271121);

    function i(l, u, f, e) {
        const r = t(5.65, (f + e) * .5, l, .3, e - f, u, 1, "plaster");
        return r.userData.chart = [1, 2, 3, 4, 5], r
    }
    i(0, 35, 7.68, 7.82);
    for (let l = 0; l < 10; l++) {
        const u = (l + .5) * 3.5 - 17.5,
            f = l === 0 || l === 8,
            e = l === 0 ? 2.45 : f ? 2.63 : 2.68,
            r = l === 0 ? 5.6 : f ? 5.95 : l === 9 ? 6.86 : 7.23,
            c = l === 0 ? u - .1 : u;
        for (const a of [-1, 1]) {
            const d = c + a * e * .5,
                p = u + 1.75 * a;
            i((d + p) * .5, Math.abs(p - d), 5.32, 7.68);
            const b = o.box(n, "paint", 12038039, 5.488, (r + 7.68) * .5, d + .038 * a, .047, 7.68 - r, .084);
            b.userData.uvOffset = [x(), x()]
        }
        if (i(c, e, 5.32, r), s(5.641, r - .045, c, .436, .089, e + .13), o.box(n, "iron", 7825491, 5.487, r - .057, c, .055, .039, e + .207), Bn(n, o, {
                x: 5.687,
                y: (r + 7.68) * .5,
                z: c,
                yaw: -Math.PI * .5,
                width: e,
                height: 7.68 - r,
                cols: 5,
                rows: f ? 4 : l === 9 ? 2 : 1,
                seed: 89138 + l * 7,
                loss: .21 + x() * .31
            }), l === 2 || l === 5 || l === 9) {
            const a = o.box(n, "wood", 9006677, 5.552, r + .23, u, .041, .148, 2.91);
            a.rotation.x = -.077 + x() * .22
        }
    }
}

function ba(n, o) {
    const l = o.box(n, "plaster", 16777215, -6.32, 6.49, -17.438, 11.32, 4.62, .13);
    l.material = o.mat("dolphins", 16777215, {
        map: "/surface/mosaic.webp",
        roughness: .43
    }), l.geometry = l.geometry.clone();
    const u = l.geometry.attributes.uv;
    for (let a = 16; a < 20; a++) u.setXY(a, u.getX(a) / 11.32, u.getY(a) / 4.62);
    Object.assign(l.userData, {
        chart: [4],
        density: 26
    });
    for (const a of [-1, 1]) {
        const d = -6.32 + a * 5.776,
            p = 6.49 + a * (4.62 * .5 + .106);
        o.box(n, "paint", 12037018, d, 6.49, -17.416, .226, 4.62 + .44, .174), o.box(n, "paint", 15656919, -6.32, p, -17.39, 11.32 + .07, .206, .224);
        for (const b of [-.08, .056]) o.box(n, "lagoon", 7505280, d + a * b, 6.49, -17.306, .024, 4.62 + .38, .045), o.box(n, "paint", 13155227, -6.32, p + a * b, -17.252, 11.32 + .4, .045, .072);
        for (const b of [-1, 1]) {
            const h = 6.49 + b * 2.415;
            o.box(n, "concrete", 15523271, d, h, -17.3, .288, .281, .172), o.box(n, "paint", 9600074, d, h, -17.2, .174, .174, .038).rotation.z = Math.PI / 4, o.rod(n, "iron", 6647907, [d, h, -17.185], [d, h, -17.158], .065, 8)
        }
    }
    for (const a of [-12.24, -.39]) {
        o.block(a, -17.32, .37, .31), o.box(n, "plaster", 13024177, a, 4.375, -17.39, .24, 8.75, .22);
        const d = o.box(n, "concrete", 15457224, a, 3.98, -17.265, .39, .255, .32);
        d.userData.chart = !0;
        for (const p of [.23, .37, 4.17, 8.588]) o.box(n, "paint", 15261646, a, p, -17.32, .37, .111, .31)
    }
    const f = new t1;
    f.position.set(-6.4, 0, -17.481), n.add(f);
    const e = o.rng(390401),
        r = (a, d, p, b, h, m, w, g) => o.box(f, a, d, p, b, h, m, w, g);
    r("iron", 3616811, 0, 2.79, 0, 2.19 + .1, .66, .059);
    for (const a of [-1, 1]) {
        const d = a * .535,
            p = a * 1.072,
            b = new t1;
        b.position.set(p, 0, .002), b.rotation.y = a * (a < 0 ? 1.32 : 1.518), f.add(b);
        const h = (g, y, M, z, v, A, j, S) => o.box(b, g, y, M - p, z, v, A, j, S),
            m = d - p,
            w = b.rotation.y;
        o.block(-6.4 + p + m * Math.cos(w) + .074 * Math.sin(w), -17.479 - m * Math.sin(w) + .074 * Math.cos(w), 1.08, .17, w), h("wood", 4742237, d, 1.21, .041, 1.06, 2.4, .08);
        for (let g = 0; g < 9; g++) {
            const y = d - .465 + g * .116,
                M = h("wood", e() > .15 ? 7440512 : 8547156, y, 1.19, .084, .114, 2.33, .034);
            M.userData.uvOffset = [e(), e()];
            const z = M.geometry.clone(),
                v = z.getAttribute("uv");
            for (let A = 0; A < v.count; A++) v.setXY(A, v.getY(A), v.getX(A));
            M.geometry = z
        }
        for (const g of [1.32, .19, 2.29]) h("paint", 7504251, d, g, -.021, 1.06, .139, .058);
        for (const g of [-.47, .47]) h("paint", 6256753, d + g, 1.2, -.009, .122, 2.37, .061);
        for (const g of [.143, 1.019, 1.186, 2.287]) {
            h("paint", 6386027, d, g, .127, 1.05, .121, .043);
            for (const y of [-.35, .35]) o.rod(b, "rust", 12159333, [d + y - p, g, .145], [d + y - p, g, .16], .009, 8)
        }
        for (const g of [-.46, .46]) h("paint", 6648165, d + g, 1.22, .119, .122, 2.39, .041);
        for (const g of [.24, 1.28, 2.14]) h("iron", 4995626, d + a * .39, g, .159, .299, .045, .021);
        r("paint", 14866118, a * 1.164, 1.588, .13, .154, 3.176, .246), h("iron", 5654842, a * .102, 1.19, .17, .09, .278, .066), o.rod(b, "metal", 9334863, [a * .102 - p, 1.239, .16], [a * .102 - p, 1.239, .245], .021), o.rod(b, "metal", 10848601, [a * .102 - p, 1.239, .245], [a * .252 - p, 1.2, .245], .017, 10)
    }
    r("glass", 5328711, 0, 2.8, .041, 2.21, .55, .033);
    for (let a = -5; a <= 5; a++) r("iron", 5787459, a * .204, 2.78, .082, .021, .55, .037);
    r("paint", 9668470, 0, 3.148, .125, 2.52, .184, .302), r("iron", 7363135, 0, 2.469, .104, 2.26, .105, .17);
    for (const a of [-1, 1]) r("iron", 7172452, a * 1.077, 1.236, -.188, .044, 2.47, .447), r("paint", 9739917, a * 1.134, 1.26, -.429, .133, 2.52, .052);
    r("iron", 6449497, 0, 2.437, -.32, 2.36, .055, .22), r("metal", 9732961, 0, .008, -.205, 2.2, .016, .456)
}

function A2(n, o, t, s, x, i, l) {
    const u = new t1;
    u.position.set(t, 0, s), u.rotation.y = i, n.add(u);
    const f = o.rng(l),
        e = (r, c, a, d, p, b, h = 6054744) => o.box(u, "iron", h, r, c, a, d, p, b);
    for (const r of [-1, 1]) {
        e(r * (x / 2 - .022), 1.24, 0, .044, 2.48, .315), e(0, 2.459, r * .134, x, .042, .044);
        for (const c of [-1, 1]) {
            e(r * (x / 2 + .011), 1.27, .161 * c, .091, 2.54, .022), e(r * (x / 2 - .026), 1.24, .175 * c, .012, 2.47, .012, 4474942), r === 1 && e(0, 2.5, .161 * c, x, .077, .022);
            for (const a of [.23, 1.08, 2.12]) o.rod(u, "rust", 13478820, [r * (x * .5 - .028), a, .184 * c], [r * (x * .5 - .028), a + .113, .184 * c], .011)
        }
        for (let c = 0; c < 5; c++) {
            const a = .12 + f() * 2.2;
            e(r * (x / 2 + .018), a, .173, .013, .024, .004, 5324855)
        }
    }
    e(0, .006, 0, x, .012, .31, 7630436), e(0, 2.444, 0, x, .026, .32)
}

function K7(n, o) {
    const t = o.rng(961712);

    function s(f, e, r, c, a, d, p, b, h = 0, m = null) {
        const w = o.box(n, f, e, r, c, a, d, p, b);
        return Object.assign(w.userData, {
            coating: h,
            chart: m,
            uvOffset: [t() * 3, t() * 3]
        }), w
    }

    function x(f, e, r, c, a = 0, d = 4.05, p = .2) {
        const b = f === "x",
            h = (r + c) * .5,
            m = b ? h : e,
            w = b ? e : h,
            g = b ? c - r : p,
            y = b ? p : c - r,
            M = b && m < -3.88 || e <= -9 && !b || e === -3.8 && w < -24.59 && !b,
            z = s(M ? "lagoon" : "plaster", 15196629, m, (a + d) * .5, w, g, d - a, y, M ? 8 : 1, [0, 1, 3, 4, 5]);
        if (z.userData.density = 19, a === 0) {
            o.block(m, w, g, y);
            for (const v of [-1, 1]) {
                const A = v * (p * .5 + .011);
                s(M ? "lagoon" : "paint", M ? 5404533 : 10196094, b ? m : m + A, .058, b ? w + A : w, b ? g : .023, .117, b ? .023 : y)
            }
        }
    }

    function i(f, e, r, c, a) {
        const d = f === "x",
            p = e < 0 ? 1 : -1;
        let b = r;
        for (const [h, m, w, g] of a) {
            x(f, e, b, h, 0, 4.05, .34), x(f, e, h, m, 0, w, .34), x(f, e, h, m, g, 4.05, .34);
            const y = m - h,
                M = (h + m) * .5;
            s("concrete", 13747373, d ? M : e + .026 * p, w - .052, d ? e + .026 * p : M, d ? y + .17 : .459, .102, d ? .459 : y + .17, 0, [2]), Bn(n, o, {
                x: d ? M : e - .026 * p,
                z: d ? e - .026 * p : M,
                y: (w + g) * .5,
                yaw: d ? 0 : Math.PI * .5 * p,
                width: y,
                height: g - w,
                cols: 6,
                rows: Math.round((g - w) * 2.5),
                loss: .19 + .31 * t(),
                seed: 18851 + (t() * 17210 | 0)
            });
            for (const z of [-1, 1]) {
                const v = M + z * (y * .5 + .042);
                s("paint", 11118746, d ? v : e + .198 * p, (g + w) * .5, d ? e + .198 * p : v, d ? .085 : .047, g - w, d ? .047 : .085)
            }
            b = m
        }
        x(f, e, b, c, 0, 4.05, .34)
    }
    i("z", -14.67, -31.5, -17.9, [
        [-30.86, -28.34, 2.03, 3.62],
        [-26, -23.48, 2.03, 3.62],
        [-20.96, -18.48, 2.03, 3.62]
    ]), i("z", 5.67, -31.5, -17.9, [
        [-21.08, -18.56, 2.46, 3.56]
    ]), i("x", -31.67, -14.84, -3.61, []), x("x", -31.67, -3.61, -2.16, 2.35, 4.05, .34), i("x", -31.67, -2.16, 5.84, [
        [-1.85, 1.3, 2.73, 3.72]
    ]), r4(n, o);
    for (const f of [-9, -3.8]) {
        for (const [e, r] of [
                [-31.5, -29.98],
                [-28.38, -24.6],
                [-24.6, -22.15],
                [-20.45, -17.9]
            ]) x("z", f, e, r);
        for (const [e, r] of [
                [-29.98, -28.38],
                [-22.15, -20.45]
            ]) x("z", f, e, r, 2.48), A2(n, o, f, (e + r) * .5, r - e, Math.PI * .5, t() * 63105)
    }
    for (const [f, e] of [
            [-8.9, -7.22],
            [-5.58, -3.9],
            [-3.7, 2.26],
            [4.11, 5.5]
        ]) x("x", -24.6, f, e);
    for (const [f, e] of [
            [-7.22, -5.58],
            [2.26, 4.11]
        ]) x("x", -24.6, f, e, 2.48), A2(n, o, (f + e) * .5, -24.6, e - f, 0, t() * 26231);
    const l = (f, e, r, c, a) => {
        const d = s(a ? "ivory" : "deck", 13881285, (f + e) / 2, -.085, (r + c) / 2, e - f, .17, c - r, a ? 9 : 0, [2]);
        Object.assign(d.userData, {
            density: 25,
            wet: 1
        })
    };
    l(-14.55, -9, -31.5, -17.9, !0), l(-9, -3.8, -31.5, -24.6, !0), l(-9, -3.8, -24.6, -17.9), l(-3.8, 5.54, -31.5, -17.9);
    const u = (f, e, r, c) => {
        const a = s("ceiling", 12496805, (f + e) * .5, 4.194, (r + c) * .5, e - f, .288, c - r, 0, [3]);
        a.userData.density = 15
    };
    u(-14.84, -9, -31.84, -17.9), u(-3.8, 5.84, -31.84, -17.9);
    for (const [f, e, r, c, a, d] of [
            [-7.75, -5.1, -21.08, -19.35, -24.6, -17.9],
            [-6.93, -6, -28.33, -27.92, -31.84, -24.6]
        ]) {
        u(-9, -3.8, a, r), u(-9, -3.8, c, d), u(-9, f, r, c), u(e, -3.8, r, c);
        for (const h of [f, e]) s("concrete", 11972263, h, 4.31, (r + c) * .5, .117, .59, c - r + .16);
        for (const h of [r, c]) s("concrete", 13155500, (f + e) * .5, 4.31, h, e - f, .59, .109);
        const p = e - f > 1,
            b = Bn(n, o, {
                x: (f + e) * .5,
                y: 4.54,
                z: (r + c) * .5,
                yaw: 0,
                width: e - f,
                height: c - r,
                cols: p ? 6 : 3,
                rows: p ? 4 : 1,
                loss: p ? .39 : .82,
                seed: p ? 1826 : 3552
            });
        b.rotation.x = Math.PI * .5;
        for (const h of [f, e])
            for (let m = 0; m < 7; m++) {
                const w = r + t() * (c - r),
                    g = o.rod(n, "rust", 11708051, [h, 4.06, w], [h + .07 * t(), 3.98 - t() * .185, w + .04 * t()], .005 + t() * .009, 6);
                g.userData.noBake = !0
            }
    }
}
const {
    sin: K,
    cos: S0,
    abs: Gt,
    min: xt,
    max: Gn,
    sqrt: u3,
    PI: A0,
    exp: Pt,
    atan2: vc,
    hypot: Ac
} = Math, K0 = 2 * A0, $t = (n, o = 0, t = 1) => Gn(o, xt(t, n)), Tt = n => new o0(n[0], n[1], n[2]), T1 = (n, o) => [n[0] + o[0], n[1] + o[1], n[2] + o[2]], Lt = (n, o, t) => n + (o - n) * t, S2 = (n, o, t) => {
    const s = $t((t - n) / (o - n));
    return s * s * (3 - 2 * s)
};

function Sc(n, o, t = 0, s = 0, x = 0, i = 0) {
    return o.position.set(t, s, x), o.rotation.y = i, n.add(o), o
}
const x0 = (n, ...o) => Sc(n, new t1, ...o),
    xn = (n, o, t, ...s) => Sc(n, new L0(t, o), ...s);

function ha(n) {
    const {
        mat: o
    } = n, t = (s, x, i, l, u, f = !1) => {
        const e = "/art/poolprops-" + (f ? "numerals" : "surfaces");
        return o("poolprops-" + s, x, {
            map: e + ".webp",
            normalMap: e + "-n.webp",
            side: 2,
            roughness: i,
            metalness: l,
            bump: u
        })
    };
    return {
        ...n,
        chipped: o("poolprops-rust", 15263191, {
            map: "/art/poolprops-rust.webp",
            normalMap: "/art/poolprops-rust-n.webp",
            size: .74,
            repeat: !0,
            roughness: .58,
            metalness: .37,
            bump: 1.04,
            side: 2
        }),
        nickel: t("nickel", 15265274, .34, .74, .57),
        enamel: t("enamel", 13753040, .64, .27, .87),
        stucco: t("stucco", 14342090, .89, 0, .91),
        fabric: t("canvas", 15255216, .85, 0, .56),
        ticket: o("poolprops-tickets", 16777215, {
            map: "/art/poolprops-tickets.webp",
            roughness: .89,
            side: 2
        }),
        number: t("mosaic", 15987437, .45, .04, .72, !0),
        bronze: o("metal", 8941122),
        worn: o("rust", 12359032),
        trim: o("tile", 2839141, {
            side: 2
        }),
        twine: o("fabric", 13086084, {
            side: 2
        }),
        chalk: o("fabric", 13289137, {
            side: 2
        }),
        tread: o("iron", 3422777),
        iron: o("iron", 10460819)
    }
}
const ns = (n, o, t, s = .012) => [.5 * ((n & 1) + s + (1 - 2 * s) * $t(o)), 1 - .5 * ((n >> 1) + s + (1 - 2 * s) * $t(t))],
    es = n => ({
        "poolprops-enamel": 0,
        "poolprops-stucco": 1,
        "poolprops-nickel": 2,
        "poolprops-canvas": 3
    })[n.name];

function R2(n, o, t, s = 0, x = 0) {
    const i = es(n);
    if (i === void 0) return (f, e) => [f * o + s, (1 - e) * t + x];
    const l = xt(.995, o),
        u = xt(.995, t);
    return (f, e) => ns(i, (1 - l) * s + l * f, (1 - u) * x + u * e)
}

function z1(n, o, t, s, x, i = (u, f) => [u, 1 - f], l = !1) {
    const u = [],
        f = [],
        e = [],
        r = [],
        c = [];
    for (let d = 0; d <= s; d++)
        for (let p = 0; p <= t; p++) {
            const b = p / t,
                h = d / s,
                [m, w, g, y, M] = x(b, h, p, d);
            if (u.push(m, w, g), f.push(...i(b, h, p, d)), y && r.push(...y), M && c.push(...M), p === t || d === s) continue;
            const z = d * (t + 1) + p,
                v = z + t + 1;
            l ? e.push(z, z + 1, v, v, z + 1, v + 1) : e.push(z, v, z + 1, v, v + 1, z + 1)
        }
    const a = new p1;
    return a.setAttribute("position", new v0(u, 3)), a.setAttribute("uv", new v0(f, 2)), a.setIndex(e), r.length && a.setAttribute("color", new v0(r, 3)), c.length ? a.setAttribute("normal", new v0(c, 3)) : a.computeVertexNormals(), xn(n, o, a)
}

function ma(n) {
    const o = [Tt(n[0])];
    for (let t = 1; t < n.length - 1; t++) {
        const s = Tt(n[t]),
            x = n[t][3];
        if (!x) {
            o.push(s);
            continue
        }
        const i = s.clone().sub(Tt(n[t - 1])),
            l = Tt(n[t + 1]).sub(s),
            u = .484 * xt(i.length(), l.length());
        i.normalize(), l.normalize();
        const f = Math.acos($t(i.dot(l), -1, 1));
        if (f < .012 || f > 3.13) {
            o.push(s);
            continue
        }
        const e = i.clone().cross(l).normalize(),
            r = Math.tan(f / 2),
            c = xt(u, x * r),
            a = s.clone().addScaledVector(i, -c),
            d = a.clone().addScaledVector(e.clone().cross(i), c / r);
        a.sub(d);
        const p = Gn(3, Math.ceil(f * 4.3));
        for (let b = 0; b <= p; b++) o.push(a.clone().applyAxisAngle(e, f * b / p).add(d))
    }
    return o.push(Tt(n.at(-1))), o
}

function m0(n, o, t, s, x = {}) {
    const {
        sides: i = 9,
        tidal: l = !1,
        phase: u = 0,
        tint: f
    } = x, e = ma(t), r = [], c = new Sn;
    let a = 0;
    for (let b = 0; b < e.length; b++) {
        const h = e[b];
        b && (a += h.distanceTo(e[b - 1]));
        const m = e[xt(e.length - 1, b + 1)].clone().sub(e[Gn(0, b - 1)]).normalize(),
            w = r[b - 1],
            g = w ? w.axis.clone().applyQuaternion(c.setFromUnitVectors(w.tangent, m)) : m.clone().cross(new o0(0, Gt(m.y) > .93 ? 0 : 1, Gt(m.y) > .93 ? 1 : 0)).normalize(),
            y = m.clone().cross(g);
        r.push({
            point: h,
            tangent: m,
            axis: g,
            side: y,
            length: a
        })
    }
    const d = K0 * s,
        p = R2(o, d * 1.52, es(o) === void 0 ? a * 1.1 : xt(1, a * 1.4), .49 + .44 * S0(u), .5 + .41 * K(u));
    return z1(n, o, i, e.length - 1, (b, h, m, w) => {
        const g = r[w],
            y = g.axis.clone().multiplyScalar(S0(K0 * b)).addScaledVector(g.side, K(K0 * b)),
            M = g.point.y,
            z = K(23 * M + u + K0 * b * 2) * S0(51 * M + K0 * b * 3 + u),
            v = l ? Pt(-((M + .14 + .013 * z) ** 2) * 429) : 0,
            A = l ? Pt(-((M - .023) ** 2) * 471) : 0,
            j = $t((v * .97 + A * .77) * (.94 + .33 * z)),
            S = l ? 1 - .4 * S2(-.21, -.91, M) : 1,
            T = f ? f(b, h, M) : [(1 - .32 * j) * S, (1 - .81 * j) * S, (1 - .945 * j) * S],
            V = s * (1 + j * (.12 + .05 * z));
        return [...g.point.clone().addScaledVector(y, V).toArray(), T, y.toArray()]
    }, (b, h, m, w) => p(b, 1 - r[w].length / a), !0)
}

function ss(n, o, t, s, x = 0) {
    const {
        uv: i
    } = n.attributes, l = R2(o, t, s, .51 + .46 * S0(x), .5 + .47 * K(x));
    for (let u = 0; u < i.count; u++) i.setXY(u, ...l(i.getX(u), 1 - i.getY(u)));
    return n
}

function D0(n, o, t, s, x, i, l, u = 12, f = i) {
    const e = ss(new on(f, i, l, u), o, K0 * i, l, t + x),
        {
            normal: r,
            position: c,
            uv: a
        } = e.attributes,
        d = Gn(f, i),
        p = R2(o, 2 * d, 2 * d, .38, .54);
    for (let b = 0; b < c.count; b++) Gt(r.getY(b)) < .99999 || a.setXY(b, ...p(.5 + .5 * c.getX(b) / d, .5 + .5 * c.getZ(b) / d));
    return xn(n, o, e, t, s, x)
}

function mt(n, o, t, s, x, i, l, u = 32, f = 7) {
    const e = new Bt(i, l, f, u);
    return xn(n, o, ss(e, o, K0 * i, K0 * l), t, s, x)
}

function lt(n, o, t, s, x = {}) {
    const {
        bevel: i = .004,
        holes: l = [],
        phase: u = 0
    } = x, f = g => g.map(y => new U1(...y)), e = new G1(f(t));
    for (const g of l) e.holes.push(new P3(f(g)));
    const r = new ln(e, {
        depth: s - 2 * i,
        bevelEnabled: i > 0,
        bevelThickness: i,
        bevelSize: i,
        bevelSegments: 1,
        steps: 1
    });
    r.translate(0, 0, -s * .5 + i), r.computeBoundingBox();
    const {
        min: c,
        max: a
    } = r.boundingBox, {
        position: d,
        normal: p,
        uv: b
    } = r.attributes, h = es(o), m = .46 + .42 * S0(u), w = .48 + .43 * K(u);
    for (let g = 0; g < d.count; g++) {
        const y = d.getX(g),
            M = d.getY(g),
            z = d.getZ(g),
            v = Gt(p.getX(g)),
            A = Gt(p.getY(g)),
            j = Gt(p.getZ(g)),
            S = v > A && v > j,
            T = !S && A > j,
            V = S ? z : y,
            I = T ? z : M,
            D = S ? c.z : c.x,
            L = T ? c.z : c.y,
            P = (S ? a.z : a.x) - D,
            Y = (T ? a.z : a.y) - L;
        if (h === void 0) b.setXY(g, V + u * .31, I + u * .76);
        else {
            const X = xt(1, P * 1.21),
                $ = xt(1, Y * 1.21);
            b.setXY(g, ...ns(h, (V - D) / P * X + (1 - X) * m, (1 - (I - L) / Y) * $ + (1 - $) * w))
        }
    }
    return xn(n, o, r)
}

function j2(n, o, t) {
    const s = n * .5,
        x = o * .5;
    return [
        [-s + t, -x],
        [s - t, -x],
        [s, -x + t],
        [s, x - t],
        [s - t, x],
        [-s + t, x],
        [-s, x - t],
        [-s, -x + t]
    ]
}

function Q0(n, o, t, s, x, i, l, u, f = .005, e = 0, r) {
    const c = lt(n, o, r || j2(i, u, xt(i, u) * .045), l, {
        bevel: f,
        phase: e
    });
    return c.position.set(t, s, x), c.rotation.x = -A0 / 2, c
}

function cn(n, o, t, s, x, i = .022, l = !0) {
    const u = x0(n, t, s, x);
    if (D0(u, o.worn, 0, .006, 0, i * 3.13, .012, 12, i * 2.9), D0(u, o.nickel, 0, .019, 0, i * 2.73, .014, 14, i * 1.81), D0(u, o.worn, 0, .035, 0, i * 1.39, .025, 11, i * 1.24), l)
        for (let f = 0; f < 3; f++) {
            const e = K0 * f / 3 + .413;
            D0(u, o.iron, i * 2.39 * S0(e), .024, i * 2.39 * K(e), .0067, .011, 6)
        }
    return u
}

function ga(n, o, t, s, x) {
    const i = t < -6 ? 1 : -1,
        l = x0(n, t, 0, s, i * A0 * .5),
        u = s < 0,
        f = u ? 7 : 3,
        e = -(.22 + f * .286),
        r = x === 1,
        c = .272,
        a = c * 2,
        d = (b, h) => .204 + (r && h === 1 ? .132 * S2(-.32, -1.7, b) : 0),
        p = (b, h) => h * c + (r && h === 1 ? .041 * S2(-.41, -1.3, b) : 0);
    for (const b of [-1, 1]) {
        const h = c * b,
            m = r && b === 1 ? -.059 : 0,
            w = x * 2 + b * .934;
        cn(l, o, h, 0, -.489, .022);
        const g = .817 + m + .033 * K(.74 * x);
        m0(l, o.chipped, [
            [h, .019, -.489],
            [h, .085, -.489],
            [h, .311, -.489],
            [h, g, -.489, .192],
            [h + m, g - .17, .204, .243],
            [h, .195, .204],
            [h, .092, .204]
        ], .0235, {
            sides: 13,
            tidal: !0,
            phase: w
        }), D0(l, o.worn, h, .091, .204, .026, .016, 12);
        const y = [.092, .058, .02, -.05, -.105, -.134, -.156, -.192, -.22, -.28, -.38, -.58];
        for (let v = 0; v < f - 2; v++) y.push(-.661 - v * .286);
        const M = [p(e, b), e, d(e, b), .116];
        m0(l, o.nickel, [...y.map(v => [p(v, b), v, d(v, b)]), M, [M[0], e, .02]], .0225, {
            sides: 11,
            tidal: !0,
            phase: w
        });
        const z = x0(l, M[0], e, .002);
        if (z.rotation.x = A0 * .5, D0(z, o.tread, 0, .016, 0, .047, .034, 12, .037), D0(z, o.worn, 0, .037, 0, .035, .01, 12), u) {
            const v = x0(l, h, -.93, .001);
            v.rotation.x = A0 * .5, cn(v, o, 0, 0, 0, .018, !1), D0(v, o.worn, 0, .12, 0, .013, .19, 8)
        }
    }
    for (let b = 0; b < f; b++) {
        if (r && b === 4) continue;
        const h = -.279 - b * .286,
            m = p(h, 1) - c,
            w = d(h, 1) - .204,
            g = x0(l, m * .5, h, .204 + w * .5, -vc(w, a + m)),
            y = a + m;
        r && b === 3 && (g.rotation.z = -.194), x === 2 && b === 2 && (g.rotation.x = .251), Q0(g, b === 0 ? o.worn : o.nickel, 0, 0, 0, y, .031, .091, .004, b);
        for (let M = -2; M <= 2; M++)(b * 3 + M + x) % 13 !== 0 && o.box(g, "iron", M % 2 ? 5656387 : 3422518, 0, .016, M * .014, y - .083, .005, .006);
        for (const M of [-1, 1]) {
            const z = r && b === 3 && M === 1 ? .054 : 0,
                v = M * y / 2;
            D0(g, o.worn, v, z, 0, .029, .053, 9);
            const A = x0(g, v, z, .031);
            A.rotation.x = A0 / 2, D0(A, o.bronze, 0, 0, 0, .011, .012, 6)
        }
    }
    o.block(t - .176 * i, s, .683, .658), o.block(t + .143 * i, s, .349, .66, 0, -3.2, -.25)
}

function wa(n, o) {
    for (const t of [-1, 1]) {
        const s = -6.5 + t * 2.452,
            x = x0(n, s, 0, 12.5),
            i = t > 0 ? .032 : 0,
            l = [
                [0, .027, .441],
                [0, .108, .441],
                [0, .923, .441, .16],
                [0, .923, .119, .149],
                [0, .428, -.941],
                [i, .123, -1.584],
                [i, -.071, -1.992, .18],
                [i, -.071, -2.337, .18],
                [i, -.31, -2.337],
                [0, -.93, -2.337],
                [0, -1.111, -2.337]
            ];
        m0(x, o.chipped, l, .027, {
            sides: 14,
            phase: 2.41 * t
        });
        const u = [.017, -.64, -1.178];
        m0(x, o.nickel, [u, [.009, -.319, -1.178],
            [0, .308, -1.178]
        ], .019, {
            sides: 10,
            tidal: !0
        });
        for (const [f, e, r] of [
                [0, 0, .441], u, [0, -1.12, -2.337]
            ]) cn(x, o, f, e, r, .025);
        for (const [f, e, r] of [
                [0, .09, .441],
                [0, -1.029, -2.337],
                [.013, -.558, -1.178]
            ]) D0(x, o.worn, f, e, r, .032, .029, 12);
        o.block(s, 11.548, .118, 2.914, 0, -3.2, 3.9)
    }
}

function $e(n, o, t, s, x, i, l, u) {
    for (let f = 0; f < u; f++) {
        const e = (f + .45) / u,
            r = t + e * i,
            c = l * (.73 + .24 * K(f * 3.86)),
            a = .027 * K(17 * e + 4);
        m0(n, o.worn, [
            [r, s, x - .097],
            [r + .006, s, x + .055, .017],
            [r + a, s - c, x + .071, .032],
            [r - .02 + a, s - c * .9, x - .071]
        ], .0062, {
            sides: 5
        })
    }
    m0(n, o.worn, [
        [t - .041, s - .014, x],
        [t + .163 * i, s - .019, x + .037],
        [t + .64 * i, s - l * .71, x + .062],
        [t + i, s - .028, x + .03]
    ], .008, {
        sides: 6
    })
}

function ya(n, o) {
    const t = o.rng(93314);
    for (const [s, x] of [-10.25, -7.75, -5.25, -2.75].entries()) {
        const i = s === 0 ? -.024 : 0,
            l = x0(n, x, 0, -12.861, i),
            u = s === 2;
        o.block(x, -12.861, .674, .69, i), Q0(l, o.stucco, 0, .045, -.017, .586, .09, .563, .011, s + 1), Q0(l, o.trim, 0, .095, -.016, .512, .018, .49, .0018, s);
        const f = lt(l, o.stucco, j2(.444, .431, .028), .446, {
            bevel: .008,
            phase: s * 1.98
        });
        f.rotation.x = -A0 / 2, f.position.y = .32;
        for (const h of [0, 1, -1, 2]) {
            const m = x0(l, 0, 0, 0, h * A0 / 2),
                w = .384,
                g = .382,
                y = Gt(h) === 1 ? .234 : .228,
                M = s === 1 && h === 1,
                z = z1(m, o.number, 6, 6, (v, A) => [(v - .5) * w, .313 + (.5 - A) * g, y + 2e-4 * S0(7 * v + 6 * A)], (v, A) => ns(s, v, A, .006));
            M && (z.rotation.z = .047);
            for (const v of [-1, 1]) o.box(m, "concrete", 9867655, v * (.5 * w + .005), .313, y - .003, .011, g + .022, .014), o.box(m, "concrete", 12297868, 0, .313 + v * (.5 * g + .005), y - .003, w, .011, .014)
        }
        const e = x0(l, 0, .578, .021);
        e.rotation.x = .076, u && (e.rotation.z = -.071, e.rotation.y = .108);
        const r = u ? [
            [-.278, -.346],
            [.034, -.347],
            [.087, -.277],
            [.143, -.288],
            [.162, -.218],
            [.265, -.202],
            [.262, -.167],
            [.325, -.148],
            [.325, .294],
            [.297, .349],
            [-.293, .349],
            [-.325, .311],
            [-.325, -.286]
        ] : [
            [-.289, -.345],
            [.198, -.345],
            [.249, -.329],
            [.263, -.346],
            [.295, -.343],
            [.321, -.312],
            [.321, .305],
            [.284, .344],
            [-.296, .344],
            [-.322, .304],
            [-.322, -.312]
        ];
        Q0(e, o.stucco, 0, 0, 0, .645, .102, .69, .006, 2.1 * s, r);
        const c = r.map(([h, m]) => [h * .974, m * .973]);
        Q0(e, o.enamel, 0, .058, 0, .629, .016, .674, .002, 2.85 * s, c);
        for (let h = 0; h < 11; h++) {
            if ((s * 3 + h * 8) % 19 === 0) continue;
            const m = (h - 5) * .056,
                w = u && h > 7 ? .329 + (.25 - .075 * (h - 7)) : .544,
                g = u && h > 7 ? w / 2 - .272 : 0;
            o.box(e, "concrete", 12234133, g, .067, m, w, .005, .012 + t() * .007)
        }
        u && $e(e, o, .089, .009, .267, .218, .063, 3);
        const a = s === 3;
        for (const h of [-1, 1]) {
            const m = x0(l, h * .243, .492, .243);
            m.rotation.z = A0 / 2, D0(m, o.worn, 0, 0, 0, .038, .061, 10), D0(m, o.bronze, 0, -h * .036, 0, .018, .015, 6)
        }
        const d = a ? -.141 : .136;
        m0(l, a ? o.worn : o.nickel, [
            [-.245, .493, .241],
            [-.246, .495, .498, .054],
            [-.248, .135, .509, .071],
            [.251, d, .498, .073],
            [.251, a ? .224 : .494, .489, .071],
            [.251, a ? .249 : .493, a ? .413 : .244]
        ], .0162, {
            sides: 9,
            phase: 1.04 * s
        });
        const p = vc(d - .136, .496),
            b = x0(l, 0, (d + .136) / 2, .503);
        b.rotation.z = p + A0 / 2, D0(b, o.tread, 0, 0, 0, .019, .286, 10);
        for (const h of [-1, 1]) D0(b, o.worn, 0, h * .148, 0, .021, .012, 9);
        for (let h = 0; h < (u ? 19 : 5); h++) {
            const m = (t() - .5) * .79,
                w = -.302 - t() * .311,
                g = .013 + t() * .051,
                y = o.box(l, "concrete", h % 3 ? 12102548 : 8222827, m, .004, w, g, .009, g * .59, t() * A0);
            y.rotation.x = .113 * t()
        }
    }
}

function Fo(n, o, t, s, x, i = .014, l = []) {
    const u = e => e.map(([r, c]) => [-r, c]),
        f = lt(n, o, u(t), x, {
            bevel: i,
            holes: l.map(u)
        });
    return f.position.x = s, f.rotation.y = A0 / 2, f
}

function re(n, o, t, s, x = 0) {
    const i = x0(n),
        l = (c, a) => [t[c][0], a, t[c][1]],
        u = (c, a) => l(c, a + (t[c][2] || 0)),
        f = [l(0, 0)],
        e = t.length - 1;
    for (let c = 0; c < t.length; c++) {
        const a = u(c, s);
        a.push(.093), f.push(a)
    }
    f.push(l(e, 0)), m0(i, o.chipped, f, .019, {
        sides: 9,
        phase: x
    });
    const r = [];
    for (let c = 0; c <= e; c++) r.push([...u(c, s * .532), .066]);
    m0(i, o.worn, r, .012, {
        sides: 7,
        phase: x
    });
    for (let c = 0; c <= e; c++) {
        const [a, , d] = l(c, 0);
        if (c > 0 && c < e && m0(i, o.chipped, [l(c, 0), u(c, s)], .017, {
                sides: 8,
                phase: x + c
            }), D0(i, o.worn, a, .013, d, .042, .024, 8, .029), !c) continue;
        const [p, b] = t[c - 1], [h, m] = t[c], w = Math.round(Ac(p - h, b - m) / .142);
        if (!(w < 2))
            for (let g = 1; g < w; g++) {
                const y = c * 17 + g * 31 + Math.floor(x * 719);
                if (y % 13 === 0 || y % 29 === 0) continue;
                const M = g / w,
                    z = Lt(p, h, M),
                    v = Lt(b, m, M),
                    A = s + Lt(t[c - 1][2] || 0, t[c][2] || 0, M),
                    j = y % 19 === 0;
                m0(i, o.worn, [
                    [z, 0, v],
                    [z + (j ? .057 : .005) * K(y), A * .51, v + (j ? .068 : .005) * S0(y)],
                    [z + (j ? .037 : 0), A - (j ? .283 : 0), v]
                ], .0065, {
                    sides: 5,
                    phase: y
                })
            }
    }
}

function d3(n, o, t, s, x, i, l) {
    const u = i - x,
        f = x0(n, t, x, s),
        e = .285,
        r = l;
    for (const a of [-1, 1]) {
        const d = a * e;
        m0(f, o.chipped, [
            [d, .01, -r],
            [d, u, 0],
            [d, u + .842, .016, .132],
            [d, u + .842, .508, .117],
            [d, u, .532]
        ], .0225, {
            sides: 11,
            phase: 7.31 * a
        }), cn(f, o, d, 0, -r, .022), cn(f, o, d, u, .532, .022, !1);
        for (const p of [.271, u - .23]) D0(f, o.worn, d, p, -r * (1 - p / u), .028, .051, 9)
    }
    const c = Math.round(u / .28);
    for (let a = 1; a <= c; a++) {
        const d = u * a / c - .071,
            p = -r * (1 - d / u);
        if (i < 4 && a === 5) m0(f, o.worn, [
            [-e, d, p],
            [-.147, d - .047, p],
            [.091, d - .321, p + .147]
        ], .014, {
            sides: 7
        });
        else {
            const h = x0(f, 0, d, p);
            h.rotation.x = -.043 - .117 * K(a * 7), Q0(h, a % 3 ? o.worn : o.chipped, 0, 0, 0, .574, .027, .093, .003, a);
            for (const m of [-1, 1]) o.box(h, "iron", 4670524, 0, .015, m * .019, .49, .006, .007)
        }
    }
}

function x3(n, o, t, s, x, i) {
    const l = x0(n, t, s, x);
    o.box(l, "tile", 2312531, 0, 0, 0, .323, .151, .02);
    const f = i ? [
            [.01, .01],
            [.08, .01],
            [.096, .026],
            [.096, .069],
            [.081, .084],
            [.034, .084],
            [.034, .104],
            [.096, .104],
            [.096, .125],
            [.011, .125],
            [.011, .063],
            [.071, .063],
            [.071, .032],
            [.01, .032]
        ] : [
            [.01, .01],
            [.081, .01],
            [.096, .027],
            [.096, .056],
            [.085, .067],
            [.096, .079],
            [.096, .112],
            [.083, .125],
            [.01, .125],
            [.01, .105],
            [.07, .105],
            [.07, .079],
            [.029, .079],
            [.029, .057],
            [.07, .057],
            [.07, .032],
            [.01, .032]
        ],
        e = [
            [0, 0],
            [.019, 0],
            [.019, .063],
            [.046, .018],
            [.07, .063],
            [.07, 0],
            [.092, 0],
            [.092, .1],
            [.071, .1],
            [.046, .056],
            [.022, .1],
            [0, .1]
        ],
        r = o.mat("paint", 15391434, {
            side: 2
        });
    lt(l, r, f, .012, {
        bevel: .001
    }).position.set(-.121, -.069, .013), lt(l, r, e, .012, {
        bevel: .001
    }).position.set(.013, -.058, .013);
    for (const c of [-1, 1]) o.rod(l, "metal", 9792068, [c * .141, 0, .009], [c * .141, 0, .016], .006, 6)
}

function Ma(n, o) {
    const x = x0(n, -9, 0, -13.88);
    o.block(-9, -13.88, 1.61, 1.698), o.block(-9 - .648, -13.88 - 1.359, .727, .791);
    const i = o.mat("paint", 15262936, {
            side: 2
        }),
        l = o.mat("concrete", 12037788, {
            side: 2
        }),
        u = o.mat("tile", 3958119, {
            side: 2
        }),
        f = [
            [-.781, -.651],
            [-.642, -.814],
            [.467, -.815],
            [.52, -.782],
            [.55, -.789],
            [.631, -.736],
            [.718, -.72],
            [.787, -.599],
            [.807, .624],
            [.65, .793],
            [-.62, .793],
            [-.793, .608]
        ];
    Q0(x, o.stucco, 0, .09, 0, 1.6, .18, 1.61, .011, 4, f), Q0(x, u, 0, .192, .02, 1.411, .033, 1.43, .004), Q0(x, i, 0, .254, .017, 1.351, .09, 1.38, .011);
    const e = [
            [-.543, .274],
            [-.509, .429],
            [-.276, 1.843],
            [-.289, 2.019],
            [-.342, 2.138],
            [-.435, 2.245],
            [-.566, 2.35],
            [-.738, 2.422],
            [-.968, 2.473],
            [-.968, 2.613],
            [1.777, 2.613],
            [1.777, 2.478],
            [1.547, 2.447],
            [1.345, 2.387],
            [1.179, 2.3],
            [1.026, 2.17],
            [.91, 2.005],
            [.818, 1.814],
            [.75, 1.587],
            [.582, .668],
            [.587, .527],
            [.632, .373],
            [.684, .274]
        ],
        r = [
            [-.035, 2.64],
            [.198, 4.156],
            [.182, 4.295],
            [.137, 4.419],
            [.067, 4.52],
            [-.075, 4.624],
            [-.244, 4.657],
            [-.244, 4.739],
            [3.332, 4.743],
            [3.332, 4.65],
            [2.364, 4.614],
            [2.075, 4.561],
            [1.841, 4.479],
            [1.611, 4.341],
            [1.4, 4.132],
            [1.243, 3.911],
            [1.131, 3.683],
            [1.053, 3.406],
            [.927, 2.65]
        ],
        c = [];
    for (let w = 0; w < 32; w++) {
        const g = K0 * w / 32;
        c.push([.134 + .191 * S0(g) + .082 * K(g), 1.31 + .679 * K(g)])
    }
    Fo(x, i, e, 0, 1.11, .023, [c]), Fo(x, i, r, .166, 1.015, .026);
    for (const w of [-1, 1]) {
        const g = w * .552,
            y = [
                [-.451, .279],
                [-.131, 2.292],
                [-.137, 2.412],
                [-.194, 2.541],
                [-.076, 2.547],
                [-.02, 2.432],
                [-.023, 2.267],
                [-.329, .279]
            ];
        Fo(x, o.stucco, y, g, .091, .006);
        const M = x0(x, w * .557, 1.31, .134, A0 * .5);
        M.rotation.order = "YXZ";
        const z = [];
        for (let v = 0; v <= 40; v++) {
            const A = K0 * v / 40;
            z.push([w * .011 - .215 * S0(A) - .082 * K(A), .714 * K(A), 0])
        }
        m0(M, o.worn, z, .013, {
            sides: 6,
            phase: w
        }), Fo(x, o.stucco, [
            [.048, 2.752],
            [.279, 4.321],
            [.414, 4.524],
            [.552, 4.522],
            [.391, 4.301],
            [.163, 2.752]
        ], .167 + w * .504, .077, .009);
        for (const v of [0, .063]) {
            const A = x0(x, .166 + w * .649, 4.795 + v, 1.617);
            o.box(A, "tile", 3166311, 0, 0, 0, .018, .022, 3.655)
        }
    }
    const d = lt(x, l, [
        [-1.535, 2.536],
        [1.641, 2.536],
        [1.641, 2.606],
        [-1.54, 2.606]
    ], .351, {
        bevel: .009
    });
    d.position.z = .918;
    for (const w of [-1, 1]) {
        const g = [
                [.464, 1.678],
                [.642, 1.974],
                [.722, 2.106],
                [.838, 2.239],
                [.99, 2.343],
                [1.148, 2.421],
                [1.354, 2.466],
                [1.571, 2.506],
                [1.571, 2.583],
                [.469, 2.583]
            ],
            y = lt(x, i, g.map(([z, v]) => [z * w, v]), .427, {
                bevel: .008
            });
        y.position.z = .776;
        const M = lt(x, o.stucco, g.map(([z, v]) => [z * w, v]), .143, {
            bevel: .013
        });
        M.position.z = -.109
    }
    const p = [
        [-1.54, -1.337],
        [-1.49, -1.351],
        [-.981, -1.341],
        [-.819, -1.293],
        [-.791, -1.317],
        [-.757, -1.283],
        [-.731, -1.323],
        [-.65, -1.34],
        [1.439, -1.34],
        [1.615, -1.286],
        [1.699, -1.154],
        [1.699, 1.171],
        [1.523, 1.331],
        [-1.471, 1.328],
        [-1.598, 1.218],
        [-1.598, -1.211]
    ];
    Q0(x, o.stucco, 0, 2.68, .371, 3.3, .22, 2.67, .014, 7.143, p), Q0(x, l, .045, 2.789, .365, 3.196, .03, 2.612, .004);
    const b = [
        [-.463, -.991],
        [-.397, -1.042],
        [.037, -1.042],
        [.091, -.975],
        [.139, -.981],
        [.183, -.899],
        [.26, -.931],
        [.279, -.861],
        [.378, -.952],
        [.476, -.931],
        [.476, .985],
        [-.462, .985]
    ];
    Q0(x, o.stucco, -1.083, 2.69, 2.431, .927, .207, 2.058, .009, 1.8, b), Q0(x, o.enamel, -1.083, 2.804, 2.432, .89, .032, 2.014, .003, 1.985, b.map(([w, g]) => [w * .937, g * .972])), Fo(x, i, [
        [1.31, 2.226],
        [1.473, 2.354],
        [1.665, 2.443],
        [1.941, 2.505],
        [3.241, 2.563],
        [3.241, 2.61],
        [1.053, 2.61],
        [1.01, 2.333]
    ], -1.078, .435, .009), $e(x, o, -.955, 2.634, 3.365, .254, .081, 4);
    for (let w = 0; w < 5; w++) {
        const g = w / 5,
            y = [-1.007 + .317 * g, 2.68 + .021 * K(w * 7), 3.397 - .037 * g];
        m0(x, o.worn, [y, T1(y, [.004, -.115, .103]), T1(y, [w * .015 - .037, -.14 - .433 * g, .083])], .0042, {
            sides: 5
        })
    }
    const h = x0(x, 0, 2.795, 0);
    re(h, o, [
        [-.998, -.893],
        [-1.498, -.893],
        [-1.501, .485],
        [-1.505, 1.68, -.076],
        [-1.526, 2.364, -.179]
    ], .913, 3), re(h, o, [
        [-.276, -.904],
        [.732, -.904],
        [1.597, -.871],
        [1.624, .401],
        [1.601, 1.601],
        [.469, 1.621, -.019],
        [-.558, 1.597],
        [-.681, 2.317, -.025]
    ], .913, 2), d3(x, o, -.644, -.985, 0, 2.8, .672), d3(x, o, .396, -.31, 2.79, 4.923, .365);
    const m = [
        [-.641, -1.824],
        [-.431, -1.909],
        [.286, -1.904],
        [.367, -1.86],
        [.401, -1.881],
        [.453, -1.828],
        [.541, -1.856],
        [.639, -1.757],
        [.639, 1.811],
        [.547, 1.902],
        [-.54, 1.902],
        [-.641, 1.814]
    ];
    Q0(x, o.stucco, .166, 4.815, 1.612, 1.278, .206, 3.808, .014, 4.2, m), Q0(x, o.enamel, .166, 4.934, 1.619, 1.218, .044, 3.74, .005, 3.3, m.map(([w, g]) => [w * .951, g * .979]));
    for (const w of [-1, 1]) {
        const g = .166 + .576 * w,
            y = w === 1,
            M = x0(x, 0, 4.946, 0);
        re(M, o, [
            [g, -.178],
            [g, .754],
            [g, 1.623, y ? -.047 : 0],
            [g + (y ? .155 : 0), 2.174, y ? -.346 : -.056]
        ], .811, 8 + w);
        for (let z = 0; z < 8; z++) {
            const v = 4.749 + .013 * K(9 * z),
                A = x0(x, .166 + w * .65, v, .052 + z * .447);
            A.rotation.z = -w * A0 / 2, D0(A, o.worn, 0, 0, 0, .019, .012, 6)
        }
    }
    $e(x, o, .483, 4.812, 3.384, .201, .132, 3), m0(x, o.worn, [
        [.328, 4.95, 3.382],
        [.382, 4.977, 3.518, .037],
        [.433, 4.81, 3.562, .04],
        [.549, 4.478, 3.542],
        [.673, 4.044, 3.617, .09],
        [.638, 3.958, 3.649],
        [.507, 3.941, 3.552]
    ], .008, {
        sides: 6
    }), x3(x, o, .095, 4.809, 3.528, !0), x3(x, o, -1.294, 2.689, 3.476, !1), Ia(x, o)
}

function jc(n, o, t) {
    const s = o.rng(t ? 22103 : 21964),
        x = .297,
        i = A0 / 2,
        l = .348,
        u = .194,
        f = o.twine,
        e = o.mat("concrete", 13408606, {
            side: 2
        }),
        r = o.mat("fabric", 8938808, {
            side: 2
        }),
        c = (a, d, p) => {
            const b = x + p * S0(d) + .003 * S0(a * 7 + d * 3),
                h = .003 * K(5 * a + 2 * d);
            return [b * S0(a), b * K(a), p * K(d) + h]
        };
    z1(n, e, 52, 13, (a, d) => c(a * K0, d * K0, .069), (a, d) => [a * 2.061, d * .531], !0);
    for (let a = 0; a < 4; a++) {
        const d = l + a * i,
            p = d + i,
            b = t && a === 3,
            h = M => b ? .53 * Pt(-((M - .271) ** 2) * 38) * (.84 + .16 * S0(M * 72) + .104 * K(M * 128)) : 0,
            m = (M, z) => {
                const v = Lt(d + u + h(z), p - u, M),
                    A = .0023 * K(7 * v + 3 * z) + .0018 * K(37 * v - 4 * z),
                    j = .013 * h(z) * Pt(-9 * M);
                return c(v, z * K0, .075 + A + j)
            };
        if (z1(n, o.fabric, 14, b ? 34 : 14, m, R2(o.fabric, .68, .863, .5 + .47 * K(4 * a), .46 + .33 * S0(1.7 * a)), !0), b)
            for (let M = 2; M < 19; M++) {
                const z = m(0, M / 34),
                    v = s() * .028 + .012;
                m0(n, M % 2 ? r : f, [z, T1(z, [-v, -.003, .009]), T1(z, [-v * 1.074, -.021, .001])], .0014, {
                    sides: 4
                })
            }
        const w = (M, z) => {
            const v = d + u * 2 * (M - .5) + .011 * K(8 * z + a),
                A = Pt(-(xt(z, 1 - z) ** 2) * 327);
            return c(v, z * K0, .081 + .019 * A - .004 * S0(2 * A0 * M))
        };
        z1(n, o.chalk, 6, 16, w, (M, z) => [M * .147, z * .574], !0);
        for (const M of [0, 1]) {
            const z = [];
            for (let v = 0; v <= 16; v++) z.push(w(M, v / 16));
            m0(n, r, z, .0029, {
                sides: 4
            })
        }
        const g = c(d, 0, .089);
        mt(n, o.worn, g[0], g[1], 0, .018, .0047, 10, 5).rotation.x = .64;
        const y = M => {
            const z = d + M * i,
                v = .387 + (.031 + .024 * K(a * 7)) * K(M * A0);
            return [S0(z) * v, K(z) * v - .054 * K(M * A0), t ? .026 * K(2 * A0 * M) : -.076 * Gn(0, K(M * A0)) ** .45]
        };
        if (!b) m0(n, f, Array.from({
            length: 15
        }, (M, z) => y(z / 14)), .008, {
            sides: 6,
            phase: a
        });
        else {
            const M = y(0),
                z = y(1);
            m0(n, f, [M, T1(M, [.079, -.027, 0]), T1(M, [.136, -.076, .042]), T1(M, [.131, -.167, .032]), T1(M, [.123, -.25, .04])], .008, {
                sides: 6
            }), m0(n, f, [z, T1(z, [.034, -.037, .021]), T1(z, [.035, -.171, .017]), T1(z, [.027, -.34, .011]), T1(z, [.011, -.45, .036]), T1(z, [.048, -.51, .028])], .008, {
                sides: 6
            })
        }
    }
}

function za(n, o) {
    const t = x0(n, -12.479, 0, 8.95, A0 / 2);
    o.block(-12.479, 8.95, .957, 1.445, A0 / 2);
    const s = o.mat("wood", 12030064, {
        side: 2
    });
    for (const f of [-1, 1]) {
        const e = f * .34,
            r = f * .39;
        for (const a of [.66, -.601]) cn(t, o, r, 0, a, .019), D0(t, o.worn, r, .072, a, .023, .052, 9);
        m0(t, o.chipped, [
            [r, .036, .66],
            [e, 1.27, .303],
            [e, 1.998, .137, .127],
            [e, 1.984, -.351, .061],
            [e, 1.732, -.293]
        ], .019, {
            sides: 10,
            phase: 3 * f
        }), m0(t, o.chipped, [
            [r, .036, -.601],
            [e, 1.345, -.327],
            [e, 1.729, -.287, .102],
            [e, 2.351, -.431]
        ], .021, {
            sides: 10,
            phase: 7 * f
        }), m0(t, o.enamel, [
            [r, .35, .581],
            [e, 1.182, -.341],
            [e, 1.276, -.368]
        ], .014, {
            sides: 8,
            phase: f
        }), m0(t, o.worn, [
            [r, .344, -.529],
            [e, 1.189, .294]
        ], .012, {
            sides: 8
        });
        for (const [a, d, p] of [
                [.301, .014, 1.109],
                [1.307, .008, .712],
                [1.68, -.042, .503]
            ]) {
            const b = x0(t, f * (.34 + .048 * $t(1 - a)), a, d);
            b.rotation.x = A0 / 2, D0(b, o.worn, 0, 0, 0, .013, p, 8)
        }
        for (const [a, d] of [
                [.743, .023],
                [1.327, .271],
                [1.716, -.28],
                [2.238, -.408]
            ]) {
            const p = x0(t, f * (.36 + .038 * $t(1 - a)), a, d);
            p.rotation.z = A0 / 2 * f, D0(p, o.worn, 0, 0, 0, .024, .016, 9), D0(p, o.bronze, 0, -.013, 0, .014, .017, 6)
        }
        const c = Q0(t, s, e, 2.014, -.102, .088, .033, .403, .006, f);
        c.rotation.y = .017 * f;
        for (const a of [.016, -.243]) D0(t, o.bronze, e, 2.033, a, .007, .004, 6)
    }
    m0(t, o.worn, [
        [-.38, .331, -.542],
        [.341, 1.279, -.337]
    ], .014, {
        sides: 8
    }), m0(t, o.chipped, [
        [.38, .331, -.542],
        [-.341, 1.279, -.337]
    ], .014, {
        sides: 8
    }), m0(t, o.chipped, [
        [-.34, 2.326, -.426],
        [-.34, 2.391, -.448, .064],
        [.34, 2.391, -.448, .064],
        [.34, 2.326, -.426]
    ], .019, {
        sides: 9
    });
    for (let f = 0; f < 5; f++) {
        const e = .256 + f * .263,
            r = .657 - .288 * e,
            c = .784 - e * .078,
            a = x0(t, 0, e, r);
        f === 1 && (a.rotation.x = .236, a.rotation.z = .091, a.position.y -= .03), Q0(a, f === 3 ? o.enamel : s, 0, 0, 0, c, .034, .136, .004, f * .76), o.box(a, "rust", 11771017, 0, -.023, 0, c, .018, .043);
        for (const d of [-1, 1]) D0(a, o.worn, d * (c / 2 - .029), .019, .013, .008, .005, 7)
    }
    const x = (f, e) => {
        for (let r = 0; r < f; r++) {
            const [c, a, d, p] = e(r), b = x0(t, c, a, d);
            b.rotation.x = p;
            const h = r % 2 ? o.mat("wood", 11635292, {
                side: 2
            }) : s;
            Q0(b, h, 0, 0, 0, .682, .038, .087, .004, 5.723 * r);
            for (const m of [-1, 1]) D0(b, o.worn, .309 * m, .019, 0, .006, .003, 6)
        }
    };
    x(5, f => [0, 1.309, -.167 + .093 * f, .013 * S0(4 * f)]), x(5, f => [0, 1.706 + .005 * f, -.232 + .094 * f, -.043 + .014 * K(3 * f)]), x(3, f => [0, 2.113 + .097 * f, -.357 - .021 * f, 1.356 + .026 * f]);
    const i = x0(t, -.031, 1.126, .236),
        l = lt(i, o.enamel, j2(.41, .234, .011), .136, {
            bevel: .013
        });
    l.rotation.z = -.048, lt(i, o.chipped, j2(.386, .217, .015), .013, {
        bevel: .003
    }).position.z = .074, z1(i, o.ticket, 1, 1, (f, e) => [(f - .5) * .341, (.5 - e) * .172, .083], cs(5));
    for (const f of [-1, 1]) o.box(i, "iron", 6444871, .142 * f, .061, .084, .023, .067, .021);
    o.box(i, "rust", 12032119, 0, .126, .024, .238, .117, .148);
    const u = x0(t, -.468, 1.147, -.028, -A0 / 2);
    u.rotation.z = .14, jc(u, o, !0), m0(t, o.worn, [
        [-.339, 1.645, .014],
        [-.501, 1.668, .017, .041],
        [-.525, 1.422, .017, .059],
        [-.42, 1.39, .017]
    ], .013, {
        sides: 8
    });
    for (const f of [-.207, .144]) m0(t, o.twine, [
        [-.342, 1.719, f],
        [-.519, 1.667, f - .021],
        [-.538, 1.406, f],
        [-.473, 1.285, f + .035],
        [-.36, 1.341, f]
    ], .005, {
        sides: 5
    });
    va(t, o)
}

function va(n, o) {
    const t = x0(n, .24, 0, -.55);
    t.rotation.x = -.096, D0(t, o.enamel, 0, 1.66, 0, .018, 3.319, 12);
    for (const r of [.113, 1.34, 1.823, 2.635, 3.103]) D0(t, o.worn, 0, r, 0, .027, .064, 10);
    m0(t, o.worn, [
        [.082, 1.307, .334],
        [-.021, 1.31, .102],
        [-.007, 1.366, -.024]
    ], .012, {
        sides: 6
    });
    const s = x0(t, 0, 3.126, 0, .377);
    s.rotation.z = -.13;
    const x = [.703, .683, .727, .69, .359, .256, .535, .709],
        i = [.391, .398, .391, .435, .671, .787, .551, .377],
        l = o.mat("fabric", 5467750, {
            side: 2
        }),
        u = o.mat("fabric", 13549476, {
            side: 2
        }),
        f = (r, c) => {
            const a = r % 8,
                d = r * A0 / 4,
                p = .024 + c * x[a];
            return [p * S0(d), -c * (.22 + .78 * c) * i[a], p * K(d)]
        };
    for (let r = 0; r < 8; r++) {
        const c = Array.from({
            length: 8
        }, (h, m) => f(r, m / 7));
        if (m0(s, o.worn, c, .006, {
                sides: 6,
                phase: r
            }), m0(s, o.worn, [
                [0, -.481, 0], f(r, .513)
            ], .005, {
                sides: 5
            }), D0(s, o.bronze, ...c[7], .009, .025, 6), r === 4) continue;
        const a = r === 3 || r === 5,
            d = r % 2 ? l : u,
            p = (h, m) => {
                const w = K(A0 * h),
                    g = w ** 2 * (.073 + .121 * K(14 * h) + .041 * K(49 * h) + .032 * K(82 * h)),
                    y = m * (a ? .88 - g : 1),
                    M = f(r, y),
                    z = f(r + 1, y),
                    v = M.map((A, j) => Lt(A, z[j], h));
                return v[1] -= y * w * (.032 + .023 * K(17 * h + 7 * m)), a && (v[1] -= w * m * m * (.233 + .064 * K(18 * h + 11 * m))), v
            };
        z1(s, d, a ? 32 : 12, 13, p, (h, m) => [h * .514, m * .792], !0);
        const b = (h, m) => {
            const w = p(h, 1),
                g = m * (.069 + .018 * K(9 * A0 * h) + .024 * S0(5 * A0 * h));
            return [w[0] - .009 * m * K(11 * h), w[1] - g, w[2] + .016 * K(7 * h) * m]
        };
        if (z1(s, d, 32, 3, b, (h, m) => [h * .554, m * .116]), !a) {
            const h = Array.from({
                length: 33
            }, (m, w) => b(w / 32, 1));
            m0(s, o.twine, h, .0032, {
                sides: 4,
                phase: r
            })
        }
    }
    D0(s, o.bronze, 0, .033, 0, .051, .081, 10, .017), D0(s, o.worn, 0, -.473, 0, .046, .069, 11);
    const e = Array.from({
        length: 17
    }, (r, c) => [.03 + .032 * K(12 * c / 16), -.47 - c * .068, .018 * K(c * .44)]);
    m0(s, o.twine, e, .0032, {
        sides: 4
    })
}

function Aa(n, o, t, s, x) {
    const i = [
            [-.28, .032],
            [-.252, .106],
            [-.223, .232],
            [-.233, .35],
            [-.362, .96],
            [-.351, .995],
            [-.317, .992],
            [-.215, .559],
            [-.188, .493],
            [-.129, .443],
            [-.063, .417],
            [.084, .411],
            [.186, .426],
            [.238, .442],
            [.274, .437],
            [.293, .41],
            [.271, .388],
            [.222, .363],
            [.191, .32],
            [.186, .261],
            [.208, .113],
            [.265, .032],
            [.192, .031],
            [.149, .176],
            [.104, .263],
            [.048, .293],
            [-.036, .301],
            [-.097, .277],
            [-.145, .213],
            [-.201, .031]
        ],
        l = [];
    for (let c = 0; c < 20; c++) {
        const a = K0 * c / 20;
        l.push([.166 * S0(a) - .012, .36 + .029 * K(a) - .024 * S0(a) ** 3])
    }
    Fo(n, s, i, t, .043, .004, [l]);
    for (const c of [-.235, .233]) {
        Q0(n, o.worn, t, .018, c, .098, .034, .117, .004);
        for (const a of [-1, 1]) D0(n, o.bronze, t + .032 * a, .038, c, .008, .009, 6)
    }
    const u = [];
    for (let c = 0; c < 18; c++) {
        const a = 1 - c / 17,
            d = a * K0 * 1.17;
        u.push([t, .196 + (.018 + .059 * a) * K(d), (.021 + .132 * a) * S0(d)])
    }
    m0(n, s, [
        [t, .292, .068], ...u
    ], .011, {
        sides: 7,
        phase: x
    }), m0(n, s, [
        [t, .372, .226],
        [t, .601, .232, .088],
        [t, .642, -.23, .107],
        [t, .506, -.218]
    ], .015, {
        sides: 9,
        phase: x
    });
    const e = o.mat("wood", 8939084, {
            side: 2
        }),
        r = Q0(n, e, t, .646, -.003, .061, .022, .284, .004, x);
    r.rotation.x += .097;
    for (const c of [-1, 1]) D0(n, o.bronze, t, .658 - .009 * c, .088 * c, .005, .004, 6)
}

function Sa(n, o, t, s, x, i, l, u) {
    const f = o.rng(2796 + i),
        e = s * .5,
        r = x * .5,
        c = Array.from({
            length: 13
        }, (d, p) => [l + .025 * K(p * 8) + .18 * (f() - .5), r * (p / 6 - 1)]),
        a = .031;
    if (!l) Q0(n, t, 0, 0, 0, s, a, x, .003, 1.31 * i);
    else {
        const d = c.map(([h, m]) => [h + .015, m]);
        Q0(n, t, 0, 0, 0, s, a, x, 8e-4, 1.31 * i, [
            [-e, -r], ...c, [-e, r]
        ]);
        const p = x0(n, 1.04, 0, 0);
        p.rotation.z = u ? .197 : .367, p.rotation.y = u ? -.096 : .051;
        const b = x0(p, -1.04);
        Q0(b, t, 0, 0, 0, s, a, x, 8e-4, 1.31 * i, [...d, [e, r],
            [e, -r]
        ]);
        for (let h = 0; h < 9; h++) {
            const [m, w] = c[h + 1], g = .034 + f() * .106;
            o.rod(n, "wood", 14402456, [m - .016, .011, -w], [m + g, -f() * .069, -w + f() * .007], .0018, 4)
        }
    }
    for (const d of [-1, 1]) {
        const p = d * 1.04;
        (i * 11 + d * 3) % 29 !== 0 && (D0(n, o.worn, p, .016, 0, .009, .004, 8), o.box(n, "iron", 3355443, p, .018, 0, .012, .002, .0017, .497 * i))
    }
}

function ja(n, o) {
    const t = [12296828, 9598300, 12627342, 9599069, 12890774, 10783586];
    for (const [s, x] of [2.09, 5.23, -5.16].entries()) {
        const l = A0 / 2 + (s === 1 ? .021 : 0),
            u = x0(n, -13.924, 0, x, l);
        o.block(-13.924, x, 2.638, .651, l);
        const f = s === 1 ? o.worn : o.enamel,
            e = o.rng(569821 + s * 759);
        for (const r of [-1, 1]) Aa(u, o, 1.04 * r, f, 7 * s + r);
        for (const [r, c] of [
                [.331, .148],
                [.257, -.176]
            ]) {
            const a = x0(u, 0, r, c);
            a.rotation.z = -A0 / 2, D0(a, o.worn, 0, 0, 0, .013, 2.156, 8);
            for (const d of [-1, 1]) D0(a, o.worn, 0, 1.071 * d, 0, .022, .022, 6)
        }
        for (let r = 0; r < 10; r++) {
            const c = r >= 6;
            if (s === 1 && r === 7 || s === 2 && [1, 8, 7].includes(r)) continue;
            const a = r / 5,
                d = r - 6,
                p = c ? x0(u, 0, .605 + .109 * d, -.194 - .026 * d) : x0(u, 0, .427 + .033 * (2 * a - 1) ** 2, -.151 + .079 * r);
            p.rotation.x = (c ? 1.342 : .283 * (.5 - a)) + .022 * K(s * 3 + r), p.rotation.y = .005 * K(r * 9 + s);
            const b = t[Math.floor(e() * t.length)],
                h = s === 0 && r === 5 ? -.172 : s === 2 && r === 9 ? .279 : s === 1 && r === 3 ? .42 : 0,
                m = o.mat("wood", b, {
                    side: 2
                });
            Sa(p, o, m, 2.588 - e() * .052, c ? .094 : .067, 103 * s + r, h, c)
        }
        for (let r = 0; r < (s === 2 ? 24 : 11); r++) {
            const c = e() * 2.378 - 1.189,
                a = e() * .578 - .126,
                d = o.box(u, "wood", r % 3 ? 10190948 : 14270361, c, .006, a, .038 + e() * .218, .01, .004 + .022 * e(), .61 * (e() - .5));
            d.rotation.order = "YXZ", d.rotation.x = .164 * e()
        }
        if (s === 0) p3(x0(u, -.573, 0, 0), o, 13285257, 1), Ta(x0(u, .411, .447, .092, -.467), o), Da(x0(u, .703, .002, .227, .162), o);
        else if (s === 1) {
            p3(x0(u, .416, 0, 0), o, 8560285, 2);
            const r = Q0(u, o.mat("wood", 12757624, {
                side: 2
            }), -.463, .023, .276, 1.786, .032, .092, .002, 2.83);
            r.rotation.order = "YXZ", r.rotation.y = -.146
        } else {
            const r = Q0(u, o.mat("wood", 12230258, {
                side: 2
            }), -.455, .253, .309, 1.613, .032, .093, .003, 9);
            r.rotation.y = .285, r.rotation.z = .286
        }
    }
}

function p3(n, o, t, s) {
    const x = new o1([
            [0, .654, -.403],
            [0, .919, -.368],
            [0, .996, -.329],
            [0, 1.019, -.286],
            [0, .997, -.234],
            [0, .912, -.202],
            [0, .581, -.124],
            [0, .477, -.063],
            [0, .462, .077],
            [0, .482, .207],
            [0, .451, .298],
            [0, s === 1 ? .173 : .33, .354]
        ].map(Tt)),
        i = o.mat("fabric", t, {
            side: 2
        }),
        l = s === 1 ? .596 : .479,
        u = (e, r) => {
            const c = 2 * e - 1,
                a = $t(r + .053 * K(6 * e + 5 * r + s) * r ** 5 - .023 * S0(9 * e + s) * (1 - r)),
                d = x.getPointAt(a),
                p = x.getTangentAt(a),
                b = .023 * K(13 * e + 3 * r + s - .78 * S0(9 * r - 3 * e)) + .012 * K(33 * e + 7 * r + s) + .007 * K(51 * e - 11 * r),
                h = (.27 + .73 * Gt(2 * r - 1)) * (.031 + b),
                m = .112 * K(4 * r + s) + .016 * S0(8 * r + c) - .065 * c * r + .044 * K(6 * e + 4 * r) * r ** 4,
                g = (1 - .33 * Pt(-((c - .34) ** 2) * 6 - (r - .377) ** 2 * 17)) * (.97 + .019 * K(41 * e + 7 * r));
            return [.5 * c * l + m, d.y + h * p.z, d.z - h * p.y, [g, g, g * .95]]
        };
    z1(n, i, 30, 51, u, (e, r) => [e * l, r * 1.421]);
    for (const [e, r] of [
            [.02, .024],
            [.063, .011],
            [.882, .021],
            [.922, .012]
        ]) z1(n, o.mat("fabric", s === 1 ? 6965302 : 3169125, {
        side: 2
    }), 30, 2, (c, a) => {
        const d = e + r * a,
            p = u(c, d),
            b = x.getTangentAt(d);
        return [p[0], p[1] + .0035 * b.z, p[2] - .0035 * b.y]
    }, (c, a) => [c * l, a * .04]);
    const f = o.rng(161 + s);
    for (let e = 0; e < 39; e++) {
        if (f() < .21) continue;
        const r = u(e / 39, 1);
        o.rod(n, "fabric", t, r, T1(r, [.011 * (f() - .5), -.016 - .032 * f(), .011]), .0028, 4)
    }
}

function Ta(n, o) {
    const t = o.mat("plastic", 4407357, {
            side: 2
        }),
        s = o.mat("gloss", 3360590, {
            side: 2
        });
    for (const i of [-1, 1]) {
        const l = x0(n, i * .037, .022, 0, i * .093);
        l.rotation.z = i * .09;
        const u = mt(l, t, 0, 0, 0, .024, .0043, 17, 6);
        u.scale.x = 1.32, u.rotation.x = A0 / 2;
        const f = D0(l, s, 0, -.004, 0, .025, .014, 17, .02);
        f.scale.x = 1.327;
        const e = mt(l, o.tread, 0, -.014, 0, .027, .003, 17, 5);
        e.scale.x = 1.29, e.rotation.x = A0 / 2
    }
    m0(n, t, [
        [-.016, .021, 0],
        [0, .029, 0],
        [.016, .021, 0]
    ], .003, {
        sides: 5
    });
    const x = new o1([
        [-.068, .019, 0],
        [-.101, .006, .049],
        [-.161, .006, .017],
        [-.149, .006, -.043],
        [-.066, .006, -.074],
        [.032, .006, -.103],
        [.097, .006, -.046],
        [.067, .017, 0]
    ].map(Tt));
    z1(n, t, 36, 2, (i, l) => {
        const u = x.getPointAt(i),
            f = x.getTangentAt(i);
        return [u.x + .004 * f.z * (2 * l - 1), u.y + .008 * (l - .5), u.z - .004 * f.x * (2 * l - 1)]
    }, (i, l) => [i * .5, l * .012])
}

function Da(n, o) {
    for (const t of [-1, 1]) {
        const s = x0(n, .108 * t, 0, t * .04, t * .226),
            x = o.mat("fabric", 12096595, {
                side: 2
            }),
            i = o.mat("plastic", 2766645, {
                side: 2
            }),
            l = (u, f) => {
                const e = (u - .5) * (.126 + .068 * f),
                    r = .009 + .005 * (2 * u - 1) ** 4 + (t < 0 ? .035 : .013) * f ** 4 + .007 * K(9 * f + 2 * u);
                return [e, r, f * (.264 - .019 * S0(u * A0 * 2))]
            };
        z1(s, x, 10, 14, l, (u, f) => [u * .221, f * .318]);
        for (const u of [0, .231, .769, 1]) {
            const f = Array.from({
                length: 11
            }, (e, r) => l(u, r / 10));
            m0(s, i, f, u === 0 || u === 1 ? .005 : .003, {
                sides: 4
            })
        }
        z1(s, i, 14, 10, (u, f) => {
            const e = u * A0;
            return [.064 * S0(e), .007 + .066 * K(e) * (.91 + .134 * S0(7 * f)), .012 - .148 * f - .042 * K(e) * f]
        }), m0(s, i, [
            [-.061, .012, -.087],
            [-.061, .035, -.229, .042],
            [0, .049, -.27, .044],
            [.065, .029, -.24, .043],
            [.061, .013, -.089]
        ], .0062, {
            sides: 5
        })
    }
}

function Va(n, o) {
    const x = A0 / 4,
        i = x0(n, -12.921, 0, -13.968, x),
        l = .691,
        u = .482,
        f = (A, j, S, T, V, I, D, L = 12) => {
            const P = D0(A, j, S, T, V, I, D, L);
            return P.rotation.z = A0 / 2, P
        };
    o.block(-12.921, -13.968, 1.573, 1.211, x);
    for (const A of [-1, 1]) {
        const j = A * .598;
        m0(i, o.enamel, [
            [j, .183, .446],
            [j, .709, 0, .117],
            [j, .18, -.442]
        ], .027, {
            sides: 10,
            phase: 3.72 * A
        }), m0(i, o.worn, [
            [j, .181, .479],
            [j, .181, -.479]
        ], .025, {
            sides: 9
        }), m0(i, o.chipped, [
            [j, .399, .251],
            [j, .399, -.281]
        ], .016, {
            sides: 8,
            phase: A
        }), m0(i, o.chipped, [
            [j, .185, -.416],
            [j, 1.003, -.577, .099],
            [A * .396, 1.052, -.584]
        ], .019, {
            sides: 9,
            phase: A
        }), f(i, o.worn, j, l, 0, .077, .089, 15), f(i, o.bronze, j * 1.081, l, 0, .057, .022, 14);
        const S = x0(i, A * u, l, 0, A0 / 2);
        mt(S, o.enamel, 0, 0, 0, .468, .017, 44, 7), mt(S, o.worn, 0, 0, 0, .312, .011, 39, 6), mt(S, o.chipped, 0, 0, 0, .44, .009, 41, 6);
        for (let T = 0; T < 8; T++) {
            const V = K0 * T / 8,
                I = x0(S);
            I.rotation.z = V, o.box(I, "rust", 11965305, 0, .259, 0, .038, .391, .019), o.box(I, "iron", 10724755, 0, .435, .008, .047, .051, .011), o.rod(I, "metal", 7754043, [0, .434, .011], [0, .434, .021], .008, 6)
        }
        for (const T of [-1, 1]) {
            const V = x0(i, j, .193, .426 * T, A * .769 + T * 1.4);
            Q0(V, o.worn, 0, -.021, 0, .111, .014, .134, .003), D0(V, o.iron, 0, -.042, 0, .043, .027, 10);
            for (const I of [-1, 1]) o.box(V, "rust", 9666659, .034 * I, -.079, .024, .009, .093, .083).rotation.x = .29;
            f(V, o.worn, 0, -.122, .047, .014, .101, 8), f(V, o.tread, 0, -.122, .047, .066, .044, 16), f(V, o.worn, 0, -.122, .047, .036, .056, 12), mt(V, o.tread, 0, -.122, .047, .057, .014, 15, 6).rotation.y = A0 / 2
        }
    }
    m0(i, o.enamel, [
        [-.399, 1.054, -.584],
        [.399, 1.054, -.584]
    ], .022, {
        sides: 10
    });
    for (const A of [-1, 1]) m0(i, o.worn, [
        [-.587, .195, .402 * A],
        [.587, .195, .402 * A]
    ], .018, {
        sides: 8
    });
    f(i, o.chipped, 0, l, 0, .092, 1.384, 18), f(i, o.worn, 0, l, 0, .265, .951, 23);
    for (let A = 0; A < 12; A++) {
        const j = K0 * A / 12;
        f(i, o.iron, 0, l + .261 * S0(j), .261 * K(j), .019, .947, 7)
    }
    const e = x0(i, .697, l, 0);
    e.rotation.x = .848, o.box(e, "iron", 9541253, 0, -.115, 0, .021, .294, .041), f(e, o.bronze, .018, 0, 0, .034, .064, 7), f(e, o.worn, .083, -.233, 0, .019, .182, 9), f(e, o.tread, .104, -.233, 0, .024, .091, 10);
    const r = ([A, j, S]) => new o0(-12.921 + A * S0(x) + S * K(x), j, -13.968 + S * S0(x) - A * K(x)),
        c = [];
    for (let A = 0; A <= 168; A++) {
        const j = A / 168,
            S = .783 + (j - 1) * 7.65 * K0,
            T = .338 + .004 * S0(3 * S) + .003 * S0(9 * S);
        c.push(r([.401 - .806 * j, l + T * S0(S), T * K(S)]))
    }
    c.push(r([-.412, .558, .567]), r([-.411, .19, .903]), r([-.412, .066, 1.121])), c.push(...[
        [-12.243, .056, -12.653],
        [-11.928, .053, -12.304],
        [-11.657, .053, -12.063],
        [-11.531, .052, -11.94],
        [-11.448, -.011, -11.856],
        [-11.427, -.189, -11.796],
        [-11.433, -1.126, -11.688],
        [-11.427, -2.154, -11.576],
        [-11.391, -2.491, -11.492],
        [-11.235, -2.618, -11.406],
        [-10.764, -2.638, -11.452],
        [-10.161, -2.645, -11.603],
        [-9.541, -2.652, -11.341],
        [-8.987, -2.644, -10.778],
        [-8.691, -2.639, -10.177],
        [-8.176, -2.632, -9.999],
        [-7.74, -2.641, -10.284],
        [-7.549, -2.639, -10.751],
        [-7.347, -2.627, -11.428]
    ].map(Tt));
    const a = new o1(c);
    a.arcLengthDivisions = 1173;
    const d = a.getLength(),
        p = A => a.getPointAt($t(A / d)),
        b = xt(d, 25),
        h = [];
    for (let A = 0; A <= 235; A++) h.push(p(b * A / 235).toArray());
    m0(n, o.twine, h, .008, {
        sides: 5
    });
    const w = [13945254, 12801857, 5860468, 10437427, 12564649].map(A => o.mat("paint", A, {
            side: 2
        })),
        g = [
            [.007, -.067],
            [.026, -.067],
            [.041, -.052],
            [.048, -.034],
            [.049, .029],
            [.042, .051],
            [.027, .067],
            [.007, .067]
        ],
        y = ss(new un(g.map(A => new U1(...A)), 10), o.chalk, .31, .141);
    y.normalizeNormals();
    const M = new o0(0, 1, 0),
        z = o.rng(40975),
        v = Math.floor(b / .173);
    for (let A = 0; A < v; A++) {
        if (A === 22 || A === 91 || A > v - 5) continue;
        const j = (A + .5) * b / v,
            S = p(j),
            T = p(j - .043),
            V = p(j + .043),
            I = Gt(j - 5 * Math.round(j / 5)) < .142,
            D = A % 8 < 4,
            L = I ? 2 : D ? z() < .31 ? 3 : 1 : z() < .34 ? 4 : 0,
            P = xn(n, w[L], y, ...S.toArray()),
            Y = V.sub(T).normalize();
        if (P.quaternion.setFromUnitVectors(M, Y), P.scale.y = .94 + .091 * z(), A % 13 === 2 && (P.scale.z = .724), P.rotateY(z() * K0), A % 4 === 0) {
            const X = D0(n, o.worn, S.x, S.y, S.z, .018, .019, 7);
            X.position.addScaledVector(Y, .078), X.quaternion.copy(P.quaternion)
        }
    }
    for (const A of [b - .143, b - .058]) {
        const j = p(A),
            S = mt(n, o.worn, j.x, j.y, j.z, .044, .006, 12, 5);
        S.rotation.x = 1.42, S.scale.y = 1.837
    }
}

function Ia(n, o) {
    const t = x0(n, .026, 1.411, .858);
    t.rotation.set(.16, .028, -.096);
    const s = o.mat("paint", 2763303, {
            side: 2
        }),
        x = o.mat("paint", 10566952, {
            side: 2
        }),
        i = o.mat("paper", 15986414, {
            side: 2
        }),
        l = (c, a, d, p, b = 48) => {
            const h = D0(t, c, 0, 0, a, d, p, b);
            h.rotation.x = A0 / 2
        };
    for (const c of [-1, 1]) o.box(t, "rust", 11768946, .161 * c, 0, -.153, .046, .541, .145), o.box(t, "iron", 6973019, 0, c * .171, -.101, .617, .045, .054);
    l(o.enamel, -.051, .381, .097), l(i, .002, .362, .024), mt(t, o.chipped, 0, 0, .026, .366, .022, 56, 8), mt(t, o.worn, 0, 0, .018, .341, .0068, 54, 6);
    const u = {
        0: [
            [1.1, 0],
            [0, 1.2],
            [0, 6.8],
            [1.1, 8],
            [3.9, 8],
            [5, 6.8],
            [5, 1.2],
            [3.9, 0],
            [1.1, 0]
        ],
        1: [
            [.7, 6.3],
            [2.5, 8],
            [2.5, 0]
        ],
        2: [
            [0, 6.31],
            [1.1, 8],
            [3.91, 8],
            [5, 6.8],
            [5, 5.9],
            [0, 0],
            [5.3, 0]
        ],
        3: [
            [0, 7.29],
            [1.1, 8],
            [3.87, 8],
            [5, 6.8],
            [5, 5.2],
            [3.68, 4.14],
            [1.31, 4.14],
            [3.68, 4],
            [5, 2.88],
            [5, 1.21],
            [3.91, 0],
            [.96, 0],
            [0, .91]
        ],
        4: [
            [4.08, 0],
            [4.08, 8],
            [0, 2.93],
            [5.3, 2.93]
        ],
        5: [
            [4.97, 8],
            [.37, 8],
            [.32, 4.6],
            [3.89, 4.65],
            [5, 3.55],
            [5, 1.1],
            [3.89, 0],
            [1.08, 0],
            [0, 1.11]
        ],
        6: [
            [4.54, 8],
            [1.81, 8],
            [.04, 5.47],
            [.04, 1.31],
            [1.28, 0],
            [3.87, 0],
            [5, 1.19],
            [5, 3],
            [3.89, 4.31],
            [1.04, 4.31],
            [0, 3.1]
        ]
    };
    for (let c = 0; c < 60; c++) {
        const a = K0 * c / 60,
            d = c % 15 === 0,
            p = c % 5 === 0,
            b = x0(t, 0, 0, .015);
        b.rotation.z = -a;
        const h = p ? .048 : .019;
        if (o.box(b, "paint", d ? 9841955 : 3288101, 0, .326 - h * .5, 0, p ? .012 : .004, h, .003), !p) continue;
        const m = String(c || 60),
            w = .218;
        for (let y = 0; y < m.length; y++) {
            const M = u[m[y]],
                z = (y - .5 * (m.length - 1)) * .041,
                v = M.map(([A, j]) => [w * K(a) + z + (A - 2.5) * .0057, w * S0(a) + (j - 4) * .0063, .0165]);
            for (let A = 1; A < v.length; A++) {
                const [j, S] = v[A - 1], [T, V] = v[A], I = Ac(T - j, V - S), D = (S - V) / I, L = (T - j) / I;
                z1(t, d ? x : s, 1, 1, (P, Y) => {
                    const X = .0089 * (Y - .5);
                    return [Lt(j, T, P * 1.1 - .05) + D * X, Lt(S, V, P * 1.1 - .05) + L * X, .0167 + 11e-5 * A]
                }, (P, Y) => [P * I, Y * .009])
            }
        }
        const g = x0(t, .365 * K(a), .365 * S0(a), .046);
        g.rotation.x = A0 / 2, D0(g, o.bronze, 0, 0, 0, .007, .008, 6)
    }
    for (let c = 0; c < 4; c++) {
        const a = x0(t, 0, 0, .027 + .0037 * c);
        a.rotation.z = .742 + c * A0 * .5 + (c === 2 ? .147 : 0);
        const d = c === 2 ? .187 : .311,
            p = lt(a, o.mat("paint", [9911083, 2703175, 11768646, 2971981][c], {
                side: 2
            }), [
                [-.014, -.044],
                [.011, -.044],
                [.006, d - .026],
                [.014, d - .029],
                [0, d],
                [-.013, d - .028],
                [-.006, d - .026]
            ], .0033, {
                bevel: 3e-4
            });
        p.position.x = .001
    }
    l(o.worn, .043, .027, .014, 14), l(o.bronze, .054, .013, .012, 8);
    const f = o.mat("glass", 10265754);
    z1(t, f, 25, 1, (c, a) => {
        const d = K0 * (.05 + .47 * c),
            p = Lt(.239 + .041 * S0(7 * c) + .033 * K(49 * c) + .017 * S0(27 * c), .359, a);
        return [p * S0(d), p * K(d), .046 + a * .006]
    });
    const e = [
            [-.264, -.183, -.153],
            [-.375, -.572, -.155],
            [-.462, -.903, -.031],
            [-.399, -.994, .119],
            [-.247, -1.043, .219],
            [-.181, -.917, .145],
            [-.285, -.865, .104]
        ],
        r = new o1(e.map(Tt));
    m0(t, o.tread, r.getPoints(33).map(c => c.toArray()), .006, {
        sides: 6
    })
}

function cs(n) {
    const o = [
            [0, 0, 2, 1],
            [2, 0, 2, 1],
            [0, 1, 2, 1],
            [2, 1, 2, 1],
            [0, 2, 2, 2],
            [2, 2, 2, 1],
            [2, 3, 1, 1],
            [3, 3, 1, 1]
        ],
        [t, s, x, i] = o[n];
    return (l, u) => [(t + .012 + (x - .024) * l) * .25, 1 - (s + .012 + (i - .024) * u) * .25]
}

function Ya(n, o) {
    const s = x0(n, -5.88, -1.2120000000000002, 4.81);
    s.rotation.x = -Math.atan(1.6 / 12);
    const x = x0(s, 0, .056, 0);
    x.rotation.set(-A0 / 2, 0, -.415), x.scale.set(.81, 1, .65), jc(x, o, !1), Pa(n, o), no(n, o, -5.482, 0, 13.119, -.308, 1, .143, 1), no(n, o, -5.594, 0, 13.244, .236, 2, .127, 2), b3(n, o, -5.321, .002, 13.245, -.609, 6), no(n, o, -5.031, 0, 13.481, -.871, 4, .238, 3), no(n, o, -3.285, -1.119, 6.576, .412, 0, .151, 4), no(n, o, -3.166, -1.119, 6.932, -1.453, 3, .112, 5), no(n, o, -13.271, 0, 2.426, 1.141, 0, .123, 7), no(n, o, -13.603, 0, 2.746, -.896, 2, .136, 9), no(n, o, -13.051, 0, -5.229, -2.077, 4, .293, 4), b3(n, o, -13.913, .447, 2.102, .874, 7)
}

function no(n, o, t, s, x, i, l, u, f) {
    const e = x0(n, t, s + .002, x, i),
        r = l === 4 ? u : u * .5,
        c = .023 * (1 + K(7 * f)),
        a = (d, p) => {
            const b = 2 * d - 1,
                h = 2 * p - 1,
                m = Pt(-((b + .15 * h - .33) ** 2) * 96),
                w = Pt(-((h - .631 - .29 * b) ** 2) * 68),
                g = .014 * K(76 * p + f) * b ** 8;
            return [u * (.5 * b + g), u * (.013 * m + .008 * w + .013 * K(7 * p + f) ** 2 + c * h ** 6 + .011 * b ** 4), r * .5 * h]
        };
    z1(e, o.ticket, l === 4 ? 15 : 9, l === 4 ? 14 : 7, a, cs(l))
}

function Tc(n, o, t, s) {
    D0(n, o.worn, 0, .002, 0, t, .004, 20);
    const x = new Fe(t * .921, 20),
        i = x.attributes.uv,
        l = cs(s);
    for (let u = 0; u < i.count; u++) i.setXY(u, ...l(i.getX(u), 1 - i.getY(u)));
    xn(n, o.ticket, x, 0, .0048, 0).rotation.x = -A0 / 2
}

function b3(n, o, t, s, x, i, l) {
    const u = x0(n, t, s, x, i);
    Tc(u, o, .034, l);
    const f = mt(u, o.bronze, .013, .006, -.047, .021, .0017, 16, 5);
    f.rotation.x = A0 / 2;
    const e = x0(u, .026, .004, -.071, .39),
        r = [
            [-.013, -.012],
            [-.008, -.018],
            [.011, -.016],
            [.016, -.009],
            [.015, .009],
            [.004, .016],
            [.006, .049],
            [-.002, .048],
            [-.006, .044],
            [-.003, .039],
            [-.008, .036],
            [-.004, .032],
            [-.009, .028],
            [-.005, .014],
            [-.016, .008]
        ],
        c = Array.from({
            length: 10
        }, (d, p) => [-.006 + .0045 * K(K0 * p / 10), -.006 + .0045 * S0(K0 * p / 10)]),
        a = lt(e, o.bronze, r, .003, {
            bevel: 4e-4,
            holes: [c]
        });
    a.rotation.x = -A0 / 2, o.box(e, "metal", 8938808, 0, .0016, -.029, .001, .001, .037)
}

function Pa(n, o) {
    const t = x0(n, -2.881, -1.119, 6.506, -.48),
        s = (c, a, d) => {
            const p = Pt(-((a - .21) ** 2 + (c - 1) ** 2) * 2.1);
            return [.5 * c * (.369 + .066 * d) + .015 * d * d, .002 + d * (.235 - .097 * p) + .008 * d * d * K(6 * c + 2 * a), .5 * a * (.244 + .049 * d)]
        },
        x = o.worn;
    for (const c of [.013, .154, .405, .641, .883, 1]) {
        const a = [];
        for (let d = 0; d < 4; d++) {
            const p = [
                    [-1, -1],
                    [1, -1],
                    [1, 1],
                    [-1, 1],
                    [-1, -1]
                ],
                [b, h] = p[d],
                [m, w] = p[d + 1];
            for (let g = 0; g < 7; g++) a.push([...s(Lt(b, m, g / 7), Lt(h, w, g / 7), c), g === 0 ? .013 : 0])
        }
        a.push(a[0]), m0(t, c === 1 ? o.enamel : x, a, c === 1 ? .006 : .0032, {
            sides: 5
        })
    }
    for (const c of [-1, 1]) {
        for (let p = 0; p <= 11; p++) {
            const b = 2 * p / 11 - 1;
            if (p === 7 && c < 0) continue;
            const h = p === 8 && c < 0,
                m = s(b, c, .571);
            h && (m[2] += .041), m0(t, x, [s(b, c, 0), m, s(b, c, 1)], .0024, {
                sides: 4
            })
        }
        for (let p = 1; p <= 6; p++) {
            const b = 2 * p / 7 - 1;
            m0(t, x, [s(c, b, 0), s(c, b, .571), s(c, b, 1)], .0024, {
                sides: 4
            })
        }
        const a = s(c, -.397, 1),
            d = s(c, .397, 1);
        m0(t, o.chipped, [a, T1(a, [.034 * c, .041, 0]), T1(d, [.036 * c, .035, 0]), d], .006, {
            sides: 6
        })
    }
    for (let c = 0; c < 10; c++) m0(t, x, [s(2 * c / 9 - 1, -1, 0), s(2 * c / 9 - 1, 1, 0)], .003, {
        sides: 4
    });
    const i = x0(t, -.105, .121, .145);
    i.rotation.x = A0 * .5 - .084, Tc(i, o, .037, 6);
    const l = o.mat("fabric", 6583162, {
        side: 2
    });
    z1(t, l, 36, 29, (c, a) => {
        const d = 2 * c - 1,
            p = K0 * a,
            b = .014 * K(8 * d + 1.6 * S0(3 * p)) + .011 * S0(14 * d - 4 * p) + .009 * K(3 * d + 5 * p),
            h = 1 - .776 * d ** 6,
            m = .101 + (.092 + b) * h * S0(p);
        return [.176 * d, .006 + .5 * (m + u3(m * m + 123e-6)), .106 * h * K(p) + .01 * S0(7 * d - 3 * p)]
    }, (c, a) => [c * .831, a * 1.531]);
    const f = new o1([
            [0, .138, -.114],
            [0, .211, -.057],
            [0, .231, .083],
            [0, .257, .142],
            [0, .242, .179],
            [0, .187, .184],
            [0, .036, .184],
            [0, .024, .223],
            [0, .014, .249]
        ].map(Tt)),
        e = (c, a) => {
            const d = 2 * c - 1,
                p = $t(a + .019 * K(8 * c - 1) * a ** 3),
                b = f.getPointAt(p),
                h = f.getTangentAt(p),
                m = .012 * K(9 * d + 2 * a + .45 * K(5 * a)) + .006 * K(13 * d - 6 * a),
                w = 1 - .413 * S2(.527, .999, a) - .21 * Pt(-16 * ((d - .431) ** 2 + (a - .636) ** 2)),
                g = b.y + m * h.z;
            return [.022 + .081 * d + .028 * K(2 * a - 1) + .009 * K(4 * a + 3 * d), .003 + .5 * (g + u3(g * g + 196e-6)), b.z - m * h.y + .012 * K(9 * c + 3 * a) * a ** 4, [w, w, w * .943]]
        };
    z1(t, o.chalk, 38, 33, e, (c, a) => [c * .461, a * 1.414]);
    const r = Array.from({
        length: 39
    }, (c, a) => e(a / 38, 1).slice(0, 3));
    m0(t, o.twine, r, .0027, {
        sides: 4
    })
}

function t8(n, o) {
    const t = ha(o),
        s = l => {
            const u = x0(n);
            return u.name = l, u
        },
        x = s("Access ladders and shallow stairs");
    [
        [-11.5, 5.35],
        [-11.5, -9.34],
        [-1.5, 8.44],
        [-1.5, -8.74]
    ].forEach(([l, u], f) => ga(x, t, l, u, f)), wa(x, t), ya(s("Lane blocks"), t), Ma(s("The two diving platforms"), t), za(s("Lifeguard chair"), t), ja(s("West benches"), t), Va(s("Lane line and reel"), t), Ya(s("Unclaimed belongings"), t)
}
const {
    sin: a0,
    cos: e1,
    abs: M1,
    sqrt: tn,
    max: i1,
    min: rs,
    PI: h1,
    exp: qe
} = Math, Ht = 2 * h1, To = (n, o = 0, t = 1) => i1(o, rs(t, n)), d1 = n => qe(-n * n), yo = n => new o0(...n), Dt = (n, o) => n.map((t, s) => t + o[s]);

function Dc(n, o, t = 0, s = 0, x = 0, i = 0) {
    return o.position.set(t, s, x), o.rotation.y = i, n.add(o), o
}
const j0 = (n, ...o) => Dc(n, new t1, ...o),
    Hn = (n, o, t, ...s) => Dc(n, new L0(o, t), ...s);

function Vc(n, o, t = .016) {
    return (s, x) => [(o % n + t + (1 - 2 * t) * s) / n, 1 - (Math.floor(o / n) + t + (1 - 2 * t) * x) / n]
}
const Ln = Array.from({
        length: 4
    }, (n, o) => Vc(2, o)),
    qt = Array.from({
        length: 9
    }, (n, o) => Vc(3, o, .009)),
    Be = {
        map: "/art/upholstery.webp",
        normalMap: "/art/upholstery-n.webp",
        side: 2
    };

function N0(n, o, t, s, x, i = (u, f) => [u, 1 - f], l = !1) {
    const u = [],
        f = [],
        e = [],
        r = [];
    let c = !1;
    for (let d = 0; d <= s; d++)
        for (let p = 0; p <= t; p++) {
            const b = p / t,
                h = d / s,
                [m, w, g, y = 1] = x(b, h);
            if (u.push(m, w, g), f.push(...i(b, h)), c ||= y !== 1, r.push(y, y, y), p === t || d === s) continue;
            const M = p + (t + 1) * d,
                z = M + t + 1;
            l ? e.push(M, M + 1, z, z, M + 1, z + 1) : e.push(M, z, M + 1, z, z + 1, M + 1)
        }
    const a = new p1;
    return a.setAttribute("position", new v0(u, 3)), a.setAttribute("uv", new v0(f, 2)), c && a.setAttribute("color", new v0(r, 3)), a.setIndex(e), a.computeVertexNormals(), Hn(n, a, o)
}

function f1(n, o, t, s, x = t.length, i = !1, l = 5) {
    const u = new o1(t.map(yo), i);
    x <= 5 && (u.arcLengthDivisions = 16), i && x === t.length && (u.getPointAt = u.getPoint, u.getTangentAt = u.getTangent);
    const f = new Et(u, x, s, l, i);
    return Hn(n, f, o)
}

function x1(n, o, t, s, x, i, l, u = 12) {
    return Hn(n, new on(i, i, l, u), o, t, s, x)
}

function uo(n, o, t, s = 12) {
    const x = t.map(l => new U1(...l)),
        i = new un(x, s);
    if (i.normalizeNormals(), t.some(([l]) => !l)) {
        const l = i.index.array,
            u = [];
        for (let f = 0; f < l.length; f += 3) {
            const e = l[f] % t.length;
            t[e][0] !== 0 && u.push(l[f], l[f + 1], l[f + 2])
        }
        i.setIndex(u)
    }
    return Hn(n, i, o)
}

function T2(n, o, t) {
    const s = [];
    for (let x = 0; x < 4; x++) {
        const i = x % 2 ? t : o;
        for (let l = 0; l < i; l++) {
            const u = l / i;
            s.push((x === 0 ? n(u, 0) : x === 1 ? n(1, u) : x === 2 ? n(1 - u, 1) : n(0, 1 - u)).slice(0, 3))
        }
    }
    return s
}

function ko(n, o, t, s, x, i, l, u = {}) {
    const {
        cols: f = 24,
        rows: e = 22,
        warp: r = () => [0, 0, 0],
        edge: c = .68,
        corner: a = .068,
        indent: d = () => 0,
        swell: p = .01,
        cordRadius: b = .004,
        underside: h = !1,
        phase: m = 0,
        mapping: w = s,
        hem: g = !0,
        panels: y = (S, T, V) => s(T, .07 + S % 4 * .17 + V * .3)
    } = u, M = j0(n);

    function z(S, T) {
        const V = (S - .5) * x,
            I = (T - .5) * l,
            D = i1(0, M1(V) - x / 2 + a),
            L = i1(0, M1(I) - l / 2 + a);
        return [V + Math.sign(V) * D * (tn(i1(.49, 1 - .5 * (L / a) ** 2)) - 1), I + Math.sign(I) * L * (tn(i1(.49, 1 - .5 * (D / a) ** 2)) - 1)]
    }

    function v(S, T) {
        const [V, I] = z(S, T), D = 2 * S - 1, L = 2 * T - 1, P = (1 - D ** 6) * (1 - L ** 6), [Y, X, $] = r(D, L, P), E = d(D, L), B = i * .5 * (c + (1 - c) * P) + X - E, q = To(1 - E * 5, .47, 1);
        return [V + Y, B, I + $, q]
    }
    N0(M, o, f, e, v, w);
    const A = (S, T) => {
        const V = v(S, T);
        return [V[0], -i * .5 * (1 - (1 - c) * i1(M1(2 * S - 1), M1(2 * T - 1)) ** 4), V[2]]
    };
    if (N0(M, o, f, e, A, w, !0), [S => [S, 0], S => [1, S], S => [1 - S, 1], S => [0, 1 - S]].forEach((S, T) => {
            const V = T % 2 === 0;
            N0(M, o, V ? f : e, 5, (I, D) => {
                const [L, P] = S(I), [Y, X, $] = v(L, P), E = a0(h1 * D) * tn(1 - (2 * I - 1) ** 6) * (p + .0027 * a0(32 * I + m + 5 * D) + .0023 * e1(52 * I + 2 * D)), B = A(L, P)[1] - X;
                return [Y + (V ? 0 : T === 1 ? E : -E), X + D * B, $ + (V ? T === 2 ? E : -E : 0), 1 - .34 * D ** 3]
            }, (I, D) => y(T, I, D), !0)
        }), g) {
        const S = T2(v, f, e);
        f1(M, t, S, b, S.length, !0)
    }
    if (h) {
        const S = T2(A, f, e);
        f1(M, t, S, b, S.length, !0)
    }
    return {
        body: M,
        face: v
    }
}

function h3(n, o, t) {
    const {
        box: s,
        rod: x
    } = o, i = o.rng(t), l = [12431262, 13289399, 15786953, 10918030, 14536115], u = () => l[Math.floor(i() * l.length)];
    for (const f of [-.49, 0, .49]) {
        s(n, "wood", u(), f, .011, 0, .118, .022, 1.016);
        for (const e of [-.443, 0, .443]) s(n, "wood", u(), f, .059, e, .116, .074, .125)
    }
    for (const f of [-.443, 0, .443]) s(n, "wood", u(), 0, .107, f, 1.14, .022, .132);
    for (let f = -3; f <= 3; f++) {
        const e = .168 * f;
        s(n, "wood", u(), e, .129, 0, .135 + i() * .015, .022, 1.02 - .015 * i(), .013 * (i() - .5));
        for (const r of [-.443, .443]) M1(e) < .41 && M1(r - .443) > .01 || x(n, "iron", 6511958, [e - .02, .139, r], [e - .02, .141, r], .0055, 6)
    }
}

function La() {
    const {
        nx: n,
        nz: o,
        grid: t
    } = Nc, s = n + 1, x = Float64Array.from(t, l => l * 1e-4), i = (l, u, f, e, r) => u + .5 * r * (f - l + r * (2 * l - 5 * u + 4 * f - e + r * (3 * (u - f) + e - l)));
    return function(l, u) {
        const f = To(Math.floor(l * n), 0, n - 1),
            e = To(Math.floor(u * o), 0, o - 1);

        function r(c) {
            function a(d) {
                const p = 3 * (To(e + d, 0, o) * s + f) + c;
                return i(x[f ? p - 3 : p], x[p], x[p + 3], x[f < n - 1 ? p + 6 : p + 3], l * n - f)
            }
            return i(a(-1), a(0), a(1), a(2), u * o - e)
        }
        return [r(0), i1(.01, r(1)), r(2)]
    }
}

function Xa(n, o, t) {
    const {
        mat: s,
        box: x,
        rod: i
    } = o, l = .241;
    h3(j0(n, 0, 0, -.517, -.008), o, 14630), h3(j0(n, .015, 0, .517, .028), o, 14631);
    const u = ko(n, t.cloth, s("matte", 9795920), Ln[0], 1.111, .213, 2.035, {
        cols: 32,
        rows: 46,
        edge: .72,
        corner: .079,
        underside: !0,
        swell: .018,
        cordRadius: .0055,
        indent: (b, h) => .049 * d1(b * 1.72 - .11) * d1((h - .04) * 1.6) + .009 * d1(3.1 * e1(2 * h1 * b)) * d1(3.9 * a0(4 * h1 * h)),
        warp: (b, h) => [.009 * e1(16 * h + b) + .005 * a0(4 * b + 5 * h), .006 * e1(7 * b + 11 * h) + .004 * a0(21 * b - 2 * h) + .002 * a0(17 * h - 7 * b), .008 * a0(12 * b + 2 * h)]
    });
    u.body.position.y = l;
    const f = (b, h, m, w, g, y, M) => {
        const z = M ? t.cloth : s("fabric", 8230799),
            v = ko(n, z, s("matte", M ? 11965804 : 5722954), Ln[3], .723 * g, .151 * g, .413 * g, {
                cols: 30,
                rows: 23,
                edge: .17,
                corner: .047,
                cordRadius: .0038,
                swell: .003,
                indent: (A, j) => .06 * d1((A - .08) * 2.8) * d1(j * 2.35),
                warp: (A, j, S) => {
                    const T = .009 * a0(18 * A + y + 4 * j) + .004 * e1(31 * A - 2 * j + y),
                        V = .016 * a0(14 * A - 5 * j + y);
                    return [.014 * a0(10 * j + y) + .014 * A ** 3 * j * j, .017 * e1(5 * A + 2 * j + y) + T * (1 - S) + V * (1 - S) * .55, .013 * a0(9 * A + y) + .012 * a0(6 * j) + T]
                }
            });
        v.body.position.set(b, h, m), v.body.rotation.set(M ? .161 : .207, w, M ? -.081 : -.098)
    };
    f(-.061, .386, -.823, .055, 1.07, 0, !1), f(.047, .422, -.662, -.178, 1, 1.84, !0);
    const e = La(),
        r = 81,
        c = 73;
    N0(n, t.cloth, r, c, e, Ln[2]);
    const a = T2(e, r, c);
    f1(n, s("matte", 7422255), a, .0062, a.length, !0, 4), N0(n, s("fabric", 12563884, {
        side: 2
    }), r, 6, (b, h) => {
        const m = 6 * h / c,
            w = yo(e(b + 1e-4, m)).sub(yo(e(b - 1e-4, m))),
            y = yo(e(b, m + 1e-4)).sub(yo(e(b, m - 1e-4))).cross(w).normalize();
        return yo(e(b, m)).addScaledVector(y, .004 + .009 * a0(h1 * h)).toArray()
    }, (b, h) => [b * 1.65, h * .143]);
    const d = o.rng(938);
    for (let b = 0; b < r; b++) {
        if (d() < .18) continue;
        const h = (b + d()) / r,
            [m, w, g] = e(h, 1),
            y = .032 * (d() - .5),
            M = .016 + d() * .037,
            z = 1 + Math.floor(d() * 3),
            v = b % 3 ? 11967351 : 7947829;
        for (let A = 0; A < z; A++) {
            const j = y + .013 * (d() - .5),
                S = M * (.55 + .52 * d()),
                T = S * (.25 + .46 * d()) + i1(0, S - w),
                V = M1(m) < .57 && g < 1.014 ? .326 : .003,
                I = i1(rs(w, V), w - S),
                D = [
                    [m + (A - 1) * .003, w, g],
                    [m + j * .42 + .005 * a0(4 * h), w * .56 + I * .44, g + .46 * T],
                    [m + j, I, g + T]
                ];
            f1(n, s("matte", v), D, .0016, 3, !1, 3)
        }
    }
    const p = s("iron", 10654584);
    f1(n, p, [
        [-.56, .001, -1.051],
        [-.562, .81, -1.051],
        [-.529, .878, -1.051],
        [-.43, .908, -1.053],
        [.391, .907, -1.052],
        [.533, .85, -1.053],
        [.549, .73, -1.05],
        [.561, .001, -1.043]
    ], .0175, 60, !1, 8);
    for (const b of [.37, .741]) i(n, "iron", 11446941, [-.555, b, -1.05], [.555, b, -1.05], .012, 8);
    for (let b = -.44; b < .5; b += .11) M1(b - .33) < .02 || (i(n, "iron", 8549726, [b, .37, -1.05], [b + .013 * a0(12 * b), .74, -1.05], .006, 6), x1(n, s("metal", 9859143), b, .393, -1.05, .011, .036, 7));
    for (const b of [-.557, .557]) x(n, "iron", 7693907, b, .146, -1.014, .055, .062, .105)
}

function Un(n, o, t, s, x, i, l, u = !1) {
    const {
        box: f
    } = o, e = j0(n, t, s, x, i), r = j0(e, 0, u ? .302 : 0, 0);
    u && (r.rotation.z = h1);
    const c = new I0(l).multiplyScalar(.86).getHex();
    f(r, "paint", c, 0, .012, 0, .495, .024, .352);
    for (const a of [-1, 1]) {
        const d = j0(r, 0, 0, 0, a === 1 ? 0 : h1);
        for (const [p, b, h] of [
                [.5, .35, 0],
                [.35, .5, h1 * .5]
            ]) {
            const m = j0(d, 0, 0, 0, h);
            for (const [g, y, M] of [
                    [.035, .035, .017],
                    [.081, .013, .012],
                    [.193, .049, .015],
                    [.275, .017, .017],
                    [.294, .016, .026]
                ]) f(m, "paint", l, 0, g, b / 2, p, y, M);
            const w = p > .4 ? 9 : 7;
            for (let g = 0; g <= w; g++) {
                const y = p * (g / w - .5),
                    M = M1(y) < .089 ? .172 : .23;
                f(m, "plastic", l, y, .173 - (.23 - M) / 2, b / 2, .014, M, .014)
            }
            for (const g of [-1, 1]) f(m, "paint", c, g * (p / 4 + .047), .238, b / 2, p / 2 - .092, .057, .014), f(m, "plastic", l, g * (p * .5 - .025), .158, b / 2 + .009, .014, .261, .017)
        }
    }
    return e
}

function gt(n, o, t, s, x, i, l, u = !1, f = !1) {
    const e = j0(n, s, x, i, l),
        r = u ? .038 : .031,
        c = j0(e, 0, f ? r : 0, 0);
    f && (c.rotation.x = h1 / 2);
    const a = o.mat("gloss", u ? 2698261 : 3677455),
        d = u ? .303 : .236,
        p = u ? .0136 : .012;
    uo(c, a, [
        [.002, .007],
        [r * .89, 0],
        [r, .005],
        [r, .018],
        [r, d * .59],
        [r * .966, d * .649],
        [r * .787, d * .706],
        [p + .001, d * .765],
        [p - .001, d - .023],
        [p + .002, d - .018],
        [p + .002, d - .011],
        [p + .001, d - .01],
        [p + .002, d - .007],
        [p + .002, d - .002],
        [p - .001, d],
        [p - .004, d],
        [p - .004, d - .016]
    ], 12), x1(c, o.mat("matte", 591364), 0, d - .016, 0, p - .004, .001, 8);
    const b = u ? 1.64 : 1.75,
        h = r + 95e-5;
    return N0(c, t.paper, 9, 1, (m, w) => [h * a0((m * 2 - 1) * b), d * (.57 - .366 * w), h * e1((m * 2 - 1) * b)], qt[u ? 2 : 0]), u && (x1(c, o.mat("metal", 5708310), 0, d - .033, 0, .0147, .032, 10), x1(c, o.mat("metal", 11704664), 0, d - .05, 0, .0149, .004, 10)), c
}

function ao(n, o, t, s, x, i, l, u = "lager") {
    const f = u === "tomato",
        e = u === "fallen",
        r = f ? .043 : .032,
        c = f ? .105 : .147,
        a = j0(n, s, x, i, l),
        d = j0(a, 0, e ? r + .001 : 0, 0);
    e && (d.rotation.x = h1 / 2);
    const p = o.mat("metal", 10919828);
    uo(d, p, [
        [0, .003],
        [r - .006, 0],
        [r, .008],
        [r, c - .014],
        [r - .004, c - .007],
        [r - .004, c - .003],
        [r - .002, c - .002],
        [r - .002, c],
        [r - .006, c],
        [r - .007, c - .004],
        [0, c - .004]
    ], 12);
    for (const b of [-1, 1]) N0(d, t.paper, 7, 1, (h, m) => {
        const w = h1 * (h - .5),
            g = r + 65e-5;
        return [b * a0(w) * g, c - .013 - m * (c - .022), b * e1(w) * g]
    }, qt[f ? 8 : 1]);
    if (f) {
        x1(d, o.mat("matte", 3548704), 0, c - .003, 0, r - .006, .002);
        const b = x1(d, p, 0, c + .016, -.024, r - .005, .0015);
        b.rotation.x = .675
    } else x1(d, o.mat("matte", 2169878), 0, c - .003, .011, .008, .001, 8), o.box(d, "metal", 13092539, 0, c, -.005, .011, .002, .019)
}

function rn(n, o, t, s, x, i, l, u, f, e = .004, r = qt[l]) {
    const c = j0(n, t, s, x, i),
        a = (d, p) => e * (.52 + .5 * a0(d * 9 - p * 5.7) + .33 * a0(d * 4 + p * 7)) + e * 1.35 * i1(M1(d * 2 - 1), M1(p * 2 - 1)) ** 12;
    return N0(c, o.paper, 8, 7, (d, p) => [(d - .5) * u, i1(0, .001 + a(d, p)), (p - .5) * f], r), c
}

function Rn(n, o, t, s, x, i, l, u, f, e, r, c = 12233355) {
    const a = j0(n, s, x, i, l);
    return o.box(a, "matte", c, 0, r / 2, 0, f, r, e), N0(a, t.paper, 1, 1, (d, p) => [(d - .5) * f, r + 5e-4, (p - .5) * e], qt[u]), a
}

function $a(n, o, t, s, x, i, l) {
    const {
        box: u,
        rod: f
    } = o, e = j0(n, s, x, i, l);
    u(e, "plastic", 2369059, 0, .087, 0, .304, .174, .098), u(e, "metal", 6774611, 0, .095, .049, .294, .141, .005);
    for (const r of [-.097, .097]) {
        const c = j0(e, r, .089, .054);
        c.rotation.x = h1 / 2, x1(c, o.mat("metal", 2697511), 0, 0, 0, .046, .006, 16), x1(c, o.mat("matte", 1250582), 0, .0036, 0, .041, .002, 16);
        for (let a = -6; a <= 6; a++) u(e, "metal", 3618611, r, .089 + .006 * a, .059, .082 * tn(1 - (a / 7) ** 2), .0025, .0025)
    }
    u(e, "plastic", 1579802, 0, .072, .054, .096, .078, .008), N0(e, t.paper, 1, 1, (r, c) => [(r - .5) * .084, .099 - c * .054, .059], qt[7]), u(e, "plastic", 2301980, 0, .149, .054, .27, .021, .007);
    for (let r = 0; r < 36; r++) u(e, "matte", 13741692, r * .007 - .126, .146, .058, .0013, r % 4 ? .005 : .012, .001);
    u(e, "matte", 11548440, .03, .149, .059, .003, .022, .001);
    for (const r of [-1, 1]) {
        const c = r * .112,
            a = j0(e, c, .175, .023);
        x1(a, o.mat("metal", 9865589), 0, .003, 0, .018, .009, 14), x1(a, o.mat("plastic", 2565667), 0, .01, 0, .015, .013, 14), u(a, "matte", 11048571, .007, .017, 0, .011, .001, .002, r * .24), u(e, "metal", 6905942, r * .147, .087, .052, .003, .161, .004);
        for (const d of [.028, .16]) f(e, "metal", 4537904, [r * .141, d, .052], [r * .141, d, .055], .0023, 6)
    }
    for (const r of [.014, .165]) u(e, "metal", 9339243, 0, r, .051, .295, .003, .004);
    for (let r = 0; r < 6; r++) u(e, "plastic", r ? 12038039 : 11350046, r * .021 - .053, .18, .029, .018, .009, .027);
    for (const r of [-.126, .126]) u(e, "plastic", 3420203, r, .207, 0, .011, .086, .016);
    u(e, "plastic", 2696483, 0, .254, 0, .258, .013, .021), f(e, "metal", 12300195, [-.132, .173, -.031], [-.195, .352, -.039], .0032, 6), f(e, "metal", 12102045, [-.195, .352, -.039], [-.246, .495, -.043], .0018, 6)
}

function qa(n, o, t, s, x, i) {
    const l = j0(n, t, s, x, i),
        u = o.mat("gloss", 13878953);
    uo(l, u, [
        [0, .006],
        [.03, .001],
        [.039, .005],
        [.042, .084],
        [.041, .087],
        [.039, .087],
        [.037, .018],
        [.032, .012],
        [0, .012]
    ], 14), x1(l, o.mat("gloss", 3547153), 0, .055, 0, .038, .002, 14), f1(l, u, [
        [.04, .071, 0],
        [.062, .068, 0],
        [.066, .046, 0],
        [.053, .025, 0],
        [.039, .022, 0]
    ], .005, 11, !1, 6), uo(l, o.mat("gloss", 2574432), [
        [.042, .081],
        [.043, .086],
        [.041, .089],
        [.038, .088],
        [.038, .084]
    ], 14)
}

function Ba(n, o, t) {
    const s = j0(n, 4.677, 0, 4.683, -1.647);
    Un(s, o, 0, 0, 0, .032, 5463881), Un(s, o, 0, .303, 0, 0, 3690570, !0);
    const x = j0(s, 0, .605, 0);
    $a(x, o, t, -.049, 0, -.077, -.047), qa(x, o, .156, 0, .074, -.5), Rn(x, o, t, -.128, 0, .063, .133, 7, .101, .063, .012, 2565415);
    const i = j0(x, -.027, 0, .106, -.39);
    o.box(i, "plastic", 2237730, 0, .006, 0, .101, .012, .063), o.box(i, "paper", 13615779, 0, .0126, -.015, .082, .001, .012);
    for (const a of [-1, 1]) x1(i, o.mat("matte", 9997687), a * .022, .0125, .002, .007, .002, 9), x1(i, o.mat("matte", 1381652), a * .022, .013, .002, .005, .002, 8);
    o.block(4.677, 4.683, .522, .382, -1.647);
    const l = j0(n, 4.391, .001, 4.923, -1.032);
    for (let a = 0; a < 3; a++) o.box(l, "paper", [11306590, 6915214, 11835761][a], 0, .011 + a * .022, 0, .183, .022, .239, [.167, -.036, .022][a]);
    const u = j0(l, 0, .066, .002, -.109);
    o.box(u, "paper", 12367261, 0, .009, 0, .167, .018, .23), o.box(u, "paint", 6965296, 0, .019, 0, .175, .003, .239), o.box(u, "fabric", 5389871, -.081, .011, 0, .016, .024, .24), o.box(u, "paper", 13615012, .009, .021, -.054, .093, .001, .048, -.034), rn(n, t, 4.264, .001, 5.148, -2.066, 4, .13, .185, .003, (a, d) => qt[4](.47 + .51 * a, .08 + .65 * d)), ao(n, o, t, 4.716, .002, 5.065, -1.57, "tomato"), gt(n, o, t, 4.99, 0, 4.926, -.926, !0), gt(n, o, t, 4.694, 0, 5.214, -1.759, !1, !0);
    const f = o.mat("matte", 2105375);
    f1(n, f, [
        [4.799, .639, 4.701],
        [4.926, .627, 4.672],
        [4.984, .048, 4.575],
        [5.022, .009, 4.433],
        [4.817, .006, 4.325],
        [4.599, .006, 4.328],
        [4.48, .006, 4.388]
    ], .0042, 41, !1, 5);
    const e = j0(n, 4.467, .013, 4.397, -.962);
    o.box(e, "plastic", 2368807, 0, 0, 0, .03, .024, .044);
    for (const a of [-.009, .009]) o.rod(e, "metal", 9929847, [a, 0, .02], [a, 0, .038], .0023, 6);
    const r = Rn(n, o, t, 4.016, .001, 4.792, -.632, 7, .101, .063, .012, 2433823),
        c = new o1([
            [-.021, .009, .018],
            [-.057, .006, .094],
            [-.147, .009, .129],
            [-.202, .021, .078],
            [-.177, .008, .036],
            [-.123, .006, .078],
            [-.153, .016, .147],
            [-.257, .003, .166],
            [-.334, .012, .097],
            [-.336, .008, .043],
            [-.263, .007, .084],
            [-.304, .018, .137],
            [-.395, .004, .094],
            [-.413, .003, .038]
        ].map(yo));
    N0(r, o.mat("matte", 3220762, {
        side: 2
    }), 84, 1, (a, d) => {
        const p = c.getPoint(a),
            b = (d - .5) * .0046;
        return [p.x + b * a0(23 * a), p.y + b * e1(23 * a), p.z + b * a0(16 * a)]
    })
}

function m3(n, o, t, s, x, i) {
    const l = j0(n, t, 0, s, x),
        u = o.mat("matte", 2433822),
        f = o.mat("squat-hide", 11112822, {
            ...Be,
            roughness: .576,
            bump: .86
        }),
        e = o.mat("matte", 6902843),
        r = g => [.057 * a0(g) * (.926 + .13 * e1(g)) - .007 * i * i1(0, e1(g)), .148 * e1(g)];
    for (let g = 0; g < 10; g++) {
        const y = (g - 4.5) * .026,
            M = .091 * tn(1 - (y / .15) ** 2);
        for (const z of [-1, 1]) o.box(l, "matte", 2697250, M * .25 * z, .007, y, .51 * M, .014, .017, -.29 * z)
    }
    N0(l, u, 26, 4, (g, y) => {
        const [M, z] = r(g * Ht), v = y === 1 ? .94 : y === 0 ? .85 : 1;
        return [M * v, .008 + y * .027 + .011 * i1(0, z * 7) ** 3, z * v]
    }, void 0, !0);
    const c = [
        [1, 1, 0, .032],
        [.997, 1, 0, .052],
        [.96, .955, -.004, .072],
        [.861, .791, -.024, .089],
        [.86, .492, -.067, .106],
        [.811, .394, -.076, .143],
        [.886, .436, -.074, .167],
        [.868, .401, -.074, .183],
        [.76, .368, -.074, .182],
        [.656, .326, -.074, .16]
    ];

    function a(g, y) {
        const M = Ht * g,
            z = y * (c.length - 1),
            v = Math.floor(z),
            [A, j, S, T] = c[v].map((D, L) => c2.lerp(D, c[Math.min(v + 1, c.length - 1)][L], z - v)),
            [V, I] = r(M);
        return [V * A + .014 * i * y * y + .004 * a0(5 * M + 11 * y) * y, T + .007 * a0(4 * M + 6 * y) * y * y + .013 * i1(0, I * 7) ** 4 * (1 - y), I * j + S + .005 * a0(3 * M + 18 * y) * y]
    }
    const d = g => (g + 1) % 1;
    N0(l, f, 26, 18, (g, y) => a(d(g - .5), y), (g, y) => Ln[1](g * .83 + .08, y * .363 + .065), !0), x1(l, u, .009 * i, .145, -.074, .037, .005, 13);
    const b = o.mat("matte", 4272676);
    for (const g of [.035, .743]) {
        const y = [];
        for (let M = 0; M < 26; M++) y.push(a(M / 26, g));
        f1(l, g > .5 ? u : b, y, g > .5 ? .005 : .003, 26, !0, 5)
    }
    N0(l, o.mat("fabric", 5323563, {
        side: 2
    }), 8, 12, (g, y) => {
        const M = a(d((g - .5) * .166), .325 + .45 * y);
        return [M[0], M[1] + .002 + .027 * y ** 6, M[2] + .002 - .014 * y ** 6]
    }, (g, y) => [g * .21, y * .47]);
    const h = (g, y) => {
            const M = .088 + g * .009,
                [z, v, A] = a(d(y * M), .332 + .088 * g);
            return [z + .002 * y, v + .002, A + .002]
        },
        m = o.mat("matte", 4141089);
    for (const g of [-1, 1]) {
        const y = [];
        for (let z = 0; z < 5; z++) {
            const v = h(z, g);
            y.push(Dt(v, [g * .004, 0, -.004]));
            const A = Dt(v, [g * .003, .002, .003]);
            if (o.rod(l, "metal", 9600084, v, A, .0053, 7), o.rod(l, "matte", 3156255, A, Dt(A, [g * .001, 0, .001]), .0028, 6), !z) continue;
            const j = h(z - 1, -g),
                S = [v];
            for (let T = 1; T < 6; T++) {
                const V = T / 6,
                    I = a(d((.088 + (z - V) * .009) * g * (1 - 2 * V)), .332 + .088 * (z - V)),
                    D = .0065 + .0018 * g;
                S.push(Dt(I, [0, D, D]))
            }
            f1(l, e, [...S, j], .0018, 9, !1, 4)
        }
        const M = a(d(.247 * g), .113);
        f1(l, m, [M, ...y], .0023, 12, !1, 4)
    }
    const w = h(4, i);
    f1(l, e, [w, [.062 * i, .091, .012],
        [.074 * i, .012, .042],
        [.079 * i, .003, .111],
        [.099 * i, .003, .154],
        [.116 * i, .003, .134]
    ], .0019, 18, !1, 4)
}

function Ea(n, o, t) {
    const {
        mat: s,
        box: x,
        rod: i
    } = o, l = j0(n, 4.646, 0, -3.562, -1.512);
    o.block(4.646, -3.562, 2.184, .951, -1.512);
    const u = t.leather,
        f = s("matte", 5515803),
        e = s("metal", 9334340),
        r = Ln[1],
        c = o.rng(778344),
        a = s("matte", 3678489),
        d = (y, M = 1) => (z, v, A) => [.007 * a0(9 * v + y - 2 * z) + .006 * a0(4 * v + 4 * z), M * ((.006 * a0(7 * z - 3 * v + y) + .0016 * e1(24 * z + 5 * v) + .0023 * a0(14 * v - 9 * z)) * (1 - A) + .004 * a0(5 * v - 6 * z + y)), .009 * a0(8 * z + y - 4 * v)];
    for (const y of [-1, 1]) {
        const M = y * .968;
        for (const j of [-.342, .359]) {
            const S = j0(l, M, .0029, j);
            S.rotation.z = -y * .093, uo(S, s("wood", 6637110), [
                [.031, 0],
                [.036, .016],
                [.029, .025],
                [.026, .061],
                [.051, .109],
                [.051, .135]
            ], 9), x1(S, e, 0, .022, 0, .035, .008, 9)
        }
        const z = ko(l, u, f, r, .244, .48, .846, {
            cols: 10,
            rows: 19,
            edge: .79,
            corner: .069,
            swell: .026,
            warp: d(y, 1.5),
            mapping: (j, S) => r(.39 + .28 * j, .05 + .85 * S),
            panels: (j, S, T) => j % 2 ? r(.17 + .71 * S, .12 + .5 * T) : r(.147 + .218 * S, .527 + .414 * T)
        });
        z.body.position.set(M, .388, .031), z.body.rotation.z = -y * .036, ko(l, u, f, r, .28, .145, .833, {
            cols: 12,
            rows: 20,
            edge: .51,
            corner: .089,
            swell: .011,
            cordRadius: .0042,
            warp: d(y + 4),
            mapping: (j, S) => r(.177 + .319 * j, .045 + .877 * S)
        }).body.position.set(M, .619, .039);
        const A = [];
        for (let j = 0; j < 8; j++) {
            const S = .197 + j * .051,
                T = [M + y * .083, S, .456 + .022 * a0(j * .434)];
            A.push(T), i(l, "metal", 9924419, T, Dt(T, [0, 0, .006]), .005, 6)
        }
        f1(l, a, A, .0038, 8, !1, 4)
    }
    x(l, "wood", 6371880, 0, .156, 0, 2.147, .091, .825), x(l, "fabric", 6046515, 0, .223, 0, 2.112, .054, .787), x(l, "wood", 8739638, 0, .136, .407, 2.118, .051, .041), x(l, "wood", 6767915, 0, .251, .407, 2.065, .047, .05);
    for (const y of [.211, .382, .556]) {
        const M = [];
        for (let z = 0; z <= 30; z++) {
            const v = z / 30;
            M.push([y + .051 * e1(v * h1 * 7), .138 + v * .129, .403 + .036 * a0(v * h1 * 7) + .043 * a0(h1 * v)])
        }
        f1(l, s("rust", 9927002), M, .0044, 32, !1, 4)
    }
    const p = (y, M) => {
        const z = To(a0(y * 4.65 - .15) * 1.61),
            v = .057 * d1((y - .39) / .27) * a0(y * 18) + .017 * a0(58 * y) + .009 * e1(114 * y);
        return [.109 + .638 * y, .262 - M * (.149 - .107 * z + v), .444 + .037 * a0(M * h1 * .52) * z + .009 * a0(y * 23)]
    };
    N0(l, u, 42, 6, p, (y, M) => r(.12 + y * .739, .481 + .18 * M));
    for (const [y, M] of [
            [-.426, 1.072],
            [.854, .22]
        ]) N0(l, u, 18, 4, (z, v) => [y + M * (z - .5), .265 - v * .152, .447 + .011 * a0(v * h1) + .004 * a0(z * 12)], (z, v) => r(.092 + .87 * z, .141 + .151 * v));
    for (let y = 0; y < 29; y++) {
        const [M, z, v] = p(Math.round((.125 + c() * .686) * 42) / 42, 1);
        i(l, "fabric", y % 3 ? 13343601 : 8413249, [M, z, v], [M + .02 * (c() - .5), z - .062 * c(), v + .013], .0017, 3)
    }
    f1(l, f, [
        [-.957, .27, .446],
        [-.18, .27, .451],
        [.299, .267, .444],
        [.602, .268, .444],
        [.96, .266, .446]
    ], .005, 20);
    const b = [];
    for (let y = 0; y < 2; y++) {
        const M = 6 - y;
        for (let z = 0; z < M; z++) b.push([.145 + .71 * (z + .5 * y) / 5, .261 + .348 * y])
    }

    function h(y, M) {
        let z = 0;
        for (const [v, A] of b) {
            const j = (.5 * y + .5 - v) * 2.113,
                S = (.5 * M + .5 - A) * .742,
                T = j * j + S * S;
            if (T > .033) continue;
            const V = qe(-184 * T),
                I = d1((S + j * .733) * 76) + d1((S - j * .733) * 71);
            z += .044 * V + .014 * I * qe(-91 * T)
        }
        return z
    }
    const m = ko(l, u, f, r, 2.119, .229, .739, {
        cols: 65,
        rows: 28,
        edge: .633,
        corner: .115,
        warp: d(1.38, 1.32),
        indent: h,
        mapping: (y, M) => r(.04 + .911 * y, .058 + .445 * M)
    });
    m.body.position.set(0, .582, -.302), m.body.rotation.set(1.354, .017, -.015);
    for (const [y, M] of b) {
        const [z, v, A] = m.face(y, M);
        x1(m.body, s("matte", 4859676), z, v + .022, A, .015, .018, 9)
    }
    for (const y of [-1, 1]) {
        const M = y > 0,
            z = ko(l, u, f, r, .839, .183, .649, {
                cols: 26,
                rows: 22,
                edge: .72,
                corner: .066,
                swell: .012,
                underside: !0,
                warp: d(3.21 * y, 1.24),
                indent: (v, A) => (M ? .022 : .039) * d1(v * 1.79 + .132) * d1(A * 1.62 + .31) + .009 * d1(7 * (v + .61 + A * .127)),
                mapping: M ? ((v, A) => r(.89 - v * .882, .063 + A * .93)) : ((v, A) => r(.087 + v * .889, .946 - .842 * A))
            });
        z.body.position.set(y * .422, .362, M ? .213 : .128), z.body.rotation.set(M ? .093 : .013, M ? -.128 : .017, M ? -.033 : -.019)
    }

    function w(y, M) {
        const z = 2 * M - 1,
            v = .262 + .035 * a0(7 * y),
            A = i1(0, M1(z) - .27),
            j = (z > 0 ? .351 : .521) * A,
            S = .011 * a0(6 * h1 * y + 3 * M) + .008 * a0(9 * h1 * y + 7 * M),
            T = .194 * To(M1(z) / .314) + A * .035;
        return [-.976 + Math.sign(z) * (T + .026 * A + S * rs(1, A * 4)), .719 - .032 * To(M1(z) / .36) - j + S * (1 - A), .161 + (y - .5) * .436 + .063 * z - .06 * v]
    }
    const g = s("fabric", 9541262, {
        side: 2
    });
    N0(l, g, 24, 31, w, (y, M) => [y * .53, M * .82]);
    for (const y of [.047, .083, .891, .922]) N0(l, s("fabric", 4478802, {
        side: 2
    }), 24, 1, (M, z) => {
        const v = w(M, y + .012 * z);
        return v[0] += y < .5 ? -.0025 : .0025, v
    })
}

function Oa(n, o, t) {
    const s = j0(n, 3.319, 0, -3.531, -.081),
        x = o.rng(9284),
        i = (u, f) => {
            const e = 2 * u - 1,
                r = 2 * f - 1,
                c = .127 * d1(5.4 * (u - .079)) * d1(7.9 * (f - .98)),
                a = .038 * d1(24 * (f - .083 + .078 * a0(5 * u))) * d1(2.8 * (u - .31)),
                d = .025 * d1(36 * (u - .061 + .057 * a0(4 * f + 1.5))) * d1(3.8 * (f - .362)),
                p = .009 * (a0(41 * e + 7 * r) + .53 * e1(51 * r - 7 * e));
            return [.991 * e + p * e ** 10 + .069 * c, .009 + c + a + d + .006 * (.53 + .47 * a0(11 * e + 27 * r)) * i1(M1(e), M1(r)) ** 9, 1.458 * r + p * r ** 12 - .55 * c]
        };
    N0(s, t.rug, 37, 48, i);
    const l = T2(i, 37, 48);
    f1(s, o.mat("matte", 5588021), l, .0055, l.length, !0, 4);
    for (const u of [0, 1])
        for (let f = 0; f < 126; f++) {
            if (x() < .21) continue;
            const [e, r, c] = i((f + x()) / 126, u);
            o.rod(s, "matte", x() < .5 ? 8678995 : 10786423, [e, r, c], [e + (x() - .5) * .025, i1(.0036, r - .035), c + (u ? 1 : -1) * (.021 + x() * .049)], .0037, 3)
        }
}

function Ca(n, o, t) {
    const {
        box: s,
        rod: x,
        mat: i
    } = o, l = j0(n, 3.208, .009, -3.579, -1.708);
    o.block(3.208, -3.579, 1.253, .643, -1.708);
    for (const c of [-1, 1]) Un(l, o, c * .401, 0, 0, c * 1.573, c < 0 ? 4081210 : 7354673), s(l, "wood", 11182479, c * .406, .317, 0, .081, .03, .551);
    for (let c = 0; c < 4; c++) {
        s(l, "wood", [12366496, 15062458, 12037274, 13748665][c], 0, .353, (c - 1.5) * .157, c === 1 ? 1.269 : 1.252, .042, .151, .002 * c);
        for (const a of [-1, 1]) x(l, "metal", 7824465, [a * .416, .373, (c - 1.5) * .157], [a * .416, .375, (c - 1.5) * .157], .005, 6)
    }
    const u = j0(l, 0, .374, 0);
    rn(u, t, -.251, 0, .033, .234, 3, .331, .424, .002), rn(u, t, -.062, .003, .069, .358, 4, .183, .234, .002), gt(u, o, t, -.501, 0, -.153, -.442, !0), gt(u, o, t, -.471, 0, .111, .287), gt(u, o, t, .391, 0, .188, -.936), ao(u, o, t, .441, 0, -.194, -.037), ao(u, o, t, .293, 0, -.164, -1.71, "fallen"), Rn(u, o, t, .261, 0, .134, -.521, 6, .053, .083, .024);
    const f = j0(u, .181, 0, .196, .682);
    s(f, "plastic", 9652523, 0, .008, 0, .019, .016, .061), s(f, "metal", 8420722, 0, .008, .035, .017, .015, .012), x(f, "metal", 5854801, [0, .001, .042], [0, .015, .042], .0042, 7);
    const e = j0(u, .121, 0, -.033, .353);
    uo(e, i("iron", 9996146), [
        [.005, 0],
        [.068, .001],
        [.077, .026],
        [.073, .028],
        [.069, .026],
        [.062, .009],
        [0, .007]
    ], 16), x1(e, i("concrete", 6509642), 0, .012, 0, .061, .009, 14);
    const r = o.rng(9031);
    for (let c = 0; c < 17; c++) {
        const a = j0(e, (r() - .5) * .079, .024 + r() * .007, (r() - .5) * .08, r() * Ht);
        x(a, "matte", 11828295, [0, 0, -.013], [0, 0, .003], .0042, 6), x(a, "paper", 14405043, [0, 0, .003], [0, 0, .013], .0042, 6), x(a, "matte", 5327688, [0, 0, .013], [.003, 0, .016], .0041, 5)
    }
}

function Ic(n, o, t, s, x) {
    const i = o.rng(s),
        l = [],
        u = [],
        f = [],
        e = [],
        r = [13615009, 8414018, 7693910, 12627342, 9337445, 15063751, 7887682].map(a => new I0(a));
    for (const [a, d, p, b, h] of x)
        for (let m = 0; m < h; m++) {
            const w = i() * Ht,
                g = b * tn(i()) * (.56 + .44 * i()),
                y = a + g * e1(w),
                M = d + g * a0(w),
                z = i() * Ht;
            if (m % 11 === 1) {
                const v = j0(n, y, p + .001, M, z),
                    A = [3, 3, 4, 0, 6, 5][Math.floor(i() * 6)],
                    j = i() * .63,
                    S = i() * .52,
                    T = .026 + .055 * i(),
                    V = .05 + .072 * i(),
                    I = .013 + .025 * i();
                N0(v, t.paper, 4, 4, (D, L) => [(D - .5) * T + .008 * a0(12 * L + 20 * z), I * M1(a0(L * 6.37 + D * 5 - 2 * z)) ** 3 * (.29 + D * L * .82), (L - .5) * V + .012 * a0(14 * D + 9 * z)], (D, L) => qt[A](j + .27 * D, S + .35 * L))
            } else if (m % 37 === 3) {
                const v = j0(n, y, p + .001, M, z),
                    A = i() < .5 ? 6902823 : 7487800;
                uo(v, o.mat("metal", A), [
                    [.004, 0],
                    [.015, .001],
                    [.016, .005],
                    [.013, .006],
                    [0, .006]
                ], 10)
            } else if (m % 25 === 9) {
                const v = j0(n, y, p + .004, M, z);
                o.rod(v, "matte", 9723184, [0, 0, 0], [.016, 0, 0], .004, 5), o.rod(v, "paper", 11838346, [.016, 0, 0], [.026, 0, .002], .004, 5), o.rod(v, "matte", 5327687, [.026, 0, .002], [.032, 0, .004], .004, 4)
            } else {
                const v = r[Math.floor(i() * r.length)],
                    A = .004 + .037 * i() ** 3,
                    j = l.length / 3,
                    S = A * (.18 + .31 * i()),
                    T = i(),
                    V = i();
                l.push(y, p + S, M), u.push(T, V), e.push(v.r, v.g, v.b);
                for (let I = 0; I < 5; I++) {
                    const D = z + (I + (i() - .5) * .49) * Ht / 5,
                        L = e1(D) * A,
                        P = a0(D) * A;
                    l.push(y + L, p + 1e-4, M + P), u.push(T + L, V + P), e.push(.72 * v.r, .72 * v.g, .72 * v.b), f.push(j, j + 1 + (I + 1) % 5, j + 1 + I)
                }
            }
        }
    const c = new p1;
    c.setAttribute("position", new v0(l, 3)), c.setAttribute("uv", new v0(u, 2)), c.setAttribute("color", new v0(e, 3)), c.setIndex(f), c.computeVertexNormals(), Hn(n, c, o.mat("concrete", 15723494))
}

function Ua(n, o, t) {
    Oa(n, o, t), Ea(n, o, t), Ca(n, o, t);
    const s = Un(n, o, 4.463, 0, -2.085, -1.784, 6307120),
        x = o.rng(121374);
    for (let i = -2; i <= 2; i++)
        for (let l = -1; l <= 1; l++) x() < .39 || gt(s, o, t, .086 * i, .023, .088 * l, x() * Ht, x() < .85);
    Un(n, o, 2.553, .009, -2.614, -.614, 3491904, !0), Rn(n, o, t, 2.582, .311, -2.612, -.859, 5, .218, .268, .011), ao(n, o, t, 2.887, .009, -2.483, .77, "fallen"), gt(n, o, t, 3.947, .009, -2.403, .683, !1, !0), gt(n, o, t, 4.034, 0, -1.965, .542, !0), rn(n, t, 3.151, .011, -2.468, -2.147, 3, .199, .255, .009, (i, l) => qt[3](i * .553, l * .841)), rn(n, t, 2.69, .009, -4.373, -.721, 4, .12, .17, .006, (i, l) => qt[4](i * .49, .611 + l * .39)), ao(n, o, t, 2.655, .009, -4.141, -.725, "fallen"), ao(n, o, t, 3.93, .009, -4.524, 1.43), gt(n, o, t, 3.105, .011, -4.659, -1.143, !1, !0), gt(n, o, t, 4.545, 0, -4.913, -1.598, !0), Ic(n, o, t, 741315, [
        [4.739, -2.047, 0, .382, 82],
        [4.583, -4.88, 0, .404, 67],
        [2.642, -2.844, .009, .29, 41],
        [3.733, -3.077, .009, .376, 51],
        [3.607, -4.365, .009, .336, 34],
        [2.791, -5.192, 0, .155, 28]
    ])
}

function Ra(n, o) {
    const {
        rod: t,
        mat: s
    } = o, x = -1.05, i = 1.6 / 12, l = j0(n, -9, -1.12 - (5.5 - x) * i, x);
    l.rotation.x = -Math.atan(i);
    const u = j0(l, 0, 0, 0, .684);
    o.block(-9, x, .455, .493, .684, -3.2, -.25);
    const f = s("iron", 6783102),
        e = s("wood", 15254162, {
            side: 2
        }),
        r = s("wood", 12161893, {
            side: 2
        }),
        c = s("wood", 8872508, {
            side: 2
        });
    for (const w of [-1, 1]) {
        const g = w * .188,
            y = [g * 1.14, .022, .226],
            M = w < 0 ? [g * 1.405, .009, -.319] : [g * 1.12, .021, -.251];
        f1(u, f, [y, [g * .998, .353, .142],
            [g, .38, .119],
            [g, .399, .087],
            [g, .402, -.121],
            [g, .392, -.165],
            [g, .358, -.189], w < 0 ? [g, .195, -.202] : [g * 1.055, .186, -.215], M
        ], .0125, 34, !1, 9);
        for (const v of [y, M]) {
            const [A, j, S] = v;
            t(u, "matte", 2433821, [A, 0, S], [A, j + .018, S], .0147, 8)
        }
        const z = j0(u);
        z.rotation.z = .031 * w, f1(z, f, [
            [g, .41, -.119],
            [g, .441, -.186],
            [g, .509, -.214],
            [g, .632, -.236],
            [g, .811, -.282]
        ], .0118, 20, !1, 9), x1(z, s("matte", 2564127), g, .818, -.282, .012, .014, 8), t(u, "iron", 6516328, [g, .294, .155], [g, .294, -.191], .0078, 8)
    }
    for (const w of [.142, -.175]) t(u, "iron", 6913919, [-.195, .402, w], [.195, .402, w], .0118, 8);
    const a = w => .692 + .052 * a0(7 * w) - .019 * a0(21 * w) + .033 * a0(69 * w) + .019 * e1(42 * w);

    function d(w, g, y, M, z, v) {
        const A = (S, T) => Dt(w(S, T), z),
            j = (S, T) => {
                const [V, I, D] = w(S, T);
                return M[1] ? [D + .281, V + .283] : [V + .752, I - .317]
            };
        N0(u, e, g, y, w, j), N0(u, c, g, y, A, j, !0);
        for (const S of [0, 1]) N0(u, r, g, 1, (T, V) => Dt(w(T, S), z.map(I => I * V)), (T, V) => [T * .49, V * .011]), N0(u, r, y, 1, (T, V) => Dt(w(S, T), z.map(I => I * V)), (T, V) => [T * .45, V * .011]);
        for (const S of v) {
            const T = w(S, .461);
            t(u, "metal", 7300434, T, Dt(T, M), .007, 8)
        }
    }

    function p(w, g) {
        const y = 2 * w - 1,
            M = 2 * g - 1;
        return [.217 * y * (1 - .056 * M ** 8), .447 + .011 * y * y - .024 * d1(M * 1.52) - .02 * i1(0, M) ** 7, .202 * M * (1 - .05 * y ** 8) + .018]
    }
    d(p, 15, 12, [0, .003, 0], [0, -.013, 0], [.139, .877]);

    function b(w, g) {
        const y = 2 * w - 1,
            M = 2 * g - 1;
        return [.224 * y * (1 - .056 * M ** 8), .733 - .1 * M - .017 * y * y, -.255 + .041 * y * y + .023 * M]
    }
    d((w, g) => b(w * a(g), g), 9, 23, [0, 0, .003], [0, 0, -.012], [.193]), d((w, g) => {
        const y = .031 + a(.443 + .557 * g),
            M = b(y + (.997 - y) * w, .443 + .557 * g);
        return M[1] -= .061 * (1 - w) ** 1.5, M[2] += .015 * (1 - w), M
    }, 6, 17, [0, 0, .003], [0, 0, -.012], [.617]);
    const h = o.rng(741);
    for (let w = 0; w < 17; w++) {
        const g = Math.round(h() * 23) / 23,
            y = b(a(g) - .018, g);
        t(u, "wood", 13876881, y, Dt(y, [.011 + .033 * h(), .013 * (h() - .5), -.011 * h()]), .0017, 4)
    }
    const m = j0(u, .175, .003, .418, .288);
    N0(m, e, 12, 16, (w, g) => [.142 * (w - .5) + .047 * (1 - w) * a0(46 * g), .009 * (w - .5) ** 2, .108 * (g - .5)], (w, g) => [w * .142, g * .108]);
    for (let w = 0; w < 20; w++) {
        const g = .008 + h() * .275,
            y = .251 + h() * .223;
        t(u, "wood", w % 3 ? 16107929 : 12161379, [g, .003, y], [g + .07 * h(), .003, y + .078 * (h() - .5)], .0025, 4)
    }
}

function Fa(n, o) {
    const t = j0(n, 3.682, 0, 2.284, -.982),
        {
            mat: s,
            box: x,
            rod: i
        } = o,
        l = s("fabric", 9012834, {
            side: 2
        }),
        u = s("matte", 4668973),
        f = s("fabric", 5458739, {
            side: 2
        }),
        e = (c, a) => {
            const d = c * 2 - 1,
                p = (a - .5) * Ht,
                b = 1 - .375 * d ** 8,
                h = .017 * a0(p * 5.2 + 9 * d) + .006 * a0(22 * d - 7 * p),
                m = .141 + (.139 + h) * e1(p) * b - .047 * d1(3 * d) * i1(0, e1(p));
            return [.307 * d + .008 * a0(p * 5 + d * 7), i1(5e-4, m), (.161 + h) * a0(p) * b]
        };
    N0(t, l, 26, 23, e, (c, a) => [c * .628, a * .87]);
    for (const c of [0, 1]) {
        const a = [];
        for (let d = 0; d < 24; d++) a.push(e(c, d / 24));
        f1(t, u, a, .0048, 24, !0, 4), N0(t, l, 23, 5, (d, p) => {
            const b = e(c, d);
            return [b[0] + (c - .5) * .064 * p, .137 + (b[1] - .137) * (1 - p), b[2] * (1 - p)]
        }, (d, p) => [d * .68, p * .154])
    }
    const r = [];
    for (let c = 0; c <= 26; c++) r.push(e(c / 26, .5));
    f1(t, u, r, .0068, 26, !1, 4);
    for (const c of [.227, .783]) N0(t, f, 4, 23, (a, d) => {
        const p = e(c + (a - .5) * .063, d);
        return [p[0], i1(3e-4, p[1] + .005 * e1(Ht * (d - .5))), p[2] * 1.033]
    }, (a, d) => [a * .045, d * .886]);
    for (const c of [-1, 1]) f1(t, f, [e(.227, .5 + .073 * c), [-.147, .319, .108 * c],
        [-.016, .366, .154 * c],
        [.118, .316, .102 * c], e(.783, .5 + .073 * c)
    ], .011, 18, !1, 5);
    x(t, "metal", 11708535, -.084, .247, 0, .032, .006, .012);
    for (let c = 0; c < 4; c++) {
        const a = .282 - .074 * c;
        i(t, "metal", 9731937, [a, .254, -.021], [a, .265, -.018], .006, 5)
    }
}

function _a(n, o, t) {
    const s = j0(n, 4.059, 0, 3.56, -1.653);
    Xa(s, o, t), o.block(4.059, 3.56, 1.173, 2.141, -1.653), Ba(n, o, t), m3(n, o, 3.378, 4.414, -1.396, 1), m3(n, o, 3.468, 4.611, -1.946, -1), Fa(n, o), gt(n, o, t, 3.063, 0, 2.253, .638), ao(n, o, t, 3.148, 0, 2.081, .163, "fallen"), Rn(n, o, t, 2.921, 0, 2.336, .327, 6, .053, .083, .024), rn(n, t, 2.752, .001, 3.067, -.656, 3, .278, .335, .014, (i, l) => qt[3](.07 + .9 * i, .231 + .76 * l)), ao(n, o, t, 2.618, .003, 3.775, -2.14, "fallen");
    const x = o.rng(41993);
    for (let i = 0; i < 5; i++) {
        const l = j0(n, 4.629 + x() * .501, 2e-4, 2.084 + x() * .445),
            u = .046 + x() * .128,
            f = o.mat("matte", i === 1 ? 9192244 : 12298375);
        uo(l, f, [
            [.001, 0],
            [.052, 0],
            [.047, .008],
            [.033, .013],
            [.03, u - .011],
            [.027, u],
            [.014, u - .012],
            [0, u - .014]
        ], 10), o.rod(l, "matte", 3746080, [0, u - .017, 0], [.006, u - .003, 0], .0016, 4);
        for (let e = 0; e < 4; e++) {
            const r = i + 1.6 * e,
                c = e1(r),
                a = a0(r),
                d = (.17 + .69 * M1(a0(i + 3 * e))) * u;
            f1(l, f, [
                [.022 * c, u - .003, .022 * a],
                [.029 * c, u - .009, .029 * a],
                [.031 * c, u - d, .031 * a]
            ], .0036, 5, !1, 4);
            const p = x1(l, f, .041 * c, .002, .04 * a, .022, .005, 8);
            p.scale.x = .5 + .4 * e1(2 * i + e)
        }
    }
    Ic(n, o, t, 35751, [
        [4.873, 2.117, 0, .357, 74],
        [4.81, 4.928, 0, .383, 81],
        [3.037, 4.634, 0, .312, 41],
        [2.717, 2.563, 0, .405, 43],
        [3.377, 2.834, 0, .32, 43],
        [2.573, 3.737, 0, .283, 38]
    ])
}

function o8(n, o) {
    const t = {
            cloth: o.mat("squat-fabric", 16777215, {
                ...Be,
                roughness: .91,
                bump: .67
            }),
            leather: o.mat("squat-hide", 15265009, {
                ...Be,
                roughness: .576,
                bump: .86
            }),
            paper: o.mat("squat-printed", 16777215, {
                map: "/art/ephemera.webp",
                roughness: .779,
                side: 2
            }),
            rug: o.mat("squat-rug", 16777215, {
                map: "/art/souvenir-rug.webp",
                roughness: .981,
                side: 2
            })
        },
        s = j0(n),
        x = j0(n),
        i = j0(n);
    s.name = "The camp", x.name = "The sitting room", i.name = "The school chair", _a(s, o, t), Ua(x, o, t), Ra(i, o)
}
const Fn = Math.PI / 2,
    C1 = Math.PI * 2,
    Na = -4.5,
    V1 = n => 11.2 - .034 * n * n,
    Xn = n => Math.atan(-.068 * n),
    $0 = (n, o, t) => new o0(n, V1(n) - o, t),
    y0 = (n, o, t) => new o0(n, o, t),
    U0 = 3.5,
    as = [0, 3, -5],
    D2 = [-4, -3, -2, 1, 2, 3],
    g3 = 8231573,
    Yc = 15459014,
    io = 8416601,
    Yo = 4604476,
    V2 = 3749423;

function it(n, o = 0, t = 0, s = 0) {
    const x = new t1;
    return x.position.set(o, t, s), n.add(x), x
}
class et {
    pos = [];
    col = [];
    uv = [];
    index = [];
    constructor(o) {
        this.material = o
    }
    vertex(o, t, s, x, i = 1) {
        this.pos.push(o.x, o.y, o.z), this.col.push(x.r * i, x.g * i, x.b * i), this.uv.push(t, s)
    }
    quad(o, t, s, x, i, l = 0, u = 0, f = 1) {
        const e = this.pos.length / 3,
            r = new I0(i),
            c = o.distanceTo(t),
            a = o.distanceTo(x);
        this.vertex(o, l, u, r, f), this.vertex(t, l + c, u, r, f), this.vertex(s, l + c, u + a, r, f), this.vertex(x, l, u + a, r, f), this.index.push(e, e + 1, e + 2, e, e + 2, e + 3)
    }
    stud(o, t, s, x, i = .021, l = 11967351) {
        const u = this.pos.length / 3,
            f = new I0(l);
        this.vertex(y0(o, t, s + .88 * i * x), o, t, f);
        for (let e = 0; e < 6; e++) {
            const r = o + i * Math.cos(e * C1 / 6),
                c = t + i * Math.sin(e * C1 / 6);
            this.vertex(y0(r, c, s), r, c, f, .58), this.index.push(u, u + 1 + e, u + 1 + (e + 1) % 6)
        }
    }
    finish(o, t = !1) {
        if (!this.pos.length) return;
        const s = new p1;
        for (const [i, l, u] of [
                ["position", this.pos, 3],
                ["color", this.col, 3],
                ["uv", this.uv, 2]
            ]) s.setAttribute(i, new v0(l, u));
        s.setIndex(this.index), s.computeVertexNormals();
        const x = new L0(s, this.material);
        return x.userData.noBake = t, o.add(x), x
    }
}

function o2(n, o, t, s, x = -10, i = 10, l = 40) {
    let u, f = 0;
    for (let e = 0; e <= l; e++) {
        const r = x + (i - x) * e / l,
            c = t.map(([a, d]) => $0(r, a, o + d));
        if (u) {
            for (let a = 1; a < c.length; a++) n.quad(u[a - 1], c[a - 1], c[a], u[a], s, f, a * .065 + o, a === 2 ? .77 : 1);
            f += u[0].distanceTo(c[0])
        }
        u = c
    }
}

function Za(n, o) {
    const t = o.rng(1782),
        s = (x, i, l, u, f, e, r) => {
            const c = (x + i) * .5,
                a = o.box(n, f, e, c, V1(c) + .145, (l + u) * .5, i - x, .29, u - l);
            a.geometry = a.geometry.clone();
            const {
                position: d,
                normal: p
            } = a.geometry.attributes;
            for (let b = 0; b < d.count; b++) {
                const h = d.getX(b) + c;
                if (d.setY(b, d.getY(b) + V1(h) - V1(c)), Math.abs(p.getY(b)) > .99) {
                    const m = p.getY(b),
                        w = Xn(h);
                    p.setXYZ(b, -m * Math.sin(w), m * Math.cos(w), 0)
                }
            }
            a.userData.chart = [3], a.userData.density = 14, a.userData.uvOffset = r
        };
    for (let x = -5; x < 5; x++) {
        const i = x * U0,
            l = i + U0;
        for (const u of [-10, -7, -4, -1.5, 1.5, 4, 7]) {
            const f = u === -1.5 ? 1.5 : u === -4 ? -1.5 : u === 1.5 ? 4 : u + 3;
            if (u === -1.5 && as.includes(x)) continue;
            const e = (x === -1 || x === -2) && u <= -7,
                r = e ? "damaged" : t() < .18 ? "plaster" : "ceiling",
                c = e ? 12038038 : [15657442, 15067099, 13881282, 15655627][Math.floor(t() * 4)],
                a = t() * 4,
                d = t() * 4;
            for (let p = u; p < f; p += .5) x === -1 && p >= -9.5 && p < -6.5 || D2.includes(x) && p >= -9.5 && p < -8.5 || s(p, p + .5, i, l, r, c, [a + p, d])
        }
    }
    for (const x of [-1, 1]) {
        o.box(n, "concrete", 11316380, x * 10.208, 7.94, 0, .444, .28, 35.86);
        for (let i = -10; i < 10; i++) s(i, i + 1, Math.min(17.5 * x, 17.92 * x), Math.max(17.5 * x, 17.92 * x), "ceiling", Yc, [i, x])
    }
}

function Wa(n, o) {
    const t = new et(o.mat("iron", 16777215, {
            side: 2
        })),
        s = new et(o.mat("rust", 16777215, {
            side: 2
        })),
        x = new et(o.mat("paint", 16777215, {
            side: 2
        })),
        i = o.rng(64277);
    for (const l of [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]) {
        const u = Math.abs(l) === 5,
            f = u ? Math.sign(l) * 17.36 : l * U0;
        o2(x, f, [
            [0, -.205],
            [.082, -.205],
            [.082, -.153],
            [.212, -.133],
            [.212, .133],
            [.082, .153],
            [.082, .205],
            [0, .205]
        ], 14669766);
        for (const r of [-1, 1]) o2(t, f, [
            [.089, .154 * r],
            [.089, .175 * r],
            [.062, .176 * r]
        ], g3);
        if (u) continue;
        const e = [9345671, 9213836, 8229772, 9803659][Math.floor(i() * 4)];
        o2(t, f, [
            [.222, -.19],
            [.201, -.19],
            [.201, .19],
            [.229, .19],
            [.229, .022],
            [.304, .022],
            [.304, .159],
            [.329, .159],
            [.329, -.159],
            [.304, -.159],
            [.304, -.022],
            [.225, -.022],
            [.222, -.19]
        ], e), o2(t, f, [
            [.835, -.156],
            [.835, .156],
            [.856, .156],
            [.856, .022],
            [.964, .022],
            [.964, .179],
            [.987, .179],
            [.987, -.179],
            [.964, -.179],
            [.964, -.022],
            [.856, -.022],
            [.856, -.156],
            [.835, -.156]
        ], e);
        for (const r of [-1, 1]) {
            let p = function(m, w, g) {
                const y = w.clone().sub(m).normalize(),
                    M = y0(-y.y, y.x, 0),
                    z = m.clone().addScaledVector(M, .034),
                    v = w.clone().addScaledVector(M, .034),
                    A = m.clone().addScaledVector(M, -.034),
                    j = w.clone().addScaledVector(M, -.034),
                    S = i() < .37 ? s : t;
                S.quad(z, v, j, A, g, m.x, m.y), S.quad(A, j, j.clone().setZ(c), A.clone().setZ(c), g, m.y, f, .75)
            };
            const c = f + r * .078,
                a = f + r * .121,
                d = f + r * .129,
                b = 32;
            for (let m = 0; m <= b; m++) {
                const w = -9.92 + 19.84 * m / b,
                    g = m % 2 === 0,
                    y = g ? .284 : .883,
                    M = g ? 1 : -1,
                    z = $0(w, y, a);
                if (m < b) {
                    const j = $0(w + 19.84 / b, g ? .883 : .284, a);
                    p(z, j, i() < .35 ? 10128247 : e), (m < 4 || m >= b - 4) && p($0(w, g ? .883 : .284, a - .014 * r), $0(w + 19.84 / b, y, a - .014 * r), 9008993)
                }
                const v = i() < .31 ? s : t,
                    A = y + .157 * M;
                v.quad($0(w - .168, y - .022 * M, d), $0(w + .168, y - .022 * M, d), $0(w + .075, A, d), $0(w - .075, A, d), 11183507, w, f);
                for (const j of [-.091, .091]) s.stud(w + j, V1(w + j) - y - .075 * M, d, r, .024);
                t.stud(w, V1(w) - y - .123 * M, d, r, .022)
            }
            const h = it(n, 0, 10.545, f);
            for (let m = -3; m <= 3; m++) {
                const w = .98 - .115 * Math.abs(m);
                o.box(h, "iron", m % 2 ? g3 : 9939617, m * .09, .065, .148 * r, .083, w, .057), o.box(h, "rust", 13612166, m * .09, .16, .181 * r, .022, w * .57, .013)
            }
        }
        for (const r of [-1, 1]) {
            const c = r * 9.826;
            for (const [a, d, p, b, h, m] of [
                    [6.752, .313, .324, .397, "paint", 12039591],
                    [6.843, .487, .175, .458, "paint", 12696486],
                    [6.948, .596, .059, .526, "rust", 11707023],
                    [7.017, .451, .098, .439, "iron", e]
                ]) o.box(n, h, m, r * (10 - d * .5), a, f, d, p, b);
            o.box(n, "iron", e, c, 7.343, f, .151, .616, .145);
            for (const a of [-1, 1]) {
                const d = f + a * .136;
                s.quad(y0(r * 9.929, 6.99, d), y0(r * 9.55, 7.095, d), y0(r * 9.69, 7.692, d), y0(r * 9.929, 7.624, d), 12167316, c, f);
                for (const p of [7.12, 7.29, 7.46, 7.59]) t.stud(c, p, d, a, .029)
            }
        }
    }
    for (const l of [-9.55, -7, -4, -1.5, 1.5, 4, 7, 9.55])
        for (let u = -5; u < 5; u++) {
            if (u === -1 && l === -7) continue;
            const f = (u + .5) * U0,
                e = Math.abs(l) === 1.5 ? .163 : .084,
                r = o.box(n, "iron", 10132619, l, V1(l) - .047, f, e, .103, U0);
            r.rotation.z = Xn(l);
            const c = o.box(n, "rust", 10196095, l, V1(l) - .096, f, e + .052, .024, U0);
            c.rotation.z = Xn(l);
            for (const a of [-1, 1]) o.box(n, "iron", 6451558, l, V1(l) - .09, f + a * 1.485, e + .083, .059, .089).rotation.z = Xn(l)
        }
    for (const l of [x, t, s]) l.finish(n)
}

function w3(n, o, t, s, x, i, l, u, f, e = !1) {
    const r = x.clone().sub(s),
        c = r.length(),
        a = U0 - .085,
        d = it(n, (s.x + x.x) * .5, (s.y + x.y) * .5, i);
    d.rotation.z = Math.atan2(r.y, r.x);
    const {
        box: p,
        mat: b
    } = o, h = new et(b("paneRoof", 16777215, {
        map: "/art/roof-glass.webp",
        side: 2,
        transparent: !0,
        depthWrite: !1,
        roughness: .31
    })), m = new et(b("glint", 16777215, {
        side: 2,
        roughness: .15
    })), w = c / l, g = a / u;
    for (let M = 0; M <= l; M++) {
        const z = -c * .5 + w * M,
            v = M === 0 || M === l;
        p(d, "iron", v ? 7891545 : 5852736, z, 0, 0, v ? .073 : .032, v ? .137 : .081, a), p(d, "rust", 12038039, z, -.036, 0, v ? .092 : .057, .017, a)
    }
    for (let M = 0; M <= u; M++) {
        const z = -a * .5 + M * g,
            v = M % 4 === 0;
        p(d, "iron", 6050115, 0, -.013, z, c, v ? .115 : .064, v ? .056 : .032), p(d, "rust", 10129271, 0, -.046, z, c, .017, v ? .092 : .047)
    }

    function y(M, z, v, A, j) {
        const S = new I0(.79 * A, .91 * A, .88 * A),
            T = v.map(([P, Y]) => new U1(P, Y)),
            V = Y3.triangulateShape(T, []),
            I = h.pos.length / 3,
            D = t() * .45,
            L = t() * .45;
        for (const {
                x: P,
                y: Y
            }
            of T) h.vertex(y0(M + P * w, .012, z + Y * g), D + P * .45, L + Y * .45, S);
        for (const P of V)
            for (const Y of P) h.index.push(I + Y);
        if (j)
            for (let P = 2; P < v.length - 1; P++) {
                const [Y, X] = v[P], [$, E] = v[P + 1], B = y0(M + Y * w, .012, z + X * g), q = y0(M + $ * w, .012, z + E * g);
                m.quad(B, q, q.clone().setY(.007), B.clone().setY(.007), Yc)
            }
    }
    for (let M = 0; M < l; M++)
        for (let z = 0; z < u; z++) {
            const v = -c * .5 + w * M,
                A = -a * .5 + g * z;
            if (e && (z === 2 || z === 3 || z === 4) && M === 0) {
                const S = p(d, "rust", 10193528, v + w * .5, .073, A + g * .5, w + .049, .023, g + .075);
                S.rotation.y = (t() - .5) * .084;
                continue
            }
            const j = .36 + t() * .56;
            if (t() > f) {
                y(v, A, [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1]
                ], j, !1);
                continue
            }
            if (!(t() < .24))
                for (let S = 0; S < 2 && !(S && t() < .46); S++) {
                    const T = [
                            [0, 0],
                            [1, 0],
                            [1, .074],
                            [.83, .116],
                            [.67, .077 + t() * .21],
                            [.63, .096],
                            [.48, .08 + t() * (S ? .24 : .58)],
                            [.315, .17],
                            [.15, .069],
                            [.06, .186],
                            [0, .124]
                        ],
                        V = (M + 2 * z + S * 2) % 4;
                    for (let I = 0; I < V; I++)
                        for (const D of T)[D[0], D[1]] = [D[1], 1 - D[0]];
                    y(v, A, T, j, !0)
                }
        }
    for (const M of [h, m]) {
        const z = M.finish(d, !0);
        z && (z.userData.noShadow = !0, z.renderOrder = 5)
    }
}

function ka(n, o) {
    const {
        box: t,
        rod: s
    } = o, x = o.rng(96885);
    for (const i of as) {
        const l = (i + .5) * U0;
        for (const u of [-1, 1]) {
            const f = 1.5 * u;
            t(n, "concrete", 11313031, f, 11.316, l, .204, .504, U0), t(n, "rust", 12234383, f, 11.541, l, .277, .068, U0), t(n, "iron", Yo, f, 11.161, l, .193, .038, U0), t(n, "concrete", 11841184, 0, 11.392, l + 1.714 * u, 3.011, .479, .106), w3(n, o, x, y0(f, 11.555, l), y0(0, 12.077, l), l, 3, 7, i === 0 ? .36 : .52, u === -1 && i === 3);
            const e = new p1;
            e.setAttribute("position", new v0([-1.5, 11.52, 0, 1.5, 11.52, 0, 0, 12.103, 0], 3)), e.setAttribute("uv", new v0([0, 0, 3, 0, 1.5, .583], 2)), e.computeVertexNormals();
            const r = new L0(e, o.mat("iron", 10261632, {
                side: 2
            }));
            r.position.z = l + 1.702 * u, n.add(r)
        }
        t(n, "rust", 8613202, 0, 12.085, l, .129, .15, U0);
        for (const u of [-.54, .54]) s(n, "iron", Yo, [u, 11.177, l - 1.67], [u, 11.177, l + 1.67], .023, 8);
        for (const u of [11.197, 11.598]) t(n, "iron", 6643791, 0, u, l, 3.03, .047, .05);
        for (const u of [-1, 1]) s(n, "rust", 11772811, [u * 1.436, 11.171, l], [0, 12.07, l], .033, 8)
    }
    for (const i of D2) {
        const l = (i + .5) * U0;
        w3(n, o, x, $0(-9.5, -.177, l), $0(-8.5, -.177, l), l, 2, 8, [.48, .37, .71, .62, .34, .58][D2.indexOf(i)], i === 2 || i === -4);
        for (const u of [-9.5, -8.5]) t(n, "iron", 8223336, u, V1(u) + .082, l, .108, .27, U0), t(n, "rust", 9536102, u, V1(u) - .038, l, .143, .05, U0)
    }
}

function Z1(n, o, t, s, x, i = V2, l = "matte", u = 5) {
    const f = new o1(t),
        e = new Et(f, x, s, u, !1),
        {
            uv: r
        } = e.attributes,
        c = f.getLength();
    for (let d = 0; d < r.count; d++) r.setXY(d, r.getX(d) * c, r.getY(d) * C1 * s);
    const a = new L0(e, o.mat(l, i));
    return n.add(a), a
}

function Ga(n, o) {
    const t = o.rng(32924),
        s = new et(o.mat("damaged", 16777215, {
            side: 2
        })),
        x = new et(o.mat("concrete", 16777215, {
            side: 2
        })),
        i = new et(o.mat("rust", 16777215, {
            side: 2
        })),
        l = [],
        u = [],
        f = [];
    for (let e = 0; e < 4; e++)
        for (let r = 0; r < 24; r++) {
            const c = r / 24,
                a = -9.5 + [c, 1, 1 - c, 0][e] * 3,
                d = -3.5 + [0, c, 1, 1 - c][e] * 3.5;
            l.push($0(a, 0, d));
            const p = .173 + .074 * t() + .039 * Math.cos(19 * c + e) + .109 * Math.cos(3.14 * c) ** 4 + .036 * Math.cos(9 * c),
                b = a + (-8 - a) * p,
                h = d + (-1.75 - d) * p;
            u.push($0(b, t() * .048, h)), f.push($0(b + t() * .087 - .044, -.172 - t() * .116, h + t() * .08 - .04))
        }
    for (let e = 0; e < u.length; e++) {
        const r = (e + 1) % u.length,
            c = u[e],
            a = u[r],
            d = l[e],
            p = l[r];
        s.quad(d, p, a, c, 12037514, d.x + d.z, d.y), x.quad(c, a, f[r], f[e], 10654584, c.x, c.z);
        const b = c.clone().lerp(a, .31);
        b.x += t() * .216 - .108, b.y -= .04 + t() ** 4 * .297;
        const h = d.clone().lerp(c, .659),
            m = t() < .2 ? i : x;
        m.quad(c, h, a, b, 12627342, c.x, c.z), m.quad(b, a, f[e], c, 12365714, c.z, c.x, .61)
    }
    for (let e = 0; e < 9; e++) {
        const r = l[72 + e * 2],
            c = l[48 + e * 2],
            a = $0(-6.48, .01, r.z + t() * .1);
        if (e === 5 || e === 4) {
            const d = $0(-8.471 + t() * .456, .109 + t() * .016, r.z);
            Z1(n, o, [r, d, d.clone().add(y0(.341, -.16, .038)), d.clone().add(y0(.251 + t() * .314, -.454 - t() * .432, .093))], .011, 11, 12823698, "rust")
        } else Z1(n, o, [r, $0(-8.06, .096 + t() * .126, r.z), a], .012, 8, 12888721, "rust");
        if (e % 2 === 0) {
            const d = -1.945 - t() * .715;
            Z1(n, o, [c, $0(c.x, .096, -.854), $0(c.x, .154 + t() * .226, d + .195), $0(c.x + .21 * t(), .261 + t() * .457, d)], .014, 14, 12823698, "rust")
        }
    }
    for (const e of [-1, 1]) Z1(n, o, [$0(-7 + e * .03, .04, -3.52), $0(-7 + e * .03, .09, -2.547), $0(-7.12 + e * .041, .31, -1.735), $0(-7.31 + e * .056, .91, -1.286), $0(-7.158 + e * .079, 1.31, -.81)], e > 0 ? .047 : .031, 17, e > 0 ? 12630956 : 9337164, e > 0 ? "iron" : "rust");
    for (const e of [s, x, i]) e.finish(n)
}

function Do(n, o, t, s, x, i, l, u, f, e = 14, r = 5) {
    const c = new Bt(i, l, r, e),
        {
            uv: a
        } = c.attributes;
    for (let p = 0; p < a.count; p++) a.setXY(p, a.getX(p) * C1 * i, a.getY(p) * C1 * l);
    const d = new L0(c, o.mat(u, f));
    return d.position.set(t, s, x), n.add(d), d
}

function ae(n, o, t, s, x, i = 24, l = C1) {
    const u = new un(t.map(([c, a]) => new U1(c, a)), i, 0, l);
    u.normalizeNormals();
    const {
        uv: f
    } = u.attributes;
    let e = 0;
    for (let c = 0; c < t.length; c++) {
        if (c) {
            const a = t[c],
                d = t[c - 1];
            e += Math.hypot(a[0] - d[0], a[1] - d[1])
        }
        for (let a = 0; a <= i; a++) {
            const d = c + a * t.length;
            f.setXY(d, .113 + a / i * l * .23, .443 + e)
        }
    }
    const r = new L0(u, o.mat(s, x, {
        side: 2
    }));
    return n.add(r), r
}

function Ha(n, o, t, s) {
    const {
        rod: x,
        box: i
    } = o, l = it(n, 0, -.483, 0), u = t ? C1 * .784 : C1;
    ae(l, o, [
        [.377, .003],
        [.369, .028],
        [.291, .092],
        [.16, .19],
        [.119, .218],
        [.098, .274],
        [.093, .361],
        [.042, .403]
    ], "iron", s, 30, u), ae(l, o, [
        [.361, .005],
        [.354, .022],
        [.28, .086],
        [.15, .187],
        [.08, .21]
    ], "paint", 12038039, 28, u), Do(l, o, 0, .005, 0, .37, .017, "rust", 11707018, 28).rotation.x = Fn, x(l, "rust", io, [0, .28, 0], [0, .346, 0], .118, 12), x(l, "iron", 7697767, [0, .325, 0], [0, .411, 0], .088, 12), i(l, "iron", Yo, 0, .407, 0, .124, .047, .124), Do(l, o, 0, .452, 0, .046, .012, "iron", 10784110, 10);
    const f = it(l, 0, .096, 0);
    t ? (f.rotation.z = .535, f.rotation.x = .248) : ae(f, o, [
        [.009, -.319],
        [.056, -.301],
        [.104, -.252],
        [.119, -.211],
        [.123, -.146],
        [.115, -.024],
        [.072, .021]
    ], "plastic", 11382168, 16);
    for (const [e, r] of [
            [-.282, .104],
            [-.103, .147],
            [-.018, .143]
        ]) Do(f, o, 0, e, 0, r, .008, "iron", 6378055, 14, 4).rotation.x = Fn;
    for (let e = 0; e < 8; e++) {
        if (t && e % 3 === 0) continue;
        const r = C1 * e / 8,
            c = (a, d) => y0(a * Math.sin(r), d, a * Math.cos(r));
        Z1(f, o, [c(.125, .043), c(.152, -.075), c(.144, -.205), c(.097, -.293), c(t && e === 5 ? .21 : .018, t && e === 5 ? -.417 : -.344)], .006, 7, Yo, "iron", 4)
    }
    x(f, "rust", io, [0, .017, 0], [0, .082, 0], .129, 12), t ? (Z1(f, o, [y0(0, .01, 0), y0(.023, -.219, 0), y0(.094, -.397, 0), y0(.057, -.624, .067)], .009, 11), x(f, "plastic", 5656384, [.057, -.62, .067], [.052, -.711, .091], .042, 8)) : x(f, "rust", io, [0, -.327, 0], [0, -.353, 0], .049, 10)
}

function n2(n, o, t, s, x, i = .013, l = V2, u = 19, f = 0) {
    const e = [];
    for (let r = 0; r <= 6; r++) {
        const c = r / 6,
            a = t.clone().lerp(s, c),
            d = 4 * c * (1 - c);
        a.y -= d * x, a.z += d * f, e.push(a)
    }
    Z1(n, o, e, i, u, l)
}

function Qa(n, o) {
    const {
        box: t,
        rod: s
    } = o, x = [
        [-2.17, -3, 1.54, .034, !1, !1],
        [-2.15, -1, 2.18, -.116, !1, !0],
        [-2.18, 1, 2.61, .419, !0, !0],
        [-2.14, 3, 1.633, -.053, !1, !1],
        [-6.75, -2, 1.24, -.091, !1, !1],
        [-6.72, 2, 1.59, .216, !0, !1],
        [2.78, -2, 1.42, .033, !1, !1],
        [2.78, 2, 1.27, -.052, !1, !1]
    ];
    for (const [u, f, e, r, c, a] of x) {
        const d = it(n, u, V1(u) - .972, f * U0);
        if (t(d, "rust", 13745841, 0, -.035, 0, .324, .071, .353), s(d, "iron", 7234387, [0, -.053, 0], [0, -.148, 0], .081, 9), a) {
            const h = Math.floor(e / .073);
            for (let m = 0; m < h; m++) {
                const w = (m + .5) / h,
                    g = Do(d, o, 0, -.119 - w * (e - .119), 0, .025, .006, "iron", io, 8, 4);
                g.rotation.y = .27 + Fn * (m % 2) + w * .82, g.scale.y = (e - .119) / h / .039
            }
        } else {
            s(d, "iron", 7692622, [0, -.11, 0], [0, -e, 0], .021, 8);
            for (const h of [-.176, -e + .057]) s(d, "rust", 11246987, [0, h + .045, 0], [0, h - .045, 0], .038, 6)
        }
        const p = it(d, 0, -e, 0);
        p.rotation.set(r * .69, f * .416, r), Ha(p, o, c, f % 2 ? 11122860 : 7701371);
        const b = f % 2 === 0 ? .146 : -.167;
        Z1(d, o, [y0(.114, -.065, .038), y0(.091, -.342, .017), y0(b, -e * .566, .097), y0(b * .71, -e + .184, -.124), y0(.01, -e - .127, 0)], .011, 18)
    }
    for (const u of [-3, -1, 1]) {
        const f = $0(-2.145, 1.008, u * U0),
            e = $0(-2.145, 1.009, (u + 2) * U0);
        n2(n, o, f, e, u === -1 ? 1.95 : .916, .015, V2, 28, .014), u === -1 && n2(n, o, f, e, 1.57, .009, 7755844, 24, .02)
    }
    for (const u of [-2, 2]) n2(n, o, $0(-6.738, .997, u * U0), $0(-2.165, 1.008, (u + 1) * U0), u < 0 ? .95 : 1.76, .013, Yo, 23, .128), n2(n, o, $0(2.78, 1.012, u * U0), $0(-2.165, .991, (u - 1) * U0), .79, .019, V2, 23, -.131);
    const i = it(n, -2.15, V1(-2.15) - .99, -U0);
    Z1(i, o, [y0(.1, 0, 0), y0(-.124, -1.085, .015), y0(-.287, -2.44, -.088), y0(-.506, -3.152, -.154), y0(-.422, -3.751, -.086), y0(-.457, -3.947, -.143)], .015, 23);
    for (const u of [-1, 1]) s(i, "plastic", u < 0 ? 8213050 : 7366230, [-.457, -3.934, -.143], [-.47 + .042 * u, -4.119 + .053 * u, -.141], .005, 5);
    const l = it(n, 2.67, V1(2.67) - .965, 0);
    t(l, "rust", 11313031, 0, -.048, 0, .333, .125, .211), Z1(l, o, [y0(0, -.077, 0), y0(.11, -1.27, .1), y0(.437, -2.38, .25), y0(.289, -2.993, .574), y0(-.174, -3.041, .46), y0(-.544, -2.461, .364), y0(-.268, -1.641, .084), y0(-.111, -.077, 0)], .014, 32), Z1(l, o, [y0(.06, -.082, .011), y0(.348, -.53, .036), y0(.239, -1.47, .085), y0(.574, -2.021, .18), y0(.477, -2.824, .147), y0(.688, -3.469, .259)], .011, 21, 6835508)
}

function Ja(n, o) {
    const t = o.rng(917462),
        s = new et(o.mat("fabric", 16777215, {
            side: 2
        })),
        x = [11814962, 12627322, 3434616, 13748130];
    for (const i of [-1, 1]) {
        const l = i * 7,
            u = -9.676,
            f = 5.68,
            e = i === 1 ? 4.719 : 4.335,
            r = i === 1 ? 1.087 : 1.419,
            c = d => {
                const p = d * (1 - d) * 4;
                return y0(u + (f - u) * d, e + (4.82 - e) * d - r * p, l + i * p * .16)
            };
        o.box(n, "rust", 11771008, u - .097, e, l, .13, .239, .159), Do(n, o, u, e, l, .067, .013, "iron", io);
        const a = Array.from({
            length: 19
        }, (d, p) => c(p / 18));
        Z1(n, o, a, .0125, 60, 7167816, "fabric", 6);
        for (const d of [0, .996]) {
            const p = c(d);
            for (let b = 0; b < 4; b++) Do(n, o, p.x + b * .014, p.y, p.z, .022, .009, "fabric", 9863787, 8, 4).rotation.y = Fn
        }
        for (let d = 0; d < 30; d++) {
            if (i === 1 ? [2, 6, 9, 13, 14, 15, 16, 19, 21, 25, 26].includes(d) : [1, 2, 3, 5, 11, 15, 17, 22, 23, 24, 28].includes(d)) continue;
            const p = .046 + d * .03095,
                b = .0254 + t() * .0016,
                h = t() < .46,
                m = (.54 + t() * .116) * (h ? .43 + t() * .45 : 1),
                w = t() * C1,
                g = (t() - .34) * .23,
                y = new I0(x[(d + (i === 1 ? 0 : 1)) % 4]),
                M = 12,
                z = 8,
                v = Array.from({
                    length: z + 1
                }, () => h ? t() * .162 : 0),
                A = s.pos.length / 3;
            for (let j = 0; j <= M; j++)
                for (let S = 0; S <= z; S++) {
                    const T = S / z,
                        V = j / M,
                        I = p + b * (.5 + (T - .5) * (1 - V * (h ? .68 : .985))),
                        D = c(I),
                        L = V * m,
                        P = Math.sin(T * 11 + w - V * 2.35),
                        Y = v[S] * V ** 2;
                    D.x += V * L * .127 * Math.cos(w) + .013 * P * V, D.y -= L + .007 - Y, D.z += V * V * g + .034 * P * Math.min(1, V * 4) * (1 - V * .63);
                    const X = (.73 + .213 * t()) * (S === 0 || S === z ? .65 : 1),
                        $ = j === 0 ? new I0(11838081) : y;
                    if (s.vertex(D, T * (1 - .82 * V) * .746, V * .846, $, X), S === z || j === M || h && j >= M - 4 && S === 4) continue;
                    const E = A + j * (z + 1) + S,
                        B = E + z + 1;
                    s.index.push(E, E + 1, B, B, E + 1, B + 1)
                }
            if (h) {
                const j = c(p);
                Z1(n, o, [j, j.clone().add(y0(.069, -.182, .041)), j.clone().add(y0(.124, -m - .012, .067)), j.clone().add(y0(.113, -m - .181, .051))], .005, 9, 9992294, "fabric", 4)
            }
        }
    }
    s.finish(n)
}

function Ka(n, o) {
    const {
        box: t,
        rod: s
    } = o;
    for (const [x, i, l, u] of [
            [8.28, 7.575, .073, 12627342],
            [8.52, 7.638, .048, 11179388]
        ]) {
        s(n, "iron", u, [x, i, -17.535], [x, i, 17.535], l, 15);
        for (const f of [-17.405, -13.477, -9.097, -4.25, .618, 5.551, 10.994, 14.68, 17.405]) {
            const e = it(n, x, i, f - (l > .06 || Math.abs(f) > 17 ? 0 : .375));
            s(e, "rust", 12035469, [0, 0, -.091], [0, 0, .091], l + .011, 14), s(e, "iron", Yo, [0, 0, -.009], [0, 0, .009], l * 1.5, 16);
            for (const r of [-1, 1]) s(e, "iron", 8940377, [0, 0, .007 * r], [0, 0, .028 * r], l * 1.54, 16);
            for (let r = 0; r < 6; r++) {
                const c = C1 * r / 6 + 1.348,
                    a = Math.cos(c) * l * 1.284,
                    d = Math.sin(c) * l * 1.284;
                s(e, "metal", 6968382, [a, d, -.04], [a, d, .04], l * .133, 6)
            }
        }
    }
    for (const x of [-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14]) {
        t(n, "rust", 13347972, 8.395, 7.478, x, .63, .041, .065), t(n, "iron", io, 8.52, 7.555, x, .06, .113, .048);
        for (const i of [8.14, 8.655]) s(n, "iron", io, [i, 7.409, x], [i, V1(i) - .91, x], .011, 7), s(n, "metal", Yo, [i, 7.434, x], [i, 7.467, x], .026, 6), t(n, "rust", 10784110, i, V1(i) - .99, x, .149, .046, .159).rotation.z = Xn(i)
    }
    for (const x of [8.04, -11.27]) {
        const i = it(n, 8.28, 7.575, x);
        i.rotation.z = -.49, s(i, "iron", 9008993, [0, 0, -.151], [0, 0, .151], .103, 15), s(i, "rust", 13611416, [0, -.024, 0], [0, -.173, 0], .07, 12), s(i, "iron", 7954498, [0, -.143, 0], [0, -.191, 0], .108, 12), s(i, "metal", 10122049, [0, -.17, 0], [0, -.353, 0], .022, 8), s(i, "rust", 13020040, [0, -.296, 0], [0, -.355, 0], .047, 6), Do(i, o, 0, -.326, 0, .186, .018, "iron", 10041638, 22).rotation.x = Fn;
        for (let l = 0; l < 5; l++) {
            const u = l * C1 / 5 + .9;
            s(i, "iron", 10045490, [0, -.314, 0], [.186 * Math.sin(u), -.326, .186 * Math.cos(u)], .013, 5)
        }
    }
    for (const [x, i] of [
            [-17.509, -3.191],
            [.192, 17.509]
        ])
        for (const [l, u, f] of [
                [-9.418, .043, 7.148],
                [-9.613, .022, 7.106]
            ]) {
            s(n, "iron", 8877921, [l, f, x], [l, f, i], u, 10);
            for (const e of [x + .069, i - .069]) s(n, "rust", 11707018, [l, f, e - .061], [l, f, e + .061], u * 1.35, 12)
        }
    for (const x of [-4, -3, -2, -1, 1, 2, 3, 4]) {
        const i = x * U0;
        t(n, "rust", 11509383, -9.568, 7.066, i, .611, .041, .052), s(n, "iron", 8942421, [-9.794, 6.852, i], [-9.3, 7.07, i], .019, 7);
        for (const l of [-9.418, -9.613]) s(n, "iron", 7758675, [l, 7.141, i - .041], [l, 7.141, i + .041], .059, 9)
    }
    for (const x of [-4, -2, 2, 3])
        for (const i of [-1, 1]) {
            const l = $0(i * 3.97, .25, x * U0),
                u = $0(i * 7.044, .25, (x + 1) * U0),
                f = $0(i * 7.044, .274, x * U0),
                e = $0(i * 3.97, .274, (x + 1) * U0);
            for (const [r, c] of [
                    [l, u],
                    [f, e]
                ]) s(n, "rust", 9208174, r.toArray(), c.toArray(), .012, 5), s(n, "iron", io, r.clone().lerp(c, .146).toArray(), r.clone().lerp(c, .191).toArray(), .023, 7)
        }
}

function t6(n, o) {
    const t = o.rng(444081),
        s = new et(o.mat("yardLeaf", 16777215, {
            map: "/env/yard/leaves.webp",
            roughness: .88,
            alphaTest: .315,
            side: 2
        })),
        x = (i, l, u, f, e, r, c) => {
            const a = y0(Math.sin(f), 0, Math.cos(f)),
                d = y0(Math.cos(f), 0, -Math.sin(f)),
                p = r ? 4 : 749,
                b = r ? 717 : 1533,
                h = 2534,
                m = 3063,
                w = new I0(r ? 12633746 : 13347958),
                g = 4;
            for (let y = 0; y <= g; y++) {
                const M = y / g,
                    z = s.pos.length / 3;
                for (let v = 0; v <= g; v++) {
                    const A = v / g,
                        j = A - .5,
                        S = i.clone().addScaledVector(a, (M * M * .17 + .06 * Math.sin(5.42 * M)) * l);
                    S.addScaledVector(d, u * j + .13 * l * M * e), S.addScaledVector(a, .436 * u * j * j + .058 * u * Math.sin(M * 7.48 + j * 5)), S.y -= M * l, s.vertex(S, (p + (b - p) * (e > 0 ? A : 1 - A)) / 1536, 1 - (h + (m - h) * M) / 3072, w, (.66 + .37 * M) * c);
                    const T = z + v;
                    y && v < g && s.index.push(T, T + 1, T - g - 1, T + 1, T - g, T - g - 1)
                }
            }
        };
    for (const [i, l, u, f, e, r] of [
            [-9.642, 7.033, .37, .45, 2.38, 8],
            [-9.4, 5.41, .3, .81, 1.14, 5],
            [-9.48, -6.576, .33, .36, 1.34, 4],
            [-8.55, -8.7, .26, .61, .86, 5],
            [-8.67, -12.843, .3, .54, .73, 3],
            [-9.537, -2.163, .226, .946, 2.741, 12],
            [-7.223, -2.823, .41, .42, 1.38, 6],
            [-8.558, -.235, .613, .32, .88, 5]
        ])
        for (let c = 0; c < r; c++) {
            const a = i + (2 * t() - 1) * u,
                d = l + (2 * t() - 1) * f,
                p = e * (.38 + t() * .64),
                b = $0(a, -.162, d),
                h = t() - .46,
                m = b.clone().add(y0(.205 * h, -p, .47 * h)),
                w = b.clone().lerp(m, .354);
            w.x += .193;
            const g = w.clone().lerp(m, .614);
            g.z += .124, Z1(n, o, [b, w, g, m], .008 + t() * .006, 11, 8414276, "wood", 4);
            for (const [y, M] of [b, w, g].entries()) {
                const z = (.316 + t() * .367) * p,
                    v = Math.min(1.293, z * (.8 + t() * .666));
                x(M, z, v, t() * C1, t() < .5 ? 1 : -1, t() < .724, .61 + t() * .47), (y === 0 || t() < .23) && x(M, z * .74, v * .923, t() * C1, 1, !0, .83)
            }
        }
    s.finish(n, !0)
}

function o6(n, o) {
    const t = o.rng(371816),
        s = new et(o.mat("roofLeach", 16777215, {
            map: "/art/roof-weather.webp",
            side: 2,
            roughness: .98,
            alphaTest: .018,
            transparent: !0,
            opacity: .637,
            depthWrite: !1
        })),
        x = new et(o.mat("paint", 16777215, {
            side: 2
        })),
        i = new et(o.mat("concrete", 16777215, {
            side: 2
        })),
        l = new I0(16446428);

    function u(r, c, a, d, p) {
        const b = p % 2 * .5,
            h = p < 2 ? .5 : 0,
            m = Math.max(2, Math.ceil(a / .29)),
            w = t() > .5,
            g = t() > .5,
            y = s.pos.length / 3,
            M = .006 + t() * .008,
            z = (t() - .5) * .396;
        for (let v = 0; v <= m; v++) {
            const A = v / m,
                j = r + (A - .5) * a;
            for (let T = 0; T <= 1; T++) {
                const V = c + (T - .5) * d + (A - .5) * z * d;
                s.vertex($0(j, M, V), b + .003 + .494 * (w ? A : 1 - A), h + .003 + .494 * (g ? T : 1 - T), l)
            }
            const S = y + v * 2;
            v && s.index.push(S - 2, S, S - 1, S - 1, S, S + 1)
        }
    }

    function f(r, c, a) {
        const d = a * (.23 + t() * .791),
            p = t() * C1;

        function b(M, z, v) {
            return $0(r + M * a * Math.cos(p) + z * d * Math.sin(p), v, c + M * a * Math.sin(p) - z * d * Math.cos(p))
        }
        const h = b(-.46, 0, .001),
            m = b(.53, .04, .003);
        i.quad(h, m, b(.326, .92, .008), b(-.42, .753, .008), 6968897, r, c);
        const w = t() < .4 ? 12038039 : 10918789;
        let g = null;
        const y = 4 + Math.floor(t() * 4);
        for (let M = 0; M <= y; M++) {
            const z = M / y,
                A = (.647 + .31 * Math.sin(z * Math.PI)) * (.59 + t() * .68),
                j = [b(z - .5, .015 * (t() - .5), -.002), b((z - .5) * .956, A * .644, .013), b((z - .5) * .884 + .061 * t(), A, .017 + a * (.126 + .221 * t()))];
            g && (x.quad(g[0], j[0], j[1], g[1], w, r + a * z, c, .72), x.quad(g[1], j[1], j[2], g[2], w, r + a * z, c + d * .63, .86)), g = j
        }
    }
    for (let r = -5; r < 5; r++) {
        const c = (r + .5) * U0;
        for (const [a, d] of [
                [r === -1 ? -6.42 : D2.includes(r) ? -8.44 : -9.94, -4.07],
                [-3.92, as.includes(r) ? -1.6 : 1.391],
                [1.579, 6.918],
                [7.019, 9.97]
            ]) {
            if (t() < .24 && a > -6) continue;
            const p = a < -6 || a > 6 ? 4 : 2;
            for (let b = 0; b < p; b++) {
                const h = t() < .617,
                    m = Math.min(d - a, h ? .18 + t() * .964 : .863 + t() * 1.778),
                    w = h ? .818 + t() * 2.29 : .28 + t() * .948,
                    g = t() < .453 ? t() > .51 ? .01 : .99 : t(),
                    y = (d - a - m) * g + a + m * .5,
                    M = c + (3.32 - w) * (t() - .5),
                    z = t() < .126;
                u(y, M, m, w, z ? 2 : [0, 1, 3][Math.floor(t() * 3)]);
                for (let v = 0; v < 5; v++) f(y + m * (t() - .5) * .65, M + w * (t() - .5) * .61, .029 + t() ** 2 * .141);
                t() < .3 && (u(y + .086, M - .084, m * .422, w * .712, 0), u(y - .046, M + .076, m * .121, w * .966, 3))
            }
        }
    }
    const e = s.finish(n, !0);
    e.userData.noShadow = !0, e.renderOrder = 2, x.finish(n), i.finish(n)
}

function n8(n, o) {
    const t = it(n, Na, 0, 0);
    t.name = "Vault";
    for (const s of [Za, Wa, ka, Ga, Qa, Ja, Ka, t6, o6]) {
        const x = it(t);
        x.name = s.name, s(x, o)
    }
}
const {
    sin: g0,
    cos: Y1,
    abs: F2,
    atan2: ie,
    PI: E0,
    max: Mt,
    min: is,
    hypot: fe,
    floor: an,
    sqrt: y3
} = Math, ut = -E0 / 2, E1 = 4.62, n6 = 3.5, A1 = 7966084, Pc = 7575181, d2 = 14143417, H1 = 11833693, e6 = n => new o0(...n);

function p0(n, o = 0, t = 0, s = 0, x = 0) {
    const i = new t1;
    return i.position.set(o, t, s), i.rotation.set(0, x, 0, "YXZ"), n.add(i), i
}
const I2 = {
    zigzag: ["faience", 0, 3 / 360, 1, 98 / 360],
    wave: ["faience", 0, 104 / 360, 1, 183 / 360],
    sun: ["faience", 0, 190 / 360, 1, 273 / 360],
    fret: ["faience", 0, 279 / 360, 1, 356 / 360],
    sage: ["bois", .008, .009, .237, .99],
    cream: ["bois", .257, .009, .492, .99],
    teal: ["bois", .511, .009, .739, .99],
    grey: ["bois", .758, .009, .994, .99],
    plaid: ["lin", .006, .007, .495, .493],
    terry: ["lin", .508, .007, .994, .493],
    ticking: ["lin", .006, .508, .493, .994],
    quilt: ["lin", .508, .509, .994, .993]
};

function Ft(n, o) {
    const t = n.rng(o),
        s = (p, b) => p + (b - p) * t(),
        x = p => p[an(t() * p.length)],
        {
            box: i,
            block: l
        } = n;

    function u(p, b, h, m, w, g, y) {
        const M = n.rod(p, b, h, m, w, g, y);
        if (b === "wood") {
            M.geometry = M.geometry.clone();
            const z = M.geometry.attributes.uv;
            for (let v = 0; v < z.count; v++) z.setXY(v, z.getY(v), z.getX(v))
        }
        return M
    }

    function f(p, b, h, m, w = 0, g = 0, y = 0, M = !1) {
        const z = I2[h];
        let v;
        if (z) {
            const [j, S, T, V, I] = z, D = b.attributes.uv;
            for (let L = 0; L < D.count; L++) D.setXY(L, S + D.getX(L) * (V - S), 1 - I + D.getY(L) * (I - T));
            v = n.mat("gallery-" + j, m, {
                map: "/art/gallery-" + j + ".webp",
                roughness: j === "faience" ? .39 : j === "lin" ? .96 : .81,
                side: j === "lin" ? 2 : 0,
                normalMap: "/art/gallery-" + j + "-n.webp",
                bump: j === "faience" ? .69 : j === "lin" ? .48 : .73
            })
        } else v = M ? n.mat(h, m, {
            side: 2
        }) : n.mat(h, m);
        const A = new L0(b, v);
        return A.position.set(w, g, y), p.add(A), A
    }

    function e(p, b, h, m, w, g, y, M, z, v) {
        if (!I2[b]) return i(p, b, h, m, w, g, y, M, z);
        const A = new Re(y, M, z);
        if (v) {
            const [j, S, T, V] = v, I = A.attributes.uv;
            for (let D = 0; D < I.count; D++) I.setXY(D, j + T * I.getX(D), S + V * I.getY(D))
        }
        return f(p, A, b, h, m, w, g)
    }

    function r(p, b, h, m, w, g, y) {
        const M = [],
            z = [],
            v = [];
        let A = 0;
        for (let S = 0; S < m.length; S++) {
            const [T, V] = m[S], I = m[Mt(0, S - 1)], D = m[is(m.length - 1, S + 1)], L = ie(D[1] - I[1], D[0] - I[0]), P = -g0(L), Y = Y1(L), X = w * .5, [$, E, B, q] = m[S].length > 2 ? [T, V, m[S][2], m[S][3]] : [T - P * X, V - Y * X, T + P * X, V + Y * X];
            S && (A += fe(T - I[0], V - I[1]));
            const C = [
                [$, E, g + y / 2],
                [B, q, g + y / 2],
                [B, q, g - y / 2],
                [$, E, g - y / 2]
            ];
            for (let U = 0; U < 4; U++) {
                const R = C[U],
                    F = C[(U + 1) % 4];
                if (M.push(...R, ...F), z.push(A, 0, A, fe(R[0] - F[0], R[1] - F[1], R[2] - F[2])), S) {
                    const N = M.length / 3 - 2;
                    v.push(N - 8, N, N - 7, N, N + 1, N - 7)
                }
            }
        }
        const j = M.length / 3 - 8;
        return v.push(0, 2, 4, 0, 4, 6, j, j + 4, j + 2, j, j + 6, j + 4), f(p, Qn(M, z, v), b, h)
    }

    function c(p, b, h, m, w, g, y, M, z, v) {
        const A = i(p, b, h, (m + g) / 2, (w + y) / 2, M, fe(g - m, y - w), z, v);
        return A.rotation.z = ie(y - w, g - m), A
    }

    function a(p, b, h, m, w, g, y = 5) {
        const M = new o1(m.map(e6)),
            z = new Et(M, g, w, y, !1),
            v = z.attributes.uv,
            A = M.getLength();
        for (let j = 0; j < v.count; j++) v.setXY(j, A * v.getX(j), 2 * E0 * w * v.getY(j));
        return f(p, z, b, h)
    }

    function d(p, b, h, m, w) {
        p.updateWorldMatrix(!0, !1);
        const g = new o0(b, 0, h).applyMatrix4(p.matrixWorld),
            y = new o0(0, 0, 1).transformDirection(p.matrixWorld);
        l(g.x, g.z, m, w, ie(y.x, y.z), 4.5, 9)
    }
    return {
        kit: n,
        rand: t,
        between: s,
        pick: x,
        place: f,
        box: i,
        rod: u,
        slab: e,
        ribbon: c,
        band: r,
        tube: a,
        block: l,
        footprint: d
    }
}

function Qn(n, o, t) {
    const s = new p1;
    return s.setAttribute("position", new v0(n, 3)), s.setAttribute("uv", new v0(o, 2)), s.setIndex(t), s.computeVertexNormals(), s
}

function Yt(n, o = !0, t = 0, s = 0) {
    return n.userData.uvOffset = [t, s], n.userData.chart = o, n
}

function s6(n, o) {
    const {
        box: t,
        block: s,
        between: x
    } = o, i = p0(n);
    i.name = "Galerie · dalle";

    function l(u, f, e, r) {
        const c = (u + f) * .5,
            a = (e + r) * .5,
            d = f - u,
            p = r - e;
        Yt(t(i, "ceiling", 12038046, c, 4.435, a, d, .21, p), [0, 1, 3, 4, 5], u, e), Yt(t(i, "floor", 12760994, c, 4.58, a, d, .08, p), [2], u, e)
    }
    l(1.13, 3.5, -17.5, 17.5), l(3.5, 5.5, -17.5, 8.5), l(3.5, 5.5, 15.78, 17.5), t(i, "concrete", 11642764, 5.49, 4.475, 12.14, .02, .29, 7.28);
    for (const u of [1.617, 3.295]) {
        const f = u < 2 ? .031 : -.031;
        t(i, "tile", 6125679, u, 4.62, 0, .048, .004, 34.998), t(i, "tile", 12559473, u + f, 4.62, 0, .009, .004, 34.998)
    }
    for (const u of [-17.406, -14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14, 17.406]) {
        const f = F2(u) > 17,
            e = p0(i, 1.35, 0, u, ut),
            r = f ? .188 : .44,
            c = Yt(t(e, "damaged", 15985103, 0, 1.965, 0, r, 3.93, .44), [0, 1, 4, 5], x(0, 3), 0);
        c.userData.pillar = !0, c.userData.coating = 2, s(1.35, u, .464, r);
        for (const [a, d, p, b, h] of [
                [.067, .134, .514, "concrete", 7959402],
                [.257, .261, .47, "tile", 6388851],
                [.402, .037, .482, "iron", 9209458],
                [.434, .034, .455, "tile", d2],
                [3.051, .055, .468, "concrete", d2],
                [3.109, .061, .49, "tile", Pc],
                [3.186, .097, .526, "plaster", d2],
                [3.269, .07, .599, "concrete", 12627342],
                [3.321, .037, .64, "paint", 12036742]
            ]) t(e, b, h, 0, a, 0, f ? r : p, d, p);
        if (!f) {
            const a = p0(i, 1.57, 0, u);
            o.band(a, "plaster", 13747368, [
                [0, 3.23, 0, 4.25],
                [.16, 3.39, .16, 4.25],
                [.57, 3.9, .57, 4.25],
                [.94, 4.06, .94, 4.25]
            ], 0, 0, .33);
            const d = u > 8 ? 1.93 : 3.93;
            Yt(t(a, "concrete", 11772811, d / 2, 4.198, 0, d, .264, .321), [3, 4, 5])
        }
        c6(e, o, f)
    }
}

function c6(n, o, t) {
    const {
        box: s,
        footprint: x,
        rod: i
    } = o, l = t ? .173 : .235;
    x(n, 0, 0, t ? l : .352, .34), Yt(s(n, "paint", 10663073, 0, 6.854, 0, l, 4.454, .204), [0, 1, 4, 5], o.between(0, 1.8), .04);
    for (const u of [-1, 1]) {
        const f = u * (l / 2 - .022);
        s(n, "iron", 9411465, f, 6.841, .115, .039, 4.404, .031), s(n, "iron", 7368538, f, 6.841, -.115, .039, 4.404, .031), s(n, "paint", 12040610, u * .033, 6.203, .109, .017, 2.526, .018)
    }
    for (const [u, f, e, r, c] of [
            [4.668, .089, .39, "concrete", 10656389],
            [4.795, .199, .31, "iron", A1],
            [4.923, .047, .341, "iron", 9601373],
            [4.979, .068, .298, "paint", 11315084],
            [6.921, .051, .28, "iron", Pc],
            [7.012, .133, .322, "paint", 12762005],
            [7.112, .056, .4, "iron", H1],
            [7.183, .084, .473, "paint", 13878693],
            [8.942, .095, .35, "iron", A1],
            [9.037, .117, .42, "iron", 7956567]
        ]) s(n, r, c, 0, u, 0, t ? l : e, f, e);
    if (!t)
        for (const u of [4.809, 6.995])
            for (const f of [-.08, .08]) i(n, "rust", H1, [f, u, .141], [f, u, .171], .019, 6)
}

function M3(n, o, t, s) {
    const {
        box: x,
        band: i,
        slab: l
    } = o, u = t ? 7.197 : 3.321, f = t ? 1.196 : .763, e = t ? 8.843 : 4.329, r = t ? 1.564 : 1.482, c = t ? .247 : .376, a = 26, d = [];
    for (let w = 0; w <= a; w++) {
        const g = E0 * (w / a - .5);
        d.push([g0(g) * r, u + Y1(g) * f])
    }
    const p = d.map(([w, g]) => [w, g, w, e]);
    i(n, t ? "paint" : "plaster", t ? 12040865 : 14536115, p, 0, 0, c);
    for (const w of [-1, 1]) {
        const g = w * (r + 1.75) / 2;
        x(n, "plaster", d2, g, (u + e) * .5, 0, 1.75 - r, e - u, c + .003);
        const y = u + f * .68;
        for (let M = 0; M < 3; M++) {
            const z = y + M * .094;
            x(n, "paint", M === 0 ? 13021320 : 10266769, w * (r - .113), z, c / 2 + .011, .36 + .11 * M, .043, .039)
        }
    }
    const b = c / 2 + .007;
    i(n, "iron", t ? 5400665 : 6714211, d, .089, b, .053);
    const h = d.map(([w, g]) => [w * 1.042, g + (g - u) * .092]);
    i(n, "paint", 14075029, h, .034, b, .041), i(n, "iron", t ? 6777174 : 7827546, d, .071, -b, .031);
    const m = u + f;
    for (const [w, g, y, M] of [
            [.035, .112, .166, .081],
            [.137, .157, .046, .094]
        ]) x(n, "concrete", 13942676, 0, m + w, c / 2 + .026, g, y, M);
    if (t) {
        for (const g of [-1, 1]) {
            const y = g * 1.38,
                M = 8.176;
            for (let z = -2; z <= 2; z++) {
                const v = z * .183;
                o.ribbon(n, "iron", 10391141, y, M, y + .29 * g0(v), M + .29 * Y1(v), .148, .019, .02)
            }
        }
        const w = 8.649;
        x(n, "concrete", 10258790, 0, w, .145, 3.5, .367, .085), l(n, "sun", s === 7 ? 11973027 : 16379617, 0, w, .195, 3.485, .351, .019), x(n, "iron", A1, 0, 8.854, 0, 3.498, .061, .45);
        return
    }
    x(n, "concrete", 10652021, 0, 4.386, .205, 3.499, .436, .115), j6(o, n, s), x(n, "paint", 10788995, 0, 4.173, .254, 3.498, .048, .086), x(n, "iron", 6780265, 0, 4.13, .221, 3.498, .039, .118), x(n, "concrete", 13482651, 0, 4.595, .257, 3.499, .069, .11), x(n, "iron", 7169618, 0, 4.632, .205, 3.499, .019, .17)
}

function r6(n, o, t) {
    const {
        box: s,
        band: x,
        rod: i,
        rand: l,
        between: u
    } = o, f = p0(n, 0, E1, .086), e = t === 4 || t === 8, r = t === 1 || t === 8 ? "rust" : "iron", c = t === 6 ? 6915194 : 6447186, a = 3.274;
    s(f, "concrete", 9931897, 0, .048, 0, 3.456, .09, .157);
    for (const [b, h, m] of [
            [.147, .042, .044],
            [.223, .022, .039],
            [.968, .034, .049],
            [1.036, .022, .038]
        ]) s(f, r, c, 0, b, 0, a, h, m);
    const d = p0(f, 0, 1.091, 0);
    s(d, "iron", 7955536, 0, -.013, 0, a, .034, .069), i(d, "wood", 8216644, [-a / 2, .006, 0], [a / 2, .006, 0], .035, 9);
    const p = a / 6;
    for (let b = 0; b <= 6; b++) {
        const h = (b - 3) * p,
            m = b % 3 === 0,
            w = m ? .039 : .024;
        if (s(f, "iron", c, h, .586, 0, w, .99, w + .008), m) {
            for (const M of [.123, .259, .917, 1.06]) s(f, r, c, h, M, 0, .068, .035, .064);
            for (const M of [.18, .984]) i(f, "rust", H1, [h, M, .019], [h, M, .039], .017, 6)
        }
        if (b === 6) break;
        const g = h + p * .5,
            y = e && (t === 8 ? b === 2 : b === 4);
        if (!y) {
            s(f, "iron", A1, g, .587, 0, .018, .911, .021);
            const M = s(f, "rust", H1, g, .588, .006, .071, .071, .031);
            M.rotation.z = E0 / 4
        }
        for (const M of [-1, 1]) {
            if (y && M === 1) continue;
            const z = p0(f, g, 0, 0);
            z.scale.x = M, y && (z.position.set(g + .31, .106, .022), z.rotation.z = .415, z.rotation.x = -.181);
            const v = [
                [.014, .257],
                [.071, .248],
                [.133, .268],
                [.169, .307],
                [.179, .361],
                [.164, .409],
                [.109, .471],
                [.048, .538],
                [.019, .586],
                [.052, .651],
                [.107, .712],
                [.177, .778],
                [.201, .846],
                [.19, .904],
                [.144, .938],
                [.091, .936],
                [.051, .91],
                [.046, .863],
                [.077, .835],
                [.119, .843]
            ];
            for (let A = v.length - 2; A > 12; A--) {
                const [j, S] = v[A], [T, V] = v[A - 1], [I, D] = v[A + 1];
                v.splice(A, 1, [.78 * j + .22 * T, .78 * S + .22 * V], [.78 * j + .22 * I, .78 * S + .22 * D])
            }
            if (x(z, l() < .26 ? "rust" : r, l() < .22 ? 8810824 : c, v, .018, 0, .029), !y && (o.ribbon(z, "iron", A1, .017, .599, .267, .769, -.004, .016, .027), o.ribbon(z, "iron", A1, .021, .582, .266, .407, -.003, .016, .026), t === 1 || t === 6 || t === 9)) {
                const A = s(z, "rust", 12297093, .256, .173, .016, .036, u(.064, .171), .014);
                A.rotation.x = .033
            }
        }
    }
}

function a6(n, o) {
    const {
        box: t,
        rod: s,
        ribbon: x,
        between: i,
        slab: l
    } = o, u = p0(n);
    u.name = "Escalier";
    const f = E1 / 26,
        e = .28,
        r = 8.5,
        a = 15.78 - r,
        d = h => (h - r) * E1 / a,
        p = p0(u, 4.49, 0, r, ut);
    x(p, "concrete", 12166798, 0, -.112, a, E1 - .112, 0, .205, 1.963);
    for (let h = 0; h < 26; h++) {
        const m = r + e * (h + .5),
            w = (h + 1) * f;
        Yt(t(u, "concrete", 11709334, 4.49, w - .151, m, 1.972, .199, e), [5, 4, 0, 1], .2 * h, 0), Yt(t(u, "floor", 13616043, 4.49, w - .028, m - .013, 1.978, .056, .303), [2], .54, h * e), t(u, "iron", 9863268, 4.49, w - .021, m - .163, 1.975, .046, .017);
        for (const g of [.099, .128]) t(u, "iron", 6313537, 4.49, w, m - g, 1.966, .003, .009);
        for (const g of [-1, 1]) t(u, "tile", 5598053, 4.49 + g * .88, w + .001, m, .046, .005, .264);
        if (h === 2 || h === 5 || h === 11 || h === 22) {
            const g = t(u, "dirt", 7431239, i(3.78, 5.27), w - .019, m - .173, .087, .032, .006);
            g.rotation.z = i(-.14, .11)
        }
    }
    for (const h of [3.571, 5.391]) {
        const m = p0(u, h, 0, r, ut),
            w = .114,
            g = a - .089,
            y = 1.032;
        if (x(m, "iron", 7497819, .01, -.029, a - .02, E1 - .045, 0, .279, .091), h < 4) {
            for (let v = 0; v <= 25; v++) {
                const A = (v + .5) * e,
                    j = (v + 1) * f,
                    S = v % 5 === 0,
                    T = S ? .044 : .022;
                if (t(m, "iron", A1, A, j + .443, 0, T, .962, T), S)
                    for (const V of [.036, .113, .898]) t(m, "rust", 11311223, A, j + V, 0, .075, .039, .079)
            }
            for (const v of [.239, .877]) x(m, "iron", A1, w, .074 + v, g, E1 - .063 + v, 0, .032, .033)
        } else
            for (let v = 0; v < 6; v++) {
                const A = .14 + v * 1.4,
                    j = d(r + A) + y;
                s(m, "rust", H1, [A, j - .107, -.108], [A, j - .107, -.067], .051, 8), s(m, "metal", 9206873, [A, j - .107, -.093], [A, j - .107, 0], .014), s(m, "metal", 9206873, [A, j - .107, 0], [A, j, 0], .013)
            }
        const M = [w, .073 + y, 0],
            z = [g, E1 - .052 + y, 0];
        s(m, "wood", 6965552, M, z, .037, 10), s(m, "iron", 7758672, [w, M[1] - .033, 0], [g, z[1] - .033, 0], .026);
        for (const v of [M, z]) {
            const [A, j, S] = v, T = A < .5 ? -1 : 1;
            o.tube(m, "iron", 6640187, [v, [A + T * .045, j + .011 * T, S],
                [A + .104 * T, j + .011 * T, S],
                [A + .17 * T, j - .013, S],
                [A + .16 * T, j - .102, S],
                [A + .092 * T, j - .118, S]
            ], .031, 9)
        }
    }
    const b = (h, m, w, g, y) => {
        const M = p0(u, h, E1, m, w);
        for (const z of [.104, .931]) t(M, "iron", A1, g / 2, z, 0, g, .034, .042);
        s(M, "wood", 8939076, [0, 1.053, 0], [g, 1.053, 0], .034, 9);
        for (let z = 0; z <= y; z++) {
            const v = z * g / y,
                A = z % 7 === 0 || z === y,
                j = A ? .049 : .019;
            if (t(M, "iron", A1, v, .52, 0, j, 1.041, j), A)
                for (const S of [.047, .979]) t(M, "rust", 10453082, v, S, 0, .077, .064, .08);
            else z % 2 === 0 && (t(M, "iron", 9467464, v, .659, .006, .065, .065, .034).rotation.z = E0 / 4)
        }
    };
    b(3.425, 8.448, ut, 7.351, 45), b(3.461, 8.448, 0, 1.996, 13), o.block(3.415, 12.113, .135, 7.39, 0, 4.5, 9), o.block(4.451, 8.443, 2.09, .111, 0, 4.5, 9)
}

function i6(n, o) {
    const t = Ft(o, 6553719);
    s6(n, t);
    const s = p0(n);
    s.name = "Arcades";
    for (let x = -5; x < 5; x++) {
        const i = p0(s, 1.35, 0, (x + .5) * n6, ut);
        M3(i, t, !0, x + 5), M3(i, t, !1, x + 5), r6(i, t, x + 5)
    }
    for (const x of [-7, 7]) {
        const i = p0(n, 1.18, 4.82, x, ut),
            l = t.place(i, new Bt(.041, .009, 5, 12), "rust", 13282174);
        l.rotation.y = E0 / 2
    }
    a6(n, t)
}

function f6(n, o, t, s, x, i, l, u, f, e, r, c = 0) {
    const a = [
            [-.5, 0],
            [-.237, .118],
            [-.216, -.139],
            [-.079, .163],
            [-.026, .127],
            [.018, .43],
            [.064, .068],
            [.322, .135],
            [.351, .014],
            [.5, .143]
        ],
        d = [];
    for (const [g, y] of a) {
        const M = l * g + x,
            z = u + (c > 0 ? (y + .15) * c * n.between(.61, 1.14) : 0);
        d.push([M, z, M, f])
    }
    if (c === 0) return n.slab(o, t, s, x, (u + f) * .5, i, l, f - u, .027, [e, .012, r, .76]);
    const p = n.band(o, t, s, d, 0, i, .027),
        {
            uv: b,
            position: h
        } = p.geometry.attributes,
        [m, w] = [I2[t][1], I2[t][3]];
    for (let g = 0; g < b.count; g++) {
        const y = h.getX(g),
            M = h.getY(g);
        b.setXY(g, m + (w - m) * (e + r * ((y - x) / l + .5)), .014 + .751 * ((M - u) / (f - u)))
    }
    return p
}

function Lc(n, o, t, s, x, i, l) {
    const u = p0(o, s, x, i);
    u.rotation.z = l, n.box(u, "rust", 12034694, 0, 0, 0, .207, .133, .012);
    const f = new S1(.198, .123),
        e = f.attributes.uv,
        r = t - 24;
    for (let a = 0; a < e.count; a++) e.setXY(a, (r % 4 + .011 + .978 * e.getX(a)) * .25, 1 - (an(r / 4) + .99 - .98 * e.getY(a)) * .25);
    const c = new L0(f, n.kit.mat("gallery-numeros", 15656919, {
        map: "/art/gallery-numeros.webp",
        roughness: .377
    }));
    c.position.z = .0065, u.add(c);
    for (const a of [-1, 1]) n.rod(u, "metal", 7562835, [a * .088, 0, .0055], [a * .088, 0, .011], .0058, 6)
}

function l6(n, o, t) {
    const {
        box: s,
        rod: x
    } = n;
    s(o, "rust", H1, 0, .043, 0, .067, .196, .011);
    for (const l of [-.04, .126]) x(o, "metal", 8481089, [0, l, .003], [0, l, .007], .005, 6);
    if (x(o, "metal", 6047794, [0, -.007, .006], [0, -.007, .011], .013), s(o, "matte", 2104341, 0, -.012, .013, .004, .012, .002), x(o, "metal", 7889982, [0, .081, .006], [0, .081, .018], .024, 9), t) return;
    x(o, "metal", H1, [0, .081, .014], [0, .081, .069], .013, 8);
    const i = p0(o, 0, .081, .061);
    i.rotation.z = n.between(-.036, .18), x(i, "metal", 10058054, [.008, 0, 0], [-.104, 0, 0], .0145), x(i, "wood", 9200449, [-.021, 0, 0], [-.097, 0, 0], .018)
}

function u6(n, o, t, s, x, i, l) {
    const {
        box: u,
        slab: f,
        between: e,
        rod: r,
        rand: c,
        footprint: a
    } = n, d = p0(o, -.457, 0, .102, i), b = p0(d, .904 * .5, 0, 0);
    a(b, 0, 0, .921, .089);
    const h = t === 26 || t === 33;
    for (const y of [-1, 1]) {
        const M = h && y === 1 ? "grey" : s,
            z = .094 + e(-.011, .013),
            v = f(b, M, x, y * .401, 1.114, 0, .103, 2.214 - z - .064, .057, [c() * .649, 0, .237, 1]);
        h && y === 1 && (v.rotation.z = .013)
    }
    const m = s === "cream" ? 14929590 : 10730667,
        w = c() * .23;
    for (let y = 0; y < 7; y++) {
        if (t === 26 && y === 3 || t === 33 && y === 0) continue;
        const M = (y - 3) * .1,
            z = c() < .131,
            v = z ? "grey" : s,
            A = .133 + e(-.009, .013) + (l > .5 ? e(0, .154) : 0),
            j = f6(n, b, v, z ? 12759192 : x, M, 0, .097, A, 1.482, y % 4 * .205 + w * .676, .18, l > .08 && c() < .76 ? l : 0);
        l > .38 && y === 4 && (j.rotation.z = .017)
    }
    for (const y of [.338, 1.355]) u(b, "wood", 12496279, 0, y, -.035, .695, .078, .037);
    n.ribbon(b, "wood", 11905161, -.321, .362, .324, 1.31, -.033, .071, .036);
    for (const [y, M] of [
            [.155, .109],
            [1.098, .091],
            [1.4, .201],
            [2.102, .095]
        ]) {
        if (y < .3 && l > .314) continue;
        const z = f(b, s, x, 0, y, .002, .707, M, .058, [.013, e(.22, .852), .967, M * .441]);
        y < .3 && (z.rotation.z = e(-.011, .011))
    }
    l < .314 && u(b, "paint", m, 0, .22, .022, .689, .022, .029);
    const g = y => h && (y === 2 || y === 3 || y === 7) || t === 35 && y > 4;
    for (let y = 0; y < 10; y++) {
        if (g(y)) continue;
        const M = 1.531 + y * .0552,
            z = f(b, c() < .132 ? "grey" : s, x, 0, M, 0, .701, .068, .018, [e(.01, .136), e(.19, .872), .838, .051]);
        z.rotation.x = e(-.634, -.544), (h || t === 28) && y === 4 && (z.rotation.z = -.143, z.position.z = .038), t === 30 && y === 3 && (z.rotation.z = .037)
    }
    for (const y of [-.35, .35]) u(b, "paint", m, y, 1.785, .021, .027, .577, .026);
    for (const y of [.491, 1.735]) {
        u(b, "rust", 13545348, -.397, y, .033, .112, .049, .008), r(b, "iron", 10253912, [-.462, y - .064, .043], [-.462, y + .064, .043], .015);
        for (const M of [-.423, -.359]) r(b, "metal", 8876113, [M, y, .036], [M, y, .046], .007, 6);
        u(b, "rust", 9795155, -.34, y, .036, .035, .035, .009).rotation.z = E0 * .25
    }
    if (l6(n, p0(b, .391, .968, .036), h), Lc(n, b, t, 0, 1.392, .039, h ? -.133 : e(-.021, .021)), t === 28 || t === 34 || t === 24 || t === 31) {
        const y = {
                24: "t1",
                28: "p2",
                31: "t9",
                34: "p5"
            } [t],
            M = t === 28 || t === 34;
        w1(b, n.kit, y, 0, .674, .014, 0, M ? .233 : .674, M ? .72 : .497, e(-.11, .12))
    }
}

function d6(n, o, t) {
    const {
        box: s,
        slab: x,
        footprint: i,
        rod: l
    } = n, u = p0(o, 0, 0, 0, E0 / 2), f = t === 0 || t === 14, e = f ? "sage" : "grey", r = f ? 13950920 : 12101780;
    for (const c of [0, 1]) {
        const a = c ? .11 : 1.662;
        x(u, "cream", 12893609, a, 1.193, 0, .117, 2.374, .107, [.094, 0, .25, 1]), s(u, "rust", 10589043, a, .072, 0, .154, .144, .139), s(u, "iron", A1, a, 2.313, 0, .161, .132, .128)
    }
    if (i(u, .829, 0, 1.841, .126), f) {
        for (let c = 0; c < 10; c++) x(u, c === 8 ? "grey" : e, r, .201 + c * .146, 1.144, 0, .143, 1.981, .058, [n.between(.017, .634), 0, .278, 1]);
        for (const c of [-1, 1])
            for (const a of [.248, 1.279, 2.041]) s(u, "paint", 11584436, .87, a, c * .039, 1.485, .095, .041);
        for (const c of [-1, 1]) {
            const a = p0(u, .884, 0, c * .046);
            n.ribbon(a, "wood", 11509381, -.654, .304, .667, 1.21, 0, .101, .034)
        }
    } else {
        Yt(s(u, "paint", 9349279, .861, 1.161, 0, 1.567, 2.018, .055), [4, 5], n.between(0, 1.3), 0);
        for (const c of [.183, 1.273, 2.128]) s(u, "wood", 11770227, .857, c, 0, 1.505, .074, .091)
    }
    s(u, "wood", 9600098, .844, 2.296, 0, 1.814, .09, .121);
    for (const c of [.568, .853]) s(u, "iron", H1, c, 1.612, .047, .034, .072, .014), l(u, "metal", 12032615, [c, 1.609, .046], [c, 1.592, .109], .01, 6), l(u, "metal", 10321997, [c, 1.592, .109], [c, 1.647, .122], .011, 6)
}

function x6(n, o) {
    const t = p0(n, 3.713, E1, 0, ut);
    t.name = "Cabines 24 – 37";
    const {
        box: s,
        slab: x,
        between: i,
        rod: l,
        footprint: u
    } = o, f = [
        [-.08, .054, "sage", 12702915],
        [-1.469, .29, "cream", 15261126],
        [-.461, .69, "teal", 12768715],
        [null, 0, "grey", 12298648],
        [.412, .182, "sage", 12635569],
        [-.037, .031, "sage", 10006947],
        [-.843, .114, "cream", 13880241],
        [-.116, .061, "teal", 11257012],
        [-1.614, .144, "grey", 14140845],
        [.179, .57, "sage", 11716791],
        [-.014, .107, "teal", 12310726],
        [-1.348, .228, "cream", 13088930],
        [null, 0, "sage", 12044718],
        [-.227, .023, "teal", 12903127]
    ];
    for (let e = 0; e < 15; e++) {
        const r = 7 - e * 1.5;
        if (d6(o, p0(t, r), e), e === 14) break;
        const [c, a, d, p] = f[e], b = 24 + e, h = p0(t, r - .75), m = b === 26 || b === 27 || b === 33 || b === 36;
        for (const M of [-1, 1]) {
            const z = M * .602;
            u(h, z, .036, .304, .179);
            const v = (b * 13 + 2 * M) % 9,
                A = ["cream", "sage", "cream", "grey", "cream", "cream", "teal", "cream", "cream"][v],
                j = .374 + .021 * v,
                S = (b * .514 + M * .357) % (.993 - j),
                T = M > 0 ? [S, .004, j, .989] : [S + j, .071, -j, .834];
            x(h, A, A === "grey" ? 12562836 : v < 3 ? 12109237 : 14669245, z, 1.198, 0, .287, 2.331, .087, T);
            const V = M * .488;
            s(h, "iron", 7893849, V, 1.143, .047, .052, 2.218, .041), s(h, "paint", 12567727, V + M * .053, 1.139, .053, .035, 2.224, .02), s(h, "rust", 12424817, z, .094, .049, .233, .127, .013), s(h, "paint", 12239535, z, 2.239, .061, .302, .145, .081)
        }
        if (s(h, "wood", 8812121, 0, 2.219, .009, .921, .117, .091), s(h, "iron", 7958355, 0, 2.171, .051, .966, .026, .057), c !== null) u6(o, h, b, d, p, c, a);
        else {
            Lc(o, h, b, .586, 1.413, .068, i(-.096, .036));
            for (const M of [.498, 1.792]) l(h, "rust", H1, [-.479, M - .067, .087], [-.479, M + .067, .087], .019)
        }
        const w = 9;
        for (let M = 0; M < w; M++) {
            if (m && (M === 4 || M === 7 || M === 5)) continue;
            const z = (M - 4) * .1659,
                v = [];
            for (let j = 0; j <= 7; j++) {
                const S = E0 * (j / 7 - .5),
                    T = z + .0822 * g0(S);
                v.push([T, 2.295 - .072 * Y1(S), T, 2.426])
            }
            const A = o.band(h, "paint", M % 3 === 0 ? 13090979 : 14275513, v, 0, .109, .032);
            A.userData.uvOffset = [.26 * M, .1 * b], m && M === 3 && (A.position.y = -.022, A.rotation.x = -.016)
        }
        s(h, "wood", 11177576, 0, 2.453, .029, 1.495, .108, .29), s(h, "paint", 10334105, 0, 2.383, .157, 1.494, .069, .081), x(h, "fret", 13880241, 0, 2.459, .188, 1.499, .095, .043, [0, .061, 1, .883]), s(h, "iron", 7691333, 0, 2.529, .161, 1.499, .052, .146);
        const g = {
            25: [1, 0, .287, 0, 0, 1],
            26: [1, 1, 0, .31, 1, 1],
            27: [1, 0, 0, .231, 0, .67],
            32: [1, .371, 0, 0, .215, 1],
            33: [1, 1, 0, 0, 1, 1],
            35: [1, 1, .46, 0, .16, .315],
            36: [.586, .24, 0, 0, .26, 1]
        } [b];
        if (!g) Yt(s(h, "wood", 8942438, 0, 2.42, -.889, 1.498, .061, 1.773), [2, 3], .1 * b, .072);
        else {
            const M = o.kit.rng(6608469 + b);
            for (const [z, v] of g.entries()) {
                if (!v) continue;
                const A = v * 1.78,
                    j = (z - 2.5) * .243,
                    S = s(h, "wood", 10257001, j, 2.432, .027 - A * .5, .224, .036, A);
                if (S.rotation.x = v === 1 ? (M() - .5) * .043 : (M() - .88) * .29, S.userData.uvOffset = [M(), M()], v !== 1)
                    for (let T = 0; T < 6; T++) {
                        const V = .017 + .114 * M(),
                            I = s(h, "wood", 11437921, j + (T - 2.5) * .034, 2.432 + g0(S.rotation.x) * (A + V) * .5, .029 - A - V * .5, .026, .022, V);
                        I.rotation.x = S.rotation.x, I.rotation.y = M() * .123 - .063
                    }
            }
            if (m)
                for (let z = 0; z < 4; z++) o.rand()
        }
        Yt(s(h, "tile", 7572097, 0, .77, -1.741, 1.494, 1.526, .054), [4], b * .17, 0), s(h, "wood", 9598554, 0, 1.619, -1.703, 1.491, .101, .066);
        const y = p0(h, 0, 0, -1.455);
        for (let M = 0; M < 4; M++) b === 33 && M === 1 || s(y, "wood", M === 2 ? 11048050 : 12756349, 0, .426, (M - 1.5) * .087, 1.356, .034, .076);
        for (const M of [-1, 1]) {
            const z = .56 * M;
            s(y, "rust", 11967351, z, .395, 0, .041, .046, .362), s(y, "iron", A1, z, .212, .109, .046, .411, .052)
        }
        u(h, 0, -1.528, 1.38, .498), c !== null && F2(c) < 1.07 && u(h, 0, -.139, .966, .347)
    }
    for (const e of [-1, 1]) {
        const r = e < 0 ? -14.111 : 7.111;
        l(t, "iron", A1, [r, 0, -.098], [r, 2.699, -.098], .044, 10);
        for (const c of [.248, 1.341, 2.331]) l(t, "rust", H1, [r, c, -.098], [r, c + .051, -.098], .061, 9), s(t, "iron", A1, r - e * .077, c + .019, -.098, .079, .036, .053);
        s(t, "iron", A1, r - e * .507, 2.658, -.098, .998, .087, .088), u(t, r, -.098, .119, .149)
    }
}

function Po(n, o, t, s, x, i, l, u) {
    const f = [],
        e = [],
        r = [],
        c = [];
    for (let d = 0; d <= i; d++)
        for (let p = 0; p <= x; p++) {
            const b = p / x,
                h = d / i,
                [m, w, g, y = 1, M = b, z = h] = l(b, h, p, d);
            if (f.push(m, w, g), c.push(y, y, y), e.push(M, z), p && d && !(u && u(b, h, p, d))) {
                const v = d * (x + 1) + p;
                r.push(v - x - 2, v - x - 1, v, v, v - 1, v - x - 2)
            }
        }
    const a = Qn(f, e, r);
    return a.setAttribute("color", new v0(c, 3)), n.place(o, a, t, s)
}

function p6(n, o) {
    const t = p0(n);
    t.name = "Linge oublié";
    for (const [s, x, i, l, u, f, e, r] of [
            [-15.612, "plaid", 1.125, 1.24, .606, .127, 0, 13744035],
            [-9.825, "ticking", 1.001, 2.117, .823, -.249, 1, 13420211],
            [-2.57, "terry", .632, .715, .408, -.14, 0, 11382683],
            [5.849, "ticking", 1.269, 1.739, .645, .29, 1, 13816253],
            [11.791, "terry", .53, .929, .633, .128, 0, 11905934]
        ]) {
        const c = p0(t, 1.264, 5.717, s, ut),
            a = o.rand() * 13,
            d = e ? 36 : 24,
            p = Array.from({
                length: d + 1
            }, () => o.between(0, e ? .104 : .009)),
            h = Po(o, c, x, r, d, 22, (m, w, g, y) => {
                const M = Math.min(1, Math.max(0, (y - 11) / 4)) * E0,
                    z = Mt(0, 1 - y / 11),
                    v = Mt(0, (y - 15) / 7),
                    A = z + v,
                    j = f * (m - .5) + .035 * g0(m * 8 + a),
                    S = g0(9 * m + A * 2) * A,
                    T = g0(18 * m + a + .77 * A) + .44 * g0(47 * m - 4 * A + a),
                    V = z * (l + j) + v * (u - j),
                    I = is(1, Mt(0, (z * l - .72) / .354));
                let D = .056 * Y1(M) + .016 * T * (.51 + A) + I * .236;
                z && (D += .031 * z + .026 * S), v && (D -= .037 * v);
                const L = (z ** 4 + v ** 4) * (p[g] + .024 * g0(m * 17 + a)),
                    P = i * (m - .5) + .029 * T * A + f * .23 * A + .037 * S,
                    Y = .051 * g0(M) - V + L + .008 * T * A,
                    X = .899 + .064 * T - .173 * A * A;
                return [P, Y, D, X, m, (1 + Y1(E0 * w + E0) * .91) * .5]
            }, (m, w, g, y) => e && (g === 6 && y < 5 || g === 31 && y < 3 || g === 21 && y === 7 || (m - .284) ** 2 + (w - .186) ** 2 < .0019 && y < 5 || (m - .694) ** 2 + (w - .438) ** 2 < .0017));
        if (e)
            for (let m = 0; m < 8; m++) {
                const w = 1 + an(o.rand() * (d - 1)),
                    g = h.geometry.attributes.position,
                    y = g.getX(w),
                    M = g.getY(w),
                    z = g.getZ(w);
                o.rod(c, "fabric", 13087636, [y, M, z], [y + o.between(-.026, .018), M - o.between(.021, .116), z - .004], .002, 4)
            }
    }
    for (const [s, x, i] of [
            [4.13, "terry", 9868426],
            [1.118, "ticking", 12036754],
            [-6.392, "terry", 12296826],
            [-10.89, "plaid", 11313031]
        ]) {
        const l = p0(t, 4.566, 6.238, s),
            u = o.between(.72, 1.249);
        Po(o, l, x, i, 23, 17, (f, e) => {
            const r = 1 - e,
                c = g0(f * 18 + r * 2) + .41 * g0(f * 41 - r * 3),
                a = (f - .5) * (.065 + .481 * y3(r)) + .048 * r,
                d = -r * (u + .2 * (f - .496) + .078 * g0(f * 8.15)) + .008 * c,
                p = r * .041 + .037 * c * (.11 + y3(r));
            return [a, d, p, .77 + .15 * c]
        })
    }
}

function b6(n, o) {
    const t = p0(n);
    t.name = "Fuites et lierre";
    const {
        pick: s,
        between: x,
        rand: i
    } = o, l = o.kit.mat("yardLeaf", 16777215, {
        map: "/env/yard/leaves.webp",
        roughness: .88,
        alphaTest: .315,
        side: 2
    }), u = [
        [2, 1027, 754, 1529],
        [772, 1027, 1533, 1529],
        [3, 1541, 750, 2044],
        [764, 1542, 1532, 2044],
        [2, 2533, 713, 3064],
        [746, 2534, 1533, 3064]
    ];

    function f(e, r, c, a, d, p, b, h, m, w) {
        const g = new S1(1, 1, 3, 4),
            {
                position: y,
                uv: M
            } = g.attributes,
            [z, v, A, j] = u[r],
            S = r >= 4,
            T = [],
            V = new I0(s([9213286, 12034918, 10006640, 12173958, 9742453])),
            I = i() < .5;
        for (let L = 0; L < y.count; L++) {
            const P = M.getX(L),
                Y = M.getY(L),
                X = S ? 1 - Y : Y,
                $ = p * (P - .5) + w * X;
            y.setXYZ(L, $, b * (S ? Y - 1 : Y), m * (.69 * X + .29 * g0(X * E0)) - .144 * p * Y1(4 * (P - .5))), M.setXY(L, (z + (A - z) * (I ? P : 1 - P)) / 1536, 1 - (j - (j - v) * Y) / 3072);
            const E = .48 + .53 * X;
            T.push(V.r * E, V.g * E, V.b * E)
        }
        g.setAttribute("color", new v0(T, 3)), g.computeVertexNormals();
        const D = new L0(g, l);
        D.position.set(c, a, d), D.rotation.y = h, D.userData.noBake = !0, e.add(D)
    }
    for (const [e, r, c] of [
            [1.71, -13.737, .41],
            [1.774, -6.76, .31],
            [1.637, -6.42, .254],
            [1.746, -.38, .276],
            [1.65, .181, .378],
            [1.636, 9.94, .298],
            [3.159, 14.379, .21],
            [3.177, -8.371, .26],
            [3.219, -8.553, .19],
            [3.892, -13.938, .27],
            [4.131, 7.263, .187],
            [3.239, 7.933, .123]
        ]) {
        const a = p0(t, e, E1, r);
        for (let d = 0; d < 7; d++) {
            const p = (d / 7 + i() * .041) * 2 * E0,
                b = c * x(.51, 1.29);
            f(a, s([0, 0, 1, 2, 3]), .104 * g0(p), -.009, .128 * Y1(p), 1.2 * b, b, p, b * .287, b * x(-.21, .13))
        }
    }
    for (const [e, r, c, a, d] of [
            [-13.84, 5.693, 1.53, 2.16, 7],
            [-6.975, 4.721, 1.063, .927, 4],
            [-.105, 5.747, 2.338, 2.107, 11],
            [.586, 4.621, .919, 1.589, 4],
            [10.117, 4.692, 1.145, .976, 5],
            [-8.462, 7.121, 1.143, 1.282, 6]
        ]) {
        const p = r > 6.5,
            b = p0(t, p ? 3.485 : 1.04, r, e, ut);
        for (let h = 0; h < d; h++) {
            const m = x(-.41, .4) * c,
                w = x(-.147, .069),
                g = a * x(.41, 1.19) * (1 - F2(m / c) * .77),
                y = x(-.116, .122),
                M = x(.019, .074),
                v = [
                    [m, w, p ? -.173 : -.209],
                    [m - .048, w + .047, M * .62],
                    [m - .031, w - .09, M + .037]
                ],
                A = Mt(1, Math.ceil(g / .498));
            for (let j = 0; j < A; j++) {
                const S = m + y * j / A + .061 * g0(j * 2 + h),
                    T = w - j * g / A;
                v.push([S, T - g / A * .87, M]);
                const V = x(.25, .68) * is(1, c),
                    I = g / A * x(1, 1.46);
                f(b, h % 4 === 0 ? 5 : 4, S, T, M, V, I, x(-.492, .548), .021, x(-.113, .171))
            }
            o.tube(b, "wood", 7432523, v, .006, 8, 4)
        }
    }
}

function h6(n, o) {
    const {
        box: t,
        rod: s,
        tube: x,
        footprint: i
    } = n, l = p0(o, 4.677, 0, -15.86), u = 1.397, f = 2.836;
    for (const e of [-1, 1]) {
        const r = f * e / 2;
        s(l, "wood", 9466961, [-.694, 0, r], [-.7, 1.854, r], .024, 9), s(l, "iron", 8681311, [-.694, .007, r], [-.694, .091, r], .033, 8), t(l, "rust", H1, .759, 2.079, r, .09, .078, .073), x(l, "fabric", 12297870, [
            [-.713, 1.842, r],
            [-.421, 1.85, r],
            [.76, 2.079, r]
        ], .008, 8);
        for (let a = 0; a < 4; a++) s(l, "fabric", 12228474, [-.7, 1.708 + a * .016, r], [-.7, 1.718 + a * .016, r], .031, 8);
        i(l, -.7, r, .056, .055);
        const c = e > 0 ? -14.031 : -17.462;
        s(o, "iron", H1, [3.98, 1.769, c], [4.024, 1.766, c], .029), x(o, "fabric", 12233876, [
            [3.977, 1.783, r - 15.86],
            [3.954, 1.764, c],
            [4.027, 1.777, c]
        ], .007, 5)
    }
    s(l, "wood", 8614227, [-.699, 1.781, -1.444], [-.699, 1.781, 1.444], .022), Po(n, l, "ticking", 12038036, 26, 38, (e, r) => {
        const c = 1.814 + .271 * e - .119 * g0(e * E0) * g0(r * E0),
            a = g0(23 * r + .35 * g0(16 * e)) * .75 + g0(54 * r - 3 * e) * .27 + g0(9 * e + r * 16) * .35,
            d = g0(e * E0) * .83 + .18,
            p = .026 * g0(51 * r + 2 * e) * (1 - e);
        return [(e - .5) * u + p, c + d * .036 * a, (.5 - r) * f + .041 * g0(e * 11 + r) * g0(E0 * e), .907 + a * .079]
    }, (e, r, c, a) => c === 3 && a > 32 && a < 35 || c === 17 && a === 19 || c === 1 && a === 8), Po(n, l, "ticking", 9865329, 21, 19, (e, r) => {
        const c = (e - .5) * u,
            a = g0(e * 37 + r) + .42 * g0(e * 69 + r * 2);
        return [c - .043 * (1 - r), .289 + 1.539 * r + .272 * e + .05 * g0(e * 8.6) * (1 - r), -1.42 + .028 * a, .78 + .19 * a]
    })
}

function le(n, o, t, s, x, i, l, u, f, e) {
    for (const r of [-1, 1]) Po(n, o, t, s, f, e, (c, a) => {
        const d = 2 * c - 1,
            p = 2 * a - 1,
            b = Mt(0, (1 - d * d) * (1 - p * p)),
            h = g0(d * 14.15 + u + p * 3.86) + .37 * g0(p * 16 + d * 36),
            m = b ** .375,
            w = 1 - b ** .56,
            g = g0(21 * p + d * 6) * (.026 + .134 * w) + .036 * h,
            y = l * .5 * (1 + r * m * (1 + g));
        return [.5 * x * d * (1 - .051 * p * p + .021 * h), y, -.5 * i * p * (1 - .06 * d * d + .01 * h), .813 + .14 * m + .053 * h]
    })
}

function m6(n, o) {
    const {
        box: t,
        rod: s,
        footprint: x
    } = n, i = p0(o, 4.696, 0, -15.964, -.019);
    x(i, 0, 0, 1.048, 2.221);
    for (const r of [-.402, 0, .402]) {
        t(i, "wood", 8742724, r, .018, 0, .13, .034, 2.132);
        for (const c of [-.917, 0, .931]) t(i, "wood", 9929316, r, .066, c, .126, .069, .17);
        t(i, "wood", 11638641, r, .108, 0, .132, .029, 2.059)
    }
    for (let r = 0; r < 14; r++) {
        const c = (r - 6.5) * .152;
        t(i, "wood", r % 3 === 0 ? 11904129 : 10390901, 0, .136, c, 1.001, .029, .127)
    }
    t(i, "fabric", 12034949, 0, .185, 0, .914, .072, 2.033);
    const l = p0(i, 0, .163, -.004, .015);
    le(n, l, "terry", 10129278, .993, 2.101, .102, .492, 13, 22);
    const u = p0(i, -.036, .227, -.719, .105);
    le(n, u, "ticking", 14075561, .703, .426, .184, 3.271, 19, 14);
    const f = p0(i, .012, .233, .208, -.064);
    le(n, f, "quilt", 12569518, .77, 1.513, .164, 1.061, 15, 28);
    const e = p0(i, 0, 0, .23);
    Po(n, e, "plaid", 14072731, 34, 32, (r, c) => {
        const a = Mt(0, .27 - r) / .27,
            d = Mt(0, r - .83) / .17,
            p = a ? -.47 - .104 * a - .072 * a ** 4 : d ? .421 + .094 * d : (r - .27) / .56 * .891 - .47,
            b = Mt(0, .148 - c) / .148,
            h = .789 - 1.177 * c + .166 * (r - .5) - .08 * b,
            m = .81 * g0(r * 32 - 4 * c) + g0(19 * c + 9 * r) * .51 + g0(54 * r + 3 * c) * .28,
            w = .031 * m + .042 * g0(16 * c - 5 * r),
            g = .387 + .057 * Y1(E0 * (r - .5)) - .014 * g0(31 * r + 46 * c),
            y = Mt(.009, g - .383 * a - .213 * d - .178 * b + w);
        return [p + .028 * m * (a + d), y, h + .038 * g0(11 * r + 4 * c), .817 + m * .084 + .07 * g0(62 * r)]
    });
    for (const r of [-1, 1]) s(i, "fabric", 5326133, [r * .204, .198, .977], [r * .202, .232, 1.029], .017, 6)
}

function g6(n, o) {
    const {
        rod: t,
        box: s,
        ribbon: x,
        footprint: i
    } = n, l = p0(o, 3.259, 0, -15.528, -1.328);
    i(l, 0, -.074, .674, 1.074);
    for (const f of [-1, 1]) {
        const e = .29 * f,
            r = p0(l, e, 0, 0, ut);
        for (const [c, a, d, p, b, h, m] of [
                [-.51, 1.101, .381, .023, .052, .03, 12360042],
                [-.484, .022, .371, .449, .057, .032, 9598299],
                [-.132, .491, -.418, .043, .039, .026, 10717797],
                [-.113, .654, .299, .612, .048, .051, 13410940],
                [.196, .196, .269, .621, .041, .028, 10978149]
            ]) x(r, "wood", m, c, a, d, p, 0, b, h);
        for (const [c, a] of [
                [-.115, .636],
                [.158, .309],
                [.259, .596],
                [-.132, .486],
                [-.417, .063]
            ]) t(r, "iron", 7824985, [c, a, -.021], [c, a, .025], .018), t(r, "metal", 9729099, [c, a, -.028], [c, a, .034], .009, 6)
    }
    for (const [f, e] of [
            [.328, .441],
            [-.489, 1.079],
            [-.431, .056],
            [.346, .082]
        ]) t(l, "wood", 9663577, [-.313, e, f], [.313, e, f], .026, 10);
    const u = new o1([
        [.323, .41],
        [.36, .448],
        [.313, .472],
        [.024, .368],
        [-.131, .401],
        [-.234, .531],
        [-.369, .843],
        [-.469, 1.08],
        [-.496, 1.11],
        [-.521, 1.063]
    ].map(([f, e]) => new o0(0, e, f)));
    Po(n, l, "terry", 12759433, 19, 29, (f, e) => {
        const r = u.getPointAt(e),
            c = g0(f * E0) * g0(E0 * e),
            a = .016 * g0(f * 21 + e * 3) + .008 * g0(e * 19 + 3 * f);
        return [(f - .5) * .511, r.y - .056 * c + c * a, r.z - .039 * c, .808 + .103 * c + .056 * g0(24 * f)]
    })
}

function w6(n, o) {
    const {
        box: t,
        rod: s,
        tube: x,
        footprint: i
    } = n, l = p0(o, 3.218, 0, -14.593, -1.051);
    i(l, 0, 0, .789, .812);
    for (let f = 0; f < 3; f++) {
        const e = p0(l, 0, 0, 0, f * 2 * E0 / 3 - .286);
        s(e, "metal", 12167564, [0, .02, .409], [0, .733, .159], .013), s(e, "plastic", 3288872, [0, .007, .413], [0, .061, .394], .022), s(e, "iron", 11377277, [0, .476, .248], [0, 1.063, .041], .022), s(e, "plastic", 3946800, [0, .463, .253], [0, .516, .231], .028), t(e, "plastic", 3353893, 0, .491, .269, .031, .048, .042), s(e, "iron", 8811087, [0, .663, .178], [0, .822, 0], .009), t(e, "metal", 7696739, 0, 1.075, .049, .043, .069, .041)
    }
    s(l, "metal", 8090988, [0, .808, 0], [0, 1.225, 0], .027, 9);
    for (const f of [.803, 1.063, 1.215]) s(l, "plastic", 3617836, [0, f, 0], [0, f + .046, 0], .052, 10);
    t(l, "plastic", 3223340, 0, 1.261, 0, .104, .033, .075), s(l, "metal", 10324851, [.036, 1.237, .009], [.092, 1.169, -.16], .007), s(l, "plastic", 2170137, [.076, 1.19, -.101], [.104, 1.147, -.214], .015);
    const u = p0(l, 0, 1.278, 0, .065);
    t(u, "plastic", 2959653, 0, .041, 0, .146, .081, .055), t(u, "metal", 10653814, 0, .008, 0, .147, .009, .057), t(u, "metal", 11574658, 0, .076, 0, .149, .019, .058), n.band(u, "metal", 9734005, [
        [-.033, .079, -.033, .084],
        [-.017, .079, -.017, .109],
        [.016, .079, .016, .109],
        [.034, .079, .034, .084]
    ], 0, 0, .061), t(u, "plastic", 2631200, 0, .091, -.033, .035, .023, .009), t(u, "gloss", 4346446, 0, .091, -.038, .023, .014, .002), t(u, "plastic", 3747621, -.056, .038, .029, .032, .069, .013);
    for (const f of [-.052, .053]) s(u, "metal", 8415568, [f, .081, 0], [f, .093, 0], .0145, 12), s(u, "plastic", 3223595, [f, .088, 0], [f, .092, 0], .015, 12), s(u, "metal", 9864807, [f, .089, 0], [f, .098, 0], .007, 9);
    for (const [f, e, r, c, a] of [
            [.027, .013, .028, "metal", 11642001],
            [.04, .024, .032, "plastic", 2367774],
            [.065, .007, .034, "metal", 9528894],
            [.071, .021, .036, "plastic", 1644566],
            [.091, .006, .034, "metal", 11179895],
            [.097, .023, .034, "plastic", 2170650],
            [.119, .002, .029, "metal", 7430734],
            [.121, .001, .025, "gloss", 1515814]
        ]) s(u, c, a, [0, .041, f], [0, .041, f + e], r, 16);
    for (let f = 0; f < 24; f++) {
        const e = f * E0 / 12;
        t(u, "plastic", 4078132, .035 * Y1(e), .041 + .035 * g0(e), .081, .0039, .0038, .016).rotation.z = e
    }
    x(u, "wood", 6571567, [
        [-.074, .062, 0],
        [-.118, -.012, -.052],
        [-.137, -.301, -.138],
        [-.109, -.403, -.168],
        [-.009, -.454, -.182],
        [.12, -.377, -.157],
        [.129, -.174, -.108],
        [.075, .056, 0]
    ], .0081, 24)
}

function z3(n, o, t, s, x, i, l, u, f) {
    const e = p0(o, s, x, i, l);
    e.rotation.z = u;
    const r = f,
        c = f * .774;
    n.box(e, "paper", 15656146, 0, 0, 0, r, c, .0017);
    const a = new S1(r * .93, c * .887),
        d = a.attributes.uv;
    for (let b = 0; b < d.count; b++) d.setXY(b, (t % 3 + .013 + .974 * d.getX(b)) / 3, (1 - an(t / 3) + .014 + .972 * d.getY(b)) / 2);
    const p = new L0(a, n.kit.mat("gallery-argentique", 15261128, {
        map: "/art/gallery-argentique.webp",
        roughness: .472
    }));
    return p.position.set(0, c * .014, .00112), e.add(p), e
}

function y6(n, o) {
    const {
        box: t,
        rod: s,
        tube: x,
        footprint: i
    } = n, l = [];
    i(o, 3.966, -15.862, .147, 2.857);
    for (let a = 0; a <= 12; a++) {
        const d = -17.262 + a * .232,
            p = 1.714 - .13 * g0(E0 * a / 12);
        if (a > 0 && a < 12 && a % 2 === 1) {
            const b = [2, 4, 0, 5, 3, 1][(a - 1) / 2],
                h = n.between(-.15, .137),
                m = z3(n, o, b, 3.951, p - .082, d, ut + h, h * .53, .272);
            t(m, "wood", 15320721, 0, .104, .01, .014, .078, .016), t(m, "wood", 12756342, 0, .104, -.01, .014, .078, .016), t(m, "metal", 5784627, 0, .104, 0, .019, .008, .031)
        }
        l.push([3.951, p, d])
    }
    x(o, "fabric", 12956310, l, .003, 16);
    const u = p0(o, 3.507, 0, -16.775, -.207);
    i(u, 0, 0, .671, .497);
    for (const a of [-1, 1]) {
        const d = a * .302;
        for (const p of [-.203, .203]) t(u, "wood", 10059869, d, .201, p, .051, .412, .048);
        for (let p = 0; p < 4; p++) {
            const b = .054 + p * .101;
            t(u, "wood", 10913636, d, b, 0, .024, .079, .419), t(u, "wood", p % 2 ? 10979939 : 11441005, 0, b, a * .221, .658, .079, .027)
        }
    }
    for (let a = 0; a < 4; a++) t(u, "wood", 11768946, 0, .413, (a - 1.5) * .117, .668, .021, .113);
    const f = p0(u, 0, .424, 0);
    for (let a = 0; a < 3; a++) {
        const d = z3(n, f, [0, 3, 4][a], .015 + .044 * a, .0026 + a * .0024, .069, 0, -.116 + a * .217, .166);
        d.rotation.order = "XYZ", d.rotation.x = -E0 / 2
    }
    for (let a = 0; a < 3; a++) {
        const d = p0(f, -.212 + .045 * a, .001, .114 + .041 * g0(a * 1.94));
        s(d, "plastic", 3353890, [0, 0, 0], [0, .048, 0], .0145, 10), s(d, "paper", a === 1 ? 10307619 : 15250782, [0, .005, 0], [0, .039, 0], .015, 10), s(d, "plastic", 1972757, [0, .046, 0], [0, .056, 0], .006, 8), t(d, "plastic", 2760990, .013, .024, 0, .013, .039, .005)
    }
    const e = p0(f, -.2, 0, -.112);
    s(e, "iron", 8228201, [0, .004, 0], [0, .258, 0], .056, 16), s(e, "metal", 8680276, [0, .001, 0], [0, .019, 0], .0571, 16), s(e, "metal", 11310705, [0, .238, 0], [0, .271, 0], .057, 16), s(e, "plastic", 5390897, [0, .267, 0], [0, .309, 0], .051, 16), x(e, "plastic", 3484963, [
        [.048, .193, 0],
        [.082, .192, 0],
        [.089, .168, 0],
        [.089, .077, 0],
        [.049, .067, 0]
    ], .01, 8, 6);
    const r = p0(f, .192, 0, -.086);
    s(r, "paint", 11772546, [0, .001, 0], [0, .083, 0], .046, 18), s(r, "iron", 6582888, [0, .081, 0], [0, .088, 0], .048, 18), s(r, "gloss", 4532759, [0, .088, 0], [0, .089, 0], .042, 18), x(r, "plastic", 9667689, [
        [.043, .061, 0],
        [.069, .071, 0],
        [.079, .039, 0],
        [.069, .022, 0],
        [.043, .028, 0]
    ], .007, 8);
    const c = p0(f, -.003, .014, -.122, -.265);
    t(c, "paper", 11574648, 0, 0, 0, .162, .024, .132), t(c, "fabric", 6837054, 0, .012, 0, .171, .002, .138), t(c, "paper", 13745043, 0, .014, 0, .089, .001, .037), s(c, "wood", 14068805, [-.081, .018, .012], [.051, .018, -.042], .004, 6), s(c, "matte", 3156510, [.05, .018, -.041], [.059, .018, -.045], .002, 6)
}

function M6(n, o) {
    const t = p0(n, 0, E1, 0);
    t.name = "Poste du photographe", h6(o, t), m6(o, t), g6(o, t), w6(o, t), y6(o, t)
}
const z6 = {
        grit: {
            alphaTest: .37,
            roughness: .96
        },
        leaves: {
            alphaTest: .35,
            roughness: .61
        },
        sweepings: {
            alphaTest: .39,
            roughness: .96
        },
        mud: {
            alphaTest: .11,
            roughness: .63,
            opacity: .66,
            transparent: !0,
            depthWrite: !1
        },
        squalor: {
            alphaTest: .39,
            roughness: .88
        }
    },
    v6 = [
        [1.141, -17.486, 3.5, 17.486],
        [3.5, -17.486, 5.489, 8.489],
        [3.5, 15.791, 5.489, 17.486]
    ];

function e2(n, o, t, s) {
    const x = [];
    let i = n.at(-1);
    for (const l of n) {
        const u = (i[o] - t) * s >= 0,
            f = (l[o] - t) * s >= 0;
        if (u !== f) {
            const e = (t - i[o]) / (l[o] - i[o]);
            x.push(i.map((r, c) => r + (l[c] - r) * e))
        }
        f && x.push(l), i = l
    }
    return x
}

function s2(n, o, t, s, x, i, l, u, f) {
    const e = .0016 + f * 49e-5 + n.rand() * 33e-5,
        r = Y1(u),
        c = g0(u),
        a = t !== "grit" && t !== "mud",
        d = [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1]
        ].map(([z, v]) => {
            const A = i * (a ? z + v - 1 : z - .5),
                j = l * (a ? z - v : .5 - v);
            return [s + r * A + c * j, x - c * A + r * j, z, v]
        }),
        p = [],
        b = [],
        h = [],
        m = [],
        w = n.between(.48, .889),
        g = n.rand() < .5;
    for (const [z, v, A, j] of v6) {
        let S = e2(d, 0, z, 1);
        if (S = e2(S, 0, A, -1), S = e2(S, 1, v, 1), S = e2(S, 1, j, -1), S.length < 3) continue;
        const T = p.length / 3;
        for (const [V, I, D, L] of S) {
            p.push(V, e, I), b.push(g ? 1 - D : D, g ? 1 - L : L);
            const P = w * n.between(.81, 1);
            m.push(P, P, P)
        }
        for (let V = 2; V < S.length; V++) h.push(T, T + V - 1, T + V)
    }
    if (!h.length) return;
    const y = Qn(p, b, h);
    y.setAttribute("color", new v0(m, 3));
    const M = new L0(y, n.kit.mat("litter-" + t, 16777215, {
        map: "/art/litter-" + t + ".webp",
        ...z6[t]
    }));
    M.userData.noShadow = M.userData.noBake = !0, o.add(M)
}

function A6(n, o) {
    const t = p0(n, 0, E1, 0);
    t.name = "Balayures";
    const {
        pick: s,
        between: x,
        rand: i
    } = o, l = [], u = [], f = [], e = [];

    function r(p, b, h, m, w) {
        const g = i() * 2 * E0,
            y = s([3, 4, 4, 5, 6]),
            M = new I0(s([10848361, 15851452, 15128511, 12627342, 9009258, 14605004, 9612698])),
            z = w ? .009 : m * x(.21, .573),
            v = i(),
            A = l.length / 3;
        for (let j = 0; j < y; j++) {
            const S = j * E0 * 2 / y + g,
                T = Y1(S) * m * x(.67, 1),
                V = -g0(S) * m * x(.51, 1.08),
                I = p + T,
                D = h + V,
                L = b + z * x(.63, 1.4);
            l.push(I, L, D, I, L, D, p + T * .88, b, h + V * .88), u.push(v + T, v + V, T, v + z, T, v);
            for (const P of [.986, .719, .341]) e.push(M.r * P, M.g * P, M.b * P)
        }
        for (let j = 0; j < y; j++) {
            const S = A + j * 3,
                T = A + (j + 1) % y * 3;
            j >= 2 && f.push(A, S - 3, S), f.push(S + 1, S + 2, T + 1, T + 1, S + 2, T + 2)
        }
    }
    const c = [
        [1.71, -16.893, 1.49, .516, "leaves"],
        [2.875, -17.266, .88, .71, "squalor"],
        [4.858, -14.399, .863, .683, "squalor"],
        [1.639, -13.952, 1.811, .564, "leaves"],
        [3.101, -11.201, 1.503, .645, "sweepings"],
        [4.175, -10.332, .912, .658, "squalor"],
        [3.523, -8.591, 1.691, .914, "leaves"],
        [1.745, -6.801, .963, .877, "leaves"],
        [4.502, -5.529, .646, .911, "sweepings"],
        [1.736, -4.315, 1.097, .572, "squalor"],
        [3.185, -1.695, 1.461, .862, "sweepings"],
        [1.595, .248, 1.929, .891, "leaves"],
        [3.726, 1.547, 1.579, .611, "squalor"],
        [3.325, 2.967, 1.121, .479, "squalor"],
        [1.628, 5.5, .87, .54, "sweepings"],
        [2.059, 7.785, 1.298, .549, "leaves"],
        [4.029, 7.453, 1.471, .921, "squalor"],
        [1.677, 9.801, 1.915, .8, "leaves"],
        [3.194, 11.44, 1.39, .592, "squalor"],
        [1.716, 12.41, .989, .692, "sweepings"],
        [3.275, 14.641, 1.719, .693, "leaves"],
        [1.73, 16.912, 1.52, 1.157, "squalor"],
        [4.82, 17.227, 1.239, .751, "sweepings"]
    ];
    for (const [p, [b, h, m, w, g]] of c.entries()) {
        const y = g === "leaves" ? x(1.34, 1.92) : x(.986, 2.278);
        s2(o, t, g, b, h, m, w, y, 4 + p % 3), s2(o, t, "grit", b, h, m * 1.63, w * 1.927, y + .1, 1 + p % 3), s2(o, t, "mud", b, h, m * 1.57, w * 2.113, y + E0 * .267, 0);
        for (let M = 0; M < 29; M++) {
            const z = (i() + i() - 1) * m,
                v = (i() + i() - 1) * w,
                A = b + Y1(y) * z + g0(y) * v,
                j = h - g0(y) * z + Y1(y) * v;
            if (A < 1.368 || A > 5.33 || F2(j) > 17.364 || A > 3.32 && j > 8.38 && j < 15.915) continue;
            const S = .013 + .085 * i() ** 3;
            r(A, 0, j, S, i() < .52)
        }
    }
    for (let p = 0; p < 43; p++) s2(o, t, p % 3 === 0 ? "mud" : "grit", x(1.75, 3.22), -17.12 + .806 * p, x(.991, 2.173), x(1.25, 2.131), x(-1.32, 1.55), 2 + p % 4);
    for (let p = 0; p < 26; p++) {
        const b = p % 4 === 0 ? 3.763 : 5.225,
            h = E1 * (p + 1) / 26 - E1,
            m = 8.5 + .28 * (p + .5);
        for (let w = 0; w < 4; w++) r(b + x(-.147, .139), h, m + x(-.088, .076), x(.014, .047), !0)
    }
    const a = Qn(l, u, f);
    a.setAttribute("color", new v0(e, 3));
    const d = new L0(a, o.kit.mat("concrete"));
    d.userData.noBake = !0, t.add(d);
    for (const [p, b, h] of [
            [3.163, -7.207, 7],
            [3.213, 3.13, 10],
            [3.153, 8.012, 5],
            [2.857, 14.006, 9]
        ])
        for (let m = 0; m < h; m++) {
            const w = x(.082, .674),
                g = p0(t, p + x(-.44, .029), .008 + m * .0022, b + x(-.447, .461), x(-.55, .552)),
                y = o.slab(g, s(["grey", "sage", "teal", "grey"]), 11707536, 0, 0, 0, x(.022, .082), .016, w, [x(.01, .65), .027, .179, .769]);
            y.rotation.z = x(-.104, .167), y.rotation.x = x(-.055, .019)
        }
}

function S6(n, o) {
    const t = p0(n);
    t.name = "Objets abandonnés";
    const s = H5(t, o.kit, E1, 74399);
    for (const [x, i, l, u, f] of [
            [1.688, 16.951, .431, .497, .243],
            [1.754, 16.549, .344, .29, -.117],
            [4.433, 7.655, .51, .598, .464],
            [4.02, 7.798, .38, .379, -.447],
            [3.216, 2.279, .394, .326, .56],
            [1.642, -4.191, .311, .257, .95],
            [4.461, -11.179, .413, .493, 1.199],
            [4.886, -14.439, .429, .534, -.732]
        ]) s.sack(x, i, l, u, f), u > .34 && o.block(x, i, l * .77, l * .722, f, 4.5, 9);
    for (const [x, [i, l, u, f, e]] of [
            [2.763, -16.219, .413, 3],
            [3.111, -16.404, -1.432, 1, !0],
            [3.77, -15.197, 1.739, 0],
            [1.884, -15.163, -.581, 2],
            [1.646, -9.198, -.541, 2],
            [4.182, -5.457, .667, 1],
            [2.962, -1.39, .371, 3],
            [1.836, 1.83, -.137, 0],
            [2.731, 6.972, 1.608, 3],
            [4.019, 7.568, .325, 2],
            [1.767, 10.719, 1.968, 0],
            [2.872, 14.028, 1.719, 1],
            [1.912, 16.97, -2.61, 2]
        ].entries()) s.can(i, l, u, f, !e, x % 4 === 0 ? .73 : .051);
    for (const [x, i, l, u, f, e] of [
            [3.424, -16.267, .373, 2, !0],
            [3.823, -16.36, -1.403, 0],
            [1.725, -7.874, 1.496, 1, !1, !0],
            [4.637, 1.21, .84, 3, !0],
            [3.427, 4.977, 1.613, 1],
            [1.791, 9.094, -.578, 3],
            [3.021, 12.813, 1.874, 1, !1, !0],
            [4.96, 17.225, 2.17, 0]
        ]) s.bottle(x, i, l, u, !f, e);
    for (const [x, i, l, u, f] of [
            [2.636, -16.538, .21, .313, 0],
            [3.177, -16.057, -1.241, .106, 2],
            [4.124, -14.468, .29, .177, 4],
            [1.859, -12.631, -1.393, .202, 5],
            [3.306, -11.922, -.617, .191, 3],
            [2.387, -6.188, .538, .281, 0],
            [2.984, -4.311, -.321, .14, 4],
            [4.351, 2.149, 1.441, .183, 2],
            [3.198, 2.579, 1.33, .18, 4],
            [3.079, 6.81, -.776, .152, 2],
            [4.708, 7.649, .37, .277, 3],
            [1.869, 10.287, .63, .183, 1],
            [1.894, 10.143, .21, .178, 4],
            [3.071, 14.171, .107, .166, 2],
            [2.16, 15.193, .54, .158, 5],
            [2.946, 16.878, -.14, .244, 5]
        ]) s.sheet(x, i, u, u * 1.32, l, f);
    for (let x = 0; x < 49; x++) {
        const i = o.between(.053, .133);
        s.sheet(o.between(1.69, 3.242), o.between(-17.23, 17.23), i, i * o.between(.69, 1.64), o.between(-E0, E0), x % 6, !0)
    }
    s.finish()
}

function j6(n, o, t) {
    const s = {
            1: [.704, .391, .19],
            3: [.29, .168, .141],
            5: [.511, .81, .072],
            8: [.176, .726, .132],
            9: [.816, .293, .059]
        },
        x = t === 3 ? 12102548 : 15656921,
        i = s[t],
        l = (d, p, b, h) => n.slab(o, "wave", x, 3.493 * (d + b * .5 - .5), 4.387 + .382 * (p + h * .5 - .5), .269, 3.493 * b, .382 * h, .018, [d, p, b, h]);
    if (!i) {
        l(0, 0, 1, 1);
        return
    }
    const [u, f, e] = i, r = n.kit.rng(7405622 + t), c = 12, a = 108;
    for (let d = 0; d < c; d++) {
        const p = u + .022 * Y1(d * 1.73),
            b = (d + .5) / c,
            h = e * (.29 + r() * .31) * Mt(0, 1 - ((b - f) / .539) ** 2);
        if (h < .006) {
            l(0, d / c, 1, 1 / c);
            continue
        }
        const m = an((p - h) * a),
            w = an((p + h) * a) + 1;
        l(0, d / c, m / a, 1 / c), l(w / a, d / c, 1 - w / a, 1 / c);
        for (let g = m; g < w; g++) {
            const y = r(),
                M = 3.493 * ((g + .5) / a - .5),
                z = 4.387 + .382 * (b - .5);
            if (y < .16) {
                const v = l((g + .056) / a, (d + .028) / c, .91 / a, .886 / c);
                v.rotation.x = (r() - .5) * .371, v.rotation.z = (r() - .5) * .477
            } else if (y < .371) {
                const v = n.box(o, "screed", 12034693, M, z, .261, .029, .013 + r() * .017, .011);
                v.rotation.z = r() - .5, v.userData.uvOffset = [r(), r()]
            }
        }
    }
}

function T6(n, o) {
    const {
        between: t,
        pick: s
    } = o, x = p0(n);
    x.name = "Efflorescences";
    const i = o.kit.mat("roofLeach", 16777215, {
            map: "/art/roof-weather.webp",
            side: 2,
            roughness: .98,
            alphaTest: .018,
            transparent: !0,
            opacity: .637,
            depthWrite: !1
        }),
        l = [],
        u = [],
        f = [],
        e = [];

    function r(d, p, b, h, m, w, g = 0) {
        const y = l.length / 3,
            M = o.rand() > .5;
        for (const [z, v] of [
                [0, 0],
                [1, 0],
                [1, 1],
                [0, 1]
            ]) {
            const A = (z - .5) * h;
            l.push(d + A * g0(g), p + (v - .5) * m, b + A * Y1(g)), u.push(w % 2 * .5 + .008 + .484 * (M ? 1 - z : z), (w < 2 ? .5 : 0) + .006 + .488 * v), e.push(.902, .822, .751)
        }
        f.push(y, y + 1, y + 2, y, y + 2, y + 3)
    }
    for (let d = -5; d < 5; d++) {
        const p = (d + .5) * 3.5;
        for (let h = 0; h < 7; h++) {
            const m = t(-1.37, 1.37),
                w = h < 3 ? t(.291, .692) : t(.038, .148),
                g = s([0, 1, 1, 2, 2, 3]);
            r(1.069, 4.381, p + m, w, .356, g), h % 3 !== 1 && r(1.143, 8.658, p - m, w * .86, .31, g)
        }
        const b = p + 1.75;
        if (!(b > 17.1))
            for (let h = 0; h < 3; h++) {
                const m = t(-.147, .147);
                r(1.127, t(.731, 2.567), b + m, .125, t(.294, .897), s([0, 2, 3])), r(1.244, t(5.36, 6.51), b + .33 * m, .081, t(.19, .654), s([0, 1, 2])), r(1.35 + m, t(.819, 2.407), b - .222, .124, t(.211, .651), s([0, 3]), E0 / 2)
            }
    }
    for (let d = 0; d < 6; d++) {
        const p = 8.65 + d * 1.4;
        r(5.497, (p - 8.5) * .6346 + .679, p, .364, .786, 2)
    }
    for (let d = 0; d < 14; d++) {
        const p = 6.25 - 1.5 * d;
        r(3.501, 7.079, p + t(-.331, .331), .381, .068, 1)
    }
    const c = Qn(l, u, f);
    c.setAttribute("color", new v0(e, 3));
    const a = new L0(c, i);
    a.userData.noShadow = a.userData.noBake = !0, a.renderOrder = 2, x.add(a)
}

function D6(n, o) {
    const {
        box: t,
        rod: s,
        between: x,
        tube: i,
        band: l,
        ribbon: u
    } = o, f = p0(n, 3.575, 0, 8.5, ut);
    f.name = "Local technique";
    const e = l(f, "damaged", 13483681, [
        [.317, 0, .317, .021],
        [7.274, 0, 7.274, 4.413]
    ], 0, 0, .15);
    e.userData.coating = 2, u(f, "concrete", 13416596, .181, .019, 7.252, 4.497, .067, .135, .071), u(f, "iron", 9466977, .307, .022, 7.273, 4.426, .078, .031, .067), t(f, "concrete", 10457212, 3.883, .078, .064, 6.771, .152, .108);
    const r = p0(n, 4.5, 0, 15.78);
    t(r, "plaster", 13746856, 0, 2.166, -.077, 1.996, 4.332, .153).userData.coating = 2, t(r, "concrete", 10589305, 0, .076, -.073, 1.993, .152, .193), t(r, "iron", 7695184, -.953, 2.169, -.005, .074, 4.324, .049), w1(r, o.kit, "t9", .059, 1.423, .001, 0, 1.334, .877, -.091);
    const c = p0(f, 5.545, 0, .089);
    t(c, "iron", 4208428, 0, 1.103, .011, 1.691, 2.206, .037);
    for (const p of [-1, 1]) {
        t(c, "iron", A1, p * .814, 1.123, .023, .091, 2.245, .067);
        const b = p0(c, p * .381, 0, .039),
            h = p < 0 ? 9346956 : 10134669;
        t(b, "iron", 4472882, 0, 1.063, 0, .742, 2.046, .026);
        for (const w of [-1, 1]) {
            const g = t(b, "iron", h, w * .338, 1.082, .019, .069, 2.094, .034);
            g.userData.uvOffset = [o.rand(), o.rand()]
        }
        for (const w of [.107, .797, 2.062]) t(b, "iron", h, 0, w, .019, .649, .114, .036);
        t(b, "paint", 8622971, 0, .464, .018, .611, .586, .018);
        for (const w of [-.261, .261]) t(b, "iron", 7366746, w, .461, .031, .026, .577, .024);
        for (let w = 0; w < 20; w++) {
            if (p > 0 && (w === 6 || w === 7 || w === 9)) continue;
            const g = t(b, w === 12 ? "rust" : "iron", h, 0, .884 + w * .057, .022, .616, .076, .019);
            g.userData.uvOffset = [p * .141, w * .079], g.rotation.x = -.742 + x(-.05, .08), p > 0 && w === 8 && (g.rotation.z = -.13, g.rotation.x = -1.24, g.position.z += .011)
        }
        for (const w of [.307, 1.816]) {
            s(b, "rust", H1, [p * .38, w - .089, .03], [p * .38, w + .089, .03], .018), t(b, "rust", 11834229, p * .272, w, .041, .199, .043, .009);
            for (const g of [.209, .329]) s(b, "metal", 9402194, [p * g, w, .043], [p * g, w, .052], .008, 6)
        }
        const m = p0(b, -p * .331, .928, .041);
        for (const w of [0, .101]) s(m, "metal", H1, [0, w, 0], [0, w, .045], .009);
        s(m, "metal", 11439710, [0, -.013, .044], [0, .115, .044], .013), s(b, "iron", 6445389, [-p * .321, .821, .034], [-p * .321, .821, .069], .013, 8)
    }
    t(c, "iron", 9736825, 0, 2.177, .034, 1.729, .082, .084), t(c, "rust", 9466971, 0, 2.228, .038, 1.776, .028, .105);
    const a = p0(c, .011, .819, .105);
    a.rotation.z = -.213, t(a, "rust", 12098673, 0, 0, 0, .22, .043, .013), t(a, "metal", 9924676, 0, -.066, .022, .073, .064, .034), i(a, "metal", 9602408, [
        [-.024, -.042, .022],
        [-.024, .003, .022],
        [0, .016, .018],
        [.021, .001, .005],
        [.021, -.043, .006]
    ], .008, 9);
    const d = p0(f, 6.831, 0, .115);
    s(d, "rust", 13085830, [0, .043, 0], [0, 4.143, 0], .024);
    for (const p of [.176, .986, 1.7, 2.617, 3.81]) s(d, "iron", 9930099, [0, p - .018, 0], [0, p + .018, 0], .035, 9), t(d, "iron", 9468769, 0, p, -.031, .109, .032, .018);
    t(d, "iron", A1, 0, 1.821, .011, .149, .174, .071), t(d, "rust", 9141090, 0, 1.821, .047, .141, .161, .017);
    for (const p of [-.054, .054])
        for (const b of [1.764, 1.882]) s(d, "metal", 8873549, [p, b, .054], [p, b, .059], .008, 6);
    w1(f, o.kit, "t6", 3.24, .963, .075, 0, 1.284, .748, -.062)
}

function e8(n, o) {
    i6(n, o), D6(n, Ft(o, 3488116)), x6(n, Ft(o, 6577425)), p6(n, Ft(o, 6592792)), b6(n, Ft(o, 1256124)), M6(n, Ft(o, 7482293)), A6(n, Ft(o, 9872344)), S6(n, Ft(o, 2288994)), T6(n, Ft(o, 4483839))
}
const P0 = -1.5,
    B0 = Math.PI * 2,
    O = (n, o, t) => new o0(n, o, t),
    kt = O(0, 1, 0),
    f0 = (n, o, t) => O(Math.cos(n) * o, t, Math.sin(n) * o);
class c0 {
    p = [];
    uv = [];
    c = [];
    indices = [];
    vertex(o, t, s, x, i = 1) {
        this.p.push(o.x, o.y, o.z), this.uv.push(t, s), this.c.push(x.r * i, x.g * i, x.b * i)
    }
    strip(o, t, s) {
        for (let x = 0; x < s; x++, o++, t++) this.indices.push(o, o + 1, t, t, o + 1, t + 1)
    }
    emit(o, t, s = !1, x = !1) {
        if (!this.p.length) return;
        const i = new p1;
        for (const [u, f, e] of [
                ["position", this.p, 3],
                ["uv", this.uv, 2],
                ["color", this.c, 3]
            ]) i.setAttribute(u, new v0(f, e));
        i.setIndex(this.indices), i.computeVertexNormals();
        const l = new L0(i, t);
        l.userData.noShadow = s, l.userData.interior = x, o.add(l)
    }
    tube(o, t, s, x, i = 5) {
        let l = new I0(x),
            u, f = 0;
        for (let e = 0; e < o.length; e++) {
            const r = e / (o.length - 1),
                c = o[Math.min(o.length - 1, e + 1)].clone().sub(o[Math.max(0, e - 1)]).normalize();
            u || (u = Math.abs(c.y) < .9 ? kt : O(1, 0, 0));
            const a = c.clone().cross(u).normalize();
            u = a.clone().cross(c), e && (f += o[e].distanceTo(o[e - 1]));
            const d = (1 - r) * t + r * s,
                p = this.p.length / 3;
            for (let b = 0; b <= i; b++) {
                const h = b * B0 / i,
                    m = o[e].clone().addScaledVector(u, d * Math.cos(h)).addScaledVector(a, d * Math.sin(h));
                this.vertex(m, b * B0 * t / i, f, l)
            }
            e && this.strip(p - i - 1, p, i)
        }
    }
}
const V6 = [
    [8, 3, 350, 1022, .53],
    [354, 4, 961, 1022, .33],
    [966, 6, 1532, 1022, .51],
    [1, 1025, 759, 1531, .5],
    [771, 1025, 1535, 1534, .5],
    [0, 1539, 748, 2047, .5],
    [762, 1539, 1536, 2047, .5],
    [2, 2049, 704, 2526, .48],
    [718, 2049, 1536, 2516, .46],
    [1, 2532, 719, 3066, .52],
    [743, 2521, 1536, 3066, .56]
];

function dt(n, o, t, s, x, i, l, u = .1, f = 1) {
    const [e, r, c, a, d] = V6[o], p = new I0(l), b = i < 0, h = Math.abs(i) * (c - e) / (a - r), m = f0(x, 1, 0), w = m.clone().cross(s).normalize();
    m.copy(s).normalize().cross(w);
    const g = b ? c : e,
        y = b ? e : c,
        M = o > 8 ? r : a,
        z = o > 8 ? a : r;
    for (let v = 0; v <= f; v++) {
        const A = v / f,
            j = n.p.length / 3;
        for (let S = 0; S <= f; S++) {
            const T = S / f,
                V = T - (b ? 1 - d : d),
                I = t.clone().addScaledVector(s, A).addScaledVector(m, V * h).addScaledVector(w, u * h * (4 * V * V + .35 * A * A + .48 * A * V)),
                D = o >= 3 && o <= 6 ? .09 + A * A * .69 : .48 + A * .46;
            n.vertex(I, (g + (y - g) * T) / 1536, 1 - (M + (z - M) * A) / 3072, p, D)
        }
        v && n.strip(j - f - 1, j, f)
    }
}

function I6(n, o) {
    const t = new c0,
        s = o.rng(93571),
        x = [14078664, 11319740, 13290940, 11118738, 11646388, 13096892],
        i = (l, u, f, e) => {
            const r = f * (.83 + s() * .49) * (s() < .5 ? -1 : 1),
                c = Math.atan2(-l, u) + .45 * (s() - .5);
            dt(t, e, O(l, P0 - .09, u), O(0, f, 0), c, r, x[Math.floor(s() * 6)], (s() - .5) * .24, 2)
        };
    for (let l = 0; l < 124; l++) {
        const u = B0 * (l + s()) / 124,
            f = 49 + s() * 23,
            e = Math.cos(u) * f,
            r = Math.sin(u) * f,
            c = 5 + 7 * s() + 2.1 * Math.cos(u * 8);
        i(e, r, c, l % 4 === 0 ? 0 : l % 2 + 1)
    }
    for (const [l, u, f, e] of [
            [-48, -16, 8, 7],
            [-34, -33, 12, 7],
            [-23, -38, 11, 5],
            [-5, -45, 10, 7],
            [15, -37, 14, 6],
            [20, -25, 14, 8],
            [29, 19, 10, 7],
            [20, 32, 16, 8],
            [-1, 33, 19, 6],
            [-35, 25, 16, 8],
            [-35, 6, 4.7, 2],
            [-32, -11, 4.3, 3],
            [-28, 13, 7, 5],
            [-29, -22, 5.5, 4]
        ])
        for (let r = 0; r < e; r++) i(l + 8 * (s() - .5), u + 8 * (s() - .5), f * (.73 + s() * .31), r % 3);
    t.emit(n, xo(o), !0)
}

function xo(n) {
    return n.mat("yardLeaf", 16777215, {
        map: "/env/yard/leaves.webp",
        roughness: .88,
        alphaTest: .315,
        side: 2
    })
}

function Y6(n, o) {
    const t = new c0,
        s = new c0,
        x = [
            [-18.64, -23.12, 8.17, 1, 7],
            [-18.7, 17.1, 9.3, 1, 7],
            [-20.8, 14.4, 6.12, 1, 8],
            [-20.3, -9.6, 4.74, 1, 7],
            [-19.9, .51, 3.8, 1, 8],
            [-17.9, -6.43, 4.4, 1, 7],
            [-23, 5.8, 5.26, 2, 7],
            [-23.6, -6.9, 3.94, 1, 8],
            [-22.4, -12.7, 4.72, 1, 8],
            [14.2, -4.58, 8.52, 2, 7],
            [17.31, -2.61, 4.2, 1, 8],
            [14.74, 9.68, 6.72, 1, 7],
            [13.6, -12.94, 7.23, 1, 8],
            [2.2, -40.17, 10.45, 2, 7],
            [-9.15, -38.71, 9.47, 1, 8]
        ];
    for (let i = 0; i < x.length; i++) {
        const [l, u, f, e, r] = x[i], c = o.rng(42435 + i), a = r === 7 ? 15390907 : 9598302, d = c() * B0;
        for (let p = 0; p < e; p++) {
            const b = f * (p === 0 ? 1 : .68 + c() * .29),
                h = p * 2.4 + d,
                m = O(l, P0 - .04, u).add(f0(h, .12, 0)),
                w = f0(h, b * (.05 + p * .076), b),
                g = [m];
            for (let y = 1; y <= 6; y++) {
                const M = m.clone().addScaledVector(w, y / 7);
                g.push(M.add(f0(c() * B0, b * .018, 0)))
            }
            t.tube(g, .016 * b, .009, a, 7);
            for (let y = 0; y < 7; y++) {
                const M = g[2 + Math.floor(y * .56 + .69)],
                    z = h + y * 2.34 + c() * .56,
                    v = b * (.098 + .247 * c()) * (.63 + .37 * Math.sin(y * .52)),
                    A = b * (.21 + c() * .25) * (1 - y / 8),
                    j = M.clone().add(f0(z, v * .41, A * .23)),
                    S = j.clone().add(f0(z + c() - .5, v * .36, A * .39)),
                    T = S.clone().add(f0(z + c() - .5, v * .24, A * .38));
                t.tube([M, j, S, T], b * .006, .004, a, 5);
                for (let V = 0; V < 6; V++) {
                    const I = z + (V - 2.5) * 1.12 + c() * .49,
                        D = V < 2 ? j : V < 5 ? S : T,
                        L = D.clone().add(f0(I, (.04 + c() * .13) * b, b * (c() * .24 - .11))),
                        P = D.clone().lerp(L, .49).add(f0(I + 1, b * .025, b * .019));
                    if (t.tube([D, P, L], .011, .003, a, 3), !(c() < .1))
                        for (const [Y, X] of [
                                [P, .51],
                                [L, .88]
                            ]) {
                            const $ = (.072 + c() * .107) * b,
                                E = new I0(r === 7 ? 13423277 : 10662284);
                            E.multiplyScalar((X + c() * .34) * (.58 + y * .09));
                            const B = .93 - c() ** 2 * 1.51;
                            dt(s, r, Y, f0(I, $ * Math.sqrt(1 - B * B), $ * B), I + 1.57 + (c() - .5) * 2.29, (V % 2 ? 1 : -1) * $, E, .13, 2)
                        }
                }
            }
        }
    }
    t.emit(n, o.mat("wood")), s.emit(n, xo(o))
}

function Y2(n) {
    return n.mat("yardPoplarBark", 16777215, {
        map: "/env/yard/bark.webp",
        normalMap: "/env/yard/bark-n.webp",
        repeat: !0,
        roughness: .89,
        bump: .94
    })
}

function P6(n, o, t, s) {
    const x = new c0,
        i = new c0,
        l = new c0,
        u = new o1(t, !1, "catmullrom", .57).getPoints((t.length - 1) * 6),
        f = o.rng(s + 4723),
        e = f() * B0,
        r = u[0],
        c = s === 91473 ? 34 : 24,
        a = new I0(13286304),
        d = u[u.length - 1].y - r.y;

    function p(g) {
        return .163 * (1 - g / d * .84) + .14 * Math.exp(-g * 3.35) + .032 * Math.exp(-((g - 1.11) ** 2) * 7) + .017 * Math.exp(-((g - 3.54) ** 2) * 12)
    }
    const b = [];
    let h = O(1, 0, 0),
        m = .24 * f();
    for (let g = 0; g < u.length; g++) {
        const y = u[g],
            M = y.y - r.y,
            z = u[Math.min(g + 1, u.length - 1)].clone().sub(u[Math.max(g - 1, 0)]).normalize(),
            v = z.clone().cross(h).normalize();
        h = v.clone().cross(z).normalize(), g && (m += u[g - 1].distanceTo(y));
        const A = x.p.length / 3,
            j = [];
        for (let S = 0; S <= c; S++) {
            const T = S / c,
                V = T * B0 + Math.sin(M * 2.9) * .057,
                I = .075 * Math.cos(V * 7 + e + .21 * M) + .047 * Math.sin(13 * V + .66 * Math.cos(M * 3.11)),
                D = .083 * Math.sin(V * 3 + e + M * .8) + Math.cos(V * 2 + M) * .044,
                L = Math.exp(-1.65 * M) * .24 * Math.sin(V * 6),
                P = p(M) * (1 + I + D + L),
                Y = y.clone().addScaledVector(h, P * Math.cos(V)).addScaledVector(v, P * Math.sin(V)),
                X = (.55 + .47 * Math.min(1, M * .67)) * (.91 + 1.47 * I);
            x.vertex(Y, T, m * .76, a, X), j.push(Y)
        }
        b.push(j), g && x.strip(A - c - 1, A, c)
    }
    const w = new c0;
    for (let g = 0; g < 7; g++) {
        const y = e + g * B0 / 7,
            M = u[5].clone().add(f0(y, .083, 0)),
            z = r.clone().add(f0(y, .229, .251 + f() * .13)),
            v = r.clone().add(f0(y + .14, .45 + f() * .38, -.048)),
            A = new o1([M, z, v]).getPoints(5);
        w.tube(A, .09, .014, 9600093, 7)
    }
    for (const [g, y, M] of [
            [6, 4, .119],
            [13, 1, .063],
            [18, 29, .17],
            [22, 14, .32],
            [24, 4, .16]
        ]) {
        const z = b[g][y % c],
            v = z.clone().sub(u[g]).normalize(),
            A = z.clone().addScaledVector(v, M).add(O(0, .039 + f() * .131, 0)),
            j = u[g].clone().lerp(z, .66);
        w.tube([j, z, A], .055, .021, 11835249, 7);
        const S = A.clone().addScaledVector(v, .009);
        if (l.tube([A, S], .021, .001, 12624259, 7), g === 22) {
            const T = A.clone().add(O(.062, .066, .213));
            l.tube([A, T, T.clone().add(O(.041, .125, .061))], .011, .003, 10121034)
        }
    }
    for (const [g, y] of [
            [.28, 2.38],
            [1.84, 1.14],
            [-1.88, 1.86]
        ]) {
        const M = [];
        for (let z = 0; z <= 24; z++) {
            const v = z * y / 24,
                A = u.findIndex(I => I.y - r.y >= v),
                j = A < 1 ? 0 : (r.y + v - u[A - 1].y) / (u[A].y - u[A - 1].y),
                S = A < 1 ? r.clone() : u[A - 1].clone().lerp(u[A], j),
                T = g + .73 * Math.sin(3.2 * v + e) + v * .47,
                V = S.add(f0(T, p(v) + .016, 0));
            if (M.push(V), z % 3 === 0) {
                const I = .18 + f() * .3;
                P1(i, z < 13 ? 0 : z % 2 ? 1 : 2, V, O(.037, -I, .081), f0(T + Math.PI * .5, 1, .007), I * .82, 9669207, .18)
            } else P1(i, z % 4 ? 3 : 5, V, f0(T, .057, -.096), f0(T + 1.28, 1, .17), .109, 9799764)
        }
        l.tube(M, .012, .003, 7364676, 5)
    }
    for (let g = 0; g < w.uv.length; g += 2) w.uv[g] *= 1.42, w.uv[g + 1] *= .82;
    return x.emit(n, Y2(o)), w.emit(n, Y2(o)), l.emit(n, o.mat("wood")), i.emit(n, Kt(o)), u
}

function ue(n, o, t, s, x, i, l, u) {
    const f = new c0,
        e = new c0,
        r = new c0,
        c = (m, w, g) => O(-14.9 - g - l, s + w * x + (g + l) * .34 / .73, t + (m - 3.5) * i - (g + l) * .6 / .73),
        a = O(-17.67 - l, P0 - .04, t - 2.27),
        d = [a, O(a.x + .02, -.61, a.z - .03), O(a.x - .07, .42, a.z - .06), c(3.3, -.24, 2.73), c(3.35, .57, 2.7), c(3.26, 1.26, 2.81), c(3.34, 2.05, 2.65), c(3.56, 2.51, 2.67), c(3.45, 3.26, 2.51), c(3.59, 3.89, 2.62), c(3.71, 4.53, 2.56)];

    function p(m, w, g, y, M, z) {
        const A = new o1(m, !1, "catmullrom", .57).getPoints((m.length - 1) * z);
        return f.tube(A, w, g, y, M), A
    }
    const b = P6(n, o, d, u),
        h = [
            [3, .64, .79, 2.64, .74],
            [3, 1.94, .97, 2.32, .83],
            [4, 2.63, 1.22, 1.87, .69],
            [4, .58, 1.68, 2.4, .74],
            [4, 1.46, 1.61, 3.42, .84],
            [5, 2.26, 2.14, 2.67, .88],
            [5, .84, 2.63, 2.16, .83],
            [6, 2.91, 2.71, 2.73, .69],
            [6, 1.43, 2.51, 3.12, .66],
            [7, .62, 3.54, 2.73, .59],
            [8, 3.04, 3.45, 2.26, .55],
            [9, 3.16, 4.12, 3.11, .61],
            [3, 4.51, .91, 2.09, .77],
            [4, 5.83, .77, 2.98, .86],
            [4, 6.46, 1.43, 3.29, .81],
            [4, 4.02, 1.59, 2.97, .78],
            [5, 5.24, 1.48, 2.67, .89],
            [5, 4.66, 2.2, 2.25, .84],
            [5, 5.79, 2.05, 3.49, .74],
            [6, 6.13, 2.6, 2.07, .69],
            [7, 5.2, 2.77, 3.18, .81],
            [7, 4.26, 3.07, 2.96, .68],
            [8, 6.22, 3.06, 2.73, .65],
            [8, 4.75, 3.58, 2.13, .53],
            [9, 3.91, 3.89, 2.43, .57],
            [10, 3.72, 4.41, 2.51, .61]
        ];
    for (let m = 0; m < h.length; m++) {
        const [w, g, y, M, z] = h[m], v = z * Math.sqrt(Math.abs(i) * x), A = o.rng(u + m), j = b[Math.min(b.length - 1, w * 6 + m * 3 % 5)], S = c(g, y, M), T = (g > 3.5 ? 1 : -1) * Math.sign(i), V = j.clone().lerp(S, .29).add(O((A() - .5) * .37, .03 + .14 * A(), T * .073)), I = j.clone().lerp(S, .63).add(O((A() - .5) * .31, -.019 - A() * .154, T * .11)), D = I.clone().lerp(S, .64).add(O((A() - .5) * .12, -.09, .037 * T)), L = p([j, V, I, D, S], .009 + .011 * (10 - w) / 4, .006, 8481110, u === 91473 ? 7 : 5, 5), P = L[6 + m % 5], Y = P.clone().add(O((m % 3 - 1) * .18, .16 * Math.cos(m * .5), .26 * T));
        p([P, P.clone().lerp(Y, .49).add(O(.012, .036, 0)), Y], .008, .003, 8611919, 3, 2);
        const X = m % 3 ? 8227674 : 10131046;
        m !== 8 && m !== 10 && m !== 11 && dt(e, 7, Y, O(.083, .31, .16 * T), 1.57 + m * .74, .36, X, .13, 2);
        for (let $ = 0; $ < 4; $++) {
            const E = B0 * A(),
                B = L[10 + $ * 3],
                q = S.clone().add(f0(E, v * (.27 + A() * .56), v * (A() - .67))),
                C = B.clone().lerp(q, .52).add(f0(E + 1.57, .097, .1 * A() - .064));
            p([B, C, q], .007, .0025, 9205335, 3, 2);
            for (let U = 0; U < 2; U++) {
                const R = U ? q : C,
                    F = v * (.46 + A() * .37) * (T > 0 ? .89 : 1.038),
                    N = E + (U ? .84 : -.74),
                    _ = .4 + A() * .58,
                    Z = f0(N, F * Math.sqrt(1 - _ * _), F * _),
                    W = new I0([9869164, 11118459, 6980181, 11971439, 8623464][Math.floor(A() * 5)]);
                W.multiplyScalar(.45 + .36 * U + .41 * A()), dt(e, A() < .13 ? 8 : 7, R, Z, Math.PI * .5 + (A() - .5) * 2.59, F * (A() < .5 ? 1 : -1), W, .103, 2)
            }
            if ($ % 2) {
                const U = q.clone().add(f0(E + .43, v * .26, -v * .14));
                f.tube([q, U], .0023, .0012, 10915691, 3);
                for (let R = 0; R < 6; R++) {
                    const F = q.clone().lerp(U, R / 5),
                        N = E + R * 2.39,
                        _ = new I0(R % 3 === 0 ? 9275193 : 6645796),
                        Z = f0(N, v * (.056 + .056 * A()), -v * (.04 + A() * .08)),
                        W = f0(N + 1.57, v * .032, v * (A() - .5) * .055),
                        G = r.p.length / 3,
                        H = F.clone().addScaledVector(Z, .49).add(O(0, .004, 0));
                    r.vertex(F, .5, 0, _, .57), r.vertex(H.clone().sub(W), 0, .49, _, .91), r.vertex(H.clone().add(W), 1, .49, _, .79), r.vertex(H.clone().add(O(0, -.004, 0)), .5, .49, _, .96);
                    const r0 = F.clone().addScaledVector(Z, .77);
                    r.vertex(r0.clone().addScaledVector(W, -.62), .19, .77, _, 1.06), r.vertex(r0.clone().addScaledVector(W, .62), .81, .77, _, .87), r.vertex(F.clone().add(Z), .5, 1, _, 1.12);
                    for (const M0 of [0, 1, 3, 0, 3, 2, 1, 4, 3, 2, 3, 5, 3, 4, 6, 3, 6, 5]) r.indices.push(G + M0)
                }
            }
        }
    }
    for (let m = 0; m < f.uv.length; m += 2) f.uv[m] *= 2.43, f.uv[m + 1] *= 1.18;
    f.emit(n, Y2(o)), e.emit(n, xo(o)), r.emit(n, o.mat("yardLeafBlade", 16777215, {
        roughness: .92,
        side: 2
    }))
}

function vn(n, o, t, s, x) {
    const i = [9671493, 7567411, 12035160, 13347937, 12426846, 8484672, 8423230],
        l = x() * B0;
    for (let u = 0; u < s; u++) {
        const f = x() * B0,
            e = o.clone().add(f0(f, t * .23 * x(), 0)),
            r = u % 10 === 0,
            c = t * (r ? 1.15 + .45 * x() : .44 + .53 * x()),
            a = x() * (r ? .23 : .87),
            d = r ? .0022 : .0012 + x() * .004,
            p = f0(f + 1.57 + (x() - .5) * 1.6, d, 0),
            b = new I0(r ? 10389079 : i[Math.floor(x() * i.length)]);
        let h;
        for (let m = 0; m <= 4; m++) {
            const w = m * .25,
                g = e.clone().add(f0(f, c * (.14 * w + a * w * w), c * w * (1 - .64 * a * w * w))).add(f0(l, c * .14 * w * w, 0)),
                y = r ? .95 - .3 * w : 1 - .96 * w * w,
                M = n.p.length / 3,
                z = .15 + .88 * w;
            n.vertex(g.clone().addScaledVector(p, -y), 0, w, b, z), n.vertex(g.clone().addScaledVector(p, y), 1, w, b, z), m && n.strip(M - 2, M, 1), h = g
        }
        if (r) {
            const m = f0(f, a * c * .22, c * .11),
                w = h.clone().add(m),
                g = h.clone().lerp(w, .68);
            n.tube([h, g, w], .002, 8e-4, 13940346, 3);
            for (let y = 0; y < 5; y++) {
                const M = y * 2.35,
                    z = h.clone().lerp(w, y * .2),
                    v = z.clone().addScaledVector(m, .46).add(f0(M, .007, 0));
                n.tube([z, v], .0022, 18e-5, 15058574, 3)
            }
        }
    }
}

function L6(n, o) {
    const t = new c0,
        s = new c0,
        x = new c0,
        i = new c0,
        l = o.rng(36720),
        u = [{
            x: -18.07,
            z: 1.11,
            r: 1.12
        }],
        f = [12430986, 9544582, 12233867, 8228728, 11976853, 10988440];

    function e(c, a, d, p, b, h = 2) {
        const m = l() * B0;
        a === P0 && c < 0 && c > -18.9 && (p = Math.min(p, Math.max(.15, -14.91 - c))), c >= -18.42 && c <= -15.04 && d > -2.96 && d < .79 && (p *= .28), c >= -22.1 && c < -18.42 && d > -5.9 && d < -.55 && (p *= .51), a === P0 && u.push({
            x: c,
            z: d,
            r: .19 + p * .81
        });
        const w = O(c, a - p * .109, d),
            g = f[Math.floor(l() * f.length)];
        for (let y = 0; y < 2; y++) {
            const M = m + y * 1.52,
                z = p * (.74 + l() * .46),
                v = f0(M + Math.PI * .5, z * (l() - .5) * .86, z);
            dt(a === P0 ? t : x, b, w, v, M, z * (y ? -.81 : 1.15), g, .16, h)
        }
    }
    for (const [c, a, d, p, b, h, m] of [
            [-16.1, 0, 1.93, 34.67, 239, .36, 1.54],
            [-17.8, -1.7, 1.9, 37, 177, .24, .89],
            [-19.45, -1, 1.6, 41.02, 162, .15, 1.1],
            [-23, -2, 1.4, 42, 161, .41, 1.16],
            [-25.1, 3.5, 2.4, 48, 154, .53, 1.73],
            [-31, -8, 6, 53, 117, .61, 2.32],
            [-23.62, -24, 14.31, 9, 86, .31, 1.7],
            [11.68, 0, 1.66, 22, 121, .32, 1],
            [15.2, 1.76, 3.7, 27, 105, .35, 1.04],
            [19.1, 3, 2.35, 27, 111, .58, 1.8],
            [16.71, -24, 16, 9, 91, .26, 2.19],
            [2, 22, 41, 6, 107, .37, 1.81]
        ])
        for (let w = 0; w < b; w++) {
            const g = c + (l() - .5) * d,
                y = a + (l() - .5) * p,
                M = h + m * l() * (.71 + .28 * Math.sin(g * 1.4 + y * 1.22)),
                z = M > 1.3 ? 5 : [3, 3, 3, 4, 5, 6][Math.floor(l() * 6)];
            e(g, P0, y, M, z, Math.abs(g) < 19 && Math.abs(y) < 13 ? 2 : 1)
        }
    const r = o.rng(80018);
    for (const {
            x: c,
            z: a,
            r: d
        }
        of u)
        if (!(Math.abs(c) > 24 || Math.abs(a) > 16 || d < .36))
            for (let p = 0; p < 5; p++) {
                const b = r() * B0,
                    h = O(c, P0, a).add(f0(b, d * (.25 + .84 * r()), 0));
                if (h.x < 0 && h.x > -15 || h.x > 0 && h.x < 10.7) continue;
                const m = (.08 + r() * .44) * d,
                    w = [3, 5, 6, 3, 4][p];
                dt(t, w, h, f0(b, m * .42, m), b + 1.57, m * (1 + r() * .7), f[p], .08, 1)
            }
    for (const [c, a, d] of [
            [-14.23, -2.96, .49],
            [-14.2, -2.66, .35],
            [-14.26, -2.85, .31],
            [-14.21, -2.93, .19],
            [-14.04, -3.04, .22],
            [-14.24, -2.43, .18],
            [-14.24, -.71, .35],
            [-14.19, -.96, .28],
            [-14.26, -1.07, .23],
            [-14.28, -.43, .44],
            [-14.08, -.63, .18],
            [-13.97, -.72, .21],
            [-14.22, -.57, .29]
        ]) vn(i, O(c, -.008, a), d, 37, l), d > .22 && e(c, 0, a, d * 1.13, l() < .5 ? 3 : 4, 3);
    for (let c = 0; c < 42; c++) {
        const a = -4.1 + l() * 5.4;
        vn(s, O(-15.27 - l() * 1.7, P0 - .02, a), (.32 + l() * .95) * (a > -2.86 && a < .74 ? .29 : 1), 26, l)
    }
    for (const [c, a] of [
            [-13.43, .22],
            [-9.83, .29],
            [-6.42, .21],
            [-4.19, .25],
            [2.98, .14],
            [4.28, .19],
            [7.51, .21],
            [11.28, .28]
        ]) vn(s, O(-14.87, 1.489, c), a, 36, l), vn(s, O(-14.86, 1.488, c + .08), a * .6, 23, l);
    return t.emit(n, xo(o)), x.emit(n, xo(o), !1, !0), i.emit(n, o.mat("yardLeafBlade", 13751227, {
        roughness: .92,
        side: 2
    }), !1, !0), s.emit(n, o.mat("yardLeafBlade", 13751227, {
        roughness: .92,
        side: 2
    })), u
}

function X6(n, o, t) {
    const s = new c0,
        x = new I0(11315351),
        i = [-84, -53, -40, -34, -29, -26],
        l = [-84, -53, -40, -35, -31.88, -27, -22, -17.9];
    for (let e = 0; e <= 32; e++) i.push(-24.47 + e * .3);
    const u = i.length - 1;
    i.push(5.81);
    for (let e = 0; e <= 16; e++) i.push(10.55 + e * .72);
    i.push(26, 37, 53, 84);
    for (let e = 1; e <= 78; e++) l.push(-17.9 + e * 35.8 / 78);
    l.push(-10.8, 10.8, 21, 26, 37, 53, 84), l.sort((e, r) => e - r);
    const f = i.map(e => t.filter(r => Math.abs(r.x - e) < r.r));
    for (let e = 0; e < l.length; e++) {
        const r = l[e],
            c = s.p.length / 3;
        for (let d = 0; d < i.length; d++) {
            const p = i[d];
            let b = 0;
            for (const m of f[d]) {
                const w = ((p - m.x) ** 2 + (r - m.z) ** 2) / (m.r * m.r);
                w < 1 && (b += (1 - w) ** 2)
            }
            const h = .87 + .08 * Math.sin(r * 1.1 + p * 1.24) + .05 * Math.cos(p * 3.1);
            s.vertex(O(p, P0, r), p / 6, r / 6, x, h * (.21 + .79 / (1 + b * 1.6)))
        }
        if (!e) continue;
        if (!(r > -31.87 && r < 17.91)) s.strip(c, c - i.length, i.length - 1);
        else {
            s.strip(c, c - i.length, u);
            const d = u + (r > -10.8 && r <= 10.8 ? 2 : 1);
            s.strip(c + d, c + d - i.length, i.length - d - 1)
        }
    }
    s.emit(n, o.mat("yardPaving", 16777215, {
        map: "/env/yard/paving.webp",
        normalMap: "/surface/floor-n.webp",
        bump: .61,
        roughness: .93
    }), !0)
}

function $6(n, o) {
    const t = new c0,
        s = new c0,
        x = o.rng(61973);
    for (let u = 0; u < 326; u++) {
        const f = u * B0 / 326,
            e = 31 + x() * 14,
            r = f0(f, e, P0);
        r.z < -17 && r.z > -38 && r.x > -22 && r.x < 13 && (r.z -= 12);
        const c = (2 + x() * 3.5) * (r.x < 0 && Math.abs(r.z) < 10 ? .45 : 1);
        dt(t, x() < .53 ? 1 : 2, r, O(0, c, 0), f + 1.57, c * 1.76, 9015938, .07, 1)
    }
    for (const [u, f, e, r] of [
            [-38, 5, 27, 1.57],
            [-28.1, 2, 47, 1.57],
            [23, -1, 36, 1.57],
            [-.3, -37, 46, 0],
            [0, 24, 51, 0],
            [-23.94, -29, 11, 0],
            [16, -17, 16, 0]
        ])
        for (let c = 0; c < e; c++) {
            const a = O(u, P0 - .1, f).add(f0(r, c - e * .5, 0)).add(f0(r + 1.57, x() * 3 - 1.5, 0)),
                d = 1 + x() ** 2 * 1.9;
            dt(t, 5, a, O(0, d, 0), r + x() * .76 - .38, d * 1.32, 11381649, .14, 1)
        }
    t.emit(n, xo(o), !0);
    const i = new I0(4608844),
        l = 192;
    for (let u = 0; u <= 2; u++) {
        const f = s.p.length / 3;
        for (let e = 0; e <= l; e++) {
            const r = e % l * B0 / l,
                c = 4 + 2.2 * Math.sin(r * 4) + 1.4 * Math.cos(r * 7) + .77 * Math.sin(25 * r) + .52 * Math.cos(57 * r),
                a = [51, 63, 79][u];
            s.vertex(f0(r, a, [P0 - .31, c * .55, c][u]), r * a, u * 10, i, .82 + x() * .37)
        }
        u && s.strip(f - l - 1, f, l)
    }
    s.emit(n, o.mat("matte"), !0)
}

function q6(n, o, t, s, x, i) {
    const u = P0,
        f = new on(i * .56, i, x, 28, 8),
        e = f.attributes.uv;
    for (let b = 0; b < e.count; b++) e.setXY(b, e.getX(b) * i * B0, e.getY(b) * x);
    const r = new L0(f, o.mat("brick", 12755605));
    r.position.set(t, u + x * .5, s), n.add(r);
    for (let b = 0; b < 10; b++) {
        const h = b / 9,
            m = i * (1 - .44 * h),
            w = new L0(new on(m + .05, m + .05, b === 9 ? .41 : .13, 28), o.mat("iron", b === 9 ? 4797226 : 7628639));
        w.position.set(t, u + h * x, s), n.add(w)
    }
    const c = new c0,
        a = O(-Math.sign(t), 0, 0),
        d = O(t, u, s).addScaledVector(a, i + .25),
        p = O(t, u + x + .59, s).addScaledVector(a, i * .56 + .25);
    for (const b of [-.23, .23]) c.tube([d.clone().add(O(0, 0, b)), p.clone().add(O(0, 0, b))], .026, .026, 8413518);
    for (let b = 0; b < x / .37; b++) {
        const h = d.clone().lerp(p, b * .37 / x);
        c.tube([h.clone().add(O(0, 0, -.23)), h.clone().add(O(0, 0, .23))], .022, .022, 8610121, 4), b % 7 === 1 && c.tube([h, h.clone().addScaledVector(a, -.28)], .037, .037, 8610121)
    }
    c.emit(n, o.mat("iron"), !0)
}
const B6 = [
    [17, 3, 513, 551, 289],
    [527, 3, 1012, 570, 703],
    [1191, 3, 1381, 568, 1240],
    [2, 589, 522, 1020, 294],
    [578, 578, 995, 1018, 772],
    [1040, 572, 1510, 1022, 1290]
];

function Kt(n) {
    return n.mat("yardLeafIvy", 16777215, {
        map: "/env/yard/ivy.webp",
        side: 2,
        alphaTest: .36,
        roughness: .88
    })
}

function P1(n, o, t, s, x, i, l, u = .16, f = 2) {
    const [e, r, c, a, d] = B6[o], p = new I0(l), b = i * (c - e) / (a - r), h = x.clone().cross(s).normalize(), m = s.clone().cross(h).normalize();
    for (let w = 0; w <= f; w++) {
        const g = w / f,
            y = n.p.length / 3;
        for (let M = 0; M <= f; M++) {
            const z = e + (c - e) * M / f,
                v = (z - d) / (c - e),
                A = t.clone().addScaledVector(s, g).addScaledVector(m, v * b).addScaledVector(h, u * b * (.77 * g * g - 2.1 * v * v + v * g));
            n.vertex(A, z / 1536, 1 - (r + (a - r) * g) / 1024, p, .59 + g * .53 - .12 * Math.abs(v))
        }
        w && n.strip(y - f - 1, y, f)
    }
}

function E6(n, o) {
    const t = o.rng(181845),
        s = new c0,
        x = new c0,
        i = O(0, 0, 1),
        l = c => c * (t() - .5);

    function u(c, a, d, p, b, h) {
        const m = t(),
            w = h ? 9675906 : b ? 11769721 : 11647370,
            g = h ? 0 : b ? 2 : m < .28 ? 0 : 1;
        P1(x, g, c, a, d, p * (t() < .5 ? 1 : -1), w, .12 + l(.16), 3)
    }

    function f(c, a, d, p = !1) {
        const b = new o1(c),
            h = b.getLength(),
            m = Math.max(2, Math.ceil(h * d)),
            w = b.getSpacedPoints(m);
        s.tube(w, a, .0018, 8415046, 5);
        let g = t() < .5 ? -1 : 1;
        for (let y = 0; y <= m; y++) {
            if (t() < .18) continue;
            const M = w[y],
                z = (.082 + t() * .078) * (1 - .42 * y / m),
                v = t() * B0,
                A = p ? f0(v, .92, .19 + t() * .22) : O(.12 + t() * .69, -.39 + l(.96), g * .67),
                j = p ? f0(v + 1.57, 1, l(.23)) : O(l(.81), g * .69, .51 + l(.89)),
                S = t() < .13;
            P1(x, S ? 5 : t() < .61 ? 3 : 4, M, A.normalize().multiplyScalar(z), j, z, S ? 14793117 : 13553826, .13 + l(.24)), g *= -1
        }
    }

    function e(c) {
        return c < .338 ? -14.092 : c > 5.25 && c < 5.64 ? -14.058 : c > 7.06 && c < 7.5 ? -14.025 : -14.232
    }

    function r(c, a, d, p, b) {
        const h = Math.ceil((a - d) / .151);
        for (let m = 0; m < b; m++) {
            const w = [],
                g = p * (m / (b - 1) - .5),
                y = B0 * t(),
                M = m % 2 ? h - 2 - Math.floor(h * t() * .44) : h;
            for (let z = 0; z <= M; z++) {
                const v = a - (a - d) * z / h,
                    A = e(v) + m * .011 + l(.037),
                    j = .069 * Math.sin(y + v * 2.7) + .035 * Math.cos(y - v * 6) + l(.056),
                    S = O(A, v, c + g + j);
                if (w.push(S), t() < (m < 2 ? .36 : .21)) {
                    const T = .29 + t() * .38,
                        V = O(l(.33), -T, l(.32));
                    u(S, V, O(l(.83), 0, 1), T * (.76 + t() * .42), t() < .09, t() < .61)
                }
            }
            f(w, .011 + t() * .008, 10)
        }
    }
    r(7, 7.63, .036, .48, 5), r(-3.5, 4.32, .04, .32, 3), r(-10.5, 7.52, 3.54, .37, 2);
    for (const [c, a, d, p, b] of [
            [7, 7.46, 1.39, 1.82, 5],
            [7, 7.41, -1.62, 1.35, 5],
            [7, 5.51, 1.43, 2.1, 6],
            [7.07, 5.49, -.93, 1.54, 4],
            [-3.53, 4.14, .73, 1.53, 4],
            [-10.5, 7.44, .97, 2.11, 4]
        ]) {
        const h = O(-14.026, a, c),
            m = O(-14.34, a - .063, c + d),
            w = h.clone().lerp(m, .48).add(O(.034, -.142, .069)),
            g = new o1([h, w, m]);
        f([h, w, m], .011, 9);
        for (let y = 0; y < b; y++) {
            const M = g.getPoint((y + .15 + t() * .75) / b),
                z = p * (.22 + .81 * t()),
                v = M.clone().add(O(.057, -z, l(.27)));
            f([M, M.clone().lerp(v, .42).add(O(.082, 0, .076)), v], .006, 9), u(M, O(.049, -Math.min(z, .81), l(.17)), i, Math.min(z, .85), t() < .21, !1)
        }
    }
    for (const c of [0, .16, -.1]) {
        const a = O(-14.04, 5.45, 7.39 + c),
            d = O(-13.71 + c, 3.76, 7.74 + c),
            p = O(-13.66 + c * .74, 2.76 + c * 1.76, 7.94 + c);
        f([a, d, p], .008, 10), u(d, O(-.04, -.58, .11), i, .45, !1, !1)
    }
    for (const [c, a, d] of [
            [-13.53, 1, .62],
            [-9.98, 1, .29],
            [-4.01, -1, .87],
            [.53, 1, .96],
            [5.98, 1, .58],
            [7.38, 1, 1.16],
            [11.15, 1, .61]
        ]) {
        const p = Math.ceil(d / .09);
        for (let b = 0; b < p; b++) {
            const h = O(-14.81 + l(.16), 1.506, c + a * (b + .33) * d / p),
                m = O(c > 7 ? -14.426 : -14.365, 1.513 + t() * .024, h.z + l(.14)),
                w = O(-14.39, .68 + t() * .73, m.z + l(.16)),
                g = .15 + t() * .43;
            u(m, O(c > 7 ? .012 : .06, -g, l(.19)), i, g, t() < .14, !1), b % 2 === 0 && (f([h, h.clone().lerp(m, .33).add(O(0, .1, 0)), m], .007, 9, !0), f([m, m.clone().lerp(w, .52).add(O(.036, .01, 0)), w], .005, 11))
        }
    }
    for (const [c, a, d] of [
            [-3.08, -14.14, .93],
            [-2.8, -14.25, .62],
            [-.81, -14.3, 1.38],
            [-.96, -14.41, .63],
            [-.56, -14.11, .96],
            [-2.72, -14.316, .79]
        ]) {
        const p = O(-14.89, -.06, c),
            b = O(a, .05, c + l(.48));
        f([p, p.clone().lerp(b, .51).add(O(0, .2, 0)), b], .012, 12, !0);
        const h = O(-14.86, d * .74, c),
            m = O(-14.71, d, c + l(.34));
        f([p, h, m], .011, 11), u(m, O(.19, -.46, l(.13)), i, .42, !1, !0)
    }
    for (let c = 0; c < 11; c++) {
        const a = O(-14.09, .042, 7 + l(.5)),
            d = .042 + t() * .045,
            p = 7.49 + l(.77),
            b = O(c === 1 || c === 7 ? -12.69 : -11.442, d, p),
            h = [a];
        for (let y = 1; y <= 6; y++) {
            const M = a.clone().lerp(b, y / 7).add(O(0, l(.042), .17 * Math.sin(y + 2 * c)));
            h.push(M), t() < .42 && u(M, O(.36, .03, l(.31)), i, .29 + t() * .25, t() < .19, t() < .49)
        }
        if (f([...h, b], .008, 13, !0), b.x < -12) continue;
        const m = .21 + .92 * t(),
            w = O(-11.39, -.08, p),
            g = O(-11.442, -m, p + l(.41));
        f([b, w, w.clone().lerp(g, .51).add(O(.04, 0, l(.12))), g], .008, 11), u(b, O(.032, -m * .66, l(.11)), i, .28 + t() * .26, t() < .17, c % 3 === 0)
    }
    s.emit(n, o.mat("wood"), !1, !0), x.emit(n, Kt(o), !1, !0)
}

function O6(n, o) {
    const t = new c0,
        s = new c0,
        x = [
            [-29.8, -29.85, 11.21, 1.79, -.67, 1, .73],
            [-34.8, -24.72, 10.7, 2.17, .73, 2, .92],
            [-26.65, -20.94, 9.3, 1.56, -.11, 2, .66],
            [-30.9, -20.54, 10.6, 1.63, .32, 1, .91],
            [-30.73, -15.8, 9.3, 1.36, -.71, 2, .76],
            [-31.7, -11.72, 11.54, 2.14, -1.15, 3, .82],
            [-30.62, -9.09, 9.26, 1.64, .52, 1, .64],
            [-25.62, -5.27, 10.17, 1.61, -.39, 3, .8],
            [-29.41, -5.04, 9.44, 2.18, .38, 2, .66],
            [-36.02, -22.99, 9.3, 1.67, .37, 1, .76],
            [-26.1, 1.42, 11.18, 1.62, 1.31, 2, .72],
            [-33.7, 1.3, 11.67, 2.19, -.45, 3, .78],
            [-31.5, 4.16, 13.8, 2.73, 1.22, 3, .91],
            [-25.86, 5.25, 12.9, 1.67, .61, 2, .67],
            [-26.9, 8.58, 10.29, 1.81, -.32, 2, .56],
            [-29.05, 10.06, 15.38, 2.25, .84, 3, .89],
            [-28.2, 13.41, 12.67, 2.2, -1.12, 2, .64],
            [-24.04, 17.13, 15.86, 2.66, -.83, 2, .83],
            [-29.62, 21.67, 13.67, 1.92, .34, 1, .88],
            [-13.1, -37.65, 14.65, 2.73, .11, 2, .99],
            [-19.32, -29.53, 13.45, 2.48, .67, 2, .88],
            [-20.81, -26.41, 12.79, 1.69, .13, 1, .76],
            [-10.17, -36.8, 11.68, 1.68, .67, 1, .74],
            [-1.23, -39.6, 10.4, 1.64, .91, 2, .73],
            [1.56, -36.4, 12.8, 1.71, -.31, 1, .61],
            [16.17, -16, 11.62, 2.35, .17, 3, .96],
            [16.65, -19, 10.51, 2.07, -1.05, 1, .78],
            [12.84, 16.74, 14, 2.29, .85, 2, .68],
            [-23.67, -33.27, 8.84, 1.63, .37, 2, .82],
            [-31.77, -37.32, 10.43, 1.72, -.34, 2, .86],
            [-27.81, -33.94, 10.36, 1.29, -.13, 1, .79]
        ];
    for (let i = 0; i < x.length; i++) {
        const [l, u, f, e, r, c, a] = x[i], d = o.rng(388145 + i * 1109), p = d() * B0, b = i >= 4 && i <= 15 && i !== 9, h = O(l, P0 - .058, u), m = b ? 21 : 15, w = A => h.clone().add(O((.19 + .14 * Math.sin(p + A * 8)) * A, f * A, (.079 * Math.sin(A * 11 + p) + .061 * Math.cos(A * 18) + A * r) * A)), g = [], y = f * .029, M = [9336413, 12824986, 9008482, 11308142][i % 4];
        for (let A = 0; A < c; A++) {
            const j = A === 0 ? 0 : Math.floor(m * (.12 + d() * .26)),
                S = A === 0 ? m : Math.floor(m * (.67 + d() * .29)),
                T = p + Math.PI * A + d() * .33,
                V = [];
            for (let I = j; I <= S; I++) {
                const D = (I - j) / (S - j),
                    L = A ? e * (.21 + .047 * Math.sin(p + 9 * D)) * Math.sin(D * 2.28) : 0,
                    P = w(.972 * I / m).add(f0(T + .35 * D, L, 0));
                V.push(P)
            }
            t.tube(V, (A ? .0078 : .0143) * f, .018, M, A ? 5 : 8), g.push(V)
        }
        const z = new I0([10000726, 9408110, 8623218, 7831131, 8884839, 9934175][i % 6]),
            v = Math.round((b ? 36 : 20) * (.66 + .51 * a));
        for (let A = 0; A < v; A++) {
            const j = g[A % g.length],
                S = (A + .28 + d() * .45) / v,
                T = j[Math.floor((j.length - 1) * (.11 + S * .79))],
                V = A * 2.39996 + p + (d() - .5) * .81,
                I = (T.y - h.y) / f,
                D = Math.pow(Math.max(.1, Math.sin(I * 3.53 - .11)), .72),
                L = e * (.19 + .23 * d()) * D,
                P = Math.min(f * (1 - I) * .78, y * (2.5 + 4.4 * d()) * (.87 + .34 * D)),
                Y = T.clone().add(f0(V, L * .52, P * .27)),
                X = T.clone().add(f0(V + .24, L * .84, P * .66)),
                $ = T.clone().add(f0(V + .08, L, P)),
                E = I < .18 || d() > a + .19,
                B = f * (.0028 + .0016 * d()) * (1 - .82 * I);
            if (t.tube(E ? [T, Y, X] : [T, Y, X, $], B, .004, M, b ? 4 : 3), E) continue;
            const q = Math.min(.91, e * (.19 + .16 * d())) * (1 - .44 * I * I),
                C = b ? 4 : 3;
            for (let U = 0; U < C; U++) {
                const R = U === 0 ? Y : U === 1 ? $ : X,
                    F = V + (U - 1) * 1.69 + d() * .97,
                    N = q * (.81 + d() * .57),
                    _ = f0(F, N * (.29 + d() * .34), N * (.38 + d() * .47)),
                    Z = R.clone().add(_);
                b && U >= 2 && t.tube([R, Z], .009, .002, M, 3);
                const W = z.clone().multiplyScalar((.54 + d() * .57) * (U === 0 ? .73 : 1)),
                    G = F + 1.57 + (d() - .5) * 1.58;
                if (dt(s, U === 0 && i % 3 === 0 ? 8 : 7, R, _, G, (U % 2 ? 1 : -1) * N, W, .1 + d() * .08, b ? 2 : 1), U >= 2 || !b && U === 0) {
                    const H = f0(F + .83, N * .15, N * (.56 + .31 * d()));
                    dt(s, 7, Z, H, G + 1.47, -N * .81, W, .08)
                }
            }
        }
        for (const A of g)
            for (let j = 0; j < 8; j++) {
                const S = j * 2.4 + p,
                    T = A[A.length - 1 - j % 3],
                    V = (.37 + d() * .31) * e * .46,
                    I = f0(S, V * (.26 + d() * .38), V * .86);
                dt(s, 7, T, I, S + 1.57, V, z, .117, b ? 2 : 1)
            }
    }
    t.emit(n, Y2(o)), s.emit(n, xo(o))
}

function fs(n, o, t, s, x, i, l, u, f, e) {
    const r = new c0,
        c = new I0(e),
        a = new t1;
    a.rotation.y = i, a.position.set(s, P0, x), n.add(a);
    const d = f / l,
        p = v => (v - l * .5) * d,
        b = v => (u - v) * d,
        h = (v, A, j = 0) => O(p(v), b(A), j);

    function m(v, A, j, S = 1, T = v, V = A) {
        r.vertex(h(v, A, j), T / l, 1 - V / u, c, S)
    }

    function w(v, A, j, S) {
        const T = r.p.length / 3;
        for (const V of [v, A, j, S]) m(...V);
        r.strip(T, T + 2, 1)
    }

    function g(v, A, j, S, T = 0, V = 1) {
        j <= v || S <= A || w([v, S, T, V], [j, S, T, V], [v, A, T, V], [j, A, T, V])
    }

    function y(v, A, j, S, T, V, I, D) {
        const L = o.box(a, v, A, p(.5 * (j + T)), b(.5 * (S + V)), I - .5 * D, (T - j) * d, (V - S) * d, D);
        return L.userData.uvOffset = [j * .132, S * .633], L
    }

    function M(v, A, j, S, T, V, I, D, L = 0, P = u) {
        const Y = T > 8 ? 22 : 5,
            X = (j - v) * .5,
            $ = (B, q, C) => {
                const U = B * Math.PI / Y;
                return [v + X * (1 - Math.cos(U)), A + T * (1 - Math.sin(U)), I + q, C]
            };
        for (let B = 0; B < Y; B++) {
            const q = $(B, 0, .92),
                C = $(B + 1, 0, .92),
                U = $(B, -V, .22),
                R = $(B + 1, -V, .22);
            w(q, C, [q[0], L, I], [C[0], L, I]), w(U, R, q, C), w([q[0], S, I - V, D], [C[0], S, I - V, D], $(B, -V, D * .7), $(B + 1, -V, D * .7))
        }
        const E = A + T;
        for (const B of [v, j]) w([B, S, I, .59], [B, S, I - V, .22], [B, E, I, .63], [B, E, I - V, .19]);
        w([v, S, I - V, .56], [j, S, I - V, .56], [v, S, I, .92], [j, S, I, .91]), g(v, S, j, P, I)
    }

    function z() {
        r.emit(a, o.mat("yard" + t[0].toUpperCase() + t.slice(1), 16777215, {
            map: "/env/yard/" + t + ".webp",
            roughness: .89,
            side: 2
        }))
    }
    return {
        group: a,
        scale: d,
        X: p,
        Y: b,
        pos: h,
        quad: w,
        patch: g,
        opening: M,
        box: y,
        finish: z
    }
}

function ls(n, o, t, s, x, i, l, u = !1) {
    const f = o.rng(t),
        e = new c0,
        r = new c0,
        c = new I0(12167575),
        a = s + .47,
        d = Math.ceil(a / .241),
        p = Math.ceil(Math.hypot(i, l) / .373),
        b = -a * .5,
        h = a / d,
        m = (v, A, j = 0) => O(b + v * h, x + A * l + j, .32 - i * A);

    function w(v, A, j, S, T, V, I, D) {
        const L = m(v + j, (A + S) / p, I);
        e.vertex(L, (v + T) / 24, (A + V) / 7, c, D)
    }
    for (let v = 0; v < d; v++)
        for (let A = 0; A < p; A++) {
            const j = ((v - d * .42) / (d * .21)) ** 2 + ((A - p * .35) / (p * .6)) ** 2;
            if (u && (j < .43 + f() * .58 || f() < .12)) continue;
            const S = (f() - .5) * .032,
                T = (f() - .5) * (u ? .084 : .027),
                V = .71 + f() * .37,
                I = e.p.length / 3;
            for (let D = 0; D < 2; D++) {
                const L = S + D * T + .026 * (1 - D);
                w(v, A, 0, D - .067, 0, D, L, V * .78), w(v, A, .71, D - .067, .73, D, L + .028, V), w(v, A, 1, D - .067, 1, D, L + .013, V * .8)
            }
            e.strip(I, I + 3, 2)
        }
    e.emit(n, o.mat("yardTiles", 16777215, {
        map: "/env/yard/roofs.webp",
        repeat: !0,
        side: 2,
        roughness: .85
    }));
    const g = 9666666;
    for (let v = 0; v <= p; v += 2) {
        const A = v / p;
        r.tube([m(0, A, -.098), m(d, A, -.098)], .058, .064, g, 5)
    }
    for (let v = 0; v <= d; v += 2) {
        const A = u && f() < .17 ? .19 + f() * .49 : 0;
        r.tube([m(v, 1, -.169), m(v, A, -.158)], .087, .072, g, 5)
    }
    r.emit(n, o.mat("wood")), u || (o.box(n, "paint", 8546647, 0, x - .103, .211, a, .217, .18), o.box(n, "wood", 6965301, 0, x + l - .062, .32 - i, a, .177, .23));
    const y = new c0,
        M = O(.38 * a, x - .006, .462),
        z = O(.34 * a, x - .221, .37);
    u ? (y.tube([m(0, 0), m(d * .19, 0, -.035), m(d * .35, 0, -.41)], .082, .084, 9007968, 7), y.tube([m(d * .68, 0, -.91), z, M, m(d, 0)], .084, .081, 8218971, 7)) : y.tube([m(0, 0), m(d * .6, 0, -.061), m(d, 0)], .085, .087, 9140321, 8), y.emit(n, o.mat("iron"))
}

function C6(n, o) {
    const t = fs(n, o, "bains", -36.6, -2.17, Math.PI * .507, 2172, 724, 24.38, 12627357),
        {
            group: s,
            X: x,
            Y: i,
            pos: l,
            opening: u,
            box: f,
            patch: e
        } = t,
        r = o.rng(904255),
        c = new c0,
        a = new c0,
        d = new c0,
        p = [222, 653, 1087, 1525, 1956];
    let b = 0;
    for (let w = 0; w < 5; w++) {
        const g = p[w],
            y = w === 2,
            M = y ? 302 : 288,
            z = y ? 161 : 122,
            v = g - z,
            A = g + z,
            j = y ? 724 : 539;
        if (e(b, 0, v, 724), u(v, M - z, A, j, z, y ? .41 : .263, 0, .76), b = A, y) {
            e(v, 315, A, 380, .069, .94), f("concrete", 7492672, v - 4, 376, A + 4, 388, .115, .54), f("paint", 12038031, v - 5, 307, A + 5, 316, .133, .53);
            for (const T of [-1, 1]) {
                const V = g + T * 18;
                c.tube([l(V, 517, -.4), l(V, 518, -.31), l(V, 551, -.315), l(V, 552, -.4)], .023, .024, 8942162)
            }
        } else f("concrete", 10324593, v - 11, 539, A + 11, 553, .165, .22), f("damaged", 5853002, v - 4, 553, A + 4, 561, .072, .118);
        for (const [T, V, I, D] of [
                [6, c, 7560517, -.04],
                [24, a, 10650726, .02],
                [49, a, 13478787, .013]
            ]) {
            const L = [];
            for (let P = 0; P <= 26; P++) {
                const Y = P / 26 * Math.PI;
                L.push(l(g + (z + T) * Math.cos(Y), M - (z + T) * Math.sin(Y), D))
            }
            V.tube(L, .036, .034, I, 5)
        }
        for (const T of [-1, 1]) {
            const V = g + T * (z + 25);
            f("concrete", 13021582, V - 22, M - 2, V + 22, M + 18, .153, .177), f("paint", 11705463, V - 11, M + 22, V + 11, j, .045, .112), c.tube([l(g + T * z, M, -.098), l(g + T * z, j, -.098)], .046, .044, 6707016)
        }
        if (!y) {
            for (let T = -2; T <= 2; T++) {
                const V = g + T * 40,
                    I = T === 0 ? z : T % 2 === 0 ? 37 : 0;
                c.tube([l(V, j, -.178), l(V, M - I, -.178)], .019, .024, 6379080)
            }
            for (let T = 0; T < 3; T++) {
                const V = M + T * 81;
                c.tube([l(v, V, -.177), l(A, V + T * .73, -.177)], .023, .019, 6377534)
            }
        }
        const S = f("damaged", 12234647, g - 18, M - z - 73, g + 19, M - z + 3, .129, .19);
        S.rotation.z = (r() - .5) * .086
    }
    e(b, 0, 2172, 724), t.finish();
    const h = i(0);
    o.box(s, "brick", 10256478, 0, h * .5, -3.69, 24.38, h, 6.35), ls(s, o, 9242, 24.62, h, 4.27, 1.28);
    for (const w of [397, 1756]) {
        const g = w > 1e3 ? -11 : 13;
        c.tube([l(w, 0, .32), l(w, 25, .149), l(w, 259, .148), l(w + g, 565, .14), l(w + g, 676, .143), l(w + g, 699, .284)], .066, .062, 10585442, 10);
        for (const y of [71, 313, 468, 594]) {
            const M = w + g * Math.min(1, Math.max(0, (y - 260) / 300));
            c.tube([l(M, y, .14), l(M, y + 9, .14)], .089, .084, 9467480, 9), c.tube([l(M, y, .14), l(M, y, 0)], .032, .034, 10190183, 5)
        }
        for (let y = 0; y < 14; y++) {
            const M = r() * 627,
                z = l(w + (r() - .5) * 36, M, .268);
            P1(d, y % 3 ? 0 : 1, z, O(.21 * (r() - .5), -.7 - r() * .84, .115), O(1, 0, 0), 1.18, 9933940)
        }
    }
    const m = [];
    for (let w = 0; w < 6; w++) {
        const g = 893 + 78 * w,
            y = .117 * Math.sin(w * 1.7),
            M = l(g, 392, .66),
            z = l(g, 399, .02),
            v = l(g, 405, 1.59);
        w === 2 && (v.y -= .53), v.y += y, c.tube([z, M, v], .037, .028, 9663052), c.tube([l(g, 437, 0), l(g, 402, .38), M], .027, .023, 10586985), m.push(v), w % 2 === 0 && P1(d, 1, v, O(.03, -1.13, .14), O(1, 0, 0), .96, 7962209)
    }
    c.tube(m, .043, .039, 9795166), c.emit(s, o.mat("rust")), a.emit(s, o.mat("concrete")), d.emit(s, Kt(o));
    for (const w of [149, 746, 1938]) {
        const g = x(w),
            y = .76 + r() * 1.35;
        o.box(s, "brick", 11572344, g, h + 1.23, -3.41, .84, y + 1, .78), o.box(s, "concrete", 13018504, g, h + 1.72 + y * .5, -3.41, .94, .18, .89);
        for (const M of [-.203, .203]) o.rod(s, "rust", 11897451, [g + M, h + 1.78 + y * .5, -3.41], [g + M, h + 2.01 + y * .5, -3.41], .121)
    }
}

function U6(n, o) {
    const t = fs(n, o, "rue", 22.55, -.33, -Math.PI * .493, 1774, 887, 23.14, 12563884),
        {
            group: s,
            X: x,
            Y: i,
            pos: l,
            quad: u,
            patch: f,
            opening: e,
            box: r
        } = t,
        c = o.rng(243452),
        a = new c0,
        d = new c0,
        p = [
            [0, 600, .08, [
                [84, 185],
                [265, 369],
                [467, 561]
            ]],
            [600, 1162, .47, [
                [709, 812],
                [988, 1080]
            ]],
            [1162, 1774, -.17, [
                [1277, 1371],
                [1468, 1556],
                [1643, 1730]
            ]]
        ];

    function b(h, m) {
        a.tube([l(h, 0, m + .31), l(h, 36, m + .16), l(h, 269, m + .14), l(h + 3, 392, m + .12), l(h, 609, m + .149), l(h - 6, 827, m + .14), l(h - 6, 839, m + .23)], .063, .059, 8812905, 8);
        for (const w of [63, 221, 412, 684, 758]) a.tube([l(h, w, m + .14), l(h, w + 7, m + .14)], .088, .084, 9927005, 9), a.tube([l(h, w, m), l(h, w, m + .14)], .034, .032, 5784884)
    }
    for (let h = 0; h < p.length; h++) {
        const [m, w, g, y] = p[h];
        if (h > 0) {
            const T = p[h - 1][2];
            u([m, 887, g, .71], [m, 887, T, .47], [m, 0, g, .61], [m, 0, T, .51])
        }
        const M = [
            [
                [51, 159, 612, 887, 41],
                [264, 370, 610, 802, 9],
                [468, 561, 610, 801, 9]
            ],
            [
                [643, 924, 611, 809, 0],
                [1004, 1096, 610, 887, 4]
            ],
            [
                [1412, 1708, 574, 887, 28]
            ]
        ][h];
        for (let T = 0; T < 3; T++) {
            const V = [0, 237, 568][T],
                I = [237, 568, 887][T],
                D = T === 2 ? M : y;
            let L = m;
            for (const P of D) {
                const [Y, X, $ = T ? 308 : 37, E = T ? 501 : 202, B = h ? 3 : 8] = P, q = h === 2 && T === 2;
                if (f(L, V, Y, I, g), e(Y, $, X, E, B, q ? 1.38 : .238, g, q ? .61 : .79, V, I), E !== 887 && (r("concrete", 11313031, Y - 6, E, X + 6, E + 10, g + .169, .27), r("paint", 6510409, Y - 2, E + 10, X + 2, E + 14, g + .047, .086)), !q) {
                    r("damaged", 12098682, Y - 7, $ - 7, X + 7, $ + 1, g + .079, .108);
                    for (const [C, U] of [
                            [Y, -1],
                            [X, 1]
                        ]) {
                        if (a.tube([l(C, $ + 8, g - .082), l(C, E, g - .08)], .019, .022, 7561031), h !== 0 || T === 2 || Y === 265) continue;
                        const R = c() * .93 + .09,
                            F = (E - $) * t.scale - .04,
                            N = .31 + c() * .23,
                            _ = new t1;
                        _.position.copy(l(C, ($ + E) * .5, g + .062)), _.rotation.y = -U * R, Y === 467 && U < 0 && !T && (_.rotation.z = .127), s.add(_);
                        const Z = U < 0 ? 6641996 : 6055260;
                        for (const W of [.03, N - .03]) o.box(_, "paint", Z, U * W, 0, .03, .05, F, .07);
                        for (let W = 0; W < 23; W++) {
                            if (c() < .08) continue;
                            const G = F * ((W + .5) / 23 - .5),
                                H = o.box(_, "wood", Z, U * N * .5, G, .023, N - .084, F / 23, .044);
                            H.rotation.x = -.44, H.userData.uvOffset = [c() * .52, c() * .52]
                        }
                        for (const W of [-1, 1]) o.box(_, "rust", 7561806, U * .15, F * W * .413, .081, .29, .054, .014)
                    }
                }
                if (T === 1 && h === 0) {
                    const C = i(554),
                        U = g + .38;
                    r("concrete", 10126963, Y - 18, 556, X + 18, 572, g + .437, .49);
                    for (let R = 0; R <= 11; R++) {
                        const F = x(Y - 12 + (X - Y + 24) * R / 11),
                            N = O(F, C + 1.062, U);
                        if (a.tube([O(F, C, U), N], .016, .013, 5458755), R === 0 || R === 11) continue;
                        const _ = [];
                        for (let Z = 0; Z <= 9; Z++) {
                            const W = B0 * Z / 9;
                            _.push(O(F + .074 * Math.cos(W), C + .51 + .282 * Math.sin(W), U + .022))
                        }
                        a.tube(_, .011, .011, 7562839, 4)
                    }
                    for (const R of [.08, .87, 1.077]) a.tube([O(x(Y - 12), C + R, g), O(x(Y - 12), C + R, U), O(x(X + 12), C + R, U), O(x(X + 12), C + R, g)], .023, .022, 6771518)
                }
                L = X
            }
            f(L, V, w, I, g)
        }
        const z = (w - m) * t.scale,
            v = x(.5 * (w + m)),
            A = i(0),
            j = new t1;
        j.position.set(v, 0, g), s.add(j), o.box(j, "brick", 9664345, 0, A * .5, -4.66, z - .012, A, 6.12), ls(j, o, 6444 + h, z - .37, A, 3.8, 1.78);
        const S = (h === 1 ? 1 : -1) * z * .36;
        o.box(j, "damaged", 10128246, S, A + 1.37, -2.14, .91, 1.92, .56), o.box(j, "paint", 10586985, S, A + 2.39, -2.14, 1.05, .14, .67);
        for (const T of [-.21, .21]) {
            const V = S + T;
            o.rod(j, "rust", 13738110, [V, A + 2.42, -2.14], [V, A + 2.8, -2.14], .133)
        }
        if (b(m + 7, g), h === 1)
            for (let T = 0; T < 39; T++) {
                const V = l(621 + c() ** 2 * 481, 59 + c() * 539, g + .263),
                    I = .31 + c() * .88;
                P1(d, T % 4 ? 2 : 1, V, O(.52 * (c() - .5), -I, .16), O(1, 0, 0), I, 9990228)
            }
    }
    for (const [h, m, w, g, y] of [
            [0, 601, 251, .34, .36],
            [609, 1161, 536, .58, .74],
            [1162, 1774, 233, .49, .33],
            [1177, 1772, 257, .41, .37],
            [581, 1485, 299, .61, .85]
        ]) {
        const M = [];
        for (let z = 0; z <= 14; z++) {
            const v = z / 14;
            M.push(l(h + (m - h) * v, w, y).add(O(0, -4 * g * v * (1 - v), .13 * Math.sin(v * 5))))
        }
        a.tube(M, .016, .018, 4143668, 5);
        for (const z of [M[0], M[M.length - 1]]) a.tube([z, z.clone().add(O(0, -.116, -.51))], .056, .039, 8744280)
    }
    a.emit(s, o.mat("iron")), d.emit(s, Kt(o)), t.finish()
}

function R6(n, o, t) {
    const s = new t1;
    s.rotation.y = 1.858, s.position.set(-21.33, P0 - .016, -3.12), n.add(s);
    const x = new c0,
        i = new c0,
        l = new c0,
        u = new I0(14339520),
        f = new c0;
    for (const D of [-1.34, -.32, .68, 1.41]) Vt(f, D, 0, 3.39, 3.04, 0, .022);
    for (const D of [-1, 1])
        for (const L of [-1.52, 1.51]) Vt(f, L, D * .877, 1.1, .71, 0, .024);
    const e = D => (D - 626) * .00408,
        r = D => (578 - D) * .00408,
        c = [
            [16, 452, 1087, .578, 621, 621, 113, 122],
            [21, 420, 1112, .638, 624, 624, 143, 153],
            [34, 384, 1128, .681, 630, 631, 170, 175],
            [67, 333, 1146, .748, 663, 662, 192, 201],
            [113, 278, 1163, .823, 731, 716, 211, 213],
            [124, 262, 1167, .846, 740, 725, 217, 219],
            [128, 263, 1169, .887, 744, 731, 223, 227],
            [134, 263, 1170, .852, 749, 738, 218, 224],
            [163, 240, 1176, .879, 779, 767, 221, 228],
            [236, 185, 1189, .933, 851, 852, 232, 248],
            [269, 156, 1195, .951, 886, 886, 235, 254],
            [282, 146, 1197, .967, 909, 904, 239, 256],
            [303, 113, 1199, .968, 923, 931, 242, 259],
            [335, 77, 1198, .968, 978, 968, 249, 262],
            [358, 61, 1198, .962, 991, 999, 251, 264],
            [387, 58, 1198, .958, 1013, 1034, 252, 264],
            [439, 69, 1196, .955, 1089, 1114, 251, 262],
            [447, 69, 1195, .937, 1096, 1124, 250, 258],
            [459, 41, 1213, .989, 1107, 1134, 264, 271],
            [499, 42, 1213, .983, 1142, 1176, 263, 271],
            [517, 68, 1186, .915, 1164, 1189, 254, 262],
            [524, 90, 1169, .831, 1178, 1192, 214, 231]
        ];

    function a(D) {
        let L = 1;
        for (; L < c.length - 1 && D > c[L][0];) L++;
        const P = c[L - 1],
            Y = c[L],
            X = (D - P[0]) / (Y[0] - P[0]);
        return P.map(($, E) => $ + (Y[E] - $) * X)
    }

    function d(D, L, P = 1, Y = 0) {
        const [, X, $, E] = a(L), q = .049 * (1 - c2.clamp(Math.min(D - X, $ - D) / 29, 0, 1)) ** 2, C = L > 143 && L < 356 ? .015 * Math.sin(D * .027) * Math.sin(L * .031) : 0;
        return O(e(D), r(L), P * (E - q + Y + C))
    }
    const p = (D, L, P, Y = 1) => x.vertex(D, L / 1254, 1 - P / 1254, u, Y);

    function b(D) {
        const P = [253, 997],
            Y = [];
        for (let X = 0; X <= 58; X++) {
            const $ = X < 5 ? 69 + X * 15 : X <= 23 ? 144 + (X - 5) * 12 : X < 35 ? 360 + (X - 23) * 44 : X <= 53 ? 888 + (X - 35) * 12 : 1104 + (X - 53) * 18.2;
            let E = 524;
            for (const B of P) {
                const q = ($ - B) / 103;
                Math.abs(q) < 1 && (E = Math.min(E, 505 - 102 * Math.sqrt(1 - q * q)))
            }
            Y.push([$, E])
        }
        for (let X = 0; X < c.length; X++) {
            const $ = x.p.length / 3,
                [E, B, q] = c[X];
            for (let C = 0; C <= 58; C++) {
                const [U, R] = Y[C], F = Math.min(E, R), N = E < 358 ? B + (q - B) * (U - 69) / 1126 : C < 5 ? B + (144 - B) * C / 5 : C > 53 ? 1104 + (q - 1104) * (C - 53) / 5 : U;
                p(d(N, F, D), N, F, E > 496 ? .61 : 1)
            }
            X && x.strip($ - 58 - 1, $, 58)
        }
    }

    function h() {
        const D = [92, 120, 143, 148, 154, 166, 183, 191, 195, 202, 209, 221, 238, 254, 276, 311, 337, 349, 355, 358, 363, 379, 408, 422, 427, 431, 445, 459, 464, 469, 475, 481, 486, 508, 536, 570, 604, 641, 683, 716, 729, 738, 744, 750, 756, 764, 781, 802, 844, 885, 893, 898, 905, 920, 939, 965, 997, 1025, 1056, 1075, 1087, 1094, 1101, 1111, 1140, 1164, 1171],
            L = [...c.map(Y => Y[0]), 138, 143, 147, 153, 158, 179, 214, 244, 251, 258, 263, 275, 289, 309, 314, 319, 346, 352, 367, 379, 399, 407, 419, 429, 485, 493, 503].sort((Y, X) => Y - X);
        let P = [];
        for (const Y of L) {
            const [, X, $] = a(Y), E = [X, X + 11, X + 23, ...D.filter(q => q > X + 24 && q < $ - 24), $ - 23, $ - 11, $], B = [];
            for (const q of E) {
                let C = Y;
                for (const H of [253, 997]) {
                    const r0 = (q - H) / 103;
                    Math.abs(r0) < 1 && (C = Math.min(C, 505 - 102 * Math.sqrt(1 - r0 * r0)))
                }
                const U = (H, r0, M0, n0, V0 = 8) => c2.clamp(Math.min(q - H, M0 - q, C - r0, n0 - C) / V0, 0, 1),
                    R = U(462, 138, 754, 500),
                    F = U(475, 147, 742, 265, 9),
                    N = U(756, 310, 1163, 354, 7) + U(472, 310, 742, 354, 7),
                    _ = U(189, 137, 429, 502, 6),
                    Z = .033 * Math.exp(-((q - 614) ** 2 / 4200 + (C - 385) ** 2 / 1260)),
                    W = .023 * R - .036 * F - .016 * N + .013 * _ - Z,
                    G = (.89 + .107 * R - .186 * F - .12 * N + .091 * _) * (1 - .49 * c2.smoothstep(C, 460, 524));
                B.push({
                    u: q,
                    b: C,
                    index: x.p.length / 3
                }), p(d(q, C, 1, W), q, C, G)
            }
            if (P.length) {
                let q = 0,
                    C = 0;
                for (; q < P.length - 1 || C < B.length - 1;) {
                    const U = P[q],
                        R = B[C],
                        F = (P[q + 1]?.u ?? 1 / 0) < (B[C + 1]?.u ?? 1 / 0) ? P[++q] : B[++C],
                        N = (U.b - R.b) * (F.u - R.u) - (U.u - R.u) * (F.b - R.b);
                    Math.abs(N) > .001 && x.indices.push(U.index, R.index, F.index)
                }
            }
            P = B
        }
    }
    h(), b(-1);
    for (const D of [!0, !1]) {
        const P = D ? 310 : 940;
        for (let Y = 0; Y < c.length; Y++) {
            const X = c[Y],
                [$, E, B, q] = X,
                C = x.p.length / 3;
            for (let U = 0; U <= 20; U++) {
                const R = U * 2 / 20 - 1,
                    F = (1 - Math.pow(R, 6)) * (D ? -.084 : .059),
                    N = d(D ? E : B, $);
                N.z *= R, N.x += F, p(N, P + R * X[D ? 6 : 7], X[D ? 4 : 5], .94 - .22 * Math.abs(R) ** 9)
            }
            D && $ === 236 ? (x.strip(C - 20 - 1, C, 3), x.strip(C - 4, C + 20 - 3, 3)) : Y && x.strip(C - 20 - 1, C, 20)
        }
    }
    for (let D = 0; D < 2; D++) {
        const L = x.p.length / 3;
        for (let P = 0; P <= 18; P++) {
            const Y = P / 9 - 1,
                X = D ? 1087 : 452,
                $ = O(e(X) + (D ? .059 : -.084) * (1 - Y ** 6), r(16) + .037 * (1 - Y * Y), .529 * Y);
            p($, X, 36 + 53 * Y * Y, .83 - .16 * (P % 2)), D && P % 3 === 0 && i.tube([O(e(442), $.y, $.z), O(e(724), $.y + .009, $.z), $], .009, .008, 9008483)
        }
        D && x.strip(L - 19, L, 18)
    }
    for (const D of [-1, 1]) {
        for (const P of [253, 997]) {
            const X = (B, q, C) => {
                const U = q * Math.cos(B),
                    R = Math.max(-65, q * Math.sin(B));
                return O(e(P + U), r(511 - R), D * C)
            };
            let $ = 0;
            for (const [B, q, C] of [
                    [85, .658, .23],
                    [86, .816, .49],
                    [83, .916, .64],
                    [76, .943, .77],
                    [65, .943, .76],
                    [56, .931, .79],
                    [54, .949, .95],
                    [48, .949, .89],
                    [43, .92, .79],
                    [28, .912, .67],
                    [22, .938, .75],
                    [6, .938, .89],
                    [0, .953, .84]
                ]) {
                const U = x.p.length / 3;
                for (let R = 0; R <= 38; R++) {
                    const F = B0 * R / 38;
                    p(X(F, B, q), P + B * Math.cos(F), 511 - Math.max(-65, B * Math.sin(F)), C)
                }
                $++ && x.strip(U - 38 - 1, U, 38)
            }
            for (let B = 0; B < 5; B++) {
                const q = B0 * B / 5;
                i.tube([X(q, 25, .917), X(q, 25, .948)], .011, .013, 6903107, 6)
            }
            const E = [];
            for (let B = 0; B <= 24; B++) E.push(X(Math.PI * B / 24, 111, .961));
            i.tube(E, .018, .014, 7888972, 6), o.rod(s, "damaged", 1907481, [e(P), .336, D * .514], [e(P), .336, D * .821], .407, 20), t.push({
                x: s.position.x + e(P) * Math.cos(s.rotation.y) + D * .85 * Math.sin(s.rotation.y),
                z: s.position.z - e(P) * Math.sin(s.rotation.y) + D * .85 * Math.cos(s.rotation.y),
                r: .71
            })
        }
        for (const [P, Y, X] of [
                [268, 1162, 126],
                [467, 752, 141],
                [464, 755, 498]
            ]) i.tube([d(P, X, D, .02), d((P + Y) / 2, X, D, .024), d(Y, X, D, .024)], .015, .013, 12034952, 6);
        for (const [P, Y] of [
                [394, 301],
                [504, 329]
            ]) {
            const X = d(P, Y, D, .027);
            l.tube([X.clone().add(O(-.073, 0, 0)), X.clone().add(O(-.054, 0, .026 * D)), X.clone().add(O(.068, 0, .026 * D)), X.clone().add(O(.079, 0, 0))], .012, .013, 5064766)
        }
        for (const P of [427, 466, 751]) {
            const Y = [139, 183, 278, 372, 499].map(X => d(P, X, D, .001));
            l.tube(Y, .005, .006, 2629143)
        }
        const L = [
            [210, 276],
            [212, 254],
            [283, 149],
            [304, 137],
            [401, 137],
            [419, 148],
            [419, 249],
            [404, 273],
            [210, 276]
        ];
        if (l.tube(L.map(([P, Y]) => d(P, Y, D, .013)), .014, .016, 4471088), D > 0) {
            const P = d(227, 294, D),
                Y = P.clone().add(O(-.057, .069, .217));
            i.tube([P, Y, Y.clone().add(O(-.056, .109, .024))], .011, .009, 6640192)
        }
        o.box(s, "fabric", 4537394, e(378), .988, D * .496, .147, .49, .49).rotation.z = -.136, o.box(s, "fabric", 3484711, e(397), 1.25, D * .496, .148, .123, .316)
    }
    o.box(s, "damaged", 2170394, .02, .37, 0, 4.118, .313, 1.53), o.box(s, "wood", 4668725, .245, .796, 0, .1, .84, 1.763);
    for (let D = 0; D < 8; D++) {
        const L = O(e(57) - .09, .591 + D * .028, 0);
        l.tube([L.clone().add(O(0, 0, -.485)), L.clone().add(O(0, 0, .53))], .009, .011, 5060647, 4)
    }
    for (const D of [-1, 1]) {
        const L = O(e(144) - .081, r(281), D * .43);
        i.tube([L, L.clone().add(O(.061, .053, .31))], .007, .008, 7361864);
        const P = D * .701,
            Y = O(e(58) - .081, .669, P);
        for (let X = 0; X < 3; X++) {
            const $ = Y.clone().add(O(-.034, .063 * Math.cos(2.6 * X), .062 * Math.sin(2.6 * X)));
            l.tube([Y, $], .008, .005, 6571827)
        }
    }
    o.box(s, "paint", 3419176, e(426), 1.31, 0, .063, .87, 1.58), o.box(s, "fabric", 2696479, e(350), 1.752, 0, .734, .082, 1.63), o.box(s, "paint", 3682085, e(186), 1.153, 0, .287, .163, 1.61);
    const m = O(e(267), 1.28, .473);
    l.tube([O(e(186), 1.071, .473), m], .037, .031, 4470310, 8);
    const w = [];
    for (let D = 0; D <= 24; D++) {
        const L = B0 * D / 24;
        w.push(m.clone().add(O(-.117 * Math.sin(L), .145 * Math.sin(L), .187 * Math.cos(L))))
    }
    l.tube(w, .018, .019, 2433821, 7);
    for (const D of [0, 8, 16]) l.tube([m, w[D]], .013, .018, 3946804);
    l.tube([d(283, 149, 1, .018), d(230, 216, 1, .051), d(225, 271, 1, .14), d(216, 313, 1, .093)], .009, .007, 4011055);
    for (const D of [-1, 1]) {
        const L = e(52) - .094,
            P = D * .687;
        o.box(s, "iron", 2959394, L, .691, P, .033, .184, .236);
        const Y = [];
        for (const [X, $] of [
                [-.121, -.132],
                [.122, -.132],
                [.122, .132],
                [-.121, .132],
                [-.121, -.132]
            ]) Y.push(O(L - .026, .689 + X, P + $));
        i.tube(Y, .019, .016, 11570791, 6);
        for (const X of [218, 273, 354, 396]) {
            const $ = d(X, 282, D, .044);
            l.tube([$, $.clone().add(O(.016, -.052, .019 * D))], .011, .006, 6968379, 4)
        }
    }
    const g = [d(263, 126, 1, .028), d(377, 128, 1, .027), d(515, 126, 1, .029), d(816, 130, 1, .031), d(1165, 124, 1, .027)];
    l.tube(g, .011, .014, 2696480, 6);
    const y = [
        [479, 158],
        [486, 149],
        [727, 149],
        [737, 155],
        [737, 247],
        [729, 259],
        [496, 259],
        [480, 248],
        [479, 158]
    ];
    i.tube(y.map(([D, L]) => d(D, L, 1, .022)), .009, .012, 12627349, 5), l.tube([d(465, 136, 1, .021), d(464, 290, 1, .019), d(466, 492, 1, .017)], .013, .011, 3745051, 6);
    for (const [D, L, P] of [
            [472, 743, .029],
            [755, 1166, .011]
        ]) {
        const Y = [];
        for (let X = 0; X < 9; X++) Y.push(d(D + (L - D) * X / 8, 313, 1, P));
        i.tube(Y, .012, .013, 7493443, 5)
    }
    i.tube([d(357, 506, 1, .003), d(476, 513, 1, .034), d(584, 503, 1, .047), d(689, 513, 1, .019), d(752, 511, 1, .004), d(889, 516, 1, -.005)], .025, .023, 8606518, 7);
    const M = d(199, 269, 1, .224),
        z = d(227, 294, 1).add(O(-.057, .069, .217));
    i.tube([z, M], .016, .014, 8216654);
    const v = o.box(s, "paint", 4733488, M.x, M.y + .084, M.z, .072, .191, .144);
    v.rotation.set(.16, .18, -.21), o.box(s, "iron", 10724502, M.x + .035, M.y + .084, M.z + .002, .011, .151, .117).rotation.copy(v.rotation);
    for (const D of [-.564, .443, 1.62]) {
        const L = 2.394 + .017 * Math.sin(D * 4),
            P = [];
        for (const Y of [-.914, -.722, -.36, 0, .36, .722, .914]) P.push(O(D, L + .017 * Math.cos(Y * 2.7), Y));
        i.tube(P, .016, .018, 9797999, 6);
        for (const Y of [-1, 1]) {
            const X = O(D, 1.853, Y * .865),
                $ = O(D, L - .014, Y * .813);
            i.tube([X, O(D, 2.053, Y * .814), O(D, 2.251, Y * .728), $], .019, .017, 9991252), i.tube([X.clone().add(O(.09, .022, 0)), $], .011, .013, 5719085), o.box(s, "rust", 7888975, X.x, X.y, X.z, .147, .058, .068)
        }
    }
    for (const D of [-1, 1]) {
        const L = [O(-.686, 2.39, .815 * D), O(.41, 2.409, .812 * D), O(1.717, 2.381, .817 * D)];
        i.tube(L, .014, .017, 10648408)
    }
    l.tube([O(1.62, 2.395, .81), O(1.611, 2.439, .64), O(1.414, 2.331, .55), O(1.088, 2.308, .291), O(.443, 2.397, .161)], .012, .011, 4601649);
    const j = 2169881;
    o.box(s, "iron", j, .23, .226, .237, 3.546, .184, 1.122), o.box(s, "iron", 3812900, -.05, .194, .799, 1.872, .143, .109), o.box(s, "rust", 4665892, .015, .175, .912, 1.349, .064, .148);
    for (const D of [-1.522, 1.514]) {
        l.tube([O(D, .224, -.741), O(D, .262, 0), O(D, .224, .741)], .072, .068, j, 8);
        for (const L of [-1, 1]) {
            const P = o.box(s, "paint", 2104601, D, .048, L * .833, .373, .095, .218);
            P.rotation.y = L * .038;
            for (let Y = 0; Y < 7; Y++) {
                const X = (.74 + .084 * Y) * Math.PI,
                    $ = O(D + .342 * Math.cos(X), Math.max(.061, .278 + .339 * Math.sin(X)), L * .865);
                l.tube([$.clone().add(O(-.036, 0, -.045)), $.clone().add(O(.028, .004, .046))], .009, .009, j, 4)
            }
        }
    }
    i.tube([O(-.39, .173, .732), O(.54, .137, .74), O(.91, .102, .662), O(1.58, .22, .52), O(2.218, .172, .56), O(2.46, .122, .574)], .031, .034, 6113332, 7);
    const S = new c0,
        T = new c0,
        V = o.rng(28645);
    for (const [D, L, P] of [
            [-1.947, .964, .279],
            [-1.733, .954, .137],
            [-1.286, .922, .19],
            [-.938, .876, .219],
            [-.749, .91, .238],
            [-.417, .941, .105],
            [.384, .908, .119],
            [.986, .901, .241],
            [1.193, .933, .208],
            [1.598, 1.013, .091],
            [1.852, .992, .378],
            [2.043, .98, .327],
            [2.26, .842, .228],
            [2.3, .499, .29],
            [-2.401, .614, .154]
        ]) {
        const Y = O(D, .011, L);
        vn(T, Y, P, 18, V);
        for (let X = 0; X < 4; X++) {
            const $ = X * 1.49 + V() * .91,
                E = f0($, P * .43, P * (.64 + V() * .61));
            dt(S, X % 2 ? 3 : 6, Y, E, $ + .58, P * (X % 2 ? .91 : -1.17), X % 2 ? 11117159 : 10263411, .12, 2)
        }
        Vt(f, D, L, P * 1.72, P * 1.49, 0, .022)
    }
    S.emit(s, xo(o)), T.emit(s, o.mat("yardLeafBlade", 12759674, {
        roughness: .92,
        side: 2
    })), _2(f, s, o);
    const I = d(333, 113, 1, .038);
    i.tube([I, I.clone().add(O(.136, .51, .122)), I.clone().add(O(.438, .886, .13))], .006, .002, 5524033, 4), x.emit(s, o.mat("yardFourgon", 16777215, {
        map: "/env/yard/fourgon.webp",
        normalMap: "/env/yard/fourgon-n.webp",
        bump: .79,
        alphaTest: .37,
        side: 2,
        roughness: .69,
        metalness: .11
    })), i.emit(s, o.mat("rust")), l.emit(s, o.mat("paint"));
    for (let D = -2; D <= 2; D++) t.push({
        x: -21.33 + D * .207,
        z: -3.12 + D * .763,
        r: 1.55
    })
}
const F6 = [
    [7, 38, 512, 400],
    [520, 38, 1041, 400],
    [1049, 84, 1528, 377],
    [21, 429, 488, 1002],
    [517, 430, 1032, 997],
    [1062, 428, 1515, 991]
];

function us(n, o, t, s, x, i, l = 0) {
    const u = new c0,
        f = new I0(t < 3 ? 13944236 : 12759966),
        [e, r, c, a] = F6[t],
        d = i * (a - r) / (c - e),
        p = x.clone().normalize(),
        b = (Math.abs(p.y) > .94 ? O(1, 0, 0) : kt).clone().cross(p).normalize().applyAxisAngle(p, l),
        h = p.clone().cross(b),
        m = (v, A, j) => s.clone().addScaledVector(b, v * i).addScaledVector(h, A * d).addScaledVector(p, j),
        w = o.rng(59713 + Math.abs(Math.floor(s.x * 311 + s.z * 409))),
        g = t < 3 ? 4 : 6;
    for (let v = 0; v <= g; v++) {
        const A = u.p.length / 3,
            j = v / g;
        for (let S = 0; S <= g; S++) {
            const T = S / g,
                V = T - .5,
                I = j - .5,
                D = t < 3 ? .009 * Math.abs(V) * j + .017 : (.024 + .037 * w() * (.37 + I * I) + .044 * Math.pow(Math.abs(V * 2), 3)) * i;
            u.vertex(m(V, I, D), (e + (c - e) * T) / 1536, 1 - (a - (a - r) * j) / 1024, f, .81 + w() * .22)
        }
        v && u.strip(A - g - 1, A, g)
    }
    if (u.emit(n, o.mat("yardNotices", 16777215, {
            map: "/env/yard/notices.webp",
            alphaTest: .47,
            roughness: .71,
            side: 2
        })), t >= 3) return;
    o.box(n, "rust", 12883062, s.x, s.y, s.z, i * .956, d * .944, .014).quaternion.setFromRotationMatrix(new p2().makeBasis(b, h, p));
    const M = new c0,
        z = t === 2 ? [0] : [-.416, .416];
    for (const v of [-.431, .431])
        for (const A of z) M.tube([m(v, A, -.021), m(v, A, .024), m(v, A, .036)], .014, .009, 7755585, 7);
    M.emit(n, o.mat("iron"))
}

function _6(n, o) {
    const t = o.rng(671978);
    for (const [s, x, i, l, u, f] of [
            [-24.11, 11.94, 1.623, 10.36, 5.24, !0],
            [-25.04, -14.29, 1.406, 9.24, 4.35, !1]
        ]) {
        const e = new t1;
        e.rotation.y = i, e.position.set(s, P0, x), n.add(e);
        const r = new c0,
            c = new c0,
            a = (m, w, g, y, M, z, v, A) => {
                const j = o.box(e, m, w, g, y, M, z, v, A);
                return j.userData.uvOffset = [t() * 3, t() * 3], j
            },
            d = 10191205,
            p = 9927005,
            b = l * .5,
            h = l / 3;
        a("brick", 6309684, 0, u * .44, -5.7, l + .13, u * .88, .37), a("concrete", 7628891, 0, .042, -2.61, l, .085, 6.12);
        for (const m of [-1, 1]) {
            a("brick", d, m * b, u * .49, -2.87, .387, u * .98, 5.66);
            const w = new p1,
                g = m * (b + .18);
            w.setAttribute("position", new v0([g, u - .24, -5.63, g, u - .27, 0, g, u + 1.53, -3.6], 3)), w.setAttribute("uv", new v0([0, 0, 5.63, 0, 2.1, 1.86], 2)), w.computeVertexNormals(), e.add(new L0(w, o.mat("brick", 9204060, {
                side: 2
            })));
            const y = a("wood", 9661e3, m * (b - .78), 1.498, .552, .103, 3.54, .157);
            y.rotation.z = .33 * m
        }
        for (let m = 0; m < 4; m++) {
            const w = m * h - b,
                g = m === 1 || !f && m === 2,
                y = g ? u * .46 : u;
            if (a("brick", d, w, y * .5, -.137, .564, y, .541), a("damaged", 10391412, w, .304, -.094, .69, .604, .641), !g) a("concrete", 12035469, w, y - .235, -.086, .735, .184, .619), a("paint", 7757126, w, y - .105, -.095, .668, .086, .598);
            else {
                for (let S = 0; S < 4; S++)
                    for (let T = 0; T < 2; T++) {
                        const V = Math.floor(t() * 6);
                        for (let I = 0; I < V; I++) {
                            const D = a("concrete", t() < .4 ? 10316109 : 7553840, w + (S - 1.5) * .136, y + .043 + I * .085, -.132 + (T - .5) * .242, .13, .079, .229);
                            D.rotation.z = (t() - .5) * .083
                        }
                    }
                for (const S of [-1, 1]) r.tube([O(w + S * .121, y, -.13), O(w + S * .135, y + .74, -.08), O(w + S * .23, y + 1.23, t() * .34)], .014, .011, 8214589)
            }
            if (m === 3) continue;
            const M = w + h * .5,
                z = h - .51,
                v = m === (f ? 2 : 0),
                A = v ? .18 : .96;
            v || (a("brick", 9795172, M, A * .5, -.113, z, A, .336), a("concrete", 9008730, M, A, -.073, z, .129, .538));
            const j = u - .72;
            if (a("brick", 10385500, M, u - .34, -.16, z, .667, .43), a("concrete", p, M, j, -.072, z + .27, .25, .494), v)
                for (let S = 0; S < 2; S++) {
                    const T = new t1,
                        V = S === 0 ? 1 : -1;
                    T.position.set(M - V * z * .5, .02, .023), T.rotation.y = -V * (S ? .183 : 1.034), e.add(T);
                    const I = V * .25 * z;
                    o.box(T, "paint", 4546904, I, j * .49, 0, z * .484, j * .982, .067);
                    for (let D = 0; D < 7; D++) {
                        const L = V * z * (.048 + .066 * D);
                        o.box(T, "paint", 7508357, L, j * .48, .072, .036, j * .91, .074)
                    }
                    for (const D of [.15, j * .53, j - .17]) o.box(T, "rust", 9859671, I, D, .111, .5 * z, .116, .079);
                    us(T, o, S ? 3 : 1, O(I, j * .645, .144), O(0, 0, 1), .681, S ? .038 : -.049)
                } else {
                    for (let S = 0; S <= 6; S++) {
                        const T = M + z * (S / 6 - .5),
                            V = t() < .183,
                            I = V ? A + t() * 1.23 : j;
                        r.tube([O(T, A, .034), O(T, .65 * I + .35 * A, .043), O(T + (V ? .076 : 0), I, .033)], .024, .022, 8873803)
                    }
                    for (let S = 0; S <= 5; S++) {
                        if (m === 1 && S === 3) continue;
                        const T = A + S * (j - A) / 5;
                        r.tube([O(M - z * .5, T, .04), O(M + z * .5, T + .03, .031)], .022, .025, 7493693)
                    }
                }
        }
        for (let m = 0; m < 5; m++) {
            const w = -b + m * .5 * b,
                g = O(w, u - .24, -.064),
                y = O(w, u + 1.21, -3.74),
                M = O(w, u - .19, -5.68);
            if (r.tube([g, y, M, g], .068, .064, 9595207, 6), r.tube([y, y.clone().add(O(0, -1.44, .01))], .059, .05, 9992276), m < 4) {
                const z = O(w, u - .218, .11),
                    v = 6964787;
                r.tube([z, z.clone().add(O(b * .5, .43, -.11))], .044, .034, v), r.tube([z.clone().add(O(0, .29, -.09)), z.clone().add(O(b * .5, .04, -.11))], .032, .039, v)
            }
        }
        ls(e, o, f ? 9112 : 787, l + .34, u, 3.95, 1.61, !0);
        for (let m = 0; m < 36; m++) {
            const w = O((t() - .5) * l, u - t() * .14, .36),
                g = .26 + 1.79 * t() ** 2;
            P1(c, t() < .51 ? 1 : 0, w, O((t() - .5) * .25, -g, .263), O(1, 0, 0), g * (t() < .5 ? 1 : -1), 8226909)
        }
        for (const m of [-b, -b + h])
            for (let w = 0; w < 16; w++) {
                const g = O(m + (t() - .5) * .52, .26 + t() * 1.93, .222 + t() * .19);
                P1(c, t() < .64 ? 0 : 1, g, O(.372 * (t() - .5), -.71, .068), O(1, 0, 0), .55 + t() * .6, 7635547)
            }
        r.emit(e, o.mat("rust")), c.emit(e, Kt(o))
    }
}

function Vt(n, o, t, s, x, i = 0, l = P0 + .004) {
    const u = O(o, l, t),
        f = new I0(0),
        e = n.p.length / 3,
        r = f0(i, s * .5, 0),
        c = f0(i + Math.PI * .5, x * .5, 0);
    for (const a of [-1, 1])
        for (const d of [-1, 1]) {
            const p = u.clone().addScaledVector(r, a).addScaledVector(c, d);
            n.vertex(p, a * .5 + .5, d * .5 + .5, f)
        }
    n.strip(e, e + 2, 1)
}

function _2(n, o, t) {
    n.emit(o, t.mat("yardShade", 16777215, {
        map: "/env/yard/shade.webp",
        transparent: !0,
        opacity: .82,
        depthWrite: !1,
        roughness: 1,
        metalness: 1,
        side: 2
    }), !0)
}

function N6(n, o, t) {
    const s = o.rng(744392),
        x = new c0,
        i = new c0,
        l = new c0,
        u = new c0,
        f = 10121290,
        e = 5588532,
        r = [6837064, 10910294, 9008730, 6574144];

    function c(y, M, z, v, A, j) {
        const S = y.distanceTo(M),
            T = M.clone().sub(y).normalize(),
            V = T.clone().cross(kt).normalize(),
            I = (P, Y) => {
                const X = P / S,
                    $ = Math.sin(Math.PI * X),
                    E = A * Y + .053 * $ * Math.cos(X * 8.6 + Y * 2.7) + .031 * Math.sin(X * 19),
                    B = v * (1 - (X - .54) ** 2 * 2.1) * $;
                return y.clone().addScaledVector(T, P).addScaledVector(V, E).addScaledVector(kt, .134 + Y * (z - .189 - B))
            },
            D = .139,
            L = S + z;
        for (const P of [-1, 1])
            for (let Y = -z; Y < L; Y += D) {
                let X = Math.max(0, P === 1 ? -Y : Y - S),
                    $ = Math.min(z, P === 1 ? S - Y : Y);
                if (X + .007 >= $) continue;
                const E = Math.ceil(($ - X) / .246),
                    B = new I0(r[Math.floor(s() * 4)]),
                    q = T.clone().addScaledVector(kt, -P).normalize().multiplyScalar(.0042);
                let C;
                for (let U = 0; U <= E; U++) {
                    const R = X + ($ - X) * U / E,
                        F = Y + R * P,
                        N = j && (F / S - .56) ** 2 * 5.2 + (R / z - .62) ** 2 * 3.1 < .29 + .18 * s(),
                        _ = I(F, R / z);
                    if (N) {
                        if (C && s() < .31) {
                            const W = C.clone().addScaledVector(V, .17 * s()).addScaledVector(kt, -.143);
                            i.tube([C, _.clone().lerp(C, .57), W], .006, .003, 10123102, 3)
                        }
                        C = null;
                        continue
                    }
                    const Z = x.p.length / 3;
                    x.vertex(_.clone().sub(q), F, R, B, .69), x.vertex(_.clone().add(q), F + .007, R, B, 1.04), C && x.strip(Z - 2, Z, 1), C = _
                }
            }
        for (const P of [0, 1]) {
            const Y = [];
            for (let X = 0; X <= 14; X++) Y.push(I(S * X / 14, P));
            i.tube(Y, .012, .014, P ? f : e, 5)
        }
        for (let P = 0; P < 7; P++) {
            const Y = S * s(),
                X = .36 + s() * .69,
                $ = I(Y, .73 + s() * .28);
            P1(l, P % 3 ? 1 : 2, $, O(.06, -X, .073), T, X * (s() < .5 ? 1 : -1), 9010524)
        }
    }
    for (const [y, M, z, v, A, j] of [
            [-18.71, -15.86, 4, 2.38, 2.16, .41],
            [-18.46, 2.66, 4, 2.54, 1.94, .34],
            [-23.82, -8.56, 6, 2.37, 2.52, .18],
            [16.92, -13.6, 4, 2.65, 2.27, .46],
            [16.75, 2.14, 4, 2.54, 2.09, .24]
        ]) {
        let S;
        for (let T = 0; T <= z; T++) {
            const V = O(y + (s() - .5) * .136, P0, M + v * T),
                I = (s() - .5) * .34,
                D = V.clone().add(O(I, A + .163, .118 * (s() - .5)));
            i.tube([V, D], .058, .047, f, 8);
            for (const L of [.12, .78, .94, 1]) {
                const P = V.clone().lerp(D, L);
                i.tube([P, P.clone().add(O(0, .036, .002))], .069, .066, e, 7)
            }
            if (o.box(n, "concrete", 9995894, V.x, P0 + .168, V.z, .394, .337, .383), Vt(u, V.x, V.z, .72, .68), t.push({
                    x: V.x,
                    z: V.z,
                    r: .62
                }), S) {
                const L = T === z || s() < .24,
                    P = L ? .74 + s() * .72 : .046 + s() * .32;
                if (c(S, V, A, P, I, L), !(L && T % 2)) {
                    const Y = V.clone().lerp(S, .5),
                        X = o.box(n, "damaged", 10258028, Y.x, P0 + j * .5, Y.z, .216, j, v - .06);
                    X.userData.uvOffset = [s(), s()], o.box(n, "concrete", 11247755, Y.x, P0 + j, Y.z, .26, .061, v - .07)
                }
            }
            S = V
        }
    }
    const a = O(-18.671, P0, -6.324),
        d = a.clone().add(O(0, 2.24, 0)),
        p = O(-19.607, P0, -4.74),
        b = p.clone().add(O(-.03, 1.64, .18)),
        h = a.clone().add(O(0, .33, 0)),
        m = p.clone().add(O(0, .066, .12));
    i.tube([d, b, m, h, d], .037, .041, f, 7), i.tube([h, b], .031, .026, e);
    const w = O(-19.04, .39, -5.53),
        g = O(.876, .08, .51).normalize();
    us(n, o, 0, w, g, .68, -.152);
    for (let y = 1; y < 13; y++) {
        if (y === 5 || y === 8) continue;
        const M = y / 13,
            z = d.clone().lerp(b, M);
        y === 7 && (z.y -= .318);
        const v = h.clone().lerp(m, M),
            A = v.clone().lerp(z, .51).add(O(.037 * s(), 0, .072 * (s() - .5)));
        i.tube([v, A, z], .014, .016, f, 5)
    }
    for (const y of [h, d]) i.tube([y, y.clone().add(O(.016, -.126, -.034))], .068, .064, 7491898, 8);
    for (let y = 0; y < 18; y++) {
        const M = d.clone().lerp(b, s() * .61);
        y % 3 && (M.y -= .57 + s() * .51);
        const z = .29 + s() * .7;
        P1(l, y % 5 ? 2 : 0, M, O(.06, -z, .063), O(-.43, 0, .92), z, 8746320)
    }
    i.emit(n, o.mat("rust")), x.emit(n, o.mat("iron", 16777215, {
        side: 2
    })), l.emit(n, Kt(o)), _2(u, n, o)
}

function Z6(n, o, t) {
    const s = o.rng(148995),
        x = new c0,
        i = new c0,
        l = new c0,
        u = new c0,
        f = new c0,
        e = new c0;

    function r(p, b, h, m, w, g, y) {
        const M = new I0(g),
            z = O(b, P0 - .032, h),
            v = f0(m, 1, 0),
            A = v.clone().cross(kt),
            [j, S] = [
                [2, 329],
                [335, 684],
                [695, 1023]
            ][p],
            T = w * (S - j) / 1536,
            V = 19;
        for (let I = 0; I <= 4; I++) {
            const D = [0, .123, .36, .71, 1][I],
                L = x.p.length / 3;
            for (let P = 0; P <= V; P++) {
                const Y = P / V,
                    X = T * (.13 * Math.sin(Y * 12 + .7) + .062 * Math.sin(Y * 21)),
                    $ = T * D * (.96 + .031 * Math.cos(Y * 17)),
                    E = y * (.41 + .84 * D * D - 1.42 * D + .07 * Math.sin(Y * 8.14)),
                    B = z.clone().addScaledVector(v, (Y - .5) * w).addScaledVector(A, X + E).addScaledVector(kt, $);
                x.vertex(B, .002 + .996 * Y, 1 - (S + (j - S) * D) / 1024, M, .29 + .57 * Math.min(1, D * 3)), !I && P % 2 === 0 && (Vt(u, B.x, B.z, w * .32, T * 1.1, m), t.push({
                    x: B.x,
                    z: B.z,
                    r: T * .61
                }))
            }
            I && x.strip(L - V - 1, L, V)
        }
    }
    for (const p of [
            [0, -19.94, 1.96, -1.69, 5.51, 13287597, .92],
            [1, -23.14, 1.48, -1.42, 6.11, 13878967, .71],
            [0, -22.87, -7.41, -1.54, 5.45, 10784118, .87],
            [2, -18.96, -10.73, -1.83, 6.74, 10857873, .56],
            [2, -17.87, 7.99, -1.38, 6.64, 11188372, .42],
            [1, -21.6, 13.43, -1.58, 7.88, 11838596, .94],
            [0, -21.45, -15.99, -1.62, 6.49, 11115132, 1.16],
            [2, -23.14, -3.39, -1.63, 6.23, 11840141, .42],
            [1, 17.87, -5.27, 1.49, 6.74, 12169635, .79],
            [2, 17.01, 5.81, 1.52, 7.49, 11056279, .48],
            [0, 16.78, 12.46, 1.37, 5.74, 9011057, 1.11],
            [0, 20.44, .41, 1.66, 6.41, 10128251, .94],
            [2, 12.26, -13.19, .73, 5.19, 9672822, .47]
        ]) r(...p);

    function c(p, b, h = !1) {
        const m = h ? 4 : 5 + Math.floor(s() * 3),
            w = s() * B0,
            g = f0(w, b, 0),
            y = f0(w + Math.PI * .5, b * (.47 + .41 * s()), 0),
            M = h ? [12617573, 11299914, 7621690, 12878430] : [10787976, 9340275, 7758923, 6312771, 12366236],
            z = new I0(M[Math.floor(s() * M.length)]),
            v = [],
            A = b * (h ? .61 : .16 + s() * .69);
        for (let V = 0; V <= m; V++) {
            const I = (V % m + .5) * B0 / m;
            v.push(g.clone().multiplyScalar(Math.cos(I) * (h ? 1.27 : .66 + s() * .46)).addScaledVector(y, Math.sin(I) * (h ? 1.27 : .68 + s() * .39)))
        }
        v[m] = v[0].clone();
        const j = (s() - .5) * .51,
            S = i.p.length / 3;
        for (let V = 0; V < 3; V++) {
            const I = i.p.length / 3;
            for (let D = 0; D <= m; D++) {
                const L = v[D],
                    P = p.clone().addScaledVector(L, [.91, 1, .76][V]);
                P.y += A * ([-.12, .66, 1][V] + j * L.x / b), i.vertex(P, (P.x + P.y) * 1.44, (P.z + P.y * .38) * 1.44, z, [.24, .72, 1.06][V])
            }
            V && i.strip(I, I - m - 1, m)
        }
        const T = S + (m + 1) * 2;
        for (let V = 1; V < m - 1; V++) i.indices.push(T, T + V + 1, T + V);
        b > .051 && Vt(u, p.x, p.z, b * 3.1, b * 2.35, w)
    }
    for (const [p, b, h, m, w, g] of [
            [-18.99, -3.29, 1.32, 2.38, 81, .136],
            [-17, -3.94, 1.31, 1.08, 52, .192],
            [-16.36, .98, .78, .62, 32, .16],
            [-20.16, .11, 1.91, 1.36, 74, .187],
            [-20.72, -6.67, 1.93, 2.13, 82, .178],
            [-17.77, -7.16, 1.43, 2.07, 46, .117],
            [14.1, -6.74, 2.17, 2.61, 76, .133],
            [15.4, 1.31, 1.37, 1.73, 58, .17],
            [16.4, 8.52, 2.49, 2.07, 66, .153]
        ])
        for (let y = 0; y < w; y++) {
            const M = s() * B0,
                z = Math.sqrt(s()),
                v = O(p + h * z * Math.cos(M), P0, b + m * z * Math.sin(M)),
                A = .014 + g * (1.17 - z * .69) * s() ** 2;
            if (c(v, A, y % 4 === 0), y % 3 === 0) {
                const j = v.clone().add(f0(s() * B0, .081, .013));
                P1(e, y % 4 ? 5 : 4, j, f0(M, .113, .007), f0(M + 1.57, 1, .082), .107, 11241314, .067, 1)
            }
        }
    for (const [p, b, h, m] of [
            [4, -18.83, -3.65, .477],
            [5, -18.29, -3.21, .183],
            [4, -17.86, -3.76, .39],
            [3, -19.08, -1.06, .348],
            [4, -19.28, -1.22, .421],
            [5, -19.51, -1.27, .138],
            [5, -17.57, .79, .142],
            [4, -16.39, -3.39, .36],
            [5, -19.93, -4.13, .14],
            [4, -18.63, -5.31, .37],
            [5, 13.67, -6.74, .19],
            [4, 14.18, -6.69, .448],
            [3, 12.46, -5.71, .324],
            [5, 14.44, .83, .15],
            [4, 15.46, 6.26, .424],
            [4, 15.68, 6.93, .334]
        ]) us(n, o, p, O(b, P0 + .006, h), kt, m, s() * B0), Vt(u, b, h, m * 1.26, m * 1.29);
    for (const [p, b, h] of [
            [-18.93, -2.61, .39],
            [13.93, -6.2, -.12]
        ]) {
        const m = new t1;
        m.position.set(p, P0 + .038, b), m.rotation.set(.028, h, -.014), n.add(m), o.box(m, "concrete", 9666666, 0, -.045, 0, .81, .099, .6), o.box(m, "concrete", 1972761, 0, .011, 0, .71, .011, .451);
        for (const w of [-1, 1]) o.box(m, "rust", 7360568, 0, .025, w * .232, .751, .049, .043), o.box(m, "rust", 6638398, w * .364, .024, 0, .039, .043, .461);
        for (let w = 0; w < 11; w++) {
            if (w === 2) continue;
            const g = o.box(m, "iron", 7952194, w * .063 - .31, .036, 0, .033, .035, .43);
            g.rotation.x = (w === 3 ? .18 : .04) * (s() - .39)
        }
        Vt(u, p, b, 1.16, .98, -h)
    }
    const a = [
        [O(-18.762, P0 + .1, -5.93), O(-18.57, P0 + .14, -3.77)],
        [O(-17.462, P0 + .105, -3.38), O(-15.27, P0 + .14, -3.62)],
        [O(13.71, P0 + .09, .148), O(16.39, P0 + .13, .962)]
    ];
    for (const [p, b] of a) {
        const h = p.clone().lerp(b, .92);
        l.tube([p, h, b], .087, .083, 8999733, 12), l.tube([h, b], .097, .094, 9594702, 12);
        const m = p.clone().sub(b).normalize();
        l.tube([b, b.clone().addScaledVector(m, .11)], .077, .075, 3351323, 12), Vt(u, (p.x + b.x) * .5, (p.z + b.z) * .5, p.distanceTo(b) * 1.38, .42, Math.atan2(b.z - p.z, b.x - p.x))
    }
    const d = [];
    for (let p = 0; p < 157; p++) {
        const b = p / 156,
            h = b * B0 * 4.5;
        d.push(O(-18.87 + .081 * Math.sin(p * .27), P0 + .018 + b * .106, -4.26).add(f0(h, .444 - b * .119 + .087 * Math.sin(3 * h), 0)))
    }
    d.push(O(-18.94, P0 + .041, -4.92), O(-19.33, P0 + .046, -6.37)), f.tube(d, .021, .022, 4476477, 6), x.emit(n, o.mat("yardMargins", 16777215, {
        map: "/env/yard/margins.webp",
        alphaTest: .41,
        side: 2,
        roughness: .94
    })), i.emit(n, o.mat("concrete")), l.emit(n, o.mat("rust")), f.emit(n, o.mat("paint")), e.emit(n, Kt(o)), _2(u, n, o)
}

function W6(n, o) {
    const t = fs(n, o, "mill", 35.81, -18.95, -1.421, 1774, 887, 31.54, 9599337),
        {
            group: s,
            X: x,
            Y: i,
            pos: l,
            patch: u,
            opening: f,
            box: e,
            quad: r
        } = t,
        c = new c0,
        a = new c0,
        d = [
            [0, 190, 34, 151],
            [190, 389, 234, 351],
            [389, 565, 434, 550],
            [565, 782, 637, 723],
            [782, 995, 817, 958],
            [995, 1208, 1053, 1138],
            [1208, 1376, 1223, 1338],
            [1376, 1571, 1421, 1537],
            [1571, 1774, 1618, 1734]
        ];
    for (let h = 0; h < d.length; h++) {
        const [m, w, g, y] = d[h], M = h >= 3 && h <= 5, z = M ? .78 : 0, v = [
            [0, 261, 64, M ? 206 : 242],
            [261, 464, 290, 450],
            [464, 693, M ? 566 : 504, 671]
        ];
        for (let A = 0; A < 3; A++) {
            const [j, S, T, V] = v[A];
            if (h === 4 && A !== 1) {
                u(m, j, w, S, z);
                continue
            }
            const I = g + (A === 2 && M ? 14 : 0);
            u(m, j, I, S, z), f(I, T, y, V, 10, .285, z, .72, j, S), u(y, j, w, S, z), e("concrete", 10851701, I - 6, V, y + 6, V + 6, z + .144, .207)
        }
        if (u(m, 693, w, 887, z), h === 3 || h === 5) {
            const A = h === 3 ? m : w;
            r([A, 887, 0, .47], [A, 887, z, .84], [A, 0, 0, .6], [A, 0, z])
        }
        for (const A of [0, 258, 458, 685]) e("concrete", 9206887, m, A, w, A + 6, z + .103, .146)
    }
    t.finish();
    const p = l(889, 111, .91);
    for (const [h, m, w] of [
            [1.433, .047, 12364429],
            [1.618, .057, 7626054]
        ]) {
        const g = [];
        for (let y = 0; y <= 60; y++) {
            const M = y * B0 / 60;
            g.push(p.clone().add(O(h * Math.cos(M), h * Math.sin(M), 0)))
        }
        a.tube(g, m, m, w, 6)
    }
    for (const h of [184, 559, 1212, 1557]) {
        const m = h === 559 || h === 1212 ? .96 : .141,
            w = [l(h, 2, m), l(h - 5, 34, m), l(h, 376, m), l(h, 761, m), l(h + 7, 867, m + .16)];
        c.tube(w, .069, .079, 7166023, 7)
    }
    for (let h = 0; h < 5; h++) {
        const m = h % 2 === 0 ? 1598 : 1753,
            w = 246 + h * 111;
        e("rust", 8937793, m - 31, w, m + 30, w + 7, 1.31, 1.36);
        const g = l(m, w, 1.31);
        for (const y of [-.51, 0, .51]) {
            const M = g.clone().add(O(y, 0, 0));
            c.tube([M, M.clone().add(O(0, .944, 0))], .027, .023, 9334098, 4)
        }
        if (h !== 4)
            for (const y of [.21, 1.27]) {
                const M = h % 2 === 0 ? 1 : -1,
                    z = m + M * 24,
                    v = l(z, w, y),
                    A = l(z + M * 111, w + 111, y);
                c.tube([v, A], .067, .061, 8937793), c.tube([v.clone().add(O(0, .94, 0)), A.clone().add(O(0, .94, 0))], .026, .028, 7823697);
                for (let j = 0; j <= 6; j++) {
                    const S = v.clone().lerp(A, j / 6);
                    c.tube([S, S.clone().add(O(0, .94, 0))], .016, .016, 10120778, 4)
                }
            }
    }
    const b = i(0);
    o.box(s, "brick", 9332563, 0, b * .5, -4.21, 31.52, b, 7.66), o.box(s, "concrete", 7562321, 0, b + .062, -.17, 31.81, .171, .74), o.box(s, "brick", 9070162, 0, b + .371, .11, 11.36, .74, 1.61), o.box(s, "concrete", 9008483, 0, b + .792, .11, 11.78, .169, 1.95);
    for (let h = 0; h < 9; h++) {
        const m = x(97 + h * 196);
        o.box(s, "paint", 5324595, m, b + .334, -1.71, 3.073, .74, 1.36);
        const w = o.box(s, "rust", 8806730, m, b + .749, -2.61, 3.26, .096, 2.77);
        w.rotation.x = .279;
        for (const g of [-1.47, -.74, 0, .74, 1.47]) {
            if (h === 3 && g > 0) continue;
            const y = O(m + g, b - .05, -.98);
            c.tube([y, y.clone().add(O(0, 1.07, 0))], .042, .037, 9008483)
        }
    }
    c.emit(s, o.mat("iron")), a.emit(s, o.mat("concrete"))
}

function k6(n, o) {
    const t = new c0,
        s = new c0,
        x = new c0,
        i = new c0,
        l = (f, e, r, c, a) => {
            const d = O(f, P0, e),
                p = O(f + c, r, e - .17),
                b = f0(a, 1, 0);
            x.tube([d, d.clone().lerp(p, .51).add(O(.062, 0, 0)), p], .14, .083, 10322277, 9);
            const h = [];
            for (const m of [-1, 1]) {
                const w = p.clone().addScaledVector(b, .92 * m);
                t.tube([p, w], .042, .043, 7691081, 5), t.tube([p.clone().add(O(0, -.55, 0)), p.clone().addScaledVector(b, .62 * m)], .019, .021, 8216654)
            }
            for (const m of [-.814, -.411, .408, .815]) {
                const w = p.clone().addScaledVector(b, m);
                t.tube([w, w.clone().add(O(0, .267, 0))], .018, .021, 6767918);
                for (const g of [.11, .17]) {
                    const y = w.clone().add(O(0, g, 0));
                    s.tube([y, y.clone().add(O(0, .04, 0)), y.clone().add(O(0, .069, 0))], .075, .047, 11054234, 7)
                }
                h.push(w.clone().add(O(0, .234, 0)))
            }
            for (let m = 0; m < 4; m++) {
                const w = d.clone().lerp(p, .97 - m * .144);
                t.tube([w, w.clone().add(O(0, .057, 0))], .125, .121, 6047801, 7)
            }
            return h.push(p.clone().add(O(0, -.73, .027))), h
        },
        u = (f, e, r, c = .013) => {
            const a = [];
            for (let d = 0; d <= 21; d++) {
                const p = d / 21;
                a.push(f.clone().lerp(e, p).add(O(.079 * Math.sin(p * 6.28), -4 * r * p * (1 - p), 0)))
            }
            i.tube(a, c, c, 3551274, 4)
        };
    for (const f of [
            [
                [-28.78, -29.68, 6.53, .094],
                [-26.53, -9.41, 6.22, -.273],
                [-28.19, 7.49, 6.92, -.183],
                [-28.51, 28.8, 6.32, .21]
            ],
            [
                [18.74, -32, 7.49, .14],
                [18.06, -13.02, 6.52, -.082],
                [18.77, 3.73, 6.83, .07],
                [18.77, 21.14, 6.17, -.37]
            ]
        ]) {
        let e;
        for (let r = 0; r < f.length; r++) {
            const c = l(...f[r], r * .082);
            if (e)
                for (const a of [0, 1, 3, 4]) u(e[a], c[a], .67 + .12 * r + (a === 4 ? .76 : a * .092), a === 4 ? .019 : .012);
            if (r === 1 || r === 2) {
                const d = c[4].x < 0;
                u(c[4], O(d ? -36.27 : 22.097, d ? 5.01 : 6.009, r === 1 ? -8.56 : 5.72), .44)
            }
            e = c
        }
    }
    for (const [f, e, r, c] of [
            [24.25, -8.51, 13.283, 2.467],
            [24.46, 5.51, 13.88, 2.004],
            [25.31, 9.87, 14.18, .342],
            [-37.36, 5.86, 9.63, -1.351],
            [-38.2, -11.6, 10.43, 2.28]
        ]) {
        const a = O(f, r, e),
            d = f0(c, 1, .047),
            p = f0(c + Math.PI * .5, 1, 0),
            b = a.clone().add(O(.104, -4.179, .073));
        t.tube([b, a], .031, .02, 7825238), t.tube([a.clone().addScaledVector(d, -.58), a.clone().addScaledVector(d, 1.56)], .019, .016, 7234389);
        for (let h = 0; h < 13; h++) {
            const m = a.clone().addScaledVector(d, h * .156 - .44),
                w = h === 0 ? .618 : h === 1 ? .462 : .291 - h * .005;
            t.tube([m.clone().addScaledVector(p, -w), m.clone().addScaledVector(p, w)], .009, .009, 9008742, 4)
        }
        u(a.clone().add(O(0, -.32, 0)), b.clone().add(O(.68, 0, .23)), .52, .012)
    }
    x.emit(n, o.mat("wood")), i.emit(n, o.mat("iron")), t.emit(n, o.mat("rust")), s.emit(n, o.mat("paint"))
}

function G6(n, o) {
    const s = new c0,
        x = new c0,
        i = new c0,
        l = new c0,
        u = o.rng(841119),
        f = (e, r, c, a, d, p, b, h) => {
            const m = o.box(n, e, r, c, 3.7 + a, d, p, b, h);
            return m.userData.uvOffset = [u() * 1.7, u() * 1.7], m
        };
    for (const e of [-10.64, 10.64]) f("damaged", 7826265, 8.22, .13, e, 4.76, .272, .214), f("concrete", 9928029, 8.22, .272, e, 4.91, .068, .271);
    f("damaged", 9864563, 10.491, .129, 0, .203, .27, 21.21), f("concrete", 11112563, 10.491, .284, 0, .284, .064, 21.49);
    for (const [e, r, c, a] of [
            [8.81, -9.13, .37, 1],
            [9.41, 7.63, .32, -1]
        ]) {
        Vt(l, e, r, 2.1, 1.9, 0, 3.7 + .011), f("concrete", 6904396, e, .081, r, 1.13, .17, 1.14), f("iron", 5326392, e, .224, r, .94, .13, .95), f("paint", 5398618, e, .481, r, .881, .421, .851), f("iron", 7689016, e, .727, r, 1.083, .076, 1.03), f("rust", 9205855, e, .782, r, 1.011, .036, .981);
        for (let m = 0; m < 7; m++) {
            const w = f("iron", 8943202, e - .461, .322 + m * .049, r, .078, .024, .736);
            w.rotation.z = .51
        }
        const d = O(e, 3.7 + .823, r),
            p = [];
        for (let m = 0; m <= 24; m++) p.push(d.clone().add(f0(B0 * m / 24, c, 0)));
        x.tube(p, .027, .026, 4470315, 5), o.rod(n, "damaged", 2367003, [e, 3.7 + .807, r], [e, 3.7 + .821, r], c, 20);
        for (let m = 0; m < 9; m++) {
            const w = m / 4 - 1,
                g = Math.sqrt(1 - w * w) * c,
                y = d.clone().add(O(w * c, .02, 0));
            g > .001 && s.tube([y.clone().add(O(0, 0, -g)), y.clone().add(O(0, 0, g))], .011, .013, 8218971, 4)
        }
        const b = r + a * 2.08;
        f("iron", 7957085, e, .405, r + a * 1.27, .64, .416, 1.771), f("iron", 8681061, (e + 5.73) * .5, .415, b, e - 5.73, .45, .632);
        for (let m = 0; m < 4; m++) f("rust", 9795665, 6.21 + m * .751, .407, b, .071, .491, .702);
        for (let m = 0; m < 6; m++) {
            const w = f("iron", 9863795, e - .346, .312 + m * .063, r + a * 1.33, .047, .022, 1.472);
            w.rotation.z = .07
        }
        const h = [O(e + .43, 3.7 + .448, r), O(e + .65, 3.7 + .4, r), O(e + .74, 3.7 + .149, r), O(e + .79, 3.7 + .146, b), O(e + .73, 3.7 + .144, b + a * .6), O(5.86, 3.7 + .2, b + a * .6)];
        s.tube(h, .044, .046, 8085584, 7);
        for (let m = 0; m < 5; m++) {
            const w = O(e + (u() - .5) * 1.21, 4.5360000000000005, r + (u() - .5) * .51);
            P1(i, 5, w, f0(m * 2.39, .117, .011), f0(m * 2.39 + 1.57, 1, 0), .113, 10188886, .044, 1)
        }
    }
    for (const [e, r] of [
            [10.662, -10.51],
            [10.66, 10.31],
            [9.63, -10.841]
        ])
        for (let c = 0; c < 14; c++) {
            const a = e < 10,
                d = O(e + u() * .093, 3.7 + .297 + u() * .031, r + (u() - .5) * (a ? .09 : .47)),
                p = .26 + u() * .8;
            P1(i, c % 4 ? 1 : 0, d, O(.06, -p, a ? -.087 : (u() - .5) * .33), a ? O(1, 0, 0) : O(0, 0, 1), p * .83, 9605734)
        }
    s.emit(n, o.mat("rust")), x.emit(n, o.mat("iron")), i.emit(n, Kt(o)), _2(l, n, o)
}

function H6(n, o) {
    const t = new c0,
        s = new c0,
        x = new c0,
        i = o.rng(784156),
        l = -15.08,
        u = [O(l, 3.98, -17.968), O(l, 3.83, -23.41), O(l, 3.91, -26.44), O(l, 3.84, -31.37), O(-15.27, 3.688, -31.41), O(-15.27, .12, -31.41), O(-15.31, -.23, -31.44), O(-15.67, -.39, -31.44)];
    t.tube(u, .064, .067, 10057308, 10);
    for (const f of [-18.14, -21.58, -23.11, -27.38, -31.25]) t.tube([O(-14.76, 3.76, f), O(-15.09, 3.76, f), O(-15.08, 3.97, f)], .024, .027, 9270617, 6), t.tube([O(-15.09, 3.91, f - .061), O(-15.09, 3.91, f + .061)], .082, .083, 7885880, 8);
    for (const [f, e, r] of [
            [-18.22, -1, 1.23],
            [-21.08, 1, .69],
            [-23.34, -1, .88],
            [-26.14, 1, .61],
            [-28.17, -1, 1.48],
            [-31.32, 1, 1.13]
        ]) {
        const c = [];
        for (let a = 0; a <= 12; a++) {
            const d = a / 12,
                p = O(-15.096 + .064 * Math.sin(d * 7), 3.893 - .21 * Math.sin(d * Math.PI), f + d * e * r);
            if (c.push(p), a % 2 !== 0 && i() < .51) continue;
            const b = (.31 + .93 * i()) * (1 - .64 * d) * (f < -22 && f > -27 ? .67 : 1),
                h = p.clone().add(O(.048, -b, (i() - .5) * .18)),
                m = p.clone().lerp(h, .53).add(O(.021, 0, (i() - .5) * .081));
            s.tube([p, m, h], .007, .002, 9600093, 4), P1(x, a < 4 ? 0 : a % 3 === 0 ? 2 : 1, p, h.clone().sub(p), O(.33, 0, 1), b * (a % 2 ? .74 : -.66), 10196843, .091, 3)
        }
        s.tube(c, .017, .007, 9467481)
    }
    for (const [f, e, r] of [
            [-22.66, -28.16, 6.59],
            [-5.28, -35.92, 7.73],
            [9.36, -29.68, 6.54]
        ]) {
        const c = O(f, r, e);
        s.tube([O(f - .16, P0, e + .18), c], .103, .079, 9861983, 8), t.tube([c.clone().add(O(-.53, 0, 0)), c.clone().add(O(.53, 0, 0))], .041, .039, 7492406, 6);
        for (let a = 0; a < 3; a++) {
            const d = c.clone().add(O((a - 1) * .38, .026, 0));
            t.tube([d, d.clone().add(O(0, .178, 0))], .045, .04, 10918789, 6);
            const p = [];
            for (let b = 0; b <= 16; b++) {
                const h = b / 16,
                    m = f < -16 ? O(-28.64, 6.61, -29.85) : f < 0 ? O(9.36, 6.61, -29.68) : O(18.86, 7.58, -32.12);
                p.push(d.clone().lerp(m, h).add(O(0, .129 - 4 * h * (1 - h) * (.53 + .139 * a), 0)))
            }
            t.tube(p, .013, .012, 4799282, 4)
        }
    }
    for (const f of [-1.77, 1.27]) {
        const e = O(f, 3.89, -32.12);
        t.tube([O(f, 3.89, -31.67), e, e.clone().add(O(.08, -.138, .02))], .028, .024, 7691081);
        for (let r = 0; r < 4; r++) {
            const c = e.clone().add(O((i() - .5) * .35, 0, 0));
            P1(x, r % 3 ? 2 : 1, c, O(.037, -.63 - i() * .47, .081), O(1, 0, .23), .63, 9599574)
        }
    }
    t.emit(n, o.mat("iron")), s.emit(n, o.mat("wood")), x.emit(n, Kt(o))
}

function s8(n, o) {
    const t = new t1;
    t.name = "Les Ormes · cour des bains", I6(t, o), Y6(t, o), ue(t, o, 3.38, 1.07, 1.06, .79, .4, 91473), ue(t, o, -6.71, 1.07, .97, -.72, .7, 8764), ue(t, o, 12.25, 1.15, .95, .79, 1.65, 4432);
    const s = L6(t, o);
    R6(t, o, s), N6(t, o, s), Z6(t, o, s), X6(t, o, s), $6(t, o), q6(t, o, -42.7, 20.15, 21, 1.5), E6(t, o), O6(t, o), C6(t, o), U6(t, o), _6(t, o), W6(t, o), k6(t, o), G6(t, o), H6(t, o), t.traverse(x => {
        x.isMesh && (x.userData.noBake = !0)
    }), n.add(t)
}
const v3 = {
    P: [62, "M0 0 L0 100 L32 100 C51 100 62 89 62 70 C62 52 51 39 32 39 L16 39 L16 0 Z", "M16 53 L31 53 C41 53 46 60 46 70 C46 81 40 86 31 86 L16 86 Z"],
    I: [16, "M0 0 L0 100 L16 100 L16 0 Z"],
    S: [62, "M2 28 L18 28 C18 17 24 13 32 13 C40 13 46 18 46 26 C46 36 39 40 29 45 C13 52 3 59 3 75 C3 90 14 102 32 102 C49 102 60 91 60 74 L45 74 C45 82 40 88 32 88 C24 88 19 83 19 76 C19 68 24 64 36 58 C53 50 62 43 62 27 C62 9 50 -2 32 -2 C12 -2 2 9 2 28 Z"],
    C: [65, "M64 33 L64 29 C64 9 52 -2 33 -2 C13 -2 1 11 1 31 L1 69 C1 89 13 102 33 102 C52 102 64 91 64 71 L64 67 L48 67 L48 72 C48 82 43 88 33 88 C23 88 17 81 17 70 L17 30 C17 19 23 12 33 12 C43 12 48 18 48 28 L48 33 Z"],
    N: [68, "M0 0 L0 100 L15 100 L53 32 L53 100 L68 100 L68 0 L54 0 L15 69 L15 0 Z"],
    E: [55, "M0 0 L0 100 L55 100 L55 86 L16 86 L16 54 L48 54 L48 40 L16 40 L16 14 L55 14 L55 0 Z"],
    D: [64, "M0 0 L0 100 L29 100 C51 100 64 87 64 66 L64 34 C64 12 52 0 29 0 Z", "M16 14 L28 14 C41 14 48 21 48 34 L48 66 C48 78 40 86 28 86 L16 86 Z"],
    O: [66, "M0 32 L0 68 C0 90 13 102 33 102 C53 102 66 90 66 68 L66 32 C66 10 54 -2 33 -2 C12 -2 0 10 0 32 Z", "M16 31 C16 19 22 12 33 12 C44 12 50 19 50 31 L50 69 C50 81 44 88 33 88 C22 88 16 81 16 69 Z"],
    R: [65, "M0 0 L0 100 L31 100 C49 100 61 88 61 72 C61 57 56 48 44 43 L65 0 L47 0 L28 40 L16 40 L16 0 Z", "M16 54 L31 54 C40 54 46 61 46 71 C46 80 40 86 31 86 L16 86 Z"],
    M: [83, "M0 0 L0 100 L13 100 L41 44 L70 100 L83 100 L83 0 L68 0 L68 68 L42 17 L40 17 L15 68 L15 0 Z"]
};

function A3(n, o, t, s, x) {
    const i = t * .01 * x,
        l = t * .01,
        u = (s - [...n].reduce((r, c) => r + (v3[c]?.[0] ?? 31) * i, 0)) / (n.length - 1);
    let f = -s * .5;
    const e = [];
    for (const r of n) {
        const [c, ...a] = v3[r] ?? [31];
        a.length && e.push({
            x: f,
            y: o,
            sx: i,
            sy: l,
            width: c,
            paths: a
        }), f += c * i + u
    }
    return e
}
const Q6 = [...A3("PISCINE", -.014, .311, 1.871, 1.091), ...A3("DES ORMES", -.268, .159, 1.264, 1.104)],
    Jn = Math.PI * .5,
    P2 = Math.PI * 2,
    Xc = -1.5,
    Qt = 12491635,
    $c = 5852475,
    W0 = (n, o, t) => new o0(n, o, t);

function N2(n, o, t, s, x = 0) {
    const i = new t1;
    return i.position.set(o, t, s), i.rotation.y = x, n.add(i), i
}

function W1(n, o, t, s = 0, x = 0, i = 0) {
    const l = new L0(o, t);
    return l.position.set(s, x, i), n.add(l), l
}

function Jt(n, o, t, s, x, i, l = "iron", u = 6) {
    const f = new o1(t.map(a => W0(...a))),
        e = new Et(f, x, s, u),
        {
            uv: r
        } = e.attributes,
        c = f.getLength();
    for (let a = 0; a < r.count; a++) r.setXY(a, r.getX(a) * c, r.getY(a) * P2 * s);
    return W1(n, e, o.mat(l, i))
}

function S3(n, o, t, s, x, i) {
    const l = n.match(/[MLCZ]|-?\d+/g);
    let u = 0;
    const f = () => o + Number(l[u++]) * s,
        e = () => t + Number(l[u++]) * x;
    for (; u < l.length;) {
        const r = l[u++];
        r === "M" && i.moveTo(f(), e()), r === "L" && i.lineTo(f(), e()), r === "C" && i.bezierCurveTo(f(), e(), f(), e(), f(), e()), r === "Z" && i.closePath()
    }
    return i
}

function Ao(n, o, t, s = 5) {
    const x = new ln(n, {
        depth: o,
        curveSegments: s,
        bevelThickness: t,
        bevelSize: t,
        bevelSegments: 1
    });
    return x.clearGroups(), x
}

function j3(n, o = !1) {
    const {
        position: t,
        normal: s,
        uv: x
    } = n.attributes;
    for (let i = 0; i < t.count; i++) {
        if (Math.abs(s.getZ(i)) < .35) {
            x.setXY(i, (x.getX(i) + 1.28) / 2.56, .024 + t.getZ(i) * .83);
            continue
        }
        const l = (t.getX(i) + 1.28) / 2.56,
            u = o ? 1.56 - t.getY(i) : .707 - t.getY(i);
        x.setXY(i, l, 1 - u / 2)
    }
    return n
}

function de(n = !1) {
    const o = new G1;
    if (o.moveTo(-1.152, -.227), o.lineTo(-1.152, .221), o.lineTo(-1.104, .221), o.lineTo(-1.104, .327), o.lineTo(-1.014, .327), o.lineTo(-1.014, .437), o.lineTo(-.304, .437), o.lineTo(-.261, .471), o.lineTo(-.212, .471), o.bezierCurveTo(-.142, .681, .142, .681, .212, .471), o.lineTo(.261, .471), o.lineTo(.304, .437), o.lineTo(1.014, .437), o.lineTo(1.014, .327), o.lineTo(1.104, .327), o.lineTo(1.104, .221), o.lineTo(1.152, .221), o.lineTo(1.152, -.227), o.lineTo(1.104, -.227), n) o.lineTo(1.104, -.322), o.lineTo(1.014, -.322), o.lineTo(1.014, -.433), o.lineTo(.873, -.433);
    else
        for (const [t, s] of [
                [1.077, -.261],
                [1.078, -.286],
                [1.028, -.273],
                [.957, -.311],
                [.972, -.329],
                [.914, -.362],
                [.889, -.401],
                [.91, -.399],
                [.873, -.433]
            ]) o.lineTo(t, s);
    return o.lineTo(.323, -.433), o.lineTo(.274, -.477), o.lineTo(-.274, -.477), o.lineTo(-.323, -.433), o.lineTo(-1.014, -.433), o.lineTo(-1.014, -.322), o.lineTo(-1.104, -.322), o.lineTo(-1.104, -.227), o.closePath(), o
}

function J6(n, o) {
    const {
        box: t,
        rod: s,
        mat: x
    } = o, i = x("courtyardEnamel", 16777215, {
        map: "/art/courtyard.webp",
        normalMap: "/art/courtyard-n.webp",
        roughness: .486,
        metalness: .18,
        bump: .92
    }), l = x("iron", 6973789), u = x("courtyardBrass", 16767384, {
        map: "/surface/iron.webp",
        normalMap: "/surface/iron-n.webp",
        roughness: .48,
        metalness: .27,
        bump: .45
    }), f = Ao(de(!0), .071, .013);
    W1(n, f, l, 0, 0, -.096);
    const e = Ao(de(), .018, .006);
    W1(n, j3(e), i, 0, 0, -.019);
    for (const [a, {
            x: d,
            y: p,
            sx: b,
            sy: h,
            width: m,
            paths: w
        }] of Q6.entries()) {
        const g = S3(w[0], d, p, b, h, new G1);
        for (const j of w.slice(1)) g.holes.push(S3(j, d, p, b, h, new P3));
        const y = a < 7 ? .024 : .017,
            M = Ao(g, y, a < 7 ? .0037 : .0026, 5),
            z = W1(n, j3(M, !0), i, 0, 0, .005);
        if (a === 5 || a === 10) {
            const j = W0(d + b * m / 2, p + h * 84, 0);
            z.geometry.translate(-j.x, -j.y, 0), z.position.add(j), z.rotation.z = a === 10 ? -.073 : .026, z.rotation.x = -.042
        }
        const v = d + b * 8,
            A = p + h * 91;
        (a === 0 || a === 5 || a === 10 || a === 12 || a === 6) && s(n, "metal", 7168331, [v, A, .015], [v, A, y + .011], .0048, 7)
    }
    for (const a of [-1, 1]) {
        for (const [p, b, h] of [
                [.391, .644, .014],
                [.364, .579, .009],
                [-.363, .588, .011]
            ]) {
            const m = t(n, "iron", 15254156, a * .617, p, .01, b, h, .015);
            m.material = u, m.userData.uvOffset = [a, p]
        }
        for (let p = 0; p < 3; p++) {
            const b = .277 - p * .048;
            t(n, "iron", 14532492, (.671 + b * .5) * a, -.132 - p * .052, .016, b, .019, .023).material = u, t(n, "iron", 13743229, (1.004 + p * .052) * a, -.011, .013, .024, .379 - p * .121, .028).material = u
        }
        for (const p of [.394, -.39]) {
            if (a > 0 && p < 0) continue;
            const b = .963 * a;
            s(n, "rust", Qt, [b, p, .001], [b, p, .008], .029, 12), s(n, "metal", 9205079, [b, p, .007], [b, p, .017], .018, 6), t(n, "matte", 3549985, b, p, .0175, .023, .003, .0015).rotation.z = a * .761
        }
        const d = 1.105 * a;
        s(n, "rust", Qt, [d, 0, -.112], [d, 0, .019], .031, 12), s(n, "metal", 8218963, [d, 0, .018], [d, 0, .032], .021, 6)
    }
    for (let a = -5; a <= 5; a++) {
        const d = a * .239,
            p = a % 2 === 0 ? .194 : .158,
            b = (m, w) => [Math.sin(d + w) * m, .383 + Math.cos(d + w) * m],
            h = new G1([b(.085, -.067), b(p, -.038), b(p, .038), b(.085, .067)].map(m => new U1(...m)));
        W1(n, Ao(h, .012, .0017), u, 0, 0, .004)
    }
    s(n, "iron", 14134896, [0, .396, .004], [0, .396, .021], .064, 26).material = u;
    for (const a of [.337, .369]) {
        const d = Array.from({
            length: 15
        }, (p, b) => [(b - 7) * .036, a + .009 * Math.sin(b * 1.33), .023]);
        Jt(n, o, d, .0075, 28, 13944473, "iron", 6).material = u
    }
    const c = de(!0).getPoints(10).map(a => [a.x * .993, a.y * .984, .006]);
    for (let a = 1; a < c.length; a++) {
        const [d, p] = c[a];
        d > .84 && d < 1.126 && p < -.22 || s(n, "iron", 11637609, c[a - 1], c[a], .007, 6)
    }
    Jt(n, o, [
        [1.144, -.223, .006],
        [1.103, -.264, .033],
        [1.09, -.322, .059],
        [1.052, -.38, .074],
        [1.08, -.43, .096]
    ], .006, 13, 12489570)
}

function Z2(n, o, t, s, x, i, l = 0) {
    const u = new S1(x, i);
    u.rotateX(-Jn);
    const f = o.mat("courtyardContact", 591364, {
            map: "/art/courtyard-contact.webp",
            transparent: !0,
            opacity: .83,
            depthWrite: !1,
            roughness: 1
        }),
        e = W1(n, u, f, t, .006, s);
    e.rotation.y = l, e.userData.noShadow = !0
}

function gn(n, o, t, s, x) {
    const i = o.mat("yardLeafIvy", 16777215, {
            map: "/env/yard/ivy.webp",
            side: 2,
            alphaTest: .36,
            roughness: .88
        }),
        l = [
            [2, 589, 522, 1020, 294],
            [578, 578, 995, 1018, 772],
            [1040, 572, 1510, 1022, 1290]
        ],
        u = new o1(s.map(e => W0(...e))),
        f = Math.round(u.getLength() / (x * .42));
    Jt(n, o, s, .006, f + 4, 8414020, "wood", 4);
    for (let e = 0; e < f; e++) {
        const r = (e + t() * .55) / f,
            c = u.getPointAt(r),
            a = e % 2 ? -1 : 1,
            d = x * (.66 + t() * .57) * (1 - .39 * r),
            [p, b, h, m, w] = l[Math.floor(t() * l.length)],
            g = a * (.38 + t() * .96),
            y = (t() - .37) * 1.31,
            M = W0(Math.sin(g), -Math.cos(g), .42 + t() * .25).normalize(),
            z = W0(Math.cos(g), Math.sin(g), 0).applyAxisAngle(M, y),
            v = z.clone().cross(M).normalize(),
            A = new S1(1, 1, 2, 2),
            {
                position: j,
                uv: S
            } = A.attributes;
        for (let I = 0; I < j.count; I++) {
            const D = S.getX(I),
                L = 1 - S.getY(I),
                P = (p + D * (h - p) - w) / (m - b),
                Y = c.clone().addScaledVector(z, P * d).addScaledVector(M, L * d);
            Y.addScaledVector(v, d * (P * P * .47 + L * L * .18)), j.setXYZ(I, Y.x, Y.y, Y.z), S.setXY(I, (p + (h - p) * D) / 1536, 1 - (b + (m - b) * L) / 1024)
        }
        const T = new I0(t() < .18 ? 13539410 : 11975800),
            V = [];
        for (let I = 0; I < j.count; I++) V.push(...T.clone().multiplyScalar(.47 + I * .071).toArray());
        A.setAttribute("color", new v0(V, 3)), A.computeVertexNormals(), W1(n, A, i)
    }
}

function K6(n, o, t, s, x, i) {
    const {
        box: l,
        rod: u
    } = o, f = N2(n, s, 0, x, i * .08), e = i < 0 ? .341 : .206;
    for (const [r, c, a, d] of [
            [.444, .53, -.022, .106],
            [.389, .467, .076, e - .098],
            [.431, .482, e - .024, .058]
        ]) {
        const p = new G1,
            b = r / 2,
            h = c / 2;
        p.moveTo(-b + .026, -h);
        for (const [g, y] of [
                [b - .091, -h],
                [b - .063, -h + .026],
                [b - .054, -h + .014],
                [b, -h + .058],
                [b, h - .05],
                [b - .04, h],
                [-b + .041, h],
                [-b, h - .049],
                [-b, -h + .061],
                [-b + .026, -h]
            ]) p.lineTo(g, y);
        const m = Ao(p, d, .008).rotateX(-Jn),
            w = W1(f, m, o.mat("concrete", i > 0 ? 12696484 : 14273966), 0, a, 0);
        w.userData.uvOffset = [t(), t()]
    }
    l(f, "rust", Qt, 0, e + .046, 0, .264, .021, .298), l(f, "iron", $c, 0, e + .086, 0, .154, .064, .152);
    for (const r of [-1, 1])
        for (const c of [-1, 1]) {
            const a = r * .098,
                d = c * .117;
            u(f, "iron", Qt, [a, e + .051, d], [a, e + .083, d], .017, 6), u(f, "rust", Qt, [a, e + .08, d], [a, e + .099, d], .009, 6)
        }
    return Z2(n, o, s, x, .87, .96), W0(s, e + .074, x)
}

function t7(n, o, t) {
    const {
        box: s,
        rod: x
    } = o, i = N2(n, 0, .962, 0);
    i.rotation.set(-.29, -.215, -.397, "YXZ"), J6(i, o);
    const l = (u, f, e) => W0(u, f, e).applyEuler(i.rotation).add(i.position);
    for (const u of [-1, 1]) {
        const f = l(.813 * u, -.281, -.149),
            e = K6(n, o, t, u < 0 ? -.799 : .752, u < 0 ? .217 : .408, u),
            r = u < 0 ? e.clone().lerp(f, .36).add(W0(-.067, 0, .045)) : W0(.699, .328, .295),
            c = [e.toArray(), r.toArray(), f.toArray(), l(.813 * u, .289, -.149).toArray()];
        Jt(n, o, c, .047, 14, 10650976, "rust", 10);
        for (const p of [-.26, .256]) {
            s(i, "iron", 7561287, .813 * u, p, -.149, .206, .091, .092);
            for (const b of [-.079, .079]) {
                const h = .813 * u + b;
                x(i, "rust", Qt, [h, p, -.214], [h, p, -.119], .017, 6)
            }
        }
        const a = e.clone().add(W0(0, .067, 0));
        x(n, "rust", 8218971, a.toArray(), l(.072 * u, -.321, -.145).toArray(), .018, 6);
        const d = l(.77 * u, -.382, -.156);
        Jt(n, o, [d.toArray(), [u * .607, .441, .272],
            [u * .342, .142, .451],
            [u * .38, .026, .519],
            [u * .466, .012, .536]
        ], .008, 20, 4075554, "matte", 5)
    }
    Jt(n, o, [
        [-.849, .714, -.014],
        [-.772, .537, .357],
        [-.643, .373, .318],
        [-.536, .151, .291],
        [-.461, .019, .288],
        [-.094, .016, .478],
        [.368, .043, .341],
        [.471, .269, .211],
        [.693, .382, .181]
    ], .018, 29, $c, "rust"), gn(n, o, t, [
        [-.937, .067, .335],
        [-.847, .376, .388],
        [-.729, .587, .253], l(-.942, -.451, .032).toArray(), l(-1.102, -.103, .028).toArray(), l(-1.131, .218, .019).toArray(), l(-1.017, .427, .02).toArray()
    ], .131), gn(i, o, t, [
        [-.95, -.464, .046],
        [-.761, -.374, .05],
        [-.684, -.295, .045],
        [-.598, -.312, .064],
        [-.507, -.359, .067]
    ], .114), gn(i, o, t, [
        [-1.126, .196, .03],
        [-1.062, .295, .062],
        [-.971, .363, .069],
        [-.878, .386, .073],
        [-.753, .318, .04]
    ], .093), gn(n, o, t, [
        [.666, .041, .488],
        [.822, .274, .493],
        [.722, .339, .396], l(.816, -.414, .056).toArray(), l(.993, -.301, .116).toArray()
    ], .13), gn(i, o, t, [
        [.867, -.395, .065],
        [.811, -.311, .053],
        [.66, -.34, .05]
    ], .107)
}

function T3(n, o, t, s, x, i, l, u, f) {
    const e = t() * .9;
    for (const r of u ? [-1, 1] : [1]) {
        const c = i / 2;
        let a;
        if (u) {
            const p = new G1;
            p.moveTo(.211, -c), p.lineTo(.217, -c + .006), p.lineTo(.217, c - .006), p.lineTo(.211, c);
            const b = r > 0 ? .094 : .037;
            for (const [m, w] of [
                    [b, c],
                    [b - .041, c - .014],
                    [b - .008, c - .024],
                    [b - .064, -c + .01],
                    [b + .012, -c]
                ]) p.lineTo(m, w);
            p.closePath(), a = Ao(p, .013, .0028);
            const h = a.attributes.position;
            for (let m = 0; m < h.count; m++) h.setZ(m, h.getZ(m) + h.getX(m) ** 2 * (l ? .69 : .157))
        } else {
            a = new on(1, 1, .434, 8, 12, !1, Math.PI / 8);
            const {
                position: p,
                uv: b
            } = a.attributes;
            for (let h = 0; h < p.count; h++) {
                const m = p.getY(h),
                    w = p.getX(h),
                    g = p.getZ(h),
                    y = -Math.sign(w) * (c + (Math.abs(w) > .5 ? .0028 : 0)),
                    M = .0065 + Math.sign(g) * (Math.abs(g) > .5 ? .0093 : .0065);
                p.setXYZ(h, m, y, M + m * m * (l ? .69 : .157)), b.setXY(h, m, y + .31 * M)
            }
        }
        a.computeVertexNormals();
        const d = W1(n, a, o.mat("wood", f), 0, s, x);
        d.userData.uvOffset = [e + t() * .29, t()], d.scale.x = r, d.rotation.x = l ? -.19 : -Jn, u && (d.rotation.z = l ? r * .087 : -r * .039)
    }
    for (const r of [-1, 1]) {
        const c = .187 * r;
        l ? o.rod(n, "iron", 12035465, [c, s, x + .01], [c, s, x + .043], .0066, 8) : o.rod(n, "iron", 10389085, [c, s, x], [c, s + .025, x], .0058, 8)
    }
}

function o7(n, o, t) {
    const s = new o1([W0(0, .54, -.342), W0(0, .694, -.31), W0(0, .833, -.296), W0(0, .86, -.265), W0(0, .846, -.214), W0(0, .708, -.169), W0(0, .557, -.147), W0(0, .491, -.102), W0(0, .473, .06), W0(0, .46, .188), W0(0, .421, .241), W0(0, .299, .246)]),
        x = 28,
        i = 34,
        l = new S1(1, 1, x, i),
        {
            position: u,
            uv: f
        } = l.attributes,
        e = [],
        r = [],
        c = s.getLength();
    for (let a = 0; a <= i; a++) {
        const d = a / i,
            p = s.getPointAt(d),
            b = s.getTangentAt(d),
            h = b.clone().cross(W0(1, 0, 0));
        for (let m = 0; m <= x; m++) {
            const w = a * (x + 1) + m,
                g = m / x,
                y = g * Math.PI * 7 + Math.sin(7 * d + g * 3) + .26 * Math.sin(13 * d - 4 * g),
                M = .5 + .4 * Math.sin(y) - .17 * Math.cos(2 * y + .5),
                z = -.067 + .213 * (g - .5) + .043 * Math.sin(d * 7.2) + .034 * d,
                v = p.clone().add(W0(z, 0, 0)).addScaledVector(h, .005 + M * .022);
            v.addScaledVector(b, (.019 * Math.sin(g * 4 - d * .98) + .012 * M) * Math.min(1, Math.abs(d - .311) * 3)), u.setXYZ(w, v.x, v.y, v.z), f.setXY(w, .318 * g, .96 - d * c);
            const A = m % 8,
                j = new I0(A < 4 ? 9714723 : 13221548);
            (a === i - 2 || a === 2) && j.setHex(6633528), j.multiplyScalar((.89 + .31 * M) * (.92 + .205 * Math.sin(4 * d + g * 6)) * (.84 + t() * .21)), e.push(...j.toArray()), a === i && m % 2 === 0 && r.push(v)
        }
    }
    l.setAttribute("color", new v0(e, 3)), l.computeVertexNormals(), W1(n, l, o.mat("fabric", 16777215, {
        side: 2
    }));
    for (const a of r) {
        const d = .017 + t() * .027,
            p = 3 * t(),
            b = a.clone().add(W0(.012 * Math.cos(p), -d, .018 * Math.sin(p)));
        o.rod(n, "fabric", 15256999, a.toArray(), b.toArray(), .0016, 4)
    }
}

function D3(n, o, t, s, x, i, l) {
    const {
        rod: u
    } = o, f = N2(n, s, 0, x);
    f.rotation.set(l ? .021 : -.04, i, l ? -1.555 : .03, "YXZ");
    const e = l ? 14866093 : 13226685,
        r = l ? 8890784 : 11387579;
    for (const c of [-1, 1]) {
        const a = .192 * c,
            d = .176 * c;
        Jt(f, o, [
            [a, .009, .246],
            [a, .084, .173],
            [a, .237, .016],
            [a, .392, -.165],
            [a, .439, -.187],
            [a, .536, -.189],
            [a, .739, -.233],
            [a, .844, -.252]
        ], .0142, 16, e, "iron", 8);
        const b = l && c > 0,
            h = [
                [d, .011, -.245],
                [b ? d - .068 : d, .161, -.091],
                [d, .235, .013],
                [d, .419, .171],
                [d, .433, .196]
            ];
        Jt(f, o, h, .013, 10, e, "iron", 7);
        for (const [m, w] of [
                [a, .246],
                [d, -.245]
            ]) {
            const g = w > 0 ? .22 : -.224;
            u(f, "matte", 5062699, [m, .007, w], [m, .035, g], .017, 7)
        }
        u(f, "rust", Qt, [a, .426, -.194], [a, .425, .196], .013, 6);
        for (const [m, w] of [
                [.235, .015],
                [.423, .165],
                [.431, -.186]
            ]) u(f, "rust", Qt, [d * .89, m, w], [a * 1.081, m, w], .019, 8), u(f, "metal", 9995103, [a, m, w], [a * 1.114, m, w], .011, 6)
    }
    u(f, "iron", e, [-.193, .104, .153], [.193, .104, .153], .009, 6), u(f, "iron", e, [-.179, .092, -.155], [.179, .092, -.155], .01, 6);
    for (const [c, a] of [-.141, -.07, 0, .07, .14].entries()) l && c === 3 || T3(f, o, t, .435, a, .061, !1, l && c === 2, c === 1 ? 8492952 : r);
    for (const [c, a] of [.694, .791].entries()) T3(f, o, t, a, -.248 - c * .018, .082, !0, l && c === 1, r);
    l || o7(f, o, t), f.updateWorldMatrix(!0, !0), f.position.y = Xc - new Io().setFromObject(f, !0).min.y - .009, Z2(n, o, s + (l ? .35 : 0), x - (l ? .067 : 0), l ? 1.12 : .886, .835, i)
}

function n7(n, o, t) {
    const s = [
            [.179, .013, 1.158],
            [.36, .043, .953],
            [.469, .052, .709],
            [.311, .051, .451],
            [-.086, .053, .388],
            [-.381, .054, .51],
            [-.456, .061, .713],
            [-.221, .056, .914],
            [.142, .069, .936],
            [.324, .093, .763],
            [.201, .098, .558],
            [-.052, .101, .509],
            [-.271, .096, .637],
            [-.225, .142, .852],
            [-.018, .162, .973],
            [.041, .087, 1.124],
            [.139, .021, 1.257],
            [.196, .017, 1.368]
        ],
        x = new o1(s.map(c => W0(...c)));
    Jt(n, o, s, .0082, 79, 7560002, "fabric", 5);
    const i = [
            [.008, -.064],
            [.019, -.064],
            [.019, -.058],
            [.035, -.054],
            [.046, -.036],
            [.046, -.025],
            [.043, -.021],
            [.046, -.018],
            [.046, .018],
            [.043, .021],
            [.046, .025],
            [.046, .036],
            [.035, .054],
            [.019, .058],
            [.019, .064],
            [.008, .064]
        ],
        l = new un(i.map(c => new U1(...c)), 9),
        {
            uv: u
        } = l.attributes;
    for (let c = 0; c < u.count; c++) u.setXY(c, u.getX(c) * .307, u.getY(c) * .146);
    const f = W0(0, 1, 0),
        e = Math.floor(x.getLength() / .16);
    for (let c = 1; c < e - 1; c++) {
        if (c === 14) continue;
        const a = (c + .52) / e,
            d = x.getPointAt(a + .34 / e).sub(x.getPointAt(a - .34 / e)).normalize(),
            p = x.getPointAt(a),
            b = c % 8 < 4 ? t() < .29 ? 9517094 : 13521719 : t() < .49 ? 14864038 : 14275518,
            h = W1(n, l, o.mat("paint", b, {
                side: 2
            }), p.x, p.y, p.z);
        h.quaternion.setFromUnitVectors(f, d), h.scale.y = .94 + t() * .08, h.scale.z = c === 8 ? .77 : 1, h.userData.uvOffset = [t(), t()]
    }
    const r = W1(n, new Bt(.026, .0055, 5, 14), o.mat("rust", Qt), .212, .017, 1.396);
    r.rotation.set(Jn, .358, -.37), r.scale.y = 1.86, Z2(n, o, -.018, .703, 1.27, 1.05)
}

function e7(n, o, t) {
    const s = [11046514, 12627350, 8681832, 9735804, 9912106, 6771783],
        x = [11912883, 8427930, 14932675, 4360320, 4355208];
    for (let i = 0; i < 114; i++) {
        const l = i % 2 ? 1 : -1,
            u = i < 72 ? l * (.694 + t() * .557) : (t() - .5) * 2.12,
            f = i < 72 ? .398 + t() * .66 : -.055 + t() * 1.72,
            e = i % 5 === 3,
            r = e ? .007 : .014 + t() ** 3 * .066,
            c = e ? .015 + .043 * t() : r * (.86 + .84 * t()),
            a = e ? 4 : 6,
            d = new G1;
        for (let g = 0; g < a; g++) {
            const y = g * P2 / a,
                M = c * (.68 + t() * .65),
                z = Math.sin(y) * M,
                v = Math.cos(y) * M * (e ? 1.13 : .77);
            g ? d.lineTo(z, v) : d.moveTo(z, v)
        }
        d.closePath();
        const p = Ao(d, r, e ? .0015 : .0026).rotateX(-Jn),
            {
                position: b,
                uv: h
            } = p.attributes;
        for (let g = 0; g < b.count; g++) {
            const y = b.getX(g),
                M = b.getZ(g);
            !e && b.getY(g) > r * .6 && (b.setY(g, r * (.92 + .19 * Math.sin(80 * y + 45 * M))), b.setX(g, y * .87), b.setZ(g, M * .76)), h.setXY(g, y + u, M + f)
        }
        p.computeVertexNormals();
        const m = e ? x : s;
        W1(n, p, o.mat(e ? "paint" : "concrete", m[(e ? Math.floor(i / 5) : i) % m.length]), u, .001, f).rotation.set((t() - .5) * .51, t() * P2, (t() - .5) * .44), c > .042 && Z2(n, o, u, f, c * 3.47, c * 3.23)
    }
}

function s7(n, o, t) {
    const s = [],
        x = [],
        i = [],
        l = [],
        u = [11510880, 6779959, 12036465, 9668431, 7573573, 6189887],
        f = [
            [-.997, .635, .55],
            [-.512, 1.226, .619],
            [-.303, 1.113, .58],
            [-.15, 1.103, .28],
            [.717, 1.159, .495],
            [.593, 1.44, .391],
            [.999, 1.271, .361],
            [1.191, .57, .721],
            [.51, .368, .422],
            [.087, .777, .26],
            [-.591, .29, .581],
            [.36, 1.42, .253]
        ];
    for (const [r, c, a] of f)
        for (let d = 0; d < 34; d++) {
            const p = t() * P2,
                b = a * (.429 + t() * .827),
                h = Math.cos(p),
                m = Math.sin(p),
                w = b * (t() * .68 + .079),
                g = new I0(u[Math.floor(t() * u.length)]),
                y = .004 + t() * .009,
                M = r + h * t() * .095,
                z = c + m * t() * .084;
            for (let v = 0; v < 4; v++) {
                const A = v / 3,
                    j = w * A * (.22 + .78 * A),
                    S = b * A - j * A * .42 - .014,
                    T = y * (1 - .971 * A ** 2),
                    V = s.length / 3,
                    I = g.clone().multiplyScalar(.157 + A * .83);
                for (const D of [-1, 1]) s.push(M + h * j + D * m * T, S, z + m * j - D * h * T), x.push(I.r, I.g, I.b), i.push(.5 + .5 * D, A);
                v && l.push(V - 2, V - 1, V, V - 1, V + 1, V)
            }
        }
    const e = new p1;
    e.setAttribute("position", new v0(s, 3)), e.setAttribute("uv", new v0(i, 2)), e.setAttribute("color", new v0(x, 3)), e.setIndex(l), e.computeVertexNormals(), W1(n, e, o.mat("yardLeafBlade", 16777215, {
        roughness: .92,
        side: 2
    }))
}

function c8(n, o) {
    const t = o.rng(93472),
        s = N2(n, -17.171, Xc, -1.05, 1.727);
    s.name = "Les Ormes · ancienne enseigne", t7(s, o, t), D3(s, o, t, -.367, 1.11, .533, !1), D3(s, o, t, .227, 1.343, .179, !0), n7(s, o, t), e7(s, o, t), s7(s, o, t), s.traverse(x => {
        x.isMesh && (x.userData.noBake = !0)
    })
}
const O1 = Math.PI,
    ot = O1 / 2,
    ft = 11175520,
    L2 = 3157288,
    O0 = 10722441,
    c7 = 15327166,
    $n = 9545112,
    fn = 3619381,
    x2 = [3222569, 3419947, 9782316, 11770214, 5466214],
    r7 = [704, 0, 544, 448],
    Ee = n => [704, 448 + 96 * n, 544, 96],
    _n = n => [1696, 128 * n, 352, 128];

function _0(n, o, t, s, x = 0) {
    const i = new t1;
    return i.position.set(o, t, s), i.rotation.y = x, n.add(i), i
}

function Vo(n, o, t, s = 0, x = 0, i = 0) {
    const l = new L0(o, t);
    return l.position.set(s, x, i), n.add(l), l
}

function xe(n, o, t, s = 0, x = 0) {
    const {
        uv: i
    } = n.attributes;
    for (let l = 0; l < i.count; l++) i.setXY(l, i.getX(l) * o + s, i.getY(l) * t + x);
    return n
}

function a7(n) {
    const {
        mat: o,
        rod: t
    } = n, s = o("serviceLabels", 16777215, {
        map: "/art/services.webp",
        roughness: .71
    }), x = n.rng(91386);

    function i(r, c, a, d, p = 6, b = "matte", h = L2) {
        const m = new o1(c.map(g => new o0(...g))),
            w = new Et(m, d, a, p, !1);
        return Vo(r, xe(w, m.getLength(), 2 * O1 * a, x(), x()), o(b, h))
    }

    function l(r, c, a, d, p, b, h, m, w = 16, g = 5) {
        const y = new Bt(p, b, g, w);
        return Vo(r, xe(y, 2 * O1 * p, 2 * O1 * b, x(), x()), o(h, m), c, a, d)
    }

    function u(r, c, a, d, p, b, h, m = !1) {
        const w = m ? new Fe(b / 2, 24) : new S1(b, h),
            [g, y, M, z] = c;
        xe(w, (M - 6) / 2048, (z - 6) / 1024, (g + 3) / 2048, 1 - (y + z - 3) / 1024);
        const v = Vo(r, w, s, a, d, p);
        return v.userData.noShadow = v.userData.noBake = !0, v
    }

    function f(r, c, a, d, p = 0) {
        const b = _0(r, c, a, d);
        return t(b, "iron", fn, [0, 0, -.074], [0, 0, .012], .085, 20), t(b, "rust", O0, [0, 0, -.039], [0, 0, -.023], .09, 20), l(b, 0, 0, .015, .079, .008, "metal", 9466445, 24), u(b, [704 + 272 * p, 744, 272, 272], 0, 0, .014, .155, .155, !0), b
    }

    function e(r, c, a, d, p) {
        const b = _0(r, c, a, d),
            h = 11225136;
        l(b, 0, 0, 0, p, .088 * p, "iron", h, 18), t(b, "rust", O0, [0, 0, -.18 * p], [0, 0, .08 * p], .21 * p, 10), t(b, "metal", ft, [0, 0, .08 * p], [0, 0, .16 * p], .12 * p, 6);
        for (let m = 0; m < 5; m++) {
            const w = m * 2 * O1 / 5 + .45;
            t(b, "iron", h, [0, 0, -.08 * p], [Math.cos(w) * p, Math.sin(w) * p, 0], .064 * p, 5)
        }
        return b
    }
    return {
        ...n,
        pipe: i,
        ring: l,
        sign: u,
        dial: f,
        handwheel: e
    }
}

function Oe(n, o, t, s, x) {
    const i = [],
        l = [],
        u = [],
        f = [];
    for (let r = 0; r <= s; r++)
        for (let c = 0; c <= t; c++) {
            const [a, d, p, b, h, m, w, g] = x(c / t, r / s, c, r);
            if (i.push(a, d, p), l.push(b, h), u.push(m, w, g), c === t || r === s) continue;
            const y = r * (t + 1) + c,
                M = y + t + 1;
            f.push(y, y + 1, M, M, y + 1, M + 1)
        }
    const e = new p1;
    return e.setAttribute("position", new v0(i, 3)), e.setAttribute("color", new v0(u, 3)), e.setAttribute("uv", new v0(l, 2)), e.setIndex(f), e.computeVertexNormals(), Vo(n, e, o.mat("fabric", 16777215, {
        side: 2
    }))
}

function i7(n, o) {
    const t = _0(n, -.293, 0, 0),
        s = new o1([
            [-.124, .049],
            [-.115, .145],
            [-.093, .204],
            [-.057, .233],
            [0, .243],
            [.062, .232],
            [.102, .196],
            [.109, .145],
            [.112, .074],
            [.115, -.125]
        ].map(([l, u]) => new o0(0, u, l))),
        x = o.rng(7542),
        i = (l, u) => {
            const f = s.getPointAt(u),
                e = Math.max(0, (u - .52) / .48),
                r = .54 * Math.sin(32 * l + u * 4) + .29 * Math.sin(67 * l - u * 4) + .25 * Math.sin(13 * l + u),
                c = (l - .5) * (.418 - .034 * e) + .018 * Math.cos(4 * u + l * 5) + .043 * e,
                a = f.y + .003 + .009 * (r + .76) + e * (.023 * Math.sin(5.3 * l) - .114 * l),
                d = f.z + (.025 + .032 * r) * e + .003 * r;
            return [c, a, d]
        };
    Oe(t, o, 46, 34, (l, u, f, e) => {
        const [r, c, a] = i(l, u), d = [3, 4, 7, 40, 44].includes(f), p = .82 + .083 * Math.cos(23 * l + 9 * u) - .19 * u - .19 * Math.sin(2 * l + 4 * u) ** 6 + .12 * x(), b = d ? [.42, .09, .052] : [.86, .79, .69], h = e === 34 || e === 0 ? .009 * (x() - .5) : 0;
        return [r, c + h, a, l * 1.011, u * 1.831, b[0] * p, b[1] * p, b[2] * p]
    });
    for (let l = 0; l < 14; l++) {
        const u = i(.02 + x() * .95, 1);
        o.rod(t, "matte", l % 3 ? 10194547 : 8468770, u, [u[0] + .006, u[1] - .014 - x() * .031, u[2] + .002], .0018, 4)
    }
}

function f7(n, o) {
    const t = o.rng(7026),
        {
            ring: s
        } = o;
    for (const [x, i] of [
            [.28, 1.3],
            [-5.179, 1.306],
            [7.467, .753]
        ]) {
        Oe(n, o, 26, 32, (l, u, f, e) => {
            const r = .027 * Math.sin(l * 11 + x) + .035 * (t() - .5),
                c = Math.sin(u * O1) ** 4,
                a = c * (.64 + .24 * Math.cos(20 * u) + t() * .28),
                d = -.64 + a + (2 * O1 - 2 * a) * l,
                p = .116 + .005 * Math.cos(u * O1 * 18) + .0037 * Math.sin(d * 7 + u * 16) + .005 * (t() - .5),
                b = Math.sin(d) * p,
                h = -Math.cos(d) * p,
                m = x + i * u + (e === 0 || e === 32 ? r : 0),
                w = (.68 + .21 * Math.cos(10 * l + x) - .14 * c + .1 * t()) * (f === 0 || f === 26 ? .57 : 1);
            return [b, h, m, l * .51, u * i * .7, w, w * .893, w * .73]
        });
        for (const l of [.064, .93]) s(n, 0, 0, x + i * l, .119, .009, "rust", O0, 16, 5)
    }
    Oe(n, o, 7, 24, (x, i) => {
        const l = .142 * (1 - i * .54),
            u = -.83 + i * 3.23,
            f = -.097 - .046 * Math.sin(i * O1 * 2.7) + (x - .5) * l * Math.sin(u),
            e = -.069 - .617 * i + (i > .95 ? t() * .064 : 0),
            r = .606 + .173 * i + .036 * Math.cos(i * O1 * 3.7) + (x - .5) * l * Math.cos(u),
            c = .526 + .126 * Math.sin(i * 35 + x * 3) + .042 * t();
        return [f, e, r, x * .11, i * .538, c, c * .91, c * .73]
    })
}

function l7(n, o) {
    const {
        rod: t,
        box: s,
        pipe: x,
        handwheel: i,
        ring: l,
        sign: u
    } = o, f = _0(n, 2.14, 3.825, 0);
    f.name = "Steam", f7(f, o);
    for (const [r, c, a, d, p, b, h, m, w] of [
            [0, 0, -9.62, 2.284, .345, .089, "iron", 12039581, 20],
            [.294, -.026, -9.14, 2.693, .244, .061, "rust", 15327188, 16],
            [-.208, -.061, -9.945, 1.934, .227, .027, "iron", 9016204, 10]
        ]) {
        t(f, h, m, [r, c, a], [r, c, b === .027 ? 3.98 : 10.51], b, w);
        const g = [
            [r, c, a + .01]
        ];
        for (let y = 1; y <= 6; y++) {
            const M = y * ot / 6;
            g.push([r + p * (1 - Math.cos(M)), c, a - p * Math.sin(M)])
        }
        for (let y = 0; y <= 6; y++) {
            const M = y * ot / 6;
            g.push([d - p * (1 - Math.sin(M)), c, a - p * (2 - Math.cos(M))])
        }
        g.push([d, c, -10.52]), x(f, g, b, 54, w, h, m), t(f, h, m, [d, c, -10.52], [d, c, -17.52], b, w), t(f, h, m, [r, c, 10.51], [r, c, 17.52], b, w), s(f, "rust", 12166796, d, c, -17.47, b * 3.86, b * 3.86, .066), t(f, "iron", O0, [d, c, -10.48], [d, c, -10.397], b * 1.36, 14)
    }
    s(f, "rust", O0, 1.661, -.119, -9.756, .059, .044, 1.193);
    for (const r of [-10.295, -9.223]) t(f, "iron", O0, [1.661, -.166, r], [1.661, .485, r], .011), s(f, "iron", fn, 1.661, .48, r, .142, .037, .139);
    x(f, [
        [-.208, -.061, 3.98],
        [-.208, -.061, 4.08],
        [-.22, -.032, 4.18],
        [-.33, .102, 4.27],
        [-.366, .169, 4.35],
        [-.369, .186, 4.46],
        [-.369, .186, 5.63],
        [-.352, .183, 5.77],
        [-.235, -.015, 5.96],
        [-.208, -.06, 6.12],
        [-.208, -.061, 6.24]
    ], .027, 22, 10, "rust", 13879996), t(f, "iron", 11053214, [-.208, -.061, 6.19], [-.208, -.061, 10.51], .027, 10);
    for (const r of [-7, -3.5, 0, 3.5, 7]) {
        const c = _0(f, 0, 0, r);
        s(c, "rust", O0, .044, -.111, 0, .82, .039, .052), s(c, "iron", fn, .044, -.134, .024, .82, .018, .012);
        for (const a of [-.326, .409]) t(c, "iron", O0, [a, -.154, 0], [a, .503, 0], .011), t(c, "metal", 7493442, [a, -.15, 0], [a, -.123, 0], .022, 6), s(c, "rust", O0, a, .48, 0, .09, .04, .109);
        for (const [a, d, p] of [
                [0, 0, .091],
                [.294, -.026, .062]
            ]) {
            t(c, "iron", 9207145, [a, d, -.021], [a, d, .021], p + .008, 14);
            for (const b of [-1, 1]) s(c, "rust", O0, a + b * p, d - .038, 0, .011, .11, .027)
        }
    }
    for (const [r, c, a, d] of [
            [0, 0, .089, [-9.5, -5.61, -1.34, 2.52, 6.81, 9.23]],
            [.294, -.026, .061, [-8.75, -1.1, 4.82, 8.9]]
        ])
        for (const p of d) {
            const b = _0(f, r, c, p);
            t(b, "rust", 11183507, [0, 0, -.082], [0, 0, .082], a * 1.14, 16), t(b, "iron", 6512469, [0, 0, -.009], [0, 0, .009], a * 1.56, 16);
            for (const h of [-1, 1]) t(b, "rust", 15985631, [0, 0, h * .01], [0, 0, h * .031], a * 1.55, 16);
            for (let h = 0; h < 6; h++) {
                const m = h * O1 / 3 + .26,
                    w = Math.cos(m) * a * 1.31,
                    g = Math.sin(m) * a * 1.31;
                t(b, "metal", 5785910, [w, g, -.045], [w, g, .045], .0125, 6)
            }
        }
    for (const r of [-8.66, 1.975]) {
        const c = _0(f, 0, 0, r);
        c.rotation.z = -.42, t(c, "rust", 14407368, [0, 0, -.108], [0, 0, .108], .139, 16), t(c, "iron", 8743256, [0, -.039, 0], [0, -.216, 0], .086, 10), t(c, "rust", 14400657, [0, -.18, 0], [0, -.22, 0], .128, 12), t(c, "metal", ft, [0, -.22, 0], [0, -.361, 0], .029, 8), i(c, 0, -.35, 0, .196).rotation.x = ot
    }
    for (const r of [-6.73, 3.11])
        for (const c of [0, .072]) l(f, 0, 0, r + c, .089, .009, "paint", 10642232, 16);
    const e = _0(f, -.012, -.232, 3.08, .24);
    s(e, "rust", O0, 0, 0, 0, .224, .077, .005), u(e, _n(5), 0, 0, .0036, .222, .075);
    for (const r of [-1, 1]) t(e, "metal", ft, [r * .08, .034, 0], [r * .036, .177, 0], .0025, 4)
}
const wn = [
        [0, .2365, 0, .143, .0285],
        [.0365, .2358, .0174, .1415, .0283],
        [.0634, .2307, .0318, .1367, .0272],
        [.0817, .2196, .0411, .1281, .0257],
        [.0941, .2049, .0467, .1152, .0247],
        [.1011, .1852, .0494, .0978, .0237],
        [.1031, .1593, .0502, .0817, .0224],
        [.1033, .0921, .0506, .0602, .0217],
        [.1033, 0, .0506, 0, .0214]
    ],
    pe = [
        [0, -1],
        [-.765, -.828],
        [-1, -.18],
        [-.971, .462],
        [-.801, .812],
        [-.457, .957],
        [0, 1],
        [.457, .957],
        [.801, .812],
        [.971, .462],
        [1, -.18],
        [.765, -.828]
    ],
    Ce = (n, o, t) => new o0(n, o, t),
    X2 = (n, o, t) => o.clone().sub(n).normalize().add(t.clone().sub(o).normalize()).normalize();

function u7() {
    const n = ([M, z, v, A, j]) => [-M, z, -v, A, j],
        o = wn.slice(1).reverse().map(n).concat(wn),
        t = [8, 7, 5, 4, 2].map(M => n(wn[M])).concat(wn),
        s = [...o.slice(0, -1), ...t.slice(1).reverse().map(([M, z, v, A, j]) => [M, -z, v, -A, j])],
        x = s.length,
        i = pe.length,
        l = s.map(([M, z, v, A, j]) => pe.map(([S, T]) => Ce(S * j, .5 * (z + A + T * (z - A)), .5 * (M + v + T * (M - v))))),
        u = (M, z) => l[(z + x) % x][(M + i) % i];

    function f(M, z) {
        const v = X2(u(M, z - 1), u(M, z), u(M, z + 1)),
            A = X2(u(M - 1, z), u(M, z), u(M + 1, z));
        return v.cross(A).normalize()
    }
    const e = [],
        r = [],
        c = [],
        a = [],
        d = (M, z, v, A, j, S) => {
            e.push(M.x, M.y, M.z), r.push(z.x, z.y, z.z), a.push([v, A, j, S])
        },
        p = (M, z) => c.push(M, M + z, M + 1, M + 1, M + z, M + z + 1);
    let b = 0;
    for (let M = 0; M <= x; M++) {
        const z = [0];
        for (let v = 1; v <= i; v++) z.push(z[v - 1] + u(v - 1, M).distanceTo(u(v, M)));
        M && (b += u(6, M - 1).distanceTo(u(6, M)) * .88 + u(0, M - 1).distanceTo(u(0, M)) * .12);
        for (let v = 0; v <= i; v++) {
            const A = u(v, M),
                j = f(v, M),
                V = (1 - (1 - pe[v % i][1]) * .245) * (1 - .18 * Math.max(0, -A.z / .102)),
                I = Math.max(0, -A.y - .086) * 2.1;
            v < i && M < x && p(a.length, i + 1), d(A, j, z[v] - z[6], b, V, I)
        }
    }
    const h = wn.length - 1,
        m = o.length + 4;
    for (let M = h; M <= m; M++) {
        const z = u(6, M),
            v = f(6, M),
            [, A, j, S] = a[M * (i + 1) + 6];
        for (let T = -1; T <= 1; T++) {
            const V = z.clone().addScaledVector(v, T ? 9e-5 : 82e-5);
            V.x += T * .00113;
            const I = Ce(T * .41, v.y, v.z).normalize();
            T < 1 && M < m && p(a.length, 3), d(V, I, V.x, A, j * (T ? .82 : 1.04), S)
        }
    }
    const w = new v0(e, 3),
        g = new v0(r, 3),
        y = new Fc(c, 1);
    return (M, z, v) => {
        const A = new p1,
            j = [],
            S = [],
            T = (M() - .5) * .212,
            V = M() < .5 ? 1 : -1,
            I = Math.cos(T),
            D = Math.sin(T),
            L = .73 + M() * .56,
            P = M() * .053,
            Y = .925 + M() * .092;
        for (let X = 0; X < a.length; X++) {
            const [$, E, B, q] = a[X], C = e[X * 3 + 1], U = e[X * 3 + 2], R = r[X * 3], F = z * R > 0 ? Math.abs(R) : 0, N = v * (.39 + .61 * F) * (.58 + .42 * Math.cos(C * 25 - U * 22)), _ = Math.max(0, r[X * 3 + 1]) ** 4, Z = Y * (B + (1 - B) * F * .69) * (1 - .064 * _), W = Math.min(.67, q * L + N);
            S.push(Z * (1 - W * .63), Z * (1 - P * .35 - W * .83), Z * (1 - P - W * .94)), j.push(V * $ * I - E * D, E * I + V * $ * D)
        }
        return A.setAttribute("position", w), A.setAttribute("normal", g), A.setAttribute("uv", new v0(j, 2)), A.setAttribute("color", new v0(S, 3)), A.setIndex(y), A
    }
}

function qc(n, o = 12, t = 0) {
    const s = [],
        x = [],
        i = [],
        l = [],
        u = [],
        f = n.map(([a, d, p = d, b = 0]) => Array.from({
            length: o
        }, (h, m) => {
            const w = 2 * O1 * m / o,
                g = t ? 1 - t * (1 - Math.cos(w * 8)) * .5 : 1;
            return Ce(d * g * Math.sin(w), a, b + p * g * Math.cos(w))
        })),
        e = (a, d) => f[d][(a + o) % o];
    let r = 0;
    for (let a = 0; a < f.length; a++) {
        a && (r += e(0, a).distanceTo(e(0, a - 1)));
        const d = n[a][4] ?? 1;
        let p = 0;
        for (let b = 0; b <= o; b++) {
            const h = e(b, a),
                m = X2(e(b - 1, a), h, e(b + 1, a));
            let w;
            a === 0 ? w = e(b, a + 1).clone().sub(h) : a === f.length - 1 ? w = h.clone().sub(e(b, a - 1)) : w = X2(e(b, a - 1), h, e(b, a + 1));
            const g = m.cross(w).normalize();
            b && (p += e(b - 1, a).distanceTo(h));
            const y = s.length / 3,
                M = y + o + 1;
            a + 1 < f.length && b < o && u.push(y, y + 1, M, y + 1, M + 1, M), s.push(h.x, h.y, h.z), x.push(p, r), i.push(g.x, g.y, g.z), l.push(d, d, d)
        }
    }
    const c = new p1;
    return c.setAttribute("position", new v0(s, 3)), c.setAttribute("normal", new v0(i, 3)), c.setAttribute("uv", new v0(x, 2)), c.setAttribute("color", new v0(l, 3)), c.setIndex(u), c
}

function V3(n, o, t) {
    const s = n.rng(t),
        x = n.mat("castEnamel", o, {
            size: .66,
            repeat: !0,
            map: "/surface/castEnamel.webp",
            normalMap: "/surface/castEnamel-n.webp",
            roughness: .48,
            metalness: .06,
            bump: .47
        }),
        i = n.mat("iron", 7824465, {
            size: .274,
            roughness: .65,
            metalness: .49,
            bump: .38
        }),
        l = n.mat("iron", 14200171, {
            size: .243,
            roughness: .49,
            metalness: .59,
            bump: .33
        }),
        u = n.mat("iron", 7897460, {
            size: .213,
            roughness: .65,
            metalness: .35,
            bump: .39
        }),
        f = n.mat("rust", 13020557, {
            size: .294,
            roughness: .84,
            metalness: .21,
            bump: .55
        }),
        e = n.mat("matte", 3156513);

    function r(d) {
        return d.userData.uvOffset = [s() * .66, s() * .66], d
    }

    function c(d, p, b, h, m, w, g, y = 0, M = 0) {
        const z = r(Vo(d, qc(w, g, M), p, b, h, m));
        return z.rotation.z = -y * ot, z
    }

    function a(d, p, b, h, m, w = 12) {
        const g = n.rod(d, "iron", 16777215, b, h, m, w);
        return g.material = p, (m < .013 || Math.hypot(b[0] - h[0], b[1] - h[1], b[2] - h[2]) < .009) && (g.userData.noBake = !0), r(g)
    }
    return {
        random: s,
        enamel: x,
        raw: i,
        bronze: l,
        patina: u,
        scale: f,
        seal: e,
        turnedPart: c,
        boss: a,
        offset: r,
        ...n
    }
}

function d7(n, o, t) {
    const {
        enamel: s,
        scale: x,
        raw: i,
        boss: l,
        turnedPart: u,
        box: f
    } = o;
    for (const e of [-1, 1]) u(n, s, t, 0, 0, [
        [-.356, .026, .023, e * .071, .32],
        [-.348, .027, .023, e * .071, .55],
        [-.337, .018, .016, e * .069, .66],
        [-.281, .015, .013, e * .061, .67],
        [-.248, .021, .022, e * .051, .52],
        [-.212, .024, .036, e * .049, .39],
        [-.191, .021, .032, e * .052, .33]
    ], 10), l(n, x, [t, -.361, e * .071], [t, -.353, e * .071], .028, 10);
    f(n, "rust", 12035469, t, .136, -.312, .064, .126, .024), f(n, "iron", 9339753, t, .15, -.191, .038, .013, .234), l(n, i, [t, .098, -.311], [t, .098, -.289], .012, 6), l(n, x, [t, .171, -.104], [t, .171, -.065], .015, 8)
}

function x7(n, o, t, s) {
    const {
        boss: x,
        turnedPart: i,
        raw: l,
        scale: u,
        seal: f
    } = o, e = -t * .5 + 6 * .064;
    for (const r of [-1, 1]) {
        const c = r * .184,
            a = s ? [
                [-t * .5, e],
                [e + .128, t * .5]
            ] : [
                [-t * .5, t * .5]
            ];
        for (const [d, p] of a) x(n, l, [d - .004, c, 0], [p + .004, c, 0], .0354);
        if (s)
            for (const d of [-1, 1]) {
                const p = d > 0 ? e : e + .128;
                i(n, u, p, c, 0, [
                    [-.011, .036],
                    [-.008, .042],
                    [.002, .042],
                    [.005, .034],
                    [.018, .034],
                    [.02, .024],
                    [.009, .024]
                ], 14, d), x(n, f, [p, c, 0], [p + d * .009, c, 0], .025);
                for (let b = 0; b < 3; b++) {
                    const h = d * (.006 + b * .004);
                    x(n, l, [p + h, c, 0], [p + h + .0014 * d, c, 0], .035)
                }
            }
    }
    s && x(n, u, [e - .051, -.052, -.084], [e + .187, -.052, -.084], .011, 8)
}

function p7(n, o, t) {
    const {
        boss: s,
        turnedPart: x,
        bronze: i,
        raw: l,
        scale: u,
        patina: f
    } = o, e = .096;
    if (s(n, f, [e, .025, 0], [e, .036, 0], .018, 6), s(n, i, [e, .036, 0], [e, .057, 0], .009, 10), s(n, l, [e, .036, 0], [e, .041, 0], .013, 8), t) {
        s(n, u, [e, .055, 0], [e, .068, 0], .007, 4);
        return
    }
    const r = o.mat("iron", 5784376, {
        size: .215,
        roughness: .43,
        metalness: .09,
        bump: .22
    });
    x(n, r, e, 0, 0, [
        [.048, .009],
        [.051, .019],
        [.054, .031],
        [.058, .034],
        [.082, .036],
        [.087, .034],
        [.089, .027],
        [.09, .014]
    ], 24, 0, .115), s(n, l, [e, .088, 0], [e, .091, 0], .015, 16), s(n, i, [e, .09, 0], [e, .093, 0], .008), o.box(n, "matte", 3615265, e, .0932, 0, .013, 7e-4, .0018, .49).userData.noBake = !0
}

function b7(n, o, t, s, x) {
    const {
        boss: i,
        turnedPart: l,
        raw: u,
        patina: f,
        bronze: e,
        scale: r,
        seal: c,
        enamel: a
    } = o, d = t * s * .5, p = .184 * s, b = d + .096 * s;
    for (const z of [-.184, .184]) l(n, a, d, z, 0, [
        [-.014, .042],
        [-.009, .044],
        [.002, .044],
        [.006, .042],
        [.008, .038]
    ], 16, s), i(n, c, [d + s * .006, z, 0], [d + s * .011, z, 0], .039, 14);
    const h = _0(n, d, -p, 0, s > 0 ? 0 : O1);
    i(h, r, [.01, 0, 0], [.016, 0, 0], .041, 16), i(h, u, [.015, 0, 0], [.028, 0, 0], .037, 6), i(h, f, [.028, 0, 0], [.032, 0, 0], .026, 12), s < 0 ? (i(h, e, [.032, 0, 0], [.043, 0, 0], .011, 6), i(h, u, [.043, 0, 0], [.05, 0, 0], .006, 4), i(h, f, [.037, 0, .004], [.037, 0, .016], .004, 6)) : i(h, r, [.031, 0, 0], [.033, 0, 0], .012, 6);
    const m = _0(n, d, p, 0, s > 0 ? 0 : O1);
    i(m, e, [.01, 0, 0], [.026, 0, 0], .035, 6), i(m, f, [.025, 0, 0], [.029, 0, 0], .029), i(m, u, [.028, 0, 0], [.047, 0, 0], .023), i(m, e, [.035, 0, 0], [.054, 0, 0], .031, 6), i(m, f, [.053, 0, 0], [.059, 0, 0], .026), i(m, e, [.058, 0, 0], [.091, 0, 0], .016), l(m, s > 0 ? e : f, .096, 0, 0, [
        [-.037, .018],
        [-.028, .018],
        [-.024, .022],
        [-.012, .025],
        [.009, .025],
        [.018, .022],
        [.021, .017],
        [.026, .016]
    ], 12), s > 0 ? p7(m, o, x) : (i(m, u, [.096, .023, 0], [.096, .034, 0], .021, 6), i(m, r, [.096, .034, 0], [.096, .037, 0], .014), o.box(m, "matte", 3156513, .096, .037, 0, .019, 8e-4, .003, .43).userData.noBake = !0);
    const [w, g] = Ue[s > 0 ? 0 : 1], y = w - .361;
    i(n, u, [b, p - .046, 0], [b, p - .029, 0], .024, 6), i(n, f, [b, p - .05, 0], [b, p - .045, 0], .021), i(n, s > 0 ? u : r, [b, p - .05, 0], [b, y + .026, 0], .0145);
    const M = o.pipe(n, [
        [b, y + .026, 0],
        [b, y + .013, -.0034],
        [b, y + .0034, -.013],
        [b, y, -.026]
    ], .0145, 7, 8, "rust", O0);
    M.material = r, i(n, r, [b, y, -.025], [b, y, g], .0145, 9), i(n, u, [b - .026, y, g], [b + .026, y, g], .0235, 10)
}
const Ue = [
    [.125, -.178],
    [.086, -.132]
];

function h7(n, o) {
    const {
        boss: t,
        raw: s,
        scale: x,
        seal: i,
        box: l
    } = o;
    for (const [u, f] of [
            [-14.28, -7.16],
            [7.18, 14.31]
        ]) {
        const e = u < 0 ? f : u,
            r = u < 0 ? 1 : -1;
        for (const [c, a] of Ue) t(n, s, [u, c, a], [f, c, a], .019, 10), t(n, x, [e - .064 * r, c, a], [e + .003 * r, c, a], .029), t(n, s, [e - .008 * r, c, a], [e + .004 * r, c, a], .031), t(n, i, [e, c, a], [e + .005 * r, c, a], .017, 10);
        for (let c = Math.ceil(u); c < f; c += 2) {
            l(n, "rust", O0, c, .105, -.315, .039, .102, .018);
            for (const [a, d] of Ue) t(n, x, [c - .014, a, d], [c + .014, a, d], .024, 10), t(n, s, [c, a, d - .017], [c, a, -.311], .007, 6)
        }
    }
}

function m7(n, o) {
    const {
        rod: t,
        box: s,
        dial: x,
        handwheel: i,
        sign: l,
        block: u
    } = o, f = _0(n, -14.176, 0, 0, ot);
    f.name = "Hot water", h7(f, V3(o, 16777215, 5768));
    const e = u7(),
        r = qc([
            [-.153, .023, .028, 0, .32],
            [-.134, .019, .022, 0, .44],
            [-.11, .015, .019, 0, .59],
            [.11, .015, .019, 0, .61],
            [.134, .019, .022, 0, .5],
            [.153, .023, .028, 0, .32]
        ], 8);
    let c = 0;
    for (const [a, d, p, b] of [
            [-12.25, 19, 16118503, !1],
            [12.25, 24, 16774888, !1],
            [8.65, 21, 14411740, !0]
        ]) {
        const h = _0(f, a, .361, 0);
        h.name = "Cast iron radiator";
        const m = V3(o, p, 52771 + d),
            w = d * .064;
        a === 12.25 && i7(h, o), u(-14.195, -a, .278, w + .18);
        for (let g = 0; g < d; g++) {
            if (b && (g === 6 || g === 7)) continue;
            const y = g * .064 - w / 2 + .032,
                M = g === 0 || b && g === 8 ? -1 : g === d - 1 || b && g === 5 ? 1 : 0,
                z = b && (g === 5 || g === 8),
                v = z ? .51 : .024 + m.random() ** 3 * .114,
                A = Vo(h, e(m.random, M, v), m.enamel, y, 0, 0),
                j = c++ * 19 % 64,
                S = j % 8 + .5 + .31 * (m.random() - .5),
                T = Math.floor(j / 8) + .5 + .31 * (m.random() - .5);
            A.userData.uvOffset = [S * .66 / 8, T * .66 / 8], A.name = "Three-column section", m.offset(Vo(h, r, z ? m.raw : m.enamel, y, 0, 0)), (g === 1 || g === d - 2) && d7(h, m, y)
        }
        x7(h, m, w, b);
        for (const g of [-1, 1]) b7(h, m, w, g, b)
    }
    for (const a of [-10.5, 10.5]) {
        u(-14.195, -a, .3, .34);
        const d = _0(f, a, 0, 0);
        for (const p of [-1, 1]) {
            const b = p < 0 ? .034 : .024,
                h = p === 1 ? -.096 : -.043;
            t(d, "iron", p < 0 ? 13089179 : 10188632, [.089 * p, .103, h], [.089 * p, 4.65, h], b, 12);
            for (const m of [.29, 1.26, 3.34, 4.22]) t(d, "rust", O0, [.089 * p, m - .035, h], [.089 * p, m + .035, h], b * 1.4, 10), s(d, "iron", 6446677, .089 * p, m, -.145, .048, .045, .147)
        }
        if (t(d, "rust", 15781293, [-.089, .708, -.043], [-.089, .852, -.043], .065, 10), t(d, "metal", ft, [-.089, .782, -.036], [-.089, .782, .099], .023, 8), i(d, -.089, .782, .102, .107), a < 0) {
            t(d, "rust", O0, [-.089, 1.635, -.043], [-.089, 1.635, .069], .025), x(d, -.089, 1.635, .099).rotation.z = .055, s(d, "iron", 8485219, 0, 1.076, .023, .278, .091, .012), l(d, _n(4), 0, 1.076, .03, .275, .09);
            for (const p of [-1, 1]) t(d, "rust", O0, [p * .096, 1.076, -.086], [p * .096, 1.076, .023], .011, 6)
        }
    }
}

function be(n, o, t, s, x, i = .012, l = L2, u = 19, f = 0) {
    const e = [t];
    for (const r of [.2, .45, .69, .88]) {
        const c = 4 * r * (1 - r);
        e.push([t[0] + (s[0] - t[0]) * r + c * f, t[1] + (s[1] - t[1]) * r - c * x, t[2] + (s[2] - t[2]) * r + c * .028])
    }
    return e.push(s), n.pipe(o, e, i, u, 5, "matte", l)
}

function g7(n, o) {
    const {
        rod: t,
        box: s,
        pipe: x,
        ring: i
    } = o, l = _0(n, 0, 0, 0);
    l.name = "Cable trays";
    for (let f = 0; f < 4; f++) {
        const e = 5.403 - f % 2 * .094,
            r = 3.216 + .093 * Math.floor(f / 2);
        t(l, f === 2 ? "rust" : "iron", f === 0 ? 11246976 : 10328208, [e, r, -17.51], [e, r, 8.35], f < 2 ? .031 : .023, 10);
        for (const c of [-8.41, -2.14, 3.06, 8.35]) t(l, "rust", O0, [e, r, c - .063], [e, r, c + .04], f < 2 ? .045 : .037, 10)
    }
    for (const f of [-15, -12, -9, -7, -4.43, -2.08, .54, 3.39, 5.65, 7.36, 8.32]) s(l, "rust", O0, 5.362, 3.166, f, .293, .036, .052), t(l, "iron", 8484199, [5.481, 2.95, f], [5.252, 3.165, f], .013, 6), s(l, "iron", 8681828, 5.481, 3.093, f, .043, .388, .058);
    for (const f of [-7, -3.5, 0, 3.5, 7]) {
        const e = _0(l, 1.35, 4.206, f);
        s(e, "iron", 9738378, -.273, 0, 0, .117, .222, .312), s(e, "rust", O0, -.334, 0, 0, .016, .239, .329);
        for (const r of [-1, 1]) t(e, "metal", ft, [-.296, 0, .145 * r], [-.296, 0, .213 * r], .039, 6);
        if (f < 7) {
            const r = f === -3.5 ? .71 : f === 3.5 ? .485 : .25;
            for (let c = 0; c < (f === -7 ? 1 : 3); c++) {
                const a = 1.054 - c * .021;
                be(o, l, [a, 4.201, f + .183], [a, 4.201, f + 3.317], c === 2 ? r + .58 : r + c * .046, c === 0 ? .016 : .011, c === 1 ? 7692356 : L2, 23, c * .036)
            }
        }(f === 0 || f === -7) && (be(o, l, [1.55, 4.208, f - .193], [5.28, 3.33, f - .43], .339, .016, L2, 19), be(o, l, [1.55, 4.18, f - .193], [5.28, 3.29, f - .48], .415, .011, fn, 19))
    }
    const u = _0(l, 5.446, 3.226, 4.083, -ot);
    x(u, [
        [0, 0, 0],
        [.028, -.416, .052],
        [.051, -1.114, .193],
        [.302, -1.39, .247],
        [.545, -1.22, .19],
        [.62, -.896, .155],
        [.646, -.246, .063],
        [.702, 0, 0]
    ], .016, 28), x(u, [
        [.016, 0, 0],
        [.055, -.49, .032],
        [.196, -.98, .135],
        [.207, -1.11, .168],
        [.122, -1.36, .282]
    ], .012, 17)
}

function w7(n, o) {
    const {
        rod: t,
        box: s,
        sign: x,
        pipe: i,
        block: l,
        rng: u
    } = o, f = u(7348), e = _0(n, 5.5, 1.516, 8.981, -ot);
    e.name = "Fuse cupboard", l(5.36, 8.981, .294, .837), s(e, "rust", 15254945, 0, 0, .044, .795, 1.197, .088), s(e, "iron", 6120542, 0, 0, .083, .731, 1.138, .056);
    for (const b of [-1, 1]) s(e, "iron", $n, .391 * b, 0, .16, .026, 1.203, .239), s(e, "iron", 12038030, 0, b * .585, .167, .787, .038, .213), s(e, "rust", 13283216, .378 * b, 0, .27, .057, 1.187, .018), s(e, "iron", 7304041, 0, b * .569, .27, .698, .04, .019), s(e, "iron", 12038300, b * .339, 0, .137, .031, 1.085, .06);
    for (const [b, h] of [-.24, -.064, .053, .213].entries()) {
        const m = b < 2 ? .031 : .018;
        t(e, "iron", b === 2 ? 10979941 : 12761499, [h, .574, .117], [h, 1.686, .117], m, 10);
        for (const g of [.619, 1.014, 1.571]) t(e, "rust", O0, [h, g - .029, .117], [h, g + .03, .117], m + .011, 10);
        const w = _0(e, h, .563, .141);
        for (let g = 0; g < 4; g++) {
            const y = (g - 1.5) * .014,
                z = (h > 0 ? .307 : -.308) - h + y;
            i(w, [
                [y, .031, 0],
                [y, -.057, 0],
                [y * 2, -.067 - .018 * g, .033],
                [z, -.122 - .012 * g, .022],
                [z, -.16 - .028 * g, .014],
                [z + y * .6, -.291, .021]
            ], .005, 11, 5, "plastic", x2[(g + b) % 5])
        }
    }
    for (const b of [-.341, .341]) t(e, "iron", 6378819, [b, -.59, .131], [b, -1.132, .131], .027, 8), t(e, "metal", 7627335, [b, -.663, .131], [b, -.582, .131], .041, 6), s(e, "rust", O0, b, -.906, .07, .092, .032, .17);
    for (const [b, h] of [.282, .022, -.235].entries()) {
        s(e, "iron", 11909284, 0, h, .151, .669, .094, .063);
        for (const m of [-1, 1]) s(e, "metal", 6774870, 0, h + .045 * m, .18, .662, .01, .025), t(e, "metal", ft, [m * .304, h, .174], [m * .304, h, .191], .014, 6);
        for (let m = 0; m < 6; m++) {
            const w = (m - 2.5) * .091,
                g = _0(e, w, h, .177),
                y = m === 2 && b === 1 || m === 4 && b === 2,
                M = y || m === 3 && b === 1 || m + b === 0,
                z = M ? 8221787 : [12959654, 12498581, 12627342, 11772809][(m + 2 * b) % 4];
            s(g, "plastic", z, 0, 0, 0, .081, .109, .054), t(g, "iron", 5194808, [0, 0, .018], [0, 0, .04], .035, 12), M ? (t(g, "matte", 2169877, [0, 0, .038], [0, 0, .042], .027, 10), t(g, "metal", ft, [0, 0, .04], [0, 0, .047], .012, 8)) : (t(g, "plastic", z, [0, 0, .036], [0, 0, .068], .031, 10), t(g, "plastic", 13747363, [0, 0, .065], [0, 0, .074], .025, 10), t(g, "metal", 6773317, [0, 0, .072], [0, 0, .076], .014, 9), t(g, "gloss", m % 3 ? 8935224 : 10266770, [0, 0, .073], [0, 0, .077], .008, 8));
            for (const v of [-1, 1]) {
                const A = y && v < 0,
                    j = f() * .035 - .017,
                    S = A ? .32 + f() * .14 : .126,
                    T = [A ? .062 : j, v * S, A ? .202 : -.043];
                i(g, [
                    [0, v * .04, .008],
                    [j, v * .077, .026],
                    [.008, v * .098, .034],
                    [j + (A ? -.031 : 0), v * S * .882, A ? .165 : -.019], T
                ], .0054, 9, 5, "plastic", x2[(m + b + v + 5) % 5]), A && t(g, "metal", ft, T, [T[0] + .015, T[1] - .031, T[2] + .004], .003, 5)
            }
        }
        s(e, "iron", 7761241, 0, h - .095, .232, .553, .052, .013);
        for (const m of [-1, 1]) s(e, "iron", 8485225, m * .255, h - .067, .2, .019, .074, .072), t(e, "metal", ft, [m * .255, h - .095, .234], [m * .255, h - .095, .245], .006, 6);
        b === 2 ? x(e, _n(7), -.104, h - .095, .24, .166, .054).rotation.z = .023 : x(e, [1248, 864 + 80 * b, 448, 80], 0, h - .095, .24, .544, .05)
    }
    for (let b = 0; b < 13; b++) {
        const h = (b - 6) * .031,
            m = -.69 - f() * .77,
            w = h + .133 - f() * .26,
            g = b % 3 !== 0,
            y = .18 * f() - .095,
            M = [w, m, .325 + f() * .216],
            z = [b < 6 ? -.311 : .311, -.424, .169];
        i(e, [
            [h, -.351, .141],
            [h, -.438, .212],
            [h + y, -.487, .301],
            [h + .056, -.553, .379], g ? [w - .025, (m - .55) / 2, .436 + y] : [z[0], -.501, .308], g ? M : z
        ], .005 + f() * .003, 18, 5, "plastic", x2[b * 3 % 5]), g && t(e, "metal", 11171148, M, [M[0] - .008, M[1] - .043, M[2] + .009], .0036, 6)
    }
    const r = -1.24,
        c = .786,
        a = _0(e, -.397, 0, .282, r),
        d = _0(a, c / 2, 0, 0);
    l(5.5 - .282 + Math.sin(r) * c / 2, 8.981 - .397 + Math.cos(r) * c / 2, c, .079, r - ot), s(d, "iron", 11645598, 0, 0, 0, c, 1.19, .041), x(d, [0, 0, 704, 1024], 0, 0, .0218, c - .003, 1.187), s(d, "rust", 8943198, .06, -.042, .029, .394, .326, .014), x(d, r7, .06, -.042, .037, .39, .322), x(d, Ee(0), .04, .305, .023, .383, .067), x(d, [1248, 640, 448, 224], -.192, -.306, .023, .211, .105);
    for (const b of [.414, -.497])
        for (let h = 0; h < 4; h++) s(d, "matte", 3619890, .046, b + h * .024, .023, .334, .014, .003), s(d, "iron", $n, .046, b + .006 + h * .024, .029, .343, .012, .02).rotation.x = .387;
    for (const b of [-1, 1]) {
        t(d, "rust", O0, [-.39, b * .392 - .084, 0], [-.39, b * .392 + .084, 0], .022, 10);
        for (const h of [-1, 1]) t(d, "metal", 7361080, [.06 + b * .175, -.042 + h * .142, .035], [.06 + b * .175, -.042 + h * .142, .044], .009, 6)
    }
    t(d, "iron", 6708046, [.323, .044, -.061], [.323, .044, .063], .035, 12), s(d, "metal", 5460808, .313, -.05, .061, .039, .224, .022).rotation.z = -.088;
    const p = _0(d, .057, .127, -.025, O1);
    p.rotation.z = .067, s(p, "paper", c7, 0, 0, 0, .24, .342, .003), x(p, [1248, 0, 448, 640], 0, 0, .002, .239, .341), s(p, "rust", O0, 0, .154, .009, .073, .04, .017);
    for (const b of [-1, 1]) s(p, "paper", 12101237, .087 * b, -.141, .003, .018, .062, .001).rotation.z = b * .62
}

function y7(n, o) {
    const {
        box: t,
        rod: s,
        pipe: x,
        ring: i,
        sign: l,
        dial: u,
        block: f
    } = o, e = _0(n, 5.5, 1.53, 10.36, -ot);
    e.name = "Incoming power", f(5.35, 10.36, .322, .534), t(e, "rust", 12103582, 0, 0, .091, .448, .846, .19), t(e, "iron", $n, 0, 0, .199, .462, .861, .063), t(e, "iron", 7830384, 0, -.131, .239, .368, .249, .022), u(e, 0, .113, .244, 1), l(e, [1248, 640, 448, 224], 0, .311, .233, .231, .113), l(e, _n(0), 0, -.343, .233, .235, .085).rotation.z = .046;
    for (const a of [-1, 1]) {
        for (const d of [-1, 1]) s(e, "metal", ft, [a * .198, d * .396, .225], [a * .198, d * .396, .237], .013, 6);
        s(e, "iron", O0, [.115 * a, .393, .123], [.115 * a, 1.677, .123], .035, 10), s(e, "rust", O0, [.115 * a, .406, .123], [.115 * a, .482, .123], .049, 8)
    }
    s(e, "iron", fn, [0, -.122, .245], [0, -.122, .302], .069, 16);
    const r = _0(e, 0, -.122, .292);
    r.rotation.z = -.467, t(r, "plastic", 4799282, 0, -.051, .022, .042, .193, .042), s(r, "plastic", 7548702, [0, -.137, .006], [0, -.137, .105], .031, 10);
    const c = _0(n, 4.165, 0, 9.75, 0);
    c.name = "Machine outlets", f(4.204, 9.866, 1.53, .237);
    for (let a = 0; a < 3; a++) {
        const d = [.535, .062, -.611][a],
            p = [1.49, 1.484, 1.331][a],
            b = 2.895 + a * .136;
        s(c, "iron", 11644048, [d, p, .092], [d, b, .092], .021, 10), s(c, "iron", 11446940, [d, b, .092], [-1.28, b, .092], .022, 10);
        for (const m of [-1.137, -.722]) t(c, "iron", 9207919, m, b, .063, .039, .08, .134);
        a > 0 && x(c, [
            [-1.28, b, .092],
            [-1.295, b, .092],
            [-1.317, b, .082],
            [-1.326, b, .055],
            [-1.326, b, -.021]
        ], .022, 9, 8, "iron", O0);
        for (const m of [p + .25, 2.351, b - .043]) t(c, "rust", O0, d, m, .069, .083, .036, .142);
        t(c, "iron", a === 1 ? $n : O0, d, b, .094, .167, .13, .115), t(c, "rust", 12954769, d, b, .158, .17, .134, .016), t(c, "rust", O0, d, p, .053, .253, .313, .113), t(c, "iron", a === 0 ? 12696223 : $n, d, p, .132, .264, .307, .077);
        for (const m of [-1, 1]) s(c, "metal", ft, [d + .106 * m, p + .126, .159], [d + .106 * m, p + .126, .179], .012, 6);
        const h = _0(c, d, p - .049, .157);
        if (h.rotation.x = .355, s(h, "iron", fn, [0, 0, 0], [0, 0, .103], .073, 14), i(h, 0, 0, .104, .063, .008, "iron", 10852484, 14), a === 2) s(h, "plastic", 4078900, [0, 0, .089], [0, 0, .17], .049, 10), x(h, [
            [0, 0, .167],
            [-.003, -.068, .252],
            [.056, -.39, .319],
            [.012, -.816, .541],
            [-.023, -1.06, .617]
        ], .014, 20, 7);
        else {
            s(h, "matte", 1972759, [0, 0, .089], [0, 0, .104], .056, 12);
            for (let m = 0; m < 4; m++) s(h, "metal", ft, [.032 * Math.sin(ot * m), .032 * Math.cos(ot * m), .089], [.032 * Math.sin(ot * m), .032 * Math.cos(ot * m), .124], .006, 6)
        }
        l(c, a === 0 ? Ee(1) : a === 1 ? Ee(2) : _n(0), d, p + .087, .172, .181, a === 2 ? .061 : .038)
    }
    s(e, "iron", O0, [.194, -.155, .111], [.271, -.155, .111], .05, 10);
    for (let a = 0; a < 4; a++) {
        const d = -1.252 - a * .024;
        x(c, [
            [-1.268, 2.895, .092],
            [d, 2.783, .127],
            [d + .186, 2.288, .237 + a * .029],
            [d + .163, 1.943, .273 + a * .041],
            [d + .128, 1.726, .362],
            [d + .189, 1.566, .448],
            [-1.194 - a * .019, 1.411, .466],
            [-1.226, 1.366 + a * .009, .536]
        ], .009, 26, 6, "plastic", x2[a])
    }
}

function r8(n, o) {
    const t = a7(o);
    l7(n, t), m7(n, t), g7(n, t);
    const s = _0(n, 0, 0, -24.6);
    w7(s, {
        ...t,
        block: (i, l, u, f, e) => o.block(i, l - 24.6, u, f, e)
    });
    const x = _0(n, 0, 0, -27.25);
    y7(x, {
        ...t,
        block: (i, l, u, f, e) => o.block(i, l - 27.25, u, f, e)
    })
}
export {
    Y7 as $, Ic as A, rn as B, Rn as C, xn as D, lt as E, qa as F, ns as G, q3 as H, L3 as I, nn as J, V7 as K, I7 as L, M4 as M, E7 as N, C3 as O, N7 as P, W7 as Q, Er as R, S7 as S, Z3 as T, g2 as U, fo as V, me as W, Zn as X, R3 as Y, L7 as Z, _e as _, z4 as a, P7 as a0, Z7 as a1, $7 as a2, X7 as a3, W3 as a4, k7 as a5, _o as a6, N4 as a7, Ps as a8, Ae as a9, T7 as aA, D7 as aB, Z4 as aa, W4 as ab, _4 as ac, C4 as ad, _7 as ae, j7 as af, s8 as ag, Q7 as ah, H7 as ai, K7 as aj, G7 as ak, t8 as al, o8 as am, r8 as an, e8 as ao, n8 as ap, O7 as aq, J7 as ar, c8 as as, B7 as at, q7 as au, Q2 as av, C7 as aw, F7 as ax, U7 as ay, R7 as az, c4 as b, Bn as c, Gr as d, He as e, E3 as f, w1 as g, Be as h, D0 as i, m0 as j, mt as k, x0 as l, H5 as m, Q0 as n, qt as o, Q5 as p, f1 as q, Nn as r, ys as s, z1 as t, ko as u, Ln as v, ha as w, ao as x, gt as y, uo as z
};