const $=s=>document.querySelector(s),KEY="nhom6-cart",SIZES=["S","M","L","XL"];
let cart=[];
try{cart=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
const css=document.createElement("style");
css.textContent="#cartbtn{position:fixed;top:14px;right:16px;z-index:3;font-weight:700}#drawer{position:fixed;top:0;right:0;bottom:0;width:min(360px,100%);background:#fff;box-shadow:-4px 0 20px #0003;z-index:4;padding:16px;overflow:auto;display:none}#drawer.open{display:block}.item{border-bottom:1px solid #e3e6ec;padding:10px 0;font-size:14px}.row{display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap}.row button{padding:4px 10px}.row select{width:70px}header{padding-right:150px}";
document.head.appendChild(css);
function el(tag,text,parent,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;if(parent)parent.appendChild(e);return e}
const btn=el("button","",document.body);btn.id="cartbtn";
const drawer=el("div",undefined,document.body);drawer.id="drawer";
btn.onclick=()=>drawer.classList.toggle("open");
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}render()}
function merge(){const out=[];for(const x of cart){const y=out.find(o=>o.sex==x.sex&&o.cat==x.cat&&o.name==x.name&&o.size==x.size);if(y)y.qty+=x.qty;else out.push(x)}cart=out}
function pick(box,label){const b=[...document.querySelectorAll(box+" button")].find(b=>b.textContent==label);if(b)b.click()}
function tryOn(x){pick("#sexes",x.sex);pick("#cats",x.cat);const s=$("#prod"),o=[...s.options].find(o=>o.text==x.name);if(!o)return;s.value=o.value;s.dispatchEvent(new Event("input"));pick("#sizes",x.size);drawer.classList.remove("open")}
function render(){const n=cart.reduce((a,x)=>a+x.qty,0);btn.textContent="Giỏ hàng ("+n+")";drawer.innerHTML="";
const head=el("div",undefined,drawer,"row");el("b","Giỏ hàng · "+n+" món",head);const close=el("button","Đóng",head);close.style.marginLeft="auto";close.onclick=()=>drawer.classList.remove("open");
if(!cart.length){el("p","Giỏ hàng đang trống.",drawer);return}
cart.forEach((x,i)=>{const it=el("div",undefined,drawer,"item");el("b",x.name,it);el("div",x.sex+" · "+x.cat,it);
const r=el("div",undefined,it,"row");el("span","Size",r);const s=el("select",undefined,r);for(const k of SIZES){const o=el("option",k,s);o.value=k}s.value=x.size;s.onchange=()=>{x.size=s.value;merge();save()};
const minus=el("button","−",r);minus.setAttribute("aria-label","Giảm số lượng");minus.disabled=x.qty<=1;minus.onclick=()=>{x.qty--;save()};
el("span",String(x.qty),r);const plus=el("button","+",r);plus.setAttribute("aria-label","Tăng số lượng");plus.onclick=()=>{x.qty++;save()};
const r2=el("div",undefined,it,"row");el("button","Thử lại",r2).onclick=()=>tryOn(x);el("button","Xóa",r2).onclick=()=>{cart.splice(i,1);save()}});
el("button","Xóa hết giỏ",drawer).onclick=()=>{cart=[];save()}}
$("#buy").addEventListener("click",()=>{const s=$("#sizes .on"),p=$("#prod");if(!s||!p.selectedOptions.length)return;
cart.push({sex:$("#sexes .on").textContent,cat:$("#cats .on").textContent,name:p.selectedOptions[0].text,size:s.textContent,qty:1});merge();save()});
render();
