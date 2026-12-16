var Du=Object.defineProperty;var Uu=(i,e)=>{for(var t in e)Du(i,t,{get:e[t],enumerable:!0})};var gc=`/* The viewer's look. Colours are the site's (humblehustle.dev): light and dark follow <html data-theme> or the system. */
.cv {
  --cv-bg: #f3f5f4; --cv-panel: #ffffff; --cv-soft: #eef1f0; --cv-ink: #121816; --cv-muted: #6b7672; --cv-line: #e2e7e5; --cv-accent: #0e7c74; --cv-accent-ink: #ffffff;
  --cv-view: #dde3e1; --cv-edge: #2b3033; --cv-soft-edge: #a3abaf; --cv-cut: #000000; --cv-sel: #fff1b8; --cv-add: #23955a; --cv-del: #d0453a; --cv-measure: #ff7a1a;
  --cv-f: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  position: relative; display: flex; flex-direction: column; min-height: 0; overflow: hidden;
  background: var(--cv-bg); color: var(--cv-ink); font: 13px/1.4 var(--cv-f); font-variant-numeric: tabular-nums;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .cv {
  --cv-bg: #0a0e0d; --cv-panel: #121816; --cv-soft: #1a2220; --cv-ink: #e8eeeb; --cv-muted: #8d9894; --cv-line: #222b28; --cv-accent: #3cc2b4; --cv-accent-ink: #06110f;
  --cv-view: #1a2120; --cv-edge: #15191b; --cv-soft-edge: #6d777c; --cv-cut: #000000; --cv-sel: #4a4116; --cv-add: #4cc483; --cv-del: #f06e62; color-scheme: dark } }
:root[data-theme="dark"] .cv {
  --cv-bg: #0a0e0d; --cv-panel: #121816; --cv-soft: #1a2220; --cv-ink: #e8eeeb; --cv-muted: #8d9894; --cv-line: #222b28; --cv-accent: #3cc2b4; --cv-accent-ink: #06110f;
  --cv-view: #1a2120; --cv-edge: #15191b; --cv-soft-edge: #6d777c; --cv-cut: #000000; --cv-sel: #4a4116; --cv-add: #4cc483; --cv-del: #f06e62; color-scheme: dark }
.cv [hidden] { display: none !important; }
.cv button { font: 500 12.5px/1 var(--cv-f); color: var(--cv-ink); background: var(--cv-soft); border: 1px solid var(--cv-line); border-radius: 7px; padding: 6px 9px; cursor: pointer; white-space: nowrap; }
.cv button:hover { border-color: var(--cv-muted); }
.cv button:disabled { opacity: .45; cursor: default; }
.cv button[aria-pressed="true"] { background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); }
.cv button:focus-visible, .cv input:focus-visible { outline: 2px solid var(--cv-accent); outline-offset: 2px; }
.cv kbd { font: 600 11px/1 var(--cv-f); border: 1px solid var(--cv-line); border-bottom-width: 2px; border-radius: 4px; padding: 2px 5px; background: var(--cv-soft); white-space: nowrap; justify-self: start; }
.cv-bar { background: var(--cv-panel); padding: 7px max(14px, env(safe-area-inset-right, 0px)) 7px max(14px, env(safe-area-inset-left, 0px)); display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: center; }
.cv-head { border-bottom: 1px solid var(--cv-line); }
.cv-head h1 { font-size: 16px; font-weight: 650; margin: 0; white-space: nowrap; letter-spacing: -.005em; }
.cv-tabs, .cv-seg { display: inline-flex; gap: 3px; flex-wrap: wrap; }
.cv-seg button { padding: 6px 8px; }
.cv-stamp { color: var(--cv-muted); font-size: 12px; flex: 1 1 260px; min-width: 0; }
.cv-stamp .add { color: var(--cv-add); font-weight: 600; } .cv-stamp .del { color: var(--cv-del); font-weight: 600; }
.cv-sl { display: flex; align-items: center; gap: 7px; color: var(--cv-muted); font-size: 12px; flex: 1 1 180px; min-width: 0; }
.cv-sl input[type=range] { flex: 1; min-width: 110px; accent-color: var(--cv-accent); }
.cv-sl output { color: var(--cv-ink); min-width: 3.4em; text-align: right; }
.cv-ver { display: inline-flex; align-items: center; gap: 3px; flex: 0 1 340px; min-width: 0; }
.cv-ver[hidden] { display: none; }
.cv-ver select { flex: 1 1 auto; min-width: 0; font: inherit; font-size: 13px; padding: 5px 6px; border: 1px solid var(--cv-line); border-radius: 6px; background: var(--cv-panel); color: var(--cv-ink); }
.cv-ver button { padding: 5px 9px; font-size: 15px; line-height: 1; }
.cv-ver button:disabled { opacity: .35; cursor: default; }
.cv-main { flex: 1 1 auto; min-height: 0; display: flex; position: relative; }
.cv-side { width: 270px; flex: none; background: var(--cv-panel); border-right: 1px solid var(--cv-line); display: flex; flex-direction: column; min-height: 0; }
.cv-side.closed { display: none; }
.cv-sidehead { display: flex; gap: 6px; align-items: center; padding: 7px 10px 7px 14px; border-bottom: 1px solid var(--cv-line); }
.cv-sidehead b { flex: 1; font-weight: 600; }
.cv-sidehead button { padding: 5px 8px; font-size: 12px; }
.cv-find { margin: 7px 10px 2px; padding: 6px 8px; border: 1px solid var(--cv-line); border-radius: 7px; background: var(--cv-bg); color: var(--cv-ink); font: 12.5px var(--cv-f); }
/* parts tree */
.cv-tree { overflow: auto; padding: 4px 6px 12px 6px; flex: 1; min-height: 0; font-size: 12.5px; }
.cv-tree ul { list-style: none; margin: 0; padding: 0 0 0 13px; } .cv-tree > ul { padding-left: 0; }
.cv-tree .row { display: flex; align-items: center; gap: 2px; border-radius: 5px; padding: 0 2px; min-height: 26px; }
.cv-tree .row:hover { background: var(--cv-soft); }
.cv-tree .row.sel { background: var(--cv-sel); }
.cv-tree button { background: none; border: 0; }
.cv-tree .tw { width: 18px; height: 22px; padding: 0; color: var(--cv-muted); font-size: 11px; flex: none; display: inline-block; }
.cv-tree .tw.leaf { visibility: hidden; }
.cv-tree .vis { width: 24px; height: 22px; padding: 3px 4px; color: var(--cv-ink); flex: none; opacity: .75; }
.cv-tree .vis svg { width: 16px; height: 16px; display: block; }
.cv-tree .vis.off { color: var(--cv-muted); opacity: .6; } .cv-tree .vis.some { opacity: .45; }
.cv-tree .nm { flex: 1; min-width: 0; padding: 4px 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; }
.cv-tree .nm.grp { font-weight: 600; }
.cv-tree .row:has(.vis.off) .nm { color: var(--cv-muted); }
.cv-tree .sw { width: 10px; height: 10px; border-radius: 2px; flex: none; border: 1px solid var(--cv-line); margin-right: 2px; }
.cv-tree .ct { color: var(--cv-muted); font-size: 11px; flex: none; padding: 0 3px; }
.cv-tree .only { padding: 3px 6px; font-size: 11px; color: var(--cv-muted); visibility: hidden; flex: none; border: 1px solid var(--cv-line); background: var(--cv-panel); }
.cv-tree .row:hover .only, .cv-tree .row.sel .only, .cv-tree .row:focus-within .only { visibility: visible; }
.cv-partsbtn { display: none; padding: 5px 9px; font-size: 15px; }
/* the view and what floats over it */
.cv-view { flex: 1 1 auto; min-width: 0; min-height: 0; position: relative; background: var(--cv-view); overscroll-behavior: contain; }
.cv-view canvas { cursor: default; position: absolute; inset: 0; }
/* a widget's view fills the tag's box, whatever the tag's display: never sized by the canvas inside it */
.cv-min > .cv-view, .cv-none > .cv-view { position: absolute; inset: 0; }
.cv-view.cv-rim canvas, .cv-view.cv-rolling canvas { cursor: alias; }
.cv-view.cv-measuring canvas { cursor: crosshair; }
.cv-view.cv-drop { outline: 3px dashed var(--cv-accent); outline-offset: -6px; }
.cv-rimband { position: absolute; inset: max(28px, 8vmin); border: 1.5px dashed var(--cv-muted); border-radius: 10px; opacity: 0; pointer-events: none; transition: opacity .15s; }
.cv-view.cv-rim .cv-rimband { opacity: .35; } .cv-view.cv-rolling .cv-rimband { opacity: .7; }
.cv-triad { position: absolute; left: 6px; bottom: 6px; width: 70px; height: 70px; pointer-events: none; }
.cv-triad text { font: 700 11px var(--cv-f); text-anchor: middle; }
.cv-tools { position: absolute; left: 10px; top: 10px; display: flex; gap: 6px; flex-wrap: wrap; max-width: calc(100% - 100px); align-items: flex-start; z-index: 3; }
.cv-tools > button, .cv-mb { background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); }
.cv-mb.on:not([aria-pressed="true"]) { border-color: var(--cv-accent); color: var(--cv-accent); }
.cv-corner { position: absolute; right: 10px; top: 10px; display: flex; gap: 5px; z-index: 3; }
.cv .cv-ib { width: 30px; height: 30px; padding: 6px; background: var(--cv-panel); box-shadow: 0 1px 3px rgb(0 0 0 / .12); border-radius: 8px; }
.cv .cv-ib svg { width: 100%; height: 100%; display: block; }
.cv-min .cv-tools { left: auto; right: 80px; }
.cv-menu { position: relative; }
.cv-pop { position: absolute; left: 0; top: calc(100% + 5px); z-index: 6; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 5px;
  box-shadow: 0 8px 28px rgb(0 0 0 / .18); min-width: 220px; display: grid; gap: 1px; max-height: calc(100vh - 120px); overflow: auto; }
.cv-pop hr { border: 0; border-top: 1px solid var(--cv-line); margin: 4px 2px; width: auto; }
.cv-pop > .cv-seg, .cv-pop > .cv-sl, .cv-pop > .cv-row { padding: 5px 6px; }
.cv-pop .cv-sl { flex: none; }
.cv-pop .cv-row { display: flex; gap: 6px; }
.cv-pop i { color: var(--cv-muted); font-style: normal; font-size: 11.5px; padding: 6px 8px 2px; display: block; }
.cv .cv-mi { display: flex; align-items: center; gap: 10px; background: none; border: 0; border-radius: 6px; padding: 7px 8px; text-align: left; font-weight: 400; width: 100%; }
.cv .cv-mi:hover:not(:disabled), .cv .cv-mi.on { background: var(--cv-soft); }
.cv .cv-mi span { flex: 1; }
.cv .cv-mi kbd { opacity: .8; }
.cv-mi .ck { width: 14px; height: 14px; border: 1.5px solid var(--cv-muted); border-radius: 3px; flex: none; padding: 0 !important; display: inline-block !important; }
.cv-mi[aria-checked="true"] .ck { background: var(--cv-accent); border-color: var(--cv-accent); box-shadow: inset 0 0 0 2px var(--cv-panel); }
.cv-num { width: 6.5em; padding: 4px 6px; border: 1px solid var(--cv-line); border-radius: 6px; background: var(--cv-bg); color: var(--cv-ink); font: 12.5px var(--cv-f); }
.cv-ctx { top: auto; min-width: 210px; }
/* tips */
.cv-tip { position: absolute; z-index: 20; pointer-events: none; background: var(--cv-ink); color: var(--cv-panel); font-size: 12px; line-height: 1.35; padding: 5px 8px; border-radius: 6px;
  max-width: 300px; display: flex; gap: 8px; align-items: baseline; box-shadow: 0 4px 14px rgb(0 0 0 / .2); }
.cv-tip kbd { background: transparent; color: inherit; border-color: currentColor; opacity: .8; }
/* measure panel: bottom right, as in Onshape */
.cv-measure { position: absolute; right: 10px; bottom: 10px; z-index: 4; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 8px 10px 9px;
  box-shadow: 0 6px 22px rgb(0 0 0 / .14); min-width: 220px; max-width: min(340px, calc(100% - 100px)); max-height: calc(100% - 70px); overflow: auto; font-size: 12.5px; }
.cv-mh { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; } .cv-mh b { flex: 1; font-weight: 650; }
.cv .cv-x { padding: 2px 6px; background: none; border: 0; color: var(--cv-muted); font-size: 13px; }
.cv .cv-copy { padding: 3px 7px; font-size: 11.5px; }
.cv-sel { list-style: none; margin: 0 0 5px; padding: 0 0 5px; border-bottom: 1px solid var(--cv-line); }
.cv-sel li { display: flex; gap: 6px; align-items: center; } .cv-sel li .pn { color: var(--cv-muted); flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cv-mr { display: flex; justify-content: space-between; gap: 14px; padding: 2px 0; color: var(--cv-muted); }
.cv-mr b { color: var(--cv-ink); font-weight: 600; } .cv-mr.key b { color: var(--cv-measure); font-size: 13.5px; }
.cv-hint, .cv-ent { margin: 4px 0 0; color: var(--cv-muted); font-size: 12px; } .cv-ent b { color: var(--cv-ink); }
.cv-banner { position: absolute; left: 50%; transform: translateX(-50%); bottom: 12px; z-index: 5; max-width: min(560px, calc(100% - 40px)); background: var(--cv-panel); border: 1px solid var(--cv-line);
  border-left: 3px solid var(--cv-measure); border-radius: 8px; padding: 8px 12px; font-size: 12.5px; box-shadow: 0 6px 22px rgb(0 0 0 / .14); }
.cv-banner button { margin-left: 6px; padding: 3px 9px; }
.cv-banner.brief { border-left-color: var(--cv-accent); bottom: auto; top: 54px; }
.cv-msg { position: absolute; inset: 0; display: flex; gap: 10px; align-items: center; justify-content: center; color: var(--cv-muted); font-size: 14px; text-align: center; padding: 20px; pointer-events: none; }
.cv-msg.cv-gate { pointer-events: auto; }
.cv .cv-load { font-size: 14px; padding: 10px 16px; background: var(--cv-panel); }
.cv-spin { width: 16px; height: 16px; border: 2px solid var(--cv-line); border-top-color: var(--cv-accent); border-radius: 50%; animation: cv-spin .8s linear infinite; flex: none; }
@keyframes cv-spin { to { transform: rotate(360deg); } }
.cv-mlabel { position: absolute; transform: translate(-50%, -130%); background: var(--cv-measure); color: #fff; font: 600 12px/1 var(--cv-f); padding: 4px 7px; border-radius: 5px; pointer-events: none; white-space: nowrap; }
.cv-mline { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }
.cv-mline line { stroke: var(--cv-measure); stroke-width: 2; } .cv-mline circle { fill: var(--cv-measure); stroke: #fff; stroke-width: 1.5; }
/* shortcuts */
.cv-keys { position: absolute; right: 10px; top: 48px; z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 10px; padding: 10px 14px 12px; font-size: 12px;
  width: min(460px, calc(100% - 20px)); max-height: calc(100% - 60px); overflow: auto; box-shadow: 0 10px 30px rgb(0 0 0 / .2); }
.cv-khead { display: flex; align-items: center; } .cv-khead b { flex: 1; font-size: 13.5px; }
.cv-keys p { color: var(--cv-muted); margin: 6px 0 4px; }
.cv-keys h3 { font-size: 12px; margin: 10px 0 5px; font-weight: 650; }
.cv-kgrid { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; } .cv-kgrid span { color: var(--cv-muted); }
.cv-shot { position: absolute; right: 10px; top: 48px; z-index: 7; background: var(--cv-panel); border: 1px solid var(--cv-line); border-radius: 9px; padding: 10px 12px; display: grid; gap: 8px;
  box-shadow: 0 6px 24px rgb(0 0 0 / .14); max-width: calc(100% - 20px); }
.cv-shot .cv-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.cv-shot .cv-row > span:first-child { color: var(--cv-muted); min-width: 74px; }
.cv-shot input { accent-color: var(--cv-accent); margin: 0; }
.cv-note { color: var(--cv-muted); font-size: 12px; min-height: 1em; }
.cv-min .cv-triad, .cv-none .cv-triad { width: 52px; height: 52px; }
.cv-min .cv-measure { max-width: calc(100% - 80px); font-size: 12px; }
@media (max-width: 760px) {
  .cv-partsbtn { display: inline-block; }
  .cv-side { position: absolute; z-index: 8; top: 0; bottom: 0; left: 0; width: min(300px, 86%); box-shadow: 0 0 24px rgb(0 0 0 / .35); }
  .cv-measure { left: 70px; right: 8px; max-width: none; min-width: 0; bottom: 8px; max-height: 40%; }
  .cv-tools { max-width: calc(100% - 90px); }
}
.cv-err { position: absolute; left: 10px; right: 10px; top: 10px; max-height: 50%; overflow: auto; margin: 0; padding: 10px 12px; border-radius: 8px; cursor: pointer;
  background: var(--cv-panel); border: 1px solid var(--cv-del); color: var(--cv-del); font: 12px/1.4 ui-monospace, Menlo, monospace; white-space: pre-wrap; }
.cv .cv-tree button[aria-pressed] { background: none; border-color: transparent; color: var(--cv-ink); }
.cv .cv-tree .vis.off[aria-pressed] { color: var(--cv-muted); }
.cv .cv-ib[aria-pressed="true"] { background: var(--cv-panel); color: var(--cv-accent); border-color: var(--cv-accent); }
.cv .cv-primary { background: var(--cv-accent); border-color: var(--cv-accent); color: var(--cv-accent-ink); }
.cv-primary:hover { filter: brightness(1.08); }
`;var ac={};Uu(ac,{ACESFilmicToneMapping:()=>Vs,AlwaysStencilFunc:()=>Qi,BackSide:()=>Kt,Box3:()=>jt,BufferAttribute:()=>Xt,BufferGeometry:()=>Qt,Color:()=>ht,ColorManagement:()=>At,DecrementWrapStencilOp:()=>Cr,DirectionalLight:()=>rs,DoubleSide:()=>ln,EdgesGeometry:()=>es,Float32BufferAttribute:()=>Gt,FloatType:()=>On,FrontSide:()=>Tn,Group:()=>rn,HemisphereLight:()=>ss,IncrementWrapStencilOp:()=>Ar,LineBasicMaterial:()=>Bs,LineMaterial:()=>ki,LineSegments:()=>dr,LineSegments2:()=>yi,LineSegmentsGeometry:()=>ni,LinearSRGBColorSpace:()=>Dn,Matrix4:()=>Rt,Mesh:()=>zt,MeshBasicMaterial:()=>Nn,MeshDepthMaterial:()=>ks,MeshNormalMaterial:()=>mr,MeshPhysicalMaterial:()=>ns,MeshStandardMaterial:()=>Li,NoToneMapping:()=>Rn,NotEqualStencilFunc:()=>Rr,OrthographicCamera:()=>xi,PCFSoftShadowMap:()=>zs,PMREMGenerator:()=>Bi,PerspectiveCamera:()=>sn,Plane:()=>Mn,PlaneGeometry:()=>Jn,Quaternion:()=>bn,Raycaster:()=>os,ReplaceStencilOp:()=>hs,SRGBColorSpace:()=>on,Scene:()=>Pi,SphereGeometry:()=>ts,Vector2:()=>bt,Vector3:()=>z,WebGLRenderTarget:()=>Un,WebGLRenderer:()=>Ys});var Oo="171";var Xc=0,xl=1,qc=2;var vl=1,zs=2,ei=3,Tn=0,Kt=1,ln=2,vi=0,Ji=1,_l=2,yl=3,Ml=4,Yc=5,Ii=100,Zc=101,$c=102,Jc=103,Kc=104,jc=200,Qc=201,eh=202,th=203,ho=204,uo=205,nh=206,ih=207,sh=208,rh=209,oh=210,ah=211,lh=212,ch=213,hh=214,Bo=0,ko=1,zo=2,Ki=3,Vo=4,Ho=5,Go=6,Wo=7,bl=0,uh=1,dh=2,Rn=0,fh=1,ph=2,mh=3,Vs=4,gh=5,xh=6,vh=7;var Sl=300,as=301,ls=302,Xo=303,qo=304,yr=306,fo=1e3,Ri=1001,po=1002,Ln=1003,_h=1004;var Mr=1005;var qn=1006,Yo=1007;var Fi=1008;var ti=1009,wl=1010,El=1011,Hs=1012,Zo=1013,Oi=1014,On=1015,Gs=1016,$o=1017,Jo=1018,cs=1020,Tl=35902,Al=1021,Cl=1022,Bn=1023,Rl=1024,Il=1025,$i=1026,ji=1027,Pl=1028,Ko=1029,Ll=1030,jo=1031;var Qo=1033,br=33776,Sr=33777,wr=33778,Er=33779,ea=35840,ta=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,la=37809,ca=37810,ha=37811,ua=37812,da=37813,fa=37814,pa=37815,ma=37816,ga=37817,xa=37818,va=37819,_a=37820,ya=37821,Tr=36492,Ma=36494,ba=36495,Dl=36283,Sa=36284,wa=36285,Ea=36286;var nr=2300,mo=2301,co=2302,hl=2400,ul=2401,dl=2402;var yh=3200,Mh=3201;var Ta=0,bh=1,_i="",on="srgb",Dn="srgb-linear",ir="linear",Nt="srgb";var Zi=7680,hs=7681;var Ar=34055,Cr=34056;var Rr=517;var Qi=519,Sh=512,wh=513,Eh=514,Ul=515,Th=516,Ah=517,Ch=518,Rh=519,go=35044;var Nl="300 es",jn=2e3,sr=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=1234567,Ps=Math.PI/180,Ds=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function Fu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ou(i,e,t){return i!==e?(t-i)/(e-i):0}function tr(i,e,t){return(1-t)*i+t*e}function Bu(i,e,t,n){return tr(i,e,1-Math.exp(-t*n))}function ku(i,e=1){return e-Math.abs(Fl(i,e*2)-e)}function zu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gu(i,e){return i+Math.random()*(e-i)}function Wu(i){return i*(.5-Math.random())}function Xu(i){i!==void 0&&(xc=i);let e=xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qu(i){return i*Ps}function Yu(i){return i*Ds}function Zu(i){return(i&i-1)===0&&i!==0}function $u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ku(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*p,o*c);break;case"YZY":i.set(l*p,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*p,o*u,o*c);break;case"XZX":i.set(o*u,l*f,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*f,o*c);break;case"ZYZ":i.set(l*f,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ol={DEG2RAD:Ps,RAD2DEG:Ds,generateUUID:pi,clamp:St,euclideanModulo:Fl,mapLinear:Fu,inverseLerp:Ou,lerp:tr,damp:Bu,pingpong:ku,smoothstep:zu,smootherstep:Vu,randInt:Hu,randFloat:Gu,randFloatSpread:Wu,seededRandom:Xu,degToRad:qu,radToDeg:Yu,isPowerOfTwo:Zu,ceilPowerOfTwo:$u,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:Ku,normalize:Ut,denormalize:Xn},bt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],m=n[5],f=n[8],v=s[0],g=s[3],d=s[6],E=s[1],T=s[4],M=s[7],N=s[2],R=s[5],L=s[8];return r[0]=a*v+o*E+l*N,r[3]=a*g+o*T+l*R,r[6]=a*d+o*M+l*L,r[1]=c*v+u*E+h*N,r[4]=c*g+u*T+h*R,r[7]=c*d+u*M+h*L,r[2]=p*v+m*E+f*N,r[5]=p*g+m*T+f*R,r[8]=p*d+m*M+f*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*r,m=c*r-a*l,f=t*h+n*p+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=p*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Va.makeScale(e,t)),this}rotate(e){return this.premultiply(Va.makeRotation(-e)),this}translate(e,t){return this.premultiply(Va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Va=new pt;function Bl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=rr("canvas");return i.style.display="block",i}var vc={};function us(i){i in vc||(vc[i]=!0,console.warn(i))}function Ph(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _c=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ju(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ir:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:ir,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var At=ju();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=rr("canvas")),_s.width=e.width,_s.height=e.height;let n=_s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qu=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ed=0,An=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=qn,a=Fi,o=Bn,l=ti,c=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=pi(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Sl;An.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],f=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(f+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(m+1)/2,N=(d+1)/2,R=(u+p)/4,L=(h+v)/4,B=(f+g)/4;return T>M&&T>N?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=L/n):M>N?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=B/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=L/r,s=B/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-f)*(g-f)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(E)<.001&&(E=1),this.x=(g-f)/E,this.y=(h-v)/E,this.z=(p-u)/E,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],p=r[a+0],m=r[a+1],f=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=f,e[t+3]=v;return}if(h!==v||l!==p||c!==m||u!==f){let g=1-o,d=l*p+c*m+u*f+h*v,E=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let N=Math.sqrt(T),R=Math.atan2(N,d*E);g=Math.sin(g*R)/N,o=Math.sin(o*R)/N}let M=o*E;if(l=l*g+p*M,c=c*g+m*M,u=u*g+f*M,h=h*g+v*M,g===1-o){let N=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=N,c*=N,u*=N,h*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],p=r[a+1],m=r[a+2],f=r[a+3];return e[t]=o*f+u*h+l*m-c*p,e[t+1]=l*f+u*p+c*h-o*m,e[t+2]=c*f+u*m+o*p-l*h,e[t+3]=u*f-o*h-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),p=l(n/2),m=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=p*u*h+c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h-p*m*f;break;case"YXZ":this._x=p*u*h+c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h+p*m*f;break;case"ZXY":this._x=p*u*h-c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h-p*m*f;break;case"ZYX":this._x=p*u*h-c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h+p*m*f;break;case"YZX":this._x=p*u*h+c*m*f,this._y=c*m*h+p*u*f,this._z=c*u*f-p*m*h,this._w=c*u*h-p*m*f;break;case"XZY":this._x=p*u*h-c*m*f,this._y=c*m*h-p*u*f,this._z=c*u*f+p*m*h,this._w=c*u*h+p*m*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+o+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new z,Mc=new bn,jt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),zr.subVectors(this.max,Js),ys.subVectors(e.a,Js),Ms.subVectors(e.b,Js),bs.subVectors(e.c,Js),Si.subVectors(Ms,ys),wi.subVectors(bs,Ms),Wi.subVectors(ys,bs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Wi.y,Wi.x,0];return!Wa(t,ys,Ms,bs,zr)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,ys,Ms,bs,zr))?!1:(Vr.crossVectors(Si,wi),t=[Vr.x,Vr.y,Vr.z],Wa(t,ys,Ms,bs,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new z,new z,new z,new z,new z,new z,new z,new z],Hn=new z,kr=new jt,ys=new z,Ms=new z,bs=new z,Si=new z,wi=new z,Wi=new z,Js=new z,zr=new z,Vr=new z,Xi=new z;function Wa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var td=new jt,Ks=new z,Xa=new z,Yn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Xa)),this.expandByPoint(Ks.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new z,qa=new z,Hr=new z,Ei=new z,Ya=new z,Gr=new z,Za=new z,Us=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(qa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Ei.dot(this.direction),l=-Ei.dot(Hr),c=Ei.lengthSq(),u=Math.abs(1-a*a),h,p,m,f;if(u>0)if(h=a*l-o,p=a*o-l,f=r*u,h>=0)if(p>=-f)if(p<=f){let v=1/u;h*=v,p*=v,m=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p<=-f?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c):p<=f?(h=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qa).addScaledVector(Hr,p),m}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){Ya.subVectors(t,e),Gr.subVectors(n,e),Za.crossVectors(Ya,Gr);let a=this.direction.dot(Za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);let l=o*this.direction.dot(Gr.crossVectors(Ei,Gr));if(l<0)return null;let c=o*this.direction.dot(Ya.cross(Ei));if(c<0||l+c>a)return null;let u=-o*Ei.dot(Za);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,p,m,f,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,p,m,f,v,g)}set(e,t,n,s,r,a,o,l,c,u,h,p,m,f,v,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=m,d[7]=f,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=a*u,m=a*h,f=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+f*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=f+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,m=l*h,f=c*u,v=c*h;t[0]=p+v*o,t[4]=f*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-f,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,m=l*h,f=c*u,v=c*h;t[0]=p-v*o,t[4]=-a*h,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,m=a*h,f=o*u,v=o*h;t[0]=l*u,t[4]=f*c-m,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,f=o*l,v=o*c;t[0]=l*u,t[4]=v-p*h,t[8]=f*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+f,t[10]=p-v*h}else if(e.order==="XZY"){let p=a*l,m=a*c,f=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+v,t[5]=a*u,t[9]=m*h-f,t[2]=f*h-m,t[6]=o*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ti.crossVectors(n,wn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ti.crossVectors(n,wn)),Ti.normalize(),Wr.crossVectors(wn,Ti),s[0]=Ti.x,s[4]=Wr.x,s[8]=wn.x,s[1]=Ti.y,s[5]=Wr.y,s[9]=wn.y,s[2]=Ti.z,s[6]=Wr.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],m=n[13],f=n[2],v=n[6],g=n[10],d=n[14],E=n[3],T=n[7],M=n[11],N=n[15],R=s[0],L=s[4],B=s[8],w=s[12],S=s[1],F=s[5],K=s[9],X=s[13],ie=s[2],le=s[6],te=s[10],me=s[14],j=s[3],Z=s[7],ce=s[11],Pe=s[15];return r[0]=a*R+o*S+l*ie+c*j,r[4]=a*L+o*F+l*le+c*Z,r[8]=a*B+o*K+l*te+c*ce,r[12]=a*w+o*X+l*me+c*Pe,r[1]=u*R+h*S+p*ie+m*j,r[5]=u*L+h*F+p*le+m*Z,r[9]=u*B+h*K+p*te+m*ce,r[13]=u*w+h*X+p*me+m*Pe,r[2]=f*R+v*S+g*ie+d*j,r[6]=f*L+v*F+g*le+d*Z,r[10]=f*B+v*K+g*te+d*ce,r[14]=f*w+v*X+g*me+d*Pe,r[3]=E*R+T*S+M*ie+N*j,r[7]=E*L+T*F+M*le+N*Z,r[11]=E*B+T*K+M*te+N*ce,r[15]=E*w+T*X+M*me+N*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],m=e[14],f=e[3],v=e[7],g=e[11],d=e[15];return f*(+r*l*h-s*c*h-r*o*p+n*c*p+s*o*m-n*l*m)+v*(+t*l*m-t*c*p+r*a*p-s*a*m+s*c*u-r*l*u)+g*(+t*c*h-t*o*m-r*a*h+n*a*m+r*o*u-n*c*u)+d*(-s*o*u-t*l*h+t*o*p+s*a*h-n*a*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],m=e[11],f=e[12],v=e[13],g=e[14],d=e[15],E=h*g*c-v*p*c+v*l*m-o*g*m-h*l*d+o*p*d,T=f*p*c-u*g*c-f*l*m+a*g*m+u*l*d-a*p*d,M=u*v*c-f*h*c+f*o*m-a*v*m-u*o*d+a*h*d,N=f*h*l-u*v*l-f*o*p+a*v*p+u*o*g-a*h*g,R=t*E+n*T+s*M+r*N;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=E*L,e[1]=(v*p*r-h*g*r-v*s*m+n*g*m+h*s*d-n*p*d)*L,e[2]=(o*g*r-v*l*r+v*s*c-n*g*c-o*s*d+n*l*d)*L,e[3]=(h*l*r-o*p*r-h*s*c+n*p*c+o*s*m-n*l*m)*L,e[4]=T*L,e[5]=(u*g*r-f*p*r+f*s*m-t*g*m-u*s*d+t*p*d)*L,e[6]=(f*l*r-a*g*r-f*s*c+t*g*c+a*s*d-t*l*d)*L,e[7]=(a*p*r-u*l*r+u*s*c-t*p*c-a*s*m+t*l*m)*L,e[8]=M*L,e[9]=(f*h*r-u*v*r-f*n*m+t*v*m+u*n*d-t*h*d)*L,e[10]=(a*v*r-f*o*r+f*n*c-t*v*c-a*n*d+t*o*d)*L,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*m-t*o*m)*L,e[12]=N*L,e[13]=(u*v*s-f*h*s+f*n*p-t*v*p-u*n*g+t*h*g)*L,e[14]=(f*o*s-a*v*s-f*n*l+t*v*l+a*n*g-t*o*g)*L,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*p+t*o*p)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,p=r*c,m=r*u,f=r*h,v=a*u,g=a*h,d=o*h,E=l*c,T=l*u,M=l*h,N=n.x,R=n.y,L=n.z;return s[0]=(1-(v+d))*N,s[1]=(m+M)*N,s[2]=(f-T)*N,s[3]=0,s[4]=(m-M)*R,s[5]=(1-(p+d))*R,s[6]=(g+E)*R,s[7]=0,s[8]=(f+T)*L,s[9]=(g-E)*L,s[10]=(1-(p+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,u=1/a,h=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=jn){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),m,f;if(o===jn)m=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===sr)m=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),p=(t+e)*c,m=(n+s)*u,f,v;if(o===jn)f=(a+r)*h,v=-2*h;else if(o===sr)f=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new z,Gn=new Rt,nd=new z(0,0,0),id=new z(1,1,1),Ti=new z,Wr=new z,wn=new z,bc=new Rt,Sc=new bn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,wc=new z,ws=new bn,hi=new Rt,Xr=new z,js=new z,rd=new z,od=new bn,Ec=new z(1,0,0),Tc=new z(0,1,0),Ac=new z(0,0,1),Cc={type:"added"},ad={type:"removed"},Es={type:"childadded",child:null},$a={type:"childremoved",child:null},an=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Zn,n=new bn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new pt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(js,Xr,this.up):hi.lookAt(Xr,js,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(hi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new z(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new z,ui=new z,Ja=new z,di=new z,Ts=new z,As=new z,Rc=new z,Ka=new z,ja=new z,Qa=new z,el=new Ft,tl=new Ft,nl=new Ft,fi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),ui.subVectors(n,t),Ja.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(ui),l=Wn.dot(Ja),c=ui.dot(ui),u=ui.dot(Ja),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(c*l-o*u)*p,f=(a*u-o*l)*p;return r.set(1-m-f,f,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),ui.subVectors(e,t),Wn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Wn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),Ka.subVectors(e,n);let l=Ts.dot(Ka),c=As.dot(Ka);if(l<=0&&c<=0)return t.copy(n);ja.subVectors(e,s);let u=Ts.dot(ja),h=As.dot(ja);if(u>=0&&h<=u)return t.copy(s);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ts,a);Qa.subVectors(e,r);let m=Ts.dot(Qa),f=As.dot(Qa);if(f>=0&&m<=f)return t.copy(r);let v=m*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(As,o);let g=u*f-m*h;if(g<=0&&h-u>=0&&m-f>=0)return Rc.subVectors(r,s),o=(h-u)/(h-u+(m-f)),t.copy(s).addScaledVector(Rc,o);let d=1/(g+v+p);return a=v*d,o=p*d,t.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},qr={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Fl(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return At.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return At.fromWorkingColorSpace(pn.copy(this),e),Math.round(St(pn.r*255,0,255))*65536+Math.round(St(pn.g*255,0,255))*256+Math.round(St(pn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=on){At.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(qr);let n=tr(Ai.h,qr.h,t),s=tr(Ai.s,qr.s,t),r=tr(Ai.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ht;ht.NAMES=Uh;var ld=0,Qn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Ji,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qi,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qi&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nn=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new z,Yr=new bt,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==go&&(e.usage=this.usage),e}};var lr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cd=0,Pn=new Rt,sl=new an,Cs=new z,En=new jt,Qs=new jt,nn=new z,Qt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(En.min,Qs.min),En.expandByPoint(nn),nn.addVectors(En.max,Qs.max),En.expandByPoint(nn)):(En.expandByPoint(Qs.min),En.expandByPoint(Qs.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),nn.add(Cs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new z,l[B]=new z;let c=new z,u=new z,h=new z,p=new bt,m=new bt,f=new bt,v=new z,g=new z;function d(B,w,S){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,w),f.fromBufferAttribute(r,S),u.sub(c),h.sub(c),m.sub(p),f.sub(p);let F=1/(m.x*f.y-f.x*m.y);isFinite(F)&&(v.copy(u).multiplyScalar(f.y).addScaledVector(h,-m.y).multiplyScalar(F),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(F),o[B].add(v),o[w].add(v),o[S].add(v),l[B].add(g),l[w].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,w=E.length;B<w;++B){let S=E[B],F=S.start,K=S.count;for(let X=F,ie=F+K;X<ie;X+=3)d(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let T=new z,M=new z,N=new z,R=new z;function L(B){N.fromBufferAttribute(s,B),R.copy(N);let w=o[B];T.copy(w),T.sub(N.multiplyScalar(N.dot(w))).normalize(),M.crossVectors(R,w);let F=M.dot(l[B])<0?-1:1;a.setXYZW(B,T.x,T.y,T.z,F)}for(let B=0,w=E.length;B<w;++B){let S=E[B],F=S.start,K=S.count;for(let X=F,ie=F+K;X<ie;X+=3)L(e.getX(X+0)),L(e.getX(X+1)),L(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let p=0,m=e.count;p<m;p+=3){let f=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u),m=0,f=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let d=0;d<u;d++)p[f++]=c[m++]}return new Xt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let p=c[u],m=e(p,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ic=new Rt,qi=new Us,Zr=new Yn,Pc=new z,$r=new z,Jr=new z,Kr=new z,rl=new z,jr=new z,Lc=new z,Qr=new z,zt=class extends an{constructor(e=new Qt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(rl.fromBufferAttribute(h,e),a?jr.addScaledVector(rl,u):jr.addScaledVector(rl.sub(t),u))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Zr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Zr,Pc)===null||qi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Ic.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],d=a[g.materialIndex],E=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let M=E,N=T;M<N;M+=3){let R=o.getX(M),L=o.getX(M+1),B=o.getX(M+2);s=eo(this,d,e,n,c,u,h,R,L,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=f,d=v;g<d;g+=3){let E=o.getX(g),T=o.getX(g+1),M=o.getX(g+2);s=eo(this,a,e,n,c,u,h,E,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=p.length;f<v;f++){let g=p[f],d=a[g.materialIndex],E=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=E,N=T;M<N;M+=3){let R=M,L=M+1,B=M+2;s=eo(this,d,e,n,c,u,h,R,L,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=f,d=v;g<d;g+=3){let E=g,T=g+1,M=g+2;s=eo(this,a,e,n,c,u,h,E,T,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hd(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Tn,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:i}}function eo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,$r),i.getVertexPosition(l,Jr),i.getVertexPosition(c,Kr);let u=hd(i,e,t,n,$r,Jr,Kr,Lc);if(u){let h=new z;fi.getBarycoord(Lc,$r,Jr,Kr,h),s&&(u.uv=fi.getInterpolatedAttribute(s,o,l,c,h,new bt)),r&&(u.uv1=fi.getInterpolatedAttribute(r,o,l,c,h,new bt)),a&&(u.normal=fi.getInterpolatedAttribute(a,o,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new z,materialIndex:0};fi.getNormal($r,Jr,Kr,p.normal),u.face=p,u.barycoord=h}return u}var Fs=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],p=0,m=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(h,2));function f(v,g,d,E,T,M,N,R,L,B,w){let S=M/L,F=N/B,K=M/2,X=N/2,ie=R/2,le=L+1,te=B+1,me=0,j=0,Z=new z;for(let ce=0;ce<te;ce++){let Pe=ce*F-X;for(let ut=0;ut<le;ut++){let rt=ut*S-K;Z[v]=rt*E,Z[g]=Pe*T,Z[d]=ie,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[d]=R>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(ut/L),h.push(1-ce/B),me+=1}}for(let ce=0;ce<B;ce++)for(let Pe=0;Pe<L;Pe++){let ut=p+Pe+le*ce,rt=p+Pe+le*(ce+1),W=p+(Pe+1)+le*(ce+1),ve=p+(Pe+1)+le*ce;l.push(ut,rt,ve),l.push(rt,W,ve),j+=6}o.addGroup(m,j,w),m+=j,p+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function ud(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Ir={clone:ds,merge:mn},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new z,Dc=new bt,Uc=new bt,sn=class extends hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Uc),t.subVectors(Uc,Dc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Is=1,yo=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Rs,Is,e,t);s.layers=this.layers,this.add(s);let r=new sn(Rs,Is,e,t);r.layers=this.layers,this.add(r);let a=new sn(Rs,Is,e,t);a.layers=this.layers,this.add(a);let o=new sn(Rs,Is,e,t);o.layers=this.layers,this.add(o);let l=new sn(Rs,Is,e,t);l.layers=this.layers,this.add(l);let c=new sn(Rs,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ur=class extends An{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:vi});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=qn),new yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Pi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new z,$n=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ol=new z,pd=new z,md=new pt,Mn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ol.subVectors(n,t).cross(pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||md.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Yn,to=new z,Os=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],p=s[7],m=s[8],f=s[9],v=s[10],g=s[11],d=s[12],E=s[13],T=s[14],M=s[15];if(n[0].setComponents(l-r,p-c,g-m,M-d).normalize(),n[1].setComponents(l+r,p+c,g+m,M+d).normalize(),n[2].setComponents(l+a,p+u,g+f,M+E).normalize(),n[3].setComponents(l-a,p-u,g-f,M-E).normalize(),n[4].setComponents(l-o,p-h,g-v,M-T).normalize(),t===jn)n[5].setComponents(l+o,p+h,g+v,M+T).normalize();else if(t===sr)n[5].setComponents(o,h,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},So=new z,wo=new z,Nc=new Rt,er=new Us,no=new Yn,al=new z,Fc=new z,Eo=class extends an{constructor(e=new Qt,t=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)So.fromBufferAttribute(t,s-1),wo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=So.distanceTo(wo);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;Nc.copy(s).invert(),er.copy(e.ray).applyMatrix4(Nc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let v=m,g=f-1;v<g;v+=c){let d=u.getX(v),E=u.getX(v+1),T=io(this,e,er,l,d,E);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(f-1),g=u.getX(m),d=io(this,e,er,l,v,g);d&&t.push(d)}}else{let m=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let v=m,g=f-1;v<g;v+=c){let d=io(this,e,er,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=io(this,e,er,l,f-1,m);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function io(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(So.fromBufferAttribute(a,s),wo.fromBufferAttribute(a,r),t.distanceSqToSegment(So,wo,al,Fc)>n)return;al.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(al);if(!(l<e.near||l>e.far))return{distance:l,point:Fc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Oc=new z,Bc=new z,dr=class extends Eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Oc.fromBufferAttribute(t,s),Bc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oc.distanceTo(Bc);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fr=class extends An{constructor(e,t,n,s,r,a,o,l,c,u=$i){if(u!==$i&&u!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$i&&(n=Oi),n===void 0&&u===ji&&(n=cs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var so=new z,ro=new z,ll=new z,oo=new fi,es=class extends Qt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ps*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),p={},m=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:g,c:d}=oo;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),oo.getNormal(ll),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let E=0;E<3;E++){let T=(E+1)%3,M=h[E],N=h[T],R=oo[u[E]],L=oo[u[T]],B=`${M}_${N}`,w=`${N}_${M}`;w in p&&p[w]?(ll.dot(p[w].normal)<=r&&(m.push(R.x,R.y,R.z),m.push(L.x,L.y,L.z)),p[w]=null):B in p||(p[B]={index0:c[E],index1:c[T],normal:ll.clone()})}}for(let f in p)if(p[f]){let{index0:v,index1:g}=p[f];so.fromBufferAttribute(o,v),ro.fromBufferAttribute(o,g),m.push(so.x,so.y,so.z),m.push(ro.x,ro.y,ro.z)}this.setAttribute("position",new Gt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Jn=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,p=t/l,m=[],f=[],v=[],g=[];for(let d=0;d<u;d++){let E=d*p-a;for(let T=0;T<c;T++){let M=T*h-r;f.push(M,-E,0),v.push(0,0,1),g.push(T/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let T=E+c*d,M=E+c*(d+1),N=E+1+c*(d+1),R=E+1+c*d;m.push(T,M,R),m.push(M,N,R)}this.setIndex(m),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ts=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new z,p=new z,m=[],f=[],v=[],g=[];for(let d=0;d<=n;d++){let E=[],T=d/n,M=0;d===0&&a===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let N=0;N<=t;N++){let R=N/t;h.x=-e*Math.cos(s+R*r)*Math.sin(a+T*o),h.y=e*Math.cos(a+T*o),h.z=e*Math.sin(s+R*r)*Math.sin(a+T*o),f.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),g.push(R+M,1-T),E.push(c++)}u.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let T=u[d][E+1],M=u[d][E],N=u[d+1][E],R=u[d+1][E+1];(d!==0||a>0)&&m.push(T,M,R),(d!==n-1||l<Math.PI)&&m.push(M,N,R)}this.setIndex(m),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pr=class extends Qt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new z,r=new z;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],p=h.start,m=h.count;for(let f=p,v=p+m;f<v;f+=3)for(let g=0;g<3;g++){let d=o.getX(f+g),E=o.getX(f+(g+1)%3);s.fromBufferAttribute(a,d),r.fromBufferAttribute(a,E),kc(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,h),kc(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Gt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function kc(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var Li=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ns=class extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mr=class extends Qn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var ks=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},To=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ul:r=e,o=2*t-n;break;case dl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:a=e,l=2*n-t;break;case dl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,f=(n-t)/(s-t),v=f*f,g=v*f,d=-p*g+2*p*v-p*f,E=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*f+1,T=(-1-m)*g+(1.5+m)*v+.5*f,M=m*g-m*v;for(let N=0;N!==o;++N)r[N]=d*a[u+N]+E*a[c+N]+T*a[l+N]+M*a[h+N];return r}},Co=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*h+a[l+p]*u;return r}},Ro=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,p=h-n,m=h+n;for(let f=0;f!==n;++f){let v=t[h+f];if(v!==t[p+f]||v!==t[m+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=mo;var Di=class extends Fn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=nr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Fn{};Io.prototype.ValueTypeName="color";var Po=class extends Fn{};Po.prototype.ValueTypeName="number";var Lo=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends Fn{InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=nr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Fn{};Do.prototype.ValueTypeName="vector";var Uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let m=c[h],f=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return f}return null}}},Nh=new Uo,No=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ss=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cl=new Rt,zc=new z,Vc=new z,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var xi=class extends hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pl=class extends fl{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vr=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fo=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var zl="\\[\\]\\.:\\/",xd=new RegExp("["+zl+"]","g"),Vl="[^"+zl+"]",vd="[^"+zl.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",Vl),yd=/(WCOD+)?/.source.replace("WCOD",vd),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),Sd=new RegExp("^"+_d+yd+Md+bd+"$"),wd=["material","materials","bones","map"],ml=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(e){let t=Sd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=ml;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E0=new Float32Array(1);var Ni=class extends bo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Hc=new Rt,os=class{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hc),this}intersectObject(e,t=!0,n=[]){return gl(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gl(e[s],this,n,t);return n.sort(Gc),n}};function Gc(i,e){return i.distance-e.distance}function gl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gl(r[a],e,t,!0)}}var Wc=new z,lo=new z,_r=class{constructor(e=new z,t=new z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Wc.subVectors(e,this.start),lo.subVectors(this.end,this.start);let n=lo.dot(lo),r=lo.dot(Wc)/n;return t&&(r=St(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Hl(i,e,t,n){let s=Ed(n);switch(t){case Al:return i*e;case Rl:return i*e;case Il:return i*e*2;case Pl:return i*e/s.components*s.byteLength;case Ko:return i*e/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case jo:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Qo:return i*e*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:case ia:return Math.max(i,16)*Math.max(e,8)/4;case ea:case na:return Math.max(i,8)*Math.max(e,8)/2;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tr:case Ma:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Sa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(i){switch(i){case ti:case wl:return{byteLength:1,components:1};case Hs:case El:case Gs:return{byteLength:2,components:1};case $o:case Jo:return{byteLength:2,components:4};case Oi:case Zo:case On:return{byteLength:4,components:1};case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);function ru(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Td(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,f)=>m.start-f.start);let p=0;for(let m=1;m<h.length;m++){let f=h[p],v=h[m];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++p,h[p]=v)}h.length=p+1;for(let m=0,f=h.length;m<f;m++){let v=h[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Af=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Of=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Up=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Np=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$p=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:Ad,alphahash_pars_fragment:Cd,alphamap_fragment:Rd,alphamap_pars_fragment:Id,alphatest_fragment:Pd,alphatest_pars_fragment:Ld,aomap_fragment:Dd,aomap_pars_fragment:Ud,batching_pars_vertex:Nd,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:kd,iridescence_fragment:zd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Zd,color_vertex:$d,common:Jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:of,envmap_common_pars_fragment:af,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:yf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:vf,lights_pars_begin:_f,lights_toon_fragment:Mf,lights_toon_pars_fragment:bf,lights_phong_fragment:Sf,lights_phong_pars_fragment:wf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Cf,lights_fragment_end:Rf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Uf,map_pars_fragment:Nf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:kf,morphinstance_vertex:zf,morphcolor_vertex:Vf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Zf,normal_vertex:$f,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:_p,tonemapping_pars_fragment:yp,transmission_fragment:Mp,transmission_pars_fragment:bp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:Ap,background_frag:Cp,backgroundCube_vert:Rp,backgroundCube_frag:Ip,cube_vert:Pp,cube_frag:Lp,depth_vert:Dp,depth_frag:Up,distanceRGBA_vert:Np,distanceRGBA_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:kp,linedashed_frag:zp,meshbasic_vert:Vp,meshbasic_frag:Hp,meshlambert_vert:Gp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Zp,meshphong_vert:$p,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:om},Ie={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},yn={basic:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:mn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:mn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ht(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:mn([Ie.points,Ie.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:mn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:mn([Ie.common,Ie.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:mn([Ie.sprite,Ie.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:mn([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:mn([Ie.lights,Ie.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};yn.physical={uniforms:mn([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Aa={r:0,b:0,g:0},fs=new Zn,am=new Rt;function lm(i,e,t,n,s,r,a){let o=new ht(0),l=r===!0?0:1,c,u,h=null,p=0,m=null;function f(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function v(T){let M=!1,N=f(T);N===null?d(o,l):N&&N.isColor&&(d(N,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,M){let N=f(M);N&&(N.isCubeTexture||N.mapping===yr)?(u===void 0&&(u=new zt(new Fs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ds(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fs.copy(M.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=N,u.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(fs)),u.material.toneMapped=At.getTransfer(N.colorSpace)!==Nt,(h!==N||p!==N.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=N,p=N.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new zt(new Jn(2,2),new Cn({name:"BackgroundMaterial",uniforms:ds(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=At.getTransfer(N.colorSpace)!==Nt,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(h!==N||p!==N.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=N,p=N.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,M){T.getRGB(Aa,kl(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,M,a)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:v,addToRenderList:g,dispose:E}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(S,F,K,X,ie){let le=!1,te=h(X,K,F);r!==te&&(r=te,c(r.object)),le=m(S,X,K,ie),le&&f(S,X,K,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,M(S,F,K,X),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,F,K){let X=K.wireframe===!0,ie=n[S.id];ie===void 0&&(ie={},n[S.id]=ie);let le=ie[F.id];le===void 0&&(le={},ie[F.id]=le);let te=le[X];return te===void 0&&(te=p(l()),le[X]=te),te}function p(S){let F=[],K=[],X=[];for(let ie=0;ie<t;ie++)F[ie]=0,K[ie]=0,X[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:X,object:S,attributes:{},index:null}}function m(S,F,K,X){let ie=r.attributes,le=F.attributes,te=0,me=K.getAttributes();for(let j in me)if(me[j].location>=0){let ce=ie[j],Pe=le[j];if(Pe===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Pe=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Pe=S.instanceColor)),ce===void 0||ce.attribute!==Pe||Pe&&ce.data!==Pe.data)return!0;te++}return r.attributesNum!==te||r.index!==X}function f(S,F,K,X){let ie={},le=F.attributes,te=0,me=K.getAttributes();for(let j in me)if(me[j].location>=0){let ce=le[j];ce===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));let Pe={};Pe.attribute=ce,ce&&ce.data&&(Pe.data=ce.data),ie[j]=Pe,te++}r.attributes=ie,r.attributesNum=te,r.index=X}function v(){let S=r.newAttributes;for(let F=0,K=S.length;F<K;F++)S[F]=0}function g(S){d(S,0)}function d(S,F){let K=r.newAttributes,X=r.enabledAttributes,ie=r.attributeDivisors;K[S]=1,X[S]===0&&(i.enableVertexAttribArray(S),X[S]=1),ie[S]!==F&&(i.vertexAttribDivisor(S,F),ie[S]=F)}function E(){let S=r.newAttributes,F=r.enabledAttributes;for(let K=0,X=F.length;K<X;K++)F[K]!==S[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function T(S,F,K,X,ie,le,te){te===!0?i.vertexAttribIPointer(S,F,K,ie,le):i.vertexAttribPointer(S,F,K,X,ie,le)}function M(S,F,K,X){v();let ie=X.attributes,le=K.getAttributes(),te=F.defaultAttributeValues;for(let me in le){let j=le[me];if(j.location>=0){let Z=ie[me];if(Z===void 0&&(me==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),me==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){let ce=Z.normalized,Pe=Z.itemSize,ut=e.get(Z);if(ut===void 0)continue;let rt=ut.buffer,W=ut.type,ve=ut.bytesPerElement,Se=W===i.INT||W===i.UNSIGNED_INT||Z.gpuType===Zo;if(Z.isInterleavedBufferAttribute){let Te=Z.data,Ke=Te.stride,$e=Z.offset;if(Te.isInstancedInterleavedBuffer){for(let Je=0;Je<j.locationSize;Je++)d(j.location+Je,Te.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Je=0;Je<j.locationSize;Je++)g(j.location+Je);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Je=0;Je<j.locationSize;Je++)T(j.location+Je,Pe/j.locationSize,W,ce,Ke*ve,($e+Pe/j.locationSize*Je)*ve,Se)}else{if(Z.isInstancedBufferAttribute){for(let Te=0;Te<j.locationSize;Te++)d(j.location+Te,Z.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<j.locationSize;Te++)g(j.location+Te);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Te=0;Te<j.locationSize;Te++)T(j.location+Te,Pe/j.locationSize,W,ce,Pe*ve,Pe/j.locationSize*Te*ve,Se)}}else if(te!==void 0){let ce=te[me];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(j.location,ce);break;case 3:i.vertexAttrib3fv(j.location,ce);break;case 4:i.vertexAttrib4fv(j.location,ce);break;default:i.vertexAttrib1fv(j.location,ce)}}}}E()}function N(){B();for(let S in n){let F=n[S];for(let K in F){let X=F[K];for(let ie in X)u(X[ie].object),delete X[ie];delete F[K]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let F=n[S.id];for(let K in F){let X=F[K];for(let ie in X)u(X[ie].object),delete X[ie];delete F[K]}delete n[S.id]}function L(S){for(let F in n){let K=n[F];if(K[S.id]===void 0)continue;let X=K[S.id];for(let ie in X)u(X[ie].object),delete X[ie];delete K[S.id]}}function B(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function hm(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let f=0;f<h;f++)m+=u[f];t.update(m,n,1)}function l(c,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<c.length;f++)a(c[f],u[f],p[f]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let f=0;for(let v=0;v<h;v++)f+=u[v]*p[v];t.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Bn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let B=L===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ti&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==On&&!B)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=f>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:N,maxSamples:R}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||n!==0||s;return s=p,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){let f=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||f===null||f.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,T=E*4,M=d.clippingState||null;l.value=M,M=u(f,p,T,m);for(let N=0;N!==T;++N)M[N]=t[N];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,m,f){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,f!==!0||g===null){let d=m+v*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,M=m;T!==v;++T,M+=4)a.copy(h[T]).applyMatrix4(E,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function fm(i){let e=new WeakMap;function t(a,o){return o===Xo?a.mapping=as:o===qo&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xo||o===qo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Mo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xs=4,Fh=[.125,.215,.35,.446,.526,.582],gs=20,Gl=new xi,Oh=new ht,Wl=null,Xl=0,ql=0,Yl=!1,ms=(1+Math.sqrt(5))/2,Ws=1/ms,Bh=[new z(-ms,Ws,0),new z(ms,Ws,0),new z(-Ws,0,ms),new z(Ws,0,ms),new z(0,ms,-Ws),new z(0,ms,Ws),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Bi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Xl,ql),this._renderer.xr.enabled=Yl,e.scissorTest=!1,Ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wl=this._renderer.getRenderTarget(),Xl=this._renderer.getActiveCubeFace(),ql=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Gs,format:Bn,colorSpace:Dn,depthBuffer:!1},s=kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,e,t)}return s}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,s){let o=new sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Rn,u.autoClear=!1;let m=new Nn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),f=new zt(new Fs,m),v=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(Oh),v=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let T=this._cubeSize;Ca(s,E*T,d>2?T:0,T,T),u.setRenderTarget(s),v&&u.render(f,o),u.render(e,o)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===as||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ca(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Gl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bh[(s-r-1)%Bh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new zt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gs-1),v=r/f,g=isFinite(r)?1+Math.floor(u*v):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let d=[],E=0;for(let L=0;L<gs;++L){let B=L/v,w=Math.exp(-B*B/2);d.push(w),L===0?E+=w:L<g&&(E+=2*w)}for(let L=0;L<d.length;L++)d[L]=d[L]/E;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:T}=this;p.dTheta.value=f,p.mipInt.value=T-n;let M=this._sizeLods[s],N=3*M*(s>T-Xs?s-T+Xs:0),R=4*(this._cubeSize-M);Ca(t,N,R,3*M,2*M),l.setRenderTarget(t),l.render(h,Gl)}};function pm(i){let e=[],t=[],n=[],s=i,r=i-Xs+1+Fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Xs?l=Fh[a-i+Xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,f=6,v=3,g=2,d=1,E=new Float32Array(v*f*m),T=new Float32Array(g*f*m),M=new Float32Array(d*f*m);for(let R=0;R<m;R++){let L=R%3*2/3-1,B=R>2?0:-1,w=[L,B,0,L+2/3,B,0,L+2/3,B+1,0,L,B,0,L+2/3,B+1,0,L,B+1,0];E.set(w,v*f*R),T.set(p,g*f*R);let S=[R,R,R,R,R,R];M.set(S,d*f*R)}let N=new Qt;N.setAttribute("position",new Xt(E,v)),N.setAttribute("uv",new Xt(T,g)),N.setAttribute("faceIndex",new Xt(M,d)),e.push(N),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kh(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ca(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){let n=new Float32Array(gs),s=new z(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function zh(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Vh(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Xo||l===qo,u=l===as||l===ls;if(c||u){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Bi(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Bi(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},r=new WeakMap;function a(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function c(h){let p=[],m=h.index,f=h.attributes.position,v=0;if(m!==null){let E=m.array;v=m.version;for(let T=0,M=E.length;T<M;T+=3){let N=E[T+0],R=E[T+1],L=E[T+2];p.push(N,R,R,L,L,N)}}else if(f!==void 0){let E=f.array;v=f.version;for(let T=0,M=E.length/3-1;T<M;T+=3){let N=T+0,R=T+1,L=T+2;p.push(N,R,R,L,L,N)}}else return;let g=new(Bl(p)?cr:lr)(p,1);g.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,g)}function u(h){let p=r.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function _m(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function c(p,m,f){f!==0&&(i.drawElementsInstanced(n,m,r,p*a,f),t.update(m,n,f))}function u(p,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,f);let g=0;for(let d=0;d<f;d++)g+=m[d];t.update(g,n,1)}function h(p,m,f,v){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)c(p[d]/a,m[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,v,0,f);let d=0;for(let E=0;E<f;E++)d+=m[E]*v[E];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ym(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new Ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==h){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;m===!0&&(T=1),f===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*N*4*h),L=new ar(R,M,N,h);L.type=On,L.needsUpdate=!0;let B=T*4;for(let S=0;S<h;S++){let F=g[S],K=d[S],X=E[S],ie=M*N*4*S;for(let le=0;le<F.count;le++){let te=le*B;m===!0&&(s.fromBufferAttribute(F,le),R[ie+te+0]=s.x,R[ie+te+1]=s.y,R[ie+te+2]=s.z,R[ie+te+3]=0),f===!0&&(s.fromBufferAttribute(K,le),R[ie+te+4]=s.x,R[ie+te+5]=s.y,R[ie+te+6]=s.z,R[ie+te+7]=0),v===!0&&(s.fromBufferAttribute(X,le),R[ie+te+8]=s.x,R[ie+te+9]=s.y,R[ie+te+10]=s.z,R[ie+te+11]=X.itemSize===4?s.w:1)}}p={count:h,texture:L,size:new bt(M,N)},n.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let f=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function bm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ou=new An,Hh=new fr(1,1),au=new ar,lu=new _o,cu=new ur,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ia(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),tn(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),tn(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),tn(t,n)}}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Ul,r=Hh):r=ou,t.setTexture2D(e||r,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lu,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cu,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function Hm(i){switch(i){case 5126:return Sm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Gm(i,e){i.uniform1fv(this.addr,e)}function Wm(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function Xm(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function qm(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ym(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zm(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jm(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function jm(i,e){i.uniform3iv(this.addr,e)}function Qm(i,e){i.uniform4iv(this.addr,e)}function eg(i,e){i.uniform1uiv(this.addr,e)}function tg(i,e){i.uniform2uiv(this.addr,e)}function ng(i,e){i.uniform3uiv(this.addr,e)}function ig(i,e){i.uniform4uiv(this.addr,e)}function sg(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ou,r[a])}function rg(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lu,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cu,r[a])}function ag(i,e,t){let n=this.cache,s=e.length,r=Ia(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||au,r[a])}function lg(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hm(t.type)}},Jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,e){i.seq.push(e),i.map[e.id]=e}function cg(i,e,t){let n=i.name,s=n.length;for(Zl.lastIndex=0;;){let r=Zl.exec(n),a=Zl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(t,c===void 0?new $l(o,i,e):new Jl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Kl(o),Zh(t,h)),t=h}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);cg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jh=new pt;function fg(i){At._getMatrix(Jh,At.workingColorSpace,i);let e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ir:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(e),a)}else return s}function pg(i,e){let t=fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,e){let t;switch(e){case fh:t="Linear";break;case ph:t="Reinhard";break;case mh:t="Cineon";break;case Vs:t="ACESFilmic";break;case xh:t="AgX";break;case vh:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new z;function gg(){At.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(yg,bg)}var Mg=new Map;function bg(i,e){let t=_t[e];if(t===void 0){let n=Mg.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(Sg,wg)}function wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zs?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Cg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bl:e="ENVMAP_BLENDING_MULTIPLY";break;case uh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function Rg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ig(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Eg(t),c=Tg(t),u=Ag(t),h=Cg(t),p=Rg(t),m=xg(t),f=vg(r),v=s.createProgram(),g,d,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pr).join(`
`),d.length>0&&(d+=`
`)):(g=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),d=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?_t.tonemapping_pars_fragment:"",t.toneMapping!==Rn?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=jl(a),a=jh(a,t),a=Qh(a,t),o=jl(o),o=jh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=E+g+a,M=E+d+o,N=$h(s,s.VERTEX_SHADER,T),R=$h(s,s.FRAGMENT_SHADER,M);s.attachShader(v,N),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(F){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(N).trim(),ie=s.getShaderInfoLog(R).trim(),le=!0,te=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,R);else{let me=Kh(s,N,"vertex"),j=Kh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+me+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(X===""||ie==="")&&(te=!1);te&&(F.diagnostics={runnable:le,programLog:K,vertexShader:{log:X,prefix:g},fragmentShader:{log:ie,prefix:d}})}s.deleteShader(N),s.deleteShader(R),B=new qs(s,v),w=_g(s,v)}let B;this.getUniforms=function(){return B===void 0&&L(this),B};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,hg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=R,this}var Pg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ec(e),t.set(e,n)),n}},ec=class{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}};function Lg(i,e,t,n,s,r,a){let o=new Ns,l=new Ql,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,F,K,X){let ie=K.fog,le=X.geometry,te=w.isMeshStandardMaterial?K.environment:null,me=(w.isMeshStandardMaterial?t:e).get(w.envMap||te),j=me&&me.mapping===yr?me.image.height:null,Z=f[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let ce=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Pe=ce!==void 0?ce.length:0,ut=0;le.morphAttributes.position!==void 0&&(ut=1),le.morphAttributes.normal!==void 0&&(ut=2),le.morphAttributes.color!==void 0&&(ut=3);let rt,W,ve,Se;if(Z){let wt=yn[Z];rt=wt.vertexShader,W=wt.fragmentShader}else rt=w.vertexShader,W=w.fragmentShader,l.update(w),ve=l.getVertexShaderID(w),Se=l.getFragmentShaderID(w);let Te=i.getRenderTarget(),Ke=i.state.buffers.depth.getReversed(),$e=X.isInstancedMesh===!0,Je=X.isBatchedMesh===!0,gt=!!w.map,ot=!!w.matcap,yt=!!me,D=!!w.aoMap,qt=!!w.lightMap,Xe=!!w.bumpMap,et=!!w.normalMap,ze=!!w.displacementMap,xt=!!w.emissiveMap,Ve=!!w.metalnessMap,A=!!w.roughnessMap,_=w.anisotropy>0,G=w.clearcoat>0,oe=w.dispersion>0,he=w.iridescence>0,re=w.sheen>0,Fe=w.transmission>0,Ee=_&&!!w.anisotropyMap,Ue=G&&!!w.clearcoatMap,vt=G&&!!w.clearcoatNormalMap,_e=G&&!!w.clearcoatRoughnessMap,Ne=he&&!!w.iridescenceMap,$=he&&!!w.iridescenceThicknessMap,fe=re&&!!w.sheenColorMap,Q=re&&!!w.sheenRoughnessMap,He=!!w.specularMap,we=!!w.specularColorMap,it=!!w.specularIntensityMap,P=Fe&&!!w.transmissionMap,ue=Fe&&!!w.thicknessMap,H=!!w.gradientMap,se=!!w.alphaMap,Re=w.alphaTest>0,ge=!!w.alphaHash,tt=!!w.extensions,Pt=Rn;w.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let Ot={shaderID:Z,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:W,defines:w.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Je,batchingColor:Je&&X._colorsTexture!==null,instancing:$e,instancingColor:$e&&X.instanceColor!==null,instancingMorph:$e&&X.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Dn,alphaToCoverage:!!w.alphaToCoverage,map:gt,matcap:ot,envMap:yt,envMapMode:yt&&me.mapping,envMapCubeUVHeight:j,aoMap:D,lightMap:qt,bumpMap:Xe,normalMap:et,displacementMap:p&&ze,emissiveMap:xt,normalMapObjectSpace:et&&w.normalMapType===bh,normalMapTangentSpace:et&&w.normalMapType===Ta,metalnessMap:Ve,roughnessMap:A,anisotropy:_,anisotropyMap:Ee,clearcoat:G,clearcoatMap:Ue,clearcoatNormalMap:vt,clearcoatRoughnessMap:_e,dispersion:oe,iridescence:he,iridescenceMap:Ne,iridescenceThicknessMap:$,sheen:re,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:He,specularColorMap:we,specularIntensityMap:it,transmission:Fe,transmissionMap:P,thicknessMap:ue,gradientMap:H,opaque:w.transparent===!1&&w.blending===Ji&&w.alphaToCoverage===!1,alphaMap:se,alphaTest:Re,alphaHash:ge,combine:w.combine,mapUv:gt&&v(w.map.channel),aoMapUv:D&&v(w.aoMap.channel),lightMapUv:qt&&v(w.lightMap.channel),bumpMapUv:Xe&&v(w.bumpMap.channel),normalMapUv:et&&v(w.normalMap.channel),displacementMapUv:ze&&v(w.displacementMap.channel),emissiveMapUv:xt&&v(w.emissiveMap.channel),metalnessMapUv:Ve&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:Ee&&v(w.anisotropyMap.channel),clearcoatMapUv:Ue&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:vt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:$&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Q&&v(w.sheenRoughnessMap.channel),specularMapUv:He&&v(w.specularMap.channel),specularColorMapUv:we&&v(w.specularColorMap.channel),specularIntensityMapUv:it&&v(w.specularIntensityMap.channel),transmissionMapUv:P&&v(w.transmissionMap.channel),thicknessMapUv:ue&&v(w.thicknessMap.channel),alphaMapUv:se&&v(w.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(et||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!le.attributes.uv&&(gt||se),fog:!!ie,useFog:w.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ke,skinning:X.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:gt&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Nt,decodeVideoTextureEmissive:xt&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Nt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ln,flipSided:w.side===Kt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:tt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&w.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)S.push(F),S.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(E(S,w),T(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function E(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let S=f[w.type],F;if(S){let K=yn[S];F=Ir.clone(K.uniforms)}else F=w.uniforms;return F}function N(w,S){let F;for(let K=0,X=u.length;K<X;K++){let ie=u[K];if(ie.cacheKey===S){F=ie,++F.usedTimes;break}}return F===void 0&&(F=new Ig(i,S,w,r),u.push(F)),F}function R(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function L(w){l.remove(w)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:N,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:B}}function Dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,p,m,f,v,g){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:m,groupOrder:f,renderOrder:h.renderOrder,z:v,group:g},i[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=m,d.groupOrder=f,d.renderOrder=h.renderOrder,d.z=v,d.group=g),e++,d}function o(h,p,m,f,v,g){let d=a(h,p,m,f,v,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,p,m,f,v,g){let d=a(h,p,m,f,v,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,p){t.length>1&&t.sort(h||Ug),n.length>1&&n.sort(p||nu),s.length>1&&s.sort(p||nu)}function u(){for(let h=e,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ng(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ht};break;case"SpotLight":t={position:new z,direction:new z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Og(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bg=0;function kg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zg(i){let e=new Fg,t=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Rt,a=new Rt;function o(c){let u=0,h=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,f=0,v=0,g=0,d=0,E=0,T=0,M=0,N=0,R=0,L=0;c.sort(kg);for(let w=0,S=c.length;w<S;w++){let F=c[w],K=F.color,X=F.intensity,ie=F.distance,le=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=K.r*X,h+=K.g*X,p+=K.b*X;else if(F.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(F.sh.coefficients[te],X);L++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let me=F.shadow,j=t.get(F);j.shadowIntensity=me.intensity,j.shadowBias=me.bias,j.shadowNormalBias=me.normalBias,j.shadowRadius=me.radius,j.shadowMapSize=me.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=le,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=te,m++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(K).multiplyScalar(X),te.distance=ie,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,n.spot[v]=te;let me=F.shadow;if(F.map&&(n.spotLightMap[N]=F.map,N++,me.updateMatrices(F),F.castShadow&&R++),n.spotLightMatrix[v]=me.matrix,F.castShadow){let j=t.get(F);j.shadowIntensity=me.intensity,j.shadowBias=me.bias,j.shadowNormalBias=me.normalBias,j.shadowRadius=me.radius,j.shadowMapSize=me.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=le,M++}v++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(K).multiplyScalar(X),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=te,g++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let me=F.shadow,j=t.get(F);j.shadowIntensity=me.intensity,j.shadowBias=me.bias,j.shadowNormalBias=me.normalBias,j.shadowRadius=me.radius,j.shadowMapSize=me.mapSize,j.shadowCameraNear=me.camera.near,j.shadowCameraFar=me.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=le,n.pointShadowMatrix[f]=F.shadow.matrix,T++}n.point[f]=te,f++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(X),te.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[d]=te,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let B=n.hash;(B.directionalLength!==m||B.pointLength!==f||B.spotLength!==v||B.rectAreaLength!==g||B.hemiLength!==d||B.numDirectionalShadows!==E||B.numPointShadows!==T||B.numSpotShadows!==M||B.numSpotMaps!==N||B.numLightProbes!==L)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=g,n.point.length=f,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=M+N-R,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,B.directionalLength=m,B.pointLength=f,B.spotLength=v,B.rectAreaLength=g,B.hemiLength=d,B.numDirectionalShadows=E,B.numPointShadows=T,B.numSpotShadows=M,B.numSpotMaps=N,B.numLightProbes=L,n.version=Bg++)}function l(c,u){let h=0,p=0,m=0,f=0,v=0,g=u.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let T=c[d];if(T.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(T.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let M=n.rectArea[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),f++}else if(T.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function su(i){let e=new zg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Vg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new su(i),e.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wg(i,e,t){let n=new Os,s=new bt,r=new bt,a=new Ft,o=new ks({depthPacking:Mh}),l=new To,c={},u=t.maxTextureSize,h={[Tn]:Kt,[Kt]:Tn,[ln]:ln},p=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Hg,fragmentShader:Gg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let f=new Qt;f.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let d=this.type;this.render=function(R,L,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending(vi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let X=d!==ei&&this.type===ei,ie=d===ei&&this.type!==ei;for(let le=0,te=R.length;le<te;le++){let me=R[le],j=me.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Z=j.getFrameExtents();if(s.multiply(Z),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,j.mapSize.y=r.y)),j.map===null||X===!0||ie===!0){let Pe=this.type!==ei?{minFilter:Ln,magFilter:Ln}:{};j.map!==null&&j.map.dispose(),j.map=new Un(s.x,s.y,Pe),j.map.texture.name=me.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let ce=j.getViewportCount();for(let Pe=0;Pe<ce;Pe++){let ut=j.getViewport(Pe);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),K.viewport(a),j.updateMatrices(me,Pe),n=j.getFrustum(),M(L,B,j.camera,me,this.type)}j.isPointLightShadow!==!0&&this.type===ei&&E(j,B),j.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,F)};function E(R,L){let B=e.update(v);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Un(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,B,p,v,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,B,m,v,null)}function T(R,L,B,w){let S=null,F=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)S=F;else if(S=B.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let K=S.uuid,X=L.uuid,ie=c[K];ie===void 0&&(ie={},c[K]=ie);let le=ie[X];le===void 0&&(le=S.clone(),ie[X]=le,L.addEventListener("dispose",N)),S=le}if(S.visible=L.visible,S.wireframe=L.wireframe,w===ei?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:h[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let K=i.properties.get(S);K.light=B}return S}function M(R,L,B,w,S){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===ei)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let X=e.update(R),ie=R.material;if(Array.isArray(ie)){let le=X.groups;for(let te=0,me=le.length;te<me;te++){let j=le[te],Z=ie[j.materialIndex];if(Z&&Z.visible){let ce=T(R,Z,w,S);R.onBeforeShadow(i,R,L,B,X,ce,j),i.renderBufferDirect(B,null,X,ce,R,j),R.onAfterShadow(i,R,L,B,X,ce,j)}}}else if(ie.visible){let le=T(R,ie,w,S);R.onBeforeShadow(i,R,L,B,X,le,null),i.renderBufferDirect(B,null,X,le,R,null),R.onAfterShadow(i,R,L,B,X,le,null)}}let K=R.children;for(let X=0,ie=K.length;X<ie;X++)M(K[X],L,B,w,S)}function N(R){R.target.removeEventListener("dispose",N);for(let B in c){let w=c[B],S=R.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Xg={[Bo]:ko,[zo]:Go,[Vo]:Wo,[Ki]:Ho,[ko]:Bo,[Go]:zo,[Wo]:Vo,[Ho]:Ki};function qg(i,e){function t(){let P=!1,ue=new Ft,H=null,se=new Ft(0,0,0,0);return{setMask:function(Re){H!==Re&&!P&&(i.colorMask(Re,Re,Re,Re),H=Re)},setLocked:function(Re){P=Re},setClear:function(Re,ge,tt,Pt,Ot){Ot===!0&&(Re*=Pt,ge*=Pt,tt*=Pt),ue.set(Re,ge,tt,Pt),se.equals(ue)===!1&&(i.clearColor(Re,ge,tt,Pt),se.copy(ue))},reset:function(){P=!1,H=null,se.set(-1,0,0,0)}}}function n(){let P=!1,ue=!1,H=null,se=null,Re=null;return{setReversed:function(ge){if(ue!==ge){let tt=e.get("EXT_clip_control");ue?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let Pt=Re;Re=null,this.setClear(Pt)}ue=ge},getReversed:function(){return ue},setTest:function(ge){ge?Te(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(ge){H!==ge&&!P&&(i.depthMask(ge),H=ge)},setFunc:function(ge){if(ue&&(ge=Xg[ge]),se!==ge){switch(ge){case Bo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Ho:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ge}},setLocked:function(ge){P=ge},setClear:function(ge){Re!==ge&&(ue&&(ge=1-ge),i.clearDepth(ge),Re=ge)},reset:function(){P=!1,H=null,se=null,Re=null,ue=!1}}}function s(){let P=!1,ue=null,H=null,se=null,Re=null,ge=null,tt=null,Pt=null,Ot=null;return{setTest:function(wt){P||(wt?Te(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(wt){ue!==wt&&!P&&(i.stencilMask(wt),ue=wt)},setFunc:function(wt,gn,Zt){(H!==wt||se!==gn||Re!==Zt)&&(i.stencilFunc(wt,gn,Zt),H=wt,se=gn,Re=Zt)},setOp:function(wt,gn,Zt){(ge!==wt||tt!==gn||Pt!==Zt)&&(i.stencilOp(wt,gn,Zt),ge=wt,tt=gn,Pt=Zt)},setLocked:function(wt){P=wt},setClear:function(wt){Ot!==wt&&(i.clearStencil(wt),Ot=wt)},reset:function(){P=!1,ue=null,H=null,se=null,Re=null,ge=null,tt=null,Pt=null,Ot=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},p=new WeakMap,m=[],f=null,v=!1,g=null,d=null,E=null,T=null,M=null,N=null,R=null,L=new ht(0,0,0),B=0,w=!1,S=null,F=null,K=null,X=null,ie=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,me=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=me>=1):j.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=me>=2);let Z=null,ce={},Pe=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),rt=new Ft().fromArray(Pe),W=new Ft().fromArray(ut);function ve(P,ue,H,se){let Re=new Uint8Array(4),ge=i.createTexture();i.bindTexture(P,ge),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<H;tt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(ue+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return ge}let Se={};Se[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Ki),Xe(!1),et(xl),Te(i.CULL_FACE),D(vi);function Te(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ke(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function $e(P,ue){return h[P]!==ue?(i.bindFramebuffer(P,ue),h[P]=ue,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Je(P,ue){let H=m,se=!1;if(P){H=p.get(ue),H===void 0&&(H=[],p.set(ue,H));let Re=P.textures;if(H.length!==Re.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,tt=Re.length;ge<tt;ge++)H[ge]=i.COLOR_ATTACHMENT0+ge;H.length=Re.length,se=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,se=!0);se&&i.drawBuffers(H)}function gt(P){return f!==P?(i.useProgram(P),f=P,!0):!1}let ot={[Ii]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};ot[Jc]=i.MIN,ot[Kc]=i.MAX;let yt={[jc]:i.ZERO,[Qc]:i.ONE,[eh]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(P,ue,H,se,Re,ge,tt,Pt,Ot,wt){if(P===vi){v===!0&&(Ke(i.BLEND),v=!1);return}if(v===!1&&(Te(i.BLEND),v=!0),P!==Yc){if(P!==g||wt!==w){if((d!==Ii||M!==Ii)&&(i.blendEquation(i.FUNC_ADD),d=Ii,M=Ii),wt)switch(P){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,T=null,N=null,R=null,L.set(0,0,0),B=0,g=P,w=wt}return}Re=Re||ue,ge=ge||H,tt=tt||se,(ue!==d||Re!==M)&&(i.blendEquationSeparate(ot[ue],ot[Re]),d=ue,M=Re),(H!==E||se!==T||ge!==N||tt!==R)&&(i.blendFuncSeparate(yt[H],yt[se],yt[ge],yt[tt]),E=H,T=se,N=ge,R=tt),(Pt.equals(L)===!1||Ot!==B)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Ot),L.copy(Pt),B=Ot),g=P,w=!1}function qt(P,ue){P.side===ln?Ke(i.CULL_FACE):Te(i.CULL_FACE);let H=P.side===Kt;ue&&(H=!H),Xe(H),P.blending===Ji&&P.transparent===!1?D(vi):D(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let se=P.stencilWrite;o.setTest(se),se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){S!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),S=P)}function et(P){P!==Xc?(Te(i.CULL_FACE),P!==F&&(P===xl?i.cullFace(i.BACK):P===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),F=P}function ze(P){P!==K&&(te&&i.lineWidth(P),K=P)}function xt(P,ue,H){P?(Te(i.POLYGON_OFFSET_FILL),(X!==ue||ie!==H)&&(i.polygonOffset(ue,H),X=ue,ie=H)):Ke(i.POLYGON_OFFSET_FILL)}function Ve(P){P?Te(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function A(P){P===void 0&&(P=i.TEXTURE0+le-1),Z!==P&&(i.activeTexture(P),Z=P)}function _(P,ue,H){H===void 0&&(Z===null?H=i.TEXTURE0+le-1:H=Z);let se=ce[H];se===void 0&&(se={type:void 0,texture:void 0},ce[H]=se),(se.type!==P||se.texture!==ue)&&(Z!==H&&(i.activeTexture(H),Z=H),i.bindTexture(P,ue||Se[P]),se.type=P,se.texture=ue)}function G(){let P=ce[Z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Fe(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(P){rt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function Q(P){W.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),W.copy(P))}function He(P,ue){let H=c.get(ue);H===void 0&&(H=new WeakMap,c.set(ue,H));let se=H.get(P);se===void 0&&(se=i.getUniformBlockIndex(ue,P.name),H.set(P,se))}function we(P,ue){let se=c.get(ue).get(P);l.get(ue)!==se&&(i.uniformBlockBinding(ue,se,P.__bindingPointIndex),l.set(ue,se))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,ce={},h={},p=new WeakMap,m=[],f=null,v=!1,g=null,d=null,E=null,T=null,M=null,N=null,R=null,L=new ht(0,0,0),B=0,w=!1,S=null,F=null,K=null,X=null,ie=null,rt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ke,bindFramebuffer:$e,drawBuffers:Je,useProgram:gt,setBlending:D,setMaterial:qt,setFlipSided:Xe,setCullFace:et,setLineWidth:ze,setPolygonOffset:xt,setScissorTest:Ve,activeTexture:A,bindTexture:_,unbindTexture:G,compressedTexImage2D:oe,compressedTexImage3D:he,texImage2D:Ne,texImage3D:$,updateUBOMapping:He,uniformBlockBinding:we,texStorage2D:vt,texStorage3D:_e,texSubImage2D:re,texSubImage3D:Fe,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ue,scissor:fe,viewport:Q,reset:it}}function Yg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,_){return m?new OffscreenCanvas(A,_):rr("canvas")}function v(A,_,G){let oe=1,he=Ve(A);if((he.width>G||he.height>G)&&(oe=G/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let re=Math.floor(oe*he.width),Fe=Math.floor(oe*he.height);h===void 0&&(h=f(re,Fe));let Ee=_?f(re,Fe):h;return Ee.width=re,Ee.height=Fe,Ee.getContext("2d").drawImage(A,0,0,re,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+re+"x"+Fe+")."),Ee}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),A;return A}function g(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,_,G,oe,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let re=_;if(_===i.RED&&(G===i.FLOAT&&(re=i.R32F),G===i.HALF_FLOAT&&(re=i.R16F),G===i.UNSIGNED_BYTE&&(re=i.R8)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.R8UI),G===i.UNSIGNED_SHORT&&(re=i.R16UI),G===i.UNSIGNED_INT&&(re=i.R32UI),G===i.BYTE&&(re=i.R8I),G===i.SHORT&&(re=i.R16I),G===i.INT&&(re=i.R32I)),_===i.RG&&(G===i.FLOAT&&(re=i.RG32F),G===i.HALF_FLOAT&&(re=i.RG16F),G===i.UNSIGNED_BYTE&&(re=i.RG8)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RG8UI),G===i.UNSIGNED_SHORT&&(re=i.RG16UI),G===i.UNSIGNED_INT&&(re=i.RG32UI),G===i.BYTE&&(re=i.RG8I),G===i.SHORT&&(re=i.RG16I),G===i.INT&&(re=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RGB8UI),G===i.UNSIGNED_SHORT&&(re=i.RGB16UI),G===i.UNSIGNED_INT&&(re=i.RGB32UI),G===i.BYTE&&(re=i.RGB8I),G===i.SHORT&&(re=i.RGB16I),G===i.INT&&(re=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),G===i.UNSIGNED_INT&&(re=i.RGBA32UI),G===i.BYTE&&(re=i.RGBA8I),G===i.SHORT&&(re=i.RGBA16I),G===i.INT&&(re=i.RGBA32I)),_===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),_===i.RGBA){let Fe=he?ir:At.getTransfer(oe);G===i.FLOAT&&(re=i.RGBA32F),G===i.HALF_FLOAT&&(re=i.RGBA16F),G===i.UNSIGNED_BYTE&&(re=Fe===Nt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(A,_){let G;return A?_===null||_===Oi||_===cs?G=i.DEPTH24_STENCIL8:_===On?G=i.DEPTH32F_STENCIL8:_===Hs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Oi||_===cs?G=i.DEPTH_COMPONENT24:_===On?G=i.DEPTH_COMPONENT32F:_===Hs&&(G=i.DEPTH_COMPONENT16),G}function N(A,_){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ln&&A.minFilter!==qn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function R(A){let _=A.target;_.removeEventListener("dispose",R),B(_),_.isVideoTexture&&u.delete(_)}function L(A){let _=A.target;_.removeEventListener("dispose",L),S(_)}function B(A){let _=n.get(A);if(_.__webglInit===void 0)return;let G=A.source,oe=p.get(G);if(oe){let he=oe[_.__cacheKey];he.usedTimes--,he.usedTimes===0&&w(A),Object.keys(oe).length===0&&p.delete(G)}n.remove(A)}function w(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let G=A.source,oe=p.get(G);delete oe[_.__cacheKey],a.memory.textures--}function S(A){let _=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(_.__webglFramebuffer[oe]))for(let he=0;he<_.__webglFramebuffer[oe].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[oe][he]);else i.deleteFramebuffer(_.__webglFramebuffer[oe]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[oe])}else{if(Array.isArray(_.__webglFramebuffer))for(let oe=0;oe<_.__webglFramebuffer.length;oe++)i.deleteFramebuffer(_.__webglFramebuffer[oe]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let oe=0;oe<_.__webglColorRenderbuffer.length;oe++)_.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[oe]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=A.textures;for(let oe=0,he=G.length;oe<he;oe++){let re=n.get(G[oe]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(G[oe])}n.remove(A)}let F=0;function K(){F=0}function X(){let A=F;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),F+=1,A}function ie(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function le(A,_){let G=n.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){let oe=A.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,A,_);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function te(A,_){let G=n.get(A);if(A.version>0&&G.__version!==A.version){W(G,A,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function me(A,_){let G=n.get(A);if(A.version>0&&G.__version!==A.version){W(G,A,_);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function j(A,_){let G=n.get(A);if(A.version>0&&G.__version!==A.version){ve(G,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let Z={[fo]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},ce={[Ln]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Pe={[Sh]:i.NEVER,[Rh]:i.ALWAYS,[wh]:i.LESS,[Ul]:i.LEQUAL,[Eh]:i.EQUAL,[Ch]:i.GEQUAL,[Th]:i.GREATER,[Ah]:i.NOTEQUAL};function ut(A,_){if(_.type===On&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===qn||_.magFilter===Yo||_.magFilter===Mr||_.magFilter===Fi||_.minFilter===qn||_.minFilter===Yo||_.minFilter===Mr||_.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Z[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Z[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Z[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ce[_.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ce[_.minFilter]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ln||_.minFilter!==Mr&&_.minFilter!==Fi||_.type===On&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function rt(A,_){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",R));let oe=_.source,he=p.get(oe);he===void 0&&(he={},p.set(oe,he));let re=ie(_);if(re!==A.__cacheKey){he[re]===void 0&&(he[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),he[re].usedTimes++;let Fe=he[A.__cacheKey];Fe!==void 0&&(he[A.__cacheKey].usedTimes--,Fe.usedTimes===0&&w(_)),A.__cacheKey=re,A.__webglTexture=he[re].texture}return G}function W(A,_,G){let oe=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(oe=i.TEXTURE_3D);let he=rt(A,_),re=_.source;t.bindTexture(oe,A.__webglTexture,i.TEXTURE0+G);let Fe=n.get(re);if(re.version!==Fe.__version||he===!0){t.activeTexture(i.TEXTURE0+G);let Ee=At.getPrimaries(At.workingColorSpace),Ue=_.colorSpace===_i?null:At.getPrimaries(_.colorSpace),vt=_.colorSpace===_i||Ee===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let _e=v(_.image,!1,s.maxTextureSize);_e=xt(_,_e);let Ne=r.convert(_.format,_.colorSpace),$=r.convert(_.type),fe=T(_.internalFormat,Ne,$,_.colorSpace,_.isVideoTexture);ut(oe,_);let Q,He=_.mipmaps,we=_.isVideoTexture!==!0,it=Fe.__version===void 0||he===!0,P=re.dataReady,ue=N(_,_e);if(_.isDepthTexture)fe=M(_.format===ji,_.type),it&&(we?t.texStorage2D(i.TEXTURE_2D,1,fe,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,fe,_e.width,_e.height,0,Ne,$,null));else if(_.isDataTexture)if(He.length>0){we&&it&&t.texStorage2D(i.TEXTURE_2D,ue,fe,He[0].width,He[0].height);for(let H=0,se=He.length;H<se;H++)Q=He[H],we?P&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Q.width,Q.height,Ne,$,Q.data):t.texImage2D(i.TEXTURE_2D,H,fe,Q.width,Q.height,0,Ne,$,Q.data);_.generateMipmaps=!1}else we?(it&&t.texStorage2D(i.TEXTURE_2D,ue,fe,_e.width,_e.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,Ne,$,_e.data)):t.texImage2D(i.TEXTURE_2D,0,fe,_e.width,_e.height,0,Ne,$,_e.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){we&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,fe,He[0].width,He[0].height,_e.depth);for(let H=0,se=He.length;H<se;H++)if(Q=He[H],_.format!==Bn)if(Ne!==null)if(we){if(P)if(_.layerUpdates.size>0){let Re=Hl(Q.width,Q.height,_.format,_.type);for(let ge of _.layerUpdates){let tt=Q.data.subarray(ge*Re/Q.data.BYTES_PER_ELEMENT,(ge+1)*Re/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,ge,Q.width,Q.height,1,Ne,tt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Q.width,Q.height,_e.depth,Ne,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,fe,Q.width,Q.height,_e.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,Q.width,Q.height,_e.depth,Ne,$,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,H,fe,Q.width,Q.height,_e.depth,0,Ne,$,Q.data)}else{we&&it&&t.texStorage2D(i.TEXTURE_2D,ue,fe,He[0].width,He[0].height);for(let H=0,se=He.length;H<se;H++)Q=He[H],_.format!==Bn?Ne!==null?we?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,Q.width,Q.height,Ne,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,H,fe,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?P&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Q.width,Q.height,Ne,$,Q.data):t.texImage2D(i.TEXTURE_2D,H,fe,Q.width,Q.height,0,Ne,$,Q.data)}else if(_.isDataArrayTexture)if(we){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,fe,_e.width,_e.height,_e.depth),P)if(_.layerUpdates.size>0){let H=Hl(_e.width,_e.height,_.format,_.type);for(let se of _.layerUpdates){let Re=_e.data.subarray(se*H/_e.data.BYTES_PER_ELEMENT,(se+1)*H/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,_e.width,_e.height,1,Ne,$,Re)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ne,$,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,_e.width,_e.height,_e.depth,0,Ne,$,_e.data);else if(_.isData3DTexture)we?(it&&t.texStorage3D(i.TEXTURE_3D,ue,fe,_e.width,_e.height,_e.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ne,$,_e.data)):t.texImage3D(i.TEXTURE_3D,0,fe,_e.width,_e.height,_e.depth,0,Ne,$,_e.data);else if(_.isFramebufferTexture){if(it)if(we)t.texStorage2D(i.TEXTURE_2D,ue,fe,_e.width,_e.height);else{let H=_e.width,se=_e.height;for(let Re=0;Re<ue;Re++)t.texImage2D(i.TEXTURE_2D,Re,fe,H,se,0,Ne,$,null),H>>=1,se>>=1}}else if(He.length>0){if(we&&it){let H=Ve(He[0]);t.texStorage2D(i.TEXTURE_2D,ue,fe,H.width,H.height)}for(let H=0,se=He.length;H<se;H++)Q=He[H],we?P&&t.texSubImage2D(i.TEXTURE_2D,H,0,0,Ne,$,Q):t.texImage2D(i.TEXTURE_2D,H,fe,Ne,$,Q);_.generateMipmaps=!1}else if(we){if(it){let H=Ve(_e);t.texStorage2D(i.TEXTURE_2D,ue,fe,H.width,H.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,$,_e)}else t.texImage2D(i.TEXTURE_2D,0,fe,Ne,$,_e);g(_)&&d(oe),Fe.__version=re.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ve(A,_,G){if(_.image.length!==6)return;let oe=rt(A,_),he=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let re=n.get(he);if(he.version!==re.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let Fe=At.getPrimaries(At.workingColorSpace),Ee=_.colorSpace===_i?null:At.getPrimaries(_.colorSpace),Ue=_.colorSpace===_i||Fe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let vt=_.isCompressedTexture||_.image[0].isCompressedTexture,_e=_.image[0]&&_.image[0].isDataTexture,Ne=[];for(let se=0;se<6;se++)!vt&&!_e?Ne[se]=v(_.image[se],!0,s.maxCubemapSize):Ne[se]=_e?_.image[se].image:_.image[se],Ne[se]=xt(_,Ne[se]);let $=Ne[0],fe=r.convert(_.format,_.colorSpace),Q=r.convert(_.type),He=T(_.internalFormat,fe,Q,_.colorSpace),we=_.isVideoTexture!==!0,it=re.__version===void 0||oe===!0,P=he.dataReady,ue=N(_,$);ut(i.TEXTURE_CUBE_MAP,_);let H;if(vt){we&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,He,$.width,$.height);for(let se=0;se<6;se++){H=Ne[se].mipmaps;for(let Re=0;Re<H.length;Re++){let ge=H[Re];_.format!==Bn?fe!==null?we?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,ge.width,ge.height,fe,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,He,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,0,0,ge.width,ge.height,fe,Q,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re,He,ge.width,ge.height,0,fe,Q,ge.data)}}}else{if(H=_.mipmaps,we&&it){H.length>0&&ue++;let se=Ve(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,He,se.width,se.height)}for(let se=0;se<6;se++)if(_e){we?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne[se].width,Ne[se].height,fe,Q,Ne[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,Ne[se].width,Ne[se].height,0,fe,Q,Ne[se].data);for(let Re=0;Re<H.length;Re++){let tt=H[Re].image[se].image;we?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,tt.width,tt.height,fe,Q,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,He,tt.width,tt.height,0,fe,Q,tt.data)}}else{we?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,fe,Q,Ne[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,He,fe,Q,Ne[se]);for(let Re=0;Re<H.length;Re++){let ge=H[Re];we?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,0,0,fe,Q,ge.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Re+1,He,fe,Q,ge.image[se])}}}g(_)&&d(i.TEXTURE_CUBE_MAP),re.__version=he.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Se(A,_,G,oe,he,re){let Fe=r.convert(G.format,G.colorSpace),Ee=r.convert(G.type),Ue=T(G.internalFormat,Fe,Ee,G.colorSpace),vt=n.get(_),_e=n.get(G);if(_e.__renderTarget=_,!vt.__hasExternalTextures){let Ne=Math.max(1,_.width>>re),$=Math.max(1,_.height>>re);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,re,Ue,Ne,$,_.depth,0,Fe,Ee,null):t.texImage2D(he,re,Ue,Ne,$,0,Fe,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,he,_e.__webglTexture,0,Xe(_)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,he,_e.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(A,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let oe=_.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,re=M(_.stencilBuffer,he),Fe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=Xe(_);et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,re,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,re,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,re,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,A)}else{let oe=_.textures;for(let he=0;he<oe.length;he++){let re=oe[he],Fe=r.convert(re.format,re.colorSpace),Ee=r.convert(re.type),Ue=T(re.internalFormat,Fe,Ee,re.colorSpace),vt=Xe(_);G&&et(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,Ue,_.width,_.height):et(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,Ue,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(_.depthTexture);oe.__renderTarget=_,(!oe.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),le(_.depthTexture,0);let he=oe.__webglTexture,re=Xe(_);if(_.depthTexture.format===$i)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(_.depthTexture.format===ji)et(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function $e(A){let _=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),oe){let he=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),_.__depthDisposeCallback=he}_.__boundDepthTexture=oe}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ke(_.__webglFramebuffer,A)}else if(G){_.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[oe]),_.__webglDepthbuffer[oe]===void 0)_.__webglDepthbuffer[oe]=i.createRenderbuffer(),Te(_.__webglDepthbuffer[oe],A,!1);else{let he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Te(_.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,_,G){let oe=n.get(A);_!==void 0&&Se(oe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$e(A)}function gt(A){let _=A.texture,G=n.get(A),oe=n.get(_);A.addEventListener("dispose",L);let he=A.textures,re=A.isWebGLCubeRenderTarget===!0,Fe=he.length>1;if(Fe||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=_.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[Ee]=[];for(let Ue=0;Ue<_.mipmaps.length;Ue++)G.__webglFramebuffer[Ee][Ue]=i.createFramebuffer()}else G.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let Ee=0;Ee<_.mipmaps.length;Ee++)G.__webglFramebuffer[Ee]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let Ee=0,Ue=he.length;Ee<Ue;Ee++){let vt=n.get(he[Ee]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&et(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ee=0;Ee<he.length;Ee++){let Ue=he[Ee];G.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Ee]);let vt=r.convert(Ue.format,Ue.colorSpace),_e=r.convert(Ue.type),Ne=T(Ue.internalFormat,vt,_e,Ue.colorSpace,A.isXRRenderTarget===!0),$=Xe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,G.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ut(i.TEXTURE_CUBE_MAP,_);for(let Ee=0;Ee<6;Ee++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ue=0;Ue<_.mipmaps.length;Ue++)Se(G.__webglFramebuffer[Ee][Ue],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ue);else Se(G.__webglFramebuffer[Ee],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Ee=0,Ue=he.length;Ee<Ue;Ee++){let vt=he[Ee],_e=n.get(vt);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),ut(i.TEXTURE_2D,vt),Se(G.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,0),g(vt)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,oe.__webglTexture),ut(Ee,_),_.mipmaps&&_.mipmaps.length>0)for(let Ue=0;Ue<_.mipmaps.length;Ue++)Se(G.__webglFramebuffer[Ue],A,_,i.COLOR_ATTACHMENT0,Ee,Ue);else Se(G.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,Ee,0);g(_)&&d(Ee),t.unbindTexture()}A.depthBuffer&&$e(A)}function ot(A){let _=A.textures;for(let G=0,oe=_.length;G<oe;G++){let he=_[G];if(g(he)){let re=E(A),Fe=n.get(he).__webglTexture;t.bindTexture(re,Fe),d(re),t.unbindTexture()}}}let yt=[],D=[];function qt(A){if(A.samples>0){if(et(A)===!1){let _=A.textures,G=A.width,oe=A.height,he=i.COLOR_BUFFER_BIT,re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(A),Ee=_.length>1;if(Ee)for(let Ue=0;Ue<_.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<_.length;Ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let vt=n.get(_[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,he,i.NEAREST),l===!0&&(yt.length=0,D.length=0,yt.push(i.COLOR_ATTACHMENT0+Ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(yt.push(re),D.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Ue=0;Ue<_.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);let vt=n.get(_[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,vt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Xe(A){return Math.min(s.maxSamples,A.samples)}function et(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ze(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function xt(A,_){let G=A.colorSpace,oe=A.format,he=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Dn&&G!==_i&&(At.getTransfer(G)===Nt?(oe!==Bn||he!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=K,this.setTexture2D=le,this.setTexture2DArray=te,this.setTexture3D=me,this.setTextureCube=j,this.rebindTextures=Je,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=et}function Zg(i,e){function t(n,s=_i){let r,a=At.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.BYTE;if(n===El)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===Cl)return i.RGB;if(n===Bn)return i.RGBA;if(n===Rl)return i.LUMINANCE;if(n===Il)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Ll)return i.RG;if(n===jo)return i.RG_INTEGER;if(n===Qo)return i.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Er)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===va||n===_a||n===ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===va)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_a)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Ma||n===ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Sa||n===wa||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $g={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,f=.005;c.inputState.pinching&&p>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new An,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:Jg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,f=null,v=new tc,g=t.getContextAttributes(),d=null,E=null,T=[],M=[],N=new bt,R=null,L=new sn;L.viewport=new Ft;let B=new sn;B.viewport=new Ft;let w=[L,B],S=new Fo,F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ve=T[W];return ve===void 0&&(ve=new Lr,T[W]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(W){let ve=T[W];return ve===void 0&&(ve=new Lr,T[W]=ve),ve.getGripSpace()},this.getHand=function(W){let ve=T[W];return ve===void 0&&(ve=new Lr,T[W]=ve),ve.getHandSpace()};function X(W){let ve=M.indexOf(W.inputSource);if(ve===-1)return;let Se=T[ve];Se!==void 0&&(Se.update(W.inputSource,W.frame,c||a),Se.dispatchEvent({type:W.type,data:W.inputSource}))}function ie(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",le);for(let W=0;W<T.length;W++){let ve=M[W];ve!==null&&(M[W]=null,T[W].disconnect(ve))}F=null,K=null,v.reset(),e.setRenderTarget(d),m=null,p=null,h=null,s=null,E=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",le),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){let ve={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Un(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ve=null,Se=null,Te=null;g.depth&&(Te=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=g.stencil?ji:$i,Se=g.stencil?cs:Oi);let Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(Ke),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Un(p.textureWidth,p.textureHeight,{format:Bn,type:ti,depthTexture:new fr(p.textureWidth,p.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function le(W){for(let ve=0;ve<W.removed.length;ve++){let Se=W.removed[ve],Te=M.indexOf(Se);Te>=0&&(M[Te]=null,T[Te].disconnect(Se))}for(let ve=0;ve<W.added.length;ve++){let Se=W.added[ve],Te=M.indexOf(Se);if(Te===-1){for(let $e=0;$e<T.length;$e++)if($e>=M.length){M.push(Se),Te=$e;break}else if(M[$e]===null){M[$e]=Se,Te=$e;break}if(Te===-1)break}let Ke=T[Te];Ke&&Ke.connect(Se)}}let te=new z,me=new z;function j(W,ve,Se){te.setFromMatrixPosition(ve.matrixWorld),me.setFromMatrixPosition(Se.matrixWorld);let Te=te.distanceTo(me),Ke=ve.projectionMatrix.elements,$e=Se.projectionMatrix.elements,Je=Ke[14]/(Ke[10]-1),gt=Ke[14]/(Ke[10]+1),ot=(Ke[9]+1)/Ke[5],yt=(Ke[9]-1)/Ke[5],D=(Ke[8]-1)/Ke[0],qt=($e[8]+1)/$e[0],Xe=Je*D,et=Je*qt,ze=Te/(-D+qt),xt=ze*-D;if(ve.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(xt),W.translateZ(ze),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ke[10]===-1)W.projectionMatrix.copy(ve.projectionMatrix),W.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Ve=Je+ze,A=gt+ze,_=Xe-xt,G=et+(Te-xt),oe=ot*gt/A*Ve,he=yt*gt/A*Ve;W.projectionMatrix.makePerspective(_,G,oe,he,Ve,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Z(W,ve){ve===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ve.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ve=W.near,Se=W.far;v.texture!==null&&(v.depthNear>0&&(ve=v.depthNear),v.depthFar>0&&(Se=v.depthFar)),S.near=B.near=L.near=ve,S.far=B.far=L.far=Se,(F!==S.near||K!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),F=S.near,K=S.far),L.layers.mask=W.layers.mask|2,B.layers.mask=W.layers.mask|4,S.layers.mask=L.layers.mask|B.layers.mask;let Te=W.parent,Ke=S.cameras;Z(S,Te);for(let $e=0;$e<Ke.length;$e++)Z(Ke[$e],Te);Ke.length===2?j(S,L,B):S.projectionMatrix.copy(L.projectionMatrix),ce(W,S,Te)};function ce(W,ve,Se){Se===null?W.matrix.copy(ve.matrixWorld):(W.matrix.copy(Se.matrixWorld),W.matrix.invert(),W.matrix.multiply(ve.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ve.projectionMatrix),W.projectionMatrixInverse.copy(ve.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ds*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Pe=null;function ut(W,ve){if(u=ve.getViewerPose(c||a),f=ve,u!==null){let Se=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Te=!1;Se.length!==S.cameras.length&&(S.cameras.length=0,Te=!0);for(let $e=0;$e<Se.length;$e++){let Je=Se[$e],gt=null;if(m!==null)gt=m.getViewport(Je);else{let yt=h.getViewSubImage(p,Je);gt=yt.viewport,$e===0&&(e.setRenderTargetTextures(E,yt.colorTexture,p.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(E))}let ot=w[$e];ot===void 0&&(ot=new sn,ot.layers.enable($e),ot.viewport=new Ft,w[$e]=ot),ot.matrix.fromArray(Je.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Je.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(gt.x,gt.y,gt.width,gt.height),$e===0&&(S.matrix.copy(ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Te===!0&&S.cameras.push(ot)}let Ke=s.enabledFeatures;if(Ke&&Ke.includes("depth-sensing")){let $e=h.getDepthInformation(Se[0]);$e&&$e.isValid&&$e.texture&&v.init(e,$e,s.renderState)}}for(let Se=0;Se<T.length;Se++){let Te=M[Se],Ke=T[Se];Te!==null&&Ke!==void 0&&Ke.update(Te,ve,c||a)}Pe&&Pe(W,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),f=null}let rt=new ru;rt.setAnimationLoop(ut),this.setAnimationLoop=function(W){Pe=W},this.dispose=function(){}}},ps=new Zn,jg=new Rt;function Qg(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,kl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&m(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),f(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,E,T):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Kt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Kt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=e.get(d),T=E.envMap,M=E.envMapRotation;T&&(g.envMap.value=T,ps.copy(M),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),g.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(ps)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,E,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=T*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let E=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){let M=T.program;n.uniformBlockBinding(E,M)}function c(E,T){let M=s[E.id];M===void 0&&(f(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",g));let N=T.program;n.updateUBOMapping(E,N);let R=e.render.frame;r[E.id]!==R&&(p(E),r[E.id]=R)}function u(E){let T=h();E.__bindingPointIndex=T;let M=i.createBuffer(),N=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,M),M}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let T=s[E.id],M=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,L=M.length;R<L;R++){let B=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,S=B.length;w<S;w++){let F=B[w];if(m(F,R,w,N)===!0){let K=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],ie=0;for(let le=0;le<X.length;le++){let te=X[le],me=v(te);typeof te=="number"||typeof te=="boolean"?(F.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,K+ie,F.__data)):te.isMatrix3?(F.__data[0]=te.elements[0],F.__data[1]=te.elements[1],F.__data[2]=te.elements[2],F.__data[3]=0,F.__data[4]=te.elements[3],F.__data[5]=te.elements[4],F.__data[6]=te.elements[5],F.__data[7]=0,F.__data[8]=te.elements[6],F.__data[9]=te.elements[7],F.__data[10]=te.elements[8],F.__data[11]=0):(te.toArray(F.__data,ie),ie+=me.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,T,M,N){let R=E.value,L=T+"_"+M;if(N[L]===void 0)return typeof R=="number"||typeof R=="boolean"?N[L]=R:N[L]=R.clone(),!0;{let B=N[L];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return N[L]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function f(E){let T=E.uniforms,M=0,N=16;for(let L=0,B=T.length;L<B;L++){let w=Array.isArray(T[L])?T[L]:[T[L]];for(let S=0,F=w.length;S<F;S++){let K=w[S],X=Array.isArray(K.value)?K.value:[K.value];for(let ie=0,le=X.length;ie<le;ie++){let te=X[ie],me=v(te),j=M%N,Z=j%me.boundary,ce=j+Z;M+=Z,ce!==0&&N-ce<me.storage&&(M+=N-ce),K.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=me.storage}}}let R=M%N;return R>0&&(M+=N-R),E.__size=M,E.__cache={},this}function v(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function g(E){let T=E.target;T.removeEventListener("dispose",g);let M=a.indexOf(T.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ys=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let f=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Rn,this.toneMappingExposure=1;let M=this,N=!1,R=0,L=0,B=null,w=-1,S=null,F=new Ft,K=new Ft,X=null,ie=new ht(0),le=0,te=t.width,me=t.height,j=1,Z=null,ce=null,Pe=new Ft(0,0,te,me),ut=new Ft(0,0,te,me),rt=!1,W=new Os,ve=!1,Se=!1,Te=new Rt,Ke=new Rt,$e=new z,Je=new Ft,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function yt(){return B===null?j:1}let D=n;function qt(y,O){return t.getContext(y,O)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oo}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),D===null){let O="webgl2";if(D=qt(O,y),D===null)throw qt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Xe,et,ze,xt,Ve,A,_,G,oe,he,re,Fe,Ee,Ue,vt,_e,Ne,$,fe,Q,He,we,it,P;function ue(){Xe=new xm(D),Xe.init(),we=new Zg(D,Xe),et=new um(D,Xe,e,we),ze=new qg(D,Xe),et.reverseDepthBuffer&&p&&ze.buffers.depth.setReversed(!0),xt=new ym(D),Ve=new Dg,A=new Yg(D,Xe,ze,Ve,et,we,xt),_=new fm(M),G=new gm(M),oe=new Td(D),it=new cm(D,oe),he=new vm(D,oe,xt,it),re=new bm(D,he,oe,xt),fe=new Mm(D,et,A),_e=new dm(Ve),Fe=new Lg(M,_,G,Xe,et,it,_e),Ee=new Qg(M,Ve),Ue=new Ng,vt=new Vg(Xe),$=new lm(M,_,G,ze,re,m,l),Ne=new Wg(M,re,et),P=new e0(D,xt,et,ze),Q=new hm(D,Xe,xt),He=new _m(D,Xe,xt),xt.programs=Fe.programs,M.capabilities=et,M.extensions=Xe,M.properties=Ve,M.renderLists=Ue,M.shadowMap=Ne,M.state=ze,M.info=xt}ue();let H=new nc(M,D);this.xr=H,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=Xe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Xe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(y){y!==void 0&&(j=y,this.setSize(te,me,!1))},this.getSize=function(y){return y.set(te,me)},this.setSize=function(y,O,q=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=y,me=O,t.width=Math.floor(y*j),t.height=Math.floor(O*j),q===!0&&(t.style.width=y+"px",t.style.height=O+"px"),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(te*j,me*j).floor()},this.setDrawingBufferSize=function(y,O,q){te=y,me=O,j=q,t.width=Math.floor(y*q),t.height=Math.floor(O*q),this.setViewport(0,0,y,O)},this.getCurrentViewport=function(y){return y.copy(F)},this.getViewport=function(y){return y.copy(Pe)},this.setViewport=function(y,O,q,Y){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,O,q,Y),ze.viewport(F.copy(Pe).multiplyScalar(j).round())},this.getScissor=function(y){return y.copy(ut)},this.setScissor=function(y,O,q,Y){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,O,q,Y),ze.scissor(K.copy(ut).multiplyScalar(j).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(y){ze.setScissorTest(rt=y)},this.setOpaqueSort=function(y){Z=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor.apply($,arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha.apply($,arguments)},this.clear=function(y=!0,O=!0,q=!0){let Y=0;if(y){let k=!1;if(B!==null){let xe=B.texture.format;k=xe===Qo||xe===jo||xe===Ko}if(k){let xe=B.texture.type,be=xe===ti||xe===Oi||xe===Hs||xe===cs||xe===$o||xe===Jo,Oe=$.getClearColor(),Ge=$.getClearAlpha(),st=Oe.r,at=Oe.g,je=Oe.b;be?(f[0]=st,f[1]=at,f[2]=je,f[3]=Ge,D.clearBufferuiv(D.COLOR,0,f)):(v[0]=st,v[1]=at,v[2]=je,v[3]=Ge,D.clearBufferiv(D.COLOR,0,v))}else Y|=D.COLOR_BUFFER_BIT}O&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),$.dispose(),Ue.dispose(),vt.dispose(),Ve.dispose(),_.dispose(),G.dispose(),re.dispose(),it.dispose(),P.dispose(),Fe.dispose(),H.dispose(),H.removeEventListener("sessionstart",kt),H.removeEventListener("sessionend",Kn),$t.stop()};function se(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let y=xt.autoReset,O=Ne.enabled,q=Ne.autoUpdate,Y=Ne.needsUpdate,k=Ne.type;ue(),xt.autoReset=y,Ne.enabled=O,Ne.autoUpdate=q,Ne.needsUpdate=Y,Ne.type=k}function ge(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function tt(y){let O=y.target;O.removeEventListener("dispose",tt),Pt(O)}function Pt(y){Ot(y),Ve.remove(y)}function Ot(y){let O=Ve.get(y).programs;O!==void 0&&(O.forEach(function(q){Fe.releaseProgram(q)}),y.isShaderMaterial&&Fe.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,q,Y,k,xe){O===null&&(O=gt);let be=k.isMesh&&k.matrixWorld.determinant()<0,Oe=$s(y,O,q,Y,k);ze.setMaterial(Y,be);let Ge=q.index,st=1;if(Y.wireframe===!0){if(Ge=he.getWireframeAttribute(q),Ge===void 0)return;st=2}let at=q.drawRange,je=q.attributes.position,Mt=at.start*st,Et=(at.start+at.count)*st;xe!==null&&(Mt=Math.max(Mt,xe.start*st),Et=Math.min(Et,(xe.start+xe.count)*st)),Ge!==null?(Mt=Math.max(Mt,0),Et=Math.min(Et,Ge.count)):je!=null&&(Mt=Math.max(Mt,0),Et=Math.min(Et,je.count));let Dt=Et-Mt;if(Dt<0||Dt===1/0)return;it.setup(k,Y,Oe,q,Ge);let Bt,Tt=Q;if(Ge!==null&&(Bt=oe.get(Ge),Tt=He,Tt.setIndex(Bt)),k.isMesh)Y.wireframe===!0?(ze.setLineWidth(Y.wireframeLinewidth*yt()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(k.isLine){let nt=Y.linewidth;nt===void 0&&(nt=1),ze.setLineWidth(nt*yt()),k.isLineSegments?Tt.setMode(D.LINES):k.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else k.isPoints?Tt.setMode(D.POINTS):k.isSprite&&Tt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Tt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let nt=k._multiDrawStarts,b=k._multiDrawCounts,I=k._multiDrawCount,U=Ge?oe.get(Ge).bytesPerElement:1,ee=Ve.get(Y).currentProgram.getUniforms();for(let Ae=0;Ae<I;Ae++)ee.setValue(D,"_gl_DrawID",Ae),Tt.render(nt[Ae]/U,b[Ae])}else if(k.isInstancedMesh)Tt.renderInstances(Mt,Dt,k.count);else if(q.isInstancedBufferGeometry){let nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,b=Math.min(q.instanceCount,nt);Tt.renderInstances(Mt,Dt,b)}else Tt.render(Mt,Dt)};function wt(y,O,q){y.transparent===!0&&y.side===ln&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,Vn(y,O,q),y.side=Tn,y.needsUpdate=!0,Vn(y,O,q),y.side=ln):Vn(y,O,q)}this.compile=function(y,O,q=null){q===null&&(q=y),d=vt.get(q),d.init(O),T.push(d),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),y!==q&&y.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let Y=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let xe=k.material;if(xe)if(Array.isArray(xe))for(let be=0;be<xe.length;be++){let Oe=xe[be];wt(Oe,q,k),Y.add(Oe)}else wt(xe,q,k),Y.add(xe)}),T.pop(),d=null,Y},this.compileAsync=function(y,O,q=null){let Y=this.compile(y,O,q);return new Promise(k=>{function xe(){if(Y.forEach(function(be){Ve.get(be).currentProgram.isReady()&&Y.delete(be)}),Y.size===0){k(y);return}setTimeout(xe,10)}Xe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let gn=null;function Zt(y){gn&&gn(y)}function kt(){$t.stop()}function Kn(){$t.start()}let $t=new ru;$t.setAnimationLoop(Zt),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(y){gn=y,H.setAnimationLoop(y),y===null?$t.stop():$t.start()},H.addEventListener("sessionstart",kt),H.addEventListener("sessionend",Kn),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(O),O=H.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,O,B),d=vt.get(y,T.length),d.init(O),T.push(d),Ke.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(Ke),Se=this.localClippingEnabled,ve=_e.init(this.clippingPlanes,Se),g=Ue.get(y,E.length),g.init(),E.push(g),H.enabled===!0&&H.isPresenting===!0){let xe=M.xr.getDepthSensingMesh();xe!==null&&Mi(xe,O,-1/0,M.sortObjects)}Mi(y,O,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Z,ce),ot=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ot&&$.addToRenderList(g,y),this.info.render.frame++,ve===!0&&_e.beginShadows();let q=d.state.shadowsArray;Ne.render(q,y,O),ve===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(d.setupLights(),O.isArrayCamera){let xe=O.cameras;if(k.length>0)for(let be=0,Oe=xe.length;be<Oe;be++){let Ge=xe[be];oi(Y,k,y,Ge)}ot&&$.render(y);for(let be=0,Oe=xe.length;be<Oe;be++){let Ge=xe[be];zn(g,y,Ge,Ge.viewport)}}else k.length>0&&oi(Y,k,y,O),ot&&$.render(y),zn(g,y,O);B!==null&&(A.updateMultisampleRenderTarget(B),A.updateRenderTargetMipmap(B)),y.isScene===!0&&y.onAfterRender(M,y,O),it.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(d=T[T.length-1],ve===!0&&_e.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Mi(y,O,q,Y){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||W.intersectsSprite(y)){Y&&Je.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ke);let be=re.update(y),Oe=y.material;Oe.visible&&g.push(y,be,Oe,q,Je.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||W.intersectsObject(y))){let be=re.update(y),Oe=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Je.copy(y.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Je.copy(be.boundingSphere.center)),Je.applyMatrix4(y.matrixWorld).applyMatrix4(Ke)),Array.isArray(Oe)){let Ge=be.groups;for(let st=0,at=Ge.length;st<at;st++){let je=Ge[st],Mt=Oe[je.materialIndex];Mt&&Mt.visible&&g.push(y,be,Mt,q,Je.z,je)}}else Oe.visible&&g.push(y,be,Oe,q,Je.z,null)}}let xe=y.children;for(let be=0,Oe=xe.length;be<Oe;be++)Mi(xe[be],O,q,Y)}function zn(y,O,q,Y){let k=y.opaque,xe=y.transmissive,be=y.transparent;d.setupLightsView(q),ve===!0&&_e.setGlobalState(M.clippingPlanes,q),Y&&ze.viewport(F.copy(Y)),k.length>0&&In(k,O,q),xe.length>0&&In(xe,O,q),be.length>0&&In(be,O,q),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function oi(y,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Gs:ti,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let xe=d.state.transmissionRenderTarget[Y.id],be=Y.viewport||F;xe.setSize(be.z,be.w);let Oe=M.getRenderTarget();M.setRenderTarget(xe),M.getClearColor(ie),le=M.getClearAlpha(),le<1&&M.setClearColor(16777215,.5),M.clear(),ot&&$.render(q);let Ge=M.toneMapping;M.toneMapping=Rn;let st=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),ve===!0&&_e.setGlobalState(M.clippingPlanes,Y),In(y,q,Y),A.updateMultisampleRenderTarget(xe),A.updateRenderTargetMipmap(xe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let je=0,Mt=O.length;je<Mt;je++){let Et=O[je],Dt=Et.object,Bt=Et.geometry,Tt=Et.material,nt=Et.group;if(Tt.side===ln&&Dt.layers.test(Y.layers)){let b=Tt.side;Tt.side=Kt,Tt.needsUpdate=!0,ai(Dt,q,Y,Bt,Tt,nt),Tt.side=b,Tt.needsUpdate=!0,at=!0}}at===!0&&(A.updateMultisampleRenderTarget(xe),A.updateRenderTargetMipmap(xe))}M.setRenderTarget(Oe),M.setClearColor(ie,le),st!==void 0&&(Y.viewport=st),M.toneMapping=Ge}function In(y,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let k=0,xe=y.length;k<xe;k++){let be=y[k],Oe=be.object,Ge=be.geometry,st=Y===null?be.material:Y,at=be.group;Oe.layers.test(q.layers)&&ai(Oe,O,q,Ge,st,at)}}function ai(y,O,q,Y,k,xe){y.onBeforeRender(M,O,q,Y,k,xe),y.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(M,O,q,Y,y,xe),k.transparent===!0&&k.side===ln&&k.forceSinglePass===!1?(k.side=Kt,k.needsUpdate=!0,M.renderBufferDirect(q,O,Y,k,y,xe),k.side=Tn,k.needsUpdate=!0,M.renderBufferDirect(q,O,Y,k,y,xe),k.side=ln):M.renderBufferDirect(q,O,Y,k,y,xe),y.onAfterRender(M,O,q,Y,k,xe)}function Vn(y,O,q){O.isScene!==!0&&(O=gt);let Y=Ve.get(y),k=d.state.lights,xe=d.state.shadowsArray,be=k.state.version,Oe=Fe.getParameters(y,k.state,xe,O,q),Ge=Fe.getProgramCacheKey(Oe),st=Y.programs;Y.environment=y.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(y.isMeshStandardMaterial?G:_).get(y.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,st===void 0&&(y.addEventListener("dispose",tt),st=new Map,Y.programs=st);let at=st.get(Ge);if(at!==void 0){if(Y.currentProgram===at&&Y.lightsStateVersion===be)return Vi(y,Oe),at}else Oe.uniforms=Fe.getUniforms(y),y.onBeforeCompile(Oe,M),at=Fe.acquireProgram(Oe,Ge),st.set(Ge,at),Y.uniforms=Oe.uniforms;let je=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(je.clippingPlanes=_e.uniform),Vi(y,Oe),Y.needsLights=Gi(y),Y.lightsStateVersion=be,Y.needsLights&&(je.ambientLightColor.value=k.state.ambient,je.lightProbe.value=k.state.probe,je.directionalLights.value=k.state.directional,je.directionalLightShadows.value=k.state.directionalShadow,je.spotLights.value=k.state.spot,je.spotLightShadows.value=k.state.spotShadow,je.rectAreaLights.value=k.state.rectArea,je.ltc_1.value=k.state.rectAreaLTC1,je.ltc_2.value=k.state.rectAreaLTC2,je.pointLights.value=k.state.point,je.pointLightShadows.value=k.state.pointShadow,je.hemisphereLights.value=k.state.hemi,je.directionalShadowMap.value=k.state.directionalShadowMap,je.directionalShadowMatrix.value=k.state.directionalShadowMatrix,je.spotShadowMap.value=k.state.spotShadowMap,je.spotLightMatrix.value=k.state.spotLightMatrix,je.spotLightMap.value=k.state.spotLightMap,je.pointShadowMap.value=k.state.pointShadowMap,je.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=at,Y.uniformsList=null,at}function bi(y){if(y.uniformsList===null){let O=y.currentProgram.getUniforms();y.uniformsList=qs.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function Vi(y,O){let q=Ve.get(y);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function $s(y,O,q,Y,k){O.isScene!==!0&&(O=gt),A.resetTextureUnits();let xe=O.fog,be=Y.isMeshStandardMaterial?O.environment:null,Oe=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Dn,Ge=(Y.isMeshStandardMaterial?G:_).get(Y.envMap||be),st=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,at=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),je=!!q.morphAttributes.position,Mt=!!q.morphAttributes.normal,Et=!!q.morphAttributes.color,Dt=Rn;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Dt=M.toneMapping);let Bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=Bt!==void 0?Bt.length:0,nt=Ve.get(Y),b=d.state.lights;if(ve===!0&&(Se===!0||y!==S)){let De=y===S&&Y.id===w;_e.setState(Y,y,De)}let I=!1;Y.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==b.state.version||nt.outputColorSpace!==Oe||k.isBatchedMesh&&nt.batching===!1||!k.isBatchedMesh&&nt.batching===!0||k.isBatchedMesh&&nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&nt.instancing===!1||!k.isInstancedMesh&&nt.instancing===!0||k.isSkinnedMesh&&nt.skinning===!1||!k.isSkinnedMesh&&nt.skinning===!0||k.isInstancedMesh&&nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&nt.instancingMorph===!1&&k.morphTexture!==null||nt.envMap!==Ge||Y.fog===!0&&nt.fog!==xe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==_e.numPlanes||nt.numIntersection!==_e.numIntersection)||nt.vertexAlphas!==st||nt.vertexTangents!==at||nt.morphTargets!==je||nt.morphNormals!==Mt||nt.morphColors!==Et||nt.toneMapping!==Dt||nt.morphTargetsCount!==Tt)&&(I=!0):(I=!0,nt.__version=Y.version);let U=nt.currentProgram;I===!0&&(U=Vn(Y,O,k));let ee=!1,Ae=!1,Me=!1,ye=U.getUniforms(),ne=nt.uniforms;if(ze.useProgram(U.program)&&(ee=!0,Ae=!0,Me=!0),Y.id!==w&&(w=Y.id,Ae=!0),ee||S!==y){ze.buffers.depth.getReversed()?(Te.copy(y.projectionMatrix),Lh(Te),Dh(Te),ye.setValue(D,"projectionMatrix",Te)):ye.setValue(D,"projectionMatrix",y.projectionMatrix),ye.setValue(D,"viewMatrix",y.matrixWorldInverse);let qe=ye.map.cameraPosition;qe!==void 0&&qe.setValue(D,$e.setFromMatrixPosition(y.matrixWorld)),et.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,Ae=!0,Me=!0)}if(k.isSkinnedMesh){ye.setOptional(D,k,"bindMatrix"),ye.setOptional(D,k,"bindMatrixInverse");let De=k.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ye.setValue(D,"boneTexture",De.boneTexture,A))}k.isBatchedMesh&&(ye.setOptional(D,k,"batchingTexture"),ye.setValue(D,"batchingTexture",k._matricesTexture,A),ye.setOptional(D,k,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",k._indirectTexture,A),ye.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",k._colorsTexture,A));let Ce=q.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&fe.update(k,q,U),(Ae||nt.receiveShadow!==k.receiveShadow)&&(nt.receiveShadow=k.receiveShadow,ye.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(ne.envMap.value=Ge,ne.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(ne.envMapIntensity.value=O.environmentIntensity),Ae&&(ye.setValue(D,"toneMappingExposure",M.toneMappingExposure),nt.needsLights&&Hi(ne,Me),xe&&Y.fog===!0&&Ee.refreshFogUniforms(ne,xe),Ee.refreshMaterialUniforms(ne,Y,j,me,d.state.transmissionRenderTarget[y.id]),qs.upload(D,bi(nt),ne,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qs.upload(D,bi(nt),ne,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(D,"center",k.center),ye.setValue(D,"modelViewMatrix",k.modelViewMatrix),ye.setValue(D,"normalMatrix",k.normalMatrix),ye.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let De=Y.uniformsGroups;for(let qe=0,We=De.length;qe<We;qe++){let Qe=De[qe];P.update(Qe,U),P.bind(Qe,U)}}return U}function Hi(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function Gi(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,O,q){Ve.get(y.texture).__webglTexture=O,Ve.get(y.depthTexture).__webglTexture=q;let Y=Ve.get(y);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,O){let q=Ve.get(y);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,q=0){B=y,R=O,L=q;let Y=!0,k=null,xe=!1,be=!1;if(y){let Ge=Ve.get(y);if(Ge.__useDefaultFramebuffer!==void 0)ze.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Ge.__webglFramebuffer===void 0)A.setupRenderTarget(y);else if(Ge.__hasExternalTextures)A.rebindTextures(y,Ve.get(y.texture).__webglTexture,Ve.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let je=y.depthTexture;if(Ge.__boundDepthTexture!==je){if(je!==null&&Ve.has(je)&&(y.width!==je.image.width||y.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(y)}}let st=y.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(be=!0);let at=Ve.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(at[O])?k=at[O][q]:k=at[O],xe=!0):y.samples>0&&A.useMultisampledRTT(y)===!1?k=Ve.get(y).__webglMultisampledFramebuffer:Array.isArray(at)?k=at[q]:k=at,F.copy(y.viewport),K.copy(y.scissor),X=y.scissorTest}else F.copy(Pe).multiplyScalar(j).floor(),K.copy(ut).multiplyScalar(j).floor(),X=rt;if(ze.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&ze.drawBuffers(y,k),ze.viewport(F),ze.scissor(K),ze.setScissorTest(X),xe){let Ge=Ve.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ge.__webglTexture,q)}else if(be){let Ge=Ve.get(y.texture),st=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ge.__webglTexture,q||0,st)}w=-1},this.readRenderTargetPixels=function(y,O,q,Y,k,xe,be){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Oe=Oe[be]),Oe){ze.bindFramebuffer(D.FRAMEBUFFER,Oe);try{let Ge=y.texture,st=Ge.format,at=Ge.type;if(!et.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-Y&&q>=0&&q<=y.height-k&&D.readPixels(O,q,Y,k,we.convert(st),we.convert(at),xe)}finally{let Ge=B!==null?Ve.get(B).__webglFramebuffer:null;ze.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(y,O,q,Y,k,xe,be){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(Oe=Oe[be]),Oe){let Ge=y.texture,st=Ge.format,at=Ge.type;if(!et.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=y.width-Y&&q>=0&&q<=y.height-k){ze.bindFramebuffer(D.FRAMEBUFFER,Oe);let je=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),D.readPixels(O,q,Y,k,we.convert(st),we.convert(at),0);let Mt=B!==null?Ve.get(B).__webglFramebuffer:null;ze.bindFramebuffer(D.FRAMEBUFFER,Mt);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ph(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,je),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(je),D.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,O=null,q=0){y.isTexture!==!0&&(us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,y=arguments[1]);let Y=Math.pow(2,-q),k=Math.floor(y.image.width*Y),xe=Math.floor(y.image.height*Y),be=O!==null?O.x:0,Oe=O!==null?O.y:0;A.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,be,Oe,k,xe),ze.unbindTexture()};let xn=D.createFramebuffer(),Wt=D.createFramebuffer();this.copyTextureToTexture=function(y,O,q=null,Y=null,k=0,xe=null){y.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,y=arguments[1],O=arguments[2],xe=arguments[3]||0,q=null),xe===null&&(k!==0?(us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=k,k=0):xe=0);let be,Oe,Ge,st,at,je,Mt,Et,Dt,Bt=y.isCompressedTexture?y.mipmaps[xe]:y.image;if(q!==null)be=q.max.x-q.min.x,Oe=q.max.y-q.min.y,Ge=q.isBox3?q.max.z-q.min.z:1,st=q.min.x,at=q.min.y,je=q.isBox3?q.min.z:0;else{let Ce=Math.pow(2,-k);be=Math.floor(Bt.width*Ce),Oe=Math.floor(Bt.height*Ce),y.isDataArrayTexture?Ge=Bt.depth:y.isData3DTexture?Ge=Math.floor(Bt.depth*Ce):Ge=1,st=0,at=0,je=0}Y!==null?(Mt=Y.x,Et=Y.y,Dt=Y.z):(Mt=0,Et=0,Dt=0);let Tt=we.convert(O.format),nt=we.convert(O.type),b;O.isData3DTexture?(A.setTexture3D(O,0),b=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),b=D.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),b=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let I=D.getParameter(D.UNPACK_ROW_LENGTH),U=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ee=D.getParameter(D.UNPACK_SKIP_PIXELS),Ae=D.getParameter(D.UNPACK_SKIP_ROWS),Me=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,st),D.pixelStorei(D.UNPACK_SKIP_ROWS,at),D.pixelStorei(D.UNPACK_SKIP_IMAGES,je);let ye=y.isDataArrayTexture||y.isData3DTexture,ne=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){let Ce=Ve.get(y),De=Ve.get(O),qe=Ve.get(Ce.__renderTarget),We=Ve.get(De.__renderTarget);ze.bindFramebuffer(D.READ_FRAMEBUFFER,qe.__webglFramebuffer),ze.bindFramebuffer(D.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Qe=0;Qe<Ge;Qe++)ye&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.get(y).__webglTexture,k,je+Qe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.get(O).__webglTexture,xe,Dt+Qe)),D.blitFramebuffer(st,at,be,Oe,Mt,Et,be,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);ze.bindFramebuffer(D.READ_FRAMEBUFFER,null),ze.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Ve.has(y)){let Ce=Ve.get(y),De=Ve.get(O);ze.bindFramebuffer(D.READ_FRAMEBUFFER,xn),ze.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wt);for(let qe=0;qe<Ge;qe++)ye?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.__webglTexture,k,je+qe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,k),ne?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,xe,Dt+qe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,xe),k!==0?D.blitFramebuffer(st,at,be,Oe,Mt,Et,be,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):ne?D.copyTexSubImage3D(b,xe,Mt,Et,Dt+qe,st,at,be,Oe):D.copyTexSubImage2D(b,xe,Mt,Et,st,at,be,Oe);ze.bindFramebuffer(D.READ_FRAMEBUFFER,null),ze.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ne?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(b,xe,Mt,Et,Dt,be,Oe,Ge,Tt,nt,Bt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(b,xe,Mt,Et,Dt,be,Oe,Ge,Tt,Bt.data):D.texSubImage3D(b,xe,Mt,Et,Dt,be,Oe,Ge,Tt,nt,Bt):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xe,Mt,Et,be,Oe,Tt,nt,Bt.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xe,Mt,Et,Bt.width,Bt.height,Tt,Bt.data):D.texSubImage2D(D.TEXTURE_2D,xe,Mt,Et,be,Oe,Tt,nt,Bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,I),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,U),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ee),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ae),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Me),xe===0&&O.generateMipmaps&&D.generateMipmap(b),ze.unbindTexture()},this.copyTextureToTexture3D=function(y,O,q=null,Y=null,k=0){return y.isTexture!==!0&&(us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,y=arguments[2],O=arguments[3],k=arguments[4]||0),us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,O,q,Y,k)},this.initRenderTarget=function(y){Ve.get(y).__webglFramebuffer===void 0&&A.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?A.setTextureCube(y,0):y.isData3DTexture?A.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?A.setTexture2DArray(y,0):A.setTexture2D(y,0),ze.unbindTexture()},this.resetState=function(){R=0,L=0,B=null,ze.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var hu=new jt,Pa=new z,ni=class extends vr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Gt(e,3)),this.setAttribute("uv",new Gt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ni(t,6,1);return this.setAttribute("instanceStart",new $n(n,3,0)),this.setAttribute("instanceEnd",new $n(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Ni(t,6,1);return this.setAttribute("instanceColorStart",new $n(n,3,0)),this.setAttribute("instanceColorEnd",new $n(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new pr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),hu.setFromBufferAttribute(t),this.boundingBox.union(hu))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pa.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pa)),Pa.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pa));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};Ie.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new bt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};yn.line={uniforms:Ir.merge([Ie.common,Ie.fog,Ie.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ki=class extends Cn{constructor(e){super({type:"LineMaterial",uniforms:Ir.clone(yn.line.uniforms),vertexShader:yn.line.vertexShader,fragmentShader:yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var sc=new Ft,uu=new z,du=new z,cn=new Ft,hn=new Ft,ii=new Ft,rc=new z,oc=new Rt,un=new _r,fu=new z,La=new jt,Da=new Yn,si=new Ft,ri,xs;function pu(i,e,t){return si.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),si.multiplyScalar(1/si.w),si.x=xs/t.width,si.y=xs/t.height,si.applyMatrix4(i.projectionMatrixInverse),si.multiplyScalar(1/si.w),Math.abs(Math.max(si.x,si.y))}function t0(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){un.start.fromBufferAttribute(s,o),un.end.fromBufferAttribute(r,o),un.applyMatrix4(t);let c=new z,u=new z;ri.distanceSqToSegment(un.start,un.end,u,c),u.distanceTo(c)<xs*.5&&e.push({point:u,pointOnLine:c,distance:ri.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function n0(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,l.count),h=-e.near;ri.at(1,ii),ii.w=1,ii.applyMatrix4(e.matrixWorldInverse),ii.applyMatrix4(n),ii.multiplyScalar(1/ii.w),ii.x*=r.x/2,ii.y*=r.y/2,ii.z=0,rc.copy(ii),oc.multiplyMatrices(e.matrixWorldInverse,a);for(let p=0,m=u;p<m;p++){if(cn.fromBufferAttribute(l,p),hn.fromBufferAttribute(c,p),cn.w=1,hn.w=1,cn.applyMatrix4(oc),hn.applyMatrix4(oc),cn.z>h&&hn.z>h)continue;if(cn.z>h){let T=cn.z-hn.z,M=(cn.z-h)/T;cn.lerp(hn,M)}else if(hn.z>h){let T=hn.z-cn.z,M=(hn.z-h)/T;hn.lerp(cn,M)}cn.applyMatrix4(n),hn.applyMatrix4(n),cn.multiplyScalar(1/cn.w),hn.multiplyScalar(1/hn.w),cn.x*=r.x/2,cn.y*=r.y/2,hn.x*=r.x/2,hn.y*=r.y/2,un.start.copy(cn),un.start.z=0,un.end.copy(hn),un.end.z=0;let v=un.closestPointToPointParameter(rc,!0);un.at(v,fu);let g=Ol.lerp(cn.z,hn.z,v),d=g>=-1&&g<=1,E=rc.distanceTo(fu)<xs*.5;if(d&&E){un.start.fromBufferAttribute(l,p),un.end.fromBufferAttribute(c,p),un.start.applyMatrix4(a),un.end.applyMatrix4(a);let T=new z,M=new z;ri.distanceSqToSegment(un.start,un.end,M,T),t.push({point:M,pointOnLine:T,distance:ri.origin.distanceTo(M),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var yi=class extends zt{constructor(e=new ni,t=new ki({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)uu.fromBufferAttribute(t,a),du.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+uu.distanceTo(du);let r=new Ni(s,2,1);return e.setAttribute("instanceDistanceStart",new $n(r,1,0)),e.setAttribute("instanceDistanceEnd",new $n(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ri=e.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;xs=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Da.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=xs*.5;else{let h=Math.max(s.near,Da.distanceToPoint(ri.origin));c=pu(s,h,l.resolution)}if(Da.radius+=c,ri.intersectsSphere(Da)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),La.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=xs*.5;else{let h=Math.max(s.near,La.distanceToPoint(ri.origin));u=pu(s,h,l.resolution)}La.expandByScalar(u),ri.intersectsBox(La)!==!1&&(n?t0(this,t):n0(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(sc),this.material.uniforms.resolution.value.set(sc.z,sc.w))}};var vu=180/Math.PI,vs=1e-4,mu=i=>i.kind==="face"&&(i.type==="c"||i.type==="k"||i.type==="t")||i.kind==="edge"&&i.type==="c"?{o:i.o,d:i.d}:null,lc=i=>i.kind==="point"?i.p:i.kind==="face"&&i.type==="s"||i.kind==="edge"&&i.type==="c"?i.o:null,Ur=i=>i.kind==="face"&&(i.type==="c"||i.type==="s")||i.kind==="edge"&&i.type==="c"?i.r:i.kind==="point"?0:null,gu=i=>i.kind==="face"&&i.type==="p"?{o:i.o,n:i.n}:null,xu=i=>i.kind==="edge"&&i.type==="l"?{o:i.a,d:i.b.clone().sub(i.a).normalize()}:null;function Na(i,e){let t=i.o.clone().sub(e.o),n=new z().crossVectors(i.d,e.d),s=n.length();return s<vs?t.sub(i.d.clone().multiplyScalar(t.dot(i.d))).length():Math.abs(t.dot(n))/s}var i0=(i,e)=>{let t=i.clone().sub(e.o);return t.sub(e.d.clone().multiplyScalar(t.dot(e.d))).length()},Ua=(i,e)=>Math.acos(Math.min(1,Math.abs(i.dot(e))))*vu;function cc(i,e,t){let n=1/0,s=-1/0,r=i.pts;if(!r||!r.length){let o=(lc(i)||t).clone().sub(t).dot(e);return[o,o]}for(let a=0;a<r.length;a+=3){let o=(r[a]-t.x)*e.x+(r[a+1]-t.y)*e.y+(r[a+2]-t.z)*e.z;o<n&&(n=o),o>s&&(s=o)}return[n,s]}function _u(i,e){let t=i.length/3,n=e.length/3,s=Math.max(1,Math.ceil(Math.sqrt(t*n/4e6))),r=1/0,a=0,o=0;for(let u=0;u<t;u+=s){let h=i[3*u],p=i[3*u+1],m=i[3*u+2];for(let f=0;f<n;f+=s){let v=e[3*f]-h,g=e[3*f+1]-p,d=e[3*f+2]-m,E=v*v+g*g+d*d;E<r&&(r=E,a=u,o=f)}}let l=new z(i[3*a],i[3*a+1],i[3*a+2]),c=new z(e[3*o],e[3*o+1],e[3*o+2]);return{d:Math.sqrt(r),p:l,q:c,approx:s>1}}var s0={p:"Plane",c:"Cylinder",k:"Cone",s:"Sphere",t:"Torus",o:"Surface",l:"Line",a:"Arc"};function Fa(i){if(i.kind==="part")return"Part";if(i.kind==="point")return"Point";if(i.kind==="edge")return i.type==="c"?Math.abs(i.length-2*Math.PI*i.r)<.001*i.r?"Circle":"Arc":i.type==="l"?"Line":"Edge";let e=s0[i.type]||"Face";return(i.type==="c"||i.type==="k"||i.type==="s")&&i.inner?e+" (hole)":e}function r0(i){let e=[];if(i.kind==="part")return i.volume&&e.push(["Volume",i.volume,"\xB3"]),i.area&&e.push(["Surface area",i.area,"\xB2"]),i.size&&e.push(["Size",i.size.map(t=>t.toFixed(2)).join(" \xD7 "),""]),e;if(i.kind==="point")return[["x",i.p.x,""],["y",i.p.y,""],["z",i.p.z,""]];if(i.kind==="edge"){if(i.type==="c"){let t=Math.abs(i.length-2*Math.PI*i.r)<.001*i.r;e.push(["Diameter",2*i.r],["Radius",i.r]),t||e.push(["Arc length",i.length])}else e.push(["Length",i.length]);return e}if(i.type==="c"&&e.push(["Diameter",2*i.r]),i.type==="s"&&e.push(["Diameter",2*i.r]),i.type==="k"&&e.push(["Half-angle",i.half*vu,"\xB0"]),i.type==="t"&&e.push(["Major radius",i.R],["Minor radius",i.r]),e.push(["Area",i.area,"\xB2"]),i.type==="c"&&i.pts){let[t,n]=cc(i,i.d,i.o);e.push(["Length along axis",n-t])}return e}function o0(i,e,t,n){let s=Na(t,n),r=Ur(i),a=Ur(e),o,l=s+r+a;s>=r+a?o=s-r-a:s<=Math.abs(r-a)?o=Math.abs(r-a)-s:o=0;let[c,u]=cc(i,t.d,t.o),[h,p]=cc(e,t.d,t.o),m=Math.max(0,h-u,c-p),f=Math.max(Math.abs(p-c),Math.abs(u-h)),v=[["Centre distance",s]];return m>1e-6&&v.push(["Axial gap",m]),v.unshift(["Minimum distance",Math.hypot(o,m)]),v.push(["Maximum distance",Math.hypot(l,f)]),v}function a0(i,e){let t=gu(i),n=gu(e),s=mu(i),r=mu(e),a=xu(i),o=xu(e),l=lc(i),c=lc(e);if(t&&n)return Math.abs(t.n.dot(n.n))>1-vs?[["Distance",Math.abs(n.o.clone().sub(t.o).dot(t.n))]]:[["Angle",Ua(t.n,n.n),"\xB0"],...Dr(i,e)];let u=t||n,h=t?r||o:s||a,p=t?e:i;if(u&&h){let g=Math.abs(h.d.dot(u.n));if(g<vs){let d=Math.abs(h.o.clone().sub(u.o).dot(u.n)),E=Ur(p);return E?[["Minimum distance",Math.max(0,d-E)],["Centre distance",d],["Maximum distance",d+E]]:[["Distance",d]]}return g>1-vs&&p.kind==="edge"&&p.type==="c"?[["Distance",Math.abs(p.o.clone().sub(u.o).dot(u.n))]]:[["Angle",90-Ua(h.d,u.n),"\xB0"],...Dr(i,e)]}if(s&&r)return Math.abs(s.d.dot(r.d))>1-vs?o0(i,e,s,r):[["Angle between axes",Ua(s.d,r.d),"\xB0"],["Axis distance",Na(s,r)],...Dr(i,e)];let m=g=>g.kind==="point"?g.p:null,f=m(i),v=m(e);if(f&&(r||o)||v&&(s||a)){let g=f||v,d=f?r||o:s||a,E=f?e:i,T=i0(g,d),M=Ur(E);return M?[["Minimum distance",Math.abs(T-M)],["Distance to axis",T],["Maximum distance",T+M]]:[["Distance",T]]}if(f&&n||v&&t){let g=f||v,d=t||n;return[["Distance",Math.abs(g.clone().sub(d.o).dot(d.n))]]}if(a&&o)return Math.abs(a.d.dot(o.d))>1-vs?[["Distance",Na(a,o)]]:[["Angle",Ua(a.d,o.d),"\xB0"],...Dr(i,e)];if(a&&r||o&&s){let g=a||o,d=s||r;if(Math.abs(g.d.dot(d.d))>1-vs){let E=s?i:e,T=Na(g,d);return[["Minimum distance",Math.max(0,T-Ur(E))],["Distance to axis",T]]}}if(l&&c){let g=[["Centre distance",l.distanceTo(c)]],d=c.clone().sub(l);return g.push(["\u0394x",d.x],["\u0394y",d.y],["\u0394z",d.z]),g}return Dr(i,e)}function Dr(i,e){if(!i.pts||!e.pts)return[];let t=_u(i.pts,e.pts),n=t.q.clone().sub(t.p);return[["Minimum distance"+(t.approx?" (approx.)":""),t.d],["\u0394x",n.x],["\u0394y",n.y],["\u0394z",n.z]]}function hc(i){if(!i.length)return{rows:[]};if(i.length===1)return{rows:r0(i[0])};if(i.length===2){let s=a0(i[0],i[1]),r=null,[a,o]=i;if(a.kind==="point"&&o.kind==="point"){r=[a.p,o.p];let l=o.p.clone().sub(a.p);return{rows:[["Distance",l.length()],["\u0394x",l.x],["\u0394y",l.y],["\u0394z",l.z]],line:r}}if(s.some(l=>/^Minimum/.test(l[0]))&&a.pts&&o.pts){let l=_u(a.pts,o.pts);l.d>1e-6&&(r=[l.p,l.q])}return{rows:s,line:r}}let e=i.filter(s=>s.kind==="face"),t=i.filter(s=>s.kind==="edge"),n=[];return e.length&&n.push([`Total area (${e.length} faces)`,e.reduce((s,r)=>s+r.area,0),"\xB2"]),t.length&&n.push([`Total length (${t.length} edges)`,t.reduce((s,r)=>s+r.length,0)]),{rows:n}}function yu(i,e){let t=0,n=0,s=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let a=0;a<i.length;a+=3)for(let o=0;o<3;o++)s[o]=Math.min(s[o],i[a+o]),r[o]=Math.max(r[o],i[a+o]);for(let a=0;a<e.length;a+=3){let o=e[a]*3,l=e[a+1]*3,c=e[a+2]*3,u=i[o],h=i[o+1],p=i[o+2],m=i[l],f=i[l+1],v=i[l+2],g=i[c],d=i[c+1],E=i[c+2];t+=(u*(f*E-v*d)-h*(m*E-v*g)+p*(m*d-f*g))/6;let T=m-u,M=f-h,N=v-p,R=g-u,L=d-h,B=E-p;n+=Math.hypot(M*B-N*L,N*R-T*B,T*L-M*R)/2}return{volume:Math.abs(t),area:n,size:[0,1,2].map(a=>r[a]-s[a])}}var ct=z,zi=Math.PI,uc=30*zi/180;function l0(i,e){let t=e.length/3,n=i.length/3,s=new Float32Array(t*3),r=new Float32Array(t*3),a=Math.cos(35*zi/180);for(let d=0;d<t;d++){let E=e[3*d]*3,T=e[3*d+1]*3,M=e[3*d+2]*3,N=i[T]-i[E],R=i[T+1]-i[E+1],L=i[T+2]-i[E+2],B=i[M]-i[E],w=i[M+1]-i[E+1],S=i[M+2]-i[E+2],F=R*S-L*w,K=L*B-N*S,X=N*w-R*B,ie=Math.hypot(F,K,X)||1;s[3*d]=F,s[3*d+1]=K,s[3*d+2]=X,r[3*d]=F/ie,r[3*d+1]=K/ie,r[3*d+2]=X/ie}let o=new Uint32Array(n+1);for(let d=0;d<e.length;d++)o[e[d]+1]++;for(let d=0;d<n;d++)o[d+1]+=o[d];let l=o.slice(0,n),c=new Uint32Array(e.length);for(let d=0;d<e.length;d++)c[l[e[d]]++]=d;let u=new Uint32Array(e.length),h=[],p=[],m=new Float32Array(Math.max(9,n*3*1.5)|0),f=new Float32Array(m.length),v=0;for(let d=0;d<n;d++){h.length=0,p.length=0;let E=v;for(let T=o[d];T<o[d+1];T++){let M=c[T],N=M/3|0,R=0;for(;R<h.length;R++){let L=h[R];if(r[3*N]*r[3*L]+r[3*N+1]*r[3*L+1]+r[3*N+2]*r[3*L+2]>=a)break}R===h.length&&(h.push(N),p.push(0,0,0)),p[3*R]+=s[3*N],p[3*R+1]+=s[3*N+1],p[3*R+2]+=s[3*N+2],u[M]=E+R}if((v+h.length)*3>m.length){let T=M=>{let N=new Float32Array(M.length*2);return N.set(M),N};m=T(m),f=T(f)}for(let T=0;T<h.length;T++){let M=p[3*T],N=p[3*T+1],R=p[3*T+2],L=Math.hypot(M,N,R)||1,B=3*v++;m[B]=i[3*d],m[B+1]=i[3*d+1],m[B+2]=i[3*d+2],f[B]=M/L,f[B+1]=N/L,f[B+2]=R/L}}let g=new Qt;return g.setAttribute("position",new Xt(m.slice(0,3*v),3)),g.setAttribute("normal",new Xt(f.slice(0,3*v),3)),g.setIndex(new Xt(v>65535?u:Uint16Array.from(u),1)),g.computeBoundingSphere(),g}function Nr(i){return new ni().setPositions(i)}var Mu=new ni;function bu(i){return i._g?i._g:i._g=i.meshes.map(e=>{let t=e.edges?Nr(e.edges):null,n=()=>t||(t=(()=>{let s=new Qt;return s.setAttribute("position",new Xt(e.pos,3)),s.setIndex(new Xt(e.idx,1)),e.crease=new es(s,30).attributes.position.array,Nr(e.crease)})());return{geom:l0(e.pos,e.idx),edgesOf:n,soft:e.soft?Nr(e.soft):null}})}function Oa(i){if(i._faces)return i._faces;let e=i.idx.length/3,t=new Int32Array(e);if(i.faces)return i.faces.forEach((h,p)=>t.fill(p,h.t0,h.t0+h.n)),i._faces={list:i.faces,tri:t,cad:!0};let n=i.pos,s=i.idx,r=new Float32Array(e*3),a=new Float32Array(e);for(let h=0;h<e;h++){let p=s[3*h]*3,m=s[3*h+1]*3,f=s[3*h+2]*3,v=n[m]-n[p],g=n[m+1]-n[p+1],d=n[m+2]-n[p+2],E=n[f]-n[p],T=n[f+1]-n[p+1],M=n[f+2]-n[p+2],N=g*M-d*T,R=d*E-v*M,L=v*T-g*E,B=Math.hypot(N,R,L)||1;r[3*h]=N/B,r[3*h+1]=R/B,r[3*h+2]=L/B,a[h]=B/2}let o=new Map;for(let h=0;h<e;h++)for(let p=0;p<3;p++){let m=s[3*h+p],f=s[3*h+(p+1)%3],v=m<f?m*4294967296+f:f*4294967296+m,g=o.get(v);g?g.push(h):o.set(v,[h])}t.fill(-1);let l=[],c=Math.cos(30*zi/180),u=[];for(let h=0;h<e;h++){if(t[h]>=0)continue;let p=l.length,m=[],f=!0,v=0;for(t[h]=p,u.push(h);u.length;){let d=u.pop();m.push(d),v+=a[d],r[3*d]*r[3*h]+r[3*d+1]*r[3*h+1]+r[3*d+2]*r[3*h+2]<.99995&&(f=!1);for(let E=0;E<3;E++){let T=s[3*d+E],M=s[3*d+(E+1)%3],N=T<M?T*4294967296+M:M*4294967296+T;for(let R of o.get(N))t[R]<0&&r[3*d]*r[3*R]+r[3*d+1]*r[3*R+1]+r[3*d+2]*r[3*R+2]>=c&&(t[R]=p,u.push(R))}}let g=s[3*h]*3;l.push(f?{tris:Uint32Array.from(m),type:"p",size:v,v:[n[g],n[g+1],n[g+2],r[3*h],r[3*h+1],r[3*h+2]]}:{tris:Uint32Array.from(m),type:"o",size:v,v:[]})}return i._faces={list:l,tri:t,cad:!1}}function Su(i,e){if(i.tris)for(let t of i.tris)e(t);else for(let t=i.t0;t<i.t0+i.n;t++)e(t)}var wu={steel:["#a9aeb3",1,.3],stainless:["#c2c6ca",1,.25],aluminium:["#c4c8cd",.95,.42],aluminum:["#c4c8cd",.95,.42],anodized:[null,.6,.45],brass:["#c9a85a",1,.3],copper:["#c47a48",1,.3],chrome:["#d9dde0",1,.12],iron:["#6d7176",1,.5],plastic:[null,0,.55],rubber:[null,0,.9],pcb:[null,0,.42],glass:["#e8f0f4",0,.05]},c0=[[/bearing|\bballs?\b|\broller/i,"chrome"],[/magnet/i,"steel"],[/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i,"steel"],[/pcb|board|chip|connector|capacitor/i,"pcb"],[/copper|coil|wire/i,"copper"],[/brass/i,"brass"],[/rubber|o-?ring|tyre|tire|belt/i,"rubber"],[/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i,"plastic"],[/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i,"aluminium"]],h0=i=>wu[i.mat]||wu[(c0.find(e=>e[0].test(i.n.split(/[:,(]/)[0]))||[])[1]]||[null,.15,.5];function dc(i,e={}){At.enabled=!1;let t=new Ys({antialias:!0,stencil:!0,alpha:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxPixelRatio||2)),t.outputColorSpace=Dn,t.localClippingEnabled=!0;let n=t.domElement;n.tabIndex=0,n.style.display="block",n.style.width=n.style.height="100%",n.style.outline="none",n.style.touchAction="none",i.insertBefore(n,i.firstChild);let s=new Pi,r=new sn(30,1,.1,5e3),a=new xi(-1,1,1,-1,.1,5e3),o=r,l=new ss(16777215,5593696,.85*zi),c=new rs(16777215,.55*zi);s.add(l,c,c.target),t.shadowMap.type=zs,c.shadow.mapSize.set(2048,2048),c.shadow.bias=-4e-4,c.shadow.normalBias=.04;let u=new Mn(new ct(0,0,-1),1e9),h=new rn,p=new rn,m=new rn;s.add(h,p,m);let f=b=>new Li(Object.assign({metalness:.08,roughness:.72,side:ln,clippingPlanes:[u],polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},b)),v=()=>t.getPixelRatio(),g={value:0},d=b=>{let I=new ki(Object.assign({color:0,linewidth:1,transparent:!0,depthWrite:!1,clippingPlanes:[u]},b));return I.onBeforeCompile=U=>{U.uniforms.lineBias=g,U.vertexShader=`uniform float lineBias;
`+U.vertexShader.replace("vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );","vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 ); start.z += lineBias; end.z += lineBias;")},I},E=d({transparent:!1}),T=d({transparent:!1}),M=[E,T],N=f({color:3126106}),R=f({color:14696506,transparent:!0,opacity:.3,depthWrite:!1}),L=(b,I)=>new Nn({depthWrite:!1,depthTest:!1,colorWrite:!1,stencilWrite:!0,stencilFunc:Qi,side:b,clippingPlanes:[u],stencilFail:I,stencilZFail:I,stencilZPass:I}),B=L(Kt,Ar),w=L(Tn,Cr),S=new Jn(1,1),F=d({transparent:!1,depthWrite:!0,clippingPlanes:[]});M.push(F);let K=new yi(new ni,F);K.renderOrder=1e7,K.frustumCulled=!1,K.visible=!1,s.add(K);let X=new rn;s.add(X);let ie=(b,I)=>f({color:b,emissive:b,emissiveIntensity:.35,transparent:!0,opacity:I,depthWrite:!1,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),le=ie(15764480,.85),te=ie(16101441,.45),me=d({color:15227148,transparent:!1}),j=d({color:16097024,transparent:!1});M.push(me,j);let Z={edges:e.edges!==!1,photo:!1,ortho:!1,explode:0,axis:"off",normal:new ct(1,0,0),at:0,flip:!1,preset:-1},ce={target:new ct,dist:100,q:new bn,R:50},Pe=new jt,ut=new ct,rt=null,W=[],ve=null,Se=!0,Te=[-1,1],Ke=!1,$e={},Je=(b,I)=>($e[b]||[]).forEach(U=>U(I)),gt=()=>{Se=!0,Je("change")};function ot(){let b=getComputedStyle(i),I=(U,ee)=>b.getPropertyValue(U).trim()||ee;s.background=new ht(e.background||I("--cv-view","#dfe3e8")),E.color.set(I("--cv-edge","#2b3033")),T.color.set(I("--cv-soft-edge","#9aa3a8")),F.color.set(I("--cv-cut","#000000")),Se=!0}ot();let yt=null;function D(){let b=new Pi,I=new ts(100,32,16),U=I.attributes.position,ee=[];for(let ne=0;ne<U.count;ne++){let Ce=.5+.5*U.getZ(ne)/100;ee.push(.16+.5*Ce,.17+.5*Ce,.19+.52*Ce)}I.setAttribute("color",new Gt(ee,3)),b.add(new zt(I,new Nn({vertexColors:!0,side:Kt})));let Ae=(ne,Ce,De,qe,We,Qe)=>{let Be=new zt(new Jn(ne,Ce),new Nn({color:new ht(Qe,Qe,Qe),side:ln}));Be.position.set(De,qe,We),Be.lookAt(0,0,0),b.add(Be)};Ae(60,40,0,40,70,6),Ae(40,30,-70,-30,20,3),Ae(40,30,75,-20,10,2.5),Ae(80,20,0,60,-60,1.2);let Me=new Bi(t),ye=Me.fromScene(b,.035).texture;return Me.dispose(),ye}function qt(b){let[I,U,ee]=h0(b);return new ns({color:new ht(I||b.c).convertSRGBToLinear(),metalness:U,roughness:ee,clearcoat:U?0:.25,clearcoatRoughness:.4,transparent:b.a<1,opacity:b.a,depthWrite:b.a>=1,side:ln,clippingPlanes:[u],clipShadows:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function Xe(b){Z.photo=!!b,b&&!yt&&(yt=D()),t.toneMapping=b?Vs:Rn,t.toneMappingExposure=.85,t.outputColorSpace=b?on:Dn,t.shadowMap.enabled=b,s.environment=b?yt:null,c.castShadow=b,c.intensity=b?1.5:.55*zi,l.intensity=b?.25:.85*zi;for(let I of W)b&&!I.pm&&(I.pm=qt(I.p)),I.base=b?I.pm:I.sm,I.mat!==N&&(I.mat=I.base),I.mesh.material=I.mat,I.mesh.castShadow=I.mesh.receiveShadow=b&&I.p.a>=1,I.capMat.color.copy(I.capSrgb),b&&I.capMat.color.convertSRGBToLinear();s.traverse(I=>{I.material&&(I.material.needsUpdate=!0)}),Q(),et()}function et(){let b=i.clientWidth||1,I=i.clientHeight||1,U=b/I,ee=new ct(0,0,1).applyQuaternion(ce.q),Ae=ce.dist*Math.tan(uc/2),Me=ce.R;o=Z.ortho?a:r;let ye=Z.ortho?Math.max(ce.dist,4*Me):ce.dist;if(o.position.copy(ce.target).addScaledVector(ee,ye),o.quaternion.copy(ce.q),Z.ortho?Object.assign(a,{left:-Ae*U,right:Ae*U,top:Ae,bottom:-Ae,near:.01,far:ye+4*Me}):Object.assign(r,{aspect:U,near:ye>3.2*Me?ye-3*Me:Math.max(.05,ye/300),far:ye+4*Me}),o.updateProjectionMatrix(),o.updateMatrixWorld(),g.value=.004*Me,c.position.copy(o.position).addScaledVector(new ct().setFromMatrixColumn(o.matrixWorld,0),-.4*ye).addScaledVector(new ct().setFromMatrixColumn(o.matrixWorld,1),.6*ye),c.target.position.copy(ce.target),c.target.updateMatrixWorld(),Z.photo){let ne=c.shadow.camera;ne.left=ne.bottom=-1.3*Me,ne.right=ne.top=1.3*Me,ne.near=.1,ne.far=2*ye+6*Me,ne.updateProjectionMatrix()}gt()}let ze=()=>2*ce.dist*Math.tan(uc/2)/(i.clientHeight||1),xt=b=>new ct().setFromMatrixColumn(o.matrixWorld,b);function Ve(b,I){let U=ze();ce.target.addScaledVector(xt(0),-b*U).addScaledVector(xt(1),I*U),et()}function A(b,I,U){let ee=n.getBoundingClientRect(),Ae=(I??ee.left+ee.width/2)-ee.left-ee.width/2,Me=(U??ee.top+ee.height/2)-ee.top-ee.height/2,ye=Math.min(Math.max(ce.dist*b,ce.R*.01),ce.R*30),ne=1-ye/ce.dist,Ce=ze();ce.target.addScaledVector(xt(0),Ae*Ce*ne).addScaledVector(xt(1),-Me*Ce*ne),ce.dist=ye,et()}let _=[new ct(1,0,0),new ct(0,1,0),new ct(0,0,1)],G=new bn;function oe(b,I){ce.q.multiply(G.setFromAxisAngle(_[1],b)).multiply(G.setFromAxisAngle(_[0],I)).normalize(),et()}function he(b){ce.q.multiply(G.setFromAxisAngle(_[2],b)).normalize(),et()}function re(b,I,U){ce.q.setFromRotationMatrix(new Rt().makeBasis(b,I,U))}let Fe={front:[0,-1,0],back:[0,1,0],left:[-1,0,0],right:[1,0,0],top:[0,0,1],bottom:[0,0,-1],iso:[1,-1,1],"iso-back":[-1,1,1],"iso-left":[-1,-1,1],"iso-right":[1,1,1]};function Ee(b,I){let U=new ct(...b).normalize(),ee=new ct(...I||(Math.abs(U.z)>.99?[0,U.z>0?1:-1,0]:[0,0,1]));Math.abs(U.z)>.99&&!I&&ee.set(0,1,0);let Ae=new ct().crossVectors(ee,U).normalize();ee.crossVectors(U,Ae),re(Ae,ee,U)}function Ue(b,I){if(Array.isArray(b))Ee(b);else if(Fe[b])Ee(Fe[b]);else return!1;return I?et():_e(),!0}function vt(){let b=new Rt().makeRotationFromQuaternion(ce.q),I=(Me,ye)=>{let ne=-1;for(let Ce=0;Ce<3;Ce++)Ce!==ye&&(ne<0||Math.abs(Me.getComponent(Ce))>Math.abs(Me.getComponent(ne)))&&(ne=Ce);return[new ct().setComponent(ne,Me.getComponent(ne)<0?-1:1),ne]},[U,ee]=I(new ct().setFromMatrixColumn(b,2),-1),[Ae]=I(new ct().setFromMatrixColumn(b,1),ee);re(new ct().crossVectors(Ae,U),Ae,U),et()}function _e(){Pe.makeEmpty();for(let De of W)De.holder.visible&&Pe.expandByObject(De.holder);Pe.isEmpty()&&Pe.setFromObject(h),Pe.isEmpty()&&Pe.set(new ct(-50,-50,-50),new ct(50,50,50)),ce.target.copy(Pe.getCenter(new ct)),ce.R=Pe.getSize(new ct).length()/2||50;let b=(i.clientWidth||1)/(i.clientHeight||1),I=new Rt().makeRotationFromQuaternion(ce.q),U=new ct().setFromMatrixColumn(I,0),ee=new ct().setFromMatrixColumn(I,1),Ae=new ct().setFromMatrixColumn(I,2),Me=Math.tan(uc/2),ye=1.08,ne=new ct,Ce=0;for(let De=0;De<8;De++){ne.set(De&1?Pe.max.x:Pe.min.x,De&2?Pe.max.y:Pe.min.y,De&4?Pe.max.z:Pe.min.z).sub(ce.target);let qe=Math.max(Math.abs(ne.dot(ee)),Math.abs(ne.dot(U))/b)*ye;Ce=Math.max(Ce,Z.ortho?qe/Me:qe/Me+ne.dot(Ae))}ce.dist=Math.max(Ce,.001),et()}function Ne(b=!1){let I=u.normal.clone().negate(),U=new ct,ee=new ct;Math.abs(I.z)<.7?(ee.set(0,0,1),U.crossVectors(ee,I).normalize(),ee.crossVectors(I,U)):(ee.set(0,1,0),U.crossVectors(ee,I).normalize(),ee.crossVectors(I,U)),re(U,ee,I),Z.ortho=!0,b?_e():et()}function $(b,I,U){if(!I)return U.set(0,0,0);let ee=b.p.e;return Array.isArray(ee)?U.set(ee[0],ee[1],ee[2]).multiplyScalar(I):U.copy(b.center).sub(ut).multiplyScalar(1.2*I)}function fe(b,I){for(let ne of[h,p,m])for(;ne.children.length;)ne.remove(ne.children[0]);let U=new Map(W.map(ne=>[ne.p.n,ne.on]));W=[],ve=null,ge=[],tt=null,oi();let ee=bu(b),Ae={};b.parts.forEach((ne,Ce)=>{let De=ne.c+"|"+ne.a,qe=Ae[De]||(Ae[De]=f({color:ne.c,transparent:ne.a<1,opacity:ne.a,depthWrite:ne.a>=1})),We=new rn,Qe=new rn,Be=ee[ne.m],Le=b.meshes[ne.m].pos;if(ne.x){Qe.matrixAutoUpdate=!1,Qe.matrix.set(...ne.x);let J=Le,de=ne.x;Le=new Float32Array(J.length);for(let ke=0;ke<J.length;ke+=3){let Ye=J[ke],lt=J[ke+1],Lt=J[ke+2];Le[ke]=de[0]*Ye+de[1]*lt+de[2]*Lt+de[3],Le[ke+1]=de[4]*Ye+de[5]*lt+de[6]*Lt+de[7],Le[ke+2]=de[8]*Ye+de[9]*lt+de[10]*Lt+de[11]}}let Ze=Z.photo?qt(ne):null,dt=Ze||qe,mt=new zt(Be.geom,dt);mt.renderOrder=ne.a<1?2:0,mt.castShadow=mt.receiveShadow=Z.photo&&ne.a>=1;let ft=new yi(Mu,E),Ct=Be.soft?new yi(Be.soft,T):null;ft.frustumCulled=!1,ft.renderOrder=1,Ct&&(Ct.frustumCulled=!1,Ct.renderOrder=1);let Vt=new zt(Be.geom,B),Yt=new zt(Be.geom,w),vn=(ne.t?Ce+b.parts.length:Ce)*3;Vt.renderOrder=vn+1,Yt.renderOrder=vn+2;let Sn=new ht(ne.c).multiplyScalar(.92),x=new Nn({color:Sn.clone(),transparent:ne.a<1,opacity:ne.a<1?.3:1,depthWrite:ne.a>=1,stencilWrite:!0,stencilRef:0,stencilFunc:Rr,stencilFail:hs,stencilZFail:hs,stencilZPass:hs,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,side:ln,toneMapped:!1});Z.photo&&x.color.convertSRGBToLinear();let C=new zt(S,x);C.renderOrder=vn+3,C.onAfterRender=J=>J.clearStencil(),C.frustumCulled=!1,Qe.add(mt,ft,Vt,Yt),Ct&&Qe.add(Ct),We.add(Qe),h.add(We),p.add(C);let V=new ct(1/0,1/0,1/0),ae=new ct(-1/0,-1/0,-1/0);for(let J=0;J<Le.length;J+=3)V.min(new ct(Le[J],Le[J+1],Le[J+2])),ae.max(new ct(Le[J],Le[J+1],Le[J+2]));W.push({k:Ce,p:ne,g:Be,holder:We,inner:Qe,mesh:mt,line:ft,soft:Ct,sb:Vt,sf:Yt,cap:C,capMat:x,capSrgb:Sn,mat:dt,base:dt,sm:qe,pm:Ze,world:Le,idx:b.meshes[ne.m].idx,src:b.meshes[ne.m],center:V.clone().add(ae).multiplyScalar(.5),lo:V,hi:ae,off:new ct,on:I&&U.has(ne.n)?U.get(ne.n):ne.o!==0})}),h.updateMatrixWorld(!0);let Me=new jt;for(let ne of W)Me.expandByPoint(ne.lo),Me.expandByPoint(ne.hi);Me.isEmpty()&&Me.set(new ct(-1,-1,-1),new ct(1,1,1)),Me.getCenter(ut);let ye=Me.getSize(new ct).length()||100;S.dispose(),S=new Jn(ye*3,ye*3);for(let ne of W)ne.cap.geometry=S;rt=b,b._tris=b.parts.reduce((ne,Ce)=>ne+(b.meshes[Ce.m]?.idx.length||0)/3,0),I?Q():(Z.axis="off",Z.preset=-1,Z.explode=0,Q(),Ue("iso")),Je("load",b)}function Q(){let b=Z.axis!=="off";for(let U of W)$(U,Z.explode,U.off),U.holder.position.copy(U.off),U.holder.visible=U.on,U.line.visible=Z.edges&&!Z.photo&&U.p.a>=1,U.line.visible&&U.line.geometry===Mu&&(U.line.geometry=U.g.edgesOf()),U.soft&&(U.soft.visible=U.line.visible),U.sb.visible=U.sf.visible=b,U.cap.visible=b&&U.on;(ge.some(U=>!W[U.k]?.on)||tt&&!W[tt.k]?.on)&&(ge=ge.filter(U=>W[U.k]?.on),tt&&!W[tt.k]?.on&&(tt=null),oi(),Je("selection",ge));let I=new Map(W.map(U=>[U.p.n,U.on]));for(let U of m.children)U.visible=I.has(U.userData.n)?I.get(U.userData.n):!0;if(!b)u.normal.set(0,0,-1),u.constant=1e9,K.visible=!1;else{h.updateMatrixWorld(!0);let U=new jt().setFromObject(h),ee=Z.normal,Ae=1/0,Me=-1/0;for(let qe=0;qe<8;qe++){let We=ee.x*(qe&1?U.max.x:U.min.x)+ee.y*(qe&2?U.max.y:U.min.y)+ee.z*(qe&4?U.max.z:U.min.z);Ae=Math.min(Ae,We),Me=Math.max(Me,We)}Te=[Ae-.5,Me+.5];let ye=Math.min(Math.max(Z.at,Te[0]),Te[1]),ne=Z.flip?-1:1;u.normal.copy(ee).multiplyScalar(ne),u.constant=-ne*ye;let Ce=ee.clone().multiplyScalar(ye),De=Ce.clone().add(u.normal);for(let qe of W)qe.cap.position.copy(Ce),qe.cap.lookAt(De);cancelAnimationFrame(He),He=requestAnimationFrame(()=>it(ye))}gt()}let He=0,we=new Float32Array(0);function it(b){let I=Z.normal,U=I.x,ee=I.y,Ae=I.z,Me=new Float32Array(65536),ye=0,ne=(Ce,De,qe,We,Qe,Be)=>{let Le=We/(We-Qe);Me[ye++]=Ce[De]+(Ce[qe]-Ce[De])*Le+Be.x,Me[ye++]=Ce[De+1]+(Ce[qe+1]-Ce[De+1])*Le+Be.y,Me[ye++]=Ce[De+2]+(Ce[qe+2]-Ce[De+2])*Le+Be.z};for(let Ce of W){if(!Ce.on)continue;let De=Ce.world,qe=Ce.idx,We=Ce.off,Qe=b-(We.x*U+We.y*ee+We.z*Ae);for(let Be=0;Be<qe.length;Be+=3){let Le=qe[Be]*3,Ze=qe[Be+1]*3,dt=qe[Be+2]*3,mt=De[Le]*U+De[Le+1]*ee+De[Le+2]*Ae-Qe,ft=De[Ze]*U+De[Ze+1]*ee+De[Ze+2]*Ae-Qe,Ct=De[dt]*U+De[dt+1]*ee+De[dt+2]*Ae-Qe,Vt=mt>0,Yt=ft>0,vn=Ct>0;if(!(Vt===Yt&&Yt===vn)){if(ye+9>Me.length){let Sn=new Float32Array(Me.length*2);Sn.set(Me),Me=Sn}Vt!==Yt&&ne(De,Le,Ze,mt,ft,We),Yt!==vn&&ne(De,Ze,dt,ft,Ct,We),vn!==Vt&&ne(De,dt,Le,Ct,mt,We)}}}K.geometry.dispose(),K.geometry=Nr(Me.slice(0,ye)),K.visible=Z.axis!=="off"&&ye>0,we=Me.subarray(0,ye),Se=!0}function P(b){if(!b||b.axis==="off"){Z.axis="off",Z.preset=-1,Q();return}b.normal?(Z.normal.set(...b.normal).normalize(),Z.axis="n"):(Z.axis=b.axis,Z.normal.copy(_["xyz".indexOf(b.axis)])),Z.at=b.at??0,Z.preset=b.preset??-1,Z.flip=b.flip??Z.normal.z>.9,Q(),b.face!==!1&&Ne(!0)}function ue(b){let I=rt?.views?.[b];if(!I)return!1;let U=rt.out===-1?-1:1;if(I.normal)P({normal:I.normal,at:I.at||0,flip:I.flip,preset:b});else if(I.k==="c")P({normal:[0,0,1],at:I.z,flip:U>=0,preset:b});else{let ee=(I.deg??90)*zi/180;P({normal:[Math.sin(ee),-Math.cos(ee),0],at:0,flip:U<=0,preset:b})}return!0}let H=new os;function se(b,I){let U=n.getBoundingClientRect();H.setFromCamera({x:(b-U.left)/U.width*2-1,y:-(I-U.top)/U.height*2+1},o);let ee=W.filter(ne=>ne.on),Ae=H.intersectObjects(ee.map(ne=>ne.mesh),!1).filter(ne=>u.distanceToPoint(ne.point)>=-1e-6),Me=ne=>ee.find(Ce=>Ce.mesh===ne.object),ye=Ae.find(ne=>Me(ne).p.a>=1)||Ae[0];return ye?{h:ye,it:Me(ye)}:null}function Re(b){typeof b=="string"&&(b=W.find(I=>I.p.n===b)||null),typeof b=="number"&&(b=W[b]||null),In(b?[{k:b.k,kind:"part"}]:[])}let ge=[],tt=null,Pt=[],Ot=(b,I)=>b&&I&&b.k===I.k&&b.kind===I.kind&&b.i===I.i&&(b.kind!=="point"||b.p.every((U,ee)=>Math.abs(U-I.p[ee])<1e-6)),wt=b=>{if(b._segs)return b._segs;let I=b.edges||b.crease||new Float32Array(0),U=b.soft||new Float32Array(0),ee=new Float32Array(I.length+U.length);return ee.set(I),ee.set(U,I.length),b._segs=ee},gn=(b,I)=>{let U=b.edgeInfo;if(!U)return-1;let ee=0,Ae=U.length-1;for(;ee<Ae;){let Me=ee+Ae+1>>1;U[Me].t0<=I?ee=Me:Ae=Me-1}return ee},Zt=new Rt,kt=new ct,Kn=new ct;function $t(b,I){let U=se(b,I);if(!U)return null;let ee=U.it,Ae=ee.src,Me=n.getBoundingClientRect(),ye=b-Me.left,ne=I-Me.top,Ce=U.h.face&&U.h.face.normal.clone().transformDirection(ee.mesh.matrixWorld).dot(H.ray.direction)>0;if(Z.axis!=="off"&&Ce)return{k:ee.k,kind:"part",cut:!0};let De=wt(Ae),qe=ee.mesh.matrixWorld,We=U.h.distance+.01*ce.R;Zt.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(qe);let Qe=(ft,Ct)=>(kt.set(De[ft],De[ft+1],De[ft+2]).applyMatrix4(Zt),Ct[0]=(kt.x+1)/2*Me.width,Ct[1]=(1-kt.y)/2*Me.height,kt.z<=1),Be=ft=>(Kn.set(De[ft],De[ft+1],De[ft+2]).applyMatrix4(qe),Kn.distanceTo(H.ray.origin)<=We&&u.distanceToPoint(Kn)>=-1e-6),Le={d:5,s:-1,end:null},Ze=[0,0],dt=[0,0];if(Ae.edgeInfo){for(let ft of Ae.edgeInfo)for(let Ct of[ft.t0*6,(ft.t0+ft.n)*6-3]){if(!Qe(Ct,Ze))continue;let Vt=Math.hypot(Ze[0]-ye,Ze[1]-ne);Vt<7&&(!Le.end||Vt<Le.dEnd)&&Be(Ct)&&(Kn.set(De[Ct],De[Ct+1],De[Ct+2]).applyMatrix4(qe),Le.end=Kn.toArray().map(Yt=>+Yt.toFixed(5)),Le.dEnd=Vt)}if(Le.end)return{k:ee.k,kind:"point",p:Le.end};for(let ft=0;ft<De.length;ft+=6){if(!Qe(ft,Ze)||!Qe(ft+3,dt))continue;let Ct=dt[0]-Ze[0],Vt=dt[1]-Ze[1],Yt=Ct*Ct+Vt*Vt,vn=Yt?Math.max(0,Math.min(1,((ye-Ze[0])*Ct+(ne-Ze[1])*Vt)/Yt)):0,Sn=Math.hypot(Ze[0]+vn*Ct-ye,Ze[1]+vn*Vt-ne);Sn<Le.d&&(Be(ft)||Be(ft+3))&&(Le={d:Sn,s:ft/6})}if(Le.s>=0)return{k:ee.k,kind:"edge",i:gn(Ae,Le.s)}}let mt=Oa(Ae);return{k:ee.k,kind:"face",i:mt.tri[U.h.faceIndex]}}function Mi(b){let I=W[b.k];if(!I)return null;let U=I.src,ee=I.mesh.matrixWorld,Ae=I.p.n,Me=(Be,Le=0)=>new ct(Be[Le],Be[Le+1],Be[Le+2]).applyMatrix4(ee),ye=(Be,Le)=>new ct(Be[Le],Be[Le+1],Be[Le+2]).transformDirection(ee),ne=(Be,Le)=>{let Ze=new Float32Array(Le.length*3);return Le.forEach((dt,mt)=>{kt.set(Be[3*dt],Be[3*dt+1],Be[3*dt+2]).applyMatrix4(ee),Ze[3*mt]=kt.x,Ze[3*mt+1]=kt.y,Ze[3*mt+2]=kt.z}),Ze};if(b.kind==="point")return{kind:"point",name:Ae,p:new ct(...b.p)};if(b.kind==="part"){let Be=U.pos,Le=new Float32Array(Be.length);for(let Ze=0;Ze<Be.length;Ze+=3)kt.set(Be[Ze],Be[Ze+1],Be[Ze+2]).applyMatrix4(ee),Le[Ze]=kt.x,Le[Ze+1]=kt.y,Le[Ze+2]=kt.z;return{kind:"part",name:Ae,...yu(Le,U.idx),pts:Le}}if(b.kind==="face"){let Be=Oa(U).list[b.i];if(!Be)return null;let Le=new Set;Su(Be,mt=>{Le.add(U.idx[3*mt]),Le.add(U.idx[3*mt+1]),Le.add(U.idx[3*mt+2])});let Ze=Be.v,dt={kind:"face",name:Ae,type:Be.type,area:Be.size,pts:ne(U.pos,[...Le])};return Be.type==="p"?Object.assign(dt,{o:Me(Ze),n:ye(Ze,3)}):Be.type==="c"?Object.assign(dt,{o:Me(Ze),d:ye(Ze,3),r:Ze[6],inner:!!Ze[7]}):Be.type==="k"?Object.assign(dt,{o:Me(Ze),d:ye(Ze,3),half:Ze[6],inner:!!Ze[7]}):Be.type==="s"?Object.assign(dt,{o:Me(Ze),r:Ze[3],inner:!!Ze[4]}):Be.type==="t"&&Object.assign(dt,{o:Me(Ze),d:ye(Ze,3),R:Ze[6],r:Ze[7]}),dt}let Ce=U.edgeInfo?.[b.i];if(!Ce)return null;let De=wt(U),qe=[];for(let Be=Ce.t0;Be<Ce.t0+Ce.n;Be++)qe.push(2*Be,2*Be+1);let We=Ce.v,Qe={kind:"edge",name:Ae,type:Ce.type,length:Ce.size,pts:ne(De,qe)};return Ce.type==="l"?Object.assign(Qe,{a:Me(We),b:Me(We,3)}):Ce.type==="c"&&Object.assign(Qe,{o:Me(We),d:ye(We,3),r:We[6]}),Qe}function zn(b,I){let U=W[b.k];if(!U||!U.on)return null;if(b.kind==="part"){let ee=new zt(U.g.geom,I?te:le);return ee.renderOrder=5,[U,ee]}if(b.kind==="face"){let ee=Oa(U.src).list[b.i];if(!ee)return null;let Ae=U.g.geom,Me=Ae.index.array,ye=ee.tris?ee.tris.length:ee.n,ne=new Uint32Array(ye*3),Ce=0;Su(ee,We=>{ne[Ce++]=Me[3*We],ne[Ce++]=Me[3*We+1],ne[Ce++]=Me[3*We+2]});let De=new Qt;De.setAttribute("position",Ae.attributes.position),De.setAttribute("normal",Ae.attributes.normal),De.setIndex(new Xt(ne,1));let qe=new zt(De,I?te:le);return qe.renderOrder=5,qe.userData.own=!0,[U,qe]}if(b.kind==="edge"){let ee=U.src.edgeInfo?.[b.i];if(!ee)return null;let Ae=new yi(Nr(wt(U.src).slice(ee.t0*6,(ee.t0+ee.n)*6)),I?j:me);return Ae.renderOrder=6,Ae.frustumCulled=!1,Ae.userData.own=!0,[U,Ae]}return null}function oi(){for(let b of Pt)if(b.parent?.remove(b),b.userData.own){let I=b.geometry;I.index&&(I.deleteAttribute("position"),I.deleteAttribute("normal")),I.dispose()}Pt.length=0;for(let[b,I]of[...ge.map(U=>[U,!1]),...tt&&!ge.some(U=>Ot(U,tt))?[[tt,!0]]:[]]){let U=zn(b,I);U&&(U[0].inner.add(U[1]),Pt.push(U[1]))}ve=ge.length===1&&ge[0].kind==="part"?W[ge[0].k]:null,Se=!0}function In(b){ge=b.filter(U=>W[U.k]),oi(),Je("selection",ge);let I=ge.length?W[ge[ge.length-1].k]:null;Je("select",I?{name:I.p.n,group:I.p.g,index:I.k}:null)}function ai(b){if(!b)return;let I=ge.findIndex(U=>Ot(U,b));In(I>=0?ge.filter((U,ee)=>ee!==I):[...ge,b])}function Vn(b){Ot(b,tt)||!b&&!tt||(tt=b,oi(),Je("hover",b))}let bi=b=>{let I=n.getBoundingClientRect(),U=b.clone().project(o);return[(U.x+1)/2*I.width,(1-U.y)/2*I.height]};function Vi(b,I,U){let ee=n.getBoundingClientRect(),Ae=b-ee.left,Me=I-ee.top,ye=se(b,I),ne=null,Ce=!1,De=!1;if(Z.axis!=="off"&&ye){let qe=H.ray.intersectPlane(u,new ct);qe&&qe.distanceTo(H.ray.origin)<ye.h.distance-1e-6&&ye.h.face.normal.clone().transformDirection(ye.h.object.matrixWorld).dot(H.ray.direction)>0&&(ne=qe,Ce=!0)}if(!ne&&ye&&(ne=ye.h.point.clone()),!ne)return null;if(!U){let qe=10,We=null,Qe=12*ze(),Be=dt=>{let[mt,ft]=bi(dt),Ct=Math.hypot(mt-Ae,ft-Me);Ct<qe&&(qe=Ct,We=dt)};if(ye&&!Ce){let dt=ye.h.object.geometry.attributes.position,mt=ye.h.face;for(let ft of[mt.a,mt.b,mt.c])Be(new ct().fromBufferAttribute(dt,ft).applyMatrix4(ye.h.object.matrixWorld))}let Le=K.visible&&we.length?we:null,Ze=(dt,mt)=>dt.set(Le[3*mt],Le[3*mt+1],Le[3*mt+2]);if(Le)for(let dt=0;dt<Le.length/3;dt++){let mt=Ze(new ct,dt);mt.distanceTo(ne)<Qe&&Be(mt)}if(!We&&Le){let dt=Qe,mt=new ct,ft=new ct,Ct=new ct,Vt=new ct;for(let Yt=0;Yt+1<Le.length/3;Yt+=2){Ze(mt,Yt),Ze(ft,Yt+1),Vt.subVectors(ft,mt);let vn=Math.max(0,Math.min(1,Vt.lengthSq()?Ct.subVectors(ne,mt).dot(Vt)/Vt.lengthSq():0));Ct.copy(mt).addScaledVector(Vt,vn);let Sn=Ct.distanceTo(ne);Sn<dt&&(dt=Sn,We=Ct.clone())}}We&&(ne=We.clone(),De=!0)}return{p:ne,part:ye?ye.it.p.n:"",onCut:Ce,snapped:De}}function $s(b){for(;m.children.length;)m.remove(m.children[0]);for(let We of W)We.mat=We.base,We.mesh.material=We.base;if(!b)return Se=!0,null;let I=We=>We.h||JSON.stringify([We.m,We.x,We.c]),U=We=>{let Qe={};return We.map(Be=>{let Le=Be.g+"/"+Be.n;return Qe[Le]=(Qe[Le]||0)+1,[Le+"#"+Qe[Le],Be]})},ee=U(rt.parts),Ae=U(b.parts),Me=new Map(ee.map(([We,Qe])=>[Qe,We])),ye=new Map(Ae),ne=new Map(ee),Ce=0,De=0;for(let We of W){let Qe=ye.get(Me.get(We.p));(!Qe||I(Qe)!==I(We.p)||!We.p.h&&b.meshes[Qe.m]?.pos.length!==rt.meshes[We.p.m].pos.length)&&(We.mat=N,We.mesh.material=N,Ce++)}let qe=bu(b);for(let[We,Qe]of Ae){let Be=ne.get(We);if(Be&&I(Be)===I(Qe)&&(Qe.h||b.meshes[Qe.m].pos.length===rt.meshes[Be.m].pos.length))continue;De++;let Le=new rn,Ze=new rn;Qe.x&&(Ze.matrixAutoUpdate=!1,Ze.matrix.set(...Qe.x));let dt=new zt(qe[Qe.m].geom,R);dt.renderOrder=3,Ze.add(dt),Le.add(Ze),Le.userData.n=Qe.n,m.add(Le)}return Q(),{added:Ce,removed:De}}let Hi=(b,I)=>{let U=n.getBoundingClientRect(),ee=Math.max(28,.08*Math.min(U.width,U.height));return b-U.left<ee||U.right-b<ee||I-U.top<ee||U.bottom-I<ee},Gi=(b,I)=>{let U=n.getBoundingClientRect();return Math.atan2(I-U.top-U.height/2,b-U.left-U.width/2)},xn=b=>Math.atan2(Math.sin(b),Math.cos(b)),Wt=new Map,y=null,O=0,q=0,Y=0,k=0,xe=null,be=0,Oe=()=>(rt?._tris||0)>(e.hoverLimit??1e7);function Ge(b,I){xe=[b,I],!(be||e.hover===!1)&&(be=requestAnimationFrame(()=>{be=0,!(!xe||Wt.size||Oe())&&Vn($t(...xe))}))}let st=e.rim!==!1;n.addEventListener("contextmenu",b=>b.preventDefault()),n.addEventListener("pointerdown",b=>{b.preventDefault(),n.focus({preventScroll:!0});try{n.setPointerCapture(b.pointerId)}catch{}if(Wt.set(b.pointerId,{x:b.clientX,y:b.clientY}),O=0,k=b.button,Wt.size===1)y=b.button===1||b.shiftKey||b.button===2&&(b.ctrlKey||b.metaKey)?"pan":b.altKey||st&&Hi(b.clientX,b.clientY)?"roll":"orbit";else{y="pinch";let I=[...Wt.values()];q=Math.hypot(I[0].x-I[1].x,I[0].y-I[1].y),Y=Math.atan2(I[1].y-I[0].y,I[1].x-I[0].x)}i.classList.toggle("cv-rolling",y==="roll")}),n.addEventListener("pointermove",b=>{let I=Wt.get(b.pointerId);if(!I){Wt.size||(st&&i.classList.toggle("cv-rim",Hi(b.clientX,b.clientY)),b.pointerType==="mouse"&&Ge(b.clientX,b.clientY));return}let U=b.clientX-I.x,ee=b.clientY-I.y,Ae=Gi(I.x,I.y);if(I.x=b.clientX,I.y=b.clientY,O+=Math.abs(U)+Math.abs(ee),y==="orbit")oe(-U*.0075,-ee*.0075);else if(y==="roll")he(xn(Gi(I.x,I.y)-Ae));else if(y==="pan")Ve(U,ee);else if(y==="pinch"&&Wt.size>=2){let Me=[...Wt.values()],ye=Math.hypot(Me[0].x-Me[1].x,Me[0].y-Me[1].y),ne=Math.atan2(Me[1].y-Me[0].y,Me[1].x-Me[0].x);he(xn(ne-Y)),Y=ne,Ve(U/2,ee/2),q>0&&ye>0&&A(q/ye,(Me[0].x+Me[1].x)/2,(Me[0].y+Me[1].y)/2),q=ye}}),n.addEventListener("pointerleave",()=>{Wt.size||i.classList.remove("cv-rim"),xe=null,Vn(null)});let at=b=>{if(!Wt.has(b.pointerId))return;let I=Wt.size===1&&O<6&&b.type==="pointerup";Wt.delete(b.pointerId);try{n.releasePointerCapture(b.pointerId)}catch{}y=Wt.size===1?"orbit":null,i.classList.remove("cv-rolling"),I&&k===2?Je("menu",{x:b.clientX,y:b.clientY}):I&&k===0&&Je("tap",{x:b.clientX,y:b.clientY,shift:b.shiftKey,ctrl:b.ctrlKey||b.metaKey})};n.addEventListener("pointerup",at),n.addEventListener("pointercancel",at),n.addEventListener("lostpointercapture",at),n.addEventListener("wheel",b=>{if(e.wheel==="ctrl"&&!b.ctrlKey&&!b.metaKey)return;b.preventDefault();let I=b.deltaY*(b.deltaMode===1?16:b.deltaMode===2?120:1);A(Math.exp(Math.max(-150,Math.min(150,I))*(b.ctrlKey?.012:.0016)),b.clientX,b.clientY)},{passive:!1}),n.addEventListener("dblclick",()=>{Z.axis!=="off"&&(Z.flip=!Z.flip,Q(),Ne())});let je=new Map([[E,1.1],[T,1],[F,1.8],[me,3],[j,2.5]]),Mt=()=>{let b=i.clientWidth,I=i.clientHeight;if(!b||!I)return;t.setSize(b,I,!1);let U=t.getDrawingBufferSize(new bt);for(let ee of M)ee.resolution.copy(U),ee.linewidth=(je.get(ee)||1)*v();et()},Et=new ResizeObserver(Mt);Et.observe(i),function b(){Ke||(requestAnimationFrame(b),Se&&(Se=!1,t.render(s,o),Je("frame")))}(),Mt();let Dt=b=>+b.toFixed(4);function Bt(){return{q:ce.q.toArray().map(Dt),t:ce.target.toArray().map(Dt),d:Dt(ce.dist),o:Z.ortho?1:0,e:Z.edges?1:0,ph:Z.photo?1:0,x:Dt(Z.explode),s:Z.axis==="off"?null:{n:Z.normal.toArray().map(Dt),at:Dt(Z.at),f:Z.flip?1:0,p:Z.preset},hide:W.filter(b=>!b.on).map(b=>b.k)}}function Tt(b){if(b){if(b.q&&ce.q.fromArray(b.q).normalize(),b.t&&ce.target.fromArray(b.t),b.d&&(ce.dist=b.d),b.o!==void 0&&(Z.ortho=!!b.o),b.e!==void 0&&(Z.edges=!!b.e),b.x!==void 0&&(Z.explode=b.x),b.hide){let I=new Set(b.hide);for(let U of W)U.on=!I.has(U.k)}b.s?(Z.normal.fromArray(b.s.n),Z.axis="n",Z.at=b.s.at,Z.flip=!!b.s.f,Z.preset=b.s.p??-1):b.s===null&&(Z.axis="off"),b.ph!==void 0&&!!b.ph!==Z.photo&&Xe(!!b.ph),Q(),et()}}return{THREE:ac,renderer:t,scene:s,canvas:n,host:i,get camera(){return o},get model(){return rt},get items(){return W},state:Z,cam:ce,clip:u,cutLines:K,get cutRange(){return Te},edgeMat:E,load(b,I={}){fe(b,!!I.keepView)},view:Ue,fit:_e,snap:vt,turn:oe,roll:he,pan:Ve,zoom:A,faceCut:Ne,section:P,preset:ue,place:et,setExplode(b){Z.explode=+b||0,Q()},setEdges(b){Z.edges=!!b,Q()},setPhoto:Xe,setOrtho(b){Z.ortho=!!b,et()},setCut(b){Z.at=b,Z.preset=-1,Q()},flipCut(){Z.flip=!Z.flip,Q()},show(b,I=!0){let U=new Set([].concat(b));for(let ee of W)(U.has(ee.p.n)||U.has(ee.k))&&(ee.on=I);Q()},showAll(){for(let b of W)b.on=!0;Q()},only(b){let I=new Set([].concat(b));for(let U of W)U.on=I.has(U.p.n)||I.has(U.k);Q()},refresh:Q,select:Re,hitAt:se,pointAt:Vi,pickAt:$t,toScreen:bi,perPixel:ze,compare:$s,getState:Bt,setState:Tt,theme:ot,get picked(){return ve},get selection(){return ge},setSelection:In,toggle:ai,hover:Vn,entity:Mi,marks:Pt,facesOf:Oa,clearSelection(){In([])},on(b,I){return($e[b]||($e[b]=[])).push(I),()=>{$e[b]=$e[b].filter(U=>U!==I)}},redraw(){Se=!0},renderNow(){t.render(s,o)},dispose(){Ke=!0,Et.disconnect(),t.dispose(),n.remove()}}}async function Fr(i,e={}){let t=i.THREE,{renderer:n,scene:s}=i,r=e.style||"light",a=n.getContext(),o=Math.min(8192,a.getParameter(a.MAX_RENDERBUFFER_SIZE),a.getParameter(a.MAX_TEXTURE_SIZE)),l=i.host.clientWidth||800,c=i.host.clientHeight||600,u=e.scale||2,h=Math.round((e.width||l)*u),p=Math.round((e.height||c)*u),m=Math.min(1,o/h,o/p,Math.sqrt(4e7/(h*p)));if(m<1){if(e.ortho)throw new Error(`${h} x ${p} px is more than this browser renders (${o} px a side)`);h=Math.floor(h*m),p=Math.floor(p*m),u*=m}let f=e.ink??Math.max(1,.9*u),v=Math.cos((e.crease??28)*Math.PI/180),g=e.background??"#ffffff",d=g==="transparent",E=i.camera,T={l:E.left,r:E.right,t:E.top,b:E.bottom,a:E.aspect};if(e.ortho){let $=t.Vector3,fe=e.ortho,Q=new $(...fe.center),He=new $(...fe.look).normalize(),we=new $(...fe.up).normalize(),it=h/2/fe.pxPerUnit,P=p/2/fe.pxPerUnit,ue=new t.Box3;for(let ge of i.items)ge.holder.visible&&ue.expandByObject(ge.holder);let H=ue.isEmpty()?1e3:ue.getSize(new $).length()+Q.distanceTo(ue.getCenter(new $)),se=2*H+10;E=new t.OrthographicCamera(-it,it,P,-P,.1,2*se+2*H),E.position.copy(Q).addScaledVector(He,-se),E.up.copy(we),E.lookAt(Q),E.updateProjectionMatrix(),E.updateMatrixWorld();let Re=s.children.find(ge=>ge.isDirectionalLight);Re&&(Re.position.copy(E.position).addScaledVector(new $().setFromMatrixColumn(E.matrixWorld,0),-.4*se).addScaledVector(new $().setFromMatrixColumn(E.matrixWorld,1),.6*se),Re.target.position.copy(Q),Re.target.updateMatrixWorld())}else{if(E.isOrthographicCamera){let $=(E.top-E.bottom)/2;E.left=-$*h/p,E.right=$*h/p}else E.aspect=h/p;E.updateProjectionMatrix()}let M=i.items,N=[],R=$=>{$&&$.visible&&($.visible=!1,N.push($))};for(let $ of M)R($.line),R($.soft);for(let $ of i.marks||[])R($);R(i.cutLines);let L=s.background,B=n.toneMapping,w=n.outputColorSpace,S=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0}),F=($,fe,Q)=>{let He=M.map(ue=>ue.mesh.material),we=M.map(ue=>ue.cap.material),it=M.map(ue=>ue.mesh.visible);M.forEach((ue,H)=>{let se=$(ue,H);se?ue.mesh.material=se:ue.mesh.visible=!1,ue.cap.material=fe(ue,H)}),s.background=new t.Color(Q),n.toneMapping=t.NoToneMapping,n.setRenderTarget(S),n.clear(),n.render(s,E);let P=new Uint8Array(h*p*4);return n.readRenderTargetPixels(S,0,0,h,p,P),n.setRenderTarget(null),M.forEach((ue,H)=>{ue.mesh.material=He[H],ue.cap.material=we[H],ue.mesh.visible=it[H]}),P},K={clippingPlanes:[i.clip],side:t.DoubleSide},X=($,fe)=>{let Q=$.capMat.clone();return Q.color=new t.Color(fe),Q.transparent=!1,Q.opacity=1,Q.toneMapped=!1,Q},ie=[],le=$=>(ie.push($),$),te={},j=performance.now(),Z=$=>{let fe=performance.now();te[$]=Math.round(fe-j),j=fe},ce=F(($,fe)=>$.p.a<1?null:le(new t.MeshBasicMaterial({color:fe+1,toneMapped:!1,...K})),($,fe)=>le(X($,8388608|fe+1)),0),Pe=i.clip.normal.clone().transformDirection(E.matrixWorldInverse),ut=new t.Color(Pe.x*.5+.5,Pe.y*.5+.5,Pe.z*.5+.5),rt=F($=>$.p.a<1?null:le(new t.MeshNormalMaterial(K)),$=>le(X($,ut)),0);S.dispose();let W=null;try{let $=new t.WebGLRenderTarget(h,p,{stencilBuffer:!0,depthBuffer:!0,type:t.FloatType}),fe=P=>{let ue=P.capMat,H=new t.MeshDepthMaterial({side:t.DoubleSide});for(let se of["stencilWrite","stencilRef","stencilFunc","stencilFail","stencilZFail","stencilZPass","polygonOffset","polygonOffsetFactor","polygonOffsetUnits"])H[se]=ue[se];return le(H)},Q=M.map(P=>P.mesh.material),He=M.map(P=>P.cap.material),we=M.map(P=>P.mesh.visible);M.forEach(P=>{P.p.a<1?P.mesh.visible=!1:P.mesh.material=le(new t.MeshDepthMaterial(K)),P.cap.material=fe(P)}),s.background=new t.Color(0),n.setRenderTarget($),n.clear(),n.render(s,E);let it=new Float32Array(h*p*4);n.readRenderTargetPixels($,0,0,h,p,it),n.setRenderTarget(null),M.forEach((P,ue)=>{P.mesh.material=Q[ue],P.cap.material=He[ue],P.mesh.visible=we[ue]}),$.dispose(),W=it}catch{W=null}Z("id, normal and depth passes");let ve=document.createElement("canvas");ve.width=h,ve.height=p;let Se=ve.getContext("2d",{willReadFrequently:!0});if(s.background=new t.Color(d?"#ffffff":g),n.toneMapping=B,r==="lines")Se.fillStyle=d?"#ffffff":g,Se.fillRect(0,0,h,p);else{let $=M.map(we=>we.mesh.material),fe=M.map(we=>we.cap.material);r==="light"&&M.forEach(we=>{let it=new t.Color(we.p.c).lerp(new t.Color(1,1,1),.72);we.mesh.material=le(new t.MeshStandardMaterial({color:it,roughness:.9,metalness:0,transparent:we.p.a<1,opacity:we.p.a,depthWrite:we.p.a>=1,...K,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),we.cap.material=le(X(we,"#ffffff"))});let Q=n.getPixelRatio(),He=n.getSize(new t.Vector2);n.setPixelRatio(1),n.setSize(h,p,!1),n.render(s,E),Se.drawImage(n.domElement,0,0),n.setPixelRatio(Q),n.setSize(He.x,He.y,!1),M.forEach((we,it)=>{we.mesh.material=$[it],we.cap.material=fe[it]})}for(let $ of ie)$.dispose();s.background=L,n.toneMapping=B,n.outputColorSpace=w;for(let $ of N)$.visible=!0;e.ortho?i.place():(Object.assign(E,{left:T.l,right:T.r,top:T.t,bottom:T.b}),T.a&&(E.aspect=T.a),E.updateProjectionMatrix()),i.redraw(),Z("shading");let Te=Se.getImageData(0,0,h,p),Ke=Te.data,$e=h*p,Je=new Int32Array($e),gt=new Float32Array($e),ot=new Float32Array($e),yt=new Float32Array($e);for(let $=0;$<p;$++)for(let fe=0;fe<h;fe++){let Q=((p-1-$)*h+fe)*4,He=$*h+fe;Je[He]=ce[Q]<<16|ce[Q+1]<<8|ce[Q+2],gt[He]=rt[Q]/127.5-1,ot[He]=rt[Q+1]/127.5-1,yt[He]=rt[Q+2]/127.5-1}u0(Je,h,p);let D=new Uint8Array($e),qt=($,fe)=>Je[$]!==Je[fe]||Je[$]&&gt[$]*gt[fe]+ot[$]*ot[fe]+yt[$]*yt[fe]<v,Xe=null,et=0;if(W){Xe=new Float32Array($e);let $=E.near,fe=E.far,Q=E.isOrthographicCamera;for(let He=0;He<p;He++)for(let we=0;we<h;we++){let it=1-W[((p-1-He)*h+we)*4];Xe[He*h+we]=Q?$+it*(fe-$):$*fe/(fe-it*(fe-$))}et=(e.stepPx??1)*(Q?(E.top-E.bottom)/p:2*Math.tan(E.fov*Math.PI/360)/p)}let ze=($,fe,Q,He)=>{if(!Xe||!Je[$]||!Je[fe]||!Je[Q]||!Je[He])return;let we=E.isOrthographicCamera?et:et*Xe[fe],it=Xe[fe]-Xe[$],P=Xe[Q]-Xe[fe],ue=Xe[He]-Xe[Q];Math.abs(P)>we&&Math.abs(P-it)>we&&Math.abs(P-ue)>we&&(D[P>0?fe:Q]=1)};for(let $=0;$<p;$++)for(let fe=0;fe<h;fe++){let Q=$*h+fe;fe+1<h&&qt(Q,Q+1)&&(D[Q]=1),$+1<p&&qt(Q,Q+h)&&(D[Q]=1),fe>0&&fe+2<h&&ze(Q-1,Q,Q+1,Q+2),$>0&&$+2<p&&ze(Q-h,Q,Q+h,Q+2*h)}let xt=f0(D,h,p,f),Ve=e.hatch??r!=="shaded",A=Math.max(5,7*u),_=Math.max(.6,.45*u),G=d0(e.inkColor||"#1a1a1a"),oe=r==="shaded"?.6:1;for(let $=0;$<$e;$++){let fe=$*4,Q=xt[$]/255*oe,He=Je[$];if(Ve&&He&8388608){let we=He&65535,it=$%h,P=$/h|0,ue=(we%2?it+P:it-P+1e6)+we*2.3*u,H=Math.abs((ue%A+A)%A-A/2);Q=Math.max(Q,Math.min(1,Math.max(0,_-(A/2-H)+.5))*.55)}if(Q>0)for(let we=0;we<3;we++)Ke[fe+we]=Ke[fe+we]*(1-Q)+G[we]*Q;d&&(Ke[fe+3]=He||xt[$]?255:0)}Se.putImageData(Te,0,0),Z("ink");let he=E.isOrthographicCamera,re=he?p/(E.top-E.bottom):null;E.updateMatrixWorld();let Fe=$=>new t.Vector3().setFromMatrixColumn(E.matrixWorld,$).normalize(),Ee=Fe(2).negate(),Ue=E.position.clone(),vt=e.ortho?new t.Vector3(...e.ortho.center):i.cam?.target||Ue;Ue.addScaledVector(Ee,vt.clone().sub(Ue).dot(Ee));let _e={right:Fe(0).toArray(),up:Fe(1).toArray(),look:Ee.toArray(),centre:Ue.toArray()};(e.scaleBar??!0)&&he&&p0(Se,h,p,re,u,i.model?.units||"mm"),e.label&&(Se.font=`${Math.round(12*u)}px system-ui, sans-serif`,Se.fillStyle="#333",Se.fillText(e.label,14*u,22*u));let Ne=await new Promise($=>ve.toBlob($,"image/png"));return Z("png"),{blob:Ne,width:h,height:p,pxPerUnit:re,frame:_e,canvas:ve,ids:e.ids?Je:void 0,timing:te}}function u0(i,e,t){for(let n=0;n<2;n++){let s=[];for(let r=1;r<t-1;r++)for(let a=1;a<e-1;a++){let o=r*e+a,l=i[o],c=i[o-1],u=i[o+1],h=i[o-e],p=i[o+e];if(!((c===l)+(u===l)+(h===l)+(p===l)>1)){for(let m of[c,u,h,p])if(m!==l&&(c===m)+(u===m)+(h===m)+(p===m)>=3){s.push(o,m);break}}}if(!s.length)break;for(let r=0;r<s.length;r+=2)i[s[r]]=s[r+1]}}function d0(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function f0(i,e,t,n){let s=Math.max(0,Math.ceil(n/2)-1),r=new Uint8Array(e*t);if(s===0)for(let o=0;o<i.length;o++)r[o]=i[o]?255:0;else{let o=new Uint8Array(e*t);for(let l=0;l<t;l++){let c=-1e9,u=l*e;for(let h=0;h<e;h++)i[u+h]?c=h:h-c<=s&&(o[u+h]=1);c=1e9;for(let h=e-1;h>=0;h--)i[u+h]?(c=h,o[u+h]=1):c-h<=s&&(o[u+h]=1)}for(let l=0;l<e;l++){let c=-1e9;for(let u=0;u<t;u++){let h=u*e+l;o[h]&&(c=u),u-c<=s&&(r[h]=255)}c=1e9;for(let u=t-1;u>=0;u--){let h=u*e+l;o[h]&&(c=u),c-u<=s&&(r[h]=255)}}}let a=new Uint8Array(e*t);for(let o=1;o<t-1;o++)for(let l=1;l<e-1;l++){let c=o*e+l;if(r[c]){a[c]=255;continue}let u=r[c-1]+r[c+1]+r[c-e]+r[c+e]+(r[c-e-1]+r[c-e+1]+r[c+e-1]+r[c+e+1])/2;a[c]=Math.min(255,u/4)}return a}function p0(i,e,t,n,s,r){let a=e*.18/n,o=10**Math.floor(Math.log10(a)),l=[1,2,5,10].map(m=>m*o).filter(m=>m<=a).pop()||o,c=l*n,u=16*s,h=t-16*s,p=Math.max(1,1.5*s);i.fillStyle="#1a1a1a",i.fillRect(u,h-p,c,p);for(let m of[0,.5,1])i.fillRect(u+m*c-(m===1?p:0),h-(m===.5?4:7)*s,p,(m===.5?4:7)*s);i.font=`${Math.round(11*s)}px system-ui, sans-serif`,i.textBaseline="bottom",i.fillText(`${+l.toPrecision(3)} ${r}`,u,h-9*s)}var Or=new TextDecoder;async function m0(i){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Ba(i,e){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i))return i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength);if(typeof Blob<"u"&&i instanceof Blob)return i.arrayBuffer();let t=await fetch(i,{cache:"no-cache"});if(!t.ok)throw new Error(`${i}: ${t.status} ${t.statusText}`);if(!e||!t.body)return t.arrayBuffer();let n=+t.headers.get("content-length")||0,s=[],r=t.body.getReader(),a=0;for(;;){let{done:c,value:u}=await r.read();if(c)break;s.push(u),a+=u.length,e(a,n)}let o=new Uint8Array(a),l=0;for(let c of s)o.set(c,l),l+=c.length;return o.buffer}async function ka(i,e=""){let t=new Uint8Array(i);t[0]===31&&t[1]===139&&(i=await m0(i),t=new Uint8Array(i));let n=Or.decode(t.subarray(0,5));if(n.startsWith("CVZ1"))return{kind:"model",model:g0(i)};if(Au(i)||/^solid/i.test(n)&&/\.stl$/i.test(e))return{kind:"model",model:Tu(i,e)};let s=Or.decode(t.subarray(0,64)).trimStart()[0];if(s==="{"||s==="["){let r=JSON.parse(Or.decode(t));return Array.isArray(r)||r.models?{kind:"index",index:Array.isArray(r)?{models:r}:r}:{kind:"model",model:x0(r)}}if(/^solid/i.test(n))return{kind:"model",model:Tu(i,e)};throw new Error(`${e||"file"}: not a model the viewer reads (.cvz, .json, .stl)`)}function g0(i){let e=new DataView(i),t=e.getUint32(4,!0),n=JSON.parse(Or.decode(new Uint8Array(i,8,t))),s=8+t+(4-t%4)%4,r=(l,c)=>l?new c(i,s+l[0],l[1]/c.BYTES_PER_ELEMENT):null,a=(l,c)=>{let u=new Float32Array(l.length),h=[0,1,2].map(p=>(c[p+3]-c[p])/65535);for(let p=0;p<l.length;p+=3)for(let m=0;m<3;m++)u[p+m]=c[m]+l[p+m]*h[m];return u},o=n.meshes.map(l=>{let c=r(l.i,l.w===2?Uint16Array:Uint32Array);return{pos:a(r(l.p,Uint16Array),l.bb),idx:c instanceof Uint32Array?c.slice():Uint32Array.from(c),edges:l.e?a(r(l.e,Uint16Array),l.bb):null,soft:l.s?a(r(l.s,Uint16Array),l.bb):null,faces:l.f?Eu(l.f):null,edgeInfo:l.g?Eu(l.g):null}});return fc(n,o)}function Eu(i){let e=0;return i.map(([t,n,s,...r])=>{let a={t0:e,n:t,type:n,size:s,v:r};return e+=t,a})}function x0(i){let e=s=>{let r=atob(s),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a.buffer},t=i.meshes.map(s=>({pos:new Float32Array(e(s.p)),idx:s.w===2?Uint32Array.from(new Uint16Array(e(s.i))):new Uint32Array(e(s.i)),edges:null,soft:null})),n=i.parts.map(s=>({...s,e:typeof s.e=="number"&&s.e?[0,0,8*s.e]:s.e}));return fc({...i,parts:n},t)}function fc(i,e){return{title:i.title||"",units:i.units||"mm",note:i.note||"",time:i.time||"",v:i.v,views:i.views||[],meta:i.meta||{},out:i.out,meshes:e,parts:i.parts.map((t,n)=>({n:t.n||`part ${n+1}`,g:t.g||"",c:t.c||"#a8adb3",a:t.a??1,m:t.m??n,x:t.x||null,e:t.e||null,h:t.h||"",mat:t.mat||"",o:t.o,t:t.t}))}}function Au(i){return i.byteLength<84?!1:84+new DataView(i).getUint32(80,!0)*50===i.byteLength}function Tu(i,e){let t;if(Au(i)){let o=new DataView(i),l=o.getUint32(80,!0);t=new Float32Array(l*9);for(let c=0;c<l;c++)for(let u=0;u<9;u++)t[c*9+u]=o.getFloat32(84+c*50+12+u*4,!0)}else{let o=[...Or.decode(i).matchAll(/vertex\s+(\S+)\s+(\S+)\s+(\S+)/g)].flatMap(l=>[+l[1],+l[2],+l[3]]);t=Float32Array.from(o)}let n=new Map,s=[],r=new Uint32Array(t.length/3);for(let o=0;o<t.length;o+=3){let l=t[o]+","+t[o+1]+","+t[o+2],c=n.get(l);c===void 0&&(c=s.length/3,n.set(l,c),s.push(t[o],t[o+1],t[o+2])),r[o/3]=c}let a=e.replace(/\.[^.]+$/,"").split("/").pop()||"mesh";return fc({title:a,parts:[{n:a,c:"#a8adb3"}]},[{pos:Float32Array.from(s),idx:r,edges:null,soft:null}])}var v0=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),pe=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))r!=null&&r!==!1&&(s==="text"?n.textContent=r:s.startsWith("on")?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...t.filter(s=>s!=null&&s!==!1)),n},It=(i,e,t={})=>pe("button",{type:"button","data-tip":e||null,"aria-label":t.label||(i&&i.trim()?null:e?e.split(":")[0]:null),text:i,...t}),kn=(i,e)=>i&&i.setAttribute("aria-pressed",e?"true":"false"),pc={eye:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',shut:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.6-4.5 7-4.5S15 8 15 8s-2.6 4.5-7 4.5S1 8 1 8z" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/><path d="M2.5 13.5l11-11" stroke="currentColor" stroke-width="1.4"/></svg>',fit:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',cut:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 13.5L13.5 2.5V13.5Z" fill="currentColor" opacity=".55"/></svg>',shot:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h3l1.2-2h3.6L11 5h3v8H2z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',help:'<svg viewBox="0 0 16 16" aria-hidden="true"><text x="8" y="12.2" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor" font-family="system-ui">?</text></svg>',tip:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7H7l-3 3v-3H2z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'},Br=(i,e,t={})=>{let n=It("",e,{class:"cv-ib",...t});return n.innerHTML=pc[i],n},_0=[["View",[["Shift+1 \u2026 6","front, back, left, right, top, bottom"],["Shift+7 or I","isometric"],["F","fit everything"],["N","look straight at the selected face"],["S","square up to the nearest straight-on view"],["P","parallel / perspective"],["Shift+Z / Z","zoom in / out (also + \u2212)"],["\u2190 \u2192 \u2191 \u2193","turn 15\xB0 (Shift: 90\xB0)"],[", .","spin about the page axis"]]],["Select and measure",[["click","add a face, edge or corner; click it again to take it out"],["Space","clear the selection (Esc too)"],["M","measure between two points, snapped to corners and the section outline"],["right-click","hide, show only, section here, look at"]]],["Parts",[["H","hide the selected parts"],["O","show only the selected parts"],["A","show all parts"]]],["Section",[["Alt+X Y Z","section across X, Y or Z; again flips it"],["Alt+0","no section"],["1 \u2026 9","the file's section presets"]]],["Display",[["E","edges"],["G","photo rendering"],["C","colour what changed since the version before"],["[ ]","older / newer version"]]],["Other",[["K","snapshot to sketch on"],["Shift+K","send the view to the sketchpad"],["?","this list"]]]],y0="Right-drag or left-drag turns (no fixed up, as in CAD). Middle-drag, Shift-drag or Ctrl + right-drag pans. The wheel zooms at the pointer. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Two fingers pinch, pan and twist. Drop a .cvz or .stl file on the view to open it.",M0=[["Isometric","iso","Shift+7"],["Front","front","Shift+1"],["Back","back","Shift+2"],["Left","left","Shift+3"],["Right","right","Shift+4"],["Top","top","Shift+5"],["Bottom","bottom","Shift+6"]],Cu={Digit1:"front",Digit2:"back",Digit3:"left",Digit4:"right",Digit5:"top",Digit6:"bottom",Digit7:"iso"},b0=15e5;function mc(i,e={}){let t=e.ui||"full",n=t!=="none";i.classList.add("cv","cv-"+t);let s=pe("div",{class:"cv-view"}),r=pe("div",{class:"cv-msg hb-loading",role:"status"},pe("span",{class:"cv-spin","aria-hidden":"true"}),pe("span",{text:"Loading\u2026"})),a=pe("div",{class:"cv-rimband","aria-hidden":"true"}),o=x=>{let C=document.createElementNS("http://www.w3.org/2000/svg","svg");return C.setAttribute("class",x),C.setAttribute("aria-hidden","true"),C},l=o("cv-triad");l.setAttribute("viewBox","-42 -42 84 84");let c=o("cv-mline"),u=pe("div",{class:"cv-mlabel",hidden:!0}),h=pe("div",{class:"cv-measure",hidden:!0,"aria-live":"polite"}),p=pe("pre",{class:"cv-err",hidden:!0,"data-tip":"Click to close",onclick:()=>{p.hidden=!0}}),m=pe("div",{class:"cv-banner",hidden:!0,role:"status"});s.append(r,a,l,c,u,h,m,p);let f=dc(s,{wheel:e.wheel,edges:e.edges,rim:t==="full",hover:n&&e.hover!==!1}),v=null,g=null,d=null,E=null,T=!1,M=!1,N=0,R=e.title||"",L=[],B=new Map,w={},S,F,K,X,ie,le,te,me,j,Z,ce,Pe=pe("div",{class:"cv-tools",role:"toolbar","aria-label":"View tools"}),ut=pe("div",{class:"cv-corner"});if(t==="full"){S=pe("h1",{text:R||" "}),F=pe("div",{class:"cv-tabs",role:"group","aria-label":"Model",hidden:!0}),X=pe("select",{"aria-label":"Version","data-tip":"Pick a version: the view, the section and the hidden parts stay as they are"}),ie=It("\u2039","Older version",{label:"Older version","data-key":"[",onclick:()=>Le(-1)}),le=It("\u203A","Newer version",{label:"Newer version","data-key":"]",onclick:()=>Le(1)}),K=pe("div",{class:"cv-ver",role:"group","aria-label":"Versions",hidden:!0},ie,X,le),te=It("Changes","Colour what changed since the version before: new or altered parts green, what they replaced red",{"data-key":"C","aria-pressed":"false",hidden:!0}),w.parts=It("\u2630","Parts list",{class:"cv-partsbtn",label:"Parts list","aria-pressed":"false"}),me=pe("div",{class:"cv-stamp"});let x=pe("header",{class:"cv-bar cv-head"},w.parts,S,F,K,te,me);Z=pe("div",{class:"cv-tree",role:"tree","aria-label":"Parts"}),ce=pe("input",{type:"search",placeholder:"Find a part","aria-label":"Find a part",class:"cv-find",hidden:!0}),w.showAll=It("Show all","Show every part",{"data-key":"A"}),w.expand=It("Expand","Open every level of the tree (click again to close them)"),j=pe("aside",{class:"cv-side","aria-label":"Parts"},pe("div",{class:"cv-sidehead"},pe("b",{text:"Parts"}),w.expand,w.showAll),ce,Z),i.append(x,pe("main",{class:"cv-main"},j,s))}else i.append(s);n&&s.append(Pe,ut);let rt=pe("div",{class:"cv-tip",role:"tooltip",hidden:!0});i.append(rt);let W=(()=>{try{return localStorage.getItem("cadview.tips")!=="0"}catch{return!0}})(),ve=0,Se=null;function Te(x,C,V,ae){if(!x)return;rt.textContent="",rt.append(pe("span",{text:x})),C&&rt.append(pe("kbd",{text:C})),rt.hidden=!1;let J=i.getBoundingClientRect(),de=rt.offsetWidth,ke=rt.offsetHeight;rt.style.left=Math.max(4,Math.min(V-J.left+12,J.width-de-4))+"px",rt.style.top=(ae-J.top+20+ke>J.height?ae-J.top-ke-10:ae-J.top+20)+"px"}let Ke=()=>{clearTimeout(ve),rt.hidden=!0,Se=null};i.addEventListener("pointerover",x=>{let C=x.target.closest?.("[data-tip]");!C||C===Se||!i.contains(C)||(Ke(),W&&(Se=C,ve=setTimeout(()=>{Se===C&&Te(C.dataset.tip,C.dataset.key,x.clientX,x.clientY)},450)))}),i.addEventListener("pointerout",x=>{Se&&!Se.contains(x.relatedTarget)&&Ke()}),i.addEventListener("pointerdown",Ke,!0);let $e=null;f.canvas.addEventListener("pointermove",x=>{x.buttons||!W||!n||x.pointerType!=="mouse"||($e=[x.clientX,x.clientY],clearTimeout(ve),Se||(rt.hidden=!0),ve=setTimeout(()=>{let C=f.pickAt(...$e);C&&!Se&&Te(Je(C),"",...$e)},650))}),f.canvas.addEventListener("pointerleave",()=>{Se||Ke()});function Je(x){let C=f.entity(x);if(!C)return"";let V=f.items[x.k],J=C.kind==="face"&&(C.type==="c"||C.type==="s")||C.kind==="edge"&&C.type==="c"?` \u2300${Zt(2*C.r)}`:C.kind==="edge"?` ${Zt(C.length)} ${kt()}`:"",de=f.selection.some(ke=>ke.k===x.k&&ke.kind===x.kind&&ke.i===x.i);return`${V.label||V.p.n} \xB7 ${x.cut?"cut face":Fa(C)}${J} \xB7 ${de?"click to deselect":"click to select"}`}let gt=null,ot=null,yt=()=>{gt&&(gt.pop.hidden=!0,kn(gt.b,!1),gt=null)},D=()=>{ot?.remove(),ot=null};function qt(x,C,V,ae){let J=It(x+" \u25BE",C,{"data-key":V||null,"aria-haspopup":"true","aria-pressed":"false",class:"cv-mb"}),de=pe("div",{class:"cv-pop",hidden:!0,role:"menu"});ae(de);let ke=pe("div",{class:"cv-menu"},J,de);return J.onclick=()=>{let Ye=gt?.pop===de;yt(),Ye||(de.hidden=!1,kn(J,!0),gt={pop:de,b:J},je())},ke}let Xe=(x,C,V,ae={})=>pe("button",{type:"button",role:"menuitem",class:"cv-mi",onclick:V,...ae},pe("span",{text:x}),C?pe("kbd",{text:C}):null),et=(x,C,V)=>{let ae=Xe(x,C,V,{role:"menuitemcheckbox","aria-checked":"false"});return ae.prepend(pe("i",{class:"ck","aria-hidden":"true"})),ae},ze,xt,Ve,A,_,G,oe,he,re,Fe,Ee,Ue,vt;t==="full"?(Pe.append(qt("View","Standard views, fit, projection","",x=>{for(let[C,V,ae]of M0)x.append(Xe(C,ae,()=>{yt(),f.section(null),f.view(V)}));x.append(pe("hr"),Xe("Fit everything","F",()=>{yt(),f.fit()}),Xe("Look at the selected face","N",()=>{yt(),bi()}),Xe("Square up","S",()=>{yt(),f.snap()}),pe("hr"),re=et("Parallel projection","P",()=>f.setOrtho(!f.state.ortho)))})),Pe.append(Ue=qt("Section","Cut the model open along a plane","Alt+X Y Z",x=>{ze=pe("div",{class:"cv-seg",role:"group","aria-label":"Section plane"});for(let C of["off","x","y","z"])ze.append(It(C==="off"?"Off":C.toUpperCase(),C==="off"?"No section":`Section across ${C.toUpperCase()}; press again to flip which side stays`,{"data-key":C==="off"?"Alt+0":"Alt+"+C.toUpperCase(),"data-ax":C,"aria-pressed":"false",onclick:()=>ft(C)}));xt=pe("input",{type:"range",min:0,max:1,step:.001,value:.5,"aria-label":"Section position","data-tip":"Move the plane. Double-click: back to 0",oninput:()=>{let[C,V]=f.cutRange;f.setCut(C+(V-C)*+xt.value)},ondblclick:()=>f.setCut(0)}),Ve=pe("input",{type:"number",step:"any",class:"cv-num","aria-label":"Section position","data-tip":"Where the plane is along its normal, in the model's units",onchange:()=>f.setCut(+Ve.value||0)}),Ee=Xe("Through the selected face","",()=>{yt(),$s()}),A=pe("div",{class:"cv-presets"}),x.append(ze,pe("label",{class:"cv-sl"},xt,Ve),pe("div",{class:"cv-row"},It("Flip","Keep the other side",{onclick:()=>{f.flipCut(),f.faceCut()}}),It("Look at the cut","Square on to the cut face, in parallel projection",{onclick:()=>f.faceCut()})),Ee,A)})),Pe.append(vt=qt("Display","Edges, photo rendering, explode","",x=>{oe=et("Edges","E",()=>f.setEdges(!f.state.edges)),he=et("Photo rendering","G",()=>f.setPhoto(!f.state.photo)),_=pe("input",{type:"range",min:0,max:1,step:.01,value:0,"aria-label":"Explode",oninput:()=>f.setExplode(+_.value)}),G=pe("output",{text:"0%"}),Fe=et("Show changes","C",()=>dt()),Fe.hidden=!0,x.append(oe,he,Fe,pe("label",{class:"cv-sl","data-tip":"Move the parts apart"},"Explode ",_,G))})),w.measure=It("Measure","Measure between two points, snapped to corners and to the section outline. Selecting faces and edges measures them too.",{"data-key":"M","aria-pressed":"false",onclick:()=>ai()}),w.shot=It("Snapshot","A picture of this view to sketch on: light shading, inked outlines, to scale in parallel views",{"data-key":"K","aria-pressed":"false",onclick:()=>Ot()}),Pe.append(w.measure,w.shot)):t==="min"&&(w.fit=Br("fit","Back to the starting view",{onclick:()=>{f.section(null),ne(e.view||"iso")}}),w.sec=Br("cut","Section on / off",{"aria-pressed":"false",onclick:()=>f.state.axis==="off"?f.model?.views?.length?f.preset(0):f.section({axis:"x"}):(f.section(null),ne(e.view||"iso"))}),w.shot=Br("shot","Snapshot to download",{"aria-pressed":"false",onclick:()=>Ot()}),Pe.append(w.fit,w.sec,w.shot)),n&&(w.tips=Br("tip","Hover tips on / off",{"aria-pressed":String(W),onclick:()=>{W=!W,kn(w.tips,W);try{localStorage.setItem("cadview.tips",W?"1":"0")}catch{}Ke()}}),w.keys=Br("help","Mouse and keyboard shortcuts",{"data-key":"?","aria-pressed":"false",onclick:()=>Ne()}),ut.append(w.tips,w.keys)),document.addEventListener("pointerdown",x=>{gt&&!gt.pop.parentNode.contains(x.target)&&yt(),ot&&!ot.contains(x.target)&&D()},!0);let _e=pe("div",{class:"cv-keys",hidden:!0,role:"dialog","aria-label":"Shortcuts"},pe("div",{class:"cv-khead"},pe("b",{text:"Mouse and keys"}),It("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Ne(!1)})),pe("p",{text:y0}),..._0.map(([x,C])=>pe("section",{},pe("h3",{text:x}),pe("div",{class:"cv-kgrid"},...C.flatMap(([V,ae])=>[pe("kbd",{text:V}),pe("span",{text:ae})])))));s.append(_e);function Ne(x=_e.hidden){_e.hidden=!x,kn(w.keys,x)}let $=pe("div",{class:"cv-shot",hidden:!0,role:"dialog","aria-label":"Snapshot"}),fe=(x,C,V)=>pe("div",{class:"cv-seg",role:"radiogroup","aria-label":x},...C.map(([ae,J])=>It(J,`${x}: ${J}`,{"data-v":ae,"aria-pressed":ae===V?"true":"false",onclick:de=>{for(let ke of de.target.parentNode.children)kn(ke,ke===de.target)}}))),Q=fe("Style",[["light","Light"],["lines","Lines"],["shaded","Shaded"]],"light"),He=fe("Size",[["1","1\xD7"],["2","2\xD7"],["3","3\xD7"],["4","4\xD7"]],"3"),we=fe("Background",[["#ffffff","White"],["transparent","None"]],"#ffffff"),it=pe("input",{type:"checkbox",checked:!0}),P=It("Download PNG","Save the picture"),ue=It("Copy","Copy the picture to the clipboard"),H=pe("div",{class:"cv-note"}),se=It("Send to sketchpad","Open this picture in the sketchpad as a new sheet to draw on; a parallel view keeps its scale, so the strokes read back in mm",{"data-key":"\u21E7K",class:"cv-primary",hidden:!e.sketchpad});$.append(pe("div",{class:"cv-khead"},pe("b",{text:"Snapshot to sketch on"}),It("\u2715","Close",{label:"Close",class:"cv-x",onclick:()=>Ot(!1)})),pe("div",{class:"cv-row"},pe("span",{text:"Style"}),Q),pe("div",{class:"cv-row"},pe("span",{text:"Size"}),He),pe("div",{class:"cv-row"},pe("span",{text:"Background"}),we),pe("label",{class:"cv-row","data-tip":"To scale: the panel says how many pixels make a millimetre"},it,pe("span",{text:"Parallel projection, with a scale bar"})),pe("div",{class:"cv-row"},P,ue,se),H),s.append($);let Re=x=>[...x.children].find(C=>C.getAttribute("aria-pressed")==="true")?.dataset.v;async function ge(){let x=f.state.ortho;it.checked&&!x&&f.setOrtho(!0),H.textContent="Rendering\u2026";try{let C=await Fr(f,{style:Re(Q),scale:+Re(He),background:Re(we)});return H.textContent=`${C.width} \xD7 ${C.height} px`+(C.pxPerUnit?` \xB7 ${C.pxPerUnit.toFixed(2)} px per ${kt()}`:""),C}finally{!x&&it.checked&&f.setOrtho(!1)}}let tt=()=>`${(R||"model").replace(/[^\w.-]+/g,"_")}_${new Date().toISOString().slice(0,16).replace(/[-:T]/g,"")}.png`;P.onclick=async()=>{let x=await ge(),C=pe("a",{href:URL.createObjectURL(x.blob),download:tt()});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),5e3)},ue.onclick=async()=>{try{let x=await ge();await navigator.clipboard.write([new ClipboardItem({"image/png":x.blob})]),H.textContent+=" \xB7 copied"}catch(x){H.textContent="Copy is not allowed here: use Download. ("+x.message+")"}};async function Pt(){if(!(!e.sketchpad||!f.model)){$.hidden&&Ot(!0);try{let x=await ge(),C=x.frame,V=(dn,za)=>dn[0]*za[0]+dn[1]*za[1]+dn[2]*za[2],ae=new Uint8Array(await x.blob.arrayBuffer()),J="";for(let dn=0;dn<ae.length;dn+=32768)J+=String.fromCharCode.apply(null,ae.subarray(dn,dn+32768));let ke={source:"cadview",name:[R||"model",d?.v?"v"+d.v:"",new Date().toTimeString().slice(0,8).replace(/:/g,"")].filter(Boolean).join("_").replace(/[^\w.-]+/g,"_"),view:"cadview",image_png_b64:btoa(J),width_px:x.width,height_px:x.height,to_scale:!!x.pxPerUnit,px_per_mm:x.pxPerUnit||null,right:C.right,up:C.up,look:C.look,center_uv_mm:[V(C.centre,C.right),V(C.centre,C.up)],plane_point_mm:C.centre,units:kt(),model:R||"",version:d?.v??null,version_name:(g?.versions||[]).find(dn=>dn.v===d?.v)?.name||"",hidden:f.items.filter(dn=>!dn.on).map(dn=>dn.p.n),section:f.state.axis&&f.state.axis!=="off"?f.state.axis:null};H.textContent="Sending to the sketchpad\u2026";let Ye=await fetch(e.sketchpad.replace(/\/$/,"")+"/api/underlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ke)}),lt=await Ye.json().catch(()=>({}));if(!Ye.ok||!lt.ok)throw new Error(lt.error||"the sketchpad answered "+Ye.status);let Lt=new URL(lt.open||"/",e.sketchpad).href;H.textContent=`Sent as ${lt.view||"a new sheet"}: ${x.width} \xD7 ${x.height} px`+(x.pxPerUnit?`, ${x.pxPerUnit.toFixed(2)} px per ${kt()} (to scale). `:", perspective: for orientation only. "),H.append(pe("a",{href:Lt,target:"sketchpad",text:"Open the sketchpad"}))}catch(x){H.textContent=/fetch|network|load failed/i.test(x.message)?`The sketchpad is not running at ${e.sketchpad}. Start it (its shots server), or use Download PNG.`:"Not sent: "+x.message}}}se.onclick=Pt;function Ot(x=$.hidden){$.hidden=!x,kn(w.shot,x),H.textContent=""}let wt=[["X","#e5484d"],["Y","#30a46c"],["Z","#3e63dd"]];function gn(){let x=f.cam.q.clone().invert(),C=[[1,0,0],[0,1,0],[0,0,1]].map((V,ae)=>({v:new f.THREE.Vector3(...V).applyQuaternion(x),k:ae})).sort((V,ae)=>V.v.z-ae.v.z);l.innerHTML=C.map(({v:V,k:ae})=>`<line x1="0" y1="0" x2="${(26*V.x).toFixed(1)}" y2="${(-26*V.y).toFixed(1)}" stroke="${wt[ae][1]}" stroke-width="2.4" stroke-linecap="round"/><text x="${(34*V.x).toFixed(1)}" y="${(-34*V.y+3.5).toFixed(1)}" fill="${wt[ae][1]}">${wt[ae][0]}</text>`).join("")}let Zt=x=>(Math.abs(x)<5e-7?0:x).toFixed(Math.abs(x)>=1e3?1:2),kt=()=>f.model?.units||"mm",Kn=(x,C)=>C==="\xB0"?"\xB0":C==="\xB2"?" "+kt()+"\xB2":C==="\xB3"?" "+kt()+"\xB3":C===""?/^(x|y|z|Δ)/.test(x)?" "+kt():"":" "+kt(),$t=null,Mi=([x,C,V])=>pe("div",{class:"cv-mr"+(/^(Distance|Minimum|Diameter|Area|Angle|Length|Volume|Total|Centre)/.test(x)?" key":"")},pe("span",{text:x}),pe("b",{text:typeof C=="number"?Zt(C)+Kn(x,V):C+(V===""?" "+kt():"")}));function zn(){let x=[],C=f.selection;if($t=null,M){if(x.push(pe("div",{class:"cv-mh"},pe("b",{text:"Point to point"}),It("\u2715","Leave point-to-point measuring",{label:"Leave point-to-point measuring",class:"cv-x","data-key":"M",onclick:()=>ai(!1)}))),L.length||x.push(pe("p",{class:"cv-hint",text:"Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely."})),L.forEach((V,ae)=>x.push(pe("p",{class:"cv-ent"},pe("b",{text:`P${ae+1} `}),`${Zt(V.p.x)}, ${Zt(V.p.y)}, ${Zt(V.p.z)}`,pe("span",{text:(V.onCut?" \xB7 on the cut":"")+(V.part?" \xB7 "+V.part:"")})))),L.length===2){let[V,ae]=L.map(de=>de.p),J=ae.clone().sub(V);$t=[V,ae];for(let de of[["Distance",J.length()],["\u0394x",J.x,""],["\u0394y",J.y,""],["\u0394z",J.z,""]])x.push(Mi(de))}}else if(C.length){let V=C.map(J=>f.entity(J)),ae=hc(V.filter(Boolean));if($t=ae.line||null,x.push(pe("div",{class:"cv-mh"},pe("b",{text:C.length===1&&V[0]?Fa(V[0])+(C[0].kind==="part"?": "+(f.items[C[0].k].label||""):""):`${C.length} selected`}),It("Copy","Copy these values",{class:"cv-copy",onclick:oi}),It("\u2715","Clear the selection",{label:"Clear the selection",class:"cv-x","data-key":"Space",onclick:()=>f.clearSelection()}))),!(C.length===1&&C[0].kind==="part")){let J=pe("ul",{class:"cv-sel"});C.forEach((de,ke)=>{let Ye=f.items[de.k],lt=V[ke];!lt||!Ye||J.append(pe("li",{onpointerenter:()=>f.hover(de),onpointerleave:()=>f.hover(null)},pe("span",{text:Fa(lt)}),pe("span",{class:"pn",text:Ye.label||Ye.p.n}),It("\xD7","Take it out of the selection",{label:"Take it out of the selection",class:"cv-x",onclick:()=>f.toggle(de)})))}),x.push(J)}for(let J of ae.rows)x.push(Mi(J));ae.rows.length||x.push(pe("p",{class:"cv-hint",text:"Nothing to measure between these."})),C.length===1&&C[0].kind!=="part"&&x.push(pe("p",{class:"cv-hint",text:"Click another face, edge or corner to measure between them."}))}h.textContent="",h.append(...x),h.hidden=!x.length||t==="none",In()}function oi(){let x=[...h.querySelectorAll(".cv-mr")].map(C=>C.children[0].textContent+"	"+C.children[1].textContent).join(`
`);navigator.clipboard?.writeText(x).catch(()=>{})}function In(){let x=s.clientWidth,C=s.clientHeight,V="",ae=M?L.map(J=>J.p):f.selection.filter(J=>J.kind==="point").map(J=>new f.THREE.Vector3(...J.p));if($t){let[J,de]=$t.map(ke=>f.toScreen(ke));V+=`<line x1="${J[0]}" y1="${J[1]}" x2="${de[0]}" y2="${de[1]}"/>`,u.textContent=Zt($t[0].distanceTo($t[1]))+" "+kt(),u.style.left=(J[0]+de[0])/2+"px",u.style.top=(J[1]+de[1])/2+"px"}u.hidden=!$t;for(let J of ae){let[de,ke]=f.toScreen(J);V+=`<circle cx="${de}" cy="${ke}" r="4.5"/>`}c.setAttribute("viewBox",`0 0 ${x||1} ${C||1}`),c.innerHTML=V}function ai(x=!M){M=x,kn(w.measure,M),s.classList.toggle("cv-measuring",M),L.length=0,M&&f.clearSelection(),zn()}f.on("frame",()=>{gn(),($t||L.length||f.selection.some(x=>x.kind==="point"))&&In()}),f.on("selection",()=>{zn(),Oe(),je(),Yt({event:"selection",selection:f.selection})}),f.on("tap",x=>{if(D(),M){let V=f.pointAt(x.x,x.y,x.shift);if(!V)return;L.length>=2&&(L.length=0),L.push(V),zn();return}if(t==="none")return;let C=f.pickAt(x.x,x.y);if(!C){f.clearSelection();return}f.toggle(C),Ge(f.items[C.k])}),f.on("select",x=>{x&&(e.onSelect?.(x),Yt({event:"select",part:x}))}),f.on("menu",x=>{if(D(),t==="none")return;let C=f.pickAt(x.x,x.y),V=C&&f.items[C.k],ae=C&&f.entity(C),J=s.getBoundingClientRect(),de=f.selection,ke=new Set(de.map(lt=>lt.k));V&&ke.add(V.k);let Ye=[];if(V){let lt=ke.size>1?`${ke.size} parts`:V.label||V.p.n;Ye.push(Xe(`Hide ${lt}`,"H",()=>{for(let Lt of ke)f.items[Lt].on=!1;be(),D()})),Ye.push(Xe(`Show only ${lt}`,"O",()=>{for(let Lt of f.items)Lt.on=ke.has(Lt.k);be(),D(),f.fit()})),Ye.push(Xe("Select the whole part","",()=>{f.setSelection([{k:V.k,kind:"part"}]),D()})),ae&&ae.kind==="face"&&ae.type==="p"&&Ye.push(Xe("Section through this face","",()=>{D(),Vi(ae)})),ae&&(ae.n||ae.d)&&Ye.push(Xe("Look at this face","N",()=>{D(),Vn(ae)}))}Ye.push(Xe("Show all parts","A",()=>{st(),D()})),de.length&&Ye.push(Xe("Clear the selection","Space",()=>{f.clearSelection(),D()})),f.state.axis!=="off"&&Ye.push(Xe("No section","Alt+0",()=>{ft("off"),D()})),ot=pe("div",{class:"cv-pop cv-ctx",role:"menu"},...Ye),s.append(ot),ot.style.left=Math.max(4,Math.min(x.x-J.left,J.width-ot.offsetWidth-6))+"px",ot.style.top=Math.max(4,Math.min(x.y-J.top,J.height-ot.offsetHeight-6))+"px"});function Vn(x){let C=x.n||x.d||x.a&&x.b&&x.b.clone().sub(x.a).normalize();return C?(f.view([C.x,C.y,C.z],!0),!0):!1}function bi(){let x=f.selection[f.selection.length-1],C=x&&f.entity(x);(!C||!Vn(C))&&Gi("Select a flat face, a cylinder or a straight edge first, then press N")}function Vi(x){f.section({normal:x.n.toArray(),at:x.n.dot(x.o),flip:!0})}function $s(){let x=f.selection.map(C=>f.entity(C)).find(C=>C&&C.kind==="face"&&C.type==="p");x?Vi(x):Gi("Select a flat face first")}let Hi=0;function Gi(x){m.textContent=x,m.hidden=!1,m.classList.add("brief"),clearTimeout(Hi),Hi=setTimeout(()=>{m.hidden=!0,m.classList.remove("brief")},2600)}let xn=[],Wt=null;function y(x){for(let de of f.items)de.row=null,de.visBtn=null;let C={},V={};for(let de of f.items)C[de.p.g+"/"+de.p.n]=(C[de.p.g+"/"+de.p.n]||0)+1;for(let de of f.items){let ke=de.p.g+"/"+de.p.n;V[ke]=(V[ke]||0)+1,de.label=C[ke]>1?`${de.p.n} <${V[ke]}>`:de.p.n}if(!Z)return;Wt={name:x.title||"Model",kids:new Map,leaves:[],open:!0,depth:0},xn=[Wt];for(let de of f.items){let ke=Wt;for(let Ye of(de.p.g||"").split("/").filter(Boolean)){if(!ke.kids.has(Ye)){let lt={name:Ye,kids:new Map,leaves:[],open:!1,up:ke,depth:ke.depth+1};ke.kids.set(Ye,lt),xn.push(lt)}ke=ke.kids.get(Ye)}ke.leaves.push(de),de.node=ke}let ae=de=>de.all=de.leaves.concat(...[...de.kids.values()].map(ae));if(ae(Wt),f.items.length<=60)for(let de of xn)de.open=!0;Z.textContent="";let J=pe("ul",{role:"group"});Z.append(J),O(Wt,J),ce.hidden=f.items.length<15,ce.value="",w.expand.hidden=xn.length<2,w.expand.textContent=xn.slice(1).every(de=>de.open)?"Collapse":"Expand",Oe()}function O(x,C){let V=It(x.open?"\u25BE":"\u25B8","",{class:"tw",label:"Open or close "+x.name,"aria-expanded":String(x.open)}),ae=It("","Show or hide "+x.name,{class:"vis"}),J=pe("span",{class:"nm grp",text:x.name,"data-tip":"Click: select all of it. Double-click: open or close"}),de=It("only","Show only "+x.name,{class:"only"}),ke=pe("div",{class:"row",role:"treeitem"},V,ae,J,pe("span",{class:"ct",text:x.all.length}),de),Ye=pe("ul",{role:"group",hidden:!x.open});C.append(pe("li",{},ke,Ye)),Object.assign(x,{row:ke,vis:ae,tw:V,ul:Ye,drawn:!1}),x.fill=()=>{if(!x.drawn){x.drawn=!0;for(let lt of x.kids.values())O(lt,Ye);for(let lt of x.leaves)q(lt,Ye);xe(),Oe()}},x.open&&x.fill(),V.onclick=()=>k(x,!x.open),ae.onclick=()=>{let lt=!x.all.every(Lt=>Lt.on);for(let Lt of x.all)Lt.on=lt;be()},J.onclick=()=>f.setSelection(x.all.filter(lt=>lt.on).map(lt=>({k:lt.k,kind:"part"}))),J.ondblclick=()=>k(x,!x.open),de.onclick=()=>{for(let lt of f.items)lt.on=!1;for(let lt of x.all)lt.on=!0;be(),f.fit()}}function q(x,C){let V=It("","Show or hide this part",{class:"vis"}),ae=pe("span",{class:"sw"});ae.style.background=x.p.c;let J=pe("span",{class:"nm",text:x.label}),de=It("only","Show only this part",{class:"only"}),ke=pe("div",{class:"row",role:"treeitem"},pe("span",{class:"tw leaf","aria-hidden":"true"}),V,ae,J,de);C.append(pe("li",{},ke)),x.row=ke,x.visBtn=V,V.onclick=()=>{x.on=!x.on,be()},J.onclick=Ye=>{let lt={k:x.k,kind:"part"};Ye.shiftKey||Ye.metaKey||Ye.ctrlKey?f.toggle(lt):f.setSelection([lt])},de.onclick=()=>{for(let Ye of f.items)Ye.on=!1;x.on=!0,be(),f.fit()},ke.onpointerenter=()=>{x.on&&f.hover({k:x.k,kind:"part"})},ke.onpointerleave=()=>f.hover(null),Y(V,x.on)}let Y=(x,C,V)=>{x&&(x.innerHTML=C||V?pc.eye:pc.shut,x.classList.toggle("off",!C),x.classList.toggle("some",!!V&&!C),x.setAttribute("aria-pressed",String(!!C)))};function k(x,C){x.open=C,C&&x.fill(),x.ul.hidden=!C,x.tw.textContent=C?"\u25BE":"\u25B8",x.tw.setAttribute("aria-expanded",String(C))}function xe(){for(let x of f.items)Y(x.visBtn,x.on);for(let x of xn)if(x.vis){let C=x.all.filter(V=>V.on).length;Y(x.vis,C===x.all.length,C>0)}}function be(){xe(),f.refresh()}function Oe(){let x=new Set(f.selection.map(C=>C.k));for(let C of f.items)C.row?.classList.toggle("sel",x.has(C.k))}function Ge(x){if(!x?.node||!Z)return;let C=[];for(let V=x.node;V;V=V.up)C.unshift(V);for(let V of C)V.open||k(V,!0);x.row?.scrollIntoView({block:"nearest"})}let st=()=>{f.showAll(),be()};function at(x){x=x.trim().toLowerCase();for(let C of xn)C.match=!1;for(let C of f.items)if(C.hit=!x||C.label.toLowerCase().includes(x)||(C.p.g||"").toLowerCase().includes(x),C.hit&&x)for(let V=C.node;V;V=V.up)V.match=!0,V.open||k(V,!0);for(let C of f.items)C.row&&(C.row.parentNode.hidden=!C.hit);for(let C of xn)C.row&&C!==Wt&&(C.row.parentNode.hidden=!!x&&!C.match)}function je(){let x=f.state;kn(w.sec,x.axis!=="off");let C=(V,ae)=>V&&V.setAttribute("aria-checked",String(!!ae));if(C(re,x.ortho),C(oe,x.edges),C(he,x.photo),C(Fe,T),_&&(_.value=x.explode,G.textContent=Math.round(x.explode*100)+"%"),ze)for(let V of ze.children){let ae=V.dataset.ax,J=ae===x.axis||ae==="off"&&x.axis==="off";kn(V,J),ae!=="off"&&(V.textContent=(J&&x.flip?"\u2212":"")+ae.toUpperCase())}if(A)for(let V of A.children)V.classList.toggle("on",+V.dataset.i===x.preset);if(xt){let V=x.axis!=="off",[ae,J]=f.cutRange;xt.disabled=Ve.disabled=!V,V?(xt.value=(x.at-ae)/(J-ae),document.activeElement!==Ve&&(Ve.value=+x.at.toFixed(3))):Ve.value=""}Ee&&(Ee.disabled=!f.selection.some(V=>V.kind==="face"&&f.entity(V)?.type==="p")),Ue?.firstChild.classList.toggle("on",x.axis!=="off"),vt?.firstChild.classList.toggle("on",x.photo||x.explode>0||T||!x.edges)}f.on("change",()=>{je(),Dt()});let Mt=0,Et=!1;function Dt(){!e.hash||Et||(clearTimeout(Mt),Mt=setTimeout(()=>{let x=f.getState(),C=new URLSearchParams(location.hash.slice(1));C.set("view",btoa(JSON.stringify(x)).replace(/=+$/,""));try{history.replaceState(history.state,"","#"+C.toString())}catch{}},400))}function Bt(){try{let x=new URLSearchParams(location.hash.slice(1)).get("view");return x?JSON.parse(atob(x)):null}catch{return null}}let Tt=()=>new URLSearchParams(location.hash.slice(1)).get("m"),nt=x=>{r.classList.remove("hb-loading"),r.hidden=!1,r.lastChild.textContent=x,r.firstChild.hidden=!0},b=(x="Loading\u2026")=>{r.hidden=!1,r.firstChild.hidden=!1,r.classList.add("hb-loading"),r.lastChild.textContent=x},I=()=>{r.hidden=!0,r.classList.remove("hb-loading")},U=(x,C)=>new URL(x,C||location.href).href,ee=x=>(x/1048576).toFixed(x<10485760?1:0)+" MB",Ae=(x,C)=>{x>2e6&&b(C?`Loading ${ee(x)} of ${ee(C)}\u2026`:`Loading ${ee(x)}\u2026`)};async function Me(x){return B.has(x)||B.set(x,Ba(x,Ae).then(C=>ka(C,x))),(await B.get(x)).model}function ye(x,C,V){d=x;let ae=!f.model;if(f.load(x,{keepView:C}),R=e.title||(v&&g?g.title:"")||x.title||R,S&&(S.textContent=R),t!=="full"&&R&&s.setAttribute("aria-label",R+" (3-D view)"),y(x),Ce(x),ae){let de=Bt();de?(Et=!0,f.setState(de),Et=!1,be()):e.view&&ne(e.view)}let J=x._tris||0;me&&(me.textContent=[x.v?"v"+x.v:"",x.time,x.note,x.parts.length+(x.parts.length===1?" body":" bodies"),J>=1e5?(J/1e6).toFixed(1)+" M triangles":""].filter(Boolean).join(" \xB7 ")),J>b0&&t==="full"?(m.textContent="",m.append(pe("b",{text:"Large model"}),`: ${(J/1e6).toFixed(1)} million triangles. It works, but turns slowly on small computers and is heavy for a web page. For the site, export it lighter (detail="coarse", fasteners hidden, or only the parts that matter).${J>1e7?" Highlighting under the pointer is off at this size.":""} `,It("OK","Close this note",{onclick:()=>{m.hidden=!0}})),m.hidden=!1,m.classList.remove("brief")):m.classList.contains("brief")||(m.hidden=!0),T&&Ze(),je(),zn(),I(),Yt({event:"load",title:R,parts:x.parts.length,src:V})}function ne(x){/^section-?[xyz]$/.test(x)?f.section({axis:x.slice(-1)}):/^preset-?\d+$/.test(x)?f.preset(+x.replace(/\D/g,"")-1):f.view(x)}function Ce(x){A&&(A.textContent="",x.views?.length&&A.append(pe("i",{text:"From the file"})),(x.views||[]).forEach((C,V)=>A.append(Xe(C.n||"Section "+(V+1),V<9?String(V+1):"",()=>{yt(),f.preset(V)},{"data-i":V}))))}async function De(x){if(typeof x!="string"||!(e.maxMB>0))return;let C=0;try{C=+(await fetch(x,{method:"HEAD"})).headers.get("content-length")||0}catch{return}!C||C<=e.maxMB*1048576||(r.classList.remove("hb-loading"),r.hidden=!1,r.firstChild.hidden=!0,r.lastChild.textContent="",r.classList.add("cv-gate"),await new Promise(V=>r.lastChild.append(It(`Load the 3-D model (${ee(C)})`,"A large model: it may take a while on a slow connection",{class:"cv-load",onclick:V}))),r.classList.remove("cv-gate"))}async function qe(x,C=!1){let V=++N;try{if(await De(x),V!==N)return;b();let ae=typeof x=="string"?x:x&&x.name||"",J=await ka(await Ba(x,Ae),ae);if(V!==N)return;J.kind==="index"?(v={...J.index,base:typeof x=="string"?U(x):location.href},We(),await Qe(Tt()||e.model||v.models[0].id)):(v=null,g=null,F&&(F.hidden=!0),K&&(K.hidden=!0,te.hidden=!0),ye(J.model,C,ae))}catch(ae){V===N&&nt("This model could not be loaded: "+ae.message),console.error(ae)}}function We(){if(F){F.textContent="",F.hidden=v.models.length<2;for(let x of v.models)F.append(It(x.title||x.id,"Open "+(x.title||x.id),{"data-id":x.id,"aria-pressed":"false",onclick:()=>Qe(x.id)}))}}async function Qe(x,C){let V=v.models.find(Ye=>Ye.id===x)||v.models[0],ae=!!g&&g.id===V.id,J=V.versions||[{v:1,file:V.file}],de=J.find(Ye=>Ye.v===C)||J[J.length-1],ke=++N;b();try{let Ye=await Me(U(de.file,v.base));if(ke!==N)return;let lt=ae?f.selection.map(Lt=>({...Lt,n:f.items[Lt.k]?.p.n})):[];if(g=V,Ye.v=Ye.v??de.v,Ye.note=Ye.note||de.note||"",Ye.time=Ye.time||de.time||"",ye(Ye,ae||!!Bt()&&!d),lt.length&&f.setSelection(lt.filter(Lt=>f.items[Lt.k]?.p.n===Lt.n).map(({n:Lt,...dn})=>dn)),X&&Be(J,de.v),F)for(let Lt of F.children)kn(Lt,Lt.dataset.id===V.id);if(e.hash&&v.models.length>1&&Tt()!==V.id){let Lt=new URLSearchParams(location.hash.slice(1));Lt.set("m",V.id),Lt.delete("view"),location.hash=Lt.toString()}}catch(Ye){ke===N&&nt("This model could not be loaded: "+Ye.message)}}function Be(x,C){X.textContent="",x.forEach((J,de)=>X.append(pe("option",{value:J.v,text:`v${J.v}`+(J.name?" \xB7 "+J.name:"")+(J.v===x[x.length-1].v&&x.length>1?" (newest)":"")}))),X.value=C;let V=x.findIndex(J=>J.v===C);ie.disabled=V<=0,le.disabled=V>=x.length-1;let ae=x[V];X.dataset.tip=(ae?.note?ae.note+" \xB7 ":"")+(ae?.time?ae.time+" \xB7 ":"")+"pick a version: the view, the section and the hidden parts stay",K.hidden=x.length<2,te.hidden=x.length<2,Fe&&(Fe.hidden=x.length<2)}let Le=x=>{if(!g?.versions)return;let C=g.versions,V=C.findIndex(ae=>ae.v===d.v)+x;V>=0&&V<C.length&&Qe(g.id,C[V].v)};async function Ze(){if(!T){f.compare(null);return}let x=E;if(g?.versions){let V=g.versions,ae=V.findIndex(J=>J.v===d.v);x=ae>0?await Me(U(V[ae-1].file,v.base)):null}let C=f.compare(x);me&&C&&(me.innerHTML=v0(me.textContent.split(" \xB7 changes")[0])+` \xB7 changes: <span class="add">${C.added} new or changed (green)</span>, <span class="del">${C.removed} as they were (red)</span>`)}let dt=()=>{!te||te.hidden||(T=!T,kn(te,T),Ze(),je())};function mt(x){let C=new EventSource(x),V=0;return C.addEventListener("model",async ae=>{let J=JSON.parse(ae.data);V++;let de=null;try{let lt=await fetch(U("versions",U(x)),{cache:"no-store"});lt.ok&&(de=await lt.json())}catch{}if(Array.isArray(de)&&de.length&&t==="full")return B.delete(U(J.file,U(x))),v={models:[{id:"live",title:e.title||"",versions:de}],base:U(x)},p.hidden=!0,Qe("live",J.v);let ke=await Me(U(J.file));E=d,ke.v=J.v,ke.time=J.time,ke.note=J.note||ke.note;let Ye=f.selection.map(lt=>({...lt,n:f.items[lt.k]?.p.n}));ye(ke,!!f.model),f.setSelection(Ye.filter(lt=>f.items[lt.k]?.p.n===lt.n).map(({n:lt,...Lt})=>Lt)),te&&V>1&&(te.hidden=!1,Fe&&(Fe.hidden=!1)),p.hidden=!0}),C.addEventListener("log",ae=>{let J=JSON.parse(ae.data);J.level==="error"&&(p.textContent=J.text,p.hidden=!1,I())}),C.onerror=()=>{me&&!me.textContent.includes("(server stopped?)")&&(me.textContent+=" (server stopped?)")},C}if(t==="full"){X.onchange=()=>{g&&Qe(g.id,+X.value),X.blur()},te.onclick=dt,w.showAll.onclick=st,w.expand.onclick=()=>{let V=!xn.slice(1).every(ae=>ae.open);for(let ae of xn)ae!==Wt&&k(ae,V);w.expand.textContent=V?"Collapse":"Expand"},ce.oninput=()=>at(ce.value);let x=matchMedia("(min-width: 761px)"),C=V=>{j.classList.toggle("closed",!V),kn(w.parts,V)};w.parts.onclick=()=>C(j.classList.contains("closed")),C(x.matches),x.addEventListener("change",()=>C(x.matches))}function ft(x){if(x==="off")return f.section(null);x===f.state.axis?(f.flipCut(),f.faceCut()):f.section({axis:x})}function Ct(x){if(t==="none"||x.ctrlKey||x.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(x.target.tagName)||!i.contains(document.activeElement)&&document.activeElement!==document.body||x.key===" "&&x.target.tagName==="BUTTON")return;let C=x.key.length===1?x.key.toLowerCase():x.key,V=(x.shiftKey?90:15)*Math.PI/180,ae=x.shiftKey,J=x.code,de;x.altKey?de={KeyX:()=>ft("x"),KeyY:()=>ft("y"),KeyZ:()=>ft("z"),Digit0:()=>ft("off")}[J]:ae&&Cu[J]?de=()=>{f.section(null),f.view(Cu[J])}:/^[1-9]$/.test(C)&&f.model?.views?.[+C-1]?de=()=>f.preset(+C-1):de={f:()=>f.fit(),i:()=>f.view(ae?"iso-back":"iso"),t:()=>f.view(ae?"bottom":"top"),r:()=>f.view(ae?"left":"right"),v:()=>f.view(ae?"back":"front"),n:bi,s:()=>f.snap(),p:()=>f.setOrtho(!f.state.ortho),e:()=>f.setEdges(!f.state.edges),g:()=>f.setPhoto(!f.state.photo),k:()=>ae?Pt():Ot(),z:()=>f.zoom(ae?.8:1.25),m:()=>t==="full"&&ai(),a:st,h:()=>{let ke=new Set(f.selection.map(Ye=>Ye.k));if(ke.size){for(let Ye of ke)f.items[Ye].on=!1;be()}},o:()=>{let ke=new Set(f.selection.map(Ye=>Ye.k));if(ke.size){for(let Ye of f.items)Ye.on=ke.has(Ye.k);be(),f.fit()}},c:()=>dt()," ":()=>{f.clearSelection(),M&&(L.length=0,zn())},Escape:()=>{ot?D():gt?yt():_e.hidden?$.hidden?M&&L.length?(L.length=0,zn()):M?ai(!1):f.clearSelection():Ot(!1):Ne(!1)},ArrowLeft:()=>f.turn(V,0),ArrowRight:()=>f.turn(-V,0),ArrowUp:()=>f.turn(0,-V),ArrowDown:()=>f.turn(0,V),",":()=>f.roll(15*Math.PI/180),".":()=>f.roll(-15*Math.PI/180),"+":()=>f.zoom(.85),"=":()=>f.zoom(.85),"-":()=>f.zoom(1/.85),"[":()=>Le(-1),"]":()=>Le(1),"?":()=>Ne()}[C],de&&(x.preventDefault(),de())}window.addEventListener("keydown",Ct);let Vt=()=>f.theme();matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Vt),new MutationObserver(Vt).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]}),s.addEventListener("dragover",x=>{x.preventDefault(),s.classList.add("cv-drop")}),s.addEventListener("dragleave",()=>s.classList.remove("cv-drop")),s.addEventListener("drop",x=>{x.preventDefault(),s.classList.remove("cv-drop");let C=x.dataTransfer.files[0];C&&qe(C)});function Yt(x){if(window.parent!==window)try{window.parent.postMessage({cadview:JSON.parse(JSON.stringify(x))},"*")}catch{}}let vn=()=>hc(f.selection.map(x=>f.entity(x)).filter(Boolean));window.addEventListener("message",async x=>{if(x.source!==window.parent||!x.data||!x.data.cadview)return;let C=x.data.cadview,V=J=>x.source.postMessage({cadview:{id:C.id,result:J}},x.origin==="null"?"*":x.origin),ae={view:J=>ne(J),section:J=>f.section(J),explode:J=>f.setExplode(J),edges:J=>f.setEdges(J),photo:J=>f.setPhoto(J),ortho:J=>f.setOrtho(J),only:J=>{f.only(J),be()},showAll:st,select:J=>f.select(J),getState:()=>f.getState(),setState:J=>f.setState(J),selection:()=>f.selection,measure:()=>vn().rows,snapshot:async J=>{let de=await Fr(f,J||{});return{width:de.width,height:de.height,pxPerUnit:de.pxPerUnit,png:await de.blob.arrayBuffer(),ids:de.ids&&de.ids.buffer}}};if(ae[C.do])try{V(await ae[C.do](C.arg))}catch(J){V({error:J.message})}}),f.theme();let Sn={viewer:f,open:qe,live:mt,snapshot:x=>Fr(f,x),show:Qe,toggleShot:Ot,applyView:ne,measure:vn};return e.src?qe(e.src).then(()=>{e.live&&mt(e.live)}):e.live?mt(e.live):nt(t==="full"?"Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz":"No model given"),Sn}function Pu(){if(document.getElementById("cv-style"))return;let i=document.createElement("style");i.id="cv-style",i.textContent=gc,document.head.append(i)}var Ru=i=>i!=null&&i!=="0"&&i!=="false";function Lu(i){return{src:i("src"),ui:i("ui")||void 0,view:i("view")||void 0,title:i("title")||void 0,model:i("model")||void 0,live:i("live")||void 0,edges:i("edges")===null?void 0:Ru(i("edges")),wheel:i("wheel")||void 0,maxMB:i("max-mb")===null?void 0:+i("max-mb"),hover:i("hover")===null?void 0:Ru(i("hover")),sketchpad:i("sketchpad")||void 0}}typeof customElements<"u"&&!customElements.get("cad-view")&&customElements.define("cad-view",class extends HTMLElement{connectedCallback(){if(this.app)return;Pu(),this.style.display||(this.style.display="block"),!this.style.height&&!this.getAttribute("height")&&(this.style.height="420px");let i=Lu(e=>this.getAttribute(e));i.src&&(i.src=new URL(i.src,document.baseURI).href),this.app=mc(this,{...i,ui:i.ui||"min",wheel:i.wheel||"ctrl",maxMB:i.maxMB??15})}});var Iu=()=>{let i=document.getElementById("cadview");if(!i||i.app)return;Pu();let e=new URLSearchParams(location.search),t=Lu(n=>e.get(n));!t.src&&i.dataset.src&&(t.src=i.dataset.src),!t.sketchpad&&/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname)&&(t.sketchpad="http://127.0.0.1:8779"),t.sketchpad==="0"&&(t.sketchpad=void 0),i.app=mc(i,{...t,hash:!0}),window.cadview=i.app};typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Iu):Iu());export{Ba as bytesOf,dc as createViewer,mc as mountApp,ka as parse,Fr as snapshot};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
