import { motion, useReducedMotion } from 'motion/react';
import { skillCategories, skillsContent } from '../data/portfolioData';

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
              {skillsContent.heading}
            </h2>
            {skillsContent.description && (
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#52525B]">
                {skillsContent.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3 xl:gap-x-10">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : (idx % 2) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-[#111111] pt-5"
              >
                <div className="mb-5">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#111111]">
                    {category.title}
                  </h3>
                </div>

                <ul className="divide-y divide-[#E5E4E0]">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="py-2.5 text-sm font-medium text-[#27272A]"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
