import { motion } from 'motion/react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AtelierStorySection() {
  return (
    <section
      id="atelier"
      className="border-b border-[#3E000C]/10 bg-[#3E000C] py-16 text-[#C9FBFF] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Story & Craftsmanship Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="space-y-6 lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C9FBFF]/75">
              Atelier Craftsmanship · Heritage Construction
            </p>
            <h2
              className="font-display text-3xl font-semibold leading-tight text-[#C9FBFF] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Proper Tailoring, Soft Silhouettes.
            </h2>
            <p className="text-base leading-relaxed text-[#C9FBFF]/85">
              Each Maison Célestine shoulder bag begins as flat-loomed gingham,
              poplin polka dot, or crisp tartan. Our dressmakers hand-gather
              every pleat along the crescent collar seam before setting turned
              wooden rings, pearlized buttons, or miniature belt buckles.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-[#C9FBFF]/20 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-semibold text-[#C9FBFF] tabular-nums">
                  11 Pleats
                </p>
                <p className="mt-1 text-xs text-[#C9FBFF]/75">
                  Hand-pressed per pouch face for sculpted fullness
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#C9FBFF] tabular-nums">
                  100% Cotton
                </p>
                <p className="mt-1 text-xs text-[#C9FBFF]/75">
                  Yarn-dyed poplin &amp; brushed interior twill
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#C9FBFF] tabular-nums">
                  360° 3D
                </p>
                <p className="mt-1 text-xs text-[#C9FBFF]/75">
                  Verified silhouette proportions before dispatch
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Signature Colour Palette Card Showcase */}
          <motion.div
            id="palette"
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-xl border border-[#C9FBFF]/25 bg-[#290007] p-6 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2">
                <div className="overflow-hidden rounded-lg border border-[#C9FBFF]/20 bg-[#C9FBFF]">
                  <img
                    src="/assets/aistudio/105010fdc378a17809759e71b1c58013_afd4a884.jpg"
                    alt="Maison Célestine signature colour palette: Aubergine #3E000C and Sky #C9FBFF"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#C9FBFF]/70">
                      The House Palette
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-[#C9FBFF]">
                      Aubergine &amp; Sky
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-lg border border-[#C9FBFF]/20 bg-[#C9FBFF] p-3.5 text-[#3E000C]">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-semibold">
                          Sky Blue
                        </span>
                        <span className="font-mono text-xs font-semibold">
                          #C9FBFF
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#3E000C]/80">
                        Luminous porcelain daylight canvas &amp; satin ribbons
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#C9FBFF]/30 bg-[#3E000C] p-3.5 text-[#C9FBFF]">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-semibold">
                          Aubergine Maroon
                        </span>
                        <span className="font-mono text-xs font-semibold">
                          #3E000C
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#C9FBFF]/80">
                        Deep velvet ink, jacquard linings &amp; wax seals
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
