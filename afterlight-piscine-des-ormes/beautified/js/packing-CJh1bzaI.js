import "./engine-DGWLjpSb.js";
import {
    f as V
} from "./cloth-streams-Dcm3VvdB.js";
import {
    au as z
} from "./pool-Bq9Pi5Nt.js";
import {
    V as g,
    a as q,
    F as C,
    v as T
} from "./geometry-DDkuJxGa.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";

function N(r, o) {
    return r.contacts = z(r, o), r.streams = E(r), r
}

function j(r) {
    const o = r.attributes.position,
        c = r.attributes.normal,
        n = r.index.array,
        s = new Uint8Array(o.count);
    for (const t of n) s[t] < 3 && s[t]++;
    const f = new g,
        y = new g,
        h = new g,
        i = [null, new g, new g, new g];
    let e, d = 0;
    for (let t = 0; t < n.length - 5; t += 3) {
        const M = n[t],
            k = n[t + 1],
            B = n[t + 2],
            x = n[t + 3],
            D = n[t + 4],
            F = n[t + 5],
            a = Math.min(M, k, B, x, D, F);
        if (Math.max(M, k, B, x, D, F) - a !== 3 || s[a] + s[a + 1] + s[a + 2] + s[a + 3] !== 6 || (1 << M - a | 1 << k - a | 1 << B - a | 1 << x - a | 1 << D - a | 1 << F - a) !== 15) continue;
        f.fromBufferAttribute(o, a), y.fromBufferAttribute(c, a);
        let m = 1,
            v = !0;
        for (let l = 1; l <= 3; l++) {
            if (y.dot(h.fromBufferAttribute(c, a + l)) < .99999) {
                v = !1;
                break
            }
            i[l].fromBufferAttribute(o, a + l).sub(f), i[l].lengthSq() > i[m].lengthSq() && (m = l)
        }
        if (!v) continue;
        const b = m % 3 + 1,
            p = b % 3 + 1,
            A = i[b].length(),
            w = i[p].length();
        if (A < .0016 || w < .0016 || A > 2 || w > 2 || Math.abs(i[b].dot(i[p])) > .002 * A * w || h.addVectors(i[b], i[p]).distanceToSquared(i[m]) > 1e-10) continue;
        e || (e = new Uint16Array(o.count * 4));
        const L = Math.round(A * 32767.5),
            U = Math.round(w * 32767.5),
            u = a * 4;
        e[u + 1] = e[u + 4 * m] = e[u + 4 * b] = e[u + 4 * p + 1] = L, e[u + 3] = e[u + 4 * m + 2] = e[u + 4 * b + 3] = e[u + 4 * p + 2] = U, d++, t += 3
    }
    return e && r.setAttribute("margins", new q(e, 4, !0)), d
}

function S(r) {
    const o = r.array,
        c = new C(o.length, r.itemSize);
    for (let n = 0; n < o.length; n++) c.array[n] = T.toHalfFloat(o[n]);
    return c
}

function E(r) {
    let o = 0,
        c = 0;
    for (const {
            geometry: n,
            material: s
        }
        of r.batches) {
        const f = n.attributes;
        if (f.normal.normalized) continue;
        const {
            family: y
        } = V(s.name);
        !s.transparent && !s.alphaTest && ([4, 5, 6, 7, 11].includes(y) || s.name === "wood") && (c += j(n), f.margins && (o -= f.margins.array.byteLength));
        const h = f.normal.array,
            i = new Int16Array(h.length);
        for (let t = 0; t < h.length; t++) i[t] = Math.round(32767 * Math.max(-1, Math.min(h[t], 1)));
        n.setAttribute("normal", new q(i, 3, !0)), n.setAttribute("color", S(f.color)), o += i.byteLength * 2;
        const e = f.lightData.array;
        let d = !1;
        for (let t = 0; t < e.length; t += 3)
            if (e[t] >= 0) {
                d = !0;
                break
            } d || (n.setAttribute("lightData", S(f.lightData)), o += e.byteLength / 2)
    }
    return {
        saved: o,
        edges: c
    }
}
export {
    j as faceEdges, E as packForDisplay, N as packRuins
};