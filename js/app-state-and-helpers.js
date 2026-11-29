// Trạng thái (lưu localStorage), nạp dữ liệu, các hàm chọn đề/phần và đồng bộ hash URL
const KEY="n3-3de-v1";
let S={ans:{},star:{},known:{},view:"exam",exam:"e1",sec:"v",vexam:"c12",vsec:"f",mode:"do",filter:"all",fg:0,fmode:"flip",ffilter:"all"};
try{const t=JSON.parse(localStorage.getItem(KEY)||"null");if(t)S=Object.assign(S,t);}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
let Q={},CARDS={},vstate="none",fi=0,flipped=false,forder=null;const shown={};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Dữ liệu câu hỏi/thẻ nằm ở data/*.json, luôn tải bản mới (bỏ qua cache của GitHub Pages)
const getData=name=>fetch("data/"+name+".json?t="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
const isV=()=>S.view==="vocab";
const books=()=>isV()?VMETA:META;
const exam=()=>books().find(e=>e.id===(isV()?S.vexam:S.exam))||books()[0];
const section=()=>{const ex=exam(),id=isV()?S.vsec:S.sec;return ex.sections.find(s=>s.id===id)||ex.sections[0];};
const secIds=s=>s.groups?s.groups.flatMap(g=>g.ids):[];
const allIds=ex=>ex.sections.flatMap(secIds);
const cardIds=ex=>ex.sections.flatMap(s=>s.cg?s.cg.flatMap(g=>g.ids):[]);
const stat=id=>{const a=S.ans[id];return a&&Q[id]?(a===Q[id].ans?"ok":"bad"):"";};
const score=ids=>({n:ids.length,done:ids.filter(i=>S.ans[i]).length,ok:ids.filter(i=>stat(i)==="ok").length});
const known=ids=>ids.filter(i=>S.known[i]).length;

function readHash(){
  const h=location.hash.replace("#","").split("-");
  if(/^de[123]$/.test(h[0]||"")){S.view="exam";S.exam="e"+h[0][2];const sc=Object.keys(SECHASH).find(k=>SECHASH[k]===h[1]);if(sc)S.sec=sc;}
  else if(h[0]==="n3cs"){S.view="vocab";if(VMETA&&VMETA.some(c=>c.id===h[1]))S.vexam=h[1];}
}
function setHash(){const h=isV()?"#n3cs-"+exam().id:"#de"+S.exam[1]+"-"+(SECHASH[S.sec]||"tuvung");try{if(location.hash!==h)history.replaceState(null,"",h);}catch(e){}}
