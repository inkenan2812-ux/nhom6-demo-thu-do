/* Gộp dữ liệu thân người MakeHuman (giấy phép CC0) thành một file nhỏ cho web. get(đường dẫn) -> chữ. Chạy được cả trong Node lẫn trình duyệt */
async function taoThan(get){
const D="makehuman/data/",T=D+"targets/";
const obj=await get(D+"3dobjs/base.obj"),V=[],F={},grp=[];let g="";
for(const l of obj.split("\n")){const a=l.trim().split(/\s+/);if(a[0]=="v")V.push(+a[1],+a[2],+a[3]);else if(a[0]=="g")g=a[1];else if(a[0]=="f")(F[g]??=[]).push(a.slice(1).map(x=>+x.split("/")[0]-1))}
const NV=V.length/3;
const tg=async f=>{const o=new Float64Array(NV*3);for(const l of(await get(T+f+".target")).split("\n")){if(!l||l[0]=="#")continue;const a=l.trim().split(/\s+/);if(a.length<4)continue;const i=+a[0]*3;o[i]=+a[1];o[i+1]=+a[2];o[i+2]=+a[3]}return o};
const mix=async L=>{const o=new Float64Array(NV*3);for(const[f,w]of L){const t=await tg(f);for(let i=0;i<o.length;i++)o[i]+=t[i]*w}return o};
/* điểm dùng: da, mắt; bỏ các phần phụ */
const use=["body","helper-l-eye","helper-r-eye"],map=new Int32Array(NV).fill(-1),ids=[],parts=[];const idx=[];
for(const n of use){const a=idx.length;for(const f of F[n]){for(const v of f)if(map[v]<0){map[v]=ids.length;ids.push(v)}for(let k=1;k+1<f.length;k++)idx.push(map[f[0]],map[f[k]],map[f[k+1]])}parts.push([n,a,idx.length-a])}
/* xương: gộp đốt ngón chân, xương mặt và bàn tay cho nhẹ */
const sk=JSON.parse(await get(D+"rigs/default.mhskel")),wt=JSON.parse(await get(D+"rigs/default_weights.mhw")).weights;
const S=["root","spine05","spine04","spine03","spine02","spine01","neck01","neck02","neck03","head"],side=["clavicle","shoulder01","upperarm01","upperarm02","lowerarm01","lowerarm02","wrist"];
for(let i=1;i<6;i++)for(let j=1;j<4;j++)side.push("finger"+i+"-"+j);side.push("upperleg01","upperleg02","lowerleg01","lowerleg02","foot","toe3-1");
for(const s of[".L",".R"])for(const n of side)S.push(n+s);
const at=new Map(S.map((n,i)=>[n,i])),find=n=>{if(/^toe/.test(n))return at.get("toe3-1"+n.slice(-2));while(n&&!at.has(n))n=sk.bones[n].parent;return n?at.get(n):0};
const bones=S.map(n=>{const p=sk.bones[n].parent;return[n,p?find(p):-1]}),J=S.map(n=>sk.joints[sk.bones[n].head]),Je=S.map(n=>sk.joints[sk.bones[n].tail]);
const W=Array.from({length:NV},()=>({}));for(const n in wt){const b=find(n);for(const[v,w]of wt[n])W[v][b]=(W[v][b]||0)+w}
const M=[];/* các thanh chỉnh hình */
const hai=(n,w)=>[["eyes/l-"+n,w],["eyes/r-"+n,w]];
const MAT={male:[["stomach/stomach-tone-incr",.7],["buttocks/buttocks-volume-decr",.35],["neck/neck-scale-horiz-decr",.25],["mouth/mouth-angles-up",.55],["head/head-rectangular",.25],["head/head-fat-decr",.35],["chin/chin-width-incr",.2],["eyebrows/eyebrows-trans-down",.2],...hai("eye-scale-incr",.25)],
female:[["breast/breast-point-decr",1],["stomach/stomach-tone-incr",.6],["buttocks/buttocks-volume-decr",.25],["neck/neck-scale-horiz-decr",.35],["mouth/mouth-angles-up",.6],["head/head-oval",.5],["head/head-fat-decr",.3],["chin/chin-width-decr",.25],...hai("eye-scale-incr",.5)]};
const uni=(s,m,w)=>"macrodetails/universal-"+s+"-young-"+m+"muscle-"+w+"weight";
for(const s of["male","female"]){const mu=s=="male"?[["average",.75],["max",.25]]:[["average",.8],["max",.2]],av=mu.map(([m,k])=>[uni(s,m,"average"),k]);
const pr=mu.map(([m,k])=>["macrodetails/proportions/"+s+"-young-"+m+"muscle-averageweight-idealproportions",.55*k]);
M.push([s,1,await mix([["macrodetails/asian-"+s+"-young",.62],["macrodetails/caucasian-"+s+"-young",.38],...av,...pr,...MAT[s]])]);
for(const w of["min","max"])M.push([s+"-"+w+"weight",1,await mix([...mu.map(([m,k])=>[uni(s,m,w),k]),...av.map(([f,k])=>[f,-k])])]);
for(const w of["min","max"])M.push([s+"-"+w+"height",1,await mix(mu.map(([m,k])=>["macrodetails/height/"+s+"-young-"+m+"muscle-averageweight-"+w+"height",k]))])}
for(const m of["bust-circ","underbust-circ","waist-circ","hips-circ","shoulder-dist"])for(const d of["decr","incr"])M.push([m+"-"+d,0,await mix([["measure/measure-"+m+"-"+d,1]])]);
const Q=3000,out=[],jm=a=>{const o=[];for(const L of[J,Je])for(const j of L)for(let k=0;k<3;k++)o.push(+(j.reduce((s,v)=>s+a[v*3+k],0)/j.length).toFixed(4));return o};
const q=(a,L)=>{const o=new Int16Array(L.length*3);L.forEach((v,i)=>{for(let k=0;k<3;k++)o[i*3+k]=Math.round(a[v*3+k]*Q)});return o};
const push=a=>{const at=out.reduce((s,x)=>s+x.byteLength,0);out.push(a);if(a.byteLength%4)out.push(new Uint8Array(4-a.byteLength%4));return at};
const h={giay_phep:"MakeHuman base mesh, CC0 1.0",n:ids.length,q:Q,parts,bones,base:{at:0,j:jm(V)},morphs:[]};
h.base.at=push(q(V,ids));h.tri=[push(new Uint16Array(idx)),idx.length];
for(const[n,dense,a]of M){const L=dense?ids:ids.filter(v=>a[v*3]||a[v*3+1]||a[v*3+2]),m={n,j:jm(a),c:L.length};if(!dense)m.i=push(new Uint16Array(L.map(v=>map[v])));m.at=push(q(a,L));h.morphs.push(m)}
const bi=new Uint8Array(ids.length*4),bw=new Uint8Array(ids.length*4);ids.forEach((v,i)=>{let L=Object.entries(W[v]).map(([b,w])=>[+b,w]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,4);if(!L.length)L=[[at.get("head"),1]];const t=L.reduce((s,x)=>s+x[1],0);let r=255;L.forEach(([b,w],k)=>{const z=k==L.length-1?r:Math.min(r,Math.round(w/t*255));bi[i*4+k]=b;bw[i*4+k]=z;r-=z});if(r>0)bw[i*4]+=r});
h.wi=push(bi);h.ww=push(bw);
/* vòng đo theo MakeHuman */const R={c:[8439,8455,8462,8446,8478,8494,8557,8510,8526,8542,10720,10601,10603,10602,10612,10611,10610,10613,10604,10605,10606,3942,3941,3940,3950,3947,3948,3949,3938,3939,3937,4065,1870,1854,1838,1885,1822,1806,1774,1790,1783,1767,1799,8471],w:[4121,10760,10757,10777,10776,10779,10780,10778,10781,10771,10773,10772,10775,10774,10814,10834,10816,10817,10818,10819,10820,10821,4181,4180,4179,4178,4177,4176,4175,4196,4173,4131,4132,4129,4130,4128,4138,4135,4137,4136,4133,4134,4108,4113,4118],p:[4341,10968,10969,10971,10970,10967,10928,10927,10925,10926,10923,10924,10868,10875,10861,10862,4228,4227,4226,4242,4234,4294,4293,4296,4295,4297,4298,4342,4345,4346,4344,4343,4361]};
h.loops={};for(const k in R)h.loops[k]=R[k].map(v=>map[v]);h.marks={nape:map[1491],neck:map[7514],shoulder:map[8274]};
const js=new TextEncoder().encode(JSON.stringify(h)),pad=(4-js.length%4)%4,n=out.reduce((s,x)=>s+x.byteLength,0),B=new Uint8Array(8+js.length+pad+n);new DataView(B.buffer).setUint32(0,0x36474e31,true);new DataView(B.buffer).setUint32(4,js.length+pad,true);B.set(js,8);B.fill(32,8+js.length,8+js.length+pad);let o=8+js.length+pad;for(const a of out){B.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o);o+=a.byteLength}return B}
if(typeof module!="undefined")module.exports=taoThan;
