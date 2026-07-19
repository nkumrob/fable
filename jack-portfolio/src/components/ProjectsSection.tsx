import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import FadeIn from './FadeIn'
import LiveProjectButton from './LiveProjectButton'

const img = (u: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(u)}&w=1280&q=85`
const CF = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P'

interface Project {
  n: string
  name: string
  category: string
  c1a: string
  c1b: string
  c2: string
}

const PROJECTS: Project[] = [
  {
    n: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    c1a: img(`${CF}/hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png`),
    c1b: img(`${CF}/hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png`),
    c2: img(`${CF}/hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png`),
  },
  {
    n: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    c1a: img(`${CF}/hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png`),
    c1b: img(`${CF}/hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png`),
    c2: img(`${CF}/hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png`),
  },
  {
    n: '03',
    name: 'Solaris Digital',
    category: 'Client',
    c1a: img(`${CF}/hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png`),
    c1b: img(`${CF}/hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png`),
    c2: img(`${CF}/hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png`),
  },
]

function Card({
  p,
  index,
  progress,
  range,
  targetScale,
}: {
  p: Project
  index: number
  progress: MotionValue<number>
  range: [number, number]
  targetScale: number
}) {
  const scale = useTransform(progress, range, [1, targetScale])
  return (
    <div
      className="h-[85vh] flex items-start justify-center sticky"
      style={{ top: `${96 + index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        <div className="flex items-center justify-between flex-wrap gap-4 mb-4 md:mb-6">
          <div className="flex items-center gap-4 md:gap-8">
            <span
              className="text-[#D7E2EA] font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {p.n}
            </span>
            <div>
              <p className="text-[#D7E2EA] uppercase tracking-widest text-xs sm:text-sm opacity-60">
                {p.category}
              </p>
              <h3
                className="text-[#D7E2EA] font-medium uppercase leading-tight"
                style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2.4rem)' }}
              >
                {p.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        <div className="flex gap-4 md:gap-6">
          <div className="flex flex-col gap-4 md:gap-6" style={{ width: '40%' }}>
            <img
              src={p.c1a}
              alt=""
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={p.c1b}
              alt=""
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <div style={{ width: '60%' }}>
            <img
              src={p.c2}
              alt=""
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const total = PROJECTS.length

  return (
    <section
      ref={ref}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 pb-40"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>
      <div>
        {PROJECTS.map((p, i) => {
          const targetScale = 1 - (total - 1 - i) * 0.03
          const range: [number, number] = [i / total, 1]
          return (
            <Card key={p.n} p={p} index={i} progress={scrollYProgress} range={range} targetScale={targetScale} />
          )
        })}
      </div>
    </section>
  )
}
