import { motion, useReducedMotion } from 'motion/react'

/** Revela cada palavra em sequência, com leve subida e desfoque. */
export function WordsStagger({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  const words = String(children).trim().split(/\s+/)

  if (reduceMotion) return <span className={className}>{children}</span>

  return (
    <span className={`spell-words ${className}`}>
      {words.map((word, index) => (
        <motion.span
          className="spell-word"
          key={`${word}-${index}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.55,
            delay: delay + index * 0.09,
            ease: 'easeOut',
          }}
        >
          {word}{index < words.length - 1 ? '\u00a0' : ''}
        </motion.span>
      ))}
      <span className="sr-only">{children}</span>
    </span>
  )
}

/** Faz um brilho percorrer uma frase sem alterar sua leitura. */
export function ShimmerText({ children, className = '', delay = 1 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      className={`spell-shimmer ${reduceMotion ? 'spell-shimmer-static' : ''} ${className}`}
      animate={reduceMotion ? undefined : { backgroundPositionX: ['-120%', '220%'] }}
      transition={{
        duration: 2.4,
        delay,
        repeat: Infinity,
        repeatDelay: 2.8,
        ease: 'linear',
      }}
    >
      {children}
    </motion.span>
  )
}

/** Desliza um realce coral por baixo do texto ao entrar na página. */
export function HighlightedText({ children, className = '', delay = 0.35 }) {
  const reduceMotion = useReducedMotion()

  return (
    <span className={`spell-highlight ${className}`}>
      <motion.span
        className="spell-highlight-bar"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <span>{children}</span>
    </span>
  )
}

/** Anima palavras subindo, preservando uma versão acessível sem duplicação. */
export function SlideUpText({ children, className = '', delay = 0.1 }) {
  const reduceMotion = useReducedMotion()
  const words = String(children).trim().split(/\s+/)

  if (reduceMotion) return <span className={className}>{children}</span>

  return (
    <span className={`spell-slide ${className}`}>
      {words.map((word, index) => (
        <motion.span
          className="spell-slide-word"
          key={`${word}-${index}`}
          aria-hidden="true"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.6,
            delay: delay + index * 0.11,
            ease: [0.625, 0.05, 0, 1],
          }}
        >
          {word}{index < words.length - 1 ? '\u00a0' : ''}
        </motion.span>
      ))}
      <span className="sr-only">{children}</span>
    </span>
  )
}
