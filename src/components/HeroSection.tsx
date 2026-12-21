import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { heroContent, personalIdentity } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative border-b border-[#E5E4E0] pt-8 pb-10 md:pt-12 md:pb-12"
    >
      <div className="mx-auto w-full px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & Statement */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#555555]"
              >
                <span>{personalIdentity.profession}</span>
                {personalIdentity.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{personalIdentity.location}</span>
                  </>
                )}
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display max-w-2xl text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-[#111111] [text-wrap:balance]"
              >
                {heroContent.greetingPrefix}{' '}
                <span className="text-[#4B4B4B]">{personalIdentity.name}.</span>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display mt-6 max-w-2xl text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.3] font-normal tracking-[-0.02em] text-[#222222] [text-wrap:balance]"
              >
                {heroContent.supportingHeading}
              </motion.p>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-10 border-t border-[#E5E4E0] pt-8 lg:mt-14"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#71717A]">
                    {heroContent.introductionLabel}
                  </p>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#3F3F46]">
                    {personalIdentity.introduction}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#71717A]">
                    {heroContent.currentFocusLabel}
                  </p>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#3F3F46]">
                    {personalIdentity.currentInterest}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleScrollTo('works')}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#111111] px-6 py-3 text-sm font-medium text-[#FAF9F7] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>{heroContent.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => handleScrollTo('contact')}
                  className="inline-flex min-h-[44px] items-center border border-[#D4D4D8] px-6 py-3 text-sm font-medium text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {heroContent.secondaryCtaLabel}
                </button>

                {personalIdentity.resumeUrl && (
                  <a
                    href={personalIdentity.resumeUrl}
                    download={personalIdentity.resumeDownloadName || true}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4D4D8] px-6 py-3 text-sm font-medium text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#111111] hover:bg-[#F2F1EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{heroContent.resumeCtaLabel}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Portrait / Visual Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-center justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[420px] border border-[#E5E4E0] bg-[#F2F1EE] p-2.5 sm:p-3 lg:max-w-[460px] xl:max-w-[480px]">
              <EditorialImage
                src={personalIdentity.profileImage}
                alt={personalIdentity.profileImageAlt}
                fallbackTitle={personalIdentity.name}
                priority
                containerClassName="aspect-[3/4] w-full"
                className="object-center"
              />
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator Row */}
        <div className="mt-8 flex items-center justify-between border-t border-[#E5E4E0] pt-5 md:mt-10">
          <button
            type="button"
            onClick={() => handleScrollTo('about')}
            className="group inline-flex min-h-[40px] items-center gap-2.5 text-xs font-medium tracking-wide text-[#52525B] transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
            <span>{heroContent.scrollIndicatorLabel}</span>
          </button>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden border-t border-[#E5E4E0] pt-4 text-xs font-medium tracking-wide text-[#71717A]"
      >
        <div className="animate-marquee gap-8">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
              {heroContent.marqueeItems.map((item) => (
                <span key={item} className="flex items-center gap-8">
                  <span>{item}</span>
                  <span>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
