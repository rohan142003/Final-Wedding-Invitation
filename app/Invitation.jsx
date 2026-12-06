"use client";
import { useEffect } from "react";
export default function Invitation({ bride = false }){
const first = bride ? "Sahana" : "Vishal";
const second = bride ? "Vishal" : "Sahana";
useEffect(()=>{
const controller=new AbortController();const {signal}=controller;

const $=s=>document.querySelector(s), pages=[...document.querySelectorAll('.page')],audio=$('#bgm');let cur=0,opened=false,openedAt=0,userPlayed=false,burstTimer=0,readyTimer=0;
const date=new Date('2027-01-04T12:32:00+05:30');
const fmt=x=>x.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
$('#cal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`${first} & ${second} Wedding`)+'&dates='+fmt(date)+'/'+fmt(new Date(+date+4*36e5))+'&location='+encodeURIComponent('Shri Pramodatma Sabha Bhavana, Hubballi');
function tick(){let s=Math.max(0,Math.floor((date-Date.now())/1000));$('#count').innerHTML=[['Days',s/86400],['Hours',s%86400/3600],['Mins',s%3600/60],['Secs',s%60]].map(([n,v])=>`<div><b>${String(Math.floor(v)).padStart(2,'0')}</b><span>${n}</span></div>`).join('')}tick();const countdownTimer=setInterval(tick,1000);
function reflect(){const active=!audio.paused;$('#snd').classList.toggle('playing',active);$('#snd').firstChild.textContent=active?'♫':'♪';$('#snd').setAttribute('aria-label',active?'Pause music':'Play music')}
$('#snd').addEventListener('click',async e=>{e.stopPropagation();if(audio.paused){try{await audio.play();userPlayed=true}catch(err){alert('Add music.mp3 to the public folder to enable music.')}}else{audio.pause();userPlayed=false}reflect()},{signal});audio.addEventListener('play',reflect,{signal});audio.addEventListener('pause',reflect,{signal});
function go(n){if(n>0&&(!opened||(cur===0&&Date.now()-openedAt<2400)))return;const previous=cur;cur=Math.max(0,Math.min(pages.length-1,n));document.body.dataset.weddingPage=String(cur);if(cur!==previous)sparks=[];if(cur===1&&previous!==1)shower();pages.forEach((p,i)=>p.classList.toggle('active',i===cur));[...$('#dots').children].forEach((b,i)=>b.classList.toggle('on',i===cur));$('#hint').textContent=cur===0&&!opened?'Tap anywhere to open':cur===pages.length-1?'Tap anywhere to begin again':'Tap anywhere to continue'}
function replay(){clearTimeout(burstTimer);clearTimeout(readyTimer);sparks=[];opened=false;document.body.removeAttribute('data-envelope-open');$('#env').classList.remove('open');$('#tip').classList.remove('opening');$('#tip').textContent='Tap the seal to open';$('#welcomeSub').classList.remove('revealed');go(0)}
function openEnv(){if(opened)return;opened=true;openedAt=Date.now();document.body.dataset.envelopeOpen='true';$('#env').classList.add('open');$('#tip').classList.add('opening');$('#welcomeSub').classList.add('revealed');$('#hint').textContent='Opening your invitation…';readyTimer=setTimeout(()=>{$('#tip').textContent='Welcome ✨';$('#tip').classList.remove('opening');$('#hint').textContent='Tap anywhere to continue'},2400);if(!userPlayed)audio.play().then(reflect).catch(()=>{});{burstTimer=setTimeout(()=>{const r=$('#env').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.5,85)},950)}}
$('#env').addEventListener('click',e=>{e.stopPropagation();if(!opened)openEnv();else if(cur===0&&Date.now()-openedAt>=2400)go(1)},{signal});$('#env').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv()}},{signal});
$('#stage').addEventListener('click',e=>{if(e.target.closest('a,button'))return;if(cur===0&&!opened){openEnv();return}if(Date.now()-openedAt<2400)return;if(cur===pages.length-1)replay();else go(cur+1)},{signal});
$('#dots').replaceChildren();for(let i=0;i<pages.length;i++){const b=document.createElement('button');b.setAttribute('aria-label',`Page ${i+1}`);b.onclick=e=>{e.stopPropagation();if(opened&&cur===0&&Date.now()-openedAt<2400)return;if(i===0){replay();return}if(i>0&&!opened)openEnv();go(i)};$('#dots').appendChild(b)}
let touchX=null,touchY=null;window.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY},{passive:true,signal});window.addEventListener('touchend',e=>{if(touchX==null)return;const dx=e.changedTouches[0].clientX-touchX;const dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>85&&Math.abs(dx)>Math.abs(dy)*1.5){if(!opened)openEnv();else if(dx<0&&cur===pages.length-1)replay();else go(cur+(dx<0?1:-1))}touchX=null;touchY=null},{passive:true,signal});window.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){if(!opened)openEnv();else if(cur===pages.length-1)replay();else go(cur+1)}if(e.key==='ArrowLeft')go(cur-1)},{signal});
// Continuous background petals and foreground celebration effects.
const cvs=$('#fx'),fg=$('#fxFront'),c=cvs.getContext('2d'),f=fg.getContext('2d');let frame=0,w,h,petals=[],sparks=[],last=0;const palette=[['#f1b6cb','#a94f76'],['#e5a0b9','#bc648b'],['#f3d99b','#b48b47'],['#e6c17d','#98713b']];
function size(){const d=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;for(const [a,b] of [[cvs,c],[fg,f]]){a.width=w*d;a.height=h*d;b.setTransform(d,0,0,d,0,0)}petals=Array.from({length:28},()=>mk(true))}
const rand=(a,b)=>a+Math.random()*(b-a);
function mk(anywhere){return{x:rand(0,w),y:anywhere?rand(0,h):-30,r:rand(4,12),vy:rand(12,25),vx:rand(-8,8),a:rand(-1.2,1.2),t:rand(0,6.28),age:0,flutter:rand(1.6,4),col:palette[Math.floor(rand(0,4))],alpha:rand(.22,.48),spin:rand(-.6,.6)}}
function leaf(ctx,p){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a+Math.sin(p.age*p.flutter+p.t)*.24);ctx.scale(.76+Math.sin(p.age*2+p.t)*.2,1);ctx.globalAlpha=p.alpha*(p.life===undefined?1:Math.min(1,Math.max(0,p.life*2)));const r=p.r;ctx.fillStyle=p.col[0];ctx.beginPath();ctx.moveTo(0,-r);ctx.bezierCurveTo(-r*.85,-r*.2,-r*.65,r*.65,0,r);ctx.bezierCurveTo(r*.75,r*.5,r*.85,-r*.25,0,-r);ctx.fill();ctx.strokeStyle='#fff2d755';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,r*.8);ctx.quadraticCurveTo(r*.2,0,0,-r*.8);ctx.stroke();ctx.restore()}
function burst(x,y,n){for(let i=0;i<n;i++){const p=mk(false),a=(i/n)*Math.PI*2+rand(-.13,.13),v=rand(100,Math.min(580,Math.max(w,h)*.65));Object.assign(p,{x:x+rand(-12,12),y:y+rand(-10,10),vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,alpha:rand(.75,1),life:rand(4.5,8)});sparks.push(p)}}
function shower(){for(let i=0;i<65;i++){const p=mk(false);Object.assign(p,{y:rand(-300,-10),vx:rand(-40,40),vy:rand(25,85),alpha:rand(.75,1),life:rand(7,10)});sparks.push(p)}}
function loop(now){const dt=Math.min(.035,(now-last)/1000||.016);last=now;c.clearRect(0,0,w,h);f.clearRect(0,0,w,h);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){petals.forEach((p,i)=>{p.age+=dt;p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.age*p.flutter+p.t)*12)*dt;p.a+=p.spin*dt;p.spin*=Math.exp(-dt*.7);if(p.y>h+30)petals[i]=mk(false);leaf(c,p)});sparks=sparks.filter(p=>p.life>0&&p.y<h+50&&p.x>-100&&p.x<w+100);for(const p of sparks){p.age+=dt;p.life-=dt;p.vx*=Math.exp(-dt*.85);p.vy=(p.vy+100*dt)*Math.exp(-dt*.7);p.x+=(p.vx+Math.sin(p.age*p.flutter+p.t)*18)*dt;p.y+=p.vy*dt;p.a+=p.spin*dt;p.spin*=Math.exp(-dt*.7);leaf(f,p)}}frame=requestAnimationFrame(loop)}window.addEventListener('resize',size,{signal});size();go(0);frame=requestAnimationFrame(loop);

return ()=>{controller.abort();clearInterval(countdownTimer);clearTimeout(burstTimer);clearTimeout(readyTimer);cancelAnimationFrame(frame);audio.pause();delete document.body.dataset.weddingPage;delete document.body.dataset.envelopeOpen;$("#dots")?.replaceChildren();};
},[first,second]);
return <>
<audio id="bgm" src="/music.mp3" loop preload="none"></audio>
<div className="bg"></div><canvas id="fx" aria-hidden="true"></canvas><canvas id="fxFront" aria-hidden="true" style={{position:"fixed",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:4}}></canvas>
<button className="mute" id="snd" aria-label="Play music" title="Play or pause wedding music">♪<span></span></button>
<main className="stage relative isolate" id="stage">
<section className="page active">
<p className="eyebrow">You are invited</p>
<div className="env" id="env" role="button" tabIndex="0" aria-label="Open wedding invitation"><div className="back"></div><div className="flapRear" aria-hidden="true"></div><div className="letter"><p className="eyebrow">We welcome you to our</p><div className="script">Wedding</div></div><div className="front"></div><div className="flap"></div><div className="seal"><span>{bride ? "S&V" : "V&S"}</span></div></div>
<p className="tip" id="tip">Tap the seal to open</p>
<p id="welcomeSub" className="sub">And so, our forever begins</p>
</section>
<section className="page">
<div className="coupleTop"><p className="eyebrow">Two souls · One beautiful journey</p><h2 className="names">{first} <em>&amp;</em> {second}</h2><div className="divider"></div><p className="sub">We are getting married</p></div>
<div className="coupleBottom"><p className="date">Monday, January 4, 2027</p><p className="time">12:32 PM</p><div className="count" id="count"></div><a className="btn" id="cal" target="_blank" rel="noopener">Add to calendar</a></div>
</section>
<section className="page"><p className="eyebrow">The venue</p><h1>Where our forever begins</h1><div className="divider"></div><h2 className="venueText">Shri Pramodatma<br />Sabha Bhavana</h2><p className="sub">Uttaradi Matha · Hubballi</p><a className="mapBlend mapPreview" href="https://share.google/nx1ztsKptk2TpQNu4" target="_blank" rel="noopener noreferrer" aria-label="Open wedding venue in Google Maps"><img src="/venue-preview.jpg" alt="Google Maps preview of Shri Pramodatma Sabha Bhavana, Hubballi" /></a><a className="map" href="https://share.google/nx1ztsKptk2TpQNu4" target="_blank" rel="noopener"><strong>Find the celebration</strong><small>3523, KEB Colony, Lingarajnagar South, Karnataka 580031</small><p className="tip">Tap for directions</p></a></section>
<section className="page"><p className="eyebrow">With love</p><h1>We welcome you</h1><div className="divider"></div><p className="sub">Your presence would mean the world to us.</p><p className="script">Thank you</p><h2 className="names">From {first} <em>&amp;</em> {second}</h2><a className="btn rsvp" href="https://forms.gle/TAT7Ff8amXzzGoyz6" target="_blank" rel="noopener noreferrer">RSVP</a><p className="rsvpNote">Kindly confirm your presence</p></section>
</main>
<nav className="nav select-none"><div className="dots" id="dots"></div><p className="hint" id="hint">Tap anywhere to open</p></nav>
</>;
}
