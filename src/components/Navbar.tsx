import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import {
  contactNavItem,
  navigationItems,
  personalIdentity,
} from '../data/portfolioData';

const ALL_NAV_ITEMS = [...navigationItems, contactNavItem];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const manualLockUntilRef = useRef<number>(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;

    const updateNavState = () => {
      rafId = null;
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);

      if (performance.now() < manualLockUntilRef.current) {
        return;
      }

      if (scrollTop <= 20) {
        setActiveSection('home');
        return;
      }

      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollTop + viewportHeight >= docHeight - 8) {
        setActiveSection(ALL_NAV_ITEMS[ALL_NAV_ITEMS.length - 1].id);
        return;
      }

      const triggerLine = 140;
      let current: string = ALL_NAV_ITEMS[0].id;
      for (const item of ALL_NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    manualLockUntilRef.current = shouldReduceMotion ? 0 : performance.now() + 750;

    if (id === 'home') {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#E5E4E0] bg-[#FAF9F7]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-[#FAF9F7]'
        }`}
      >
        <div className="mx-auto flex h-16 w-full items-center justify-between gap-4 px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          {/* Left: Brand wordmark using initials */}
          <div className="flex flex-1 items-center justify-start">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              aria-label={`${personalIdentity.name} — Back to top`}
              className="font-display text-lg font-semibold tracking-[-0.04em] text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              {personalIdentity.initials}
            </a>
          </div>

          {/* Center: Responsive single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden shrink-0 items-center justify-center gap-3.5 sm:flex md:gap-5 lg:gap-7"
          >
            {ALL_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 md:text-[13px] lg:text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'text-[#111111]'
                      : 'text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#111111] transition-transform duration-200 origin-left ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Balanced flex-1 spacer on tablet/desktop; menu button on mobile */}
          <div className="flex flex-1 items-center justify-end">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E4E0] text-[#111111] transition-colors hover:border-[#111111] sm:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-[#E5E4E0] bg-[#FAF9F7] px-6 py-5 sm:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col items-center">
                {ALL_NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={`relative flex min-h-[44px] w-full items-center justify-center border-b border-[#E5E4E0] py-3 text-base font-medium transition-colors last:border-b-0 ${
                        isActive ? 'text-[#111111]' : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <span className="relative py-1">
                        {item.label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#111111]"
                          />
                        )}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed header height */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
