/* Small original arcade scenes sharing one lifecycle, not a framework. */
window.FipsGames = (() => {
  const modes={1:'glitter',2:'machine',4:'race',6:'mandarin',7:'catch',11:'race',17:'target',18:'race',21:'reaction'};
  function mount(host,day){
    if(day===4)return FipsDay4.mount(host);
    const kind=modes[day];if(!kind)return false;
    const {circle,line,star,stage,soundTrack,clamp,reduced}=FipsV2;
    const racing=kind==='race',catching=['catch','mandarin'].includes(kind),aiming=['glitter','target'].includes(kind);
    const titles={glitter:'GLITZER-ALARM',machine:'TURBO-LABOR',race:day===4?'SCHNEEKURVE':day===11?'NACHTEXPRESS':'STERNEN-RALLYE',mandarin:'MANDARINEN-GRAND-PRIX',catch:'PÄCKLI-PANIK',target:'MÜTZEN-ABWURF',reaction:'NICHT. JETZT. JETZT!'};
    const helps={glitter:'Knopf drücken. Dann die fliegenden Sterne antippen.',machine:'Drei Turbos. Schau, was mit der Maschine passiert.',race:'Links / rechts: ausweichen. Sterne geben Turbo. Schnee kostet Zeit.',mandarin:'Fang die Mandarinen im Korb. Finger bewegen oder Pfeile tippen.',catch:'Päckli fangen. Finger bewegen oder Pfeile tippen.',target:'Bewegte Ziele treffen. Mützen: 2 Punkte. Kleine goldene Flitzer: 3 Punkte.',reaction:'GRÜN: drücken. BLAU und ROT: warten. Acht Signale, Fehler kosten 250 ms.'};
    const originalScores=state.arcadeScores;state.arcadeScores=originalScores&&typeof originalScores==='object'&&!Array.isArray(originalScores)?originalScores:{};
    let hard=false,score=0,time=0,running=false,started=false,ended=false,raf=0,last=0,spawn=0,objects=[],particles=[],x=180,lane=1,distance=0,penalty=0,effect=0,flash=0,wait=0,green=false,reactions=[],attempt=0,bonk=0,serial=0,combo=0,misses=0,noGo=false,errors=0;
    const goal=day===4?1800:day===11?2300:2100;
    host.innerHTML=`<div class="v2-marquee">${titles[kind]}</div><div class="v2-hud"><span id="v2Score">Bereit</span><span id="v2Best"></span></div><canvas id="v2Game" class="v2-canvas" width="360" height="340" tabindex="0" role="img" aria-label="${helps[kind]}"></canvas><p class="v2-game-help">${helps[kind]}</p><div id="v2Actions" class="controls"></div><div class="controls"><button class="primary" id="v2Start">${kind==='glitter'?'ROTEN KNOPF DRÜCKEN':'Los!'}</button><button id="v2Pause" disabled>Pause</button>${kind==='machine'?'':'<button id="v2Hard" aria-pressed="false">Normal</button>'}</div><p id="result" class="result" role="status"></p>`;
    const canvas=host.querySelector('canvas'),c=canvas.getContext('2d'),out=host.querySelector('#result'),hud=host.querySelector('#v2Score'),best=host.querySelector('#v2Best');
    const updateJar=FipsUpgrade.jar(host);const recordLine=document.createElement('p');recordLine.className='new-record';recordLine.textContent=FipsUpgrade.recordLabel(day);host.append(recordLine);
    const key=()=>`${day}-${hard?'hard':'normal'}`;
    function bestLabel(){const b=state.arcadeScores[key()];best.textContent=Number.isFinite(b)?`Best: ${b}${racing?' s':kind==='reaction'?' ms':''}`:'Best: –';best.title=FipsUpgrade.recordLabel(day);}
    function sfx(type='clack'){if(!running)return;stopSound();soundTrack([[0,type]],0);}
    function burst(xx,yy,color='#ffd365'){if(reduced())return;for(let i=0;i<(kind==='glitter'?65:15);i++)particles.push({x:xx,y:yy,vx:Math.cos(i*2.4)*(kind==='glitter'?220:75),vy:Math.sin(i*2.4)*(kind==='glitter'?220:75),life:.7,color});}
    function addObject(){let k=serial++;if(catching)objects.push({id:k,x:30+(k*83)%300,origin:30+(k*83)%300,age:0,y:45,r:17,kind:k%5===4?'star':kind==='mandarin'?'orange':'gift'});
      if(racing){const rows=[[0,1],[2,0],[1,2],[0,2],[1,0],[2,1]];const row=rows[k%rows.length];objects.push({id:k,x:[70,180,290][row[0]],y:55,r:20,kind:'star'},{id:k+.5,x:[70,180,290][row[1]],y:55,r:20,kind:'snow'});}
      if(aiming)objects.push({id:k,x:35+(k*79)%290,y:kind==='target'?110+(k%3)*58:70+(k%4)*43,r:kind==='target'?(k%3===2?18:27):23,kind:kind==='target'?'snowman':'star',age:0});}
    function car(xx,yy){c.fillStyle='#ef7059';c.fillRect(xx-19,yy-30,38,54);c.fillStyle='#a8e4df';c.fillRect(xx-14,yy-19,28,16);c.fillStyle='#152d35';for(const dx of [-23,18]){c.fillRect(xx+dx,yy-20,5,14);c.fillRect(xx+dx,yy+8,5,14);}line(c,[[xx-9,yy+18],[xx+9,yy+18]],'#ffd365',4);}
    function machine(){const wobble=reduced()?0:Math.sin(time*16)*flash*4; c.save();c.translate(180+wobble,195);if(effect===2&&!reduced())c.rotate(Math.sin(time*3)*.18);c.fillStyle='#53a59f';c.fillRect(-95,-45,190,98);c.strokeStyle='#112c36';c.lineWidth=6;c.strokeRect(-95,-45,190,98);c.fillStyle='#f2c769';c.fillRect(-60,-96,120,48);circle(c,-45,2,22,'#ffeed1');circle(c,52,0,24,effect===0?'#ef7059':effect===1?'#a8e4df':'#ffd365');line(c,[[-45,2],[-45+Math.cos(time*5)*17,2+Math.sin(time*5)*17]],'#173e49',4);c.restore();}
    function draw(){stage(c,titles[kind]);
      // Winter games get a snow arena; the laboratory keeps its own indoor stage.
      if(racing||catching||kind==='target'){
        c.fillStyle=day===11?'#15273e':'#73a4ae';c.fillRect(0,0,360,291);
        c.fillStyle='#d8eeea';c.beginPath();c.moveTo(0,150);c.lineTo(75,45);c.lineTo(151,143);c.lineTo(251,29);c.lineTo(360,155);c.lineTo(360,291);c.lineTo(0,291);c.fill();
        c.fillStyle='#b6d9d7';c.beginPath();c.ellipse(70,270,190,95,0,0,7);c.ellipse(295,265,170,90,0,0,7);c.fill();
        for(const xx of [18,338]){line(c,[[xx,92],[xx,226]],'#49696a',5);c.fillStyle='#2e6767';c.beginPath();c.moveTo(xx,75);c.lineTo(xx-28,177);c.lineTo(xx+28,177);c.fill();}
        if(kind==='target'){line(c,[[0,250],[360,250]],'#c39360',8);for(let xx=10;xx<360;xx+=45)line(c,[[xx,234],[xx,282]],'#e8bc82',9);}
      }
      if(racing){c.fillStyle=day===11?'#101f32':'#516a73';c.fillRect(20,45,320,245);c.strokeStyle='#e7d8b6';c.setLineDash([12,16]);c.lineDashOffset=reduced()?0:distance%28;for(let xx of [125,235])line(c,[[xx,45],[xx,289]],'#e7d8b6',3);c.setLineDash([]);c.fillStyle='#ffd365';c.fillRect(20,37,320*clamp(distance/goal,0,1),5);car(x,261);}
      if(catching){if(kind==='mandarin'){// Two distinct original silhouettes: red mitre and brown hood.
        c.fillStyle='#ba4f46';c.beginPath();c.moveTo(35,45);c.lineTo(15,85);c.lineTo(55,85);c.fill();circle(c,35,99,19,'#f0bd8e');line(c,[[23,110],[35,133],[47,110]],'#fff2ce',12);circle(c,320,85,26,'#765342');circle(c,320,91,17,'#f0bd8e');c.fillStyle='#765342';c.fillRect(299,111,42,28);for(let j=0;j<2;j++){const xx=35+((time*(j?49:52)+j*20)%290);circle(c,xx,155+j*37,13,'#f4a43c');line(c,[[xx,155+j*37],[xx+Math.cos(time*8+j)*10,155+j*37+Math.sin(time*8+j)*10]],'#fff2ce',3);}line(c,[[325,140],[325,210]],'#ffd365',3);}
        c.fillStyle='#d19752';c.beginPath();c.moveTo(x-32,271);c.lineTo(x+32,271);c.lineTo(x+24,300);c.lineTo(x-24,300);c.fill();line(c,[[x-35,270],[x+35,270]],'#ffd365',6);}
      if(kind==='machine'||kind==='glitter')machine();
      if(kind==='reaction'){machine();circle(c,180,100,38,green?(noGo?'#8ec8ed':'#8ce4ad'):'#ef7059');c.fillStyle='#163c45';c.textAlign='center';c.font='bold 16px "Trebuchet MS", sans-serif';c.fillText(green?(noGo?'STOPP':'JETZT!'):'WARTE',180,105);}
      for(const o of objects){if(o.kind==='star')star(c,o.x,o.y,o.r);if(o.kind==='snow'){circle(c,o.x,o.y,22,'#d9eeee');circle(c,o.x-10,o.y+5,16,'#eaf5ef');}if(o.kind==='orange'){circle(c,o.x,o.y,17,'#f4a43c');line(c,[[o.x,o.y-15],[o.x+8,o.y-23]],'#8dcc8c',5);}if(o.kind==='gift'){c.fillStyle='#ef7059';c.fillRect(o.x-17,o.y-15,34,30);c.fillStyle='#ffd365';c.fillRect(o.x-3,o.y-15,6,30);c.fillRect(o.x-17,o.y-3,34,6);}if(o.kind==='snowman'){c.save();const scale=o.r/27;c.translate(o.x*(1-scale),o.y*(1-scale));c.scale(scale,scale);circle(c,o.x,o.y+8,27,'#e2f2e7');circle(c,o.x,o.y-20,18,'#fff3d5');circle(c,o.x-6,o.y-24,2,'#173e49');circle(c,o.x+6,o.y-24,2,'#173e49');line(c,[[o.x,o.y-19],[o.x+13,o.y-16]],'#ef9a46',4);c.fillStyle=['#ef7059','#53c3bc','#ffd365'][o.id%3];c.fillRect(o.x-22,o.y-39,44,7);c.fillRect(o.x-13,o.y-53,26,16);c.restore();}}
      if(kind==='machine'&&running){for(let i=0;i<12;i++){const p=(time*.35+i/12)%1;const xx=180+Math.sin(i*2.1+time)*(effect===2?120:70),yy=effect===2?75+p*190:180-p*130;if(effect===1){c.strokeStyle='#a8e4df';c.lineWidth=3;c.beginPath();c.arc(xx,yy,9+i%4*3,0,7);c.stroke();}else if(effect===2){c.fillStyle='#ef7059';c.fillRect(xx,yy,16,12);}else star(c,xx,yy,6+i%3*3);}}
      for(const p of particles){c.globalAlpha=p.life/.7;circle(c,p.x,p.y,3,p.color);}c.globalAlpha=1;
      if(bonk>0){c.fillStyle='#ffd365';c.textAlign='center';c.font='bold 24px "Trebuchet MS", sans-serif';c.fillText('PUFF! +1 s',180,190);}
      if(!running){c.fillStyle='#102c36df';c.fillRect(48,147,264,55);c.textAlign='center';c.fillStyle='#fff2ce';c.font='bold 20px "Trebuchet MS", sans-serif';c.fillText(ended?'NOCH EINE RUNDE?':started?'PAUSE':'BEREIT?',180,181);}
      canvas.dataset.time=time.toFixed(3);canvas.dataset.score=score;canvas.dataset.running=running;canvas.dataset.signal=green?'green':'wait';canvas.dataset.distance=distance.toFixed(1);canvas.dataset.x=x;canvas.dataset.objects=JSON.stringify(objects.map(o=>({x:o.x,y:o.y,kind:o.kind})));
      hud.textContent=racing?`${Math.min(100,Math.floor(distance/goal*100))}% · ${(time+penalty).toFixed(1)} s`:kind==='reaction'?`${attempt}/8 · ${errors} Fehler · ${green?(noGo?'STOPP':'JETZT!'):'Warten …'}`:kind==='machine'?['Glitzer-Turbo','Blasen-Turbo','Rückwärts-Turbo'][effect]:`${score} Punkte · ${Math.max(0,Math.ceil(20-time))} s${catching?' · Combo '+combo:''}`;
    }
    function pause(){running=false;cancelAnimationFrame(raf);stopSound();host.querySelector('#v2Pause').textContent='Weiter';draw();}
    function finish(){ended=true;pause();host.querySelector('#v2Pause').disabled=true;let value=racing?+(time+penalty).toFixed(2):kind==='reaction'?(reactions.length?Math.round(reactions.reduce((a,b)=>a+b)/reactions.length)+errors*250:null):score;
      if(value!==null&&kind!=='machine'){const old=state.arcadeScores[key()];if(!Number.isFinite(old)||(racing||kind==='reaction'?value<old:value>old)){state.arcadeScores[key()]=value;persist();out.textContent='Neue Bestmarke! ';}else out.textContent='Runde fertig! ';out.textContent+=`${value}${racing?' Sekunden':kind==='reaction'?' ms inkl. Fehler (+250 ms)':' Punkte'}.`;bestLabel();}
      else out.textContent='Runde fertig. Noch mal?';if(value!==null){FipsUpgrade.record(day,value,racing||kind==='reaction');recordLine.textContent=FipsUpgrade.recordLabel(day);}}
    function tick(now){if(!running)return;let dt=Math.min((now-last)/1000,.05);last=now;time+=dt;spawn-=dt;flash=Math.max(0,flash-dt);bonk=Math.max(0,bonk-dt);
      if(racing){distance+=dt*(hard?115:95);if(Math.floor(time*2)!==Math.floor((time-dt)*2))sfx('motor');}
      if(spawn<=0&&kind!=='reaction'&&kind!=='machine'){addObject();spawn=aiming?.85:hard?.55:.8;}
      for(const o of objects){if(catching){o.age+=dt;o.x=clamp(o.origin+Math.sin(o.age*1.5+o.id)*38,22,338);o.y+=dt*(100+Math.min(85,time*3)+(hard?30:0));}if(racing)o.y+=dt*(hard?185:135);if(aiming){o.age+=dt;if(!reduced())o.x+=Math.sin(time*2+o.id)*dt*(hard?65:25);}}
      objects=objects.filter(o=>{if((catching||racing)&&o.y>(racing?227:251)&&o.y<305&&Math.abs(o.x-x)<(racing?38:43)){if(o.kind==='snow'){penalty+=1;distance=Math.max(0,distance-35);bonk=.45;sfx('bonk');}else{combo++;score+=catching?(o.kind==='star'?5:1+Math.floor(combo/4)):1;if(racing)distance+=110;burst(o.x,o.y);updateJar(score);sfx();}return false;}if(catching&&o.y>=350){combo=0;misses++;}return o.y<350&&(!aiming||o.age<(hard?2:3.3));});
      for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;p.life-=dt;}particles=particles.filter(p=>p.life>0);
      if(kind==='reaction'&&!green&&time>=wait){green=true;noGo=attempt%3===1;sfx();out.textContent=noGo?'BLAU: NICHT drücken!':'GRÜN: JETZT!';}if(kind==='reaction'&&green&&time-wait>1.25){if(noGo){attempt++;out.textContent='Richtig gewartet!';}else{errors++;attempt++;out.textContent='Grün verpasst.';}green=false;wait=time+1+Math.random()*2;if(attempt>=8){finish();return;}}
      draw();if((racing&&distance>=goal)||(!racing&&kind!=='machine'&&kind!=='reaction'&&time>=20)){finish();return;}raf=requestAnimationFrame(tick);
    }
    async function start(){cancelAnimationFrame(raf);stopSound();await FipsUpgrade.unlock();if(!host.isConnected)return;score=0;updateJar(0);time=0;spawn=0;objects=[];particles=[];x=180;lane=1;distance=0;penalty=0;green=false;wait=1+Math.random()*2;reactions=[];attempt=0;serial=0;combo=0;misses=0;errors=0;noGo=false;bonk=0;flash=1;running=true;started=true;ended=false;last=performance.now();out.textContent='';host.querySelector('#v2Start').textContent='Neu starten';host.querySelector('#v2Pause').disabled=false;host.querySelector('#v2Pause').textContent='Pause';if(kind==='glitter'){burst(180,120);sfx('swoosh');}if(racing)sfx('motor');draw();raf=requestAnimationFrame(tick);}
    function move(delta){if(!running)return;if(racing){lane=clamp(lane+delta,0,2);x=[70,180,290][lane];}else x=clamp(x+delta*40,32,328);draw();}
    function react(){if(!running)return;if(!green||noGo){errors++;if(noGo){attempt++;green=false;}out.textContent='Falsch! Nur bei GRÜN.';wait=time+1+Math.random()*2;sfx('bonk');if(attempt>=8)finish();return;}const ms=Math.round((time-wait)*1000);reactions.push(ms);attempt++;out.textContent=`${ms} ms. Zack!`;green=false;wait=time+1+Math.random()*2;sfx();draw();if(attempt>=8)finish();}
    function point(e){if(!running)return;const r=canvas.getBoundingClientRect(),xx=(e.clientX-r.left)/r.width*360,yy=(e.clientY-r.top)/r.height*340;
      if(catching)x=clamp(xx,32,328);if(racing){lane=clamp(Math.floor(xx/120),0,2);x=[70,180,290][lane];}
      if(aiming&&e.type==='pointerdown'){const target=objects.findLast(o=>Math.hypot(o.x-xx,o.y-yy)<o.r+10||(o.kind==='snowman'&&Math.abs(o.x-xx)<24&&yy>o.y-55&&yy<o.y));if(target){score+=target.kind==='snowman'?(target.id%3===2?3:yy<target.y-32?2:1):1;objects=objects.filter(o=>o!==target);burst(target.x,target.y);updateJar(score);sfx();out.textContent=score+' Trefferpunkte!';}else{out.textContent='Daneben! Nächster Wurf.';sfx('swoosh');}}
      draw();}
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);point(e);};canvas.onpointermove=e=>{if((e.buttons||canvas.hasPointerCapture(e.pointerId))&&(catching||racing))point(e);};
    const actions=host.querySelector('#v2Actions');
    if(catching||racing)buttons(['← Links','Rechts →'],i=>move(i?1:-1),actions);
    if(kind==='reaction')buttons(['JETZT drücken'],react,actions);
    if(kind==='machine')buttons(['Glitzer','Seifenblasen','Rückwärts'],i=>{effect=i;if(!started||ended)start();flash=1;sfx(i===2?'bonk':'swoosh');draw();},actions);
    canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}if(e.code==='Space'&&kind==='reaction'){e.preventDefault();react();}};
    host.querySelector('#v2Start').onclick=start;host.querySelector('#v2Pause').onclick=()=>{if(running)pause();else if(started&&!ended){running=true;last=performance.now();host.querySelector('#v2Pause').textContent='Pause';raf=requestAnimationFrame(tick);}};
    if(host.querySelector('#v2Hard'))host.querySelector('#v2Hard').onclick=()=>{hard=!hard;host.querySelector('#v2Hard').textContent=hard?'Turbo':'Normal';host.querySelector('#v2Hard').setAttribute('aria-pressed',String(hard));bestLabel();if(started)start();};
    window.pauseGame=pause;cleanup=()=>{running=false;cancelAnimationFrame(raf);stopSound();window.pauseGame=null;};bestLabel();draw();return true;
  }
  return {mount};
})();
