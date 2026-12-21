import { motion, useReducedMotion } from 'motion/react';
import { educationContent, educationData } from '../data/portfolioData';

export function EducationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              {educationContent.heading}
            </h2>
            {educationContent.description && (
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52525B]">
                {educationContent.description}
              </p>
            )}
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#E5E4E0] border-t border-[#E5E4E0]">
              {educationData.map((entry, idx) => (
                <motion.li
                  key={entry.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  {/* Level & Years Column */}
                  <div className="md:col-span-4">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      {entry.level}
                    </p>
                    <p className="font-mono mt-1.5 text-sm font-medium tabular-nums text-[#111111]">
                      {entry.startYear} — {entry.graduationYear}
                    </p>
                    {entry.location && (
                      <p className="mt-1 text-xs text-[#71717A]">
                        {entry.location}
                      </p>
                    )}
                  </div>

                  {/* Institution & Details Column */}
                  <div className="md:col-span-8">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                      {entry.degree}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#27272A]">
                      {entry.institution}
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">
                      Specialization: {entry.specialization}
                    </p>

                    {entry.achievements.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-[#E5E4E0] pt-4">
                        {entry.achievements.map((achievement, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-baseline gap-3 text-sm leading-relaxed text-[#52525B]"
                          >
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#888888]"
                            >
                              —
                            </span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
