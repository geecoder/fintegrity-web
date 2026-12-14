/**
 * Isometric helpers for hand-built SVG scenes. World x runs down-right,
 * world y runs down-left, z runs up. Output is plain polygon point strings,
 * computed once at module load so the markup stays static and light.
 */
export interface IsoView { cx: number; cy: number; s: number }

const C30 = Math.cos(Math.PI / 6)

export function pt(v: IsoView, x: number, y: number, z: number): string {
  const sx = v.cx + (x - y) * C30 * v.s
  const sy = v.cy + (x + y) * 0.5 * v.s - z * v.s
  return `${sx.toFixed(1)},${sy.toFixed(1)}`
}

/** Screen offset for a move of dx along world x. */
export function shiftX(v: IsoView, dx: number): { x: number; y: number } {
  return { x: +(dx * C30 * v.s).toFixed(1), y: +(dx * 0.5 * v.s).toFixed(1) }
}

export interface IsoBox { top: string; left: string; right: string }

/** The three visible faces of a box: top, the +y face (left) and the +x face (right). */
export function box(v: IsoView, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): IsoBox {
  return {
    top: [pt(v, x0, y0, z1), pt(v, x1, y0, z1), pt(v, x1, y1, z1), pt(v, x0, y1, z1)].join(' '),
    left: [pt(v, x0, y1, z1), pt(v, x1, y1, z1), pt(v, x1, y1, z0), pt(v, x0, y1, z0)].join(' '),
    right: [pt(v, x1, y0, z1), pt(v, x1, y1, z1), pt(v, x1, y1, z0), pt(v, x1, y0, z0)].join(' '),
  }
}
