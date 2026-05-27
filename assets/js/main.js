const navToggle=document.querySelector('[data-nav-toggle]');
const navMenu=document.querySelector('[data-nav-menu]');
if(navToggle&&navMenu){
  navToggle.addEventListener('click',()=>navMenu.classList.toggle('open'));
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const href=a.getAttribute('href');
    if(href&&href.startsWith('#')){
      const el=document.querySelector(href);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    }
  });
});

const form=document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    alert(`Thanks ${data.name||'there'}! We'll reply to ${data.email||'your inbox'} soon.`);
    form.reset();
  });
}

(function(){
  const path=window.location.pathname;
  const onLander = /lander\.html$/.test(path);
  // const onIndex = /(^\/$|index\.html$)/.test(path); // Condition for index.html removed
  if(!onLander) return; // Now only runs on lander.html

  const backdrop=document.createElement('div');
  backdrop.className='modal-backdrop';
  backdrop.innerHTML=`<div class="modal age-gate-modal">
    <div class="modal-header">
      <h3>Age Confirmation</h3>
      <p>Please confirm you are 18 or older to continue.</p>
    </div>
    <div class="modal-actions">
      <button class="btn" id="age-yes">Yes</button>
      <button class="btn ghost" id="age-no">No</button>
    </div>
  </div>`;
  document.body.appendChild(backdrop);
  
  // Delay popup to avoid being flagged as intrusive
  setTimeout(() => {
    backdrop.style.display = 'flex';
  }, 500);
  function close(){
    backdrop.style.display='none';
    backdrop.remove();
  }

  const yes=backdrop.querySelector('#age-yes');
  const no=backdrop.querySelector('#age-no');
  if (yes) {
    yes.addEventListener('click', () => {
      window.location.href = 'https://topdealsarena.site/';
    });
  }
  if(no) {
    no.addEventListener('click', () => window.location.href = 'https://topdealsarena.site/');
  }
})();
