/* Day 4 only. Endless distance record v1; legacy timed records remain untouched. */
window.FipsDay4 = {mount(host){
  const {circle,line,star}=FipsV2;
  const KEY='4-endless-distance-v1', lanes=[70,180,290];
  let running=false,started=false,ended=false,disposed=false,pending=false,raf=0,last=0;
  let time=0,distance=0,lives=4,lane=1,speed=135,grace=0,jump=0,landing=0,spawn=0,serial=0,objects=[],stars=0;
  state.arcadeScores ||= {};
  host.innerHTML=`<div class="v2-marquee">SCHNEEKURVE · ENDLOS</div><div class="v2-hud"><span id="v2Score"></span><span id="v2Best"></span></div><div id="raceLives" aria-label="4 von 4 Leben">♥ ♥ ♥ ♥</div><canvas id="v2Game" class="v2-canvas" width="360" height="340" tabindex="0" role="img" aria-label="Endlose Schneekurve. Mit Links und Rechts die Spur wechseln. Schanzen springen automatisch."></canvas><div id="v2Actions" class="day4-steering"><button aria-label="Nach links lenken">← Links</button><button aria-label="Nach rechts lenken">Rechts →</button></div><p class="v2-game-help">Links / rechts: Spur wechseln. Goldene Schanzen springen automatisch! Im Flug bist du geschützt. Schnee kostet ein Herz, danach bist du kurz geschützt. Immer schneller, kein Ziel: erst nach vier Treffern ist Schluss.</p><div class="controls"><button class="primary" id="v2Start">Los!</button><button id="v2Pause" disabled>Pause</button></div><p id="result" class="result" role="status"></p>`;
  const canvas=host.querySelector('canvas'),c=canvas.getContext('2d'),hud=host.querySelector('#v2Score'),best=host.querySelector('#v2Best'),hearts=host.querySelector('#raceLives'),out=host.querySelector('#result'),pauseButton=host.querySelector('#v2Pause');
  function bestLabel(){best.textContent=`Streckenrekord: ${Math.floor(state.arcadeScores[KEY]||0)} m`;}
  function sound(type){if(running&&!state.mute){stopSound();FipsV2.soundTrack([[0,type]],0);}}
  function record(){const value=Math.floor(distance);if(value>(state.arcadeScores[KEY]||0)){state.arcadeScores[KEY]=value;persist();}bestLabel();}
  function draw(){
    c.fillStyle='#9bcbd3';c.fillRect(0,0,360,340);c.fillStyle='#e9f6ec';c.beginPath();c.moveTo(0,100);c.lineTo(70,12);c.lineTo(160,98);c.lineTo(255,0);c.lineTo(360,103);c.fill();
    c.fillStyle='#47616d';c.fillRect(20,35,320,305);c.setLineDash([15,18]);c.lineDashOffset=distance%33;for(const xx of [125,235])line(c,[[xx,35],[xx,340]],'#d6e5de',3);c.setLineDash([]);
    for(const o of objects){if(o.kind==='snow'){circle(c,o.x,o.y,21,'#f1faf4');circle(c,o.x-13,o.y+5,13,'#d6e8ed');}else if(o.kind==='star')star(c,o.x,o.y,15);else{c.fillStyle='#f6bd48';c.beginPath();c.moveTo(o.x-30,o.y+17);c.lineTo(o.x-30,o.y-13);c.lineTo(o.x+30,o.y-22);c.lineTo(o.x+30,o.y+17);c.fill();line(c,[[o.x-18,o.y+6],[o.x,o.y-7],[o.x+18,o.y+6]],'#61451d',4);}}
    const x=lanes[lane],z=jump>0?Math.sin(Math.PI*(1-jump/.95))*58:0;
    c.fillStyle='#102d3b66';c.beginPath();c.ellipse(x,286,24+z*.12,9,0,0,Math.PI*2);c.fill();
    if(landing>0){c.strokeStyle='#ffe3a0';c.lineWidth=3;c.beginPath();c.ellipse(x,286,27+(1-landing/.3)*30,10,0,0,Math.PI*2);c.stroke();}
    c.save();if(grace>0)c.globalAlpha=.55+.3*Math.sin(time*25)**2;c.translate(x,270-z);c.scale(1+z/260,1+z/260);c.fillStyle='#192d37';for(const dx of [-24,18]){c.fillRect(dx,-23,6,17);c.fillRect(dx,10,6,15);}c.fillStyle='#f16d50';c.fillRect(-19,-30,38,59);c.fillStyle='#b5f1ee';c.fillRect(-14,-21,28,18);c.fillStyle='#ffe384';c.fillRect(-13,20,26,5);c.restore();
    if(jump>0){c.fillStyle='#fff2ce';c.font='bold 20px sans-serif';c.textAlign='center';c.fillText('Juhuu!',x,172);}
    if(!running){c.fillStyle='#102c36e8';c.fillRect(32,140,296,62);c.fillStyle='#fff2ce';c.font='bold 21px sans-serif';c.textAlign='center';c.fillText(ended?'VIER HERZEN VERBRAUCHT':started?'PAUSE':'BEREIT?',180,177);}
    hud.textContent=`${Math.floor(distance)} m · ${stars} ★ · Tempo ${Math.round(speed/135*100)}%`;
    hearts.textContent='♥ '.repeat(lives)+'♡ '.repeat(4-lives);hearts.setAttribute('aria-label',`${lives} von 4 Leben`);
    Object.assign(canvas.dataset,{time:time.toFixed(3),distance:distance.toFixed(1),speed:speed.toFixed(2),lives:String(lives),lane:String(lane),x:String(x),jump:jump.toFixed(3),grace:grace.toFixed(3),running:String(running),ended:String(ended),score:String(stars),objects:JSON.stringify(objects)});
  }
  function pause(){running=false;cancelAnimationFrame(raf);stopSound();record();pauseButton.textContent='Weiter';draw();}
  function finish(){ended=true;pause();pauseButton.disabled=true;out.textContent=`Runde vorbei: ${Math.floor(distance)} Meter und ${stars} Sterne. Noch eine Fahrt?`;}
  function addRow(){const k=serial++,r=Math.floor(Math.random()*3),starLane=(r+1+Math.floor(Math.random()*2))%3;objects.push({x:lanes[r],y:-25,kind:k%3===0?'ramp':'snow'});objects.push({x:lanes[starLane],y:-25,kind:'star'});}
  function tick(now){if(!running||disposed)return;const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;time+=dt;
    // Asymptotic 135→285 px/s, twice the previous acceleration: half increase after 35 s. Never reverses.
    // Rows >=1.15 s apart: >=1.03 s visibility even at the technical speed bound.
    speed=135+150*time/(time+35);distance+=speed*dt*.7;grace=Math.max(0,grace-dt);landing=Math.max(0,landing-dt);
    const wasFlying=jump>0;jump=Math.max(0,jump-dt);if(wasFlying&&!jump){landing=.3;grace=Math.max(grace,.3);sound('clack');}
    spawn-=dt;if(spawn<=0){addRow();spawn=1.45-.3*time/(time+70);}
    for(const o of objects)o.y+=speed*dt;
    objects=objects.filter(o=>{if(o.y>=239&&o.y<307&&o.x===lanes[lane]){if(o.kind==='ramp'){if(!jump){jump=.95;sound('swoosh');}return false;}if(o.kind==='star'){stars++;sound('clack');return false;}if(!jump&&!grace){lives--;grace=1.6;sound('bonk');out.textContent=lives?`Autsch! Noch ${lives} ${lives===1?'Herz':'Herzen'}. Kurz geschützt!`:'';}return false;}return o.y<370;});
    if(lives===0){finish();return;}draw();raf=requestAnimationFrame(tick);
  }
  async function start(){if(pending)return;pending=true;running=false;cancelAnimationFrame(raf);record();stopSound();await FipsUpgrade.unlock();pending=false;if(disposed||!host.isConnected)return;time=distance=grace=jump=landing=spawn=serial=stars=0;speed=135;lives=4;lane=1;objects=[];running=started=true;ended=false;last=performance.now();out.textContent='';host.querySelector('#v2Start').textContent='Neu starten';pauseButton.disabled=false;pauseButton.textContent='Pause';draw();raf=requestAnimationFrame(tick);}
  function move(delta){if(!running)return;lane=Math.max(0,Math.min(2,lane+delta));draw();}
  // One click per native touch activation; no parallel pointer handler/double step.
  host.querySelectorAll('#v2Actions button').forEach((button,i)=>button.onclick=()=>move(i?1:-1));
  canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}};
  host.querySelector('#v2Start').onclick=start;pauseButton.onclick=()=>{if(running)pause();else if(started&&!ended&&!disposed){running=true;last=performance.now();pauseButton.textContent='Pause';raf=requestAnimationFrame(tick);}};
  window.pauseGame=pause;cleanup=()=>{disposed=true;running=false;cancelAnimationFrame(raf);record();stopSound();window.pauseGame=null;};bestLabel();draw();return true;
}};
