// Самостійні екземпляри класу Slider
class Slider {
 constructor(root, images, options = {}) {
  this.root = root; this.images = images; this.index = 0; this.timer = null;
  this.delay = options.delay ?? 3000; this.showDots = options.dots ?? true;
  root.innerHTML = `<div class="eyebrow">${options.number} / COLLECTION</div><h2>${options.title}</h2><div class="frame"><img alt=""><span class="counter"></span></div><div class="controls"><button data-action="prev" aria-label="Попереднє зображення">←</button><button class="play" data-action="play">Play</button><button data-action="next" aria-label="Наступне зображення">→</button></div><div class="dots"></div><div class="settings"><label>Інтервал <select><option value="1500">1,5 с</option><option value="3000">3 с</option><option value="5000">5 с</option></select></label><label><input type="checkbox"> Навігація Dots</label></div>`;
  this.img = root.querySelector('img'); this.counter = root.querySelector('.counter'); this.dots = root.querySelector('.dots'); this.playButton = root.querySelector('.play');
  images.forEach((_,i)=>{const b=document.createElement('button'); b.className='dot'; b.dataset.index=i; b.setAttribute('aria-label',`Кадр ${i+1}`); this.dots.append(b);});
  const speed=root.querySelector('select'), toggle=root.querySelector('input'); speed.value=this.delay; toggle.checked=this.showDots; this.dots.hidden=!this.showDots;
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return; if(b.dataset.index!==undefined)this.go(Number(b.dataset.index));else if(b.dataset.action==='next')this.go(this.index+1);else if(b.dataset.action==='prev')this.go(this.index-1);else if(b.dataset.action==='play')this.timer===null?this.play():this.stop();});
  speed.addEventListener('change',()=>{this.delay=Number(speed.value);if(this.timer!==null)this.play();});
  toggle.addEventListener('change',()=>{this.showDots=toggle.checked;this.dots.hidden=!this.showDots;}); this.go(0);
 }
 go(i){this.index=(i%this.images.length+this.images.length)%this.images.length;const item=this.images[this.index];this.img.src=item.src;this.img.alt=item.alt;this.counter.textContent=`${this.index+1} / ${this.images.length}`;[...this.dots.children].forEach((b,j)=>{b.classList.toggle('active',j===this.index);b.setAttribute('aria-current',j===this.index?'true':'false');});}
 play(){this.stop();this.timer=setInterval(()=>this.go(this.index+1),this.delay);this.playButton.textContent='Stop';}
 stop(){clearInterval(this.timer);this.timer=null;this.playButton.textContent='Play';}
}
// Вбудовані SVG-ілюстрації: галерея працює без інтернету.
function artwork(type,i){const palettes=[['#172c50','#ecb989','#476e91'],['#241e42','#b8a0d9','#53648d'],['#102f32','#d2c9a1','#497a70']];const [a,b,c]=palettes[(type+i)%3];let shapes='';if(type===0){shapes=`<circle cx="${220+i*220}" cy="155" r="78" fill="${b}"/><path d="M0 560 L240 ${180+i*30} 470 460 710 210 1000 560V600H0Z" fill="${c}"/><path d="M0 600L340 390 590 530 820 360 1000 530V600Z" fill="${a}"/>`;}else if(type===1){for(let j=0;j<6;j++)shapes+=`<rect x="${80+j*150}" y="${130+(j+i)%3*75}" width="115" height="470" fill="${j%2?b:c}" opacity=".8"/>`;}else{for(let j=0;j<9;j++)shapes+=`<ellipse cx="500" cy="300" rx="${90+j*36}" ry="${45+j*20}" transform="rotate(${i*25+j*12} 500 300)" fill="none" stroke="${b}" stroke-width="5" opacity=".65"/>`;}return {src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"><rect width="1000" height="600" fill="${a}"/>${shapes}</svg>`),alt:`Ілюстрація ${type+1}, кадр ${i+1}`};}
['Пейзажі','Архітектура','Абстракція'].forEach((title,i)=>{const el=document.createElement('section');el.className='gallery';document.querySelector('#galleries').append(el);new Slider(el,Array.from({length:4},(_,j)=>artwork(i,j)),{title,number:`0${i+1}`,delay:[3000,5000,1500][i],dots:i!==2});});
