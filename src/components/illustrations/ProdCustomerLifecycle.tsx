import type { IllustrationProps } from './types'
import a from './IsoAnim.module.css'

/** Customer lifecycle: a customer inside a ring of scheduled reviews. Ported from handoff/graphics-src. */
export default function ProdCustomerLifecycle({ className, label = "A customer at the centre of a ring of scheduled reviews, one of them due" }: IllustrationProps) {
  return (
    <svg role="img" aria-label={label} width="900" height="560" viewBox="0 0 900 560" className={`${a.svg} ${className ?? ''}`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <ellipse cx="450" cy="310" rx="233" ry="134" fill="#0B1C40" />
      <rect x="217" y="284" width="465" height="26" fill="#0B1C40" />
      <ellipse cx="450" cy="284" rx="233" ry="134" fill="#16306A" />
      <ellipse cx="450" cy="284" rx="157" ry="91" fill="none" stroke="#45D9A4" strokeWidth="5" strokeDasharray="14 12" className={a.ring} />
      <g className={`${a.block}`} style={{ ['--i' as string]: 0 }}>
        <polygon points="340.7,203.4 378.8,225.4 378.8,181.4 340.7,159.4" fill="#B9C6BE" />
        <polygon points="416.9,203.4 378.8,225.4 378.8,181.4 416.9,159.4" fill="#D5DED4" />
        <polygon points="378.8,137.4 416.9,159.4 378.8,181.4 340.7,159.4" fill="#F9FBF7" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 1 }}>
        <polygon points="522.7,220.0 560.9,242.0 560.9,198.0 522.7,176.0" fill="#B9C6BE" />
        <polygon points="599.0,220.0 560.9,242.0 560.9,198.0 599.0,176.0" fill="#D5DED4" />
        <polygon points="560.9,154.0 599.0,176.0 560.9,198.0 522.7,176.0" fill="#F9FBF7" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 2 }}>
        <polygon points="398.0,284.0 450.0,314.0 450.0,218.0 398.0,188.0" fill="#0A6E4D" />
        <polygon points="502.0,284.0 450.0,314.0 450.0,218.0 502.0,188.0" fill="#0C855C" />
        <polygon points="450.0,158.0 502.0,188.0 450.0,218.0 398.0,188.0" fill="#0E9F6E" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 3 }}>
        <polygon points="257.1,298.2 295.2,320.2 295.2,276.2 257.1,254.2" fill="#B9C6BE" />
        <polygon points="333.3,298.2 295.2,320.2 295.2,276.2 333.3,254.2" fill="#D5DED4" />
        <polygon points="295.2,232.2 333.3,254.2 295.2,276.2 257.1,254.2" fill="#F9FBF7" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 4 }}>
        <polygon points="551.6,325.1 589.7,347.1 589.7,303.1 551.6,281.1" fill="#B9C6BE" />
        <polygon points="627.8,325.1 589.7,347.1 589.7,303.1 627.8,281.1" fill="#D5DED4" />
        <polygon points="589.7,259.1 627.8,281.1 589.7,303.1 551.6,281.1" fill="#F9FBF7" />
      </g>
      <g className={`${a.block} ${a.alert}`} style={{ ['--i' as string]: 5 }}>
        <polygon points="387.4,373.4 425.5,395.4 425.5,351.4 387.4,329.4" fill="#B8431A" />
        <polygon points="463.6,373.4 425.5,395.4 425.5,351.4 463.6,329.4" fill="#D9632F" />
        <polygon points="425.5,307.4 463.6,329.4 425.5,351.4 387.4,329.4" fill="#FF9166" />
      </g>
    </svg>
  )
}
