import type { IllustrationProps } from './types'
import a from './IsoAnim.module.css'

/** Verification: an identity card on a platform, with a check mark. Ported from handoff/graphics-src. */
export default function ProdVerification({ className, label = "An identity card on a platform, with a check mark beside it" }: IllustrationProps) {
  return (
    <svg role="img" aria-label={label} width="900" height="560" viewBox="0 0 900 560" className={`${a.svg} ${className ?? ''}`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <g className={`${a.block}`} style={{ ['--i' as string]: 0 }}>
        <polygon points="160.2,300.0 523.9,510.0 523.9,484.0 160.2,274.0" fill="#0A6E4D" />
        <polygon points="783.7,360.0 523.9,510.0 523.9,484.0 783.7,334.0" fill="#0C855C" />
        <polygon points="420.0,124.0 783.7,334.0 523.9,484.0 160.2,274.0" fill="#0E9F6E" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 1 }}>
        <polygon points="229.5,274.0 523.9,444.0 523.9,432.0 229.5,262.0" fill="#B9C6BE" />
        <polygon points="714.4,334.0 523.9,444.0 523.9,432.0 714.4,322.0" fill="#D5DED4" />
        <polygon points="420.0,152.0 714.4,322.0 523.9,432.0 229.5,262.0" fill="#F9FBF7" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 2 }}>
        <polygon points="324.7,231.0 402.7,276.0 402.7,268.0 324.7,223.0" fill="#061633" />
        <polygon points="497.9,221.0 402.7,276.0 402.7,268.0 497.9,213.0" fill="#08193A" />
        <polygon points="420.0,168.0 497.9,213.0 402.7,268.0 324.7,223.0" fill="#0A1F44" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 3 }}>
        <polygon points="501.4,245.0 648.6,330.0 648.6,326.0 501.4,241.0" fill="#061633" />
        <polygon points="662.5,322.0 648.6,330.0 648.6,326.0 662.5,318.0" fill="#08193A" />
        <polygon points="515.3,233.0 662.5,318.0 648.6,326.0 501.4,241.0" fill="#0A1F44" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 4 }}>
        <polygon points="470.2,263.0 582.8,328.0 582.8,324.0 470.2,259.0" fill="#33415C" />
        <polygon points="596.7,320.0 582.8,328.0 582.8,324.0 596.7,316.0" fill="#3D4D6A" />
        <polygon points="484.1,251.0 596.7,316.0 582.8,324.0 470.2,259.0" fill="#4A5B7A" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 5 }}>
        <polygon points="439.1,281.0 525.7,331.0 525.7,327.0 439.1,277.0" fill="#33415C" />
        <polygon points="539.5,323.0 525.7,331.0 525.7,327.0 539.5,319.0" fill="#3D4D6A" />
        <polygon points="452.9,269.0 539.5,319.0 525.7,327.0 439.1,277.0" fill="#4A5B7A" />
      </g>
      <g className={`${a.block} ${a.lift}`} style={{ ['--i' as string]: 6 }}>
        <polygon points="449.4,365.0 523.9,408.0 523.9,352.0 449.4,309.0" fill="#0A6E4D" />
        <polygon points="581.1,375.0 523.9,408.0 523.9,352.0 581.1,319.0" fill="#0C855C" />
        <polygon points="506.6,276.0 581.1,319.0 523.9,352.0 449.4,309.0" fill="#45D9A4" />
      </g>
      <path className={a.draw} pathLength={1} d="M495 313L509 323L537 305" fill="none" stroke="#0A1F44" strokeWidth="8" />
    </svg>
  )
}
