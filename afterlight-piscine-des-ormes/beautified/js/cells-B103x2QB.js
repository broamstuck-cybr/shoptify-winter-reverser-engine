import {
    o as m,
    q as f
} from "./load-CvGTLJ4P.js";
import {
    a5 as u
} from "./pool-Bq9Pi5Nt.js";
import {
    W as l
} from "./span-transfer-eEsnlPBS.js";
import "./surfaces-vkh-UNcs.js";
import "./engine-DGWLjpSb.js";
import "./geometry-DDkuJxGa.js";
import "./desktop-model-BJZS8uzA.js";
import "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";
import "./teaching-D_acCtQJ.js";
import "./index-CoKVkwCL.js";
import "./load-CSCIEYIz.js";
import "./batch-BPzNVgIu.js";
import "./iris-DwKJuJb9.js";
import "./plunge-parts-Cs7r2_Zx.js";
import "./cloth-streams-Dcm3VvdB.js";
import "./television-Bp_00w9P.js";

function z(a, s = !1) {
    for (const t of a.batches) {
        const {
            geometry: i,
            actor: n,
            pass: p,
            part: o
        } = t;
        if (n !== 0 && n !== 3 || i.index.count < 18e3 || p !== "solid" && p !== "garden" && p !== "cut") continue;
        const e = o === "plant" || o === "return" || o === "service" ? 2.35 : o === "garden" || o === "neighbours" || o === "backyard" ? 2.74 : 1.43,
            r = u(i, [{
                start: 0,
                end: i.index.count
            }], e);
        if (!(r.length < 2)) {
            if (n === 3)
                for (const c of r) c.box.expandByScalar(.055);
            m(t, r, s), t.drawSpans = s ? l(r) : r
        }
    }
    for (const t of a.batches) t.drawSpans || f(t);
    return a
}
export {
    z as partition
};