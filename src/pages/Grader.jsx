import { useState } from 'react'
import { calculateGrade, DIV_MULTIPLIERS } from '../gradeEngine'
import { STATES, TIER_DESC } from '../statesData'

const POSITIONS = ['QB','RB','WR','TE','OL','DL','LB','DB','K']
const DIVISIONS = ['6A','5A','4A','3A','2A','1A','Private']

const TIER_COLORS = {
  5:'bg-green-100 text-green-800',
  4:'bg-blue-100 text-blue-800',
  3:'bg-yellow-100 text-yellow-800',
  2:'bg-orange-100 text-orange-800',
  1:'bg-gray-100 text-gray-600',
}

function Field({ label, hint, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-500">{label}</label>
      <input
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white"
        {...props}
      />
      {hint && <span className="text-xs text-gray-400">{hint}</span>}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">{title}</h3>
      {children}
    </div>
  )
}

export default function Grader() {
  const [tab, setTab] = useState('info')
  const [pos, setPos] = useState('QB')
  const [div, setDiv] = useState('6A')
  const [selectedState, setSelectedState] = useState(null)
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [gpa, setGpa] = useState('')
  const [combine, setCombine] = useState({ forty:null,vert:null,broad:null,shuttle:null,cone:null })
  const [meas, setMeas] = useState({})
  const [stats, setStats] = useState({ games:12 })
  const [result, setResult] = useState(null)

  const n = (v) => v === '' ? null : parseFloat(v)

  function handleGrade() {
    const grade = calculateGrade({
      pos, div,
      stateTier: selectedState?.tier || 3,
      height: n(height),
      weight: n(weight),
      gpa: n(gpa),
      combine: {
        forty:   n(combine.forty),
        vert:    n(combine.vert),
        broad:   n(combine.broad),
        shuttle: n(combine.shuttle),
        cone:    n(combine.cone),
      },
      meas,
      stats,
    })
    setResult(grade)
  }

  function handleRequestPlan() {
    if(!result) return
    const stateName = selectedState ? `${selectedState.name} (Tier ${selectedState.tier})` : 'not selected'
    const msg = `Generate a detailed personalized football recruiting improvement plan for this athlete. Include real hyperlinks to official websites for every camp, showcase, 7-on-7 circuit, and tournament you mention — format them as markdown links. RECRUIT_PROFILE: Position=${pos} | Division=${div} | State=${stateName} | Overall Grade=${result.total}/100 (${result.label}) | Athleticism=${result.ath}/100 | Size/Frame=${result.size}/100 | Position Measurables=${result.meas}/100 | On-Field Production (div-adjusted)=${result.prod}/100 | Program Strength=${result.divScore}/100 | State Prestige=${result.stateScore}/100 | GPA=${result.gpaScore}/100. Give me: (1) where I stand with specific realistic target conferences, (2) my single biggest lever and exactly how to fix it, (3) top 3 weak scores and how to address them, (4) a 12-month action roadmap, (5) one insider tip for my position and state.`
    navigator.clipboard.writeText(msg)
    alert('Recruiting plan prompt copied to clipboard! Paste it into Claude to get your plan.')
  }

  const m = DIV_MULTIPLIERS[div]
  const tabs = ['info','state','combine','stats']

  return (
    <div className="max-w-2xl mx-auto">
      {/* Tab Bar */}
      <div className="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1">
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${
              tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'info' ? 'Athlete Info' : t === 'combine' ? 'Combine' : t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {/* INFO TAB */}
      {tab === 'info' && (
        <Section title="Basic Info">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-500">Position</label>
              <select value={pos} onChange={e=>setPos(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50">
                {POSITIONS.map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-500">Division</label>
              <select value={div} onChange={e=>setDiv(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50">
                {DIVISIONS.map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <Field label="Height (inches)" type="number" placeholder="e.g. 73" value={height} onChange={e=>setHeight(e.target.value)} />
            <Field label="Weight (lbs)" type="number" placeholder="e.g. 185" value={weight} onChange={e=>setWeight(e.target.value)} />
            <Field label="GPA (4.0 scale)" type="number" placeholder="e.g. 3.4" step="0.1" value={gpa} onChange={e=>setGpa(e.target.value)} />
          </div>
        </Section>
      )}

      {/* STATE TAB */}
      {tab === 'state' && (
        <Section title="Home State">
          <p className="text-sm text-gray-500 mb-4">Scouts weigh recruiting state heavily. Powerhouse states produce more D1 talent.</p>
          <div className="grid grid-cols-6 gap-2 mb-4">
            {STATES.map(s => (
              <button
                key={s.abbr}
                onClick={() => setSelectedState(s)}
                className={`py-2 text-xs font-medium rounded-lg border transition-colors ${
                  selectedState?.abbr === s.abbr
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'border-gray-200 text-gray-600 hover:border-gray-400'
                }`}
              >
                {s.abbr}
              </button>
            ))}
          </div>
          {selectedState && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <span className={`px-2 py-1 rounded text-xs font-medium ${TIER_COLORS[selectedState.tier]}`}>
                Tier {selectedState.tier}
              </span>
              <span className="text-sm text-gray-700">{selectedState.name} — {TIER_DESC[selectedState.tier]}</span>
            </div>
          )}
        </Section>
      )}

      {/* COMBINE TAB */}
      {tab === 'combine' && (
        <>
          <Section title="Universal Measurements">
            <div className="grid grid-cols-2 gap-4">
              <Field label="40-yard dash (sec)" type="number" step="0.01" placeholder="e.g. 4.65" value={combine.forty||''} onChange={e=>setCombine({...combine,forty:e.target.value})} />
              <Field label="Vertical jump (in)" type="number" placeholder="e.g. 28" value={combine.vert||''} onChange={e=>setCombine({...combine,vert:e.target.value})} />
              <Field label="Broad jump (in)" type="number" placeholder="e.g. 98" value={combine.broad||''} onChange={e=>setCombine({...combine,broad:e.target.value})} />
              <Field label="5-10-5 shuttle (sec)" type="number" step="0.01" placeholder="e.g. 4.3" value={combine.shuttle||''} onChange={e=>setCombine({...combine,shuttle:e.target.value})} />
              <Field label="3-cone drill (sec)" type="number" step="0.01" placeholder="e.g. 7.0" value={combine.cone||''} onChange={e=>setCombine({...combine,cone:e.target.value})} />
            </div>
          </Section>
          <Section title={`${pos} — Position-Specific Measurements`}>
            <div className="grid grid-cols-2 gap-4">
              {pos==='QB' && <>
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.5" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} hint="D1 target: 9.0&quot;+" />
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 32" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} hint="Target: 31.5&quot;+" />
                <Field label="Throw velocity (mph)" type="number" placeholder="e.g. 55" value={meas.vel||''} onChange={e=>setMeas({...meas,vel:n(e.target.value)})} hint="HS elite: 58+ mph" />
                <Field label="60-yd accuracy %" type="number" placeholder="e.g. 65" value={meas.acc||''} onChange={e=>setMeas({...meas,acc:n(e.target.value)})} hint="Target: 55%+" />
              </>}
              {pos==='RB' && <>
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.0" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="20-yard dash (sec)" type="number" step="0.01" placeholder="e.g. 2.6" value={meas.twenty||''} onChange={e=>setMeas({...meas,twenty:n(e.target.value)})} hint="HS elite: sub-2.6" />
                <Field label="Bench reps @ 185" type="number" placeholder="e.g. 12" value={meas.bench||''} onChange={e=>setMeas({...meas,bench:n(e.target.value)})} hint="HS target: 10+" />
              </>}
              {pos==='WR' && <>
                <Field label="Wingspan (in)" type="number" step="0.25" placeholder="e.g. 74" value={meas.wing||''} onChange={e=>setMeas({...meas,wing:n(e.target.value)})} hint="Target: 1&quot;+ over height" />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.25" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="10-yard split (sec)" type="number" step="0.01" placeholder="e.g. 1.55" value={meas.ten||''} onChange={e=>setMeas({...meas,ten:n(e.target.value)})} hint="HS elite: sub-1.55" />
              </>}
              {pos==='TE' && <>
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 32" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} />
                <Field label="Wingspan (in)" type="number" step="0.25" placeholder="e.g. 78" value={meas.wing||''} onChange={e=>setMeas({...meas,wing:n(e.target.value)})} />
                <Field label="Bench reps @ 185" type="number" placeholder="e.g. 14" value={meas.bench||''} onChange={e=>setMeas({...meas,bench:n(e.target.value)})} />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.5" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
              </>}
              {pos==='OL' && <>
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 33" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} hint="D1 target: 33&quot;+" />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.75" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="Bench reps @ 225" type="number" placeholder="e.g. 14" value={meas.bench||''} onChange={e=>setMeas({...meas,bench:n(e.target.value)})} />
                <Field label="Wingspan (in)" type="number" step="0.25" placeholder="e.g. 82" value={meas.wing||''} onChange={e=>setMeas({...meas,wing:n(e.target.value)})} />
              </>}
              {pos==='DL' && <>
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 32" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} hint="DE: 32&quot;+ | DT: 31&quot;+" />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.75" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="Bench reps @ 225" type="number" placeholder="e.g. 16" value={meas.bench||''} onChange={e=>setMeas({...meas,bench:n(e.target.value)})} />
                <Field label="Wingspan (in)" type="number" step="0.25" placeholder="e.g. 80" value={meas.wing||''} onChange={e=>setMeas({...meas,wing:n(e.target.value)})} />
              </>}
              {pos==='LB' && <>
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 31" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 9.5" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="Bench reps @ 185" type="number" placeholder="e.g. 16" value={meas.bench||''} onChange={e=>setMeas({...meas,bench:n(e.target.value)})} />
              </>}
              {pos==='DB' && <>
                <Field label="Wingspan (in)" type="number" step="0.25" placeholder="e.g. 72" value={meas.wing||''} onChange={e=>setMeas({...meas,wing:n(e.target.value)})} hint="Coverage radius — critical" />
                <Field label="Arm length (in)" type="number" step="0.25" placeholder="e.g. 30" value={meas.arm||''} onChange={e=>setMeas({...meas,arm:n(e.target.value)})} />
                <Field label="Hand size (in)" type="number" step="0.25" placeholder="e.g. 8.75" value={meas.hand||''} onChange={e=>setMeas({...meas,hand:n(e.target.value)})} />
                <Field label="10-yard split (sec)" type="number" step="0.01" placeholder="e.g. 1.5" value={meas.ten||''} onChange={e=>setMeas({...meas,ten:n(e.target.value)})} hint="HS elite: sub-1.5" />
              </>}
              {pos==='K' && <>
                <Field label="Max FG distance (yds)" type="number" placeholder="e.g. 48" value={meas.maxfg||''} onChange={e=>setMeas({...meas,maxfg:n(e.target.value)})} hint="HS elite: 50+ yds" />
                <Field label="Kickoff avg (yds)" type="number" placeholder="e.g. 58" value={meas.ko||''} onChange={e=>setMeas({...meas,ko:n(e.target.value)})} />
                <Field label="Punt hang time (sec)" type="number" step="0.1" placeholder="e.g. 4.1" value={meas.hang||''} onChange={e=>setMeas({...meas,hang:n(e.target.value)})} />
              </>}
            </div>
          </Section>
        </>
      )}

      {/* STATS TAB */}
      {tab === 'stats' && (
        <Section title={`${pos} — Season Stats (${div} benchmarks apply)`}>
          <p className="text-xs text-gray-400 mb-4">
            {m && pos==='QB' && `${div} QB: ${m.passYds[0]}–${m.passYds[1]} pass yds/game average-to-elite`}
            {m && pos==='RB' && `${div} RB: ${m.rushYds[0]}–${m.rushYds[1]} rush yds/game average-to-elite`}
            {m && pos==='WR' && `${div} WR: ${m.recYds[0]}–${m.recYds[1]} rec yds/game average-to-elite`}
            {m && (pos==='DL'||pos==='LB') && `${div}: ${m.tackles[0]}–${m.tackles[1]} tackles/game average-to-elite`}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Games played" type="number" placeholder="e.g. 12" value={stats.games||''} onChange={e=>setStats({...stats,games:n(e.target.value)||12})} />
            {pos==='QB' && <>
              <Field label="Passing yards" type="number" value={stats.passYds||''} onChange={e=>setStats({...stats,passYds:n(e.target.value)})} />
              <Field label="Passing TDs" type="number" value={stats.passTD||''} onChange={e=>setStats({...stats,passTD:n(e.target.value)})} />
              <Field label="Completions" type="number" value={stats.comp||''} onChange={e=>setStats({...stats,comp:n(e.target.value)})} />
              <Field label="Attempts" type="number" value={stats.att||''} onChange={e=>setStats({...stats,att:n(e.target.value)})} />
              <Field label="Interceptions" type="number" value={stats.int||''} onChange={e=>setStats({...stats,int:n(e.target.value)})} />
              <Field label="Rushing yards" type="number" value={stats.rushYds||''} onChange={e=>setStats({...stats,rushYds:n(e.target.value)})} />
              <Field label="Rushing TDs" type="number" value={stats.rushTD||''} onChange={e=>setStats({...stats,rushTD:n(e.target.value)})} />
            </>}
            {pos==='RB' && <>
              <Field label="Rushing yards" type="number" value={stats.rushYds||''} onChange={e=>setStats({...stats,rushYds:n(e.target.value)})} />
              <Field label="Rushing TDs" type="number" value={stats.rushTD||''} onChange={e=>setStats({...stats,rushTD:n(e.target.value)})} />
              <Field label="Carries" type="number" value={stats.carries||''} onChange={e=>setStats({...stats,carries:n(e.target.value)})} />
              <Field label="Receiving yards" type="number" value={stats.recYds||''} onChange={e=>setStats({...stats,recYds:n(e.target.value)})} />
              <Field label="Receptions" type="number" value={stats.rec||''} onChange={e=>setStats({...stats,rec:n(e.target.value)})} />
              <Field label="Fumbles lost" type="number" value={stats.fum||''} onChange={e=>setStats({...stats,fum:n(e.target.value)})} />
            </>}
            {pos==='WR' && <>
              <Field label="Receiving yards" type="number" value={stats.recYds||''} onChange={e=>setStats({...stats,recYds:n(e.target.value)})} />
              <Field label="Receptions" type="number" value={stats.rec||''} onChange={e=>setStats({...stats,rec:n(e.target.value)})} />
              <Field label="Receiving TDs" type="number" value={stats.recTD||''} onChange={e=>setStats({...stats,recTD:n(e.target.value)})} />
              <Field label="Yards after catch" type="number" value={stats.yac||''} onChange={e=>setStats({...stats,yac:n(e.target.value)})} />
              <Field label="Targets" type="number" value={stats.targets||''} onChange={e=>setStats({...stats,targets:n(e.target.value)})} />
              <Field label="Drops" type="number" value={stats.drops||''} onChange={e=>setStats({...stats,drops:n(e.target.value)})} />
              <Field label="Long reception (yds)" type="number" value={stats.long||''} onChange={e=>setStats({...stats,long:n(e.target.value)})} />
            </>}
            {pos==='TE' && <>
              <Field label="Receiving yards" type="number" value={stats.recYds||''} onChange={e=>setStats({...stats,recYds:n(e.target.value)})} />
              <Field label="Receptions" type="number" value={stats.rec||''} onChange={e=>setStats({...stats,rec:n(e.target.value)})} />
              <Field label="Receiving TDs" type="number" value={stats.recTD||''} onChange={e=>setStats({...stats,recTD:n(e.target.value)})} />
              <Field label="Blocking grade (1-10)" type="number" value={stats.block||''} onChange={e=>setStats({...stats,block:n(e.target.value)})} />
              <Field label="Targets" type="number" value={stats.targets||''} onChange={e=>setStats({...stats,targets:n(e.target.value)})} />
              <Field label="Drops" type="number" value={stats.drops||''} onChange={e=>setStats({...stats,drops:n(e.target.value)})} />
            </>}
            {pos==='OL' && <>
              <Field label="Snaps started" type="number" value={stats.snaps||''} onChange={e=>setStats({...stats,snaps:n(e.target.value)})} />
              <Field label="Pancake blocks" type="number" value={stats.pancakes||''} onChange={e=>setStats({...stats,pancakes:n(e.target.value)})} />
              <Field label="Sacks allowed" type="number" value={stats.sacksAllowed||''} onChange={e=>setStats({...stats,sacksAllowed:n(e.target.value)})} />
              <Field label="Penalties" type="number" value={stats.penalties||''} onChange={e=>setStats({...stats,penalties:n(e.target.value)})} />
              <Field label="Film grade (1-10)" type="number" value={stats.filmGrade||''} onChange={e=>setStats({...stats,filmGrade:n(e.target.value)})} />
            </>}
            {pos==='DL' && <>
              <Field label="Total tackles" type="number" value={stats.tackles||''} onChange={e=>setStats({...stats,tackles:n(e.target.value)})} />
              <Field label="Sacks" type="number" value={stats.sacks||''} onChange={e=>setStats({...stats,sacks:n(e.target.value)})} />
              <Field label="Tackles for loss" type="number" value={stats.tfl||''} onChange={e=>setStats({...stats,tfl:n(e.target.value)})} />
              <Field label="QB hurries" type="number" value={stats.hurries||''} onChange={e=>setStats({...stats,hurries:n(e.target.value)})} />
              <Field label="Forced fumbles" type="number" value={stats.ff||''} onChange={e=>setStats({...stats,ff:n(e.target.value)})} />
              <Field label="Pass deflections" type="number" value={stats.pd||''} onChange={e=>setStats({...stats,pd:n(e.target.value)})} />
            </>}
            {pos==='LB' && <>
              <Field label="Total tackles" type="number" value={stats.tackles||''} onChange={e=>setStats({...stats,tackles:n(e.target.value)})} />
              <Field label="Solo tackles" type="number" value={stats.solo||''} onChange={e=>setStats({...stats,solo:n(e.target.value)})} />
              <Field label="Sacks" type="number" value={stats.sacks||''} onChange={e=>setStats({...stats,sacks:n(e.target.value)})} />
              <Field label="Tackles for loss" type="number" value={stats.tfl||''} onChange={e=>setStats({...stats,tfl:n(e.target.value)})} />
              <Field label="Interceptions" type="number" value={stats.int||''} onChange={e=>setStats({...stats,int:n(e.target.value)})} />
              <Field label="Pass breakups" type="number" value={stats.pbu||''} onChange={e=>setStats({...stats,pbu:n(e.target.value)})} />
              <Field label="Forced fumbles" type="number" value={stats.ff||''} onChange={e=>setStats({...stats,ff:n(e.target.value)})} />
            </>}
            {pos==='DB' && <>
              <Field label="Total tackles" type="number" value={stats.tackles||''} onChange={e=>setStats({...stats,tackles:n(e.target.value)})} />
              <Field label="Interceptions" type="number" value={stats.int||''} onChange={e=>setStats({...stats,int:n(e.target.value)})} />
              <Field label="Pass breakups" type="number" value={stats.pbu||''} onChange={e=>setStats({...stats,pbu:n(e.target.value)})} />
              <Field label="Forced fumbles" type="number" value={stats.ff||''} onChange={e=>setStats({...stats,ff:n(e.target.value)})} />
              <Field label="INT return yards" type="number" value={stats.intYds||''} onChange={e=>setStats({...stats,intYds:n(e.target.value)})} />
              <Field label="Targets allowed" type="number" value={stats.targets||''} onChange={e=>setStats({...stats,targets:n(e.target.value)})} />
              <Field label="TDs allowed" type="number" value={stats.tdAllowed||''} onChange={e=>setStats({...stats,tdAllowed:n(e.target.value)})} />
            </>}
            {pos==='K' && <>
              <Field label="FG made" type="number" value={stats.fgm||''} onChange={e=>setStats({...stats,fgm:n(e.target.value)})} />
              <Field label="FG attempted" type="number" value={stats.fga||''} onChange={e=>setStats({...stats,fga:n(e.target.value)})} />
              <Field label="Long FG (yds)" type="number" value={stats.long||''} onChange={e=>setStats({...stats,long:n(e.target.value)})} />
              <Field label="PAT %" type="number" value={stats.pat||''} onChange={e=>setStats({...stats,pat:n(e.target.value)})} />
              <Field label="Punts" type="number" value={stats.punts||''} onChange={e=>setStats({...stats,punts:n(e.target.value)})} />
              <Field label="Punt avg (yds)" type="number" value={stats.puntAvg||''} onChange={e=>setStats({...stats,puntAvg:n(e.target.value)})} />
              <Field label="Touchbacks" type="number" value={stats.tb||''} onChange={e=>setStats({...stats,tb:n(e.target.value)})} />
            </>}
          </div>
        </Section>
      )}

      {/* CALCULATE BUTTON */}
      <button
        onClick={handleGrade}
        className="w-full py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-700 transition-colors mb-4"
      >
        Calculate Prospect Grade
      </button>

      {/* RESULT */}
      {result && (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          {/* Grade Display */}
          <div className="text-center mb-6">
            <div className="text-7xl font-bold mb-1" style={{color: result.color}}>{result.total}</div>
            <div className="text-gray-500 text-sm mb-1">/ 100</div>
            <div className="text-lg font-semibold text-gray-800">{result.label}</div>
          </div>

          {/* Score Bars */}
          <div className="space-y-3 mb-6">
            {[
              {label:'Athleticism',     val:result.ath,      weight:'30%', color:'#1D9E75'},
              {label:'Size / Frame',    val:result.size,     weight:'15%', color:'#378ADD'},
              {label:'Pos. Measurables',val:result.meas,     weight:'10%', color:'#5DCAA5'},
              {label:'On-Field Prod.',  val:result.prod,     weight:'22%', color:'#D85A30'},
              {label:'Program Strength',val:result.divScore, weight:'13%', color:'#BA7517'},
              {label:'State Prestige',  val:result.stateScore,weight:'10%',color:'#7F77DD'},
              {label:'Academics (GPA)', val:result.gpaScore, weight:'5%',  color:'#888780'},
            ].map(row => (
              <div key={row.label} className="flex items-center gap-3">
                <div className="text-xs text-gray-500 w-36 flex-shrink-0">{row.label}</div>
                <div className="text-xs text-gray-300 w-7 flex-shrink-0">{row.weight}</div>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{width:`${row.val}%`, backgroundColor:row.color}} />
                </div>
                <div className="text-xs font-semibold text-gray-700 w-7 text-right">{row.val}</div>
              </div>
            ))}
          </div>

          {/* Get Plan Button */}
          <button
            onClick={handleRequestPlan}
            className="w-full py-3 border border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-900 hover:text-white transition-colors"
          >
            Copy Recruiting Plan Prompt ↗
          </button>
          <p className="text-xs text-gray-400 text-center mt-2">Copies a prompt — paste it into Claude to get your personalized recruiting plan</p>
        </div>
      )}
    </div>
  )
}