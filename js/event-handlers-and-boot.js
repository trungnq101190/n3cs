// Xử lý click/phím và khởi động app
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.view){S.view=d.view;render();}
  else if(d.exam){if(isV())S.vexam=d.exam;else S.exam=d.exam;S.fg=0;fi=0;flipped=false;render();window.scrollTo(0,0);}
  else if(d.sec){if(isV())S.vsec=d.sec;else S.sec=d.sec;fi=0;flipped=false;render();}
  else if(b.id==="m-do"||b.id==="m-rev"){S.mode=b.id==="m-do"?"do":"rev";render();}
  else if(d.pick){S.ans[d.pick]=+d.n;refreshCard(d.pick);}
  else if(d.show){shown[d.show]=1;refreshCard(d.show);}
  else if(d.redo){delete S.ans[d.redo];delete shown[d.redo];delete ORD[d.redo];if(S.mode==="rev"){S.mode="do";render();const el=$("c-"+d.redo);if(el)el.scrollIntoView();}else refreshCard(d.redo);}
  else if(d.star){if(S.star[d.star])delete S.star[d.star];else S.star[d.star]=1;refreshCard(d.star);}
  else if(d.go){let el=$("c-"+d.go);if(!el){S.filter="all";render();el=$("c-"+d.go);}if(el)el.scrollIntoView({block:"start"});}
  else if(d.fg){S.fg=+d.fg;fi=0;flipped=false;render();}
  else if(d.fmode){S.fmode=d.fmode;render();}
  else if(d.ffilter){S.ffilter=d.ffilter;fi=0;flipped=false;render();}
  else if(d.flip){flipped=!flipped;render();const f=document.querySelector(".fc");if(f)f.focus();}
  else if(d.fnav){fgo(+d.fnav);}
  else if(d.know){setKnown(d.know==="1");}
  else if(d.ktog){if(S.known[d.ktog])delete S.known[d.ktog];else S.known[d.ktog]=1;render();}
  else if(d.shuffle){const k=exam().id+S.fg;if(forder&&forder.g===k)forder=null;else{const a=section().cg[S.fg].ids.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}forder={g:k,ids:a};}fi=0;flipped=false;render();}
  else if(b.id==="reset"){
    if(b.dataset.arm){secIds(section()).forEach(i=>{delete S.ans[i];delete shown[i];delete ORD[i];});delete b.dataset.arm;b.textContent="Xoá bài làm phần này";render();}
    else{b.dataset.arm=1;b.textContent="Bấm lần nữa để xoá";setTimeout(()=>{delete b.dataset.arm;b.textContent="Xoá bài làm phần này";},4000);}
  }
});
document.addEventListener("keydown",e=>{
  if(!isV()||vstate!=="ok"||!section().cg||S.fmode!=="flip"||e.ctrlKey||e.metaKey||e.altKey)return;
  const t=e.target.tagName;if(t==="SELECT"||t==="INPUT")return;
  if(e.key==="ArrowRight"){e.preventDefault();fgo(1);}
  else if(e.key==="ArrowLeft"){e.preventDefault();fgo(-1);}
  else if(e.key==="1")setKnown(false);
  else if(e.key==="2")setKnown(true);
  else if(e.key===" "&&t!=="BUTTON"){e.preventDefault();flipped=!flipped;render();}
});
$("filter").addEventListener("change",e=>{S.filter=e.target.value;render();});
window.addEventListener("hashchange",()=>{readHash();render();});

readHash();
getData("exam-questions").then(a=>{a.forEach(q=>Q[q.id]=q);render();})
  .catch(()=>{$("main").innerHTML='<div class="empty">Không tải được file data/exam-questions.json. Hãy tải lại trang.</div>';});
