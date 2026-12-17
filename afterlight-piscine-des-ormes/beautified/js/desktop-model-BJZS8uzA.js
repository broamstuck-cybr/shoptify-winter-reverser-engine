const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./batch-BPzNVgIu.js", "./span-transfer-eEsnlPBS.js", "./pool-Bq9Pi5Nt.js", "./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./acoustics-Dt6aS7Gy.js", "./textiles-C-hr_vtY.js", "./teaching-D_acCtQJ.js", "./iris-DwKJuJb9.js", "./batch-DV-7cqwW.js", "./debris-FyMuzHi6.js", "./wing-DdD6vOrH.js", "./desktop-ruins-CmzcsHad.js", "./packing-CJh1bzaI.js", "./cloth-streams-Dcm3VvdB.js"]))) => i.map(i => d[i]);
import {
    J as p,
    _ as m,
    I as h
} from "./pool-Bq9Pi5Nt.js";
import "./engine-DGWLjpSb.js";
import {
    O as k,
    r as _,
    H as y
} from "./span-transfer-eEsnlPBS.js";
import {
    b as L,
    c as d,
    S as R,
    e as E,
    i as A,
    V as I,
    a as x,
    F as D
} from "./geometry-DDkuJxGa.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";
import "./teaching-D_acCtQJ.js";

function P(e) {
    const n = _(e),
        r = 2 * Math.PI;
    for (const [t, {
            clock: o,
            r: a,
            rate: c
        }] of e.entries()) {
        if (!o) continue;
        const i = n.moving[t],
            u = i.group,
            f = Math.round(-r / c);
        if (o === "hall") {
            const s = a[2] === 0 ? 0 : 70500 / f;
            i.callback = l => {
                u.rotation.z = -(s + l / f) * r
            }
        } else if (o === "gardens") i.callback = s => {
            u.rotation.set(0, a[1], -r * ((19 * 3600 + 2100 + s) % f) / f, "YXZ")
        };
        else if (o === "approach") i.callback = s => {
            u.rotation.z = -r * ((s + 19 * 3600 + 2100) % f) / f
        };
        else throw Error("Unknown clock drive")
    }
    return n
}

function w(e, n, r, t) {
    if (!t) return new x(e, n, r);
    const o = e.byteOffset === 0 && e.byteLength === e.buffer.byteLength;
    return new D(o ? e.buffer : e, n, r)
}

function b({
    actors: e,
    ...n
}) {
    const r = new Map;
    for (const t of n.batches) {
        const {
            geometry: o,
            material: a
        } = t, c = new L;
        c.setIndex(w(...o.index)), o.range && c.setDrawRange(o.range.start, o.range.count);
        for (const [i, ...u] of o.attributes) c.setAttribute(i, w(...u));
        if (c.boundingBox = new d().copy(o.box), c.boundingSphere = new R().copy(o.sphere), t.geometry = c, t.drawSpans && (t.drawSpans = k(t.drawSpans, !!t.dynamic, t.drawParts)), a && !n.compact && (r.has(a) || r.set(a, new E({
                ...a,
                color: new A().fromArray(a.color)
            })), t.material = r.get(a)), t.ranges)
            for (const i of t.ranges) i.box = new d().copy(i.box)
    }
    if (n.atlas)
        for (const t of n.atlas.charts)
            for (const o of ["origin", "normal", "u", "v"]) t[o] = new I().copy(t[o]);
    return e && Object.assign(n, P(e)), n
}

function S(e, n, r, t, o, a) {
    return h(() => e === 1 ? new Worker(new URL("" + new URL("desktop.worker-4QqIwDgY.js", import.meta.url).href, import.meta.url), {
        type: "module"
    }) : new Worker(new URL("" + new URL("desktop-second.worker-CX5oMJbH.js", import.meta.url).href, import.meta.url), {
        type: "module"
    }), e === 1 ? {
        key: e,
        registry: n,
        pack: !!r,
        listSurfaces: !!a
    } : {
        key: e,
        sort: o
    }, t, r, a)
}
async function g(e, n, r, t, o = !1, a) {
    if (e !== 1 && e !== 2) throw Error("Unknown desktop wing " + e);
    if (typeof Worker == "function") try {
        const s = await S(e, n, r, t, o, a);
        if (r && (!s.streams || typeof s.contacts != "boolean")) throw Error("Desktop worker returned an unprepared model");
        return b(s)
    } catch (s) {
        r && await r, p(t), console.info("Building desktop wing on the main thread", s.message)
    }
    if (e === 2) {
        const s = await m(() => import("./batch-BPzNVgIu.js").then(l => l.b), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]), import.meta.url);
        return p(t), s.secondBatches()
    }
    const [{
        buildWorld: c
    }, i, u] = await Promise.all([m(() => import("./batch-DV-7cqwW.js"), __vite__mapDeps([9, 2, 3, 4, 5, 6, 10, 11]), import.meta.url), r && m(() => import("./desktop-ruins-CmzcsHad.js"), __vite__mapDeps([12, 13, 3, 4, 14, 2, 5, 6]), import.meta.url), r]);
    p(t);
    const f = c(n);
    return i ? i.prepareDesktopRuins(f, u) : f
}

function V({
    registry: e,
    version: n
}, r, t) {
    const o = y(n, "contact", void 0, r).then(a => {
        if (a.byteLength < 4) throw Error("Incomplete pool contact field");
        return a
    });
    return g(1, e, o, r, !1, t)
}

function j(e) {
    return g(2, null, null, e, !0)
}
async function Y(e, n) {
    if (typeof Worker == "function") try {
        const r = await h(() => new Worker(new URL("" + new URL("details.worker-CYYHw-2G.js", import.meta.url).href, import.meta.url), {
                type: "module"
            }), {
                compact: e
            }, n),
            {
                batches: t,
                firstGrid: o,
                mineral: a
            } = b(r),
            c = t.splice(o).map(i => i.geometry);
        return {
            batches: t,
            grids: c,
            mineral: a
        }
    } catch (r) {
        p(n), console.info("Preparing pool details locally", r.message)
    }
}
export {
    g as desktopModel, V as desktopRuins, j as desktopTeaching, b as restore, Y as teachingDetails
};