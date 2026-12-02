import { useCallback, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

/** Cartão com inclinação e foco de luz acompanhando o ponteiro. */
export function TiltCard({
  children,
  className = '',
  tiltLimit = 8,
  scale = 1.02,
  perspective = 1100,
  spotlight = true,
}) {
  const cardRef = useRef(null)
  const [pointer, setPointer] = useState({ x: 50, y: 50 })
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const reducedMotion = useReducedMotion()

  const handlePointerMove = useCallback((event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return

    const bounds = cardRef.current?.getBoundingClientRect()
    if (!bounds) return

    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    setPointer({ x: x * 100, y: y * 100 })
    setRotation({
      x: (0.5 - y) * tiltLimit * 2,
      y: (x - 0.5) * tiltLimit * 2,
    })
  }, [reducedMotion, tiltLimit])

  const resetCard = () => {
    setHovered(false)
    setRotation({ x: 0, y: 0 })
  }

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
      style={{
        '--tilt-x': `${rotation.x}deg`,
        '--tilt-y': `${rotation.y}deg`,
        '--tilt-scale': hovered && !reducedMotion ? scale : 1,
        '--tilt-perspective': `${perspective}px`,
        '--spot-x': `${pointer.x}%`,
        '--spot-y': `${pointer.y}%`,
      }}
    >
      {children}
      {spotlight && (
        <span className="tilt-spotlight" aria-hidden="true" />
      )}
    </div>
  )
}
