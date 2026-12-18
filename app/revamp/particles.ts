// Both scene textures share a 1586 × 992 composition. Use that coordinate
// space for the spray and for refraction at the edges of each glass lens.
const lenses = [
  [897, 761, 299],
  [574, 858, 94],
  [1327, 807, 169],
  [142, 745, 159],
  [443, 686, 184],
  [164, 465, 208],
  [1362, 533, 228],
]

export function animate(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  hero: HTMLElement,
  art: HTMLElement,
  glass: boolean,
) {
  let width = 0,
    height = 0,
    top = 0,
    left = 0,
    sx = 1,
    sy = 1
  function resize() {
    width = hero.clientWidth
    height = hero.clientHeight
    const scale = Math.min(2, devicePixelRatio)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    left = art.getBoundingClientRect().left - hero.getBoundingClientRect().left
    top = art.offsetTop
    sx = art.offsetWidth / 1586
    sy = art.offsetHeight / 992
  }
  const observer = new ResizeObserver(resize)
  observer.observe(hero)
  observer.observe(art)
  resize()

  let mx = -500,
    my = -500
  function move(e: PointerEvent) {
    const box = hero.getBoundingClientRect()
    mx = e.clientX - box.left
    my = e.clientY - box.top
  }
  function leave() {
    mx = my = -500
  }
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', leave)

  const stream = Array.from({ length: 144 }, () => [
    Math.random(),
    80 + Math.random() * 175,
    6 + Math.random() * 14,
  ])
  const chars = '01KTアイウオカサシスセタツテヤラ<>/{}'
  function rain(time: number) {
    ctx.font = '13px monospace'
    for (let i = 0; i < Math.min(stream.length, width / 18); i++) {
      const [seed, speed, count] = stream[i]
      const head = (seed * (height + 360) + time * speed) % (height + 360)
      for (let j = 0; j < count; j++) {
        let x = i * 18 + 5,
          y = head - 16 * j
        if (y < 0 || y > height) continue
        let opacity = 0.65
        for (const [u, v, r] of lenses) {
          const dx = (x - left) / sx - u,
            dy = (y - top) / sy - v
          const d = (dx * dx + dy * dy) / (r * r)
          if (d < 1) {
            x += dx * sx * 0.32 * (1 - d)
            y += dy * sy * 0.32 * (1 - d)
            opacity = 0.45 + 0.45 * d
            break
          }
        }
        const glow = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 150)
        ctx.globalAlpha = Math.min(1, (opacity + glow) * (1 - j / count))
        ctx.fillStyle = j === 0 ? '#edffff' : '#40ffb2'
        ctx.fillText(
          chars[(i * 19 + j * 7 + Math.floor(time * 4)) % chars.length],
          x,
          y,
        )
      }
    }
  }
  const spray = Array.from({ length: 620 }, () => [
    Math.random(),
    Math.random(),
    Math.random(),
    Math.random(),
  ])
  function pixels(time: number) {
    for (const [a, b, d, e] of spray) {
      const p = (b + time * (0.18 + 0.25 * e)) % 1
      let x =
        left + (690 + 835 * a - p * (95 + 115 * d) + 28 * Math.sin(6 * p)) * sx
      let y =
        top +
        (752 -
          535 * a -
          195 * p +
          110 * (d - 0.5) +
          18 * Math.sin(12 * a + time)) *
          sy
      if (y < height * 0.14 || (x < width * 0.5 && y < height * 0.55)) continue
      const dx = x - mx,
        dy = y - my,
        k = Math.max(0, 1 - Math.hypot(dx, dy) / 135)
      x += dx * k
      y += dy * k
      const size = Math.max(1, (2 + 7 * e * (1 - p)) * sx)
      ctx.globalAlpha = Math.sin(Math.PI * p) * 0.9
      ctx.fillStyle = e < 0.04 ? '#fa4228' : p < 0.42 ? '#fff7ee' : '#00262c'
      ctx.fillRect(x, y, size, size)
    }
  }
  let frame = 0,
    last = -Infinity
  function render(now: number) {
    frame = requestAnimationFrame(render)
    if (now - last < 1000 / 32) return
    last = now
    ctx.clearRect(0, 0, width, height)
    if (glass) rain(now / 1000)
    else pixels(now / 1000)
  }
  frame = requestAnimationFrame(render)
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', leave)
  }
}
