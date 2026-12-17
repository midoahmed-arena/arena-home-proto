(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  let toastT;
  function toast(msg){
    let t=$('.toast'); if(!t){t=document.createElement('div');t.className='toast';$('.app').appendChild(t);}
    t.textContent=msg; t.classList.add('on'); clearTimeout(toastT);
    toastT=setTimeout(()=>t.classList.remove('on'),1900);
  }
  function openSub(id){
    $$('.sub').forEach(s=>s.classList.toggle('on',s.dataset.sub===id));
    $$('.tabbar .tb').forEach(t=>t.classList.toggle('on',t.dataset.tab===id));
    const s=$(`.sub[data-sub="${id}"]`); if(s) s.scrollTop=0;
  }
  function closeSub(){ $$('.sub').forEach(s=>s.classList.remove('on'));
    $$('.tabbar .tb').forEach(t=>t.classList.toggle('on',t.dataset.tab==='home')); }
  const scrim=$('.scrim'), sheet=$('.sheet');
  function openSheet(html){ $('.sheet-body').innerHTML=html; sheet.classList.add('on'); scrim.classList.add('on'); }
  function closeSheet(){ sheet.classList.remove('on'); scrim.classList.remove('on'); }
  if(location.search.includes('full')){const a=$('.app'),sc=$('.scroller');if(a)a.style.height='auto';if(sc)sc.style.height='auto';}
  window.APP={toast,openSub,closeSub,openSheet,closeSheet};

  function gameSheet(el){
    const n=el.dataset.game, ic=el.dataset.icon||'', meta=el.dataset.meta||'';
    openSheet(`
      <div class="gsh">
        <div class="gsh-top"><img src="${ic}" alt=""><div><h3>${n}</h3><p class="sub">${meta}</p></div></div>
        <button class="btn-solid" data-x="play">العب الآن</button>
        <div class="row">
          <button class="btn-ghost" data-x="friends">مع الأصدقاء</button>
          <button class="btn-ghost" data-x="rules">القواعد</button>
        </div>
      </div>`);
  }
  function matchmake(){
    const m=document.createElement('div'); m.className='modal on';
    m.innerHTML=`<div class="box"><div class="spin"></div>
      <p class="big">بندور على خصم…</p>
      <p class="small" id="mm-note">ثانية واحدة، بنجيبلك حد في نفس مستواك</p>
      <button class="btn-ghost" data-x="cancel">إلغاء</button></div>`;
    $('.app').appendChild(m);
    let n=10; const note=m.querySelector('#mm-note');
    const iv=setInterval(()=>{ n--; note.textContent = n>0? `لسه بندور… ${n}` : 'لقيناك خصم! استعد'; },1000);
    const kill=()=>{clearInterval(iv);m.remove();};
    m.addEventListener('click',e=>{ if(e.target.closest('[data-x=cancel]')||e.target===m){ kill(); toast('اتلغى البحث'); } });
    setTimeout(()=>{ if(m.isConnected){ kill(); toast('لقيناك خصم: كريم — ابدأ الماتش'); } },10500);
  }
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-tab],[data-sub-back],[data-act],[data-game],[data-x]');
    if(!t) return;
    if(t.dataset.tab!==undefined && t.dataset.tab!=='') return openSub(t.dataset.tab);
    if(t.dataset.subBack!==undefined) return closeSub();
    if(t.dataset.game) return gameSheet(t);
    const act=t.dataset.act;
    if(act==='quick') return matchmake();
    if(act==='create') return toast('اتعملت غرفة — الكود ٤٧٢٩');
    if(act==='code') return openSheet(`<h3>دخول بكود</h3><p class="sub">اكتب كود الغرفة اللي صاحبك بعته</p>
      <input class="codein" inputmode="numeric" maxlength="4" placeholder="٤ أرقام">
      <button class="btn-solid" style="margin-top:14px" data-x="join">دخول</button>`);
    if(act==='store') return openSheet(`<h3>المتجر</h3><p class="sub">باقات الكوينز</p>
      <div class="packs">
        <button class="pack"><b>٢٠٠</b><span>كوين</span><i>EGP 25</i></button>
        <button class="pack"><b>٦٠٠</b><span>كوين</span><i>EGP 60</i></button>
        <button class="pack"><b>١٥٠٠</b><span>كوين</span><i>EGP 120</i></button>
      </div>
      <button class="btn-ghost" style="margin-top:14px" data-x="soon">باقي المتجر (استيكارات، براويز، ألقاب)</button>`);
    if(act==='claim'){ t.disabled=true; t.classList.add('claimed'); t.textContent='اتاخدت ✓'; toast('+٥٠ كوين للمكافأة اليومية'); return; }
    if(act==='soon') return toast('جاي في النسخة الجاية');
    if(act==='arena') return toast('بندور على غرفة «امسك نفسك»…');
    if(act==='friends-add') return toast('اتبعت طلب صداقة');
    if(t.dataset.x==='play'||t.dataset.x==='join'||t.dataset.x==='cancel') { closeSheet(); return; }
  });
  scrim&&scrim.addEventListener('click',closeSheet);
  const demo=new URLSearchParams(location.search).get('demo');
  if(demo){
    setTimeout(()=>{
      if(['friends','tour','rewards','shop'].includes(demo)) openSub(demo);
      else if(demo==='game') document.querySelector('[data-game]').click();
      else if(demo==='match') document.querySelector('[data-act=quick]').click();
      else if(demo==='store') document.querySelector('[data-act=store]').click();
      else if(demo==='code') document.querySelector('[data-act=code]').click();
    },120);
  }
})();
