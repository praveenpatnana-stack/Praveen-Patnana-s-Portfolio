import { motion, useReducedMotion } from 'motion/react';
import { aboutContent } from '../data/portfolioData';

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Oversized Editorial Heading & Lead */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              {aboutContent.heading}
            </h2>

            {aboutContent.leadStatement && (
              <p className="font-display mt-6 text-xl leading-snug font-normal tracking-[-0.015em] text-[#3F3F46] md:text-2xl">
                {aboutContent.leadStatement}
              </p>
            )}
          </motion.div>

          {/* Right Column: Narrative Prose & Structured Personal Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-8"
          >
            <div className="space-y-6 text-base leading-[1.7] text-[#27272A]">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[78ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Interests & Aspirations Grid */}
            <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#E5E4E0] pt-8 sm:grid-cols-2">
              {aboutContent.details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-xs font-medium tracking-wide text-[#71717A]">
                    {detail.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#18181B]">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
