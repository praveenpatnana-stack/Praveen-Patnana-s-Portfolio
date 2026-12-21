import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { ProjectItem, projectsData, worksContent } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { ProjectModal } from './ProjectModal';

export function WorksSection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeProject: ProjectItem | null =
    activeProjectIndex !== null && projectsData[activeProjectIndex]
      ? projectsData[activeProjectIndex]
      : null;

  const getAsymmetricSpanClass = (index: number, total: number): string => {
    if (total === 1) return 'lg:col-span-12';
    if (total === 3 && index === 2) return 'lg:col-span-8 lg:col-start-3';
    if (total === 5 && index === 4) return 'lg:col-span-8 lg:col-start-3';
    const pattern = index % 4;
    if (pattern === 0) return 'lg:col-span-7';
    if (pattern === 1) return 'lg:col-span-5 lg:mt-14';
    if (pattern === 2) return 'lg:col-span-5';
    return 'lg:col-span-7 lg:mt-10';
  };

  return (
    <section
      id="works"
      className="border-b border-[#E5E4E0] py-20 md:py-28"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Clean Heading */}
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-[#111111] [text-wrap:balance]">
            {worksContent.heading}
          </h2>
          {worksContent.description && (
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#52525B]">
              {worksContent.description}
            </p>
          )}
        </div>

        {/* Asymmetrical Project Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col ${getAsymmetricSpanClass(
                index,
                projectsData.length
              )}`}
            >
              {/* Clickable Image Surface with Centered Hover Arrow */}
              <button
                type="button"
                onClick={() => setActiveProjectIndex(index)}
                aria-label={`Open details for ${project.title}`}
                className="relative block w-full cursor-pointer overflow-hidden border border-[#E5E4E0] bg-[#F2F1EE] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                <EditorialImage
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fallbackTitle={project.title}
                  containerClassName={`w-full ${project.aspectClass}`}
                  className="transition-[transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:blur-[4px] group-focus-within:scale-[1.03] group-focus-within:blur-[4px]"
                />

                {/* Hover Scrim & Centered Arrow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#111111]/20 opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-within:opacity-100"
                >
                  <span className="inline-flex h-12 w-12 scale-90 items-center justify-center border border-[#FAF9F7] bg-[#FAF9F7] text-[#111111] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-focus-within:scale-100">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </button>

              {/* Editorial Metadata & Title */}
              <div className="mt-5 flex flex-col">
                {(project.category || project.year) && (
                  <div className="flex items-center justify-between gap-4 border-b border-[#E5E4E0] pb-3 text-xs text-[#666666]">
                    <span>{project.category}</span>
                    {project.year && (
                      <span className="font-mono tabular-nums">{project.year}</span>
                    )}
                  </div>
                )}

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveProjectIndex(index)}
                    className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#111111] transition-colors group-hover:text-[#1D4ED8]">
                      {project.title}
                      {project.tag && (
                        <span className="ml-2 font-sans text-sm font-normal tracking-normal text-[#666666] md:text-base">
                          ({project.tag})
                        </span>
                      )}
                    </h3>
                  </button>
                </div>

                {project.description && (
                  <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-[#52525B]">
                    {project.description}
                  </p>
                )}

                {project.sourceUrl && (
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 text-[#52525B] transition-colors hover:text-[#111111]"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{worksContent.sourceLabel}</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Dedicated Project Detail Modal with Keyboard & Touch Navigation */}
      <ProjectModal
        project={activeProject}
        totalCount={projectsData.length}
        onClose={() => setActiveProjectIndex(null)}
        onPrevious={() => {
          if (activeProjectIndex === null) return;
          setActiveProjectIndex(
            (activeProjectIndex - 1 + projectsData.length) % projectsData.length
          );
        }}
        onNext={() => {
          if (activeProjectIndex === null) return;
          setActiveProjectIndex((activeProjectIndex + 1) % projectsData.length);
        }}
      />
    </section>
  );
}
