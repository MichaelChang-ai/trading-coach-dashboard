import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BarChart3, CalendarDays, CheckCircle2, Clock3, Eye, Flame, ShieldAlert, Target, TrendingUp } from 'lucide-react';

const sampleDays = [
  {date:'2026/05/28',level:'C',label:'保守日',sync:61,activeLevel:2,market:'一般節奏日',risk:'中高',emotion:'容易追價／容易硬做',action:'少做，只做高把握訊號',oneLine:'不做錯，比亂做好。',best:['09:15–09:30','13:15–13:30'],observe:['09:00–09:30','10:30–11:00'],warning:['今天不要證明自己','避免為了交易而交易','小單試單，不追價'],coach:'今天不是比速度，而是比誰能守住紀律。'},
  {date:'2026/05/29',level:'S',label:'高同步日',sync:88,activeLevel:5,market:'節奏順暢',risk:'低',emotion:'情緒穩定／執行力佳',action:'可積極觀察主動時段',oneLine:'節奏來了，就照規則做。',best:['09:15–09:45','10:15–10:45','13:00–13:30'],observe:['09:15–09:45','10:15–10:45','13:00–13:30'],warning:['仍需等待訊號確認','獲利後不擴大風險','不要因順手而過量交易'],coach:'今天適合把注意力放在紀律執行，而不是情緒判斷。'},
  {date:'2026/05/30',level:'D',label:'不建議主動交易',sync:42,activeLevel:1,market:'節奏混亂',risk:'高',emotion:'容易想翻本／容易失控',action:'不主動交易，僅保留觀察',oneLine:'空手也是一種能力。',best:[],observe:['10:30–11:00'],warning:['容易衝動進場','容易凹單或加碼攤平','今天不要跟市場證明自己'],coach:'今天的重點不是抓機會，而是避免把小錯變大錯。'}
];

const styles = {
  S:{badge:'badge gold',hero:'hero gold-glow',phrase:'超高同步'},
  A:{badge:'badge green',hero:'hero green-glow',phrase:'可主動觀察'},
  B:{badge:'badge blue',hero:'hero blue-glow',phrase:'條件式操作'},
  C:{badge:'badge orange',hero:'hero orange-glow',phrase:'保守觀察'},
  D:{badge:'badge red',hero:'hero red-glow',phrase:'不主動交易'}
};

function MetricCard({icon:Icon,title,value,sub,tone=''}) {
  return <div className={`metric-card ${tone}`}>
    <div className="metric-title"><Icon size={20}/>{title}</div>
    <div className="metric-value">{value}</div>
    {sub && <div className="metric-sub">{sub}</div>}
  </div>
}

function TimePill({children, muted=false}) {
  return <div className={muted ? 'time-pill muted' : 'time-pill'}>{children}</div>
}

export default function App() {
  const [selected,setSelected]=useState(sampleDays[0].date);
  const day=useMemo(()=>sampleDays.find(d=>d.date===selected)||sampleDays[0],[selected]);
  const s=styles[day.level] || styles.B;

  return <main className="app">
    <div className="shell">
      <header className="topbar">
        <div>
          <div className="brand-kicker"><BarChart3 size={24}/>TRADING COACH</div>
          <h1>當沖節奏AI</h1>
          <p>不是預測市場，而是提醒今天的你適不適合出手。</p>
        </div>
        <div className="date-tabs">
          {sampleDays.map(d=><button key={d.date} onClick={()=>setSelected(d.date)} className={selected===d.date?'tab active':'tab'}>{d.date}</button>)}
        </div>
      </header>

      <motion.section key={day.date} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}} className={s.hero}>
        <div className="hero-main">
          <div className="level-row">
            <span className={s.badge}>{day.level} 級</span>
            <span className="level-label">{day.label}</span>
            <span className="date-chip">{day.date}</span>
          </div>

          <div className="metrics">
            <MetricCard icon={Target} title="今日交易等級" value={`${day.level}｜${s.phrase}`} sub={day.label} tone="gold-tone"/>
            <MetricCard icon={ShieldAlert} title="情緒風險" value={day.risk} sub={day.emotion} tone={day.risk==='高'?'red-tone':'blue-tone'}/>
            <MetricCard icon={TrendingUp} title="主動交易等級" value={`${day.activeLevel} / 5`} sub="先看狀態，再找時段"/>
          </div>

          <div className="coach-card">
            <div className="section-title"><Flame size={24}/>今日教練提醒</div>
            <div className="one-line">{day.oneLine}</div>
            <p>{day.coach}</p>
          </div>
        </div>

        <aside className="hero-side">
          <div className="side-card">
            <div className="side-title"><CalendarDays size={20}/>今日市場格局</div>
            <div className="market-text">{day.market}</div>
            <div className="progress"><div style={{width:`${day.sync}%`}} /></div>
            <div className="progress-label">同步率 {day.sync}</div>
          </div>
          <div className="side-card">
            <div className="side-title"><AlertTriangle size={20}/>今日風險清單</div>
            <div className="warning-list">
              {day.warning.map(w=><div key={w} className="warning-item"><CheckCircle2 size={17}/><span>{w}</span></div>)}
            </div>
          </div>
        </aside>
      </motion.section>

      <section className="bottom-grid">
        <div className="info-card">
          <div className="section-title amber"><Clock3 size={24}/>主動時段</div>
          <div className="time-grid">{day.best.length ? day.best.map(t=><TimePill key={t}>{t}</TimePill>) : <TimePill muted>今日不給主動交易時段</TimePill>}</div>
        </div>
        <div className="info-card">
          <div className="section-title sky"><Eye size={24}/>觀察時段</div>
          <div className="time-grid">{day.observe.map(t=><TimePill key={t} muted={day.level==='D'}>{t}</TimePill>)}</div>
        </div>
        <div className="info-card">
          <div className="mini-label">TODAY ACTION</div>
          <div className="action-text">{day.action}</div>
          <div className="gold-note">交易的重點，不是每天都做，而是等值得做的那幾天。</div>
        </div>
      </section>
    </div>
  </main>
}
