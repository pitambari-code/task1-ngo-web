// 1. Count-up animation for the stats
function countUp(el){
  var target=+el.dataset.count, suffix=el.dataset.suffix||'', n=0, step=Math.max(1,Math.ceil(target/80));
  var t=setInterval(function(){
    n=Math.min(n+step,target);
    el.textContent=n.toLocaleString('en-IN')+(n===target?suffix:'');
    if(n===target) clearInterval(t);
  },20);
}

// 2. Reveal-on-scroll + start counters when visible
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(!e.isIntersecting) return;
    if(e.target.dataset.count) countUp(e.target); else e.target.classList.add('show');
    io.unobserve(e.target);
  });
},{threshold:0.2});
document.querySelectorAll('.reveal,[data-count]').forEach(function(el){io.observe(el);});

// 3. Smooth scroll + highlight current nav link
document.documentElement.style.scrollBehavior='smooth';
var links=document.querySelectorAll('nav a'), secs=document.querySelectorAll('section[id]');
var topBtn=document.getElementById('topBtn');
window.addEventListener('scroll',function(){
  var y=window.scrollY+120, cur='';
  secs.forEach(function(sec){ if(y>=sec.offsetTop) cur=sec.id; });
  links.forEach(function(a){ a.classList.toggle('active',a.getAttribute('href')==='#'+cur); });
  topBtn.style.display=window.scrollY>400?'block':'none';
});
topBtn.onclick=function(){window.scrollTo({top:0,behavior:'smooth'});};

// 4. Volunteer form validation (demo only, nothing is sent anywhere)
document.getElementById('volForm').addEventListener('submit',function(ev){
  ev.preventDefault();
  var name=document.getElementById('vname').value.trim(),
      email=document.getElementById('vemail').value.trim(),
      area=document.getElementById('vint').value,
      msg=document.getElementById('formMsg');
  if(name.length<2){msg.textContent='Please enter your name.';return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent='Please enter a valid email.';return;}
  msg.textContent='Thank you, '+name+'! Our team will contact you about '+area+'.';
  this.reset();
});