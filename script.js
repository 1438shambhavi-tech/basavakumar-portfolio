
const menu=document.querySelector('.menu-btn'),links=document.querySelector('.navlinks');
if(menu&&links)menu.addEventListener('click',()=>links.classList.toggle('open'));
const theme=document.querySelector('#themeToggle');
if(theme){if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light');theme.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark')})}
document.querySelectorAll('#year').forEach(x=>x.textContent=new Date().getFullYear());
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(x=>observer.observe(x));
const filters=document.querySelectorAll('.filter'),projects=document.querySelectorAll('.project-card');
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');const cat=btn.dataset.filter;projects.forEach(card=>card.hidden=!(cat==='all'||card.dataset.category===cat))}));
const modal=document.querySelector('#projectModal');
const modalVideo=modal&&modal.querySelector('[data-modal-video]');
const modalVideoSource=modalVideo&&modalVideo.querySelector('source');
const modalImage=modal&&modal.querySelector('[data-modal-image]');
const closeModal=()=>{if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');if(modalVideo&&modalVideoSource){modalVideo.pause();modalVideo.hidden=true;modalVideoSource.removeAttribute('src');modalVideo.load()}if(modalImage){modalImage.hidden=true;modalImage.removeAttribute('src')}};
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{if(!modal)return;modal.querySelector('[data-modal-title]').textContent=btn.dataset.title;modal.querySelector('[data-modal-text]').textContent=btn.dataset.description;if(modalVideo&&modalVideoSource){modalVideo.pause();modalVideoSource.removeAttribute('src');modalVideo.hidden=!btn.dataset.video;if(btn.dataset.video)modalVideoSource.src=btn.dataset.video;modalVideo.load()}if(modalImage){modalImage.hidden=!btn.dataset.image;modalImage.removeAttribute('src');if(btn.dataset.image)modalImage.src=btn.dataset.image}modal.classList.add('open');modal.setAttribute('aria-hidden','false')}));
if(modal){modal.querySelector('.close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()})}
const form=document.querySelector('#contactForm');
if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const name=form.querySelector('#name').value.trim(),email=form.querySelector('#email').value.trim(),message=form.querySelector('#message').value.trim();const subject=encodeURIComponent('Portfolio enquiry from '+name);const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);window.location.href='mailto:brandbasusince@gmail.com?subject='+subject+'&body='+body;});
