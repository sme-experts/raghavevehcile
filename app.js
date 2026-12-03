const dialog=document.getElementById('booking');const form=dialog.querySelector('form');
document.querySelectorAll('[data-book]').forEach(button=>button.addEventListener('click',()=>{form.hidden=false;document.getElementById('form-error').hidden=true;form.reset();form.elements.interest.value=button.dataset.book;document.getElementById('form-title').textContent=button.dataset.book==='EV service'?'Care for your electric.':'Your next move starts here.';dialog.showModal()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
const nextPage=document.getElementById('form-next');
if(location.protocol==='https:'||location.protocol==='http:')nextPage.value=new URL('thank-you.html',location.href).href;
form.addEventListener('submit',event=>{
  const error=document.getElementById('form-error');
  if(location.protocol==='file:'){
    event.preventDefault();error.textContent='Please open the hosted website to submit this form, or call +91 80773 85844.';error.hidden=false;return;
  }
  error.hidden=true;
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===button));document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter)}));
const distance=document.getElementById('distance');distance.addEventListener('input',()=>{document.getElementById('km').value=distance.value;document.getElementById('saving').textContent=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(distance.value*2.25*30)});document.getElementById('year').textContent=new Date().getFullYear();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer:fine)').matches){const stage=document.querySelector('.vehicle-stage');const scooter=document.getElementById('hero-scooter');stage.addEventListener('pointermove',e=>{const rect=stage.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width-.5;const y=(e.clientY-rect.top)/rect.height-.5;scooter.style.transform=`rotate(-5deg) rotateY(${x*18}deg) rotateX(${-y*12}deg) translate(${x*12}px,${y*8}px)`});stage.addEventListener('pointerleave',()=>scooter.style.transform='rotate(-5deg)')}

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.vehicle-card,.founder-panel,.service-visual').forEach(card=>{card.addEventListener('pointermove',e=>{if(!matchMedia('(pointer:fine)').matches)return;const r=card.getBoundingClientRect();card.style.transform=`perspective(1000px) rotateX(${((e.clientY-r.top)/r.height-.5)*-8}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) translateY(-4px)`});card.addEventListener('pointerleave',()=>card.style.transform='')});const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');reveal.unobserve(entry.target)}})},{threshold:.08});document.querySelectorAll('.section-top,.service-copy,.audience-grid article,.founder,.benefits>div').forEach(el=>{el.classList.add('reveal');reveal.observe(el)})}
