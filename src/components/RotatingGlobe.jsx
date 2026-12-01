import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { geoContains } from 'd3-geo'
import { feature } from 'topojson-client'
import atlas from 'world-atlas/land-110m.json'

const radians = Math.PI / 180
const tilt = 12 * radians
const land = feature(atlas, atlas.objects.land)
const markers = [
  ['Noida', 77.39, 28.54],
  ['Mumbai', 72.88, 19.08],
  ['Singapore', 103.82, 1.35],
  ['Germany', 10.45, 51.17],
  ['United States', -98.5, 39.83],
]

function vector(lon, lat) {
  const lambda = lon * radians
  const phi = lat * radians
  return [Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)]
}

const landPoints = []
for (let lat = -61; lat < 83; lat += 3) {
  const step = 3 / Math.cos(lat * radians)
  for (let lon = -180; lon < 180; lon += step) {
    if (geoContains(land, [lon, lat])) landPoints.push(vector(lon, lat))
  }
}

const places = markers.map(([name, lon, lat]) => ({ name, position: vector(lon, lat) }))
const connections = places.slice(1).map(({ position }) => (
  Array.from({ length: 28 }, (_, index) => {
    const t = index / 27
    const point = places[0].position.map((coordinate, axis) => coordinate * (1 - t) + position[axis] * t)
    const stretch = (1 + 0.14 * Math.sin(Math.PI * t)) / Math.hypot(...point)
    return point.map((coordinate) => coordinate * stretch)
  })
))

function renderGlobe(ctx, width, height, rotation) {
  const x0 = width / 2
  const y0 = height / 2
  const radius = Math.min(width, height) * 0.39
  const cos = Math.cos(rotation)
  const sin = Math.sin(rotation)
  const cosTilt = Math.cos(tilt)
  const sinTilt = Math.sin(tilt)
  const project = ([x, y, z]) => {
    const horizontal = x * cos + z * sin
    const depth = z * cos - x * sin
    return [x0 + radius * horizontal, y0 - radius * (y * cosTilt - depth * sinTilt), depth * cosTilt + y * sinTilt]
  }

  ctx.clearRect(0, 0, width, height)
  const halo = ctx.createRadialGradient(x0, y0, radius * 0.82, x0, y0, radius * 1.26)
  halo.addColorStop(0, '#bddebe00')
  halo.addColorStop(0.41, '#8eb09c52')
  halo.addColorStop(1, '#bddebe00')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, width, height)
  const body = ctx.createRadialGradient(x0 - radius * 0.3, y0 - radius * 0.35, 0, x0, y0, radius)
  body.addColorStop(0, '#192520')
  body.addColorStop(0.85, '#101714')
  body.addColorStop(1, '#486153')
  ctx.beginPath()
  ctx.arc(x0, y0, radius, 0, Math.PI * 2)
  ctx.fillStyle = body
  ctx.fill()
  ctx.strokeStyle = '#b3cbbb9c'
  ctx.lineWidth = 1
  ctx.stroke()

  for (const point of landPoints) {
    const [x, y, depth] = project(point)
    if (depth < 0.015) continue
    ctx.globalAlpha = 0.18 + depth * 0.66
    ctx.fillStyle = '#c8dace'
    const size = 0.7 + depth * 0.9
    ctx.fillRect(x, y, size, size)
  }
  ctx.globalAlpha = 1

  ctx.strokeStyle = '#afcaab9c'
  ctx.lineWidth = 1
  for (const arc of connections) {
    let started = false
    ctx.beginPath()
    for (const point of arc) {
      const [x, y, depth] = project(point)
      if (depth < 0.03) {
        started = false
        continue
      }
      if (!started) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
      started = true
    }
    ctx.stroke()
  }

  const visible = places.map(({ name, position }) => ({ name, projected: project(position) })).filter(({ projected }) => projected[2] > 0.12)
  for (const { projected: [x, y] } of visible) {
    ctx.beginPath()
    ctx.arc(x, y, 6, 0, Math.PI * 2)
    ctx.fillStyle = '#bce4c545'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x, y, 2.5, 0, Math.PI * 2)
    ctx.fillStyle = '#deebca'
    ctx.fill()
  }
  const label = visible.sort((a, b) => b.projected[2] - a.projected[2])[0]
  if (!label) return
  const [x, y] = label.projected
  ctx.font = '700 11px system-ui, sans-serif'
  const labelWidth = ctx.measureText(label.name).width + 16
  const left = Math.min(width - labelWidth - 4, Math.max(4, x - labelWidth / 2))
  ctx.fillStyle = '#1b2921'
  ctx.fillRect(left, y - 26, labelWidth, 19)
  ctx.strokeStyle = '#a3bca785'
  ctx.strokeRect(left + 0.5, y - 25.5, labelWidth - 1, 18)
  ctx.fillStyle = '#f0f4e9'
  ctx.fillText(label.name, left + 8, y - 13)
}

export default function RotatingGlobe() {
  const canvas = useRef(null)
  const rotation = useRef(-58 * radians)
  const reduce = useReducedMotion()

  useEffect(() => {
    const element = canvas.current
    const ctx = element.getContext('2d')
    if (!ctx) return
    let width = 0
    let height = 0
    let previous = null
    let frame = 0
    const rotationPeriod = reduce ? 80000 : 26000
    const draw = () => {
      if (width > 0 && height > 0) renderGlobe(ctx, width, height, rotation.current)
    }
    const resize = () => {
      const bounds = element.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      element.width = Math.round(width * dpr)
      element.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }
    const tick = (now) => {
      if (previous !== null) rotation.current = (rotation.current + Math.min(now - previous, 80) * (2 * Math.PI / rotationPeriod)) % (2 * Math.PI)
      previous = now
      draw()
      frame = requestAnimationFrame(tick)
    }
    const resizeObserver = new ResizeObserver(resize)
    const intersection = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      previous = null
      if (entry.isIntersecting) frame = requestAnimationFrame(tick)
    })
    resize()
    resizeObserver.observe(element)
    intersection.observe(element)
    return () => {
      resizeObserver.disconnect()
      intersection.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [reduce])

  return (
    <figure className="mx-auto w-full max-w-[420px] min-w-0">
      <canvas ref={canvas} role="img" aria-label="Network globe showing Noida, Mumbai, Singapore, Germany and the United States" className="block aspect-square w-full" />
    </figure>
  )
}
