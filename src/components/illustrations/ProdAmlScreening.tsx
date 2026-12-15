import type { IllustrationProps } from './types'
import a from './IsoAnim.module.css'

/** AML screening: a stack of watch lists, one row picked out by a magnifier. Ported from handoff/graphics-src. */
export default function ProdAmlScreening({ className, label = "A stack of watch lists with one row picked out by a magnifier" }: IllustrationProps) {
  return (
    <svg role="img" aria-label={label} width="900" height="560" viewBox="0 0 900 560" className={`${a.svg} ${className ?? ''}`} style={{ display: 'block', width: '100%', height: 'auto' }}>
      <g className={`${a.block}`} style={{ ['--i' as string]: 0 }}>
        <polygon points="138.2,300.0 415.4,460.0 415.4,450.0 138.2,290.0" fill="#8E9C94" />
        <polygon points="727.1,280.0 415.4,460.0 415.4,450.0 727.1,270.0" fill="#A9B6AD" />
        <polygon points="450.0,110.0 727.1,270.0 415.4,450.0 138.2,290.0" fill="#C9D3CC" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 1 }}>
        <polygon points="138.2,270.0 415.4,430.0 415.4,420.0 138.2,260.0" fill="#8E9C94" />
        <polygon points="727.1,250.0 415.4,430.0 415.4,420.0 727.1,240.0" fill="#A9B6AD" />
        <polygon points="450.0,80.0 727.1,240.0 415.4,420.0 138.2,260.0" fill="#C9D3CC" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 2 }}>
        <polygon points="138.2,240.0 415.4,400.0 415.4,390.0 138.2,230.0" fill="#8E9C94" />
        <polygon points="727.1,220.0 415.4,400.0 415.4,390.0 727.1,210.0" fill="#A9B6AD" />
        <polygon points="450.0,50.0 727.1,210.0 415.4,390.0 138.2,230.0" fill="#F9FBF7" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 3 }}>
        <polygon points="429.2,96.0 647.5,222.0 647.5,218.0 429.2,92.0" fill="#7C8BA6" />
        <polygon points="668.2,210.0 647.5,222.0 647.5,218.0 668.2,206.0" fill="#93A2BC" />
        <polygon points="450.0,80.0 668.2,206.0 647.5,218.0 429.2,92.0" fill="#A9B8D3" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 4 }}>
        <polygon points="384.2,122.0 602.4,248.0 602.4,244.0 384.2,118.0" fill="#7C8BA6" />
        <polygon points="623.2,236.0 602.4,248.0 602.4,244.0 623.2,232.0" fill="#93A2BC" />
        <polygon points="405.0,106.0 623.2,232.0 602.4,244.0 384.2,118.0" fill="#A9B8D3" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 5 }}>
        <polygon points="339.1,148.0 557.4,274.0 557.4,270.0 339.1,144.0" fill="#7C8BA6" />
        <polygon points="578.2,262.0 557.4,274.0 557.4,270.0 578.2,258.0" fill="#93A2BC" />
        <polygon points="359.9,132.0 578.2,258.0 557.4,270.0 339.1,144.0" fill="#A9B8D3" />
      </g>
      <g className={`${a.block} ${a.alert}`} style={{ ['--i' as string]: 6 }}>
        <polygon points="294.1,174.0 512.4,300.0 512.4,296.0 294.1,170.0" fill="#B8431A" />
        <polygon points="533.1,288.0 512.4,300.0 512.4,296.0 533.1,284.0" fill="#D9632F" />
        <polygon points="314.9,158.0 533.1,284.0 512.4,296.0 294.1,170.0" fill="#FF9166" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 7 }}>
        <polygon points="249.1,200.0 467.3,326.0 467.3,322.0 249.1,196.0" fill="#7C8BA6" />
        <polygon points="488.1,314.0 467.3,326.0 467.3,322.0 488.1,310.0" fill="#93A2BC" />
        <polygon points="269.9,184.0 488.1,310.0 467.3,322.0 249.1,196.0" fill="#A9B8D3" />
      </g>
      <g className={`${a.block}`} style={{ ['--i' as string]: 8 }}>
        <polygon points="204.0,226.0 422.3,352.0 422.3,348.0 204.0,222.0" fill="#7C8BA6" />
        <polygon points="443.1,340.0 422.3,352.0 422.3,348.0 443.1,336.0" fill="#93A2BC" />
        <polygon points="224.8,210.0 443.1,336.0 422.3,348.0 204.0,222.0" fill="#A9B8D3" />
      </g>
      <g className={a.sweep}>
        <ellipse cx="414" cy="161" rx="104" ry="60" fill="rgba(69,217,164,0.14)" stroke="#45D9A4" strokeWidth="12" />
        <line x1="506" y1="197" x2="604" y2="253" stroke="#45D9A4" strokeWidth="16" strokeLinecap="round" />
      </g>
    </svg>
  )
}
