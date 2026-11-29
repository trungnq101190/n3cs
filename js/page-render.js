// Render khung trang: thanh trên, cột trái, nội dung chính
function renderTop(){
  const ex=exam(),sec=section();
  $("h1").textContent=isV()?"Ôn từ vựng N3CS":"Ôn 3 đề N3";
  document.querySelectorAll("#views button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===S.view));
  $("exams").innerHTML=books().map(e=>{const sc=score(allIds(e));
    return '<button type="button" data-exam="'+e.id+'" aria-pressed="'+(e.id===ex.id)+'">'+esc(e.label)+'<span class="cnt">'+sc.ok+"/"+sc.n+'</span></button>';}).join("");
  $("secs").innerHTML=ex.sections.map(s=>{let c="";
    if(s.groups){const x=score(secIds(s));c=x.ok+"/"+x.n;}else if(s.cg){const ids=s.cg.flatMap(g=>g.ids);c=known(ids)+"/"+ids.length;}
    return '<button type="button" data-sec="'+s.id+'" aria-pressed="'+(s.id===sec.id)+'">'+esc(s.name)+(c?'<span class="cnt">'+c+'</span>':"")+'</button>';}).join("");
  $("qctl").hidden=!sec.groups;
  $("m-do").setAttribute("aria-pressed",S.mode==="do");$("m-rev").setAttribute("aria-pressed",S.mode==="rev");
  $("filter").value=S.filter;
  const all=score(allIds(ex)),ci=cardIds(ex);
  $("sum").textContent=(isV()?"Chương này":"Đề này")+": đã làm "+all.done+"/"+all.n+" câu, đúng "+all.ok+(all.done?" ("+Math.round(all.ok/all.done*100)+"% số câu đã làm)":"")+(ci.length?" · thẻ đã thuộc "+known(ci)+"/"+ci.length:"");
}
function renderRail(){
  const sec=section();
  if(sec.kind==="listen"){$("rail").innerHTML='<h3>Nghe hiểu</h3><p style="font-size:12px;color:var(--muted);margin:0">Chưa có đáp án.</p>';return;}
  if(sec.cg){$("rail").innerHTML='<h3>Nhóm thẻ</h3><div class="glist">'+sec.cg.map((g,i)=>'<button type="button" data-fg="'+i+'" aria-pressed="'+(i===S.fg)+'">'+esc(g.name)+'<span class="cnt">'+known(g.ids)+"/"+g.ids.length+'</span></button>').join("")+'</div>';return;}
  $("rail").innerHTML=sec.groups.map(g=>'<h3>'+esc(g.rail)+'</h3><div class="nums">'
    +g.ids.map(id=>'<button type="button" data-go="'+id+'" class="'+stat(id)+(S.star[id]?" star":"")+'" aria-label="Câu '+esc(Q[id].no)+'">'+esc(Q[id].no)+'</button>').join("")+'</div>').join("")
    +'<div class="legend"><span><i style="background:var(--ok-soft);border-color:var(--ok)"></i>Đúng</span><span><i style="background:var(--bad-soft);border-color:var(--bad)"></i>Sai</span><span><i style="background:var(--warn);border-radius:50%"></i>Đánh dấu</span></div>';
}
function renderMain(){
  const ex=exam(),sec=section();let h="";
  if(sec.kind==="listen"){
    h+='<div class="note">Phần nghe chưa có đáp án vì dữ liệu không có audio. Dưới đây chỉ là các lựa chọn in trên đề để bạn đối chiếu khi nghe lại.</div><div class="lis">'
      +sec.q.map(q=>'<div class="card"><div class="chead"><span class="qno">'+q.no+'</span></div>'+(q.opts.length?'<ol>'+q.opts.map(o=>'<li>'+esc(o)+'</li>').join("")+'</ol>':'<p style="margin:0;color:var(--muted);font-size:13px">Đề chỉ in số hoặc hình.</p>')+'</div>').join("")+'</div>';
    $("main").innerHTML=h;return;
  }
  if(sec.cg){cardsMain();return;}
  h+='<div class="note">'+esc(ex.note)+(sec.id==="r"?" Dữ liệu không có nguyên văn bài đọc, chỉ có bản tóm tắt tiếng Việt: hãy mở đề gốc để đọc bài rồi trả lời ở đây.":"")+(isV()&&sec.note?" "+esc(sec.note)+".":"")+'</div>';
  if(sec.id==="r")h+='<details class="box method"><summary>Quy trình đọc hiểu N3CS và sổ mẹo</summary><div>'+READING_GUIDE+'</div></details>';
  let any=false;
  sec.groups.forEach(g=>{
    const ids=g.ids.filter(pass);if(!ids.length)return;any=true;
    h+='<section class="group"><div class="ghead"><h2>'+esc(g.label)+'</h2><p>'+esc(g.instr)+'</p></div>';
    const m=METHOD[g.type];
    h+='<details class="box method"><summary>'+m[0]+'</summary><div>'+m[1]+'</div></details>';
    if(g.summary)h+='<details class="box"'+(S.mode==="rev"?" open":"")+'><summary>Tóm tắt bài đọc (tiếng Việt)</summary><div><p style="margin:0;max-width:68ch">'+esc(g.summary)+'</p></div></details>';
    h+=ids.map(id=>cardHtml(Q[id])).join("")+'</section>';
  });
  if(!any)h+='<div class="empty">Không có câu nào khớp bộ lọc này. Đổi bộ lọc về Tất cả câu để xem lại.</div>';
  $("main").innerHTML=h;
}
function render(){
  if(isV()&&vstate!=="ok"){
    renderViewsOnly();
    if(vstate==="none"){vstate="loading";Promise.all([getData("vocab-cards"),getData("vocab-questions")]).then(r=>{r[0].forEach(c=>CARDS[c.id]=c);r[1].forEach(q=>Q[q.id]=q);vstate="ok";render();})
      .catch(()=>{vstate="none";$("main").innerHTML='<div class="empty">Không tải được dữ liệu từ vựng (data/vocab-cards.json, data/vocab-questions.json). Hãy tải lại trang.</div>';});}
    return;
  }
  renderTop();renderRail();renderMain();setHash();save();
}
function renderViewsOnly(){document.querySelectorAll("#views button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===S.view));$("exams").innerHTML="";$("secs").innerHTML="";$("rail").innerHTML="";$("qctl").hidden=true;$("main").innerHTML='<div class="empty">Đang tải dữ liệu từ vựng…</div>';}
function refreshCard(id){const el=$("c-"+id);if(el)el.outerHTML=cardHtml(Q[id]);renderTop();renderRail();save();}
function fgo(d){fi+=d;flipped=false;render();}
function setKnown(v){const ids=fcIds();if(!ids.length)return;const id=ids[Math.min(fi,ids.length-1)];if(v)S.known[id]=1;else delete S.known[id];
  if(!(v&&S.ffilter==="todo"))fi++;flipped=false;render();}
