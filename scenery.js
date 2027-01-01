// Illustrated settings layered into each film scene (drawn in code, no image files)
const R2=(a,b)=>a+Math.random()*(b-a),rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const heartPath='M50 85C-20 40 15-12 50 22C85-12 120 40 50 85Z';
const rose=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 8Q6 40-4 70" stroke="#3f6b4a" stroke-width="3" fill="none"/><ellipse cx="11" cy="38" rx="11" ry="5" fill="#3f6b4a" transform="rotate(-30 11 38)"/>${rep(11,i=>`<ellipse cx="0" cy="${-13+i}" rx="${15-i}" ry="${11-i*.7}" fill="${i%2?'#e0567c':'#a81f4b'}" transform="rotate(${i*67})"/>`)}</g>`;
const gem=(x,y,s)=>`<g class="beat" transform="translate(${x} ${y}) scale(${s})"><g transform="translate(-50 -45)"><path d="${heartPath}" fill="url(#hg)" filter="url(#soft)" opacity=".8"/><path d="${heartPath}" fill="url(#hg)"/><ellipse cx="28" cy="27" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(-35 28 27)"/></g></g>`;
const hills=(c1,c2)=>`<path d="M0 170Q90 110 190 165T400 140V260H0Z" fill="${c1}"/><path d="M0 200Q120 160 240 205T400 185V260H0Z" fill="${c2}"/>`;
const stars=n=>rep(n,()=>`<circle class="tw" cx="${R2(0,400)}" cy="${R2(0,130)}" r="${R2(.4,1.5)}" fill="#fff1d0" style="animation-delay:-${R2(0,3)}s"/>`);
const SET={
garden:()=>hills('#5b2346','#351230')+rep(9,i=>rose(15+i*46,R2(150,195),R2(.6,1))),
sunset:()=>`<circle cx="200" cy="130" r="55" fill="#ffc48a" filter="url(#soft)"/><circle cx="200" cy="130" r="38" fill="#ffe0b0"/>`+hills('#8a3558','#4a1838'),
moon:()=>stars(60)+`<circle cx="310" cy="60" r="28" fill="#fdeec7" filter="url(#soft)"/><circle cx="310" cy="60" r="22" fill="#fff4d8"/>`+hills('#332a5e','#1d1540'),
lake:()=>stars(25)+hills('#4b2a63','#2b2b5c')+rep(16,i=>`<rect class="tw" x="${R2(20,340)}" y="${185+i*4}" width="${R2(20,60)}" height="1.5" fill="#f6c9d8"/>`),
dinner:()=>rep(22,()=>`<circle class="tw" cx="${R2(0,400)}" cy="${R2(20,150)}" r="${R2(5,16)}" fill="#f0c27b" opacity=".3"/>`)+`<ellipse cx="200" cy="215" rx="150" ry="24" fill="#6b1838"/>`+[150,250].map(x=>`<rect x="${x}" y="150" width="6" height="60" fill="#fbe9ec"/><ellipse class="tw" cx="${x+3}" cy="141" rx="6" ry="11" fill="#ffd27a" filter="url(#soft)"/>`).join('')+rose(200,160,1.1),
lanterns:()=>stars(30)+rep(11,i=>`<g class="bob" style="animation-delay:-${i}s"><rect x="${15+i*35}" y="${R2(25,150)}" width="15" height="21" rx="6" fill="#ffb766" filter="url(#soft)"/></g>`)+hills('#42183a','#26102a'),
blossom:()=>`<path d="M-10 40Q90 60 170 30M60 47Q90 90 130 95M410 70Q330 60 270 100" stroke="#5a3340" stroke-width="6" fill="none"/>`+rep(55,i=>`<circle cx="${i%3?R2(0,175):R2(270,400)}" cy="${R2(25,105)}" r="${R2(3,8)}" fill="${i%2?'#f7b3c6':'#d9c2f5'}" opacity=".85"/>`),
clouds:()=>stars(15)+rep(7,i=>`<g class="bob" style="animation-delay:-${i*2}s" filter="url(#soft)" opacity=".55"><ellipse cx="${i*65}" cy="${150+(i%3)*22}" rx="60" ry="24" fill="${i%2?'#f2b6cc':'#bca8ee'}"/></g>`),
arch:()=>stars(35)+`<path d="M95 240V120a105 105 0 01210 0V240" stroke="#f0c27b" stroke-width="5" fill="none"/>`+rep(19,i=>{const a=Math.PI*(1+i/18);return rose(200+105*Math.cos(a),120+105*Math.sin(a),.55)})};
// per reason: setting | handwritten words
const LOOK=('arch:for you;blossom:you;garden:our friendship;clouds:talk to me;sunset:that smile;garden:inside and out;lanterns:tell me everything;blossom:little details;lake:remember this;sunset:becoming;'+
'blossom:so beautiful;clouds:what if;garden:be yourself;moon:dream big;sunset:thinking of you;lanterns:just because;dinner:our first date;clouds:our little world;lanterns:go, you!;garden:happy heart;'+
'lake:friends, then more;moon:on purpose;clouds:butterflies;moon:right here;sunset:laugh & love;garden:let it grow;lake:genuine love;arch:us;lanterns:a new year;arch:you & me?').split(';').map(l=>l.split(':'));
const basePaint=paint;
paint=i=>{basePaint(i);const[set,word]=LOOK[i],layer=$('art').lastChild,deep=i>18,peak=i===27;
 const back=document.createElement('div');back.className='vista';
 back.innerHTML=`<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice"><defs><radialGradient id="hg" cx=".35" cy=".3"><stop stop-color="#ffd1dc"/><stop offset=".5" stop-color="#ef4e79"/><stop offset="1" stop-color="#8e0f3c"/></radialGradient><filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>${SET[set]()}${peak?gem(75,95,.6)+gem(325,95,.6):i%4===1||i>=28?gem(i%8===1?60:340,75,.45):''}</svg>`;
 layer.prepend(back);
 layer.insertAdjacentHTML('beforeend',`<div class="script">${word}</div>`+rep(peak?26:deep?12:i>9?8:5,()=>`<u style="left:${R2(0,100)}%;--d:${R2(-14,0)}s;--t:${R2(deep?11:8,deep?17:13)}s;--s:${R2(.6,1.5)}"></u>`));
 document.body.dataset.act=peak?'peak':deep?'deep':''};
addEventListener('pointermove',e=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;$('art').style.translate=`${(e.clientX/innerWidth-.5)*-12}px ${(e.clientY/innerHeight-.5)*-8}px`});
paint(0);
