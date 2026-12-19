import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || reducedMotion.matches) return

    const core = coreRef.current
    const trail = trailRef.current

    if (!core || !trail) return

    document.documentElement.classList.add('has-cyber-cursor')

    let targetX = 0
    let targetY = 0
    let coreX = 0
    let coreY = 0
    let trailX = 0
    let trailY = 0
    let frameId = 0
    let hasPointer = false

    const positionCursor = () => {
      core.style.transform = `translate3d(${coreX}px, ${coreY}px, 0) translate(-50%, -50%)`
      trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`
    }

    const animate = () => {
      coreX += (targetX - coreX) * 0.42
      coreY += (targetY - coreY) * 0.42
      trailX += (targetX - trailX) * 0.16
      trailY += (targetY - trailY) * 0.16
      positionCursor()

      const settled =
        Math.abs(targetX - trailX) < 0.1 &&
        Math.abs(targetY - trailY) < 0.1

      if (settled) {
        coreX = targetX
        coreY = targetY
        trailX = targetX
        trailY = targetY
        positionCursor()
        frameId = 0
        return
      }

      frameId = window.requestAnimationFrame(animate)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      targetX = event.clientX
      targetY = event.clientY

      if (!hasPointer) {
        coreX = targetX
        coreY = targetY
        trailX = targetX
        trailY = targetY
        hasPointer = true
        core.classList.add('is-visible')
        trail.classList.add('is-visible')
        positionCursor()
      }

      if (frameId === 0) frameId = window.requestAnimationFrame(animate)
    }

    const hideCursor = () => {
      core.classList.remove('is-visible')
      trail.classList.remove('is-visible')
      hasPointer = false
    }

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) hideCursor()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerout', handlePointerOut)
    window.addEventListener('blur', hideCursor)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', hideCursor)
      document.documentElement.classList.remove('has-cyber-cursor')
      if (frameId !== 0) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="cyber-cursor cyber-cursor-trail" ref={trailRef} />
      <div aria-hidden="true" className="cyber-cursor cyber-cursor-core" ref={coreRef} />
    </>
  )
}
