// ── POSITION PROFILES ─────────────────────────────────────────
export const POS_PROFILES = {
  QB:  { heightIdeal:[72,78], weightIdeal:[195,235] },
  RB:  { heightIdeal:[68,72], weightIdeal:[185,220] },
  WR:  { heightIdeal:[70,76], weightIdeal:[170,210] },
  TE:  { heightIdeal:[74,80], weightIdeal:[230,265] },
  OL:  { heightIdeal:[74,80], weightIdeal:[280,330] },
  DL:  { heightIdeal:[73,78], weightIdeal:[260,310] },
  LB:  { heightIdeal:[72,76], weightIdeal:[220,255] },
  DB:  { heightIdeal:[70,74], weightIdeal:[175,205] },
  K:   { heightIdeal:[70,75], weightIdeal:[175,215] },
}

// ── HS-ACCURATE ATHLETICISM BENCHMARKS ────────────────────────
export const HS_ATH = {
  QB:  { forty:[4.65,4.85,5.1], vert:[28,24,20], broad:[98,90,82],  shuttle:[4.3,4.55,4.8],  cone:[7.0,7.3,7.6]  },
  RB:  { forty:[4.45,4.65,4.85],vert:[32,27,22], broad:[106,96,86], shuttle:[4.15,4.35,4.6], cone:[6.8,7.1,7.4]  },
  WR:  { forty:[4.45,4.6,4.8],  vert:[33,28,23], broad:[108,98,88], shuttle:[4.1,4.3,4.55],  cone:[6.75,7.05,7.35]},
  TE:  { forty:[4.65,4.85,5.05],vert:[28,23,18], broad:[98,88,78],  shuttle:[4.3,4.55,4.8],  cone:[7.05,7.35,7.65]},
  OL:  { forty:[5.0,5.25,5.5],  vert:[22,18,14], broad:[88,78,68],  shuttle:[4.6,4.85,5.1],  cone:[7.4,7.7,8.0]  },
  DL:  { forty:[4.75,5.0,5.25], vert:[26,21,16], broad:[96,86,76],  shuttle:[4.35,4.6,4.85], cone:[7.1,7.4,7.7]  },
  LB:  { forty:[4.55,4.75,5.0], vert:[30,25,20], broad:[102,92,82], shuttle:[4.2,4.45,4.7],  cone:[6.9,7.2,7.5]  },
  DB:  { forty:[4.4,4.55,4.75], vert:[34,29,24], broad:[110,100,90],shuttle:[4.05,4.25,4.5], cone:[6.7,7.0,7.3]  },
  K:   { forty:[4.9,5.1,5.3],   vert:[24,20,16], broad:[92,82,72],  shuttle:[4.5,4.75,5.0],  cone:[7.3,7.6,7.9]  },
}

// ── DIVISION SCORES ────────────────────────────────────────────
export const DIV_SCORES = {
  '6A':100,'5A':82,'4A':65,'3A':48,'2A':35,'1A':22,'Private':75
}

// ── DIVISION ATH BONUS (lower div = more forgiving curve) ─────
export const DIV_ATH_BONUS = {
  '6A':0,'5A':3,'4A':6,'3A':10,'2A':14,'1A':18,'Private':4
}

// ── STATE TIER SCORES ──────────────────────────────────────────
export const TIER_SCORES = { 5:100, 4:80, 3:62, 2:45, 1:28 }
export const STATE_ATH_ADJ = { 5:0, 4:2, 3:4, 2:6, 1:8 }

// ── DIVISION STAT MULTIPLIERS ──────────────────────────────────
export const DIV_MULTIPLIERS = {
  '6A':    { passYds:[150,380],passTD:[1.2,4.5],rushYds:[80,200], recYds:[45,140],tackles:[5,14],sacks:[0.4,1.8], tfl:[0.6,2.2], hurries:[0.6,2.5] },
  '5A':    { passYds:[120,320],passTD:[1.0,4.0],rushYds:[70,180], recYds:[38,120],tackles:[5,13],sacks:[0.35,1.6],tfl:[0.55,2.0],hurries:[0.55,2.2]},
  '4A':    { passYds:[100,280],passTD:[0.9,3.5],rushYds:[60,160], recYds:[32,105],tackles:[4,12],sacks:[0.3,1.4], tfl:[0.5,1.8], hurries:[0.5,2.0] },
  '3A':    { passYds:[80,240], passTD:[0.7,3.0],rushYds:[50,145], recYds:[28,90], tackles:[4,11],sacks:[0.25,1.2],tfl:[0.4,1.6], hurries:[0.4,1.7] },
  '2A':    { passYds:[60,200], passTD:[0.6,2.8],rushYds:[40,130], recYds:[22,80], tackles:[3,10],sacks:[0.2,1.0], tfl:[0.35,1.4],hurries:[0.3,1.4] },
  '1A':    { passYds:[40,160], passTD:[0.5,2.5],rushYds:[35,115], recYds:[18,70], tackles:[3,9], sacks:[0.15,0.9],tfl:[0.3,1.2], hurries:[0.25,1.2]},
  'Private':{ passYds:[130,350],passTD:[1.1,4.2],rushYds:[75,190],recYds:[42,130],tackles:[5,13],sacks:[0.35,1.7],tfl:[0.55,2.1],hurries:[0.55,2.2]},
}

// ── HELPERS ────────────────────────────────────────────────────
export const clamp = (x,a,b) => Math.min(b, Math.max(a, x))
export const norm  = (val,lo,hi) => clamp((val-lo)/(hi-lo)*100, 0, 100)

export function scoreInRange(val,lo,hi){
  if(val>=lo && val<=hi) return 100
  if(val<lo) return clamp(100-((lo-val)/lo)*200, 0, 100)
  return clamp(100-((val-hi)/hi)*200, 0, 100)
}

export function scoreHSAthletics(pos, div, stateTier, combine){
  const b = HS_ATH[pos]
  const divBonus  = DIV_ATH_BONUS[div] || 0
  const stateAdj  = STATE_ATH_ADJ[stateTier] || 4
  let score = 0, cnt = 0

  const scoreLower = (val,e,g,a) => {
    if(val<=e) return 100
    if(val<=g) return 75+((g-val)/(g-e))*25
    if(val<=a) return 45+((a-val)/(a-g))*30
    return Math.max(0, 45-((val-a)/0.3)*20)
  }
  const scoreHigher = (val,e,g,a) => {
    if(val>=e) return 100
    if(val>=g) return 75+((val-g)/(e-g))*25
    if(val>=a) return 45+((val-a)/(g-a))*30
    return Math.max(0, (val/a)*45)
  }

  const { forty, vert, broad, shuttle, cone } = combine
  if(forty  != null){ score+=scoreLower(forty,  b.forty[0],  b.forty[1],  b.forty[2]);  cnt++ }
  if(vert   != null){ score+=scoreHigher(vert,  b.vert[0],   b.vert[1],   b.vert[2]);   cnt++ }
  if(broad  != null){ score+=scoreHigher(broad, b.broad[0],  b.broad[1],  b.broad[2]);  cnt++ }
  if(shuttle!= null){ score+=scoreLower(shuttle,b.shuttle[0],b.shuttle[1],b.shuttle[2]);cnt++ }
  if(cone   != null){ score+=scoreLower(cone,   b.cone[0],   b.cone[1],   b.cone[2]);   cnt++ }

  if(cnt===0) return 50
  return clamp(score/cnt + divBonus - stateAdj, 0, 100)
}

export function calcPosMeasurables(pos, meas, height){
  let score = 0, cnt = 0
  const n = (v,lo,hi) => { if(v!=null){score+=norm(v,lo,hi);cnt++} }

  if(pos==='QB'){
    n(meas.hand, 8.25,10.0); n(meas.arm,29.5,33.5)
    n(meas.vel,  42,62);     n(meas.acc,45,80)
  } else if(pos==='RB'){
    n(meas.hand,8.25,9.75)
    if(meas.twenty!=null){ score+=clamp(100-((meas.twenty-2.4)/(3.0-2.4))*100,0,100); cnt++ }
    n(meas.bench,6,22)
  } else if(pos==='WR'){
    if(meas.wing!=null && height!=null){ score+=norm(meas.wing-height,-1,5); cnt++ }
    n(meas.hand,8.25,10.0)
    if(meas.ten!=null){ score+=clamp(100-((meas.ten-1.45)/(1.75-1.45))*100,0,100); cnt++ }
  } else if(pos==='TE'){
    n(meas.arm,29,34); n(meas.wing,72,84); n(meas.bench,8,24); n(meas.hand,8.75,10.5)
  } else if(pos==='OL'){
    n(meas.arm,30,35); n(meas.hand,9.25,11.0); n(meas.bench,8,28); n(meas.wing,76,88)
  } else if(pos==='DL'){
    if(meas.arm!=null){ score+=norm(meas.arm,30,35)*1.3; cnt+=1.3 }
    n(meas.hand,9.25,11.0); n(meas.bench,10,30); n(meas.wing,76,86)
  } else if(pos==='LB'){
    n(meas.arm,29,33); n(meas.hand,8.75,10.5); n(meas.bench,8,26)
  } else if(pos==='DB'){
    if(meas.wing!=null && height!=null){ score+=norm(meas.wing-height,-1,5)*1.2; cnt+=1.2 }
    n(meas.arm,28.5,32.5); n(meas.hand,8.25,9.75)
    if(meas.ten!=null){ score+=clamp(100-((meas.ten-1.42)/(1.68-1.42))*100,0,100); cnt++ }
  } else if(pos==='K'){
    n(meas.maxfg,30,55); n(meas.ko,48,68); n(meas.hang,3.6,4.8)
  }
  return cnt>0 ? clamp(score/cnt,0,100) : 50
}

export function calcProd(pos, div, stats){
  const m = DIV_MULTIPLIERS[div] || DIV_MULTIPLIERS['4A']
  let score = 0, cnt = 0
  const gms = stats.games || 12
  const n = (val,lo,hi) => { if(val!=null){score+=norm(val,lo,hi);cnt++} }

  if(pos==='QB'){
    n(stats.passYds!=null ? stats.passYds/gms : null, m.passYds[0], m.passYds[1])
    n(stats.passTD !=null ? stats.passTD/gms  : null, m.passTD[0],  m.passTD[1])
    if(stats.comp!=null && stats.att>0){ score+=norm(stats.comp/stats.att*100,45,72); cnt++ }
    if(stats.int !=null && stats.att>0){ score+=clamp(100-(stats.int/stats.att*100)*10,0,100); cnt++ }
    if(stats.rushYds!=null){ score+=norm(stats.rushYds/gms,0,m.rushYds[1])*0.5; cnt+=0.5 }
    if(stats.rushTD !=null){ score+=norm(stats.rushTD/gms, 0,m.passTD[1]*0.4)*0.5; cnt+=0.5 }
  } else if(pos==='RB'){
    n(stats.rushYds!=null?stats.rushYds/gms:null, m.rushYds[0]*0.5, m.rushYds[1])
    n(stats.rushTD !=null?stats.rushTD/gms :null, 0.5, 2.5)
    if(stats.carries!=null && stats.rushYds!=null && stats.carries>0){ score+=norm(stats.rushYds/stats.carries,3.5,7.5); cnt++ }
    n(stats.recYds!=null?stats.recYds/gms:null, 0, m.recYds[1]*0.5)
    n(stats.rec   !=null?stats.rec/gms   :null, 0, 5)
    if(stats.fum!=null){ score+=clamp(100-stats.fum*12,0,100); cnt++ }
  } else if(pos==='WR'){
    n(stats.recYds!=null?stats.recYds/gms:null, m.recYds[0], m.recYds[1])
    n(stats.rec   !=null?stats.rec/gms   :null, 2, 8)
    n(stats.recTD !=null?stats.recTD/gms :null, 0.3, 1.5)
    if(stats.yac!=null && stats.rec>0){ score+=norm(stats.yac/stats.rec,3,10); cnt++ }
    if(stats.targets!=null && stats.drops!=null && stats.targets>0){ score+=norm((stats.targets-stats.drops)/stats.targets*100,60,90); cnt++ }
    n(stats.long, 20, 70)
  } else if(pos==='TE'){
    n(stats.recYds!=null?stats.recYds/gms:null, m.recYds[0]*0.5, m.recYds[1]*0.6)
    n(stats.rec   !=null?stats.rec/gms   :null, 1, 5)
    n(stats.recTD !=null?stats.recTD/gms :null, 0.2, 1)
    n(stats.block, 1, 10)
    if(stats.targets!=null && stats.drops!=null && stats.targets>0){ score+=norm((stats.targets-stats.drops)/stats.targets*100,60,92); cnt++ }
  } else if(pos==='OL'){
    n(stats.snaps   !=null?stats.snaps/gms   :null, 30, 65)
    n(stats.pancakes!=null?stats.pancakes/gms:null, 1, 6)
    if(stats.sacksAllowed!=null){ score+=clamp(100-stats.sacksAllowed*8,0,100); cnt++ }
    if(stats.penalties    !=null){ score+=clamp(100-stats.penalties*7,  0,100); cnt++ }
    n(stats.filmGrade, 1, 10)
  } else if(pos==='DL'){
    n(stats.tackles!=null?stats.tackles/gms:null, m.tackles[0], m.tackles[1])
    n(stats.sacks  !=null?stats.sacks/gms  :null, m.sacks[0],   m.sacks[1])
    n(stats.tfl    !=null?stats.tfl/gms    :null, m.tfl[0],     m.tfl[1])
    n(stats.hurries!=null?stats.hurries/gms:null, m.hurries[0], m.hurries[1])
    n(stats.ff, 0, 5); n(stats.fr, 0, 4); n(stats.pd, 0, 8)
  } else if(pos==='LB'){
    n(stats.tackles!=null?stats.tackles/gms:null, m.tackles[0], m.tackles[1])
    if(stats.solo!=null && stats.tackles>0){ score+=norm(stats.solo/stats.tackles*100,40,75); cnt++ }
    n(stats.sacks!=null?stats.sacks/gms:null, m.sacks[0]*0.5, m.sacks[1]*0.5)
    n(stats.tfl  !=null?stats.tfl/gms  :null, m.tfl[0], m.tfl[1])
    if(stats.int!=null){ score+=norm(stats.int,0,5)*1.2; cnt++ }
    n(stats.pbu, 0, 10); n(stats.ff, 0, 5)
  } else if(pos==='DB'){
    n(stats.tackles!=null?stats.tackles/gms:null, m.tackles[0]*0.5, m.tackles[1]*0.6)
    if(stats.int!=null){ score+=norm(stats.int,0,7)*1.5; cnt++ }
    n(stats.pbu, 0, 15); n(stats.ff, 0, 4)
    if(stats.intYds!=null && stats.int>0){ score+=norm(stats.intYds/stats.int,0,25); cnt++ }
    if(stats.targets!=null && stats.tdAllowed!=null && stats.targets>0){ score+=clamp(100-(stats.tdAllowed/stats.targets)*100,0,100); cnt++ }
  } else if(pos==='K'){
    if(stats.fgm!=null && stats.fga>0){ score+=norm(stats.fgm/stats.fga*100,60,95); cnt++ }
    n(stats.long, 28, 52); n(stats.pat, 75, 100); n(stats.puntAvg, 28, 45)
    if(stats.punts!=null && stats.tb>0){ score+=norm(stats.tb/stats.punts*100,8,35); cnt++ }
  }
  return cnt>0 ? clamp(score/cnt,0,100) : 50
}

export function calculateGrade({ pos, div, stateTier, height, weight, gpa, combine, meas, stats }){
  const ath      = scoreHSAthletics(pos, div, stateTier, combine)
  const p        = POS_PROFILES[pos]
  const sizeArr  = []
  if(height!=null) sizeArr.push(scoreInRange(height, p.heightIdeal[0], p.heightIdeal[1]))
  if(weight!=null) sizeArr.push(scoreInRange(weight, p.weightIdeal[0], p.weightIdeal[1]))
  const size     = sizeArr.length ? sizeArr.reduce((a,b)=>a+b,0)/sizeArr.length : 50
  const measScore= calcPosMeasurables(pos, meas, height)
  const prod     = calcProd(pos, div, stats)
  const divScore = DIV_SCORES[div] || 60
  const stateScore = TIER_SCORES[stateTier] || 40
  const gpaScore = gpa!=null ? clamp((gpa/4.0)*100,0,100) : 50

  const total = Math.round(
    ath*0.30 + size*0.15 + measScore*0.10 +
    prod*0.22 + divScore*0.13 + stateScore*0.10 + gpaScore*0.05
  )

  let label, color
  if(total>=90){ label='Blue chip prospect';    color='#1D9E75' }
  else if(total>=75){ label='High-major prospect';  color='#378ADD' }
  else if(total>=60){ label='Mid-major prospect';   color='#7F77DD' }
  else if(total>=45){ label='Low-major / D2';       color='#BA7517' }
  else {              label='D3 / NAIA prospect';   color='#888780' }

  return { total, label, color, ath:Math.round(ath), size:Math.round(size), meas:Math.round(measScore), prod:Math.round(prod), divScore, stateScore, gpaScore:Math.round(gpaScore) }
}