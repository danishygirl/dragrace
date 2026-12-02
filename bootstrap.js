// Fetch shared season data without delaying the homepage.
window.dragDataPending=true;
window.dragDataReady=(async()=>{
  try {
    const r=await fetch('/api/fichas',{cache:'no-store'});
    if(!r.ok) return false;
    const d=await r.json();
    for(const k of ['queens','winners','episodes']) if(Array.isArray(d[k])) window.DRAG[k]=d[k];
    return true;
  } catch {return false;}
  finally {window.dragDataPending=false;}
})();
