/* ====== PERSONALIZA AQUÍ ====== */
const NOMBRE  = "Sara";
const MENSAJE = "Que Dios te bendiga hoy y siempre. ¡Te quiero mucho!";
/* ================================ */

const $ = (id) => document.getElementById(id);
const card = $('card'), cake = $('cake'), blow = $('blow');
$('nombre').textContent  = NOMBRE;
$('mensaje').textContent = MENSAJE;

/* estrellitas de fondo */
for (let i = 0; i < 40; i++){
  const s = document.createElement('i');
  s.className = 'star';
  s.style.left = Math.random()*100 + 'vw';
  s.style.top = Math.random()*100 + 'vh';
  s.style.animationDelay = (Math.random()*3) + 's';
  document.body.appendChild(s);
}

/* inicio: aquí arranca la animación y la música */
$('intro').addEventListener('click', () => {
  $('intro').classList.add('hide');
  document.body.classList.add('start');
  startMusic();
});

/* soplar / encender la vela */
let lit = true;
function toggleCandle(){
  if (lit){
    lit = false;
    cake.classList.add('out');
    blow.textContent = 'Encender de nuevo 🕯️';
    setTimeout(() => { card.classList.add('party'); confetti(90); }, 900);
  } else {
    lit = true;
    cake.classList.remove('out');
    card.classList.remove('party');
    blow.textContent = 'Soplar la vela 🕯️';
  }
}
blow.addEventListener('click', toggleCandle);
cake.addEventListener('click', toggleCandle);

/* confeti */
function confetti(n){
  const colors = ['#ff4d4d','#ffd166','#ffffff','#4aa8ff','#7be36a','#ffb84d'];
  for (let i = 0; i < n; i++){
    const c = document.createElement('i');
    c.className = 'conf';
    c.style.left = Math.random()*100 + 'vw';
    c.style.background = colors[i % colors.length];
    c.style.setProperty('--x', (Math.random()*220-110) + 'px');
    c.style.setProperty('--r', (Math.random()*900-450) + 'deg');
    c.style.setProperty('--d', (2.5 + Math.random()*2.5) + 's');
    c.style.borderRadius = Math.random() > .5 ? '50%' : '2px';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

/* ---------- MÚSICA ---------- */
const bgm = $('bgm'), soundBtn = $('sound');
let muted = false, musicOn = false, usingSynth = false, ctx, master;

/* Si no existe musica.mp3 se genera "Cumpleaños feliz" con Web Audio */
const TUNE = [
  [392,.75],[392,.25],[440,1],[392,1],[523.25,1],[493.88,2],
  [392,.75],[392,.25],[440,1],[392,1],[587.33,1],[523.25,2],
  [392,.75],[392,.25],[783.99,1],[659.25,1],[523.25,1],[493.88,1],[440,1],
  [698.46,.75],[698.46,.25],[659.25,1],[523.25,1],[587.33,1],[523.25,2]
];
function playSynth(){
  if (!ctx){
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : .18;
    master.connect(ctx.destination);
  }
  ctx.resume();
  const beat = .5;
  let t = ctx.currentTime + .1;
  TUNE.forEach(([f, d]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + .03);
    g.gain.exponentialRampToValueAtTime(.001, t + d*beat);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + d*beat + .05);
    t += d*beat;
  });
  setTimeout(playSynth, (t - ctx.currentTime + 2) * 1000);
}
function useSynth(){ if (usingSynth) return; usingSynth = true; playSynth(); }
function startMusic(){
  if (musicOn) return;
  musicOn = true;
  bgm.volume = .5;
  bgm.addEventListener('error', useSynth);
  bgm.play().catch(useSynth);
}
soundBtn.addEventListener('click', () => {
  muted = !muted;
  bgm.muted = muted;
  if (master) master.gain.value = muted ? 0 : .18;
  soundBtn.classList.toggle('off', muted);
});