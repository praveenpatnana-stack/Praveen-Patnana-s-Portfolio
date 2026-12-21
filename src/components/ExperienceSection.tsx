import { motion, useReducedMotion } from 'motion/react';
import { experienceContent, experienceData } from '../data/portfolioData';

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  // Hide automatically when no entries are provided
  if (experienceData.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              {experienceContent.heading}
            </h2>
            {experienceContent.description && (
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52525B]">
                {experienceContent.description}
              </p>
            )}
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#E5E4E0] border-t border-[#E5E4E0]">
              {experienceData.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      {item.type}
                    </p>
                    <p className="font-mono mt-1.5 text-sm font-medium tabular-nums text-[#111111]">
                      {item.period}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-lg font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                    {item.organization && (
                      <p className="mt-1 text-xs font-medium text-[#52525B]">
                        {item.organization}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-[#3F3F46]">
                      {item.summary}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
