/* Original Canvas cartoons and arcade scenes. No external assets or services. */
window.FipsV2 = (() => {
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
  const mix = (a,b,t) => a+(b-a)*clamp(t,0,1);
  const ease = t => {t=clamp(t,0,1);return t*t*(3-2*t);};
  function line(c,points,color='#fff2ce',width=8){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
  function circle(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  function star(c,x,y,r=15,color='#ffd365'){c.fillStyle=color;c.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
  function stage(c,label){c.fillStyle='#183e49';c.fillRect(0,0,360,340);c.fillStyle='#25535c';for(let i=0;i<5;i++)c.fillRect(i*90-25,0,40,285);c.fillStyle='#edbc64';c.fillRect(0,284,360,7);c.fillStyle='#122d36';c.fillRect(0,291,360,49);c.fillStyle='#fff2ce';c.font='bold 13px "Trebuchet MS", sans-serif';c.textAlign='left';c.fillText(label,18,25);}
  // Schedule synthesized Foley against the animation clock, never on page load.
  function soundTrack(cues,offset){
    if(state.mute)return;
    try{if(!audioContext||audioContext.state!=='running'){FipsUpgrade.unlock();return null;}
      const anchor=audioContext.currentTime;
      for(const [time,kind] of cues){if(time<offset-.02)continue;const at=anchor+Math.max(0,time-offset),duration=kind==='motor'?.45:kind==='swoosh'?.32:kind==='bonk'?.23:.11;
        if(kind==='swoosh'||kind==='bonk'){const buffer=audioContext.createBuffer(1,Math.ceil(audioContext.sampleRate*duration),audioContext.sampleRate),samples=buffer.getChannelData(0);for(let j=0;j<samples.length;j++)samples[j]=(Math.random()*2-1)*(1-j/samples.length);const source=audioContext.createBufferSource(),filter=audioContext.createBiquadFilter(),ng=audioContext.createGain();source.buffer=buffer;filter.type='lowpass';filter.frequency.setValueAtTime(kind==='bonk'?900:2500,at);filter.frequency.exponentialRampToValueAtTime(100,at+duration);ng.gain.setValueAtTime(.13,at);ng.gain.exponentialRampToValueAtTime(.0001,at+duration);source.connect(filter).connect(ng).connect(audioContext.destination);source.start(at);source.stop(at+duration);tones.push(source);source.onended=()=>{source.disconnect();filter.disconnect();ng.disconnect();tones=tones.filter(t=>t!==source);};}
        const o=audioContext.createOscillator(),g=audioContext.createGain();o.type=kind==='motor'?'sawtooth':kind==='bonk'?'square':kind==='swoosh'?'sawtooth':'triangle';
        o.frequency.setValueAtTime(kind==='motor'?95:kind==='swoosh'?850:kind==='bonk'?170:1100,at);o.frequency.exponentialRampToValueAtTime(kind==='motor'?140:kind==='swoosh'?90:kind==='bonk'?65:380,at+duration);
        g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(kind==='motor'?.025:kind==='swoosh'?.035:.07,at+.006);g.gain.exponentialRampToValueAtTime(.0001,at+duration);
        o.connect(g).connect(audioContext.destination);o.start(at);o.stop(at+duration+.01);tones.push(o);o.onended=()=>{o.disconnect();g.disconnect();tones=tones.filter(t=>t!==o);};
      }
      return anchor;
    }catch{FipsUpgrade.audioStatus('Soundeffekte nicht verfügbar · Ton testen.');}
  }
  function skull(c,x,y,angle){c.save();c.translate(x,y);c.rotate(angle);c.fillStyle='#fff2ce';c.beginPath();c.ellipse(0,0,25,23,0,0,7);c.fill();c.fillRect(-15,10,30,20);circle(c,-10,-1,7,'#183e49');circle(c,10,-1,7,'#183e49');line(c,[[-7,22],[7,22]],'#183e49',3);line(c,[[-5,17],[-5,27]],'#183e49',2);line(c,[[5,17],[5,27]],'#183e49',2);c.fillStyle='#eb7560';c.fillRect(-27,-21,53,7);c.fillRect(-17,-36,34,18);c.restore();}
  function skeletonFrame(c,t,motionReduced){
    const phase=t<4?'TANZ':t<6?'KOPF AB':t<10?'AUFHEBEN':t<12?'FALSCH HERUM':'WEITERTANZEN';
    const q=motionReduced?({TANZ:1,'KOPF AB':5.7,AUFHEBEN:8.5,'FALSCH HERUM':11.5,WEITERTANZEN:14}[phase]):t;
    stage(c,'KLAPPERS KNOCHEN-DISCO');
    const dancing=q<4||q>=12,wave=dancing?Math.sin(q*8):0,bend=q>=6&&q<10?Math.sin((q-6)/4*Math.PI):0;
    const bx=170+(dancing?wave*9:bend*30),by=140+bend*44;
    // Spotlight and little audience are custom drawn, not emoji assets.
    c.fillStyle='#ffd36512';c.beginPath();c.moveTo(175,30);c.lineTo(60,284);c.lineTo(310,284);c.fill();
    c.save();c.globalAlpha=.35;c.fillStyle='#081d24';c.beginPath();c.ellipse(180,281,69,10,0,0,7);c.fill();c.restore();
    line(c,[[bx,by],[bx-2,by+66]],'#fff2ce',10);
    for(let j=0;j<4;j++)line(c,[[bx-22,by+10+j*12],[bx-12,by+17+j*12],[bx+12,by+17+j*12],[bx+22,by+10+j*12]],'#fff2ce',5);
    line(c,[[bx-17,by+70],[bx+17,by+70]],'#fff2ce',9);
    line(c,[[bx-12,by+73],[145-wave*16,242],[132+wave*13,278]],'#fff2ce',9);
    line(c,[[bx+12,by+73],[198+wave*18,241],[221-wave*13,278]],'#fff2ce',9);
    line(c,[[122+wave*13,279],[141+wave*13,279]],'#eb7560',10);line(c,[[211-wave*13,279],[232-wave*13,279]],'#53c3bc',10);
    let hx=bx,hy=by-35,angle=0;
    if(q>=4&&q<6){const p=(q-4)/2;hx=170+p*95;hy=105+155*p*p;angle=p*Math.PI*2;}
    if(q>=6&&q<10){let p=ease((q-7)/3);hx=mix(265,170,p);hy=mix(260,105,p)-Math.sin(p*Math.PI)*45;angle=mix(Math.PI*2,Math.PI*3,p);}
    if(q>=10){hx=bx;hy=by-35;angle=Math.PI;}
    const reaching=q>=6&&q<10;
    line(c,[[bx-20,by+8],[bx-48,by+35+wave*12],[bx-66,by+4-wave*22]],'#fff2ce',8);
    line(c,[[bx+20,by+8],[bx+53,by+34-wave*15],reaching?[hx+14,hy+20]:[bx+68,by+wave*25]],'#fff2ce',8);
    skull(c,hx,hy,angle);
    if(q>=12){for(let j=0;j<4;j++){circle(c,35+j*95,275,12,'#53c3bc');line(c,[[23+j*95,264],[17+j*95,249+wave*6]],'#ffd365',4);line(c,[[47+j*95,264],[53+j*95,249-wave*6]],'#ffd365',4);}star(c,290,70+wave*3,15);star(c,65,107-wave*3,9);}
    c.textAlign='center';c.font='bold 20px "Trebuchet MS", sans-serif';c.fillStyle='#fff2ce';c.fillText(t<4?'Alles im Takt.':t<6?'Bis auf den Kopf.':t<10?'Moment. Den brauch ich.':t<12?'Passt. Ungefähr.':'Sieht nach vorne aus. Irgendwie.',180,320);
    return phase;
  }
  function cartoon(host){
    host.innerHTML='<div class="v2-marquee">16 SEKUNDEN · KNOCHEN-DISCO</div><canvas id="cartoonCanvas" class="v2-canvas" width="360" height="340" role="img" aria-label="Klapper tanzt, verliert den Kopf, hebt ihn auf und tanzt mit umgedrehtem Kopf weiter."></canvas><p id="cartoonCaption" class="v2-caption" aria-live="polite">Ein Kopf. Zwei linke Füsse.</p><div class="controls"><button id="cartoonStart" class="primary">Film ab!</button><button id="cartoonPause" disabled>Pause</button><button id="cartoonReplay">Noch mal</button></div><p class="hint" id="motionNote"></p>';
    const canvas=host.querySelector('canvas'),c=canvas.getContext('2d');let time=0,last=0,raf=0,running=false,oldPhase='',audioAnchor=null,baseTime=0;
    const cues=[[0,'clack'],[.5,'clack'],[1,'clack'],[1.5,'clack'],[2,'clack'],[2.5,'clack'],[3,'clack'],[3.5,'clack'],[4,'swoosh'],[5.98,'bonk'],[7,'swoosh'],[10,'clack'],[11,'bonk'],[12,'clack'],[12.5,'clack'],[13,'clack'],[13.5,'clack'],[14,'clack'],[14.5,'clack'],[15,'clack'],[15.5,'clack']];
    function draw(){const phase=skeletonFrame(c,time,reduced());canvas.dataset.time=time.toFixed(3);canvas.dataset.phase=phase;if(phase!==oldPhase){host.querySelector('#cartoonCaption').textContent=phase==='WEITERTANZEN'?'Kopf verkehrt. Rhythmus stimmt.':phase.toLowerCase();oldPhase=phase;}host.querySelector('#motionNote').textContent=reduced()?'Reduzierte Bewegung: fünf ruhige Standbilder mit demselben Timing.':'';}
    function pause(){running=false;cancelAnimationFrame(raf);stopSound();host.querySelector('#cartoonPause').textContent='Weiter';}
    function tick(now){if(!running)return;time=Math.min(16,audioAnchor===null?time+(now-last)/1000:baseTime+audioContext.currentTime-audioAnchor);last=now;draw();if(time>=16){pause();host.querySelector('#cartoonPause').disabled=true;host.querySelector('#cartoonStart').textContent='Film ab!';return;}raf=requestAnimationFrame(tick);}
    async function play(reset=false){cancelAnimationFrame(raf);stopSound();await FipsUpgrade.unlock();if(!host.isConnected)return;if(reset||time>=16)time=0;running=true;baseTime=time;audioAnchor=soundTrack(cues,time)??null;last=performance.now();host.querySelector('#cartoonPause').disabled=false;host.querySelector('#cartoonPause').textContent='Pause';host.querySelector('#cartoonStart').textContent='Von vorne';raf=requestAnimationFrame(tick);}
    host.querySelector('#cartoonStart').onclick=()=>play(true);host.querySelector('#cartoonReplay').onclick=()=>play(true);host.querySelector('#cartoonPause').onclick=()=>running?pause():play();window.pauseGame=pause;cleanup=()=>{pause();window.pauseGame=null;};draw();
  }
  return {cartoon,stage,circle,line,star,soundTrack,reduced,clamp};
})();
