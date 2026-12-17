import { motion } from 'motion/react'
import { useContent } from '../../hooks/useContent'
import { GlassCard } from '../glass/GlassCard'
import { SectionHeading } from '../glass/SectionHeading'
import { reveal, sectionClass } from '../ui/motion'

export function Faq() {
  const { faq } = useContent()
  return (
    <section id="faq" className={sectionClass}>
      <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
      <div className="grid gap-4">
        {faq.items.map((item, i) => (
          <motion.div key={item.q} {...reveal(i * 0.05)}>
            <GlassCard>
              <details>
                <summary className="cursor-pointer font-display text-lg font-semibold tracking-tight">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
