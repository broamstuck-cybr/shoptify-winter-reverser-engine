import {
    bM as S,
    c5 as d,
    c6 as y,
    bO as w,
    c3 as x,
    bl as p,
    c0 as i,
    c1 as n,
    bZ as A,
    c7 as G,
    c2 as g
} from "./acoustics-Dt6aS7Gy.js";
import "./pool-Bq9Pi5Nt.js";
import "./engine-DGWLjpSb.js";
import "./geometry-DDkuJxGa.js";
import "./textiles-C-hr_vtY.js";
const {
    PI: T,
    sin: f
} = Math, m = 2 * T / p, k = o => new Float32Array(Math.ceil(o * p));

function W(o) {
    return x(o, .88, e => {
        let t = 0,
            s = 0,
            a = 0;
        for (let l = 0; l < e.length; l++) {
            const r = o() - .5;
            s += .037 * (r - s), t += .21 * (r - t), a += .53 * (r - a);
            const u = m * l * 6.34,
                c = m * l * 121.4 + .45 * f(u),
                M = 1 + .21 * f(u * 2) + .16 * f(c);
            e[l] = (.71 * s + .46 * t + .12 * a + .061 * f(c) + .023 * f(2.98 * c)) * M
        }
        for (let l = .015; l < e.length / p; l += 1 / 6.34) i(e, o, l, .004, .008, 139, 1188, .53), n(e, l, 374, .017, .067)
    })
}

function b(o, e) {
    const t = k(.495);
    for (const [s, a] of [
            [.003, 1],
            [.016, .42],
            [.043, .16],
            [.079, .071]
        ]) i(t, o, s, .001, .014, 66, e ? 751 : 1433, 1.35 * a), i(t, o, s + .003, 4e-4, .004, 506, 4550, (e ? .3 : .65) * a), n(t, s, e ? 117 : 189, .064, .16 * a, -.013), n(t, s + .004, e ? 416 : 695, .045, .062 * a), n(t, s + .009, 1186, .046, .024 * a);
    return e && i(t, o, .01, .03, .059, 920, 3900, .078), g(t, .038)
}

function j(o) {
    const e = k(.92);
    i(e, o, .009, .016, .069, 319, 1573, .161);
    let t = 1;
    for (let s = .107; s < .569; s += .146 * t) i(e, o, s, 3e-4, .003, 457, 5103, .71 * t), n(e, s, 419, .035, .071 * t), n(e, s + .001, 1282, .048, .084 * t), n(e, s + .002, 2774, .021, .054 * t), n(e, s + .005, 3621, .037, .014 * t), t *= .8;
    return g(e, .016)
}

function h(o, e) {
    const t = e % 2 ? 1 : -1,
        s = e > 3 ? 3.63 : 1.45,
        a = A(o, .077, .065, t, s),
        l = G(o, t, s);
    for (let r = 0; r < l.length; r++) a[r] = .73 * a[r] + .41 * l[r];
    return (e === 2 || e === 5) && n(a, .049, 516 + 33 * o(), .022, .014), a
}

function* v() {
    const e = S(1143127569);
    yield ["catch", d("contactor", 1143127569)], yield ["rail", W(e)];
    for (let t = 0; t < 2; t++) yield ["sole" + t, h(e, t)];
    yield ["close", b(e, !0)], yield ["open", b(e, !1)], yield ["tube", yield* y("tube", 1143127569)], yield ["starter", d("starter", 89171)], yield ["slat", d("shutter", 77193)], yield ["token", j(e)];
    for (let t = 2; t < 8; t++) yield ["sole" + t, h(e, t)];
    yield ["fan", yield* y("impeller", 1143127569)], yield ["rain", w.glass(e)]
}
typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && (self.onmessage = ({
    data: {
        id: o
    }
}) => {
    for (const e of v())
        if (e) {
            const [t, s] = e;
            self.postMessage({
                id: o,
                name: t,
                pcm: s
            }, [s.buffer])
        } self.postMessage({
        id: o,
        done: !0
    })
});
export {
    v as traverseTakes
};