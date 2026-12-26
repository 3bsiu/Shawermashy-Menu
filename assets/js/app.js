(() => {
  'use strict';
  const menu = window.SHAWERMASHY_MENU || [];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const grid=$('#productGrid'), tabs=$('#categoryTabs'), search=$('#menuSearch');
  const drawer=$('#cartDrawer'), backdrop=$('#drawerBackdrop'), toast=$('#toast');
  const cart=new Map(); let activeCategory='all', toastTimer;
  const money=n=>Number(n).toFixed(2);
  const allProducts=menu.flatMap(section=>section.products.map(p=>({...p,category:section.id,categoryTitle:section.title,options:p.options||section.options})));
  const categoryNames=[{id:'all',title:'كل الأصناف'},...menu.map(s=>({id:s.id,title:s.title}))];
  function safeImage(src){return src.split('/').map(encodeURIComponent).join('/').replace(/%2F/g,'/');}
  function renderTabs(){tabs.innerHTML=categoryNames.map(c=>`<button class="category-tab ${c.id===activeCategory?'active':''}" role="tab" aria-selected="${c.id===activeCategory}" data-category="${c.id}">${c.title}</button>`).join('');}
  function renderProducts(){
    const term=search.value.trim().toLocaleLowerCase('ar');
    const filtered=allProducts.filter(p=>(activeCategory==='all'||p.category===activeCategory)&&p.name.toLocaleLowerCase('ar').includes(term));
    $('#resultsCount').textContent=`${filtered.length} صنف متاح`;
    $('#emptyState').hidden=filtered.length>0;
    grid.innerHTML=filtered.map((p,i)=>`<article class="product-card" style="animation-delay:${Math.min(i%8,7)*55}ms"><div class="product-image"><img src="${safeImage(p.image)}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/brand/logo.png'"><span class="product-badge" ${p.tag?'':'hidden'}>${p.tag||''}</span></div><div class="product-info"><div class="product-title-row"><h3 class="product-title">${p.name}</h3><div class="product-price">${money(p.price)} <small>د.أ</small></div></div><p class="product-desc">${p.description||'اختيار شهي من شاورماشي'}</p><button class="add-button" data-add="${p.id}">أضف للسلة <span>＋</span></button></div></article>`).join('');
  }
  function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
  function cartCount(){let n=0;cart.forEach(x=>n+=x.qty);return n}
  function cartTotal(){let n=0;cart.forEach(x=>n+=x.price*x.qty);return n}
  // حفظ السلة على جهاز الزبون لمدة 6 ساعات من آخر تعديل. الأسعار تؤخذ دائمًا من المنيو الحالي.
  const CART_KEY='shawermashy-cart', CART_TTL=6*60*60*1000;
  let savedItems='[]';
  function saveCart(){
    const items=JSON.stringify([...cart.values()].map(p=>[p.id,p.choice,p.qty]));
    if(items===savedItems)return;
    savedItems=items;
    try{localStorage.setItem(CART_KEY,JSON.stringify({at:Date.now(),items}))}catch{}
  }
  function loadCart(){
    try{
      const {at,items}=JSON.parse(localStorage.getItem(CART_KEY));
      if(Date.now()-at>CART_TTL)return;
      JSON.parse(items).forEach(([id,choice,qty])=>{
        const p=allProducts.find(x=>x.id===id);
        if(!p||!Number.isInteger(qty)||qty<1)return;
        const group=window.SHAWERMASHY_OPTIONS[p.options];
        if(group?!group.choices.some(c=>choice===`${group.label}: ${c}`):choice)return;
        const key=choice?`${id}|${choice}`:id;
        cart.set(key,{...p,key,choice,qty});
      });
      savedItems=items;
    }catch{}
  }
  function updateCart(){
    saveCart();
    const count=cartCount(),total=cartTotal();
    $$('.cart-count').forEach(el=>el.textContent=count);
    $('#drawerItemCount').textContent=`(${count})`;
    $('#cartTotal').textContent=money(total);
    const entries=[...cart.values()];
    $('#cartItems').innerHTML=entries.length?entries.map(p=>`<div class="cart-row"><img src="${safeImage(p.image)}" alt="" onerror="this.src='assets/images/brand/logo.png'"><div><h4>${p.name}</h4>${p.choice?`<div class="line-option">${p.choice}</div>`:''}<div class="line-price">${money(p.price*p.qty)} د.أ</div><div class="qty-controls"><button data-qty="${p.key}" data-step="-1" aria-label="تقليل الكمية">−</button><span>${p.qty}</span><button data-qty="${p.key}" data-step="1" aria-label="زيادة الكمية">＋</button></div></div><button class="remove-item" data-remove="${p.key}" aria-label="حذف الصنف">×</button></div>`).join(''):`<div class="cart-empty"><span>🛍️</span><h3>لسه ما اخترت إشي!</h3><p>ضيف أصنافك المفضلة وخلينا نجهز طلبك.</p></div>`;
    suggestExtras();
  }
  // كل (صنف + خيار) عنصر مستقل في السلة.
  function addToCart(p,choice){
    const key=choice?`${p.id}|${choice}`:p.id, old=cart.get(key);
    cart.set(key,{...p,key,choice,qty:old?old.qty+1:1});
    updateCart();document.dispatchEvent(new CustomEvent('cart:added',{detail:p.id}));notify(`انضاف ${p.name} للسلة ✓`);
  }
  const SUGGESTED=['extras-1','extras-4','extras-7','extras-6'];
  function suggestExtras(){
    if(!cart.size||[...cart.values()].some(p=>p.category==='extras'))return;
    const buttons=allProducts.filter(p=>SUGGESTED.includes(p.id)).map(p=>`<button type="button" data-suggest="${p.id}">＋ ${p.name} · ${money(p.price)} د.أ</button>`).join('');
    $('#cartItems').insertAdjacentHTML('beforeend',`<div class="suggest"><h3>ضيف معها؟</h3>${buttons}</div>`);
  }
  function add(id){
    const p=allProducts.find(x=>x.id===id);if(!p)return;
    const group=window.SHAWERMASHY_OPTIONS[p.options];
    if(!group){addToCart(p,'');return}
    window.chooseOption(p.name,group,value=>addToCart(p,`${group.label}: ${value}`));
  }
  function openCart(){drawer.classList.add('open');backdrop.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.classList.add('drawer-open');$('#closeCart').focus()}
  function closeCart(){drawer.classList.remove('open');backdrop.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.classList.remove('drawer-open')}
  function sendOrder(){
    if(!cart.size){notify('السلة فاضية! اختار أصنافك أولاً.');return}
    const delivery=window.checkout.details();
    if(delivery.error){notify(delivery.error);return}
    const name=$('#customerName').value.trim(),note=$('#orderNote').value.trim();
    const lines=['*طلب جديد من الموقع* 👋','',...delivery.lines];
    if(name)lines.push(`👤 الاسم: ${name}`);
    lines.push('','━━━━━━━━━━');
    cart.forEach(p=>{
      lines.push(`▪️ *${p.qty} ×* ${p.name}`);
      if(p.choice)lines.push(`      👈 *${p.choice}*`);
      if(p.category==='shilla-box')lines.push(`      (${p.description})`);
      lines.push(`      ${money(p.price*p.qty)} د.أ`,'');
    });
    lines.push('━━━━━━━━━━',`💰 *المجموع: ${money(cartTotal())} د.أ*`);
    if(note)lines.push('',`📝 *ملاحظات:* ${note}`);
    const url=`https://wa.me/962790059181?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url,'_blank','noopener,noreferrer');
  }
  tabs.addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;renderTabs();renderProducts()});
  search.addEventListener('input',renderProducts);
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(b.dataset.add)});
  $('#cartItems').addEventListener('click',e=>{const s=e.target.closest('[data-suggest]');if(s){add(s.dataset.suggest);return}const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]');if(q){const p=cart.get(q.dataset.qty);if(!p)return;p.qty+=Number(q.dataset.step);if(p.qty<=0)cart.delete(p.key);updateCart()}if(r){cart.delete(r.dataset.remove);updateCart()}});
  ['#floatingCart','#openCartTop','#bannerCart'].forEach(s=>$(s).addEventListener('click',openCart));
  $('#closeCart').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);$('#sendOrder').addEventListener('click',sendOrder);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();$('#menu').scrollIntoView({behavior:'smooth'})}});
  // Scroll progress, sticky header and reveal-on-view animations.
  const header=$('.site-header');
  function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('#scrollProgress').style.width=`${max>0?(scrollY/max)*100:0}%`;header.classList.toggle('scrolled',scrollY>10)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.12});$$('.reveal').forEach(el=>io.observe(el))}else $$('.reveal').forEach(el=>el.classList.add('visible'));
  $('#year').textContent=new Date().getFullYear();renderTabs();renderProducts();loadCart();updateCart();
})();
