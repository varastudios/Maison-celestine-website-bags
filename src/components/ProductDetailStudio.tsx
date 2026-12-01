import { useState } from 'react';
import { motion } from 'motion/react';
import { Box, Camera, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { HandbagProduct } from '../data/handbags';
import { Handbag3DViewer } from './Handbag3DViewer';

interface ProductDetailStudioProps {
  bags: HandbagProduct[];
  selectedBag: HandbagProduct;
  onSelectBag: (bag: HandbagProduct) => void;
  onAddToCart: (bag: HandbagProduct, quantity: number) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProductDetailStudio({
  bags,
  selectedBag,
  onSelectBag,
  onAddToCart,
}: ProductDetailStudioProps) {
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const handleAdd = () => {
    onAddToCart(selectedBag, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="product-studio"
      className="border-b border-[#3E000C]/10 bg-[#F6FEFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#3E000C]/70">
              Interactive 3D Product Viewer · Rotate &amp; Zoom Detail Study
            </p>
            <h2
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#3E000C] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Inspect Every Pleat &amp; Clasp in 3D
            </h2>
          </div>

          {/* 3D vs Studio Photo Segmented Switch */}
          <div className="inline-flex items-center gap-1 self-start rounded-lg border border-[#3E000C]/15 bg-[#C9FBFF]/50 p-1 sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === '3d'
                  ? 'bg-[#3E000C] text-[#C9FBFF]'
                  : 'text-[#3E000C] hover:bg-white/70'
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live 3D Model</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'photo'
                  ? 'bg-[#3E000C] text-[#C9FBFF]'
                  : 'text-[#3E000C] hover:bg-white/70'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Studio Photograph</span>
            </button>
          </div>
        </motion.div>

        {/* Contiguous PDP Split: Left 3D/Photo Gallery + Right Purchase Module */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Interactive 3D / Photo Stage */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="lg:sticky lg:top-24 lg:col-span-7"
          >
            {viewMode === '3d' ? (
              <Handbag3DViewer
                bag={selectedBag}
                heightClass="h-[400px] sm:h-[490px] lg:h-[560px]"
                defaultMood="aubergine"
                showPresetBar
              />
            ) : (
              <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#3E000C]/15 bg-[#E7FEFF] p-6 sm:h-[490px] lg:h-[560px]">
                <img
                  src={selectedBag.image}
                  alt={selectedBag.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full rounded-lg object-contain shadow-sm"
                />
                <div className="absolute bottom-4 left-4 rounded-lg border border-[#3E000C]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#3E000C]">
                  Atelier Photograph · {selectedBag.name}
                </div>
              </div>
            )}

            {/* Material Swatch Chips (Unboxed editorial swatches) */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#3E000C]/12 bg-white px-4 py-3">
              <div className="flex flex-wrap items-center gap-4">
                {selectedBag.paletteSwatches.map((swatch) => (
                  <div key={swatch.label} className="flex items-center gap-2">
                    <span
                      className="h-4 w-4 rounded-full border border-[#3E000C]/25"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-[#3E000C]">
                      {swatch.label}
                    </span>
                  </div>
                ))}
              </div>
              <span className="text-xs text-[#3E000C]/65">
                {selectedBag.dimensions}
              </span>
            </div>
          </motion.div>

          {/* Right Contiguous Purchase Module */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
            className="rounded-xl border border-[#3E000C]/15 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            {/* Unboxed Metadata Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-medium text-[#3E000C]/65">
              <span>{selectedBag.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedBag.availability}</span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-3xl font-semibold text-[#3E000C] sm:text-4xl">
                {selectedBag.name}
              </h3>
              <span className="tabular-nums text-2xl font-semibold text-[#3E000C]">
                ${selectedBag.price}
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#3E000C]/80">
              {selectedBag.subtitle}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#3E000C]/80">
              {selectedBag.fullDescription}
            </p>

            {/* Interactive Handbag Selector */}
            <div className="mt-7 border-t border-[#3E000C]/12 pt-6">
              <p className="mb-3 text-xs font-semibold tracking-wide text-[#3E000C]">
                Switch Edition in 3D ({bags.length} Silhouettes)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {bags.map((bag) => {
                  const active = bag.id === selectedBag.id;
                  return (
                    <button
                      key={bag.id}
                      type="button"
                      onClick={() => onSelectBag(bag)}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#3E000C] bg-[#3E000C] text-[#C9FBFF]'
                          : 'border-[#3E000C]/15 bg-[#F6FEFF] text-[#3E000C] hover:border-[#3E000C]/45'
                      }`}
                    >
                      <img
                        src={bag.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 rounded object-cover border border-[#3E000C]/15 shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="block truncate text-xs font-semibold">
                          {bag.name.replace('The ', '')}
                        </span>
                        <span
                          className={`block truncate text-[11px] tabular-nums ${
                            active ? 'text-[#C9FBFF]/80' : 'text-[#3E000C]/65'
                          }`}
                        >
                          ${bag.price}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Craftsmanship Specification List */}
            <dl className="mt-7 space-y-3 border-t border-[#3E000C]/12 pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#3E000C]/65">Dimensions</dt>
                <dd className="text-right font-medium text-[#3E000C] tabular-nums">
                  {selectedBag.dimensions}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#3E000C]/65">Strap Drop</dt>
                <dd className="text-right font-medium text-[#3E000C]">
                  {selectedBag.strapDrop}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#3E000C]/65">Interior Lining</dt>
                <dd className="text-right font-medium text-[#3E000C]">
                  {selectedBag.lining}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#3E000C]/65">Hardware</dt>
                <dd className="text-right font-medium text-[#3E000C]">
                  {selectedBag.hardwareLabel}
                </dd>
              </div>
            </dl>

            {/* Quantity Stepper & Primary Add to Bag Action */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[#3E000C]/12 pt-6 sm:flex-row sm:items-center">
              <div className="inline-flex items-center justify-between rounded-lg border border-[#3E000C]/20 bg-[#F6FEFF] px-2 py-1.5 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#3E000C] hover:bg-[#C9FBFF]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums text-sm font-semibold text-[#3E000C]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#3E000C] hover:bg-[#C9FBFF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#3E000C] px-6 py-3.5 text-sm font-medium text-[#C9FBFF] transition-colors hover:bg-[#570616]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Shopping Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      Add to Bag — ${selectedBag.price * quantity}
                    </span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-[#3E000C]/65">
              Complimentary gift boxing in Sky &amp; Aubergine ribbon · Free shipping over $200
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
