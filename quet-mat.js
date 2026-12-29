/* Dò đường viền nghiêng (trán, sống mũi, môi, cằm) trên khung hình quay gần ngang: quy hoạch động theo ranh giới da và nền */
const MIDP=[151,9,8,168,6,197,195,5,4,1,19,94,2,164,0,17,18,200,199,175];
function profile(ph){const p=ph.p,A=p[10],B=p[152],H=Math.hypot(A[0]-B[0],A[1]-B[1]),up=[(A[0]-B[0])/H,(A[1]-B[1])/H],sg=Math.sign(p[1][0]-(p[234][0]+p[454][0])/2)||1;let fw=[-up[1],up[0]];if(fw[0]*sg<0)fw=fw.map(x=>-x);
const c=ph.c,k=Math.min(1,320/H),g=document.createElement("canvas");g.width=Math.round(c.width*k);g.height=Math.round(c.height*k);const cx=g.getContext("2d");cx.imageSmoothingQuality="high";cx.drawImage(c,0,0,g.width,g.height);const d=cx.getImageData(0,0,g.width,g.height).data;
const at=(x,y)=>{x=Math.max(0,Math.min(g.width-1,Math.round(x*k)));y=Math.max(0,Math.min(g.height-1,Math.round(y*k)));const o=(y*g.width+x)*4;return[d[o],d[o+1],d[o+2]]};
/* lưới: hàng dọc theo chiều cao mặt, cột theo hướng ra phía trước */
const NR=220,NC=230,t0=.97,t1=.02,s0=-.28,s1=.55,P=(r,q)=>{const t=t0+(t1-t0)*r/(NR-1),s=s0+(s1-s0)*q/(NC-1);return[B[0]+up[0]*t*H+fw[0]*s*H,B[1]+up[1]*t*H+fw[1]*s*H]};
const I=[];for(let r=0;r<NR;r++){const row=[];for(let q=0;q<NC;q++)row.push(at(...P(r,q)));I.push(row)}
const near=sg>0?[50,101,205,36,187]:[280,330,425,266,411],skin=near.map(i=>at(...p[i])).reduce((a,b)=>a.map((x,j)=>x+b[j]/near.length),[0,0,0]);
const L=c=>Math.log(20+c[0]*.3+c[1]*.6+c[2]*.1),ch=c=>{const s=c[0]+c[1]+c[2]+30;return[c[0]/s,c[1]/s]},sk=ch(skin);
const E=[],prior=[];const lp=MIDP.map(i=>{const x=p[i][0]-B[0],y=p[i][1]-B[1];return[(x*up[0]+y*up[1])/H,(x*fw[0]+y*fw[1])/H]}).sort((a,b)=>b[0]-a[0]);
const pri=t=>{if(t>=lp[0][0])return lp[0][1];for(let i=1;i<lp.length;i++)if(t>=lp[i][0]){const u=(t-lp[i][0])/(lp[i-1][0]-lp[i][0]+1e-9);return lp[i][1]+(lp[i-1][1]-lp[i][1])*u}return lp.at(-1)[1]};
/* mô hình màu: da (nửa trong) và nền (dải phía trước mặt) */
const ft=c=>{const q=ch(c);return[L(c)*.55,q[0]*7,q[1]*7]},FT=I.map(R=>R.map(ft)),bgc=[],nb=12;for(let b=0;b<nb;b++){const v=[];for(let r=Math.floor(b*NR/nb);r<(b+1)*NR/nb;r+=2)for(let q=Math.floor(NC*.86);q<NC;q+=3)v.push(FT[r][q]);const med=[0,1,2].map(j=>v.map(x=>x[j]).sort((a,b)=>a-b)[v.length>>1]);bgc.push(med)}
const skc=[];for(let r=0;r<NR;r+=7){const t=t0+(t1-t0)*r/(NR-1),ps=pri(t),q1=Math.round((ps-.05-s0)/(s1-s0)*(NC-1)),bg=bgc[Math.min(nb-1,Math.floor(r*nb/NR))];for(const o of[0,9,18,30]){const x=FT[r][Math.max(0,Math.min(NC-1,q1-o))];skc.push(Math.hypot(x[0]-bg[0],x[1]-bg[1],x[2]-bg[2])>.1?x:null)}}
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,REG=FT.map((R,r)=>{const b=bgc[Math.min(nb-1,Math.floor(r*nb/NR))],c=new Float32Array(NC+1);const near=[];for(let i=0;i<skc.length;i++)if(skc[i]&&Math.abs(Math.floor(i/4)*7-r)<40)near.push(skc[i]);R.forEach((x,q)=>{let m=.09;for(const y of near){const z=d2(x,y);if(z<m)m=z}const g=Math.max(-1,Math.min(1,(Math.sqrt(d2(x,b))-Math.sqrt(m))/.12));c[q+1]=c[q]+g});return c});
const W=5;for(let r=0;r<NR;r++){const pre=[[0,0,0]];const r0=Math.max(0,r-1),r1=Math.min(NR-1,r+1);for(let q=0;q<NC;q++){const v=[0,1,2].map(j=>(I[r0][q][j]+I[r][q][j]+I[r1][q][j])/3);pre.push(pre[q].map((x,j)=>x+v[j]))}
const e=new Float32Array(NC).fill(-1),t=t0+(t1-t0)*r/(NR-1),ps=pri(t);for(let q=W;q<NC-W-1;q++){const a=[0,1,2].map(j=>(pre[q+1][j]-pre[q+1-W][j])/W),b=[0,1,2].map(j=>(pre[q+1+W][j]-pre[q+1][j])/W),ca=ch(a),cb=ch(b);
const dif=Math.min(1,Math.abs(L(a)-L(b))*.9+Math.hypot(ca[0]-cb[0],ca[1]-cb[1])*9),si=Math.exp(-((ca[0]-sk[0])**2+(ca[1]-sk[1])**2)/.007),so=Math.exp(-((cb[0]-sk[0])**2+(cb[1]-sk[1])**2)/.0012);const s=s0+(s1-s0)*q/(NC-1);e[q]=dif*(.35+.65*si)*(1-.45*so)-1.2*Math.max(0,s-ps-.2,ps-s-.1)}const G=REG[r],tot=G[NC];for(let q=W;q<NC-W-1;q++)e[q]=e[q]*.8+(2*G[q]-tot)*.05;E.push(e)}
const D=[E[0].slice()],bk=[null];for(let r=1;r<NR;r++){const v=new Float32Array(NC),b=new Int16Array(NC);for(let q=0;q<NC;q++){let m=-1e9,mi=q;for(let j=-9;j<=9;j++){const z=q+j;if(z<0||z>=NC)continue;const x=D[r-1][z]-.02*Math.abs(j);if(x>m){m=x;mi=z}}v[q]=m+E[r][q];b[q]=mi}D.push(v);bk.push(b)}
let q=D[NR-1].indexOf(Math.max(...D[NR-1]));const path=Array(NR);let q0=0;for(let r=NR-1;r>=0;r--){path[r]=q;q0+=Math.max(0,E[r][q]-(2*REG[r][q]-REG[r][NC])*.05)/.8;if(r)q=bk[r][q]}
return{pts:path.map((q,r)=>P(r,q)),t:path.map((_,r)=>t0+(t1-t0)*r/(NR-1)),s:path.map(q=>s0+(s1-s0)*q/(NC-1)),q:q0/NR,H,up,fw,sg}}

/* Mốc trên đường viền: gốc mũi (lõm sâu nhất giữa trán và đầu mũi), đầu mũi, chân mũi (lõm giữa mũi và môi trên) */
function marks(pr){const sm=pr.s.map((_,i)=>{let a=0,n=0;for(let j=-2;j<=2;j++)if(pr.s[i+j]!==undefined){a+=pr.s[i+j];n++}return a/n}),t=pr.t,n=t.length,rng=(a,b)=>{const o=[];for(let i=0;i<n;i++)if(t[i]>=a&&t[i]<=b)o.push(i);if(!o.length)o.push(Math.max(0,Math.min(n-1,Math.round((t[0]-(a+b)/2)/(t[0]-t[n-1])*(n-1)))));return o},mx=(o,f)=>o.reduce((b,i)=>f(i)>f(b)?i:b,o[0]);
/* đầu mũi: nhô nhất so với đường nối trán và môi */
let fo=mx(rng(.8,.93),i=>sm[i]),li=mx(rng(.14,.34),i=>sm[i]);const ch=(a,b)=>i=>{const x=t[b]-t[a],y=sm[b]-sm[a],l=Math.hypot(x,y);return((sm[i]-sm[a])*x-(t[i]-t[a])*y)/l*Math.sign(x)};
let d=ch(fo,li);const tip=mx(rng(.33,.66),d);li=mx(rng(t[tip]-.3,t[tip]-.13),i=>sm[i]);fo=mx(rng(t[tip]+.36,.95),i=>sm[i]);
const na=mx(rng(t[tip]+.16,t[tip]+.42),i=>-ch(fo,tip)(i)),su=mx(rng(t[li],t[tip]-.03),i=>-ch(tip,li)(i));return{na,tip,su,li,fo,sm}}
/* Đường viền của chính khối 3D khi nhìn từ góc đó */
function outline(X,tri,R,pr){const Q=X.map(x=>mv(R,x)),a=Q[10],b=Q[152],H=Math.hypot(a[0]-b[0],a[1]-b[1]),up=[(a[0]-b[0])/H,(a[1]-b[1])/H],z=[R[2],R[5]];let fw=[up[1],-up[0]];if(fw[0]*z[0]+fw[1]*z[1]<0)fw=fw.map(x=>-x);
const C=Q.map(q=>{const x=q[0]-b[0],y=q[1]-b[1];return[(x*up[0]+y*up[1])/H,(x*fw[0]+y*fw[1])/H]}),n=pr.t.length,t0=pr.t[0],dt=(pr.t[n-1]-t0)/(n-1),s=Array(n).fill(-9);
for(let i=0;i<tri.length;i+=3)for(let e=0;e<3;e++){const p=C[tri[i+e]],q=C[tri[i+(e+1)%3]];if(p[0]>q[0])continue;const r0=Math.max(0,Math.ceil((q[0]-t0)/dt)),r1=Math.min(n-1,Math.floor((p[0]-t0)/dt));for(let r=r0;r<=r1;r++){const t=t0+dt*r,u=(t-p[0])/(q[0]-p[0]+1e-12),v=p[1]+(q[1]-p[1])*u;if(v>s[r])s[r]=v}}
for(let r=1;r<n;r++)if(s[r]<-8)s[r]=s[r-1];for(let r=n-2;r>=0;r--)if(s[r]<-8)s[r]=s[r+1];return{t:pr.t,s}}
/* dáng mũi không phụ thuộc cỡ ảnh: độ nhô so với đường gốc mũi – chân mũi, lấy 24 điểm */
function shape(pr){const m=marks(pr),a=[pr.t[m.na],m.sm[m.na]],b=[pr.t[m.su],m.sm[m.su]],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y),o=[];let mx=0;const pts=[];for(let i=Math.min(m.na,m.su);i<=Math.max(m.na,m.su);i++){const u=pr.t[i]-a[0],v=pr.s[i]-a[1];pts.push([(u*x+v*y)/l/l,Math.abs(v*x-u*y)/l/l*Math.sign((v*x-u*y)*-1)])}
pts.sort((p,q)=>p[0]-q[0]);for(let j=0;j<24;j++){const g=(j+.5)/24;let k=pts.findIndex(p=>p[0]>=g);if(k<0)k=pts.length-1;const p=pts[Math.max(0,k-1)],q=pts[k];o.push(p[1]+(q[1]-p[1])*(q[0]-p[0]>1e-6?Math.min(1,Math.max(0,(g-p[0])/(q[0]-p[0]))):0))}return{o,m,h:Math.max(...o),l}}
function noseField(X){const u=1/15.3,t=X[1],br=X[197];return X.map(p=>[Math.exp(-(((p[0]-t[0])/(2.1*u))**2)-((p[1]-t[1])/((p[1]>t[1]?2.6:1.2)*u))**2),Math.exp(-(((p[0]-br[0])/(1.5*u))**2)-((p[1]-br[1])/(1.5*u))**2)])}
const applyNose=(X,F,D0,a,b)=>X.map((p,i)=>{const d=(a*F[i][0]+b*F[i][1])/15.3,s=1-d/(D0-p[2]);return[p[0]*s,p[1]*s,D0-(D0-p[2])*s]});
function fitNose(phs,fit,tri){const X=fit.X,D0=-fit.cam[0].t[2],F=noseField(X),V=[];for(const ph of phs){const{R}=rigid(X,ph.p.slice(0,NP).map(q=>[q[0],-q[1],-q[2]])),yaw=Math.asin(Math.min(1,Math.abs(R[2])))*180/Math.PI;if(yaw<42||yaw>80)continue;const pr=profile(ph),S=shape(pr);if(pr.q<.35||S.l<.2||S.l>.55)continue;V.push({R,pr,S,yaw,ph,w:pr.q*Math.sin(yaw*Math.PI/180)**2})}
if(!V.length)return null;const out=[];for(const v of V){const cost=(a,b)=>{const m=shape(outline(applyNose(X,F,D0,a,b),tri,v.R,v.pr)).o;let c=0;for(let j=0;j<24;j++)c+=Math.min(.12,Math.abs(m[j]-v.S.o[j]));return c/24+.004*Math.abs(b)};
let a=0,b=0,best=1e9;for(let x=-1.6;x<=1.9;x+=.1){const c=cost(x,0);if(c<best){best=c;a=x}}for(const st of[.1,.05])for(let r=0;r<3;r++){for(const[p,q]of[[st,0],[-st,0],[0,st],[0,-st],[st,-st],[-st,st]]){for(let n=0;n<8;n++){const c=cost(a+p,b+q);if(c<best-1e-6&&Math.abs(b+q)<=.6){best=c;a+=p;b+=q}else break}}}
out.push({a,b,c:best,w:v.w/(.02+best),yaw:v.yaw,v})}
return out}
/* Chốt độ nhô mũi: ưu tiên đường viền ở khung gần ngang; thiếu góc ngang thì lấy trung hoà giữa hai cách đo có sai lệch ngược chiều nhau */
function setNose(phs,fit,tri,extra=[]){fit.noseBy="";if(phs.length+extra.length<2)return fit;const X=fit.X,D0=-fit.cam[0].t[2],F=noseField(X),pt=X=>X[1][2]-(X[168][2]+X[164][2])/2;
const L=fit3(phs,tri,FOC),a0=(pt(L.X)-pt(X))/2*15.3/.8,V=(fitNose([...phs.slice(1),...extra],fit,tri)||[]).filter(v=>v.c<.045);const far=V.filter(v=>v.yaw>=52),avg=(v,k)=>v.reduce((s,x)=>s+x[k]*x.w,0)/v.reduce((s,x)=>s+x.w,0);let a=a0,b=0;
if(far.length){a=avg(far,"a");b=avg(far,"b");fit.noseBy="ngang"}else if(V.length){a=(avg(V,"a")+a0)/2;b=avg(V,"b")/2;fit.noseBy="xien"}else fit.noseBy="uoc";
fit.far=far.map(v=>v.v);fit.X=applyNose(X,F,D0,a,b);return fit}
/* góc quay nhanh từ điểm mốc */
function pose(ph){const p=ph.p,a=p[234],b=p[454],t=p[10],c=p[152];return{yaw:Math.atan2(b[2]-a[2],b[0]-a[0])*180/Math.PI,H:Math.hypot(t[0]-c[0],t[1]-c[1],t[2]-c[2])}}
function inFrame(ph){const p=ph.p,xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),m=.1*pose(ph).H;return Math.min(...xs)>m&&Math.max(...xs)<ph.c.width-m&&Math.min(...ys)>0&&Math.max(...ys)<ph.c.height}
function sharp(ph){const g=gray(ph),x0=Math.max(1,ph.L[1].x*g.w-60|0),y0=Math.max(1,ph.L[1].y*g.h-60|0);let s=0,n=0;for(let y=y0;y<Math.min(g.h-1,y0+120);y+=2)for(let x=x0;x<Math.min(g.w-1,x0+120);x+=2){const i=y*g.w+x;s+=(4*g.a[i]-g.a[i-1]-g.a[i+1]-g.a[i-g.w]-g.a[i+g.w])**2;n++}return s/(n||1)}
class Scan{constructor(){this.b={};this.n=0;this.cut=0}
add(ph){this.n++;if(!ph)return null;const y=pose(ph).yaw;if(!inFrame(ph)){this.cut++;return{yaw:y,cut:true}}ph.yaw=y;ph.sh=sharp(ph);const k=Math.round(y/7),o=this.b[k];if(!o||ph.sh>o.sh*1.05)this.b[k]=ph;return{yaw:y}}
all(){return Object.values(this.b)}
max(s){return this.all().reduce((m,p)=>Math.max(m,p.yaw*s),0)}
pick(s,want,lo,hi){return this.all().filter(p=>p.yaw*s>=lo&&p.yaw*s<=hi).sort((a,b)=>Math.abs(a.yaw*s-want)-Math.abs(b.yaw*s-want))[0]}
result(){const front=this.all().filter(p=>Math.abs(p.yaw)<13).sort((a,b)=>Math.abs(a.yaw)-Math.abs(b.yaw))[0];if(!front)return null;const sides={},x=[this.pick(1,30,17,48),this.pick(-1,30,17,48)];for(const p of x)if(p)sides[p.turn>0?"neg":"pos"]=p;
sides.extra=this.all().filter(p=>Math.abs(p.yaw)>=48&&!x.includes(p));return{front,sides}}}
async function grab(src,w,h){const k=Math.min(1,1024/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d",{willReadFrequently:true}).drawImage(src,0,0,c.width,c.height);const r=(await landmarker()).detect(c);if(!r.faceLandmarks.length)return null;
const L=r.faceLandmarks[0],p=L.map(q=>[q.x*c.width,q.y*c.height,q.z*c.width]);return{c,L,p,turn:(p[1][0]-(p[234][0]+p[454][0])/2)/Math.abs(p[454][0]-p[234][0])}}
const say=t=>$("fmsg").textContent=t;
async function finishScan(S){const r=S.result();if(!r){say("Chưa có khung hình nào nhìn thẳng rõ mặt, quay lại giúp mình nhé."+(S.cut>S.n/3?" Mặt đang bị cắt ở mép khung, hãy để mặt giữa khung.":""));return}
const side=Object.values(r.sides).filter(q=>q.c).length;say("Đang đo khuôn mặt từ "+(1+side+r.sides.extra.length)+" góc, chờ vài giây…");await new Promise(q=>setTimeout(q,60));shots=r;wearFace();showFit();close=false;look3();$("view").scrollIntoView({behavior:"smooth"});
const f=myFace.fit,m=[];if(!r.sides.extra.length||f.noseBy!="ngang")m.push("chưa thấy rõ mũi lúc nhìn ngang, hãy quay lại và xoay mặt nhiều hơn (gần ngang hẳn), nền phía sau nên trống");if(side<2)m.push("thiếu một bên mặt");say("Xong."+(m.length?" Lưu ý: "+m.join("; ")+".":" Đường xanh là sống mũi thật máy đo được, đường vàng là khối 3D."))}
function showFit(){dots(myFace.phs,myFace.fit);const f=myFace.fit,c=$("fprof"),V=(f.far||[]).sort((a,b)=>b.w-a.w).slice(0,3);c.style.display=V.length?"block":"none";if(V.length){const H=300;c.width=V.length*230;c.height=H;const g=c.getContext("2d");V.forEach((v,i)=>{const q=v.pr.pts,ph=v.ph,xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),k=H/(v.pr.H*1.15),cx=(Math.min(...xs)+Math.max(...xs))/2-v.pr.sg*v.pr.H*.12,cy=(Math.min(...ys)+Math.max(...ys))/2;g.save();g.beginPath();g.rect(i*230,0,224,H);g.clip();g.translate(i*230+112,H/2);g.scale(k,k);g.translate(-cx,-cy);g.drawImage(ph.c,0,0);g.strokeStyle="#22e06a";g.lineWidth=2/k;g.beginPath();q.forEach(a=>g.lineTo(...a));g.stroke();g.restore()})}
/* số đo: quy ra cm theo đường kính tròng mắt người, trung bình 1,17 cm */
const p=myFace.phs[0].p,ir=(Math.hypot(p[469][0]-p[471][0],p[469][1]-p[471][1])+Math.hypot(p[474][0]-p[476][0],p[474][1]-p[476][1]))/2,X=f.X,ez=(X[33][2]+X[263][2]+X[133][2]+X[362][2])/4,ph=myFace.phs[0],cm=1.17/(ir/(FOC*Math.max(ph.c.width,ph.c.height))*(-f.cam[0].t[2]-ez)),D=(a,b)=>Math.hypot(...X[a].map((v,j)=>v-X[b][j]))*cm,mid=(a,b)=>X[a].map((v,j)=>(v+X[b][j])/2);
const ln=(a,b,c)=>{const u=X[b].map((v,j)=>v-X[a][j]),w=X[c].map((v,j)=>v-X[a][j]),l=Math.hypot(...u),t=u.reduce((s,v,j)=>s+v*w[j],0)/l;return Math.sqrt(Math.max(0,w.reduce((s,v)=>s+v*v,0)-t*t))*cm},e1=mid(33,133),e2=mid(263,362);
const R=[["Rộng mặt",D(234,454)],["Dài mặt (chân tóc – cằm)",D(10,152)],["Rộng hàm",D(172,397)],["Khoảng cách hai mắt",Math.hypot(...e1.map((v,j)=>v-e2[j]))*cm],["Dài mũi",D(168,2)],["Rộng cánh mũi",D(129,358)],["Độ nhô mũi",ln(168,2,1)],["Rộng miệng",D(61,291)]];
$("fnum").innerHTML='<b>Số đo ước tính (cm)</b><table style="width:100%;font-size:13px">'+R.map(r=>"<tr><td>"+r[0]+'</td><td style="text-align:right">'+r[1].toFixed(1).replace(".",",")+"</td></tr>").join("")+"</table><small>Quy đổi theo cỡ tròng mắt trung bình, có thể lệch vài mm.</small>"}
/* quay trực tiếp bằng camera trước */
let beepCtx;const beep=(f=880)=>{try{const o=beepCtx.createOscillator(),g=beepCtx.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g).connect(beepCtx.destination);o.start();o.stop(beepCtx.currentTime+.18)}catch{}navigator.vibrate?.(80)};
$("fcam").onclick=async()=>{let st;try{beepCtx??=new(window.AudioContext||window.webkitAudioContext)();beepCtx.resume();if(!navigator.mediaDevices)throw 0;st=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1280},height:{ideal:960}},audio:false})}catch(e){return say("Không mở được camera. Hãy mở trang bằng Safari hoặc Chrome (không phải trong Zalo) và cho phép dùng camera, hoặc chọn video có sẵn.")}
const w=document.createElement("div");w.style="position:fixed;inset:0;z-index:99;background:#0b1020;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;font-size:17px;text-align:center";w.innerHTML='<div id="ctx" style="min-height:3em;display:flex;align-items:center;font-weight:600">Đang chuẩn bị…</div><video playsinline muted autoplay style="max-width:100%;max-height:62vh;border-radius:14px;transform:scaleX(-1);background:#000"></video><div id="cbar" style="display:flex;gap:3px"></div><div><button id="cok" style="display:none">Dùng luôn</button> <button id="cx">Huỷ</button></div>';document.body.appendChild(w);
const v=w.querySelector("video"),tx=t=>{const q=$("ctx");if(q.textContent!=t)q.textContent=t};v.srcObject=st;await v.play().catch(()=>{});const S=new Scan();let run=true,step=0,first=0,t0=0;const end=()=>{run=false;st.getTracks().forEach(t=>t.stop());w.remove()};$("cx").onclick=end;let use=false;$("cok").onclick=()=>use=true;
try{await landmarker()}catch(e){end();return say("Không tải được bộ nhận diện: "+(e.message||e))}
const bar=()=>{$("cbar").innerHTML=[-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9].map(k=>'<i style="width:12px;height:12px;border-radius:3px;background:'+(S.b[-k]?"#22e06a":"#334")+'"></i>').join("")};
while(run){if(v.videoWidth){const ph=await grab(v,v.videoWidth,v.videoHeight);if(!run)break;const r=S.add(ph);bar();const lost=!r;
if(step==0){tx(r?.cut?"Lùi ra một chút, để cả mặt nằm giữa khung":"Nhìn thẳng vào camera, giữ yên");if(r&&!r.cut&&Math.abs(r.yaw)<9){if(!t0)t0=Date.now();if(Date.now()-t0>900){step=1;beep()}}else t0=0}
else if(step==1){tx(r?.cut?"Mặt bị ra ngoài khung, dịch vào giữa":"Quay mặt TỪ TỪ sang một bên tới khi gần ngang hẳn, nghe bíp thì đổi bên");const a=S.max(1),b=S.max(-1);if(Math.max(a,b)>=58){first=a>b?1:-1;step=2;beep(1100)}}
else if(step==2){tx(r?.cut?"Mặt bị ra ngoài khung, dịch vào giữa":"Tốt lắm! Quay TỪ TỪ sang bên còn lại tới khi gần ngang hẳn");if(S.max(-first)>=58){beep(1300);break}}
if(step>0)$("cok").style.display="";if(use)break}await new Promise(r=>setTimeout(r,15))}
if(run){end();try{await finishScan(S)}catch(e){console.error(e);say("Không dựng được mặt: "+(e.message||e))}}};
/* video có sẵn */
$("fvid").onchange=async e=>{const f=e.target.files[0];if(!f)return;say("Đang tải bộ nhận diện…");try{await landmarker();const v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";v.src=URL.createObjectURL(f);await new Promise((r,j)=>{v.onloadeddata=r;v.onerror=()=>j(Error("không đọc được video này"));setTimeout(()=>j(Error("video tải quá lâu")),20000);v.load()});
const S=new Scan(),T=Math.min(v.duration||0,25),n=Math.max(12,Math.min(70,Math.round(T*7)));for(let i=0;i<n;i++){await new Promise(r=>{const t=setTimeout(r,1500);v.onseeked=()=>{clearTimeout(t);r()};v.currentTime=(i+.5)/n*T});S.add(await grab(v,v.videoWidth,v.videoHeight));if(i%4==0){say("Đang xem video… "+Math.round(i/n*100)+"%");await new Promise(r=>setTimeout(r))}}
URL.revokeObjectURL(v.src);await finishScan(S)}catch(err){console.error(err);say("Không dựng được mặt: "+(err.message||err))}finally{e.target.value=""}};
