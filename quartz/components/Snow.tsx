import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/snow.inline"

// Детерминированный генератор, чтобы снежинки одинаково рисовались при каждой сборке
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const FLAKES = 110

const Snow: QuartzComponent = () => {
  const r = rng(2027)
  const flakes = Array.from({ length: FLAKES }, (_, i) => ({
    ch: i % 5 === 0 ? "❅" : "❄",
    left: (r() * 100).toFixed(1) + "%",
    size: (0.6 + r() * 1.1).toFixed(2) + "rem",
    opacity: (0.45 + r() * 0.5).toFixed(2),
    fall: (9 + r() * 12).toFixed(1) + "s",
    sway: (3 + r() * 3).toFixed(1) + "s",
    fallDelay: "-" + (r() * 20).toFixed(1) + "s",
    swayDelay: "-" + (r() * 5).toFixed(1) + "s",
  }))

  return (
    <div id="snow" aria-hidden="true">
      {flakes.map((f) => (
        <i
          style={{
            left: f.left,
            fontSize: f.size,
            opacity: f.opacity,
            animationDuration: `${f.fall}, ${f.sway}`,
            animationDelay: `${f.fallDelay}, ${f.swayDelay}`,
          }}
        >
          {f.ch}
        </i>
      ))}
    </div>
  )
}

Snow.afterDOMLoaded = script

export default (() => Snow) satisfies QuartzComponentConstructor
