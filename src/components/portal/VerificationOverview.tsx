import PlayWhenVisible from '@/components/motion/PlayWhenVisible'
import s from './VerificationOverview.module.css'

/**
 * The verification overview in the portal: headline numbers, checks per day by outcome,
 * and the outcome split. Illustrative data, laid out like the live screen.
 * On view the bars grow in day by day and the ring draws; reduced motion shows the final chart.
 */

type Outcome = 'verified' | 'notFound' | 'notVerified' | 'failed'
const OUTCOMES: { key: Outcome; label: string }[] = [
  { key: 'verified', label: 'Verified' },
  { key: 'notFound', label: 'Not found' },
  { key: 'notVerified', label: 'Not verified' },
  { key: 'failed', label: 'Failed' },
]

// 28 days of illustrative checks: [verified, not found, not verified, failed]
const DAYS: [number, number, number, number][] = [
  [19, 1, 1, 1], [19, 1, 1, 0], [21, 0, 1, 1], [16, 2, 1, 0], [18, 1, 0, 1], [9, 0, 0, 0], [8, 0, 1, 0],
  [18, 0, 1, 1], [91, 6, 5, 2], [24, 0, 0, 0], [23, 1, 0, 1], [27, 1, 0, 0], [13, 0, 0, 0], [11, 0, 0, 0],
  [26, 1, 0, 1], [20, 0, 0, 0], [60, 4, 3, 2], [24, 0, 0, 1], [27, 0, 0, 0], [11, 0, 0, 0], [13, 0, 0, 0],
  [20, 0, 1, 1], [29, 0, 0, 0], [22, 0, 1, 1], [28, 1, 0, 1], [24, 0, 0, 0], [22, 0, 0, 1], [22, 0, 0, 0],
]
const TOTALS = DAYS.reduce((t, d) => t.map((v, i) => v + d[i]) as typeof t, [0, 0, 0, 0] as [number, number, number, number])
const CHECKS = TOTALS.reduce((a, b) => a + b, 0)
const ANSWERED = TOTALS[0] + TOTALS[1] + TOTALS[2]
const RATE = Math.round((TOTALS[0] / ANSWERED) * 100)
const PEAK = 120
const pct = (n: number) => `${Math.round((n / CHECKS) * 100)}%`

// Donut: circumference of r=42 is ~263.9
const C = 2 * Math.PI * 42
let acc = 0
const ARCS = TOTALS.map((v, i) => {
  const len = (v / CHECKS) * C
  const arc = { key: OUTCOMES[i].key, len, offset: -acc }
  acc += len
  return arc
})

const PERSON = Math.round(CHECKS * 0.83)
const BUSINESS = CHECKS - PERSON

const NAV = [
  { group: 'Products', items: ['Verification', 'AML screening', 'Transaction monitoring', 'Customer lifecycle'] },
  { group: 'Workspace', items: ['Approvals', 'NFIU reports', 'Audit log'] },
]

export default function VerificationOverview() {
  return (
    <PlayWhenVisible className={s.app}>
      <aside className={s.side} aria-hidden="true">
        <div className={s.org}><span className={s.logo} /> <span><b>Fintegrity</b><br /><span className={s.muted}>Your business</span></span></div>
        {NAV.map((g) => (
          <div key={g.group} className={s.navGroup}>
            <div className={s.navLabel}>{g.group}</div>
            {g.items.map((it) => <div key={it} className={`${s.navItem} ${it === 'Verification' ? s.navOn : ''}`}>{it}{it === 'Approvals' && <span className={s.count}>19</span>}</div>)}
          </div>
        ))}
      </aside>

      <div className={s.main}>
        <div className={s.head}>
          <div>
            <div className={s.crumb}>Verification <span className={s.env}>Production</span></div>
            <div className={s.title}>Overview</div>
            <p className={s.sub}>{RATE}% of answered checks verified in the last 30 days.</p>
          </div>
          <div className={s.tools} aria-hidden="true">
            <span className={s.seg}><span>7 days</span><span className={s.segOn}>30 days</span><span>90 days</span></span>
            <span className={s.btn}>Bulk upload</span>
            <span className={`${s.btn} ${s.btnPrimary}`}>New check</span>
          </div>
        </div>

        <dl className={s.kpis}>
          <div className={s.kpi}><dt>Checks</dt><dd className={s.big}>{CHECKS}</dd><dd className={s.note}><span className={s.up}>+4.9%</span> vs previous 30 days</dd>
            <dd className={s.stack} aria-hidden="true">{TOTALS.map((v, i) => <i key={i} className={s[OUTCOMES[i].key]} style={{ flexGrow: v }} />)}</dd></div>
          <div className={s.kpi}><dt>Verified rate</dt><dd className={s.big}>{RATE}%</dd><dd className={s.note}><span className={s.up}>+3.4 pts</span> Verified ÷ checks the source answered</dd></div>
          <div className={s.kpi}><dt>Median response</dt><dd className={s.big}>1.5 s</dd><dd className={s.note}><span className={s.up}>−6.8%</span> p95 4.0 s</dd></div>
        </dl>

        <div className={s.panels}>
          <section className={s.panel} aria-label="Checks over time">
            <div className={s.panelHead}><b>Checks over time</b><span className={s.muted}>Daily · by outcome</span></div>
            <dl className={s.legend}>
              {OUTCOMES.map((o, i) => <div key={o.key}><dt><i className={s[o.key]} />{o.label}</dt><dd>{TOTALS[i]}</dd></div>)}
            </dl>
            <div className={s.chart} role="img" aria-label={`Checks per day over 28 days, ${CHECKS} in all, most of them verified, with two busy days.`}>
              {DAYS.map((d, i) => {
                const total = d.reduce((a, b) => a + b, 0)
                return (
                  <span key={i} className={s.col} style={{ '--h': `${(total / PEAK) * 100}%`, '--i': i } as React.CSSProperties}>
                    {[3, 2, 1, 0].map((k) => d[k] > 0 && <i key={k} className={s[OUTCOMES[k].key]} style={{ flexGrow: d[k] }} />)}
                  </span>
                )
              })}
            </div>
          </section>

          <section className={s.panel} aria-label="Outcomes">
            <div className={s.panelHead}><b>Outcomes</b><span className={s.muted}>{CHECKS} checks</span></div>
            <div className={s.donutRow}>
              <div className={s.donut}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" className={s.track} />
                  {ARCS.map((a, i) => (
                    <circle key={a.key} cx="50" cy="50" r="42" className={`${s.arc} ${s[a.key]}`}
                      style={{ strokeDasharray: `${a.len} ${C}`, strokeDashoffset: a.offset, '--i': i } as React.CSSProperties} />
                  ))}
                </svg>
                <span className={s.donutLabel}><b>{RATE}%</b>verified</span>
              </div>
              <ul className={s.split}>
                {OUTCOMES.map((o, i) => <li key={o.key}><span><i className={s[o.key]} />{o.label}</span><span>{TOTALS[i]} <span className={s.muted}>{pct(TOTALS[i])}</span></span></li>)}
              </ul>
            </div>
            <div className={s.pvb}>
              <div className={s.pvbTitle}>Person vs business</div>
              <div className={s.pvbRow}><span>Person</span><span className={s.pvbBar}><i style={{ width: `${(PERSON / CHECKS) * 100}%` }} /></span><span>{PERSON}</span></div>
              <div className={s.pvbRow}><span>Business</span><span className={s.pvbBar}><i style={{ width: `${(BUSINESS / CHECKS) * 100}%` }} /></span><span>{BUSINESS}</span></div>
            </div>
          </section>
        </div>
      </div>
    </PlayWhenVisible>
  )
}
