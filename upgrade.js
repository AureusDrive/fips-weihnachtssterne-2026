/* Shared collection, gesture audio diagnostics and optional offline missions. */
window.FipsUpgrade = (()=>{
  let audioGeneration=0;
  function audioStatus(text){const el=document.getElementById('soundDiagnostic');if(el)el.textContent=text;}
  async function unlock(){
    if(state.mute){audioStatus('Ton ausgeschaltet · oben einschalten.');return false;}
    if(audioContext?.state==='running'){audioStatus('Klangsystem aktiv · hörst du nichts? Ton/Medienlautstärke prüfen.');return true;}
    const generation=++audioGeneration;
    try{
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context)throw new Error('WebAudio fehlt');
      audioContext ||= new Context();
      const resumed=audioContext.resume();
      audioStatus('Ton wird freigegeben …');
      await Promise.race([resumed,new Promise((_,reject)=>setTimeout(()=>reject(new Error('Freigabe wartet')),1800))]);
      if(generation!==audioGeneration)return audioContext.state==='running';
      const ok=audioContext.state==='running';
      audioStatus(ok?'Klangsystem aktiv · hörst du nichts? Ton/Medienlautstärke prüfen.':'Ton blockiert · «Ton testen» erneut antippen.');
      return ok;
    }catch{audioStatus('Ton nicht freigegeben · «Ton testen» antippen oder Browser/Medienlautstärke prüfen.');return false;}
  }
  function install(){
    state.collected=[...new Set((Array.isArray(state.collected)?state.collected:state.opened).filter(n=>Number.isInteger(n)&&n>=1&&n<=24))];
    state.collectionVersion=2;
    if(!state.records||typeof state.records!=='object'||Array.isArray(state.records))state.records={};
    const collection=document.createElement('span');collection.id='calendarJar';collection.className='calendar-jar';collection.textContent='★ '+state.collected.length+'/24';collection.setAttribute('aria-label','Kalendersterne im Glas');document.querySelector('.brand').after(collection);
    const box=document.createElement('aside');box.className='sound-check';box.innerHTML='<button id="testSound">Ton testen</button><span id="soundDiagnostic" role="status">Ton wird erst durch Antippen freigegeben.</span>';document.querySelector('.top').after(box);
    document.getElementById('testSound').onclick=async()=>{if(window.pauseGame)window.pauseGame();if(state.mute){audioStatus('Ton ausgeschaltet · oben einschalten.');return;}stopSound();if(await unlock())FipsV2.soundTrack([[0,'motor'],[.4,'bonk'],[.8,'clack']],0);};
    document.addEventListener('pointerdown',e=>{if(e.target.closest('#activity button, #activity canvas, #mute'))unlock();},{capture:true});
    document.addEventListener('keydown',e=>{if(['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)&&e.target.closest('#activity'))unlock();},{capture:true});
    const extra=document.createElement('details');extra.className='papa-extra';extra.innerHTML='<summary>Extra für gemeinsame Spielzeit</summary><p>Für einen passenden gemeinsamen Tag – zum Beispiel Freitag oder Samstag. Ihr wählt selbst.</p><label>Mission <select id="papaMission"><option value="0">Papa-Verstecken</option><option value="1">Rotes Auto · NFS Heat</option><option value="2">Spielzeugauto-Spur</option><option value="3">Warm / kalt</option></select></label><label>Optional: Dezembertag <select id="papaDay"><option value="">Ohne Datum</option>'+Array.from({length:24},(_,i)=>`<option value="${i+1}">${i+1}. Dezember</option>`).join('')+'</select></label><p id="papaInstructions"></p><p class="hint">Auswahl bleibt nur auf diesem Gerät. Keine Termine werden vorausgesetzt.</p>';
    document.querySelector('footer').prepend(extra);
    const instructions=['Papa versteckt sich, ihr sucht. Dann tauschen! Drei Runden, keine Vorbereitung.','Im vorhandenen NFS Heat ein rotes Auto wählen. Papa und ihr versucht, ein Rennen zu gewinnen. Nach jedem Versuch Fahrer wechseln. Ohne Konsole: mit dem Spielzeugauto zur Ziellinie.','Papa versteckt ein Spielzeugauto und nennt einen sichtbaren Gegenstand als erste Spur. Dort gibt es mündlich die nächste Spur. Drei Spuren bis zum Auto, dann tauschen.','Papa versteckt einen vorhandenen Gegenstand. Mit warm, wärmer, kalt zum Versteck lotsen. Danach darf Papa suchen.'];
    const m=extra.querySelector('#papaMission'),d=extra.querySelector('#papaDay');m.value=String(state.papaMission?.mission??0);d.value=String(state.papaMission?.day??'');
    const show=()=>{extra.querySelector('#papaInstructions').textContent=instructions[Number(m.value)]||instructions[0];};show();m.onchange=d.onchange=()=>{state.papaMission={mission:Number(m.value),day:d.value};persist();show();};
  }
  function fly(from,to,symbol='★'){
    if(!from||!to)return;const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),s=document.createElement('span');s.className='flying-point';s.textContent=symbol;s.style.left=a.left+a.width/2+'px';s.style.top=a.top+a.height/2+'px';document.body.append(s);
    const anim=s.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.5)`}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:650,easing:'ease-in',fill:'forwards'});anim.onfinish=()=>s.remove();
  }
  function collect(day,button){if(!state.collected.includes(day)){state.collected.push(day);persist();fly(button,document.querySelector('.day-star-jar')||document.querySelector('#calendarJar'));document.querySelector('#calendarJar').textContent='★ '+state.collected.length+'/24';const local=document.querySelector('.day-star-jar');if(local)local.textContent='★ '+state.collected.length+' / 24 Kalendersterne';}button.textContent='★ Im Sternenglas · zur Werkstatt';}
  function record(day,value,lower=false){state.records||={};const previous=state.records[day];state.records[day]={last:value,best:previous&&Number.isFinite(previous.best)?(lower?Math.min(previous.best,value):Math.max(previous.best,value)):value};persist();return state.records[day];}
  function recordLabel(day,suffix=''){const r=state.records?.[day];return r?`Letzte Runde: ${r.last}${suffix} · Rekord: ${r.best}${suffix}`:'Noch keine Runde beendet';}
  function jar(host){const el=document.createElement('div');el.className='point-jar';el.setAttribute('aria-label','Spielpunkte im Glas');el.innerHTML='✦ <b>0</b><small>Spielpunkte · kein Kalenderstern</small>';host.append(el);return count=>{el.querySelector('b').textContent=count;fly(host.querySelector('canvas'),el,'✦');};}
  return {install,unlock,audioStatus,collect,record,recordLabel,jar,fly};
})();
