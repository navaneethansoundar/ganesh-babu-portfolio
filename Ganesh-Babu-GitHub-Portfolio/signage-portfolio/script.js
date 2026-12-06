const pages=[...document.querySelectorAll('.page')];
const links=[...document.querySelectorAll('.nav-link')];
const nav=document.querySelector('.nav');
function showPage(id){
  if(!document.getElementById(id)) return;
  pages.forEach(page=>page.classList.toggle('active',page.id===id));
  links.forEach(link=>link.classList.toggle('active',link.dataset.page===id));
  nav.classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:'smooth'});
  history.replaceState(null,'','#'+id);
}
links.forEach(link=>link.addEventListener('click',()=>showPage(link.dataset.page)));
document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>showPage(button.dataset.go)));
document.querySelector('.menu-toggle').addEventListener('click',()=>{
  const opened=nav.classList.toggle('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(opened));
});
const initial=location.hash.slice(1);
if(initial && document.getElementById(initial)) showPage(initial);
