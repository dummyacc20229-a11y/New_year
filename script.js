const R=`I genuinely admire you|There’s something about you that catches my attention, and it’s not something I can easily put into words.
I appreciate the friendship we’ve built|Having you in my life is something I don’t take for granted, and I’d love to see what else this beautiful connection could become.
I already enjoy talking to you|And the thought of having even more reasons to talk to you makes me smile.
your smile has a way of making ordinary moments feel special|I’d love to have more reasons to see that smile.
I find you beautiful, inside and out|But I’m discovering that there’s so much more about you to admire beyond your physical appearance.
I want to be someone you can share everything with|Your exciting news, your worries, your random thoughts and even those little things you think nobody would be interested in.
I’d love to discover all your little details|Your favourite songs, your habits, your pet peeves, your dreams and all the things that make you uniquely you.
I want us to create beautiful memories|More laughter, more adventures, more conversations and more moments we’ll randomly remember and smile about.
I admire the person you are|And I’d love to witness the amazing woman you’re continually becoming.
I want to remind you how beautiful you are|And I promise that sometimes I’ll compliment you simply because I can’t help myself. 😂
I’d love to experience the romantic side of what we’ve already built as friends|Imagine all the beautiful possibilities that could come with that.
I want you to feel comfortable being yourself around me|No pretence, no unnecessary pressure, just the freedom to be completely you.
I want to know your dreams and ambitions|I want to understand what you’re working towards and the beautiful things you hope to accomplish.
you’ve become someone I can randomly think about and smile|Sometimes, just remembering something about you is enough to brighten my day.
I’d love to spoil you with affection|Thoughtful gestures, sweet words, unexpected surprises and those little romantic efforts that make someone feel special.
I’d love to take you on beautiful dates|Spend quality time together, explore new places, share meals and create memories beyond our usual conversations.
I want us to have our own little world|Silly nicknames, inside jokes, playful arguments and conversations that nobody else would understand.
I want to be your biggest cheerleader|I want to celebrate your achievements, encourage your ambitions and remind you that you can accomplish amazing things.
I want to understand what makes your heart happy|The things that excite you, the things that comfort you and the little gestures that make you feel appreciated.
there’s something beautiful about friendship growing into love|Two people who already enjoy each other’s company discovering that they could become something even more special.
I want us to be intentional about each other|No unnecessary games, no mixed signals and no making each other constantly question where we stand.
I’d love to experience all those beautiful romantic feelings with you|The butterflies, the random sweet messages, the excitement of seeing each other and the happiness of knowing someone is thinking about you.
I want to be there during both your beautiful and difficult moments|Not just to celebrate with you when life is going well, but also to offer support when things become challenging.
I want us to laugh like best friends and love like partners|A connection where friendship, romance, understanding and genuine affection can coexist beautifully.
I want to build something meaningful with you|Something that isn’t rushed or based on temporary excitement, but something we can both appreciate and nurture.
I believe you deserve genuine love|Love that is sincere, considerate, intentional and consistent. And I’d love the opportunity to show you what that could look like.
I see the possibility of something beautiful between us|I don’t know exactly what the future holds, but I’d genuinely love the opportunity to discover what it feels like to call you my girl, to love you openly, to choose you intentionally and to build something beautiful together. ❤️`;
const $=id=>document.getElementById(id);
$('reasons').innerHTML=R.split('\n').map((l,i)=>{const[t,b]=l.split('|');return `<li><span class="n">${String(i+1).padStart(2,'0')}</span><h3>Because ${t}.</h3><p>${b}</p></li>`}).join('');
const show=a=>{$('q').hidden=!!a;$('y').hidden=a!=='y';$('n').hidden=a!=='n';$('back').hidden=!a};
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>show(b.dataset.a));
$('back').onclick=()=>show();

// Film mode
const q=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scenes=[q('[data-id=intro]'),...document.querySelectorAll('#reasons li'),q('[data-id=final]'),$('ask')];
scenes.forEach((e,i)=>{e.classList.add('scene');if(i>0&&i<28)e.dataset.id='reason-'+String(i).padStart(2,'0')});
document.querySelectorAll('.scene h1,.scene h2,.scene h3,.scene p').forEach(e=>{if(e.id==='tease')return;const w=document.createTreeWalker(e,4),n=[];while(w.nextNode())n.push(w.currentNode);
n.forEach(t=>t.replaceWith(...t.data.split(/(\s+)/).map(x=>{if(!/[\p{L}\p{N}]/u.test(x))return x;const s=document.createElement('span');s.className='w';s.textContent=x;return s})))});
// one art direction per scene: centrepiece | floating pieces | motion | hue | hue 2
const ART=`♥|✦ ❀|fall|340|20
HEART|✦ ❀|fall|345|35
∞|• ✦|orbit|320|270
❝ ❞|♥ …|rise|335|300
☺|● ♥|rise|350|15
❀|✧ ❀|spiral|330|290
✉|♥ ✦|rise|300|260
✿|♪ ★ ✿ ☕|orbit|310|20
FRAMES|♥ ✦|drift|15|330
♛|✧ ✦|twinkle|40|340
GLOW|✧ ✦|twinkle|330|350
❦|❀ ♥|spiral|350|280
☁|○ ✧|drift|260|320
☾|★ ✦ ✧|twinkle|255|280
☀|♥ ✦|burst|25|345
🎁|♥ ✦ ❀|burst|335|40
CANDLES|❀ ✦|rise|350|30
WORDS|♥ ✦|drift|315|270
★|★ ✦ ♥|burst|42|330
♬|♪ ♫ ♥|rise|285|340
MERGE|✦ •|twinkle|345|265
◎|→ ✦|drift|220|320
🦋|♥ ✦ ❀|spiral|290|340
☂|❘ ✧|fall|240|290
⚭|♥ ✦|orbit|330|20
🌱|❀ •|rise|160|320
♡|✦ ❀|spiral|350|38
GRAND|❀ ✦ ♥|fall|348|345
✉|❀ ✦|fall|345|265
HEART|✦ ❀ ♥|rise|340|270`.split('\n').map(l=>l.split('|'));
const heart='<svg viewBox="0 0 100 90"><path pathLength="1" d="M50 85C-20 40 15-12 50 22C85-12 120 40 50 85Z"/></svg>';
const rnd=(a,b)=>a+Math.random()*(b-a),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function paint(i){const[c,bits,move,h1,h2]=ART[i],b=bits.split(' ');
 const centre=c==='HEART'||c==='GRAND'?heart:c==='MERGE'?`<div class="merge">${heart}${heart}</div>${heart}`:c==='FRAMES'?many(3,k=>`<i class="frame" style="--k:${k}">♥</i>`):c==='CANDLES'?many(3,()=>'<i class="candle"></i>'):c==='WORDS'?many(4,k=>`<em style="--k:${k}">${['beautiful','our thing','inside joke','you + me'][k]}</em>`):c==='GLOW'?'<em class="big">beautiful</em>':`<b>${c}</b>`;
 const layer=document.createElement('div');layer.className='layer '+move+' c-'+c;layer.style.cssText=`--a:${h1};--b:${h2}`;
 const n=innerWidth<500?14:24;
 layer.innerHTML=`<div class="sweep"></div><div class="centre">${centre}</div>`+many(n+(i>18?6:0),k=>`<span style="left:${rnd(0,96)}%;top:${rnd(0,90)}%;font-size:${rnd(.7,1.7)}rem;animation-duration:${rnd(6,13)}s;animation-delay:-${rnd(0,12)}s">${b[k%b.length]}</span>`);
 const art=$('art');art.append(layer);while(art.children.length>2)art.firstChild.remove();
 const old=art.children.length>1&&art.firstChild;if(old)setTimeout(()=>old.remove(),1300)}
// timed visual story reveal
let at=0,loaded='',words=[],playing=false,clock=0,tick,gap,ended=false;
const dur=()=>words.length*.42+1;
const now=()=>clock;
const label=()=>$('play').textContent=playing?'Pause':'Play';
const current=()=>at===29&&!$('y').hidden?'yes':at===29&&!$('n').hidden?null:scenes[at].dataset.id;
const undim=()=>words.forEach(w=>w.classList.remove('dim'));
function reveal(){let last;
 words.forEach((w,i)=>{const s=i*.42,d=s>now()+.15;w.classList.toggle('dim',d);if(!d)last=w});
 if(last){const r=last.getBoundingClientRect();if(r.bottom>innerHeight-$('player').offsetHeight-20)scrollBy({top:innerHeight*.35,behavior:'smooth'})}}
function pause(){playing=false;clearInterval(tick);clearTimeout(gap);document.body.classList.add('paused');label()}
function stop(){pause();document.body.classList.remove('paused');undim();ended=false;loaded='';clock=0}
// called only when the scene reveal has finished; Pause also holds the move to the next scene
function done(){ended=true;clearInterval(tick);undim();if(at<29&&!still)gap=setTimeout(()=>go(at+1,true),at===27?4500:1800);else pause()}
function play(){const id=current();if(!id)return;playing=true;label();document.body.classList.remove('paused');
 if(ended&&loaded===id)return done();ended=false;
 if(loaded!==id){loaded=id;clock=0;words=[...(id==='yes'?$('y'):id==='question'?$('q'):scenes[at]).querySelectorAll('.w')]}
 clearInterval(tick);tick=setInterval(()=>{clock+=.1;reveal();if(clock>=dur())done()},100)}
function go(i,keep){const was=keep??playing;stop();at=Math.max(0,Math.min(29,i));
 scenes.forEach((s,j)=>s.classList.toggle('on',j===at));paint(at);
 $('bar').value=Math.min(at,27);$('where').textContent=at===0?'Opening':at<28?`Reason ${at} of 27`:at===28?'As we begin 2027':'The big question';
 $('prev').disabled=at===0;$('next').disabled=at===29;scrollTo(0,0);if(was)play()}
$('play').onclick=()=>{startBgm();playing?pause():play()};
$('replay').onclick=()=>{startBgm();if(!(at===29&&!$('y').hidden))paint(at);else party(true);stop();play()};
$('prev').onclick=()=>{startBgm();go(at-1)};$('next').onclick=()=>{startBgm();go(at+1)};
q('.go').onclick=e=>{e.preventDefault();startBgm();play()};
// looping background soundtrack
const bgm=new Audio('music/soundtrack.mp3');bgm.loop=true;bgm.preload='auto';bgm.volume=0;
let bgmMuted=false,bgmFade;
function fadeBgm(to){clearInterval(bgmFade);bgmFade=setInterval(()=>{const d=to-bgm.volume;if(Math.abs(d)<.03){bgm.volume=to;return clearInterval(bgmFade)}bgm.volume+=d*.18},80)}
function startBgm(){if(bgmMuted)return;
 if(bgm.paused)bgm.play().then(()=>fadeBgm(document.body.classList.contains('won')?.7:.5)).catch(()=>{})}
$('music').onclick=()=>{bgmMuted=!bgmMuted;$('music').textContent=bgmMuted?'Music Off':'Music';$('music').setAttribute('aria-pressed',bgmMuted);
 if(bgmMuted){clearInterval(bgmFade);bgm.pause()}else startBgm()};
const yes=q('.yes'),no=q('[data-a=n]'),TEASE=['Are you sure, beautiful? 🥺','Think about it one more time…','Look how big that YES is getting ❤️','NO is getting very shy…','Looks like there’s only one button left ❤️'];let tries=0;
function refuse(){tries++;yes.style.fontSize=1.05+.35*tries+'rem';yes.style.padding=`${.8+.3*tries}rem ${1.8+.2*tries}rem`;
 no.style.fontSize=1.05-.13*tries+'rem';no.style.padding=`${.8-.13*tries}rem ${1.8-.3*tries}rem`;$('tease').textContent=TEASE[tries-1];
 if(tries>=5){no.hidden=true;yes.focus()}yes.scrollIntoView({block:'center'})}
function reset(){tries=0;yes.style.cssText=no.style.cssText='';no.hidden=false;$('tease').textContent=''}
let raf;function party(on){const c=$('party'),x=c.getContext('2d');cancelAnimationFrame(raf);x.clearRect(0,0,c.width,c.height);if(!on||still)return;
 c.width=innerWidth;c.height=innerHeight;let age=0,p=Array.from({length:260},(_,i)=>({x:rnd(0,c.width),y:rnd(-c.height,0),v:rnd(1,3),s:rnd(8,20),r:rnd(0,6),k:i%3}));
 (function f(){if(document.body.classList.contains('paused'))return raf=requestAnimationFrame(f);x.clearRect(0,0,c.width,c.height);if(++age>720)return;p.forEach(o=>{o.y+=o.v*1.6;o.r+=.03;x.save();x.translate(o.x+Math.sin(o.r)*20,o.y);x.rotate(o.r);x.fillStyle=['#f28ca6','#f0c27b','#c9b3f5'][o.k];
 if(o.k===0){x.font=o.s+'px serif';x.fillText('♥',0,0)}else if(o.k===1)x.fillRect(0,0,o.s/2,o.s/4);else{x.beginPath();x.ellipse(0,0,o.s/2,o.s/3,0,0,7);x.fill()}x.restore()});raf=requestAnimationFrame(f)})()}
let sent=false;
function notifyYes(){if(sent)return;sent=true;
 fetch('https://formspree.io/f/xqpbjnnj',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','Accept':'application/json'},
  body:JSON.stringify({answer:'YES',message:'She clicked YES on 27 Reasons!',noClicksBeforeYes:tries,timestamp:new Date().toISOString()})}).catch(()=>{})}
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{stop();show(b.dataset.a);scrollTo(0,0);if(b.dataset.a==='y'){document.body.classList.add('won');party(true);play();notifyYes();if(!bgmMuted){startBgm();if(!bgm.paused)fadeBgm(.7)}}});
no.onclick=refuse;
$('back').onclick=()=>{reset();stop();show();party();document.body.classList.remove('won');if(!bgmMuted&&!bgm.paused)fadeBgm(.5)};
document.body.classList.add('story');$('player').hidden=false;go(0,false);
