// main.js - split from index.html
function scrollToId(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}

function toggleTheme(){
  const btn = document.getElementById('themeBtn');
  const pressed = btn.getAttribute('aria-pressed') === 'true';
  if(pressed){
    document.documentElement.style.setProperty('--bg','#f8fbff');
    document.documentElement.style.setProperty('--card','#ffffff');
    document.documentElement.style.setProperty('--muted','#7b8aa3');
    document.documentElement.style.setProperty('--primary','#ff6b9a');
    btn.textContent = '🌙';
    btn.setAttribute('aria-pressed','false');
  } else {
    document.documentElement.style.setProperty('--bg','#0f1724');
    document.documentElement.style.setProperty('--card','#0b1220');
    document.documentElement.style.setProperty('--muted','#9aa6b2');
    document.documentElement.style.setProperty('--primary','#7dd3fc');
    btn.textContent = '☀️';
    btn.setAttribute('aria-pressed','true');
  }
}

function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const msgEl = document.getElementById('formMsg');

  if(!name || !email || !message){
    msgEl.textContent = 'Please fill in all fields.';
    return;
  }
  msgEl.textContent = 'Sending...';
  setTimeout(() => {
    msgEl.textContent = 'Thanks ' + name.split(' ')[0] + ' — we received your message!';
    form.reset();
  }, 900);
}

document.getElementById('year').textContent = new Date().getFullYear();
