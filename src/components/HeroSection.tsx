import { motion } from 'motion/react';
import { ArrowRight, Box } from 'lucide-react';
import type { HandbagProduct } from '../data/handbags';
import { Handbag3DViewer } from './Handbag3DViewer';

interface HeroSectionProps {
  bags: HandbagProduct[];
  selectedHeroBag: HandbagProduct;
  onSelectHeroBag: (bag: HandbagProduct) => void;
  onInspectInStudio: (bag: HandbagProduct) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection({
  bags,
  selectedHeroBag,
  onSelectHeroBag,
  onInspectInStudio,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#3E000C]/10 bg-[#F6FEFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="space-y-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#3E000C]/75">
                Autumn &amp; Sky Collection · Handcrafted Silhouettes
              </p>

              <h1
                className="font-display text-[clamp(2.5rem,4.5vw,4.15rem)] font-semibold leading-[1.04] tracking-tight text-[#3E000C]"
                style={{ textWrap: 'balance' }}
              >
                Tailored Pleats, Woven for Daydreaming.
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-[#3E000C]/80 sm:text-[17px]">
                Welcome to Maison Célestine — a modern heirloom handbag house
                uniting delicate gingham checks, porcelain polka dots, and
                sculpted wooden hardware inside a living 3D salon.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#3E000C] px-6 py-3 text-sm font-medium text-[#C9FBFF] transition-colors duration-150 hover:bg-[#570616] whitespace-nowrap shrink-0"
                >
                  <span>Shop the Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onInspectInStudio(selectedHeroBag)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3E000C]/25 bg-[#C9FBFF]/60 px-5 py-3 text-sm font-medium text-[#3E000C] transition-colors duration-150 hover:bg-[#C9FBFF] whitespace-nowrap shrink-0"
                >
                  <Box className="h-4 w-4" aria-hidden="true" />
                  <span>Open 3D Product Details</span>
                </button>
              </div>
            </div>

            {/* Traditional Boutique Quick Spec Strip */}
            <div className="mt-10 border-t border-[#3E000C]/12 pt-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#3E000C]/65">
                    Currently Previewing in 3D
                  </p>
                  <p className="font-display mt-0.5 text-2xl font-semibold text-[#3E000C]">
                    {selectedHeroBag.name}
                  </p>
                </div>
                <p className="tabular-nums text-lg font-semibold text-[#3E000C]">
                  ${selectedHeroBag.price}
                </p>
              </div>
              <p className="mt-1.5 text-sm text-[#3E000C]/75">
                {selectedHeroBag.subtitle} · {selectedHeroBag.hardwareLabel}
              </p>
            </div>
          </motion.div>

          {/* Right Live 3D Atelier Stage */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
            className="flex flex-col gap-4 lg:col-span-7"
          >
            <Handbag3DViewer
              bag={selectedHeroBag}
              heightClass="h-[380px] sm:h-[450px] lg:h-[510px]"
              defaultMood="sky"
              compactControls
            />

            {/* 5-Bag Live 3D Switcher Strip */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#3E000C]/12 bg-[#C9FBFF]/45 p-2.5 overflow-x-auto">
              <span className="hidden sm:inline-block pl-2 text-xs font-semibold tracking-wide text-[#3E000C]/75 whitespace-nowrap shrink-0">
                Select Bag in 3D:
              </span>
              <div className="flex items-center gap-2">
                {bags.map((bag) => {
                  const isActive = bag.id === selectedHeroBag.id;
                  return (
                    <button
                      key={bag.id}
                      type="button"
                      onClick={() => onSelectHeroBag(bag)}
                      className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#3E000C] text-[#C9FBFF]'
                          : 'bg-white/85 text-[#3E000C] hover:bg-white'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[#3E000C]/25 shrink-0"
                        style={{ backgroundColor: bag.paletteSwatches[0].hex }}
                        aria-hidden="true"
                      />
                      <span>{bag.name.replace('The ', '')}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
