document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle');
 if(toggle) toggle.addEventListener('click',()=>document.body.classList.toggle('nav-open'));
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.nav-link').forEach(a=>{
   const href=a.getAttribute('href');
   if(href && href.split('/').pop()===current) a.classList.add('active');
 });
 document.addEventListener('click',e=>{
   if(e.target.closest('.main') && document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open');
 });
});
