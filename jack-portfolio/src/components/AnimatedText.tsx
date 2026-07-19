import { CSSProperties, useRef } from 'react'
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion'

function Char({
  char,
  start,
  end,
  progress,
}: {
  char: string
  start: number
  end: number
  progress: MotionValue<number>
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ opacity: 0.2 }}>{char}</span>
      <motion.span style={{ position: 'absolute', left: 0, top: 0, opacity }}>
        {char}
      </motion.span>
    </span>
  )
}

export default function AnimatedText({
  text,
  className,
  style,
}: {
  text: string
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })
  const words = text.split(' ')
  const total = text.length
  let idx = 0

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wi) => {
        const wordChars = word.split('').map((c) => {
          const start = idx / total
          const end = Math.min(1, start + 4 / total)
          idx += 1
          return { c, start, end }
        })
        idx += 1 // account for the trailing space
        return (
          <span key={wi}>
            <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              {wordChars.map((wc, ci) => (
                <Char key={ci} char={wc.c} start={wc.start} end={wc.end} progress={scrollYProgress} />
              ))}
            </span>
            {wi < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
