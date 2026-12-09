
// Animate each illustration once, when it actually enters view.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const illustrationObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in-view');
            illustrationObserver.unobserve(entry.target);
        }
    }, { threshold: .3 });
    document.querySelectorAll('.service-art, .delivery-journey').forEach(art => illustrationObserver.observe(art));
}
const heroSlider=document.querySelector('#hero-project-slider'), heroSlides=[...(heroSlider?.querySelectorAll('.hero-project-card')||[])], heroDots=[...document.querySelectorAll('[data-hero-index]')];
let heroCurrent=0;
function showHeroSlide(index){if(!heroSlider||!heroSlides.length)return;heroCurrent=(index+heroSlides.length)%heroSlides.length;heroSlides[heroCurrent].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest',inline:'nearest'});heroSlides.forEach((slide,i)=>slide.classList.toggle('is-active',i===heroCurrent));heroDots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===heroCurrent)));}
document.querySelectorAll('[data-hero-slide]').forEach(button=>button.addEventListener('click',()=>showHeroSlide(heroCurrent+(button.dataset.heroSlide==='next'?1:-1))));heroDots.forEach(dot=>dot.addEventListener('click',()=>showHeroSlide(Number(dot.dataset.heroIndex))));
document.querySelectorAll('.design-compare').forEach(compare=>{
    const choices=[...compare.querySelectorAll('[data-compare-choice]')];
    const panels=[...compare.querySelectorAll('[data-compare-panel]')];
    choices.forEach(button=>button.addEventListener('click',()=>{
        const selected=button.dataset.compareChoice;
        choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
        panels.forEach(panel=>{panel.hidden=panel.dataset.comparePanel!==selected;});
    }));
});
const menuButton=document.querySelector('.menu-toggle'), mobileMenu=document.querySelector('#mobile-menu');
if(menuButton&&mobileMenu){menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));mobileMenu.classList.toggle('is-open',open)});}
const categoryButtons=[...document.querySelectorAll('[data-work-filter]')], workCards=[...document.querySelectorAll('[data-project]')], search=document.querySelector('#work-search'), count=document.querySelector('#work-count');
let workCategory='All work';
function filterWork(){if(!workCards.length)return;const term=(search?.value||'').trim().toLowerCase();let shown=0;for(const card of workCards){const categories=(card.dataset.category||'').split('|');const categoryMatch=workCategory==='All work'||categories.includes(workCategory);const textMatch=!term||card.textContent.toLowerCase().includes(term);card.hidden=!(categoryMatch&&textMatch);if(!card.hidden)shown++;}if(count)count.textContent=`${shown} of ${workCards.length} projects`;}
categoryButtons.forEach(button=>button.addEventListener('click',()=>{workCategory=button.dataset.workFilter;categoryButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterWork()}));search?.addEventListener('input',filterWork);filterWork();
const priceTabs=[...document.querySelectorAll('[data-price-tab]')], panels=[...document.querySelectorAll('[data-price-panel]')];
priceTabs.forEach(tab=>tab.addEventListener('click',()=>{priceTabs.forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));panels.forEach(panel=>panel.hidden=panel.dataset.pricePanel!==tab.dataset.priceTab)}));
const urlParams=new URLSearchParams(location.search);if(urlParams.get('service')){const tab=document.querySelector(`[data-price-tab="${CSS.escape(urlParams.get('service'))}"]`);tab?.click();}
const briefServices=['product','web','commerce','software','brand','growth','cloud','team'];
const chosenService=briefServices.indexOf(urlParams.get('service'));
const briefService=document.querySelector('#brief-service');
if(briefService && chosenService>=0) briefService.selectedIndex=chosenService;
const briefForm=document.querySelector('#brief-form');if(briefForm){briefForm.addEventListener('submit',event=>{event.preventDefault();const fields=['brief-service','brief-problem','brief-timing','brief-budget','brief-name','brief-email'];const vals=Object.fromEntries(fields.map(id=>[id,document.getElementById(id).value.trim()]));const txt=['FIELDWORK STUDIO — PROJECT BRIEF','',`Name: ${vals['brief-name']}`,`Email: ${vals['brief-email']}`,`Service: ${vals['brief-service']}`,`Goal: ${vals['brief-problem']}`,`Timing: ${vals['brief-timing']}`,`Budget: ${vals['brief-budget']}`].join('\n');document.querySelector('#brief-output').value=txt;document.querySelector('#brief-actions').hidden=false;document.querySelector('#brief-status').textContent='Your brief is ready. It has not been sent.';});document.querySelector('#brief-copy')?.addEventListener('click',async()=>{const box=document.querySelector('#brief-output');try{await navigator.clipboard.writeText(box.value);document.querySelector('#brief-status').textContent='Brief copied.';}catch{box.select();document.querySelector('#brief-status').textContent='Brief selected. Use your device’s copy command.';}});document.querySelector('#brief-download')?.addEventListener('click',()=>{const blob=new Blob([document.querySelector('#brief-output').value],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fieldwork-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});}
const roleList=document.querySelector('#job-list');if(roleList){fetch('assets/jobs.json').then(r=>r.json()).then(data=>{const roles=(data.roles||[]).filter(x=>x.open===true);if(!roles.length)return;roleList.replaceChildren(...roles.map(role=>{const article=document.createElement('article');article.className='job-opening';const title=document.createElement('h3');title.textContent=role.title;const meta=document.createElement('p');meta.textContent=[role.location,role.type,role.compensation].filter(Boolean).join(' · ');const desc=document.createElement('p');desc.textContent=role.summary;article.append(title,meta,desc);return article;}));}).catch(()=>{});}
const application=document.querySelector('#application-form');if(application){application.addEventListener('submit',async e=>{e.preventDefault();const status=document.querySelector('#application-status');const data=Object.fromEntries(new FormData(application));const submit=application.querySelector('button[type=submit]');submit.disabled=true;status.textContent='Sending…';try{const response=await fetch('/api/apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw new Error(result.error||'Submission failed.');application.reset();status.textContent='Thanks. Your expression of interest has been received.';}catch(error){status.textContent=location.protocol==='file:'||location.hostname==='127.0.0.1'||location.hostname==='localhost'?'Local preview only: this form does not send or store applications. Configure Cloudflare Pages Functions and the APPLICATIONS D1 database before accepting applications.':'Could not submit. Please try again later.';}finally{submit.disabled=false;}});}
