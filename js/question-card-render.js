// Render thẻ câu hỏi, lời giải, và trộn thứ tự đáp án
function qHtml(q){
  let t=esc(q.q);
  if(q.type==="sentence_order"){t=t.replace(/___|★/g,m=>'<span class="blank">'+(m==="★"?"★":"&nbsp;")+"</span>");}
  else if(q.tw){const w=esc(q.tw);const k=t.indexOf(w);if(k>=0)t=t.slice(0,k)+"<u>"+w+"</u>"+t.slice(k+w.length);}
  t=t.replace(/」(?=[^「」、。]{1,5}[：:]「)/g,"」<br>");
  return t.replace(/（[ 　]*）/g,'<span class="blank">&nbsp;</span>').replace(/［(\d+)］/g,'<span class="blank">$1</span>');
}
function expHtml(q){
  let h='<div class="exp">';
  h+='<div><h4>'+(q.hw?"Nghĩa của từ":"Dịch")+'</h4><p>'+esc(q.tr)+'</p></div>';
  h+='<div><h4>Đáp án</h4><p class="ans"><span class="ja">'+posOf(q,q.ans)+". "+esc(q.opts[q.ans-1])+'</span></p>'+(q.oe?'<p>'+R(q,q.oe)+'</p>':"")+(q.ex?'<p>'+R(q,q.ex)+'</p>':"")+'</div>';
  if(q.u)h+='<div class="note">'+R(q,q.u)+'</div>';
  if(q.o)h+='<div><h4>Câu hoàn chỉnh</h4><p class="ordered">'+esc(q.o).replace(/【(.+?)】/g,(m,p)=>'<b'+(p===q.opts[q.ans-1]?' class="s"':"")+">"+p+"</b>")+'</p></div>';
  if(q.t){
    h+='<div><h4>Cách chọn đáp án theo quy trình N3CS</h4><ol class="steps">'
     +'<li><div><b>Dạng câu hỏi</b>'+esc(q.t)+'</div></li>'
     +'<li><div><b>Keyword</b><span class="ja">'+esc(q.k)+'</span></div></li>'
     +'<li><div><b>Khoanh vùng</b>'+esc(q.l)+'</div></li>'
     +'<li><div><b>Bằng chứng trong bài (theo bản tóm tắt)</b>'+esc(q.e)+'</div></li>'
     +'<li><div><b>Loại đáp án</b><ul class="wl">'+Object.keys(q.wrong).sort((a,b)=>posOf(q,+a)-posOf(q,+b)).map(k=>'<li><b>'+posOf(q,+k)+'.</b> '+R(q,q.wrong[k])+'</li>').join("")+'</ul></div></li>'
     +'<li><div><b class="trap">Bẫy cần nhớ</b>'+R(q,q.b)+'</div></li></ol></div>';
  }
  if(q.h)h+='<div><h4>Cách chọn đáp án</h4><p>'+R(q,q.h)+'</p></div>';
  if(q.g)h+='<div><h4>Ngữ pháp</h4><ul class="gram">'+q.g.map(g=>'<li><span class="p">'+esc(g[0])+'</span>'+esc(g[1])+'</li>').join("")+'</ul></div>';
  if(q.v)h+='<div><h4>Từ vựng</h4><div class="tw"><table><thead><tr><th>Từ</th><th>Cách đọc</th><th>Hán Việt</th><th>Nghĩa</th><th>Cấp</th></tr></thead><tbody>'
    +q.v.map(v=>'<tr><td class="w">'+esc(v[0])+'</td><td class="r">'+esc(v[1])+'</td><td class="hv">'+esc(v[2])+'</td><td>'+esc(v[3])+'</td><td><span class="lv '+v[4]+'">'+v[4]+(v[4]==="N1"?" · đoán nghĩa":"")+'</span></td></tr>').join("")
    +'</tbody></table></div></div>';
  return h+'</div>';
}
function cardHtml(q){
  const a=S.ans[q.id],rev=S.mode==="rev"||!!a||shown[q.id],st=stat(q.id);
  const short=q.opts.every(o=>o.length<=9);
  let h='<article class="card '+st+'" id="c-'+q.id+'"><div class="chead"><span class="qno">'+esc(q.no)+'</span><span class="tag">'+TYPE[q.type]+'</span>'
    +(q.stars?'<span class="tag stars" title="Số sao trong sách">'+"★".repeat(q.stars)+'</span>':"")
    +(q.u?'<span class="tag unsure">Cần kiểm lại</span>':"")
    +'<button class="starbtn" type="button" data-star="'+q.id+'" aria-pressed="'+!!S.star[q.id]+'">'+(S.star[q.id]?"Đã đánh dấu":"Đánh dấu ôn lại")+'</button></div>';
  h+='<p class="q'+(q.type==="usage"?" word":"")+'">'+qHtml(q)+'</p><div class="opts'+(short?" short":"")+'">';
  ord(q.id).forEach((i,pi)=>{
    const o=q.opts[i],n=i+1,right=rev&&n===q.ans,wrong=rev&&n!==q.ans;
    h+='<button type="button" class="opt'+(right?" right":"")+(wrong?" wrong":"")+(a===n?" picked":"")+'" data-pick="'+q.id+'" data-n="'+n+'"'+(rev?" disabled":"")+'>'
      +'<span class="l"><span class="n">'+(pi+1)+'</span><span>'+esc(o)+'</span></span>'
      +(right?'<span class="mark">Đáp án đúng'+(a===n?" · bạn chọn":"")+'</span>':"")
      +(wrong&&a===n?'<span class="mark">Bạn chọn</span>':"")
      +(wrong&&q.wrong[n]?'<span class="why"><b>'+(q.type==="sentence_order"?"Vị trí đúng":"Vì sao sai")+':</b> '+R(q,q.wrong[n])+'</span>':"")+'</button>';
  });
  h+='</div>';
  if(rev){h+=expHtml(q);if(a||shown[q.id])h+='<div class="acts"><button class="link" type="button" data-redo="'+q.id+'">Làm lại câu này</button></div>';}
  else h+='<div class="acts"><button class="link" type="button" data-show="'+q.id+'">Xem chữa mà không trả lời</button></div>';
  return h+'</article>';
}
const ORD={};
function ord(id){if(!ORD[id]){const a=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}ORD[id]=a;}return ORD[id];}
const posOf=(q,n)=>ord(q.id).indexOf(n-1)+1;
function R(q,t){
  const f=(m,a,b)=>a+b.replace(/[1-4]/g,d=>posOf(q,+d));
  t=String(t||"").replace(/([Đđ]áp án\s)([1-4](?:(?:, | và | hoặc )[1-4])*)(?![0-9])/g,f);
  if(q.type==="usage")t=t.replace(/([Cc]âu\s)([1-4](?:(?:, | và | hoặc )[1-4])*)(?![0-9])/g,f);
  return esc(t);
}
function pass(id){const f=S.filter;return f==="all"||(f==="todo"&&!S.ans[id])||(f==="bad"&&stat(id)==="bad")||(f==="star"&&S.star[id]);}
