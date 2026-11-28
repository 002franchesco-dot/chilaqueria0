import { useMemo } from 'react'
import { generateQRMatrix } from './qrGenerator'

export default function QRCode({
  text,
  size = 200,
  fgColor = '#1A1714',
  bgColor = '#FFFFFF',
  margin = 3
}) {
  const matrix = useMemo(() => {
    try {
      return generateQRMatrix(text)
    } catch (err) {
      console.error('Error generando QR:', err)
      return []
    }
  }, [text])

  if (!matrix || matrix.length === 0) return null

  const count = matrix.length
  let path = ''
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (matrix[r][c]) {
        path += `M${c},${r}h1v1h-1z `
      }
    }
  }

  const totalSize = count + margin * 2

  return (
    <svg
      viewBox={`-${margin} -${margin} ${totalSize} ${totalSize}`}
      width={size}
      height={size}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        shapeRendering: 'crispEdges'
      }}
      role="img"
      aria-label="Código QR de ubicación"
    >
      <rect
        x={-margin}
        y={-margin}
        width={totalSize}
        height={totalSize}
        fill={bgColor}
      />
      <path d={path} fill={fgColor} />
    </svg>
  )
}
