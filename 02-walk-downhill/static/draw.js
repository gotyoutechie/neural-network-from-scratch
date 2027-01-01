// Draws the mountain and the hiker. The walking itself is worked out by Python, in downhill.py.
// Hold the mouse button and draw a line: that is the mountain. Then click anywhere to drop the hiker.
const pen = pad.getContext("2d"), W = pad.width, H = pad.height, GROUND = 26
let mountain = [], drawing = null, steps = [], began = 0, running = 0

/** Evens out a shaky line, and lets the ground rise at both ends, so the hiker stays on the map. */
function finish(line) {
  const first = line.findIndex((y) => y !== undefined), last = line.findLastIndex((y) => y !== undefined)
  let y = line.map((v, x) => v ?? (x < first ? line[first] + (first - x) * 0.6 : line[last] + (x - last) * 0.6))
  for (let round = 0; round < 3; round++) y = y.map((_, x) => { const near = y.slice(Math.max(0, x - 14), x + 15); return near.reduce((a, b) => a + b, 0) / near.length })
  return y.map((v) => Math.round(v * 10) / 10)
}
const heightAt = (x) => { const a = Math.min(W - 1, Math.max(0, x)), i = Math.min(W - 2, Math.floor(a)); return mountain[i] + (mountain[i + 1] - mountain[i]) * (a - i) }
const ground = (x) => H - GROUND - heightAt(x)

/** When each step begins, in seconds. The first ones are slow, so you can follow them. */
const clock = (path) => { const at = [0.5]; for (let i = 1; i < path.length; i++) at.push(at[i - 1] + (i < 4 ? 0.55 : i < 9 ? 0.32 : 0.17)); return at }

function person(x, y, lean) {
  pen.save(); pen.translate(x, y); pen.rotate(lean); pen.scale(1.3, 1.3); pen.lineJoin = pen.lineCap = "round"; pen.strokeStyle = "#0A1725"; pen.lineWidth = 4.5
  pen.beginPath(); pen.moveTo(-7, -14); pen.lineTo(-9, 0); pen.moveTo(7, -14); pen.lineTo(9, 0); pen.stroke()
  pen.beginPath(); pen.roundRect(-15, -45, 30, 33, 11); pen.fillStyle = "#1E6BFF"; pen.fill(); pen.stroke()
  pen.beginPath(); pen.arc(0, -59, 18, 0, 7); pen.fillStyle = "#F0C08F"; pen.fill(); pen.stroke()
  pen.beginPath(); pen.moveTo(17, -62); pen.lineTo(29, -70); pen.moveTo(17, -60); pen.lineTo(29, -55); pen.strokeStyle = "#E5432D"; pen.lineWidth = 6; pen.stroke()
  pen.beginPath(); pen.rect(-17.5, -67, 35, 11); pen.fillStyle = "#E5432D"; pen.fill(); pen.strokeStyle = "#0A1725"; pen.lineWidth = 3; pen.stroke()
  pen.restore()
}

function paint() {
  const sky = pen.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, "#BBD6FF"); sky.addColorStop(1, "#EAF3FF")
  pen.fillStyle = sky; pen.fillRect(0, 0, W, H)
  const line = drawing ?? (mountain.length ? mountain : null)
  if (!line) { pen.fillStyle = "#5B7089"; pen.textAlign = "center"; pen.font = "800 30px Montserrat, sans-serif"; pen.fillText("Hold the mouse button and draw a line", W / 2, H / 2); return }
  pen.lineJoin = pen.lineCap = "round"; pen.beginPath()
  if (!drawing) pen.lineTo(-9, H - GROUND - line[0])
  line.forEach((v, x) => { if (v !== undefined) { pen.lineTo(x, H - GROUND - v) } })
  if (!drawing) { pen.lineTo(W + 9, H - GROUND - line[W - 1]); pen.lineTo(W + 9, H + 9); pen.lineTo(-9, H + 9); pen.closePath(); pen.fillStyle = "#2B4A6F"; pen.fill() }
  pen.strokeStyle = "#0A1725"; pen.lineWidth = 7; pen.stroke()
  if (!steps.length) return
  const times = clock(steps), t = (performance.now() - began) / 1000, n = times.findLastIndex((a) => t >= a)
  steps.slice(0, Math.max(1, n + 1)).forEach((x, i) => { pen.beginPath(); pen.arc(x, ground(x), 7, 0, 7); pen.fillStyle = i ? "#FFC21A" : "#fff"; pen.fill(); pen.strokeStyle = "#0A1725"; pen.lineWidth = 3; pen.stroke() })
  const a = steps[Math.max(0, n)], b = steps[Math.min(steps.length - 1, n + 1)], length = (times[n + 1] ?? 0) - (times[n] ?? 0), k = n < 0 || n >= steps.length - 1 ? 0 : Math.min(1, Math.max(0, (t - times[n]) / (length * 0.72))), e = k * k * (3 - 2 * k)
  const x = a + (b - a) * e, hop = Math.sin(Math.PI * e) * Math.min(90, Math.abs(b - a) * 0.45), y = ground(a) + (ground(b) - ground(a)) * e - hop
  if (x < -30 || x > W + 30) { pen.fillStyle = "#E5432D"; pen.textAlign = x < 0 ? "left" : "right"; pen.font = "800 34px Montserrat, sans-serif"; pen.fillText("Off the map!", x < 0 ? 30 : W - 30, 54) }
  person(x, y - 2, hop > 1 ? Math.sign(b - a) * 0.14 : 0)
}

/** Shows the walk that Python sent back. */
function hike(path) {
  // Steps too small to see are left out at the end.
  let last = path.length - 1; while (last > 1 && Math.abs(path[last] - path[last - 1]) < 0.4) last--
  steps = path.slice(0, last + 1); began = performance.now()
  const end = clock(steps).at(-1) + 0.4, me = ++running
  const next = () => { paint(); if (me === running && (performance.now() - began) / 1000 < end) requestAnimationFrame(next) }
  next()
}

const spot = (e) => [Math.min(W - 1, Math.max(0, Math.round(e.offsetX))), Math.min(H - GROUND - 8, Math.max(8, H - GROUND - e.offsetY))]
let pressed = null
pad.onpointerdown = (e) => { pressed = spot(e); pad.setPointerCapture(e.pointerId) }
pad.onpointermove = (e) => {
  if (!pressed) return
  const [x, y] = spot(e)
  if (!drawing && Math.hypot(x - pressed[0], y - pressed[1]) < 8) return
  if (!drawing) { drawing = Array(W).fill(undefined); steps = []; running++ }
  const [x0, y0] = pressed, n = Math.max(1, Math.abs(x - x0))
  for (let i = 0; i <= n; i++) drawing[Math.round(x0 + ((x - x0) * i) / n)] = y0 + ((y - y0) * i) / n
  pressed = [x, y]; paint()
}
pad.onpointerup = () => {
  const [x] = pressed ?? [0]; pressed = null
  if (drawing) { mountain = finish(Array.from(drawing)); drawing = null; paint() }
  else if (mountain.length) { steps = [x]; began = performance.now(); paint(); drop(x) }
}
document.fonts.load("800 30px Montserrat").then(paint, paint); paint()
