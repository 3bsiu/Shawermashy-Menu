(() => {
  'use strict';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const $=s=>document.querySelector(s);
  // العناوين تنكشف عند الوصول لها
  const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.intersectionRatio>0||x.isIntersecting){x.target.querySelector('h2').classList.remove('mx-wait');io.unobserve(x.target)}}),{threshold:.3});
  document.querySelectorAll('.section-heading,.story-copy,.order-banner').forEach(el=>{el.querySelector('h2').classList.add('mx-wait');io.observe(el)});
  // سكوتر التوصيل
  const bike=document.createElement('span');bike.className='mx-scooter';bike.setAttribute('aria-hidden','true');bike.innerHTML='<span style="display:inline-block;transform:scaleX(-1)">🛵</span>';$('.order-banner').appendChild(bike);
  // صورة الواجهة تدور وتكبر مع النزول، والشريط الأحمر يميل
  const food=$('.hero-art'),band=$('.marquee');
  addEventListener('scroll',()=>{const y=Math.min(scrollY,700);food.style.rotate=`${y/45}deg`;food.style.scale=1+y/3500;band.style.rotate=`${Math.sin(scrollY/250)*1.5}deg`},{passive:true});
  // دائرة نار عند كل ضغطة
  addEventListener('pointerdown',e=>{const r=document.createElement('i');r.className='mx-ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);
    r.animate([{opacity:1},{transform:'scale(5)',opacity:0}],{duration:500,easing:'ease-out'}).onfinish=()=>r.remove()});
})();
