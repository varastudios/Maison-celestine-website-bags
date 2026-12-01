import { motion } from 'motion/react';
import { Box, ShoppingBag } from 'lucide-react';
import type { HandbagProduct } from '../data/handbags';

interface CollectionSectionProps {
  bags: HandbagProduct[];
  selectedBagId: string;
  onInspect3D: (bag: HandbagProduct) => void;
  onAddToCart: (bag: HandbagProduct) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CollectionSection({
  bags,
  selectedBagId,
  onInspect3D,
  onAddToCart,
}: CollectionSectionProps) {
  return (
    <section
      id="collection"
      className="border-b border-[#3E000C]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#3E000C]/12 pb-6 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#3E000C]/70">
              Curated Boutique Catalog · Five Signature Pieces
            </p>
            <h2
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#3E000C] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              The Signature Pleated Collection
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3E000C]/75">
            Each silhouette is tailored from yarn-dyed gingham, crisp polka-dot
            poplin, and classic tartan. Click any handbag to rotate and zoom
            inside our live 3D Product Studio.
          </p>
        </motion.div>

        {/* Responsive Product Grid (3 columns desktop, 2 tablet, 1 mobile) */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bags.map((bag, index) => {
            const isSelected = bag.id === selectedBagId;
            return (
              <motion.article
                key={bag.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[#3E000C] bg-[#F6FEFF] shadow-md'
                    : 'border-[#3E000C]/14 bg-[#F6FEFF]/60 hover:border-[#3E000C]/40 hover:shadow-sm'
                }`}
              >
                {/* Product Photograph Stage */}
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#3E000C]/10 bg-[#E7FEFF]">
                    <img
                      src={bag.image}
                      alt={bag.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      onClick={() => onInspect3D(bag)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#3E000C] px-3 py-1.5 text-xs font-medium text-[#C9FBFF] transition-colors hover:bg-[#570616]"
                    >
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect in 3D</span>
                    </button>
                  </div>

                  {/* Clean Zero-Pill Metadata & Title */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-[#3E000C]/65">
                      <span>{bag.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span>{bag.availability.split('—')[0].trim()}</span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#3E000C]">
                        {bag.name}
                      </h3>
                      <span className="tabular-nums text-base font-semibold text-[#3E000C]">
                        ${bag.price}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#3E000C]/75">
                      {bag.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#3E000C]/75 line-clamp-2">
                      {bag.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center gap-3 border-t border-[#3E000C]/10 px-5 py-4">
                  <button
                    type="button"
                    onClick={() => onAddToCart(bag)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#3E000C] px-4 py-2.5 text-xs font-medium text-[#C9FBFF] transition-colors hover:bg-[#570616] whitespace-nowrap"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspect3D(bag)}
                    className="inline-flex items-center justify-center rounded-lg border border-[#3E000C]/25 bg-white px-4 py-2.5 text-xs font-medium text-[#3E000C] transition-colors hover:bg-[#C9FBFF] whitespace-nowrap"
                  >
                    <span>View Details</span>
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* Editorial 6th Slot Card: Brand Palette & Atelier Invitation (completes balanced 3x2 desktop grid) */}
          <motion.aside
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#3E000C] bg-[#3E000C] p-6 text-[#C9FBFF]"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C9FBFF]/75">
                Maison Célestine · Colour Study
              </p>
              <h3 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#C9FBFF]">
                Aubergine &amp; Sky Heritage
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#C9FBFF]/85">
                Every Maison Célestine handbag is presented in our signature two-tone
                palette: luminous Sky porcelain blue paired with rich, velvet
                Aubergine maroon.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#C9FBFF]/25 bg-[#C9FBFF] p-3 text-[#3E000C]">
                  <span className="block text-[11px] font-semibold tracking-wider uppercase">
                    Sky
                  </span>
                  <span className="mt-1 block font-mono text-xs font-semibold">
                    #C9FBFF
                  </span>
                </div>
                <div className="rounded-lg border border-[#C9FBFF]/25 bg-[#290007] p-3 text-[#C9FBFF]">
                  <span className="block text-[11px] font-semibold tracking-wider uppercase">
                    Aubergine
                  </span>
                  <span className="mt-1 block font-mono text-xs font-semibold">
                    #3E000C
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#C9FBFF]/20 pt-5">
              <a
                href="#product-studio"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#C9FBFF] px-4 py-2.5 text-xs font-semibold text-[#3E000C] transition-colors hover:bg-white"
              >
                Explore Interactive 3D Studio
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
