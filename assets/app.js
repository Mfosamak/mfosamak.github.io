/* shared: nav, WhatsApp links, lightbox */
(()=>{
const WA='201066960232',$=id=>document.getElementById(id);
const nav=$('nav'),bg=$('burger'),ddb=$('ddb');
if(bg&&!bg.dataset.on){bg.dataset.on=1;bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
 nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');bg.setAttribute('aria-expanded',false)}})}
if(ddb){ddb.onclick=()=>{const d=ddb.parentElement,o=d.classList.toggle('open');ddb.setAttribute('aria-expanded',o)};
 document.addEventListener('click',e=>{if(!e.target.closest('.dd')){ddb.parentElement.classList.remove('open');ddb.setAttribute('aria-expanded',false)}})}
const def=document.body.dataset.msg||'أهلاً سمك نت، عايز أستفسر عن خدماتكم';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
document.querySelectorAll('.wa-link').forEach(a=>{a.href=wa(a.dataset.msg||def);a.target='_blank';a.rel='noopener'});
// lightbox
const d=document.createElement('dialog');d.id='dlg';d.setAttribute('aria-label','عرض الصورة');
d.innerHTML='<button class="lb-x" aria-label="إغلاق">×</button><button class="lb-nav lb-prev" aria-label="الصورة اللي قبلها">›</button><button class="lb-nav lb-next" aria-label="الصورة اللي بعدها">‹</button><figure><img alt=""><figcaption></figcaption><div class="lb-act"><a class="btn wa" target="_blank" rel="noopener"><svg class="ic"><use href="#wa"/></svg>اطلب شغل مشابه</a></div></figure>';
document.body.append(d);
const im=d.querySelector('img'),cap=d.querySelector('figcaption'),req=d.querySelector('.lb-act a');let list=[],i=0;
const show=()=>{const b=list[i],t=b.dataset.t||b.querySelector('img').alt.replace(' - من أعمال سمك نت','');im.src=b.dataset.s;im.alt=b.querySelector('img').alt;cap.textContent=t;req.href=wa('أهلاً سمك نت، عايز شغل شبه ده: '+t)};
document.addEventListener('click',e=>{const b=e.target.closest('.gal button,.featimg');if(!b)return;list=b.classList.contains('featimg')?[b]:[...b.parentElement.children].filter(x=>!x.hidden);d.querySelectorAll('.lb-nav').forEach(n=>n.hidden=list.length<2);i=list.indexOf(b);show();d.showModal()});
d.querySelector('.lb-x').onclick=()=>d.close();
d.querySelector('.lb-prev').onclick=()=>{i=(i-1+list.length)%list.length;show()};
d.querySelector('.lb-next').onclick=()=>{i=(i+1)%list.length;show()};
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){i=(i+1)%list.length;show()}if(e.key==='ArrowRight'){i=(i-1+list.length)%list.length;show()}});
})();
