// Cache curve samples once, then interpolate between them while scrolling.
function sampleGuide(path, length) {
  const count = Math.ceil(length / 2)
  const points = Array.from({ length: count + 1 }, (_, i) =>
    path.getPointAtLength(i * length / count)
  )

  return distance => {
    const index = Math.min(count, Math.max(0, distance * count / length))
    const i = Math.min(Math.floor(index), count - 1)
    const a = points[i]
    const b = points[i + 1]
    return {
      x: a.x + (b.x - a.x) * (index - i),
      y: a.y + (b.y - a.y) * (index - i),
    }
  }
}

// Sweep a pointed mask along the guide. The original SVG still defines the
// branch edges, so a fully revealed root has exactly its original silhouette.
export function animateBranch(timeline, path, delay) {
  const tip = path.nextElementSibling
  const length = path.getTotalLength()
  const radius = Number(path.getAttribute('stroke-width')) / 2
  const padding = radius + 1
  const startTime = Number(path.dataset.start)
  const pace = Number(path.dataset.pace)
  const phase = length * 0.19 + startTime * 0.07

  // Run the hidden dash padding before the fork, keeping the original end time.
  const lead = startTime > 60 ? padding * pace : 0
  const duration = length * pace + lead

  // Fade in the pulses so new branches leave the junction at a steady speed.
  const cycles = Math.max(1, Math.round(length / 65)) * Math.PI * 2
  function ease(t) {
    const pulse = Math.sin(t * cycles + phase) - Math.sin(phase)
    const variation = 0.48 * pulse / cycles - 0.24 * Math.sin(t * Math.PI * 2) / (Math.PI * 2)
    return t + variation * Math.sin(Math.PI * t)
  }

  const taper = Math.min(radius * 4, length * 0.4, 36)
  // Hairline twigs are already pointed. Extending them can reveal nearby forks.
  const pointAt = radius > 5.5 ? sampleGuide(path.cloneNode(), length) : null

  function drawTip(progress) {
    const start = length * progress - padding * (1 - progress)
    // Blend in from the fork and hand off to the SVG's own fine tip.
    const reach = Math.min(taper, start * 2, (length - start) * 0.65, (1 - progress) ** 2 * taper * 5)
    if (reach <= radius) {
      tip.removeAttribute('points')
      return
    }

    // Drift across the curve normal, anchored where the tip meets the stem.
    const sway = Math.min(2.5, 16 / radius) * Math.sin(start * 0.13 + phase)
      * Math.sin(Math.PI * progress) * (1 - radius / reach)
    const left = []
    const right = []
    for (let i = 0; i <= 6; i++) {
      const t = i / 6
      const distance = start + reach * t
      const point = pointAt(distance)
      const before = pointAt(distance - 1)
      const after = pointAt(distance + 1)
      const dx = after.x - before.x
      const dy = after.y - before.y
      const magnitude = Math.hypot(dx, dy)
      const offset = sway * t * t / magnitude
      point.x -= dy * offset
      point.y += dx * offset
      const scale = radius * (1 - t) ** 1.35 / magnitude
      left.push(point.x - dy * scale, point.y + dx * scale)
      right.unshift(point.x + dy * scale, point.y - dx * scale)
    }
    tip.setAttribute('points', left.concat(right).join(' '))
  }

  timeline.fromTo(path, {
    strokeDasharray: `${length} ${length + padding * 2}`,
    strokeDashoffset: length + padding,
  }, {
    strokeDashoffset: 0,
    duration,
    ease,
    onUpdate() {
      if (pointAt) drawTip(this.ratio)
    },
  }, delay + startTime - lead)
}
