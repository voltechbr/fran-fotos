
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const v=document.querySelector('.film>video'),pic=document.querySelector('.film>img');let ok=false,alt=false;
const fallback=()=>{if(!ok&&!alt){alt=true;v.style.display='none';pic.src='video/hero-2.webp'}};
v.addEventListener('playing',()=>{if(!alt){ok=true;v.style.opacity=1}});
v.muted=true;v.play().catch(fallback);setTimeout(fallback,2500);
const $=s=>document.querySelectorAll(s);
if(window.gsap&&window.ScrollTrigger&&!still){
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const l=new Lenis({lerp:.11,anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$('h1 b').forEach(e=>{e.setAttribute('aria-label',e.textContent);e.innerHTML=[...e.textContent].map(c=>`<span class="ch" aria-hidden="true">${c}</span>`).join('')});
$('.split').forEach(e=>e.innerHTML=e.textContent.split(' ').map(w=>`<span class="w"><i>${w}</i></span>`).join(' '));
const mm=gsap.matchMedia();
const st=(trigger,o={})=>({trigger,start:'top bottom',end:'bottom top',scrub:true,...o});
gsap.timeline({defaults:{ease:'expo.out'}})
.from('.film>*',{scale:1.15,duration:2})
.from('.ch',{yPercent:110,duration:1,stagger:.05},'-=1.4')
.from('nav,.copy p,.copy .btn',{opacity:0,y:20,duration:.8,stagger:.1},'-=.6');
gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=80%',scrub:true,pin:true}})
.fromTo('.film',{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(12% 8% 12% 8%)',immediateRender:false},0)
.to('.film>*',{yPercent:6},0)
.to('h1 span:first-child',{xPercent:-25},0).to('h1 span:last-child',{xPercent:20},0)
.to('.copy',{opacity:0},.3);
$('.split').forEach(h=>gsap.from(h.querySelectorAll('i'),{yPercent:110,stagger:.06,duration:.9,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 85%',toggleActions:'play none none reverse'}}));
gsap.fromTo('.about figure',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:st('.about figure',{end:'top 25%'})});
gsap.fromTo('.about img',{scale:1.35},{scale:1,ease:'none',scrollTrigger:st('.about figure')});
const tr=document.querySelector('.track'),dist=()=>{const f=tr.children,l=f[f.length-1];return Math.max(0,l.getBoundingClientRect().right-f[0].getBoundingClientRect().left+innerWidth*.1-innerWidth)};
const h=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.work',start:'top top',end:()=>'+='+dist()*.7,pin:true,scrub:.5,invalidateOnRefresh:true}});
$('.track figure').forEach((f,i)=>{
const s={trigger:f,containerAnimation:h,start:'left right',end:'right left',scrub:true};
gsap.fromTo(f,{y:i%2?90:-30,rotation:i%2?3:-2},{y:i%2?-60:30,rotation:0,ease:'none',scrollTrigger:s});
gsap.fromTo(f,{clipPath:['inset(0 100% 0 0)','inset(100% 0 0 0)','inset(30% 30% 30% 30%)','inset(0 0 100% 0)'][i]},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{...s,end:'left 45%'}});
});
gsap.timeline({scrollTrigger:{trigger:'.sport',start:'top top',end:'+=50%',pin:true,scrub:true}})
.fromTo('.sport .bg',{clipPath:'circle(45% at 50% 50%)',scale:1.2},{clipPath:'circle(75% at 50% 50%)',scale:1,duration:2},0)
.from('.words span',{xPercent:i=>i%2?60:-60,opacity:0,stagger:.4},.3)
.to('.words',{scale:1.08},2);
gsap.fromTo('.bank',{clipPath:'inset(0 12% 0 12%)'},{clipPath:'inset(0 0% 0 0%)',ease:'none',scrollTrigger:st('.bank',{end:'top 30%'})});
gsap.from('footer a.big',{xPercent:-20,opacity:.1,ease:'none',scrollTrigger:st('footer a.big',{end:'top 60%'})});
mm.add('(hover:hover) and (min-width:900px)',()=>{
const c=document.getElementById('cur'),x=gsap.quickTo(c,'x',{duration:.3}),y=gsap.quickTo(c,'y',{duration:.3});
const move=e=>{x(e.clientX);y(e.clientY);const n=e.clientX/innerWidth-.5,m=e.clientY/innerHeight-.5;
c.style.opacity=e.target.closest('.track figure')?1:0;
gsap.to('.track img',{x:n*18,y:m*18,duration:.8,overwrite:'auto'});gsap.to('.copy',{xPercent:n*1.5,duration:.8})};
addEventListener('pointermove',move);return()=>removeEventListener('pointermove',move)});
addEventListener('load',()=>ScrollTrigger.refresh());
}


(()=>{const c=document.querySelector('.cam'),f=document.getElementById('flash');let last=0;
c.addEventListener('click',()=>{if(Date.now()-last<1000)return;last=Date.now();
const peak=matchMedia('(prefers-reduced-motion: reduce)').matches?.35:1;
c.classList.add('on');setTimeout(()=>c.classList.remove('on'),220);
f.animate([{opacity:0},{opacity:peak,offset:.08},{opacity:0}],{duration:650,easing:'ease-out'})})})();
