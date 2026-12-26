// طريقة الاستلام + حالة الدوام (بتوقيت الأردن، مهما كان توقيت جهاز الزبون)
(() => {
  'use strict';
  const OPEN=11*60+30, CLOSE=60; // 11:30 ظهرًا حتى 1:00 بعد منتصف الليل
  const $=s=>document.querySelector(s), address=$('#address');
  const method=()=>document.querySelector('[name="method"]:checked')?.value;
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Amman',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const isOpen=()=>{const [h,m]=clock.format(new Date()).split(':').map(Number),t=h*60+m;return t>=OPEN||t<CLOSE};
  function showStatus(){
    const open=isOpen();
    document.querySelectorAll('.open-status').forEach(el=>{el.textContent=open?'مفتوح هلأ':'مسكّر هلأ';el.classList.toggle('closed',!open)});
    $('#closedNote').hidden=open;
  }
  showStatus();setInterval(showStatus,30000);
  $('.method-field').addEventListener('change',()=>{address.hidden=method()!=='توصيل'});
  window.checkout={
    // يرجع أسطر الرسالة، أو رسالة خطأ إذا في إشي ناقص
    details(){
      const m=method(), a=address.value.trim();
      if(!m){$('[name="method"]').focus();return {error:'اختار استلام أو توصيل'}}
      if(m==='توصيل'&&!a){address.focus();return {error:'اكتب عنوان التوصيل'}}
      const lines=[`🛵 *${m}*`];
      if(m==='توصيل')lines.push(`📍 العنوان: ${a}`);
      return {lines};
    }
  };
})();
