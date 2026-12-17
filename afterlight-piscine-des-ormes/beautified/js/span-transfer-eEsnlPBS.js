const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./load-CSCIEYIz.js", "./pool-Bq9Pi5Nt.js", "./acoustics-Dt6aS7Gy.js", "./textiles-C-hr_vtY.js", "./teaching-D_acCtQJ.js"]))) => i.map(i => d[i]);
import {
    _ as Kt,
    s as tr,
    au as er,
    r as rr,
    $ as nr,
    a3 as or,
    I as ar,
    J as ir,
    at as sr
} from "./pool-Bq9Pi5Nt.js";
import {
    h as At,
    g as kt,
    t as Ut,
    u as St,
    v as cr,
    w as lr,
    f as de
} from "./acoustics-Dt6aS7Gy.js";
import {
    W as Ae,
    R as ke,
    x as lt,
    V as K,
    au as fr,
    as as ge,
    a as ft,
    w as Ht,
    ab as Zt,
    aW as ur,
    ac as hr,
    aT as dr,
    aQ as gr,
    aX as mr,
    e as pr,
    D as wr,
    J as yr,
    G as Ct,
    g as br,
    c as me
} from "./geometry-DDkuJxGa.js";
import "./engine-DGWLjpSb.js";
import {
    a1 as xr
} from "./teaching-D_acCtQJ.js";
const Gt = 32,
    vr = [{
        name: "ramp",
        from: 1,
        to: 2,
        x: -2.885,
        y: 0,
        z: -31.84,
        dir: -1,
        w: 1.52,
        h: 2.4,
        span: 1.32,
        top: 2.5,
        length: 10.1
    }, {
        name: "filters",
        from: 2,
        to: 1,
        x: -2.885,
        y: 0,
        z: -31.837,
        dir: 1,
        w: 1.56,
        h: 2.44,
        span: 1.27,
        top: 2.92,
        length: 5.1
    }, {
        name: "theatre",
        from: 2,
        to: 4,
        x: 7.3,
        y: -2.69,
        z: -90.5,
        dir: -1,
        w: 2.36,
        h: 2.39,
        span: 1.15,
        top: 2.28,
        length: 10.5
    }, {
        name: "gallery",
        from: 4,
        to: 2,
        x: 7.3,
        y: -2.69,
        z: -90.5,
        dir: 1,
        w: 2.36,
        h: 2.39,
        span: 1.15,
        top: 2.28,
        length: 22.3
    }, {
        name: "nightDoor",
        from: Gt,
        to: 16,
        x: At.x,
        y: 0,
        z: At.z,
        dir: -1,
        w: At.width + .016,
        h: At.height + .01,
        span: 1.16,
        top: 2.76,
        length: 5.4
    }, {
        name: "shoreDoor",
        from: Gt,
        to: 8,
        x: kt.x,
        y: 0,
        z: kt.z,
        dir: 1,
        w: kt.width + .016,
        h: kt.height + .01,
        span: 2.04,
        top: 3.37,
        length: 24.7
    }, {
        name: "storm",
        from: 4,
        to: 8,
        x: 27.315,
        y: 0,
        z: -157.1,
        dir: -1,
        w: 2.47,
        h: 2.69,
        span: 1.215,
        top: 2.57,
        length: 8.38
    }],
    pe = {
        ramp: "7a640ea12c8b",
        filters: "746aeb106b18",
        theatre: "db79b4e30cd8",
        gallery: "0067adee06d3",
        storm: "db40beccb44b",
        nightDoor: "a8087bf5984d",
        shoreDoor: "0a8b144676a2"
    },
    Mr = 1095517185,
    jt = 65536;

function Ar(t) {
    const e = t instanceof Uint8Array ? t : new Uint8Array(t);
    if (e.length < 4) return e;
    const r = new DataView(e.buffer, e.byteOffset, e.byteLength);
    if (r.getUint32(0) !== Mr) return e;
    if (e.length <= 8 || e.length % 4 || r.getUint32(4, !0) !== e.length - 8) throw Error("Incorrect lighting field length");
    const n = e.subarray(8),
        o = new Uint8Array(Math.min(jt, n.length));
    for (let a = 0; a < n.length; a += jt) {
        const c = Math.min(jt, n.length - a) / 4;
        o.set(n.subarray(a, a + 4 * c));
        let s = 0,
            l = 0,
            i = 0,
            f = 0;
        for (let h = 0, u = a; h < c; h++, u += 4) s += o[h], l += o[h + c], i += o[h + 2 * c], f += o[h + 3 * c], n[u] = s + l, n[u + 1] = l, n[u + 2] = i + l, n[u + 3] = f
    }
    return n
}
const qt = Float32Array.from({
    length: 256
}, (t, e) => (2 ** (e * 10 / 255) - 1) / 64);

function nt(t, e) {
    return .2126 * qt[t[e]] + .7152 * qt[t[e + 1]] + .0722 * qt[t[e + 2]]
}
const Ot = t => Math.min(255, Math.max(1, Math.round(t) + 128));

function kr(t) {
    const {
        image: e,
        userData: r
    } = t;
    if (r.signedDirection) return t;
    const {
        data: n,
        width: o,
        height: a,
        depth: c
    } = e, s = 2 * o, l = s * a, i = l * c;
    for (let f = 0; f < i; f += 2 * l)
        for (let h = f; h < f + l; h += 2 * s)
            for (let u = h; u < h + s; u += 4) {
                const y = u + s + l,
                    g = nt(n, u) - nt(n, u + s),
                    p = nt(n, u + l) - nt(n, y),
                    d = nt(n, u + i) - nt(n, u + s + i),
                    x = 4 * nt(n, u + l + i),
                    w = 127 / Math.sqrt(Math.max(4e-6, x * x, g * g + p * p + d * d));
                n[u + 3] = n[u + s + 3] = n[y], n[y + 3] = n[y + 1], n[u + i + 3] = n[u + s + i + 3] = n[y + 2], n[y] = Ot(g * w), n[y + 1] = Ot(p * w), n[y + 2] = Ot(d * w)
            }
    return r.signedDirection = !0, t
}

function zr(t) {
    let e = 0;
    return new ReadableStream({
        pull(r) {
            if (e >= t.length) {
                r.close();
                return
            }
            r.enqueue(t.subarray(e, e + 65536)), e += 65536
        }
    })
}
async function Er(t, e, r = "./light/", n) {
    const o = await fetch(r + e + ".bin.gz" + t, {
        signal: n
    });
    return Ur(o, e)
}
async function Ur(t, e) {
    if (!t.ok) throw Error("Missing lighting field " + e);
    let r = await t.arrayBuffer();
    const n = new Uint8Array(r);
    if (n[0] === 31 && n[1] === 139) {
        let o;
        if (typeof DecompressionStream == "function") try {
            o = new DecompressionStream("gzip")
        } catch {}
        const a = new DataView(r).getUint32(n.length - 4, !0);
        if (!a || a > 96 * 1024 * 1024) throw Error("Invalid compressed field " + e);
        const c = new Uint8Array(a);
        if (o) {
            const s = zr(n).pipeThrough(o).getReader();
            let l = 0;
            try {
                for (;;) {
                    const {
                        value: i,
                        done: f
                    } = await s.read();
                    if (f) break;
                    c.set(i, l), l += i.length
                }
            } finally {
                s.releaseLock()
            }
            if (l !== a) throw Error("Incomplete field " + e)
        } else {
            const {
                gunzipSync: s
            } = await Kt(async () => {
                const {
                    gunzipSync: l
                } = await import("./engine-DGWLjpSb.js").then(i => i.f);
                return {
                    gunzipSync: l
                }
            }, __vite__mapDeps([0, 1]), import.meta.url);
            if (s(n, {
                    out: c
                }).length !== a) throw Error("Incomplete field " + e)
        }
        return c.buffer
    }
    return r
}
async function we({
    version: t,
    file: e,
    folder: r,
    airSize: n,
    raw: o
}, a) {
    const c = await Er(t, e, r, a);
    if (o || e === "rebound" || e === "detail") return {
        data: new Uint8Array(c)
    };
    const s = Ar(c);
    if (n) {
        const [l, i, f] = n.map(h => h * 2);
        if (s.byteLength !== l * i * f * 4) throw Error("Incorrect coastal light volume size");
        kr({
            image: {
                data: s,
                width: l,
                height: i,
                depth: f
            },
            userData: {}
        })
    }
    return {
        data: s
    }
}
const Qt = [81, 21, 97],
    Sr = Qt.reduce((t, e) => 2 * e * t, 4);

function Ir(t) {
    if (t && t.byteLength !== Sr) throw Error("Incorrect coastal light volume size");
    const [e, r, n] = t ? Qt : [1, 1, 1], o = t instanceof Uint8Array ? t : t ? new Uint8Array(t) : new Uint8Array(32), a = new Ae(o, e * 2, r * 2, n * 2);
    return a.name = "Lumière de la baie", a.format = ke, a.minFilter = a.magFilter = lt, a.unpackAlignment = 1, a.needsUpdate = !0, a
}
const Tr = "6f949b8f8bd46a69";

function Br(t, e, r, n) {
    const o = t.index.array,
        {
            position: a,
            normal: c,
            finish: s
        } = t.attributes,
        l = a.count,
        i = new Int32Array(l).fill(-1),
        f = m => {
            for (; i[m] >= 0;) {
                const A = i[m];
                i[A] >= 0 && (i[m] = i[A]), m = A
            }
            return m
        },
        h = (m, A) => {
            m = f(m), A = f(A), m !== A && (i[m] > i[A] && ([m, A] = [A, m]), i[m] += i[A], i[A] = m)
        },
        u = c.array,
        y = (m, A) => Math.abs(u[m] - u[A]) + Math.abs(u[m + 1] - u[A + 1]) + Math.abs(u[m + 2] - u[A + 2]) <= 8;
    for (let m = 0; m < o.length; m += 3) {
        const A = o[m],
            E = o[m + 1],
            T = o[m + 2];
        e[A] || e[E] || e[T] || s.array[4 * A + 2] === 17 || !y(3 * A, 3 * E) || !y(3 * A, 3 * T) || (h(A, E), h(A, T))
    }
    const g = new Set;
    for (let m = 0; m < o.length; m += 3) {
        const A = o[m],
            E = o[m + 1],
            T = o[m + 2];
        if (e[A] || e[E] || e[T]) continue;
        const I = f(A),
            L = f(E),
            U = f(T);
        I === L && L === U || (i[I] < -2 && g.add(I), i[L] < -2 && g.add(L), i[U] < -2 && g.add(U))
    }
    const p = new Map;
    for (let m = 0; m < l; m++) {
        const A = f(m);
        if (i[A] > -3 || g.has(A)) continue;
        let E = p.get(A);
        E || p.set(A, E = []), E.push(m)
    }
    const d = new K,
        x = d.clone(),
        w = d.clone(),
        z = d.clone(),
        b = d.clone(),
        M = d.clone();
    for (const m of p.values()) {
        const A = m[0];
        d.fromBufferAttribute(c, A).normalize(), b.fromBufferAttribute(a, A), Math.abs(d.y) > .9 ? w.set(1, 0, 0) : w.set(0, 1, 0), w.addScaledVector(d, -d.dot(w)).normalize(), z.crossVectors(d, w).normalize();
        let E = 0,
            T = 0,
            I = 0,
            L = 0,
            U = 0;
        for (const F of m) {
            x.fromBufferAttribute(a, F).sub(b), U = Math.max(U, Math.abs(x.dot(d)));
            const _ = x.dot(w),
                R = x.dot(z);
            E = Math.min(_, E), T = Math.max(_, T), I = Math.min(R, I), L = Math.max(R, L)
        }
        if (U > .0017) continue;
        const D = T - E,
            W = L - I;
        M.copy(b).addScaledVector(w, .5 * (E + T)).addScaledVector(z, .5 * (I + L));
        const X = r(M, d, D, W);
        if (!X) continue;
        const N = Math.ceil(X * D) + 1,
            P = Math.ceil(X * W) + 1;
        b.addScaledVector(w, E).addScaledVector(z, I), w.multiplyScalar(D), z.multiplyScalar(W), n.push({
            g: t,
            ids: m,
            w: N,
            h: P,
            custom: !0,
            o: b.toArray(),
            u: w.toArray(),
            v: z.toArray(),
            n: d.toArray()
        })
    }
}
const H = -12.44,
    tt = -4.5,
    pt = -10.23,
    wt = -8.69,
    Tt = 2.2,
    O = (t, e) => Math.abs(t - e) < 1e-4,
    Lr = t => O(t, H) || O(t, tt);

function Dr(t, e, r, n) {
    const {
        position: o,
        normal: a,
        atlasUV: c
    } = t.attributes, s = t.index.array;

    function l(h) {
        const u = e + h * 6;
        return [s[u], s[u + 1], s[u + 2], s[u + 4]]
    }
    let i = 0;

    function f(h, u, y, g = !1) {
        const p = l(i++),
            d = O(o.getZ(h[0]), o.getZ(h[1])) ? 2 : 1;
        for (let x = 0; x < 4; x++) {
            const w = h[x],
                z = h[x ^ d],
                b = h[x ^ 3 - d],
                M = o.getZ(w),
                m = o.getY(w),
                A = ((O(M, H) ? u : y) - M) / (o.getZ(z) - M),
                E = g && m < Tt ? (Tt - m) / (o.getY(b) - m) : 0;
            n.push({
                dst: p[x],
                i: w,
                j: z,
                k: b,
                s: A,
                t: E,
                chart: !!c?.getX(w)
            })
        }
    }
    for (let h = 0; h < 6; h++) {
        const u = l(h),
            y = u[0],
            g = a.getX(y);
        (r ? Math.abs(g) < .9 : g < .9 && Math.abs(a.getY(y)) < .9) || (f(u, H, pt), f(u, wt, tt), r && f(u, pt, wt, !0))
    }
}

function $t(t, e, r = !1) {
    if (!t) return;
    const n = [];
    for (const {
            i: a,
            j: c,
            k: s,
            s: l,
            t: i,
            chart: f
        }
        of e) {
        const h = u => {
            const y = u(a);
            return y + (u(c) - y) * l + (u(s) - y) * i
        };
        if (r && f) {
            const u = Math.round(255 * h(g => 256 * t.getX(g) + t.getY(g))),
                y = Math.round(255 * h(g => 256 * t.getZ(g) + t.getW(g)));
            n.push((u >> 8) / 255, (u & 255) / 255, (y >> 8) / 255, (y & 255) / 255)
        } else n.push(h(u => t.getX(u)), h(u => t.getY(u))), t.itemSize >= 3 && n.push(h(u => t.getZ(u))), t.itemSize === 4 && n.push(h(u => t.getW(u)))
    }
    let o = 0;
    for (const {
            dst: a
        }
        of e) t.itemSize === 2 ? t.setXY(a, n[o++], n[o++]) : t.itemSize === 3 ? t.setXYZ(a, n[o++], n[o++], n[o++]) : t.setXYZW(a, n[o++], n[o++], n[o++], n[o++])
}

function ze(t) {
    const {
        localLight: e,
        localBounce: r
    } = t.geometry.attributes;
    $t(e, t.exitCuts, !0), $t(r, t.exitCuts), delete t.exitCuts
}

function Vr(t) {
    const e = t.geometry,
        {
            position: r,
            normal: n,
            uv: o,
            atlasUV: a,
            extent: c
        } = e.attributes,
        {
            min: s,
            max: l
        } = e.boundingBox;
    if (s.x > -15.39 || s.y > 2.65 || l.z < -10.53 || s.z > -8.26) return;
    const i = t.map,
        f = i === "/surface/iron.webp",
        h = i === "/nocturne/hall-signs.webp",
        u = i === "/art/graf-sprays.webp",
        y = !i || f || i === "/theatre/house-oxide.webp" || i === "/nocturne/diner-nickel.webp",
        g = !i || i === "/surface/damaged.webp" || i === "/surface/tile.webp" || i === "/surface/paint.webp",
        p = [],
        d = e.index.array;
    if (g)
        for (let w = 0; w <= d.length - 36; w += 6) {
            const z = d[w];
            if (r.getX(z) > -15.559 || !Lr(r.getZ(z))) continue;
            const b = O(r.getX(z), -15.59) && O(r.getY(z), 3.1);
            !b && r.getY(z) > 1.28 || O(r.getZ(d[w + 6]), H + tt - r.getZ(z)) && (Dr(e, w, b, p), w += 30)
        }
    if (p.length) {
        for (const w of [r, n, o, a, c]) $t(w, p);
        t.exitCuts = p, e.attributes.localLight && ze(t)
    }
    if (!(h || u || y)) return;
    let x = !1;
    for (let w = 0; w < r.count; w++) {
        const z = r.array[3 * w];
        if (z > -15.39 || z < -15.59) continue;
        const b = r.array[3 * w + 1],
            M = r.array[3 * w + 2];
        if (!(b < 1)) {
            if (h) {
                if (!O(M, -9.8275)) continue;
                r.setZ(w, -8.64)
            } else if (u) O(z, -15.572) ? r.setXYZ(w, z, b - .345, -11.28 + (M + 9.366) * .63) : r.setZ(w, -8.17 + (M + 8.456) * .81);
            else if (M > -10.53 && M < -8.26 && (b < 2.53 || f && Math.abs(M + 8.284) < .015)) r.setZ(w, M - (M > -9.04 ? 2.29 : 1.81));
            else continue;
            s.y = Math.min(s.y, r.getY(w)), s.z = Math.min(s.z, r.getZ(w)), l.z = Math.max(l.z, r.getZ(w)), x = !0
        }
    }
    x && e.boundingBox.getBoundingSphere(e.boundingSphere)
}

function Vn(t) {
    const {
        blockers: e,
        lighting: {
            solids: r
        }
    } = t, n = e.findIndex(c => O(c.x, Ut - 15.67) && O(c.z, St + (H + tt) / 2) && O(c.depth, tt - H));
    if (n < 0) return t;
    for (const c of t.batches) c.part === "flipper" && Vr(c);
    const o = e[n],
        a = (c, s) => ({
            ...o,
            z: St + (c + s) / 2,
            depth: s - c
        });
    e.splice(n, 1, a(H, pt), a(wt, tt));
    for (let c = r.length - 1; c >= 0; c--) {
        const {
            o: s,
            u: l,
            v: i
        } = r[c];
        if (s[0] < Ut - 15.751 || s[0] > Ut - 15.55 || !O(Math.abs(i[2]), tt - H) || !l[1]) continue;
        const f = (h, u, y = l[1]) => ({
            o: [s[0], s[1], St + h],
            u: [0, y, 0],
            v: [0, 0, u - h]
        });
        r.splice(c, 1, f(H, pt), f(wt, tt)), s[1] > Tt && r.push(f(pt, wt, Tt - s[1]))
    }
    return t
}
const Pr = [.336, .197, -1],
    Fr = 2048,
    Ee = t => !t.transparent && !t.dynamic,
    Nr = [
        [-7.82, 1, 14.15],
        [-7.87, 1.15, 8.52],
        [-7.83, 1.1, 2.1],
        [-7.82, 1.16, -3.22],
        [-7.77, 1.12, -9.61],
        [-7.62, 1.05, -14.5],
        [-12.48, 1.21, 8.95],
        [-12.68, 1.26, 5.25],
        [-12.65, 1.37, 1.56],
        [-12.72, 1.21, -2.14],
        [-13.82, 1.36, -9.83],
        [-12.48, 1.32, -5.78],
        [1.32, 1.12, 14.58],
        [7.89, 1.28, 12.37],
        [8.29, 1.26, 4.78],
        [8.11, 1.21, -4.75],
        [8.21, 1.31, -13.6],
        [1.18, 1, -14.04],
        [-8.3, 1.43, 18.86],
        [0, 3.2, 0]
    ];

function ye(t, e, r, n) {
    const o = r * n;
    return Math.min(r, n) < .074 || o < .045 || t.y < -3.27 || t.y > 11.45 || t.x < -16.01 || t.x > 11.05 || t.z < -16.85 || t.z > 21.59 || e.y < -.93 && t.y < -.022 || t.y > 3.64 && e.y > .88 ? 0 : t.y < -.14 || t.y > 5.46 ? 9 : t.x < -10.56 && t.y < 3.19 || t.z > 16.33 ? o > .21 ? 36 : 31 : e.y > .79 && t.y < 2.8 ? 35 : t.y > 3.14 && t.x > -9.83 ? 13 : 23
}

function Pn(t, e = {}) {
    const r = e.density ?? ye,
        n = e.x ?? Ut,
        o = e.z ?? St;
    let a = 2166136261,
        c = 0;
    const s = b => {
            a = Math.imul(a ^ b, 16777619) >>> 0
        },
        l = [],
        i = [],
        f = new K,
        h = f.clone(),
        u = f.clone(),
        y = f.clone(),
        g = f.clone(),
        p = f.clone();
    for (const b of [...Pr, ...(e.probes ?? Nr).flat(), 5]) s(Math.round(b * 1e5));
    for (const b of t) {
        if (!Ee(b)) continue;
        const M = b.geometry,
            m = M.index.array,
            {
                position: A,
                normal: E,
                finish: T
            } = M.attributes;
        c += A.count, s(m.length), s(A.count);
        for (let U = 0; U < m.length; U += 67) s(m[U]);
        for (let U = 0; U < A.array.length; U += 109) s(Math.round(A.array[U] * 100));
        for (let U = 0; U < T.array.length; U += 71) s(T.array[U]);
        for (const U of b.map || "") s(U.charCodeAt(0));
        const I = new Uint16Array(A.count),
            L = new Uint8Array(A.count);
        for (const U of m) I[U]++;
        for (let U = 0; U < m.length - 3; U += 3) {
            const D = m[U],
                W = m[U + 1],
                X = m[U + 2];
            if (I[D] + I[W] + I[X] !== 5) continue;
            const N = I[D] === 1 ? D : I[W] === 1 ? W : X,
                P = N === D ? W : N === W ? X : D,
                F = N === D ? X : N === W ? D : W,
                _ = m[U + 3],
                R = m[U + 4],
                C = m[U + 5];
            if (_ !== P && R !== P && C !== P || _ !== F && R !== F && C !== F) continue;
            const ut = _ !== P && _ !== F ? _ : R !== P && R !== F ? R : C;
            if (I[ut] !== 1 || I[P] !== 2 || I[F] !== 2 || (U += 3, T.array[4 * N + 2] === 17)) continue;
            f.fromBufferAttribute(A, N), h.fromBufferAttribute(A, P).sub(f), u.fromBufferAttribute(A, F).sub(f);
            const Q = h.lengthSq(),
                Y = u.lengthSq();
            if (Q < .0054 || Y < .0054 || Q * Y < .002 || Math.abs(h.dot(u)) > .002 * Math.sqrt(Q * Y) || (y.fromBufferAttribute(A, ut).sub(f).sub(h).sub(u), y.lengthSq() > 1e-6)) continue;
            p.copy(f).addScaledVector(h, .5).addScaledVector(u, .5), g.fromBufferAttribute(E, N).normalize();
            const ht = (b.cut ? .38 : 1) * r(p, g, Math.sqrt(Q), Math.sqrt(Y));
            if (!ht) continue;
            const J = Math.ceil(ht * Math.sqrt(Q)) + 1,
                yt = Math.ceil(ht * Math.sqrt(Y)) + 1,
                at = {
                    g: M,
                    ids: [N, P, F, ut],
                    w: J,
                    h: yt,
                    o: f.toArray(),
                    u: h.toArray(),
                    v: u.toArray(),
                    n: g.toArray()
                };
            l.push(at);
            for (const Vt of at.ids) L[Vt] = 1;
            b.shadow && !b.cut && Q * Y > .014 && i.push({
                o: [f.x + n, f.y, f.z + o],
                u: at.u,
                v: at.v
            })
        }
        b.cut || Br(M, L, ye, l)
    }
    l.sort((b, M) => M.h - b.h || M.w - b.w);
    const d = e.width ?? Fr,
        x = new Uint16Array(d);
    let w = 0,
        z = 0;
    for (const b of l) {
        if (b.w > d) throw Error("Oversize night light receiver");
        let M = 1 / 0,
            m = 0;
        for (let A = 0; A <= d - b.w;) {
            let E = 0,
                T = A;
            for (let I = A; I < A + b.w && (x[I] >= E && (T = I, E = x[I]), !(E >= M)); I++);
            if (E < M && (M = E, m = A), !M) break;
            A = T + 1
        }
        b.x = m, b.y = M, x.fill(M + b.h, m, m + b.w), w = Math.max(w, M + b.h), z += b.w * b.h, s(b.w * 1907 + b.h), s(b.x * 1907 + b.y)
    }
    if (w = Math.ceil(w / 8) * 8, w > 4096) throw Error("Night light atlas exceeds 4k");
    for (const b of l) {
        const M = b.g;
        if (M.attributes.atlasUV || M.setAttribute("atlasUV", new ft(new Uint16Array(M.attributes.position.count * 2), 2, !0)), b.custom) {
            f.fromArray(b.o), h.fromArray(b.u), u.fromArray(b.v), h.divideScalar(h.lengthSq()), u.divideScalar(u.lengthSq());
            for (const m of b.ids) y.fromBufferAttribute(M.attributes.position, m).sub(f), M.attributes.atlasUV.setXY(m, (b.x + .548 + y.dot(h) * (b.w - 1.096)) / (d * 2), (b.y + .548 + y.dot(u) * (b.h - 1.096)) / w)
        } else
            for (let m = 0; m < 4; m++) M.attributes.atlasUV.setXY(b.ids[m], (b.x + .548 + m % 2 * (b.w - 1.096)) / (d * 2), (b.y + .548 + (m >> 1) * (b.h - 1.096)) / w);
        delete b.g, delete b.ids
    }
    return {
        charts: l,
        solids: i,
        signature: a,
        width: d * 2,
        height: w,
        vertices: c,
        points: z
    }
}

function Wr(t, e, {
    owned: r = !1
} = {}) {
    if (e.length !== t.lighting.vertices * 8) throw Error("Night vertex count changed");
    let n = 0;
    for (const o of t.batches)
        if (Ee(o)) {
            const a = o.geometry,
                c = n + 8 * a.attributes.position.count,
                s = e.subarray(n, c),
                l = new fr(o.exitCuts && !r ? new Uint8Array(s) : s, 8);
            a.setAttribute("localLight", new ge(l, 4, 0, !0)), a.setAttribute("localBounce", new ge(l, 4, 4, !0)), o.exitCuts && ze(o), n = c
        }
}
const Rr = [21.146, 2.283, -11.762, .128, .531, .293, .123, 1, 3.98],
    Cr = [-1.383, 2.322, 12.673, .094, .116, .032, .006, 0, 2.725],
    jr = [
        [13.53, 6.884, -23.36, .162, 14.13, 5.417, 1.18, 0, 16],
        [-18.19, 1.923, -24.12, .156, 8.35, 3.16, .728, 0, 11],
        [-7.12, 3.046, 2.81, .211, 4.92, 2.41, .822, 1, 9.5],
        [-13.025, 3.046, 4.012, .211, 3.71, 1.746, .617, 1, 8.5],
        [6.682, 3.046, 4.733, .211, 1.89, 1.84, 1.503, 1, 8.5],
        [19.68, 3.046, 4.61, .211, 2.22, 2.09, 1.523, 1, 8.5],
        [22.635, 2.29, -10.8335, .09, 1.62, 1.073, .51, 3, 7],
        [21.738, 2.362, -17.65, .135, .729, .328, .092, 0, 4],
        [-.83, 2.403, 18.43, .201, 3.742, 1.68, .487, 1, 7.3],
        [-4.67, 2.403, 12.84, .201, .848, 1.614, 1.49, 1, 6.3],
        [-7.55, 2.403, 9.24, .201, 1.617, .537, .132, 1, 6.9],
        [7.21, 2.423, 8.512, .207, 2.61, 1.429, .693, 1, 6.3],
        [12.473, 2.729, 10.03, .099, 1.523, 2.348, 2.38, 2, 7.2],
        [21.395, 3.71, -9.606, .117, .713, .379, .079, 1, 3.4],
        [17.849, 2.573, -35.308, .178, 1.874, 1.071, .412, 1, 5.46],
        [-.406, 2.638, 6.507, .074, 1.116, .731, .379, 2, 4.52],
        [18.567, 3.731, -21.219, .163, 1.076, 1.363, 1.378, 1, 6.54],
        [-7.982, .488, .313, .108, .225, .094, .028, 0, 2.8],
        [2.468, 2.977, 6.141, .163, .932, .591, .248, 1, 4.163], Rr, Cr, [-17.08, 2.685, -35.46, .26, 4.52, 2.07, .764, 1, 6.45],
        [-18.077, 1.71, -35.825, .108, 1.38, .422, .153, 0, 3.8],
        [-16.083, 1.71, -35.825, .108, 1.38, .422, .153, 0, 3.8]
    ],
    qr = [.464, .144, -1],
    Or = [2.82, 1.483, .762],
    Xr = new Float32Array(jr.flatMap(t => [...t.slice(0, 8), t[8], 0, 0, 0])),
    Yr = 992,
    _r = 2048,
    Zr = [
        [-1.62, 1.42, 18.33],
        [-1.6, 1.4, 13.61],
        [-5.65, 1.26, 13.71],
        [-6.43, 1.26, 9.12],
        [6.41, 1.38, 9.65],
        [9.94, 1.32, 9.42],
        [13.17, 1.45, 9.45],
        [18.428, 1.61, 4.76],
        [-18.77, 1.427, 3.8],
        [-12.38, 1.217, 3.64],
        [-6.64, 1.34, 2.52],
        [.337, 1.38, 3.58],
        [6.51, 1.55, 3.65],
        [12.35, 1.21, 3.75],
        [18.89, 1.41, -2.62],
        [19.85, 1.346, -10.65],
        [17.71, 1.311, -17.01],
        [17.22, 1.551, -23.71],
        [18.47, 1.483, -31.44],
        [19.604, 3.804, -26.45],
        [12.73, 5.51, -24.99],
        [15.43, 5.5, -21.818],
        [-17.46, 1.42, -3.91],
        [-17.62, 1.513, -10.46],
        [-17.846, 1.28, -17.73],
        [-17.504, 1.19, -24.68],
        [-17.976, 1.29, -31.862],
        [-20.86, 1.433, -3.09],
        [-7.3, 1.1, -3.43],
        [8.46, 1.23, -4.689],
        [-7.6, 1.13, -25.13],
        [8.26, 1.14, -25.21]
    ],
    Ue = t => !t.dynamic && !t.transparent,
    Se = Ue;

function Gr(t, e, r, n, o) {
    const a = n * o;
    return Math.min(n, o) < .102 || a < .063 ? 0 : t === "horizon" ? a > 1.3 && Math.min(n, o) > .36 && r.y > -.6 ? 5.1 : 0 : e.y < -.028 && r.y < -.95 || e.y > 10.23 || e.z < -37.5 || e.x < -24.9 || e.x > 24.9 || t === "seafront" && (e.y < -.001 || r.y < .96) ? 0 : e.y > 7.72 || e.y > 3.74 && t === "hotel" ? 7.8 : e.y < -.34 && r.y > .95 ? 7.7 : t === "stormHall" || t === "laundry" ? 26 : t === "tower" && e.y > 4.18 ? 24 : t === "eastFront" && e.z >= -13.2 && e.z <= -8.32 && e.y < 3.12 ? 29 : t === "concession" || t === "lostProperty" ? 23 : r.y < -.71 ? 10 : t === "seafront" ? 32 : a > 84 ? 13 : 16
}

function Fn(t) {
    const e = [],
        r = [],
        n = _r,
        o = new K,
        a = o.clone(),
        c = o.clone(),
        s = o.clone(),
        l = o.clone();
    let i = 0,
        f = 2166136261;
    const h = p => {
        f = Math.imul(f ^ p, 16777619) >>> 0
    };
    h(1096307762);
    for (const p of [...Zr.flat(), ...qr, ...Or, ...Xr]) h(Math.round(p * 1e4));
    for (const p of t) {
        if (!Ue(p)) continue;
        const d = p.geometry,
            {
                position: x,
                normal: w,
                extent: z,
                tint: b,
                finish: M
            } = d.attributes;
        h(x.count), h(d.index.count);
        for (let m = 0; m < x.array.length; m += 43) h(Math.round(x.array[m] * 1e4));
        for (const m of [M, b])
            for (let A = 0; A < m.array.length; A += 93) h(m.array[A]);
        if (Se(p)) {
            i += x.count;
            for (let m = 0; m < x.count;) {
                if (z.getX(m) < 1 || z.getY(m) < 1) {
                    m++;
                    continue
                }
                o.fromBufferAttribute(x, m), a.fromBufferAttribute(x, m + 1).sub(o);
                const A = p.part === "horizon" && z.getX(m) === 1 && z.getY(m) === 1;
                c.fromBufferAttribute(x, m + (A ? 3 : 2)).sub(o), l.copy(o).addScaledVector(a, .5).addScaledVector(c, .5), s.fromBufferAttribute(w, m).normalize();
                const E = Gr(p.part, l, s, a.length(), c.length());
                if (E) {
                    const T = Math.ceil(E * a.length()) + 1,
                        I = Math.ceil(E * c.length()) + 1,
                        L = a.toArray(),
                        U = c.toArray();
                    e.push({
                        s: p,
                        i: m,
                        w: T,
                        h: I,
                        rim: A,
                        o: o.toArray(),
                        u: L,
                        v: U,
                        n: s.toArray()
                    }), p.part !== "horizon" && p.shadow && a.lengthSq() * c.lengthSq() >= .01 && r.push({
                        o: [cr + o.x, o.y, lr + o.z],
                        u: L,
                        v: U
                    })
                }
                m += 4
            }
        }
    }
    e.sort((p, d) => d.h - p.h || d.w - p.w);
    const u = new Uint16Array(n);
    let y = 0,
        g = 0;
    for (const p of e) {
        if (p.w > n) throw Error("Oversize light chart");
        let d = 1 / 0,
            x = 0;
        for (let w = 0; w <= n - p.w;) {
            let z = 0,
                b = w;
            for (let M = w; M < w + p.w && (u[M] >= z && (b = M, z = u[M]), !(z >= d)); M++);
            if (z < d && (d = z, x = w), !d) break;
            w = b + 1
        }
        p.x = x, p.y = d, u.fill(d + p.h, x, x + p.w), y = Math.max(y, d + p.h), g += p.w * p.h, h(p.w * 1907 + p.h), h(p.x * 1907 + p.y)
    }
    if (y += Yr, y > 4096) throw Error("Coast light atlas exceeds 4k");
    for (const p of e) {
        const d = p.s.geometry;
        d.attributes.atlasUV || d.setAttribute("atlasUV", new ft(new Uint16Array(d.attributes.position.count * 2), 2, !0));
        for (let x = 0; x < 4; x++) d.attributes.atlasUV.setXY(p.i + (p.rim && x > 1 ? 5 - x : x), (p.x + .541 + x % 2 * (p.w - 1.082)) / (n * 2), (p.y + .541 + (x >> 1) * (p.h - 1.082)) / y);
        delete p.s, delete p.rim
    }
    return {
        charts: e,
        solids: r,
        signature: f,
        width: n * 2,
        height: y,
        vertices: i,
        points: g
    }
}

function $r(t, e) {
    if (e.length !== t.lighting.vertices * 4) throw Error("Tide pool lighting count changed");
    let r = 0;
    for (const n of t.batches)
        if (Se(n)) {
            const o = n.geometry,
                a = r + 4 * o.attributes.position.count;
            o.setAttribute("fill", new ft(e.subarray(r, a), 4, !0)), r = a
        }
}

function Jr(t = 384) {
    const e = new Uint8Array(4 * t * t),
        r = (n, o, a) => {
            const c = Math.max(0, Math.min(1, (n - o) / (a - o)));
            return c * c * (3 - 2 * c)
        };
    for (let n = 0; n < t; n++)
        for (let o = 0; o < t; o++) {
            const a = (o + .5) * 2 / t - 1,
                c = (n + .5) * 2 / t - 1,
                s = Math.atan2(c, a),
                l = Math.sin(s * 19) * .003 + Math.cos(s * 7) * .006 + .012 * Math.sin(3 * s + .61),
                i = Math.hypot(a, c) * (1 + l),
                f = (n * t + o) * 4,
                h = Math.exp(-((i / .276) ** 3)) * .67 + .23 * Math.exp(-2.44 * i * i),
                u = Math.exp(-(((i - .438 - .005 * Math.sin(s * 4)) / .029) ** 2)),
                y = Math.exp(-(((i - .81 - l) / .051) ** 2)),
                g = (.042 + .016 * Math.cos(21 * i + .2 * Math.cos(s * 7))) * Math.min(1, i * 2),
                p = .986 + .014 * Math.cos(37 * s) * Math.min(1, i * 4),
                d = (.74 * r(1 - i, .025, .395) + .26 * r(1 - i, .104, .184)) * p,
                x = h + g,
                w = [.872 * x + .041 * u + .009 * y, .964 * x + .036 * u + .014 * y, 1.076 * x + .022 * u + .025 * y];
            for (let z = 0; z < 3; z++) e[f + z] = Math.min(255, Math.round(255 * d * w[z]));
            e[f + 3] = 255
        }
    return e
}

function Kr(t, e) {
    if (e && e.byteLength !== 128 * 256 * 4) throw Error("Incorrect shadow ranks");
    if (t.byteLength !== 16384 * 4) throw Error("Incorrect glaze table size");
    const r = Jr(),
        n = new Uint8Array(512 * 384 * 4);
    for (let a = 0; a < 384; a++) n.set(r.subarray(a * 1536, (a + 1) * 1536), a * 2048), a >= 128 && e && n.set(e.subarray((a - 128) * 512, (a - 127) * 512), a * 2048 + 1536), a < 128 && n.set(t.subarray(a * 512, (a + 1) * 512), a * 2048 + 1536);
    const o = new Ht(n, 512, 384);
    return o.magFilter = o.minFilter = lt, o.needsUpdate = !0, o
}
const Hr = {
        size: [119, 41, 151],
        origin: [-17.35, -3.3, -97.42],
        pitch: .45
    },
    Nn = [-.251, .929, -.271],
    Wn = [...[-65.3, -77.1, -88.43].flatMap(t => [-12.02, -3.2, 6.42].map(e => [e, 1.67, t])), [7.23, -1.23, -72.25],
        [7.23, -1.23, -83.3],
        [20.44, 1.43, -72.58],
        [20.44, 1.55, -80.6],
        [-2.885, 1.05, -36.9],
        [-2.8, 1.64, -45.88],
        [-2.57, 1.69, -52.7],
        [16.87, 1.85, -61.9],
        [20.5, 1.64, -52.3],
        [20.5, 1.26, -44.5],
        [20.5, 1.64, -36.66],
        [-17.62, 1.53, -66.8],
        [-17.63, 1.53, -88.2],
        [-3.13, 1.63, -97.68],
        [29.44, 1.63, -76.3],
        [-11.26, 1.81, -47.54]
    ],
    Ie = t => !["gardens", "east", "floats", "littleToys"].includes(t.part),
    Bt = t => !t.transparent && !t.dynamic,
    Xt = 2048,
    Te = t => Bt(t) && t.shadow && (!t.map || !!t.normalMap) && Ie(t),
    Be = t => Bt(t) && (t.part === "gardens" || t.part === "east");

function Qr(t, e, r, n, o) {
    const a = n.length(),
        c = o.length(),
        s = Math.min(a, c);
    if (s < .133 || a * c < .176) return 0;
    const {
        x: l,
        y: i,
        z: f
    } = e;
    if (t === "hall") {
        if (l >= 11.98 && r.x > .5 || l <= -15.98 && r.x < -.5 || f >= -58.03 && r.z > .5 || f <= -95.97 && r.z < -.5 || i < -.135 && r.y < -.5 && (l < 5.24 || l > 11.5 || f < -88 || f > -62) || i > 7.6 && r.y > .4 || i < -2.732 || i > 13.86) return 0;
        if (i > 6) return s < .24 ? 4.6 : 6.5
    } else if (t === "play") {
        if (l >= 27.99 && r.x > .5 || f >= -67.01 && r.z > .5 || f <= -84.99 && r.z < -.5 || r.y < -.5 && i < -.08 || r.y > .2 && i > 5.1) return 0
    } else if (t === "court" || t === "basin") {
        if (l <= 8.01 && r.x < -.5 || l >= 32.99 && r.x > .5 || f <= -56.99 && r.z < -.5 || f >= -32.01 && r.z > .5 || i < -.18 && r.y < -.5 || r.y > .3 && i > 9.52) return 0;
        if (i > 5.7) return 7.3
    } else if (t === "gallery") {
        if (r.y < -.65 && i < -2.72 || r.y > .65 && i > -.29 || l > 9.49 && r.x > .5 || f >= -67.89 && r.z > .5 || f < -88.02 && r.z < -.5) return 0
    } else if (["passage", "changing", "showers", "link"].includes(t) && (r.y < -.5 && i < (t === "passage" ? -.678 : -.06) || r.y > .2 && i > 3.5 || l < -9.78 && r.x < -.5 || l > 5.795 && l < 6 && r.x > .5)) return 0;
    return s < .26 ? 8 : r.y < -.6 && i > 2.9 ? 8.5 : t === "hall" || t === "play" ? 11.5 : 15
}

function Rn(t) {
    const e = [];
    let r = 0,
        n = 0,
        o = 2166136261;
    const a = d => {
            o = Math.imul(o ^ d, 16777619) >>> 0
        },
        c = new K,
        s = new K,
        l = new K,
        i = new K,
        f = new K;
    for (const d of t) {
        const x = d.geometry,
            {
                position: w,
                extent: z,
                normal: b
            } = x.attributes;
        if (Bt(d)) {
            a(w.count), a(x.index.count);
            for (let M = 0; M < w.array.length; M += 97) a(Math.round(w.array[M] * 1e4))
        }
        if (Te(d) && (r += w.count), Be(d) && (n += w.count), !(!Bt(d) || !Ie(d)))
            for (let M = 0; M < w.count;) {
                if (z.getX(M) < 1) {
                    M++;
                    continue
                }
                c.fromBufferAttribute(w, M), s.fromBufferAttribute(w, M + 1).sub(c), l.fromBufferAttribute(w, M + 2).sub(c), i.fromBufferAttribute(b, M).normalize(), f.copy(c).addScaledVector(s, .5).addScaledVector(l, .5);
                const m = Qr(d.part, f, i, s, l);
                if (m) {
                    const A = Math.ceil(m * s.length()) + 1,
                        E = Math.ceil(m * l.length()) + 1;
                    e.push({
                        b: d,
                        i: M,
                        w: A,
                        h: E,
                        o: c.toArray(),
                        u: s.toArray(),
                        v: l.toArray(),
                        n: i.toArray()
                    })
                }
                M += 4
            }
    }
    e.sort((d, x) => x.h - d.h || x.w - d.w);
    let h = 0,
        u = 0,
        y = 0,
        g = 0;
    for (const d of e) h + d.w > Xt && (u += y, h = 0, y = 0), d.x = h, d.y = u, y = Math.max(y, d.h), h += d.w, g += d.w * d.h, a(d.w * 7133 + d.h);
    const p = Math.max(1, y + u);
    for (const {
            b: d,
            i: x,
            w,
            h: z,
            x: b,
            y: M
        }
        of e) {
        const m = d.geometry;
        m.attributes.atlasUV || m.setAttribute("atlasUV", new ft(new Uint16Array(m.attributes.position.count * 2), 2, !0));
        for (let A = 0; A < 4; A++) {
            const E = (b + .528 + A % 2 * (w - 1.056)) / Xt,
                T = (M + .528 + (A >> 1) * (z - 1.056)) / p;
            m.attributes.atlasUV.setXY(x + A, E, T)
        }
    }
    return {
        charts: e,
        signature: o,
        width: Xt,
        height: p,
        vertices: r,
        park: n,
        points: g
    }
}

function tn(t, e) {
    const {
        lighting: r,
        batches: n
    } = t;
    if (e.length !== r.vertices + 4 * r.park) throw Error("Incorrect teaching pool contact asset");
    let o = 0;
    for (const a of n) {
        if (!Te(a)) continue;
        const {
            flags: c
        } = a.geometry.attributes;
        for (let s = 0; s < c.count; s++) c.array[s * 4 + 3] = e[o++]
    }
    for (const a of n) {
        if (!Be(a)) continue;
        const c = o + 4 * a.geometry.attributes.position.count;
        a.geometry.setAttribute("parkLight", new ft(e.subarray(o, c), 4, !0)), o = c
    }
}
const en = {
        size: [100, 42, 158],
        origin: [-14.3, -5.45, -166.1],
        pitch: .49
    },
    Cn = {
        offset: [2, 18, 106],
        size: [96, 11, 50],
        origin: [-45.5, .24, -177.5],
        pitch: [1.05, 1.42, 1.38]
    },
    jn = [-.27, .68, -.68],
    qn = [8.15, 5.75, 3.98],
    On = [
        [7.28, -1.34, -93.6],
        [2.28, -1.27, -105.18],
        [4.43, -1.33, -114.45],
        [-4.26, -1.15, -120.18],
        [4.16, -1.19, -119.98],
        [-4.22, -2.16, -125.92],
        [4.22, -2.16, -125.92],
        [-4.24, -3.39, -132.3],
        [4.21, -3.42, -132.37],
        [11.27, -3.57, -141.27],
        [-.53, -3.46, -155.9],
        [8.46, -3.55, -158.23],
        [4.8, -1.36, -163.2],
        [-9.55, 1.54, -133.33],
        [8.96, 1.53, -133.37],
        [-9.96, 1.57, -144.12],
        [8.42, 1.51, -145.9],
        [-8.51, 1.52, -157.17],
        [7.44, 1.47, -157.12],
        [.2, -2.24, -145.24],
        [17.36, 1.5, -136.21],
        [27.83, 1.52, -136.2],
        [17.71, 1.54, -150.98],
        [26.54, 1.61, -152.8],
        [22.27, 1.52, -143.79]
    ],
    Le = t => !t.dynamic && !t.transparent && t.part !== "sheet",
    De = t => Le(t) && t.shadow && (t.part === "outside" || !t.map || !!t.normalMap || t.repeat);

function rn(t, e, r, n, o) {
    const a = Math.min(n, o);
    return a < .112 || n * o < .155 || t === "outside" || t === "dust" || t === "seats" || e.y < -5.08 || e.y > 14.9 || e.y < -.01 && r.y < -.65 && e.y > -.26 ? 0 : t === "plunge" || t === "jardin" ? r.y > .65 && e.y > 4.5 || r.y < -.9 && e.y < -.09 || e.x < -13 && r.x < 0 || e.z < -160 && r.z < 0 || e.x > 32 && r.x > 0 ? 0 : e.y > 5.5 ? 5.5 : a < .25 ? 7.5 : 10 : t === "house" && (r.y > .68 && e.y > -.3 || e.y < -5.035) ? 0 : t === "tank" ? 9 : r.y < -.62 ? 8 : a < .2 ? 9 : 13
}

function Xn(t) {
    const e = [],
        n = new K,
        o = n.clone(),
        a = n.clone(),
        c = n.clone(),
        s = n.clone();
    let l = 0,
        i = 2166136261;
    const f = d => {
        i = Math.imul(i ^ d, 16777619) >>> 0
    };
    for (const d of t) {
        if (!Le(d)) continue;
        const x = d.geometry,
            {
                position: w,
                normal: z,
                extent: b
            } = x.attributes;
        f(w.count), f(x.index.count);
        for (let M = 0; M < w.array.length; M += 67) f(Math.round(w.array[M] * 1e4));
        De(d) && (l += w.count);
        for (let M = 0; M < w.count;) {
            if (b.getX(M) < 1 || b.getY(M) < 1) {
                M++;
                continue
            }
            n.fromBufferAttribute(w, M), o.fromBufferAttribute(w, M + 1).sub(n), a.fromBufferAttribute(w, M + 2).sub(n), s.copy(n).addScaledVector(o, .5).addScaledVector(a, .5), c.fromBufferAttribute(z, M).normalize();
            const m = rn(d.part, s, c, o.length(), a.length());
            if (m) {
                const A = Math.ceil(m * o.length()) + 1,
                    E = Math.ceil(m * a.length()) + 1;
                e.push({
                    s: d,
                    i: M,
                    w: A,
                    h: E,
                    o: n.toArray(),
                    u: o.toArray(),
                    v: a.toArray(),
                    n: c.toArray()
                })
            }
            M += 4
        }
    }
    e.sort((d, x) => x.h - d.h || x.w - d.w);
    let h = 0,
        u = 0,
        y = 0,
        g = 0;
    for (const d of e) {
        if (d.w > 2048) throw Error("Oversize light chart");
        h + d.w > 2048 && (u += y, y = 0, h = 0), d.x = h, d.y = u, y = Math.max(d.h, y), h += d.w, g += d.w * d.h, f(d.w * 1907 + d.h)
    }
    const p = Math.max(1, u + y);
    for (const d of e) {
        const x = d.s.geometry;
        x.attributes.atlasUV || x.setAttribute("atlasUV", new ft(new Uint16Array(x.attributes.position.count * 2), 2, !0));
        for (let w = 0; w < 4; w++) x.attributes.atlasUV.setXY(d.i + w, (d.x + .541 + w % 2 * (d.w - 1.082)) / 2048, (d.y + .541 + (w >> 1) * (d.h - 1.082)) / p);
        delete d.s
    }
    return {
        charts: e,
        signature: i,
        width: 2048,
        height: p,
        vertices: l,
        points: g
    }
}

function nn(t, e) {
    if (e.length !== t.lighting.vertices) throw Error("Theatre contact count changed");
    let r = 0;
    for (const n of t.batches)
        if (De(n)) {
            const o = n.geometry.attributes.flags;
            for (let a = 3; a < o.array.length; a += 4) o.array[a] = e[r++];
            o.needsUpdate = !0
        }
}
const zt = "afterlight-opening-v1";

function Yn(t, e = Date.now) {
    let r;
    try {
        r = JSON.parse(t?.getItem(zt))
    } catch {}
    const n = r && e() - r.time < 12e4;
    let o = n && r.count || 0;

    function a() {
        try {
            t?.setItem(zt, JSON.stringify({
                count: o + 1,
                time: e()
            }))
        } catch {}
    }

    function c() {
        o = 0;
        try {
            t?.removeItem(zt)
        } catch {}
    }

    function s() {
        try {
            t?.setItem(zt, JSON.stringify({
                count: 1,
                time: e(),
                low: !0
            }))
        } catch {}
    }
    return {
        arm: a,
        clear: c,
        retryLow: s,
        conservative: !!n && r.low === !0,
        blocked: o >= 2
    }
}

function on(t) {
    return /iP(hone|ad|od)/i.test(t.userAgent) || t.platform === "MacIntel" && t.maxTouchPoints > 1
}

function _n(t, e) {
    return e || on(t) || /Android/i.test(t.userAgent)
}

function an() {
    return new Promise(t => {
        const e = setTimeout(() => {
                cancelAnimationFrame(r), t()
            }, 100),
            r = requestAnimationFrame(() => {
                clearTimeout(e), t()
            })
    })
}

function sn(t) {
    for (;;) {
        const e = t.next();
        if (e.done) return e.value
    }
}
async function cn(t, e) {
    let r = performance.now();
    for (;;) {
        e.throwIfAborted();
        const n = t.next();
        if (n.done) return n.value;
        performance.now() - r > 2 && (await an(), r = performance.now())
    }
}
const Ve = "./mobile/textures/",
    It = t => "?v=" + t;
class be extends Error {}
const ln = t => t.endsWith("signs.webp") ? 1024 : t.startsWith("/passage/") ? 640 : 384,
    xe = (t, e) => Ve + t.slice(1) + It(e.hash);

function* fn(t, e) {
    const r = new DataView(e),
        n = r.byteLength / 8;
    if (!Number.isInteger(n) || !n) throw Error("Invalid mobile lighting coordinates");
    let o = 0;
    for (let l = 0; l < n; l++) {
        const i = r.getUint32(l * 8, !0),
            f = r.getUint32(l * 8 + 4, !0);
        if (i <= o || !(i & 65535) || !(i >>> 16) || !(f & 65535) || !(f >>> 16)) throw Error("Corrupt mobile lighting coordinates");
        o = i
    }

    function a(l) {
        let i = 0,
            f = n;
        for (; i < f;) {
            const h = i + f >>> 1,
                u = r.getUint32(8 * h, !0);
            if (u === l) return r.getUint32(8 * h + 4, !0);
            u > l ? f = h : i = h + 1
        }
        throw Error("The mobile light charts do not match these surfaces")
    }
    let c = 0;
    const s = new Set;
    for (const {
            geometry: l
        }
        of t) {
        const i = l.attributes.atlasUV;
        if (!i || s.has(i)) continue;
        if (s.add(i), !i.normalized || i.itemSize !== 2 || !(i.array instanceof Uint16Array)) throw Error("Expected packed lighting coordinates");
        const f = i.array;
        for (let h = 0; h < f.length; h += 2) {
            h & 16383 || (yield);
            const u = f[h] * 65536 + f[h + 1];
            if (u === 0) continue;
            const y = a(u);
            f[h] = y >>> 16, f[h + 1] = y & 65535, c++
        }
        i.needsUpdate = !0
    }
    return c
}
async function ve(t, e) {
    const r = await fetch(Ve + t, e);
    if (!r.ok) throw Error("Missing mobile surface data. Run node tools/mobile/pack.mjs.");
    return r
}
async function un() {
    const e = await (await ve("pack.json", {
        cache: "no-cache"
    })).json().catch(() => null);
    if (e?.format !== 1 || !e.files || !e.charts) throw Error("Missing or outdated mobile surfaces. Run node tools/mobile/pack.mjs.");
    const r = new WeakSet,
        n = new Set;
    async function o(s, l, i) {
        const f = s.nocturne;
        if (f) {
            const h = f.mobile;
            if (h?.format !== 1 || !l?.fifth || h.version !== l.fifth.version || f.lighting.signature !== l.fifth.signature) throw Error("The night surfaces and illumination do not match. Run npm run pack:nocturne.");
            for (const [u, y] of Object.entries(h.files)) {
                if (!u.startsWith("/nocturne/")) throw Error("Unexpected shared texture in the night pack");
                e.files[u] = y
            }
        }
        for (const [h, u] of [
                ["theatre", "third"],
                ["marees", "fourth"]
            ]) {
            const y = s[h],
                g = e.charts[h];
            if (!y || !g) continue;
            if (r.has(y)) {
                n.add(g.atlas);
                continue
            }
            if (n.delete(g.atlas), y.lighting?.signature !== g.signature) continue;
            const p = l?.[u];
            if (!p || p.signature !== g.signature || p.version !== g.version) continue;
            const x = await (await ve(h + ".bin" + It(g.hash), {
                signal: i
            })).arrayBuffer();
            if (x.byteLength !== g.corners * 8) throw Error("Truncated mobile lighting coordinates");
            const w = fn(y.batches, x);
            i ? await cn(w, i) : sn(w), r.add(y), n.add(g.atlas)
        }
    }

    function a(s, l, i = "") {
        const f = e.files[s];
        if (!f) return "." + s + i;
        const {
            version: h,
            charts: u
        } = f;
        if (u && n.has(s) && i !== It(h)) throw Error("Mismatched mobile lighting revision");
        return u && !n.has(s) || h && i !== It(h) ? "." + s + i : xe(s, f)
    }

    function c(s, l, i, f) {
        if (f?.startsWith("./mobile/passage/compact/")) {
            if (s.startsWith("/passage/lighting/")) return !1;
            if (Math.max(l, i) !== ln(s)) throw new be("Incorrect passage texture size for " + s);
            return !0
        }
        const h = e.files[s];
        if (!h || f !== xe(s, h)) return !1;
        if (h.width !== l || h.height !== i) throw new be("Incorrect mobile texture size for " + s);
        return !0
    }
    return {
        url: a,
        valid: c,
        prepare: o,
        bundles: e.bundles
    }
}
const hn = 2900 * 1024;

function dn({
    mask: t,
    hash: e
}) {
    if (!Number.isInteger(t) || t < 1 || t > 31 || !/^[a-f0-9]{20}$/.test(e)) throw Error("Invalid mobile texture packet");
    return "tiles-" + t.toString(16) + "-" + e + ".bin"
}

function gn(t, e) {
    const r = new Map;
    if (!t) return r;
    if (t.format !== 1 || !Array.isArray(t.packets)) throw Error("Unsupported mobile texture packets");
    for (const n of t.packets) {
        const o = {
            url: e + dn(n),
            length: 0,
            images: []
        };
        for (const [a, c, s] of n.entries) {
            if (r.has(a) || typeof a != "string" || !Number.isSafeInteger(c) || c < 12 || o.length + c > hn || !Number.isInteger(s) || s !== s >>> 0) throw Error("Invalid mobile texture index");
            const l = {
                packet: o,
                start: o.length,
                end: o.length + c,
                crc: s
            };
            r.set(a, l), o.images.push(l), o.length += c
        }
    }
    return r
}
const mn = Uint32Array.from({
    length: 256
}, (t, e) => {
    for (let r = 0; r < 8; r++) e = e >>> 1 ^ (e & 1 ? 3988292384 : 0);
    return e
});

function Pe(t, e) {
    const r = new DataView(t.buffer, t.byteOffset, t.byteLength);
    if (t.length < 12 || r.getUint32(0) !== 1380533830 || r.getUint32(8) !== 1464156752 || r.getUint32(4, !0) !== t.length - 8) throw Error("Invalid mobile WebP");
    if (e === void 0) return;
    let n = -1;
    for (let o = 0; o < t.length; o++) n = mn[(n ^ t[o]) & 255] ^ n >>> 8;
    if (~n >>> 0 !== e) throw Error("Mobile WebP checksum mismatch")
}
async function Fe(t, e, r, n = !1) {
    const o = await fetch(t, n ? {
            signal: r,
            cache: "reload"
        } : {
            signal: r
        }),
        a = o.headers;
    if (!o.ok || a.get("content-type")?.includes("text/html") || e && !a.has("content-encoding") && Number(a.get("content-length")) > e) throw await o.body?.cancel().catch(() => {}), Error("Missing mobile surface " + t);
    const c = new Uint8Array(await o.arrayBuffer());
    if (e && c.length !== e) throw Error("Truncated mobile surface " + t);
    return c
}
async function pn(t, e, r) {
    for (let n = 0; n < 2 && !e(); n++) try {
        const o = await Fe(t.url, t.length, r, n === 1);
        for (const {
                start: a,
                end: c,
                crc: s
            }
            of t.images) Pe(o.subarray(a, c), s);
        return o
    } catch (o) {
        if (r.aborted || o?.name === "AbortError") throw o
    }
}
async function wn(t, e, r, n, o) {
    const a = t && await pn(t, n, o.signal);
    let c = 0,
        s = !1,
        l;
    async function i() {
        try {
            for (; !s && !n() && c < e.length;) {
                const {
                    job: f,
                    url: h,
                    image: u
                } = e[c++];
                let y;
                a ? y = a.subarray(u.start, u.end) : (y = await Fe(h, u && u.end - u.start, o.signal), Pe(y, u?.crc)), !s && !n() && await r(f, new Blob([y], {
                    type: "image/webp"
                }))
            }
        } catch (f) {
            s || (s = !0, l = f, o.abort(f))
        }
    }
    if (await Promise.all([i(), i()]), s) throw l
}

function Ne(t, e = !1) {
    const r = gn(t, e ? "./surfaces/" : "./mobile/textures/");
    let n = Promise.resolve();
    async function o(c, s, l, i, f) {
        function h() {
            if (f.signal.aborted) throw f.signal.reason ?? new DOMException("Aborted", "AbortError");
            return i()
        }
        if (h()) return;
        const u = new Map;
        for (const d of c) {
            const x = s(d),
                w = r.get(x),
                z = w?.packet;
            u.has(z) || u.set(z, []), u.get(z).push({
                job: d,
                url: x,
                image: w
            })
        }
        const y = u.entries();
        async function g() {
            for (const [d, x] of y) {
                if (h()) break;
                await wn(d, x, l, h, f)
            }
        }
        if (!e) return g();
        const p = Array.from({
            length: Math.min(4, u.size)
        }, g);
        try {
            await Promise.all(p)
        } catch (d) {
            throw f.abort(d), await Promise.allSettled(p), d
        }
    }

    function a(c, s, l, i = () => !1, f = new AbortController) {
        const h = n.then(() => o(c, s, l, i, f));
        return n = h.catch(() => {}), h
    }
    return {
        read: a
    }
}

function yn() {
    const t = new Map,
        e = new WeakMap;

    function r(a) {
        const c = t.get(a);
        return c && e.get(c).count++, c
    }

    function n(a, c) {
        const s = r(a);
        return s ? (c.dispose(), s) : (t.set(a, c), e.set(c, {
            key: a,
            count: 1
        }), c)
    }

    function o(a) {
        const c = e.get(a);
        return c ? --c.count > 0 ? !0 : (t.delete(c.key), e.delete(a), !1) : !1
    }
    return {
        acquire: r,
        retain: n,
        release: o
    }
}

function bn(t, {
    mode: e,
    repeat: r,
    source: n
}) {
    if (e === "normal" || e === "color") return JSON.stringify([t, n, e, !!r])
}

function We(t = new AbortController().signal, {
    parallel: e = !0,
    lanes: r = 2
} = {}) {
    if (t.aborted) return null;
    const n = [];
    for (let c = 0; c < (e ? r : 1); c++) {
        const s = xn(t);
        if (!s) break;
        n.push(s)
    }
    if (!n.length && typeof Image > "u") return null;
    let o = 0,
        a = !1;
    return {
        async decode(c, s, l = !1) {
            if (a || t.aborted) return null;
            const i = n[o];
            n.length > 1 && (o = (o + 1) % n.length);
            const f = await i?.decode(c, s, l);
            if (a || t.aborted) return null;
            if (f || !l) return f ?? null;
            const {
                decodePlane: h,
                extendInk: u
            } = await Kt(async () => {
                const {
                    decodePlane: p,
                    extendInk: d
                } = await import("./plane-webp-DdR08Qpg.js");
                return {
                    decodePlane: p,
                    extendInk: d
                }
            }, [], import.meta.url), y = await c.arrayBuffer();
            if (a || t.aborted) return null;
            const g = await h(y, s);
            return l === "ink" && u(g), a || t.aborted ? null : g
        },
        close() {
            a = !0;
            for (const c of n) c.close()
        }
    }
}

function xn(t) {
    if (typeof Worker > "u" || t.aborted) return null;
    let e, r = Promise.resolve(),
        n;
    try {
        e = new Worker(new URL("" + new URL("plane.worker-8H5V-E0H.js", import.meta.url).href, import.meta.url), {
            type: "module"
        })
    } catch {
        return null
    }

    function o() {
        t.removeEventListener("abort", o), e?.terminate(), e = null, n?.(null), n = null
    }
    t.addEventListener("abort", o, {
        once: !0
    }), e.onerror = c => {
        c.preventDefault(), o()
    }, e.onmessageerror = o, e.onmessage = c => {
        n?.(c.data), n = null
    };

    function a(c, s, l) {
        const i = r.then(() => e && new Promise(f => {
            n = f;
            try {
                e.postMessage({
                    blob: c,
                    flip: s,
                    raw: l
                })
            } catch {
                o()
            }
        }));
        return r = i.then(() => {}), i
    }
    return {
        decode: a,
        close: o
    }
}
const Yt = new WeakMap,
    Re = 22e5,
    _t = Re / 2,
    vn = 3;

function Mn(t) {
    return new Promise(e => {
        const r = requestAnimationFrame(() => {
            t.removeEventListener("abort", n), e()
        });

        function n() {
            cancelAnimationFrame(r), e()
        }
        t.addEventListener("abort", n, {
            once: !0
        })
    })
}

function An(t, e) {
    if (Yt.has(e)) return Yt.get(e);
    let r = Promise.resolve(),
        n = 0,
        o = 0,
        a;
    async function c(i, f) {
        if (e.throwIfAborted(), (o + i > Re || n > vn) && (await a, e.throwIfAborted()), a ??= Mn(e).then(() => {
                o = n = 0, a = null
            }), t.lost) throw Error("Graphics interrupted");
        const h = performance.now();
        f(), o += i, n += performance.now() - h
    }
    async function s(i) {
        e.throwIfAborted();
        const {
            width: f,
            height: h,
            depth: u = 1
        } = i.image;
        if (f * h * u <= _t) return await c(f * h * u, () => t.textures.initTexture(i)), i;
        if (i.isData3DTexture) {
            const g = Math.max(1, Math.floor(_t / (f * h)));
            for (let p = 0; p < u; p += g) {
                const d = Math.min(g, u - p);
                await c(d * f * h, () => t.textures.initTextureSlices(i, p, d))
            }
            return i
        }
        const y = Math.max(1, Math.floor(_t / f));
        for (let g = 0; g < h; g += y) {
            const p = Math.min(y, h - g);
            await c(p * f, () => t.textures.initTextureStrip(i, g, p))
        }
        return i
    }

    function l(i) {
        const f = r.then(() => s(i));
        return r = f.catch(() => {}), f
    }
    return Yt.set(e, l), l
}

function Ce() {
    const e = new Uint8Array(1048576),
        r = rr(4392884),
        n = (a, c, s) => a + (c - a) * s;
    for (let a = 0; a < 4; a++) {
        const c = new Float32Array(262144);
        let s = 1,
            l = 0;
        for (let i = [4, 8, 2, 64][a]; i <= 512; i *= 2) {
            const f = Float32Array.from({
                length: i * i
            }, r);
            for (let h = 0; h < 512; h++) {
                const u = h * i / 512,
                    y = (u | 0) * i,
                    g = (u + 1 | 0) % i * i;
                let p = u % 1;
                p *= p * (3 - 2 * p);
                for (let d = 0; d < 512; d++) {
                    const x = d * i / 512,
                        w = x | 0,
                        z = (w + 1) % i;
                    let b = x % 1;
                    b *= b * (3 - 2 * b), c[h * 512 + d] += n(n(f[y + w], f[y + z], b), n(f[g + w], f[g + z], b), p) * s
                }
            }
            l += s, s *= [.59, .78, .51, .63][a]
        }
        for (let i = 0; i < c.length; i++) e[i * 4 + a] = Math.max(0, Math.min(255, 128 + (c[i] / l - .5) * 410))
    }
    const o = new Ht(e, 512, 512);
    return o.wrapS = o.wrapT = Zt, o.minFilter = ur, o.magFilter = lt, o.generateMipmaps = !0, o.needsUpdate = !0, o
}
async function st(t, e, r, n) {
    return (await Lt(t, e, r, n, !0)).data.buffer
}
async function Lt(t, e, r = "./light/", n, o = !1) {
    const a = {
        version: t,
        file: e,
        folder: r,
        raw: o,
        airSize: e === "air" && !o ? Qt : void 0
    };
    if (n && typeof Worker < "u" && typeof document < "u") {
        let c;
        try {
            c = await ar(() => new Worker(new URL("" + new URL("field.worker-DjUeK6TJ.js", import.meta.url).href, import.meta.url), {
                type: "module"
            }), {
                ...a,
                folder: new URL(r, document.baseURI).href
            }, n)
        } catch {
            return ir(n), we(a, n)
        }
        if (c.error) throw Error(c.error);
        return c
    }
    return we(a, n)
}
const je = t => (t || "?v=") + "-field1";
async function Et(t, e, r, n, o = 1, a) {
    const {
        data: c
    } = await Lt(je(t), r, n, a), [s, l, i] = e.size;
    if (c.byteLength !== s * l * i * 6 * 4 * o) throw Error("Invalid irradiance volume");
    const f = new Ae(c, s * 2, l * 3 * o, i);
    return f.format = ke, f.minFilter = f.magFilter = lt, f.unpackAlignment = 1, f.needsUpdate = !0, f
}
const et = "/second/lighting/",
    rt = "/theatre/lighting/",
    ct = "/marees/lighting/",
    ot = "/nocturne/lighting/";
async function Zn(t = 15, e) {
    const [r, n, o, a, c] = await Promise.all([t & 1 ? fetch("./light/charts.json", {
        cache: "no-cache",
        signal: e
    }).then(g => {
        if (!g.ok) throw Error("Missing pool lighting registry");
        return g.json()
    }) : null, ...[et, rt, ct, ot].map((g, p) => t & 2 << p ? fetch("." + g + "data.json", {
        cache: "no-cache",
        signal: e
    }).then(d => d.ok && d.headers.get("content-type")?.includes("json") ? d.json() : null) : null)]), s = r?.signature ? "?v=" + r.signature : "", l = n ? "?v=" + n.version : "", i = r ? Et(s, nr, "volume", void 0, 1, e) : null, f = r ? Et(s, or, "garden", void 0, 1, e) : null, h = n ? Et(l, Hr, "angular", "." + et, 1, e) : null, u = o ? "?v=" + o.version : "", y = o ? Et(u, en, "angular", "." + rt, 2, e) : null;
    for (const g of [i, f, h, y]) g?.catch(() => {});
    return {
        registry: r,
        info: n,
        version: s,
        versionTwo: l,
        probes: i,
        garden: f,
        angular: h,
        third: o,
        versionThree: u,
        stage: y,
        fourth: a,
        fifth: c
    }
}

function Gn(t, e, r, n) {
    if (typeof Image > "u") return;
    const o = t === 1 ? "./light/irradiance.webp" + e.version : t === 2 && e.info ? "." + et + "indirect.webp" + e.versionTwo : t === 4 && e.third ? "." + rt + "indirect.webp" + e.versionThree : t === 8 && e.fourth ? "." + ct + "harbour.webp?v=" + e.fourth.version : t === 16 && e.fifth ? "." + ot + "plates.webp?v=" + e.fifth.version : null;
    if (!o) return;
    const {
        signal: a
    } = n;
    t === 16 && !r.pack && (e.earlyNight = st("?v=" + e.fifth.version, "detail", "." + ot, a), e.earlyNight.catch(() => {}));
    async function c() {
        let s;
        if (r.bundles) await r.bundles.read([o], i => i, (i, f) => {
            s = f
        }, () => a.aborted, n);
        else {
            const i = await fetch(o, {
                signal: a
            });
            if (!i.ok) throw Error("Missing pool irradiance");
            s = await i.blob()
        }
        a.throwIfAborted();
        const l = We(a, {
            parallel: !1
        });
        try {
            return await l.decode(s, !1, !0)
        } finally {
            l.close()
        }
    }
    e.earlyBake = c(), e.earlyBake.catch(() => {})
}

function kn({
    third: t,
    versionThree: e
}, r) {
    if (!t) return null;
    const n = st(e, "contacts", "." + rt, r).then(o => {
        if (t.vertices != null && o.byteLength !== t.vertices) throw Error("Theatre contact count changed");
        return o
    });
    return {
        signature: t.signature,
        contacts: n
    }
}

function qe() {
    return Promise.all(["glaze", "stipple"].map(async t => {
        const e = await fetch("./surface/" + t + ".bin");
        if (!e.ok) throw Error("Missing " + t + " table");
        return new Uint8Array(await e.arrayBuffer())
    })).then(t => Kr(...t))
}
async function Oe() {
    const t = globalThis.document?.querySelector('meta[name="afterlight-surfaces"]')?.content;
    if (!t) return null;
    if (!/^\.\/surfaces\.json\?v=[a-f0-9]{20}$/.test(t)) throw Error("Incorrect material catalog");
    const e = await fetch(t);
    if (!e.ok) throw Error("Missing material catalog");
    return Ne(await e.json(), !0)
}
async function $n(t = !0) {
    const [e, r, n] = await Promise.all([t ? un() : null, qe(), t ? null : Oe()]);
    return {
        pack: e,
        live: yn(),
        passages: !0,
        bundles: e ? Ne(e.bundles) : n,
        optics: r,
        noise: Ce(),
        textures: new Map
    }
}

function zn(t) {
    if (t) {
        for (const e of t.textures.values()) t.live?.release(e) || (e.onUpdate && e.image?.close?.(), e.dispose());
        t.textures.clear();
        for (const e of [t.seaLight, t.volume, t.garden, t.theatre?.angular, t.teaching?.angular]) e?.dispose()
    }
}
async function Jn(t, e, r, n, o = null, a = null, c = !1, s = null) {
    const l = a?.signal,
        i = !!o?.pack,
        f = !o || !!t.batches?.length,
        h = o?.pack,
        u = o ? o.bundles : await Oe();
    h && await h.prepare(t, r, l);
    const y = new Map,
        g = (v, k = "color", V = !1) => {
            if (!v) return;
            const q = y.get(v);
            if (q) {
                (v.startsWith("/marees/") || t.nocturne) && V && (q.repeat = !0);
                return
            }
            y.set(v, {
                mode: k,
                repeat: V
            })
        };
    for (const v of t.batches ?? []) {
        const {
            name: k,
            userData: V
        } = v.material, q = !!V.repeat || !!tr[k] || k === "yardPaving";
        g(V.map, "color", q), g(V.normalMap, "normal", q)
    }
    for (const v of [...t.second?.batches ?? [], ...t.theatre?.batches ?? [], ...t.marees?.batches ?? [], ...t.nocturne?.batches ?? [], ...t.gallery?.batches ?? []]) g(v.map, "color", !!v.repeat), g(v.normalMap, "normal", !!v.repeat);
    const p = t.gallery?.lighting;
    p && (g("/passage/lighting/plates.webp", "galleryKey"), g("/passage/lighting/mirrors.webp", "galleryGloss"), p.momentWidth && g("/passage/lighting/moments.webp", "galleryDirection"), g("/marees/weathering.webp", "normal")), t.nocturne && (g("/marees/weathering.webp", "normal"), g("/marees/cloud-vault.webp")), t.marees && (g("/marees/cloud-vault.webp"), g("/marees/low-scud.webp"), g("/marees/weathering.webp", "normal"), g("/marees/wave-froth.webp", "normal", !0));
    const {
        info: d,
        version: x,
        versionTwo: w,
        angular: z,
        third: b,
        versionThree: M,
        stage: m,
        fourth: A,
        fifth: E
    } = r, T = t.nocturne?.lighting, I = !!(T && E && T.signature === E.signature), L = I ? "?v=" + E.version : "";
    I ? (g(ot + "plates.webp", "bake5"), E.files?.["mirrors.webp"] && g(ot + "mirrors.webp", "spec5"), E.files?.["moments.webp"] && g(ot + "moments.webp", "direction5")) : T && E && console.info("La Nocturne lighting belongs to a different mesh");
    const U = t.marees?.lighting,
        D = !!(U && A && A.signature === U.signature),
        W = !!(D && A.files?.["air.bin.gz"]),
        X = D ? "?v=" + A.version : "";
    D ? g(ct + "harbour.webp", "bake4") : U && A && console.info("Les Marées geometry changed, using live lights without the bake");
    const N = !!(t.theatre && b),
        P = N && t.theatre.lighting.signature === b.signature;
    N && (g(rt + "specular.webp", "spec3"), P ? g(rt + "indirect.webp", "bake3") : console.info("Theatre layout has changed, using directional light only")), t.theatre && (g("/theatre/stratus.webp", "sky"), g("/theatre/laminate.webp", "normal"), g("/theatre/decay.webp"), g("/theatre/decay-n.webp", "normal"));
    const F = !!(t.second && d),
        _ = F && d.hasGlass,
        R = F && t.second.lighting.signature === d.signature;
    F && (g(et + "specular.webp", "spec2"), R ? g(et + "indirect.webp", "bake2") : console.info("Secondary layout has changed, using directional light only")), f && (g("/light/irradiance.webp", "bake"), g("/light/specular.webp", "spec"), g("/surface/weather.webp"), g("/surface/weather-n.webp", "normal"), g("/surface/hardware-n.webp", "normal", !0), g("/surface/traces.webp", "normal", !0));
    const C = new Map;
    let ut = 0;
    const Q = p ? Gt : f ? 1 : t.second ? 2 : t.theatre ? 4 : t.nocturne ? 16 : 8,
        Y = o?.passages ? vr.filter(v => v.from === Q && pe[v.name]) : [],
        ht = y.size + Y.length + Number(I && !i) + +!o + 2 * Number(f) + +!!t.marees + Number(W) + Number(F) + Number(N) + (i ? 0 : Number(f) + Number(R) + Number(P) + Number(D)),
        J = () => n?.(++ut / ht),
        yt = o?.optics ?? qe().then(v => (J(), v)),
        at = !!t.streams && typeof t.contacts == "boolean",
        Vt = i || !f ? null : (s ?? (at ? Promise.resolve(t) : st(x, "contact", void 0, l).then(v => (t.contacts = er(t, v), t)))).then(v => {
            v.contacts || console.warn("New props are using ambient probes until the next bake"), J()
        }),
        Z = v => (J(), v),
        Ye = R && !i ? st(w, "contacts", "." + et, l).then(v => tn(t.second, new Uint8Array(v))).then(Z) : null,
        _e = P && !i ? (t.theatre.contacts === !0 ? Promise.resolve() : kn(r, l).contacts.then(v => nn(t.theatre, new Uint8Array(v)))).then(Z) : null,
        Ze = D && !i ? Promise.all([s ?? t.marees, st(X, "fill", "." + ct, l)]).then(([v, k]) => {
            v && $r(v, new Uint8Array(k))
        }).then(Z) : null,
        Ge = I && !i ? (r.earlyNight ?? st(L, "detail", "." + ot, l)).then(v => Wr(t.nocturne, new Uint8Array(v), {
            owned: !0
        })).then(Z) : null;
    delete r.earlyNight;
    const Pt = W ? Lt(je(X), "air", "." + ct, l).then(({
            data: v
        }) => {
            const k = Ir(v);
            return k.userData.signedDirection = !0, Z(k)
        }) : null,
        Ft = t.marees ? Lt("?v=" + Tr, "rebound", "./marees/", l).then(Z) : null;
    let te = !1;
    const dt = a ?? (u || Y.length ? new AbortController : null),
        G = () => te || dt?.signal.aborted,
        Nt = c && l && e.textures.initTextureStrip ? An(e, l) : null,
        gt = o?.live,
        bt = p ? "?v=" + p.version : "",
        ee = {
            galleryKey: bt,
            galleryGloss: bt,
            galleryDirection: bt,
            bake: x,
            spec: x,
            bake2: w,
            spec2: w,
            bake3: M,
            spec3: M,
            bake4: X,
            bake5: L,
            spec5: L,
            direction5: L
        };

    function $e([v, k]) {
        const V = i && t.gallery?.compact?.[v],
            q = ee[k.mode] ?? "";
        return k.source = V ? "./mobile/passage/compact/" + V + bt : h ? h.url(v, k.mode, q) : "." + v + q, k.source
    }
    const j = [...y.entries()];
    if (c && !i) {
        const v = j.findIndex(([, k]) => k.mode.startsWith("spec"));
        v > 0 && j.unshift(...j.splice(v, 1))
    }
    for (const v of j) $e(v);
    if (gt)
        for (let v = j.length - 1; v >= 0; v--) {
            const [k, V] = j[v];
            V.key = bn(k, V);
            const q = V.key && gt.acquire(V.key);
            q && (C.set(k, q), j.splice(v, 1), J())
        }
    let Wt;
    async function xt([v, {
        mode: k,
        repeat: V,
        source: q,
        key: fe
    }], vt, ue) {
        if (G()) return;
        const Mt = k === "door" || Object.hasOwn(ee, k),
            he = v === "/art/annex-letters.webp" || v === "/art/locker-ink.webp",
            Rt = typeof Image < "u" && (he || k === "bake" || k === "bake2" || k === "bake3" || k === "bake5" || k === "spec5" || k === "direction5" || k === "galleryKey" || k === "galleryGloss" || k === "galleryDirection" || v === "/theatre/decay-n.webp" || v === "/marees/wave-froth.webp");
        let S;

        function mt() {
            S?.close?.(), S = null
        }
        try {
            if (ue) S = ue;
            else if (Rt || Nt && vt.type === "image/webp" && vt.size > 64e3) {
                if (Wt ??= We(dt?.signal ?? new AbortController().signal, {
                        parallel: !i,
                        lanes: c && globalThis.navigator?.hardwareConcurrency >= 8 ? 3 : 2
                    }), S = await Wt?.decode(vt, !Mt, he ? "ink" : Rt), G()) {
                    mt();
                    return
                }
                if (Rt && !S) throw Error("Missing data plane " + v)
            }
            S || (S = await createImageBitmap(vt, {
                imageOrientation: Mt ? "none" : "flipY",
                premultiplyAlpha: "none",
                colorSpaceConversion: "none"
            }))
        } catch (it) {
            if (mt(), k !== "door") throw it;
            G() || (console.warn("Invalid approach", v, it), J());
            return
        }
        if (G()) {
            mt();
            return
        }
        let B;
        try {
            if (e.lost) throw Error("Graphics interrupted");
            const it = k === "door" || h?.valid(v, S.width, S.height, q);
            if (k === "direction5" || k === "galleryDirection") {
                const $ = k === "direction5" ? E : p;
                if (S.width !== $.momentWidth || S.height !== $.momentHeight) throw Error("Incorrect directional light data for " + v)
            }
            if (Mt && !it) {
                if (k === "spec" && (S.width !== 1280 || S.height !== 1984)) throw Error("Incorrect specular atlas size");
                if (k === "spec2" && (S.width !== 1280 || S.height !== 2480 && S.height !== 1984)) throw Error("Incorrect terrace specular atlas size");
                if (k === "spec3" && (S.width !== 2560 || S.height !== 2480)) throw Error("Incorrect theatre specular atlas size");
                const $ = i ? .5 : 1;
                if (k === "galleryKey" && (S.width !== p.width * $ || S.height !== p.height * $)) throw Error("Incorrect passage light data");
                if (k === "galleryGloss" && (S.width !== 3040 * $ || S.height !== 768 * $)) throw Error("Incorrect passage gloss data");
                if (k === "bake5" && (S.width !== T.width || S.height !== T.height)) throw Error("Incorrect night light data size");
                if (k === "bake4" && (S.width !== U.width || S.height !== U.height)) throw Error("Incorrect coast lighting atlas size");
                if (k === "bake3" && (S.width !== b.width || S.height !== 2 * b.height)) throw Error("Incorrect theatre irradiance size");
                if (k === "bake" && (S.width !== t.atlas.width || S.height !== t.atlas.height * 2)) throw Error("Lighting layout changed. Re-run npm run bake.")
            }
            S.data ? (B = new Ht(S.data, S.width, S.height), B.magFilter = lt, B.minFilter = hr, B.generateMipmaps = !0) : B = new dr(S), B.name = v, B.flipY = !1, B.colorSpace = k === "color" ? gr : mr, (k === "sky" || v === "/marees/cloud-vault.webp") && (B.wrapS = Zt), V && (B.wrapS = B.wrapT = Zt), Mt ? (B.generateMipmaps = !1, B.minFilter = lt) : B.anisotropy = i ? 4 : 16, B.needsUpdate = !0, B.onUpdate = $ => {
                $.image = {
                    width: S.width,
                    height: S.height
                }, mt(), $.onUpdate = null
            }, Nt ? await Nt(B) : e.textures.initTexture(B)
        } catch (it) {
            throw mt(), B?.dispose(), it
        }
        C.set(v, fe ? gt.retain(fe, B) : B), J()
    }
    async function Je() {
        for (; !G() && j.length;) {
            const v = j.shift(),
                k = await fetch(v[1].source, {
                    signal: l
                });
            if (!k.ok) throw Error("Missing " + v[0]);
            await xt(v, await k.blob())
        }
    }
    async function Ke({
        name: v
    }) {
        try {
            const k = await fetch("./thresholds/" + v + ".webp?v=" + pe[v], {
                signal: dt.signal
            });
            if (!k.ok || G() || k.headers.get("content-type")?.includes("text/html")) {
                await k.body?.cancel().catch(() => {});
                return
            }
            return await k.blob()
        } catch (k) {
            G() || console.warn("Missing approach", v, k)
        }
    }
    const re = r.earlyBake ? j.findIndex(([, v]) => v.mode.startsWith("bake")) : -1;
    let ne;
    if (re !== -1) {
        const [v] = j.splice(re, 1);
        ne = r.earlyBake.then(k => {
            if (!G()) {
                if (!k) throw Error("Missing data plane " + v[0]);
                return xt(v, null, k)
            }
        })
    }
    delete r.earlyBake;
    const oe = u ? [u.read(j, ([, v]) => v.source, xt, G, dt)] : Array.from({
        length: 8
    }, Je);
    async function He() {
        const v = await Promise.all(Y.map(Ke));
        await Promise.all(oe);
        for (const [k, {
                name: V
            }] of Y.entries()) {
            if (G()) return;
            v[k] ? await xt(["threshold/" + V, {
                mode: "door"
            }], v[k]) : J()
        }
    }
    const ae = [r.probes?.then(Z), r.garden?.then(Z), z?.then(Z), m?.then(Z), yt, Vt, Ye, _e, Ze, Ge, Pt, Ft, ne, ...oe, Y.length ? He() : null, s, i && t.theatre && c ? Kt(() => import("./load-CSCIEYIz.js").then(v => v.b), __vite__mapDeps([2, 3, 0, 1, 4, 5, 6]), import.meta.url).then(v => v.compactPressure(t.theatre, l)) : null],
        [ie, se, ce, le] = await Promise.all(ae).catch(async v => {
            throw te = !0, dt?.abort(v), j.length = 0, await Promise.allSettled(ae), zn({
                textures: C,
                live: gt
            }), v
        }).finally(() => Wt?.close());
    I && (T.loadedVersion = E.version), R && (t.second.lighting.loadedVersion = d.version), P && (t.theatre.lighting.loadedVersion = b.version), D && (U.loadedVersion = A.version);
    const Qe = o?.noise ?? Ce();
    if (o)
        for (const v of [ie, se, ce, le, await Pt]) v && (v.onUpdate = k => {
            k.image.data = null, k.onUpdate = null
        });
    return {
        textures: C,
        live: gt,
        noise: Qe,
        streamed: !!o,
        seaLight: await Pt,
        rebound: (await Ft)?.data.buffer,
        flightRows: (await Ft)?.rows,
        coast: C.get(ct + "harbour.webp"),
        optics: await yt,
        volume: ie,
        garden: se,
        atlas: C.get("/light/irradiance.webp"),
        theatre: {
            angular: le,
            directional: b?.direction === "tangent-v1",
            indirect: C.get(rt + "indirect.webp"),
            specular: C.get(rt + "specular.webp"),
            hasField: N,
            complete: P
        },
        teaching: {
            angular: ce,
            indirect: C.get(et + "indirect.webp"),
            specular: C.get(et + "specular.webp"),
            hasField: F,
            complete: R,
            hasGlass: _
        }
    }
}
const Me = {
    matte: [.76, 0, 0],
    paper: [.68, 0, 0],
    plastic: [.27, 0, 1],
    vinyl: [.21, 0, 2],
    ceramic: [.225, 0, 3],
    porcelain: [.34, 0, 3],
    poolTile: [.192, 0, 3, .15],
    mosaic: [.237, 0, 3, .025],
    wallTile: [.205, 0, 3, .2],
    deckTile: [.395, 0, 4, .2],
    rubber: [.61, 0, 5],
    foam: [.72, 0, 5],
    metal: [.296, .86, 6],
    chrome: [.112, .96, 6],
    brass: [.24, .91, 6],
    steel: [.245, .84, 6],
    glass: [.061, 0, 7],
    iceglass: [.245, 0, 8],
    paint: [.38, .025, 9],
    fabric: [.82, 0, 10],
    towel: [.91, 0, 11],
    wood: [.465, 0, 12],
    plaster: [.785, 0, 13],
    concrete: [.77, 0, 14],
    pipe: [.35, .17, 9],
    iron: [.63, .43, 15],
    rust: [.83, .24, 16],
    leaf: [.56, 0, 17],
    light: [.34, 0, 18],
    spray: [.08, 0, 19],
    viewGlass: [.09, 0, 20],
    grille: [.58, .32, 21],
    frost: [.3, 0, 22],
    bead: [.05, 0, 23],
    marble: [.216, 0, 24],
    serpentine: [.185, 0, 25],
    alabaster: [.304, 0, 26],
    statuary: [.395, 0, 27],
    travertine: [.472, 0, 28],
    gold: [.225, .94, 29],
    bronze: [.328, .88, 30],
    vitrail: [.144, 0, 31]
};

function En() {
    const {
        rng: t,
        block: e,
        blockers: r,
        box: n,
        rod: o
    } = sr(), a = new Map, c = [], s = [];

    function l(u, y = 16777215, g = {}) {
        const p = u + ":" + y + ":" + JSON.stringify(g);
        if (a.has(p)) return a.get(p);
        const [d, x, w, z = 0] = Me[u] || Me.matte, b = u === "glass" || u === "iceglass" || u === "viewGlass", M = g.transparent ?? (b || u === "spray"), m = new pr({
            name: u,
            color: y,
            roughness: g.roughness ?? d,
            metalness: g.metalness ?? x,
            opacity: g.opacity ?? (b ? .16 : u === "spray" ? .55 : 1),
            alphaTest: g.alphaTest ?? 0,
            transparent: M,
            side: g.side ?? (b || u === "leaf" || u === "spray" ? wr : yr),
            depthWrite: g.depthWrite ?? !M
        });
        return m.userData = {
            size: 1,
            finish: w,
            pitch: z,
            emission: u === "light" ? 4 : 0,
            ...g
        }, a.set(p, m), m
    }

    function i(u, y, g, p, d, x, w, z, b, M = 0) {
        const m = n(u, "matte", 16777215, p, d, x, w, z, b, M);
        return m.material = l(y, g), m
    }

    function f(u, y, g, p, d, x, w = 8) {
        const z = o(u, "matte", 16777215, p, d, x, w);
        return z.material = l(y, g), z
    }

    function h(u, y) {
        if (c.length >= 255) throw Error("Too many moving groups in Bassin 2");
        return u.userData.motionId = c.push({
            group: u,
            callback: y
        }), u
    }
    return {
        mat: l,
        box: i,
        rod: f,
        rng: t,
        block: e,
        blockers: r,
        moving: c,
        materials: a,
        waterToys: s,
        dynamic: h
    }
}

function Jt(t) {
    return t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t)
}

function Un(t, [e, r, n, o]) {
    let a = 0;
    return (c, s) => {
        const l = Math.hypot(s.z - r, 1.35 * Math.max(0, Math.abs(s.x - e) - n / 2));
        l >= 2.92 && (a = 0), !a && l < 2.7 && (a = s.z >= r ? 1 : -1);
        const i = (s.z - r) * a >= 0,
            f = Jt(i ? (l - 2.7) / (1.15 - 2.7) : (l - 2.92) / (1.74 - 2.92));
        t.rotation.y = o * a * f * 88 * Math.PI / 180
    }
}

function Sn(t) {
    return e => {
        const r = de(e),
            n = Jt(r / .21),
            o = .956 + .044 * r;
        t.visible = r > 1e-4, t.scale.set(o, Math.max(.001, n), o), t.position.y = 1.832 - (de(e + .025) > r ? 0 : (1 - n) * 2.013)
    }
}

function Kn(t) {
    const e = En(),
        r = new Ct,
        n = xr(r, e),
        o = [];
    for (const s of t) {
        const l = new Ct;
        if (l.name = s.name, s.toyContact) {
            if (l.userData.toyContact = s.toyContact, r.add(l), !s.launch) {
                o.push(l);
                continue
            }
            const [i, f, h, u, y, g, p] = s.launch;
            n.launch(s.name, i, f, h, u, y, null, {
                drift: g,
                spin: p
            }, l)
        } else {
            const i = new Ct;
            i.matrixAutoUpdate = !1, i.matrix.fromArray(s.frame), i.updateMatrixWorld(!0), i.add(l), l.position.fromArray(s.p), l.rotation.fromArray(s.r), l.scale.fromArray(s.s);
            const f = s.door ? Un(l, s.door) : s.curtain ? Sn(l) : h => {
                l.rotation.z = s.r[2] + h * s.rate
            };
            e.dynamic(l, f)
        }
    }
    n.finish(o);
    const {
        moving: a,
        waterToys: c
    } = e;
    if (a.length !== t.length) throw Error("Incomplete teaching pool palette");
    for (const s of a) {
        const l = s.group;
        l.updateWorldMatrix(!0, !1), s.inverse = new br().copy(l.matrixWorld).invert()
    }
    return {
        moving: a,
        waterToys: c
    }
}
const Dt = 10,
    Xe = [void 0, "interior", "yard"];

function Hn(t, e = !1) {
    const r = new Float64Array(t.length * Dt);
    let n = 0;
    for (const o of t) {
        const a = Xe.indexOf(o.sector);
        if (a < 0 || e !== (o.row !== void 0)) throw Error("Mixed moving and static wing spans");
        r[n] = o.start, r[n + 1] = o.end, r[n + 2] = e ? o.row : o.offset ?? -1, r[n + 3] = a;
        const c = e ? o.rest : o.box;
        c.min.toArray(r, n + 4), c.max.toArray(r, n + 7), n += Dt
    }
    return r
}

function Qn(t, e = !1, r) {
    const n = new Array(t.length / Dt);
    let o = 0;
    for (let a = 0, c = 0; a < t.length; a += Dt, c++) {
        const s = new me;
        s.min.fromArray(t, a + 4), s.max.fromArray(t, a + 7);
        const l = t[a],
            i = t[a + 1],
            f = Xe[t[a + 3]];
        if (e) {
            n[c] = {
                row: t[a + 2],
                start: l,
                rest: s,
                box: new me,
                end: i
            };
            continue
        }
        const h = f ? {
                sector: f,
                start: l,
                end: i,
                box: s
            } : {
                start: l,
                end: i,
                box: s
            },
            u = t[a + 2];
        r ? (h.parts = u >= 0 ? r.subarray(o, u) : null, u >= 0 && (o = u)) : u >= 0 && (h.offset = u), n[c] = h
    }
    return n
}
export {
    Ir as A, Or as B, Gt as C, _n as D, on as E, Yn as F, $n as G, st as H, Wr as I, Ar as J, Er as K, We as L, be as M, nn as N, Qn as O, Xn as P, En as Q, Rn as R, Rr as S, Cr as T, Fn as U, Pn as V, Hn as W, Jn as a, Zn as b, Nn as c, zn as d, jn as e, sn as f, cn as g, An as h, vr as i, Wn as j, Hr as k, an as l, On as m, en as n, Vn as o, Gn as p, qn as q, Kn as r, Nr as s, kn as t, Pr as u, jr as v, Xr as w, Zr as x, Cn as y, qr as z
};