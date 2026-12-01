import { useEffect, useRef } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import atlas from 'world-atlas/land-110m.json'

const land = feature(atlas, atlas.objects.land)
const points = [['India', [77.4, 25]], ['Singapore', [103.82, 1.35]], ['Germany', [10.45, 51.17]]]

export default function WebRegionMap({ region }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    if (!context) return
    function draw() {
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const projection = geoNaturalEarth1().fitExtent([[14, 18], [width - 14, height - 12]], { type: 'Sphere' })
      context.save()
      context.beginPath()
      geoPath(projection, context)(land)
      context.clip()
      context.fillStyle = '#a78bfa65'
      for (let x = 0; x < width; x += 4) {
        for (let y = 0; y < height; y += 4) context.fillRect(x, y, 1.15, 1.15)
      }
      context.restore()
      context.font = '700 11px system-ui, sans-serif'
      for (const [label, coordinates] of points) {
        const [x, y] = projection(coordinates)
        const active = region === label
        context.beginPath()
        context.arc(x, y, active ? 9 : 5, 0, Math.PI * 2)
        context.fillStyle = '#8b5cf64a'
        context.fill()
        context.beginPath()
        context.arc(x, y, active ? 4 : 2.5, 0, Math.PI * 2)
        context.fillStyle = active ? '#e0ccff' : '#a78bfa'
        context.fill()
        if (active) {
          const labelWidth = context.measureText(label).width + 14
          const left = Math.min(width - labelWidth - 5, Math.max(5, x - labelWidth / 2))
          context.fillStyle = '#1e1035'
          context.fillRect(left, y - 29, labelWidth, 19)
          context.fillStyle = '#eee6ff'
          context.fillText(label, left + 7, y - 16)
        }
      }
    }
    const observer = new ResizeObserver(draw)
    draw()
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [region])

  return <canvas ref={ref} role="img" aria-label={`Hosting region map, ${region} selected`} className="block aspect-[2.2] w-full" />
}
