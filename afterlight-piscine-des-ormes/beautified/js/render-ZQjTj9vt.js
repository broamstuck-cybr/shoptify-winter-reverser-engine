const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./audio.worker-CT_0p8M-.js", "./acoustics-Dt6aS7Gy.js", "./pool-Bq9Pi5Nt.js", "./engine-DGWLjpSb.js", "./geometry-DDkuJxGa.js", "./textiles-C-hr_vtY.js"]))) => i.map(i => d[i]);
import {
    T as qe,
    t as Be,
    f as De,
    U as P,
    k as Pe,
    n as je,
    o as ve,
    g as Ue
} from "./index-CoKVkwCL.js";
import {
    restore as Ce
} from "./desktop-model-BJZS8uzA.js";
import {
    _ as Re,
    I as Ge,
    J as me
} from "./pool-Bq9Pi5Nt.js";
import {
    J as Ee,
    h as Ae
} from "./span-transfer-eEsnlPBS.js";
import {
    aH as J,
    bm as Ie,
    G as le,
    aJ as W,
    bl as Ve,
    bn as Z,
    bo as _e,
    bf as te,
    bp as he,
    H as We,
    aK as Oe
} from "./acoustics-Dt6aS7Gy.js";
import "./engine-DGWLjpSb.js";
import {
    W as Qe,
    w as $e,
    aw as He,
    x as Ne,
    ak as Je,
    j as Ze,
    aT as Ke,
    aQ as Xe,
    a3 as Ye,
    D as et,
    d as tt,
    V as Se,
    u as nt,
    Q as ot
} from "./geometry-DDkuJxGa.js";
import "./load-CSCIEYIz.js";
import "./teaching-D_acCtQJ.js";
import "./batch-BPzNVgIu.js";
import "./iris-DwKJuJb9.js";
import "./plunge-parts-Cs7r2_Zx.js";
import "./cloth-streams-Dcm3VvdB.js";
import "./textiles-C-hr_vtY.js";
const ge = [
        [0, -2.42, "z", 16767685, 6.9],
        [0, -5.5, "x", 16375742, 5.3],
        [4.4, -5.5, "x", 14742764, 7.7],
        [8.8, -5.5, "x", 16770735, 4.8],
        [13.2, -5.5, "x", 13628909, 6.8],
        [17.6, -5.5, "x", 13232109, 5.6],
        [17.6, -8.58, "z", 13756666, 7.3]
    ].map(([e, a, n, i, o], d) => ({
        x: e,
        y: 2.665,
        z: a,
        axis: n,
        color: i,
        glow: o,
        fx: 31 + d
    })),
    {
        min: fe,
        max: X,
        abs: Y,
        sin: se,
        cos: xe,
        hypot: E,
        floor: be
    } = Math,
    ce = e => X(0, fe(1, e));

function _(e, a, n) {
    const i = ce((n - e) / (a - e));
    return i * i * (3 - 2 * i)
}
const H = (e, a, n, i = .044) => e.setTargetAtTime(a, n, i),
    ne = [{
        key: "nightDoor",
        x: 0,
        z: 0,
        rate: .93
    }, {
        key: "mallDoor",
        x: J,
        z: -W,
        rate: 1.04
    }],
    oe = Z,
    ae = J - Z,
    re = -le + Z,
    ee = -le - Z,
    at = [
        [3, 8.917, 0, .107],
        [3, 8.917, 0, .35],
        [1, 13.71, 4.19, .075]
    ];

function ye(e, a, n, i, o) {
    return a > 0 && n > 0 ? _(0, .79, (a * n - e * i) / o) : i > 0 && e > 0 ? _(0, .79, (i * e - n * a) / o) : 0
}

function we(e, a, n, i) {
    const {
        x: o,
        y: d,
        z: F,
        yaw: f
    } = a, b = e.y - d, S = e.x - o, k = e.z - F, z = X(.01, E(S, k)), u = ye(o - oe, F - re, e.x - oe, e.z - re, z), v = ye(ae - o, ee - F, ae - e.x, ee - e.z, z), h = X(u, v), j = v && (!u || F < ee), A = (j ? ae : oe) - o, I = (j ? ee : re) - F, U = h ? E(A, I) + E(S - A, k - I) : z, q = E(z + (U - z) * h, b), D = S + (A - S) * h, V = k + (I - k) * h, O = X(.48, E(D, V, b)), K = X(0, (D * se(f) + V * xe(f)) / O), T = .9 * (D * xe(f) - V * se(f)) / O, M = e.door ? 0 : _(0, .48, F) * (1 - a.nightDoor) + _(-W, -W - .48, F) * (1 - a.mallDoor), R = e.level * (1 - .59 * u) * (1 - .59 * v) * (1 - .83 * M) / E(1, q / e.reach), t = e.hz * (1 - .47 * K) / (1 + 4.3 * h + 2.8 * fe(u, v) + 7 * M);
    return i ? (e.stereo.pan.value = T, e.filter.frequency.value = t, e.gain.gain.value = R) : (H(e.stereo.pan, T, n, .024), H(e.filter.frequency, t, n), H(e.gain.gain, R, n, e.door ? .019 : .042)), q
}

function rt() {
    let e, a, n, i, o = !0,
        d = !1,
        F, f, b = .61,
        S = 0,
        k = 0,
        z = -1 / 0;
    const u = new Map,
        v = new Set,
        h = new Map,
        j = [0, 0];

    function A() {
        if (!d) {
            clearTimeout(F);
            try {
                if (!e) {
                    const t = globalThis.AudioContext || globalThis.webkitAudioContext;
                    if (!t) return;
                    e = new t({
                        latencyHint: "interactive"
                    });
                    const c = e.createBiquadFilter();
                    c.type = "highpass", c.frequency.value = 41, a = e.createGain(), a.gain.value = 0, a.connect(c).connect(e.destination);
                    const s = e.createBiquadFilter();
                    s.frequency.value = 4130, c.connect(s);
                    for (const [l, y, g] of [
                            [.0067, -.68, .164],
                            [.0114, .71, .143],
                            [.043, -.18, .082]
                        ]) {
                        const p = e.createDelay(.05),
                            r = e.createStereoPanner(),
                            w = e.createGain();
                        p.delayTime.value = l, r.pan.value = y, w.gain.value = g, s.connect(p).connect(r).connect(w).connect(e.destination)
                    }
                }
                o = !1, e.state !== "running" && e.resume().catch(() => {})
            } catch {
                R()
            }
        }
    }

    function I({
        name: t,
        pcm: c
    }) {
        if (!e || u.has(t)) return;
        const s = e.createBuffer(1, c.length, Ve);
        s.copyToChannel(c, 0), u.set(t, s)
    }

    function U() {
        if (n || (n = new Ie(() => new Worker(new URL("" + new URL("audio.worker-ChNEUHuf.js", import.meta.url).href, import.meta.url), {
                type: "module"
            })), n.send({}, I)), !!n.failed) {
            if (!i) i = !0, Re(async () => {
                const {
                    traverseTakes: t
                } = await import("./audio.worker-CT_0p8M-.js");
                return {
                    traverseTakes: t
                }
            }, __vite__mapDeps([0, 1, 2, 3, 4, 5]), import.meta.url).then(({
                traverseTakes: t
            }) => {
                e && (i = t())
            }).catch(() => {});
            else if (i !== !0) {
                const t = i.next();
                t.done ? i = !0 : t.value && I({
                    name: t.value[0],
                    pcm: t.value[1]
                })
            }
        }
    }

    function q(t, c, s, l, y, g, p, r, w, L = !1, x = !1) {
        const m = u.get(c);
        if (!m) return;
        const B = e.createBufferSource(),
            G = e.createGain(),
            Q = e.createStereoPanner(),
            C = {
                src: B,
                gain: G,
                stereo: Q,
                x: s,
                y: l,
                z: y,
                level: g,
                reach: r,
                hz: w,
                door: L
            };
        B.buffer = m, B.loop = x, B.playbackRate.value = p;
        const N = e.currentTime;
        s == null ? (G.gain.value = g, Q.pan.value = l, B.connect(G)) : (C.filter = e.createBiquadFilter(), C.filter.Q.value = -1, B.connect(C.filter).connect(G)), G.connect(Q).connect(a);
        const $ = C.filter ? we(C, t, N, !0) / 343 : 0;
        B.onended = () => {
            B.disconnect(), C.filter?.disconnect(), G.disconnect(), Q.disconnect(), v.delete(C)
        }, v.add(C);
        const Fe = x ? ((t.time * p + .073 * Y(s - y)) % m.duration + m.duration) % m.duration : 0;
        return B.start(N + (x ? 0 : $), Fe), C
    }

    function D(t, c, s, l, y, g, p, r, w, L, x = !1) {
        const m = h.get(c);
        if (p < 35e-5) m && (H(m.gain.gain, 0, e.currentTime, .022), m.retired = !0, m.src.stop(e.currentTime + .15), h.delete(c));
        else if (m) m.level = p, m.hz = L, m.x = l, x && H(m.src.playbackRate, r, e.currentTime, .031);
        else {
            const B = q(t, s, l, y, g, p, r, w, L, x, !0);
            B && h.set(c, B)
        }
    }

    function V(t, c, s) {
        const {
            key: l,
            x: y,
            z: g,
            rate: p
        } = ne[c], r = t[l], w = f[l], L = r - w, x = Math.sign(L);
        x && x !== j[c] && q(t, "catch", y + .36, 2.31, g, .129, x > 0 ? p : p * .86, 3.1, 4760, !0), x && (!r || r === 1) && (q(t, r ? "open" : "close", y + r * .66, r ? 2.18 : 1.22, g, r ? .226 : .314, p, 3.3, 6230, !0), E(t.x - y, t.z - g) < 6.6 && q(t, "slat", y - r * .67, 2.26, g, .084, 1.16 * p, 2.1, 4710, !0)), j[c] = r === 1 || r === 0 ? 0 : x;
        const m = ce(Y(L) * .8 / s);
        D(t, l, "rail", y + .42 * r, 2.25, g, .163 * Math.sqrt(m), p * (.58 + .49 * m), 2.8, 4870, !0)
    }

    function O(t) {
        const {
            x: c,
            z: s,
            nightDoor: l,
            mallDoor: y,
            time: g
        } = t;
        for (const [r, w] of ge.entries()) {
            const L = E(c - w.x, s - w.z),
                x = r === 3 ? g % 8.917 : (g + 4.19) % 13.71,
                m = r === 3 ? x < .107 || x > .186 && x < .35 : r === 1 && x < .075,
                G = .049 * (r === 3 ? 1.68 : r === 1 ? 1.24 : .84) * _(7.42, 3.8, L) * (m ? .085 : 1);
            D(t, r, "tube", w.x, w.y, w.z, G, 1, 1.89, r === 3 ? 6330 : 3620)
        }
        D(t, "counter", "fan", 8.53, .84, -6.59, .065 * _(9, 4, Y(c - 8.53)), .74, 2.17, 1390), D(t, "night", "fan", 0, 1.9, .7, (.041 + .064 * l) * _(8.6, 1.4, E(c, s)), .95, 3.67, 820 + 1390 * l);
        const p = _(10.84, 2.7, E(c - J, s + W));
        D(t, "roof", "rain", J, 2.17, -W - .47, p * (.094 + .135 * y), .91, 4, 1510 + 5570 * y);
        for (const r of v) r.filter && !r.retired && we(r, t, e.currentTime, !1)
    }

    function K(t, c) {
        const {
            time: s,
            speed: l,
            walk: y,
            x: g,
            z: p,
            y: r
        } = t;
        V(t, 0, c), V(t, 1, c);
        for (const [G, Q, C, N] of at) {
            if (be((s + C - N) / Q) === be((f.time + C - N) / Q)) continue;
            const $ = ge[G];
            E(g - $.x, p - $.z) < 7 && q(t, "starter", $.x, $.y, $.z, N === .107 ? .137 : .214, G === 3 ? .94 : 1.17, 2.45, 7300)
        }
        if (g < 4.05 != f.x < 4.05 && Y(p + le) < 1.6 && s - z > 24 && (z = s, q(t, "token", 4.05, .723, -4.61, .287, 1.02, 2.21, 6650)), l < .11 || r > 1.82 || p > 0 || p < -W) {
            b = .6;
            return
        }
        const w = y - f.walk;
        if (!(w > 0 && w <= l * c + .48) || (b += w / (.48 + .17 * l), b < 1)) return;
        b %= 1;
        const L = S++ % 4 + (l > 2.48 ? 4 : 0),
            x = L % 2 ? 1 : -1,
            m = u.has("sole" + L) ? "sole" + L : "sole" + L % 2,
            B = (.53 + .112 * fe(4.2, l)) * (.72 + .28 * _(.98, 1.54, r));
        q(t, m, null, x * .155, null, B, .97 + .058 * se(4.7 * s))
    }

    function T(t) {
        if (d) return;
        if (!t.enabled || !(t.weight > 0)) {
            M();
            return
        }
        if (o && A(), !e) return;
        U();
        const c = e.currentTime,
            s = t.time - f?.time;
        if (t.weight !== f?.weight && H(a.gain, 1.72 * ce(t.weight), c, .033), s > 0 && s < .48) K(t, s);
        else if (s !== 0) {
            j.fill(0), t.time < z && (z = -1 / 0), b = .61;
            for (const l of v)(!l.src.loop || l.door) && l.src.stop();
            for (const {
                    key: l
                }
                of ne) h.delete(l)
        }
        c >= k && (O(t), k = c + 1 / 36), f = {
            time: t.time,
            weight: t.weight,
            x: t.x,
            walk: t.walk,
            nightDoor: t.nightDoor,
            mallDoor: t.mallDoor
        }
    }

    function M() {
        if (!(o || !e)) {
            o = !0, f = null, H(a.gain, 0, e.currentTime, .015);
            for (const t of v)(!t.src.loop || t.door) && t.src.stop(e.currentTime + .109);
            for (const {
                    key: t
                }
                of ne) h.delete(t);
            F = setTimeout(() => {
                o && e?.suspend().catch(() => {})
            }, 195)
        }
    }

    function R() {
        d = !0, clearTimeout(F), n?.dispose();
        for (const t of v) t.src.stop();
        v.clear(), h.clear(), u.clear(), e?.close().catch(() => {}), e = n = a = i = f = null
    }
    return {
        start: A,
        pause: M,
        update: T,
        dispose: R
    }
}
const it = "e49fff5f0352484f",
    st = {
        version: it
    },
    ct = {
        bounds: [-Z, 0, -W, J + Z, 2.84, 0],
        probes: [112, 14, 60],
        floor: [2016, 1100]
    },
    {
        bounds: ke,
        probes: [ue, pe, de],
        floor: [ze, Te]
    } = ct,
    ie = ue * pe * de * 6 * 4;

function lt(e) {
    const a = n => "./deluge/traverse-gi/" + n + ".bin.gz?v=" + st.version;
    return {
        traverseContacts: a(e ? "corners-s" : "corners"),
        traverseField: a("light")
    }
}

function Le(e, a) {
    return e.name = "La Traverse · " + a, e.minFilter = e.magFilter = Ne, e.generateMipmaps = !1, e.unpackAlignment = 1, e.onUpdate = n => {
        const {
            width: i,
            height: o,
            depth: d
        } = n.image;
        n.image = {
            width: i,
            height: o,
            depth: d
        }, n.onUpdate = null
    }, e.needsUpdate = !0, e
}

function ft(e) {
    const a = {
        traverseBaked: {
            value: !1
        },
        traverseBounce: {
            value: null
        },
        traverseFloor: {
            value: null
        }
    };
    if (!e) return a;
    const n = Ee(e);
    if (n.length !== ie + 2 * ze * Te) throw Error("Incorrect Traverse lighting field size");
    const i = new Qe(n.subarray(0, ie), 2 * ue, 3 * pe, de),
        o = new $e(n.subarray(ie), ze, Te);
    return o.format = He, a.traverseBounce.value = Le(i, "diffuse irradiance"), a.traverseFloor.value = Le(o, "terrazzo contact"), a.traverseBaked.value = !0, a
}
const ut = `
uniform bool traverseBaked;
uniform highp sampler3D traverseBounce;
uniform sampler2D traverseFloor;
const vec3 passageMin=vec3(${ke.slice(0,3).join(",")});
const vec3 passageSize=vec3(${ke.slice(3).join(",")})-passageMin;
const vec3 passageStep=vec3(1.)/vec3(${ue},${pe},${de});

// The bake stores sqrt(irradiance / pi). A half-texel inset keeps the
// interpolator inside each lobe even on the two outside corners.
vec3 traverseSurfaceGI(vec3 p,vec3 n,out float shadow){
  shadow=1.;
  if(!traverseBaked)return mix(vec3(.044,.035,.027),vec3(.027,.039,.046),smoothstep(2.,16.,p.x));
  vec3 uvw=clamp((p-passageMin)/passageSize+n*.46*passageStep,.5*passageStep,1.-.5*passageStep);
  vec3 q=uvw*vec3(.5,1./3.,1.);
  vec3 signShift=step(vec3(0.),-n)*.5;
  vec4 x=textureLod(traverseBounce,q+vec3(signShift.x,0.,0.),0.);
  vec4 y=textureLod(traverseBounce,q+vec3(signShift.y,1./3.,0.),0.);
  vec4 z=textureLod(traverseBounce,q+vec3(signShift.z,2./3.,0.),0.);
  vec3 w=n*n;
  shadow=dot(w,vec3(x.a,y.a,z.a));
  return w.x*x.rgb*x.rgb+w.y*y.rgb*y.rgb+w.z*z.rgb*z.rgb;
}

vec3 traverseGI(vec3 p,vec3 n){
  float unused;
  return traverseSurfaceGI(p,n,unused);
}

// One RG fetch replaces the broad volume penumbra with the 1 cm floor
// solve. Its other channel carries only the short-range ambient contact.
float traverseContact(vec3 p,vec3 n,inout float shadow){
  if(!traverseBaked||p.y>.004||p.y<-.004||n.y<.65)return 1.;
  vec2 tile=textureLod(traverseFloor,(p.xz-passageMin.xz)/passageSize.xz,0.).rg;
  shadow=tile.g;
  return tile.r;
}
`,
    pt = `precision highp float;
precision highp int;
in vec3 position;
in vec4 normal,dye,finish;
in vec2 uv;
uniform mat4 projectionMatrix,viewMatrix;
uniform vec2 openings;
uniform int actor;
out vec3 point,axis;
out vec4 tint;
out vec2 st;
out float shade;
flat out vec4 surface;
void main(){
  vec3 p=position;
  if(actor>0){
    float travel=actor<3?openings.x:-openings.y;
    p.x+=(actor==1||actor==3?-.805:.805)*travel;
  }
  point=p;
  shade=normal.w;
  axis=normal.xyz;
  st=uv;
  tint=vec4(pow(dye.rgb,vec3(2.2)),dye.a);
  surface=round(finish*255.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,
    dt = `precision highp float;
precision highp int;
uniform vec3 cameraPosition,aim;
uniform float clockTime,beam,dim,lightScale,indirectLight;
uniform vec2 openings;
uniform int actor;
uniform sampler2D noiseMap,plates;
#ifndef REFLECT
uniform sampler2D reflectionMap;
uniform mat4 reflectedVP;
uniform float reflectFloor;
#endif
in vec3 point,axis;
in vec4 tint;
in vec2 st;
in float shade;
flat in vec4 surface;
out vec4 result;
#include <indirect>

float sat(float f){return clamp(f,0.,1.);}
float sq(float f){return f*f;}
float ignition(int id){
  if(id==34){
    float age=mod(clockTime,8.917);
    float off=max(1.-smoothstep(.086,.121,age),
      smoothstep(.165,.186,age)*(1.-smoothstep(.287,.352,age)));
    return 1.-.93*off*dim;
  }
  if(id==32)return 1.-.77*dim*(1.-smoothstep(.042,.082,mod(clockTime+4.19,13.71)));
  if(id==46)return .77+.18*dim*sin(4.1*clockTime);
  return 1.;
}

// Direct response of a frosted batten. For the specular lobe use the
// nearest point on the real emitter to the perfect reflected ray. The
// solid angle of the diffuser broadens the lobe in the other dimension.
vec3 lineLight(vec3 ray,vec3 n,float nv,float rough,vec3 diff,vec3 f0,
               vec3 pos,vec3 strip,vec3 energy){
  vec3 v=pos-point;
  float r2=dot(v,v);
  if(r2>35.||v.y<-.055)return vec3(0.);
  float inv=inversesqrt(r2+.003);
  float face=max(0.,dot(n,v)*inv);
  if(face<.001)return vec3(0.);
  float k=dot(ray,strip);
  vec3 close=v+strip*clamp((k*dot(v,ray)-dot(v,strip))/max(.0001,dot(strip,strip)-k*k),-1.,1.);
  float l2=dot(close,close)+.001;
  vec3 l=close*inversesqrt(l2);
  float a=clamp(rough*rough+.083*inv,.029,.97);
  float gloss=sq(a)/max(.002,sq(1.-sat(dot(l,ray))+a*a));
  float film=.42+.58*face;
  vec3 f=f0+(1.-f0)*pow(1.-nv,5.);
  return energy*(sq(1.-r2/35.)*(.32+.68*sat(v.y*inv))/(r2+.27))*
    (diff*face+f*(gloss*.41*film));
}

void main(){
#ifdef REFLECT
  if(point.y<.018)discard;
#endif
  if(actor!=0&&abs(point.x-(actor>2?17.6:0.))>.769)discard;
  int id=int(surface.x);
  int fx=int(surface.w);
  vec3 v=normalize(cameraPosition-point),n=normalize(axis);
  if(dot(v,n)<0.)n=-n;
  vec2 plan=abs(n.y)>.64?point.xz:abs(n.x)>.64?point.zy:point.xy;
  vec2 gradU=dFdx(plan),gradV=dFdy(plan);
  vec4 stain=textureGrad(noiseMap,plan*.315,gradU*.315,gradV*.315);
  vec4 pore=textureGrad(noiseMap,plan*2.78,gradU*2.78,gradV*2.78);
  float speck=.58*pore.a+.42*pore.b;
  float rough=surface.y/255.,metal=surface.z/255.;
  float nv=sat(dot(n,v)),glow=0.;
  vec3 c=tint.rgb;
  float alpha=1.;
  vec2 relief=(pore.rg-.5)*.024;
  if(id==16){
    vec3 paper=texture(plates,st).rgb;
    c*=paper*(.92+.14*stain.g);
    glow=40.*tint.a*ignition(fx);
    rough=.33+.17*stain.g;
  }else if(id==18||id==17){
    float light=ignition(fx);
    if(fx==51||fx==52){
      float gap=fx==51?openings.x:openings.y;
      if(gap>.001&&gap<.95)c=vec3(1.,.28,.015);
    }
    result=vec4(lightScale*c*(.054+40.*tint.a*light)*(.895+.188*speck),1.);
    return;
  }else if(id==19||id==20){
    float grime=stain.r*stain.a;
    c*=.23+.71*grime;
    rough=.078+.172*grime;
    relief+=.027*(stain.ga-.5);
    alpha=sat(tint.a+pow(1.-nv,4.)*.54+.081*grime);
  }else if(id==2){
    vec2 cell=plan/.15;
    vec2 side=fract(cell)-.5;
    vec2 w=max(fwidth(cell),vec2(.0002));
    vec2 edge=.5-abs(side);
    vec2 seam=1.-smoothstep(.004-w*.4,.012+w*.4,edge);
    float grout=max(seam.x,seam.y)*(1.-smoothstep(.29,.78,max(w.x,w.y)));
    vec3 kiln=textureLod(noiseMap,(floor(cell)+.5)/512.,0.).rgb;
    // Pool water and detergent accumulate along the cove. The bottom
    // courses retain gloss while the porous mortar darkens and stains.
    vec4 wash=textureGrad(noiseMap,plan*vec2(1.91,.16),gradU*vec2(1.91,.16),gradV*vec2(1.91,.16));
    float foot=1.-smoothstep(.031,.495,point.y+(.44-stain.g)*.29);
    float tide=foot*smoothstep(.18,.74,.59*wash.a+.41*stain.a);
    float oxide=tide*smoothstep(.38,.69,wash.g+.34*(pore.a-.5));
    c*=.72+.34*kiln.g+.16*stain.r;
    c=mix(c,c*vec3(.79,.655,.51),oxide);
    c=mix(c,vec3(.078,.063,.048)*(1.-.65*tide),grout);
    vec2 roll=1.-smoothstep(vec2(0.),.045+w*.45,edge);
    relief+=.21*roll*sign(side)+.058*(kiln.rb-.5)+.018*(stain.ga-.5);
    relief+=.019*tide*(wash.ag-.5)+.068*side*(kiln.b-.5);
    rough=clamp(rough+.09*(kiln.r-.5)+.105*(pore.a-.54)+.32*grout-.118*tide,.115,.69);
  }else if(id==40||id==36||id==39){
    // Fine aggregate and irregular shoe-polish wear, broken by damp
    // patches picked up between the two drains. No screen-space scrolling.
    vec2 stone=plan*112.;
    vec2 chunk=floor(stone);
    vec4 chip=textureLod(noiseMap,(chunk+.5)/512.,0.);
    float flakes=(1.-smoothstep(.16,.39,length(fract(stone)-.5+.33*(chip.xy-.5))))*
      (1.-smoothstep(.35,1.1,length(fwidth(stone))));
    c*=.7+.38*speck+.21*stain.g+flakes*(chip.b-.44)*1.19;
    float damp=smoothstep(.43,.74,.66*stain.g+.34*texture(noiseMap,plan*.117).a);
    c*=1.-.28*damp;
    rough=mix(.35,.129,damp)+.126*(speck-.56);
    relief+=.019*(stain.ga-.5)+.011*flakes*(chip.gb-.5);
  }else if(id==7||metal>.41){
    vec2 brush=vec2(.24,7.5);
    vec4 lines=textureGrad(noiseMap,plan*brush,gradU*brush,gradV*brush);
    float rust=smoothstep(id==7?.39:.66,.86,.58*stain.a+.42*speck);
    c=mix(c*(.81+.21*lines.a+.19*pore.g),vec3(.125,.044,.015),rust);
    rough+=.146*(lines.a-.5)+.23*rust;
    metal*=1.-.89*rust;
    relief+=vec2(.019,.067)*(lines.br-.5)+rust*.23*(pore.rg-.5);
  }else if(id==6||id==23||id==29){
    vec2 weave=st*123.;
    vec2 phase=sin(weave*6.283)*(1.-smoothstep(.15,.74,fwidth(weave)));
    relief+=phase*.11+.083*(pore.gr-.5);
    c*=(.67+.47*speck+.21*stain.g)*(1.+.33*pow(1.-nv,3.));
  }else{
    c*=.71+.28*stain.r+.27*speck;
    if(id==11||id==0)relief+=.124*(pore.gb-.5);
    rough+=.166*(speck-.5);
  }
  if(fx==60){
    // Tiny flecks suspended in the rubber mix of the bouncing balls.
    float fleck=smoothstep(.64,.77,pore.b+.15*(pore.r-.5));
    c=mix(c,vec3(.93,.72,.37),.43*fleck);
    rough=.131+.1*pore.g;
    relief*=.21;
  }else if(fx==61){
    relief*=.16;
    rough=.082+.012*stain.g;
    alpha=.043+.49*pow(1.-nv,4.);
  }else if(fx==54){
    vec2 wire=35.*vec2(plan.x+plan.y,plan.x-plan.y);
    float line=min(abs(fract(wire.x)-.5),abs(fract(wire.y)-.5));
    c*=.59+.79*stain.b-.48*(1.-smoothstep(.007,.047,line));
    relief+=.09*(stain.ba-.5);
  }
  vec3 tx=normalize(abs(n.x)>.64?vec3(0.,0.,1.):vec3(1.,0.,0.));
  vec3 ty=abs(n.y)>.64?vec3(0.,0.,1.):vec3(0.,1.,0.);
  n=normalize(n+tx*relief.x+ty*relief.y);
  nv=sat(dot(n,v));
  rough=clamp(rough,.063,.98);
  vec3 ray=reflect(-v,n);
  vec3 diff=c*(1.-metal),f0=mix(vec3(.041),c,metal);
  float shadow;
  vec3 bounce=traverseSurfaceGI(point,n,shadow);
  float ao=clamp(shade,.085,1.)*traverseContact(point,n,shadow);
  vec3 color=(bounce*indirectLight+.005)*diff*ao;
  vec3 direct=vec3(0.);
  // The two signs and umbrella stand are outside the passage light volume.
  // Respect the arcade circuit on the far side of the shutter as well.
  if(point.z< -11.4){
    vec3 board=vec3(17.833,2.388,-15.13);
    float glowPanel=exp(-.74*length(point-board));
    color+=diff*(vec3(.071,.059,.078)+vec3(.1,.147,.122)*glowPanel);
    direct+=lineLight(ray,n,nv,rough,diff,f0,board,vec3(.73,0.,0.),vec3(.16,.47,.51));
    direct+=lineLight(ray,n,nv,rough,diff,f0,vec3(17.464,1.49,-14.96),vec3(0.,.5,0.),vec3(.37,.26,.14));
    direct+=lineLight(ray,n,nv,rough,diff,f0,vec3(16.82,2.45,-15.5),vec3(0.,0.,.3),vec3(.52,.012,.03));
  }
  // Cull the other leg at both solid re-entrant corners.
  float band=clamp(round(point.x/4.4),0.,4.);
  for(int i=-1;i<=1;i++){
    float j=band+float(i);
    if(j<0.||j>4.)continue;
    int lamp=int(j)+32;
    vec3 chroma=j<.5?vec3(1.,.746,.533):j<1.5?vec3(.756,1.,.899):
      j<2.5?vec3(1.,.77,.428):j<3.5?vec3(.65,1.,.907):vec3(.593,.81,.888);
    float volts=j==1.||j==3.?2.63:1.54;
    if(abs(point.z+5.5)>1.49&&abs(point.x-4.4*j)>2.1)continue;
    direct+=lineLight(ray,n,nv,rough,diff,f0,vec3(j*4.4,2.665,-5.5),
      vec3(.57,0.,0.),chroma*volts*ignition(lamp));
  }
  if(point.x<2.7||point.x>14.9){
    bool east=point.x>8.;
    vec3 pos=east?vec3(17.6,2.665,-8.58):vec3(0.,2.665,-2.42);
    direct+=lineLight(ray,n,nv,rough,diff,f0,pos,vec3(0.,0.,.57),
      (east?vec3(.604,.784,1.):vec3(1.,.69,.523))*2.35);
    vec3 cap=east?vec3(17.6,2.26,-10.57):vec3(0.,2.26,-.43);
    direct+=lineLight(ray,n,nv,rough,diff,f0,cap,vec3(.78,0.,0.),
      east?vec3(.49,.132,.049):vec3(.036,.225,.3));
    float end=east?point.z+11.:-point.z;
    vec3 leak=east?vec3(1.,.037,.024):vec3(.044,.064,.308);
    color+=diff*leak*(.12+.4*(east?openings.y:openings.x))*exp(-max(.0,end)*1.044);
  }
  if(point.x>1.2&&point.x<16.5){
    float bay=clamp(round((point.x-3.53)/2.5),0.,4.);
    float x=3.53+2.5*bay;
    vec3 lamp=(bay==0.||bay==4.?vec3(.444,.791,1.):vec3(1.,.616,.298));
    direct+=lineLight(ray,n,nv,rough,diff,f0,vec3(x,2.057,-6.37),vec3(.64,0.,0.),
      lamp*mix(.37,1.16,smoothstep(5.96,6.36,-point.z)));
    vec3 tintLamp=point.x<7.?vec3(.072,.51,.62):vec3(.731,.226,.054);
    float xLamp=point.x<7.?2.48:13.35;
    // Broad spill of the old backlit tournament panels.
    direct+=lineLight(ray,n,nv,rough,diff,f0,vec3(xLamp,1.88,-4.55),vec3(.29,0.,0.),tintLamp*.72);
  }
  color+=direct*shadow*sqrt(ao);
  if(beam>.01){
    float cone=smoothstep(.83,.993,dot(aim,-v));
    vec3 d=point-cameraPosition;
    color+=diff*vec3(1.,.867,.694)*nv*beam*cone*4.3/(.33+dot(d,d));
  }
  vec3 f=f0+(1.-f0)*pow(1.-nv,5.);
  vec3 reflected=traverseGI(point,ray)*(.58+.26*stain.a);
  // The two glass cylinders reflect the lit showcase across the aisle.
  if(fx==61&&ray.z<-.06){
    vec2 hit=point.xy+ray.xy*((-6.33-point.z)/ray.z);
    float stripe=abs(fract((hit.x-3.53)/2.5+.5)-.5);
    float rim=(1.-smoothstep(.42,.45,stripe))*(1.-smoothstep(.046,.085,abs(hit.y-2.14)));
    reflected+=vec3(1.,.72,.41)*(4.+29.*rim);
  }
  // Shallow prize cabinets. Locate the opposite lightboxes along the
  // reflected ray so their images stay put when the visitor moves.
  if(id==19&&point.z< -6.29&&point.z> -6.38&&ray.z>.06){
    vec2 hit=point.xy+ray.xy*((-4.32-point.z)/ray.z);
    bool east=hit.x>7.;
    vec2 poster=(hit-vec2(east?13.35:2.48,1.49))/vec2(-.728,-1.092)+.5;
    float edge=max(abs(poster.x-.5),abs(poster.y-.5));
    if(edge<.56){
      vec2 uv=(vec2(east?684.:4.,680.)+clamp(poster,0.,1.)*vec2(332.,504.))/2048.;
      vec3 image=textureLod(plates,vec2(uv.x,1.-uv.y),2.1+rough*6.).rgb;
      float response=1.-smoothstep(.463,.55,edge);
      reflected+=image*response*3.3;
      alpha+=response*.048;
    }
  }
#ifndef REFLECT
  if(point.y<.008&&n.y>.84&&reflectFloor>0.){
    vec4 clip=reflectedVP*vec4(point,1.);
    vec2 uv=.5+.5*clip.xy/max(.0001,clip.w);
    vec2 delta=vec2(.005,.014)*rough;
    uv+=relief*(.034+.11*rough)+.003*(stain.rb-.5);
    vec3 image=.36*textureLod(reflectionMap,uv,0.).rgb;
    image+=.16*(textureLod(reflectionMap,uv+delta,0.).rgb+textureLod(reflectionMap,uv-delta,0.).rgb+
      textureLod(reflectionMap,uv+delta.yx,0.).rgb+textureLod(reflectionMap,uv-delta.yx,0.).rgb);
    vec2 crop=min(uv,1.-uv);
    reflected=mix(reflected,image,reflectFloor*(1.-smoothstep(.06,.52,rough))*smoothstep(.0,.071,min(crop.x,crop.y)));
  }
#endif
  color+=reflected*f*ao;
  color+=c*glow;
  float fog=1.-exp(-.024*distance(cameraPosition,point));
  color=mix(color,vec3(.022,.038,.041),fog);
  result=vec4(color*lightScale,alpha);
}
`,
    vt = dt.replace("#include <indirect>", ut),
    mt = new Se(0, 1, 0),
    ht = new ot().setFromAxisAngle(mt, -Oe),
    gt = Pe + je + ve.slice(0, ve.indexOf("void main()")) + `
layout(location=1) out vec4 luminous;
void main(){
  vec2 q=(floor(uv/pixel)+.5)*pixel;
  vec3 p=position(q),reflected;
  float d=length(p);
  float occ=ambient(p,d,q,samplePhase(gl_FragCoord.xy,int(frame)),reflected);
  result=vec4(0.,occ,0.,d);
  luminous=vec4(reflected,1.);
}`;

function Me(e, a, n) {
    const i = new Ye,
        o = new Map,
        d = [];
    for (const {
            geometry: f,
            actor: b,
            pass: S,
            part: k
        }
        of e.batches) {
        const z = S === "glass";
        if (n && z) continue;
        const u = b * 2 + Number(z);
        if (!o.has(u)) {
            const j = Ue(pt, (n ? `#define REFLECT
` : "") + vt, {
                ...a,
                actor: P(b)
            }, {
                side: et,
                transparent: z,
                depthWrite: !z,
                forceSinglePass: !0
            });
            j.name = n ? "La Traverse · sol" : "La Traverse · portique", o.set(u, j)
        }
        const v = new tt(f, o.get(u));
        v.name = "La Traverse · " + k;
        const h = k === "nightBlade" ? 1 : k === "mallNotice" ? 2 : k === "doors" ? 7 : 4;
        d.push([v, h]), v.userData.fixed = !b, b && (v.frustumCulled = !1), i.add(v)
    }
    let F = 0;
    return {
        scene: i,
        show(f) {
            if (F !== f) {
                for (const [b, S] of d) b.visible = !!(S & f);
                F = f
            }
        },
        dispose() {
            for (const f of o.values()) f.dispose()
        }
    }
}
async function xt(e, a) {
    const n = await fetch("./deluge/traverse.webp", {
        signal: a
    });
    if (!n.ok) throw Error("Unable to load arcade signage");
    const i = {
        imageOrientation: "flipY",
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
    };
    e && Object.assign(i, {
        resizeWidth: 1024,
        resizeHeight: 1024,
        resizeQuality: "high"
    });
    const o = await createImageBitmap(await n.blob(), i),
        d = new Ke(o);
    return d.name = "La Traverse · signalétique", d.flipY = !1, d.colorSpace = Xe, d.anisotropy = e ? 2 : 6, d.needsUpdate = !0, d.onUpdate = () => {
        d.image = {
            width: o.width,
            height: o.height
        }, d.onUpdate = null, o.close()
    }, d
}
async function jt(e, a, n) {
    const {
        compact: i,
        renderer: o
    } = e, d = Object.fromEntries(Object.entries(lt(i)).map(([T, M]) => [T, new URL(M, document.baseURI).href])), F = Ge(() => new Worker(new URL("" + new URL("traverse.worker-ln4Z8MpK.js", import.meta.url).href, import.meta.url), {
        type: "module"
    }), {
        compact: i,
        lights: d
    }, n), f = xt(i, n);
    let b, S;
    try {
        [b, S] = await Promise.all([F, f])
    } catch (T) {
        throw f.then(M => {
            M.image.close(), M.dispose()
        }, () => {}), T
    }
    if (b.error || n.aborted) throw S.image.close(), S.dispose(), me(n), Error(b.error);
    const k = Ce(b),
        z = ft(k.light),
        u = new Je,
        v = qe(),
        h = Be(1, 1, !0),
        j = De(gt, {
            ...e.uniforms,
            ao: P(!0)
        }),
        A = new Ze,
        I = rt(),
        U = {
            ...z,
            plates: P(S),
            noiseMap: P(a.noise),
            clockTime: P(0),
            beam: P(0),
            lightScale: P(1),
            indirectLight: P(1),
            dim: P(matchMedia("(prefers-reduced-motion: reduce)").matches ? .04 : 1),
            openings: P(A),
            aim: P(new Se),
            reflectFloor: P(0),
            reflectionMap: P(h.texture),
            reflectedVP: P(v.vp)
        },
        q = Me(k, U, !1),
        D = Me(k, U, !0),
        V = [S, z.traverseBounce.value, z.traverseFloor.value].filter(Boolean);

    function O() {
        q.dispose(), D.dispose(), I.dispose(), j.material.dispose(), h.dispose(), S.image.close?.();
        for (const T of V) T.dispose();
        for (const T of k.batches) T.geometry.dispose()
    }
    try {
        if (o.preparePasses) {
            const T = Ae(o, n),
                M = [
                    [e.main, q.scene.children],
                    [h, D.scene.children],
                    [e.colored, [j.mesh]]
                ];
            e.main.stencilBuffer && M.push([h, q.scene.children]), await Promise.all([o.preparePasses(M, n), o.textures.mipmaps.prepareSurface("rgba16float"), (async () => {
                for (const R of V) await T(R)
            })()])
        }
        me(n)
    } catch (T) {
        throw O(), T
    }

    function K(T, M, R, t = !1, c = !1) {
        const s = T.position,
            l = t ? s.z > 13.8 && Math.abs(s.x - te.x) < 9 : s.x < he.x + 6.5 && Math.abs(s.z - he.z) < 5.4,
            y = c ? 4 : (t ? 2 : 1) | (l ? 4 : 0);
        if (q.show(y), u.copy(T, !1), t) u.position.x += J - te.x, u.position.z -= W + te.z;
        else {
            const {
                x: L,
                z: x
            } = We(s.x, s.z);
            u.position.set(L, s.y, x), u.quaternion.premultiply(ht)
        }
        u.updateMatrixWorld(), u.getWorldDirection(U.aim.value), U.beam.value = R.torch ? 1 : 0, U.lightScale.value = 1, U.indirectLight.value = R.gi;
        const {
            z: g
        } = u.position, p = Math.min(-g, g + W), r = p > -.99 && R.reflections, w = o.autoClear;
        if (U.reflectFloor.value = r ? nt.smoothstep(p, -.99, .88) : 0, r) {
            D.show(y);
            const L = Math.min(i ? 420 : 850, Math.ceil(M.width * .46));
            h.setSize(L, Math.max(1, Math.round(L * M.height / M.width))), v.update(u, 0, !0, 1.095), o.setRenderTarget(h), o.autoClear = !0, o.render(D.scene, v.camera)
        }
        o.autoClear = c, o.setRenderTarget(M), o.render(q.scene, u), o.autoClear = w
    }
    return {
        draw: K,
        doors: A,
        clock: U.clockTime,
        audio: I,
        mist: j,
        props: k.blockers,
        rails: _e(k.blockers),
        dispose: O
    }
}
export {
    jt as openTraverse
};