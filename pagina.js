// Portada: botón grande para empezar la demostración con sonido.
const demo = document.getElementById('demo');
const ver = document.getElementById('ver');
ver.hidden = false;
ver.addEventListener('click', () => { demo.play(); demo.focus(); });
demo.addEventListener('play', () => { ver.hidden = true; paso.pause(); });
demo.addEventListener('ended', () => { ver.hidden = false; });

// Pasos: cada botón repite su fragmento del mismo video.
const paso = document.getElementById('paso');
const pausa = document.getElementById('pausa');
const botones = [...document.querySelectorAll('#pasos button')];
let actual = botones[0];
const de = () => Number(actual.dataset.de);
const hasta = () => Number(actual.dataset.a);

function reproduce() {
  if (!demo.paused) demo.pause();
  if (!paso.getAttribute('src')) paso.src = 'demo-edicion.mp4';
  const salta = () => { paso.currentTime = de(); paso.play().catch(() => {}); };
  if (paso.readyState >= 1) salta();
  else { paso.addEventListener('loadedmetadata', salta, { once: true }); paso.load(); }
}
botones.forEach((b) => b.addEventListener('click', () => {
  actual = b;
  botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  if (!paso.getAttribute('src')) paso.poster = `img/${b.dataset.foto}.jpg`;
  reproduce();
}));
paso.addEventListener('timeupdate', () => {
  if (paso.currentTime >= hasta() || paso.currentTime < de() - 0.5) paso.currentTime = de();
});
pausa.addEventListener('click', () => {
  if (!paso.paused) paso.pause();
  else if (paso.getAttribute('src') && paso.currentTime >= de()) { demo.pause(); paso.play(); }
  else reproduce();
});
const pinta = () => {
  pausa.classList.toggle('va', !paso.paused);
  pausa.setAttribute('aria-label', paso.paused ? 'Reproducir el paso' : 'Pausar el paso');
};
paso.addEventListener('play', pinta);
paso.addEventListener('pause', pinta);
