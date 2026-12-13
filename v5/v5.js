(function(){
  var nav=document.querySelector('.nav');
  var top=document.querySelector('main .top');
  var isHome=!!document.getElementById('q1');
  if(!isHome){document.body.classList.add('v5plain');return;}
  var dark=document.documentElement.getAttribute('data-theme')==='dark'?'?dark':'';
  var day=864e5,t=new Date();t=new Date(t.getFullYear(),t.getMonth(),t.getDate());
  var ds=Math.round((new Date(2026,11,17)-t)/day),de=Math.round((new Date(2028,5,16)-t)/day);
  var hero=document.createElement('section');hero.className='v5hero';
  hero.innerHTML='<h1>우리 집,<br>양성화 대상일까요?</h1><p>일곱 가지 질문 · 1분 · 무료 · 연락처 입력 없음</p>'+
    '<div class="v5btns"><a class="p" href="#q1">1분 확인 시작</a><a class="s" href="ordinance.html'+dark+'">우리 동네 조례</a></div>';
  var stats=document.createElement('section');stats.className='v5stats';
  stats.innerHTML='<div><strong>'+(ds>0?'D-'+ds:'접수 중')+'</strong><span>신고 시작 12.17</span></div>'+
    '<div><strong>'+(de>=0?de+'일':'마감')+'</strong><span>마감 2028.6.16까지</span></div>'+
    '<div><strong>1분</strong><span>질문 7개로 확인</span></div>';
  var main=document.querySelector('main');
  main.insertBefore(stats,main.firstChild);main.insertBefore(hero,stats);
  var go=hero.querySelector('a.p');
  go.addEventListener('click',function(e){e.preventDefault();var q=document.getElementById('q1');window.scrollTo({top:q.getBoundingClientRect().top+scrollY-60,behavior:'smooth'});});
  function onScroll(){nav&&nav.classList.toggle('solid',scrollY>hero.offsetHeight-60);}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
})();
