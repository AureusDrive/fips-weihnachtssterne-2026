/* Public text authoring only. No credentials, remote writes or HTML fields. */
window.FipsContent = (() => {
  const fields={title:180,story:6000,desc:1200,duration:120,extra:6000};
  const labels={title:'Titel',story:'Geschichte / Vorlesetext',desc:'Beschreibung (Durchsicht)',duration:'Dauer (Text, kein Spieltimer)',extra:'Extra für gemeinsame Spielzeit (optional)'};
  const draftKey='fips-2026-author-drafts-v1';
  const base=DAYS.map(d=>({...d})); // AFTER all v2-content metadata patches.
  let published={version:1,days:{}},draft={version:1,days:{}},loadError='',draftError='';
  const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&Object.getPrototypeOf(o)===Object.prototype;
  function validate(input){
    if(!plain(input)||input.version!==1||!plain(input.days)||Object.keys(input).some(k=>!['version','days'].includes(k)))throw Error('Ungültiges Format: version 1 und days erwartet.');
    const out={version:1,days:{}};
    for(const [id,row] of Object.entries(input.days)){
      if(!/^(?:[1-9]|1[0-9]|2[0-4])$/.test(id)||!plain(row))throw Error('Ungültiger Tag: '+id);
      const clean={};
      for(const [key,value] of Object.entries(row)){
        if(key==='audioStale'){if(typeof value!=='boolean')throw Error('audioStale muss true oder false sein.');clean[key]=value;continue;}
        if(!Object.hasOwn(fields,key)||typeof value!=='string'||value.length>fields[key]||(key!=='extra'&&!value.trim())||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value))throw Error('Ungültiges Feld an Tag '+id+': '+key);
        clean[key]=value;
      }
      // Never trust an imported false flag to enable a mismatched legacy clip.
      if(clean.story!==undefined)clean.audioStale=clean.story!==base[Number(id)-1].story;
      else if(clean.audioStale!==true)delete clean.audioStale; // Partial text edits must inherit the published audio status.
      out.days[id]=clean;
    }
    return out;
  }
  function apply(data){for(const [id,row] of Object.entries(data.days))Object.assign(DAYS[Number(id)-1],row);}
  async function load(){
    try{const r=await fetch('content-overrides.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);published=validate(await r.json());apply(published);}catch(e){loadError='Veröffentlichte Textänderungen konnten nicht geladen werden. Grundtexte werden angezeigt. '+e.message;}
    if(params.get('edit')==='1'||params.get('draftPreview')==='1'){
      try{const raw=localStorage.getItem(draftKey);if(raw)draft=validate(JSON.parse(raw));}catch{draftError='Gespeicherter Entwurf nicht lesbar oder Gerätespeicher gesperrt. Exportiere Änderungen als Sicherung.';}
      if(params.get('draftPreview')==='1')apply(draft);
    }
    if(loadError)document.getElementById('globalStatus').textContent=loadError;
    if(params.get('draftPreview')==='1'){
      const banner=document.createElement('div');banner.className='draft-banner';banner.textContent='Entwurf nur auf diesem Gerät – noch nicht veröffentlicht · Datumssperre aufgehoben';document.querySelector('.top').before(banner);
      if(draftError)document.getElementById('globalStatus').textContent=draftError;
    }
  }
  function effective(id){return {...base[id-1],...published.days[id],...draft.days[id]};}
  function exportData(){const merged={version:1,days:{...published.days}};for(const [id,row] of Object.entries(draft.days))merged.days[id]={...merged.days[id],...row};return validate(merged);}
  function editor(){
    leave();document.title='Fips · Türchen bearbeiten';document.getElementById('previewFlag').hidden=true;
    main.innerHTML=`<section class="editor"><p class="eyebrow">Textwerkstatt · für die Grossen</p><h1>Türchen weiterfeilen</h1><p class="editor-notice"><strong>Entwurf nur auf diesem Gerät – noch nicht veröffentlicht</strong><br>Automatisch lokal gespeichert, nicht auf anderen Geräten. Dies ist ein öffentlicher Editor, kein geschützter Bereich. Keine privaten Namen, Termine oder Geheimnisse eingeben.</p><p>Titel, Vorlesetext, Beschreibung, Dauer und Extras sind bearbeitbar. Spielregeln, Level und Tonaufnahmen ändern wir bei Bedarf gemeinsam im Chat.</p><a class="edit-link" href="./">Zum veröffentlichten Kalender</a><label for="editDay">Türchen wählen</label><select id="editDay"></select><p id="editStatus" class="editor-status" role="status"></p><div class="editor-grid"><form id="editForm"></form><aside class="editor-sample" aria-label="Live-Textvorschau"><p class="eyebrow">Live-Textvorschau · Entwurf</p><small id="sampleDuration"></small><h2 id="sampleTitle"></h2><p id="sampleStory"></p><h3>Beschreibung für die Durchsicht</h3><p id="sampleDesc"></p><h3>Extra</h3><p id="sampleExtra"></p><p id="sampleAudio" role="status"></p><a id="draftPlay" class="edit-link" target="_blank" rel="noopener">Diesen Entwurf spielen ↗</a><small>Öffnet die echte Tür mit lokalem Entwurf und eigenem Testspielstand. Nach Änderungen dort neu laden. Nicht als Familienlink versenden.</small></aside></div><div class="controls"><button id="resetDraft">Entwurf dieser Tür zurücksetzen</button></div><section class="publish"><h2>Änderungen veröffentlichen</h2><ol><li>Texte bearbeiten und den Entwurf prüfen.</li><li>«Änderungen exportieren» antippen und die JSON-Datei speichern.</li><li>Die Datei im Chat senden: «Bitte prüfen und im Kalender veröffentlichen.» Erst nach Veröffentlichung sehen alle Geräte die Änderungen.</li></ol><button id="exportDraft">Änderungen exportieren</button><label for="importDraft">JSON-Datei importieren (ersetzt lokale Entwürfe nach Bestätigung)</label><input type="file" id="importDraft" accept=".json,application/json"><details><summary>Fortgeschritten: Veröffentlichung über GitHub</summary><p>Mit deinem berechtigten GitHub-Konto anmelden. Den vollständigen Inhalt der exportierten JSON-Datei in <a href="https://github.com/aureusdrive/fips-weihnachtssterne-2026/edit/main/content-overrides.json" target="_blank" rel="noopener">content-overrides.json auf GitHub</a> einsetzen und committen. Nach dem Pages-Build die normale Ansicht prüfen. Die Datei enthält alle veröffentlichten Textänderungen plus deinen Entwurf. Vorher neu laden, falls jemand anders inzwischen veröffentlicht hat.</p><p>Geänderter Vorlesetext deaktiviert den bisherigen Tagesclip, bis die Stimme passend neu erzeugt und im Code freigegeben wurde. Spielsounds und unveränderte Stimmen bleiben erhalten.</p></details></section></section>`;
    const select=document.getElementById('editDay'),form=document.getElementById('editForm'),status=document.getElementById('editStatus');
    let id=Math.max(1,Math.min(24,Number(params.get('day'))||1));
    const say=text=>{status.textContent=text;};
    for(let n=1;n<=24;n++){const option=document.createElement('option');option.value=n;option.textContent=n+'. Dezember';select.append(option);}select.value=id;
    function persistDraft(){try{localStorage.setItem(draftKey,JSON.stringify(validate(draft)));say('Entwurf auf diesem Gerät gespeichert · noch nicht veröffentlicht.');}catch{say('Nicht auf diesem Gerät gespeichert. Bitte jetzt exportieren; beim Schliessen gehen Änderungen sonst verloren.');}}
    function sample(){const d=effective(id);for(const [target,field] of Object.entries({sampleTitle:'title',sampleStory:'story',sampleDesc:'desc',sampleDuration:'duration',sampleExtra:'extra'}))document.getElementById(target).textContent=d[field]||'—';document.getElementById('sampleAudio').textContent=d.audioStale?'Vorlesetext geändert: alter Tagesclip deaktiviert. Neue Aufnahme vor Veröffentlichung besprechen.':'Vorlesestimme passt zum unveränderten Grundtext.';document.getElementById('draftPlay').href='?draftPreview=1&day='+id;}
    function draw(){form.replaceChildren();const d=effective(id);for(const [key,max] of Object.entries(fields)){const label=document.createElement('label'),input=document.createElement(['title','duration'].includes(key)?'input':'textarea');input.id='edit-'+key;input.dataset.field=key;input.maxLength=max;input.value=d[key]||'';input.required=key!=='extra';label.htmlFor=input.id;label.textContent=labels[key];form.append(label,input);input.addEventListener('input',()=>{const row={};for(const key of Object.keys(fields))row[key]=form.querySelector('[data-field='+key+']').value;try{draft.days[id]=validate({version:1,days:{[id]:row}}).days[id];persistDraft();sample();}catch(e){say(e.message+' Der letzte gültige Entwurf bleibt erhalten.');}});}sample();}
    form.onsubmit=e=>e.preventDefault();select.onchange=()=>{id=Number(select.value);draw();say('Tür '+id+' · '+(draft.days[id]?'lokaler Entwurf':'veröffentlichter Stand'));};draw();say(loadError||draftError||'Bereit. Änderungen werden automatisch nur auf diesem Gerät gespeichert.');
    document.getElementById('resetDraft').onclick=()=>{if(confirm('Nur den lokalen Entwurf von Tür '+id+' löschen? Veröffentlichte Texte und alle Spielstände bleiben erhalten.')){delete draft.days[id];persistDraft();draw();}};
    document.getElementById('exportDraft').onclick=()=>{try{const blob=new Blob([JSON.stringify(exportData(),null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='fips-textaenderungen.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);say('JSON-Datei exportiert. Bitte im Chat zur Prüfung und Veröffentlichung senden. Noch nicht veröffentlicht.');}catch(e){say(e.message);}};
    document.getElementById('importDraft').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>400000)throw Error('Datei zu gross (maximal 400 KB).');const checked=validate(JSON.parse(await file.text()));if(confirm('Import ersetzt alle lokalen Textentwürfe. Veröffentlichte Texte und Spielstände bleiben unverändert. Fortfahren?')){draft=checked;persistDraft();draw();}}catch(error){say('Import abgelehnt: '+error.message);}finally{e.target.value='';}};
  }
  return {load,editor,validate,exportData};
})();
