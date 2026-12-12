(function(){
  var here=location.pathname.split('/').pop()||'index.html';
  var nav=document.createElement('header');nav.className='v2nav';
  nav.innerHTML='<b>건축사 조성현</b><nav>'+
    '<a href="./"'+(here==='index.html'||here===''?' aria-current="page"':'')+'>1분 확인</a>'+
    '<a href="guide.html"'+(here==='guide.html'?' aria-current="page"':'')+'>진행·비용</a>'+
    '<a href="ordinance.html"'+(here==='ordinance.html'?' aria-current="page"':'')+'>우리 동네 조례</a>'+
    '<a href="https://pf.kakao.com/_pesxmX/chat" target="_blank" rel="noopener">문의</a></nav>';
  document.body.prepend(nav);

  // 히어로 D-day (확인 페이지)
  var period=document.querySelector('.top .period');
  if(period){
    var day=864e5,t=new Date();t=new Date(t.getFullYear(),t.getMonth(),t.getDate());
    var s=new Date(2026,11,17),e=new Date(2028,5,16);
    var ds=Math.round((s-t)/day),de=Math.round((e-t)/day);
    var box=document.createElement('div');box.className='v2dday';
    box.innerHTML=(ds>0?'<div><strong>D-'+ds+'</strong><small>신고 시작 2026.12.17</small></div>':'<div><strong>접수 중</strong><small>2026.12.17 시작</small></div>')+
      (de>=0?'<div><strong>'+de+'일</strong><small>마감까지 · 2028.6.16</small></div>':'');
    period.replaceWith(box);
  }

  // 진행 막대 (답한 질문 수)
  var qs=[].slice.call(document.querySelectorAll('section.q'));
  if(qs.length){
    var bar=document.createElement('div');bar.className='v2bar';document.body.appendChild(bar);
    var req=qs.filter(function(q){return q.querySelector('.opts')});
    function upd(){
      var n=0;req.forEach(function(q){var d=!!q.querySelector('[aria-pressed="true"]');q.classList.toggle('v2done',d);if(d)n++});
      bar.style.width=(n/req.length*100)+'%';
    }
    document.addEventListener('click',function(){setTimeout(upd,0)});upd();
  }

  // 스크롤 등장
  if('IntersectionObserver' in window){
    var els=document.querySelectorAll('main>section, main>.card, .steps li');
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v2show');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
    [].forEach.call(els,function(el){el.classList.add('v2in');io.observe(el)});
  }
})();
