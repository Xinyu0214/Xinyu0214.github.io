const pair = document.querySelector('.pair');
for (const title of ['Fixed', 'Adaptive']) {
  pair.insertAdjacentHTML('beforeend', '<div><svg aria-hidden="true" viewBox="-100 -100 200 200"><circle r="94" fill="#092d30" stroke="#52827c"/><path d="M-34 -47 H34 L-16 52" fill="none" stroke="#fffbea" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><rect x="-66" y="-61" width="132" height="28" rx="4" fill="#d4fb7b" fill-opacity=".25" stroke="#d4fb7b" stroke-width="2"/></svg>'+title+'</div>');
}
const slider = document.querySelector('#angle');
function rotate() {
  const a = Number(slider.value);
  document.querySelector('output').value = a+'°';
  document.querySelectorAll('path, .pair div:last-child rect').forEach(el => el.setAttribute('transform','rotate('+a+')'));
  document.querySelector('rect').setAttribute('transform','translate('+(47*Math.sin(a*Math.PI/180))+' '+(47-47*Math.cos(a*Math.PI/180))+')');
}
slider.oninput = rotate;
rotate();

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const button = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let running = !reduced.matches, phase = 0, frame, tilt = 0;
function draw() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const mobile = w <= 760;
  const width = mobile ? w : w*.51;
  const height = mobile ? 190 : h*.72;
  ctx.clearRect(0,0,w,h);
  for (let row=0;row<55;row++) {
    const v = row/54;
    ctx.beginPath();
    for (let i=0;i<=220;i++) {
      const u=i/220, t=u*7+phase+v*2;
      const envelope=Math.sin(Math.PI*u);
      const wave=.26*Math.sin(t+tilt)+.13*Math.sin(2*t-v*5);
      const y=(mobile?h-150:h*.49)+height*((v-.5)*.55+wave*envelope);
      ctx.lineTo(w-width+width*u,y);
    }
    ctx.strokeStyle='hsla('+(78+v*100)+',85%,72%,.77)';
    ctx.stroke();
  }
}
function resize() {
  const scale=Math.min(devicePixelRatio,2);
  canvas.width=canvas.clientWidth*scale;
  canvas.height=canvas.clientHeight*scale;
  ctx.scale(scale,scale);
  draw();
}
function animate() {
  phase+=.009;
  draw();
  frame=requestAnimationFrame(animate);
}
function playback() {
  cancelAnimationFrame(frame);
  button.textContent=running?'Pause waves':'Play waves';
  if(running) animate();
}
button.onclick=()=>{running=!running;playback()};
reduced.onchange=()=>{running=!reduced.matches;playback()};
canvas.onpointermove=e=>{if(running) tilt=e.offsetY/canvas.clientHeight-.5};
new ResizeObserver(resize).observe(canvas);
resize();
playback();

