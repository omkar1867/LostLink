const KEY="lostlink_reports_v1";
const $=s=>document.querySelector(s);
const dialog=$("#reportDialog"),detailDialog=$("#detailDialog");
const sample=[
 {id:"demo1",type:"lost",name:"Black backpack",category:"Bags",location:"Central library",date:new Date().toISOString().slice(0,10),description:"A black backpack with a small blue keychain. Please contact if found.",contact:"Demo contact — replace with your campus contact",status:"open",demo:true},
 {id:"demo2",type:"found",name:"Scientific calculator",category:"Electronics",location:"Classroom 204",date:new Date().toISOString().slice(0,10),description:"Calculator found after a lecture. Owner can identify the model and details.",contact:"Demo contact — replace with your campus contact",status:"open",demo:true},
 {id:"demo3",type:"returned",name:"Blue water bottle",category:"Other",location:"Sports ground",date:new Date().toISOString().slice(0,10),description:"Returned to its owner. Thank you to everyone who helped.",contact:"Resolved",status:"returned",demo:true}
];
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return Array.isArray(x)?x:sample;}catch{return sample;}}
let reports=load();
function save(){localStorage.setItem(KEY,JSON.stringify(reports));render();}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function iconFor(cat){return {"Accessories":"🕶️","Books & stationery":"📚","Electronics":"🎧","ID & cards":"🪪","Bags":"🎒","Other":"📦"}[cat]||"📦";}
function render(){
 const q=$("#searchInput").value.toLowerCase(),type=$("#typeFilter").value,cat=$("#categoryFilter").value;
 const filtered=reports.filter(r=>(type==="all"||(type==="returned"?r.status==="returned":r.type===type&&r.status!=="returned"))&&(cat==="all"||r.category===cat)&&[r.name,r.location,r.description,r.category].join(" ").toLowerCase().includes(q));
 $("#itemGrid").innerHTML=filtered.map(r=>`<article class="item-card"><div class="item-art"><span class="type-badge ${r.status==="returned"?"returned":r.type}">${r.status==="returned"?"RETURNED":r.type.toUpperCase()}</span>${iconFor(r.category)}</div><div class="item-body"><h3>${esc(r.name)}</h3><div class="item-meta"><span>⌖ ${esc(r.location)}</span><span>◷ ${esc(r.date)}</span></div><p>${esc(r.description||"No extra details provided.")}</p><div class="card-bottom"><span class="category">${esc(r.category)}</span><button class="view-btn" data-view="${esc(r.id)}">View details →</button></div></div></article>`).join("");
 $("#noResults").hidden=filtered.length>0;
 $("#lostCount").textContent=reports.filter(r=>r.type==="lost"&&r.status!=="returned").length;
 $("#foundCount").textContent=reports.filter(r=>r.type==="found"&&r.status!=="returned").length;
 $("#returnedCount").textContent=reports.filter(r=>r.status==="returned").length;
}
function openReport(type="lost"){
 $("#reportForm").reset();document.querySelector(`input[name="type"][value="${type}"]`).checked=true;
 $("#itemDate").value=new Date().toISOString().slice(0,10);dialog.showModal();
}
$("#reportTop").onclick=()=>openReport();$("#reportBoard").onclick=()=>openReport();
$("#lostHero").onclick=()=>openReport("lost");$("#foundHero").onclick=()=>openReport("found");
$("#closeDialog").onclick=()=>dialog.close();$("#cancelDialog").onclick=()=>dialog.close();
$("#reportForm").addEventListener("submit",e=>{
 e.preventDefault();
 const contact=$("#itemContact").value.trim();
 const r={id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),type:document.querySelector('input[name="type"]:checked').value,name:$("#itemName").value.trim(),category:$("#itemCategory").value,location:$("#itemLocation").value.trim(),date:$("#itemDate").value,description:$("#itemDescription").value.trim(),contact,status:"open",demo:false};
 if(!r.name||!r.category||!r.location||!r.date||!r.contact)return;
 reports.unshift(r);save();dialog.close();toast("Your report has been added.");
});
$("#itemGrid").addEventListener("click",e=>{
 const b=e.target.closest("[data-view]");if(!b)return;
 const r=reports.find(x=>x.id===b.dataset.view);if(!r)return;
 $("#detailContent").innerHTML=`<div class="eyebrow">ITEM REPORT · ${r.status==="returned"?"RETURNED":r.type.toUpperCase()}</div><h2 class="detail-title">${esc(r.name)}</h2><p class="detail-copy">Category: ${esc(r.category)}<br>Location: ${esc(r.location)}<br>Date: ${esc(r.date)}<br><br>${esc(r.description||"No extra details provided.")}</p><div class="contact-box"><b>Contact method</b><br>${esc(r.contact)}<br><small>Verify ownership before handing over an item. Do not send money or sensitive information.</small></div>${r.status!=="returned"?`<button class="btn btn-primary" id="markReturned" style="margin-top:14px" data-id="${esc(r.id)}">Mark as returned ✓</button>`:"<p class='detail-copy'>This report has been marked as returned.</p>"}`;
 detailDialog.showModal();
});
$("#detailContent").addEventListener("click",e=>{
 if(e.target.id!=="markReturned")return;
 const r=reports.find(x=>x.id===e.target.dataset.id);if(!r)return;
 if(!confirm("Mark this report as returned?"))return;
 r.status="returned";save();detailDialog.close();toast("Report marked as returned.");
});
$("#closeDetail").onclick=()=>detailDialog.close();
["searchInput","typeFilter","categoryFilter"].forEach(id=>$("#"+id).addEventListener(id==="searchInput"?"input":"change",render));
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
