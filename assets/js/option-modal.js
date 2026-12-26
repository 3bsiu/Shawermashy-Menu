// نافذة اختيار إجباري: chooseOption(اسم الصنف, المجموعة, دالة التأكيد)
(() => {
  'use strict';
  const dialog=document.getElementById('optionDialog'), form=dialog.querySelector('form');
  const submit=form.querySelector('[type="submit"]');
  let confirmChoice=null;
  window.chooseOption=(name,group,onConfirm)=>{
    confirmChoice=onConfirm;
    dialog.querySelector('#optionTitle').textContent=name;
    dialog.querySelector('legend').textContent=`اختار ${group.label}`;
    dialog.querySelector('.option-list').innerHTML=group.choices.map(c=>`<label class="option-choice"><input type="radio" name="choice" value="${c}" required><span>${c}</span></label>`).join('');
    submit.disabled=true;
    dialog.showModal();
  };
  form.addEventListener('change',()=>{submit.disabled=false});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const value=new FormData(form).get('choice');
    if(!value||!confirmChoice)return;
    const done=confirmChoice;confirmChoice=null;
    dialog.close();done(value);
  });
  dialog.querySelector('.option-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{confirmChoice=null});
})();
