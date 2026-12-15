import type { IllustrationProps } from './types'
import a from './IsoAnim.module.css'

/** Transaction monitoring: payments on a track, one held at a gate. Ported from handoff/graphics-src. */
export default function ProdTransactionMonitoring({ className, label = "Payments on a track. One is held at a gate while others pass." }: IllustrationProps) {
  return (
    <svg role="img" aria-label={label} width="900" height="560" viewBox="0 0 900 560" className={`${a.svg} ${className ?? ''}`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <g className={`${a.block}`} style={{ ['--i' as string]: 0 }}>
        <polygon points="126.8,290.0 646.4,590.0 646.4,574.0 126.8,274.0" fill="#061633" />
        <polygon points="724.4,545.0 646.4,590.0 646.4,574.0 724.4,529.0" fill="#08193A" />
        <polygon points="204.7,229.0 724.4,529.0 646.4,574.0 126.8,274.0" fill="#0A1F44" />
      </g>
      <g className={`${a.block} ${a.queue}`} style={{ ['--i' as string]: 1 }}>
        <polygon points="163.2,273.0 203.0,296.0 203.0,250.0 163.2,227.0" fill="#B9C6BE" />
        <polygon points="242.8,273.0 203.0,296.0 203.0,250.0 242.8,227.0" fill="#D5DED4" />
        <polygon points="203.0,204.0 242.8,227.0 203.0,250.0 163.2,227.0" fill="#F9FBF7" />
      </g>
      <g className={`${a.block} ${a.queue}`} style={{ ['--i' as string]: 2 }}>
        <polygon points="232.5,313.0 272.3,336.0 272.3,290.0 232.5,267.0" fill="#B9C6BE" />
        <polygon points="312.1,313.0 272.3,336.0 272.3,290.0 312.1,267.0" fill="#D5DED4" />
        <polygon points="272.3,244.0 312.1,267.0 272.3,290.0 232.5,267.0" fill="#F9FBF7" />
      </g>
      <g className={`${a.block} ${a.alert}`} style={{ ['--i' as string]: 3 }}>
        <polygon points="306.9,356.0 346.8,379.0 346.8,333.0 306.9,310.0" fill="#B8431A" />
        <polygon points="386.6,356.0 346.8,379.0 346.8,333.0 386.6,310.0" fill="#D9632F" />
        <polygon points="346.8,287.0 386.6,310.0 346.8,333.0 306.9,310.0" fill="#FF9166" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 4 }}>
        <polygon points="381.4,447.0 395.3,455.0 395.3,325.0 381.4,317.0" fill="#0A6E4D" />
        <polygon points="518.2,384.0 395.3,455.0 395.3,325.0 518.2,254.0" fill="#0C855C" />
        <polygon points="504.4,246.0 518.2,254.0 395.3,325.0 381.4,317.0" fill="#0E9F6E" />
      </g>
      <g className={`${a.block} ${a.pass}`} style={{ ['--i' as string]: 5 }}>
        <polygon points="492.3,463.0 532.1,486.0 532.1,440.0 492.3,417.0" fill="#0A6E4D" />
        <polygon points="571.9,463.0 532.1,486.0 532.1,440.0 571.9,417.0" fill="#0C855C" />
        <polygon points="532.1,394.0 571.9,417.0 532.1,440.0 492.3,417.0" fill="#45D9A4" />
      </g>
      <g className={`${a.block} ${a.pass}`} style={{ ['--i' as string]: 6 }}>
        <polygon points="570.2,508.0 610.0,531.0 610.0,485.0 570.2,462.0" fill="#0A6E4D" />
        <polygon points="649.9,508.0 610.0,531.0 610.0,485.0 649.9,462.0" fill="#0C855C" />
        <polygon points="610.0,439.0 649.9,462.0 610.0,485.0 570.2,462.0" fill="#45D9A4" />
      </g>
    </svg>
  )
}
