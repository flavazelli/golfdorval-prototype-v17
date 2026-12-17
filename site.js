(() => {
 const menu=document.querySelector('.primary-nav'), mobile=document.querySelector('.mobile-toggle');
 const toggles=[...document.querySelectorAll('.nav-toggle')];
 const isMobile=()=>window.matchMedia('(max-width:1050px)').matches;
 function change(toggle,open){toggle.setAttribute('aria-expanded',String(open));document.getElementById(toggle.getAttribute('aria-controls')).hidden=!open;if(!open)delete toggle.dataset.pinned;}
 function closeAll(except){toggles.forEach(t=>{if(t!==except)change(t,false)})}
 function mobileClose(){menu?.classList.remove('mobile-open');mobile?.setAttribute('aria-expanded','false');closeAll();}
 toggles.forEach(toggle=>{
   toggle.addEventListener('click',()=>{const open=isMobile()?toggle.getAttribute('aria-expanded')!=='true':toggle.dataset.pinned!=='true';closeAll(toggle);change(toggle,open);if(open&&!isMobile())toggle.dataset.pinned='true'});
   const group=toggle.closest('.nav-group');
   group.addEventListener('pointerenter',e=>{if(!isMobile()&&e.pointerType==='mouse'){closeAll(toggle);change(toggle,true)}});
   group.addEventListener('pointerleave',e=>{if(!isMobile()&&e.pointerType==='mouse'&&toggle.dataset.pinned!=='true'&&!group.contains(document.activeElement))change(toggle,false)});
   group.addEventListener('focusout',e=>{if(!group.contains(e.relatedTarget))change(toggle,false)});
 });
 mobile?.addEventListener('click',()=>{const op=mobile.getAttribute('aria-expanded')==='true';if(op)mobileClose();else{menu.classList.add('mobile-open');mobile.setAttribute('aria-expanded','true')}});
 document.addEventListener('click',e=>{if(!e.target.closest('.site-header')){closeAll();if(isMobile())mobileClose()}});
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobileClose()));
 window.matchMedia('(max-width:1050px)').addEventListener('change',mobileClose);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=toggles.find(t=>t.getAttribute('aria-expanded')==='true');if(active){change(active,false);active.focus()}else if(menu?.classList.contains('mobile-open')){mobileClose();mobile.focus()}}});
 const dialog=document.querySelector('#booking-dialog');
 document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>{mobileClose();if(dialog&&!dialog.open)dialog.showModal()}));
 dialog?.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.archive-list [data-category]').forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter)}));
 const carousel = document.querySelector('.hero-carousel');
 if (carousel) {
   const track = carousel.querySelector('.hero-slides');
   const slides = [...carousel.querySelectorAll('.hero-slide')];
   const controls = carousel.querySelector('.carousel-controls');
   const count = controls.querySelector('.carousel-count');
   const playback = controls.querySelector('[data-carousel-playback]');
   const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
   let active = 0;
   let playing = !reducedMotion.matches;
   let hovered = false;
   let timer;

   function showSlide(step) {
     slides[active].hidden = true;
     active = (active + step + slides.length) % slides.length;
     slides[active].hidden = false;
     count.textContent = `${active + 1} / ${slides.length}`;
   }

   function updatePlayback() {
     window.clearInterval(timer);
     const rotating = playing && !hovered && !document.hidden;
     track.setAttribute('aria-live', rotating ? 'off' : 'polite');
     playback.dataset.carouselPlayback = playing ? 'playing' : 'paused';
     playback.setAttribute('aria-label', playing ? playback.dataset.pauseLabel : playback.dataset.playLabel);
     if (rotating) timer = window.setInterval(() => showSlide(1), 7000);
   }

   function pausePlayback() {
     playing = false;
     updatePlayback();
   }

   playback.addEventListener('click', () => {
     playing = !playing;
     updatePlayback();
   });
   controls.querySelectorAll('[data-slide-step]').forEach(button => {
     button.addEventListener('click', () => {
       pausePlayback();
       showSlide(Number(button.dataset.slideStep));
     });
   });
   carousel.addEventListener('pointerenter', event => {
     if (event.pointerType !== 'mouse') return;
     hovered = true;
     updatePlayback();
   });
   carousel.addEventListener('pointerleave', event => {
     if (event.pointerType !== 'mouse') return;
     hovered = false;
     updatePlayback();
   });
   carousel.addEventListener('focusin', event => {
     if (event.target.matches(':focus-visible') || track.contains(event.target)) pausePlayback();
   });
   reducedMotion.addEventListener('change', event => {
     if (event.matches) pausePlayback();
   });
   document.addEventListener('visibilitychange', updatePlayback);
   controls.hidden = false;
   updatePlayback();
 }

 document.querySelectorAll('form[data-demo]').forEach(form => {
   form.addEventListener('submit', event => {
     event.preventDefault();
     const french = document.body.dataset.language === 'fr';
     const miniGolf = form.dataset.demo === 'mini-golf';
     const subjects = french
       ? { event: 'Demande de renseignements', miniGolf: 'Demande de groupe pour le mini-golf' }
       : { event: 'Event inquiry', miniGolf: 'Mini-golf group inquiry' };
     const labels = french
       ? { name: 'Nom', email: 'Courriel', phone: 'Téléphone', type: 'Type', date: 'Date', guests: 'Invités', message: 'Détails' }
       : { name: 'Name', email: 'Email', phone: 'Phone', type: 'Event type', date: 'Preferred date', guests: 'Guests', message: 'Details' };
     const subject = `${miniGolf ? subjects.miniGolf : subjects.event} – Golf Dorval`;
     const body = [...new FormData(form)]
       .filter(([, value]) => value.trim())
       .map(([key, value]) => `${labels[key]}: ${value}`)
       .join('\n');
     location.href = `mailto:info@golfdorval.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
   });
 });
})();
