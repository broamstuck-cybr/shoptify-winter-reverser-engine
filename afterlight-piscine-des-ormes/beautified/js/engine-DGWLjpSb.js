import {
    M as or,
    B as wr,
    V as O
} from "./geometry-DDkuJxGa.js";
const xr = new or;
xr.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const zr = new or;
zr.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
const I = new O;

function z(e, r, n, t, o, v) {
    const u = 2 * Math.PI * o / 4,
        g = Math.max(v - 2 * o, 0),
        y = Math.PI / 4;
    I.copy(r), I[t] = 0, I.normalize();
    const i = .5 * u / (u + g),
        h = 1 - I.angleTo(e) / y;
    return Math.sign(I[n]) === 1 ? h * i : g / (u + g) + i + i * (1 - h)
}
class ir extends wr {
    constructor(r = 1, n = 1, t = 1, o = 2, v = .1) {
        const u = o * 2 + 1;
        if (v = Math.min(r / 2, n / 2, t / 2, v), super(1, 1, 1, u, u, u), this.type = "RoundedBoxGeometry", this.parameters = {
                width: r,
                height: n,
                depth: t,
                segments: o,
                radius: v
            }, u === 1) return;
        const g = this.toNonIndexed();
        this.index = null, this.attributes.position = g.attributes.position, this.attributes.normal = g.attributes.normal, this.attributes.uv = g.attributes.uv;
        const y = new O,
            i = new O,
            h = new O(r, n, t).divideScalar(2).subScalar(v),
            a = this.attributes.position.array,
            f = this.attributes.normal.array,
            c = this.attributes.uv.array,
            T = a.length / 6,
            s = new O,
            S = .5 / u;
        for (let m = 0, b = 0; m < a.length; m += 3, b += 2) switch (y.fromArray(a, m), i.copy(y), i.x -= Math.sign(i.x) * S, i.y -= Math.sign(i.y) * S, i.z -= Math.sign(i.z) * S, i.normalize(), a[m + 0] = h.x * Math.sign(y.x) + i.x * v, a[m + 1] = h.y * Math.sign(y.y) + i.y * v, a[m + 2] = h.z * Math.sign(y.z) + i.z * v, f[m + 0] = i.x, f[m + 1] = i.y, f[m + 2] = i.z, Math.floor(m / T)) {
            case 0:
                s.set(1, 0, 0), c[b + 0] = z(s, i, "z", "y", v, t), c[b + 1] = 1 - z(s, i, "y", "z", v, n);
                break;
            case 1:
                s.set(-1, 0, 0), c[b + 0] = 1 - z(s, i, "z", "y", v, t), c[b + 1] = 1 - z(s, i, "y", "z", v, n);
                break;
            case 2:
                s.set(0, 1, 0), c[b + 0] = 1 - z(s, i, "x", "z", v, r), c[b + 1] = z(s, i, "z", "x", v, t);
                break;
            case 3:
                s.set(0, -1, 0), c[b + 0] = 1 - z(s, i, "x", "z", v, r), c[b + 1] = 1 - z(s, i, "z", "x", v, t);
                break;
            case 4:
                s.set(0, 0, 1), c[b + 0] = 1 - z(s, i, "x", "y", v, r), c[b + 1] = 1 - z(s, i, "y", "x", v, n);
                break;
            case 5:
                s.set(0, 0, -1), c[b + 0] = z(s, i, "x", "y", v, r), c[b + 1] = 1 - z(s, i, "y", "x", v, n);
                break
        }
    }
    static fromJSON(r) {
        return new ir(r.width, r.height, r.depth, r.segments, r.radius)
    }
}
var w = Uint8Array,
    B = Uint16Array,
    Mr = Int32Array,
    vr = new w([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
    fr = new w([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
    pr = new w([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    lr = function(e, r) {
        for (var n = new B(31), t = 0; t < 31; ++t) n[t] = r += 1 << e[t - 1];
        for (var o = new Mr(n[30]), t = 1; t < 30; ++t)
            for (var v = n[t]; v < n[t + 1]; ++v) o[v] = v - n[t] << 5 | t;
        return {
            b: n,
            r: o
        }
    },
    sr = lr(vr, 2),
    cr = sr.b,
    kr = sr.r;
cr[28] = 258, kr[258] = 28;
var Sr = lr(fr, 0),
    Ar = Sr.b,
    Q = new B(32768);
for (var l = 0; l < 32768; ++l) {
    var F = (l & 43690) >> 1 | (l & 21845) << 1;
    F = (F & 52428) >> 2 | (F & 13107) << 2, F = (F & 61680) >> 4 | (F & 3855) << 4, Q[l] = ((F & 65280) >> 8 | (F & 255) << 8) >> 1
}
var R = (function(e, r, n) {
        for (var t = e.length, o = 0, v = new B(r); o < t; ++o) e[o] && ++v[e[o] - 1];
        var u = new B(r);
        for (o = 1; o < r; ++o) u[o] = u[o - 1] + v[o - 1] << 1;
        var g;
        if (n) {
            g = new B(1 << r);
            var y = 15 - r;
            for (o = 0; o < t; ++o)
                if (e[o])
                    for (var i = o << 4 | e[o], h = r - e[o], a = u[e[o] - 1]++ << h, f = a | (1 << h) - 1; a <= f; ++a) g[Q[a] >> y] = i
        } else
            for (g = new B(t), o = 0; o < t; ++o) e[o] && (g[o] = Q[u[e[o] - 1]++] >> 15 - e[o]);
        return g
    }),
    D = new w(288);
for (var l = 0; l < 144; ++l) D[l] = 8;
for (var l = 144; l < 256; ++l) D[l] = 9;
for (var l = 256; l < 280; ++l) D[l] = 7;
for (var l = 280; l < 288; ++l) D[l] = 8;
var ur = new w(32);
for (var l = 0; l < 32; ++l) ur[l] = 5;
var Fr = R(D, 9, 1),
    Tr = R(ur, 5, 1),
    H = function(e) {
        for (var r = e[0], n = 1; n < e.length; ++n) e[n] > r && (r = e[n]);
        return r
    },
    p = function(e, r, n) {
        var t = r / 8 | 0;
        return (e[t] | e[t + 1] << 8) >> (r & 7) & n
    },
    K = function(e, r) {
        var n = r / 8 | 0;
        return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (r & 7)
    },
    _r = function(e) {
        return (e + 7) / 8 | 0
    },
    Ur = function(e, r, n) {
        return (n == null || n > e.length) && (n = e.length), new w(e.subarray(r, n))
    },
    Br = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"],
    k = function(e, r, n) {
        var t = new Error(r || Br[e]);
        if (t.code = e, Error.captureStackTrace && Error.captureStackTrace(t, k), !n) throw t;
        return t
    },
    Cr = function(e, r, n, t) {
        var o = e.length,
            v = t ? t.length : 0;
        if (!o || r.f && !r.l) return n || new w(0);
        var u = !n,
            g = u || r.i != 2,
            y = r.i;
        u && (n = new w(o * 3));
        var i = function(nr) {
                var ar = n.length;
                if (nr > ar) {
                    var tr = new w(Math.max(ar * 2, nr));
                    tr.set(n), n = tr
                }
            },
            h = r.f || 0,
            a = r.p || 0,
            f = r.b || 0,
            c = r.l,
            T = r.d,
            s = r.m,
            S = r.n,
            m = o * 8;
        do {
            if (!c) {
                h = p(e, a, 1);
                var b = p(e, a + 1, 3);
                if (a += 3, b)
                    if (b == 1) c = Fr, T = Tr, s = 9, S = 5;
                    else if (b == 2) {
                    var G = p(e, a, 31) + 257,
                        W = p(e, a + 10, 15) + 4,
                        X = G + p(e, a + 5, 31) + 1;
                    a += 14;
                    for (var C = new w(X), J = new w(19), x = 0; x < W; ++x) J[pr[x]] = p(e, a + x * 3, 7);
                    a += W * 3;
                    for (var Y = H(J), gr = (1 << Y) - 1, br = R(J, Y, 1), x = 0; x < X;) {
                        var Z = br[p(e, a, gr)];
                        a += Z & 15;
                        var M = Z >> 4;
                        if (M < 16) C[x++] = M;
                        else {
                            var _ = 0,
                                N = 0;
                            for (M == 16 ? (N = 3 + p(e, a, 3), a += 2, _ = C[x - 1]) : M == 17 ? (N = 3 + p(e, a, 7), a += 3) : M == 18 && (N = 11 + p(e, a, 127), a += 7); N--;) C[x++] = _
                        }
                    }
                    var L = C.subarray(0, G),
                        A = C.subarray(G);
                    s = H(L), S = H(A), c = R(L, s, 1), T = R(A, S, 1)
                } else k(1);
                else {
                    var M = _r(a) + 4,
                        P = e[M - 4] | e[M - 3] << 8,
                        V = M + P;
                    if (V > o) {
                        y && k(0);
                        break
                    }
                    g && i(f + P), n.set(e.subarray(M, V), f), r.b = f += P, r.p = a = V * 8, r.f = h;
                    continue
                }
                if (a > m) {
                    y && k(0);
                    break
                }
            }
            g && i(f + 131072);
            for (var hr = (1 << s) - 1, yr = (1 << S) - 1, $ = a;; $ = a) {
                var _ = c[K(e, a) & hr],
                    U = _ >> 4;
                if (a += _ & 15, a > m) {
                    y && k(0);
                    break
                }
                if (_ || k(2), U < 256) n[f++] = U;
                else if (U == 256) {
                    $ = a, c = null;
                    break
                } else {
                    var d = U - 254;
                    if (U > 264) {
                        var x = U - 257,
                            E = vr[x];
                        d = p(e, a, (1 << E) - 1) + cr[x], a += E
                    }
                    var j = T[K(e, a) & yr],
                        q = j >> 4;
                    j || k(3), a += j & 15;
                    var A = Ar[q];
                    if (q > 3) {
                        var E = fr[q];
                        A += K(e, a) & (1 << E) - 1, a += E
                    }
                    if (a > m) {
                        y && k(0);
                        break
                    }
                    g && i(f + 131072);
                    var rr = f + d;
                    if (f < A) {
                        var er = v - A,
                            mr = Math.min(A, rr);
                        for (er + f < 0 && k(3); f < mr; ++f) n[f] = t[er + f]
                    }
                    for (; f < rr; ++f) n[f] = n[f - A]
                }
            }
            r.l = c, r.p = $, r.b = f, r.f = h, c && (h = 1, r.m = s, r.d = T, r.n = S)
        } while (!h);
        return f != n.length && u ? Ur(n, 0, f) : n.subarray(0, f)
    },
    Er = new w(0),
    Ir = function(e) {
        (e[0] != 31 || e[1] != 139 || e[2] != 8) && k(6, "invalid gzip data");
        var r = e[3],
            n = 10;
        r & 4 && (n += (e[10] | e[11] << 8) + 2);
        for (var t = (r >> 3 & 1) + (r >> 4 & 1); t > 0; t -= !e[n++]);
        return n + (r & 2)
    },
    Or = function(e) {
        var r = e.length;
        return (e[r - 4] | e[r - 3] << 8 | e[r - 2] << 16 | e[r - 1] << 24) >>> 0
    };

function Rr(e, r) {
    var n = Ir(e);
    return n + 8 > e.length && k(6, "invalid gzip data"), Cr(e.subarray(n, -8), {
        i: 2
    }, r && r.out || new w(Or(e)), r && r.dictionary)
}
var Dr = typeof TextDecoder < "u" && new TextDecoder,
    Nr = 0;
try {
    Dr.decode(Er, {
        stream: !0
    }), Nr = 1
} catch {}
const Vr = Object.freeze(Object.defineProperty({
    __proto__: null,
    gunzipSync: Rr
}, Symbol.toStringTag, {
    value: "Module"
}));
export {
    ir as R, Vr as f
};