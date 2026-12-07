/* When a mission is open, closes or runs out. ONLY entries a source documents appear here.
   Every other guide counts as "open from its chapter until you finish it". That is an absence of evidence, not proof.
   kind: closes (gone after chapter `until`), timed (expires, no chapter given), risk (may break from chapter `risk`), pause (unavailable for a while). */
window.LF = window.LF || {};
LF.avail = {
  'sm-shirley-rum': { kind: 'closes', until: 1, note: 'Chapter 1 only. Both Shirley missions disappear once the Chapter 1 job "Tourist Trap" starts (PowerPyx).' },
  'sm-shirley-scooter': { kind: 'closes', until: 1, note: 'Chapter 1 only. Gone once the Chapter 1 job "Tourist Trap" starts (PowerPyx).' },
  'sm-yago-race-against': { kind: 'timed', note: 'Hourglass icon on the map means it expires. Sleeping can burn the time. It does not count toward trophies or 100% (PowerPyx).' },
  'sm-shayna-call': { kind: 'timed', note: 'Time-limited after her message. Missable. Do it soon and do not sleep through it (PowerPyx).' },
  'sm-yasmani-atm': { kind: 'timed', note: 'The ATMs stay full for 1 in-game day. Later jobs stay open if you miss it. Pay Yasmani for another tip (PowerPyx).' },
  'sm-wyman-cars': { kind: 'risk', risk: 4, note: 'May break if you start it in Chapter 4 or later. Chapter 3 still worked. No fix known (PowerPyx).' },
  'sm-kenton-dive-sites': { kind: 'pause', note: 'Kenton is away after Chapter 1. He calls again around late Chapter 2 to early Chapter 3 (PowerPyx). Dive sites stay available.' }
};
