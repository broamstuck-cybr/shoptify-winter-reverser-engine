import {
    packRuins as o
} from "./packing-CJh1bzaI.js";
import {
    a1 as n,
    a7 as e
} from "./pool-Bq9Pi5Nt.js";
import {
    p as i,
    t as p
} from "./cloth-streams-Dcm3VvdB.js";
import "./engine-DGWLjpSb.js";
import "./geometry-DDkuJxGa.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";

function g(r, t) {
    return o(r, t), s(r)
}

function s(r) {
    n(r.batches), r.clothData = i(r.batches);
    for (const t of r.batches)
        if (p(t), t.material.name !== "linkEnvelope")
            for (const a of t.ranges ?? []) a.parts = e(t.geometry, a.start, a.end, t.motionRadius);
    return r
}
export {
    g as prepareDesktopRuins, s as preparePackedRuins
};