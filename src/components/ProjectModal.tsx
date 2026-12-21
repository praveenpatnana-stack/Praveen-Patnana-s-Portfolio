import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  totalCount: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  totalCount,
  onClose,
  onPrevious,
  onNext,
}: ProjectModalProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrevious();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrevious, onNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || totalCount <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 48) return;
    if (delta < 0) {
      onNext();
    } else {
      onPrevious();
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-3 backdrop-blur-sm md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-[900px] flex-col overflow-hidden border border-[#E5E4E0] bg-[#FAF9F7] text-[#111111]"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E4E0] px-5 py-4 md:px-8">
              <div className="flex items-center gap-2 text-xs text-[#666666]">
                <span>{project.category || project.tag || project.title}</span>
                {project.year && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E4E0] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#FAF9F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="flex-1 overflow-y-auto px-5 py-6 md:px-10 md:py-9"
            >
              {/* Project Details */}
              <div className="flex flex-col">
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#111111] md:text-3xl"
                >
                  {project.title}
                  {project.tag && (
                    <span className="ml-2 font-sans text-base font-normal tracking-normal text-[#666666] md:text-lg">
                      ({project.tag})
                    </span>
                  )}
                </h3>
                {project.extendedOverview && (
                  <p className="mt-4 max-w-[70ch] text-sm leading-[1.7] text-[#3F3F46] md:text-base">
                    {project.extendedOverview}
                  </p>
                )}

                {project.highlights && project.highlights.length > 0 && (
                  <div className="mt-7 border-t border-[#E5E4E0] pt-6">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      {project.highlightsHeading || 'About the Website'}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-2.5 text-sm leading-relaxed text-[#3F3F46]"
                        >
                          <span aria-hidden="true" className="text-[#A1A1AA]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.sections && project.sections.length > 0 && (
                  <div className="mt-7 border-t border-[#E5E4E0] pt-6">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      {project.sectionsHeading || 'Featured Sections'}
                    </p>
                    <dl className="mt-3 divide-y divide-[#E5E4E0]">
                      {project.sections.map((section) => (
                        <div
                          key={section.name}
                          className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                        >
                          <dt className="shrink-0 text-sm font-medium text-[#111111]">
                            {section.name}
                          </dt>
                          <dd className="text-xs leading-relaxed text-[#52525B] sm:text-right sm:text-sm">
                            {section.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {project.technologies && project.technologies.length > 0 && (
                  <div className="mt-7 border-t border-[#E5E4E0] pt-6">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      Technologies Used
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                )}

                {project.deployment && (
                  <div className="mt-7 border-t border-[#E5E4E0] pt-6">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      Deployment
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                      {project.deployment}
                    </p>
                  </div>
                )}

                {project.note && (
                  <div className="mt-7 border border-[#E5E4E0] bg-[#F2F1EE] p-4">
                    <p className="text-xs font-medium tracking-wide text-[#71717A]">
                      Note
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#27272A]">
                      {project.note}
                    </p>
                  </div>
                )}

                {(project.liveUrl || project.sourceUrl) && (
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E5E4E0] pt-6">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#111111] px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#FAF9F7] transition-colors hover:bg-[#27272A]"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 border border-[#D4D4D8] px-5 py-2.5 text-xs font-medium whitespace-nowrap text-[#111111] transition-colors hover:border-[#111111]"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer: Previous / Next Project Keyboard & Click Navigation */}
            <div className="flex items-center justify-between border-t border-[#E5E4E0] bg-[#F2F1EE] px-5 py-3.5 md:px-8">
              <button
                type="button"
                onClick={onPrevious}
                disabled={totalCount <= 1}
                className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#111111] transition-opacity hover:opacity-70 disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Project</span>
              </button>

              <button
                type="button"
                onClick={onNext}
                disabled={totalCount <= 1}
                className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#111111] transition-opacity hover:opacity-70 disabled:opacity-35"
              >
                <span>Next Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
