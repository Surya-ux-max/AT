import { useEffect, useRef, useState } from 'react'

function RunningNumber({ value }) {
  const [displayValue, setDisplayValue] = useState(value)
  const fromRef = useRef(value)

  useEffect(() => {
    const startValue = fromRef.current
    const endValue = value
    if (startValue === endValue) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let frameId = 0
    const duration = prefersReducedMotion ? 0 : 220
    const startTime = performance.now()

    function tick(now) {
      const progress =
        duration === 0 ? 1 : Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextValue = Math.round(
        startValue + (endValue - startValue) * eased,
      )

      fromRef.current = nextValue
      setDisplayValue(nextValue)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        fromRef.current = endValue
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [value])

  return <span className="tabular-nums">{displayValue}</span>
}

export default RunningNumber
