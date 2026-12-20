'use client'

import { useMemo } from 'react'

interface QrCodeMatrixProps {
  value: string
  size?: number
  fg?: string
  bg?: string
  label?: string
}

/**
 * Deterministic offline-ready QR-style verification matrix for Digital Credential
 * and Jamboree Polonia 2027 accreditation without exposing RUT.
 */
export function QrCodeMatrix({
  value,
  size = 132,
  fg = '#001558',
  bg = '#FFFFFF',
  label = 'Código QR de verificación temporal',
}: QrCodeMatrixProps) {
  const cells = useMemo(() => {
    const grid = 21
    let seed = 2166136261
    for (let i = 0; i < value.length; i++) {
      seed ^= value.charCodeAt(i)
      seed = Math.imul(seed, 16777619)
    }

    const isFinder = (r: number, c: number) => {
      const inBox = (br: number, bc: number) => {
        const dr = r - br
        const dc = c - bc
        if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return null
        if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true
        if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true
        return false
      }
      return inBox(0, 0) ?? inBox(0, grid - 7) ?? inBox(grid - 7, 0)
    }

    const isQuiet = (r: number, c: number) =>
      (r === 7 && c <= 7) ||
      (c === 7 && r <= 7) ||
      (r === 7 && c >= grid - 8) ||
      (c === grid - 8 && r <= 7) ||
      (r === grid - 8 && c <= 7) ||
      (c === 7 && r >= grid - 8)

    const rects: { x: number; y: number }[] = []
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        const f = isFinder(r, c)
        if (f !== null) {
          if (f) rects.push({ x: c, y: r })
          continue
        }
        if (isQuiet(r, c)) continue
        const mix = (seed ^ Math.imul(r * 31 + c * 17 + 7, 2654435761)) >>> 0
        if ((mix & 1) === 1 || ((r + c) % 5 === 0 && (mix & 2) === 2)) {
          rects.push({ x: c, y: r })
        }
      }
    }
    return rects
  }, [value])

  return (
    <svg
      width={size}
      height={size}
      viewBox="-1 -1 23 23"
      role="img"
      aria-label={label}
      className="rounded-xl border border-[#E2E7F1] shadow-xs"
      style={{ backgroundColor: bg }}
    >
      <rect x="-1" y="-1" width="23" height="23" fill={bg} />
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={0.96}
          height={0.96}
          rx={0.18}
          fill={fg}
        />
      ))}
    </svg>
  )
}
