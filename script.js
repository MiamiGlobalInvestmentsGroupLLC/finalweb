
const header = document.getElementById('header');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10));
const menuBtn = document.getElementById('menu');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', ()=>{
  const open = nav.style.display === 'block';
  nav.style.display = open ? 'none' : 'block';
  menuBtn.setAttribute('aria-expanded', String(!open));
});
document.querySelectorAll('#year').forEach(el=> el.textContent = new Date().getFullYear());
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target);} });
},{threshold:0.2});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
