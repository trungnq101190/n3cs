// Thẻ từ vựng: chế độ lật thẻ và danh sách
function fcIds(){
  const sec=section(),g=sec.cg[Math.min(S.fg,sec.cg.length-1)];
  let ids=forder&&forder.g===exam().id+S.fg?forder.ids:g.ids;
  return S.ffilter==="todo"?ids.filter(i=>!S.known[i]):ids;
}
const lvChip=c=>'<span class="lv '+c.l+'">'+(c.l==="N2"?"N2":"N3 trở xuống")+'</span>';
function fcBody(c,back){
  if(c.k){
    let h='<span class="fk ja">'+esc(c.k)+'</span><span class="fnote">'+esc(c.n)+'</span>';
    if(back)h+='<span class="fitems">'+c.it.map(t=>'<span class="fit"><b class="ja">'+esc(t[0])+'</b><i>'+esc(t[1])+'</i><span class="ja">'+esc(t[2])+'（'+esc(t[3])+'）</span><span>'+esc(t[4])+'</span></span>').join("")+'</span>';
    return h;
  }
  let h='<span class="fw ja">'+esc(c.w)+'</span>';
  if(back){
    h+=(c.r?'<span class="fr ja">'+esc(c.r)+'</span>':"")+'<span class="fm">'+esc(c.m)+'</span><span class="fchips">'+lvChip(c)+(c.s?'<span class="lv">≒ <span class="ja">'+esc(c.s)+'</span></span>':"")+'</span>'
      +'<span class="fex"><span class="ja">'+esc(c.e[0])+'</span><i>'+esc(c.e[1])+'</i><span>'+esc(c.e[2])+'</span></span>';
  }
  return h;
}
function cardsMain(){
  const ex=exam(),sec=section(),g=sec.cg[Math.min(S.fg,sec.cg.length-1)],ids=fcIds();
  let h='<div class="note">'+esc(ex.note)+'</div>';
  h+='<div class="row"><div class="seg"><button type="button" data-fmode="flip" aria-pressed="'+(S.fmode==="flip")+'">Lật thẻ</button><button type="button" data-fmode="list" aria-pressed="'+(S.fmode==="list")+'">Danh sách</button></div>'
    +'<div class="seg"><button type="button" data-ffilter="all" aria-pressed="'+(S.ffilter==="all")+'">Tất cả</button><button type="button" data-ffilter="todo" aria-pressed="'+(S.ffilter==="todo")+'">Chưa thuộc</button></div>'
    +'<button type="button" class="ctl" data-shuffle="1">'+(forder&&forder.g===ex.id+S.fg?"Bỏ trộn":"Trộn thẻ")+'</button>'
    +'<span style="color:var(--muted);font-size:13px">'+esc(g.name)+': đã thuộc '+known(g.ids)+"/"+g.ids.length+'</span></div>';
  if(!ids.length){$("main").innerHTML=h+'<div class="empty">Nhóm này bạn đã thuộc hết. Chọn Tất cả để xem lại hoặc chuyển nhóm khác.</div>';return;}
  if(S.fmode==="flip"){
    if(fi>=ids.length)fi=0;if(fi<0)fi=ids.length-1;
    const c=CARDS[ids[fi]];
    h+='<div class="fcw"><div class="fcn">'+(fi+1)+" / "+ids.length+(S.known[c.id]?' · <span style="color:var(--ok)">đã thuộc</span>':"")+'</div>'
      +'<button type="button" class="fc'+(flipped?" back":"")+'" data-flip="1" aria-label="Lật thẻ">'+fcBody(c,flipped)+(flipped?"":'<span class="fhint">Bấm để xem nghĩa</span>')+'</button>'
      +'<div class="fca"><button type="button" class="ctl" data-fnav="-1">← Trước</button><button type="button" class="ctl no" data-know="0">Chưa thuộc</button><button type="button" class="ctl yes" data-know="1">Đã thuộc</button><button type="button" class="ctl" data-fnav="1">Sau →</button></div>'
      +'<p class="fkeys">Phím tắt: Space lật thẻ · ← → chuyển thẻ · 1 chưa thuộc · 2 đã thuộc</p></div>';
  }else{
    h+='<div class="fl">'+ids.map(id=>{const c=CARDS[id];return '<div class="fli'+(S.known[id]?" kn":"")+'" id="k-'+id+'">'+fcBody(c,true)+'<button type="button" class="starbtn" data-ktog="'+id+'" aria-pressed="'+!!S.known[id]+'">'+(S.known[id]?"Đã thuộc":"Đánh dấu đã thuộc")+'</button></div>';}).join("")+'</div>';
  }
  $("main").innerHTML=h;
}
