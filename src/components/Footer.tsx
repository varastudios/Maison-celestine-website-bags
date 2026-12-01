export function Footer() {
  return (
    <footer className="bg-[#290007] py-12 text-[#C9FBFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#C9FBFF]/15 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-semibold text-[#C9FBFF]">
              Maison Célestine
            </p>
            <p className="mt-1 text-xs text-[#C9FBFF]/75">
              Handcrafted Pleated Handbags · Aubergine &amp; Sky Atelier
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-[#C9FBFF]/80">
            <a href="#collection" className="hover:text-[#C9FBFF]">
              Collection
            </a>
            <a href="#product-studio" className="hover:text-[#C9FBFF]">
              3D Product Studio
            </a>
            <a href="#atelier" className="hover:text-[#C9FBFF]">
              Craftsmanship
            </a>
            <a href="#palette" className="hover:text-[#C9FBFF]">
              House Palette
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#C9FBFF]/65 sm:flex-row sm:items-center">
          <p>© 2026 Maison Célestine. All silhouettes tailored in small editions.</p>
          <p>Aubergine #3E000C · Sky #C9FBFF</p>
        </div>
      </div>
    </footer>
  );
}
