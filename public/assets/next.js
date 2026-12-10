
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
const heroSlider = document.querySelector('#hero-project-slider');

if (heroSlider) {
    const slides = [...heroSlider.querySelectorAll('.hero-project-card')];
    const dots = [...document.querySelectorAll('[data-hero-index]')];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let navigating = false;
    let settleTimer;
    let frame;

    function highlight(index) {
        current = index;
        heroSlider.classList.add('has-interacted');
        slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
        dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
    }

    function settle() {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
            navigating = false;
            heroSlider.classList.remove('is-scrolling');
        }, 160);
    }

    function showSlide(index) {
        const next = (index + slides.length) % slides.length;
        const target = slides[next];
        navigating = true;
        highlight(next);
        heroSlider.classList.add('is-scrolling');
        heroSlider.scrollTo({
            left: heroSlider.scrollLeft + target.getBoundingClientRect().left - heroSlider.getBoundingClientRect().left - 2,
            behavior: reducedMotion.matches ? 'instant' : 'smooth'
        });
        settle();
    }

    heroSlider.addEventListener('scroll', () => {
        heroSlider.classList.add('is-scrolling');
        settle();
        if (navigating || frame) return;
        frame = requestAnimationFrame(() => {
            frame = undefined;
            if (navigating) return;
            const edge = heroSlider.getBoundingClientRect().left + 2;
            const values = slides.map(slide => Math.abs(slide.getBoundingClientRect().left - edge));
            highlight(values.indexOf(Math.min(...values)));
        });
    }, { passive: true });

    for (const event of ['pointerdown', 'wheel']) {
        heroSlider.addEventListener(event, () => { navigating = false; }, { passive: true });
    }

    document.querySelectorAll('[data-hero-slide]').forEach(button => {
        button.addEventListener('click', () => showSlide(current + (button.dataset.heroSlide === 'next' ? 1 : -1)));
    });
    dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.heroIndex))));
}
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

// Duplicate the visible logo strip for a continuous loop; keep duplicate links out of keyboard and screen-reader navigation.
const logoTrack = document.querySelector('.logo-marquee .client-logos');
if (logoTrack) {
  [...logoTrack.children].forEach(item => { const clone=item.cloneNode(true); clone.setAttribute('aria-hidden','true'); clone.querySelectorAll('a').forEach(a=>a.tabIndex=-1); if(clone.matches('a')) clone.tabIndex=-1; logoTrack.append(clone); });
}
// Rotate the dot grid in canvas coordinates so the pointer still tracks the artwork.
const heroCanvas = document.querySelector('.studio-hero-particles');
const heroContext = heroCanvas?.getContext('2d');

if (heroContext) {
    const field = heroCanvas.parentElement;
    const hero = field.closest('.editorial-hero--studio');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const gap = 19;
    const radius = 1.45;
    const angle = 10 * Math.PI / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    let width = 0;
    let height = 0;
    let grid = [];
    let pointer;
    let startedAt;
    let animation;
    let visible = !('IntersectionObserver' in window);

    function draw(elapsed = 0) {
        heroContext.clearRect(0, 0, width, height);
        heroContext.fillStyle = 'rgba(82,101,232,.34)';
        heroContext.beginPath();
        const motionStrength = Math.min(1, elapsed / 450);
        const phase = elapsed * .00072;

        for (const point of grid) {
            let x = point.x;
            let y = point.y;

            if (motionStrength) {
                y += Math.sin(point.x * .009 + point.y * .013 + phase) * 5 * motionStrength;
                if (pointer) {
                    const dx = x - pointer.x;
                    const dy = y - pointer.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance > 0 && distance < 115) {
                        const force = (1 - distance / 115) * 15 * motionStrength;
                        x += dx / distance * force;
                        y += dy / distance * force;
                    }
                }
            }

            heroContext.moveTo(x + radius, y);
            heroContext.arc(x, y, radius, 0, 2 * Math.PI);
        }

        heroContext.fill();
    }

    function animate(timestamp) {
        startedAt ??= timestamp;
        draw(timestamp - startedAt);
        field.classList.add('is-drawing');
        animation = requestAnimationFrame(animate);
    }

    function resize() {
        width = field.clientWidth;
        height = field.clientHeight;
        const pixelRatio = Math.min(devicePixelRatio || 1, 2);
        heroCanvas.width = Math.round(width * pixelRatio);
        heroCanvas.height = Math.round(height * pixelRatio);
        heroContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const centerX = width / 2;
        const centerY = height / 2;
        // Cover all four canvas corners after rotation.
        const halfColumns = Math.ceil((centerX * cos + centerY * sin) / gap) + 1;
        const halfRows = Math.ceil((centerY * cos + centerX * sin) / gap) + 1;
        grid = [];

        for (let row = -halfRows; row <= halfRows; row++) {
            for (let column = -halfColumns; column <= halfColumns; column++) {
                grid.push({
                    x: centerX + gap * (column * cos - row * sin),
                    y: centerY + gap * (column * sin + row * cos)
                });
            }
        }

        draw();
    }

    function updateMotion() {
        cancelAnimationFrame(animation);
        startedAt = undefined;
        field.classList.remove('is-drawing');

        if (visible && !motion.matches && width && height) {
            animation = requestAnimationFrame(animate);
        }
    }

    hero.addEventListener('pointermove', event => {
        const bounds = field.getBoundingClientRect();
        pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer = undefined; }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(field);
    else window.addEventListener('resize', resize, { passive: true });
    motion.addEventListener('change', updateMotion);

    resize();
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateMotion();
        }).observe(field);
    } else {
        updateMotion();
    }
}
