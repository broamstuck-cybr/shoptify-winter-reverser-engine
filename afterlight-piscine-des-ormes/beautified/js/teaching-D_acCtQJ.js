import {
    R as fs
} from "./engine-DGWLjpSb.js";
import {
    b as O1,
    l as T0,
    V as U,
    g as o2,
    i as t2,
    Q as A2,
    r as de,
    p as g1,
    D as P0,
    G as st,
    d as n2,
    P as lo,
    T as xo,
    o as me,
    L as ye,
    j as F0,
    q as Qo,
    s as mt,
    m as V1,
    t as Zt,
    E as zt,
    k as T2,
    z as ps,
    A as _2,
    B as us,
    a as Cn,
    J as bs,
    n as Mn,
    K as xs
} from "./geometry-DDkuJxGa.js";
import {
    s as hs,
    b as ds
} from "./pool-Bq9Pi5Nt.js";
import {
    f as _n
} from "./acoustics-Dt6aS7Gy.js";
const {
    PI: zn,
    sin: yt,
    cos: ht,
    abs: ms,
    min: ge,
    max: we,
    exp: ys
} = Math, Y = zn * 2, F = new o2, P2 = (t, o, n) => t + (o - t) * n, Me = t => ge(1, we(0, t)), q0 = t => ys(-t * t), ho = t => new U(t[0], t[1], t[2]), Ft = (t, o, n, i) => [t[0] + o, t[1] + n, t[2] + i], i0 = (t, o) => [t, o], C1 = (t, o, n) => [o * yt(t), n, o * ht(t)];

function Q(t, o = 0, n = 0, i = 0, l = 0, p = 0, r = 0) {
    return new o2().makeRotationFromEuler(new de(p, l, r, "YXZ")).setPosition(o, n, i).premultiply(t)
}

function vt(t, o, n) {
    const i = new A2().setFromUnitVectors(new U(0, 1, 0), ho(n).normalize());
    return new o2().makeRotationFromQuaternion(i).setPosition(...o.slice(0, 3)).premultiply(t)
}

function gs(t, o) {
    const n = t.elements,
        i = o[0],
        l = o[1],
        p = o[2];
    return [n[0] * i + n[4] * l + n[8] * p + n[12], n[1] * i + n[5] * l + n[9] * p + n[13], n[2] * i + n[6] * l + n[10] * p + n[14]]
}
const D2 = new Map;

function ws(t) {
    return D2.has(t) || D2.set(t, new t2(t)), D2.get(t)
}
class Ms {
    constructor() {
        this.parts = new Map
    }
    stock(o) {
        return this.parts.has(o) || this.parts.set(o, {
            p: [],
            c: [],
            t: [],
            faces: [],
            join: []
        }), this.parts.get(o)
    }
    vertex(o, n, i, l, p) {
        const r = o.p.length / 3,
            s = i[3] ?? 1,
            f = ws(l);
        return o.p.push(...gs(n, i)), o.c.push(f.r * s, f.g * s, f.b * s), o.t.push(p[0], p[1]), r
    }
    patch(o, n, i, l, p, r = i0, s = !1, f = 0) {
        const e = this.stock(n.finish);
        for (let c = 0; c <= l; c++)
            for (let a = 0; a <= i; a++) {
                const u = a / i,
                    b = c / l,
                    x = p(u, b, a, c),
                    h = this.vertex(e, o, x, x[4] ?? n.color, r(u, b, a, c));
                if (a === i && f & 1 && e.join.push(h - i, h), c === l && f & 2 && e.join.push(h - l * (i + 1), h), a === i || c === l) continue;
                const d = h + i + 1;
                s ? e.faces.push(h, d, h + 1, d, d + 1, h + 1) : e.faces.push(h, h + 1, d, d, h + 1, d + 1)
            }
    }
    polygon(o, n, i, l) {
        const p = this.stock(n.finish),
            r = p.p.length / 3;
        for (let s = 0; s < i.length; s++) {
            const f = i[s],
                e = this.vertex(p, o, f, f[4] ?? n.color, l[s]);
            s > 1 && p.faces.push(r, e - 1, e)
        }
    }
    build(o) {
        const n = new U,
            i = new U;
        for (const [l, p] of this.parts) {
            const r = new O1;
            r.setIndex(p.faces);
            for (const [f, e, c] of [
                    ["position", p.p, 3],
                    ["color", p.c, 3],
                    ["uv", p.t, 2]
                ]) r.setAttribute(f, new T0(e, c));
            r.computeVertexNormals();
            const s = r.attributes.normal;
            for (let f = 0; f < p.join.length; f += 2) {
                const e = p.join[f],
                    c = p.join[f + 1];
                n.fromBufferAttribute(s, e).add(i.fromBufferAttribute(s, c)), !(n.lengthSq() < 1e-4) && (n.normalize(), s.setXYZ(e, n.x, n.y, n.z), s.setXYZ(c, n.x, n.y, n.z))
            }
            o(r, l)
        }
    }
}
const W = (t, o = "vinyl") => ({
    color: t,
    finish: o
});

function io(t, o, n, i, l, p = 12, r = !0) {
    const s = [],
        f = [];
    for (let e = 0; e < p; e++) {
        const c = (r ? 1 : -1) * Y * e / p;
        s.push(C1(c, i, l)), f.push([.5 + .49 * yt(c), .5 + .49 * ht(c)])
    }
    t.polygon(o, n, s, f)
}

function G0(t, o, n, i, l = 12) {
    t.patch(o, n, l, i.length - 1, (p, r, s, f) => {
        const [e, c, a] = i[f];
        return [...C1(Y * p, e, c), a]
    }, i0, !1, 1)
}

function f0(t, o, n, i, l, p = 6, r = !1) {
    const s = [],
        f = i.length,
        e = new A2;
    for (let c = 0; c < f; c++) {
        const a = ho(i[c]),
            u = ho(i[r ? (c + 1) % f : ge(f - 1, c + 1)]).sub(ho(i[r ? (c + f - 1) % f : we(0, c - 1)])).normalize(),
            b = s[c - 1];
        let x;
        b ? x = b.x.clone().applyQuaternion(e.setFromUnitVectors(b.tangent, u)) : x = u.clone().cross(ms(u.y) > .92 ? new U(1, 0, 0) : new U(0, 1, 0)).normalize();
        const h = u.clone().cross(x);
        s.push({
            p: a,
            tangent: u,
            x,
            y: h
        })
    }
    if (r) {
        const c = s[0],
            a = s[f - 1],
            u = a.x.clone().applyQuaternion(e.setFromUnitVectors(a.tangent, c.tangent)),
            b = Math.atan2(c.y.dot(u), c.x.dot(u));
        for (let x = 1; x < f; x++) {
            const h = s[x];
            h.x.applyAxisAngle(h.tangent, -b * x / f), h.y.crossVectors(h.tangent, h.x)
        }
        s.push(c)
    }
    t.patch(o, n, p, s.length - 1, (c, a, u, b) => {
        const {
            p: x,
            x: h,
            y: d
        } = s[b], m = typeof l == "number" ? l : l(a, b);
        return x.clone().addScaledVector(h, m * ht(Y * c)).addScaledVector(d, m * yt(Y * c)).toArray()
    }, i0, !1, r ? 3 : 1)
}

function $1(t, o, n, i, l, p = 12, r = 6) {
    const s = new g1(i.map(ho));
    f0(t, o, n, s.getPoints(p).map(f => f.toArray()), l, r)
}

function n0(t, o, n, i, l, p, r = 16, s = 10) {
    const f = (e, c) => {
        const a = e * Y,
            u = (c - .5) * (zn - .065);
        return [i * yt(a) * ht(u), l * yt(u), p * ht(a) * ht(u)]
    };
    t.patch(o, n, r, s, f, i0, !1, 1);
    for (const e of [0, 1]) {
        const c = Array.from({
            length: r
        }, (a, u) => f(u / r, e));
        e || c.reverse(), t.polygon(o, n, c, c.map(([a, u, b]) => [.5 + a / i, .5 + b / p]))
    }
}

function ct(t, o, n, i, l = 1) {
    const p = vt(o, n, i).scale(new U(l, l, l)),
        r = W(16052702),
        s = W(13226438),
        f = W(10333863),
        e = l < .76 ? 12 : 18;
    G0(t, p, r, [
        [.032, -.009, .61],
        [.031, -.0033],
        [.027, -.001, .9],
        [.024, 3e-4],
        [.019, .0011, .84],
        [.016, .0028],
        [.014, .0052, .85]
    ], e), G0(t, p, f, [
        [.014, .0052],
        [.013, .0069],
        [.011, .0077, .68],
        [.011, .009, .63]
    ], e), G0(t, p, s, [
        [.011, .009, .74],
        [.0137, .0095],
        [.0144, .012],
        [.014, .015],
        [.0119, .0166],
        [.009, .0169],
        [.008, .0156, .78]
    ], e), io(t, p, r, .008, .0156, e);
    const c = [
        [.009, .015, .0036],
        [.014, .019, .0042],
        [.019, .019, .0048],
        [.021, .016, .005],
        [.022, .009, .005],
        [.022, .003, .006],
        [.02, .001, .006]
    ];
    t.patch(p, W(15657686, "weld"), 3, c.length - 1, (a, u, b, x) => {
        const [h, d, m] = c[x];
        return [h, d + .0011 * yt(zn * a), m * (a * 2 - 1)]
    });
    for (const a of [-1, 1]) f0(t, p, r, c.map(([u, b, x]) => [u, b, a * x]), 9e-4, 4);
    if (l > .78) {
        for (let u = 1; u < 12; u++) {
            const b = u * Y / 12;
            f0(t, p, s, [C1(b, .0141, .011), C1(b, .0141, .0147)], 93e-5, 4)
        }
        const a = W(15000530);
        f0(t, p, a, [
            [-.004, .016, 0],
            [.004, .016, 0]
        ], 74e-5, 4), f0(t, p, a, [
            [0, .016, -.004],
            [0, .016, .004]
        ], 74e-5, 4)
    }
}

function Dn(t, o, n, i, l, p, r, s = 0, f = 0, e = 0) {
    const c = Q(o, n, i, l, s, f, e),
        a = p * .5;
    for (const u of [-1, 1]) n0(t, Q(c, u * a, 0, 0), r, .042, .009, .054, 12, 5);
    $1(t, c, r, [
        [-a, .002, 0],
        [-a, .047, 0],
        [-a + .021, .074, 0],
        [0, .077, 0],
        [a - .021, .074, 0],
        [a, .047, 0],
        [a, .002, 0]
    ], .013, 16, 8)
}
const e2 = W(16777215, "print"),
    s2 = (t, o, n, i, l = 3) => (p, r) => [(t + l + (n - 2 * l) * p) / 2048, 1 - (o + i - l - (i - 2 * l) * r) / 2048],
    ze = t => s2(0, 256 * t, 2048, 256),
    Mo = t => s2(t * 512, 1792, 512, 256);

function zo(t, o, n, i, l = 12, p = 5, r = !1) {
    t.patch(o, e2, l, p, n, i, r)
}
const P = {
        white: 16775915,
        cream: 16772548,
        red: 15613746,
        coral: 16738134,
        lemon: 16766514,
        orange: 16746537,
        fuchsia: 15941768,
        pink: 16746934,
        mint: 6153928,
        cyan: 4837358,
        blue: 1398964,
        navy: 1192538,
        lilac: 11178458,
        grape: 8472503,
        green: 4307294,
        lime: 12119381
    },
    {
        sin: zs,
        cos: vs,
        min: k2,
        max: $s,
        sqrt: Ss
    } = Math,
    X2 = W(16777215, "bead"),
    qs = [
        [1, -.078, .65],
        [.924, .399, .81],
        [.586, .843, .96],
        [0, 1.008, 1]
    ];

function As(t, o, n, i, l) {
    const p = new U(n.x * n.y, n.y * n.y - 1, n.z * n.y);
    p.lengthSq() < 1e-5 && p.set(0, 0, 1);
    const r = k2(1, p.length());
    p.normalize();
    const s = new U().crossVectors(n, p).normalize(),
        f = new o2().makeBasis(s, n, p).setPosition(o),
        e = i * (.54 + .288 * l()),
        c = i * (.929 + .144 * l()),
        a = i * (1 + r * (.205 + .538 * l())),
        u = i > .0041 ? 3 : 2,
        b = i > .0041 ? 8 : 6;

    function x(y, g) {
        const [z, w, M] = qs[g], v = vs(y), A = 1 + .205 * v * r;
        return [c * z * zs(y) * A, e * w, a * (z * v + .235 * r * w), M]
    }
    const h = t.stock(X2.finish),
        d = h.p.length / 3,
        m = d + u * b;
    for (let y = 0; y < u; y++)
        for (let g = 0; g < b; g++) {
            const z = x(g * Y / b, y + (u === 2 && y === 1 ? 1 : 0)),
                w = t.vertex(h, f, z, X2.color, [.5 + .413 * z[0] / c, .5 - .413 * z[2] / a]),
                M = d + y * b + (g + 1) % b;
            y === u - 1 ? h.faces.push(w, M, m) : h.faces.push(w, M, w + b, M, M + b, w + b)
        }
    t.vertex(h, f, x(0, 3), X2.color, [.5, .5])
}

function Ts(t) {
    const o = [];
    let n = 0;
    const i = new U,
        l = new U,
        p = new U,
        r = new U;
    for (const [s, f] of t.parts)
        if (["vinyl", "clear", "print", "plastic", "rubber"].includes(s))
            for (let e = 0; e < f.faces.length; e += 3) {
                if (i.fromArray(f.p, f.faces[e] * 3), l.fromArray(f.p, f.faces[e + 1] * 3), p.fromArray(f.p, f.faces[e + 2] * 3), i.y + l.y + p.y < .066) continue;
                l.sub(i), p.sub(i), r.crossVectors(l, p);
                const c = r.length();
                c < 27e-6 || r.y < -.306 * c || (n += .5 * (.575 * c + .425 * r.y), o.push({
                    area: n,
                    part: f,
                    i: e
                }))
            }
    return {
        area: n,
        pool: o
    }
}

function Ps(t, o, n) {
    const {
        area: i,
        pool: l
    } = Ts(t);
    if (!l.length) return;
    const p = k2(126, Math.round((4 + i * 51) * n)),
        r = new U,
        s = new U,
        f = new U,
        e = new U,
        c = [];
    for (let a = 0; a < p; a++) {
        const u = o() * i;
        let b = 0,
            x = l.length - 1;
        for (; b < x;) {
            const M = b + x >> 1;
            l[M].area < u ? b = M + 1 : x = M
        }
        const {
            part: h,
            i: d
        } = l[b];
        r.fromArray(h.p, 3 * h.faces[d]), s.fromArray(h.p, 3 * h.faces[d + 1]).sub(r), f.fromArray(h.p, 3 * h.faces[d + 2]).sub(r), e.crossVectors(s, f).normalize();
        const m = Ss(o()),
            y = m * o(),
            g = m - y,
            z = .00175 + .00421 * o() ** 2,
            w = (M, v, A) => {
                const T = r.clone().addScaledVector(s, M).addScaledVector(f, v);
                T.y < .013 || c.some(j => j.o.distanceToSquared(T) < (1.48 * (j.r + A)) ** 2) || (As(t, T, e, A, o), c.push({
                    o: T,
                    r: A
                }))
            };
        if (w(y, g, z), z > .0037 && o() > .42) {
            const M = k2(.79, $s(.1, z * 3.1 / s.length()));
            w(y * (1 - M) + M, g * (1 - M), .00169 + 98e-5 * o())
        }
    }
}
const Ko = 5.28,
    ve = .38,
    $e = .415,
    Se = .55,
    js = t => .68 + 2.93 * Math.exp(-.009 * t * t),
    B2 = Math.PI * 2,
    Xn = t => Math.sqrt(9.81 * t + 73e-6 * t * t * t),
    on = [
        [2, 2, 2.26, 2.17],
        [-4, 1, 1.92, .27],
        [1, -6, 1.28, 4.77],
        [7, -3, .91, 1.21],
        [-6, -7, .77, 3.45],
        [5, 10, .62, 1.59],
        [-13, 5, .48, 5.31],
        [12, -11, .43, 2.33],
        [-1, 17, .35, 3.97],
        [17, 12, .29, 1.67],
        [9, -21, .24, 4.84],
        [-23, -8, .23, .18],
        [-16, 20, .21, 3.03],
        [28, 2, .18, 5.78],
        [5, 31, .16, 2.18],
        [-27, -19, .14, 6.01],
        [25, -27, .13, 1.06],
        [-15, 37, .12, 3.22]
    ].map(([t, o, n, i]) => {
        const l = B2 * Math.hypot(t, o) / Ko;
        return [B2 * t / Ko, B2 * o / Ko, n * .001, Xn(l), Xn(3 * l), i, js(l)]
    });

function tn(t, o, n, i) {
    const l = t > 13 && o > -58,
        p = !l && o > -60,
        r = .34 * (l ? Se : 1),
        s = .411 * o + .27 * n,
        f = .57 * t - .35 * o - .21 * n,
        e = .483 * t - .33 * n,
        c = .51 * o + .31 * t + .18 * n,
        a = t + .31 * Math.sin(s) + .18 * Math.cos(f),
        u = o + .29 * Math.sin(e) + .17 * Math.sin(c);
    let b = 0,
        x = 0,
        h = 0;
    for (let g = 0; g < on.length; g++) {
        const [z, w, M, v, A, T, j] = on[g], I = l ? M * j : M, C = z * a + w * u - v * n + T, _ = z * (3 * u + .391 * Ko) + w * (-3 * a + .573 * Ko) - A * n + T, D = I * Math.cos(C), G = r * M * Math.cos(_);
        h += I * Math.sin(C) + r * M / 3 * Math.sin(_), b += D * z - G * w, x += D * w + G * z
    }
    const d = p ? ve : l ? $e : 1,
        m = .18 * Math.sin(f),
        y = .17 * Math.cos(c);
    return i.x = (b * (1 - .57 * m) + x * (.29 * .483 * Math.cos(e) + .31 * y)) * d, i.y = (p ? -.03 : -.13) + h * d, i.z = (x * (1 + .51 * y) + b * (.31 * .411 * Math.cos(s) + .35 * m)) * d, i
}
const I1 = t => t.toFixed(10),
    Ia = `
const float waterCell = ${I1(Ko)};
const float waterBathGain = ${I1(ve)};
const float waterIrisGain = ${I1($e)};
const float waterIrisDetail = ${I1(Se)};
vec2 waterCoordinates(vec2 p,float t) {
  return (p + vec2(.31*sin(.411*p.y+.27*t)+.18*cos(.57*p.x-.35*p.y-.21*t),
                   .29*sin(.483*p.x-.33*t)+.17*sin(.51*p.y+.31*p.x+.18*t)))/waterCell;
}
vec2 waterGradient(vec2 p,float t,vec2 g) {
  float s=.18*sin(.57*p.x-.35*p.y-.21*t);
  float c=.17*cos(.51*p.y+.31*p.x+.18*t);
  return vec2(g.x*(1.-.57*s)+g.y*(.29*.483*cos(.483*p.x-.33*t)+.31*c),
              g.y*(1.+.51*c)+g.x*(.31*.411*cos(.411*p.y+.27*t)+.35*s));
}
vec2 waterCapillaryUV(vec2 uv) { return vec2(3.*uv.y,-3.*uv.x)+vec2(.391,.573); }
vec3 waterCombine(vec3 base, vec3 shortWaves) {
  return base + .34*vec3(-shortWaves.z,shortWaves.y/3.,shortWaves.x);
}
`,
    Va = `
precision highp float;
uniform float waterTime;
uniform bool irisProjection;
in vec2 uv;
layout(location=0) out vec4 field;
layout(location=1) out vec4 capillary;
void mode(inout vec3 longWave,inout vec3 shortWave,vec2 k,float height,float freq,float shortFreq,float phi,float band) {
  vec2 a=(dot(k,uv)*${I1(Ko)}+phi)-vec2(freq,shortFreq)*waterTime;
  vec2 dh=height*cos(a), h=height*sin(a);
  longWave+=vec3(k.x*dh.x,h.x,k.y*dh.x)*(irisProjection?band:1.);
  shortWave+=vec3(k.x*dh.y,h.y,k.y*dh.y);
}
void main() {
  vec3 w=vec3(0.),c=vec3(0.);
  ${on.map(([t,o,n,i,l,p,r])=>`mode(w,c,vec2(${I1(t)},${I1(o)}),${I1(n)},${I1(i)},${I1(l)},${I1(p)},${I1(r)});`).join(`
  `)}
  field=vec4(w,dot(w.xz,w.xz));
  capillary=vec4(c,dot(c.xz,c.xz));
}`;

function Is(t) {
    const o = t === "Frite en mousse",
        n = t.startsWith("Matelas"),
        i = t === "Ballon de plage" || t === "Water-polo",
        l = t.startsWith("Bouée"),
        p = ["Orque", "Crocodile", "Dauphin", "Dauphin junior", "Grand canard", "Flamant rose"].includes(t);
    return o || n || i || l || p || t === "Canot Alcyon 180" ? {
        flex: o ? .73 : n ? .47 : p ? .22 : l ? .137 : i ? 0 : .18,
        compliance: o ? .29 : i ? .186 : .144,
        xx: 0,
        xz: 0,
        zz: 0,
        axisX: 0,
        axisZ: 1,
        centre: 0,
        bend: 0,
        a: 1,
        b: 0,
        d: 1
    } : null
}

function Bn(t, o, n, i, l) {
    if (!t) return;
    const p = t.compliance * i / l;
    t.xx += p * o * o, t.xz += p * o * n, t.zz += p * n * n
}

function Vs(t, o, n, i, l, p, r, s) {
    if (!t.flex) return;
    const f = (s.x - r.x) * i + (s.z - r.z) * l,
        e = t.flex * f / (4 * p + .26);
    t.axisX = i, t.axisZ = l, t.centre = o * i + n * l, t.bend = e / (1 + Math.abs(e) * 17)
}

function Ca(t, o, n, i) {
    const {
        xx: l,
        xz: p,
        zz: r,
        bend: s
    } = i, f = l + r;
    if (f > 0) {
        const e = 1 / (1 + 25 * f),
            c = i.a = 1 + e * (.35 * r - l),
            a = i.b = -1.35 * e * p,
            u = i.d = 1 + e * (.35 * l - r),
            b = 1 / (c * u - a * a);
        for (let x = o; x <= o + 12; x += 4) {
            const h = t[x],
                d = t[x + 2];
            t[x] = c * h + a * d, t[x + 1] *= b, t[x + 2] = a * h + u * d
        }
        t[o + 12] += (1 - c) * n.x - a * n.z, t[o + 13] += (1 - b) * n.y, t[o + 14] += (1 - u) * n.z - a * n.x
    } else i.a = i.d = 1, i.b = 0;
    s && (t[o + 3] = i.axisX, t[o + 7] = i.axisZ, t[o + 11] = i.centre, t[o + 15] = s)
}

function _a(t, o, n, i, l, p, r, s) {
    const {
        a: f,
        b: e,
        d: c
    } = t, a = o * (f * p - e * r), u = o * (e * p - c * r), b = n * (f * r + e * p), x = n * (e * r + c * p), h = a * a + b * b, d = a * u + b * x, m = u * u + x * x, y = (h + m) * .5, g = Math.hypot((h - m) * .5, d);
    return s.rx = Math.sqrt(y + g), s.rz = Math.sqrt(Math.max(0, y - g)), s.yaw = .5 * Math.atan2(-2 * d, h - m), s.x = f * i + e * l, s.z = e * i + c * l, s
}
const {
    sin: Z1,
    cos: No,
    sqrt: qe,
    min: Oo,
    max: Qt,
    hypot: Ae,
    atan2: Wn,
    PI: W2
} = Math, At = 16777215, nn = (t, o, n) => Qt(o, Oo(n, t));

function Cs(t) {
    const o = {
        transparent: !0,
        opacity: .414,
        side: P0,
        depthWrite: !1,
        roughness: .165
    };
    return {
        bead: t.mat("bead", At, {
            transparent: !0,
            opacity: .44,
            roughness: .05
        }),
        print: t.mat("vinyl", At, {
            map: "/second/toys.webp"
        }),
        clear: t.mat("vinyl", At, o),
        clearEdge: t.mat("vinyl", At, {
            ...o,
            opacity: .718
        }),
        weld: t.mat("vinyl", At, {
            side: P0,
            roughness: .292
        })
    }
}

function en(t, o, n, i, l) {
    const p = new Ms,
        r = new st;
    return r.name = i, l(p), p.build((s, f) => {
        const e = n[f] ?? o.mat(f),
            c = new n2(s, e);
        e.transparent && (c.userData.noShadow = !0), c.name = i + " · " + f, r.add(c)
    }), t.add(r), r
}

function _s(t, o, n, i) {
    let l = 1 / 0,
        p = -1 / 0,
        r = 1 / 0,
        s = -1 / 0;
    for (const f of t.children) {
        const {
            index: e,
            attributes: c
        } = f.geometry, a = c.position.array, u = e.array, b = (x, h) => {
            const d = a[x + 1],
                m = a[h + 1];
            if (d > 0 == m > 0) return;
            const y = d / (d - m),
                g = a[x] + y * (a[h] - a[x]),
                z = a[x + 2] + y * (a[h + 2] - a[x + 2]);
            l = Oo(l, g), p = Qt(p, g), r = Oo(r, z), s = Qt(s, z)
        };
        for (let x = 0; x < u.length; x += 3) {
            const h = 3 * u[x],
                d = 3 * u[x + 1],
                m = 3 * u[x + 2];
            b(h, d), b(d, m), b(m, h)
        }
    }
    return l < p && r < s ? {
        rx: (p - l) * .5,
        rz: (s - r) * .5,
        hole: i,
        ox: (l + p) * .5,
        oz: (r + s) * .5
    } : {
        rx: o,
        rz: n,
        hole: i,
        ox: 0,
        oz: 0
    }
}

function Te(t, o, n, i, l, p, r) {
    o.userData.toyContact ??= _s(o, n, i, l), r !== void 0 && (o.userData.skin = r), t.waterToys ??= [], t.waterToys.push(o), o.rotation.order = "YXZ", t.dynamic?.(o, p)
}

function It(t, o, n) {
    const i = (o * t.c - n * t.s) * t.rx,
        l = (n * t.c + o * t.s) * t.rz;
    return qe(i * i + l * l)
}

function Gn(t) {
    const o = It(t, 1, 0),
        n = It(t, 0, 1);
    if (t.x = nn(t.x, t.west + o, t.east - o), t.z = nn(t.z, t.north + n, t.south - n), t.west > 10) {
        const i = t.x - 21.7,
            l = t.z + 78.9,
            p = Ae(i, l);
        if (p < 3.39 && p > 0) {
            const r = 2.017 + It(t, i / p, l / p);
            p < r && (t.x = 21.7 + i * r / p, t.z = -78.9 + l * r / p)
        }
    }
}

function Ds(t, o) {
    const n = o.x - t.x,
        i = o.z - t.z,
        l = n * n + i * i;
    if (l > (t.size + o.size + .061) ** 2 || l < 1e-12) return;
    const p = qe(l),
        r = n / p,
        s = i / p,
        f = It(t, r, s),
        e = It(o, r, s),
        c = f + e + .013 - p,
        a = .023;
    if (c <= -a) return;
    const u = c >= a ? c : .25 * (c + a) ** 2 / a,
        b = o.mass / (t.mass + o.mass),
        x = u * b,
        h = u - x;
    Bn(t.skin, r, s, x, f), Bn(o.skin, r, s, h, e), t.x -= r * x, t.z -= s * x, o.x += r * h, o.z += s * h;
    const d = (m, y) => {
        const g = (m.c * r - m.s * s) * (m.s * r + m.c * s);
        m.twist += y * g * (m.rx - m.rz) / m.mass
    };
    d(t, x), d(o, h)
}
const Pe = new U,
    Xs = new U;

function Bs(t, o) {
    const {
        group: n,
        x: i,
        z: l,
        phase: p,
        size: r
    } = t, {
        ox: s,
        oz: f,
        rz: e
    } = n.userData.toyContact, c = t.yaw + nn(t.twist, -.086, .086), a = No(c), u = Z1(c), b = i + a * s + u * f, x = l - u * s + a * f, h = .462 * e, d = tn(b - u * h, x - a * h, o, Pe), m = tn(b + u * h, x + a * h, o, Xs);
    t.skin && Vs(t.skin, b, x, u, a, h, d, m);
    const y = 1 / (1 + 4 * r),
        g = (m.y - d.y) / (.018 + h * 2),
        z = ((d.x + m.x) * a - (d.z + m.z) * u) * .5 * y,
        w = -g + (.011 + .026 * y) * Z1(.741 * o + p),
        M = z + (.012 + .022 * y) * No(.822 * o + p * 1.63);
    n.position.set(i, (d.y + m.y) * .5 - s * M + f * w, l), n.rotation.set(w, c, M, "YXZ")
}
const Ws = new WeakMap;

function Gs(t, o) {
    const n = Cs(o),
        i = [],
        l = [],
        p = o.rng(317479),
        r = o.rng(44637);
    let s = null;

    function f(u) {
        if (s !== u) {
            s = u;
            for (const b of i) {
                const x = b.speed * u,
                    h = x + b.phase;
                b.skin && (b.skin.xx = b.skin.xz = b.skin.zz = 0);
                const d = .032 * Z1(.116 * u + .317 * b.homeX + .363 * b.homeZ);
                b.x = b.homeX + d + .111 * No(.172 * u - .456 * b.homeZ) + b.sway * (.624 * Z1(h) + .343 * Z1(.39 * x + b.phase * 2.7)), b.z = b.homeZ - d + .114 * Z1(.161 * u + .441 * b.homeX) + b.sway * (.711 * No(.857 * x + b.phase) + .25 * Z1(.484 * x)), b.yaw = b.heading + b.spin * (.687 * Z1(.773 * x + b.phase) + .343 * No(.429 * x + b.phase * 2.3)), b.twist = 0, b.c = No(b.yaw), b.s = Z1(b.yaw), Gn(b)
            }
            for (let b = 0; b < 5; b++) {
                for (const [x, h] of l) Ds(x, h);
                for (const x of i) Gn(x)
            }
            for (const b of i) Bs(b, u)
        }
    }

    function e(u, b, x, h, d, m, y, {
        drift: g = .172,
        spin: z = .123,
        hole: w = 0
    } = {}, M) {
        const v = b > 10,
            A = v ? Oo(b - 16, 25 - b, x + 82, -70 - x) : Oo(b + 11, 5 - b, x + 90, -64 - x),
            T = M ?? en(t, o, n, u, C => {
                if (y(C), Qt(d, m) > .173) {
                    const _ = A < 1.7 ? 1.208 : A < 3.41 ? .967 : .524;
                    Ps(C, r, _)
                }
            }),
            j = Is(u),
            I = {
                group: T,
                skin: j,
                homeX: b,
                homeZ: x,
                heading: h,
                rx: d,
                rz: m,
                drift: g,
                sway: .693 * g,
                spin: z,
                phase: p() * Y,
                speed: .107 + .123 * p(),
                mass: .018 + d * m,
                size: Qt(d, m),
                west: v ? 16.065 : b < -8 ? -10.918 : -7.812,
                east: v ? 24.935 : b < -8 ? -8.192 : 4.918,
                north: v ? -81.94 : -89.921,
                south: v ? -70.063 : -64.08
            };
        for (const C of i) {
            if (C.homeX > 10 !== v) continue;
            const _ = Ae(C.homeX - b, C.homeZ - x);
            I.sway = Oo(I.sway, .233 * _), C.sway = Oo(C.sway, .233 * _), _ < C.size + I.size + C.drift + I.drift + .344 && l.push([C, I])
        }
        return i.push(I), Ws.set(T, I), Te(o, T, d, m, w, f, j), T
    }

    function c(u, b, x, h, d) {
        const m = en(t, o, n, u, d);
        return m.position.set(b, b > 10 ? -.38 : -2.72, x), m.rotation.y = h, m
    }

    function a(u) {
        f(0), Ys(t, o, n, u)
    }
    return {
        launch: e,
        sink: c,
        finish: a
    }
}

function Ys(t, o, n, i) {
    const p = 1.8532857142857144,
        r = 12,
        s = [P.red, P.red, P.blue, P.cyan, P.lemon, P.blue, P.blue, P.blue, P.blue, P.lemon, P.cyan, P.blue, P.red, P.red],
        f = Array.from({
            length: 15
        }, () => new U);
    let e = null;

    function c(a) {
        if (e !== a) {
            e = a;
            for (let u = 0; u <= 14; u++) {
                const b = u / 14,
                    x = -89.973 + p * u,
                    h = -8 + Z1(b * W2) * (.031 * Z1(b * Y + .415 * a) + .018 * No(.722 * a + b * 5 * W2)),
                    d = u === 0 || u === 14 ? -.156 : tn(h, x, a, Pe).y;
                f[u].set(h, d, x)
            }
        }
    }
    for (let a = 0; a < 14; a++) {
        let b = function(x) {
            c(x);
            const h = f[a],
                d = f[a + 1];
            u.position.lerpVectors(h, d, .5);
            const m = Wn(d.x - h.x, p);
            u.rotation.set(-Wn(d.y - h.y, p), m, 0, "YXZ")
        };
        const u = i?.[a] ?? en(t, o, n, "Ligne d’eau " + (a + 1), x => {
            const h = p * .5;
            f0(x, F, W(P.white, "fabric"), [
                [0, 0, -h - .002],
                [0, 0, h + .002]
            ], .009, 7);
            for (let d = 0; d < r; d++) {
                const m = p * ((d + .5) / r - .5),
                    y = Q(F, 0, 0, m, 0, W2 / 2),
                    z = (a <= 1 || a >= 12 ? d === 6 : d === 0 || d === 11) ? P.white : s[a];
                G0(x, y, W(z, "plastic"), [
                    [.009, -.071, .758],
                    [.041, -.068],
                    [.059, -.055],
                    [.059, -.039],
                    [.042, -.031, .853],
                    [.042, .031, .853],
                    [.059, .039],
                    [.059, .055],
                    [.041, .068],
                    [.009, .071, .758]
                ], 12), (d + 2 * a) % 5 === 0 && G0(x, y, W(P.white, "plastic"), [
                    [.0425, -.009],
                    [.0425, .009]
                ], 12)
            }
        });
        Te(o, u, .058, p * .504, 0, b), b(0)
    }
}
const sn = {
    lockers: [0, 0, 1024, 150],
    shower: [1024, 0, 1024, 150],
    pool: [0, 150, 1024, 150],
    footbath: [1024, 150, 1024, 150],
    exit: [0, 300, 1024, 150],
    bare: [1024, 300, 1024, 150],
    shoes: [0, 450, 1024, 150],
    dry: [1024, 450, 1024, 150],
    rowA: [0, 600, 1024, 150],
    extension: [1024, 600, 1024, 150],
    water: [0, 750, 1024, 150],
    rowB: [1024, 750, 1024, 150],
    lesson: [0, 900, 512, 652],
    rules: [512, 900, 512, 652],
    programme: [1024, 900, 512, 652],
    depth: [1536, 900, 512, 652],
    dryer: [0, 1744, 256, 304],
    dial: [256, 1744, 256, 304],
    soap: [512, 1744, 256, 304],
    patch: [768, 1744, 256, 304],
    panel: [1024, 1744, 256, 304],
    danger: [1280, 1744, 256, 304],
    grade: [1536, 1744, 256, 304],
    swing: [1792, 1744, 256, 304]
};
for (let t = 0; t < 48; t++) sn[t + 1] = [t % 16 * 128, 1552 + 64 * Math.floor(t / 16), 128, 64];
const o0 = Math.PI,
    O0 = o0 / 2,
    b0 = 2 * o0,
    m1 = 1587053,
    s0 = 1791393,
    d0 = 1547679,
    r0 = 14178353,
    ao = 16038450,
    Q1 = 10303275,
    X = 16315102,
    M0 = 15654588,
    gt = 1451826,
    Z = 11253687,
    t0 = 14014932,
    K0 = 2699312,
    {
        cos: Zs,
        sin: Fs,
        atan2: Qs,
        abs: Rs,
        min: Vt,
        max: x2
    } = Math,
    ft = t => new U(...t);

function B(t, o = 0, n = 0, i = 0, l = 0) {
    const p = new st;
    return p.position.set(o, n, i), p.rotation.set(0, l, 0, "YXZ"), t.add(p), p
}

function X0(t, o, n, i = 0, l = 0, p = 0, r = 0) {
    const s = new n2(o, n);
    return s.position.set(i, l, p), s.rotation.set(0, r, 0, "YXZ"), t.add(s), s
}

function T1(t) {
    return t.userData.noShadow = !0, t.userData.noBake = !0, t
}

function Ct(t, o, n, i, l) {
    const p = t.attributes.uv;
    for (let r = 0; r < p.count; r++) p.setXY(r, o + i * p.getX(r), n + l * p.getY(r));
    return t
}

function y1(t, o, n, i, l, p = !1) {
    const r = [],
        s = [],
        f = [],
        e = [];
    for (let a = 0; a <= i; a++)
        for (let u = 0; u <= n; u++) {
            const [b, x, h, d = 1] = l(u / n, a / i, u, a);
            if (r.push(...b), s.push(x, h), typeof d == "number" ? f.push(d, d, d) : f.push(...d), u === n || a === i) continue;
            const m = r.length / 3 - 1,
                y = m + n + 1;
            p ? e.push(m, y, m + 1, y, y + 1, m + 1) : e.push(m, m + 1, y, y, m + 1, y + 1)
        }
    const c = new O1;
    return c.setAttribute("position", new T0(r, 3)), c.setAttribute("uv", new T0(s, 2)), c.setAttribute("color", new T0(f, 3)), c.setIndex(e), c.computeVertexNormals(), X0(t, c, o)
}

function Es(t, o) {
    if (!o) return t.map(ft);
    const n = t.map(ft),
        i = [n[0]];
    for (let l = 1; l < n.length - 1; l++) {
        const p = n[l].clone().sub(n[l - 1]),
            r = n[l + 1].clone().sub(n[l]),
            s = Vt(p.length(), r.length()) * .477;
        p.normalize(), r.normalize();
        const f = p.clone().cross(r).normalize(),
            e = p.angleTo(r);
        if (e < .01 || e > o0 - .01) {
            i.push(n[l]);
            continue
        }
        const c = Math.tan(e / 2),
            a = Vt(s, o * c),
            u = n[l].clone().addScaledVector(p, -a),
            b = u.clone().addScaledVector(f.clone().cross(p), a / c),
            x = u.sub(b),
            h = x2(3, Math.ceil(e * 3.4));
        for (let d = 0; d <= h; d++) i.push(b.clone().add(x.clone().applyAxisAngle(f, e * d / h)))
    }
    return i.push(n.at(-1)), i
}

function Ls(t, o = 392765) {
    const n = t.rng(o),
        i = m => m[Math.floor(n() * m.length)],
        {
            box: l,
            rod: p,
            mat: r
        } = t,
        s = new Map,
        f = new Map;

    function e(m, y, g, z, w, M, v, A, T, j = .01, I = 0) {
        j = Vt(j, v * .47, A * .47, T * .47);
        const C = [v, A, T, j].join();
        let _ = s.get(C);
        return _ || (_ = new fs(v, A, T, 1, j), s.set(C, _)), X0(m, _, r(y, g), z, w, M, I)
    }

    function c(m, y, g, z, w, M, v, A, T, j = 12, I = 7) {
        const C = X0(m, new me(1, j, I), r(y, g), z, w, M);
        return C.scale.set(v / 2, A / 2, T / 2), C
    }

    function a(m, y, g, z, w, M = 0, v = 8) {
        const A = Es(z, M),
            T = [],
            j = [],
            I = [],
            C = [];
        let _ = 0,
            D = null;
        for (let R = 0; R < A.length; R++) {
            const e0 = A[x2(0, R - 1)],
                H = A[Vt(A.length - 1, R + 1)],
                p0 = A[R].clone().sub(e0).normalize().add(H.clone().sub(A[R]).normalize()).normalize();
            D || (D = Rs(p0.y) > .92 ? ft([1, 0, 0]) : ft([0, 1, 0]));
            const x0 = D.clone().cross(p0).normalize();
            D = p0.clone().cross(x0), _ += e0.distanceTo(A[R]);
            for (let h0 = 0; h0 <= v; h0++) {
                const c0 = b0 * h0 / v,
                    P1 = x0.clone().multiplyScalar(Zs(c0)).addScaledVector(D, Fs(c0));
                if (T.push(...A[R].clone().addScaledVector(P1, w).toArray()), j.push(...P1.toArray()), I.push(c0 * w, _), h0 === v || R === A.length - 1) continue;
                const I0 = R * (v + 1) + h0,
                    V0 = I0 + v + 1;
                C.push(I0, I0 + 1, V0, V0, I0 + 1, V0 + 1)
            }
        }
        const G = new O1;
        G.setIndex(C);
        for (const [R, e0, H] of [
                ["position", T, 3],
                ["normal", j, 3],
                ["uv", I, 2]
            ]) G.setAttribute(R, new T0(e0, H));
        return X0(m, G, r(y, g))
    }

    function u(m, y, g, z, w, M, v, A = 12, T = "y") {
        const j = A + ":" + v.flat().join();
        let I = f.get(j);
        if (!I) {
            I = new ye(v.map(D => new F0(...D)), A), I.normalizeNormals();
            const _ = v.map(D => D[1]);
            Ct(I, 0, 0, b0 * x2(...v.map(D => D[0])), x2(..._) - Vt(..._)), f.set(j, I)
        }
        const C = X0(m, I, r(y, g), z, w, M);
        return T === "x" && (C.rotation.z = -O0), T === "z" && (C.rotation.x = O0), C
    }

    function b(m, y, g, z, w, M, v, A, T = 16, j = 5) {
        const I = Ct(new xo(v, A, j, T), 0, 0, b0 * v, b0 * A);
        return X0(m, I, r(y, g), z, w, M)
    }

    function x(m, y, g, z, w, M, v, A = 0) {
        const [T, j, I, C] = sn[y], _ = y <= 48 ? 1.5 : 2.5, D = Ct(new lo(M, v), (T + _) / 2048, 1 - (j + C - _) / 2048, (I - 2 * _) / 2048, (C - 2 * _) / 2048);
        return T1(X0(m, D, r("approachPrint", 16777215, {
            map: "/second/approach-print.webp",
            roughness: .36,
            metalness: .035
        }), g, z, w, A))
    }

    function h(m, y, g, z, w, M, v = 0, A = m1) {
        const T = B(m, g, z, w, v),
            j = sn[y],
            I = M * j[3] / j[2];
        l(T, "paint", A, 0, 0, .014, M + .018, I + .018, .029), x(T, y, 0, 0, .0296, M, I);
        for (const C of [-1, 1]) {
            const _ = C * (M * .5 - .011);
            T1(p(T, "metal", Z, [_, 0, .029], [_, 0, .033], .0042, 7))
        }
        return T
    }

    function d(m, y, g, z, w, M = 0, v = -.9, A = 3.9) {
        m.updateWorldMatrix(!0, !1);
        const T = ft([y, 0, g]).applyMatrix4(m.matrixWorld),
            j = ft([0, 0, 1]).transformDirection(m.matrixWorld);
        t.block(T.x, T.z, z, w, M + Qs(j.x, j.z), v, A)
    }
    return {
        kit: t,
        mat: r,
        box: l,
        rod: p,
        soft: e,
        pipe: a,
        lathe: u,
        globe: c,
        ring: b,
        panel: x,
        sign: h,
        block: d,
        random: n,
        pick: i
    }
}
const {
    sin: dt,
    cos: d2,
    abs: Ns,
    min: Os,
    max: Us
} = Math, Hs = -2.885, rt = [-31.84, -32.5, -34.42, -36.5, -37.5, -39.62, -41.5, -41.9], G2 = [13221291, 14604231, 16051938, 12037524, 14537145, 15655626, X], j2 = {};
for (const t of ["concrete", "iron"]) {
    const [o, n, i, l] = hs[t];
    j2[t] = {
        map: "/surface/" + t + ".webp",
        normalMap: "/surface/" + t + "-n.webp",
        repeat: !0,
        size: o,
        roughness: n,
        metalness: i,
        bump: l
    }
}

function _o(t, o, n = "iron") {
    return o.material = t.mat(n, o.material.color.getHex(), j2[n]), o
}

function Z0(t) {
    return -.15 * Us(0, Os(4, -t - 32.5, t + 41.5))
}

function $o(t, o, n, i, l, p, r, s, f, e) {
    const c = ds(p, s, Ns(f - e)),
        a = c.attributes.position,
        u = (f + e) * .5;
    for (let h = 0; h < a.count; h++) a.setY(h, a.getY(h) + Z0(u + a.getZ(h)));
    c.computeVertexNormals();
    const b = n === "concrete" ? "concrete" : "iron",
        x = e >= -37 && (n === "concrete" || n === "paint");
    if (x) {
        const h = c.attributes.uv,
            d = l >= 0 ? 1.649 : 0;
        for (let m = 0; m < h.count; m++) {
            const y = m < 8 ? (m < 4 ? -f : e) + d : l - p * .5,
                g = m >= 8 && m < 16 ? -f : r - s * .5;
            h.setXY(m, h.getX(m) + y, h.getY(m) + g)
        }
    }
    return X0(t, c, o.mat(n, i, x ? j2[b] : {}), l, r, u)
}

function Yn(t, o, n, i, l, p, r = !1) {
    const s = o.mat(r ? "paint" : "concrete", p, {
        ...n >= -36.5 && !r ? j2.concrete : {},
        side: P0
    });
    if (y1(t, s, 26, 1, (e, c) => {
            const a = n + c * (i - n);
            return [
                [-l * d2(o0 * e), 1.98 + (.74 - (1.32 - l)) * dt(o0 * e) + Z0(a), a], e * 3.296, a, .79 + .21 * dt(o0 * e)
            ]
        }), !!r)
        for (const e of [n, i]) y1(t, s, 26, 1, (c, a) => {
            const u = .01 + a * (1.32 - l);
            return [
                [-(1.33 - u) * d2(o0 * c), 1.98 + (.75 - u) * dt(o0 * c) + Z0(e), e], c * 3.296, u, .87
            ]
        })
}

function Js(t, o) {
    const {
        box: n,
        rod: i,
        pipe: l,
        soft: p,
        lathe: r,
        panel: s,
        block: f
    } = o, e = B(t, -1.318, Z0(-33.68), -33.68, O0);
    _o(o, n(e, "iron", 9206890, 0, 1.35, .037, .826, .914, .072)), n(e, "paint", 5400930, 0, 1.35, .112, .778, .864, .142), _o(o, p(e, "paint", 12047040, 0, 1.35, .196, .756, .835, .046, .017));
    for (const a of [1.029, 1.662]) {
        i(e, "iron", 4936008, [-.377, a - .039, .204], [-.377, a + .039, .204], .015);
        for (const u of [-.339, .339]) i(e, "metal", Z, [u, a, .218], [u, a, .227], .008, 6)
    }
    s(e, "danger", -.147, 1.373, .2195, .203, .241), s(e, "grade", .119, 1.551, .2195, .143, .17), r(e, "iron", K0, .261, 1.345, .221, [
        [.048, -.002],
        [.048, .013],
        [.041, .025],
        [.006, .025]
    ], 12, "z"), i(e, "metal", t0, [.261, 1.345, .236], [.261, 1.345, .248], .012, 8);
    for (const [a, u] of [7750194, 3302995, 11433527].entries()) {
        const b = .04 + a * .07;
        i(e, "metal", Z, [b, 1.393, .216], [b, 1.393, .232], .027, 12), i(e, a === 1 ? "light" : "glass", u, [b, 1.393, .231], [b, 1.393, .245], .022, 10)
    }
    for (const a of [.06, .18]) i(e, "steel", gt, [a, 1.2, .218], [a, 1.2, .233], .038, 10), i(e, "plastic", a < .1 ? Q1 : 3692632, [a, 1.2, .228], [a, 1.2, .248], .027, 10);
    for (let a = 0; a < 5; a++) n(e, "iron", gt, -.154, .997 + a * .017, .219, .246, .01, .004), n(e, "paint", 8685945, -.154, 1.002 + a * .017, .222, .251, .005, .01);
    for (let a = 0; a < 3; a++) {
        const u = -.22 + .125 * a;
        i(e, "iron", K0, [u, 1.75, .104], [u, 1.826, .104], .037, 7), l(e, "iron", 8416340, [
            [u, 1.806, .104],
            [u, 1.94, .104],
            [u, 2.067, .169],
            [u, 2.067, .312]
        ], .022, .076)
    }
    for (let a = 0; a < 2; a++) {
        const u = .18 + .091 * a;
        l(e, "iron", 7760981, [
            [u, .96, .092],
            [u, .68, .092],
            [u, .55, .051],
            [u, -.161, .051]
        ], .025, .06)
    }
    f(e, 0, .118, .838, .244);
    const c = B(t, 1.32, Z0(-35.04), -35.04, -O0);
    for (const a of [-.15, .15]) {
        const u = a < 0 ? .195 : .364,
            b = (a < 0 ? 2.191 : 2.318) + a * .15;
        _o(o, l(c, "pipe", 12755590, [
            [a, -.09, .076],
            [a, b, .076],
            [a, b, u]
        ], .047, .119, 11)), i(c, "metal", 8678225, [a, b, u - .082], [a, b, u - .059], .064, 10), i(c, "metal", 9270626, [a, 1.731, .076], [a, 1.774, .076], .051, 12), i(c, "pipe", a > 0 ? s0 : Q1, [a, 1.74, .076], [a, 1.76, .076], .053, 12);
        for (const h of [.44, 1.051, 1.54, 1.856]) i(c, "iron", 6506806, [a, h - .026, .076], [a, h + .026, .076], .062, 9);
        i(c, "metal", Z, [a, 1.03, .095], [a, 1.03, .186], .022);
        const x = B(c, a, 1.03, .194, 0);
        x.rotation.z = a, o.ring(x, "paint", a > 0 ? s0 : Q1, 0, 0, 0, .082, .009, 14, 5);
        for (let h = 0; h < 3; h++) {
            const d = h * b0 / 3;
            i(x, "paint", a > 0 ? s0 : Q1, [0, 0, 0], [.081 * d2(d), .081 * dt(d), 0], .007, 6)
        }
        i(x, "brass", 13738329, [0, 0, -.013], [0, 0, .014], .014, 6)
    }
    i(c, "brass", 11967339, [-.15, 1.53, .1], [-.15, 1.53, .194], .016), r(c, "iron", K0, -.15, 1.53, .154, [
        [.077, -.021],
        [.079, .024],
        [.072, .034],
        [.066, .034]
    ], 20, "z"), i(c, "porcelain", X, [-.15, 1.53, .174], [-.15, 1.53, .181], .069, 18), s(c, "dial", -.15, 1.53, .182, .098, .117), i(c, "paint", Q1, [-.15, 1.53, .185], [-.126, 1.564, .185], .0023, 5), n(c, "paint", M0, -.446, 1.326, .023, .264, .307, .049), s(c, "panel", -.446, 1.326, .0485, .243, .29), f(c, 0, .102, .473, .203)
}

function Ks(t, o) {
    const n = B(t, Hs);
    n.name = "Galerie de liaison";
    const {
        box: i,
        pipe: l,
        block: p,
        rod: r,
        sign: s,
        mat: f
    } = o;
    for (let a = 0; a < rt.length - 1; a++) {
        const u = rt[a],
            b = rt[a + 1],
            x = a >= 4;
        a === 3 ? ($o(n, o, "concrete", 11905944, 0, 2.64, -.1, .2, u, -37), $o(n, o, "deckTile", 15256997, 0, 2.64, -.1, .2, -37, b)) : $o(n, o, x ? "deckTile" : "concrete", x ? 15256997 : G2[a], 0, 2.64, -.1, .2, u, b);
        for (const h of [-1, 1]) {
            const d = 1.32 * h;
            $o(n, o, "concrete", G2[a], d + h * .093, .186, .99, 1.98, u, b), $o(n, o, x ? "wallTile" : "paint", x ? 10341052 : [8097157, 9740948, 9806736, 8030583][a], d - h * .01, .021, .63, 1.26, u, b), $o(n, o, "paint", x ? d0 : 3622982, d - h * .014, .031, 1.295, .07, u, b), $o(n, o, "paint", x ? s0 : 5981496, d - h * .019, .041, .086, .173, u, b), $o(n, o, x ? "ceramic" : "paint", x ? r0 : 12224317, h * 1.092, .092, 9e-4, .002, u, b)
        }
        Yn(n, o, b, u, 1.32, G2[a])
    }
    for (const a of [-1, 1]) {
        p(n, a * 1.417, -36.87, .245, 10.06), p(n, a * 1.251, -36.87, .141, 10.05);
        const u = 1.192 * a,
            b = [
                [1.306 * a, .836, -32.023], ...[-32.023, ...rt.slice(1, -1), -41.747].map(x => [u, Z0(x) + .836, x]), [1.306 * a, .836, -41.747]
            ];
        l(n, "metal", Z, b, .024, .059, 10);
        for (let x = 0; x < 9; x++) {
            const h = -32.27 - x * 1.133,
                d = Z0(h) + .832;
            l(n, "metal", Z, [
                [u, d, h],
                [u, d - .071, h],
                [1.307 * a, d - .071, h]
            ], .012, .024), r(n, "metal", Z, [a * 1.28, d - .071, h], [a * 1.304, d - .071, h], .039, 10)
        }
        for (const [x, [h, d, m, y]] of [
                [.956, 2.318, .067, 7371884],
                [1.125, 2.191, .046, 7762531],
                [1.201, 2.059, .028, 10978139]
            ].entries()) {
            const g = h * a,
                z = rt.slice(0, 4).map(M => [g, d + Z0(M), M]),
                w = rt.slice(3).map(M => [g, d + Z0(M), M]);
            _o(o, l(n, "pipe", y, z, m, .112, 10)), l(n, "pipe", y, w, m, .112, 10), r(n, "metal", Z, [g, d - .6, -36.536], [g, d - .592, -36.461], m * 1.22, 10);
            for (let M = 0; M < 6; M++) {
                const v = -32.18 - M * 1.84 + .03 * x,
                    A = d + Z0(v);
                r(n, "iron", M < 3 ? 6441528 : 8159605, [g, A - .004, v - .021], [g, A + .004, v + .021], m * 1.22, 10), x === 0 && l(n, "metal", Z, [
                    [g, A + .05, v],
                    [g, A + .129, v],
                    [a * 1.183, A + .018, v]
                ], .012, .034)
            }
        }
        _o(o, i(n, "concrete", 15985630, a * 1.022, 1.174, -31.852, .594, 2.35, .024), "concrete"), p(n, a * 1.022, -31.859, .594, .04)
    }
    _o(o, i(n, "concrete", 15589841, 0, 2.583, -31.851, 2.64, .466, .022), "concrete");
    for (const [a, u] of [-32.478, -34.344, -36.436, -37.582, -39.55, -41.434].entries()) {
        const b = a < 3 ? 5856080 : 10266780;
        Yn(n, o, u - .032, u + .032, 1.242, b, !0);
        for (const x of [-1, 1]) {
            const h = Z0(u);
            i(n, "paint", b, x * 1.277, 1.659 + h, u, .09, .643, .057), i(n, "metal", Z, x * 1.259, 1.346 + h, u, .088, .021, .092)
        }
    }
    i(n, "iron", K0, 0, -.598, -37, 2.477, .005, .166);
    for (let a = 0; a < 86; a++) {
        const u = (a - 42.5) * .0284;
        i(n, "steel", a % 3 === 0 ? 9605765 : 10987676, u, -.5956, -37, .014, .006, .155)
    }
    for (const a of [-36.926, -37.074]) i(n, "steel", Z, 0, -.595, a, 2.499, .009, .012);
    i(n, "metal", 8747622, 0, .001, -31.852, 1.439, .004, .023), Js(n, o), ks(n, o);
    const e = [
        [-33.16, 2.5, 16753746, 1.37],
        [-35.86, 1.98, 11257788, 1.55],
        [-38.45, 2.1, 13163729, 2.16],
        [-40.85, 2.45, 16576983, 3.54]
    ];
    for (const [a, u, b, x] of e) {
        const h = B(n, 0, u, a),
            d = 2.72 + Z0(a) - u;
        for (const y of [-.36, .36]) i(h, "metal", Z, y, d * .5 + .047, 0, .024, d + .066, .067);
        i(h, "paint", M0, 0, .068, 0, 1.173, .082, .182);
        const m = i(h, "light", b, 0, .011, 0, 1.086, .072, .149);
        m.material = f("light", b, {
            emission: x
        });
        for (const y of [-.552, .552]) i(h, "paint", 11709593, y, .02, 0, .036, .106, .181);
        for (const y of [-.405, -.132, .132, .405]) l(h, "metal", 10460809, [
            [y, .054, -.082],
            [y, -.03, -.082],
            [y, -.03, .082],
            [y, .054, .082]
        ], .0033, .021, 5)
    }
    const c = B(n, 0, Z0(-37.183) + 2.236, -37.183);
    s(c, "extension", 0, 0, 0, 1.518);
    for (const a of [-.49, .49]) r(c, "metal", Z, [a, .113, .013], [a, .455, .013], .007, 6);
    s(c, "exit", 0, 0, 0, 1.518, o0)
}

function ks(t, o) {
    const {
        box: n,
        rod: i,
        pipe: l,
        lathe: p,
        ring: r,
        soft: s
    } = o, f = B(t, -1.318, Z0(-35.736), -35.736, O0);
    _o(o, n(f, "iron", 13028800, 0, 1.504, .022, 1.141, .665, .038)), n(f, "iron", 1844261, 0, 1.508, .046, 1.081, .591, .022);
    for (let a = 0; a < 13; a++) {
        const u = _o(o, n(f, "iron", a % 3 === 0 ? 10265754 : 12105896, 0, 1.244 + a * .044, .069, 1.066, .018, .065));
        u.geometry = Ct(u.geometry.clone(), .018 * a, .057 * a, 1, 1), u.rotation.x = .417
    }
    for (const a of [-.54, 0, .54]) {
        n(f, "metal", 7373438, a, 1.504, .098, .02, .591, .012);
        for (const u of [1.209, 1.798]) i(f, "steel", Z, [a, u, .039], [a, u, .109], .008, 6)
    }
    const e = [-31.8403, -32.5, -35.82, -36.5];
    for (const a of [-1.144, -.958]) l(t, "iron", 7763053, e.map(u => [a, 2.117 + Z0(u), u]), .009, .093, 6);
    for (let a = 0; a < 5; a++) {
        const u = -1.118 + .032 * a,
            b = e.map(x => [u, 2.134 + Z0(x) + .006 * dt(a + x), x]);
        b.push([u, 1.597, -36.67], [u, 1.653, -36.71], [-1.064, 1.694, -36.713]), l(t, "rubber", a === 2 ? 8211506 : 2634032, b, .012, .073, 7)
    }
    for (let a = 0; a < 21; a++) {
        const u = -32.042 - .212 * a,
            b = Z0(u) + 2.123;
        i(t, "metal", Z, [-1.157, b, u], [-.948, b, u], .005, 6), a % 4 === 0 && (l(t, "metal", Z, [
            [-1.182, b - .127, u],
            [-.953, b - .127, u],
            [-.953, b + .034, u]
        ], .006, .031), i(t, "metal", Z, [-1.176, b - .137, u], [-1.314, b - .137, u], .022, 7))
    }
    for (const [a, u, b] of [
            [-.956, .067, 1],
            [.956, .067, -1]
        ]) {
        const h = -37.018 + b * .14,
            d = B(t, a, 1.718, h);
        for (const m of [-1, 1]) i(d, "metal", Z, [0, 0, m * .019], [0, 0, m * .049], u + .032, 12), i(d, "pipe", b === 1 ? s0 : Q1, [0, 0, m * .088], [0, 0, m * .157], u + .0028, 12);
        for (let m = 0; m < 6; m++) {
            const y = d2(m * b0 / 6) * (u + .015),
                g = dt(m * b0 / 6) * (u + .015);
            i(d, "iron", 7889991, [y, g, -.061], [y, g, .061], .0075, 6)
        }
        i(d, "rubber", K0, [0, 0, -.021], [0, 0, .021], u + .026, 12)
    }
    const c = B(t, 1.298, Z0(-40.941) + 1.377, -40.941, -O0);
    s(c, "plastic", 12268832, 0, 0, .034, .151, .164, .073, .014), n(c, "porcelain", X, 0, .001, .071, .122, .111, .008), r(c, "paint", 11680545, 0, 0, .078, .035, .005, 15, 4), p(c, "plastic", 14434869, 0, 0, .073, [
        [.029, 0],
        [.029, .014],
        [.023, .024],
        [.001, .027]
    ], 14, "z"), l(c, "paint", M0, [
        [0, .047, .021],
        [0, .595, .021],
        [-.168, .705, .021],
        [-.37, .738, .022],
        [-.37, .738, .097]
    ], .009, .034);
    for (const a of [.159, .543]) n(c, "metal", Z, 0, a, .024, .044, .008, .015)
}
const {
    sin: _0,
    cos: R1,
    min: Y2,
    max: m2,
    sign: oc,
    abs: vn,
    pow: tc,
    exp: nc
} = Math, y2 = (t, o) => oc(t) * tc(vn(t), o), cn = t => new t2(t).toArray();

function pt(t, o, n, i, l, p, r, s = 0, f = .74, e = 1) {
    const c = B(t, n, i, l, s);
    c.scale.setScalar(e);
    const a = cn(p),
        u = cn(r),
        b = o.random() * b0;
    for (const x of [-1, 1]) {
        const h = f * (x === 1 ? .92 : 1.04),
            d = b + x * .27,
            m = [0, .006, .02, .062, .18, .35, .56, .73, .81, .819, .826, .843, .85, .872, .878, .917, .925, .934, .94, .972, .978, .993, 1];
        y1(c, o.mat("towel", 16777215, {
            side: P0
        }), 19, m.length - 1, (y, g, z, w) => {
            const M = m[w],
                v = y - .5,
                A = _0(v * 19 + M * .85 + d) + .42 * _0(v * 33 - M * 2.4 + d),
                T = .048 + .399 * (Math.sqrt(M + .024) - .15492),
                j = v * T + .024 * _0(M * 6) * M + .032 * M * M,
                I = .012 * R1(M ** .5 * o0) - h * M - .027 * vn(v) * _0(M * o0) - .021 * _0(4 * y + d) * M,
                C = (.003 + .024 * Y2(1, M * 4.5)) * A + x * (.002 + .035 * Y2(1, M * 12) + .008 * M) + .023 * _0(3 * M) + .012 * _0(6.4 * M),
                D = M >= .819 && M <= .843 || M >= .872 && M <= .917 || M >= .934 && M <= .94 || M >= .992 ? u : a,
                G = (.85 + .11 * A) * (.74 + .26 * Y2(1, M * 7)) * (x > 0 ? 1 : .8);
            return [
                [j, I, C], y * .44, h * M, D.map(R => R * G)
            ]
        }, !0)
    }
    return c
}

function Rt(t, o, n, i, l, p, r = 0, s = 1) {
    const f = B(t, n, i, l, r);
    f.scale.setScalar(s);
    for (let e = 0; e < 3; e++) {
        const c = B(f, e === 1 ? .009 : -.004, e * .027, e === 1 ? -.012 : 0, e === 2 ? .014 : -.021);
        if (o.soft(c, "towel", p, 0, .017, 0, .329, .037, .254, .015), e === 2)
            for (const a of [-.106, -.088, .103, .119]) o.box(c, "towel", X, a, .0358, -.003, .009, .0018, .219);
        for (const a of [-.107, -.09, .102, .12]) o.box(c, "towel", X, a, .016, .127, .009, .017, .002)
    }
}

function an(t, o, n, i, l, p, r, s, f = 1) {
    const e = B(t, n, i, l, p);
    e.scale.setScalar(f);
    const {
        mat: c,
        pipe: a,
        rod: u,
        panel: b,
        box: x
    } = o, h = (m, y) => {
        const g = nc(-(((vn(m) - .937) / .036) ** 2)),
            z = .95 + .043 * R1(6 * m) + .056 * g - .014 * _0(3 * y + 9 * m),
            w = .0043 * R1(y * 5 + m * 7.9) * (.45 + m * m),
            M = .126 + .123 * y2(_0(y), .77) * z;
        return [.223 * m, m2(.001, M), (.119 * y2(R1(y), .87) + w) * z]
    };
    y1(e, c("fabric", r), 28, 24, (m, y) => {
        const g = 2 * m - 1;
        return [h(g, y * b0), m * .446, y * .76, .87 + .11 * R1(5.77 * g)]
    });
    for (const m of [-1, 1]) {
        const y = m * .224;
        y1(e, c("fabric", s, {
            side: P0
        }), 24, 4, (z, w) => {
            const [M, v, A] = h(m, z * b0), T = .014 + .986 * w;
            return [
                [y + m * .011 * (1 - w * w), .125 + (v - .125) * T, A * T], .119 * R1(z * b0), .12 * _0(z * b0)
            ]
        }), a(e, "vinyl", X, Array.from({
            length: 25
        }, (z, w) => h(m * .994, w * b0 / 24)), .004);
        for (const z of [-.63, .63]) y1(e, c("fabric", s, {
            side: P0
        }), 2, 12, (w, M) => {
            const v = (M - .5) * o0,
                A = h(z + (w - .5) * .136, v);
            return A[2] = m * (A[2] + .0035), [A, w * .028, M * .386, .91 + .08 * M]
        }), x(e, "fabric", s, z * .225, .23, m * .057, .032, .069, .005).rotation.x = .34 * -m;
        const g = m > 0 ? .046 : .085;
        a(e, "fabric", s, [
            [-.143, .238, .063 * m],
            [-.139, .343, m * g],
            [-.046, .39, m * g],
            [.109, .364, m * g],
            [.143, .238, .063 * m]
        ], .011, .053)
    }
    const d = Array.from({
        length: 15
    }, (m, y) => {
        const g = h(y / 7 - 1, o0 / 2);
        return g[1] += .003, g
    });
    a(e, "rubber", K0, d, .0053);
    for (let m = 0; m < 34; m++) {
        const y = h(m / 17 - .97, o0 / 2);
        x(e, "metal", Z, y[0], y[1] + .006, y[2], .004, .003, .009)
    }
    u(e, "metal", t0, [.18, .251, .004], [.214, .258, .009], .004, 6), x(e, "metal", Z, .197, .256, .012, .024, .004, .012), o.soft(e, "fabric", r, 0, .126, .118, .218, .14, .031, .011), x(e, "fabric", s, 0, .181, .133, .195, .011, .003), b(e, "patch", 0, .116, .134, .069, .081)
}

function $n(t, o, n, i, l, p = 0, r = r0) {
    const s = B(t, n, i, l, p),
        {
            pipe: f,
            soft: e
        } = o;
    for (const a of [-1, 1]) {
        const u = B(s, a * .034, .013, 0, a * .164),
            b = (h, d) => Array.from({
                length: 19
            }, (m, y) => {
                const g = y / 18 * b0;
                return [R1(g) * .028 * h, d, _0(g) * .021 * h]
            });
        f(u, "rubber", X, b(1.034, -.006), .0056, 0, 6), f(u, "plastic", r, b(.958, .004), .0042, 0, 6);
        const x = o.globe(u, "iceglass", 4490911, 0, .005, 0, .053, .016, .039, 14, 5);
        x.material = o.mat("iceglass", 4490911, {
            opacity: .67
        }), e(u, "plastic", r, a * .031, -.003, 0, .014, .011, .018, .004)
    }
    f(s, "rubber", r, [
        [-.009, .016, 0],
        [0, .021, 0],
        [.009, .016, 0]
    ], .0033, .004);
    const c = new g1([
        [-.067, .01, 0],
        [-.102, .008, -.021],
        [-.091, .006, -.047],
        [-.012, .003, -.059],
        [.031, .004, -.026],
        [.067, .008, -.063],
        [.089, .007, -.009],
        [.064, .009, 0]
    ].map(a => new U(...a)));
    y1(s, o.mat("rubber", r, {
        side: P0
    }), 26, 1, (a, u) => {
        const b = c.getPoint(a);
        return [
            [b.x, b.y + u * .007, b.z], a * .327, u * .007
        ]
    })
}

function _t(t, o, n, i, l, p = 0, r = Q1, s = 1) {
    const f = B(t, n, i, l, p);
    f.scale.setScalar(s);
    const {
        mat: e,
        pipe: c,
        rod: a
    } = o;
    for (const u of [-1, 1]) {
        const b = B(f, u * .059, 0, u * .022, u * .106 - .049),
            x = m => {
                const y = _0(m);
                return [.044 * y2(R1(m), .83) * (1 + .115 * y) + u * .002 * y, .112 * y2(y, .87)]
            },
            h = [
                [1, .003],
                [1.028, .009],
                [1.028, .021],
                [1, .025],
                [.97, .028],
                [.94, .04],
                [.83, .067],
                [.75, .081],
                [.677, .085],
                [.619, .082],
                [.566, .044]
            ];
        y1(b, e("fabric", 16777215, {
            side: P0
        }), 20, h.length - 1, (m, y, g, z) => {
            const w = m * b0,
                [M, v] = x(w),
                [A, T] = h[z],
                I = m2(0, (T - .025) / .06) ** 1.25,
                C = v * A - I * (.041 + m2(0, v) * .42),
                _ = T - .011 * I * _0(w),
                D = z <= 3 ? X : z === 10 ? 4601391 : C > .052 ? X : r;
            return [
                [M * A, _, C], m * .52, T, cn(D)
            ]
        }, !0);
        const d = Array.from({
            length: 21
        }, (m, y) => {
            const [g, z] = x(y / 20 * b0);
            return [g * 1.041, .016, z * 1.041]
        });
        c(b, "rubber", m1, d, .0014, 0, 4), o.globe(b, "fabric", 6705476, 0, .033, -.039, .07, .017, .128, 10, 5), o.soft(b, "fabric", r, 0, .058, .021, .049, .015, .082, .005).rotation.x = .34;
        for (let m = 0; m < 4; m++) {
            const y = .044 - .013 * m,
                g = .059 + .0046 * m;
            for (const z of [-1, 1]) {
                const w = .019 * z;
                a(b, "metal", t0, [w, g - .005, y], [w, g + .001, y], .0035, 6), a(b, "fabric", X, [w, g, y], [-w, g + .0055, y - .011], .0018, 5)
            }
        }
        for (const m of [-1, 1]) {
            const y = [
                [0, .078, .001],
                [m * .025, .083, .01],
                [m * .029, .087, -.004],
                [0, .078, .001],
                [m * .025, .069, .005]
            ];
            c(b, "fabric", X, y, .0023, .009, 5)
        }
    }
}

function Et(t, o, n, i, l, p = r0, r = 1) {
    const s = B(t, n, i, l);
    s.scale.setScalar(r), o.lathe(s, "plastic", p, 0, 0, 0, [
        [.026, .001],
        [.032, .005],
        [.032, .112],
        [.03, .124],
        [.016, .134],
        [.015, .145]
    ], 14), o.rod(s, "plastic", X, [0, .134, 0], [0, .157, 0], .017, 12), o.rod(s, "plastic", s0, [0, .157, 0], [0, .163, 0], .013, 10), o.rod(s, "plastic", X, [0, .028, 0], [0, .091, 0], .0325, 14), o.rod(s, "plastic", s0, [0, .04, 0], [0, .046, 0], .0329, 14)
}

function Zn(t, o, n, i, l, p, r, s = 0) {
    const f = B(t, n, i, l, s),
        {
            mat: e,
            pipe: c,
            panel: a,
            rod: u
        } = o,
        b = h => .061 + .091 * Math.sin(h ** .48 * o0 * .749) - .014 * h ** 6,
        x = h => .011 + .068 * Math.sin(h ** .75 * o0 * .853);
    for (const h of [-1, 1]) {
        y1(f, e("fabric", p, {
            side: P0
        }), 20, 14, (y, g) => {
            const z = 2 * y - 1,
                w = .01 * _0(19 * z + g * 3.1) * (1 - g) ** 3 + .004 * _0(9 * z + g * 3.6),
                M = Math.sqrt(1 - z * z) * (x(g) + w);
            return [
                [b(g) * z, -.146 - .352 * g + .009 * z * z, h * M], .32 * y, .344 * g, .876 + w * 6
            ]
        }, h === 1);
        const d = [];
        for (let y = 0; y < 13; y++) {
            const g = y / 6 - 1;
            d.push([b(1) * g, -.497 + .009 * g * g, h * Math.sqrt(1 - g * g) * x(1)])
        }
        c(f, "fabric", p, d, .004, 0, 5);
        const m = [];
        for (let y = 0; y < 16; y++) {
            const g = y / 15;
            m.push([h * b(g), -.138 - .35 * g, .001])
        }
        c(f, "fabric", r, m, .004, 0, 5), c(f, "fabric", X, [
            [h * .094, -.474, .008],
            [h * .153, -.4, .01],
            [h * .134, -.198, .011],
            [h * .052, -.147, .021],
            [-h * .031, -.142, .022],
            [0, .008, .01],
            [h * .052, -.147, .021]
        ], .0033, .028, 5), u(f, "metal", Z, [h * .098, -.468, .012], [h * .098, -.468, .027], .009, 8)
    }
    o.globe(f, "fabric", p, 0, -.489, 0, .227, .03, .067, 16, 6), o.soft(f, "fabric", p, 0, -.147, 0, .123, .021, .034, .009), o.soft(f, "fabric", p, 0, -.337, .076, .084, .093, .017, .007), a(f, "patch", 0, -.337, .085, .067, .079)
}

function ec(t, o, n, i, l, p = 0) {
    const r = B(t, n, i, l, p),
        {
            mat: s,
            pipe: f
        } = o;
    for (const e of [-1, 1]) {
        const c = B(r, e * .021, .003, e * .086, e * .042),
            a = [-.162, -.159, -.146, -.107, -.048, -.026, .018, .063, .151, .198, .205],
            u = [.026, .034, .038, .043, .048, .051, .056, .064, .074, .074, .069],
            b = (h, d) => {
                const m = a[h],
                    y = m2(0, (m + .026) / .231),
                    g = .003 + .005 * d * d + .007 * y * y + .003 * R1(d * o0 * 3) * y;
                return [m - .017 * y ** 4 * (1 - d * d), g, d * u[h]]
            };
        y1(c, s("rubber", 15245354, {
            side: P0
        }), 12, a.length - 1, (h, d, m, y) => [b(y, 2 * h - 1), h * .151, d * .371, .88 + .1 * R1(12 * o0 * h)]);
        for (const h of [-1, 1]) {
            f(c, "rubber", m1, a.map((m, y) => b(y, h)), .0047, 0, 6);
            const d = Array.from({
                length: 6
            }, (m, y) => b(y + 5, .373 * h));
            f(c, "rubber", 15245354, d, .0037, 0, 5)
        }
        const x = (h, d) => {
            const m = h * o0,
                y = .041 + .003 * _0(d * o0) - .009 * d ** 5,
                g = .009 + (.063 - .056 * d ** 1.8) * _0(m);
            return [-.148 + .163 * d + .027 * _0(m) * (1 - d), g, -y * R1(m)]
        };
        y1(c, s("rubber", m1, {
            side: P0
        }), 10, 5, (h, d) => [x(h, d), h * .13, d * .16, .79 + .2 * _0(o0 * h)]), f(c, "rubber", X, Array.from({
            length: 11
        }, (h, d) => x(d / 10, 0)), .0034, 0, 5);
        for (const h of [.29, .42, .55]) f(c, "rubber", s0, Array.from({
            length: 9
        }, (d, m) => x(.075 + .85 * m / 8, h)), .0023, 0, 5)
    }
}
const Lt = 7391675,
    g2 = 14066536,
    sc = 14851390,
    Z2 = .378,
    i2 = .351,
    Fn = .779;

function cc(t, o, n, i, l, p) {
    const {
        box: r,
        rod: s,
        panel: f,
        block: e,
        pipe: c
    } = o, a = {
        3: -1.212,
        12: -.415,
        17: -1.53,
        28: -.937,
        37: -.152,
        44: -1.34
    } [n] ?? 0, u = B(t, i - i2 / 2, l, .451, a), b = B(u, i2 / 2);
    r(b, "plastic", p, 0, 0, 0, i2, Fn, .022), r(b, "paint", 4608842, 0, 0, -.013, i2 - .027, Fn - .028, .007);
    for (const h of [-1, 1]) {
        const d = h * .312;
        for (let m = 0; m < 3; m++) {
            const y = d + h * (.018 * m - .044);
            r(b, "rubber", 3229002, 0, y, .0114, .173, .007, .002), r(b, "paint", p, 0, y + .004, .014, .184, .004, .008)
        }
        s(b, "steel", Z, [-.176, d - .023, .004], [-.176, d + .023, .004], .0077, 6)
    }
    r(b, "paint", X, 0, .165, .014, .138, .074, .009), f(b, n, 0, .165, .019, .132, .066);
    const x = B(b, .109, -.031, .016);
    if (s(x, "steel", Z, [0, 0, -.005], [0, 0, .012], .032, 12), s(x, "plastic", K0, [0, 0, .009], [0, 0, .022], .023, 10), r(x, "brass", 14398058, 0, 0, .023, .016, .018, .003), r(x, "rubber", K0, 0, 0, .025, .0028, .012, .002), r(x, "metal", t0, -.082, .002, .006, .013, .087, .013), [3, 5, 11, 17, 28, 29, 39, 44].includes(n)) {
        s(x, "brass", 13741666, [0, 0, .023], [0, 0, .06], .0042, 6), r(x, "brass", 15254662, 0, 0, .051, .003, .026, .026);
        const h = n % 2 ? r0 : ao;
        c(x, "steel", Z, [
            [0, -.005, .057],
            [.009, -.008, .057],
            [.008, -.029, .056],
            [-.006, -.025, .057],
            [-.005, -.004, .057]
        ], .0018, .006, 5), c(x, "rubber", h, [
            [0, -.027, .058],
            [.034, -.077, .037],
            [.022, -.108, .039],
            [-.018, -.115, .037],
            [-.042, -.075, .034],
            [0, -.027, .058]
        ], .0057, .026, 6), r(x, "plastic", h, -.005, -.113, .042, .062, .025, .009), f(x, n, -.005, -.113, .0469, .044, .022)
    }
    a && (e(b, 0, .013, .353, .068), n === 17 || n === 28 ? (Rt(t, o, i, l - .382, .244, n === 17 ? r0 : s0, .023, .807), Rt(t, o, i, l - .306, .231, n === 17 ? X : Lt, -.056, .78), $n(t, o, i, l - .224, .243, .58, s0)) : n === 3 ? (Et(t, o, i - .094, l - .379, .354, d0), Et(t, o, i - .024, l - .379, .296, ao, .865), pt(t, o, i + .044, l + .277, .142, 15509084, X, 0, .731, .76)) : n === 44 && _t(t, o, i, l - .382, .271, .014, s0, .83))
}

function Qn(t, o, n, i) {
    const {
        box: l,
        block: p
    } = o, r = B(t, n, 0, -49.192);
    r.name = i ? "Casiers 25–48" : "Casiers 01–24";
    const s = Z2 * 12,
        f = i ? [s0, d0, Lt, Lt] : [r0, ao, sc, r0];
    p(r, 0, .232, s + .052, .49), l(r, "wallTile", m1, 0, .075, .216, s, .15, .423), l(r, "paint", 11187627, 0, .971, .014, s, 1.643, .022), l(r, "plastic", X, 0, 1.81, .238, s + .075, .048, .482);
    for (let e = 0; e <= 12; e++) {
        const c = -s / 2 + e * Z2;
        l(r, "paint", X, c, .964, .236, .024, 1.641, .456)
    }
    for (const e of [.154, .965, 1.778]) l(r, "plastic", X, 0, e, .226, s + .042, .032, .464);
    for (let e = 0; e < 12; e++) {
        const c = -s / 2 + (e + .5) * Z2;
        for (let a = 0; a < 2; a++) {
            const u = .559 + a * .813,
                b = f[Math.floor(e / 3)],
                x = i + 2 * e + 2 - a;
            [3, 12, 17, 28, 37, 44].includes(x) ? (l(r, "plastic", 9017235, c, u + .296, .064, .019, .017, .067), l(r, "plastic", X, c, u + .311, .09, .019, .035, .017)) : l(r, "rubber", gt, c, u, .427, .357, .784, .006), cc(r, o, x, c, u, b)
        }
    }
}

function Rn(t, o, n, i, l, p) {
    const {
        box: r,
        rod: s,
        soft: f,
        pipe: e,
        block: c
    } = o, a = B(t, n, 0, i);
    c(a, 0, 0, l, .951);
    const u = [-.458, -.151, .151, .458];
    for (const x of u) {
        const h = x * l;
        r(a, "paint", X, h, .305, 0, .059, .046, .848);
        for (const d of [-1, 1]) {
            const m = .293 * d;
            r(a, "paint", X, h, .165, m, .049, .297, .049), s(a, "rubber", K0, [h, .001, m], [h, .029, m], .043, 9), s(a, "paint", X, [h, .027, m], [h, .041, m], .036, 9)
        }
        r(a, "paint", X, h, .864, 0, .044, 1.202, .04)
    }
    for (const x of [-1, 1]) {
        for (let h = 0; h < 4; h++) {
            const d = x * (.098 + h * .097);
            f(a, "wood", h % 2 ? 14594680 : g2, 0, .348, d, l, .04, .084, .008);
            for (const m of u) T1(s(a, "steel", Z, [m * l, .366, d], [m * l, .37, d], .0064, 7))
        }
        for (const h of [.156, .219, .283, .347]) s(a, "paint", X, [-l * .46, .127, x * h], [l * .46, .127, x * h], .009, 7);
        r(a, "paint", X, 0, .136, .111 * x, l * .925, .029, .03)
    }
    for (const x of [.591, .705, 1.366]) r(a, "wood", g2, 0, x, 0, l + .004, .095, .086);
    for (const x of [-1, 1])
        for (let h = 0; h < 9; h++) {
            const d = (h - 4) * (l - .29) / 8,
                m = p > 0 ? [d0, s0][h % 2] : [r0, ao][h % 2];
            e(a, "plastic", m, [
                [d, 1.365, x * .039],
                [d, 1.363, x * .092],
                [d, 1.397, x * .098]
            ], .012, .016, 7), s(a, "plastic", m, [d, 1.394, x * .098], [d, 1.408, x * .098], .016, 8), r(a, "plastic", m, d, 1.365, x * .046, .044, .062, .015)
        }
    const b = (l - .29) / 8;
    p < 0 ? (Zn(a, o, -b * .99, 1.406, .105, d0, X), pt(a, o, b * 3, 1.407, .112, 15567420, X), pt(a, o, -b * 2, 1.407, -.118, 15918509, r0, o0, .86), an(a, o, b * 1.68, .37, .229, -.11, Q1, M0, 1.044), Rt(a, o, -b * 1.63, .37, .218, s0, .076), $n(a, o, -b * 1.51, .465, .242, -.05, r0), ec(a, o, .023, .37, .229, .046), _t(a, o, b * 1.87, .14, .245, -.083, s0), _t(a, o, -b * .02, .14, .243, .091, Q1, .911), Et(a, o, b * 2.35, .37, .142, ao)) : (Zn(a, o, b * 3.99, 1.406, -.105, r0, X, o0), pt(a, o, -b * 3, 1.407, .112, Lt, X, 0, .879, 1.03), pt(a, o, b * 2, 1.407, .128, 16247768, s0), an(a, o, -b * 1.82, .37, -.225, o0 + .055, s0, ao, .91), _t(a, o, -b * 2.72, .14, -.208, o0, Lt), Rt(a, o, -b * .267, .37, .262, r0, -.034), Et(a, o, b * 3.23, .37, .097, r0, 1.21))
}

function En(t, o, n, i, l) {
    const {
        box: p,
        block: r,
        rod: s,
        soft: f,
        pipe: e
    } = o, c = B(t, n, 0, -42.108, o0);
    c.name = "Cabines individuelles";
    const a = i * 4,
        u = 1.469;
    for (let b = 0; b <= 4; b++) {
        const x = (b - 2) * i;
        p(c, "plastic", M0, x, 1.088, u / 2, .03, 1.798, u), p(c, "paint", X, x, 1.107, u - .016, .108, 1.824, .052), p(c, "metal", Z, x, 1.083, .022, .042, 1.817, .043), r(c, x, u / 2, .107, u + .042);
        for (const h of [.118, u - .084]) s(c, "paint", X, [x, .039, h], [x, .25, h], .029), s(c, "steel", Z, [x, 0, h], [x, .049, h], .043)
    }
    s(c, "steel", t0, [-a * .5 - .057, 2.025, u - .017], [a * .5 + .057, 2.025, u - .017], .028, 12);
    for (let b = 0; b < 4; b++) {
        const x = (b - 1.5) * i,
            h = i - .119,
            d = [.018, .974, 0, 1.284][b],
            m = B(c, x - h / 2, 1.086, u, d),
            y = B(m, h * .5);
        r(y, 0, 0, h, .066);
        const g = b % 2 ? l : X,
            z = b % 2 ? X : l;
        p(y, "plastic", g, 0, 0, 0, h - .017, 1.773, .027), p(y, "plastic", z, 0, -.309, .014, h - .023, .074, .003), p(y, "plastic", b % 2 ? ao : s0, 0, -.238, .014, h - .023, .023, .003);
        for (const w of [-.851, .851]) p(y, "paint", g, 0, w, .014, h - .027, .034, .012);
        for (const w of [-1, 1]) {
            const M = w * .698;
            s(y, "steel", Z, [-h * .5, M - .044, 0], [-h * .5, M + .044, 0], .014), p(y, "metal", t0, -h * .5 + .024, M, .014, .051, .062, .007), p(y, "metal", t0, w * (h * .5 - .01), 0, 0, .009, 1.772, .033)
        }
        for (const w of [-1, 1]) {
            const M = h * .5 - .094;
            s(y, "steel", Z, [M, -.031, w * .013], [M, -.031, w * .031], .053, 14), s(y, "plastic", w === 1 ? 4232285 : s0, [M, -.031, w * .029], [M, -.031, w * .036], .022, 10), e(y, "plastic", l, [
                [M - .013, .054, w * .016],
                [M - .013, .054, w * .059],
                [M - .013, .244, w * .059],
                [M - .013, .244, w * .016]
            ], .012, .032)
        }
        p(c, "paint", X, x, .234, .116, .061, .419, .063);
        for (const w of [.069, .176, .283]) f(c, "wood", g2, x, .426, w, i - .077, .036, .088, .007);
        r(c, x, .165, i - .061, .33);
        for (const w of [-.187, .187]) e(c, "plastic", l, [
            [x + w, 1.468, .012],
            [x + w, 1.468, .09],
            [x + w, 1.501, .09]
        ], .014, .016);
        b === 1 && l === d0 && pt(c, o, x + .187, 1.508, .127, X, r0, 0, .695, .87)
    }
}

function ac(t, o) {
    const {
        box: n,
        rod: i,
        soft: l,
        pipe: p,
        lathe: r,
        panel: s,
        block: f,
        sign: e
    } = o, c = B(t, 5.798, 0, -45.966, -O0);
    e(c, "dry", 0, 2.33, 0, 1.866), n(c, "plastic", X, 0, .874, .18, 2.841, .057, .367), n(c, "paint", d0, 0, .882, .364, 2.845, .051, .027), f(c, 0, .204, 2.883, .439);
    for (let u = 0; u < 3; u++) {
        const b = (u - 1) * .92,
            x = B(c, b, .912, 0);
        n(x, "paint", X, 0, -.274, .03, .053, .51, .061), i(x, "steel", Z, [0, -.527, .067], [0, -.04, .313], .016), l(x, "paint", X, -.145, .468, .034, .547, .881, .049, .017), n(x, "chrome", 12047569, -.145, .468, .057, .519, .852, .009), l(x, "plastic", X, .282, .588, .105, .25, .367, .213, .043), n(x, "paint", s0, .282, .556, .213, .238, .206, .014), s(x, "dryer", .282, .556, .221, .162, .192);
        for (let y = 0; y < 7; y++) n(x, "rubber", 6910826, .282, .683 + y * .011, .209, .154, .004, .006);
        r(x, "paint", M0, .282, .437, .116, [
            [.036, -.089],
            [.034, -.024],
            [.054, -.009],
            [.057, .001]
        ], 12), i(x, "plastic", r0, [.362, .701, .193], [.362, .701, .227], .019, 9);
        const h = new g1([
                [.282, .365, .124],
                [.299, .231, .124],
                [.239, .072, .155],
                [.107, .067, .192],
                [.069, .165, .202],
                [.102, .288, .19],
                [.126, .398, .224]
            ].map(y => new U(...y))),
            d = X0(x, new Qo(h, 28, .022, 9, !1), o.mat("plastic", M0));
        d.userData.noShadow = !0;
        for (let y = 0; y < 17; y++) {
            const g = (y + .5) / 17,
                z = h.getPointAt(g),
                w = h.getTangentAt(g),
                M = z.clone().addScaledVector(w, .005),
                v = z.clone().addScaledVector(w, -.005);
            T1(i(x, "rubber", 12037268, M.toArray(), v.toArray(), .0232, 7))
        }
        p(x, "steel", t0, [
            [.155, .504, .043],
            [.155, .504, .164],
            [.1, .504, .221]
        ], .013, .028), p(x, "plastic", X, [
            [.146, .504, .232],
            [.129, .504, .185],
            [.081, .504, .177],
            [.047, .504, .211],
            [.051, .504, .251]
        ], .008, .031);
        const m = B(x, .126, .389, .224);
        m.rotation.z = .213, r(m, "plastic", s0, 0, 0, 0, [
            [.022, -.013],
            [.03, .011],
            [.034, .104],
            [.054, .191],
            [.054, .207],
            [.046, .207],
            [.045, .181]
        ], 13), i(m, "rubber", K0, [0, .191, 0], [0, .197, 0], .042, 13)
    }
    Et(c, o, -1.055, .905, .163, r0), Rt(c, o, -.057, .906, .168, X, .022, .76), $n(c, o, -.021, .975, .187, .178, s0);
    const a = B(c, .954, .906, .211, -.379);
    l(a, "plastic", r0, 0, .002, 0, .184, .004, .014, .002);
    for (let u = 0; u < 28; u++) n(a, "plastic", r0, -.087 + u * .0042, .002, -.018, .0018, .003, .031)
}

function rc(t, o) {
    const n = B(t, -2.5, 3.257, -49.19),
        {
            mat: i,
            rod: l,
            box: p,
            lathe: r,
            kit: s
        } = o;
    r(n, "paint", m1, 0, 0, 0, [
        [.235, -.005],
        [.246, .009],
        [.244, .066],
        [.232, .08],
        [.212, .08],
        [.209, .066],
        [.209, .033]
    ], 32, "z"), X0(n, new mt(.218, 36), i("clockPrint", 16777215, {
        map: "/second/approach-clock.webp",
        roughness: .5
    }), 0, 0, .039);
    for (const [f, [e, c, a, u]] of [
            [.101, m1, .016, 43200],
            [.163, m1, .012, 3600],
            [.191, r0, .004, 60]
        ].entries()) {
        const b = B(n, 0, 0, .045 + f * .006);
        p(b, "paint", c, 0, (e - .029) / 2, 0, a, e + .029, .004);
        const x = h => {
            b.rotation.z = -b0 * ((h + 19 * 3600 + 2100) % u) / u
        };
        x(0), s.dynamic?.(b, x)
    }
    l(n, "paint", r0, [0, 0, .051], [0, 0, .067], .015, 10), T1(X0(n, new mt(.214, 36), i("glass", 15002599, {
        opacity: .089
    }), 0, 0, .073))
}

function lc(t, o) {
    const {
        box: n,
        block: i,
        soft: l,
        sign: p
    } = o, r = B(t, -.56, 0, -42.114, o0);
    p(r, "shoes", 0, 2.287, 0, 1.777), n(r, "plastic", X, 0, .103, .188, 2.018, .197, .366);
    for (let s = 0; s < 4; s++) n(r, "plastic", X, 0, .2 + s * .216, .191, 2.041, .029, .377);
    for (let s = 0; s <= 7; s++) n(r, "plastic", M0, (s - 3.5) * .286, .53, .192, .023, .671, .369);
    l(r, "wood", g2, 0, .881, .197, 2.073, .052, .408, .014), i(r, 0, .204, 2.072, .41);
    for (const [s, f, e] of [
            [2, 0, s0],
            [5, 1, r0],
            [4, 2, m1]
        ]) _t(r, o, (s - 3.5) * .286, .215 + f * .216, .213, .03, e, .82);
    an(r, o, .479, .913, .211, .045, d0, M0, .92)
}

function ic(t, o) {
    const n = B(t);
    n.name = "Vestiaire des scolaires", Qn(n, o, -7.123, 0), Qn(n, o, 2.808, 24), En(n, o, -7.298, 1.147, r0), En(n, o, 3.281, 1.145, d0), Rn(n, o, -6.382, -45.98, 4.087, -1), Rn(n, o, 1.652, -45.98, 4.068, 1), ac(n, o), rc(n, o), lc(n, o);
    const {
        sign: i,
        box: l,
        block: p
    } = o;
    i(n, "lesson", -.765, 1.485, -49.198, .672), i(n, "programme", -4.298, 1.532, -49.198, .698), i(n, "depth", -4.495, 1.492, -42.103, .655, o0), i(n, "bare", -9.797, 1.694, -45.991, 1.979, O0);
    const r = B(n, -9.798, .175, -46.482, O0);
    l(r, "paint", M0, 0, .34, .087, 3.925, .647, .151), l(r, "paint", X, 0, .329, .163, 3.932, .621, .041), p(r, 0, .103, 3.954, .202);
    for (let s = 0; s < 63; s++) l(r, "paint", 11646368, (s - 31) * .061, .312, .184, .016, .52, .008);
    for (let s = 0; s < 6; s++) l(r, "rubber", gt, 0, .665, .043 + .018 * s, 3.841, .008, .009);
    i(n, "rowB", 2.809, 2.334, -49.198, 2.038), i(n, "rowA", -7.112, 2.334, -49.198, 2.046)
}
const {
    sin: D0,
    cos: r1,
    sqrt: je
} = Math, fc = 1.842, f2 = .362;

function pc(t, o) {
    const {
        box: n,
        block: i,
        pipe: l,
        rod: p,
        lathe: r
    } = o, s = B(t, -2.5, 0, -55);
    s.name = "Pédiluve", n(s, "mosaic", 6932672, 0, -.201, -1.4, 3, .152, 2.8);
    for (const f of [-1, 1]) {
        const e = 1.5 * f;
        n(s, "wallTile", X, e + .102 * f, 1.5675, -1.399, .204, 3.585, 2.802), i(s, e + .102 * f, -1.4, .205, 2.8), n(s, "mosaic", s0, e - .008 * f, .029, -1.4, .024, .314, 2.8);
        for (const [u, b, x] of [
                [d0, .266, .144],
                [s0, 1.819, .196],
                [r0, 1.988, .076]
            ]) n(s, "wallTile", u, e - .006 * f, b, -1.4, .017, x, 2.799);
        for (const u of [.672, 1.01]) {
            const b = e - .136 * f;
            l(s, "chrome", t0, [
                [e, u, -.149],
                [b, u, -.149],
                [b, u, -1.18],
                [e, u, -1.18]
            ], .019, .063, 11);
            for (const x of [-.149, -1.18]) p(s, "steel", Z, [e, u, x], [e - .027 * f, u, x], .05, 14)
        }
        const c = B(s, e - .021 * f, .039, -2.108, -f * O0);
        n(c, "metal", Z, 0, 0, 0, .616, .112, .014);
        for (let u = 0; u < 31; u++) n(c, "rubber", K0, (u - 15) * .018, 0, .008, .009, .071, .003);
        const a = B(s, 1.203 * f, -.125, -1.86);
        r(a, "steel", Z, 0, 0, 0, [
            [.064, 0],
            [.058, .009],
            [.046, .009],
            [.037, .005],
            [.003, .005]
        ], 18);
        for (let u = 0; u < 12; u++) {
            const b = u / 12 * b0;
            p(a, "rubber", K0, [r1(b) * .026, .004, D0(b) * .026], [r1(b) * .026, .007, D0(b) * .026], .004, 6)
        }
    }
    for (const f of [-.143, -2.654]) n(s, "mosaic", m1, 0, -.126, f, 2.938, .004, .119), n(s, "mosaic", X, 0, -.126, f + .074, 2.938, .004, .029);
    for (const f of [-2.848, .048]) {
        n(s, "rubber", 2640217, 0, -.012, f, 2.895, .027, .093);
        for (let e = 0; e < 4; e++) n(s, "rubber", ao, 0, .002, f + (e - 1.5) * .021, 2.89, .003, .009)
    }
    n(s, "deckTile", 15263182, 0, -.1, -2.9, 3, .2, .2)
}

function rn(t, o, n, i, l) {
    const {
        box: p
    } = o, r = B(t, n, 0, i);
    p(r, "steel", Z, 0, 1e-4, 0, l, .0036, .146), p(r, "rubber", 2766650, 0, .0013, 0, l - .017, .003, .108);
    const s = Math.floor(l / .028);
    for (let f = 0; f < s; f++) p(r, "steel", t0, l * ((f + .5) / s - .5), .003, 0, .014, .005, .111);
    for (const f of [-1, 1]) p(r, "metal", t0, 0, .0036, f * .058, l, .004, .011)
}

function uc(t, o, n, i, l, p, r, s, f) {
    const {
        mat: e,
        random: c
    } = o, a = 3.117 + c() * .103, u = p * 4.79, b = -a * r1(f) + r * D0(f) * 3.81, x = D0(f) * a + r * 4.21, h = (b + je(b * b + 19.62 * (i - .001))) / 9.81, d = c() * 1.7, m = .00149 + c() * 76e-5, y = e("spray", 14941183, {
        transparent: !0,
        opacity: .526,
        side: P0,
        depthWrite: !1
    });
    T1(y1(t, y, 3, 8, (g, z) => {
        const w = g * b0,
            M = h * z,
            v = m * (1 + z * .63 + .36 * D0(z * 9 + d)),
            A = .002 * z * D0(s + z * 21),
            T = n + u * M + A + r1(w) * v,
            j = i + b * M - 4.905 * M * M,
            I = l + x * M + D0(w) * v;
        return [
            [T, j, I], g * .017 + s * .047, d + z * 2.013
        ]
    }));
    for (let g = 0; g < 3; g++) {
        const z = c() * b0,
            w = .021 + c() * .106,
            M = .007 + c() ** 2 * .09,
            v = 8e-4 + c() * .0024;
        T1(y1(t, y, 1, 4, (A, T) => {
            const j = n + u * h + r1(z) * w * T - (A - .5) * v * D0(z),
                I = l + x * h + D0(z) * w * T + (A - .5) * v * r1(z);
            return [
                [j, .001 + 4 * M * T * (1 - T), I], s * .043 + A * v, d + T * (w + 2 * M)
            ]
        }))
    }
}

function Ln(t, o, n, i = !1, l = .476) {
    const {
        box: p,
        rod: r,
        pipe: s,
        lathe: f,
        mat: e
    } = o, c = B(t, n), a = fc, u = B(c, 0, a, f2);
    u.rotation.x = -l, f(u, "chrome", t0, 0, 0, 0, [
        [.079, -.002],
        [.083, .002],
        [.083, .014],
        [.078, .017],
        [.075, .026],
        [.057, .042],
        [.037, .051],
        [.018, .054],
        [.017, .074]
    ], 18), r(u, "steel", Z, [0, -.004, 0], [0, .006, 0], .078, 20), r(u, "chrome", t0, [0, -.006, 0], [0, 0, 0], .008, 6);
    const b = [],
        x = [],
        h = [];
    let d = 0;
    for (const [g, z] of [
            [.023, 6],
            [.043, 9],
            [.065, 13]
        ])
        for (let w = 0; w < z; w++) {
            const M = (w + .13 * z) * b0 / z,
                v = g * r1(M),
                A = g * D0(M);
            for (let j = 0; j < 5; j++) {
                const I = v + .00246 * r1(j * b0 / 5),
                    C = A + .00246 * D0(j * b0 / 5);
                b.push(I, -.00444, C), h.push(I, C)
            }
            const T = d * 5;
            x.push(T, T + 1, T + 2, T, T + 2, T + 3, T, T + 3, T + 4), i && uc(c, o, v, a + A * D0(l) - .00444 * r1(l), f2 + A * r1(l) + .00444 * D0(l), v, A, d, l), d++
        }
    const m = new O1;
    m.setAttribute("position", new T0(b, 3)), m.setAttribute("uv", new T0(h, 2)), m.setIndex(x), m.computeVertexNormals(), T1(X0(u, m, e("rubber", 1319208)));
    const y = a + .132;
    s(c, "chrome", t0, [
        [0, .96, .076],
        [0, y, .076],
        [0, y, f2 - .072],
        [0, a + .045, f2 - .025]
    ], .016, .057, 10), r(c, "chrome", Z, [0, .929, .076], [0, .994, .076], .026, 8), r(c, "steel", Z, [0, .892, -.005], [0, .892, .101], .052, 12), f(c, "chrome", t0, 0, .892, 0, [
        [.092, .001],
        [.092, .014],
        [.068, .022],
        [.044, .034],
        [.045, .092],
        [.038, .106],
        [.031, .106]
    ], 13, "z"), r(c, "plastic", d0, [0, .892, .096], [0, .892, .116], .034, 12), r(c, "chrome", t0, [0, .892, .108], [0, .892, i ? .121 : .148], .029, 12), r(c, "plastic", s0, [0, .892, i ? .12 : .146], [0, .892, i ? .123 : .151], .013, 10);
    for (const g of [1.124, 1.692]) r(c, "metal", Z, [0, g, 0], [0, g, .031], .034, 9), r(c, "metal", Z, [0, g, 0], [0, g, .078], .011, 8), r(c, "chrome", t0, [0, g - .014, .076], [0, g + .014, .076], .021, 9);
    p(c, "paint", X, 0, .714, .005, .129, .054, .009);
    for (const [g, z] of [s0, r0].entries()) {
        const w = (g - .5) * .046;
        r(c, "plastic", z, [w, .714, .009], [w, .714, .014], .013, 8)
    }
}

function ln(t, o, n) {
    const {
        box: i,
        soft: l,
        rod: p,
        panel: r
    } = o, s = B(t, n, 1.121, .012);
    i(s, "paint", M0, 0, 0, .029, .142, .252, .058), l(s, "plastic", X, 0, .013, .081, .162, .241, .124, .021), l(s, "plastic", d0, 0, .132, .087, .169, .035, .134, .012), r(s, "soap", 0, .024, .1436, .108, .13), i(s, "plastic", 9947070, 0, -.084, .144, .118, .023, .004), p(s, "chrome", t0, [0, -.127, .106], [0, -.087, .106], .023, 9), i(s, "metal", Z, 0, -.139, .126, .091, .024, .074), p(s, "plastic", X, [0, -.15, .103], [0, -.134, .103], .009, 7)
}

function bc(t, o) {
    const {
        rod: n,
        box: i,
        lathe: l,
        mat: p,
        kit: r
    } = o, s = B(t, 5.793, 2.7, -52.05, -O0);
    i(s, "paint", M0, 0, 0, .028, .941, .941, .047), n(s, "rubber", K0, [0, 0, .046], [0, 0, .052], .419, 32), l(s, "paint", X, 0, 0, .039, [
        [.437, .004],
        [.432, .089],
        [.408, .102],
        [.384, .102],
        [.378, .001]
    ], 32, "z");
    const f = B(s, 0, 0, .093);
    for (let e = 0; e < 6; e++) {
        const c = B(f);
        c.rotation.z = e * b0 / 6, y1(c, p("metal", Z, {
            side: P0
        }), 4, 6, (a, u) => [
            [(a - .5) * (.074 + .118 * u) + .075 * u * u, .046 + u * .301 - .008 * a * a, .028 * D0(o0 * (a - .5))], a * .187, u * .35, .7 + .3 * u
        ])
    }
    r.dynamic?.(f, e => {
        f.rotation.z = e * 2.143
    }), n(s, "steel", Z, [0, 0, .099], [0, 0, .136], .075, 14);
    for (let e = 0; e < 23; e++) {
        const c = (e - 11) * .033,
            a = je(.392 ** 2 - c * c);
        n(s, "paint", M0, [-a, c, .141], [a, c, .141], .0044, 6), n(s, "paint", M0, [c, -a, .146], [c, a, .146], .0041, 6)
    }
}

function xc(t, o) {
    const {
        box: n,
        block: i,
        sign: l,
        mat: p,
        pipe: r
    } = o, s = B(t);
    s.name = "Douches scolaires";
    const f = B(s, 0, 0, -54.794);
    for (const [e, c] of [-6.9, 2.4].entries()) {
        const a = X0(f, new lo(5, 1.25), p("mosaic", 16777215, {
            map: "/second/approach-mural.webp",
            roughness: .227
        }), c, 1.225, -.004);
        T1(a), Ct(a.geometry, 0, e === 0 ? .501 : .001, 1, .498);
        for (const u of [.576, 1.876]) n(f, "mosaic", m1, c, u, -.002, 5.045, .049, .008);
        for (const u of [-1, 1]) n(f, "mosaic", s0, c + 2.512 * u, 1.226, -.002, .025, 1.26, .008);
        for (let u = 0; u < 4; u++) Ln(f, o, (e ? .35 : -8.95) + 1.2 * u, !e && u === 2);
        for (let u = 0; u < 2; u++) ln(f, o, (e ? .95 : -8.35) + 2.4 * u);
        rn(s, o, c, -53.482, 4.814), l(f, "water", c, 2.36, 0, 1.646)
    }
    for (const e of [-4.5, -.53]) {
        const c = B(s, e, 0, -52.12);
        n(c, "mosaic", 15657176, 0, 1.775, 0, .524, 3.55, .524), i(c, 0, 0, .724, .615);
        for (const [a, u, b] of [
                [.092, .184, m1],
                [1.475, .15, d0],
                [1.58, .05, r0],
                [2.234, .116, s0]
            ]) n(c, "mosaic", b, 0, a, 0, .534, u, .534);
        for (const a of [-1, 1]) {
            const u = B(c, a * .269, 0, 0, a * O0);
            Ln(u, o, 0, a === 1, .45), r(u, "steel", t0, [
                [-.195, .556, 0],
                [-.195, .556, .071],
                [.195, .556, .071],
                [.195, .556, 0]
            ], .014, .028)
        }
        ln(B(c, 0, 0, .266), o, 0), rn(B(s, e + 1.304, 0, -52.118, O0), o, 0, 0, .896)
    }
    for (const [e, c] of [-7.118, 2.642].entries()) {
        const a = B(s, c, 0, -49.404, o0);
        l(a, e ? "rules" : "lesson", 0, 1.487, 0, .709);
        for (const u of [-1, 1]) {
            const b = 1.441 * u;
            n(a, "plastic", X, b, 1.346, .035, 1.527, .164, .053);
            for (let x = 0; x < 5; x++) {
                const h = b + (x - 2) * .307;
                r(a, "plastic", x % 2 ? r0 : d0, [
                    [h, 1.366, .05],
                    [h, 1.366, .121],
                    [h, 1.402, .121]
                ], .016, .026)
            }
        }
    }
    bc(s, o), hc(s, o), dc(s, o), pc(t, o)
}

function hc(t, o) {
    const {
        box: n,
        soft: i,
        pipe: l,
        rod: p,
        lathe: r,
        block: s,
        mat: f
    } = o, e = B(t, -9.793, 0, -51.956, O0), c = B(e, -.596), a = 6009253;
    for (const m of [-1, 1]) {
        const y = m * .215;
        n(c, "steel", t0, y, .411, .026, .057, .436, .05), l(c, "chrome", t0, [
            [y, .276, .039],
            [y, .403, .373],
            [y, .403, .49]
        ], .015, .043, 9), p(c, "steel", t0, [y - .057, .401, .067], [y + .057, .401, .067], .031, 11), p(c, "metal", Z, [y, .408, .051], [y, .408, .513], .017, 10);
        for (const g of [.449, .604, .226]) p(c, "metal", Z, [y, g, .04], [y, g, .054], .009, 7)
    }
    for (let m = 0; m < 6; m++) {
        const y = .101 + .074 * m;
        i(c, "plastic", m === 5 ? a : X, 0, .443, y, .558, .047, .061, .012);
        for (const g of [-.216, .216]) p(c, "metal", Z, [g, .461, y], [g, .468, y], .005, 6)
    }
    for (const m of [.647, .747]) i(c, "plastic", X, 0, m, .067, .554, .078, .042, .016);
    s(c, 0, .242, .566, .537);
    for (const m of [-1, 1]) {
        const y = m * .382;
        n(c, "steel", Z, y, .697, .017, .106, .335, .04);
        const g = B(c, y, .768, .102);
        p(g, "steel", Z, [-.061, 0, 0], [.061, 0, 0], .035, 12), n(g, "paint", X, 0, -.076, -.045, .078, .227, .098), m < 0 && (g.rotation.x = -1.52), l(g, "plastic", a, [
            [0, 0, 0],
            [0, 0, .595],
            [0, -.14, .595],
            [0, -.14, 0]
        ], .019, .063, 11), m > 0 ? s(c, y, .356, .088, .682) : s(c, y, .117, .106, .235)
    }
    const u = B(e, .562);
    p(u, "chrome", t0, [0, .64, .088], [0, 1.94, .088], .016, 10);
    for (const m of [.682, 1.884]) p(u, "chrome", t0, [0, m, -.008], [0, m, .095], .028, 10), p(u, "steel", Z, [0, m, -.002], [0, m, .022], .048, 11);
    for (const m of [.653, 1.928]) p(u, "plastic", d0, [0, m - .018, .088], [0, m + .018, .088], .022, 10);
    const b = B(u, 0, 1.378, .087);
    p(b, "paint", X, [-.028, 0, 0], [.108, 0, 0], .029, 12), p(b, "metal", Z, [0, -.049, 0], [0, .049, 0], .022, 11), n(b, "plastic", d0, .094, 0, .048, .057, .054, .096);
    const x = B(b, .106, -.119, .092);
    x.rotation.x = .225, r(x, "plastic", X, 0, 0, 0, [
        [.012, 0],
        [.021, .009],
        [.023, .173],
        [.038, .206],
        [.039, .245],
        [.031, .258],
        [.005, .262]
    ], 12);
    const h = B(x, 0, .229, .024);
    h.rotation.x = .206, p(h, "chrome", t0, [0, 0, .004], [0, 0, .038], .047, 15), p(h, "plastic", d0, [0, 0, .034], [0, 0, .043], .041, 15);
    for (let m = 0; m < 10; m++) {
        const y = m / 10 * b0,
            g = .029 * r1(y),
            z = .029 * D0(y);
        p(h, "rubber", K0, [g, z, .041], [g, z, .044], .0023, 5)
    }
    const d = new g1([
        [.668, 1.269, .179],
        [.727, 1.02, .16],
        [.616, .471, .152],
        [.442, .321, .131],
        [.237, .419, .106],
        [.126, .795, .112]
    ].map(m => new U(...m)));
    X0(e, new Qo(d, 28, .013, 8, !1), f("metal", t0));
    for (let m = 0; m < 42; m++) {
        const y = (m + .5) / 42,
            g = d.getPointAt(y),
            z = d.getTangentAt(y),
            w = g.clone().addScaledVector(z, .0027),
            M = g.clone().addScaledVector(z, -.0027);
        T1(p(e, "steel", 8753296, w.toArray(), M.toArray(), .014, 6))
    }
    for (const m of [-1, 1]) {
        const y = .126 + m * .112;
        p(e, "chrome", t0, [y, .815, 0], [y, .815, .117], .023, 11), p(e, "steel", t0, [y, .815, -.007], [y, .815, .031], .059, 12), p(e, "plastic", m === 1 ? s0 : Q1, [y, .815, .112], [y, .815, .168], .036, 12)
    }
    p(e, "chrome", t0, [-.042, .815, .101], [.301, .815, .101], .037, 14), ln(e, o, -.081), l(e, "plastic", a, [
        [.812, .653, 0],
        [.812, .653, .103],
        [1.505, .653, .103],
        [1.505, 1.425, .103],
        [1.505, 1.425, 0]
    ], .021, .073, 12), s(e, .507, .088, 1.649, .198), rn(e, o, -.017, .819, 2.122)
}

function dc(t, o) {
    const {
        box: n,
        soft: i,
        rod: l,
        lathe: p,
        pipe: r,
        block: s,
        ring: f
    } = o, e = B(t, 5.796, 0, -52.073, -O0);
    s(e, .192, .204, 2.789, .419);
    const c = B(e, -.511, 1.197);
    n(c, "paint", M0, 0, 0, .022, .267, .452, .04);
    for (const d of [-.082, .082])
        for (const m of [-.176, .176]) l(c, "steel", Z, [d, m, .04], [d, m, .051], .014, 6);
    l(c, "brass", 12029015, [0, 0, .041], [0, 0, .341], .044, 14);
    for (const d of [.083, .293]) {
        f(c, "paint", d0, 0, 0, d, .363, .016, 34, 6);
        for (let m = 0; m < 5; m++) {
            const y = m * b0 / 5;
            n(c, "paint", d0, .174 * r1(y), .174 * D0(y), d, .378, .063, .029).rotation.z = y
        }
        l(c, "paint", d0, [0, 0, d - .019], [0, 0, d + .017], .084, 14)
    }
    for (let d = 0; d < 7; d++) {
        const m = d < 4 ? .251 : .289,
            y = .118 + (d < 4 ? d : d - 3.5) * .041,
            g = [];
        for (let z = 0; z <= 30; z++) {
            const w = z * b0 / 30;
            g.push([r1(w) * (m + .004 * r1(3 * w + d)), D0(w) * (m + .005 * D0(4 * w + d)), y])
        }
        r(c, "rubber", 3235456, g, .018, 0, 7)
    }
    l(c, "brass", 12884833, [0, 0, .327], [0, 0, .36], .054, 12), n(c, "steel", t0, .094, 0, .363, .197, .027, .014), l(c, "metal", Z, [.182, 0, .36], [.182, 0, .401], .016, 9);
    const a = new g1([
        [-.265, -.093, .218],
        [-.37, -.24, .249],
        [-.343, -.649, .159],
        [-.181, -.806, .151],
        [.093, -.758, .152],
        [.299, -.557, .166],
        [.343, -.282, .124],
        [.464, -.135, .098]
    ].map(d => new U(...d)));
    X0(c, new Qo(a, 38, .016, 8, !1), o.mat("rubber", 3235456));
    const u = B(c, .464, -.136, .098);
    u.rotation.z = -.505, p(u, "brass", 11901538, 0, 0, 0, [
        [.021, -.021],
        [.022, .023],
        [.017, .036],
        [.021, .064],
        [.016, .138],
        [.018, .159],
        [.011, .168],
        [.008, .147]
    ], 10), l(u, "rubber", m1, [0, .039, 0], [0, .088, 0], .022, 10), n(c, "metal", Z, .481, -.094, .039, .096, .043, .108), r(c, "chrome", t0, [
        [-.527, -.778, .002],
        [-.527, -.026, .082],
        [-.037, -.026, .082]
    ], .018, .053, 10), l(c, "brass", 12424797, [-.527, -.027, .073], [-.527, -.027, .149], .026, 7);
    for (const d of [-1, 1]) n(c, "paint", Q1, -.527 + .035 * d, -.026, .151, .078, .014, .025);
    const b = B(e, .894);
    n(b, "paint", X, 0, 1.412, .041, 1.081, .152, .073);
    for (let d = 0; d < 2; d++) {
        const m = (d - .5) * .502,
            y = d ? s0 : r0,
            g = B(b, m, .071, .133);
        if (g.rotation.z = d ? .041 : -.021, l(g, "metal", Z, [0, .062, 0], [0, 1.552, 0], .013, 9), l(g, "plastic", y, [0, 1.412, 0], [0, 1.613, 0], .016, 9), f(g, "plastic", y, 0, 1.627, 0, .014, .005, 10, 5), i(g, "plastic", y, 0, .054, 0, .441, .047, .083, .01), d === 0) n(g, "rubber", K0, 0, .019, .012, .457, .039, .009);
        else
            for (let z = 0; z < 24; z++) n(g, "plastic", 8560298, (z - 11.5) * .017, .019, 0, .012, .034, .059);
        n(b, "plastic", d0, m + (d ? -.055 : .029), 1.416, .113, .067, .079, .077)
    }
    const x = B(e, .083, .003, .218);
    p(x, "plastic", ao, 0, 0, 0, [
        [.123, 0],
        [.129, .006],
        [.157, .252],
        [.168, .252],
        [.168, .276],
        [.154, .278],
        [.149, .266],
        [.118, .014],
        [.003, .014]
    ], 22), l(x, "plastic", 13080115, [0, .011, 0], [0, .017, 0], .119, 18);
    const h = B(x, 0, .212);
    h.rotation.x = .422, r(h, "steel", t0, Array.from({
        length: 15
    }, (d, m) => {
        const y = o0 * m / 14;
        return [.159 * r1(y), .158 * D0(y), 0]
    }), .004, 0, 6), l(h, "plastic", X, [-.05, .155, 0], [.05, .155, 0], .008, 8)
}
const {
    abs: mc,
    min: yc,
    max: Ie
} = Math, Po = -2.5, Tt = -9.8, gc = 5.8, wc = 15978162, F2 = 15653824, Nt = -2.885;

function Nn(t, o, n) {
    const i = yc(1, Ie(0, (n - t) / (o - t)));
    return i * i * (3 - 2 * i)
}

function Mc(t, o, n) {
    let i = 0;
    return l => {
        const p = Math.hypot(l.z - o, 1.35 * Ie(0, mc(l.x - t) - n / 2));
        p >= 2.92 && (i = 0), !i && p < 2.7 && (i = l.z >= o ? 1 : -1);
        const s = (l.z - o) * i >= 0 ? Nn(2.7, 1.15, p) : Nn(2.92, 1.74, p);
        return i * s * 88 * o0 / 180
    }
}

function On(t, o, n, i, l, p, r = !1) {
    const {
        kit: s,
        mat: f,
        box: e,
        rod: c,
        soft: a,
        lathe: u,
        panel: b,
        block: x
    } = o, h = Mc(n, i, l), d = B(t, n, 0, i);
    d.name = r ? "Accès aux bassins" : "Vestiaire collectif";
    const m = r ? s0 : d0;
    for (const w of [-1, 1]) {
        const M = w * (l / 2 - .034);
        e(d, "paint", X, M, p * .5, 0, .068, p, .164), e(d, "metal", Z, M - w * .026, p * .5, 0, .021, p, .166), x(d, M - w * .047, 0, .173, .231);
        for (const v of [-1, 1]) e(d, "paint", m, w * (l / 2 + .011), p * .5, v * .112, .117, p, .028)
    }
    e(d, "paint", X, 0, p - .039, 0, l, .078, .164);
    for (const w of [-1, 1]) e(d, "paint", m, 0, p - .007, w * .112, l + .145, .116, .028);
    const y = l * .5 - .099,
        g = p - .101,
        z = .019;
    e(d, "steel", Z, 0, -.004, 0, l - .11, .012, .16);
    for (let w = 0; w < 5; w++) e(d, "rubber", 6713460, 0, .002, (-2 + w) * .023, l - .19, .003, .006);
    for (const w of [-1, 1]) {
        const M = B(t, n + w * (l * .5 - .088), 0, i);
        M.name = d.name + (w < 0 ? " · gauche" : " · droite");
        const v = B(M, -w * y * .5),
            A = r ? .307 : .213,
            T = r ? 1.534 : 1.482,
            j = new V1;
        j.moveTo(-y / 2, z), j.lineTo(y / 2, z), j.lineTo(y / 2, g), j.lineTo(-y / 2, g), j.closePath();
        const I = new Zt;
        I.absarc(0, T, A, 0, 2 * o0, !0), j.holes.push(I);
        const C = new zt(j, {
            depth: .044,
            bevelEnabled: !0,
            bevelSize: .0038,
            bevelThickness: .0042,
            bevelSegments: 1,
            curveSegments: 22
        }).translate(0, 0, -.022);
        X0(v, C, f("paint", m)), T1(X0(v, new mt(A, 44), f("iceglass", 10674143, {
            opacity: r ? .42 : .27
        }), 0, T));
        const _ = -w * (y / 2 - .004);
        e(v, "rubber", gt, _, (z + g) * .5, 0, .022, g - z, .051);
        for (const D of [-1, 1]) {
            const G = B(v, 0, 0, 0, D > 0 ? 0 : o0);
            u(G, "steel", t0, 0, T, 0, [
                [A - .012, 0],
                [A - .012, .028],
                [A - .008, .04],
                [A + .018, .04],
                [A + .037, .032],
                [A + .037, .023]
            ].reverse(), 36, "z"), u(G, "rubber", K0, 0, T, 0, [
                [A - .021, .002],
                [A - .02, .018],
                [A - .016, .028],
                [A - .011, .028]
            ].reverse(), 36, "z");
            for (let e0 = 0; e0 < 8; e0++) {
                const H = e0 * o0 / 4,
                    p0 = A + .013,
                    x0 = Math.cos(H) * p0,
                    h0 = T + Math.sin(H) * p0;
                c(G, "chrome", Z, [x0, h0, .039], [x0, h0, .043], .0042, 6)
            }
            const R = D * _;
            a(G, "metal", t0, 0, .166, .0266, y - .041, .238, .008, .003);
            for (const e0 of [-1, 1])
                for (const H of [.069, .261]) {
                    const p0 = e0 * (y / 2 - .046);
                    c(G, "steel", 7437442, [p0, H, .029], [p0, H, .033], .0042, 7)
                }
            e(G, "paint", X, 0, .624, .0264, y - .025, .124, .004), e(G, "paint", r ? ao : r0, 0, .722, .0264, y - .025, .047, .004), a(G, "steel", t0, R * .73, 1.005, .028, .157, .451, .013, .005), b(G, "swing", R * .73, 1.115, .035, .114, .135);
            for (let e0 = 0; e0 < 5; e0++) e(G, "metal", Z, R * .73, .875 + e0 * .024, .035, .098, .006, .003)
        }
        for (const D of [.244, g / 2, g - .247]) {
            const G = w * y * .5;
            e(v, "steel", Z, G * .92, D, 0, .081, .164, .058), c(v, "metal", Z, [G, D - .109, 0], [G, D + .109, 0], .024, 14);
            for (const R of [D - .105, D, D + .105]) c(v, "brass", 11635282, [G, R - .006, 0], [G, R + .006, 0], .0255, 10)
        }
        s.dynamic?.(M, (D, G) => {
            M.rotation.y = -w * h(G)
        })
    }
}

function Un(t, o, n, i, l, p) {
    const {
        box: r,
        block: s
    } = o, f = (i + l) * .5, e = l - i;
    r(t, "wallTile", X, f, (p + 3.55) / 2, n, e, 3.55 - p, .2);
    for (const c of [-1, 1]) r(t, "paint", s0, f, p - .007, n + .113 * c, e + .15, .096, .029);
    r(t, "porcelain", X, f, p - .017, n, e, .039, .194);
    for (const [c, a] of [
            [i, 1],
            [l, -1]
        ]) {
        r(t, "porcelain", X, c + a * .017, p / 2, n, .046, p, .195), s(t, c + a * .009, n, .103, .25);
        for (const u of [-1, 1]) r(t, "paint", s0, c - .028 * a, p / 2, n + .112 * u, .102, p, .029)
    }
}

function zc(t, o) {
    const {
        box: n,
        rod: i,
        block: l,
        mat: p
    } = o;

    function r(c, a, u, b, x = 3.55) {
        for (const [h, d, m, y] of [
                ["wallTile", m1, 0, .2],
                ["wallTile", wc, .2, 1.8],
                ["wallTile", d0, 1.8, 2],
                ["ceramic", X, 2, 2.061],
                ["plaster", X, 2.061, x]
            ]) n(t, h, d, c, (m + y) * .5, a, u, y - m, b);
        l(t, c, a, u, b)
    }
    for (const [c, a, u] of [
            [-10, -3.91, -42],
            [-1.86, 6, -42],
            [-9.8, -3.73, -49.3],
            [-1.27, 5.8, -49.3],
            [-9.8, -4, -54.9],
            [-1, 5.8, -54.9]
        ]) r((c + a) / 2, u, a - c, .2);
    n(t, "plaster", X, Nt, 2.985, -42, 2.05, 1.13, .2), Un(t, o, -49.3, -3.73, -1.27, 2.62), Un(t, o, -54.9, -4, -1, 2.62), r(gc + .1, -48.55, .2, 12.9);
    for (const [c, a] of [
            [-55, -54.5],
            [-49.7, -48.9],
            [-42.4, -42.1]
        ]) r(Tt - .1, (c + a) * .5, .2, a - c);
    for (const [c, a, u] of [
            [-48.9, -42.4, 5],
            [-54.5, -49.7, 4]
        ]) {
        const b = a - c;
        r(Tt - .1, (c + a) / 2, .2, b, 2.12), n(t, "plaster", X, Tt - .1, 3.465, (c + a) / 2, .2, .17, b), n(t, "ceramic", M0, Tt - .029, 2.111, (c + a) / 2, .341, .041, b + .094);
        const x = B(t, Tt - .108, 2.12, (c + a) * .5, O0);
        for (let h = 0; h <= u; h++) {
            const d = b * (h / u - .5);
            n(x, "paint", X, d, .63, 0, .057, 1.259, .107), n(x, "paint", 12568506, d, .633, .058, .031, 1.234, .015)
        }
        for (const h of [.038, .809, 1.228]) {
            n(x, "paint", X, 0, h, 0, b, .065, .114);
            for (const d of [-1, 1]) n(x, "rubber", gt, 0, h + d * .031, .017, b, .011, .021)
        }
        for (let h = 0; h < u; h++) {
            const d = b * ((h + .5) / u - .5),
                m = (y, g, z, w, M) => T1(X0(x, new lo(b / u - .044, g), p(z, w, {
                    opacity: M
                }), d, y, .009));
            m(.421, .718, "iceglass", 12774637, .37), m(1.018, .364, "glass", 13299438, .13);
            for (const y of [-1, 1]) n(x, "paint", M0, d + y * (b / u * .5 - .052), 1.019, .044, .029, .357, .018), i(x, "metal", Z, [d + y * .378, .799, .062], [d + y * .378, .922, .13], .009, 6);
            n(x, "steel", Z, d, .842, .068, .126, .041, .039), n(x, "metal", t0, d + .039, .844, .104, .125, .026, .046)
        }
    }
    for (const [c, a] of [
            [-49.3, -42],
            [-55, -49.3]
        ])
        for (const [u, b, x] of [
                [-9.8, -3.8, F2],
                [-3.8, -3.6, d0],
                [-3.6, -1.4, 15918543],
                [-1.4, -1.2, d0],
                [-1.2, 5.8, F2]
            ]) n(t, "deckTile", x, (u + b) / 2, -.109, (c + a) / 2, b - u, .218, a - c);
    n(t, "deckTile", F2, Nt, -.109, -41.946, 2.066, .218, .108);
    const s = (c, a, u, b) => n(t, "plaster", 15986660, (c + a) / 2, 3.674, (u + b) / 2, a - c, .248, b - u);
    s(-10, 6, -50.82, -41.9), s(-10, 6, -55, -52.92), s(-10, -3.7, -52.92, -50.82), s(-1.3, 6, -52.92, -50.82);
    const f = B(t, -2.5, 3.55, -51.87);
    for (const c of [-1, 1]) n(f, "paint", M0, c * 1.217, .172, 0, .082, .38, 2.315), n(f, "paint", M0, 0, .172, c * 1.075, 2.353, .38, .077);
    for (const c of [-.61, 0, .61]) n(f, "paint", X, c, .275, 0, .039, .131, 2.17);
    for (const c of [-.354, .354]) n(f, "paint", X, 0, .294, c, 2.401, .092, .032);
    const e = T1(X0(f, new lo(2.41, 2.11), p("glass", 13100266, {
        opacity: .108
    }), 0, .37, 0));
    e.rotation.x = -O0;
    for (const [c, a] of [
            [-49.2, -42.1],
            [-54.8, -49.4]
        ]) {
        const u = Math.round((a - c) / .596);
        for (let b = 1; b < u; b++) {
            const x = c + (a - c) * b / u,
                h = x > -52.925 && x < -50.815 ? [
                    [-9.8, -3.72],
                    [-1.28, 5.8]
                ] : [
                    [-9.8, 5.8]
                ];
            for (const [d, m] of h) n(t, "metal", 13553857, (d + m) * .5, 3.547, x, m - d, .009, .011)
        }
        for (let b = 1; b < 26; b++) {
            const x = -9.8 + b * .6,
                h = x > -3.73 && x < -1.27 && c < -50 ? [
                    [-54.8, -52.93],
                    [-50.81, -49.4]
                ] : [
                    [c, a]
                ];
            for (const [d, m] of h) n(t, "paint", 13750984, x, 3.541, (d + m) * .5, .016, .009, m - d)
        }
        for (const b of [-9.68, 5.68]) {
            n(t, "paint", M0, b, 3.528, (c + a) * .5, .24, .086, a - c);
            for (let x = 0; x < 5; x++) n(t, "iron", 5661288, b - .076 + .038 * x, 3.483, (c + a) * .5, .015, .006, a - c)
        }
    }
}

function Q2(t, o, n, i, l, p, r) {
    const {
        box: s,
        rod: f,
        pipe: e
    } = o, c = B(t, n, l, i), a = r - l;
    for (const u of [-1, 1]) {
        const b = u * .543;
        s(c, "paint", X, b, a * .5 + .017, 0, .059, a - .017, .216), s(c, "metal", t0, b, a - .012, 0, .11, .029, .238)
    }
    s(c, "paint", M0, 0, .053, 0, 1.654, .072, .326), s(c, "metal", 11120292, 0, .014, 0, 1.594, .022, .286);
    for (const u of [-1, 1]) {
        f(c, "light", p, [-.751, -.01, .078 * u], [.751, -.01, .078 * u], .026, 10);
        for (const b of [-1, 1]) s(c, "porcelain", X, b * .748, .006, .078 * u, .042, .083, .086), f(c, "steel", Z, [b * .703, -.01, .078 * u], [b * .737, -.01, .078 * u], .027, 10);
        s(c, "paint", X, u * .801, 0, 0, .048, .077, .317), s(c, "paint", X, 0, -.002, u * .148, 1.572, .064, .023)
    }
    for (let u = 0; u < 23; u++) {
        const b = -.723 + u * .0657;
        s(c, "metal", t0, b, -.045, 0, .008, .024, .299)
    }
    e(c, "rubber", 9344395, [
        [.542, .077, .034],
        [.592, .133, .035],
        [.6, a, .039]
    ], .009, .019)
}

function vc(t, o) {
    const {
        sign: n,
        box: i
    } = o;
    for (const l of [-7.1, -2.5, 2.56]) {
        for (const p of [-43.97, -47.48]) Q2(t, o, l, p, 3.34, 16773592, 3.55);
        l !== -2.5 && Q2(t, o, l, -52.05, 3.34, 16774109, 3.55)
    }
    Q2(t, o, -2.5, -56.37, 3.14, 13560292, 3.34), n(t, "lockers", Nt, 2.552, -41.897, 1.409), n(t, "exit", Nt, 2.708, -42.103, 1.782, o0), n(t, "shower", Po, 2.834, -49.198, 1.977), n(t, "lockers", Po, 2.85, -49.403, 1.94, o0), n(t, "footbath", Po, 2.908, -54.798, 1.985), n(t, "lockers", Po, 2.854, -55.003, 1.748, o0), n(t, "lockers", Po, 3.24, -58.003, 1.942, o0), n(t, "pool", Po, 3.174, -57.796, 1.357), i(t, "paint", X, Po, 3.462, -56.401, 3.412, .244, 2.807)
}

function Da(t, o) {
    const n = Ls(o);
    Ks(t, n);
    const i = B(t);
    i.name = "Annexe scolaire · vestiaires, douches et pédiluve", zc(i, n), vc(i, n), $c(i, n), On(i, n, Nt, -42, 2.05, 2.42), On(i, n, Po, -57.88, 3, 3, !0), ic(i, n), xc(i, n)
}

function $c(t, o) {
    const {
        box: n,
        rod: i,
        lathe: l
    } = o;

    function p(r, s) {
        const f = B(t, r, 3.535, s);
        n(f, "paint", X, 0, 0, 0, .553, .027, .553), n(f, "rubber", 4476750, 0, -.013, 0, .481, .008, .481);
        for (let e = 0; e < 4; e++) {
            const c = .47 - .097 * e;
            for (const a of [-1, 1]) {
                const u = n(f, "paint", M0, 0, -.025 - e * .004, a * c * .5, c + .024, .008, .039);
                u.rotation.x = a * .51;
                const b = n(f, "paint", M0, a * c * .5, -.025 - e * .004, 0, .039, .008, c + .024);
                b.rotation.z = -a * .51
            }
        }
        n(f, "paint", X, 0, -.038, 0, .116, .018, .116);
        for (const e of [-.25, .25])
            for (const c of [-.25, .25]) i(f, "metal", Z, [e, -.017, c], [e, -.012, c], .005, 6)
    }
    for (const r of [-6.5, 2.5]) p(r, -45.946);
    for (const r of [-7.1, 2.5]) p(r, -50.3);
    for (const r of [-44.763, -53.9]) {
        const s = B(t, -2.3, 3.544, r);
        l(s, "paint", X, 0, 0, 0, [
            [.114, -.013],
            [.122, -.031],
            [.149, -.021],
            [.154, -.002],
            [.154, .013]
        ], 21), i(s, "paint", 5989729, [0, -.013, 0], [0, .002, 0], .118, 20);
        for (let f = -6; f <= 6; f++) {
            const e = .108 * Math.sqrt(1 - (f / 7) ** 2);
            n(s, "paint", 14276806, 0, -.023, f * .016, e * 2, .011, .009)
        }
    }
}

function I2(t, o, n, i) {
    const l = new O1;
    return l.setAttribute("position", new T0(t, 3)), l.setAttribute("normal", new T0(o, 3)), l.setAttribute("uv", new T0(n, 2)), l.setIndex(i), l
}

function Ve(t) {
    const o = t.map(([n, i]) => new F0(n, i));
    return T2.isClockWise(o) && o.reverse(), o
}

function L1(t, o, n) {
    const i = Ve(t),
        l = [],
        p = [],
        r = [],
        s = [],
        f = T2.triangulateShape(i, []);
    for (const c of [-1, 1]) {
        const a = l.length / 3;
        for (const {
                x: u,
                y: b
            }
            of i) l.push(u, b, c === 1 ? n : o), p.push(0, 0, c), r.push(u, b);
        for (const [u, b, x] of f) s.push(a + u, a + (c === 1 ? b : x), a + (c === 1 ? x : b))
    }
    let e = 0;
    for (let c = 0; c < i.length; c++) {
        const a = i[c],
            u = i[(c + 1) % i.length],
            b = u.distanceTo(a),
            x = l.length / 3;
        for (const [h, d] of [
                [a, o],
                [u, o],
                [u, n],
                [a, n]
            ]) l.push(h.x, h.y, d), p.push((u.y - a.y) / b, (a.x - u.x) / b, 0), r.push(h === a ? e : e + b, d);
        s.push(x, x + 1, x + 2, x, x + 2, x + 3), e += b
    }
    return I2(l, p, r, s)
}

function e1(t, o, n, i, l, p = 32, r = !0) {
    const s = Ve(n),
        f = [],
        e = [],
        c = [],
        a = [],
        u = l - i;
    let b = 0;
    for (let x = 0; x < s.length; x++) {
        const h = s[x],
            d = s[(x + 1) % s.length],
            m = d.distanceTo(h),
            y = (d.x - h.x) / m,
            g = (d.y - h.y) / m;
        for (let z = 0; z <= p; z++) {
            const w = i + u * z / p,
                M = Math.sin(w),
                v = Math.cos(w),
                A = f.length / 3;
            for (const T of [h, d]) f.push(t + M * T.x, o + v * T.x, T.y), e.push(M * g, v * g, -y), c.push(u * z / p * (h.x + d.x) * .5, b + (T === h ? 0 : m));
            z < p && a.push(A, A + 1, A + 2, A + 1, A + 3, A + 2)
        }
        b += m
    }
    if (r) {
        const x = T2.triangulateShape(s, []);
        for (const h of [-1, 1]) {
            const d = f.length / 3,
                m = h === 1 ? l : i,
                y = Math.sin(m),
                g = Math.cos(m);
            for (const z of s) f.push(t + y * z.x, o + g * z.x, z.y), e.push(h * g, -h * y, 0), c.push(z.x, z.y);
            for (const [z, w, M] of x) a.push(d + z, d + (h === 1 ? w : M), d + (h === 1 ? M : w))
        }
    }
    return I2(f, e, c, a)
}

function s1(t, o, n, i, l = 0) {
    if (!l) return [
        [t, n],
        [o, n],
        [o, i],
        [t, i]
    ];
    const p = Math.min(l, (o - t) * .45, (i - n) * .45);
    return [
        [t + p, n],
        [o - p, n],
        [o, n + p],
        [o, i - p],
        [o - p, i],
        [t + p, i],
        [t, i - p],
        [t, n + p]
    ]
}

function Ce(t, o, n = .07, i = 12, l = 6) {
    const p = new ps,
        r = t.map(d => new U(...d));
    let s = r[0];
    for (let d = 1; d < r.length - 1; d++) {
        const m = r[d],
            y = r[d + 1],
            g = m.clone().sub(s).normalize(),
            z = y.clone().sub(m).normalize(),
            w = g.angleTo(z),
            M = Math.tan(w * .5);
        if (w < 1e-4) continue;
        const v = Math.min(n * M, s.distanceTo(m) * .99, m.distanceTo(y) * .499),
            A = v / M,
            T = m.clone().addScaledVector(g, -v),
            j = m.clone().addScaledVector(z, v),
            I = z.clone().addScaledVector(g, -g.dot(z)).normalize(),
            C = T.clone().addScaledVector(I, A);
        p.add(new _2(s, T));
        let _ = T;
        for (let D = 1; D <= l; D++) {
            const G = w * D / l,
                R = C.clone().addScaledVector(I, -A * Math.cos(G)).addScaledVector(g, A * Math.sin(G));
            p.add(new _2(_, R)), _ = R
        }
        s = j
    }
    p.add(new _2(s, r.at(-1)));
    const f = [p.curves[0].v1, ...p.curves.map(d => d.v2)],
        e = f.map((d, m) => {
            const y = new U;
            return m > 0 && y.add(d.clone().sub(f[m - 1]).normalize()), m + 1 < f.length && y.add(f[m + 1].clone().sub(d).normalize()), y.normalize()
        });
    let c = new U(1, 0, 0);
    Math.abs(c.dot(e[0])) > .85 && c.set(0, 0, 1);
    const a = [],
        u = [],
        b = [],
        x = [];
    let h = 0;
    for (let d = 0; d < f.length; d++) {
        const m = f[d],
            y = e[d];
        d > 0 && (h += m.distanceTo(f[d - 1])), c.addScaledVector(y, -c.dot(y)).normalize();
        const g = y.clone().cross(c);
        for (let z = 0; z <= i; z++) {
            const w = z / i * Math.PI * 2,
                M = c.clone().multiplyScalar(Math.cos(w)).addScaledVector(g, Math.sin(w)),
                v = m.clone().addScaledVector(M, o),
                A = a.length / 3;
            if (a.push(v.x, v.y, v.z), u.push(M.x, M.y, M.z), b.push(w * o, h), d + 1 < f.length && z < i) {
                const T = A + i + 1;
                x.push(A, A + 1, T, A + 1, T + 1, T)
            }
        }
    }
    return I2(a, u, b, x)
}

function K(t, o, n, i, l = 0) {
    const p = new st;
    return p.position.set(o, n, i), p.rotation.y = l, t.add(p), p
}

function L(t, o, n, i = 0, l = 0, p = 0) {
    const r = new n2(o, n);
    return r.position.set(i, l, p), t.add(r), r
}
class c2 {
    pos = [];
    uv = [];
    normal = [];
    index = [];
    quad(o, n, i, l) {
        const p = this.pos.length / 3,
            r = new U().subVectors(n, o),
            s = new U().subVectors(l, o),
            f = r.clone().cross(s).normalize();
        for (const a of [o, n, i, l]) this.pos.push(a.x, a.y, a.z), this.normal.push(f.x, f.y, f.z);
        const e = r.length(),
            c = s.length();
        this.uv.push(0, 0, e, 0, e, c, 0, c), this.index.push(p, p + 1, p + 2, p, p + 2, p + 3)
    }
    finish(o, n) {
        return L(o, I2(this.pos, this.normal, this.uv, this.index), n)
    }
}
const $ = {
        cobalt: 1791393,
        ink: 1587053,
        midnight: 1058376,
        petrol: 1206138,
        aqua: 1678751,
        mint: 7587258,
        white: 16381935,
        shell: 16117467,
        blueWhite: 14281709,
        cream: 16772035,
        yellow: 16038450,
        apricot: 16290882,
        flame: 14307632,
        brick: 10499362,
        gasket: 2765883,
        nickel: 13752795,
        brass: 13079890,
        black: 1646889
    },
    Sn = {
        depth: [1152, 0, 512, 192],
        alarm: [1664, 0, 384, 192],
        clock: [0, 192, 768, 768],
        pace: [768, 192, 512, 512],
        waterTemp: [768, 704, 512, 256],
        paddling: [1280, 192, 768, 160],
        gallery: [1280, 352, 768, 160],
        emergency: [1280, 512, 768, 160],
        basin: [1280, 672, 768, 160],
        hours: [1280, 832, 768, 128],
        mural: [0, 960, 2048, 768],
        club: [0, 1888, 1280, 160],
        call: [1280, 1728, 384, 320],
        poolRules: [1664, 1728, 384, 320]
    };
for (let t = 0; t < 6; t++) Sn["lane" + (t + 1)] = [192 * t, 0, 192, 192];
for (let t = 0; t < 8; t++) Sn["meet" + t] = [t % 4 * 320, 1728 + 80 * Math.floor(t / 4), 320, 80];

function _e(t, o) {
    const [n, i, l, p] = Sn[o], r = t.attributes.uv;
    for (let s = 0; s < r.count; s++) {
        const f = r.getX(s),
            e = r.getY(s);
        r.setXY(s, (n + 3 + f * (l - 6)) / 2048, 1 - (i + 3 + (1 - e) * (p - 6)) / 2048)
    }
    return t
}

function De(t, o = "ceramic") {
    return t.mat(o, 16777215, {
        map: "/second/hall-print.webp",
        size: 1
    })
}

function yo(t, o, n, i, l, p, r, s = r, f = "plane", e = "ceramic") {
    let c;
    if (f === "dial") c = new mt(r * .5, 64);
    else {
        const u = new us(r, s, .003).translate(0, 0, -.0015);
        c = new O1;
        for (const [h, d] of Object.entries(u.attributes)) c.setAttribute(h, new Cn(d.array.slice(0, 20 * d.itemSize), d.itemSize));
        c.setIndex(new Cn(u.index.array.slice(0, 30), 1));
        const {
            position: b,
            uv: x
        } = c.attributes;
        for (let h = 0; h < b.count; h++) x.setXY(h, b.getX(h) / r + .5, b.getY(h) / s + .5)
    }
    const a = L(t, _e(c, n), De(o, e), i, l, p);
    return a.userData.noShadow = !0, a
}
const J1 = Math.PI * .5,
    j1 = (t, o, n) => new U(t, o, n),
    R2 = [-9.25, -6.75, -4.25, -1.75, .75, 3.25],
    Sc = [-84, -81, -78, -75, -72];

function qc(t, o) {
    function n(p, r, s, f, e = 0, c = "deckTile", a = $.shell) {
        return o.box(t, c, a, (p + r) / 2, (e - .26) / 2, (s + f) / 2, r - p, e + .26, f - s)
    }
    n(-16, -11.55, -96, -58), n(-11.55, 5.55, -96, -90.55), n(-11.55, 5.55, -63.45, -58), n(5.55, 12, -96, -70), n(5.55, 12, -62, -58), n(5.55, 9.35, -70, -62), n(11.45, 12, -70, -62);
    for (const [p, r, s, f] of [
            [-11.55, -11, -90.55, -63.45],
            [5, 5.55, -90.55, -63.45],
            [-11, 5, -90.55, -90],
            [-11, 5, -64, -63.45]
        ]) n(p, r, s, f, -.116, "poolTile", $.petrol);
    const i = (p, r, s, f, e, c, a) => o.box(t, "poolTile", p, r, s, f, e, c, a);
    i(15004141, -3, -2.83, -77, 16.5, .22, 26.5);

    function l(p, r, s, f, e = -2.72, c = -.26) {
        i(14217200, (p + r) / 2, (e + c) / 2, (s + f) / 2, r - p, c - e, f - s)
    }
    l(-11.25, -11, -90, -64), l(-11.25, 5.25, -90.25, -90), l(-11.25, 5.25, -64, -63.75), l(5, 5.25, -90, -87), l(5, 5.25, -69, -64), l(5, 5.25, -87, -69, -2.72, -2.35), l(5, 5.25, -87, -69, -.47, -.26);
    for (const p of Sc) l(5, 5.25, p - .15, p + .15, -2.35, -.47);
    Ac(t, o);
    for (const p of R2) {
        i($.midnight, p, -2.718, -77, .3, .004, 21.7);
        for (const r of [-1, 1]) {
            const s = -77 + r * 13;
            i($.midnight, p, -2.718, -77 + 11 * r, 1.2, .004, .3), i($.ink, p, -1.56, s - .002 * r, .3, 2.32, .004);
            for (const f of [-1, 1]) i($.ink, p + f * .375, -.56, s - .002 * r, .45, .3, .004)
        }
    }
    for (const p of [-1, 1]) {
        const r = K(t, -3, 0, -77 + 13 * p, p < 0 ? 0 : Math.PI);
        for (const s of [-5, -2.5, 0, 2.5, 5]) {
            o.box(r, "metal", $.nickel, s, -.217, .007, .13, .194, .014), o.box(r, "rubber", $.black, s, -.207, .016, .072, .149, .006), o.rod(r, "chrome", $.nickel, [s - .051, -.156, .027], [s + .051, -.156, .027], .014, 10);
            for (const f of [-1, 1]) o.box(r, "chrome", $.nickel, s + f * .041, -.183, .025, .014, .078, .032), o.rod(r, "chrome", $.nickel, [s + f * .044, -.286, .011], [s + f * .044, -.286, .021], .007, 6)
        }
    }
    for (const [p, r, s, f] of [
            [-11, -77, J1, 26],
            [5, -77, -J1, 26],
            [-3, -90, 0, 16],
            [-3, -64, Math.PI, 16]
        ]) {
        const e = K(t, p, 0, r, s);
        if (Tc(e, o, f), f === 16)
            for (let c = 0; c < R2.length; c++) {
                const a = (R2[c] + 3) * (s === 0 ? 1 : -1),
                    u = K(e, a, .003, -.866);
                u.rotation.x = -J1, u.rotateZ(Math.PI), o.box(u, "ceramic", $.ink, 0, 0, -.001, .385, .385, .006), yo(u, o, "lane" + (c + 1), 0, 0, .004, .367, .367)
            } else
                for (const c of [-8.7, 0, 8.7]) {
                    const a = K(e, c, .003, -.867);
                    a.rotation.x = -J1, a.rotateZ(Math.PI), o.box(a, "ceramic", $.ink, 0, 0, -.001, .985, .381, .006), yo(a, o, "depth", 0, 0, .004, .967, .362)
                }
        o.box(e, "mosaic", $.cobalt, 0, .001, -.591, f, .002, .081), o.box(e, "mosaic", $.aqua, 0, .001, -.645, f, .002, .027), o.box(e, "mosaic", $.petrol, 0, -.331, .001, f, .103, .003), o.box(e, "mosaic", $.cobalt, 0, -2.632, .001, f, .105, .003)
    }
    for (const p of [-1, 1])
        for (const r of [-1, 1]) {
            const s = K(t, -3 + 8 * p, 0, -77 + 13 * r);
            o.box(s, "ceramic", $.cream, p * .16, -.055, r * .16, .32, .122, .32), o.box(s, "ceramic", $.cobalt, p * .16, .007, r * .12, .32, .004, .047), o.box(s, "ceramic", $.cobalt, p * .118, .007, r * .232, .047, .004, .176), o.box(s, "plastic", $.white, p * .435, -.057, r * .275, .23, .118, .55), o.box(s, "plastic", $.white, p * .16, -.057, r * .435, .32, .118, .23);
            for (let f = 0; f < 5; f++) o.box(s, "rubber", $.gasket, p * (.369 + .031 * f), .003, r * .151, .009, .003, .218), o.box(s, "rubber", $.gasket, p * .16, .003, r * (.369 + .031 * f), .207, .003, .009);
            o.rod(s, "metal", $.nickel, [p * .434, 0, r * .434], [p * .434, .006, r * .434], .045, 14), o.box(s, "rubber", $.gasket, p * .434, .006, r * .434, .047, .003, .007);
            for (const [f, e] of [
                    [.591, $.cobalt],
                    [.645, $.aqua]
                ]) {
                const c = f === .591 ? .081 : .027;
                o.box(s, "mosaic", e, p * f, .001, r * (f + c / 2) * .5, c, .002, f + c / 2), o.box(s, "mosaic", e, p * (f - c / 2) * .5, .001, r * f, f - c / 2, .002, c)
            }
        }
    for (const [p, r] of [
            [-11, -87.5],
            [-11, -66.5],
            [5, -81],
            [5, -66.5]
        ]) Pc(K(t, p, 0, r, p < 0 ? J1 : -J1), o, r === -81), o.block(p + (p < 0 ? -.21 : .21), r, 1.04, .636, 0, -2.1, .89);
    jc(t, o)
}

function Ac(t, o) {
    const n = K(t, 5, 0, -78, -J1);
    for (let i = 0; i < 6; i++) {
        const l = -9 + 3 * i + (i ? .15 : 0),
            p = -6 + 3 * i - (i === 5 ? 0 : .15),
            r = p - l,
            s = (l + p) * .5;
        for (const f of [1, -1]) {
            const e = f > 0 ? 0 : -.25;
            for (const c of [-1, 1]) {
                const a = c > 0 ? p : l,
                    u = c > 0 ? -.47 : -2.35;
                o.box(n, "rubber", $.gasket, a + c * .036, -1.41, e + f * .004, .072, 1.88, .008), o.box(n, "metal", $.nickel, a + c * .041, -1.41, e + f * .013, .054, 1.88, .013), o.box(n, "rubber", $.gasket, s, u + c * .036, e + f * .004, r + .144, .072, .008), o.box(n, "metal", $.nickel, s, u + c * .041, e + f * .013, r + .135, .054, .013);
                for (let b = 0; b < 8; b++) {
                    const x = s + ((b + .5) / 8 - .5) * r;
                    o.rod(n, "chrome", $.nickel, [x, u + c * .041, e + .019 * f], [x, u + c * .041, e + .025 * f], .011, 6)
                }
                for (let b = 0; b < 6; b++) {
                    const x = -2.35 + 1.88 * (b + .5) / 6;
                    o.rod(n, "chrome", $.nickel, [a + c * .041, x, e + .019 * f], [a + c * .041, x, e + .025 * f], .011, 6)
                }
            }
        }
    }
}

function Tc(t, o, n) {
    const i = L1([
            [-.32, -.116],
            [.001, -.116],
            [.016, -.11],
            [.024, -.095],
            [.024, -.044],
            [.02, -.023],
            [.013, -.009],
            [-.008, .005],
            [-.025, .01],
            [-.048, .01],
            [-.064, .006],
            [-.307, .006],
            [-.317, -.002],
            [-.32, -.018]
        ], -.248, .248),
        l = [$.cream, 16773071, 16772298, 16772296];
    o.box(t, "porcelain", 10852219, 0, -.059, -.157, n, .114, .312);
    for (let r = 0; r < n * 2; r++) {
        const s = -n * .5 + (r + .5) * .5;
        L(t, i, o.mat("ceramic", l[(r * 7 + (r >> 2)) % 4]), s).rotation.y = -J1, o.box(t, "ceramic", $.cobalt, s, .006, -.12, .496, .003, .047);
        for (const f of [.199, .228]) o.box(t, "ceramic", $.shell, s, .0075, -f, .492, .003, .007);
        o.box(t, "plastic", $.mint, s + .247, -.012, -.435, .006, .029, .21)
    }
    o.box(t, "rubber", $.midnight, 0, -.082, -.435, n, .068, .23);
    for (const r of [-1, 1]) o.box(t, "metal", $.nickel, 0, -.016, -.435 + r * .107, n, .035, .016), o.box(t, "plastic", $.shell, 0, -.033, -.435 + r * .072, n, .035, .018);
    const p = new c2;
    for (let r = 0; r < n * 32; r++) {
        const s = -n * .5 + (r + .5) / 32,
            f = s - .01,
            e = s + .01,
            c = -.336,
            a = -.534;
        p.quad(j1(f, .002, c), j1(e, .002, c), j1(e, .002, a), j1(f, .002, a)), p.quad(j1(f, -.019, c), j1(f, .002, c), j1(f, .002, a), j1(f, -.019, a)), p.quad(j1(e, .002, c), j1(e, -.019, c), j1(e, -.019, a), j1(e, .002, a))
    }
    p.finish(t, o.mat("plastic", $.white)).userData.noShadow = !0
}

function Pc(t, o, n) {
    const i = o.mat("chrome", $.nickel),
        l = Ce([
            [0, .018, -.638],
            [0, .84, -.638],
            [0, .84, .21],
            [0, -1.96, .21],
            [0, -1.96, .045]
        ], .021, .285, 14, 9);
    for (const r of [-1, 1]) {
        const s = r * .265;
        L(t, l, i, s);
        for (const [f, e, c, a, u] of [
                [.077, 0, .009, "rubber", $.gasket],
                [.072, .009, .017, "chrome", $.nickel],
                [.057, .017, .024, "chrome", $.nickel],
                [.032, .024, .044, "metal", $.nickel]
            ]) o.rod(t, a, u, [s, e, -.638], [s, c, -.638], f, 16);
        o.rod(t, "rubber", $.gasket, [s, -1.96, n ? .036 : .001], [s, -1.96, .057], .041, 12), n || o.rod(t, "chrome", $.nickel, [s, -1.96, 0], [s, -1.96, .016], .062, 12);
        for (const f of [-1, 1]) o.rod(t, "metal", $.nickel, [s + f * .048, .02, -.638], [s + f * .048, .029, -.638], .008, 6)
    }
    if (n) {
        o.box(t, "metal", $.nickel, 0, -1.96, .021, .636, .097, .038);
        for (const r of [-1, 1]) o.rod(t, "chrome", $.nickel, [r * .077, -1.96, .036], [r * .077, -1.96, .051], .014, 6)
    }
    const p = L1([
        [.147, -.028],
        [.257, -.028],
        [.267, -.02],
        [.267, -.009],
        [.259, 0],
        [.148, 0],
        [.14, -.006],
        [.14, -.02]
    ], -.246, .246);
    for (let r = 0; r < 7; r++) {
        const s = -.176 - r * .27;
        L(t, p, i, 0, s, 0).rotation.y = -J1, o.box(t, "rubber", 3625828, 0, s, .205, .474, .005, .087);
        for (let f = -2; f <= 2; f++) o.box(t, "plastic", 6586502, 0, s + .004, .205 + f * .016, .461, .003, .006);
        for (const f of [-1, 1]) o.rod(t, "metal", $.nickel, [f * .238, s - .013, .21], [f * .294, s - .013, .21], .012, 8), o.rod(t, "chrome", $.nickel, [f * .289, s - .013, .21], [f * .297, s - .013, .21], .016, 6)
    }
}

function jc(t, o) {
    for (const n of [1, -1]) {
        const i = K(t, n === 1 ? -11 : 5, 0, -77, n * J1),
            l = n === 1 ? [-11.55, -9, -6, -3, 0, 3, 6, 9, 11.55] : [-11.55, 11.55];
        for (const [p, r] of l.entries()) {
            const s = p % 2 === 1,
                f = s ? .157 : .085,
                c = K(i, r, s ? -1.28 : -.783, 0);
            for (const [a, u, b, x, h] of [
                    ["rubber", $.gasket, 1.02, 0, .014],
                    ["chrome", $.nickel, 1, .014, .026],
                    ["porcelain", $.white, .86, .026, .034],
                    ["plastic", $.petrol, .76, .034, .038]
                ]) o.rod(c, a, u, [0, 0, x], [0, 0, h], f * b, 20);
            for (let a = 0; a < 6; a++) {
                const u = a * Math.PI / 3,
                    b = .925 * f * Math.cos(u),
                    x = .925 * f * Math.sin(u);
                o.rod(c, "metal", 6385784, [b, x, .025], [b, x, .031], .007, 6)
            }
            if (s) {
                o.rod(c, "porcelain", 13625576, [0, 0, .037], [0, 0, .047], f * .72, 24);
                for (let a = -4; a <= 4; a++) o.box(c, "ceramic", $.white, 0, a * .023, .048, 2 * Math.sqrt(.11 * .11 - (a * .023) ** 2), .005, .004)
            } else {
                const a = K(c, 0, 0, .04);
                a.rotation.x = -.19, o.rod(a, "plastic", $.shell, [0, 0, -.014], [0, 0, .023], f * .62, 14), o.rod(a, "plastic", $.midnight, [0, 0, .022], [0, 0, .025], f * .34, 14)
            }
        }
    }
    for (const n of [-8, -3, 2])
        for (const i of [-85.75, -68.25]) {
            const l = K(t, n, -2.72, i);
            o.box(l, "metal", $.nickel, 0, .004, 0, .536, .009, .425), o.box(l, "rubber", $.gasket, 0, .009, 0, .493, .003, .388);
            for (let p = -11; p <= 11; p++) o.box(l, "metal", $.nickel, p * .021, .013, 0, .012, .006, .388);
            for (const p of [-.25, .25])
                for (const r of [-.196, .196]) o.rod(l, "metal", $.gasket, [p, .008, r], [p, .011, r], .007, 6)
        }
}
const So = (t, o, n) => new U(t, o, n),
    Ic = 15131088,
    Zo = 2111049,
    b1 = 11781071;

function fn(t, o, n, i, l, p, r) {
    const s = L(t, new lo(p, r), o.mat("glass", 14939379, {
        opacity: .073
    }), n, i, l);
    s.userData.noShadow = !0
}

function Vc(t, o, n, i, l, p = 1) {
    const r = (i + l) / 2,
        s = l - i;
    for (const c of [-1, 1]) o.box(t, "rubber", Zo, n + c * .044 * p, r, -.075, .013 * p, s, .042), o.box(t, "metal", b1, n + c * .027 * p, r, -.006, .009 * p, s, .027);
    const f = L1([
            [-.031, 0],
            [.031, 0],
            [.031, -.018],
            [.022, -.026],
            [-.022, -.026],
            [-.031, -.018]
        ], -s / 2, s / 2),
        e = L(t, f, o.mat("paint", $.cobalt), n, r, .016);
    e.scale.x = p, e.rotation.x = -Math.PI * .5;
    for (const c of [i + .116, r, l - .116]) o.rod(t, "metal", b1, [n, c, .04], [n, c, .045], .0078, 8), o.box(t, "rubber", Zo, n, c, .0454, .009, .0018, .001)
}

function Cc(t, o, n, i, l, p, r) {
    const s = p - l;
    o.box(t, "paint", $.cobalt, n, l, -.042, i, .073, .135), o.box(t, "rubber", Zo, n, l + .046, -.074, i, .021, .054), o.box(t, "metal", b1, n, l - .017, .035, i, .013, .024);
    const f = K(t, n, l, -.065);
    f.rotation.x = r, fn(f, o, 0, s * .5, 0, i - .086, s - .046);
    for (const e of [-1, 1]) {
        const c = (i / 2 - .055) * e;
        o.box(f, "paint", $.cobalt, c, s * .5, 0, .052, s, .067), o.box(f, "rubber", Zo, c - .034 * e, s * .5, 0, .016, s, .024);
        const a = e > 0 ? s - .024 : .03;
        o.box(f, "paint", $.cobalt, 0, a, 0, i - .069, .054, .067), o.box(f, "paint", Ic, 0, a, .036, i - .106, .019, .012);
        const u = e * (i / 2 - .119);
        if (o.rod(t, "metal", b1, [u - .056, l, .031], [u + .056, l, .031], .017, 8), r) {
            const b = l + s * .753 * Math.cos(r),
                x = -.065 + s * .753 * Math.sin(r),
                h = [c, l + s * .47, .071];
            o.rod(t, "metal", b1, [c, l + s * .84, -.067], h, .009, 7), o.rod(t, "metal", b1, h, [c, b, x], .009, 7), o.rod(t, "metal", $.nickel, [c - .02, h[1], h[2]], [c + .02, h[1], h[2]], .012, 8)
        }
    }
    o.box(f, "metal", b1, 0, s - .039, .044, .097, .046, .039), o.box(f, "metal", $.nickel, 0, s - .076, .065, .028, .088, .035)
}

function _c(t, o, n, i, l, p) {
    fn(t, o, 0, (l + 3.556) * .5, -.09, 4 * i + .035, 3.556 - l);
    const s = [-1, 2, -1, 1, 3, 0][n];
    for (let e = 0; e < 4; e++) {
        const c = (e - 1.5) * i;
        e === 1 || e === 2 || s === e ? Cc(t, o, c, i, 3.556, p - .042, s === e ? n === 1 ? .311 : .206 : 0) : fn(t, o, c, (3.556 + p) * .5, -.09, i + .006, p - 3.556)
    }
    const f = n === 0 ? 0 : l;
    for (const e of [-i, 0, i]) Vc(t, o, e, f + .061, p - .071);
    for (const e of [-1, 1]) o.box(t, "rubber", $.gasket, e * (2 * i - .029), (l + p) * .5, -.066, .026, p - l, .059), o.box(t, "metal", b1, e * (2 * i - .009), (l + p) * .5, -.003, .015, p - l, .052);
    for (const e of [2.468, p]) o.box(t, "rubber", $.gasket, 0, e - .075, -.061, 4 * i, .022, .063);
    if (n === 0)
        for (const e of [-1, 1]) {
            const c = i * .5 * e;
            o.box(t, "metal", b1, c, 2.284, .072, .428, .071, .087), o.rod(t, "metal", $.nickel, [c, 2.302, .104], [c + .168 * e, 2.421, .096], .012, 8), o.rod(t, "metal", $.nickel, [c + .168 * e, 2.421, .096], [c + .367 * e, 2.464, .038], .012, 8);
            for (const a of [.301, 1.598, 2.209]) {
                const u = e * (i - .031);
                o.box(t, "metal", $.nickel, u, a, .043, .074, .106, .019), o.rod(t, "metal", $.nickel, [u, a - .062, .061], [u, a + .062, .061], .017, 8)
            }
        } else Xe(t, o, 0, 5.092), o.box(t, "metal", b1, 0, l + .009, .071, 4 * i, .022, .142), o.box(t, "rubber", Zo, 0, l + .027, .042, 4 * i, .019, .014)
}

function Xe(t, o, n, i) {
    const l = K(t, n, 0, .258);
    o.box(l, "grille", 2965058, 0, .002, 0, i, .004, .161);
    const p = new c2,
        r = i * .5;
    for (let s = -4; s <= 4; s++) {
        const f = s * .0175;
        p.quad(So(-r, .009, f + .004), So(r, .009, f + .004), So(r, .009, f - .004), So(-r, .009, f - .004)), p.quad(So(-r, .004, f + .005), So(r, .004, f + .005), So(r, .009, f + .004), So(-r, .009, f + .004))
    }
    p.finish(l, o.mat("metal", b1)).userData.noShadow = !0;
    for (const s of [-1, 1]) o.box(l, "steel", b1, 0, .005, s * .083, i, .01, .011);
    for (let s = 0; s <= 6; s++) {
        const f = (s / 6 - .5) * i;
        o.box(l, "metal", $.nickel, f, .005, 0, .042, .011, .161);
        for (const e of [-1, 1]) o.rod(l, "metal", Zo, [f, .01, .057 * e], [f, .012, .057 * e], .005, 6)
    }
}

function Dc(t, o, n, i) {
    for (let l = 0; l < 6; l++) {
        const p = (l - 2.5) * n / 3;
        Xe(t, o, p, n / 3 - .13);
        for (const r of [-1, 1]) {
            const s = p + n * r / 18;
            o.box(t, "rubber", Zo, s, (i + .635) * .5, -.055, .087, i - .635, .071), o.box(t, "paint", $.cobalt, s, (i + .635) * .5, .044, .052, i - .635, .023)
        }
        for (let r = -1; r <= 1; r++) {
            const s = p + r * n / 9;
            o.box(t, "ceramic", $.cream, s, 1.52, -.084, n / 9 - .22, .015, .006), o.box(t, "ceramic", $.white, s, 1.58, -.084, .071, .051, .006)
        }
    }
    for (let l = 1; l < 6; l++) {
        const p = (l - 3) * n / 3;
        for (const r of [-1, 1]) o.box(t, "rubber", Zo, p + r * .072, (i + .635) * .5, -.051, .019, i - .635, .082), o.box(t, "metal", b1, p + r * .048, (i + .635) * .5, .129, .012, i - .635, .023);
        for (const r of [.883, 2.618, 4.52, 6.192]) o.rod(t, "metal", b1, [p, r, .127], [p, r, .148], .014, 8)
    }
}
const Uo = Math.PI,
    y0 = Uo / 2,
    N1 = 38 / 6,
    pn = -2,
    v0 = (196 + 5.9 * 5.9) / (2 * 5.9),
    Y1 = 13.7 - v0,
    fo = Math.asin(14 / v0),
    Xc = (t, o, n) => new U(t, o, n),
    Ot = (t, o = 0) => Y1 + Math.sqrt((v0 - o) ** 2 - t * t);

function Bc(t, o) {
    const n = K(t, pn, 0, 0),
        i = o.rng(663418),
        l = Math.asin(1.82 / v0),
        p = 76,
        r = (fo - l) / p,
        s = [15320720, 15122316, 15320725, 14990985, 14858628, 15386775, 15319955];
    for (const f of [-1, 1]) {
        const e = f < 0 ? -fo : l,
            c = f < 0 ? -l : fo;
        L(n, e1(0, Y1, s1(v0 + .026, v0 + .27, -96.29, -57.73), e - .004, c + .004, 44), o.mat("paint", 7488551));
        for (let u = 0; u < p; u++) {
            const b = f * (l + (u + .5) * r);
            for (let x = 0; x < 3; x++) {
                const h = -96 + (x + .5) * N1 * 2,
                    d = s[Math.floor(i() * s.length)];
                o.box(n, "wood", d, (v0 + .013) * Math.sin(b), Y1 + (v0 + .013) * Math.cos(b), h, v0 * r - .012, .048, N1 * 2 - .005).rotation.z = -b
            }
            if (u % 11 === 9) {
                const x = v0 - .125;
                o.box(n, "wood", 13010505, x * Math.sin(b), Y1 + x * Math.cos(b), -77, .142, .25, 38).rotation.z = -b
            }
        }
        const a = f * l;
        o.box(n, "paint", $.cream, (v0 + .061) * Math.sin(a), Y1 + (v0 + .061) * Math.cos(a), -77, .16, .47, 38.44).rotation.z = -a, o.box(n, "paint", $.ink, (v0 - .141) * Math.sin(a), Y1 + (v0 - .141) * Math.cos(a), -77, .185, .061, 38.28).rotation.z = -a, o.box(n, "paint", $.ink, f * 14.034, 7.77, -77, .505, .289, 38.5), o.box(n, "paint", $.flame, f * 14.1, 7.585, -77, .526, .104, 38.52)
    }
    for (const f of [-1, 1]) {
        const e = o.box(n, "glass", 15989759, f * .91, 13.814, -77, 1.837, .012, 38.2);
        e.rotation.z = -f * .12, e.material = o.mat("glass", 15989759, {
            opacity: .059,
            side: bs
        }), e.userData.noShadow = !0
    }
    o.box(n, "paint", $.white, 0, 13.891, -77, .133, .206, 38.44), o.box(n, "paint", $.cobalt, 0, 13.782, -77, .17, .032, 38.4);
    for (let f = 0; f <= 36; f++) {
        const e = -96 + f * 38 / 36;
        for (const c of [-1, 1]) {
            const a = o.box(n, "paint", f % 3 ? $.cream : $.ink, c * .91, 13.783, e, 1.872, f % 3 ? .121 : .204, f % 3 ? .051 : .105);
            a.rotation.z = -c * .12
        }
    }
    for (let f = 0; f <= 6; f++) {
        const e = -96 + f * N1 + (f === 0 ? .241 : f === 6 ? -.241 : 0),
            c = v0 - .873;
        L(n, e1(0, Y1, s1(c, v0 - .005, e - .183, e + .183, .027), -fo, fo, 64), o.mat("wood", f % 2 ? 13140031 : 13469768));
        for (const a of [.261, .604])
            for (const u of [-1, 1]) {
                const b = e + u * .183;
                L(n, e1(0, Y1, s1(c + a, c + a + .011, b - .002, b + .002), -fo, fo, 48, !1), o.mat("wood", 9850917))
            }
        L(n, e1(0, Y1, s1(c - .043, c + .011, e - .164, e + .164), -fo, fo, 64), o.mat("wood", 10837298));
        for (const a of [-1, 1]) {
            const u = f === 3 && a === 1,
                b = u ? .095 : .29,
                x = a * (14 - b),
                h = u ? 4.5 : 0;
            o.box(n, "concrete", $.shell, x, (h + 7.82) / 2, e, b * 2, 7.82 - h, .48), o.box(n, "paint", $.cobalt, a * (14 - b * 2 - .027), (h + 7.53) * .5, e, .063, 7.53 - h, .277), u || (o.block(x + pn, e, b * 2 + .06, .48, 0, -.2, 7.82), o.box(n, "mosaic", $.ink, x, .158, e, b * 2 + .048, .316, .525), o.box(n, "ceramic", $.aqua, x, .342, e, b * 2 + .042, .052, .517)), o.box(n, "paint", $.ink, a * 13.617, 7.15, e, .766, .215, .527);
            for (const d of [-1, 1]) {
                const y = L1([
                    [-.416, 7.098],
                    [.382, 7.098],
                    [.382, 7.85],
                    [-.256, 8.48],
                    [-.51, 8.28],
                    [-.416, 7.64]
                ].map(([g, z]) => [g * a, z]), -.019, .019);
                L(n, y, o.mat("paint", $.cobalt), a * 13.588, 0, e + d * .257);
                for (const [g, z] of [
                        [-.243, 7.286],
                        [.195, 7.286],
                        [-.243, 7.636],
                        [.195, 7.636],
                        [-.283, 8.09]
                    ]) {
                    const w = a * (13.588 + g);
                    o.rod(n, "metal", $.nickel, [w, z, e + .27 * d], [w, z, e + .309 * d], .047, 6)
                }
            }
        }
    }
}

function qn(t, o, n, i, l, p = 0) {
    const r = L(t, n, o.mat("glass", i, {
        opacity: l
    }), 0, 0, p);
    return r.userData.noShadow = !0, r
}

function Be(t, o, n, i, l, p, r, s = 14939379, f = .073) {
    const e = qn(t, o, new lo(p, r), s, f, l);
    return e.position.x = n, e.position.y = i, e
}

function We(t, o, n, i, l, p, r, s, f, e, c, a) {
    const u = new c2,
        b = (h, d) => Xc(n + d * Math.sin(h), i + d * Math.cos(h), e);
    for (let h = 0; h < f; h++) {
        const d = r + (s - r) * h / f,
            m = r + (s - r) * (h + 1) / f;
        u.quad(b(d, l), b(m, l), b(m, p), b(d, p))
    }
    const x = u.finish(t, o.mat("glass", c, {
        opacity: a
    }));
    x.userData.noShadow = !0
}

function w2(t, o, n, i, l, p, r, s, f, e) {
    const c = l - n,
        a = p - i,
        u = o.box(t, "paint", e, (n + l) / 2, (i + p) / 2, r, Math.hypot(c, a), s, f);
    return u.rotation.z = Math.atan2(a, c), u
}

function ut(t, o, n, i, l) {
    return Array.from({
        length: l + 1
    }, (p, r) => {
        const s = n + (i - n) * r / l;
        return [t * Math.sin(s), o + t * Math.cos(s)]
    })
}

function Wc(t, o) {
    const p = L1([...ut(2.69, 4.35, -y0, y0, 32), [2.69, 7.8],
            [-2.69, 7.8]
        ], -.28, 0),
        r = new mt(2.69, 36, 0, Uo);
    for (let s = 0; s < 6; s++) {
        const f = -96 + (s + .5) * N1,
            e = K(t, -16, 0, f, y0),
            c = s === 0;
        o.block(-16.09, f, .2, N1, 0, -.2, 7.8);
        for (const b of [-1, 1]) {
            const x = N1 * .5 - 2.69;
            o.box(e, "plaster", $.shell, b * (2.69 + x * .5), 7.8 * .5, -.14, x, 7.8, .28), o.box(e, "wallTile", $.cream, b * (2.69 + x * .5), .94, .008, x, 1.88, .016)
        }
        L(e, p, o.mat("plaster", $.shell)), L(e, e1(0, 4.35, s1(2.69 - .107, 2.69 + .045, -.191, .046, .014), -y0, y0, 36), o.mat("paint", $.cobalt)), L(e, e1(0, 4.35, s1(2.69 + .045, 2.69 + .142, -.013, .051, .011), -y0, y0, 36), o.mat("ceramic", s % 3 === 1 ? $.apricot : $.cream)), L(e, e1(0, 4.35, s1(2.69 - .142, 2.69 - .102, -.087, .012), -y0, y0, 36), o.mat("paint", $.ink));
        for (const b of [-1, 1]) o.box(e, "paint", $.cobalt, b * (2.69 - .031), 4.35 / 2, -.057, .151, 4.35, .232), o.box(e, "paint", $.ink, b * (2.69 - .12), 4.35 / 2, -.041, .035, 4.35, .125), o.box(e, "ceramic", s % 3 === 1 ? $.apricot : $.cream, b * (2.69 + .095), 4.35 / 2, .016, .097, 4.35, .058);
        const a = .578;
        for (const b of [-1, 1]) {
            const x = c ? 1.4 : 2.69,
                h = b * (2.69 - x / 2);
            o.box(e, "wallTile", $.cream, h, a * .5, -.14, x, a, .28), o.box(e, "poolTile", $.ink, h, .097, .012, x, .194, .024), o.box(e, "ceramic", $.white, h, a - .031, -.072, x, .062, .412), o.box(e, "paint", $.cobalt, h, a + .036, -.042, x, .072, .149)
        }
        const u = (2.69 - .11) / 2;
        for (const b of [2.468, 4.35]) o.box(e, "paint", $.ink, 0, b, -.066, 5.25, .126, .176), o.box(e, "paint", $.cobalt, 0, b, .033, 5.25, .08, .026), o.box(e, "metal", $.nickel, 0, b + .045, .051, 5.25, .014, .017);
        for (const b of [-u, 0, u]) {
            const x = c ? 0 : a;
            o.box(e, "paint", $.ink, b, (x + 4.35) * .5, -.067, .079, 4.35 - x, .15), o.box(e, "paint", $.cobalt, b, (x + 4.35) * .5, .018, .055, 4.35 - x, .025)
        }
        _c(e, o, s, u, a, 4.35), qn(e, o, r, 15203327, .073, -.09).position.y = 4.35;
        for (let b = 1; b < 8; b++) {
            const x = b * Uo / 8 - y0,
                h = Math.sin(x),
                d = Math.cos(x);
            w2(e, o, h * .297, 4.35 + d * .297, h * 2.568, 4.35 + d * 2.568, -.048, .052, .116, $.ink), w2(e, o, h * .29, 4.35 + d * .29, h * 2.58, 4.35 + d * 2.58, .017, .031, .023, $.cream)
        }
        L(e, e1(0, 4.35, s1(2.144, 2.194, -.113, .016), -y0, y0, 32), o.mat("paint", $.ink)), L(e, e1(0, 4.35, s1(.131, .328, -.148, .049), -y0, y0, 24), o.mat("paint", $.cobalt));
        for (let b = 0; b < 8; b++) {
            const x = [$.aqua, $.mint, $.yellow, $.apricot, $.apricot, $.yellow, $.mint, $.aqua][b];
            We(e, o, 0, 4.35, 2.18, 2.563, -y0 + b * Uo / 8, -y0 + (b + 1) * Uo / 8, 5, -.071, x, .29)
        }
        if (c) {
            Be(e, o, 0, a * .5, -.09, u * 2, a);
            for (const b of [-1, 1]) {
                const x = b * u * .5;
                for (const h of [-1, 1]) o.box(e, "paint", $.cobalt, x + h * (u * .5 - .048), 1.22, -.015, .084, 2.44, .095);
                for (const h of [.107, 1.09, 2.379]) o.box(e, "paint", $.cobalt, x, h, -.007, u - .047, h === .107 ? .212 : .112, .104);
                for (const h of [-1, 1]) o.box(e, "metal", $.nickel, x + h * (u * .5 - .147), 1.101, .067, .067, .094, .084);
                o.box(e, "metal", $.nickel, x, 1.101, .103, u - .226, .071, .105), o.box(e, "paint", $.flame, x, 1.101, .163, u - .312, .048, .023)
            }
            o.box(e, "paint", $.white, 0, 2.747, .014, 1.47, .341, .107), yo(e, o, "emergency", 0, 2.747, .07, 1.428, .297)
        } else {
            for (let x = 0; x < 4; x++) {
                const h = (x - 1.5) * u;
                o.box(e, "ceramic", $.cream, h, 1.52, -.087, u - .16, .015, .006), o.box(e, "ceramic", $.white, h, 1.579, -.087, .071, .051, .007)
            }
            const b = s % 2 ? u : -u;
            o.box(e, "metal", $.nickel, b, 1.27, .048, .045, .147, .036), o.rod(e, "metal", $.nickel, [b, 1.32, .058], [b, 1.32, .131], .014, 9), o.rod(e, "metal", $.nickel, [b, 1.321, .13], [b, 1.176, .13], .016, 10)
        }
    }
}

function Gc(t, o) {
    const n = K(t, pn, 0, -96),
        i = 6.47,
        l = 12.78,
        p = (l ** 2 + 5.65 ** 2) / (2 * 5.65),
        r = i + 5.65 - p,
        s = Math.asin(l / p),
        f = ut(p, r, -s, s, 56),
        e = ut(v0 + .13, Y1, -Math.asin(14 / (v0 + .13)), Math.asin(14 / (v0 + .13)), 64);
    L(n, L1([...f, [14, i], ...e.reverse(), [-14, i]], -.26, 0), o.mat("plaster", $.shell)), o.block(-2, -96.11, 28, .26, 0, -.2, 13.7);
    for (const b of [-1, 1]) {
        const x = 14 - l;
        o.box(n, "plaster", $.shell, b * (14 - x * .5), i * .5, -.13, x, i, .26), o.box(n, "wallTile", $.cream, b * (14 - x * .5), 1, .009, x, 2, .018), o.box(n, "paint", $.cobalt, b * l, i * .5, -.032, .22, i, .248), o.box(n, "paint", $.ink, b * (l - .133), i * .5, -.039, .063, i, .159)
    }
    o.box(n, "wallTile", $.cream, 0, .3, -.13, l * 2, .6, .26), o.box(n, "mosaic", $.aqua, 0, .443, .01, l * 2, .104, .021), o.box(n, "poolTile", $.ink, 0, .094, .01, l * 2, .188, .021), o.box(n, "ceramic", $.white, 0, .616, -.056, l * 2, .067, .417), Be(n, o, 0, (i + .635) * .5, -.087, l * 2, i - .635);
    const c = new Mn(new V1(f.map(b => new F0(...b))));
    qn(n, o, c, 15596287, .063, -.087), Dc(n, o, l, i);
    for (const [b, x] of [
            [.698, .094],
            [2.619, .105],
            [4.51, .082],
            [i, .262]
        ]) o.box(n, "paint", $.ink, 0, b, -.038, l * 2, x, .21), o.box(n, "paint", $.cobalt, 0, b, .084, l * 2, x * .67, .049), o.box(n, "metal", $.nickel, 0, b + x * .415, .079, l * 2, .017, .026);
    for (let b = 1; b < 18; b++) {
        const x = (b / 9 - 1) * l,
            h = b % 3 === 0;
        o.box(n, "paint", $.ink, x, (i + .63) * .5, -.028, h ? .133 : .064, i - .63, h ? .244 : .149), o.box(n, "paint", h ? $.cobalt : $.cream, x, (i + .63) * .5, h ? .111 : .057, h ? .107 : .027, i - .63, h ? .043 : .021), h && (o.box(n, "metal", $.nickel, x, 1.3, .145, .076, .17, .028), o.rod(n, "metal", $.nickel, [x, 1.359, .153], [x, 1.359, .233], .012, 8), o.rod(n, "chrome", $.nickel, [x, 1.359, .232], [x, 1.211, .232], .015, 10))
    }
    L(n, e1(0, r, s1(p - .18, p + .084, -.175, .107, .019), -s, s, 56), o.mat("paint", $.ink)), L(n, e1(0, r, s1(p - .137, p + .067, .107, .147), -s, s, 56), o.mat("paint", $.cobalt)), L(n, e1(0, r, s1(p + .091, p + .189, -.011, .089), -s, s, 56), o.mat("ceramic", $.apricot));
    for (const [b, x, h] of [
            [.76, .13, $.cobalt],
            [1.68, .083, $.ink],
            [2.52, .094, $.cobalt]
        ]) L(n, e1(0, i, s1(b - x * .5, b + x * .5, -.173, .094), -y0, y0, 40), o.mat("paint", h));
    const a = 18,
        u = i - r;
    for (let b = 0; b < a; b++) {
        const x = b * Uo / a - y0;
        if (We(n, o, 0, i, 1.683, 2.52, x, x + Uo / a, 3, -.059, [$.aqua, $.mint, $.apricot, $.yellow, $.flame, $.yellow][b % 6], .44), !b) continue;
        const h = Math.sin(x),
            d = Math.cos(x),
            m = -u * d + Math.sqrt(p * p - u * u * h * h);
        w2(n, o, .744 * h, i + .744 * d, m * h, i + m * d, -.051, .077, .207, $.ink), w2(n, o, .744 * h, i + .744 * d, m * h, i + m * d, .067, .041, .046, $.cream)
    }
    L(n, L1(ut(.745, i, -y0, y0, 24), -.122, .102), o.mat("paint", $.yellow)), L(n, L1(ut(.605, i, -y0, y0, 24), .102, .141), o.mat("paint", $.apricot))
}

function Yc() {
    const t = ut(v0 + .13, Y1, -Math.asin(14 / (v0 + .13)), Math.asin(14 / (v0 + .13)), 64);
    return L1([...t, [14, 3],
        [-14, 3]
    ], -.2, 0)
}
const M2 = Math.PI * 2;

function Zc(t) {
    function o(n) {
        return new V1(n.map(([i, l]) => new F0(i, l)))
    }
    switch (t) {
        case "L":
            return o([
                [0, 1],
                [.218, 1],
                [.218, .198],
                [.623, .198],
                [.623, 0],
                [0, 0]
            ]);
        case "E":
            return o([
                [0, 1],
                [.65, 1],
                [.65, .809],
                [.214, .809],
                [.214, .596],
                [.596, .596],
                [.596, .412],
                [.214, .412],
                [.214, .192],
                [.66, .192],
                [.66, 0],
                [0, 0]
            ]);
        case "M":
            return o([
                [0, 0],
                [0, 1],
                [.239, 1],
                [.463, .563],
                [.686, 1],
                [.928, 1],
                [.928, 0],
                [.716, 0],
                [.716, .65],
                [.518, .287],
                [.408, .287],
                [.21, .65],
                [.21, 0]
            ]);
        case "O": {
            const n = new V1,
                i = new Zt;
            return n.absellipse(.449, .5, .449, .519, 0, M2, !0), i.absellipse(.449, .5, .219, .313, 0, M2, !1), n.holes.push(i), n
        }
        case "R": {
            const n = new V1,
                i = new Zt;
            return n.moveTo(0, 0), n.lineTo(0, 1), n.lineTo(.396, 1), n.bezierCurveTo(.792, 1, .843, .516, .574, .409), n.lineTo(.774, 0), n.lineTo(.52, 0), n.lineTo(.354, .357), n.lineTo(.22, .357), n.lineTo(.22, 0), n.closePath(), i.moveTo(.22, .541), i.lineTo(.365, .541), i.bezierCurveTo(.536, .541, .534, .804, .371, .804), i.lineTo(.22, .804), i.closePath(), n.holes.push(i), n
        }
        case "S": {
            const n = new V1;
            return n.moveTo(.675, .853), n.bezierCurveTo(.527, 1.083, .074, 1.072, .026, .754), n.bezierCurveTo(-.027, .387, .456, .474, .463, .302), n.bezierCurveTo(.47, .153, .245, .147, .117, .283), n.lineTo(0, .132), n.bezierCurveTo(.169, -.109, .663, -.075, .687, .285), n.bezierCurveTo(.706, .638, .223, .585, .243, .729), n.bezierCurveTo(.256, .863, .454, .84, .562, .708), n.closePath(), n
        }
    }
}

function Fc(t, o) {
    const i = 9.337499999999999,
        l = 3.913,
        p = [];
    for (let d = 0; d <= 72; d++) {
        const m = (d / 72 - .5) * 24.9;
        p.push(new F0(m, Math.min(l + i, Ot(m, .22))))
    }
    const r = new Mn(new V1([new F0(-24.9 / 2, l), new F0(24.9 / 2, l), ...p.reverse()])),
        {
            uv: s,
            position: f
        } = r.attributes;
    for (let d = 0; d < f.count; d++) s.setXY(d, f.getX(d) / 24.9 + .5, (f.getY(d) - l) / i);
    L(t, _e(r, "mural"), De(o, "mosaic"), 0, 0, .006), o.box(t, "ceramic", $.ink, 0, l - .054, .032, 25.05, .112, .069), o.box(t, "ceramic", $.aqua, 0, l - .133, .027, 25.05, .044, .058);
    for (const d of [-1, 1])
        for (const [m, y, g, z] of [
                [12.505, "ceramic", $.ink, .121],
                [12.592, "ceramic", $.aqua, .054],
                [12.87, "wallTile", $.yellow, .448],
                [13.162, "ceramic", $.flame, .081]
            ]) {
            const w = Ot(m, .34);
            o.box(t, y, g, d * m, (l + w) * .5, .018, z, w - l, .039)
        }
    const e = "LES ORMES",
        c = 1.124,
        a = {
            L: .623,
            E: .66,
            S: .688,
            O: .898,
            R: .774,
            M: .928,
            " ": .275
        },
        u = .105,
        b = [...e].reduce((d, m) => d + a[m] + u, 0) - u;
    let x = 24.9 * (1471 / 2048 - .5) - b * c * .5;
    const h = new Map;
    for (const d of e) {
        if (d !== " ") {
            let m = h.get(d);
            m || (m = new zt(Zc(d), {
                depth: .12,
                steps: 1,
                curveSegments: 9,
                bevelEnabled: !0,
                bevelSize: .009,
                bevelThickness: .011,
                bevelSegments: 1
            }), h.set(d, m)), L(t, m, o.mat("paint", $.white), x, l + i * (1 - 505 / 768), .015).scale.set(c, c, 1)
        }
        x += c * (a[d] + u)
    }
}

function Hn(t, o, n, i, l, p = !1) {
    const r = K(t, n, i, 0),
        s = (c, a, u, b, x, h = 56) => o.rod(r, c, a, [0, 0, u], [0, 0, b], l * x, h);
    s("rubber", $.gasket, -.002, .04, .91), s("paint", p ? $.flame : $.cobalt, .034, .14, 1.035), s("ceramic", $.cream, .14, .15, 1), yo(r, o, p ? "pace" : "clock", 0, 0, .153, 2 * l, 2 * l, "dial"), L(r, e1(0, 0, s1(l * .963, l * 1.02, .136, .219, .004), 0, M2, 56, !1), o.mat("metal", $.nickel)), L(r, new xo(l * .995, .034, 8, 56), o.mat("paint", p ? $.apricot : $.ink), 0, 0, .204);
    const f = L(r, new mt(l * .977, 56), o.mat("glass", $.blueWhite, {
        opacity: .075
    }), 0, 0, .22);
    f.userData.noShadow = !0;

    function e(c, a, u) {
        const b = K(r, 0, 0, u),
            x = h => {
                b.rotation.z = -(c + h / a) * M2
            };
        return x(0), o.dynamic?.(b, x), b
    }
    if (p) {
        const c = e(0, 60, .18);
        for (let a = 0; a < 4; a++) {
            const u = K(c, 0, 0, 0);
            u.rotation.z = a * Math.PI / 2;
            const b = [$.flame, $.yellow, 755028, $.cobalt][a];
            o.box(u, "paint", b, 0, l * .44, 0, l * .049, l * .887, .008)
        }
    } else
        for (const [c, a, u, b, x] of [
                [43200, .531, .076, .166, $.midnight],
                [3600, .783, .055, .18, $.midnight],
                [60, .856, .027, .194, $.flame]
            ]) {
            const h = e(70500 / c, c, b);
            o.box(h, "paint", x, 0, l * (a - .129) * .5, 0, l * u, l * (a + .129), .008)
        }
    s("metal", $.brass, .153, .207, .061, 18), s("paint", $.ink, .207, .212, .036, 16)
}

function Pt(t, o, n, i, l, p, r, s = $.cobalt, f = .044) {
    const e = K(t, i, l, f);
    o.box(e, "paint", s, 0, 0, -.002, p + .047, r + .047, .089), yo(e, o, n, 0, 0, .045, p, r);
    for (const c of [-1, 1])
        for (const a of [-1, 1]) {
            const u = c * p * .479,
                b = a * r * .409;
            o.rod(e, "metal", $.nickel, [u, b, .041], [u, b, .049], .009, 8)
        }
    return e
}

function Qc(t, o, n) {
    const i = K(t, n, 0, .013);
    o.box(i, "rubber", $.gasket, 0, 1.452, -.006, .602, 1.031, .016), o.box(i, "paint", $.white, 0, 1.452, .046, .638, 1.06, .092), o.box(i, "paint", $.brick, 0, 1.47, .112, .591, .963, .055), yo(i, o, "alarm", 0, 1.79, .142, .557, .278), o.box(i, "rubber", $.black, 0, 1.31, .142, .491, .541, .012), o.box(i, "paint", $.flame, 0, 1.31, .16, .46, .51, .035);
    for (let p = 0; p < 5; p++) o.box(i, "rubber", $.gasket, 0, 1.478 - p * .019, .178, .207, .009, .006);
    o.rod(i, "metal", $.nickel, [0, 1.221, .176], [0, 1.221, .191], .097, 24), o.rod(i, "plastic", $.yellow, [0, 1.221, .191], [0, 1.221, .207], .075, 20), o.rod(i, "plastic", $.brick, [0, 1.221, .207], [0, 1.221, .23], .053, 20);
    for (const p of [-1, 1]) {
        for (const r of [.949, 1.954]) o.rod(i, "metal", $.nickel, [p * .267, r, .089], [p * .267, r, .097], .008, 8);
        o.rod(i, "metal", $.nickel, [p * .218, 1.575, .171], [p * .218, 1.575, .239], .011, 8), o.rod(i, "metal", $.nickel, [p * .218, 1.575, .221], [p * .218, 1.099, .276], .011, 8)
    }
    const l = o.box(i, "glass", $.blueWhite, 0, 1.344, .247, .448, .443, .007);
    l.rotation.x = -.117, l.userData.noShadow = !0, o.block(-2 - n, -58.151, .659, .304, 0, .89, 2.01)
}

function Rc(t, o, n) {
    Fc(o, n), Hn(o, n, -8.51, 2.373, .767, !0), Hn(t, n, 9.5, 3.126, .645), Pt(t, n, "waterTemp", 9.5, 2.098, 1.066, .533, $.ink), Pt(o, n, "poolRules", 3.24, 1.532, .721, .601, $.cream), Pt(o, n, "club", 8.62, 2.417, 3.903, .488, $.cream), Qc(o, n, -2.083), Pt(t, n, "basin", -2.214, 2.632, 1.814, .378, $.white), Pt(t, n, "hours", -2.214, 2.201, 1.659, .277, $.cream)
}
const l1 = (t, o, n) => new U(t, o, n),
    Ec = Math.PI,
    Jn = Ec * .5,
    Ge = 15463656,
    k1 = 11977930;

function Lc(t, o, n, i) {
    for (const l of [-1, 1]) {
        Nc(t, i, l);
        for (let p = 0; p < 6; p++) Oc(t, i, -2 + l * 7.48, -96 + N1 * (p + .5))
    }
    for (const l of [1, 3, 5]) Uc(t, i, -96 + l * N1);
    for (const l of [-11.2, -7.2, 2.1, 6.1, 10.1]) Hc(n, i, -l - 2, 3.54);
    Kn(t, i, -15.31, 5.52, -70 - 2 / 3, Jn, -.26), Kn(t, i, 11.31, 6.9, -89 - 2 / 3, -Jn, .28), Jc(o, i), Kc(t, i)
}

function Nc(t, o, n) {
    const i = -2 + n * 11.92,
        l = 7.49,
        p = K(t, i, l, -77),
        r = (s, f, e, c, a, u = 28) => o.rod(p, s, f, [0, 0, e], [0, 0, c], a, u);
    r("pipe", 15265247, -18.48, 18.48, .315);
    for (const s of [-1, 1]) o.box(p, "metal", k1, s * .315, 0, 0, .013, .024, 36.85), r("metal", k1, s * 18.47, s * 18.518, .33), r("paint", $.ink, s * 18.518, s * 18.548, .298), r("paint", $.cream, s * 18.548, s * 18.555, .266);
    for (let s = 1; s < 12; s++) {
        const f = (s - 6) * N1 * .5;
        r("metal", k1, f - .026, f + .026, .326);
        for (const e of [-1, 1]) r("paint", $.shell, f + .027 * e, f + .049 * e, .323)
    }
    for (let s = 0; s < 6; s++) {
        const f = (s - 2.5) * N1;
        for (const a of [-1, 1]) {
            const u = f + a * 2.489;
            r("paint", $.cobalt, u - .034, u + .034, .327), o.box(p, "metal", k1, 0, -.339, u, .879, .035, .067);
            for (const b of [-1, 1]) {
                const x = b * .367,
                    h = Ot(i + 2 + x) - l;
                o.rod(p, "metal", 6715522, [x, -.37, u], [x, h + .022, u], .012, 7), o.box(p, "metal", k1, x, h - .056, u, .104, .129, .117), o.rod(p, "metal", $.nickel, [x, -.37, u], [x, -.35, u], .022, 6)
            }
        }
        const e = K(p, 0, -.296, f);
        o.box(e, "paint", $.blueWhite, 0, 0, 0, .407, .138, 1.495), o.box(e, "paint", $.petrol, 0, -.076, 0, .473, .029, 1.566), o.box(e, "grille", $.gasket, 0, -.093, 0, .413, .023, 1.48);
        const c = new c2;
        for (let a = -13; a <= 13; a++) {
            const u = a * .052,
                b = a === 0 ? 0 : Math.sign(a) * .033;
            c.quad(l1(-.2, -.103, u - .5 * b), l1(.2, -.103, u - .5 * b), l1(.2, -.144, u + .5 * b), l1(-.2, -.144, u + .5 * b))
        }
        c.finish(e, o.mat("paint", $.white, {
            side: 2
        })).userData.noShadow = !0;
        for (const a of [-1, 1]) o.box(e, "metal", $.nickel, a * .203, -.119, 0, .022, .051, 1.528);
        o.box(e, "paint", $.cream, 0, -.137, 0, .016, .02, 1.453), o.box(e, "paint", $.flame, -n * .222, -.091, .414, .047, .029, .148)
    }
}

function Oc(t, o, n, i) {
    const l = K(t, n, 8.93, i),
        p = L1([
            [-.243, -.025],
            [-.196, .093],
            [-.105, .132],
            [.105, .132],
            [.196, .093],
            [.243, -.025],
            [.224, -.025],
            [.177, .074],
            [.103, .106],
            [-.103, .106],
            [-.177, .074],
            [-.224, -.025]
        ], -1.621, 1.621);
    L(l, p, o.mat("paint", $.white)), o.box(l, "paint", $.ink, 0, .154, 0, .212, .048, 3.215), o.box(l, "paint", 12571348, 0, .096, 0, .137, .031, 3.208);
    for (const s of [-1, 1]) {
        o.box(l, "metal", $.nickel, s * .241, -.028, 0, .024, .021, 3.251);
        const f = s * 1.173,
            e = Ot(n + 2) - 8.93;
        o.box(l, "metal", k1, 0, .186, f, .184, .025, .115), o.box(l, "paint", $.cream, 0, e - .044, f, .246, .121, .159);
        for (const a of [-1, 1]) o.rod(l, "metal", 6715009, [a * .066, .192, f], [a * .066, e, f], .009, 6), o.rod(l, "metal", $.nickel, [a * .066, .191, f], [a * .066, .257, f], .018, 8);
        const c = K(l, 0, 0, s * 1.617);
        o.box(c, "paint", $.cobalt, 0, .045, 0, .429, .173, .041), o.box(c, "plastic", $.white, 0, .034, s * .024, .348, .096, .011);
        for (const a of [-1, 1]) {
            const u = a * .108;
            o.box(l, "porcelain", $.white, u, .026, s * 1.556, .096, .139, .092), o.box(l, "porcelain", $.white, u, .026, s * .048, .085, .134, .072);
            const b = o.rod(l, "light", 16777174, [u, .013, s * .062], [u, .013, s * 1.548], .022, 10);
            b.material = o.mat("light", 16774872, {
                emission: 3.1
            }), b.userData.noShadow = !0;
            for (const x of [.087, 1.51]) o.rod(l, "metal", $.nickel, [u, .013, s * (x - .016)], [u, .013, s * (x + .016)], .026, 9)
        }
    }
    const r = new g1([l1(-.066, .844, 1.17), l1(-.084, .482, 1.131), l1(-.134, .346, 1.014), l1(-.08, .153, .888)]);
    L(l, new Qo(r, 9, .009, 5, !1), o.mat("rubber", $.gasket)).userData.noShadow = !0
}

function Uc(t, o, n) {
    const i = K(t, -2, 0, n),
        l = 8.487;
    for (const p of [-1, 1]) {
        o.rod(i, "metal", 9477791, [0, l, 0], [12.094 * p, l, 0], .022, 8);
        const r = K(i, p * 11.891, l, 0);
        o.box(r, "metal", k1, 0, 0, 0, .299, .148, .124), o.rod(r, "metal", $.nickel, [-.123 * p, 0, 0], [-.394 * p, 0, 0], .049, 8), o.rod(r, "metal", $.nickel, [-.369 * p, 0, 0], [-.428 * p, 0, 0], .062, 6);
        for (const e of [-1, 1]) {
            const c = K(i, 11.904 * p, 8.478, e * .196);
            c.rotation.z = -p * .667, o.box(c, "paint", $.cobalt, 0, 0, 0, .361, .697, .043);
            for (const a of [-.173, .198]) o.rod(c, "metal", $.nickel, [0, a, -.033 * e], [0, a, .055 * e], .043, 6)
        }
        const s = p * 4.86,
            f = Ot(s, .82);
        o.rod(i, "metal", k1, [s, l, 0], [s, f, 0], .014, 7);
        for (const e of [l, f - .071]) o.box(i, "metal", $.nickel, s, e, 0, .14, .088, .093), o.rod(i, "metal", 6845561, [s, e, -.057], [s, e, .056], .027, 6)
    }
    o.rod(i, "metal", $.nickel, [-.223, l, 0], [.223, l, 0], .042, 8)
}

function Hc(t, o, n, i) {
    const l = K(t, n, i, 0);
    o.box(l, "paint", $.cobalt, 0, 0, .032, 2.735, .378, .068), o.box(l, "grille", $.midnight, 0, 0, .068, 2.61, .31, .021);
    for (let p = -3; p <= 3; p++) {
        const r = o.box(l, "paint", Ge, 0, p * .042, .093, 2.634, .014, .053);
        r.rotation.x = .377
    }
    for (const p of [-1, 1])
        for (const r of [.431, 1.324]) {
            o.box(l, "metal", $.nickel, r * p, 0, .098, .03, .325, .061);
            for (const s of [-.137, .137]) o.rod(l, "metal", $.gasket, [r * p, s, .128], [r * p, s, .135], .008, 6)
        }
}

function Kn(t, o, n, i, l, p, r) {
    const s = K(t, n, i, l, p),
        f = i > 6.5 ? -.03 : -.042;
    o.box(s, "paint", $.ink, 0, 0, f - .023, .422, .398, .125), o.rod(s, "metal", k1, [-.193, -.021, .228], [.193, -.021, .228], .019, 8);
    for (const x of [-1, 1]) o.box(s, "metal", k1, x * .189, -.011, .095, .028, .076, .321), o.rod(s, "metal", $.nickel, [x * .171, -.021, .228], [x * .214, -.021, .228], .037, 7);
    const e = K(s, 0, -.021, .228, r);
    e.rotation.order = "YXZ", e.rotation.x = .384, o.box(e, "paint", $.blueWhite, 0, 0, -.024, .282, .24, .209), o.rod(e, "rubber", $.gasket, [0, 0, .067], [0, 0, .083], .088, 16);
    const c = new c2,
        a = (x, h, d) => [l1(-x, -h, d), l1(x, -h, d), l1(x, h, d), l1(-x, h, d)],
        u = a(.267, .161, .344),
        b = a(.065, .065, .079);
    for (let x = 0; x < 4; x++) {
        const h = (x + 1) % 4;
        c.quad(u[x], u[h], b[h], b[x]), o.rod(e, "paint", $.cobalt, u[x].toArray(), u[h].toArray(), .015, 7)
    }
    c.finish(e, o.mat("paint", Ge, {
        side: 2
    })), o.rod(e, "plastic", $.blueWhite, [0, 0, .061], [0, 0, .194], .038, 12)
}

function Jc(t, o) {
    for (let n = 0; n < 6; n++) {
        const i = (n - 2.5) * N1,
            l = K(t, i, 6.354, 0),
            p = 5.508,
            r = 1.124;
        o.box(l, "paint", $.cream, 0, 0, .041, p + .143, r + .149, .089), o.box(l, "grille", $.midnight, 0, 0, .086, p, r, .018);
        for (const s of [-1, 1]) o.box(l, "paint", $.cobalt, 0, s * (r * .5 + .017), .12, p + .096, .049, .107), o.box(l, "paint", $.aqua, 0, s * (r * .5 + .067), .082, p + .129, .04, .05);
        for (let s = 0; s < 37; s++) {
            const f = (s + .5) / 37,
                e = (f - .5) * p,
                c = [15318908, 15517581, 14330470, 15517581][s % 4];
            o.box(l, "wood", c, e, 0, .147, .079, r - .004, .118, Math.sin(f * 6.28 + .57 * n) * .291)
        }
        if (n !== 3)
            for (const s of [-1, 1]) o.box(l, "ceramic", $.aqua, 0, -1.333 + s * .125, .024, p + .32, .049, .052), o.box(l, "ceramic", $.cobalt, 0, -1.333 + s * .063, .024, p + .32, .058, .052)
    }
}

function Kc(t, o) {
    const p = c => 2.651 + .52 * ((c - -2) / 13.883) ** 2;
    for (const c of [-1, 1]) {
        const a = -2 + 13.883 * c,
            u = p(a);
        o.box(t, "metal", $.nickel, a + c * .096, u, -68.79, .063, .193, .144), o.rod(t, "metal", $.nickel, [a + c * .093, u, -68.79], [a, u, -68.79], .024, 9), L(t, new xo(.046, .009, 6, 14), o.mat("metal", $.nickel), a, u, -68.79)
    }
    const r = [];
    for (let c = 0; c <= 68; c++) {
        const a = -2 + (c / 68 - .5) * 27.766;
        r.push(l1(a, p(a), -68.79))
    }
    L(t, new Qo(new g1(r), 68, .0095, 6, !1), o.mat("fabric", $.ink));
    const s = o.rng(1812),
        f = [$.cobalt, $.cream, $.flame, $.yellow, $.aqua, $.white],
        e = 34;
    for (let c = 0; c < e; c++) {
        const a = -3 + ((c + .5) / e - .5) * 16,
            u = .371 + s() * .015,
            b = .335 + s() * .016,
            x = Math.sin(c * .89) * .167 + .174 * (s() - .5),
            h = s() * 6.28,
            d = l1(a + Math.sin(h) * .026, p(a) - b * Math.cos(x), -68.79 + b * Math.sin(x)),
            m = [],
            y = [],
            g = [],
            z = 5;
        for (let v = 0; v <= z; v++) {
            const A = v / z,
                T = z - v;
            for (let j = 0; j <= T; j++) {
                const I = T ? j / T : .5,
                    C = a + u * (I - .5),
                    _ = l1(C, p(C) - .004, -68.79).lerp(d, A);
                _.z += .028 * Math.sin(Math.PI * A) * Math.sin(I * 6.284 + h), m.push(_.x, _.y, _.z), y.push(u * (I - .5) * (1 - A), b * A);
                const D = m.length / 3 - 1;
                j < T && (g.push(D, D + T + 1, D + 1), j < T - 1 && g.push(D + 1, D + T + 1, D + T + 2))
            }
        }
        const w = new O1;
        w.setAttribute("position", new T0(m, 3)), w.setAttribute("uv", new T0(y, 2)), w.setIndex(g), w.computeVertexNormals();
        const M = f[c % f.length];
        L(t, w, o.mat("fabric", M, {
            side: 2
        })), o.rod(t, "fabric", M, [a - u * .5, p(a - u * .5), -68.79], [a + u * .5, p(a + u * .5), -68.79], .015, 6)
    }
}
const Do = Math.PI,
    kc = 2 * Do,
    po = (t, o, n) => new U(t, o, n),
    x1 = 16106835,
    E2 = 13796948,
    Ro = 14279147,
    Ye = 14961709;

function o3(t, o, n, i, l, p, r) {
    const s = n.map(([c, a]) => new F0(c * p, a * r)),
        f = new ye(s, l),
        e = s.slice(1).map((c, a) => new F0(c.y - s[a].y, s[a].x - c.x).normalize());
    for (let c = 0; c < s.length; c++) {
        const a = new F0;
        c > 0 && a.add(e[c - 1]), c < e.length && a.add(e[c]), a.normalize();
        for (let u = 0; u <= l; u++) {
            const b = u * kc / l;
            f.attributes.normal.setXYZ(c + u * s.length, a.x * Math.sin(b), a.y, a.x * Math.cos(b))
        }
    }
    return L(t, f, o.mat(i === Ro ? "chrome" : "brass", i))
}

function t3(t, o, n, i, l = .005, p = 13) {
    const r = new g1(n.map(f => po(...f))),
        s = new Qo(r, p, l, 6, !1);
    return L(t, s, o.mat(i === Ro ? "chrome" : "brass", i))
}

function n3(t, o, n, i, l, p, r = 0) {
    const s = K(t, i, .044, .154),
        f = l > .5 ? .229 : .178,
        e = l > .5 ? .202 : .16,
        c = l > .5 ? .089 : .073;
    o.box(s, "porcelain", 2765883, 0, c * .5, 0, f, c, f * .833), o.box(s, "brass", x1, 0, c + .003, 0, f + .008, .007, f * .836), o.box(s, "wood", 6305828, 0, .006, 0, f + .013, .012, f * .889), yo(s, o, "meet" + n, 0, c * .5 + .003, f * .417 + .0015, e, e * .25, "plane", "paint");
    const a = K(s, 0, c + .006, 0),
        u = l > .5 ? .11 : .093,
        b = l - c - .006,
        x = [
            [.1, 0],
            [.7, 0],
            [.74, .021],
            [.63, .042],
            [.35, .098],
            [.19, .13],
            [.19, .197],
            [.275, .211],
            [.275, .228],
            [.165, .245],
            [.113, .335],
            [.165, .415]
        ],
        h = [
            [
                [.28, .431],
                [.47, .47],
                [.69, .526],
                [.82, .614],
                [.845, .721],
                [.828, .814],
                [.881, .939]
            ],
            [
                [.39, .433],
                [.412, .508],
                [.608, .55],
                [.694, .603],
                [.839, .759],
                [.969, .939]
            ],
            [
                [.36, .448],
                [.618, .462],
                [.639, .5],
                [.651, .638],
                [.852, .643],
                [.853, .801],
                [.918, .84],
                [.918, .939]
            ]
        ],
        d = h[r].at(-1)[0];
    if (o3(a, o, [...x, ...h[r],
            [d + .04, .956],
            [d + .049, .983],
            [d, .997],
            [d - .047, .977],
            [d - .059, .935],
            [.645, .689],
            [.516, .615],
            [.266, .575],
            [.013, .556]
        ], p, r === 2 ? 12 : 28, u, b), r !== 1) {
        const m = b;
        for (const y of [-1, 1]) t3(a, o, [
            [.764, .843],
            [1.026, .918],
            [1.265, .868],
            [1.284, .763],
            [1.052, .686],
            [.846, .587],
            [.697, .546]
        ].map(([z, w]) => [y * z * u, w * m, 0]), p, .0087, 16)
    }
    for (const [m, y] of [
            [.217, .27],
            [.974, d + .047]
        ]) {
        const g = new xo(u * y, .003, 5, 24);
        L(a, g, o.mat("brass", p === x1 ? $.brass : x1), 0, m * b, 0).rotation.x = Do * .5
    }
    if (r === 1) {
        const m = K(a, 0, .726 * b, .81 * u + .003);
        m.rotation.x = Math.atan(.145 * u / (.156 * b)), o.rod(m, "brass", x1, [0, 0, -.013], [0, 0, .005], .031, 21), o.rod(m, "paint", $.ink, [0, 0, .005], [0, 0, .007], .026, 21), o.rod(m, "brass", x1, [0, 0, .007], [0, 0, .01], .015, 21)
    }
}

function e3(t, o, n, i, l, p) {
    const r = K(t, n, i, .048);
    for (const f of [-1, 1]) {
        const e = K(r, f * .041, -l * .5, 0);
        e.rotation.z = -f * Math.atan2(.082, l), o.box(e, "fabric", $.white, 0, 0, 0, .032, Math.hypot(.082, l), .004);
        for (const c of [-1, 1]) o.box(e, "fabric", c === 1 ? $.flame : $.cobalt, c * .011, 0, .003, .011, Math.hypot(.082, l), .003);
        o.rod(r, "brass", $.brass, [f * .082, 0, -.039], [f * .082, 0, .009], .008, 8), o.rod(r, "brass", x1, [f * .082, 0, .009], [f * .082, 0, .017], .012, 8)
    }
    const s = -l - .051;
    L(r, new xo(.012, .0029, 5, 14), o.mat("brass", x1), 0, -l, .004), o.rod(r, "brass", p, [0, s, -.003], [0, s, .005], .045, 24), o.rod(r, "brass", 9332531, [0, s, .005], [0, s, .007], .036, 24), o.rod(r, "brass", p, [0, s, .007], [0, s, .009], .033, 24), o.rod(r, "brass", x1, [.011, s + .009, .009], [.011, s + .009, .011], .008, 10), o.rod(r, "brass", x1, [-.021, s - .009, .011], [0, s + .009, .011], .004, 7)
}

function s3(t, o) {
    const s = K(t, 8.62, 1.14, 0);
    o.block(-2 - 8.62, -58 - .295 * .5, 3.56 + .08, .295 + .027, 0, 1.14, 1.14 + .881 + .036), o.box(s, "fabric", $.ink, 0, .881 * .5, .014, 3.56, .881, .029);
    for (const f of [-1, 1]) {
        o.box(s, "wood", 9589554, f * 3.56 * .5, .881 * .5, .295 * .5, .041, .881, .295), o.box(s, "paint", $.cream, f * 3.56 * .5, .881 * .5, .295, .054, .881, .016);
        const e = f === 1 ? .881 - .022 : .022;
        o.box(s, "wood", 11825734, 0, e, .295 * .5, 3.56 + .069, .044, .295), o.box(s, "paint", $.cream, 0, e, .295, 3.56 + .067, .044, .024), o.box(s, "metal", $.nickel, 0, e - f * .021, .295 - .023, 3.56 + .032, .008, .057), o.box(s, "brass", $.brass, 0, e, .295 + .012, 3.56 + .035, .012, .007);
        for (const c of [-1, 1]) o.rod(s, "metal", $.nickel, [c * (3.56 * .5 - .013), e, .291], [c * (3.56 * .5 - .013), e, .311], .008, 8), o.box(s, "metal", $.gasket, c * (3.56 * .5 - .013), e, .295 + .016, .009, .0018, .001)
    }
    for (const f of [-1, 1]) {
        const e = .28099999999999997 + (f > 0 ? 0 : -.013),
            c = L(s, new lo(3.56 * .5 + .024, .881 - .058), o.mat("glass", 15267839, {
                opacity: .075
            }), f * 3.56 * .25, .881 * .5, e);
        c.userData.noShadow = !0, o.box(s, "metal", $.nickel, -f * .014, .881 * .5, e, .011, .881 - .052, .009);
        const a = f * .064;
        o.rod(s, "metal", $.nickel, [a, .881 * .476, e - .008], [a, .881 * .476, .295 + .011], .016, 10), o.rod(s, "brass", $.brass, [a, .881 * .476, .295 + .009], [a, .881 * .476, .295 + .017], .021, 12)
    }
    for (const [f, e, c, a, u] of [
            [0, -1.546, .427, Ro, 0],
            [1, -1.116, .538, x1, 2],
            [2, -.68, .334, E2, 1],
            [3, -.256, .72, x1, 0],
            [4, .198, .407, Ro, 1],
            [5, .609, .47, E2, 0],
            [6, 1.067, .585, Ro, 2],
            [7, 1.514, .374, x1, 1]
        ]) n3(s, o, f, e, c, a, u);
    for (const [f, e, c] of [
            [-1.564, .182, Ro],
            [-.705, .286, E2],
            [.201, .164, x1],
            [.621, .134, Ro],
            [1.516, .215, x1]
        ]) e3(s, o, f, .779, e, c)
}

function c3(t, o, n, i) {
    const l = K(t, n, i, .157),
        p = new xo(.275, .085, 14, 60);
    L(l, p, o.mat("vinyl", Ye));
    for (let r = 0; r < 4; r++) {
        const s = K(l, 0, 0, 0);
        s.rotation.z = (r + .5) * Do * .5;
        const f = new xo(.275, .0861, 14, 8, .422);
        L(s, f, o.mat("vinyl", 16775915)).rotation.z = -.211;
        const e = K(s, .356, 0, 0);
        L(e, new xo(.019, .007, 6, 12), o.mat("vinyl", 16775915)).rotation.x = Do * .5;
        const c = [];
        for (let u = 0; u <= 14; u++) {
            const b = u / 14 * Do * .5,
                x = .367 + .039 * Math.sin(2 * b);
            c.push(po(x * Math.cos(b), x * Math.sin(b), .018 * Math.sin(2 * b)))
        }
        const a = new Qo(new g1(c), 14, .0085, 7, !1);
        L(s, a, o.mat("fabric", $.cream))
    }
    for (const r of [-1, 1]) {
        const s = n + r * .112,
            f = [
                [s, i + .147, .032],
                [s, i + .147, .225],
                [s, i + .19, .225]
            ];
        L(t, Ce(f, .012, .023, 9, 6), o.mat("metal", $.nickel)), o.rod(t, "metal", $.nickel, [s, i + .147, .021], [s, i + .147, .051], .035, 12)
    }
}

function a3(t, o) {
    const i = K(t, 16.202, 1.375, 0);
    o.block(11.868, -77 + 16.202, .277, 1.495, 0, .628, 2.411);
    const l = .694,
        p = L1([
            [-l, -.717],
            [l, -.717], ...Array.from({
                length: 29
            }, (r, s) => {
                const f = Do * s / 28;
                return [l * Math.cos(f), .184 + l * Math.sin(f)]
            })
        ], .001, .043);
    L(i, p, o.mat("mosaic", $.blueWhite));
    for (const [r, s, f] of [
            [.618, .705, $.cobalt],
            [.556, .608, $.aqua],
            [.512, .546, $.apricot]
        ]) {
        L(i, e1(0, .184, s1(r, s, .038, .057), -Do * .5, Do * .5, 32), o.mat("mosaic", f));
        for (const e of [-1, 1]) o.box(i, "mosaic", f, e * (r + s) * .5, -.23175, .049, s - r, .8315, .021)
    }
    o.box(i, "mosaic", $.cobalt, 0, -.688, .049, 1.406, .081, .021), c3(i, o, 0, .14), o.box(i, "paint", $.ink, 0, -.418, .062, .816, .321, .043);
    for (const r of [-1, 1]) {
        const s = r * .252;
        o.rod(i, "metal", $.nickel, [s, -.416, .079], [s, -.416, .178], .018, 12), o.rod(i, "metal", $.nickel, [s, -.416, .154], [s, -.416, .183], .051, 12)
    }
    for (let r = 0; r < 6; r++) {
        const s = .087 + r * .011,
            f = -.416,
            e = .035 + r * .011,
            c = [po(-.252, f + e, s), po(.252, f + e, s), po(.252 + e, f, s), po(.252, f - e, s), po(.083, f - e - .024, s), po(-.252, f - e, s), po(-.252 - e, f, s)],
            a = new Qo(new g1(c, !0), 28, .0068, 6, !0);
        L(i, a, o.mat("fabric", r % 3 ? $.yellow : 15447341))
    }
    o.box(i, "paint", Ye, 0, 1.213, .031, .475, .394, .071), yo(i, o, "call", 0, 1.213, .069, .45, .375)
}

function r3(t, o, n) {
    s3(o, n), a3(t, n)
}

function Xa(t, o) {
    qc(t, o), Bc(t, o), Wc(t, o), Gc(t, o);
    const n = K(t, 12, 0, -77, -Math.PI * .5),
        i = K(t, -2, 0, -58, Math.PI);
    l3(n, i, o), Rc(n, i, o), Lc(t, n, i, o), r3(n, i, o)
}

function l3(t, o, n) {
    function i(l, p, r, s) {
        const f = r - p,
            e = (r + p) * .5;
        n.box(l, "plaster", $.shell, e, (s + 2.01) * .5, -.1, f, s - 2.01, .2), n.box(l, "wallTile", 15982015, e, 1.005, -.1, f, 2.01, .2);
        for (const [c, a, u, b] of [
                [.094, .188, "poolTile", $.ink],
                [.218, .06, "mosaic", $.aqua],
                [1.32, .128, "poolTile", $.cobalt],
                [1.428, .046, "mosaic", $.aqua],
                [1.54, .104, "poolTile", $.apricot],
                [1.996, .058, "ceramic", $.cream]
            ]) n.box(l, u, b, e, c, .005, f, a, .011);
        l === o ? n.block(-2 - e, -57.91, f, .22, 0, -.2, 3.8) : n.block(12.09, -77 + e, .22, f, 0, -.2, 7.8)
    }
    i(o, -14, -1, 3), i(o, 2, 14, 3), L(o, Yc(), n.mat("plaster", $.shell)), i(t, -19, -1, 4.5), i(t, 6, 19, 4.5), n.box(t, "plaster", $.shell, 0, 6.18, -.1, 38, 3.36, .2);
    for (const [l, p] of [
            [-1, -1],
            [6, 1]
        ]) n.box(t, "mosaic", $.cobalt, l + p * .125, 2.255, .033, .25, 4.51, .068), n.box(t, "ceramic", $.apricot, l + p * .263, 2.26, .051, .035, 4.52, .092);
    n.box(t, "mosaic", $.cobalt, 2.5, 4.613, .035, 7.55, .226, .072), n.box(t, "ceramic", $.apricot, 2.5, 4.746, .038, 7.56, .04, .083), n.box(t, "paint", $.cream, 2.5, 5.208, .073, 3.78, .831, .147), yo(t, n, "paddling", 2.5, 5.208, .149, 3.723, .775);
    for (const l of [.681, 2.5, 4.319])
        for (const p of [4.858, 5.558]) n.rod(t, "metal", $.nickel, [l, p, .144], [l, p, .155], .01, 8)
}
const w0 = Math.PI * 2,
    i3 = t => Math.max(0, Math.min(1, t));

function Ut(t) {
    const o = i3(t);
    return o * o * (3 - 2 * o)
}
const Ho = t => new U(...t);

function X1(t, o, n, i = [0, 0, 0]) {
    const l = new n2(n, o);
    return l.position.set(...i), t.add(l), l
}

function L0(t, o, n, i, l, p = !1) {
    const r = [],
        s = [],
        f = [],
        e = [];
    for (let a = 0; a <= i; a++)
        for (let u = 0; u <= n; u++) {
            const [b, x, h, d] = l(u / n, a / i, u, a);
            if (r.push(...b), s.push(x, h), d && f.push(...d), u === n || a === i) continue;
            const m = r.length / 3 - 1,
                y = m + n + 1;
            p ? e.push(m, y, m + 1, y, y + 1, m + 1) : e.push(m, m + 1, y, y, m + 1, y + 1)
        }
    const c = new O1;
    return c.setAttribute("position", new T0(r, 3)), c.setAttribute("uv", new T0(s, 2)), f.length && c.setAttribute("color", new T0(f, 3)), c.setIndex(e), c.computeVertexNormals(), X1(t, o, c)
}

function f3(t, o) {
    const n = [t[0]];
    for (let i = 1; i < t.length - 1; i++) {
        const l = t[i],
            p = l.clone().sub(t[i - 1]),
            r = t[i + 1].clone().sub(l),
            s = Math.min(p.length(), r.length()) * .49;
        p.normalize(), r.normalize();
        const f = Math.acos(Math.max(-1, Math.min(1, p.dot(r))));
        if (f < .01 || f > 3.13) {
            n.push(l);
            continue
        }
        const e = p.clone().cross(r).normalize(),
            c = Math.tan(f / 2),
            a = Math.min(s, o * c),
            u = l.clone().addScaledVector(p, -a),
            b = u.clone().addScaledVector(e.clone().cross(p), a / c);
        u.sub(b);
        const x = Math.ceil(f * 4);
        for (let h = 0; h <= x; h++) n.push(u.clone().applyAxisAngle(e, f * h / x).add(b))
    }
    return n.push(t.at(-1)), n
}

function z0(t, o, n, i = .025, l = 0, p = 10) {
    const r = l ? f3(n.map(Ho), l) : n.map(Ho),
        s = [];
    let f = 0;
    for (let e = 0; e < r.length; e++) {
        const c = r[Math.max(0, e - 1)],
            a = r[Math.min(e + 1, r.length - 1)],
            u = r[e].clone().sub(c).normalize(),
            b = a.clone().sub(r[e]).normalize(),
            x = u.add(b).normalize(),
            d = (e ? s[e - 1].up : Math.abs(x.y) > .9 ? Ho([1, 0, 0]) : Ho([0, 1, 0])).clone().cross(x).normalize();
        f += c.distanceTo(r[e]), s.push({
            across: d,
            up: x.cross(d),
            distance: f
        })
    }
    return L0(t, o, p, r.length - 1, (e, c, a, u) => {
        const {
            across: b,
            up: x,
            distance: h
        } = s[u];
        return [r[u].clone().addScaledVector(b, i * Math.cos(w0 * e)).addScaledVector(x, i * Math.sin(w0 * e)), w0 * e * i, h]
    })
}

function mo(t, o, n, i, l, p = 0, r = .004) {
    const s = new V1(n.map(c => new F0(...c))),
        f = new zt(s, {
            depth: i,
            bevelEnabled: r > 0,
            bevelSize: r,
            bevelThickness: r,
            bevelSegments: 1
        });
    f.translate(0, 0, -i / 2);
    const e = X1(t, o, f, l);
    return e.rotation.y = p, e
}

function An(t, o) {
    return {
        g: t,
        kit: o,
        box: (...r) => o.box(t, ...r),
        rod: (...r) => o.rod(t, ...r),
        ball: (r, s, f, e, c, a, u = a, b = a, x = 12) => {
            const h = X1(t, o.mat(r, s), new me(1, x, Math.ceil(x * .65)), [f, e, c]);
            return h.scale.set(a, u, b), h
        },
        span: (r, s, f, e = -.2, c = 3.9) => {
            const [a, u] = r, [b, x] = s;
            o.block((a + b) / 2, (u + x) / 2, Math.hypot(b - a, x - u), f, Math.atan2(u - x, b - a), e, c)
        },
        mat: o.mat,
        block: o.block
    }
}
const S = {
    white: 16775915,
    paper: 16776436,
    ivory: 16116694,
    ink: 1519961,
    indigo: 2571395,
    blue: 1466552,
    sky: 4701156,
    teal: 36776,
    lagoon: 1621950,
    mint: 8774359,
    leaf: 9750851,
    sun: 16759816,
    lemon: 16767284,
    orange: 16676636,
    red: 15419174,
    purple: 8540841,
    chrome: 14870509,
    shadow: 3753829,
    steel: 12569298
};

function h1(t, o, n, i, l = 0) {
    const p = new st;
    return p.position.set(o, n, i), p.rotation.y = l, t.g.add(p), An(p, t.kit)
}
const {
    sin: Xo,
    cos: Co,
    PI: uo
} = Math;

function Ze({
    rod: t,
    box: o
}, n, i, l = S.blue) {
    o("paint", l, 0, i - .032, 0, n, .062, .071);
    for (const p of [-1, 1]) {
        const r = (n * .5 - .202) * p;
        o("paint", l, r, i * .5, 0, .062, i, .062), o("paint", l, r, .044, 0, .082, .048, .367);
        for (const s of [-.145, .145]) t("rubber", S.shadow, [r, .001, s], [r, .026, s], .05, 10), t("chrome", S.steel, [r, .066, s], [r, .078, s], .017, 6)
    }
}

function p3(t, o) {
    const {
        g: n,
        mat: i,
        box: l,
        rod: p
    } = t, r = o.length, s = [
        [.235, .364, .194],
        [.228, .386, .216],
        [.202, .394, .227],
        [.134, .383, .234],
        [.036, .371, .236],
        [-.061, .365, .233],
        [-.106, .371, .229],
        [-.136, .398, .224],
        [-.152, .469, .223],
        [-.179, .588, .23],
        [-.212, .711, .226],
        [-.239, .753, .193],
        [-.243, .759, .175],
        [-.259, .741, .169]
    ];
    for (let f = 0; f < r; f++) {
        const e = o[f],
            c = (f - (r - 1) * .5) * .564,
            a = (b, x) => {
                const [h, d, m] = s[x], y = b * 2 - 1, g = Math.max(0, Math.min(1, (x - 7) * .4));
                return [c + m * y, d + .029 * y * y * (1 - g), h + .036 * y * y * g]
            },
            u = i("plastic", e, {
                side: P0
            });
        L0(n, u, 14, s.length - 1, (b, x, h, d) => [a(b, d), b * .478, x * .904]);
        for (const b of [0, 1]) {
            z0(n, u, s.map((h, d) => a(b, d)), .008, 0, 6);
            const x = c + (b - .5) * .274;
            l("steel", S.steel, x, .35, .024, .044, .035, .288), p("chrome", S.chrome, [x, .36, -.043], [x, .385, -.043], .009, 8)
        }
        for (const b of [0, s.length - 1]) z0(n, u, Array.from({
            length: 11
        }, (x, h) => a(h / 10, b)), .009, 0, 6);
        for (const b of [-.031, 0, .031]) {
            const x = b - .058;
            l("rubber", S.shadow, c, .366 + Math.abs(b) * .12, x, .053, .005, .009)
        }
    }
    Ze(t, r * .562 - .13, .337, S.ivory)
}

function u3({
    g: t,
    mat: o
}, n, i) {
    const l = o("towel", S.white, {
        side: P0
    });
    L0(t, l, 28, 30, (p, r, s, f) => {
        const e = .723 * r,
            c = Math.max(0, e - .395),
            a = p * 27 + r * 1.1,
            u = .009 * Xo(a) + .003 * Co(p * 43),
            b = .418 + .006 * Xo(a * 1.23) - c + .011 * r * r * Co(2 + p * 5),
            x = e < .395 ? e - .167 : .228 + .031 * (1 - Math.exp(-c * 75)) + u * 1.8,
            h = f === 24 || f === 26 || f === 27 || f === 29 ? S.white : i;
        return [
            [n + (p - .5) * .467 + r * .056, b, x + u * .4], p * .467, e, new t2(h)
        ]
    })
}

function kn(t, o, n) {
    const {
        box: i,
        rod: l
    } = t;
    Ze(t, o - .14, .334);
    for (let p = -2; p <= 2; p++) {
        const r = p * .091;
        i("wood", p % 2 === 0 ? 13734230 : 14262372, 0, .38, r, o, .041, .08);
        for (const s of [-1, 0, 1]) {
            const f = s * (o * .5 - .14);
            l("steel", S.steel, [f, .396, r], [f, .403, r], .008, 8)
        }
    }
    for (const p of [-1, 0, 1]) i("paint", S.blue, p * (o / 2 - .14), .346, 0, .048, .031, .437);
    n && u3(t, -o * .237, n)
}

function b3(t, o, n, i) {
    const l = [
        [-.052, .035],
        [-.056, .079],
        [-.037, .117],
        [.005, .124],
        [.043, .093],
        [.051, .056],
        [.034, -.006],
        [.032, -.089],
        [.012, -.124],
        [-.023, -.117],
        [-.046, -.091]
    ];
    for (const p of [-1, 1]) {
        const {
            g: r,
            mat: s,
            rod: f
        } = h1(t, o + p * .076, .003, n + .016 * p, i - p * .113), e = new V1(l.map(([u, b]) => new F0(p * u, b))), c = X1(r, s("foam", S.sun), new zt(e, {
            depth: .014,
            bevelSize: .002,
            bevelThickness: .002,
            bevelSegments: 1
        }));
        c.rotation.x = -uo / 2;
        const a = [p * .012, .044, -.066];
        f("rubber", S.teal, [p * .012, .015, -.066], a, .006, 8);
        for (const u of [-1, 1]) z0(r, s("rubber", S.red), [a, [.019 * u, .052, -.026],
            [.039 * u, .041, -.005],
            [.041 * u, .019, .016]
        ], .009, .027, 7)
    }
}

function x3() {
    const t = new V1().moveTo(-.137, .034).lineTo(-.137, .311);
    t.bezierCurveTo(-.137, .492, .137, .492, .137, .311), t.lineTo(.137, .034).quadraticCurveTo(.137, -.006, .094, .002), t.quadraticCurveTo(0, .047, -.094, .002).quadraticCurveTo(-.137, -.006, -.137, .034);
    const o = new Zt().moveTo(-.041, .344).lineTo(.041, .344);
    return o.bezierCurveTo(.07, .344, .07, .38, .041, .38).lineTo(-.041, .38), o.bezierCurveTo(-.07, .38, -.07, .344, -.041, .344), t.holes.push(o), new zt(t, {
        depth: .033,
        curveSegments: 5,
        bevelSize: .003,
        bevelThickness: .004,
        bevelSegments: 1
    })
}

function h3(t) {
    const {
        g: o,
        mat: n,
        box: i,
        rod: l
    } = t, p = [S.red, S.orange, S.lemon, S.leaf, S.teal, S.blue, S.purple], r = n("paint", S.white);
    for (const f of [-1, 1]) {
        for (const e of [-.67, .67]) {
            const c = f * .189;
            l("rubber", S.shadow, [e - .02, .055, c], [e + .02, .055, c], .054, 12), l("metal", S.steel, [e - .024, .055, c], [e + .024, .055, c], .027, 10), i("steel", S.chrome, e, .104, c, .08, .063, .078)
        }
        z0(o, r, [
            [-.734, .118, .217 * f],
            [-.734, 1.15, .217 * f],
            [.734, 1.15, .217 * f],
            [.734, .118, .217 * f]
        ], .024, .084, 9);
        for (const e of [.188, .365, .63, .914]) l("paint", S.blue, [-.734, e, .218 * f], [.734, e, .218 * f], .013, 8)
    }
    for (const f of [.149, .654]) {
        const e = f < .2;
        i("plastic", S.ivory, e ? 0 : -.253, f, 0, e ? 1.465 : .958, .038, .446);
        for (const c of e ? [-.71, .211, .71] : [-.71, .211]) l("paint", S.blue, [c, f, -.217], [c, f, .217], .022, 8);
        for (let c = 0; c < 6; c++) {
            const a = c * .179 - .694;
            l("paint", S.blue, [a, f + .016, 0], [a, f + .37, 0], .011, 8)
        }
    }
    for (const f of [.212, .73])
        for (const e of [-1, 0, 1]) l("paint", S.blue, [f, .149, e * .113], [f, 1.129, e * .113], .012, 8);
    const s = x3();
    for (let f = 0; f < 2; f++)
        for (let e = 0; e < 5; e++) {
            const c = (f + e) % 3 === 1 ? 2 : 3;
            for (let a = 0; a < c; a++) {
                const u = e * .179 + a * .044 - .669;
                X1(o, n("foam", p[(f * 2 + e) % 7]), s, [u, .172 + f * .505, .022 * Xo(7 * e)]).rotation.set(.02 * Xo(e * 31), uo / 2, .017 * Co(e + a * 8), "YXZ")
            }
        }
    for (let f = 0; f < 7; f++) {
        const e = .31 + f % 3 * .131,
            c = .116 * (Math.floor(f / 3) - 1),
            a = 1.56 + .112 * Xo(3.43 * f),
            u = [
                [e, .176, c],
                [e, .75, c],
                [e, 1.08, c],
                [e + .046, 1.31, c + .042 * Co(f)],
                [e + .097, a - .089, c + .084 * Co(f)],
                [e + .098, a, c + .084 * Co(f)]
            ],
            b = p[(f + 2) % 7],
            x = u.at(-1);
        z0(o, n("foam", b), u, .048, .24, 10), l("foam", b, [x[0], x[1] - .001, x[2]], x, .048, 10), l("rubber", S.ink, x, [x[0], x[1] + .002, x[2]], .012, 8)
    }
}

function d3(t) {
    const {
        g: o,
        mat: n,
        box: i,
        rod: l
    } = t, p = n("foam", 16273179), r = n("fabric", S.paper);
    i("paint", S.blue, 0, 0, -.116, .221, .88, .224);
    for (const f of [-1, 1]) l("steel", S.steel, [0, f * .394, -.016], [0, f * .394, .003], .017, 8), i("paint", S.ivory, 0, f * .391, -.002, .166, .031, .009);
    const s = .315;
    for (let f = 0; f < 4; f++) {
        const e = w0 * (f + .5) / 4;
        for (const [b, x, h, d, m] of [
                [-.14, .28, .07, r, 6],
                [.14, uo / 2 - .28, .07, p, 18]
            ]) {
            const y = new xo(s, h, 11, m, x),
                g = X1(o, d, y, [0, 0, .054]);
            g.rotation.z = e + b
        }
        const c = s * Co(e),
            a = s * Xo(e);
        l("paint", S.ivory, [c * .82, a * .82, -.044], [c * .82, a * .82, .069], .014, 8), l("paint", S.blue, [c * .19, a * .19, -.04], [c, a, -.04], .02, 8);
        const u = Array.from({
            length: 21
        }, (b, x) => {
            const h = e + x * uo / 40,
                d = .389 + .029 * Xo(x * uo / 20);
            return [d * Co(h), d * Xo(h), .056]
        });
        z0(o, r, u, .009, 0, 6)
    }
}

function m3(t) {
    for (const [o, n, i, l] of [
            [15.11, -84.62, 2.52, S.sky],
            [17.93, -84.62, 2.58, null]
        ]) kn(h1(t, o, 0, n), i, l), t.block(o, n, i, .475);
    b3(t, 16.539, -84.213, -.19);
    for (const [o, n] of [
            [-80.5, [S.sun, S.orange, S.red]],
            [-71.5, [S.blue, S.lagoon, S.sun]]
        ]) p3(h1(t, 27.56, 0, o, -uo / 2), n), t.block(27.56, o, .518, 1.648);
    h3(h1(t, 12.735, 0, -83.428, uo / 2)), t.block(12.735, -83.428, .499, 1.526), d3(h1(t, 27.501, 1.35, -76, -uo / 2)), t.block(27.512, -76, .243, .778), kn(h1(t, 12.706, 0, -68.473, uo / 2), 1.978, S.red), t.block(12.706, -68.473, .475, 1.978)
}
const y3 = {
        rules: [0, 0, 832, 1024],
        slide: [832, 0, 768, 1024],
        depth: [1600, 0, 448, 180],
        start: [1600, 180, 448, 150],
        water: [1600, 330, 448, 206],
        dive: [1600, 536, 448, 448]
    },
    {
        cos: g3,
        sin: w3,
        PI: jo,
        sqrt: M3
    } = Math;

function lt(t, o, n, i, l, p, r = 0, s = !1) {
    const [f, e, c, a] = y3[o], u = p * a / c, {
        g: b,
        mat: x,
        box: h,
        rod: d
    } = h1(t, n, i, l, r), m = new lo(p, u), y = m.attributes.uv;
    for (let g = 0; g < y.count; g++) {
        const z = (f + 2 + y.getX(g) * (c - 4)) / 2048,
            w = 1 - (e + 2 + (1 - y.getY(g)) * (a - 4)) / 1024;
        y.setXY(g, z, w)
    }
    if (s && b.rotation.set(-jo / 2, r, 0, "YXZ"), h("paint", s ? S.white : S.ink, 0, 0, s ? -.004 : -.013, p + .037, u + .037, s ? .008 : .026), X1(b, x("ceramic", 16777215, {
            map: "/second/play-signs.webp"
        }), m, [0, 0, .003]).userData.noShadow = !0, !s)
        for (const g of [-1, 1])
            for (const z of [-1, 1]) {
                const w = g * (p / 2 - .022),
                    M = z * (u / 2 - .022);
                d("chrome", S.chrome, [w, M, 0], [w, M, .006], .007, 7)
            }
}

function z3(t) {
    const {
        mat: o,
        box: n,
        rod: i,
        ball: l
    } = t;
    lt(t, "rules", 12.284, 1.653, -80.49, .939, jo / 2), lt(t, "water", 12.279, 1.956, -68.47, .747, jo / 2), lt(t, "dive", 18.99, 1.918, -84.936, .513);
    for (const [p, r, s] of [
            [15.044, -74.7, -jo / 2],
            [25.956, -78.79, jo / 2],
            [20.5, -82.964, jo],
            [22.5, -69.036, 0]
        ]) lt(t, "depth", p, .006, r, .926, s, !0);
    for (const [p, r, s] of [
            [1.653, -80.49, .442],
            [1.956, -68.47, .14]
        ])
        for (const f of [-1, 1]) n("paint", S.blue, 12.229, p + s * f, r, .079, .026, .612);
    n("paint", S.blue, 18.99, 1.918, -84.978, .367, .346, .045), lt(t, "slide", 9.514, 1.298, -81.232, .814, -jo / 2);
    for (const p of [-80.92, -81.48])
        for (const r of [1.124, 1.565]) i("steel", S.steel, [9.537, r, p], [9.635, r, p], .017, 8);
    lt(t, "start", 10.085, 5.121, -88.987, .663), n("paint", S.shadow, 9.584, 5.342, -88.955, .228, .519, .219);
    for (const [p, r] of [
            [5.458, !0],
            [5.226, !1]
        ]) {
        i("rubber", S.ink, [9.673, p, -88.955], [9.734, p, -88.955], .093, 18), i("steel", S.steel, [9.727, p, -88.955], [9.737, p, -88.955], .082, 24);
        const s = l("plastic", 1132352, 9.739, p, -88.955, .028, .074, .074, 20);
        r && (s.material = o("light", 16723985, {
            emission: 1.55
        })), n("paint", S.ink, 9.763, p + .09, -88.955, .173, .016, .205);
        for (const f of [-1, 1]) i("chrome", S.chrome, [9.685, p - .075, -88.955 + f * .081], [9.703, p - .075, -88.955 + f * .081], .009, 8)
    }
}

function v3({
    g: t,
    box: o,
    mat: n
}) {
    const r = 2.8361486486486487;
    o("ceramic", S.ivory, 21.95, 2.25, -67.026, 11.5 + .084, r + .084, .042);
    const s = X1(t, n("mosaic", 16777215, {
        map: "/second/play-fresco.webp"
    }), new lo(11.5, r), [21.95, 2.25, -67.057]);
    s.rotation.y = jo, s.userData.noShadow = !0;
    for (const f of [-1, 1]) o("ceramic", S.teal, 21.95 + (11.5 * .5 + .037) * f, 2.25, -67.056, .066, r + .139, .055), o("ceramic", S.teal, 21.95, 2.25 + (r * .5 + .036) * f, -67.056, 11.5 + .008, .066, .055)
}

function $3(t) {
    const {
        g: o,
        ball: n,
        mat: i,
        rod: l
    } = h1(t, 16.008, 2.922, -84.97);
    for (let s = 0; s < 24; s++) {
        const f = w0 * s / 24,
            e = s % 2 === 0 ? 1.535 : 1.324,
            c = [
                [.977, -.101],
                [e - .054, -.032],
                [e, .018],
                [e - .061, .063],
                [1.025, .116]
            ],
            a = mo(o, i("ceramic", s % 2 === 0 ? S.orange : S.sun), c, .103, [0, 0, .053], 0, .017);
        a.rotation.z = f
    }
    l("ceramic", S.orange, [0, 0, -.035], [0, 0, .129], 1.041, 72), l("ceramic", S.sun, [0, 0, .125], [0, 0, .152], .984, 72), n("ceramic", S.lemon, 0, 0, .135, .961, .961, .136, 48);
    const p = (s, f) => .135 + .136 * M3(1 - (s * s + f * f) / .961 ** 2),
        r = (s, f, e) => {
            const c = s.map(([a, u]) => [a, u, p(a, u)]);
            z0(o, i("ceramic", e), c, f, 0, 10);
            for (const a of [c[0], c.at(-1)]) n("ceramic", e, ...a, f, f, f, 10)
        };
    for (const s of [-1, 1]) {
        const f = s * .304,
            e = .16;
        n("ceramic", S.ink, f, e, p(f, e), .061, .132, .029, 16), n("ceramic", S.white, f - .012, e + .042, p(f, e) + .026, .018, .024, .009, 12), n("ceramic", 16351289, s * .604, -.107, p(.604, .107), .154, .074, .024, 16), r(Array.from({
            length: 11
        }, (c, a) => [s * (.214 + a * .019), .392 - .041 * ((a - 4) / 5) ** 2]), .019, S.orange)
    }
    r(Array.from({
        length: 27
    }, (s, f) => {
        const e = (f / 26 - .5) * 1.94;
        return [.494 * w3(e), .04 - .508 * g3(e)]
    }), .026, S.ink);
    for (const [s, f, e] of [
            [13.768, 2.053, .794],
            [18.361, 3.224, .85]
        ]) {
        const c = h1(t, s, f, -84.965),
            a = [
                [-.558, .015, .284],
                [-.182, .1, .414],
                [.267, .046, .33],
                [.538, -.045, .22]
            ];
        for (const [u, b, x] of a) c.ball("ceramic", S.sky, u * e, (b - .056) * e, .007, x * e, x * e, .065, 20), c.ball("ceramic", S.paper, u * e, b * e, .053, x * e, x * e, .098, 20);
        c.rod("ceramic", S.ivory, [-.536 * e, -.202 * e, .06], [.55 * e, -.202 * e, .06], .069, 16);
        for (let u = -1; u <= 1; u++) {
            const b = c.ball("ceramic", S.teal, u * .201 * e, -.475 * e - .039 * Math.sin(u + 1), -.016, .023 * e, .085 * e, .024, 12);
            b.rotation.z = -.348
        }
    }
}

function S3(t) {
    z3(t), v3(t), $3(t)
}
const {
    sin: ko,
    cos: Ht,
    sqrt: q3,
    PI: A3,
    min: oe,
    max: un
} = Math, f1 = 21.7, p1 = -78.9, bn = t => 1.904 + .734 * (1 - (t / 1.53) ** 2), U1 = (t, o, n, i, l) => [t + i * Ht(l), o, n + i * ko(l)];

function T3({
    g: t,
    mat: o
}, n, i, l, p) {
    const r = [],
        s = [],
        f = [];
    for (let a = 0; a <= 4; a++)
        for (let u = 0; u < (a ? 20 : 1); u++) {
            const b = w0 * u / 20,
                x = n * Ht(i) + a * .25 * l * Ht(b),
                h = n * ko(i) + a * .25 * l * ko(b);
            if (r.push(f1 + x, bn(Math.hypot(x, h)) + .003, p1 + h), s.push(x, -h), !a) continue;
            const d = 1 + (a - 1) * 20,
                m = d + u,
                y = d + (u + 1) % 20;
            a === 1 ? f.push(0, y, m) : f.push(m - 20, y, m, m - 20, y - 20, y)
        }
    const c = new O1;
    c.setAttribute("position", new T0(r, 3)), c.setAttribute("uv", new T0(s, 2)), c.setIndex(f), c.computeVertexNormals(), X1(t, o("plastic", p), c).userData.noShadow = !0
}

function P3(t) {
    const {
        g: o,
        mat: n,
        rod: i,
        ball: l
    } = t, p = (f, e, c, a, u = !1, b = 72, x = 3) => L0(o, f, b, x, (h, d) => {
        const m = e + (c - e) * d;
        return [U1(f1, a(m), p1, m, h * w0), h * w0 * m, d * (c - e)]
    }, u), r = (f, e, c, a, u) => i(a, u, [f1, f, p1], [f1, e, p1], c, 48);
    r(-.385, -.347, .41, "steel", S.steel), r(-.35, -.28, .342, "paint", S.blue);
    for (let f = 0; f < 12; f++) {
        const e = f * w0 / 12;
        i("chrome", S.chrome, U1(f1, -.351, p1, .374, e), U1(f1, -.319, p1, .374, e), .023, 6)
    }
    const s = [
        [.31, -.282],
        [.302, -.21],
        [.249, -.063],
        [.224, .12],
        [.2, .51],
        [.195, 1.21],
        [.204, 1.43],
        [.225, 1.6],
        [.286, 1.75],
        [.389, 1.828],
        [.47, 1.862],
        [.62, 1.913]
    ];
    L0(o, n("plastic", S.ivory), 32, s.length - 1, (f, e, c, a) => {
        const [u, b] = s[a];
        return [U1(f1, b, p1, u, w0 * f), f * w0 * u, b]
    }, !0);
    for (const [f, e, c, a] of [
            [.167, .24, .229, S.blue],
            [.235, .34, .222, S.lagoon],
            [.36, .4, .216, S.sun],
            [1.32, 1.37, .208, S.orange],
            [1.39, 1.51, .224, S.teal],
            [1.54, 1.556, .229, S.blue]
        ]) r(f, e, c, "plastic", a);
    p(n("plastic", S.red), .031, 1.53, bn, !1, 96, 23), l("plastic", S.red, f1, bn(0) - .014, p1, .111, .024, .111, 24);
    for (const [f, e, c, a] of [
            [.464, 6, .12, .157],
            [1.068, 11, .48, .201],
            [1.381, 16, .22, .076]
        ])
        for (let u = 0; u < e; u++) T3(t, f, w0 * (u + c) / e, a * (1 + .07 * ko(u * 31)), S.white);
    p(n("plastic", S.white), .405, 1.53, f => 1.878 + .104 * (1 - f / 1.53), !0);
    for (const [f, e, c, a] of [
            [1.502, 1.883, .055, S.red],
            [1.478, 1.838, .032, S.lemon],
            [.503, 1.932, .038, S.sun]
        ]) z0(o, n("plastic", a), Array.from({
        length: 97
    }, (u, b) => U1(f1, e, p1, f, w0 * b / 96)), c);
    for (let f = 0; f < 24; f++) {
        const e = w0 * f / 24;
        i("plastic", S.ivory, U1(f1, 1.935, p1, .52, e), U1(f1, 1.855, p1, 1.46, e), .031, 8), i("brass", 15253100, U1(f1, 1.823, p1, 1.468, e), U1(f1, 1.785, p1, 1.486, e), .027, 8)
    }
    j3(t)
}

function j3({
    g: t,
    mat: o,
    kit: n
}) {
    const i = new st;
    i.name = "Rideau du champignon", t.add(i);
    const l = o("spray", 12974079, {
            transparent: !0,
            opacity: .48,
            depthWrite: !1,
            side: P0
        }),
        p = o("spray", 14875903, {
            transparent: !0,
            opacity: .66,
            depthWrite: !1,
            side: P0
        }),
        r = 24,
        s = (e, c, a) => {
            const u = q3(a + .012) - .11,
                b = .992 - .23 * u * (.76 + .2 * Ht(e * 8.13)) - .046 * u * ko(c * 3 + 12 * a + e),
                x = w0 * (e + (c - .5) * b) / r,
                h = .023 * ko(e * 42 + c * 5 - 11 * u) + .017 * ko(6.7 * e - c * 12 + 4.4 * u),
                d = 1.485 + .14 * u + a * h;
            return U1(0, -a * 2.013, 0, d, x)
        };
    for (let e = 0; e < r; e++) {
        const c = L0(i, l, 8, 12, (a, u) => [s(e, a, u), (e + a) * .405, 2.013 * u]);
        c.userData.noShadow = !0;
        for (const a of [0, 1]) {
            const u = Array.from({
                length: 13
            }, (b, x) => s(e, a, x / 12));
            z0(i, p, u, .01 + .004 * Ht(e * 19 + a * 8), 0, 5).userData.noShadow = !0
        }
    }
    const f = e => {
        const c = _n(e),
            a = Ut(c / .21),
            u = _n(e + .025) > c,
            b = .956 + .044 * c;
        i.visible = c > 1e-4, i.scale.set(b, un(.001, a), b), i.position.set(f1, 1.832 - (u ? 0 : (1 - a) * 2.013), p1)
    };
    f(0), n.dynamic?.(i, f)
}

function I3({
    g: t,
    kit: o,
    mat: n,
    block: i
}) {
    const l = new st;
    l.position.set(19.2, 0, -69.16), t.add(l);
    const {
        box: p,
        rod: r,
        ball: s
    } = An(l, o), f = 1.01, e = 2.34, c = m => f - .929 * Ut(m / e), a = (m, y) => [y, c(m) + .168 * (Math.abs(y) / .42) ** 3, -m], u = n("plastic", S.lemon);
    for (const m of [0, .068]) L0(l, u, 18, 24, (y, g) => {
        const [z, w, M] = a(e * g, .836 * (y - .5));
        return [
            [z, w - m, M], y * .836, g * e
        ]
    }, m > 0);
    for (const m of [0, e]) {
        const y = Array.from({
            length: 19
        }, (g, z) => a(m, .836 * (z / 18 - .5)));
        z0(l, u, y, .033, 0, 9), L0(l, u, 18, 1, (g, z) => {
            const [w, M, v] = a(m, .836 * (g - .5));
            return [
                [w, M - z * .068, v], .836 * g, .068 * z
            ]
        }, m === 0)
    }
    const b = [
            [0, 1.376],
            [.31, 1.354],
            [.69, 1.269],
            [.957, 1.162],
            [1.07, 1.374],
            [1.23, 1.235],
            [1.354, .914],
            [1.658, .809],
            [1.88, .749],
            [2.074, .678],
            [2.172, .484],
            [2.401, .389],
            [2.433, .283],
            [2.233, .212],
            [2.029, .073],
            [1.75, .071],
            [1.503, .136],
            [1.198, .319],
            [.797, .554],
            [.232, .68],
            [-.061, .813],
            [-.081, 1.124]
        ],
        h = new xs([...b, b[0]].map(m => new F0(...m))).getPoints(90).slice(0, -1).map(m => [m.x, m.y]);
    for (const m of [-1, 1]) {
        const y = m * .438;
        mo(l, n("plastic", S.lagoon), h, .085, [y, 0, 0], A3 / 2, .006);
        for (const [w, M, v, A, T] of [
                [S.white, .095, .051, 0, 0],
                [S.ink, .058, .065, 0, -.021],
                [S.white, .014, .078, .026, -.036]
            ]) s("plastic", w, y + m * v, .509 + A, -1.948 + T, .015, M, M, 16);
        const g = s("plastic", S.teal, y + m * .056, .475, -1.463, .034, .072, .247, 18);
        g.rotation.x = .52, z0(l, n("plastic", S.indigo), [
            [y + m * .054, .31, -2.36],
            [y + m * .054, .297, -2.222],
            [y + m * .054, .332, -2.106]
        ], .012, .07, 8);
        const z = .484 * m;
        z0(l, n("paint", S.red), [
            [z, .031, 1.089],
            [z, .842, 1.089],
            [z, 1.548, .381],
            [z, 1.61, .189],
            [z, 1.61, -.354],
            [z, 1.168, -.54]
        ], .039, .161, 12), z0(l, n("paint", S.blue), [
            [z, .02, .036],
            [z, 1.006, .036],
            [z, .249, 1.051],
            [z, .047, 1.051]
        ], .049, .101, 12);
        for (const w of [.029, 1.067]) r("metal", S.steel, [z, -.017, w], [z, .059, w], .083, 12);
        for (const w of [.026, .441, .832]) r("paint", S.white, [z, un(.236, .92 - w * .704), w], [z, oe(1.58, 1.819 - w * .88), w], .022, 10)
    }
    for (let m = 0; m < 4; m++) {
        const y = .981 - m * .217,
            g = (m + 1) * f / 5;
        p("plastic", [S.red, S.orange, S.sun, S.lagoon][m], 0, g - .039, y, .966, .078, .227);
        for (const z of [-.049, 0, .049]) p("rubber", S.ivory, 0, g + .001, y + z, .849, .005, .014)
    }
    p("plastic", S.lemon, 0, f - .043, .106, .939, .086, .214), i(19.2, -68.976, 1.112, 2.073);
    const d = L0(l, n("spray", 14745343, {
        transparent: !0,
        opacity: .61,
        depthWrite: !1,
        side: P0
    }), 6, 32, (m, y) => {
        const g = (e + .362) * y,
            z = un(0, (g - e) / .35),
            w = c(oe(g, e)) + .025;
        return [
            [(m - .5) * (.403 + .034 * z), w - .252 * z * z, -g], .403 * m, g
        ]
    });
    d.userData.noShadow = !0
}

function V3(t) {
    P3(t), I3(t)
}
const oo = 2.58,
    H1 = 6.22,
    G1 = -90.66,
    S1 = 3.36,
    Bo = S1 + oo * w0,
    t1 = Bo + 3.22,
    w1 = .716,
    qo = .767,
    z2 = .721,
    R0 = Math.PI / 2,
    {
        sin: Fo,
        cos: tt,
        min: Tn,
        max: Dt,
        sqrt: Fe
    } = Math;

function Xt(t) {
    const o = Dt(0, Tn(t - S1, Bo - S1)) / oo,
        n = 1.75,
        i = 4.47 / (t1 - n),
        l = t < n ? 4.585 - .5 * i * t * t / n : t > t1 - n ? .115 + .5 * i * (t1 - t) ** 2 / n : 4.585 - i * (t - n * .5);
    return {
        x: H1 - oo * Fo(o) + Dt(0, S1 - t) - Dt(0, t - Bo),
        z: G1 + oo * tt(o),
        y: l,
        dx: -Fo(o),
        dz: tt(o),
        bank: .175 * Ut((t - S1 + 1) / 2) * Ut((Bo - t + 1) / 2)
    }
}

function u1(t, o, n) {
    const {
        x: i,
        y: l,
        z: p,
        dx: r,
        dz: s,
        bank: f
    } = Xt(t), e = Fo(o) * n;
    return [i + r * e, l + z2 - n * tt(o) + e * f, p + s * e]
}

function C3({
    g: t,
    mat: o,
    rod: n,
    ball: i
}) {
    const l = oo * w0 / 10,
        p = [0, 1.14, 2.25, S1, ...Array.from({
            length: 10
        }, (x, h) => S1 + l * (h + 1)), t1 - 1.6, t1],
        r = p[1],
        s = p[7],
        f = (x, h, d, m) => Array.from({
            length: m + 1
        }, (y, g) => u1(x, h + g * (d - h) / m, qo)),
        e = (x, h, d, m) => L0(t, o("plastic", S.lemon), 28, 1, (y, g) => {
            const z = h + y * (d - h),
                w = w1 + g * (qo - w1);
            return [u1(x, z, w), y * Math.PI * w, g * (qo - w1)]
        }, m),
        c = x => {
            const h = .11 + .89 * Math.exp(-.95 * Dt(0, Tn(x - r, s - x)));
            return [h, h ** 1.06, h ** 1.25]
        },
        a = o("plastic", 16763148),
        u = o("plastic", 16768817),
        b = o("plastic", 16755717);
    for (let x = 1; x < p.length; x++) {
        const h = p[x - 1],
            d = p[x],
            m = h >= r && d <= s,
            y = h >= S1 && h < Bo ? 10 : 4;
        for (const M of m ? [!1, !0] : [!1])
            for (const v of [!1, !0]) {
                const A = v ? w1 : qo;
                L0(t, v ? u : a, 24, y, (T, j) => {
                    const I = h + (d - h) * j,
                        C = (M ? R0 : -R0) + T * Math.PI;
                    return [u1(I, C, A), A * C, I, v ? c(I) : [1, 1, 1]]
                }, v)
            }
        for (const M of [-1, 1]) {
            const v = R0 * M;
            m || L0(t, u, y, 1, (T, j) => {
                const I = h + (d - h) * T;
                return [u1(I, v, w1 + (qo - w1) * j), I, .051 * j]
            }, M < 0);
            const A = Array.from({
                length: y + 1
            }, (T, j) => u1(h + (d - h) * j / y, v, .749));
            z0(t, m ? b : a, A, m ? .033 : .046, 0, 10), m || ((!h || h === s) && i("plastic", S.sun, ...A[0], .046), (d === t1 || d === r) && i("plastic", S.sun, ...A.at(-1), .046))
        }
        if (x === p.length - 1) continue;
        const g = d > r && d < s,
            z = g ? w0 : Math.PI;
        L0(t, o("plastic", 15245843), g ? 48 : 24, 1, (M, v) => {
            const A = d + (v - .5) * .021;
            return [u1(A, -R0 + z * M, w1 - .003), M * z * w1, v * .021, c(A)]
        }, !0);
        const w = [
            [-.081, qo - .003],
            [-.06, .785],
            [-.045, .834],
            [-.016, .841],
            [.016, .841],
            [.045, .834],
            [.06, .785],
            [.081, qo - .003]
        ];
        L0(t, b, g ? 52 : 26, w.length - 1, (M, v, A, T) => {
            const [j, I] = w[T];
            return [u1(d + j, -R0 + z * M, I), M * z * I, v * .21]
        });
        for (let M = 0; M < (g ? 14 : 7); M++) {
            const v = -R0 + (.5 + M) * Math.PI / 7;
            n("chrome", S.steel, u1(d - .057, v, .81), u1(d + .057, v, .81), .016, 6)
        }
    }
    for (const x of [0, t1]) e(x, -R0, R0, x === t1);
    for (const x of [r, s]) {
        e(x, R0, R0 * 3, x === s);
        const h = f(x, R0, R0 * 3, 40);
        if (z0(t, b, h, .075, 0, 12), x === r)
            for (let d = 0; d < 11; d++) {
                const m = R0 + (d + .5) * Math.PI / 11,
                    y = u1(x - .078, m, qo);
                y[1] -= .078 * .12;
                const [g, z, w] = y;
                n("chrome", S.steel, [g - .019, z, w], [g + .009, z, w], .016, 6)
            }
    }
    z0(t, b, f(t1, -R0, R0, 28), .036, 0, 12);
    for (const x of [-1, 1]) {
        const h = Array.from({
            length: 25
        }, (d, m) => {
            const [y, g, z] = u1(0, x * (.39 + (R0 - .39) * m / 24), w1 + .009);
            return [y + .035, g, z]
        });
        z0(t, a, h, .039, 0, 14), i("plastic", 16763148, ...h[0], .039, .039, .039, 14)
    }
}

function _3({
    g: t,
    mat: o
}) {
    const n = o("spray", 13105919, {
        side: P0,
        transparent: !0,
        opacity: .59,
        depthWrite: !1
    });

    function i(l, p) {
        const {
            x: r,
            y: s,
            z: f,
            dx: e,
            dz: c,
            bank: a
        } = Xt(Tn(l, t1)), u = Dt(0, (l - t1) / .55), b = (.282 + .065 * Ut((l - Bo) / 3.2)) * (1 + .09 * u), x = (p * 2 - 1) * b, h = z2 - Fe(w1 * w1 - b * b) + .003;
        return [r + e * x - .55 * u, s + h + a * x - .384 * u * u, f + c * x]
    }
    for (const [l, p, r] of [
            [0, S1, 8],
            [S1, Bo, 100],
            [Bo, t1, 8],
            [t1, t1 + .55, 14]
        ]) {
        const s = L0(t, n, 6, r, (f, e) => {
            const c = l + (p - l) * e;
            return [i(c, f), f * .7, c]
        }, !0);
        s.userData.noShadow = !0
    }
    for (const l of [0, 1, .02, .98]) {
        const p = Array.from({
            length: 12
        }, (r, s) => {
            const [f, e, c] = i(t1 + .55 * s / 11, l);
            return [f + .026 * Fo(l * 176) * s / 11, e + .005 * tt(s), c + .009 * Fo(s * 1.7)]
        });
        z0(t, n, p, .009, 0, 5).userData.noShadow = !0
    }
}

function D3(t) {
    const {
        g: o,
        mat: n,
        rod: i,
        span: l,
        block: p
    } = t, r = (f, e, c, a) => {
        for (const [u, b, x, h, d] of [
                [0, .026, 1.52, "steel", S.steel],
                [.026, .092, 1.31, "paint", S.blue],
                [.092, c, 1, "paint", S.ivory],
                [c - .06, c + .017, 1.1, "paint", S.blue]
            ]) i(h, d, [f, u, e], [f, b, e], x * a, 24);
        for (let u = 0; u < 8; u++) {
            const b = u * w0 / 8,
                x = f + tt(b) * a * 1.41,
                h = e + Fo(b) * a * 1.41;
            i("chrome", S.chrome, [x, .021, h], [x, .05, h], .018, 6)
        }
        p(f, e, 2.1 * a, 2.1 * a)
    };
    r(H1, G1, 4.43, .235);
    for (const [f, e] of [
            [4.29, S.sky],
            [4.12, S.red],
            [3.95, S.sun]
        ]) i("paint", e, [H1, f, G1], [H1, f + .117, G1], .243, 24);
    for (let f = 0; f <= 10; f++) {
        const e = S1 + oo * w0 * f / 10,
            {
                x: c,
                y: a,
                z: u,
                dx: b,
                dz: x
            } = Xt(e),
            h = a - .163,
            d = Ho([c, h, u]),
            m = d.clone().addScaledVector(Ho([b, 0, x]), -.49),
            y = d.clone().addScaledVector(Ho([b, 0, x]), .49),
            g = u1(e, 0, .849);
        L0(o, n("paint", S.blue, {
            side: P0
        }), 20, 1, (z, w) => {
            const M = (z - .5) * 2.46;
            return [u1(e + (w - .5) * .065, M, .85), z * 2.08, w * .065]
        }), i("paint", S.blue, [...m], [...y], .066, 12), i("paint", S.blue, [...d], g, .092, 14);
        for (const z of [-1, 1]) {
            const w = z < 0 ? m : y;
            i("paint", S.blue, [...w], u1(e, z * .91, .844), .043, 10)
        }
        f <= 4 ? (i("paint", S.blue, [H1, h, G1], [...m], .084, 12), i("paint", S.ivory, [H1, h - .56, G1], [...m], .056, 10), i("paint", S.blue, [H1, h - .11, G1], [H1, h + .11, G1], .27, 24), f === 4 && l([H1, G1], [m.x, m.z], .14)) : r(c, u, h, .124)
    }
    let s = Xt(S1 + oo * w0 * .574);
    for (let f = 1; f <= 12; f++) {
        const e = Xt(S1 + oo * w0 * (.574 + .426 * f / 12));
        l([s.x, s.z], [e.x, e.z], 1.61), s = e
    }
    l([H1, G1 + oo], [5, G1 + oo], 1.63), r(9.68, -88.08, 4.18, .084), i("paint", S.blue, [9.68, 3.54, -88.08], [7.94, 4.09, -88.08], .081, 12), i("paint", S.blue, [9.68, 4.12, -88.08], [7.94, 4.12, -88.08], .071, 12), i("paint", S.blue, [7.94, 4.08, -88.08], [7.94, 4.38, -88.08], .083, 12)
}

function X3({
    g: t,
    mat: o,
    box: n,
    rod: i,
    ball: l
}) {
    o("paint", S.ivory);
    const b = o("chrome", S.chrome),
        x = [S.red, S.orange, S.sun, S.leaf, S.lagoon, S.blue, S.purple],
        h = y => -79.8 - .28 * y;
    for (let y = 0; y < 26; y++) {
        const g = h(y) - .14,
            z = .17 * (y + 1);
        n("paint", S.blue, 10.48, z - .056, g, 1.74, .102, .276), n("rubber", 7445688, 10.48, z - .009, g, 1.66, .018, .278), n("rubber", y === 0 || y === 25 ? S.lemon : S.white, 10.48, z - .008, g + .118, 1.664, .019, .044);
        for (const w of [-.055, .031]) n("rubber", S.shadow, 10.48, z + .001, g + w, 1.6, .002, .009);
        for (const w of [-1, 1]) {
            const M = 10.48 + .798 * w;
            for (const v of [-.09, .078]) i("chrome", S.steel, [M, z - .002, g + v], [M, z + .003, g + v], .014, 8)
        }
    }
    n("paint", S.blue, 10.48, 4.42 - .125, (-89.08 + -87.08) * .5, 1.8, .22, 2), n("rubber", 6330037, 10.48, 4.42 - .011, (-89.08 + -87.08) * .5, 1.796, .022, 1.996);
    for (let y = 0; y < 24; y++) n("rubber", 5013151, 10.48, 4.42 + .001, -89.08 + .08 + y * .08, 1.69, .002, .012);
    for (const y of [-1, 1]) {
        const g = 10.48 + .851 * y,
            z = [
                [0, -.013],
                [0, .17 + .047],
                [7.28, 4.42 + .047],
                [7.28, 4.42 - .29],
                [.52, -.013]
            ];
        mo(t, o("paint", S.blue), z, .084, [g, 0, -79.8], Math.PI / 2);
        for (const [M, v] of [
                [12, 1.99],
                [20, 3.32],
                [26, 4.42 - .15],
                [32.6, 4.42 - .15]
            ]) {
            const A = h(M);
            i("paint", S.ivory, [g, .05, A], [g, v, A], .076, 14), i("paint", S.blue, [g, 0, A], [g, .1, A], .113, 14), i("chrome", S.chrome, [g, .08, A], [g, .106, A], .115, 14), M !== 32.6 && i("paint", S.blue, [g, v - .52, A], [g, v + .22, A - .48], .042, 8)
        }
        for (const M of [-1, 1]) i("paint", S.blue, [g, 2.27 + M * 1.72, h(26)], [g, 2.27 - M * 1.72, h(32.6)], .035, 9), i("paint", S.ivory, [g, 1.72 + M * 1.4, h(20)], [g, 1.72 - M * 1.4, h(26)], .029, 9);
        for (let M = 0; M <= 26; M += 2) {
            const v = M * .17 + .084,
                A = h(M);
            if (i("chrome", S.steel, [g, v - .172, A], [g, v + 1.013, A], .03, 12), i("paint", S.white, [g, v - .102, A], [g, v + .099, A], .042, 10), i("chrome", S.steel, [g - .066, v - .149, A], [g + .066, v - .149, A], .029, 8), M === 26) continue;
            const T = .482,
                j = T * .17 / .28,
                I = [
                    [0, 0],
                    [T, j],
                    [T, j + .76],
                    [0, .76]
                ];
            mo(t, o("iceglass", x[Math.floor(M / 2) % 7], {
                transparent: !0,
                opacity: .73
            }), I, .018, [g, v + .115, A - .039], Math.PI / 2, .006);
            for (const C of [.071, .489])
                for (const _ of [.16, .84]) {
                    const D = v + _ + .17 * C / .28;
                    i("chrome", S.chrome, [g - .023, D, A - C], [g + .023, D, A - C], .019, 8)
                }
        }
        const w = g - .068 * y;
        for (const [M, v] of [
                [1.117, .035],
                [.741, .021]
            ]) {
            const A = y === 1 ? -89.03 : -87.25;
            z0(t, b, [
                [g, M - .153, -79.8],
                [w, M - .153, -79.8],
                [w, M, -79.8],
                [w, 4.42 + M, -87.08],
                [w, 4.42 + M, A],
                [g, 4.42 + M, A]
            ], v, .074, 12), l("chrome", S.chrome, g, 4.42 + M, A, v);
            for (let T = 0; T <= 26; T += 4) i("chrome", S.steel, [g, .17 * T + M - .06, h(T)], [w, .17 * T + M, h(T)], .015, 8)
        }
    }
    n("paint", S.blue, 9.618, 4.42 + .052, -88.08, .14, .112, 1.63);
    const d = Array.from({
        length: 25
    }, (y, g) => {
        const z = 1.37 * (g / 12 - 1);
        return [.741 * Fo(z), .16 + z2 - .741 * tt(z)]
    });
    mo(t, o("plastic", S.sun), [
        [-.77, .093], ...d, [.77, .093]
    ], .106, [9.59, 4.42, -88.08], -R0), n("steel", S.steel, 9.621, 4.42 + .184, -88.08, .128, .071, .534), n("rubber", S.shadow, 9.685, 4.42 + .182, -88.08, .004, .034, .388);
    for (const y of [-88.314, -87.846]) i("chrome", S.chrome, [9.668, 4.42 + .181, y], [9.691, 4.42 + .181, y], .012, 8), n("metal", S.shadow, 9.691, 4.42 + .181, y, .002, .003, .018);
    n("rubber", S.shadow, 9.557, 4.42 + .206, -88.08, .007, .019, .471);
    for (const y of [-88.615, -87.545])
        for (let g = 0; g < 5; g++) {
            const w = y + 88.08 + (g - 2) * .054,
                M = 4.42 + .191 + z2 - Fe(w1 * w1 - w * w);
            i("chrome", S.steel, [9.617, M - .077, y + (g - 2) * .054], [9.617 + .037, M - .077, y + (g - 2) * .054], .012, 8)
        }
    for (const y of [-1, 1]) {
        const g = -88.08 + y * .837;
        z0(t, b, [
            [9.646, 4.42, g],
            [9.646, 4.42 + 1.08, g],
            [9.23, 4.42 + 1.08, g],
            [9.23, 4.42 + .68, g]
        ], .034, .11, 12), l("plastic", S.red, 9.23, 4.42 + .68, g, .04), n("paint", S.white, 9.56, 4.42 + .392, g, .129, .72, .088);
        for (const z of [4.42 + .203, 4.42 + .591]) i("chrome", S.steel, [9.586, z, g], [9.637, z, g], .025, 8);
        for (const z of [4.42 + .741, 4.42 + 1.088]) i("chrome", S.chrome, [9.626, z, g], [9.711, z, g], .028, 10)
    }
    const m = -89.08 + .049;
    z0(t, b, [
        [9.646, 4.42 + .71, m],
        [9.646, 4.42 + 1.117, m],
        [11.263, 4.42 + 1.117, m],
        [11.263, 4.42 + .93, m]
    ], .035, .1, 12);
    for (const [y, g, z, w, M] of [
            [9.646, m, 11.331, m, S.sky],
            [11.331, m, 11.331, -87.08, S.lemon]
        ]) {
        const v = z - y,
            A = w - g;
        for (const T of v ? [0, .5, 1] : [.5, 1]) i("chrome", S.chrome, [y + v * T, 4.42, g + A * T], [y + v * T, 4.42 + 1.115, g + A * T], .031, 12);
        for (const T of [.25, .75]) {
            const j = y + v * T,
                I = g + A * T,
                C = n("iceglass", M, j, 4.42 + .542, I, Math.abs(v * .5 - .038), .873, Math.abs(A * .5 - .038));
            C.material = o("iceglass", M, {
                transparent: !0,
                opacity: .58
            })
        }
    }
}

function B3({
    g: t,
    mat: o,
    rod: n,
    box: i
}) {
    const r = o("pipe", 1929116);
    z0(t, r, [
        [10.72, -.124, -88.803],
        [10.72, 3.728, -88.803],
        [10.72, 3.728, -88.08],
        [9.865, 3.728, -88.08],
        [9.865, 4.228, -88.08]
    ], .069, .145, 14);
    for (const [s, f, e, c] of [
            [0, .057, .147, S.steel],
            [.057, .172, .095, S.blue],
            [.861, .947, .091, S.ivory],
            [1.207, 1.278, .113, S.blue],
            [1.516, 1.58, .113, S.blue],
            [2.25, 2.31, .089, S.ivory],
            [3.32, 3.404, .091, S.ivory]
        ]) n("pipe", c, [10.72, s, -88.803], [10.72, f, -88.803], e, 16);
    for (const s of [.904, 2.28, 3.365]) n("chrome", S.steel, [10.72, s, -88.803 - .117], [10.72, s, -88.803 + .118], .02, 8), i("paint", S.blue, 10.48, s, -88.803 - .115, 1.745, .049, .043);
    n("brass", 13279298, [10.72, 1.279, -88.803], [10.72, 1.515, -88.803], .086, 16), n("steel", S.steel, [10.72, 1.393, -88.803], [10.72, 1.393, -88.803 - .162], .033, 10), i("paint", S.red, 10.72 + .091, 1.393, -88.803 - .167, .249, .031, .023), i("rubber", 9315635, 10.72 + .163, 1.394, -88.803 - .168, .119, .039, .031);
    for (let s = 0; s < 8; s++) {
        const f = w0 * s / 8,
            e = 10.72 + Fo(f) * .121,
            c = -88.803 + tt(f) * .121;
        n("metal", S.steel, [e, .056, c], [e, .077, c], .013, 6)
    }
    for (const s of [2.77, 3.09]) n("paint", S.sky, [10.72, s, -88.803], [10.72, s + .12, -88.803], .071, 16);
    i("pipe", S.blue, 9.778, 4.183, -88.08, .375, .165, .49);
    for (const s of [-88.291, -87.869]) n("metal", S.steel, [9.61, 4.09, s], [9.61, 4.223, s], .044, 10)
}

function W3(t) {
    C3(t), D3(t), X3(t), B3(t), _3(t)
}
const {
    sin: Qe,
    cos: G3,
    sqrt: Y3,
    PI: Bt
} = Math, Io = 20.1, bt = 12.2, Wt = 28, to = -67, d1 = -85, v2 = 3;

function Z3({
    g: t,
    mat: o,
    box: n,
    rod: i
}) {
    n("concrete", S.ivory, 20.5, -.51, -76, 9.25, .25, 12.25);
    const l = [],
        p = [],
        r = [],
        s = [],
        f = [
            [14, 12, 1, 1, S.blue],
            [26, 18, 1, 1, S.teal],
            [38, 14, 1, 1, S.blue],
            [47, 38, -1, 1, S.teal],
            [34, 41, -1, 1, S.blue],
            [20, 36, -1, 1, S.lagoon],
            [22, 59, 1, 1, S.blue],
            [38, 65, 1, 1, S.teal],
            [46, 58, 1, 1, S.blue]
        ];

    function e(x, h) {
        if (x === 0 || h === 0 || x === 60 || h === 80) return S.mint;
        if (x === 1 || h === 1 || x === 59 || h === 79) return S.teal;
        for (const [m, y, g, z, w] of f) {
            const M = (x - m) * g,
                v = (h - y) * z;
            if (M === 2 && v === 1) return S.ink;
            if (M >= -5 && M <= -3 && Math.abs(v) <= -M - 3) return w;
            if (M * M / 12 + v * v / 5 <= 1) return M === -1 ? S.lemon : w;
            if (M === 5 && v === 2 || M === 6 && v === 4) return 8178135
        }
        const d = h + 1.6 * Qe(x * .27 + h * .08);
        return d % 12 < 1.6 ? 12708843 : d % 12 < 3 ? 12970484 : 14284015
    }
    const c = .15,
        a = Math.floor(16 / c),
        u = Math.floor(-82 / c);
    for (let x = 0; x <= 60; x++)
        for (let h = 0; h <= 80; h++) {
            const d = l.length / 3,
                m = new t2(e(x, h));
            for (const [y, g] of [
                    [0, 0],
                    [0, 1],
                    [1, 1],
                    [1, 0]
                ]) {
                const z = Math.min(25, Math.max(16, (a + x + y) * c)),
                    w = Math.min(-70, Math.max(-82, (u + h + g) * c));
                l.push(z, -.38, w), p.push(z - 16, -82 - w), s.push(...m)
            }
            r.push(d, d + 1, d + 2, d, d + 2, d + 3)
        }
    const b = new O1;
    b.setAttribute("position", new T0(l, 3)), b.setAttribute("color", new T0(s, 3)), b.setAttribute("uv", new T0(p, 2)), b.setIndex(r), b.computeVertexNormals(), X1(t, o("poolTile", 16777215), b);
    for (const x of [17.12, 23.88])
        for (const h of [-80.71, -75.1, -71.14]) {
            i("steel", S.steel, [x, -.388, h], [x, -.376, h], .144, 28), i("ceramic", S.white, [x, -.377, h], [x, -.371, h], .122, 28);
            for (let d = -5; d <= 5; d++) n("rubber", S.shadow, x + d * .018, -.371, h, .009, .002, 2 * Y3(.011 - d * d * .018 ** 2));
            for (const d of [-1, 1]) i("chrome", S.chrome, [x + d * .133, -.377, h], [x + d * .133, -.374, h], .007, 8)
        }
}

function F3({
    box: t,
    rod: o
}, n) {
    t("poolTile", 13168111, 0, -.2375, -.108, n, .299, .216), t("mosaic", S.teal, 0, -.13, -.002, n - .006, .053, .008), t("ceramic", S.white, 0, -.044, -.111, n, .088, .222), o("ceramic", S.ivory, [-n / 2, -.019, -.016], [n / 2, -.019, -.016], .02, 10), t("mosaic", S.blue, 0, .001, -.15, n - .002, .003, .052);
    for (const l of [.055, .08]) t("rubber", 12040630, 0, .001, -l, n, .002, .006);
    for (const l of [-n * .35, 0, n * .35]) {
        for (const [p, r, s, f] of [
                [.073, -.005, .011, S.steel],
                [.063, .01, .018, S.white],
                [.037, .017, .024, S.blue],
                [.025, .023, .025, S.ink]
            ]) o("ceramic", f, [l, -.258, r], [l, -.258, s], p, 18);
        for (const p of [-1, 1]) {
            const r = l + p * .05;
            o("chrome", S.chrome, [r, -.258, .017], [r, -.258, .021], .006, 6)
        }
    }
    t("ceramic", S.ink, 0, -.166, -.31, n - .004, .17, .18);
    for (const l of [.225, .396]) t("metal", S.steel, 0, -.039, -l, n - .002, .082, .011);
    for (const l of [.254, .368]) t("rubber", S.shadow, 0, -.036, -l, n, .015, .02);
    const i = n / .03;
    for (let l = 0; l < i; l++) t("plastic", l % 20 === 19 ? 14279910 : S.white, -n * .5 + (l + .5) * .03, -.013, -.31, .024, .027, .161);
    for (const [l, p] of [
            [.476, S.sky],
            [.526, S.blue],
            [.576, S.lemon]
        ]) t("mosaic", p, 0, .001, -l, n + .8, .002, .05)
}

function Q3(t) {
    const {
        box: o,
        rod: n
    } = t, i = (l, p, r, s, f = 16116695) => o("deckTile", f, (l + p) / 2, -.141, (r + s) / 2, p - l, .282, s - r);
    i(bt, 15.6, d1, to), i(25.4, Wt, d1, to), i(15.6, 25.4, d1, -82.4), i(15.6, 25.4, -69.6, to), i(12, bt, -78, -71), Z3(t);
    for (const [l, p, r, s] of [
            [16, -76, Bt / 2, 12],
            [25, -76, -Bt / 2, 12],
            [20.5, -82, 0, 9],
            [20.5, -70, Bt, 9]
        ]) F3(h1(t, l, 0, p, r), s);
    for (const l of [-1, 1])
        for (const p of [-1, 1]) {
            const r = 20.5 + l * 4.5,
                s = -76 + p * 6;
            o("ceramic", S.white, r + l * .11, -.19, s + p * .11, .22, .38, .22), o("mosaic", S.blue, r + l * .15, .001, s + p * .0885, .052, .003, .175), o("mosaic", S.blue, r + l * .0625, .001, s + p * .15, .123, .003, .052), o("plastic", S.paper, r + l * .31, -.033, s + p * .2, .18, .066, .4), o("plastic", S.paper, r + l * .11, -.033, s + p * .31, .22, .066, .18);
            for (let f = 0; f < 5; f++) o("rubber", S.shadow, r + l * (.25 + .03 * f), .001, s + p * .1, .006, .003, .17), o("rubber", S.shadow, r + l * .105, .001, s + p * (.25 + .03 * f), .17, .003, .006);
            n("steel", S.steel, [r + .308 * l, -.005, s + .308 * p], [r + .308 * l, .005, s + .308 * p], .072, 18), o("rubber", S.shadow, r + .308 * l, .005, s + .308 * p, .081, .002, .008);
            for (const [f, e] of [
                    [.476, S.sky],
                    [.526, S.blue],
                    [.576, S.lemon]
                ]) {
                const c = f - .375;
                o("mosaic", e, r + f * l, .001, s + (.4 + c / 2) * p, .05, .002, c), o("mosaic", e, r + (.375 + c / 2) * l, .001, s + f * p, c - .05, .002, .05)
            }
        }
    for (const [l, p, r] of [
            [bt, Wt, d1 + .21],
            [bt, 13, to - .21],
            [15.8, Wt, to - .21]
        ]) o("mosaic", S.teal, (l + p) * .5, .001, r, p - l, .002, .112), o("mosaic", S.lemon, (l + p) * .5, .001, r + Math.sign(-76 - r) * .092, p - l, .002, .046)
}

function te(t, o, n) {
    const {
        g: i,
        box: l,
        rod: p,
        mat: r
    } = t, s = o / 2 - .14, f = 4.34, e = 3.33, c = .49, a = f - e, u = (s * s + a * a) / (2 * a), b = Math.asin(s / u), x = (w, M = 0) => [(u + M) * Qe(w * b), f - u + (u + M) * G3(w * b)], h = (w, M, v, A) => {
        const T = Array.from({
            length: 25
        }, (j, I) => [...x(-1 + 2 * I / 24, M), v]);
        z0(i, r("paint", A), T, w, 0, 8)
    }, d = Array.from({
        length: 25
    }, (w, M) => x(-1 + 2 * M / 24));
    mo(i, r("plaster", S.white), [
        [-s, 4.8], ...d, [s, 4.8]
    ], .235, [0, 0, -.118], 0, 0);
    for (const w of [-1, 1]) l("plaster", S.white, w * (o / 2 - .07), 2.4, -.115, .14, 4.8, .23), l("paint", S.blue, w * (s - .012), (e + c) / 2, -.086, .092, e - c + .062, .118), l("rubber", S.ink, w * (s - .065), (e + c) / 2, -.091, .021, e - c, .07);
    l("wallTile", S.ivory, 0, c / 2, -.115, s * 2, c, .23);
    const m = c + (o === v2 ? .002 : 0);
    l("ceramic", S.teal, 0, m - .035, -.028, o - .197, .077, .326), l("ceramic", S.white, 0, m - .002, .125, o - .201, .022, .041);
    const y = r("glass", 13101553, {
            transparent: !0,
            opacity: .105,
            side: P0
        }),
        g = X1(i, y, new lo(2 * s, e - c), [0, (e + c) / 2, -.113]);
    g.userData.noShadow = !0;
    for (const w of [c + .051, 2.77, e]) l("paint", S.blue, 0, w, -.089, s * 2, .082, .123), l("paint", S.white, 0, w + .016, -.016, s * 2 - .022, .034, .027), l("rubber", S.ink, 0, w - .045, -.12, s * 2 - .012, .019, .062);
    l("paint", S.white, 0, (e + c) / 2, -.082, .071, e - c, .11);
    for (const w of [-1, 1]) {
        l("rubber", S.ink, w * .043, (e + c) / 2, -.099, .02, e - c - .013, .081);
        for (const M of [-.32, .32]) {
            const v = w * s * .49 + M;
            l("steel", S.steel, v, 2.768, .009, .081, .076, .032), p("chrome", S.chrome, [v - .051, 2.799, .023], [v + .051, 2.799, .023], .016, 8)
        }
        l("paint", S.ivory, w * .18, e - .027, .025, .113, .049, .048), p("steel", S.steel, [w * .19, e - .036, .056], [w * .25, e - .103, .125], .013, 8)
    }
    h(.057, -.007, -.087, S.blue), h(.021, .017, -.02, S.white), h(.013, -.071, -.102, S.ink);
    const z = [S.red, S.orange, S.lemon, S.lagoon, S.sky, S.blue];
    for (let w = 0; w < 6; w++) {
        const M = Array.from({
                length: 6
            }, (I, C) => x(-1 + (w + C / 5) / 3)),
            [v, A] = M[0],
            T = new V1([new F0(0, e), ...M.map(I => new F0(...I))]),
            j = X1(i, r("iceglass", z[n % 2 ? 5 - w : w], {
                transparent: !0,
                opacity: .56
            }), new Mn(T), [0, 0, -.115]);
        j.userData.noShadow = !0, w && p("paint", S.ivory, [0, e, -.088], [v, A, -.088], .028, 9)
    }
    p("paint", S.white, [0, e, -.119], [0, e, .006], .135, 24), p("paint", S.sun, [0, e, .006], [0, e, .022], .099, 24)
}

function ne(t, o, n = 4.8) {
    const {
        box: i
    } = t;
    i("plaster", S.white, 0, n * .5, -.116, o, n, .232), i("wallTile", S.paper, 0, .649, .0095, o - .004, 1.302, .033);
    for (const [l, p, r] of [
            [0, .088, S.indigo],
            [.088, .121, S.sky],
            [1.08, 1.122, S.lemon],
            [1.122, 1.23, S.blue],
            [1.23, 1.255, S.sky],
            [1.255, 1.28, S.teal]
        ]) i("mosaic", r, 0, (l + p) * .5, .027, o - .013, p - l, .009);
    i("ceramic", S.ivory, 0, 1.307, .021, o - .009, .033, .047)
}

function R3(t) {
    const {
        box: o,
        block: n
    } = t;
    for (let i = 0; i < 6; i++) te(h1(t, Wt, 0, d1 + (i + .5) * v2, -Bt / 2), v2, i);
    for (let i = 0; i < 3; i++) te(h1(t, 19.9 + (i + .5) * 2.7, 0, d1), 2.7, i);
    ne(h1(t, 16.05, 0, d1), 7.7);
    for (const [i, l] of [
            [bt, 13],
            [15.8, Wt]
        ]) ne(h1(t, (i + l) * .5, 0, to, Bt), l - i), n((i + l) * .5, to + .116, l - i, .232);
    o("plaster", S.white, 14.4, 4.08, to + .116, 2.8, 1.44, .232);
    for (const [i, l] of [
            [d1, -78.04],
            [-70.96, to]
        ]) {
        const p = (i + l) / 2,
            r = l - i;
        o("wallTile", S.ivory, 12.217, .754, p, .046, 1.516, r - .019), o("mosaic", S.blue, 12.239, 1.431, p, .022, .11, r - .016), o("mosaic", S.sun, 12.239, 1.3505, p, .022, .051, r - .016), o("ceramic", S.teal, 12.249, .0625, p, .014, .127, r - .016)
    }
    n(Io, d1 - .09, 15.84, .18), n(28, -76, .19, 18.1)
}
const E0 = t => 6.9 - 2.1 * ((t - Io) / 7.9) ** 2,
    jt = Array.from({
        length: 41
    }, (t, o) => bt + 15.8 * o / 40);

function E3(t) {
    const {
        g: o,
        mat: n,
        box: i,
        rod: l,
        block: p
    } = t;
    for (const s of [d1 - .114, to + .114]) mo(o, n("plaster", S.white), jt.map(f => [f, E0(f)]), .23, [0, 0, s], 0, 0);
    for (let s = 0; s < 40; s++) {
        const f = jt[s],
            e = jt[s + 1],
            c = s >= 18 && s < 22,
            a = [
                [f, E0(f)],
                [e, E0(e)],
                [e, E0(e) + .194],
                [f, E0(f) + .194]
            ];
        if (c) {
            const u = n("iceglass", 13102584, {
                    transparent: !0,
                    opacity: .27
                }),
                b = L0(o, u, 1, 1, (x, h) => {
                    const d = f + x * (e - f);
                    return [
                        [d, E0(d) + .078, d1 - .156 + h * 18.312], x * (e - f), h * 18.312
                    ]
                });
            b.userData.noShadow = !0, i("paint", S.white, f, E0(f) + .039, -76, .039, .151, 18.32)
        } else {
            mo(o, n("plaster", s % 3 ? 16774879 : 16379607), a, 18.47, [0, 0, -76], 0, 0);
            for (let u = 0; u < 3; u++) {
                const b = f + (e - f) * u / 3;
                i("paint", 14405042, b, E0(b) - .012, -76, .021, .027, 18.14)
            }
        }
    }
    for (const s of [-1, 1]) {
        const f = Io + s * .79;
        i("paint", S.ivory, f, E0(f) - .02, -76, .092, .191, 18.36), i("rubber", S.shadow, f - s * .043, E0(f) + .021, -76, .035, .064, 18.34);
        for (const e of [Io + s * 2.36, Io + s * 4.77]) i("wood", 13867881, e, E0(e) - .08, -76, .086, .165, 18.1)
    }
    for (let s = 0; s <= 24; s++) i("paint", S.white, Io, 6.884, d1 + s * .75, 1.62, .079, .041);
    const r = (s, f, e, c, a) => {
        const u = jt.map(x => [x, E0(x) - s]),
            b = [...jt].reverse().map(x => [x, E0(x) - s - f]);
        mo(o, n("wood", a), [...u, ...b], e, [0, 0, c], 0, 0)
    };
    for (let s = 0; s <= 6; s++) {
        const f = d1 + v2 * s + (s === 0 ? .104 : s === 6 ? -.104 : 0);
        r(0, .339, .183, f, 13732946), r(.339, .048, .207, f, 11823678);
        for (const e of [-1, 1]) {
            const c = Io + 7.748 * e;
            i("paint", S.blue, c, 4.421, f, .329, .117, .24);
            for (const a of [4.52, 4.65]) {
                i("metal", S.steel, c, a, f, .295, .073, .214);
                for (const u of [-.077, .077]) l("chrome", S.chrome, [c + u, a, f - .122], [c + u, a, f + .122], .023, 8)
            }
            e < 0 && f > -78.3 && f < -70.8 || (i("wood", 13273172, c, 2.542, f, .246, 3.664, .196), i("wallTile", S.ivory, c, .4085, f, .315, .831, .292), i("paint", S.teal, c, .833, f, .325, .061, .302), i("paint", S.sun, c, .766, f, .322, .042, .298), p(c, f, .318, .288))
        }
    }
    i("wood", 12151865, 12.358, 4.586, -76, .301, .175, 18);
    for (const s of [-1, 1]) {
        const f = Io + s * 6.79;
        l("pipe", 15985623, [f, 4.725, -84.97], [f, 4.725, -67.03], .196, 22);
        for (let e = 0; e <= 11; e++) {
            const c = d1 + .75 + 1.5 * e;
            l("steel", S.steel, [f, 4.725, c - .029], [f, 4.725, c + .029], .204, 22), l("steel", S.steel, [f, 4.908, c], [f, E0(f), c], .013, 7);
            const a = f - s * .198;
            i("paint", S.white, a, 4.712, c + .46, .11, .217, .616), i("grille", S.shadow, a - s * .054, 4.712, c + .46, .012, .16, .59);
            for (let u = -2; u <= 2; u++) i("paint", S.white, a - s * .068, 4.712 + u * .038, c + .46, .026, .008, .588).rotation.z = s * .235
        }
    }
}

function L3(t) {
    const {
        box: o,
        rod: n
    } = t;
    for (const i of [16.2, 24.1])
        for (const l of [-83.5, -77.5, -71.5]) {
            for (const r of [-1, 1]) {
                const s = l + r * .573;
                n("steel", S.steel, [i, 4.64 + .128, s], [i, E0(i) + .003, s], .008, 6), n("paint", S.white, [i, E0(i) - .08, s], [i, E0(i), s], .058, 10), o("paint", S.white, i, 4.64 + .093, s, .1, .132, .113)
            }
            o("paint", S.ivory, i, 4.64 + .105, l, .26, .061, 1.62);
            for (const r of [-1, 1]) o("metal", S.steel, i, 4.64 + .056, l + r * .804, .255, .108, .015);
            for (const r of [-1, 1]) {
                const s = i + r * .067;
                o("paint", S.white, i + r * .134, 4.64 + .065, l, .019, .083, 1.61).rotation.z = r * .18, n("light", 16775389, [s, 4.64, l - .733], [s, 4.64, l + .733], .027, 12);
                for (const f of [-1, 1]) o("ceramic", S.white, s, 4.64 + .015, l + f * .747, .063, .109, .043)
            }
        }
}

function N3(t) {
    Q3(t), R3(t), E3(t), L3(t)
}

function Ba(t, o) {
    const n = An(t, o);
    W3(n), N3(n), V3(n), S3(n), m3(n)
}
const q = (t = 0, o = 0, n = 0) => new U(t, o, n),
    j0 = q(1),
    k = q(0, 1),
    no = q(0, 0, 1),
    N = 2 * Math.PI,
    E = (t, o = 1, n = 0) => q(Math.cos(t) * o, n, Math.sin(t) * o),
    V = (t, o = 0, n = 0, i = 0) => q(o, n, i).add(t),
    O = (t, o, n) => t.clone().addScaledVector(o, n),
    N0 = (t, o, n) => t.clone().lerp(o, n),
    Y0 = (t, o) => o[Math.floor(t() * o.length)],
    xn = (t, o = 0, n = 1) => Math.min(n, Math.max(o, t)),
    g0 = t => t?.isColor ? t : new t2(t),
    Q0 = (t = 0, o = 0, n = 0) => new A2().setFromEuler(new de(o, t, n, "YXZ")),
    nt = (t, o) => g0(t).clone().multiplyScalar(o),
    B1 = (t, o, n = !1) => new g1(t, n).getPoints(o);

function B0(t, o, n = 4) {
    const i = [t[0]];
    for (let l = 1; l < t.length - 1; l++) {
        const p = t[l],
            r = t[l - 1].clone().sub(p),
            s = t[l + 1].clone().sub(p),
            f = Math.min(o, r.length() * .493, s.length() * .493),
            e = O(p, r.normalize(), f),
            c = O(p, s.normalize(), f);
        for (let a = 0; a <= n; a++) {
            const u = a / n;
            i.push(N0(N0(e, p, u), N0(p, c, u), u))
        }
    }
    return i.push(t.at(-1)), i
}

function L2(t) {
    const o = (Math.abs(t.y) > .94 ? j0 : k).clone().cross(t).normalize();
    return [o, t.clone().cross(o).normalize()]
}
class O3 {
    pos = [];
    uv = [];
    colors = [];
    triangles = [];
    normals = [];
    get count() {
        return this.pos.length / 3
    }
    vertex(o, n, i, l, p = 1, r = null) {
        return this.pos.push(o.x, o.y, o.z), this.uv.push(n, i), this.colors.push(l.r * p, l.g * p, l.b * p), r && this.normals.push(this.count - 1, r.x, r.y, r.z), this.count - 1
    }
    strip(o, n, i, l = !1) {
        if (l) {
            const p = o;
            o = n, n = p
        }
        for (let p = 0; p < i; p++, o++, n++) this.triangles.push(o, o + 1, n, n, o + 1, n + 1)
    }
    quad(o, n, i, l, p = 16777215, r = null, s = 1) {
        const f = g0(p),
            [e, c, a, u] = r || [0, 0, o.distanceTo(n), o.distanceTo(l)],
            b = this.vertex(o, e, c, f, s);
        this.vertex(n, a, c, f, s), this.vertex(i, a, u, f, s), this.vertex(l, e, u, f, s), this.triangles.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
    patch(o, n, i, l = 16777215, p = [0, 0, 1, 1], r = !1) {
        const [s, f, e, c] = p, a = typeof l == "function" ? null : g0(l);
        for (let u = 0; u <= n; u++) {
            const b = this.count;
            for (let x = 0; x <= o; x++) {
                const h = x / o,
                    d = u / n,
                    m = a || g0(l(h, d, x, u));
                this.vertex(i(h, d, x, u), s + (e - s) * h, f + (c - f) * d, m)
            }
            u && this.strip(b - o - 1, b, o, r)
        }
    }
    tube(o, n, i, l = 7, p = {}) {
        const {
            caps: r = !1,
            axis: s = null,
            ellipse: f = 1,
            texture: e = 1,
            shade: c = null
        } = p, a = g0(i);
        let u = s?.clone(),
            b = 0;
        const x = this.count,
            h = typeof n == "number" ? n : n[0];
        for (let d = 0; d < o.length; d++) {
            const m = o[d],
                y = d / (o.length - 1),
                g = o[Math.min(d + 1, o.length - 1)].clone().sub(o[Math.max(d - 1, 0)]).normalize();
            (!u || Math.abs(u.dot(g)) > .999) && (u = L2(g)[0]);
            const z = g.clone().cross(u).normalize();
            u = z.clone().cross(g);
            const w = typeof n == "number" ? n : n.length === 2 ? h * (1 - y) + n[1] * y : n[d];
            d && (b += o[d - 1].distanceTo(m));
            const M = this.count;
            for (let v = 0; v <= l; v++) {
                const A = N * v / l,
                    T = Math.cos(A),
                    j = Math.sin(A),
                    I = u.clone().multiplyScalar(T).addScaledVector(z, j / f).normalize(),
                    C = O(m, u, T * w).addScaledVector(z, w * j * f);
                this.vertex(C, h * N * v / l * e, b * e, a, c ? c(y, A, d) : 1, I)
            }
            d && this.strip(M - l - 1, M, l)
        }
        if (r)
            for (const d of [0, 1]) {
                const m = d ? x + (o.length - 1) * (l + 1) : x,
                    y = this.count,
                    g = o[d ? o.length - 1 : 0],
                    [z, w, M] = g.toArray();
                for (let v = 0; v < l; v++) {
                    const A = q().fromArray(this.pos, 3 * (m + v));
                    this.vertex(A, A.x - z + A.y - w, A.z - M + A.y - w, a)
                }
                for (let v = 1; v < l - 1; v++) this.triangles.push(y, y + v + 1 - d, y + v + d)
            }
    }
    rod(o, n, i, l, p = 7, r = !1) {
        this.tube([o, n], i, l, p, {
            caps: r
        })
    }
    lathe(o, n, i, l, p = 12) {
        const [r, s] = L2(n), f = N * Math.max(...i.map(c => c[1]));
        let e = 0;
        for (let c = 0; c < i.length; c++) {
            const [a, u, b = 1] = i[c], x = g0(l), h = this.count;
            c && (e += Math.hypot(a - i[c - 1][0], u - i[c - 1][1]));
            const [d, m] = i[Math.max(c - 1, 0)], [y, g] = i[Math.min(c + 1, i.length - 1)], z = O(o, n, a);
            for (let w = 0; w <= p; w++) {
                const M = N * w / p,
                    v = r.clone().multiplyScalar(Math.cos(M)).addScaledVector(s, Math.sin(M)),
                    A = v.clone().multiplyScalar(y - d).addScaledVector(n, m - g).normalize();
                this.vertex(O(z, v, u), w / p * f, e, x, b, A)
            }
            c && this.strip(h - p - 1, h, p)
        }
    }
    box(o, n, i, l, p, r = 0, s = null) {
        const f = [n * .5, i * .5, l * .5],
            e = g0(p);
        r = Math.min(r, Math.min(...f) * .98);
        const c = r ? 3 : 1;
        for (let a = 0; a < 3; a++)
            for (const u of [-1, 1]) {
                const b = (a + 1) % 3,
                    x = (a + 2) % 3,
                    h = [-f[b], r ? -f[b] + r : f[b], f[b] - r, f[b]],
                    d = [-f[x], r ? -f[x] + r : f[x], f[x] - r, f[x]];
                for (let m = 0; m <= c; m++) {
                    const y = this.count;
                    for (let g = 0; g <= c; g++) {
                        const z = q().setComponent(a, u * f[a]).setComponent(b, h[g]).setComponent(x, d[m]);
                        let w = q().setComponent(a, u);
                        if (r) {
                            const M = q(...f.map((v, A) => xn(z.getComponent(A), -v + r, v - r)));
                            w = z.clone().sub(M).normalize(), z.copy(M).addScaledVector(w, r)
                        }
                        s && (z.applyQuaternion(s), w.applyQuaternion(s)), this.vertex(z.add(o), h[g] + f[b], d[m] + f[x], e, 1, w)
                    }
                    m && this.strip(y - c - 1, y, c, u < 0)
                }
            }
    }
    beam(o, n, i, l, p, r = 0, s = 0) {
        const f = n.clone().sub(o).normalize(),
            [e] = L2(f);
        e.applyAxisAngle(f, s);
        const c = f.clone().cross(e),
            a = new A2().setFromRotationMatrix(new o2().makeBasis(f, e, c));
        this.box(N0(o, n, .5), o.distanceTo(n), i, l, p, r, a)
    }
    ball(o, n, i, l, p, r = 12, s = 8, f = null) {
        const e = typeof p == "function" ? p : null,
            c = e ? null : g0(p);
        for (let a = 0; a <= s; a++) {
            const u = this.count,
                b = a / s,
                x = Math.PI * (b - .5),
                h = Math.cos(x),
                d = Math.sin(x);
            for (let m = 0; m <= r; m++) {
                const y = m / r,
                    g = -N * y,
                    z = Math.cos(g) * h,
                    w = Math.sin(g) * h,
                    M = q(n * z, i * d, l * w),
                    v = q(z / n, d / i, w / l).normalize();
                f && (M.applyQuaternion(f), v.applyQuaternion(f)), this.vertex(M.add(o), y, b, c || g0(e(y, b)), 1, v)
            }
            if (a)
                for (let m = 0; m < r; m++) {
                    const y = u + m,
                        g = y - r - 1;
                    a !== 1 && this.triangles.push(g, g + 1, y), a !== s && this.triangles.push(y, g + 1, y + 1)
                }
        }
    }
    geometry(o, n, i, l) {
        const {
            position: p,
            normal: r,
            uv: s
        } = o.attributes, f = g0(l), e = this.count;
        for (let a = 0; a < p.count; a++) {
            const u = q().fromBufferAttribute(p, a).applyQuaternion(i).add(n),
                b = q().fromBufferAttribute(r, a).applyQuaternion(i);
            this.vertex(u, s.getX(a), s.getY(a), f, 1, b)
        }
        const c = o.index;
        if (c)
            for (let a = 0; a < c.count; a++) this.triangles.push(e + c.getX(a));
        else
            for (let a = 0; a < p.count; a++) this.triangles.push(e + a)
    }
    emit(o, n, i = {}) {
        if (!this.pos.length) return;
        const l = new O1;
        for (const [s, f, e] of [
                ["position", this.pos, 3],
                ["uv", this.uv, 2],
                ["color", this.colors, 3]
            ]) l.setAttribute(s, new T0(f, e));
        l.setIndex(this.triangles), l.computeVertexNormals();
        const p = l.attributes.normal;
        for (let s = 0; s < this.normals.length; s += 4) p.setXYZ(this.normals[s], this.normals[s + 1], this.normals[s + 2], this.normals[s + 3]);
        const r = new n2(l, n);
        return Object.assign(r.userData, i), o.add(r), r
    }
}
const U3 = {
    printed: ["matte", {
        map: "/second/gardens-print.webp",
        size: 1,
        roughness: .5,
        side: 2
    }],
    upholstery: ["towel", {
        side: 2
    }],
    sail: ["fabric", {
        side: 2
    }],
    broadleaf: ["leaf", {
        side: 2
    }],
    shoots: ["leaf", {
        map: "/env/yard/leaves.webp",
        size: 1,
        side: 2,
        alphaTest: .403
    }],
    flower: ["leaf", {
        map: "/second/gardens-beds.webp",
        size: 1,
        side: 2,
        alphaTest: .416
    }],
    plane: ["bark", {
        map: "/env/yard/bark.webp",
        normalMap: "/env/yard/bark-n.webp",
        size: 1.04,
        repeat: !0,
        roughness: .89,
        bump: .74
    }],
    laurel: ["leaf", {
        map: "/second/gardens-laurel.webp",
        size: 1.324,
        repeat: !0,
        roughness: .72,
        side: 2
    }],
    lawn: ["grass", {
        map: "/second/gardens-grass.webp",
        size: 3.2,
        repeat: !0,
        roughness: .97
    }],
    awning: ["vinyl", {
        side: 2
    }],
    grip: ["rubber", {
        side: 2
    }],
    rooftile: ["roof", {
        map: "/env/yard/roofs.webp",
        size: 2.35,
        repeat: !0,
        roughness: .79
    }]
};
class A0 {
    constructor(o, n, i, l = 0, p = 0, r = 0) {
        this.kit = n, this.parent = new st, this.parent.name = i, this.parent.position.set(l, 0, p), this.parent.rotation.y = r, o.add(this.parent), this.parts = new Map
    }
    material(o) {
        return this.parts.has(o) || this.parts.set(o, new O3), this.parts.get(o)
    }
    block(o, n, i, l = 0, p = 0) {
        const r = q(l, 0, p).applyQuaternion(this.parent.quaternion).add(this.parent.position);
        this.kit.block(r.x, r.z, o, n, this.parent.rotation.y, -.2, i)
    }
    complete() {
        for (const [o, n] of this.parts) {
            const [i, l] = U3[o] ?? [o, {}];
            n.emit(this.parent, this.kit.mat(i, 16777215, l))
        }
        this.parts.clear()
    }
}
const H3 = {
    chair: [0, 0, 1024, 213],
    cage: [1024, 0, 1024, 213],
    rescue: [0, 213, 1024, 213],
    beach: [1024, 213, 1024, 213],
    radio: [0, 426, 1024, 218],
    cassette: [0, 644, 512, 309],
    label: [512, 644, 512, 309],
    timetable: [0, 953, 669, 1095],
    book: [669, 953, 652, 1095],
    magazine: [1321, 953, 727, 1095],
    club: [1024, 426, 512, 267],
    cream: [1536, 426, 512, 527],
    towel: [1024, 693, 512, 260]
};

function Re(t) {
    const [o, n, i, l] = H3[t], p = 3;
    return [(o + p) / 2048, 1 - (n + l - p) / 2048, (o + i - p) / 2048, 1 - (n + p) / 2048]
}
const J = 16775915,
    Gt = 16116694,
    W0 = 14961709,
    wt = 16742441,
    eo = 16761651,
    J0 = 1398954,
    M1 = 890775,
    Jt = 7653861,
    E1 = 1389642,
    a0 = 13554639,
    H0 = 15396328,
    Mt = 3487544,
    Yt = 14065765,
    k0 = [-1, 1],
    ee = t => t.clone().negate();

function go(t, o, n, i, l, p, r) {
    const s = (f, e) => O(n, i, f * p).addScaledVector(l, e * r);
    t.material("printed").quad(s(-.5, -.5), s(.5, -.5), s(.5, .5), s(-.5, .5), J, Re(o))
}

function $2(t, o, n, i, l, p, r, s = !0) {
    const f = t.kit.rng(r),
        e = t.material("upholstery"),
        c = new g1(o),
        a = 27,
        u = 26,
        b = c.getLength(),
        x = f() * N,
        h = [];
    for (let g = 0; g <= a; g++) {
        const z = g / a,
            w = c.getPointAt(z),
            M = c.getTangentAt(z),
            v = M.clone().cross(n).normalize();
        h.push({
            center: w,
            n: v,
            dir: M
        })
    }
    const d = (g, z) => {
            const w = z / a,
                {
                    center: M,
                    n: v,
                    dir: A
                } = h[z],
                T = Math.abs(g - .5) * 2,
                j = Math.cos(x + g * 26 + .59 * Math.sin(w * 9)) * .01 + .006 * Math.cos(g * 52 + w * 7.9) + .016 * Math.sin(g * 11 + x + w * 3.3),
                I = Math.pow(Math.abs(w - .5) * 2, 2),
                C = (.24 + I * .71) * j + .002 + .004 * T ** 4;
            return O(M, n, (g - .5) * i * (.97 + .026 * Math.cos(w * 8.6))).addScaledVector(v, C).addScaledVector(A, I * (.011 * Math.sin(g * 8.8 + x) + .0035 * Math.sin(g * 22.2)))
        },
        m = (g, z) => Math.min(g, u - g) === 1 ? nt(z, .83) : z,
        y = (g, z) => {
            const w = Math.min(z, a - z - 1);
            return m(g, w === 1 || w === 3 || w === 4 ? p : l)
        };
    for (let g = 0; g < a; g++) {
        const z = e.count;
        for (const w of [g, g + 1])
            for (let M = 0; M <= u; M++) {
                const v = g0(y(M, g));
                e.vertex(d(M / u, w), M / u * i, w / a * b, v)
            }
        e.strip(z, z + u + 1, u, !0)
    }
    for (const g of [0, 1]) {
        const z = h.map((w, M) => d(g, M));
        e.tube(z, .0029, l, 4)
    }
    for (const g of [0, a]) {
        const z = Array.from({
            length: u + 1
        }, (w, M) => d(M / u, g));
        if (e.tube(z, .0039, l, 4), !!s)
            for (let w = 0; w < 39; w++) {
                const M = d((w + .5) / 39, g),
                    v = O(M, h[g].dir, (g ? 1 : -1) * (.012 + f() * .016)).addScaledVector(n, (f() - .5) * .009);
                v.y -= f() * .011, e.rod(M, v, .00172, w % 4 ? l : p, 3)
            }
    }
}

function J3(t, o, n, i, l = .284, p = .086, r = wt) {
    const s = t.material("vinyl"),
        f = t.material("fabric"),
        e = t.material("rubber"),
        c = (b, x) => O(o, i, x * Math.cos(b)).addScaledVector(k, x * Math.sin(b)),
        a = (b, x, h = p) => O(c(b, l + h * Math.cos(x)), n, h * Math.sin(x)),
        u = (b, x, h) => b + (x - b) * h;
    for (let b = 0; b < 4; b++) {
        let m = function(g) {
            return c(g, l + p + .017)
        };
        const x = b * Math.PI * .5 + .129;
        for (const [g, z, w, M] of [
                [x, x + .331, J, 3],
                [x + .331, x + Math.PI * .5, r, 12]
            ]) s.patch(M, 12, (v, A) => a(u(g, z, v), N * A), w, [0, 0, (z - g) * l, N * p]);
        const h = x + .166,
            d = c(h, l + p + .009);
        e.tube(Array.from({
            length: 9
        }, (g, z) => a(h, N * z / 8, p + .003)), .0043, Gt, 5), f.rod(m(h - .104), m(h + .104), .011, Gt, 7);
        const y = [];
        for (let g = 0; g <= 12; g++) {
            const z = g / 12,
                w = h + Math.PI * .5 * z,
                M = m(w);
            M.y -= .036 * Math.sin(Math.PI * z), M.addScaledVector(n, .022 * Math.sin(z * Math.PI)), M.addScaledVector(i, .028 * Math.sin(Math.PI * z) * Math.cos(w)), y.push(M)
        }
        f.tube(y, .0078, Gt, 6);
        for (const g of k0) {
            const z = O(d, n, -.026),
                w = O(d, n, .026);
            e.rod(z.addScaledVector(k, .009 * g), w.addScaledVector(k, .009 * g), .005, J, 5)
        }
    }
}

function K3(t) {
    const o = t.material("fabric"),
        n = t.material("chrome"),
        i = t.material("rubber"),
        l = q(-.422, 1.482, .218),
        p = [V(l, .009, .014, 0), q(-.43, 1.586, .174), q(-.421, 1.727, .163), q(-.394, 1.822, .151), q(-.372, 1.865, .144), q(-.321, 1.877, .147), q(-.291, 1.828, .169), q(-.302, 1.733, .239), q(-.349, 1.62, .307), q(-.403, 1.536, .255), V(l, .007, .015, .006)];
    o.tube(B1(p, 41), .0032, J0, 6), o.tube(B1(p.map((r, s) => V(r, -.002, .002, s < 6 ? .002 : -.002)), 39), .001, J, 4), n.tube(Array.from({
        length: 15
    }, (r, s) => V(l, 0, .013 + .008 * Math.cos(s * N / 14), .008 * Math.sin(s * N / 14))), .0014, H0, 5), n.lathe(l, j0, [
        [-.012, .002],
        [-.012, .011],
        [-.009, .013],
        [.009, .013],
        [.012, .011],
        [.012, .002]
    ], H0, 16), n.rod(V(l, -.013), V(l, .013), .008, a0, 12, !0), n.box(V(l, 0, -.021, .001), .017, .026, .008, H0, .0016, Q0(0, -.12)), i.box(V(l, -.0095, -.014, .003), .001, .005, .006, Mt), i.box(V(l, 0, -.034, .002), .013, .002, .004, Mt)
}

function k3(t, o) {
    const n = new A0(t, o, "Poste de surveillance · grand bain", -12.388, -79.01, Math.PI * .5),
        i = n.material("chrome"),
        l = n.material("steel"),
        p = n.material("rubber"),
        r = n.material("paint"),
        s = n.material("plastic"),
        f = n.material("wood");
    for (const a of k0) {
        const u = [q(.395 * a, .042, -.701), q(.313 * a, 1.818, -.358), q(.308 * a, 1.849, .193), q(.329 * a, 1.567, .294), q(.4 * a, .042, .474)];
        i.tube(B0(u, .11, 5), .026, H0, 12), s.tube([q(.313 * a, 1.831, -.216), q(.309 * a, 1.848, .111)], .032, W0, 12, {
            caps: !0
        });
        for (const b of [u[0], u[4]]) {
            l.lathe(V(b, 0, -.042), k, [
                [.001, .073],
                [.013, .072],
                [.018, .066],
                [.027, .049],
                [.032, .035],
                [.083, .032],
                [.084, .025]
            ], a0, 14), p.rod(V(b, 0, .035), V(b, 0, .072), .034, Mt, 10);
            for (let x = 0; x < 3; x++) {
                const h = V(b, .056 * Math.cos(N * x / 3), -.028, .056 * Math.sin(N * x / 3));
                i.rod(h, V(h, 0, .009), .0077, H0, 6, !0)
            }
        }
        for (const b of [.347, 1.065, 1.519]) {
            const x = N0(u[0], u[1], (b - .042) / 1.776),
                h = N0(u[4], u[3], (b - .042) / 1.525);
            l.rod(x, h, .015, a0, 8);
            for (const d of [x, h]) i.rod(d, V(d, .033 * a), .0115, H0, 6, !0)
        }
        i.tube(B0([q(.326 * a, 1.339, .331), q(.334 * a, 1.249, .577), q(.334 * a, .901, .44), q(.359 * a, .835, .381)], .057, 4), .017, H0, 8), i.tube(B0([q(.272 * a, 1.522, -.147), q(.268 * a, 1.688, -.208), q(.273 * a, 2.088, -.322), q(0, 2.088, -.322)], .079, 4), .021, H0, 9)
    }
    l.rod(q(.375, .429, .426), q(-.347, 1.509, .309), .0135, a0, 8);
    for (let a = 0; a < 5; a++) {
        const u = .242 + a * .263,
            b = (u - .042) / 1.776,
            x = .395 - .082 * b,
            h = -.701 + .343 * b;
        l.box(q(0, u - .021, h), x * 2 - .019, .024, .138, a0, .005), f.box(q(0, u, h), x * 2 - .036, .022, .149, Yt, .007);
        for (const d of [-.046, 0, .046]) p.box(q(0, u + .011, h + d), x * 2 - .114, .003, .011, E1);
        for (const d of k0) i.rod(q((x - .036) * d, u + .009, h), q((x - .036) * d, u + .014, h), .0084, H0, 7, !0)
    }
    l.box(q(0, 1.23, .443), .684, .05, .288, a0, .012);
    for (let a = 0; a < 5; a++) f.box(q(0, 1.266, .329 + a * .057), .673, .025, .048, Yt, .004);
    l.box(q(0, 1.512, -.028), .654, .044, .515, a0, .018);
    for (let a = 0; a < 8; a++) {
        const u = -.239 + a * .061,
            b = 1.582 + .018 * Math.cos((u + .26) * 11.77);
        s.box(q(0, b, u), .565, .046, .054, W0, .018);
        for (const x of k0) {
            const h = b - .021 - 1.534;
            l.box(q(.221 * x, 1.534 + .5 * h, u), .04, h, .061, a0), i.rod(q(.221 * x, b + .021, u), q(.221 * x, b + .024, u), .0062, H0, 7, !0)
        }
    }
    for (let a = 0; a < 6; a++) {
        const u = 1.712 + a * .061;
        s.box(q(0, u, -.201 - (u - 1.712) * .274), .598 - .023 * Math.abs(a - 2.5), .055, .046, wt, .018, Q0(0, -.267))
    }
    r.box(q(0, 1.821, -.331), .545, .112, .014, W0, .005), go(n, "chair", q(0, 1.821, -.339), ee(j0), k, .533, .108), r.box(q(0, 1.485, .254), .592, .127, .016, W0, .006), go(n, "chair", q(0, 1.485, .263), j0, k, .578, .119), i.rod(q(-.381, 1.292, .15), q(-.526, 1.292, .15), .012, a0), i.rod(q(-.526, 1.292, .15), q(-.526, 1.342, .15), .012, a0), J3(n, q(-.449, 1.087, .15), ee(j0), no, .277, .085, W0), K3(n), $2(n, [q(.418, 1.236, .118), q(.393, 1.529, .103), q(.385, 1.765, .077), q(.348, 1.87, .054), q(.287, 1.882, .051), q(.253, 1.819, .054), q(.218, 1.624, .058)], no, .352, J, J0, 1485);
    const e = q(.442, .048, -.355),
        c = q(.392, 2.802, -.141);
    r.rod(e, c, .018, wt, 9, !0), p.rod(e, N0(e, c, .181), .023, E1, 8, !0), i.tube(B1([c, V(c, 0, .146, .11), V(c, 0, .061, .235), V(c, 0, -.082, .18)], 13), .0115, a0, 7, {
        caps: !0
    });
    for (const a of [.418, 1.51]) {
        const u = N0(e, c, (a - e.y) / (c.y - e.y));
        p.rod(V(u, 0, -.024), V(u, 0, .029), .025, E1, 8), l.rod(u, q(.347, a, -.317), .013, a0, 6)
    }
    n.block(1.047, 1.34, 2.25, -.016, -.065), n.complete()
}

function o4() {
    const t = new V1;
    t.moveTo(-.136, .056).lineTo(-.136, .336), t.bezierCurveTo(-.136, .522, .136, .522, .136, .336), t.lineTo(.136, .056).quadraticCurveTo(.136, 0, .088, .016), t.quadraticCurveTo(0, .045, -.088, .016).quadraticCurveTo(-.136, 0, -.136, .056);
    for (const n of k0) {
        const i = new Zt;
        i.absellipse(.074 * n, .346, .025, .059, 0, N, !1, -.193 * n), t.holes.push(i)
    }
    const o = new zt(t, {
        depth: .027,
        bevelSegments: 1,
        bevelSize: .005,
        bevelThickness: .006,
        curveSegments: 5
    });
    return o.translate(0, 0, -.0135), o
}

function Ee(t, o, n) {
    const i = t.material("steel"),
        l = t.material("rubber"),
        p = Q0(n),
        r = j0.clone().applyQuaternion(p),
        s = (e, c, a) => q(e, c, a).applyQuaternion(p).add(o);
    i.lathe(s(0, .091, 0), k, [
        [0, .019],
        [.024, .019],
        [.027, .041],
        [.043, .041],
        [.046, .028],
        [.072, .028]
    ], a0, 10);
    const f = s(0, .061, .041);
    l.lathe(f, r, [
        [-.017, .021],
        [-.018, .052],
        [-.012, .061],
        [.012, .061],
        [.018, .052],
        [.017, .021]
    ], Mt, 14), i.rod(O(f, r, -.035), O(f, r, .035), .019, a0, 9, !0);
    for (const e of k0) i.beam(s(.026 * e, .055, .049), s(.026 * e, .112, 0), .011, .036, a0)
}

function se(t, o, n, i, l, p) {
    const r = t.material("vinyl"),
        s = t.material("rubber"),
        f = Q0(i, .36 + i * .471, -.314 * i),
        e = (c, a, u) => E(c + .411 * Math.sin(Math.PI * a), u * Math.sin(Math.PI * a), u * Math.cos(Math.PI * a)).applyQuaternion(f).add(o);
    r.ball(o, n, n, n, l, 16, 10, f);
    for (let c = 0; c < 8; c++) {
        const a = c * N / 8;
        c % 3 === 0 && r.patch(3, 10, (u, b) => e(a + N / 8 * u, .022 + b * .956, n + .001), p), s.tube(Array.from({
            length: 11
        }, (u, b) => e(a, .018 + .964 * b / 10, n + 8e-4)), .0016, J, 3)
    }
}

function t4(t, o) {
    const n = new A0(t, o, "École de natation · chariot", -14.91, -72.21, Math.PI * .5),
        i = n.material("paint"),
        l = n.material("steel"),
        p = n.material("foam"),
        r = n.material("rubber"),
        s = 1.579,
        f = .746,
        e = .5 * s,
        c = .5 * f,
        a = (h, d, m) => q(h * e, d, m * c);
    for (const h of k0) {
        for (const d of k0) Ee(n, a(.876 * h, 0, .744 * d), h * d * .418 + h * .77), i.rod(a(h, .184, d), a(h, 1.003, d), .024, M1, 8, !0);
        for (const d of [.178, .24, .971]) i.rod(a(-1, d, h), a(1, d, h), .019, M1, 8, !0), i.rod(a(h, d, -1), a(h, d, 1), .019, M1, 8, !0);
        for (let d = 1; d < 27; d++) {
            const m = d / 13.5 - 1;
            l.rod(a(m, .238, h), a(m, .961, h), .0032, a0, 4)
        }
        for (let d = 1; d < 12; d++) {
            const m = d / 6 - 1;
            l.rod(a(h, .238, m), a(h, .961, m), .0032, a0, 4)
        }
        for (let d = 1; d < 13; d++) {
            const m = .238 + d * .056;
            l.rod(a(-1, m, 1.012 * h), a(1, m, 1.012 * h), .0031, a0, 4), l.rod(a(1.006 * h, m, -1), a(1.006 * h, m, 1), .0031, a0, 4)
        }
        l.tube(B0([a(.977 * h, .929, -.684), a(1.054 * h, 1.052, -.672), a(1.054 * h, 1.052, .672), a(.977 * h, .929, .684)], .064, 4), .0175, a0, 9), r.rod(a(1.054 * h, 1.052, -.437), a(1.054 * h, 1.052, .437), .025, E1, 8, !0)
    }
    r.box(a(0, .205, 0), s, .051, f, E1, .01);
    for (let h = 0; h < 14; h++) i.rod(a(h / 7 - 1, .224, -1), a(h / 7 - 1, .224, 1), .008, M1, 5);
    const u = [M1, J0, eo, W0, Jt, J],
        b = o4();
    for (let h = 0; h < 11; h++) {
        const d = -.394 - h * .031,
            m = Q0(Math.PI * .5, -.209 + h % 3 * .033, h * .009);
        p.geometry(b, q(d, .836, .125), m, u[(h >> 1) % u.length])
    }
    for (let h = 0; h < 6; h++) {
        const d = .296 + h * .091;
        p.box(q(-.522, d, .089), .458, .082, .438, u[h], .017, Q0(.023 * Math.cos(h))), r.box(q(-.508, d, .311), .054, .077, .009, E1)
    }
    for (const [h, d, m, y, g] of [
            [-.661, -.239, 1.64, .077, W0],
            [-.548, -.204, 1.657, .24, J0],
            [-.446, -.247, 1.573, .209, eo],
            [-.589, -.28, 1.604, .099, Jt],
            [-.337, -.213, 1.666, .249, M1],
            [-.71, -.115, 1.633, -.104, wt]
        ]) {
        const z = q(h + y, m, d + .114),
            w = B1([q(h, .252, d), q(h, .82, d), q(h + .31 * y, 1.196, d + .02), z], 8);
        p.tube(w, .041, g, 9, {
            caps: !0
        });
        const M = z.clone().sub(w.at(-2)).normalize();
        r.rod(z, O(z, M, .0018), .013, 3488066, 8, !0)
    }
    const x = o.rng(618559);
    for (let h = 0; h < 3; h++)
        for (let d = 0; d < 4; d++)
            for (let m = 0; m < 3; m++) {
                const y = q(-.102 + d * .218 + m % 2 * .018, .35 + h * .21, -.218 + m * .219);
                d === 3 && m === 1 && h === 2 || (h === 2 && (m === 0 || d === 0 || d === 3) ? se(n, y, .108, x() * N, d % 3 === 0 ? eo : J, d % 3 === 0 ? J0 : W0) : p.ball(y, .108, .107, .108, u[Math.floor(x() * u.length)], 9, 6))
            }
    for (let h = 0; h < 2; h++) se(n, q(.024 + h * .216, .947, -.11), .108, x() * N, J, J0);
    for (const h of k0) {
        const d = q(.452 + h * .123, .956, .134),
            m = Q0(h * .271, -.473, .165 * h);
        p.ball(d, .089, .025, .163, h > 0 ? W0 : J0, 13, 7, m);
        const y = (g, z, w) => q(g, z, w).applyQuaternion(m).add(d);
        r.tube(B0([y(-.067, .006, .013), y(-.054, .053, .013), y(.06, .053, .013), y(.065, .009, .013)], .024), .0115, E1, 6)
    }
    i.box(q(0, .796, .394), .661, .141, .02, J0, .008), go(n, "cage", q(0, .796, .405), j0, k, .648, .132);
    for (const h of [-.305, .305])
        for (const d of [.747, .842]) l.rod(q(h, d, .404), q(h, d, .411), .005, a0, 6, !0);
    $2(n, [q(-.43, .563, .453), q(-.438, .781, .446), q(-.427, .976, .414), q(-.417, 1.011, .371), q(-.41, .971, .329), q(-.403, .825, .312)], j0, .21, eo, W0, 5728, !1), n.block(1.747, .84, 1.315, 0, .029), n.complete()
}

function n4(t, o) {
    const n = new A0(t, o, "Séparateurs · panier roulant", -14.716, -70.608, .317),
        i = n.material("steel"),
        l = n.material("paint"),
        p = n.material("fabric"),
        r = n.material("plastic"),
        s = .384;
    for (let a = 0; a < 4; a++) Ee(n, E(a * N / 4 + .316, .249), .799 * a);
    r.lathe(q(), k, [
        [.146, .001],
        [.146, .331],
        [.167, .389],
        [.21, .385],
        [.208, .001]
    ], M1, 18);
    for (let a = 0; a < 29; a++) {
        const u = a / 29 * N,
            b = E(u, s, .179),
            x = E(u, s + .036, 1.041);
        l.rod(b, x, a % 7 === 0 ? .009 : .004, J, 4)
    }
    for (let a = 0; a < 11; a++) {
        const u = .207 + .083 * a,
            b = Array.from({
                length: 27
            }, (d, m) => E(m * N / 26, .389 + .036 * (u - .207) / .83, u)),
            x = !a || a === 10;
        (x ? i : l).tube(b, x ? .017 : .0042, x ? a0 : J, x ? 8 : 4)
    }
    const f = a => E(a * N, .268 + .044 * Math.sin(a * 7.83), .278 + a * .14 + .019 * Math.cos(17 * a)),
        e = [];
    for (let a = 0; a < 94; a++) {
        const u = a * .061,
            b = f(u),
            x = f(u + .007).sub(f(u - .007)).normalize();
        e.push(b);
        const h = [W0, J, J0, J][Math.floor(a / 8) % 4];
        r.lathe(b, x, [
            [-.044, .025],
            [-.04, .061],
            [.011, .069],
            [.041, .051],
            [.04, .028]
        ], h, 8)
    }
    p.tube(e, .016, Gt, 6);
    const c = e.at(-1);
    p.tube(B1([c, V(c, -.154, .108, .023), q(.011, 1.11, .272), q(.113, 1.067, .431), q(.167, .886, .494), q(.145, .529, .446)], 27), .01, J, 6), i.tube(B1([q(.145, .529, .446), q(.193, .47, .466), q(.161, .412, .46), q(.12, .456, .463)], 11), .008, a0, 7), r.ball(q(0, .799, 0), .174, .252, .183, eo, 12, 8), n.block(.911, .981, 1.19, 0, .04), n.complete()
}

function Le(t, o, n, i = !1) {
    const l = t.material("paper"),
        p = Q0(n),
        r = i ? .224 : .127,
        s = i ? .302 : .202,
        f = i ? .008 : .024,
        e = (a, u, b) => q(a, u, b).applyQuaternion(p).add(o);
    l.box(e(0, f * .5, 0), r, f, s, Gt, .0028, p);
    for (const a of k0) l.box(e(0, a > 0 ? f : .001, 0), r + .002, .0016, s + .002, i ? Jt : Yt, 0, p), l.box(e(a * r * .5, f * .406, 0), .001, .0011, s - .002, Yt, 0, p);
    l.box(e(-r * .5, f * .5, 0), .002, f, s, i ? W0 : Yt, 0, p);
    const c = (a, u) => e((a - .5) * r, f + .0016 + Math.pow(a, 5) * (.012 + .006 * Math.sin(u * 4)), (.5 - u) * s);
    t.material("printed").patch(9, 4, c, J, Re(i ? "magazine" : "book"))
}

function ce(t, o, n = 0) {
    const i = t.material("plastic"),
        l = t.material("rubber"),
        p = Q0(n),
        r = (s, f, e) => q(s, f, e).applyQuaternion(p).add(o);
    i.box(r(0, .068, 0), .068, .134, .042, eo, .018, p), i.ball(r(0, .132, 0), .032, .013, .019, eo, 12, 6, p), l.rod(r(0, .138, 0), r(0, .157, 0), .0165, W0, 12, !0);
    for (let s = 0; s < 15; s++) {
        const f = s / 15 * N,
            e = r(.016 * Math.cos(f), .141, .016 * Math.sin(f));
        l.rod(e, V(e, 0, .014), .0012, wt, 3)
    }
    go(t, "cream", r(0, .083, .0216), j0.clone().applyQuaternion(p), k, .05, .058)
}

function e4(t, o, n, i, l) {
    const p = t.material("foam"),
        r = t.material("rubber");
    for (const s of k0) {
        const f = Q0(n + s * .119),
            e = (b, x, h) => q(b, x, h).applyQuaternion(f).add(o).addScaledVector(j0.clone().applyQuaternion(Q0(n)), .068 * s),
            c = [];
        for (let b = 0; b <= 26; b++) {
            const x = b * N / 26,
                h = Math.sin(x),
                d = Math.cos(x) * (.047 - .008 * h - .008 * Math.exp(-32 * (h - .25) ** 2));
            c.push([d + s * (.014 * h - .007), h * .139])
        }
        const a = p.count;
        for (const [b, x] of [
                [.001, i],
                [.011, i],
                [.012, J],
                [.016, J],
                [.017, i],
                [.023, i]
            ]) {
            const h = p.count;
            for (const [d, m] of c) p.vertex(e(d, b, m), d, m, g0(x));
            h !== a && p.strip(h, h - 27, 26)
        }
        const u = p.vertex(e(0, .023, 0), 0, 0, g0(i));
        for (const [b, x] of c) p.vertex(e(b, .023, x), b, x, g0(i));
        for (let b = 0; b < 26; b++) p.triangles.push(u, u + b + 2, u + b + 1);
        for (const b of k0) {
            const x = e(.034 * b, .022, .034),
                h = B1([x, e(.039 * b, .049, -.015), e(.022 * b, .056, -.057), e(.009 * s, .048, -.092), e(.009 * s, .017, -.092)], 10);
            r.tube(h, .0062, l, 6, {
                ellipse: .71
            })
        }
    }
}

function Ne(t, o, n) {
    const i = t.material("rubber"),
        l = t.material("plastic"),
        p = Q0(n),
        r = (s, f, e) => q(s, f, e).applyQuaternion(p).add(o);
    for (const s of k0) {
        const f = Array.from({
            length: 19
        }, (e, c) => r(.038 * s + .031 * Math.cos(c * N / 18), .009, .022 * Math.sin(c * N / 18)));
        i.tube(f, .006, M1, 7), l.ball(r(.038 * s, .012, 0), .029, .011, .021, E1, 14, 7, p), l.ball(r(.038 * s, .018, 0), .025, .007, .018, J0, 14, 5, p)
    }
    i.tube(B1([r(-.066, .009, .003), r(-.093, .008, -.033), r(-.062, .003, -.08), r(.036, .004, -.128), r(.073, .004, -.093), r(.064, .012, .006)], 22), .004, Jt, 5, {
        ellipse: .44
    }), i.tube(B1([r(-.009, .012, 0), r(0, .016, .005), r(.009, .012, 0)], 6), .004, M1, 5)
}

function Oe(t, o, n, i, l, p, r, s, f = 0, e = !1) {
    const c = new A0(t, o, "Bain de soleil " + f, n, i, l);
    e && (c.parent.position.y = -.079);
    const a = c.material("paint"),
        u = c.material("chrome"),
        b = c.material("rubber"),
        x = c.material("awning"),
        h = e ? .321 : .353,
        d = Math.sin(p),
        m = Math.cos(p),
        y = (M, v) => q(M, h + .013 + d * v, -.267 - m * v),
        g = (M, v) => q(M, h, v),
        z = e ? 5 : 8,
        w = [g(-.326, -.27), g(-.326, .899), g(.326, .899), g(.326, -.27)];
    a.tube(B0(w, .088, 5), .019, J, z), a.tube(B0([y(-.326, 0), y(-.326, .748), y(.326, .748), y(.326, 0)], .093, 5), .019, J, z);
    for (const M of k0) {
        const v = .316 * M;
        a.tube(B0([g(v, .484), q(v, .031, .832), q(v, .031, .694), g(v, .294)], .05), .017, J, z);
        const A = q(v, .066, -.816);
        a.tube(B0([g(v, -.11), A, y(v, .011)], .046), .017, J, z);
        const T = V(A, .033 * M),
            j = j0.clone().multiplyScalar(M);
        b.lathe(T, j, [
            [-.017, .015],
            [-.016, .059],
            [-.007, .066],
            [.014, .064],
            [.019, .05],
            [.02, .022]
        ], Mt, e ? 9 : 13), a.rod(O(T, j, -.022), O(T, j, .024), .023, J, 8, !0), u.rod(T, O(T, j, .027), .009, a0, 6, !0);
        const I = [q(.331 * M, h - .009, -.224), q(.331 * M, h - .011, .21)];
        for (const D of I) u.rod(D, V(D, .019 * M), .015, H0, 6, !0);
        const C = N0(A, g(v, -.11), .163 + p * .154),
            _ = y(.326 * M, .387);
        a.rod(C, _, .012, J, z);
        for (const D of [C, _]) u.rod(D, V(D, .028 * M), .0085, a0, 6, !0);
        a.tube(B0([y(.349 * M, .105), q(.354 * M, h + .187, -.157), q(.354 * M, h + .19, .246), g(.344 * M, .331)], .073, 4), .0125, J, z), b.box(q(.354 * M, h + .198, .061), .046, .026, .354, r, e ? 0 : .009), b.rod(q(v, .03, .723), q(v, .03, .791), .029, E1, 7)
    }
    a.rod(q(-.326, .065, -.81), q(.326, .065, -.81), .016, J, z);
    for (const M of [-.235, .529, .83]) a.rod(g(-.326, M), g(.326, M), .012, J, z);
    for (const M of [!1, !0]) {
        const v = M ? 11 : 17,
            A = M ? .061 : .064;
        for (let T = 0; T < v; T++) {
            const j = T === 1 || T === 2 || T === v - 2 ? s : T % 4 === 0 && f % 2 === 1 ? J : r,
                I = (T + .5) * (A + .004) + (M ? .016 : -.245),
                C = (_, D) => {
                    const G = (_ - .5) * .68,
                        R = (M ? y : g)(G, I + (D - .5) * A),
                        e0 = .016 - .014 * (1 - G * G / .113) - Math.max(0, Math.abs(G) - .306) * .27;
                    return V(R, 0, M ? e0 * m : e0, M ? e0 * d : 0)
                };
            if (x.patch(e ? 3 : 7, 1, C, j, [0, 0, .68, A], !M), !e)
                for (const _ of [0, 1]) {
                    const D = Array.from({
                        length: 5
                    }, (G, R) => C(R / 4, _));
                    x.tube(D, .0029, j, 4)
                }
        }
    }
    if (!e) {
        if (c.block(.744, 1.961, .735, 0, -.045), f === 1 || f === 4 || f === 7) {
            const M = [y(.027, .121), y(.027, .366), y(.027, .692), y(.027, .777)].map(v => V(v, 0, .036, .027));
            M.push(V(y(.027, .774), 0, .017, -.03), V(y(.027, .774), 0, -.17, -.082), V(y(.027, .774), 0, -.386, -.113)), $2(c, M, j0, .482, f === 4 ? Jt : J, f === 4 ? J : f === 7 ? W0 : J0, 787 + f)
        }
        if (f === 2 || f === 6) {
            const M = [q(-.398, h - .19, .528), q(-.36, h, .527), q(-.327, h + .037, .519), q(-.124, h + .021, .51), q(.303, h + .029, .492), q(.36, h + .013, .486), q(.391, h - .266, .48)];
            $2(c, M, no, .466, f === 2 ? eo : W0, f === 2 ? wt : J, 11841 + f, !0)
        }(f === 1 || f === 5) && Le(c, q(.052, h + .016, .425), .12, f === 1), (f === 2 || f === 7) && Ne(c, q(.027, h + .026, .172), .34), (f === 4 || f === 7) && e4(c, q(.141, .001, 1.093), .261, f === 4 ? J0 : E1, f === 4 ? J : W0)
    }
    c.complete()
}

function s4(t, o) {
    const n = t.material("plastic"),
        i = t.material("rubber"),
        l = t.material("chrome"),
        p = (f, e, c) => V(o, f, e, c);
    n.box(p(0, .122, 0), .431, .224, .117, 3682090, .012), i.box(p(0, .122, .057), .416, .206, .014, 1909798, .005);
    for (const f of k0) {
        i.box(p(.154 * f, .009, 0), .052, .017, .089, Mt);
        const e = p(.139 * f, .095, .075);
        l.lathe(e, no, [
            [-.012, .067],
            [.001, .069],
            [.007, .064],
            [.007, .059],
            [0, .057]
        ], 12368300, 24), i.lathe(e, no, [
            [0, .059],
            [.001, .049],
            [-.008, .026],
            [.006, .015],
            [.009, .001]
        ], 2501420, 20);
        for (let c = 0; c < 17; c++) {
            const a = (c - 8) * .0066,
                u = Math.sqrt(.00337 - a * a);
            i.box(V(e, 0, a, .011), u * 2, .0038, .003, 3684665)
        }
        l.rod(p(.134 * f, .217, -.033), p(.134 * f, .277, -.033), .009, a0, 8);
        for (const c of [0, 1]) {
            const a = p((.171 - c * .036) * f, .191, .069);
            l.rod(a, V(a, 0, 0, .013), .0145, a0, 9, !0), i.box(V(a, 0, .007, .015), .002, .01, .002, E1)
        }
    }
    n.box(p(0, .278, -.033), .287, .023, .021, 4271912, .006), n.box(p(0, .087, .071), .122, .094, .01, 5393476, .004), go(t, "cassette", p(0, .094, .077), j0, k, .108, .069), go(t, "radio", p(0, .191, .067), j0, k, .236, .05);
    for (let f = 0; f < 6; f++) {
        const e = (f - 2.5) * .021;
        n.box(p(e, .238, .024), .018, .021, .033, f === 0 ? W0 : f === 5 ? a0 : 7698037)
    }
    const r = p(.144, .237, -.019);
    l.ball(r, .011, .011, .011, H0, 8, 5);
    const s = p(.296, .552, -.066);
    l.rod(r, N0(r, s, .45), .004, H0, 7), l.rod(N0(r, s, .45), s, .0027, H0, 6), l.ball(s, .005, .006, .005, H0, 7, 5)
}

function c4(t) {
    const o = t.material("sail"),
        n = t.material("fabric"),
        i = t.material("vinyl"),
        l = t.material("steel"),
        p = q(1, 0, 0),
        r = q(0, .151, 0),
        s = (c, a) => {
            const u = a * N,
                b = .154 * (.92 + .08 * Math.sin(c * Math.PI)) + .004 * Math.cos(21 * u + c * 5);
            return q((c - .5) * .564, Math.max(.003, .149 + b * Math.sin(u) - .019 * Math.sin(c * Math.PI)), -Math.cos(u) * b)
        };
    o.patch(24, 18, (c, a) => s(a, c), J0, [0, 0, .98, .564]);
    for (const c of [0, 1]) {
        const a = O(r, p, c ? .278 : -.278);
        o.rod(V(a, -.005), V(a, .005), .141, J0, 23, !0), i.tube(Array.from({
            length: 25
        }, (u, b) => s(c, b / 24)), .006, J, 6), i.rod(V(a, -.006), V(a, .006), .115, M1, 20, !0)
    }
    for (const c of [.235, .736]) {
        const a = (u, b) => V(s(c + (u - .5) * .071, b), 0, .005, -.006 * Math.cos(b * N));
        n.patch(1, 21, a, J, [0, 0, .047, .92], !0)
    }
    for (const c of k0) {
        const a = B1([q(-.147, .19, .133 * c), q(-.15, .282, .112 * c), q(-.072, .365, .071 * c), q(.081, .361, .095 * c), q(.149, .278, .112 * c), q(.13, .185, .133 * c)], 18);
        n.tube(a, .013, J, 7, {
            ellipse: .45
        }), i.tube(a.slice(7, 12), .016, W0, 8)
    }
    const f = Array.from({
        length: 23
    }, (c, a) => V(s(a / 22, .25), 0, .004, 0));
    l.tube(f, .0036, a0, 5), l.box(V(f[7], .007, .005, .011), .013, .003, .035, H0, .001), i.box(q(0, .129, .143), .216, .127, .039, 1329050, .014), go(t, "club", q(0, .126, .163), j0, k, .186, .096);
    const e = B1([q(-.281, .199, 0), q(-.376, .057, .091), q(-.332, .023, .228), q(.113, .012, .233), q(.364, .013, .181), q(.324, .132, .096), q(.279, .206, .002)], 28);
    n.tube(e.map(c => q(c.x, Math.max(.019, c.y), c.z)), .019, J0, 8, {
        ellipse: .27
    });
    for (const c of [0, e.length - 1]) l.ball(e[c], .021, .02, .018, a0, 8, 5)
}

function ae(t, o, n, i, l, p) {
    const r = new A0(t, o, p ? "Table du poste radio" : "Guéridon · terrasse", n, i, l),
        s = r.material("paint"),
        f = r.material("plastic"),
        e = .491;
    for (let c = 0; c < 3; c++) {
        const a = (c + .5) * N / 3;
        s.tube(B0([E(a, .266, .011), E(a, .233, .025), E(a, .138, .482)], .071), .0135, J, 7), s.rod(E(a, .198, .196), q(0, .214, 0), .009, J, 6)
    }
    f.lathe(q(), k, [
        [.463, .001],
        [.463, .311],
        [.451, .331],
        [.482, .333],
        [.491, .319],
        [.491, .001]
    ], J, 26), p ? (s4(r, q(-.01, e, -.036)), ce(r, q(.172, e, .133), -.286)) : (Le(r, q(-.082, e, .047), .16), ce(r, q(.153, e, -.167), .24), Ne(r, q(.124, e, .09), -.28)), r.block(.616, .643, .897), r.complete()
}

function a4(t, o) {
    const n = [
        [-14.746, -87.835, .094, .757, M1, J],
        [-13.479, -87.475, -.058, .464, J0, J],
        [-14.683, -84.34, .173, .51, eo, J],
        [-13.409, -84.362, -.032, .841, M1, J],
        [-10.535, -59.677, 3.012, .651, W0, J],
        [-9.365, -59.416, 3.097, .344, eo, J],
        [-7.681, -59.505, 3.405, .821, M1, J]
    ];
    for (const [i, l] of n.entries()) Oe(t, o, ...l, i + 1);
    ae(t, o, -14.296, -86.074, .96, !1), ae(t, o, -8.568, -59.547, 2.98, !0);
    for (const [i, l, p] of [
            [-13.931, -82.788, .61],
            [-6.721, -59.518, 2.638]
        ]) {
        const r = new A0(t, o, "Sac du cercle de natation", i, l, p);
        c4(r), r.block(.639, .38, .42), r.complete()
    }
}

function r4(t, o) {
    k3(t, o), t4(t, o), n4(t, o), a4(t, o)
}
const l0 = -.246,
    l4 = [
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
    ],
    i4 = l4.map(([t, o, n, i, l]) => [t / 1536, 1 - i / 3072, n / 1536, 1 - o / 3072, (n - t) / (i - o), l]),
    f4 = Array.from({
        length: 8
    }, (t, o) => [(o % 4 + .005) / 4, 1 - ((o >> 2) + .997) / 2, (o % 4 + .995) / 4, 1 - ((o >> 2) + .004) / 2, 1, .5]);

function _1(t, o, n, i, l, p, r, s = 1, f = .142, e = !1, c = .47) {
    const [a, u, b, x, h, d] = (e ? f4 : i4)[o], m = E(l), y = m.clone().cross(i);
    if (y.lengthSq() < 1e-6) return;
    y.normalize(), m.copy(i).normalize().cross(y);
    const g = p * h,
        z = g0(r);
    for (let w = 0; w <= s; w++) {
        const M = t.count,
            v = w / s;
        for (let A = 0; A <= s; A++) {
            const T = A / s,
                j = T - d,
                I = O(n, i, v).addScaledVector(m, j * g).addScaledVector(y, f * g * (3.25 * j * j - .31 + .87 * v * v - .77 * j * v));
            t.vertex(I, a + T * (b - a), u + v * (x - u), z, c + (1 - c) * v)
        }
        w && t.strip(M - s - 1, M, s)
    }
}

function p4(t, o, n, i, l) {
    const p = E(n, i, i * .16),
        r = E(n + 1.57, i * .29, -i * .069),
        s = O(o, p, .54),
        f = o.clone().add(p),
        e = O(s, r, -1),
        c = O(s, r, 1);
    s.y += .016;
    const a = g0(l),
        u = t.count;
    for (const [b, x, h, d] of [
            [o, 0, .5, .61],
            [e, .47, 0, .83],
            [s, .55, .5, .91],
            [c, .52, 1, 1],
            [f, 1, .49, 1.12]
        ]) t.vertex(b, x * i, h * i, a, d);
    t.triangles.push(u, u + 1, u + 2, u, u + 2, u + 3, u + 1, u + 4, u + 2, u + 2, u + 4, u + 3)
}

function u4(t, o, n, i, l, p, r, s = 1) {
    const f = t.material("plane"),
        e = t.material("shoots"),
        c = s === 2,
        a = s === 0,
        u = n < -18 && i < -57 && i > -107,
        b = r === "birch",
        x = r === "poplar",
        h = Y0(o, [9803347, 8557665, 10266981, 11187579, 10004584]),
        d = Y0(o, [16776929, 14345399, 16183220, 14741196, 15200196]),
        m = b ? 16775402 : x ? 12627342 : Y0(o, [13282696, 11971745, 12824976, 13484194]),
        y = o() * N,
        g = q(n, l0 - .074, i),
        z = (b ? .013 : x ? .0149 : .0267) * l,
        w = b ? 3 : 1,
        M = (j, I, C, _ = m) => f.tube(j, I, _, C, {
            ellipse: .86 + .24 * o(),
            shade: (D, G) => Math.min(1.13, .53 + .59 * Math.sqrt(D) + .064 * Math.sin(5 * G + y + D * 2) + .053 * Math.cos(11 * G))
        });
    if (!a)
        for (let j = 0; j < (c ? 8 : 4); j++) {
            const I = j * 2.39 + y,
                C = z * (.66 + o() * .83),
                _ = (D, G, R) => g.clone().add(E(I + D, C * G, C * R));
            M([_(0, .29, 2.77), _(.08, .51, 1.6), _(-.05, 1.38, .68), _(-.18, 2.42, .335), _(.24, 3.54, .192), _(.19, 4.24, -.12)], [C * .26, C * .37, C * .39, C * .268, C * .122, C * .035], 6)
        }
    const v = [];
    for (let j = 0; j < w; j++) {
        const I = y + N * j / w,
            C = b ? p * (.27 + o() * .34) : p * (.06 + o() * .14),
            _ = [],
            D = [],
            G = l * (j ? .69 + o() * .29 : .918),
            R = g.clone().add(E(I, b ? z * .69 : 0));
        for (let e0 = 0; e0 <= 17; e0++) {
            const H = e0 / 17,
                p0 = (.103 * Math.sin(H * 10 + y) + .128 * Math.sin(H * 7.72)) * H,
                x0 = R.clone().add(E(I, C * H + p0, G * H)).add(E(I + 1.62, p * H * (.084 * Math.sin(H * 8.01) + .023 * Math.cos(H * 18.6 + y))));
            _.push(x0), D.push(z * (j ? .72 : 1) * (e0 === 0 ? 1.46 : 1 - .945 * Math.pow(H, 1.3)) * (.964 + .076 * o()))
        }
        if (M(_, D, c ? 11 : a ? 5 : 7), v.push(_), !a)
            for (let e0 = 0; e0 < (c ? 8 : 3); e0++) {
                const H = _[1 + Math.floor(o() * 6)],
                    p0 = y + e0 * 2.38,
                    x0 = O(H, E(p0), z * (.85 + o() * .31));
                x0.y += z * (.66 + o() * .63);
                const h0 = x0.clone().sub(H).normalize(),
                    c0 = z * (.12 + o() * .23);
                f.tube([H, x0], [c0, c0 * .72], m, 6, {
                    caps: !0
                }), f.lathe(x0, h0, [
                    [0, c0 * .71],
                    [c0 * .17, c0 * .58],
                    [c0 * .24, c0 * .03]
                ], 9729369, 6)
            }
    }
    const A = a ? 10 : c ? 19 : 14,
        T = x ? 1.55 : p;
    for (let j = 0; j < A; j++) {
        const I = v[j % w],
            C = (j + .48 * o()) / A,
            _ = Math.floor((x ? 2 : 4) + C * (x ? 14 : 12)),
            D = I[_],
            G = (D.y - g.y) / l,
            R = y + j * 2.39997 + .68 * (o() - .5),
            e0 = Math.pow(Math.max(.12, Math.sin(.067 + (G - .116) * 3.58)), x ? .44 : .64),
            H = T * e0 * (.59 + o() * .43),
            p0 = Math.min((l - D.y) * .71, (x ? .345 : .192) * l * (.74 + o() * .71)),
            x0 = (I0, V0, U0) => D.clone().add(E(R + U0, H * I0, p0 * V0)),
            h0 = [D, x0(.21, .247, -.113), x0(.538, .48, .133), x0(.76, .69, .204), x0(1, 1, .106)],
            c0 = z * (.225 + .19 * o()) * (1 - G * .58);
        if (M(h0, [c0, c0 * .84, c0 * .56, c0 * .38, .009], c ? 6 : 4), j === 1 && !x && !b) continue;
        const P1 = a ? 3 : c ? 6 : 4;
        for (let I0 = 0; I0 < P1; I0++) {
            const V0 = h0[I0 === 0 ? 4 : 1 + (I0 - 1) % 3],
                U0 = R + (I0 % 2 ? 1 : -1) * (.49 + o() * 1.13),
                $t = (.24 + .24 * o()) * p * (x ? .72 : 1) * (.92 - .25 * G),
                In = (.24 + o() * .86) * $t,
                Vn = V0.clone().add(E(U0 - .17, $t * .54, In * .34)),
                St = V0.clone().add(E(U0 + .16, $t, In));
            a || M([V0, Vn, St], [c0 * .36, .011, .0037], c ? 4 : 3);
            const ss = u ? c ? 6 : 5 : c ? 7 : 6,
                cs = (u ? .87 : 1) * (x ? .41 : b ? .251 : .289) * p * (a ? 1.44 : 1.034) * (.68 + .46 * o()) * (1 - .18 * G),
                as = nt(d, (.67 + .39 * o()) * (I0 === 0 ? 1.1 : .99));
            for (let o1 = 0; o1 < ss; o1++) {
                const l2 = o1 === 0 ? V0 : o1 % 3 === 0 ? Vn : St,
                    vo = U0 + o1 * 2.4 + o() * .54,
                    qt = cs * (.747 + o() * .51);
                let C2 = E(vo, qt * (.26 + o() * .68), qt * (.34 + .67 * o()));
                (o1 === 1 || b && o1 === 4) && (C2 = E(vo, qt * .52, -qt * .77));
                const rs = l2.clone().addScaledVector(C2, -.126),
                    ls = as.clone().multiplyScalar(o1 === 0 ? .73 : o1 === 2 ? 1.14 : 1),
                    is = o1 % 4 === 0 && !b || o1 === 1 && x ? 8 : 7;
                _1(e, is, rs, C2, vo + 1.57 + (o() - .5) * 1.48, qt * (o1 % 2 ? 1 : -1), ls, c || !a && o1 < 3 ? 2 : 1, .073 + o() * .149, !1, .51)
            }
            if (c && I0 % 3 === 1) {
                const o1 = t.material("broadleaf"),
                    l2 = St.clone().add(E(U0, .309, .137));
                M([St, l2], [.004, .0019], 3);
                for (let vo = 0; vo < 7; vo++) p4(o1, N0(St, l2, vo / 7), U0 + (vo % 2 ? 1 : -1), .065 + o() * .069, h)
            }
        }
    }
    for (const j of v)
        for (let I = 0; I < 11; I++) {
            const C = j[17 - I % 3],
                _ = y + I * 2.399,
                D = .64 + o() * .57;
            _1(e, 7, C, E(_, D * .44, D * .97), _ + 1, D, d, c ? 2 : 1)
        }
}

function b4(t, o) {
    const n = new A0(t, o, "Bois au-delà des courts"),
        i = n.material("shoots"),
        l = o.rng(181201),
        p = q(4, 0, -74);
    for (let r = 0; r < 149; r++) {
        const s = (r + l() * .94) / 149 * N,
            f = 45 + l() * 13,
            e = p.clone().add(E(s, f, l0 - .24));
        if (e.z = -74 + (e.z + 74) * .86, e.x < -24 && (e.x -= 12), e.z > -35) continue;
        e.z > -58 && e.x > 3 && (e.x = Math.max(e.x, 46 + Math.sin(s * 6.37)));
        const c = (.72 + .41 * l()) * (11 + 2.7 * Math.sin(s * 4.3) + 1.4 * Math.cos(s * 8.8)),
            a = r % 5 === 0 ? 0 : 1 + r % 2,
            u = Y0(l, [12441519, 14804905, 12636079, 14608063, 13887425]);
        _1(i, a, e, q((l() - .5) * 1.67, c, (l() - .5) * 1.53), s + 1.48 + (l() - .5) * .8, c * (l() > .5 ? 1 : -1) * (.813 + .54 * l()), u, 2, .119, !1, .63)
    }
    n.complete()
}

function x4(t, o) {
    const n = [
        ["Terrasse ouest", [
            [-21.61, -61.61, 7.44, 2.89, "birch", 2],
            [-24.84, -73.93, 8.48, 3.52, "plane", 2],
            [-22.73, -86.03, 9.08, 3.29, "plane", 2],
            [-20.96, -94.51, 7.04, 2.392, "birch", 2],
            [-31.19, -61.36, 8.24, 3.34, "plane", 1],
            [-34.26, -82.59, 8.47, 3.13, "plane", 1],
            [-35.627, -99.02, 8.43, 3.17, "plane", 1],
            [-41.45, -64.918, 8.38, 1.87, "poplar", 0],
            [-41.82, -67.644, 9.37, 1.6, "poplar", 0],
            [-41.35, -70.609, 9.221, 1.71, "poplar", 0],
            [-40.98, -93.59, 8.11, 4.03, "plane", 0],
            [-42.34, -100, 10.18, 2.21, "poplar", 0],
            [-42.12, -103.7, 10.26, 1.97, "poplar", 0]
        ]],
        ["Parvis nord", [
            [-13.84, -104.429, 9.13, 3.53, "plane", 2],
            [-3.974, -102.32, 7.941, 2.83, "birch", 2],
            [7.871, -104.468, 9.536, 4.13, "plane", 2],
            [16.29, -98.208, 8.289, 3.87, "plane", 1],
            [-24.18, -110.936, 10.726, 3.42, "plane", 1],
            [-6.43, -113.878, 9.51, 3.78, "plane", 0],
            [7.136, -116.29, 11.628, 3.57, "plane", 0],
            [22.183, -113.063, 10.287, 3.79, "plane", 0],
            [24.71, -101.36, 9.743, 3.603, "plane", 1],
            [31.79, -106.14, 10.19, 3.491, "plane", 0]
        ]],
        ["Square de la pataugeoire", [
            [22.321, -91.414, 8.21, 3.024, "birch", 2],
            [31.441, -88.314, 8.17, 3.063, "plane", 1],
            [34.18, -78.445, 8.375, 3.362, "plane", 2],
            [32.313, -69.87, 6.661, 2.52, "birch", 2],
            [41.272, -90.231, 10.557, 3.121, "plane", 0],
            [40.536, -81.44, 9.31, 3.2, "plane", 1],
            [43.287, -72.344, 10.04, 3.01, "plane", 1],
            [42.371, -65.172, 9.287, 3.65, "plane", 0]
        ]],
        ["Jardin des douches", [
            [-14.268, -53.527, 6.974, 2.573, "birch", 2],
            [-17.621, -45.671, 8.913, 3.372, "plane", 2],
            [-21.782, -51.957, 11.28, 1.873, "poplar", 1],
            [-22.643, -48.235, 10.624, 1.74, "poplar", 1],
            [-24.04, -41.967, 9.48, 3.126, "plane", 0],
            [-15.04, -36.11, 7.42, 3.046, "plane", 0]
        ]]
    ];
    for (const [i, [l, p]] of n.entries()) {
        const r = new A0(t, o, l);
        for (const [s, f] of p.entries()) u4(r, o.rng(113127 + i * 5873 + s * 37), ...f);
        r.complete()
    }
    b4(t, o), h4(t, o)
}

function h4(t, o) {
    const n = new A0(t, o, "Parc des Ormes · coteaux"),
        i = n.material("lawn"),
        l = n.material("shoots"),
        p = n.material("flower"),
        r = o.rng(19860824),
        s = [
            [-69, -143],
            [69, -143],
            [69, -26],
            [-69, -26]
        ],
        f = u => {
            const b = Math.max(0, Math.min(1, (45.5 - Math.abs(u + 1.5)) / 22));
            return 59 * b * b * (3 - 2 * b)
        },
        e = g0(11520412),
        c = (u, b) => 4.64 + .96 * Math.cos(u * .17 + b * .37) + .46 * Math.cos(b * .13 + u * .43) + 1.03 * Math.sin(u * .071 + b * .064),
        a = [16248531, 15265226, 14412502, 15922654, 13753782];
    for (let u = 0; u < 4; u++) {
        const b = s[u],
            x = s[(u + 1) % 4],
            h = E(Math.PI * (u - 1) / 2),
            d = Math.hypot(x[0] - b[0], x[1] - b[1]),
            m = Math.atan2(x[1] - b[1], x[0] - b[0]),
            y = (z, w) => {
                const M = b[0] + z * (x[0] - b[0]),
                    v = b[1] + z * (x[1] - b[1]),
                    A = l0 - .068 + c(M, v) * (.5 - .5 * Math.cos(w * 3.48)),
                    T = M * (1 + 15 * w / 69),
                    j = u === 2 ? f(T) : 0;
                return q(T, A, v + 15 * w * (v + 84.5) / 58.5 + j)
            },
            g = Math.ceil(d / 1.53);
        for (let z = 0; z <= 7; z++) {
            const w = z / 7,
                M = i.count;
            for (let v = 0; v <= g; v++) {
                const A = y(v / g, w);
                i.vertex(A, A.x, -A.z, e, .71 + .29 * w + .089 * r())
            }
            z && i.strip(M - g - 1, M, g)
        }
        for (let z = 0; z < d * 1.83; z++) {
            const w = .097 + .75 * r(),
                M = y((z + r()) / (d * 1.83), w);
            M.y -= .4;
            const v = (.54 + .81 * r()) * (5.2 + 1.91 * Math.sin(z / 29) + 1.456 * w),
                A = m + (r() - .5) * 1.23,
                T = v * (r() - .5 < 0 ? 1 : -1) * (.953 + .477 * r()),
                j = q(r() - .5, v, r() - .5),
                I = r() < .17 ? 0 : 1 + z % 2;
            if (_1(l, I, M, j, A, T, Y0(r, a), 1, .039, !1, .69), z % 2) continue;
            const C = y(z / (d * 1.83), .09 + .117 * r());
            C.y -= .269;
            const _ = 1.97 + 1.75 * r();
            _1(p, 4, C, O(q(0, _, 0), h, -.28), A, _ * (1.17 + .32 * r()), 12766897, 1, .049, !0, .51)
        }
    }
    n.complete()
}
const c1 = 16775915,
    a1 = 15128509,
    d4 = 15097143,
    N2 = 12021582,
    m4 = 2452880,
    y4 = 3961439,
    re = 7964292,
    bo = 3422518,
    et = 7762788,
    ro = [-1, 1],
    g4 = [3241321, 6913923, 7689543, 6648901, 5008504, 9532771];

function Ue(t, o, n, i, l, p, r) {
    const s = t.material("rooftile"),
        f = t.material("plaster"),
        e = t.material("wood"),
        c = t.material("steel"),
        a = q(0, l + p, -i * .5),
        u = n * .5 + .416;
    for (const m of ro) {
        const y = q(0, l, -i * .5 + m * (.5 * i + .386)),
            g = V(y, -u * m),
            z = V(y, u * m),
            w = V(a, u * m),
            M = V(a, -u * m);
        s.quad(g, z, w, M, 16770758, [0, 0, n + .82, .52 * g.distanceTo(M)]), e.box(V(y, 0, -.074), n + .84, .173, .123, 8545100), c.rod(V(g, 0, -.033, .074 * m), V(z, 0, -.033, .074 * m), .079, et, 6);
        const v = u * m;
        for (const j of ro) {
            const I = q(v, l, -i * .5 + (i * .5 + .404) * j);
            e.beam(I, V(a, v), .133, .158, 8608576);
            const C = V(I, 0, .043);
            f.rod(C, V(a, v, .043), .068, N2, 6)
        }
        const A = f.count,
            T = g0(r);
        for (const j of [q(m * n * .5, l - .009, -i * .5 + m * (i * .5 + .32)), q(m * n * .5, l - .009, -i * .5 - m * (i * .5 + .32)), q(m * n * .5, l + p - .041, -i * .5)]) f.vertex(j, j.z, j.y, T);
        f.triangles.push(A, A + 1, A + 2)
    }
    f.rod(V(a, -u), V(a, u), .094, N2, 8);
    const b = V(a, -n * .336, -.284, .362);
    f.box(b, .71, 2.426, .642, r), f.box(V(b, 0, 1.193), .797, .119, .731, a1);
    for (const m of ro) {
        const y = V(b, m * .171, 1.25);
        f.lathe(y, k, [
            [0, .127],
            [.34, .116],
            [.418, .132],
            [.432, .079],
            [.376, .071, .32]
        ], N2, 7)
    }
    if (o() > .36) return;
    const x = V(a, n * .217, -.773, -1.727);
    c.rod(x, V(x, 0, 2.841), .026, bo, 5);
    const h = V(x, -.831, 2.77),
        d = V(x, 1.326, 2.82, -.206);
    c.rod(h, d, .021, re, 4);
    for (let m = 0; m < 7; m++) {
        const y = N0(h, d, m / 7),
            g = 1.09 - .75 * m / 7;
        c.rod(V(y, 0, .069, -g), V(y, 0, -.069, g), .013, re, 4)
    }
}

function w4(t, o, n, i) {
    const l = t.material("flower"),
        p = t.material("ceramic"),
        r = i * .468;
    p.box(n, r * 2, .193, .227, Y0(o, [11626308, 13867116, 8547665])), p.box(V(n, 0, .079), r * 2 + .047, .054, .269, 11760716);
    for (let s = 0; s < 8; s++) {
        const f = V(n, r * (s / 4 - 1), .065, (o() - .5) * .11),
            e = o() > .59 ? 1 : -1;
        _1(l, s % 3 ? 0 : 4, f, q(o() * .091, e * .351, .16), .14, .42, 15327182, 1, .05, !0, .46)
    }
}

function W1(t, o, n, i, l, p, r, s, f, e = !0, c = !1) {
    const a = new A0(t, o, "Rue du stade · immeuble à persiennes", n, i, l),
        u = o.rng(f),
        b = a.material("plaster"),
        x = a.material("concrete"),
        h = a.material("paint"),
        d = a.material("wood"),
        m = a.material("plastic"),
        y = a.material("steel"),
        g = Y0(u, g4),
        z = 2.61 + .56 * u(),
        w = z * p,
        M = 6.9 + 1.58 * u(),
        v = r * 2.983 + .523;
    a.parent.position.y = l0, b.box(q(0, v * .5, -M * .5 - .158), w, v, M - .326, s), b.box(q(0, v - .157, -.103), w + .19, .284, .297, a1), b.box(q(0, .239, -.104), w, .473, .256, 12627350);
    for (const A of ro) {
        const T = A * w * .5;
        x.box(q(T, v * .5, -.116), .29, v, .338, 14141619);
        const j = q(T - A * .253, .169, .103);
        y.rod(j, V(j, 0, v - .337), .063, et, 7), y.rod(V(j, 0, v - .337), V(j, 0, v - .187, .328), .067, et, 7)
    }
    for (let A = 0; A < r; A++) {
        const T = 2.983 * A,
            j = T + .917,
            I = 1.693,
            C = j + I;
        b.box(q(0, T + (j - T) * .5, -.131), w, j - T, .302, s), b.box(q(0, C + (2.983 + T - C) * .5, -.131), w, 2.983 + T - C, .302, s), A > 0 && x.box(q(0, T, -.011), w + .07, .087, .241, a1);
        for (let _ = 0; _ < p; _++) {
            const D = (_ + .5 - p * .5) * z,
                G = 1.162,
                R = q(D, j, 0);
            for (const H of ro) b.box(V(R, (z + G) * .25 * H, I * .5, -.131), (z - G) * .5, I, .302, s), d.box(V(R, G * .499 * H, I * .5, -.112), .084, I, .144, c1);
            if (!A && _ === Math.floor((p - 1) / 2)) {
                z4(a, D, g);
                continue
            }
            const e0 = Y0(u, [4739930, 9082009, 3950412, 6908774]);
            if (m.box(V(R, 0, I * .5, -.178), G, I, .122, e0), d.box(V(R, 0, I * .5, -.089), .078, I, .083, a1), d.box(V(R, 0, I * .692, -.089), G, .054, .083, a1), x.box(V(R, 0, -.052), G + .221, .113, .391, c1), x.box(V(R, 0, I + .053), G + .178, .123, .23, a1), e) {
                const H = u() < .17 ? .02 : 2.85 + u() * .265;
                for (const p0 of ro) {
                    const x0 = V(R, G * .54 * p0, .834, .11),
                        h0 = H < 1 ? H + u() * .16 : H - u() * .36,
                        c0 = Q0(p0 * h0),
                        P1 = (V0, U0, $t) => q(-.28004199999999996 * p0, U0, $t).applyQuaternion(c0).add(x0);
                    d.box(P1(G * .241, 0, 0), G * .482, I, .061, g, 0, c0);
                    for (const V0 of [-.664, .664]) d.box(P1(G * .241, V0, .046), G * .482, .105, .044, nt(g, .76), 0, c0);
                    const I0 = h0 > 1 ? -.036 : .036;
                    for (const V0 of [-.492, -.218, .056, .33, .604]) d.box(P1(G * .241, V0, I0), G * .408, .034, .023, nt(g, V0 > .3 ? .77 : .53), 0, c0)
                }
            } else if (u() < .7) {
                const H = I * (.12 + u() * .74);
                h.box(V(R, 0, I - H * .5, .014), G, H, .073, 12893869), h.box(V(R, 0, I - H, .034), G, .077, .136, 10393996)
            }
            if (A > 0 && _ !== 1) {
                y.rod(V(R, -.717, .638, .25), V(R, .717, .638, .25), .027, bo, 5);
                for (let H = 0; H < 8; H++) {
                    const p0 = V(R, (H - 3.5) * .174, -.062, .249);
                    y.rod(p0, V(p0, 0, .701), .0165, bo, 4)
                }
            }(_ + A) % 3 === 1 && u() < .86 && w4(a, u, V(R, 0, .031, .308), G)
        }
    }
    Ue(a, u, w, M, v, 1.252 + .74 * u(), s), c && v4(a, v, s), [4792, 6493, 1589, 7128, 8293, 93582].includes(f) && $4(a, w, p, z), a.complete()
}

function O2(t, o, n, i, l, p, r, s) {
    const f = new A0(t, o, "Pavillon du stade", n, i, l),
        e = o.rng(s),
        c = f.material("plaster"),
        a = f.material("plastic"),
        u = f.material("paint"),
        b = f.material("sail"),
        x = f.material("mosaic"),
        h = f.material("concrete"),
        d = p * 3.13;
    f.parent.position.y = l0, c.box(q(0, 1.66, -3.39), d, 3.349, 5.971, 14927253), h.box(q(0, .102, -2.116), d + .662, .204, 8.157, a1), u.box(q(0, 3.164, .632), d + .475, .316, 2.682, r), u.box(q(0, 3.023, .71), d + .638, .063, 2.839, c1);
    for (let m = 0; m <= p; m++) {
        const y = (m - p * .5) * 3.13;
        if (h.box(q(y, 1.57, 1.648), .194, 3.14, .264, c1), h.box(q(y, .271, 1.648), .314, .542, .374, a1), x.box(q(y, 1.015, 1.648), .208, .394, .276, r), m === p) break;
        const g = q(y + 1.565, .304, -.354);
        a.box(V(g, 0, 1.174), 2.745, 2.279, .104, Y0(e, [4278604, 5726817, 4609877]));
        for (const z of [-1, -.28, .28, 1]) u.box(V(g, z * 1.336, 1.143, .087), .065, 2.28, .064, c1);
        if (u.box(V(g, 0, 1.769, .087), 2.697, .047, .064, c1), m % 3 !== 1) {
            const z = .41 + e() * .801;
            for (let w = 0; w < 12; w++) {
                const M = y + .124 + 2.882 * w / 12,
                    v = M + 2.882 / 12,
                    A = w % 2 ? c1 : r,
                    T = (C, _) => q(C, 3.024 - _ * z, 1.932 + .287 * _),
                    j = T(M, 1),
                    I = T(v, 1);
                b.quad(j, I, T(v, 0), T(M, 0), A), b.quad(V(j, 0, -.091), V(I, 0, -.091), I, j, A)
            }
        }
    }
    u.box(q(0, 3.369, 2.132), 3.39, .716, .116, r), go(f, "beach", q(0, 3.369, 2.193), j0, k, 3.298, .683), Ue(f, e, d, 6.41, 3.313, 1.183, 14927253), f.complete()
}

function p2(t, o, n, i, l, p, r, s, f) {
    const e = new A0(t, o, "Loggias · quartier du parc", n, i, l),
        c = o.rng(f);
    e.parent.position.y = l0;
    const a = e.material("concrete"),
        u = e.material("paint"),
        b = e.material("plastic"),
        x = 2.797,
        h = p * x,
        d = Math.floor(r / 3.47);
    a.box(q(0, h * .5, -4.699), r, h, 8.63, 15129532), a.box(q(-r * .241, h + .453, -4.753), 4.116, 1.816, 4.27, 14605257), a.box(q(0, h - .071, -4.442), r + .38, .377, 9.824, a1);
    for (let m = 0; m < p; m++) {
        const y = m * x;
        a.box(q(0, y, -.056), r + .212, .196, 1.877, c1);
        for (let g = 0; g < d; g++) {
            const z = r / d * (g + .5 - d * .5),
                w = q(z, y, .211);
            b.box(V(w, 0, 1.319, -.572), r / d - .52, 2.335, .126, Y0(c, [9541263, 6579813, 5397344])), u.box(V(w, 0, 1.318, -.427), .095, 2.471, .118, c1), (m + 2 * g + f) % 4 === 0 && u.box(V(w, 0, 2.058, .064), r / d, 1.532, .093, s, 0, Q0(0, -.419)), a.box(V(w, 0, .467, .441), r / d - .061, .782, .121, (g + m) % 3 ? 14998986 : s), g % 3 === 0 && a.box(V(w, -r / d * .5, 1.391, .036), .183, x, 1.422, c1)
        }
        u.box(q(0, y + 1.048, .651), r, .052, .072, 4870224)
    }
    e.complete()
}

function M4(t, o) {
    W1(t, o, -45.212, -65.402, 1.482, 4, 2, 15255961, 93582), W1(t, o, -46.593, -80.528, 1.641, 5, 2, 15122068, 7293), W1(t, o, -48.75, -98.38, 1.439, 5, 3, 15129537, 4792, !1), W1(t, o, -29.211, -117.924, .227, 4, 3, 14595466, 8632), W1(t, o, 15.284, -118.19, -.128, 5, 2, 16047534, 2836), W1(t, o, 27.866, -105.62, -.241, 4, 2, 15390898, 6493), W1(t, o, 50.825, -81.617, -1.683, 5, 3, 15324581, 8713, !1), W1(t, o, 46.79, -64.471, -1.766, 4, 2, 15781265, 4653), W1(t, o, -43.27, -126.8, .423, 5, 2, 14137741, 7128, !1, !0), W1(t, o, 50.345, -117.13, -.613, 5, 3, 15324091, 1589), W1(t, o, -57.367, -41.37, 2.374, 6, 2, 15655361, 8293), O2(t, o, -38.503, -78.588, 1.559, 4, y4, 8372), O2(t, o, -1.412, -116.621, .136, 5, m4, 731), O2(t, o, 42.784, -76.962, -1.553, 3, d4, 4159), p2(t, o, -58.163, -70.883, 1.657, 4, 20.992, 14851437, 7615), p2(t, o, -10.387, -130.151, .297, 5, 22.991, 14853970, 8169), p2(t, o, 26.443, -124.684, -.28, 7, 30.28, 5869459, 4716), p2(t, o, 59.716, -92.414, -1.769, 5, 26.77, 10251851, 7158)
}

function z4(t, o, n) {
    const i = t.material("wood"),
        l = t.material("concrete"),
        p = t.material("steel"),
        r = t.material("plastic"),
        s = 6121579,
        f = nt(n, .46),
        e = (c, a, u) => q(o + c, a, u);
    i.box(e(0, 1.32, .132), 1.324, 2.63, .127, f), l.box(e(0, .067, .412), 1.68, .147, .905, 11971744), l.box(e(0, .191, .29), 1.573, .126, .607, 14076344);
    for (const c of ro) {
        const a = c * .631;
        l.box(e(a, 1.406, .147), .176, 2.51, .255, a1), l.box(e(a, .366, .18), .217, .284, .293, 12627350), l.box(e(a, 2.528, .193), .216, .205, .251, c1), p.rod(e(a, 2.46, .262), e(a, 2.687, .893), .024, s, 5), i.box(e(.27 * c, .632, .192), .419, .583, .074, n), r.box(e(.27 * c, 1.523, .19), .408, 1.068, .067, 5858662), i.box(e(.27 * c, 1.652, .232), .411, .047, .061, f), r.box(e(.27 * c, 2.384, .186), .437, .292, .053, 6646383)
    }
    i.box(e(0, 2.161, .214), 1.109, .091, .087, f), p.rod(e(.306, 1.107, .277), e(.453, 1.107, .276), .023, 14333294, 6), l.box(e(0, 2.657, .207), 1.699, .146, .384, c1), p.box(e(0, 2.747, .677), 1.917, .087, 1.198, s, 0, Q0(0, .103)), p.box(e(0, 2.692, 1.257), 2.013, .129, .11, et)
}

function v4(t, o, n) {
    const i = t.material("concrete"),
        l = t.material("steel"),
        p = t.material("paint"),
        r = t.material("wood"),
        s = 5662841,
        f = 13210435,
        e = (u, b = 0) => q(0, o + u, b - 1.153);
    i.box(e(1.43), 3.29, 4.394, 3.126, n), i.box(e(.323), 3.495, .177, 3.344, a1), i.box(e(3.553), 3.47, .278, 3.38, a1), i.box(e(3.773), 3.694, .176, 3.613, c1);
    for (let u = 0; u < 4; u++) {
        const b = u * N / 4,
            x = Math.cos(b),
            h = Math.sin(b),
            d = q(h, 0, x),
            m = q(x, 0, -h),
            y = (M, v, A) => O(O(e(v), d, A), m, M),
            g = u % 2 ? 1.645 : 1.563;
        for (const M of ro) i.box(y(1.484 * M, 1.878, g), .139, 3.107, .167, a1, 0, Q0(b));
        const z = M => y(0, 1.92, g + M);
        i.rod(z(-.012), z(.114), 1.137, a1, 24, !0), l.rod(z(.088), z(.159), .998, 4605761, 24, !0), i.rod(z(.141), z(.177), .928, c1, 24, !0);
        const w = (M, v, A = .22) => O(V(z(A), 0, Math.cos(M) * v), m, Math.sin(M) * v);
        for (let M = 0; M < 12; M++) r.rod(w(M * N / 12, .705), w(M * N / 12, .862), .041, bo, 5);
        for (const [M, v, A, T] of [
                [43200, .224, .587, .061],
                [3600, .249, .823, .047]
            ]) {
            const j = new A0(t.parent, t.kit, "Cadran du quartier");
            j.parent.position.copy(z(v)), j.material("wood").rod(q(0, -.142), q(0, A), T, bo, 6, !0), j.complete();
            const I = C => j.parent.rotation.set(0, b, -N * ((19 * 3600 + 2100 + C) % M) / M, "YXZ");
            I(0), t.kit.dynamic?.(j.parent, I)
        }
        l.rod(z(.17), z(.273), .102, f, 9, !0);
        for (const M of ro) l.rod(y(1.788 * M, 3.913, 1.793), y(.89 * M, 5.291, .89), .044, et, 6);
        for (const M of [-.63, -.31, 0, .31, .63]) l.rod(y(1.8 * M, 3.906, 1.79), y(.89 * M, 5.318, .887), .019, et, 5)
    }
    const c = p.count,
        a = [
            [3.844, 1.937],
            [4.093, 1.651],
            [5.234, .897],
            [5.34, .961],
            [5.454, .838],
            [5.483, .424],
            [6.032, .417],
            [6.084, .517],
            [6.339, .321],
            [7.218, .033]
        ];
    for (let u = 0; u < a.length; u++) {
        const [b, x] = a[u], h = g0(u === 5 || u === 6 ? bo : s);
        for (const [d, m] of [
                [-1, 1],
                [1, 1],
                [1, -1],
                [-1, -1],
                [-1, 1]
            ]) p.vertex(q(d * x, o + b, m * x - 1.153), d * x, b, h);
        u && p.strip(c + 5 * (u - 1), c + 5 * u, 4)
    }
    l.rod(e(7.166), e(7.991), .036, f, 8), l.ball(e(7.271), .147, .14, .147, f, 11, 6), l.rod(V(e(7.753), -.473), V(e(7.753), .467), .025, bo, 5), l.box(V(e(7.769), -.395), .252, .218, .048, f)
}

function $4(t, o, n, i) {
    const l = t.material("concrete"),
        p = t.material("steel"),
        r = n % 2 === 0 ? -i * .5 : 0,
        s = o * .5 - .19;
    l.box(q(0, .002, 1.135), o + .032, .096, 2.638, 13943721), l.box(q(0, .048, 2.416), o + .026, .089, .111, 12627352);
    for (const f of ro) {
        const e = r + f * 1.16,
            c = Math.max(1, Math.round(Math.abs(f * s - e) / 2.69)),
            a = (b, x) => q(e + (f * s - e) * b, x, 2.071),
            u = Math.abs(f * s - e);
        l.box(a(.5, .245), u, .455, .196, 12035469), l.box(a(.5, .502), u, .118, .282, 15062458);
        for (let b = 0; b <= c; b++) {
            const x = b / c;
            if (l.box(a(x, .647), .303, 1.191, .298, a1), l.box(a(x, 1.259), .369, .102, .38, c1), b || p.lathe(a(x, 1.311), k, [
                    [0, .106],
                    [.095, .071],
                    [.166, .091],
                    [.219, .009]
                ], et, 7), b === c) continue;
            const h = 1 / c;
            for (const d of [.611, 1.103]) p.rod(a(x, d), a(x + h, d), .027, bo, 4);
            for (let d = 1; d <= 9; d++) {
                const m = x + h * d / 10;
                p.rod(a(m, .523), a(m, 1.164), .018, bo, 4)
            }
        }
    }
}
const m0 = 16775915,
    so = 14962996,
    h2 = 16759353,
    S4 = 7716314,
    ot = 1474945,
    S2 = 1334448,
    Eo = 4224089,
    Kt = 13935209,
    u0 = 13224901,
    F1 = [-1, 1],
    Pn = -.079;

function u2(t, o, n, i, l, p) {
    const r = new A0(t, o, "Kentia · pot en grès émaillé", n, i),
        s = o.rng(p),
        f = r.material("ceramic"),
        e = r.material("broadleaf"),
        c = r.material("wood"),
        a = r.material("concrete"),
        u = Y0(s, [ot, S2, 2715513]),
        b = q(),
        x = (h, d, m = 22) => f.lathe(b, k, h.map(([y, g]) => [y * l, g * l]), d, m);
    x([
        [.002, .225],
        [.024, .238],
        [.053, .237],
        [.072, .207],
        [.088, .177],
        [.49, .284],
        [.509, .297],
        [.548, .302],
        [.56, .295],
        [.558, .271],
        [.499, .258]
    ], m0), x([
        [.092, .179],
        [.106, .186],
        [.339, .247],
        [.437, .274]
    ], u), x([
        [.472, .283],
        [.492, .289]
    ], 15706948), x([
        [.514, .302],
        [.539, .305]
    ], u), a.rod(q(0, .468 * l, 0), q(0, .494 * l, 0), .261 * l, 5520687, 20, !0);
    for (let h = 0; h < 53; h++) {
        const d = E(s() * N, .23 * l * Math.sqrt(s()), .499 * l),
            m = .009 + s() * .02;
        a.ball(d, m, .53 * m, .732 * m, Y0(s, [10059869, 9795146, 10190940, 5849130]), 5, 3)
    }
    for (let h = 0; h < 11; h++) {
        const d = 2.39 * h + .324 * s(),
            m = l * (.81 + .22 * s()),
            y = (1 - h * .069) * .96,
            g = E(d, .095 * l, .476 * l),
            z = E(d + 1.57),
            w = s() * .41 + .725,
            M = nt(Y0(s, [5407040, 3961905, 4420407, 7377989, 6788426]), w),
            v = T => g.clone().add(E(d, m * (.185 * T + .393 * T * T), m * (2.33 * T - (.79 + y) * T * T))).addScaledVector(z, Math.sin(T * 5 + h) * .031),
            A = Array.from({
                length: 14
            }, (T, j) => v(j / 13));
        c.tube(A, [.015, .0025], 7702592, 5), c.tube(A.slice(0, 4), [.026, .018], 9335864, 6);
        for (let T = 1; T <= 4; T++) {
            const j = .054 * T,
                I = v(j + .03).sub(v(j)).normalize(),
                C = .027 - .028 * j;
            c.rod(v(j), O(v(j), I, .012), C, T % 2 ? 10979921 : 7562548, 5)
        }
        for (let T = 0; T < 20; T++)
            for (const j of F1) {
                const I = .31 + T * .033 + .008 * j,
                    C = (.047 + .259 * Math.sin((T + 2) * Math.PI / 23)) * l * (.84 + .24 * s()),
                    _ = v(I),
                    D = v(I + .013).sub(_).normalize(),
                    G = D.clone().multiplyScalar(.46).addScaledVector(z, .86 * j),
                    R = C * (.22 + .61 * s()),
                    e0 = .014 * l * (.83 + .42 * s()),
                    H = h0 => O(_, G, h0 * C).addScaledVector(k, -R * h0 * h0),
                    p0 = e.vertex(_, 0, .5, M, .61 + .22 * I);
                for (let h0 = 1; h0 <= 3; h0++) {
                    const c0 = .25 * h0,
                        P1 = H(c0),
                        I0 = Math.sin(c0 * Math.PI) ** .88,
                        V0 = I0 * e0,
                        U0 = e.count;
                    e.vertex(V(O(P1, D, V0), 0, j * .003), c0, 0, M, .79 + .09 * c0), e.vertex(V(P1, 0, I0 * .006), c0, .5, M, .99 + .14 * c0), e.vertex(V(O(P1, D, -V0), 0, -j * .003), c0, 1, M, .65 + .16 * c0), h0 === 1 ? e.triangles.push(p0, U0, U0 + 1, p0, U0 + 1, U0 + 2) : e.strip(U0 - 3, U0, 2, !0)
                }
                const x0 = e.vertex(H(1), 1, .5, M, .97);
                e.triangles.push(x0 - 3, x0, x0 - 2, x0 - 2, x0, x0 - 1)
            }
    }
    r.block(.986 * l, .986 * l, 1.92 * l), r.complete()
}

function q4(t, o) {
    u2(t, o, -14.707, -62.305, 1.046, 7117), u2(t, o, -14.578, -76.926, 1.072, 219), u2(t, o, -11.914, -59.13, .91, 8716), u2(t, o, -14.852, -95.001, .938, 5742)
}

function A4(t, o, n, i, l, p, r) {
    const s = new A0(t, o, "Parasols en toile · solarium", n, i, r);
    s.parent.position.y = Pn;
    const f = s.material("sail"),
        e = s.material("paint"),
        c = s.material("brass"),
        a = s.material("concrete"),
        u = s.material("fabric"),
        b = q();
    a.lathe(b, k, [
        [.002, .307],
        [.064, .319],
        [.101, .287],
        [.123, .133],
        [.134, .063],
        [.169, .059]
    ], 12959146, 14), e.rod(q(0, .121), q(0, 2.447), .026, m0, 10), c.lathe(b, k, [
        [.132, .042],
        [.276, .043],
        [.292, .028]
    ], 11766362, 10), e.lathe(b, k, [
        [1.605, .039],
        [1.637, .051],
        [1.711, .04],
        [1.744, .029]
    ], l, 9), e.lathe(b, k, [
        [2.483, .039],
        [2.51, .062],
        [2.553, .052],
        [2.578, .026],
        [2.581, .001]
    ], m0, 12);
    const x = 10;
    for (let h = 0; h < x; h++) {
        const d = h / x * N,
            m = h % 2 === 0 ? l : m0,
            y = (w, M) => {
                const v = E(d, M * p).lerp(E(d + N / x, M * p), w);
                return v.y = 2.455 - .329 * M - .184 * M * M - Math.sin(w * Math.PI) * (.023 + .042 * M), v
            },
            g = (w, M) => V(y(w, .265 * M), 0, .074 - .014 * M),
            z = (w, M) => V(y(w, 1), 0, -M * (.108 + .073 * Math.sin(w * Math.PI)));
        f.patch(4, 4, (w, M) => y(w, .135 + .865 * M), m, [0, 0, p * .57, p]), f.patch(4, 2, (w, M) => g(w, .05 + .95 * M), m, [0, 0, p * .154, p * .27]), f.patch(6, 1, z, m, [0, 0, p * .57, .19]), u.tube(Array.from({
            length: 7
        }, (w, M) => z(M / 6, 1)), .0095, m0, 4), u.tube([y(0, .135), y(0, .54), y(0, 1)], .0072, m0, 4), e.tube(Array.from({
            length: 6
        }, (w, M) => V(y(0, M / 5), 0, -.013)), .0103, m0, 4), e.rod(q(0, 1.688), V(y(0, .527), 0, -.011), .008, m0, 5), c.ball(V(y(0, 1), 0, -.011), .022, .025, .023, 12424557, 6, 3)
    }
    s.complete()
}

function T4(t, o, n, i, l) {
    const p = new A0(t, o, "Banc de jardin", n, i, l),
        r = p.material("paint"),
        s = p.material("wood"),
        f = p.material("metal");
    p.parent.position.y = l0;
    for (const e of F1) {
        const c = e * .686;
        r.tube(B0([q(c, 0, .281), q(c, .43, .198), q(c, .412, -.236), q(c, .852, -.397)], .06), .034, Eo, 7), r.tube(B0([q(c, 0, -.32), q(c, .207, -.258), q(c, .408, -.147)], .073), .033, Eo, 7), r.tube(B0([q(c, .385, .177), q(c, .629, .263), q(c, .652, -.325)], .133), .021, Eo, 8);
        for (const a of [-.32, .281]) r.box(q(c, .019, a), .14, .043, .144, Eo)
    }
    for (let e = 0; e < 8; e++) {
        const c = e > 4,
            a = c ? .577 + (e - 5) * .117 : .458 + .007 * Math.cos(e * 1.193),
            u = c ? -.262 - (e - 5) * .044 : -.185 + e * .105;
        s.box(q(0, a, u), 1.899, .041, .093, Kt, 0, c ? Q0(0, -1.198) : null);
        for (const b of F1) {
            const x = q(.686 * b, a, u),
                h = c ? q(0, .376, .927) : k;
            f.rod(O(x, h, .019), O(x, h, .027), .011, u0, 6, !0)
        }
    }
    r.rod(q(-.686, .336, -.186), q(.686, .336, -.186), .018, Eo, 6), p.complete()
}

function P4(t, o, n) {
    const i = t.material("paint"),
        l = t.material("porcelain"),
        p = q(o, l0, n);
    i.lathe(p, k, [
        [.002, .179],
        [.068, .179],
        [.103, .14],
        [.262, .093],
        [.379, .079],
        [2.614, .047],
        [2.699, .137],
        [2.794, .139],
        [2.812, .061]
    ], Eo, 10), l.ball(V(p, 0, 2.999), .249, .249, .249, m0, 14, 9), i.lathe(p, k, [
        [2.679, .144],
        [2.706, .145]
    ], 11773042, 9)
}

function j4(t, o, n, i) {
    const l = t.material("paint"),
        p = t.material("wood"),
        r = q(o, l0, n);
    l.lathe(r, k, [
        [0, .165],
        [.141, .151],
        [.157, .217],
        [.646, .229],
        [.697, .26],
        [.717, .261],
        [.726, .149],
        [.665, .142, .25],
        [.631, .009, .061]
    ], i, 13);
    for (let s = 0; s < 15; s++) {
        const f = s * N / 15,
            e = r.clone().add(E(f, .231, .414));
        p.box(e, .041, .453, .085, Kt, 0, Q0(-f))
    }
}

function I4(t, o) {
    const n = new A0(t, o, "Mobilier du parc");
    for (const [i, l] of [
            [-26.311, -74.934],
            [-25.399, -91.819],
            [-18.246, -107.43],
            [-1.941, -107.96],
            [12.776, -107.033],
            [34.934, -88.943],
            [35.821, -69.51],
            [-24.794, -58.72]
        ]) P4(n, i, l);
    for (const [i, l] of [
            [-26.211, -79.618],
            [-7.91, -106.723],
            [35.268, -82.08],
            [35.341, -72.767]
        ]) j4(n, i, l, Eo);
    n.complete();
    for (const i of [
            [-25.553, -81.309, 1.591],
            [-26.078, -62.176, 1.45],
            [-9.724, -106.733, .069],
            [4.67, -107.078, -.127],
            [35.526, -83.546, -1.356],
            [35.745, -70.939, -1.832]
        ]) T4(t, o, ...i);
    for (const i of [
            [-23.054, -68.93, so, 1.569, .263],
            [-22.89, -89.988, ot, 1.534, .029],
            [1.777, -102.052, h2, 1.613, .547],
            [33.024, -73.075, so, 1.353, .829],
            [-25.57, -67.438, h2, 1.171, .531]
        ]) A4(t, o, ...i);
    for (const [i, l] of [
            [-22.757, -67.894, 1.57, .79, h2, m0],
            [-22.611, -70.143, 1.369, .626, so, m0],
            [-25.339, -69.246, 1.442, .644, S4, m0],
            [-23.44, -88.956, 1.472, .628, ot, m0],
            [-22.611, -91.137, 1.778, .477, S2, m0],
            [33.211, -74.133, -1.478, .58, so, m0],
            [32.957, -72.102, -1.272, .741, S2, m0]
        ].entries()) Oe(t, o, ...l, i + 8, !0)
}

function V4(t, o, n, i, l, p, r) {
    const s = new A0(t, o, "Vélos du parc", n, i, l),
        f = s.material("paint"),
        e = s.material("rubber"),
        c = s.material("steel"),
        a = s.material("metal"),
        u = s.material("plastic"),
        b = l0 + .037;
    s.parent.position.y = b;
    const x = (v, A, T = 0) => q(v, A, T + .081 * A),
        h = x(.414, .746),
        d = x(-.188, .811),
        m = x(-.558, .344),
        y = x(.559, .344),
        g = x(-.033, .295),
        z = (v, A, T, j = 0) => V(v, A * Math.cos(T), A * Math.sin(T), j + A * .081 * Math.sin(T)),
        w = (v, A, T, j, I, C = 0, _ = N, D = 21, G = 0, R = 4) => {
            const e0 = Array.from({
                length: D + 1
            }, (H, p0) => z(A, T, C + (_ - C) * p0 / D, G));
            v.tube(e0, j, I, R)
        };
    for (const v of [m, y]) {
        w(e, v, .325, .0195, 2763303, 0, N, 22, 0, 6), w(c, v, .301, .0098, u0), w(f, v, .379, .014, m0, .387, 3.271, 13);
        for (let A = 0; A < 18; A++) {
            const T = A * N / 18;
            c.rod(z(v, .018, T + 1.247, A % 2 ? .027 : -.027), z(v, .304, T), .0029, u0, 3)
        }
        for (const A of F1) c.rod(V(v, 0, 0, A * .029), z(v, .373, 2.893, A * .016), .0047, u0, 3), c.rod(V(v, 0, 0, A * .029), z(v, .373, .487, A * .016), .0047, u0, 3);
        c.rod(V(v, 0, 0, -.071), V(v, 0, 0, .071), .023, u0, 7, !0)
    }
    for (const v of F1) {
        const A = V(m, 0, 0, v * .051);
        f.tube(B0([V(d, 0, -.027), x(-.286, .647, v * .051), A, V(g, 0, 0, v * .041)], .044), .012, p, 5), f.tube([x(.397, .789), x(.431, .571, v * .049), x(.478, .418, v * .048), V(y, 0, 0, v * .049)], .014, p, 5), c.rod(A, x(-.698, .736, v * .067), .007, u0, 4), c.rod(A, x(-.459, .733, v * .067), .007, u0, 4), c.rod(x(-.848, .737, v * .07), x(-.281, .737, v * .07), .01, u0, 5)
    }
    f.rod(g, d, .021, p, 6), f.rod(g, h, .018, p, 6), f.rod(N0(g, d, r ? .534 : .935), x(.388, .811), .017, p, 6), f.rod(x(.434, .653), x(.368, .863), .024, p, 7);
    const M = B0([x(.205, 1.016, -.271), x(.431, .967, -.246), x(.449, .926, .006), x(.431, .967, .246), x(.205, 1.016, .271)], .067, 3);
    c.tube(M, .013, u0, 5), c.rod(h, x(.347, .934), .015, u0, 6), c.rod(x(.347, .934), x(.444, .941), .012, u0, 6);
    for (const v of F1) e.rod(x(.202, 1.016, v * .271), x(.317, .991, v * .258), .019, 3486512, 6), a.rod(x(.335, .982, v * .261), x(.233, .951, v * .292), .007, u0, 5), e.tube(B1([x(.331, .977, v * .254), x(.49, .861, v * .221), x(.493, .698, v * .107), x(.415, .631, v * .017)], 8), .0045, 2897465, 3);
    c.rod(V(d, 0, -.021), V(d, 0, .142), .016, u0, 6), u.ball(V(d, .003, .121, .011), .127, .031, .081, 5322803, 12, 6), f.box(x(-.822, .735, 0), .046, .044, .116, so);
    for (let v = 0; v < 5; v++) c.rod(x(-.421 - v * .094, .742, -.083), x(-.421 - v * .094, .742, .083), .008, u0, 4);
    w(c, g, .106, .009, u0, 0, N, 13, .059);
    for (const v of F1) {
        const A = V(g, -.042 * v, .163 * v, .077 * v);
        c.rod(V(g, 0, 0, .066 * v), A, .011, u0, 5), e.box(V(A, 0, 0, .049 * v), .066, .023, .104, 2171166), e.rod(V(g, 0, .106 * v, .067), V(m, 0, .043 * v, .057), .008, 3421743, 4)
    }
    if (c.rod(V(g, -.136, 0), x(-.313, -.038, -.18), .011, u0, 5), c.ball(x(.463, .802), .06, .053, .048, u0, 9, 5), f.rod(x(.493, .802), x(.533, .814), .041, m0, 8, !0), r) {
        const v = s.material("wood");
        v.box(x(-.613, .766, .01), .364, .05, .312, Kt);
        for (let A = 0; A < 3; A++)
            for (const T of F1) {
                const j = .841 + A * .068;
                if (v.box(x(-.613, j, .156 * T), .365, .044, .022, 14000995), v.box(x(-.613 + T * .176, j, 0), .023, .044, .294, 11828288), !A)
                    for (const I of F1) v.box(x(-.613 + T * .159, .885, .132 * I), .024, .244, .029, Kt)
            }
        u.ball(x(-.613, .929), .133, .106, .124, m0, 8, 5), u.rod(x(-.738, .854), x(-.759, 1.103), .043, so, 7, !0)
    }
    s.complete()
}

function U2(t, o, n, i, l, p) {
    const r = new A0(t, o, "Arceaux", n, i, l),
        s = r.material("steel");
    r.material("concrete").box(q(0, l0 - .023, 0), 2.271, .113, 2.693, 13353900);
    for (let f = 0; f < 4; f++) {
        const e = (f - 1.5) * .636;
        if (s.tube(B0([q(-.428, l0, e), q(-.428, l0 + .667, e), q(.371, l0 + .667, e), q(.371, l0, e)], .148, 4), .026, u0, 8), !p[f]) continue;
        const c = p[f],
            a = q(c * .089, 0, e - .153).applyQuaternion(r.parent.quaternion).add(r.parent.position);
        V4(t, o, a.x, a.z, l + c * .057, c === 1 ? so : c === 2 ? h2 : 4357527, c === 1)
    }
    r.complete()
}

function C4(t, o, n, i) {
    const l = new A0(t, o, "Guéridon sous le parasol", n, i);
    l.parent.position.y = Pn;
    const p = l.material("paint"),
        r = l.material("steel"),
        s = l.material("ceramic");
    p.lathe(q(), k, [
        [.662, .046],
        [.662, .563],
        [.674, .577],
        [.713, .577],
        [.722, .556],
        [.722, .041]
    ], m0, 32), p.lathe(q(), k, [
        [.673, .579],
        [.693, .579]
    ], ot, 32);
    for (let f = 0; f < 4; f++) {
        const e = f / 4 * N + .447;
        r.rod(E(e, .417, .001), E(e, .364, .677), .019, u0, 6);
        const c = e + (f === 2 ? .146 : -.147),
            a = (b, x, h) => E(c, h + (f % 2 ? .864 : 1.04), x).add(E(c + Math.PI * .5, b)),
            u = f % 2 ? ot : so;
        for (const b of F1) p.tube(B0([a(b * .241, .006, -.177), a(b * .207, .421, -.155), a(b * .207, .408, .18), a(b * .233, .814, .249)], .057), .014, u, 6), p.rod(a(b * .207, .421, .169), a(b * .226, .007, .209), .014, u, 6);
        for (let b = 0; b < 6; b++) p.beam(a(-.211, .426, (b - 2.5) * .064), a(.211, .426, (b - 2.5) * .064), .056, .022, m0);
        for (let b = 0; b < 3; b++) {
            const x = .743 - b * .058,
                h = .23 - b * .012;
            p.beam(a(-.236, x, h), a(.236, x, h), .024, .053, u)
        }
    }
    for (const [f, e, c] of [
            [.224, .21, so],
            [-.23, .035, ot]
        ]) s.lathe(q(f, .718, e), k, [
        [0, .044],
        [.108, .048],
        [.113, .043],
        [.104, .041],
        [.099, .003, .44]
    ], c, 12), s.rod(q(f, .784, e), q(f + .071, .921, e), .004, m0, 5);
    p.box(q(.183, .731, -.209), .266, .018, .325, m0), go(l, "magazine", q(.183, .742, -.209), j0, q(0, 0, -1), .266, .325), l.complete()
}

function _4(t, o, n, i, l) {
    const p = new A0(t, o, "Douche du solarium", n, i, l),
        r = p.material("chrome"),
        s = p.material("steel"),
        f = p.material("wood"),
        e = p.material("paint"),
        c = p.material("rubber"),
        a = q(0, 0, 0);
    p.parent.position.y = Pn, s.box(q(0, .026, 0), 1.142, .052, 1.742, u0, .025), c.box(q(0, .061, 0), 1.032, .023, 1.627, 3751485);
    for (const u of F1) {
        for (let m = 0; m < 8; m++) f.box(q(0, .089, u * (.148 + m * .09)), 1.089, .046, .078, Kt, .009);
        for (let m = 0; m < 7; m++) s.box(q(u * (.14 + m * .054), .084, 0), .032, .014, .194, u0);
        const b = q(0, 1.984, 0),
            x = V(b, 0, .192, .513 * u);
        r.tube(B0([b, V(b, 0, .271), V(x, 0, .08), x], .078, 4), .024, u0, 9);
        const h = q(0, -.941, u * .34).normalize();
        s.lathe(x, h, [
            [-.073, .022],
            [.007, .033],
            [.043, .093],
            [.071, .106],
            [.079, .088],
            [.079, .009]
        ], u0, 14), c.lathe(x, h, [
            [.076, .096],
            [.086, .096],
            [.086, .012]
        ], 5791842, 13);
        for (let m = 0; m < 13; m++) {
            const y = N * m / 13,
                g = O(x, h, .089).add(q(.067 * Math.cos(y), .023 * Math.sin(y) * u, .063 * Math.sin(y)));
            r.rod(g, O(g, h, .008), .006, u0, 4)
        }
        const d = q(0, 1.146, u * .109);
        r.rod(d, V(d, 0, 0, u * .047), .048, u0, 10, !0), e.rod(V(d, 0, 0, u * .048), V(d, 0, 0, u * .074), .036, u < 0 ? S2 : so, 10, !0)
    }
    e.lathe(a, k, [
        [.062, .137],
        [.148, .137],
        [.162, .109],
        [1.84, .109],
        [1.92, .082],
        [2.133, .082],
        [2.157, .041]
    ], ot, 14);
    for (const u of [.147, .417, 1.059, 1.242, 1.795]) e.lathe(q(0, u, 0), k, [
        [0, .112],
        [.029, .112]
    ], m0, 14);
    p.complete()
}

function D4(t, o) {
    I4(t, o), _4(t, o, -18.477, -82.49, .091), C4(t, o, 1.777, -102.052), U2(t, o, -21.941, -73.273, .041, [1, 0, 3, 0]), U2(t, o, 32.296, -77.271, .52, [0, 2, 0, 0]), U2(t, o, 9.731, -106.582, -.64, [3, 0, 1, 0])
}
const X4 = 13942686,
    B4 = 1604740,
    xt = -.079,
    le = [-1, 1];

function W4(t) {
    const o = t.material("lawn"),
        n = (i, l, p, r) => {
            const s = l - i,
                f = r - p,
                e = Math.ceil(s / 1.76),
                c = Math.ceil(f / 1.76),
                a = (u, b) => {
                    const x = i + u * s,
                        h = r - b * f,
                        d = .47 + .12 * Math.sin(x * .71 + h * .37) + .19 * Math.sin(x * .294 - h * .412) + .157 * Math.cos(h * .247),
                        m = g0(16314318).lerp(g0(15005645), d),
                        y = .061 * Math.cos(x * 2 + h * .114);
                    return m.multiplyScalar(.77 + .23 * d + y)
                };
            o.patch(e, c, (u, b) => q(i + u * s, l0, r - b * f), a, [i, -r, l, -p])
        };
    for (const i of [
            [-93, -16.06, -170, -57.79],
            [-93, -10.07, -57.79, -32.12],
            [-16.06, 93, -170, -96.07],
            [12.068, 93, -96.07, -85.058],
            [28.059, 93, -85.058, -66.928],
            [33.36, 93, -66.928, -31.54],
            [6.069, 7.645, -57.79, -32.12],
            [-93, -18.28, -32.12, 4],
            [15.28, 93, -31.54, 4],
            [-47, -18.28, 4, 18.23],
            [15.28, 44, 4, 18.23],
            [-47, 44, 18.23, 34]
        ]) n(...i)
}

function Ao(t, o, n, i, l, p, r = .953, s = xt) {
    const f = t.material("concrete"),
        e = Math.max(1, Math.round(p / r)),
        c = Math.max(1, Math.round(l / r)),
        a = l / c,
        u = p / e;
    f.box(q(n, s - .115, i), l, .212, p, 9010538);
    for (let b = 0; b < e; b++)
        for (let x = 0; x < c; x++) {
            const h = q(n + (x + .5 - c * .5) * a, s - .021, i + (b + .5 - e * .5) * u),
                d = nt(Y0(o, [14010541, 14866113, 14339513, 13615789]), .914 + .088 * o());
            f.box(h, a - .012, .042, u - .012, d)
        }
}

function it(t, o, n, i, l = l0 + .049) {
    const p = t.material("concrete"),
        r = t.material("paint"),
        s = [];
    for (let f = 0; f <= i; f++) {
        const e = f / i,
            c = o(e),
            u = o(xn(e + 1e-4)).sub(o(xn(e - 1e-4))).normalize().cross(k).normalize(),
            b = O(c, u, n * .5),
            x = O(c, u, -n * .5);
        if (b.y = x.y = l, s.push([b, x]), !f) continue;
        const [h, d] = s[f - 1];
        p.quad(h, b, x, d, 12562062);
        for (const [m, y] of [
                [h, b],
                [x, d]
            ]) {
            const g = y.clone().sub(m).normalize().cross(k),
                z = O(m, g, .116),
                w = O(y, g, .116);
            z.y = w.y = l + .004, p.quad(m, z, w, y, 13682606), p.quad(z, V(z, 0, -.076), V(w, 0, -.076), w, 10522744)
        }
        f % 2 === 0 && r.rod(b, x, .005, 10852738, 4)
    }
}

function G4(t, o) {
    Ao(t, o, -17.756, -77, 3.346, 38.44), Ao(t, o, -1.231, -97.828, 36.395, 3.36), Ao(t, o, 29.571, -76, 2.978, 18.238), Ao(t, o, 21.628, -86.431, 12.86, 2.63), Ao(t, o, -23.279, -68.964, 7.708, 5.673, 1.093), Ao(t, o, -22.738, -89.91, 6.615, 4.24, 1.017), Ao(t, o, 1.328, -102.207, 7.312, 5.399), Ao(t, o, 33.036, -73.162, 3.963, 4.23, .961);
    const n = p => q(-28.78 - 1.42 * Math.cos(p * 10.11), 0, -118.4 + 74 * p),
        i = p => q(-49 + 115 * p, 0, -109.6 - .89 * Math.sin(p * 14.75)),
        l = p => q(37.833 + .527 * Math.sin(p * 9.2), 0, -111 + 62 * p);
    it(t, n, 2.6, 61), it(t, i, 2.373, 82, l0 + .042), it(t, l, 2.257, 65), it(t, p => q(-29.31 + 2.32 * p, 0, -69.49 - .55 * p), 1.767, 4), it(t, p => q(32.62 + 6.22 * p, 0, -73.49 - .22 * p), 1.898, 8, l0 + .054), it(t, p => q(.961 + .33 * p, 0, -110 + 5.25 * p), 2.773, 6)
}

function To(t, o, n, i, l, p, r, s, f = !1, e = 1) {
    const c = t.material("concrete"),
        a = t.material("ceramic"),
        u = t.material("flower"),
        b = i.clone().cross(k),
        x = f ? .433 : .069,
        h = (m, y, g = 0) => O(n, i, m).addScaledVector(b, y).addScaledVector(k, r + g);
    if (f)
        for (const m of le) {
            c.beam(h(0, p * .5 * m, x * .5), h(l, p * .5 * m, x * .5), .104, x, 14075563, .019), a.beam(h(-.062, p * .5 * m, x), h(l + .062, p * .5 * m, x), .142, .055, 15128509, .012), a.beam(h(-.056, p * .5 * m, x - .08), h(l + .056, p * .5 * m, x - .08), .112, .043, B4);
            const y = m === 1 ? l : 0;
            c.beam(h(y, -p * .5, x * .5), h(y, p * .5, x * .5), .106, x, 14075563, .019), a.beam(h(y, -p * .5, x), h(y, p * .5, x), .142, .054, 15128509, .012)
        } else
            for (const m of le) c.beam(h(0, p * .5 * m, .026), h(l, p * .5 * m, .026), .089, .071, X4);
    c.beam(h(0, 0, x * .46), h(l, 0, x * .46), p, x * .83, 6770231);
    const d = Math.ceil(l * p * 11.3 * e);
    for (let m = 0; m < d; m++) {
        const y = .12 + o() * (l - .24),
            g = (o() - .5) * (p - .153),
            z = h(y, g, x * .84 - .034),
            w = (.244 + .222 * o() + .146 * (1 - Math.abs(g / p) * 2)) * (f ? .951 : 1.074),
            M = o() < .26 ? 4 : s[Math.floor((y * .57 + o() * .21) * s.length) % s.length];
        for (let v = 0; v < 3; v++) {
            const A = m * 2.39 + v * 1.11,
                T = w * (.84 + .32 * o()),
                j = E(A, T * (.224 + o() * .217), T),
                I = Y0(o, [15525576, 16708059, 14214332, 15920867]);
            _1(u, M, z, j, A + 1.57, T * (v % 2 ? 1 : -1) * 1.16, I, f ? 2 : 1, .096, !0, .39)
        }
    }
}

function Y4(t, o, n, i, l, p, r = !0) {
    const s = t.material("flower"),
        f = t.material("laurel"),
        e = i.clone().sub(n).normalize().cross(k),
        c = n.distanceTo(i),
        a = V(n, 0, p * .455),
        u = V(i, 0, p * .455);
    f.beam(a, u, l * .785, p * .86, 16116682, Math.min(.195, p * .257));
    const b = Math.ceil(c * (r ? 5.4 : 3.47));
    for (let x = 0; x < b; x++) {
        const h = (x + o() * .92) / b,
            d = N0(n, i, h),
            m = p * (.83 + .291 * o());
        for (const y of [-1, 1, 0]) {
            const g = O(d, e, l * .371 * y + (o() - .5) * .178);
            g.y += .028;
            const z = O(k.clone().multiplyScalar(m), e, y * .109),
                w = Y0(o, [14736809, 12898730, 12174481, 10268037]);
            _1(s, o() < .247 ? 7 : 4, g, z, Math.atan2(e.z, e.x) + 1.57 + (o() - .5) * 1.24, m * (.71 + .216 * o()), w, 1, .087, !0, .26)
        }
    }
    for (let x = 0; x < Math.floor(c * (r ? 17 : 9)); x++) {
        const h = (x + o()) / Math.floor(c * (r ? 17 : 9)),
            d = N0(n, i, h),
            m = x % 2 ? 1 : -1,
            y = Math.atan2(e.z, e.x) + 1.57 + (o() - .5) * 1.13,
            g = l * (.247 + .143 * o()) * m,
            z = O(d, e, g);
        z.y += p * (.67 + .067 * o());
        const w = .24 + .171 * o(),
            M = O(q(0, w, 0), e, m * (.103 + .061 * o())),
            v = Y0(o, [12568976, 12634518, 14145689, 14150078]);
        _1(s, o() < .25 ? 4 : 7, z, M, y, w * 1.17, v, 1, .073, !0, .47)
    }
}

function Z4(t, o) {
    for (const [n, i] of [
            [-94.881, 2.04],
            [-87.267, 3.617],
            [-81.283, 2.559],
            [-76.443, 3.693],
            [-65.553, 3.751]
        ]) To(t, o, q(-19.061, 0, n), no, i, .659, xt, [0, 1, 2], !0);
    for (const [n, i, l] of [
            [-14.2, 5.318, 1],
            [-6.714, 3.755, 0],
            [6.615, 4.352, 2]
        ]) To(t, o, q(n, 0, -99.087), j0, i, .723, xt, [l, 0, 3], !0);
    for (const [n, i] of [
            [-84.151, 3.232],
            [-79.831, 3.471],
            [-70.869, 2.671]
        ]) To(t, o, q(30.635, 0, n), no, i, .68, xt, [2, 3, 1], !0);
    To(t, o, q(18.921, 0, -87.319), j0, 5.761, .692, xt, [1, 3], !0), To(t, o, q(-21.738, 0, -81.344), no, 6.602, 1.634, l0, [3, 0, 1, 2]), To(t, o, q(-22.123, 0, -64.372), no, 4.782, 1.881, l0, [2, 3]), To(t, o, q(-11.287, 0, -102.393), j0, 6.039, 1.212, l0, [1, 0]), To(t, o, q(29.027, 0, -92.654), no, 6.897, 1.233, l0, [0, 1, 2]);
    for (const [n, i, l, p, r, s, f] of [
            [-21.875, -81.444, -21.875, -74.795, .95, .751, !0],
            [-25.967, -64.238, -27.1, -58.158, 1.28, 1.03, !1],
            [-31.681, -105.438, -31.697, -96.44, 1.25, 1.17, !1],
            [-25.767, -85.816, -25.695, -77.446, 1.22, .897, !0],
            [-18.32, -105.014, -7.41, -105.111, 1.144, 1.01, !0],
            [7.017, -102.85, 13.07, -102.83, 1.04, .89, !0],
            [20.84, -93.884, 30.03, -93.93, 1.31, 1.13, !0],
            [34.629, -85.677, 34.563, -78.299, 1.16, .901, !0],
            [34.097, -69.767, 34.071, -62.098, .966, .817, !0],
            [-17.36, -53.482, -17.397, -48.346, 1.083, 1.41, !1],
            [-20.177, -45.311, -20.215, -38.331, 1.133, 1.278, !1],
            [-34.2, -85.766, -34.2, -62.038, 1.51, 1.33, !1],
            [-19.181, -114.193, -3.731, -114.22, 1.527, 1.39, !1],
            [1.761, -114.193, 15.137, -114.22, 1.527, 1.41, !1],
            [41.13, -91.006, 41.131, -82.943, 1.302, 1.552, !1],
            [41.132, -71.093, 41.194, -59.017, 1.302, 1.552, !1]
        ]) Y4(t, o, q(n, l0, i), q(l, l0, p), r, s, f)
}

function F4(t, o) {
    const n = t.material("broadleaf"),
        i = t.material("flower"),
        l = [9610585, 9677149, 6981702, 12038483, 8229179, 5598e3];

    function p(r, s) {
        for (let f = 0; f < 6; f++) {
            const e = f * 2.39 + o() * .763,
                c = s * (.48 + .63 * o()),
                a = r.clone().add(E(e, o() * .071)),
                u = a.clone().add(E(e, c * .34, c * .71)),
                b = a.clone().add(E(e, c * .869, c)),
                x = E(e + 1.57, .0054),
                h = n.count,
                d = g0(Y0(o, l));
            for (const [m, y] of [a.clone().sub(x), a.clone().add(x), u.clone().add(x), u.clone().sub(x), b].entries()) n.vertex(y, y.x, y.z, d, [.51, .45, .87, .82, 1][m]);
            n.triangles.push(h, h + 1, h + 2, h, h + 2, h + 3, h + 3, h + 2, h + 4)
        }
    }
    for (const [r, s, f, e] of [
            [-19.503, -95.667, -19.503, -92.096],
            [-19.516, -87.77, -19.516, -71.883],
            [-19.504, -66.056, -19.504, -58.72],
            [-12.472, -99.592, -2.613, -99.592],
            [5.16, -99.619, 16.748, -99.619],
            [31.129, -84.687, 31.129, -75.427],
            [31.132, -70.912, 31.132, -67.127],
            [16.104, -87.858, 27.177, -87.858],
            [-26.834, -66.041, -19.534, -66.041],
            [-26.047, -87.701, -19.523, -87.701]
        ]) {
        const c = q(r, l0, s),
            a = q(f, l0, e),
            u = Math.floor(c.distanceTo(a) * 4.41),
            b = a.clone().sub(c).cross(k).normalize();
        for (let x = 0; x < u; x++) {
            const h = O(N0(c, a, (x + o()) / u), b, (o() - .5) * .177),
                d = .061 + o() * .062;
            p(h, d), x % 2 === 0 && _1(i, 5, h, E(o() * N, .038, d), o() * N, d * 1.72, 13426333, 1, .141, !0, .67), x % 7 === 0 && _1(i, 1, h, q(.025, d, -.043), o() * N, d * 1.36, 12043420, 1, .079, !0, .56)
        }
    }
    for (const [r, s, f] of [
            [-21.61, -61.61, .62],
            [-24.84, -73.93, .79],
            [-22.73, -86.03, .82],
            [-20.96, -94.51, .47],
            [-13.84, -104.429, .68],
            [-3.974, -102.32, .68],
            [7.871, -104.468, .76],
            [34.18, -78.445, .84],
            [32.313, -69.87, .62],
            [22.321, -91.414, .66]
        ]) {
        const e = q(r, l0, s);
        for (let c = 0; c < 24; c++) {
            const a = e.clone().add(E(c * 2.4, f * (.53 + .68 * o()))),
                u = .074 + .15 * o();
            c % 2 === 0 && p(a, u), _1(i, 5, a, E(c * 2.39, .057, u), c * 2.4 + .88, u * 1.64, 14605457, 1, .13, !0, .38)
        }
    }
    for (const [r, s, f, e] of [
            [-19.292, -79.17, 1.57, 6.53],
            [-19.315, -90.076, 1.57, 4.827],
            [-17.892, -99.316, 0, 13.119],
            [30.823, -79.433, 1.57, 9.725]
        ])
        for (let c = 0; c < 21; c++) {
            const a = o() * N,
                u = q(r, xt + .004, s).add(E(f, o() * e)).add(E(f - 1.57, o() ** 3 * .49));
            r > 0 && (u.x = r - o() * .26), s < -98 && (u.z = s + o() * .24);
            const b = E(a, .069 + .058 * o(), .009),
                x = E(a + 1.57, .031),
                h = O(u, b, .513),
                d = g0(Y0(o, [11833927, 10055995, 10987854, 8621624])),
                m = n.count;
            for (const y of [u, h.clone().sub(x), V(h, 0, .013), h.clone().add(x), u.clone().add(b)]) n.vertex(y, y.x, y.z, d);
            n.triangles.push(m, m + 1, m + 2, m, m + 2, m + 3, m + 1, m + 4, m + 2, m + 2, m + 4, m + 3)
        }
}

function Q4(t, o) {
    const n = new A0(t, o, "Parterres et dalles du solarium");
    W4(n), G4(n, o.rng(530436)), Z4(n, o.rng(54570)), F4(n, o.rng(86191)), n.complete()
}

function Wa(t, o) {
    r4(t, o), q4(t, o);
    const n = t.children.length;
    Q4(t, o), x4(t, o), D4(t, o), M4(t, o);
    for (const i of t.children.slice(n)) i.userData.gardenExterior = !0
}
const {
    PI: Vo,
    sin: C0,
    cos: n1,
    min: ie,
    max: He,
    sqrt: Je,
    abs: b2,
    pow: H2
} = Math, K1 = W(1651785, "plastic"), J2 = W(1323348), kt = (t, o) => Array.from({
    length: t
}, (n, i) => o(i / t)), hn = (t, o, n, i, l, p) => f0(t, o, n, kt(i, l), p, 5, !0);

function R4(t, o) {
    const n = Q(o, 0, 0, 0, 0, Vo / 2);
    G0(t, n, W(14473673, "metal"), [
        [.014, -.474],
        [.014, .612]
    ], 12), G0(t, n, K1, [
        [.016, -.016],
        [.019, -.009],
        [.019, .067],
        [.016, .077]
    ], 12), G0(t, n, K1, [
        [.016, .454],
        [.02, .466],
        [.02, .607],
        [.016, .612]
    ], 12);
    for (const r of [.47, .485, .5, .515, .53, .545, .56, .575, .59, .605]) G0(t, n, K1, [
        [.021, r],
        [.021, r + .006]
    ], 10);
    n0(t, Q(o, 0, 0, .616), K1, .058, .02, .018, 14, 7);
    const i = W(1595044, "plastic"),
        l = [
            [-.804, .043, .004],
            [-.799, .056, .006],
            [-.779, .063, .008],
            [-.633, .062, .009],
            [-.564, .051, .011],
            [-.508, .027, .014],
            [-.481, .023, .019],
            [-.454, .021, .018]
        ],
        p = (r, s, f, e) => {
            const [c, a, u] = l[e], b = a * C0(r * Y), x = .007 * (b / .063) ** 2;
            return [b, u * n1(r * Y) + x, c]
        };
    t.patch(o, i, 16, l.length - 1, p, i0, !0, 1);
    for (const r of [0, l.length - 1]) {
        const s = kt(16, f => p(f, 0, 0, r));
        r && s.reverse(), t.polygon(o, i, s, s.map(([f, e]) => [.5 + f * 4, .5 + e * 5]))
    }
    for (const r of [-1, 1]) $1(t, o, i, [
        [r * .009, .015, -.497],
        [r * .024, .011, -.57],
        [r * .028, .009, -.696],
        [r * .031, .008, -.77]
    ], .0033, 10, 5)
}

function E4(t) {
    const o = W(16758322);

    function n(r, s, f = 0) {
        const e = C0(r),
            c = n1(r),
            a = .409 * e * (1 + .276 * c * c),
            u = .772 * c * (1 + .138 * e * e),
            b = .772 * e * (1 + .138 * (e * e - 2 * c * c)),
            x = .409 * c * (1 + .276 * (c * c - 2 * e * e)),
            h = Je(b * b + x * x),
            d = q0(11 * C0(r * 4)) + .27 * q0(10 * n1(r * 8)),
            m = .022 * C0(59 * r + 1.6 * s) * q0(3.2 * (s - Vo)),
            y = 1 - .026 * d + .008 * C0(r * 7 + s * 1.6) + m,
            g = (.184 * y + f) * n1(s),
            z = .103 + .056 * c ** 4 + .038 * c + (.165 * y + f) * C0(s) + .003 * C0(5 * r);
        return [a + g * b / h, z, u + g * x / h, .986 - .109 * d - .055 * q0(6 * C0(s))]
    }
    const i = (r, s, f, e, c = i0) => {
        t.patch(F, r, 108, e, (a, u) => n(a * Y, P2(s, f, u)), c, !1, 1)
    };
    i(e2, -.28, 1.472, 12, ze(4)), i(o, 1.472, 3.682, 12), i(J2, 3.682, Y - .28, 10);
    for (const r of [-.322, 1.483, 2.788]) hn(t, F, r < 0 ? J2 : o, 108, s => n(s * Y, r, .0012), r < 0 ? .009 : .004);
    n0(t, Q(F, 0, .008, 0), J2, .374, .07, .852, 44, 14);
    for (let r = -3; r <= 3; r++) {
        const s = .73 - .011 * r * r;
        n0(t, Q(F, .077 * r, .059, .006, 0, -.015), W(3174821), .05, .049, s, 16, 9)
    }
    for (const r of [-.341, .208]) n0(t, Q(F, 0, .128, r), o, .36, .076, .139, 26, 12), hn(t, F, W(16030760), 32, s => [.361 * n1(s * Y), .128, r + .139 * C0(s * Y)], .0037);
    const l = (r, s) => {
        const f = n(r, .894, .018 + .116 * C0(Vo * s));
        return Ft(f, 0, .015 - .089 * C0(Vo * s), 0)
    };
    for (let r = 0; r < 12; r++) {
        const s = Vo * (r + .5) / 6,
            f = n(s, .896),
            e = vt(F, f, [C0(s), .928, n1(s)]);
        n0(t, e, K1, .046, .017, .041, 12, 7), n0(t, Q(e, 0, .022, 0), K1, .022, .021, .024, 10, 6);
        const c = kt(13, a => l(s + a * 13 * Vo / 72, a * 13 / 12));
        f0(t, F, W(P.white, "fabric"), c, .0065, 6)
    }
    for (const r of [-1, 1]) {
        const s = r * .398;
        for (const f of [-.202, .264]) {
            const e = Q(F, s, .259, f);
            n0(t, e, K1, .048, .021, .068, 16, 8);
            for (const c of [-1, 1]) {
                const a = Q(e, 0, .022, .013 * c),
                    u = kt(19, b => [.021 * n1(b * Y), .017 + .023 * C0(b * Y), 0]);
                f0(t, a, K1, u, .006, 5, !0)
            }
        }
        R4(t, Q(F, s, .298, 0, .021 * r, 0, .22 * r))
    }
    Dn(t, F, 0, .355, .781, .196, K1, 0, .045), Dn(t, F, 0, .285, -.762, .167, K1, 0, -.048);
    const p = n(3.77, 1.991);
    ct(t, F, p, [.337, .893, .269], 1.193), zo(t, F, (r, s) => n(2.035 + .186 * r, 1.806 + .495 * s, .002), Mo(0))
}
const fe = [P.coral, P.orange, P.lemon, P.lime, P.mint, P.cyan, P.blue],
    L4 = [P.fuchsia, P.pink, P.white, P.pink, P.white, P.pink, P.fuchsia],
    N4 = s2(1024, 1536, 1024, 256);

function O4(t, o, n = 1) {
    const i = Q(F).scale(new U(n, n, n)),
        l = o === "azur",
        p = o === "clear",
        r = p ? "clear" : "vinyl",
        s = l ? P.mint : p ? 7461375 : o === "rose" ? P.pink : P.coral,
        f = W(s, p ? "clearEdge" : "weld"),
        e = 7,
        c = 8,
        a = 22,
        u = (h, d, m, y = 1, g = 0) => {
            const z = 2 * (h + d) / e - 1,
                w = 2 * m - 1,
                M = C0(Vo * d),
                v = q0(8 * M),
                A = Je(He(0, 1 - H2(b2(w), 16))),
                T = (.387 - .043 * w ** 10) * z,
                j = (.939 - .049 * z ** 10) * w,
                I = .026 - .019 * b2(z) + .008 * n1(5 * z + 3 * w) + .036 * H2(m, 5),
                C = .004 * n1(6 * z + 31 * m) * q0(10 * (1 - b2(w))),
                _ = .011 + .072 * H2(M, .55) + C + .002 * n1(1.7 * h + 11 * m);
            return [T, I + y * (.0028 + _ * A + g), j, .965 - .244 * v - .078 * b2(w)]
        };
    for (let h = 0; h < e; h++) {
        const d = l ? e2 : W(p ? s : (o === "rose" ? L4 : fe)[h], r),
            m = W(l ? P.mint : d.color, r),
            y = l ? (g, z) => N4(z, (h + g) / e) : i0;
        if (t.patch(i, d, c, a, (g, z) => u(h, g, z), y, !0), t.patch(i, m, c, a, (g, z) => u(h, g, z, -1), i0, !1), p)
            for (let g = 0; g < 5; g++) {
                const z = fe[(2 * g + h) % 7],
                    [w, M, v] = u(h, .5, .136 + g * .137, 0),
                    A = Q(i, w, M, v),
                    T = W(z);
                G0(t, A, T, [
                    [.025, -.054],
                    [.023, .008, .744],
                    [.033, .061],
                    [.037, .064],
                    [.029, .064],
                    [.019, .008, .801],
                    [.021, -.054]
                ], 12), io(t, A, T, .022, -.054, 12)
            }
    }
    for (const h of [-1, 1]) {
        const d = W(s, r);
        t.patch(i, d, e * c, 1, (m, y, g) => {
            const z = ie(e - 1, Math.floor(e * m)),
                w = g === e * c ? 1 : g % c / c;
            return u(z, w, h < 0 ? 0 : 1, 2 * y - 1)
        }, i0, h < 0), t.patch(i, d, a, 2, (m, y) => u(h < 0 ? 0 : e - 1, h < 0 ? 0 : 1, m, 2 * y - 1), i0, h > 0), t.patch(i, f, e * c, 1, (m, y, g) => {
            const z = u(ie(e - 1, Math.floor(e * m)), g === e * c ? 1 : g % c / c, h < 0 ? 0 : 1, 0);
            return Ft(z, 0, .0013 * y, h * .013 * y)
        }), t.patch(i, f, a, 2, (m, y) => {
            const g = u(h < 0 ? 0 : e - 1, h < 0 ? 0 : 1, m, 0);
            return Ft(g, h * .014 * y, .003 * y * C0(37 * m), 0)
        })
    }
    const b = W(s, r);
    n0(t, Q(i, 0, .106, .723, 0, -.055), b, .372, .111, .201, 36, 19), hn(t, i, f, 48, h => [.373 * C0(h * Y), .106 + .011 * n1(h * Y), .723 + .202 * n1(h * Y)], .0037);
    const x = u(1, .5, .189);
    ct(t, i, x, [0, 1, -.027], .849), p || zo(t, i, (h, d) => u(5, .201 + .584 * d, .113 + .091 * h, 1, .0026), Mo(0), 7, 8)
}

function U4(t, o, n, i = 1) {
    const l = Q(F).scale(new U(i, i, i)),
        p = W(o, "plastic"),
        r = W(P.white, "plastic"),
        s = W(P.navy, "fabric"),
        f = (u, b, x) => {
            const h = .104 * C0(u) * (1 - .313 * n1(u)),
                d = .209 * n1(u);
            return [h * b, x + .024 * He(0, n1(u)) ** 4 * b, d * b]
        },
        e = [
            [.377, -.042],
            [.613, -.034],
            [.9, .012],
            [1, .062],
            [.992, .071],
            [.933, .07]
        ];
    t.patch(l, p, 33, e.length - 1, (u, b, x, h) => f(Y * u, ...e[h]), i0, !1, 1), t.patch(l, r, 33, 4, (u, b) => f(Y * u, .94 - .88 * b, .069 - .028 * b), i0, !1, 1), io(t, l, r, .016, .042);
    for (const [u, b, x] of [
            [.377, -.042, !1],
            [.976, .05, !0]
        ]) {
        const h = kt(33, d => f(d * Y, u, b));
        x ? f0(t, l, r, h, .004, 5, !0) : t.polygon(l, p, h.reverse(), h.map(([d, m, y]) => [.5 + d, .5 + y]))
    }
    const c = .019;
    f0(t, l, r, [
        [0, .039, c],
        [0, .382, c]
    ], .0062, 8), n0(t, Q(l, 0, .385, c), p, .01, .01, .01, 8, 5), f0(t, l, s, [
        [0, .069, .19],
        [0, .349, c],
        [0, .068, -.19]
    ], .0019, 4);
    for (const u of [-1, 1]) {
        const b = u < 0 ? .229 : .166,
            x = u < 0 ? -.169 : .115,
            h = (m, y) => [(C0(Vo * m) * .034 + .018 * m) * (1 - .934 * y), .104 + b * y + .014 * m, c + u * .008 + m * x * (1 - .934 * y)],
            d = [n, P.white, u < 0 ? o : n, P.white];
        for (let m = 0; m < 4; m++) t.patch(l, W(d[m], "weld"), 7, 3, (y, g) => h(y, (g + m) * .25));
        f0(t, l, r, [h(0, 0), h(1, 0)], .003, 5)
    }
    const a = W(n, "weld");
    t.patch(l, a, 8, 1, (u, b) => [.01 * C0(Y * u), .359 + (b - .5) * (.027 - .022 * u), .02 - .066 * u])
}
const {
    PI: jn,
    sin: i1,
    cos: wo,
    abs: H4
} = Math, D1 = (t, o) => Array.from({
    length: t
}, (n, i) => o(i / t, i)), v1 = t => W(t, "rubber"), Wo = t => W(t, "foam"), co = t => W(t, "plastic"), Lo = 1323082, Go = [-1, 1];

function J4(t, o, n, i, l) {
    const p = n * .5,
        r = e => {
            const c = 2 * e - 1,
                a = c * i;
            return [p * (1 - wo(a) - .417 * (1 - wo(i))) / i + .019 * i1(Y * e + l), .016 + .0114 * i1(4.21 * e + l), p * i1(a) / i]
        },
        s = Wo(o),
        f = D1(25, (e, c) => r(c / 24));
    f0(t, F, s, f, (e, c) => .04 + 55e-5 * i1(11 * e + l), 16);
    for (const e of Go) {
        const c = e < 0 ? 0 : 1,
            a = e < 0 ? 0 : 24,
            u = ho(f[a]).sub(ho(f[a - e])).normalize(),
            b = vt(F, r(c), u.toArray());
        G0(t, b, s, [
            [.0407, -.004],
            [.0407, 0],
            [.0394, .0012],
            [.013, .0012, .95],
            [.0115, 0, .787],
            [.0115, -.029, .302]
        ], 16), io(t, b, Wo(1328226), .0115, -.029, 16)
    }
}
const K4 = [
        [0, .252],
        [.075, .242],
        [.123, .205],
        [.146, .146],
        [.151, .011],
        [.157, -.148],
        [.157, -.201],
        [.143, -.235],
        [.103, -.24],
        [0, -.212],
        [-.103, -.24],
        [-.143, -.235],
        [-.157, -.201],
        [-.157, -.148],
        [-.151, .011],
        [-.146, .146],
        [-.123, .205],
        [-.075, .242]
    ],
    k4 = new g1(K4.map(([t, o]) => new U(t, 0, o)), !0),
    oa = [D1(62, t => {
        const o = k4.getPoint(t);
        return new F0(o.x, o.z)
    }), ...Go.map(t => D1(26, o => {
        const n = Y * o,
            i = i1(n);
        return new F0(.074 * t - .021 * i * (1 + .451 * wo(n) ** 2), .107 + .059 * wo(n))
    }))],
    Ke = oa.map(t => t.map((o, n) => {
        const i = t.length,
            l = t[(n + 1) % i].clone().sub(t[(n + i - 1) % i]).normalize();
        return (p, r, s = 1) => [o.x + p * l.y, r, o.y - p * l.x, s]
    })),
    dn = Ke.map(t => t.map(o => {
        const [n, i, l] = o(.004, 0);
        return new F0(n, l)
    })),
    ta = T2.triangulateShape(dn[0], dn.slice(1)),
    na = dn.flat();

function pe(t, o, n, i, l) {
    const p = t.stock(n.finish),
        r = p.p.length / 3;
    for (const s of na) t.vertex(p, o, [s.x, i, s.y, l ? 1 : .86], n.color, [.5 + 2.7 * s.x, .5 - 1.83 * s.y]);
    for (const [s, f, e] of ta) l ? p.faces.push(s + r, e + r, f + r) : p.faces.push(s + r, f + r, e + r)
}

function ea(t, o, n, i = 0, l = 1) {
    const p = Q(F, 0, .01 * l, 0).scale(new U(l, l, l)),
        r = Wo(o),
        s = Wo(n),
        f = Wo(P.white);
    pe(t, p, r, .023, !0), pe(t, p, s, -.023, !1);
    for (const e of Ke) {
        const c = e.length,
            a = (u, b) => t.patch(p, u, c, b.length - 1, (x, h, d, m) => e[d % c](...b[m]), i0, !1, 1);
        a(s, [
            [.004, -.023],
            [.001, -.022],
            [0, -.019],
            [0, -.007]
        ]), a(f, [
            [0, -.007],
            [0, -.002]
        ]), a(r, [
            [0, -.002],
            [0, .019],
            [.001, .022],
            [.004, .023]
        ])
    }
    zo(t, p, (e, c) => [.127 * (e - .5), .0233, -.094 - .063 * (c - .5)], Mo(i === 0 ? 2 : 3), 1, 1)
}

function sa(t, o, n) {
    const i = Q(F, 0, .028, 0, 0, .17, .061),
        l = [
            [.006, -.077],
            [.042, -.067],
            [.084, -.041],
            [.096, -.012],
            [.099, .02],
            [.088, .037],
            [.061, .049],
            [.046, .069],
            [.044, .092],
            [.051, .109],
            [.079, .128],
            [.085, .15],
            [.076, .168],
            [.061, .18],
            [.038, .187],
            [.008, .19]
        ],
        p = (s, f, e) => [s * i1(Y * e), f, s * wo(Y * e) * .74],
        r = (s, f, e) => t.patch(i, Wo(e), 20, f - s, (c, a, u, b) => {
            const [x, h] = l[s + b];
            return p(x, h, c)
        }, i0, !1, 1);
    r(0, 4, o), r(4, 8, n), r(8, 11, P.white), r(11, 15, o), io(t, i, Wo(o), .008, .19, 12), io(t, i, Wo(o), .006, -.077, 12, !1)
}

function ca(t, o, n, i, l) {
    const p = Q(F, 0, i, 0, 0, .057, -.039),
        r = (f, e = l) => [e * i1(f), e * wo(f), .007 * i1(3 * f)],
        s = (f, e, c, a, u) => f0(t, p, a, D1(c + 1, (b, x) => r(P2(f, e, x / c))), u, 10);
    f0(t, p, co(o), D1(64, f => r(f * Y)), .027, 12, !0);
    for (let f = 0; f < 8; f++) {
        const e = Y * f / 8;
        s(e - .106, e + .106, 4, co(n), .0285), s(e + .109, e + .214, 2, co(16056319), .0288)
    }
    for (const f of Go) {
        const e = jn - .51 * f,
            c = r(e),
            a = ho(c).applyMatrix4(p),
            u = a.x + .055 * f,
            b = a.z - .044;
        s(e - .064, e + .064, 4, v1(Lo), .0312);
        const x = Q(p, ...c, 0, 0, -.421 * f);
        f0(t, x, v1(Lo), D1(16, d => [0, .023 * wo(Y * d) - .03, .024 * i1(Y * d)]), .0077, 6, !0);
        const h = Q(F, u, 0, b);
        G0(t, h, v1(Lo), [
            [.086, .002],
            [.091, .011],
            [.091, .029],
            [.084, .034]
        ], 20), G0(t, h, co(n), [
            [.084, .034],
            [.073, .048],
            [.047, .063],
            [.018, .069]
        ], 20), G0(t, h, v1(Lo), [
            [.018, .069],
            [.017, .087],
            [.01, .094],
            [.005, .094]
        ], 10), io(t, h, v1(Lo), .005, .094, 10), $1(t, F, W(16773846, "fabric"), [
            [u, .085, b],
            [u - .017 * f, .144, b],
            [a.x, a.y - .073, a.z],
            [a.x, a.y - .049, a.z]
        ], .0081, 9, 6)
    }
}

function aa(t, o, n, i = 1) {
    const l = Q(F).scale(new U(i, i, i)),
        p = v1(Lo);
    G0(t, l, p, [
        [.022, .001],
        [.026, .007],
        [.025, .032],
        [.019, .043],
        [.013, .046]
    ], 14), G0(t, l, co(o), [
        [.014, .042],
        [.014, .151]
    ], 12), G0(t, l, co(n), [
        [.014, .151],
        [.014, .164],
        [.012, .171],
        [.006, .175]
    ], 12);
    for (const r of [.112, .126]) G0(t, l, co(n), [
        [.0146, r],
        [.0146, r + .007]
    ], 12);
    io(t, l, co(n), .006, .175)
}

function ra(t, o, n, i) {
    const l = Q(F, 0, .0128, 0),
        p = r => C1(r * Y, i, 8e-4 * i1(2 * r * Y));
    f0(t, l, v1(o), D1(32, p), .011, 8, !0);
    for (let r = 0; r < 3; r++) {
        const s = r / 3;
        f0(t, l, v1(n), D1(6, (f, e) => p(s + e * .016)), .012, 8)
    }
}

function la(t, o, n = .05) {
    const i = Q(F, 0, .026, 0);
    n0(t, i, co(o), n, n, n, 15, 9), f0(t, i, co(o), D1(20, l => C1(l * Y, n, 0)), 9e-4, 4, !0)
}

function ia(t, o) {
    const n = v1(Lo),
        i = v1(o),
        l = v1(2703179),
        p = [
            [-.265, .028, .011],
            [-.257, .041, .008],
            [-.214, .049, .008],
            [-.111, .051, .009],
            [-.057, .059, .011],
            [.021, .067, .013],
            [.122, .087, .014],
            [.209, .101, .017],
            [.253, .102, .018],
            [.269, .093, .017]
        ];

    function r(e, c, a = 0) {
        const [u, b, x] = p[c], h = 2 * e - 1, d = c < 6 ? 0 : (c - 5) / 4;
        return [b * h, x + a + .009 * h * h * d, u - .019 * (1 - h * h) * d * d, .91 + .08 * (1 - h * h)]
    }
    for (const [e, c, a] of [
            [0, 5, l],
            [5, 9, i]
        ]) {
        t.patch(F, a, 14, c - e, (u, b, x, h) => r(u, h + e, .0045), i0, !0), t.patch(F, l, 14, c - e, (u, b, x, h) => r(u, h + e, -.0045));
        for (const u of Go) t.patch(F, n, c - e, 1, (b, x, h) => r(.5 * (1 + u), e + h, .009 * (x - .5)), i0, u > 0)
    }
    for (const e of Go) {
        const c = e < 0 ? 0 : 9;
        t.patch(F, n, 14, 1, (a, u) => r(a, c, .009 * (u - .5)), i0, e < 0), $1(t, F, n, p.slice(2).map((a, u) => r(.5 + e * .48, u + 2, .006)), .0068, 22, 6);
        for (const a of [.18, .29]) $1(t, F, n, p.slice(4).map((u, b) => r(.5 + e * a, b + 4, .004)), u => .0016 + .0028 * (1 - u), 11, 6)
    }
    const s = [
        [-.102, .051, .055],
        [-.091, .052, .08],
        [-.068, .053, .081],
        [-.026, .061, .066],
        [.012, .059, .052],
        [.044, .045, .033],
        [.059, .028, .015]
    ];

    function f(e, c, a = 0) {
        const [u, b, x] = s[c], h = jn * (e - .5);
        return [(b + a) * i1(h), .011 + (x + a) * wo(h), u, .9 - .13 * H4(i1(h))]
    }
    for (const [e, c] of [
            [n, 0],
            [l, -.004]
        ]) t.patch(F, e, 17, s.length - 1, (a, u, b, x) => f(a, x, c), i0, c === 0);
    for (const e of [0, s.length - 1]) t.patch(F, n, 17, 1, (c, a) => f(c, e, -.004 * a), i0, e !== 0);
    for (let e = 0; e < 9; e++) {
        const c = -.124 - e * .013;
        f0(t, F, n, [
            [-.033, .013, c],
            [.033, .013, c]
        ], .00146, 5)
    }
    for (const e of Go) {
        const c = Q(F, e * .046, .032, -.142);
        n0(t, c, i, .008, .01, .023, 12, 6), n0(t, Q(c, .006 * e, 0, 0), n, .004, .006, .007, 8, 5)
    }
    $1(t, F, n, [
        [-.046, .029, -.141],
        [-.045, .028, -.204],
        [-.035, .034, -.248],
        [0, .038, -.264],
        [.035, .033, -.246],
        [.045, .027, -.205],
        [.046, .029, -.141]
    ], .0073, 21, 6), $1(t, F, i, [
        [-.017, .04, -.26],
        [-.011, .052, -.267],
        [.011, .052, -.267],
        [.017, .04, -.26]
    ], .0048, 9, 5), zo(t, F, (e, c) => [(e - .5) * .043, .0221 - 7e-4 * c, .192 - .023 * c], Mo(2), 4, 2)
}

function fa(t, o, n = 1) {
    const i = Q(F).scale(new U(n, n, n)),
        l = v1(o),
        p = v1(1650762),
        r = W(3247788, "clearEdge");
    for (const e of Go) {
        const c = Q(i, e * .039, .011, 0, .118 * e, -.106, -e * .084),
            a = (d, m, y) => [.033 * m * i1(d), y, .023 * m * wo(d) * (1 + .254 * e * i1(d))],
            u = [
                [1, -.003],
                [1.025, .001],
                [.941, .004],
                [.881, .011],
                [.838, .014],
                [.732, .016]
            ],
            b = (d, m, y) => t.patch(c, d, 24, y, (g, z, w, M) => a(Y * g, ...u[m + M]), i0, !1, 1);
        b(p, 0, 2), b(l, 2, 3);
        const x = D1(24, d => a(d * Y, .741, .016));
        t.polygon(c, r, x, x.map(([d, m, y]) => [.5 + d, .5 + y])), f0(t, c, p, D1(20, d => a(d * Y, .741, .016)), .0012, 5, !0);
        const h = Q(c, e * .035, .001, .005);
        f0(t, h, l, [
            [-.005, 0, -.007],
            [-.005, .002, .007],
            [.005, .002, .007],
            [.005, 0, -.007]
        ], .002, 6, !0)
    }
    $1(t, i, l, [
        [-.017, .021, 0],
        [-.006, .023, -.003],
        [.006, .023, -.003],
        [.017, .021, 0]
    ], .0033, 10, 6);
    const s = [
            [-.076, .009, .004],
            [-.093, .006, -.019],
            [-.084, .005, -.048],
            [-.101, .006, -.083],
            [-.087, .005, -.116],
            [-.041, .006, -.112],
            [-.019, .005, -.092],
            [.014, .009, -.092],
            [.051, .014, -.121],
            [.065, .017, -.115],
            [.081, .011, -.081],
            [.102, .006, -.042],
            [.093, .004, -.01],
            [.074, .009, .003]
        ],
        f = new g1(s.map(ho));
    for (const e of Go) {
        const c = D1(46, (a, u) => {
            const b = u / 45,
                x = f.getPoint(b),
                h = f.getTangent(b),
                d = e * (.002 + .004 * i1(b * jn));
            return [x.x - d * h.z, x.y + .001 * e, x.z + d * h.x]
        });
        f0(t, i, p, c, .0019, 5)
    }
}
const {
    sin: S0,
    cos: $0,
    min: mn,
    abs: pa,
    PI: z1
} = Math, ue = [
    [P.red, P.white, P.lemon, P.white, P.blue, P.white],
    [P.orange, P.lemon, P.lime, P.cyan, P.blue, P.fuchsia],
    [P.cyan, P.white, P.blue, P.white, P.cyan, P.white],
    [P.pink, P.cream, P.coral, P.cream, P.mint, P.cream],
    [P.navy, P.cyan, P.white, P.lemon, P.blue, P.white],
    [P.white, P.orange, P.coral, P.orange, P.white, P.lemon],
    [P.grape, P.pink, P.lilac, P.mint, P.cream, P.pink],
    [P.green, P.lemon, P.green, P.white, P.green, P.lemon]
];

function ua(t, o, n, i, l, p) {
    const r = o * (.721 + .098 * Me(o * 6)),
        s = Q(F, 0, r, 0, i, l, p),
        f = ue[n % ue.length],
        e = o > .17,
        c = e ? 18 : 12,
        a = e ? 8 : 6,
        u = z1 * .444;
    for (let b = 0; b < 6; b++) {
        const x = (d, m) => {
                const y = Y * (d + b) / 6,
                    g = (2 * m - 1) * u,
                    z = S0(z1 * d),
                    w = q0(8 * z),
                    M = .017 * S0(7 * z1 * d) * q0(7 * (1 - pa(2 * m - 1))),
                    v = o * (1 - .017 * w + .011 * z + .007 * $0(y * 3 + 1.6) * $0(g) + M),
                    A = o * (S0(g) - .007 * M) + o * .0021 * $0(4 * y + 2 * g);
                return [...C1(y, v * $0(g), A), 1 - .137 * w + .032 * z]
            },
            h = f[b];
        if (t.patch(s, W(h), a, c, x), e) {
            const d = Y * b / 6;
            t.patch(s, W(h), 2, c, (m, y) => {
                const g = (2 * y - 1) * u,
                    z = x(0, y),
                    w = o * (.0054 * S0(z1 * m) - .001),
                    M = o * .006 * (2 * m - 1) * mn(1, $0(g) * 3);
                return [z[0] + M * $0(d) + w * $0(g) * S0(d), z[1] + w * S0(g), z[2] - M * S0(d) + w * $0(g) * $0(d), .738 + .212 * S0(z1 * m)]
            })
        }
        e && b === 1 && zo(t, s, (d, m) => {
            const [y, g, z] = x(.236 + .51 * d, .414 + .089 * m);
            return [y * 1.012, g * 1.012, z * 1.012]
        }, Mo(0), 8, 3)
    }
    for (const b of [-1, 1]) {
        const x = Q(s, 0, 0, 0, 0, b < 0 ? z1 : 0),
            h = b === 1 ? P.white : f[0],
            d = e ? [
                [.179, .975, .758],
                [.189, .982, .917],
                [.183, .986, .94],
                [.173, .987, .765],
                [.159, .991, .976],
                [.154, .992, 1],
                [.073, 1, .98]
            ] : [
                [.181, .975, .88],
                [.188, .987],
                [.157, .991],
                [.073, 1]
            ],
            m = e ? 24 : 14;
        G0(t, x, W(h), d.map(([y, g, z]) => [y * o, g * o, z]), m), io(t, x, W(h), .073 * o, o, m)
    }
    e && ct(t, s, [0, o, 0], [0, 1, 0], mn(1.05, o * 3.1))
}

function ba(t, o, n, i, l, p, r, s) {
    const f = Q(o, n, i, l, p);
    for (let e = 0; e < 5; e++) {
        const c = [
                [0, 0, 0], C1((e - .5) * Y / 5, .379 * r, 3e-4), C1(e * Y / 5, r, .0015), C1((e + .5) * Y / 5, .379 * r, 3e-4)
            ],
            a = c.map(([u, b, x]) => [.5 + u / (2 * r), .5 - x / (2 * r)]);
        t.polygon(f, W(s), c, a)
    }
}

function xa(t, o, n, i, l) {
    const p = W(P.navy),
        r = W(16774869),
        s = (f, e) => {
            const c = Y * (f + e) / 8,
                [a, u, b] = n(c, .028),
                x = S0(z1 * e);
            return [a + (.019 + i * .227 * x) * S0(c), u - .058 * l * x, b + (.019 + i * .227 * x) * $0(c)]
        };
    for (let f = 0; f < 8; f++) {
        const e = f * Y / 8,
            [c, a, u] = s(f, 0),
            b = Q(o, c, a, u, e);
        n0(t, Q(b, 0, 0, -.021), p, .052 * l, .04 * l, .012, 10, 5), f0(t, b, p, [
            [0, -.026 * l, -.012],
            [0, -.018, .009],
            [0, .016, .009],
            [0, .025 * l, -.012]
        ], .006, 5), f0(t, o, r, Array.from({
            length: 8
        }, (x, h) => s(f, h / 7)), .0064 * l, 5)
    }
}
const ha = {
    fish: [0, 2002359],
    club: [1, 14042673],
    melon: [2, 7981122],
    tropic: [3, 489074]
};

function ke(t, o, n, i, l = 0) {
    const p = n / 1.03,
        r = .136 * p,
        s = n * .5 - r,
        f = r * .846,
        e = f * .72,
        c = n < .84 ? 64 : 88,
        a = n < .84 ? 10 : 13,
        u = ha[i],
        b = i === "confetti" || i === "azure",
        x = i === "azure" ? P.cyan : i === "confetti" ? 16764631 : i === "amber" ? P.orange : i === "lemon" ? P.lemon : i === "blue" ? P.blue : i === "pink" ? P.pink : P.cream,
        h = (w, M, v = 0) => {
            const A = $0(M),
                T = S0(M),
                j = q0(8 * T),
                I = q0(5 * S0(3 * w + l)),
                C = .031 * $0(29 * w + M * 2 + l) * q0(3.9 * (M - z1)) + .016 * S0(17 * w + l) * j,
                _ = 1 - .028 * I - .029 * j + .013 * $0(w * 3 + l) + .014 * S0(w * 7 + M * 2) + C,
                G = s * (1 + .013 * $0(w * 2 + l)) + (r * _ + v) * A,
                R = e + (f * _ + v) * T + r * .026 * S0(w * 4 + l);
            return [...C1(w, G, R), .978 - .153 * j - .075 * I + .018 * $0(7 * w)]
        },
        d = (w, M) => h(w * Y, z1 * M),
        m = (w, M) => h(w * Y, z1 + z1 * M);
    u ? (t.patch(o, e2, c, a, d, ze(u[0]), !1, 1), t.patch(o, W(u[1]), c, a - 2, m, i0, !1, 1)) : t.patch(o, W(x, b ? "clear" : "vinyl"), c, a * 2, (w, M) => h(Y * w, Y * M), i0, !1, 3);
    for (const w of [0, z1]) {
        const M = u ? u[1] : x,
            v = (T, j) => {
                const I = Y * T,
                    [C, _, D] = h(I, w, .012 * p * j);
                return [C, _ + .0025 * S0(z1 * j) + .0015 * $0(24 * I + l) * j - .0018 * j ** 8, D, .797 + .176 * j]
            },
            A = W(M, b ? "clearEdge" : "weld");
        t.patch(o, A, c, 3, v, i0)
    }
    const y = .839,
        g = l + .632,
        z = h(g, y);
    if (ct(t, o, z, [S0(g) * $0(y), S0(y), $0(g) * $0(y)], mn(1.19, p * .979)), i === "club" && xa(t, o, h, r, p), !u && !b && zo(t, o, (w, M) => h(g + .273 + .367 * w, .717 + .461 * M, .0025), Mo(1)), b) {
        for (let w = 0; w < 4; w++) {
            const M = w % 2 ? P.white : i === "azure" ? P.blue : P.fuchsia,
                v = [.319, .476, 2.573, 2.71][w],
                A = (T, j) => h(Y * T, v + .049 * j, 7e-4);
            t.patch(o, W(M), c, 1, A, i0, !1, 1)
        }
        if (i === "confetti")
            for (let w = 0; w < 59; w++) {
                const M = Y * w / 59,
                    v = h(M, 1.56),
                    A = [P.lemon, P.cyan, P.red, P.fuchsia, P.white][w % 5],
                    T = (w % 3 - 1) * r * .465;
                ba(t, o, v[0] + S0(M) * T, .045 + .034 * S0(7 * w + l), v[2] + $0(M) * T, w, .018 + .012 * $0(w * 13), A)
            }
        if (i === "azure")
            for (let w = 0; w < 12; w++) {
                const M = Y * w / 12,
                    v = (A, T) => h(M + .31 * A, .589 + 1.774 * T, -.005);
                t.patch(o, W(w % 2 === 0 ? P.mint : P.cream), 6, 7, v)
            }
    }
}

function da(t, o, n) {
    const i = Q(F, 0, o * .746, 0, n, n * .83, n * 1.74);
    n0(t, i, W(16765226, "rubber"), o, o, o, 26, 17);
    for (let l = 0; l < 3; l++) {
        const p = Array.from({
            length: 40
        }, (r, s) => {
            const f = s * Y / 40,
                e = (l - 1) * .661 + .217 * S0(3 * f + n);
            return C1(f, o * $0(e), o * S0(e))
        });
        f0(t, i, W(l === 1 ? P.red : P.blue), p, .0037, 4, !0)
    }
    io(t, i, W(P.navy), .009, o + 3e-4, 8)
}
const {
    sin: A1,
    cos: q1,
    abs: yn,
    min: os,
    max: ts,
    PI: Jo,
    floor: ma
} = Math, Yo = [-1, 1], ya = 1516598, ga = 3701426, be = 6862930, q2 = W(1057587), xe = (t, o) => ts(0, os(t, o - 1));

function a2(t, o) {
    const n = Me(o) * (t.length - 1),
        i = os(t.length - 2, ma(n)),
        l = n - i,
        p = t[xe(i - 1, t.length)],
        r = t[i],
        s = t[i + 1],
        f = t[xe(i + 2, t.length)];
    return r.map((e, c) => {
        const a = s[c],
            u = (a - p[c]) * .5,
            b = (f[c] - e) * .5;
        return (1 - l) * (1 - l) * ((1 + 2 * l) * e + l * u) + l * l * ((3 - 2 * l) * a - (1 - l) * b)
    })
}

function r2(t, o, n, i, l, p, r = !1) {
    const s = Array.from({
        length: i
    }, (f, e) => l(e / i));
    r && s.reverse(), t.polygon(o, n, s, s.map(p))
}

function at(t, o, n, i, l, p, r = 4) {
    f0(t, o, n, Array.from({
        length: p + 1
    }, (s, f) => i(f / p)), l, r)
}

function ns(t, o, n, i, l, p, r, s = !1) {
    const f = (c, a, u = 0) => {
            const [b, x, h, d, m] = a2(n, a), y = 1 + .016 * q1(8 * c + 3.89 * a) + .011 * A1(13 * a + 3 * c), g = q0(11 * q1(c)), z = q0(9 * a) + q0(9 * (1 - a)), w = A1(21 * c + 6 * a) * z + q1(43 * a + 2 * c) * g, M = y - .026 * g + .024 * w, v = A1(c), A = q1(c), T = s ? v * (1 + .278 * A * A) : v, j = s ? A * (1 + .398 * v * v) : A;
            return [x + (d * M + u) * T, h + (m * M + u) * j, b, .962 - .139 * g + .047 * w - .089 * z]
        },
        e = (c, a) => f(Y * (c - .5), a);
    t.patch(o, e2, r, p, e, (c, a) => l(a, 1 - yn(2 * c - 1)), !0, 1);
    for (const c of Yo) {
        const a = (c + 1) * .5;
        r2(t, o, W(i), r, u => e(u, a), ([u, b]) => [u, b], c > 0), at(t, o, W(i), u => f(Jo * .5 * c, u, 4e-4), .003, p)
    }
    return f
}

function gn(t, o, n, i, l, p, r = 16) {
    const s = (f, e) => {
        const c = Y * f,
            [a, u, b, x, h] = a2(i, e),
            d = .067 * q1(17 * e + 5 * c) * q0(5 * A1(c));
        return [n * a, u + h * A1(c) * (1 + d), b + x * q1(c), .971 - .164 * q0(9 * A1(c))]
    };
    for (const f of [0, 1]) t.patch(o, W(f ? p : l), 8, r, (e, c) => s(.5 * (e + f), c), i0, n === 1);
    for (const f of [0, .5]) at(t, o, W(l), e => s(f, e), .003, r);
    r2(t, o, W(l), 16, f => s(f, 1), ([f, e, c]) => [e, c], n === 1)
}

function wa(t, o, n, i) {
    const l = (r, s) => {
            const f = Y * r,
                [e, c, a, u] = a2(n, s);
            return [a * A1(f) + .016 * s * s, c, e + u * q1(f), .802 + .158 * s - .122 * q0(8 * A1(f))]
        },
        p = W(i);
    t.patch(o, p, 20, 17, l, i0, !1, 1);
    for (const r of [0, .5]) at(t, o, p, s => l(r, s), .003, 17);
    r2(t, o, p, 20, r => l(r, 1), ([r, s, f]) => [r, f])
}

function V2(t, o, n, i, l, p = 1516331) {
    const r = vt(o, n, i);
    n0(t, r, W(P.white), l, l * .195, l * .862, 16, 8), n0(t, Q(r, 0, .147 * l, 0), W(p), l * .763, l * .162, l * .746, 14, 7), n0(t, Q(r, -.217 * l, .281 * l, .267 * l), W(16776436), l * .19, l * .059, l * .164, 8, 4)
}

function es(t, o, n, i, l, p, r, s) {
    const f = W(s),
        e = n(i * r, l),
        c = n(i * r, p),
        a = i * A1(r),
        u = q1(r);
    for (const h of [e, c]) {
        const d = vt(o, h, [a, u, 0]);
        n0(t, d, f, .047, .012, .052, 13, 6), n0(t, Q(d, 0, .019, 0), f, .022, .023, .023, 9, 5)
    }
    const b = (h, d) => Ft(n(i * r, h), a * d, u * d, 0),
        x = [b(l, .017), b(l, .064), b(l + .01, .081), b((l + p) * .5, .083), b(p - .01, .081), b(p, .064), b(p, .017)];
    $1(t, o, f, x, .0145, 23, 9)
}
const Ma = [
        [-1.025, 0, .198, .012, .007],
        [-.942, 0, .177, .097, .046],
        [-.838, 0, .13, .117, .072],
        [-.668, 0, .098, .159, .119],
        [-.462, 0, .104, .216, .162],
        [-.248, 0, .122, .266, .191],
        [-.024, 0, .139, .309, .223],
        [.199, 0, .16, .318, .24],
        [.381, 0, .212, .314, .248],
        [.553, 0, .298, .277, .222],
        [.699, 0, .343, .234, .195],
        [.806, 0, .351, .176, .144],
        [.872, 0, .342, .102, .087],
        [.901, 0, .339, .035, .038],
        [.908, 0, .338, .009, .009]
    ],
    za = [
        [-1.044, 0, .217, .009, .008],
        [-.945, 0, .18, .071, .047],
        [-.812, 0, .104, .112, .075],
        [-.632, 0, .078, .147, .122],
        [-.418, 0, .099, .206, .161],
        [-.199, 0, .124, .253, .189],
        [-.017, 0, .159, .263, .218],
        [.204, 0, .194, .269, .235],
        [.387, 0, .255, .257, .231],
        [.51, 0, .314, .215, .21],
        [.632, 0, .339, .188, .18],
        [.704, 0, .307, .146, .119],
        [.753, 0, .284, .111, .063],
        [.886, 0, .309, .085, .057],
        [.974, 0, .326, .047, .041],
        [1.01, 0, .336, .009, .009]
    ];

function K2(t, o = !1, n = 1) {
    const i = Q(F).scale(new U(n, n, n)),
        l = o ? za : Ma,
        p = o ? ga : ya,
        r = ns(t, i, l, p, s2(o ? 1024 : 0, 1280, 1024, 256), 68, 52);
    for (const f of Yo) {
        const e = o ? 12640740 : 15855836;
        gn(t, i, f, [
            [.027, .153, -.924, .119, .039],
            [.097, .161, -.915, .147, .048],
            [.227, .193, -.944, .119, .046],
            [.352, .226, -1.013, .071, .028],
            [.416, .238, -1.081, .031, .011],
            [.429, .236, -1.105, .007, .004]
        ], p, e, 19);
        const c = o ? .173 : .208;
        gn(t, i, f, [
            [c, .161, .218, .193, .077],
            [c + .094, .118, .181, .199, .073],
            [c + .189, .081, .109, .154, .064],
            [c + .314, .052, .007, .102, .045],
            [c + .375, .047, -.117, .054, .029],
            [c + .391, .063, -.176, .012, .008]
        ], p, e, 24);
        const a = (o ? .502 : .538) * Jo,
            u = r(a * f, o ? .652 : .739, .002);
        V2(t, i, u, [.931 * f, .091, .353], o ? .024 : .019), at(t, i, q2, x => r(f * (1.986 - .44 * x), P2(o ? .668 : .743, .984, x), .0025), .0032, 22, 5), es(t, i, r, f, .368, .445, .936, o ? 1458542 : 2306889)
    }
    wa(t, i, [
        [-.189, .251, .079, .218],
        [-.166, .35, .078, .192],
        [-.149, .446, .059, .139],
        [-.152, .573, .037, .091],
        [-.208, .671, .019, .049],
        [-.237, .702, .007, .013]
    ], p), ct(t, i, r(-.265, .221), [-.263, .948, -.109], .967), zo(t, i, (f, e) => r(-1.075 + .393 * e, .212 + .103 * f, .0034), Mo(1), 15, 7);
    const s = r(0, .655);
    n0(t, Q(i, s[0], s[1], s[2], .062, -.25), q2, .027, .005, .014, 13, 5)
}
const va = [
    [-1.27, -.264, .186, .011, .007],
    [-1.171, -.142, .159, .062, .032],
    [-1.006, -.062, .104, .091, .057],
    [-.81, 0, .083, .124, .094],
    [-.59, 0, .067, .191, .122],
    [-.398, 0, .08, .242, .139],
    [-.163, 0, .087, .266, .156],
    [.117, 0, .084, .265, .148],
    [.317, 0, .111, .204, .128],
    [.44, 0, .183, .22, .134],
    [.533, 0, .206, .216, .142],
    [.625, 0, .178, .17, .103],
    [.776, 0, .155, .156, .078],
    [.887, 0, .151, .137, .078],
    [.948, 0, .166, .078, .056],
    [.966, 0, .177, .014, .014]
];

function $a(t) {
    const o = ns(t, F, va, be, s2(0, 1536, 1024, 256), 68, 48, !0);
    for (const n of Yo) {
        for (const r of [-.446, .269]) {
            const s = r < 0 ? -.065 : .086;
            gn(t, F, n, [
                [.155, .081, r, .094, .068],
                [.259, .086, r - .043, .104, .064],
                [.304, .097, r - .082, .097, .058],
                [.368, .069, r - .044, .088, .052],
                [.429, .051, r + s * .6, .101, .046],
                [.463, .044, r + s, .084, .039],
                [.48, .046, r + s, .016, .009]
            ], be, 12048469, 14);
            for (let f = 0; f < 3; f++) {
                const e = Q(F, n * (f === 1 ? .49 : .471), .042, r + s + .064 * (f - 1), n * (1.49 - .413 * (f - 1)));
                n0(t, e, W(9883213), .034, .029, .072, 11, 6)
            }
        }
        const i = Q(F, n * .117, .297, .513);
        n0(t, i, W(8635479), .102, .122, .098, 23, 14), V2(t, i, [n * .037, .031, .081], [.45 * n, .304, .854], .059);
        const l = Q(F, .077 * n, .225, .872);
        n0(t, l, W(9159498), .047, .031, .041, 12, 8), n0(t, Q(l, .006 * n, .023, .013), W(2578226), .016, .005, .02, 10, 5);
        const p = r => o(n * (1.575 + .272 * r), P2(.696, .974, r), .003);
        at(t, F, W(8203298), p, .007, 24, 6);
        for (let r = 0; r < 10; r++) {
            const s = p(.075 + r * .09),
                f = [
                    [s[0], s[1] - .003, s[2] - .014],
                    [s[0], s[1] - .003, s[2] + .014],
                    [s[0] - .003 * n, s[1] - .027, s[2]]
                ];
            t.polygon(F, W(P.cream, "weld"), f, [
                [0, 0],
                [1, 0],
                [.5, 1]
            ])
        }
        es(t, F, o, n, .41, .474, .766, 1662281);
        for (let r = 0; r < 11; r++) {
            const s = .094 + r * .042,
                f = .43 + .57 * A1((r + 1) * Jo / 12),
                e = o(n * .344, s, -.006);
            n0(t, Q(F, e[0], e[1], e[2], n * .255, -.38), W(r % 2 ? 11192393 : 3510348), .034 * f, .047 * f, .063 * f, 10, 6)
        }
    }
    ct(t, F, o(-.83, .303), [-.683, .728, 0], .941), zo(t, F, (n, i) => o(.861 + .337 * i, .291 + .086 * n, .0032), Mo(0), 11, 6)
}

function wn(t, o, n, i, l, p, r, s) {
    function f(e, c) {
        const [a, u, b, x] = a2(n, c);
        return [b * A1(e), u + x * q1(e), a, .972 - .106 * q0(10 * q1(e))]
    }
    for (const [e, c] of [
            [i, -.5 * Jo],
            [l, .5 * Jo]
        ]) t.patch(o, W(e), r, p, (a, u) => f(c + a * Jo, u), i0, !0);
    for (const e of Yo) at(t, o, W(s), c => f(e * Jo / 2, c), .0057, p);
    return r2(t, o, W(i), 2 * r, e => f(e * Y, 1), ([e, c]) => [.5 + e, .5 + c], !0), f
}

function he(t, o = 1, n = 16766237) {
    const i = Q(F).scale(new U(o, o, o)),
        l = o > .39,
        p = W(n),
        r = [
            [-.718, .392, .012, .014],
            [-.697, .367, .098, .061],
            [-.625, .261, .203, .146],
            [-.49, .18, .332, .222],
            [-.244, .153, .47, .252],
            [.041, .149, .496, .254],
            [.243, .151, .441, .241],
            [.448, .167, .339, .211],
            [.548, .178, .208, .146],
            [.594, .181, .088, .071],
            [.603, .184, .01, .009]
        ],
        s = (b, x) => {
            const h = Y * b,
                [d, m, y, g] = a2(r, x),
                z = q0(8 * q1(h)),
                w = l ? .012 * A1(13 * h + 34 * x) * z : 0;
            return [y * A1(h) * (1 + w), m + g * q1(h), d, .971 - .073 * z - .106 * q0(14 * (x - .718)) * ts(0, q1(h))]
        },
        f = l ? 40 : 20,
        e = l ? 34 : 15;
    t.patch(i, p, f, e, s, i0, !0, 1);
    for (const b of Yo) {
        r2(t, i, p, f, h => s(h, (b + 1) / 2), ([h, d]) => [.5 + h, .5 + d], b > 0), l && at(t, i, p, h => s(.25 * b, h), .0042, e);
        const x = Q(i, b * .404, .191, -.078, .14 * b, .114);
        n0(t, x, W(16762669), .117, .151, .326, l ? 28 : 13, l ? 17 : 8);
        for (let h = 0; h < 3; h++) {
            const d = Q(x, b * (h === 1 ? .101 : .081), (h - 1) * .056, -.083, .141 * b, (h - 1) * .171);
            n0(t, d, p, .031, .047, .186 - h * .018, l ? 16 : 9, l ? 9 : 5)
        }
    }
    const c = Q(i, 0, .512, .332, -.104, -.041, -.044);
    n0(t, c, p, .317, .307, .302, l ? 40 : 20, l ? 23 : 12);
    const a = Q(c, 0, -.074, .211),
        u = wn(t, a, [
            [.004, 0, .129, .072],
            [.059, -.003, .17, .082],
            [.109, -.011, .168, .069],
            [.166, -.012, .148, .055],
            [.213, -.005, .112, .041],
            [.242, .003, .067, .028],
            [.251, .006, .013, .008]
        ], 16743451, 16083736, l ? 16 : 7, l ? 11 : 6, 12075537);
    for (const b of Yo) {
        const x = [.656 * b, .111, .747],
            h = [.211 * b, .029, .225];
        if (l) {
            V2(t, c, h, x, .056);
            const d = u(b * .359, .418);
            n0(t, Q(a, ...d.slice(0, 3)), W(12667415), .012, .008, .021, 12, 6);
            const m = Q(c, .21 * b, .111, .193, 0, 0, -.17 * b);
            $1(t, m, W(7681815), [
                [-.033 * b, .021, .023],
                [0, .014, .006],
                [.031 * b, .004, -.026]
            ], .006, 9, 6)
        } else {
            const d = vt(c, h, x);
            n0(t, d, q2, .046, .023, .042, 10, 6), n0(t, Q(d, -.011, .02, .009), W(P.white), .012, .005, .012, 6, 3)
        }
    }
    if (l) {
        for (const b of Yo) {
            const x = Q(i, b * .308, .344, -.045, .065 * b, .15, -b * .303);
            $1(t, x, W(15698722), [
                [0, -.027, -.085],
                [0, .052, -.084],
                [0, .068, -.059],
                [0, .068, .058],
                [0, .052, .082],
                [0, -.027, .085]
            ], .013, 16, 8)
        }
        ct(t, i, [0, .406, -.222], [0, 1, -.068], .968), zo(t, i, (b, x) => {
            const h = s(-.076 + .067 * x, .297 + .082 * b);
            return Ft(h, -.001, .0035, 0)
        }, Mo(3), 12, 7)
    }
}

function Sa(t) {
    ke(t, F, 1.306, "pink", 1.573);
    const o = W(P.pink);
    $1(t, F, o, [
        [0, .169, .431],
        [0, .298, .529],
        [.016, .516, .522],
        [.013, .682, .404],
        [-.019, .872, .341],
        [-.036, 1.009, .397],
        [-.019, 1.076, .496]
    ], p => .091 + .076 * q0(4 * p) + .019 * q0(6 * (1 - p)), 34, 22);
    const i = Q(F, -.014, 1.067, .554, -.297, -.016, .054);
    n0(t, i, o, .178, .163, .212, 29, 18);
    const l = Q(i, 0, -.004, .126);
    wn(t, l, [
        [.006, .003, .121, .113],
        [.097, .004, .119, .104],
        [.156, -.023, .102, .104],
        [.192, -.052, .083, .086],
        [.204, -.061, .079, .081]
    ], P.cream, P.cream, 13, 12, 14845063), wn(t, l, [
        [.185, -.045, .091, .091],
        [.215, -.076, .078, .079],
        [.243, -.123, .067, .066],
        [.268, -.17, .045, .045],
        [.281, -.192, .02, .017],
        [.284, -.195, .006, .006]
    ], 1518395, 2373447, 12, 12, 1188660);
    for (const p of Yo) {
        V2(t, i, [.151 * p, .038, .087], [.874 * p, .181, .459], .041);
        for (let s = 0; s < 3; s++) {
            const f = .078 + .019 * s;
            $1(t, i, q2, [
                [.146 * p, .069, f],
                [.144 * p, .079, f + .003],
                [.141 * p, .089 + .004 * s, f + .007]
            ], .0033, 5, 4)
        }
        const r = Q(F, p * .494, .269, -.062, .224 * p, .257, -.173 * p);
        n0(t, r, o, .141, .129, .306, 26, 15);
        for (let s = 0; s < 4; s++) {
            const f = Q(r, p * (.104 - .009 * yn(s - 1)), .039 * s - .031, -.155, .046 * p, .069 * s);
            n0(t, f, W(s % 2 ? 16736413 : 16204167), .049, .053, .262 - .025 * s, 17, 9)
        }
    }
    for (let p = -1; p <= 1; p++) n0(t, Q(F, .071 * p, .272, -.522, -.314 * p, .863), W(p ? P.fuchsia : P.pink), .082, .071, .241 - .049 * yn(p), 16, 10)
}

function Ga(t, o) {
    const {
        launch: n,
        sink: i,
        finish: l
    } = Gs(t, o), p = o.rng(134795), r = {
        drift: .218,
        spin: .175
    };
    n("Orque", -5.06, -67.14, .718, .612, 1.144, c => K2(c), r), n("Crocodile", 2.831, -70.34, .528, .551, 1.276, $a, r), n("Dauphin", 2.2, -79.01, .807, .57, 1.136, c => K2(c, !0), r), n("Dauphin junior", 17.66, -79.28, -.721, .397, .773, c => K2(c, !0, .68), r), n("Flamant rose", -4.726, -84.514, .824, .69, .79, Sa, {
        ...r,
        hole: .596
    }), n("Grand canard", 20.609, -75.427, -1.057, .565, .776, he, r);
    for (const [c, a, u, b] of [
            [21.367, -75.824, -1.114, .199],
            [21.673, -75.934, -.931, .156],
            [21.661, -76.174, -.372, .144],
            [21.992, -76.068, -.535, .163],
            [22.177, -76.475, .441, .125],
            [16.493, -76.779, 1.14, .131],
            [16.609, -76.981, -.279, .13],
            [16.943, -76.727, -1.023, .166],
            [16.529, -76.529, -1.157, .159],
            [23.995, -72.767, -.814, .153],
            [24.227, -72.961, -.979, .14],
            [23.913, -73.418, -.549, .119],
            [-1.128, -64.636, -1.218, .133]
        ]) n("Caneton", c, a, u, .541 * b, .768 * b, x => he(x, b, b > .145 ? 16763924 : 16769346), {
        drift: .139,
        spin: .485
    });
    n("Canot Alcyon 180", -5.276, -77.523, -.594, .65, 1.027, E4, r);
    const s = [
        [-9.462, -70.346, .316, "rainbow", .985],
        [2.905, -65.276, 1.071, "azur", 1.033],
        [-2.57, -72.516, -.785, "clear", .962],
        [.428, -83.599, 2.273, "rose", 1.047]
    ];
    for (const [c, a, u, b, x] of s) n("Matelas · " + b, c, a, u, x * .495, x * 1.014, h => O4(h, b, x), r);
    for (const [c, a, u, b, x, h] of [
            [18.602, -76.33, -.941, P.red, P.cyan, 1.243],
            [18.171, -76.696, 2.441, P.blue, P.lemon, .918],
            [22.473, -74.958, .569, P.mint, P.fuchsia, 1.034],
            [23.838, -71.664, 1.841, P.lemon, P.red, .853]
        ]) n("Petit voilier", c, a, u, .113 * h, .219 * h, d => U4(d, b, x, h), {
        drift: .242,
        spin: .744
    });
    const f = [
        [-3.23, -64.974, 1.073, "fish"],
        [-6.893, -65.94, .979, "amber"],
        [.56, -66.203, 1.214, "confetti"],
        [3.954, -67.95, .968, "club"],
        [-6.91, -70.529, .843, "pink"],
        [-5.969, -70.86, 1.146, "tropic"],
        [-.18, -71.756, 1.077, "melon"],
        [3.961, -73.72, 1.09, "blue"],
        [-9.637, -74.664, .963, "azure"],
        [-9.103, -73.907, .762, "lemon"],
        [-1.52, -76.81, 1.295, "club"],
        [1.32, -81.944, .852, "fish"],
        [-6.613, -82.142, .942, "azure"],
        [-2.413, -85.078, 1.032, "lemon"],
        [-5.673, -88.35, 1.156, "melon"],
        [-9.686, -88.9, .854, "tropic"],
        [16.739, -74.04, .794, "melon"],
        [17.232, -74.707, .834, "azure"],
        [18.042, -81.136, .796, "fish"],
        [23.734, -80.69, .998, "pink"],
        [24.007, -75.84, .846, "tropic"],
        [21.87, -71.553, .978, "confetti"]
    ];
    for (const [c, a, u, b] of f) {
        const x = u * .5 + (b === "club" ? .052 : .008);
        n("Bouée · " + b, c, a, p() * Y, x, x, h => ke(h, F, u, b, p() * Y), {
            hole: .596,
            spin: .405,
            drift: .221
        })
    }
    const e = [
        [-2.406, -64.859, .289, 0],
        [-3.731, -65.453, .184, 2],
        [-9.544, -65.287, .297, 1],
        [-6.911, -68.613, .264, 5],
        [-7.273, -68.304, .19, 7],
        [-2.529, -69.84, .24, 1],
        [1.667, -65.694, .289, 3],
        [2.701, -68.151, .189, 2],
        [4.308, -68.934, .283, 1],
        [-.531, -72.379, .18, 0],
        [-6.719, -71.467, .265, 2],
        [-9.415, -72.212, .177, 4],
        [-2.33, -75.354, .332, 0],
        [-9.913, -75.358, .179, 5],
        [-6.943, -78.844, .304, 1],
        [.734, -77.263, .178, 4],
        [4.169, -79.398, .232, 6],
        [1.273, -82.734, .295, 5],
        [-4.02, -81.6, .237, 2],
        [-6.897, -81.526, .221, 3],
        [-9.513, -83.774, .23, 5],
        [3.355, -84.318, .302, 0],
        [-2.69, -87.29, .214, 3],
        [-5.13, -88.852, .178, 2],
        [-9.288, -89.55, .276, 0],
        [16.752, -71.933, .23, 3],
        [17.241, -72.116, .274, 1],
        [17.49, -71.718, .156, 0],
        [18.857, -80.641, .221, 4],
        [19.63, -77.149, .175, 6],
        [21.122, -74.038, .288, 0],
        [23.38, -76.012, .23, 1],
        [24.429, -80.514, .162, 3],
        [22.582, -71.257, .246, 2]
    ];
    for (const [c, a, u, b] of e) {
        const x = p() * Y;
        n("Ballon de plage", c, a, x, u + .005, u + .005, h => ua(h, u, b, x, p() * Y, p() * Y), {
            spin: .735,
            drift: .263
        })
    }
    for (const [c, a] of [
            [-8.67, -67.724],
            [-8.919, -67.877],
            [-8.61, -68.04],
            [-9.64, -68.13],
            [-4.163, -72.688],
            [.385, -74.831],
            [4.146, -83.275]
        ]) n("Water-polo", c, a, p() * Y, .119, .119, u => da(u, .111, p() * Y), {
        spin: .864,
        drift: .276
    });
    qa(n, i, p), l()
}

function qa(t, o, n) {
    const i = [
        [-9.662, -66.941, -.388, P.lemon, .32],
        [-9.067, -66.731, -.396, P.blue, .193],
        [-6.081, -64.587, 1.715, P.coral, .662],
        [-5.67, -65.012, 1.311, P.lemon, .473],
        [-6.395, -73.038, .78, P.lemon, -.352],
        [-5.879, -73.475, .93, P.coral, -.683],
        [-9.633, -78.809, .088, P.cyan, .762],
        [-10.133, -79.459, .296, P.fuchsia, -.236],
        [1.341, -75.147, -.519, P.blue, .365],
        [1.726, -75.191, -.119, P.mint, .247],
        [-2.526, -82.33, -.573, P.lime, 1.038],
        [-4.198, -88.422, .038, P.cyan, -.691],
        [3.526, -82.923, .783, P.fuchsia, -.448],
        [16.633, -78.513, -.292, P.fuchsia, .679],
        [19.573, -80.841, .256, P.lemon, .362],
        [24.083, -78.821, .125, P.orange, -.316]
    ];
    for (const [p, r, s, f, e] of i) {
        const c = p > 10 ? 1.127 : 1.482,
            a = .095 + .113 * c * Math.abs(e);
        t("Frite en mousse", p, r, s, a, c * .517, u => J4(u, f, c, e, n() * Y), {
            spin: .257,
            drift: .116
        })
    }
    for (const [p, r, s, f, e] of [
            [-10.077, -64.488, 2.573, P.lemon, P.blue],
            [-10.376, -64.788, -.516, P.coral, P.blue],
            [-1.724, -65.741, .809, P.lemon, P.red],
            [.495, -68.183, -.542, P.cyan, P.blue],
            [-8.637, -70.58, 2.537, P.red, P.cyan],
            [-8.539, -69.982, -.23, P.lemon, P.blue],
            [-8.912, -77.169, .119, P.lemon, P.red],
            [-9.446, -77.414, 1.95, P.cyan, P.lemon],
            [-6.908, -75.467, 1.723, P.green, P.blue],
            [4.327, -76.387, .915, P.coral, P.lemon],
            [3.911, -76.893, -.216, P.lemon, P.red],
            [4.492, -76.827, .056, P.cyan, P.blue],
            [-9.807, -85.853, -.762, P.cyan, P.blue],
            [-9.075, -86.111, 1.339, P.lemon, P.blue],
            [-7.254, -86.193, .546, P.coral, P.blue],
            [18.887, -78.464, .394, P.lemon, P.blue],
            [18.929, -78.079, 1.176, P.red, P.lemon],
            [22.689, -72.883, 1.954, P.lime, P.blue]
        ]) {
        const c = p > 10 ? .817 : 1;
        t("Planche de natation", p, r, s, .209 * c, .285 * c, a => ea(a, f, e, p > 10 ? 1 : 0, c), {
            drift: .163,
            spin: .297
        })
    }
    for (const [p, r] of [
            [-8.468, -69.269],
            [-8.721, -69.321],
            [-9.051, -77.48],
            [-8.701, -77.282],
            [4.507, -77.227],
            [4.137, -77.207],
            [3.892, -77.489],
            [-9.562, -85.618]
        ]) t("Pull-buoy", p, r, n() * Y, .108, .096, s => sa(s, n() > .5 ? P.red : P.blue, P.white), {
        drift: .154,
        spin: .503
    });
    const l = [P.red, P.orange, P.cyan, P.blue, P.lemon, P.green, P.pink];
    for (const [p, r, s] of [
            [23.995, -74.276, 8],
            [16.852, -73.28, 5],
            [19.443, -74.938, 4],
            [22.569, -81.384, 6]
        ]) {
        const f = n() * Y;
        for (let e = 0; e < s; e++) {
            const c = f + 2.39996323 * e,
                a = .111 * Math.sqrt(e + .33),
                u = l[(e + 2) % l.length];
            t("Balle creuse", p + a * Math.sin(c), r + a * Math.cos(c), c, .051, .051, b => la(b, u), {
                drift: .236,
                spin: 1.131
            })
        }
    }
    for (const [p, r, s, f, e, c, a] of [
            [2.523, -76.239, 1.316, P.lemon, P.blue, 1.168, .587],
            [-.894, -76.743, 1.653, P.coral, P.lemon, 1.387, .614],
            [-4.644, -76.241, 1.715, P.lime, P.red, .989, .523]
        ]) o("Cerceau d’immersion", p, r, s, u => ca(u, f, e, c, a));
    for (const [p, r, s] of [
            [3.624, -70.215, 0],
            [3.847, -70.318, 1],
            [2.011, -70.647, 3],
            [2.605, -71.162, 2],
            [3.809, -74.228, 0],
            [2.967, -74.568, 3],
            [1.813, -73.531, 4],
            [-2.771, -81.752, 5],
            [-3.063, -81.301, 2],
            [-2.747, -81.069, 4],
            [2.716, -83.392, 6],
            [2.982, -84.064, 5],
            [2.881, -84.442, 1],
            [4.35, -85.081, 0],
            [17.02, -75.957, 3],
            [17.208, -76.182, 1],
            [23.173, -72.794, 2]
        ]) o("Bâton lesté", p, r, n() * Y, f => aa(f, l[s], l[(s + 3) % 7], p > 10 ? .848 : 1.157));
    for (const [p, r, s] of [
            [3.616, -70.619, 3],
            [3.787, -71.17, 0],
            [3.553, -71.454, 4],
            [3.715, -73.623, 1],
            [3.552, -74.391, 2],
            [2.894, -78.814, 4],
            [3.764, -79.158, 0],
            [4.213, -79.517, 5],
            [-3.197, -81.109, 3],
            [-2.868, -81.485, 2],
            [-.832, -68.087, 1],
            [-1.137, -68.294, 5],
            [2.047, -83.449, 4],
            [2.213, -83.984, 3],
            [2.67, -84.196, 0],
            [17.28, -75.517, 0],
            [17.536, -75.687, 5],
            [22.081, -73.165, 4]
        ]) o("Anneau lesté", p, r, n() * Y, f => ra(f, l[s], l[(s + 3) % 7], p > 10 ? .079 : .104));
    for (const [p, r, s, f] of [
            [2.435, -73.482, .934, P.lemon],
            [2.841, -73.552, 1.176, P.lemon],
            [3.639, -82.167, -.38, P.cyan],
            [4.087, -82.31, -.973, P.cyan]
        ]) {
        const e = o("Palme", p, r, s, c => ia(c, f));
        e.position.y -= .0034
    }
    for (const [p, r, s, f] of [
            [2.773, -73.911, 1.524, P.cyan],
            [3.78, -81.797, -1.936, P.lemon],
            [2.713, -69.552, .68, P.red],
            [16.77, -73.781, 2.77, P.red]
        ]) o("Lunettes de natation", p, r, s, e => fa(e, f, p > 10 ? .869 : 1.074))
}
export {
    Ko as $, A0 as A, n0 as B, $1 as C, vt as D, ho as E, Ft as F, S as G, Ls as H, B as I, ec as J, Rt as K, $n as L, Ms as M, pt as N, O0 as O, c2 as P, b0 as Q, Ia as R, O3 as S, w0 as T, Va as U, _a as V, B1 as W, E as X, k as Y, g0 as Z, nt as _, L1 as a, Ho as a0, Gs as a1, tn as a2, i3 as a3, Q0 as a4, j0 as a5, Y0 as a6, B0 as a7, no as a8, _1 as a9, xn as aa, Ga as ab, Ba as ac, Wa as ad, Xa as ae, Da as af, Ca as ag, gs as ah, L2 as ai, Ut as aj, h1 as b, L0 as c, V as d, O as e, W as f, K as g, f0 as h, q0 as i, Y as j, P2 as k, N0 as l, X1 as m, Me as n, G0 as o, L as p, F as q, z0 as r, mo as s, N as t, i0 as u, q as v, An as w, C1 as x, io as y, Q as z
};