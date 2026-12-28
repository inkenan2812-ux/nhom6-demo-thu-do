const $=s=>document.querySelector(s),M="Người mẫu nam",F="Người mẫu nữ";
const LIST=[
[M,"Áo","Áo thun Regular fit","#2f6fb0","tee",26,78],
[M,"Áo","Áo thun Slim fit","#27272a","tee",22,76],
[M,"Áo","Áo thun Oversize","#c2603f","tee",33,84],
[M,"Áo","Áo thun đồng phục","#2e7d5b","polo",26,80],
[M,"Quần","Quần tây (size 29–32)","#4b4f5c","pants",13,13],
[M,"Quần","Quần jogger","#7a7f6a","jogger",15,9],
[F,"Áo","Áo thun đồng phục","#d0476b","tee",20,66],
[F,"Áo","Áo thun dáng rộng","#8b6fc0","tee",30,80],
[F,"Quần","Quần tây","#6b4f3f","pants",12,11],
[F,"Quần","Quần ống rộng","#b59a6a","pants",13,23],
[F,"Chân váy","Chân váy trên gối","#c0392b","skirt",0,62],
[F,"Chân váy","Chân váy qua gối","#1f6f78","skirt",0,84],
[F,"Chân váy","Chân váy dài","#5b3a70","skirt",0,108],
[F,"Váy liền","Đầm trên gối","#d9822b","dress",0,84],
[F,"Váy liền","Đầm qua gối","#2b4c7e","dress",0,100],
[F,"Váy liền","Đầm ngắn","#b83280","dress",0,72]];
function pic(x){const[,,,c,kind,a,b]=x;let d="",extra="";
if(kind=="tee"||kind=="polo"){d=`M38 14 L${50-a} 20 L${44-a} 44 L${55-a} 48 L${52-a} ${b+18} L${48+a} ${b+18} L${45+a} 48 L${56+a} 44 L${50+a} 20 L62 14 Q50 26 38 14Z`;if(kind=="polo")extra=`<path d="M38 14 L50 26 L62 14 M50 26 V46" fill="none" stroke="#fff" stroke-width="2.5"/>`}
else if(kind=="pants"||kind=="jogger"){d=`M30 12 H70 L${72+b/3} 112 H${72+b/3-b} L50 46 L${28-b/3+b} 112 H${28-b/3} Z`;extra=`<path d="M30 19 H70" stroke="#fff" stroke-width="1.5" opacity=".6"/>`;if(kind=="jogger")extra+=`<path d="M${72+b/3-b} 106 h${b} M${28-b/3} 106 h${b}" stroke="#fff" stroke-width="3"/>`}
else if(kind=="skirt"){d=`M34 12 H66 L${70+b/8} ${b} Q50 ${b+9} ${30-b/8} ${b} Z`;extra=`<path d="M34 18 H66 M46 24 L42 ${b-4} M58 24 L64 ${b-4}" stroke="#fff" stroke-width="1.2" opacity=".5"/>`}
else d=`M39 8 L27 14 L21 32 L31 35 L36 27 L39 50 L${22-b/20} ${b+14} Q50 ${b+22} ${78+b/20} ${b+14} L61 50 L64 27 L69 35 L79 32 L73 14 L61 8 Q50 19 39 8Z`;
return "data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 124"><path d="${d}" fill="${c}" stroke="#00000055" stroke-width="1.5" stroke-linejoin="round"/>${extra}</svg>`)}
const find=(sex,name)=>LIST.find(x=>x[0]==sex&&x[2]==name);
let real=true;
window.tint=()=>{if(!real)return null;const s=$("#sexes .on"),p=$("#prod");const x=s&&p.selectedOptions[0]&&find(s.textContent,p.selectedOptions[0].text);return x?x[3]:null};
const redraw=()=>{const s=$("#sizes .on"),size=s&&s.textContent;$("#prod").dispatchEvent(new Event("input"));const b=[...document.querySelectorAll("#sizes button")].find(e=>e.textContent==size);if(b)b.click()};
function pick(box,label){const b=[...document.querySelectorAll(box+" button")].find(e=>e.textContent==label);if(b)b.click()}
function tryOn(x){pick("#sexes",x[0]);pick("#cats",x[1]);const p=$("#prod"),o=[...p.options].find(o=>o.text==x[2]);if(!o)return false;p.value=o.value;p.dispatchEvent(new Event("input"));return true}
const css=document.createElement("style");
css.textContent="#shop{max-width:1100px;margin:auto;padding:12px 16px 0}#shop h2{font-size:16px;margin:10px 0 6px}.grid{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px}.card{flex:0 0 150px;background:#fff;border-radius:12px;padding:10px;text-align:center;font-size:13px;display:flex;flex-direction:column;gap:6px;border:2px solid transparent}.card.sel{border-color:#1f2a44}.card img{width:100%;height:110px;object-fit:contain}.card b{min-height:32px}.card button{padding:6px}.item img{float:right;width:56px;height:68px}.item b+div{display:none}#sexes,#cats,label:has(#prod){display:none!important}";
document.head.appendChild(css);
function el(tag,text,parent){const e=document.createElement(tag);if(text)e.textContent=text;parent.appendChild(e);return e}
const shop=document.createElement("div");shop.id="shop";$("main").before(shop);
const cards=[];
for(const cat of["Áo","Quần","Chân váy","Váy liền"]){el("h2",cat,shop);const g=el("div","",shop);g.className="grid";
for(const x of LIST.filter(x=>x[1]==cat)){const c=el("div","",g);c.className="card";const img=el("img","",c);img.src=pic(x);img.alt=x[2];el("b",x[0]==F&&x[2]=="Áo thun đồng phục"?x[2]+" (dáng ôm)":x[2],c);
el("button","Thử lên người",c).onclick=()=>{if(tryOn(x))$("main").scrollIntoView({behavior:"smooth"})};
el("button","Thêm vào giỏ",c).onclick=e=>{if(!tryOn(x))return;const buy=$("#buy"),t=e.target;if(buy.disabled){$("main").scrollIntoView({behavior:"smooth"});return}const size=$("#sizes .on").textContent;buy.click();t.textContent="Đã thêm size "+size;setTimeout(()=>t.textContent="Thêm vào giỏ",1500)};
cards.push([x,c])}}
const bar=document.createElement("div");bar.style.cssText="display:flex;gap:6px;justify-content:center;margin:4px 0";$("#cv").before(bar);
const modes=[["Màu sản phẩm",true],["Xem chật / rộng",false]].map(([text,v])=>{const b=el("button",text,bar);b.onclick=()=>{real=v;mark();redraw()};return[b,v]});
window.model="nam";const now=document.createElement("b");now.style.display="block";$("#src").before(now);const who=document.createElement("div");who.style.cssText=bar.style.cssText;bar.before(who);const bodies=[["Người mẫu nam","nam",[170,92,78,94,43]],["Người mẫu nữ","nu",[160,84,66,90,37]]].map(([text,v,d])=>{const b=el("button",text,who);b.onclick=()=>{window.model=v;["h","c","w","p","s"].forEach((k,i)=>$("#"+k).value=d[i]);mark();redraw()};return[b,v]});function mark(){for(const[b,v]of bodies)b.className=v==window.model?"on":"";now.textContent="Đang thử: "+($("#prod").selectedOptions[0]?.text||"");for(const[b,v]of modes)b.className=v==real?"on":"";const s=$("#sexes .on"),p=$("#prod").selectedOptions[0];for(const[x,c]of cards)c.classList.toggle("sel",!!s&&!!p&&x[0]==s.textContent&&x[2]==p.text)}
new MutationObserver(mark).observe($("#why"),{childList:true});
function thumbs(){for(const it of document.querySelectorAll("#drawer .item")){if(it.querySelector("img"))continue;const x=find(it.querySelector("div").textContent.split(" · ")[0],it.querySelector("b").textContent);if(x){const i=document.createElement("img");i.src=pic(x);i.alt=x[2];it.prepend(i)}}}
new MutationObserver(thumbs).observe($("#drawer"),{childList:true});
thumbs();mark();redraw();
