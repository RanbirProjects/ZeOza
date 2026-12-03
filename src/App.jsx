import { useState, useEffect, useRef } from 'react'

const BANKS = [['sbi','State Bank of India','#1c4fa3','SBI'],['hdfc','HDFC Bank','#004c8f','HDFC'],['icici','ICICI Bank','#f37021','ICICI'],['axis','Axis Bank','#97144d','AXIS'],['kotak','Kotak Mahindra','#ed1c24','KOTAK'],['pnb','Punjab National Bank','#a6192e','PNB'],['bob','Bank of Baroda','#f26522','BoB'],['canara','Canara Bank','#00a0e3','CANARA'],['union','Union Bank','#d71920','UNION'],['idfc','IDFC FIRST','#9c1d26','IDFC'],['indusind','IndusInd Bank','#8a1538','INDUS'],['yes','Yes Bank','#0066b3','YES'],['bajaj','Bajaj Finance','#0072bc','BAJAJ'],['tata','Tata Capital','#3a3a8c','TATA'],['muthoot','Muthoot Finance','#f7941d','MUTHOOT'],['federal','Federal Bank','#f9a01b','FEDERAL']]
const LOANS = [['🧾','Personal loans','Unsecured retail loans, from early delays to long-overdue accounts.','1–90 DPD & NPA'],['💳','Credit cards','Card dues and settlements handled with full borrower dignity.','Soft & late stage'],['🏠','Home loans','Housing finance recovery with SARFAESI-aware processes.','Secured'],['🚗','Auto & vehicle loans','Car, two-wheeler and commercial vehicle loan follow-up.','Secured'],['🏢','Business & MSME loans','Working capital, term loans and trade credit for small businesses.','Field + legal'],['🏘️','Loan against property','Secured lending resolution through negotiation and legal routes.','Secured'],['🥇','Gold loans','Overdue gold loan outreach and auction-notice coordination.','Secured'],['🎓','Education loans','Sensitive, repayment-plan-led engagement with students and families.','Soft approach'],['📱','Consumer durable loans','EMI-based purchase loans for electronics and appliances.','High volume'],['🌾','Agri & Kisan credit','Crop and farm loan recovery tuned to harvest cycles.','Field based'],['🤝','Microfinance & JLG','Group-loan follow-up through local, field-based teams.','Field based'],['⚡','Buy-now-pay-later','Digital lending and fintech partner collections.','Digital first']]
const SERVICES = [['📞','Early-stage collections','Friendly reminders and soft calling before an account turns overdue.',['Multilingual callers','Payment links','Promise-to-pay tracking']],['⚖️','Late-stage & NPA recovery','Structured negotiation and one-time settlements for older cases.',['Settlement desk','Field visits','Restructure options']],['🔎','Skip tracing','Locate borrowers who moved or changed numbers, using lawful sources only.',['Address verification','Contact refresh','Employment checks']],['📜','Legal coordination','Notices and legal routes through empanelled advocates.',['Section 138 NI Act','SARFAESI support','Lok Adalat']],['📲','Digital collections','WhatsApp, SMS, IVR and payment-link journeys with live reporting.',['UPI & e-NACH','Auto reminders','Live dashboard']],['🛡️','Compliance & audit','Call recordings, agent training and complaint tracking for lender audits.',['Call QA','Agent KYC','Audit reports']]]
const STEPS = [['Onboard','We sign an agreement, receive your portfolio securely and set clear rules of engagement.'],['Segment','Accounts are scored by age, amount and borrower behaviour, and routed to the right channel.'],['Engage','Trained teams contact borrowers within RBI hours, politely and in their language.'],['Resolve','We agree payment plans or settlements and confirm every payment against your records.'],['Report','You get daily MIS, recordings and audit-ready reports.']]
const WHY = [['🤝','Handshake-first approach','Negotiation before escalation, protecting your customer relationships.'],['🧭','Pan-India reach','Field and tele-calling teams that speak local languages.'],['🔒','Secure data handling','Role-based access and masked data, aligned to the DPDP Act, 2023.'],['📊','Transparent reporting','Daily dashboards, so you always know where every account stands.'],['🎓','Trained agents','Regular training on the Fair Practices Code and conduct.'],['⏱️','Fast onboarding','Go live in days, not months.']]
const RBI = [['Respectful conduct','No threats, abuse or public shaming. Borrowers are treated with dignity at every contact.'],['Contact hours','Calls and visits only between 8:00 AM and 7:00 PM, in line with RBI norms.'],['Identified agents','Every agent carries authorisation from the lender and identifies themselves clearly.'],['Fair Practices Code','Clear communication of dues, charges and options before any escalation.'],['Data privacy','Borrower data is used only for the stated purpose, under the DPDP Act, 2023.'],['Grievance redressal','A named grievance officer and a defined timeline to resolve every complaint.']]
const FAQ = [['Do you follow RBI guidelines?','Yes. Our processes are built around RBI’s Fair Practices Code and recovery-agent conduct norms, including contact hours and respectful communication.'],['Can you handle old, written-off cases?','Yes. We work on accounts of any age, using skip tracing, negotiation and settlement options.'],['How do you charge?','Typically a success-based commission on recovery. We share a clear fee structure before we start.'],['How soon can we go live?','Usually within a few days of signing, once we receive the portfolio and agree the process.'],['How do I track progress?','You get daily MIS reports and a live dashboard, with call recordings available for audit.']]
const TESTI = [['Regional bank, Collections Head','Our early-bucket roll-back improved and complaints dropped.'],['NBFC, Operations Manager','Reporting is clear and the team is professional with our customers.'],['Fintech lender, Risk Lead','Digital journeys made repayments easier for our borrowers.']]
const NAV = ['Home','Services','Loans','How we work','RBI Compliance','About','EMI Tool','FAQ','Contact']

const post = d => fetch('/api/leads', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(d) }).then(async r => { if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Could not send'); })

const EXT = ['svg','png','webp','jpg','jpeg']
function Logo({ b }) {
  const [i, setI] = useState(0)
  return <div className="bank" title={b[1]}>{i >= EXT.length ? <span className="lb" style={{ background: b[2] }}>{b[3]}</span> : <img src={`/banks/${b[0]}.${EXT[i]}`} alt={b[1]} onError={() => setI(i + 1)} />}</div>
}
function Count({ to, suf = '' }) {
  const [n, setN] = useState(0), r = useRef()
  useEffect(() => { const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); let s = null; const f = t => { s ??= t; const p = Math.min((t - s) / 1500, 1); setN(Math.round(to * p)); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }); o.observe(r.current); return () => o.disconnect() }, [to])
  return <b ref={r}>{n}{suf}</b>
}
function EnqForm({ service, loan, onDone }) {
  const [f, setF] = useState({ name:'', phone:'', email:'', service: service || SERVICES[0][1], message:'' }), [st, setSt] = useState(null)
  const set = k => e => setF({ ...f, [k]: e.target.value })
  async function send(e) {
    e.preventDefault(); setSt({ t:'wait', m:'Sending…' })
    try { await post({ ...f, service: loan ? 'Loan: ' + loan : f.service }); setSt({ t:'ok', m:'Thank you. Our team will call you within one working day.' }); setF({ ...f, name:'', phone:'', email:'', message:'' }); onDone && setTimeout(onDone, 2200) }
    catch (err) { if (['Failed to fetch', 'Could not send'].includes(err.message)) { location.href = `mailto:info@zeoza.in?subject=${encodeURIComponent('Enquiry: ' + (loan ? 'Loan: ' + loan : f.service))}&body=${encodeURIComponent(`Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\n${f.message}`)}`; setSt({ t:'ok', m:'Opening your email app to send this enquiry.' }) } else setSt({ t:'err', m: err.message }) }
  }
  return <form onSubmit={send} className="form">
    <input placeholder="Your name" value={f.name} onChange={set('name')} required />
    <input placeholder="Mobile number (10 digits)" value={f.phone} onChange={set('phone')} inputMode="numeric" maxLength={10} required />
    <input type="email" placeholder="Work email" value={f.email} onChange={set('email')} />
    {!loan && <select value={f.service} onChange={set('service')}>{SERVICES.map(s => <option key={s[1]}>{s[1]}</option>)}</select>}
    <textarea rows="3" placeholder={loan ? 'Portfolio size, cities, DPD buckets…' : 'Portfolio size, loan types, location…'} value={f.message} onChange={set('message')} />
    <button className="btn" disabled={st?.t === 'wait'}>Send enquiry</button>{st && <p className={'msg ' + st.t}>{st.m}</p>}</form>
}
function Modal({ loan, onClose }) {
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return <div className="ov" onClick={onClose}><div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
    <button className="x" onClick={onClose} aria-label="Close">✕</button><h3>Enquire about {loan}</h3><p className="sub">Tell us about the portfolio and we will call you back.</p><EnqForm loan={loan} onDone={onClose} /></div></div>
}
const Page = ({ title, sub, children }) => <section className="wrap sec page"><h2 className="rv up">{title}</h2><p className="sub rv up d1">{sub}</p>{children}</section>
const Rows = ({ rows, onPick }) => <div className="grid">{rows.map(([i, t, d, x], k) => <div className={'card rv up' + (onPick ? ' click' : '')} style={{ '--d': (k % 6) * 70 + 'ms' }} key={t} onClick={() => onPick && onPick(t)}>
  <em>{i}</em><h3>{t}</h3><p>{d}</p>{Array.isArray(x) ? <ul>{x.map(y => <li key={y}>{y}</li>)}</ul> : x && <span className="chip">{x}</span>}{onPick && <span className="enq">Enquire now ›</span>}</div>)}</div>

function Home({ go, pick }) {
  return (<>
    <section className="hero"><div className="orb o1" /><div className="orb o2" /><div className="orb o3" /><div className="gridbg" /><Net /><div className="coins">{['₹','%','₹','₹','%','₹'].map((c, i) => <span key={i} style={{ left: 8 + i * 16 + '%', animationDelay: i * 1.3 + 's' }}>{c}</span>)}</div>
      <div className="wrap hero-in"><div>
        <p className="pill rv up">RBI-compliant recovery partner · Pan-India</p>
        <h1>{['Recover dues.', 'Resolve disputes.', 'Keep relationships.'].map((w, i) => <span className="ln" key={w}><span style={{ animationDelay: i * 180 + 'ms' }}>{w}</span></span>)}</h1>
        <p className="typedline rv up d1">Recovery solutions for <Typed words={['Banks', 'NBFCs', 'Fintechs', 'Housing finance', 'Microfinance']} /></p>
        <p className="lead rv up d2">Zeoza helps banks, NBFCs and fintechs collect on new and old cases through ethical, fully compliant resolution.</p>
        <div className="cta rv up d3"><button className="btn pulse" onClick={() => go('Contact')}>Talk to our team</button><button className="btn ghost" onClick={() => go('How we work')}>See how we work</button></div></div>
        <div className="dash rv up d2" onMouseMove={e => { const b = e.currentTarget.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)` }} onMouseLeave={e => { e.currentTarget.style.transform = '' }}><h4>Live recovery snapshot</h4>{[['Early stage',82],['Mid stage',64],['Late stage',47],['Legacy NPA',31]].map(([a, v], i) => <div className="bar" key={a}><span>{a}</span><i><u style={{ '--w': v + '%', animationDelay: 600 + i * 150 + 'ms' }} /></i><small>{v}%</small></div>)}<p>Sample illustration</p></div></div>
      <div className="marq" aria-label="Banks and lenders we serve"><div className="track">{[...BANKS, ...BANKS].map((b, i) => <Logo b={b} key={i} />)}</div><div className="track rev">{[...BANKS].reverse().concat([...BANKS].reverse()).map((b, i) => <Logo b={b} key={i} />)}</div></div></section>
    <section className="statband"><div className="wrap stats">{[[12, '+', 'loan types covered'], [28, '', 'states & UTs served'], [100, '%', 'RBI-guideline aligned'], [24, '/7', 'dashboard access']].map(([n, s, l]) => <div key={l}><Count to={n} suf={s} /><span>{l}</span></div>)}</div></section>
    <section className="wrap sec"><h2 className="rv up">Every loan type, handled</h2><p className="sub rv up">Tap any loan to send an enquiry.</p><Rows rows={LOANS.slice(0, 6)} onPick={pick} /><button className="btn dark rv up" onClick={() => go('Loans')}>View all loan types</button></section>
    <section className="band"><div className="wrap"><h2 className="rv up">How a case moves with Zeoza</h2><div className="steps">{STEPS.map(([t, d], i) => <div className="step rv up" style={{ '--d': i * 100 + 'ms' }} key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
    <section className="wrap sec"><h2 className="rv up">Why lenders choose Zeoza</h2><p className="sub rv up">&nbsp;</p><Rows rows={WHY} /></section>
    <section className="band2"><div className="wrap"><h2 className="rv up">What partners say</h2><div className="grid">{TESTI.map(([w, q], i) => <div className="card tq rv up" style={{ '--d': i * 100 + 'ms' }} key={w}><p>“{q}”</p><h3>{w}</h3></div>)}</div><p className="dim">Sample feedback. Replace with real client quotes before launch.</p></div></section>
    <section className="wrap sec"><div className="cbanner rv zoom"><h2>Ready to improve your recovery numbers?</h2><button className="btn" onClick={() => go('Contact')}>Book a free consultation</button></div></section>
  </>)
}

function Net() {
  const r = useRef()
  useEffect(() => {
    const c = r.current, x = c.getContext('2d'); let w, h, id, m = { x: -999, y: -999 }
    const rs = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight }; rs(); addEventListener('resize', rs)
    const P = Array.from({ length: 55 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }))
    const mm = e => { const b = c.getBoundingClientRect(); m = { x: e.clientX - b.left, y: e.clientY - b.top } }; addEventListener('mousemove', mm)
    const line = (a, b, col) => { x.strokeStyle = col; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke() }
    const d = () => { x.clearRect(0, 0, w, h); P.forEach((p, i) => { p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h; x.fillStyle = '#ffffffaa'; x.beginPath(); x.arc(p.x, p.y, 2, 0, 7); x.fill()
      for (let j = i + 1; j < P.length; j++) { const q = P[j], dd = Math.hypot(p.x - q.x, p.y - q.y); if (dd < 130) line(p, q, `rgba(255,255,255,${.2 * (1 - dd / 130)})`) }
      const dm = Math.hypot(p.x - m.x, p.y - m.y); if (dm < 170) line(p, m, `rgba(238,125,48,${.7 * (1 - dm / 170)})`) }); id = requestAnimationFrame(d) }; d()
    return () => { cancelAnimationFrame(id); removeEventListener('resize', rs); removeEventListener('mousemove', mm) }
  }, [])
  return <canvas ref={r} className="net" />
}
function Typed({ words }) {
  const [t, setT] = useState('')
  useEffect(() => { let w = 0, i = 0, del = false, id; const tick = () => { const s = words[w]; i += del ? -1 : 1; setT(s.slice(0, i)); let ms = del ? 40 : 90; if (!del && i === s.length) { del = true; ms = 1400 } else if (del && i === 0) { del = false; w = (w + 1) % words.length; ms = 300 } id = setTimeout(tick, ms) }; tick(); return () => clearTimeout(id) }, [])
  return <span className="typed">{t}</span>
}
function Emi() {
  const [a, setA] = useState(500000), [r, setR] = useState(12), [n, setN] = useState(36)
  const m = r / 1200, q = m ? a * m * (1 + m) ** n / ((1 + m) ** n - 1) : a / n, t = q * n, f = v => '₹' + Math.round(v).toLocaleString('en-IN')
  return <Page title="EMI calculator" sub="Estimate monthly instalments and help borrowers plan repayment.">
    <div className="two"><div className="card rv up">{[['Loan amount', a, setA, 50000, 10000000, 50000, f], ['Interest rate (% a year)', r, setR, 1, 36, .5, v => v + '%'], ['Tenure', n, setN, 6, 360, 6, v => v + ' months']].map(([l, v, s, mi, ma, st, fm]) => <label className="sl" key={l}><span>{l}<b>{fm(v)}</b></span><input type="range" min={mi} max={ma} step={st} value={v} onChange={ev => s(+ev.target.value)} /></label>)}</div>
      <div className="card rv zoom res"><div className="donut" style={{ background: `conic-gradient(var(--navy) ${a / t * 100}%, var(--or) 0)` }}><span>{f(q)}<small>per month</small></span></div><p>Principal <b>{f(a)}</b></p><p>Total interest <b>{f(t - a)}</b></p><p>Total payable <b>{f(t)}</b></p></div></div></Page>
}
export default function App() {
  const [p, setP] = useState(() => decodeURIComponent(location.hash.slice(1)) || 'Home'), [open, setOpen] = useState(false), [loan, setLoan] = useState(null), [faq, setFaq] = useState(0), [prog, setProg] = useState(0)
  const go = n => { setP(n); setOpen(false); location.hash = encodeURIComponent(n); scrollTo(0, 0) }
  useEffect(() => { const h = () => setP(decodeURIComponent(location.hash.slice(1)) || 'Home'), s = () => setProg(scrollY / (document.body.scrollHeight - innerHeight || 1) * 100); addEventListener('hashchange', h); addEventListener('scroll', s); return () => { removeEventListener('hashchange', h); removeEventListener('scroll', s) } }, [])
  useEffect(() => { document.title = (p === 'Home' ? 'Zeoza' : p + ' | Zeoza') + ' | Collect. Resolve. Grow.' }, [p])
  useEffect(() => { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.dataset.in = '1', o.unobserve(e.target))), { threshold: .12 }); document.querySelectorAll('.rv').forEach(el => o.observe(el)); return () => o.disconnect() }, [p])
  return (<>
    <div className="prog" style={{ width: prog + '%' }} />
    <header className="nav"><div className="wrap nav-in"><button className="logo" onClick={() => go('Home')}><img src="/logo.png" alt="Zeoza" /></button>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      <nav className={open ? 'open' : ''}>{NAV.map(n => <button key={n} className={p === n ? 'on' : ''} onClick={() => go(n)}>{n}</button>)}</nav></div></header>
    <main key={p} className="pg">
      {p === 'Home' && <Home go={go} pick={setLoan} />}
      {p === 'Services' && <Page title="Our services" sub="End-to-end recovery, from the first missed payment to legal closure."><Rows rows={SERVICES} /></Page>}
      {p === 'Loans' && <Page title="Loans we recover" sub="Pick a loan type and send an enquiry in seconds."><Rows rows={LOANS} onPick={setLoan} /></Page>}
      {p === 'How we work' && <Page title="How we work" sub="A clear five-step process with full visibility for you."><div className="steps">{STEPS.map(([t, d], i) => <div className="step rv up" style={{ '--d': i * 100 + 'ms' }} key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div></Page>}
      {p === 'RBI Compliance' && <Page title="Built around RBI guidelines" sub="Recovery done right protects borrowers, lenders and reputations."><Rows rows={RBI.map(([t, d]) => ['✔', t, d])} /></Page>}
      {p === 'About' && <Page title="About Zeoza" sub="Collect. Resolve. Grow."><div className="two"><div><p className="body rv up">Zeoza was started on a simple idea: a handshake recovers more than a threat. We partner with banks, NBFCs and fintechs to bring overdue accounts back to health through clear communication, fair settlements and strict compliance.</p><p className="body rv up d1">Our teams are trained on RBI’s Fair Practices Code, so every borrower conversation protects your brand.</p></div><div className="card rv zoom"><h3>Our values</h3><ul><li>Transparency in every conversation</li><li>Resolution before escalation</li><li>Growth for lenders and borrowers alike</li></ul></div></div><h2 className="rv up" style={{ marginTop: 60 }}>Who we serve</h2><Rows rows={[['🏦', 'Banks', 'Public, private and cooperative banks.'], ['🏢', 'NBFCs & HFCs', 'Retail, vehicle, gold and housing finance.'], ['💻', 'Fintechs', 'Digital lenders and BNPL platforms.']]} /></Page>}
      {p === 'EMI Tool' && <Emi />}
      {p === 'FAQ' && <Page title="Frequently asked questions" sub="Quick answers for lenders."><div className="faq">{FAQ.map(([q, a], i) => <div className={'fq rv up' + (faq === i ? ' o' : '')} key={q}><button onClick={() => setFaq(faq === i ? -1 : i)}>{q}<span>+</span></button><div><p>{a}</p></div></div>)}</div></Page>}
      {p === 'Contact' && <Page title="Contact us" sub="Tell us about your portfolio and we will suggest a plan."><div className="two"><div className="rv up"><EnqForm /></div><div className="card info rv zoom"><h3>Reach Zeoza</h3><p>📧 info@zeoza.in</p><p>📞 +91 00000 00000</p><p>📍 Bengaluru, Karnataka</p><p>🕗 Mon–Sat, 9:00 AM – 6:00 PM</p></div></div></Page>}
    </main>
    <footer><div className="wrap foot"><div><img src="/logo.png" alt="Zeoza" className="flogo" /><p>Collect · Resolve · Grow</p><p className="dim">RBI-guideline aligned loan recovery and resolution services.</p></div>
      <div><h4>Explore</h4>{NAV.map(n => <a key={n} href={'#' + encodeURIComponent(n)}>{n}</a>)}</div>
      <div><h4>Contact</h4><p>info@zeoza.in</p><p>+91 00000 00000</p><p>Bengaluru, Karnataka</p></div></div>
      <p className="copy">© {new Date().getFullYear()} Zeoza. All rights reserved. Bank names and logos belong to their owners and indicate the lender types we serve.</p></footer>
    <a className="wa" href="https://wa.me/910000000000" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
    {loan && <Modal loan={loan} onClose={() => setLoan(null)} />}
  </>)
}
