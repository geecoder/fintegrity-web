'use client'

import Image, { type ImageLoader } from 'next/image'

// Figures are pre-sized by scripts/convert-figures.mjs to 1080 and 2160 px
// WebP, so the loader picks the smallest file that covers the requested width
// instead of sending the image through the optimiser.
const figureLoader: ImageLoader = ({ src, width }) => `${src}-${width <= 1080 ? 1080 : 2160}.webp?w=${width}`

interface BlogImageProps {
  /** Base path without size or extension, e.g. /blog/baseline-ready/four-answers */
  src: string
  alt: string
  width: number
  height: number
  sizes: string
  className?: string
}

export default function BlogImage({ src, alt, width, height, sizes, className }: BlogImageProps) {
  return <Image loader={figureLoader} src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} />
}
