import {
    a8 as Ae,
    aa as Be,
    a6 as ae,
    ab as Te,
    a9 as We,
    ac as Ie,
    a4 as Ue,
    a7 as qe,
    ad as Ce,
    H as Ee,
    J as $
} from "./pool-Bq9Pi5Nt.js";
import {
    H as Oe,
    I as Xe,
    d as ge,
    a as _e
} from "./span-transfer-eEsnlPBS.js";
import {
    m as ee,
    d as He,
    r as oe,
    t as Je,
    f as Ye,
    U as g,
    e as Ze,
    c as Qe,
    l as Ke,
    p as $e,
    a as et,
    b as tt,
    g as re,
    w as ie,
    h as nt,
    i as at,
    j as ot,
    k as me,
    n as rt,
    o as se,
    q as it,
    s as st,
    u as ct,
    v as lt,
    x as ut,
    y as dt,
    z as pt,
    A as ft,
    B as ht,
    C as gt,
    D as mt,
    E as vt,
    F as wt,
    G as yt
} from "./index-CoKVkwCL.js";
import "./engine-DGWLjpSb.js";
import {
    g as C,
    h as Y,
    c as ve,
    J as xt,
    a3 as Q,
    ak as bt,
    V as we,
    d as ce,
    D as Pt
} from "./geometry-DDkuJxGa.js";
import {
    aB as le,
    o as ye,
    j as xe,
    g as _,
    h as H,
    a7 as kt
} from "./acoustics-Dt6aS7Gy.js";
import "./textiles-C-hr_vtY.js";
import "./teaching-D_acCtQJ.js";
import "./load-CSCIEYIz.js";
import "./batch-BPzNVgIu.js";
import "./iris-DwKJuJb9.js";
import "./plunge-parts-Cs7r2_Zx.js";
import "./cloth-streams-Dcm3VvdB.js";
const J = .24;

function zt(e) {
    const n = e.index?.count;
    return n && e.drawRange.start === 0 && e.drawRange.count >= n && qe(e, 0, n, J)
}

function Mt(e, n, a) {
    const o = new C().makeTranslation(e.x, e.y, e.z),
        z = new C,
        P = new Y,
        d = [],
        w = new Y,
        m = new ve,
        x = {
            floor: !1,
            pane: null,
            weight: 0
        };

    function S(i, h) {
        const p = i.geometry,
            s = p.index?.count;
        if (p.boundingBox.min.y < .005) {
            const k = p.boundingBox.clone();
            k.max.y = Math.min(.005, k.max.y), m.union(k.expandByScalar(J).translate(e))
        }
        if (i.material.transparent) return;
        const v = h === void 0 ? zt(p) : h;
        v && Ue(i, v.length / 6, !0), d.push({
            mesh: i,
            parts: v,
            end: s,
            bytes: p.index?.array.BYTES_PER_ELEMENT,
            box: p.boundingBox.clone().expandByScalar(J)
        }), v && (i.isBatchedMesh = !1)
    }

    function r(i, h, p) {
        (h || !p) && w.setFromProjectionMatrix(z.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse)), x.floor = !h || !m.isEmpty() && w.intersectsBox(m);
        const s = p ? 0 : n.prepare(i.position, w),
            v = p ? 0 : a.prepare(i.position, w);
        return x.weight = Math.max(s, v), x.pane = x.weight ? s >= v ? n : a : null, x
    }

    function c(i, h, p) {
        const {
            planes: s
        } = P.setFromProjectionMatrix(z.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse).multiply(o)), v = h ? J + .005 : -1 / 0;
        let k = 0;
        try {
            for (; k < d.length;) {
                const M = d[k++],
                    {
                        mesh: y,
                        parts: b,
                        end: R,
                        bytes: N,
                        box: G
                    } = M;
                if (M.visible = y.visible, !y.visible) continue;
                if (G.max.y < v || Ae(s, G)) {
                    y.visible = !1;
                    continue
                }
                if (!b) continue;
                const V = Be(s, G);
                if (!V && G.min.y >= v) continue;
                let l = 0;
                for (let L = 0, B = 0; L < b.length; L += 6, B += ae) b[L + 4] < v || Te(s, V, b, L) || (l = We(y, l, N, B, L + 6 === b.length ? R : B + ae));
                y.visible = l > 0, y.isBatchedMesh = !0, y._multiDrawCount = Ie(y, l, N, 768, 4)
            }
            p()
        } finally {
            for (let M = 0; M < k; M++) {
                const {
                    mesh: y,
                    parts: b,
                    visible: R
                } = d[M];
                y.visible = R, b && (y.isBatchedMesh = !1)
            }
        }
    }
    return {
        register: S,
        prepare: r,
        draw: c
    }
}
const St = `// x is the hinge axis on both signs and on the pressure gauges.
// Each column carries the hinge centre and its 2D rotor.
uniform mat4 serviceRig;
vec3 servicePosition(vec3 p,inout vec3 n){
  if(flags.x==0.)return p;
  if(flags.x>.017||abs(finish.b*255.-10.5)<.6)return clothPosition(p,n);
  vec4 rig=serviceRig[int(flags.x*255.+.5)-1];
  mat2 rotate=mat2(rig.z,rig.w,-rig.w,rig.z);
  p.yz=rig.xy+rotate*(p.yz-rig.xy);
  n.yz=rotate*n.yz;
  return p;
}
`,
    {
        abs: O,
        sin: j,
        cos: be,
        exp: Pe,
        sqrt: Ft,
        max: Rt
    } = Math;

function Gt({
    geometry: e
}) {
    const n = e.attributes.flags;
    if (!n?.array) return !1;
    for (let a = 0; a < n.count; a++)
        if (n.getX(a) !== 0) return !1;
    return !0
}

function Dt(e, n, a, o) {
    if (e += 12.75, a += 48.8, e < -.092 || e > .261 || n < 1.23 || n > 1.546 || a < -.138 || a > -.081) return !1;
    if (n < 1.395 && a > -.124) return !0;
    if (o)
        for (const z of [-1, 1]) {
            const P = .084 + z * .15,
                d = (n - (1.363 - .009 * z)) / (1.542 - 1.363 + .009 * z);
            if (d > -.03 && O(a + .104 + d * .03) < .0037 && O(e - P * (1 - .651 * d)) < .0055) return !0
        }
    return !1
}

function Vt(e) {
    const {
        geometry: n,
        part: a,
        map: o,
        transparent: z
    } = e, P = a === "till" && (!o || o === "/surface/iron.webp" || o === "/passage/till-papiers.webp"), d = a === "relic" && (!o || o === "/passage/relic-atelier.webp");
    if (z || !P && !d && !(a === "pump" && o === "/surface/paint.webp")) return;
    const {
        position: m,
        tint: x,
        flags: S
    } = n.attributes;
    if (!S || !x) return;
    let r = 0;
    for (let c = 0; c < m.count; c++) {
        const i = m.getX(c),
            h = m.getY(c),
            p = m.getZ(c);
        let s = 0;
        if (P) Dt(i, h, p, !o) && (s = 3);
        else if (d) O(i + 9.75) < .023 && h < 1.853 && h > 1.536 && O(p + 51.894) < .048 && (s = 4);
        else if (x.getX(c) < .21)
            for (let v = 0; v < ee.length; v++) {
                const [k, M, y, b] = ee[v];
                O(i - k - .038 * b) < .026 * b && (h - M) ** 2 + (p - y) ** 2 < .64 * b * b && (s = v + 1)
            }
        s && (S.array[c * S.itemSize] = s, r = s === 4 ? .082 : s === 3 ? .042 : .008)
    }
    r && (n.boundingSphere || n.computeBoundingSphere(), n.boundingSphere.radius += r)
}

function ue(e, n, a, o, z) {
    const P = 9.81 / a,
        d = Ft(P - o * o);
    let w = 0,
        m = 0;
    return (x, S, r, c) => {
        if (x < 0 || x > .2) w = m = 0;
        else if (x > 0) {
            const i = Rt(0, 1 - ((r - e) ** 2 + (c - n) ** 2) / 1.44),
                h = z * S * i * i,
                p = w - h,
                s = Pe(-o * x),
                v = be(d * x),
                k = j(d * x) / d;
            w = h + s * (p * v + (m + p * o) * k), m = s * (m * v - (p * P + m * o) * k)
        }
        return w
    }
}

function K(e, n, a) {
    return e <= 0 || e > 5 ? 0 : j(e * n) * Pe(-e * a)
}

function Lt(e) {
    const n = new C,
        a = n.elements,
        o = ue(-12.666, -48.905, .229, 1.31, .048),
        z = ue(-9.75, -51.894, .254, .92, .107);
    let P, d, w;

    function m(r, c, i, h) {
        a[r] = c, a[r + 1] = i, a[r + 2] = be(h), a[r + 3] = j(h)
    }

    function x(r, c, i) {
        const h = c.x - e.x,
            p = c.z - e.z,
            s = r - (P ?? r),
            v = h - d,
            k = p - w,
            M = v * v + k * k,
            y = s > 0 && s <= .2 && M < 36 * s * s && M > .09 * s * s ? -Math.tanh(.53 * k / s) : 0;
        P = r, d = h, w = p;
        const b = Number.isFinite(i) ? Math.floor(i / le) : -1,
            R = b < 0 || b % 3 === 2 ? -1 : i - b * le,
            N = K(R - .048, 37, 5.3) - .77 * K(R - 6.218, 39, 6.1),
            G = j(21.3 * r) + .72 * j(16.1 * r);
        for (let V = 0; V < 2; V++) {
            const [, l, L] = ee[V], B = .0043 * j(r * 1.71 + L) + .0023 * G;
            m(V * 4, l, L, (V ? -.59 : 1) * (.024 * N + B))
        }
        m(8, 1.542, -48.934, .0037 * j(r * 2.56) + .049 * K(R - 3.84, 6.42, 1.31) + o(s, y, h, p)), m(12, 1.84, -51.894, .0099 * j(r * 2.18) - .0047 * j(r * 5.26) + z(s, y, h, p))
    }

    function S(r) {
        if (r.part === "pump" && r.transparent && !r.map) {
            r.side = xt;
            const {
                tint: c
            } = r.geometry.attributes;
            for (let i = 0; i < c.count; i++) c.array[4 * i + 3] = 4
        }
        Vt(r)
    }
    return x(0, e, null), P = void 0, {
        uniforms: {
            serviceRig: {
                value: n
            }
        },
        bind: S,
        update: x
    }
}
const ke = [
        [-17.08, 1.21, -37.32],
        [-17.08, 1.22, -40.32],
        [-17.08, 1.32, -43.87],
        [-17.08, 1.2, -47.35],
        [-12.72, 1.23, -47.35],
        [-8.35, 1.32, -47.35],
        [-8.35, 1.25, -50.82],
        [-8.35, 1.31, -54.54],
        [-8.35, 1.33, -58.63],
        [-13.53, 1.27, -43.82]
    ],
    Nt = `in vec3 where,rest,original;
in vec2 st,travel;
in vec4 dye,keyLight,rebounds;
flat in vec4 details,spec;
uniform bool mapped,hasNormal,survey,clearSheet,reflections;
uniform float neon,cut,gi,windowWeight;
uniform sampler2D plates,art,normalMap,weathering,floorPlate,windowPlate;
uniform vec3 cameraPosition;
uniform mat4 reflectionVP,windowUV;
uniform int pass,portal,pane;
uniform bool floorActive;
out vec4 outputLight;
const vec3 coral=vec3(1.,.017,.067);
const vec3 site=vec3(29.,0.,-178.);
#include <surface>
#include <probe>

// Follow the same continuous coordinate as a walker. Correct each probe
// against the room envelope rather than projecting the lights at infinity.
vec3 studioReturn(vec3 p,vec3 D,float r){
  vec3 low,high;
  float t;
  if(p.x< -15.54&&p.z>=-45.93){
    bool first=p.z> -42.;
    low=first?vec3(-18.02,0.,-42.):vec3(-18.65,0.,-48.8);
    high=first?vec3(-16.14,2.64,-36.):vec3(-15.55,3.25,-42.);
    t=sat((-p.z-37.32)/3.)+sat((-p.z-40.32)/3.55)+sat((-p.z-43.87)/3.48);
  }else if(p.z> -45.93){
    low=vec3(-15.57,0.,-45.6);high=vec3(-11.98,3.25,-42.32);t=9.;
  }else if(p.z> -48.81||p.x< -9.86){
    low=vec3(-18.65,0.,-48.8);high=vec3(-6.85,3.25,-45.9);
    t=3.+2.*sat((p.x+17.08)/8.73);
  }else{
    low=vec3(-9.85,0.,-60.7);high=vec3(-6.85,3.25,-45.87);
    t=5.+sat((-p.z-47.35)/3.47)+sat((-p.z-50.82)/3.72)+sat((-p.z-54.54)/4.09);
  }
  vec3 bound=mix(low,high,step(vec3(.0),D));
  vec3 d=abs(bound-clamp(p,low,high))/max(abs(D),vec3(.0001));
  vec3 target=mix(clamp(p,low,high),p,.17)+D*max(.14,min(d.x,min(d.y,d.z)));
  float level=sat((r-.05)/.07)+sat((r-.12)/.085)+sat((r-.205)/.112)+sat((r-.317)/.123)+sat((r-.44)/.24);
  int lo=min(4,int(level)),id=int(t);
  float q=level-float(lo);
  float b=smoothstep(.04,.96,fract(t));
  if(b>=1.){id=min(9,id+1);b=0.;}
  vec4 a=readProbe(target,id,lo,q);
  if(b>.001)a=mix(a,readProbe(target,min(9,id+1),lo,q),b);
  return min(probeColor(a),vec3(21.));
}

// On the spherical drop, the 32 mm mural tubes are much narrower than
// a pixel in reflected space. Integrate the projected diameter over the
// ray footprint. The bounds match the actual fixtures in the locker bay.
float tubeImage(vec3 R,vec3 centre,vec3 axis,float extent,float radius,float spread){
  float c=dot(axis,R);
  float along=dot(centre,c*R-axis)/max(.00001,1.-c*c);
  vec3 hit=centre+axis*clamp(along,-extent,extent);
  float t=dot(R,hit);
  if(t<=0.)return 0.;
  float miss=length(hit-R*t),w=t*spread;
  return smoothstep(-w,w,radius-miss)-smoothstep(-w,w,-radius-miss);
}
vec3 lockerImage(vec3 P,vec3 R,float spread){
  vec3 along=vec3(0.,0.,1.),across=vec3(1.,0.,0.);
  float cold=tubeImage(R,vec3(-6.955,2.586,-50.939)-P,along,1.28,.016,spread);
  float red=tubeImage(R,vec3(-6.955,2.586,-53.599)-P,along,1.28,.016,spread);
  float cage=tubeImage(R,vec3(-8.373,3.095,-53.94)-P,across,.563,.031,spread);
  return vec3(.01,1.,.97)*(8.2*cold)+coral*neon*(10.4*red+6.12*cage);
}

void main(){
  vec3 P=rest,G=normalize(original)*(gl_FrontFacing?1.:-1.);
  vec3 ray=cameraPosition-where;
  float d=max(.0001,length(ray));
  vec3 V=ray/d,dx=dFdx(P),dy=dFdy(P);
  vec2 du=dFdx(st),dv=dFdy(st);
  float variance=dot(dFdx(G),dFdx(G))+dot(dFdy(G),dFdy(G));
  if(pass==1&&P.y<.0061)discard;
  if(portal!=0&&pass==0){
    vec3 eye=cameraPosition-site;
    bool front=portal==1;
    float plane=front?-36.:-60.7;
    vec2 h=mix(eye.xy,P.xy,clamp((plane-eye.z)/(P.z-eye.z),0.,1.));
    if(abs(h.x+(front?17.08:8.35))>(front?.951:1.21)||h.y<-.02||h.y>(front?2.65:2.77))discard;
  }
  int kind=int(spec.b+.5);
  vec4 pigment=mapped?textureGrad(art,st,du,dv):vec4(1.);
  if(pigment.a<cut)discard;
  vec3 color=dye.rgb*dye.rgb*pigment.rgb;
  if(kind==18||kind==32||kind==33){
    vec3 gas=(kind==32?coral*neon:kind==33?vec3(.01,1.,.97):color);
    outputLight=vec4(color*.013+gas*details.z,1.);
    return;
  }
  float alpha=clearSheet?dye.a*pigment.a:1.;
  float rough=spec.r,metal=spec.g;
  vec3 N=G;
  WornSurface wear=surface(color,rough,metal,N,G,kind,spec.a,dx,dy,st,du,dv,d);
  if(kind==10||kind==11||kind==5||(kind==2&&metal<.08))
    softSurface(color,rough,N,wear,G,kind,dx,dy,du,dv,d);
  if(!clearSheet&&(kind==10||kind==11))rough*=mix(.68,1.,dye.a);
  float wet=0.;
  bool floorTile=kind==4&&G.y>.94&&P.y<.003;
  if(floorTile){
    vec4 filmNoise=textureGrad(noiseMap,P.xz*.145,dx.xz*.145,dy.xz*.145);
    float walk=textureGrad(noiseMap,P.xz*vec2(.397,.236),dx.xz*vec2(.397,.236),dy.xz*vec2(.397,.236)).g;
    float damp=smoothstep(.29,.689,filmNoise.r*.64+filmNoise.g*.22+.28*walk+.115*smoothstep(-44.,-36.,P.z));
    wet=wetGlaze(color,rough,N,G,wear,damp);
    wet=max(wet,contactFilm(where,G,dx,dy,wet,color,rough,N).x);
  }
  rough=clamp(sqrt(rough*rough+min(.16,variance*.43)),.069,.986);
  float nv=clamp(dot(N,V),.002,1.);
  bool glass=clearSheet&&(kind==7||kind==8||kind==20);
  bool bead=clearSheet&&kind==7&&spec.a>.2549;
  vec3 F=bead?vec3(.0204):finishF0(color,kind,metal,wet);
  vec3 diffuse=bodyColor(color,F,kind,metal,nv,wear);
  if(glass){
    alpha=sheetAlpha(alpha,nv,F.r);
    // At the rim Fresnel raises the reflected share, not the amount
    // of suspended pigment in clear water.
    diffuse*=bead&&reflections?dye.a:alpha;
  }
  vec3 illumination=nightRadiance(N,G);
  float mask=.095+.905*smoothstep(.00017,.014,luminance(illumination));
  vec3 light=diffuse*illumination;
  if(clearSheet){
    // Scratches in the wired glass scatter incident light. The transmission
    // remains untinted at a clean centre and falls at a glancing angle.
    mask=1.;
    light+=diffuse*(.044+.064*pigment.a);
  }
  if(torchPower>0.){
    vec3 toLamp=torchPosition-where;
    float dist=length(toLamp);
    vec3 L=toLamp/max(.0001,dist);
    light+=directHandLight(where,G,L,dist)*(diffuse*sat(dot(N,L))+directLobe(N,V,L,rough,F,.016))/pi;
    if(gi>.0)light+=gi*diffuse*secondaryHandLight(where,G);
  }
  if(reflections&&rough<.79){
    vec3 R=reflect(-V,N);
    float weight=0.;
    if(bead)R=dropRay(V,G,st,alpha,weight);
    vec3 env=studioReturn(bead?P+.10*R:P,R,rough)*(.66+.34*mask);
    light+=weight*env;
    if(floorActive&&floorTile&&pass==0){
      vec4 clip=reflectionVP*vec4(where,1.);
      vec2 uv=clip.xy/max(.001,clip.w)*.5+.5+N.xz*(.018+.056*wet);
      float keep=1.-smoothstep(.415,.499,max(abs(uv.x-.5),abs(uv.y-.5)));
      vec4 mirror=textureLod(floorPlate,uv,clamp(rough*rough*25.+.22*d*rough,.7,6.8));
      env=mix(env,mirror.rgb,keep*smoothstep(.03,.85,mirror.a)*(.48*wear.glaze+.48*wet));
    }
    if(pass==0&&clearSheet&&windowWeight>0.&&((pane==1&&abs(P.z+48.955)<.03)||(pane==2&&abs(P.x+15.55)<.12))){
      vec2 uv=(windowUV*vec4(where,1.)).xy+(pane==1?N.xy:N.zy)*.009;
      float edge=max(abs(uv.x-.5),abs(uv.y-.5));
      vec3 mirror=textureLod(windowPlate,uv,0.).rgb;
      env=mix(env,mirror,windowWeight*(1.-smoothstep(.48,.5,edge)));
    }
    vec2 dfg=integratedGGX(nv,rough);
    if(bead&&dot(st,st)<.01){
      // Use the outer interface for the light sources and the bent ray
      // through both interfaces for the transmitted room.
      float spread=max(.012,.8*sqrt(variance)+rough*rough);
      env=lockerImage(P,reflect(-V,G),spread);
    }
    vec3 reflected=env*finishSpecular(dfg,F,nv,wear);
    // The booth sits beyond the corridor probes. Resolve the 218 mm
    // luminous disc on the enamel, brass and coins under the shade,
    // using its projected solid angle. Diffuse is already on the plate.
    if(P.z< -48.65&&P.x< -10.51&&P.x> -14.99&&P.y>=1.03&&P.y<1.566){
      vec3 toDisc=vec3(-13.41,1.566,-49.428)-P;
      float d2=max(.00001,dot(toDisc,toDisc));
      vec3 L=toDisc*inversesqrt(d2);
      float cone=.109*inversesqrt(d2+.109*.109);
      vec3 source=vec3(8.60,4.59,1.16)*(mask*cone*cone*L.y);
      reflected+=source*directLobe(N,V,L,rough,F,.5*cone);
    }
    if(clearSheet&&!glass){
      alpha=clamp(alpha+fresnel(F,nv).r*.52,.034,.94);
      reflected/=alpha;
    }
    light+=reflected;
  }
  if(glass)light/=alpha;
  if(pass==0&&!clearSheet)alpha=1.+sat(luminance(diffuse*illumination)/max(.000001,luminance(light)));
  outputLight=vec4(max(light,vec3(0.)),alpha);
}
`,
    D = new we(ye, 0, xe),
    ze = e => e.replace("clothPosition(", "servicePosition(").replace("#include <drapery>", mt + `
` + St),
    de = ze(wt.replace("#include <poolFields>", "")),
    pe = ze(yt),
    jt = `#define INDOOR
` + ht + `
` + gt,
    fe = [me, st, ct, lt, "#define PROBES " + ke.length, Nt.replace("#include <probe>", ut).replace("#include <surface>", jt)].join(`
`),
    At = me + rt + se.slice(0, se.indexOf("void main()")) + it + `
layout(location=1) out vec4 luminous;
void main(){
  vec2 q=(floor(uv/pixel)+.5)*pixel;
  vec3 p=position(q);
  float d=length(p);
  float j=samplePhase(gl_FragCoord.xy,int(frame));
  vec3 reflected;
  float occ=ambient(p,d,q,j,reflected);
  vec4 path=galleryAir(eye,p+eye,d,j,air);
  result=vec4(0.,occ*path.a,0.,d);
  luminous=vec4(air*path.rgb+reflected*path.a,1.);
}`,
    he = dt.replaceAll("tint", "albedo"),
    A = (...e) => new we(...e);

function Me({
    x: e,
    z: n,
    width: a,
    height: o
}) {
    return new ve(A(e - a / 2 - .06, -.05, n - .15), A(e + a / 2 + .06, o + .05, n + .15))
}
const Bt = Me(_),
    Tt = Me(H);

function Wt(e, n, a, o, z, P) {
    const d = new Q,
        w = new Q,
        m = new Q,
        x = new Y,
        S = new C,
        r = t => a.textures.get(t) ?? null,
        c = new bt,
        i = A(),
        h = He(),
        p = new Y,
        s = [],
        v = oe(1, A(-12.75, 1.8, -48.955).add(D), A(-1, 0, 0), A(0, 1, 0), 3.81, 1.53, 6.35),
        k = oe(2, A(-15.55, 1.642, -43.925).add(D), A(0, 0, -1), A(0, 1, 0), 3.05, 1.675, 5.5),
        M = Mt(D, v, k),
        y = Je(1, 1, !0);
    y.texture.name = "Passage glass";
    const b = Ye(At, {
            ...z,
            ao: g(!0)
        }),
        R = Ze(o.shared, ye, xe),
        N = Qe("passage", D),
        G = Lt(D),
        V = Ke(n.batches, "passage", D.x, D.z),
        l = {
            ...o.shared,
            ...N.uniforms,
            ...G.uniforms,
            gi: g(1),
            portal: g(0),
            pass: g(0),
            neon: g(1),
            reflections: g(!0),
            noiseMap: g(a.noise),
            weathering: g(r("/marees/weathering.webp")),
            ...$e(r, "passage"),
            studio: g(r("/passage/lighting/mirrors.webp")),
            centers: g(new Float32Array(ke.flat())),
            floorPlate: g(null),
            floorActive: g(!1),
            reflectionVP: g(new C),
            windowPlate: g(null),
            windowUV: g(new C),
            pane: g(0),
            windowWeight: g(0)
        },
        L = et("passage", D, n.batches, d, m, de, fe, l, {
            scene: w,
            vs: pe,
            fs: he
        }, n.hardware);
    for (const t of n.batches) {
        if (t.part === "aperture") continue;
        n.hardware || (N.bind(t), G.bind(t));
        const u = {
                ...l,
                art: g(r(t.map)),
                normalMap: g(r(t.normalMap)),
                mapped: g(!!t.map),
                hasNormal: g(!!t.normalMap),
                survey: g(tt(t.normalMap)),
                cut: g(t.cut),
                clearSheet: g(t.transparent)
            },
            F = re(de, fe, u, {
                side: t.side,
                transparent: t.transparent,
                depthWrite: !t.transparent,
                forceSinglePass: !0
            });
        ie(t, F), F.defaultAttributeValues.atlasUV = [0, 0], nt(t.geometry, "localLight", "localBounce");
        const f = new ce(t.geometry, F);
        if (f.position.copy(D), f.name = t.part, (t.transparent ? m : d).add(f), e.geometry?.indirect && !t.paper && !t.dynamic && !t.transparent && (t.rigid ?? Gt(t)) && Ce(f), M.register(f, t.reflection), t.shadow) {
            const T = new ce(t.geometry, re(pe, he, {
                ...N.uniforms,
                ...G.uniforms,
                mapped: u.mapped,
                surface: u.art,
                alphaCut: u.cut,
                diffuse: g(.76)
            }, {
                side: Pt
            }));
            ie(t, T.material), T.position.copy(D), w.add(T)
        }
        at(t.geometry), s.push({
            part: f,
            box: t.geometry.boundingBox.clone().expandByScalar(.24).translate(D)
        }), P && !n.hardware && ot(t)
    }

    function B(t, u, F) {
        const f = () => vt(e, d, t, u ? 0 : -100);
        F ? M.draw(t, u, f) : f()
    }

    function Se(t, u, F) {
        c.position.copy(t.position), c.position.y = -t.position.y, t.getWorldDirection(i), i.y = -i.y, c.up.set(0, 1, 0).applyQuaternion(t.quaternion), c.up.y = -c.up.y, c.lookAt(i.add(c.position)), c.projectionMatrix.copy(t.projectionMatrix), c.updateMatrixWorld(), l.reflectionVP.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse), l.pass.value = 1, e.setRenderTarget(u), e.clear(), B(c, !0, F), l.floorPlate.value = u.texture, l.floorActive.value = !0
    }

    function Fe(t, u, F) {
        const f = P ? 352 : 848;
        y.setSize(f, Math.round(f * t.height / t.width)), l.pass.value = 2, e.setRenderTarget(y), e.clear(), B(t.panel, !1, F), l.windowUV.value.copy(t.project), l.windowPlate.value = y.texture, l.windowWeight.value = u, l.pane.value = t.id
    }

    function te(t, u) {
        return x.setFromProjectionMatrix(S.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse)), x.intersectsBox(u ? Tt : Bt)
    }

    function Re(t, u, F, f, T, E, X) {
        const {
            position: U
        } = t, W = U.z >= _.z ? 1 : U.z <= H.z ? 2 : 0;
        if (W && !X && !te(t, W === 2)) return;
        V.update(l.time.value, U, o.shared), N.update(q.clock, U, o.shared.wetAt?.value), G.update(q.clock, U, q.sea), L?.(q.clock, U), l.portal.value = W;
        const Ve = l.neon.value;
        l.neon.value = kt(q.clock).red, l.gi.value = Number(f.gi), l.reflections.value = !!f.reflections, b.uniforms.ao.value = !!f.ao, X && o.prepareTorch(t, f, l.time.value, T, E);
        const Le = e.autoClear;
        try {
            if (e.autoClear = !1, l.floorPlate.value = null, l.floorActive.value = !1, l.windowPlate.value = null, l.windowWeight.value = 0, f.reflections && (!W || Math.abs(U.z - (W === 1 ? _ : H).z) < 2.9)) {
                const I = f.reflectionMode !== "reference" && !f.uncullPassage && !f.uncull,
                    {
                        floor: Ne,
                        pane: ne,
                        weight: je
                    } = M.prepare(t, I, W);
                Ne && Se(t, F[0], I), ne && Fe(ne, je, I)
            }
            l.pass.value = 0;
            const Z = W && !X && !f.uncullPassage && !u.scissorTest && h(t, W === 1 ? _ : H, u.width, u.height, .24);
            if (Z) {
                u.scissor.copy(Z), u.scissorTest = !0, S.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), p.setFromProjectionMatrix(ft(S, u));
                for (const I of s) I.part.visible = p.intersectsBox(I.box)
            }
            try {
                e.setRenderTarget(u), X && e.clear(), e.render(d, t), e.render(m, t)
            } finally {
                if (Z) {
                    for (const I of s) I.part.visible = !0;
                    u.scissor.set(0, 0, u.width, u.height), u.scissorTest = !1, e.setRenderTarget(u)
                }
            }
            R.draw(e, t, u, f)
        } finally {
            e.autoClear = Le
        }
        return Math.abs(Ve - l.neon.value) > .35
    }

    function Ge() {
        R.dispose(), pt(d, m, w), y.dispose(), b.material.dispose()
    }

    function De({
        main: t,
        mirror: u,
        colored: F,
        settings: f
    }) {
        const T = [...d.children, ...m.children],
            E = [
                [t, [...T, R.mesh]],
                [F, [b.mesh]]
            ];
        return f.reflections && E.push([u[0], T]), f.torch && E.push([u[0], w.children]), E
    }
    const q = {
        draw: Re,
        seesDoor: te,
        mist: b,
        lamp: w,
        dispose: Ge,
        passes: De,
        blockers: n.blockers,
        lighting: n.lighting,
        moments: l.moments,
        clock: 0
    };
    return q
}

function It(e, n) {
    for (const {
            geometry: a
        }
        of e) {
        const o = a.getAttribute("compactUV");
        o && n && a.setAttribute("atlasUV", o), o && a.deleteAttribute("compactUV")
    }
}
async function Ut(e, n = !1) {
    const a = await Ee("passage", {
        signal: e,
        prepare: e && {
            compact: n
        }
    });
    $(e);
    const o = a.galleryDetail ?? await Oe("?v=" + a.lighting.version, "detail", "./passage/lighting/", e);
    return $(e), a.galleryDetail ? delete a.galleryDetail : It(a.batches, n), Xe(a, new Uint8Array(o)), a
}

function qt(e, n, a) {
    return Wt(e.renderer, n, a, e.set, e.uniforms, e.compact)
}
async function tn(e, n, a) {
    const {
        signal: o
    } = a, z = await Ut(o, e.compact), P = !!e.world.resident || !!e.traverse?.crossing, d = await _e({
        gallery: z
    }, e.renderer, {}, null, n, a, P);
    try {
        $(o);
        const w = qt(e, z, d);
        return Object.assign(w, {
            assets: d
        })
    } catch (w) {
        throw ge(d), w
    }
}

function nn(e) {
    e.dispose(), ge(e.assets)
}
export {
    qt as attachGallery, nn as closeGallery, tn as openGallery, Ut as readGallery
};