// مؤثرات بصرية فقط، لا تغيّر منطق السلة أو الطلب.
(() => {
  'use strict';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelector('.fx-intro')?.remove();return}
  const $=s=>document.querySelector(s), fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hero=$('.hero'), grid=$('#productGrid');

  // شرر النار في الواجهة (يتوقف عند الخروج من الشاشة)
  const c=document.createElement('canvas');c.className='fx-embers';hero.appendChild(c);
  const g=c.getContext('2d');let on=true,raf,W,H;
  const size=()=>{W=c.width=hero.clientWidth;H=c.height=hero.clientHeight};size();addEventListener('resize',size);
  const born=(y)=>({x:Math.random()*W,y:y??H+10,r:Math.random()*2.6+.6,v:Math.random()*1.6+.5,p:Math.random()*7});
  const embers=Array.from({length:innerWidth<760?35:80},()=>born(Math.random()*H));
  function draw(){
    g.clearRect(0,0,W,H);
    embers.forEach((e,i)=>{e.y-=e.v;e.p+=.03;e.x+=Math.sin(e.p)*.6;if(e.y<0)embers[i]=born();
      g.fillStyle=`hsla(${12+e.r*9},100%,58%,${Math.min(1,e.y/H*1.3)})`;g.beginPath();g.arc(e.x,e.y,e.r,0,7);g.fill()});
    if(on)raf=requestAnimationFrame(draw);
  }
  new IntersectionObserver(([x])=>{cancelAnimationFrame(raf);on=x.isIntersecting;if(on)draw()}).observe(hero);

  // ظهور البطاقات عند النزول، ويعاد عند تغيير القسم
  const io=new IntersectionObserver(list=>list.filter(x=>x.isIntersecting).forEach((x,i)=>{x.target.style.animationDelay=`${i*80}ms`;x.target.classList.add('fx-in');io.unobserve(x.target)}));
  const watch=()=>grid.querySelectorAll('.product-card').forEach(el=>io.observe(el));
  new MutationObserver(watch).observe(grid,{childList:true});watch();

  // ميلان ثلاثي الأبعاد ولمعة تتبع الماوس
  if(fine){
    grid.addEventListener('pointermove',e=>{const card=e.target.closest('.product-card');if(!card)return;
      const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
      card.style.setProperty('--x',x*100+'%');card.style.setProperty('--y',y*100+'%');
      card.style.transform=`perspective(700px) rotateX(${(.5-y)*10}deg) rotateY(${(x-.5)*10}deg) translateY(-8px)`});
    grid.addEventListener('pointerout',e=>{const card=e.target.closest('.product-card');if(card&&!card.contains(e.relatedTarget))card.style.transform=''});
    hero.addEventListener('pointermove',e=>{$('.hero-art').style.translate=`${(e.clientX/innerWidth-.5)*30}px ${(e.clientY/innerHeight-.5)*22}px`});
  }

  // الصنف يطير إلى السلة مع انفجار شرر
  document.addEventListener('cart:added',e=>{
    const img=grid.querySelector(`[data-add="${e.detail}"]`)?.closest('.product-card').querySelector('img');
    const cart=$('#floatingCart').offsetParent!==null||getComputedStyle($('#floatingCart')).display!=='none'?$('#floatingCart'):$('#openCartTop');
    if(!img)return;
    const a=img.getBoundingClientRect(),b=cart.getBoundingClientRect(),f=img.cloneNode();
    f.className='fx-fly';const s=90;
    Object.assign(f.style,{left:a.left+a.width/2-s/2+'px',top:a.top+a.height/2-s/2+'px',width:s+'px',height:s+'px'});
    document.body.appendChild(f);
    const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
    f.animate([{transform:'none'},{transform:`translate(${dx*.4}px,${dy*.4-160}px) scale(1.2) rotate(180deg)`},{transform:`translate(${dx}px,${dy}px) scale(.2) rotate(540deg)`}],{duration:850,easing:'cubic-bezier(.4,0,.6,1)'}).onfinish=()=>{
      f.remove();cart.classList.remove('fx-bump');void cart.offsetWidth;cart.classList.add('fx-bump');
      for(let i=0;i<14;i++){const p=document.createElement('i'),t=i/14*6.283;p.className='fx-spark';
        Object.assign(p.style,{left:b.left+b.width/2+'px',top:b.top+b.height/2+'px'});document.body.appendChild(p);
        p.animate([{opacity:1},{transform:`translate(${Math.cos(t)*65}px,${Math.sin(t)*65}px) scale(0)`,opacity:0}],{duration:550,easing:'ease-out'}).onfinish=()=>p.remove()}
    };
  });

  // حركة اللوغو: يتجمّع من قطع، ينبض بوهج، ثم يطير إلى مكانه في الهيدر
  const template=$('.fx-intro').cloneNode(true);
  function playLogo(el){
    const logo=el.querySelector('.fx-logo'),header=$('.site-header .brand>img'),src=header.getAttribute('src');
    el.style.animation='none';
    for(let n=0;n<25;n++){
      const t=document.createElement('i'),x=n%5,y=n/5|0;
      Object.assign(t.style,{left:x*20+'%',top:y*20+'%',backgroundImage:`url(${src})`,backgroundPosition:`${x*25}% ${y*25}%`});
      logo.appendChild(t);
      t.animate([{transform:`translate(${(Math.random()-.5)*900}px,${(Math.random()-.5)*900}px) rotate(${(Math.random()-.5)*720}deg) scale(0)`,opacity:0},{transform:'none',opacity:1}],{duration:1000,delay:Math.random()*300,easing:'cubic-bezier(.2,1.2,.3,1)',fill:'both'});
    }
    el.querySelectorAll('.fx-ring').forEach((r,i)=>r.animate([{opacity:1,transform:'scale(.3)'},{opacity:0,transform:'scale(4)'}],{duration:900,delay:1250+i*200,easing:'ease-out'}));
    logo.animate([{scale:1},{scale:1.3,filter:'drop-shadow(0 0 45px #ff7a1a)'},{scale:1}],{duration:500,delay:1250});
    let done=false;
    function leave(){
      if(done)return;done=true;
      const a=logo.getBoundingClientRect(),b=header.getBoundingClientRect();
      el.querySelector('.fx-bg').animate([{opacity:1},{opacity:0}],{duration:700,fill:'forwards'});
      logo.animate([{transform:'none'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${b.width/a.width}) rotate(360deg)`}],{duration:750,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=()=>{el.remove();header.classList.add('fx-bump');setTimeout(()=>header.classList.remove('fx-bump'),500)};
    }
    setTimeout(leave,2100);el.addEventListener('click',leave);
  }
  playLogo($('.fx-intro'));
  // الضغط على اللوغو يعيد الحركة
  $('.site-header .brand').addEventListener('click',()=>{if($('.fx-intro'))return;const el=template.cloneNode(true);document.body.appendChild(el);playLogo(el)});

  // أحرف الاسم تتحرك كموجة
  let i=0;
  const split=node=>[...node.childNodes].forEach(n=>{
    if(n.nodeType!==3){split(n);return}
    n.replaceWith(...[...n.textContent].map(ch=>{const s=document.createElement('span');s.className='fx-letter';s.style.setProperty('--i',i++);s.textContent=ch;return s}));
  });
  const word=$('.site-header .brand>span');word.parentElement.setAttribute('dir','ltr');split(word);
})();
