import type { CSSProperties } from 'react'
import { FOUNDING_PARTNERS } from '@/lib/site'
import styles from './Campaign.module.css'
import PlayWhenVisible from '@/components/motion/PlayWhenVisible'

/* Visuals for /founding-partners, rebuilt in HTML and SVG from handoff/graphics/founding-partners-*.png. */

const R = 0.575 // isometric rhombus height / width

function rhombus(cx: number, cy: number, w: number) {
  return `${cx},${cy - w * R} ${cx + w},${cy} ${cx},${cy + w * R} ${cx - w},${cy}`
}

/** The announcement card: four product plates, five seats on top. */
export function PlatformStack() {
  const cx = 210
  const w = 190
  const t = 22
  const plates = [
    { name: 'Verification', cy: 330, top: '#1D3A78', left: '#132B5E', right: '#18326C' },
    { name: 'AML screening', cy: 270, top: '#22438A', left: '#16306A', right: '#1B3A7C' },
    { name: 'Transaction monitoring', cy: 210, top: '#27509E', left: '#193775', right: '#1F428A' },
    { name: 'Customer lifecycle', cy: 150, top: '#0E9F6E', left: '#0A6E4D', right: '#0B8A5F' },
  ]
  const seatsTaken = FOUNDING_PARTNERS.seats - FOUNDING_PARTNERS.seatsOpen
  const cubes = [[0, -66], [-112, 0], [0, 0], [112, 0], [0, 66]].map(([dx, dy]) => [cx + dx, 150 + dy])
  const s = 30
  const H = 40
  return (
    <svg
      className={styles.stack}
      viewBox="0 0 790 470"
      role="img"
      aria-label={`Four product layers, from bottom to top: verification, AML screening, transaction monitoring and customer lifecycle. Five seats sit on top; ${FOUNDING_PARTNERS.seatsOpen} are open.`}
    >
      {plates.map((p, pi) => (
        <g key={p.name} className={styles.stackPlate} style={{ '--p': 3 - pi } as CSSProperties}>
          <polygon points={`${cx - w},${p.cy} ${cx},${p.cy + w * R} ${cx},${p.cy + w * R + t} ${cx - w},${p.cy + t}`} fill={p.left} />
          <polygon points={`${cx},${p.cy + w * R} ${cx + w},${p.cy} ${cx + w},${p.cy + t} ${cx},${p.cy + w * R + t}`} fill={p.right} />
          <polygon points={rhombus(cx, p.cy, w)} fill={p.top} />
          <line x1={cx + w + 14} x2={cx + w + 54} y1={p.cy + t / 2} y2={p.cy + t / 2} stroke="#A9B8D3" strokeWidth="2" />
          <text x={cx + w + 68} y={p.cy + t / 2 + 8} fill="#EEF3EC" fontSize="23" fontWeight="600" fontFamily="var(--fg-font-sans)">{p.name}</text>
        </g>
      ))}
      {cubes.map(([x, y], i) => {
        const yt = y - H
        const taken = i < seatsTaken
        return (
          <g key={i} className={`${styles.stackCube} ${taken ? '' : styles.stackOpen}`} style={{ '--i': i } as CSSProperties}>
            <polygon points={`${x - s},${yt} ${x},${yt + s * R} ${x},${y + s * R} ${x - s},${y}`} fill={taken ? '#0A1F44' : '#BCC8BF'} />
            <polygon points={`${x},${yt + s * R} ${x + s},${yt} ${x + s},${y} ${x},${y + s * R}`} fill={taken ? '#0F2A55' : '#D8E0D9'} />
            <polygon points={rhombus(x, yt, s)} fill={taken ? '#13305F' : '#EEF3EC'} />
          </g>
        )
      })}
    </svg>
  )
}

/** Five seats, each open or taken, from FOUNDING_PARTNERS. */
export function SeatsBoard() {
  const taken = FOUNDING_PARTNERS.seats - FOUNDING_PARTNERS.seatsOpen
  return (
    <PlayWhenVisible as="ol" className={styles.seats} aria-label={`${FOUNDING_PARTNERS.seatsOpen} of ${FOUNDING_PARTNERS.seats} seats open`}>
      {Array.from({ length: FOUNDING_PARTNERS.seats }, (_, i) => {
        const isTaken = i < taken
        return (
          <li key={i} className={`${styles.seat} ${isTaken ? styles.seatTaken : ''}`} style={{ '--i': i } as CSSProperties}>
            <span className={styles.seatN}>{i + 1}</span>
            <span className={styles.seatState}>{isTaken ? 'Taken' : 'Open'}</span>
          </li>
        )
      })}
    </PlayWhenVisible>
  )
}

/** The exchange, set out the way a ledger would: what comes in, what goes out. Table from the campaign doc, unchanged. */
export function TradeLedger() {
  const get = [
    'Verification, AML screening, transaction monitoring and customer lifecycle in one portal',
    'An integration session with the founders',
    'A working session every week for 90 days',
    'A direct say in what is built next',
    'A map of your current setup against the eight capability areas in the Standards (a technology map, not compliance advice)',
  ]
  const ask = [
    'A named compliance lead and an engineer',
    'Thirty minutes a week of honest feedback',
    'Real payment flows, sandbox first',
    'A reference or case study if the pilot earns one',
    'A go or no-go decision at day 90',
  ]
  return (
    <PlayWhenVisible className={styles.trade}>
      <div className={styles.tradeCol}>
        <h3 className={`${styles.tradeHead} ${styles.tradeHeadGet}`}>What partners get</h3>
        <ul className={styles.tradeList}>{get.map((g) => <li key={g}>{g}</li>)}</ul>
      </div>
      <div className={styles.tradeCol}>
        <h3 className={styles.tradeHead}>What Fintegrity asks</h3>
        <ul className={styles.tradeList}>{ask.map((a) => <li key={a}>{a}</li>)}</ul>
      </div>
    </PlayWhenVisible>
  )
}

/** How the ninety days run: a proportional bar, then the three phases. */
export function NinetyDays() {
  const segs = [
    { name: 'Connect', from: 'Day 1', to: '14', cls: styles.barConnect },
    { name: 'Run', from: '15', to: '60', cls: styles.barRun },
    { name: 'Prove', from: '61', to: '90', cls: styles.barProve },
  ]
  return (
    <PlayWhenVisible className={styles.ninety}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.barRunner} />
        {segs.map((s, i) => (
          <div key={s.name} className={styles.barSeg}>
            <p className={styles.barTick}><span>{s.from}</span>{i === segs.length - 1 && <span>{s.to}</span>}</p>
            <div className={`${styles.barFill} ${s.cls}`} style={{ '--i': i } as CSSProperties} />
            <p className={styles.barName}>{s.name}</p>
          </div>
        ))}
      </div>
      <ol className={styles.phases}>
        <li className={styles.phase}>
          <span className={styles.phaseDays}>1 to 14</span>
          <p className={styles.phaseBody}><strong>Connect.</strong> You get sandbox keys and one integration session with our founders. By the end of the fortnight your first transactions are flowing through Fintegrity.</p>
        </li>
        <li className={styles.phase}>
          <span className={styles.phaseDays}>15 to 60</span>
          <p className={styles.phaseBody}><strong>Run.</strong> You are live on your own flows. We meet for 30 minutes every week. When a rule is too noisy, we tune it in simulation against your past transactions before it goes anywhere near production.</p>
        </li>
        <li className={styles.phase}>
          <span className={styles.phaseDays}>61 to 90</span>
          <p className={styles.phaseBody}><strong>Prove.</strong> We run the 24-hour evidence test on your own data: one customer, full history, start to finish. Then you decide whether to stay. There is no lock-in either way.</p>
        </li>
      </ol>
    </PlayWhenVisible>
  )
}
