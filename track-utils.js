'use strict';
// Cada episodio contribui uma vez para a pontuacao total.
// BTTM WIN neutraliza apenas a penalidade da disputa daquele episodio.
window.DragTrack = (() => {
  const statuses = ['WIN', 'HIGH', 'SAFE', 'LOW', 'BOTTOM', 'BTTM WIN', 'BTTM LOSS', 'ELIMIN'];
  const points = Object.freeze({'WIN':2,'HIGH':1,'SAFE':0,'LOW':0,'BOTTOM':-1,'BTTM WIN':0,'BTTM LOSS':-1,'ELIMIN':-1});
  // Preserva resultados antigos gravados antes da adocao das siglas.
  const aliases = Object.freeze({'BOTTOM WIN':'BTTM WIN','BOTTOM LOSS':'BTTM LOSS'});
  const normalize = status => {
    const text = String(status || '').trim().toUpperCase().replace(/\s+/g,' ');
    return aliases[text] || text;
  };
  const value = status => points[normalize(status)] ?? 0;
  const stats = (queen, episodes) => {
    const results = (episodes || []).map(ep => normalize(queen.results?.[ep.id]));
    const count = status => results.filter(r => r === status).length;
    return {
      badges: results.reduce((sum,status) => sum + value(status),0),
      wins:count('WIN'), highs:count('HIGH'),
      bottoms:count('BOTTOM') + count('BTTM LOSS') + count('ELIMIN'),
      bottomWins:count('BTTM WIN'), eliminated:count('ELIMIN') > 0,
      scored:results.filter(r => Object.hasOwn(points,r)).length
    };
  };
  const compare = (a,b,episodes) => {
    const x=stats(a,episodes), y=stats(b,episodes);
    return y.badges-x.badges || y.wins-x.wins || y.highs-x.highs || x.bottoms-y.bottoms ||
      Number(x.eliminated)-Number(y.eliminated) || y.bottomWins-x.bottomWins ||
      a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'});
  };
  const ordered = (queens,episodes) => [...(queens || [])].sort((a,b)=>compare(a,b,episodes));
  const label = n => `${n > 0 ? '+' : ''}${n}`;
  return {statuses,points,normalize,value,stats,compare,ordered,label};
})();
