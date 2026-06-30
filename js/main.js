function go(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth'});}
document.querySelectorAll('.tb').forEach(btn=>btn.addEventListener('click',function(){
  const id=this.dataset.id;
  const el=document.getElementById(id);
  if(el){const off=el.getBoundingClientRect().top+window.scrollY-140;window.scrollTo({top:off,behavior:'smooth'});}
  this.closest('.tabs-wrap').querySelectorAll('.tb').forEach(b=>b.classList.remove('active'));
  this.classList.add('active');
}));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    const id=e.target.id;
    const sec=e.target.closest('.cs');
    if(sec){const tb=sec.querySelector(`.tb[data-id="${id}"]`);if(tb){sec.querySelectorAll('.tb').forEach(b=>b.classList.remove('active'));tb.classList.add('active');}}
  }
}),{rootMargin:'-15% 0px -75% 0px'});
document.querySelectorAll('.ss').forEach(s=>io.observe(s));
