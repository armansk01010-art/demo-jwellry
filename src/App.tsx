/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import heroEditorialImg from './assets/images/hero_editorial_studio_1797231515633.jpg';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="min-h-svh bg-ivory text-charcoal flex flex-col justify-between selection:bg-bronze selection:text-ivory">
      {/* Minimal Top Bar */}
      <header className="w-full border-b border-charcoal/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-24 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-xl tracking-[-0.01em] font-normal text-ink whitespace-nowrap shrink-0"
          >
            Demo Web
          </a>

          <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-taupe whitespace-nowrap shrink-0">
            01 · Concept
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <main id="top" className="flex-1 flex items-center">
        <section
          aria-label="Demo Web Hero"
          className="w-full max-w-[1440px] mx-auto px-6 md:px-16 lg:px-24 py-12 md:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 space-y-8">
              <motion.p
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease }}
                className="text-[11px] uppercase tracking-[0.24em] font-medium text-taupe"
              >
                Editorial Prototype · 2026
              </motion.p>

              <motion.h1
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.1, ease }}
                className="font-serif font-light text-ink tracking-[-0.02em] leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(3rem, 9vw, 6.75rem)' }}
              >
                Demo <em className="italic font-light text-bronze">Web</em>
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.2, ease }}
                className="text-base md:text-lg leading-[1.65] text-charcoal/80 max-w-[44ch]"
              >
                A quiet, stripped-back digital canvas built around proportion,
                natural light, and measured typographic restraint.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.3, ease }}
                className="pt-2 flex flex-wrap items-center gap-6"
              >
                <button
                  type="button"
                  onClick={() => setDetailsOpen((prev) => !prev)}
                  className="min-h-[44px] px-7 py-3 bg-charcoal text-ivory hover:bg-bronze transition-colors duration-300 text-[11px] uppercase tracking-[0.22em] font-medium rounded-[2px] inline-flex items-center gap-3 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{detailsOpen ? 'Hide Note' : 'Explore Demo'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.25]" />
                </button>

                <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-taupe">
                  Single-Section Preview
                </span>
              </motion.div>

              {detailsOpen && (
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="pt-6 border-t border-charcoal/10 max-w-[46ch]"
                >
                  <p className="text-sm leading-[1.65] text-taupe">
                    This hero layout is ready to expand whenever you want to add
                    new sections, navigation items, or interactive modules.
                  </p>
                </motion.div>
              )}
            </div>

            {/* Editorial Visual Column */}
            <div className="lg:col-span-6 lg:pl-6">
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 1.2, delay: 0.15, ease }}
                className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] max-h-[68vh] w-full overflow-hidden rounded-[2px] bg-bone border border-charcoal/10"
              >
                {!imageFailed ? (
                  <motion.img
                    initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.35, delay: 0.15, ease }}
                    src={heroEditorialImg}
                    alt="Warm limestone architectural still life in morning sunlight"
                    width={900}
                    height={1200}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-bone flex items-center justify-center p-8 text-center">
                    <span className="font-serif text-2xl font-light text-taupe tracking-wide">
                      Demo Web
                    </span>
                  </div>
                )}

                {/* Subtle warm tonal veil */}
                <div className="absolute inset-0 bg-ivory/10 pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
