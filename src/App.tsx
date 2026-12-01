import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { HANDBAGS, type HandbagProduct } from './data/handbags';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionSection } from './components/CollectionSection';
import { ProductDetailStudio } from './components/ProductDetailStudio';
import { AtelierStorySection } from './components/AtelierStorySection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

export default function App() {
  // Default hero & studio selection starts with the signature Sky Plaid bag
  const [heroBag, setHeroBag] = useState<HandbagProduct>(HANDBAGS[2]);
  const [studioBag, setStudioBag] = useState<HandbagProduct>(HANDBAGS[0]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (bag: HandbagProduct, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.bag.id === bag.id);
      if (existing) {
        return prev.map((item) =>
          item.bag.id === bag.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { bag, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (bagId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.bag.id === bagId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (bagId: string) => {
    setCartItems((prev) => prev.filter((item) => item.bag.id !== bagId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleInspectInStudio = (bag: HandbagProduct) => {
    setStudioBag(bag);
    const el = document.getElementById('product-studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6FEFF] text-[#3E000C]">
        <Navbar
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          <HeroSection
            bags={HANDBAGS}
            selectedHeroBag={heroBag}
            onSelectHeroBag={setHeroBag}
            onInspectInStudio={handleInspectInStudio}
          />

          <CollectionSection
            bags={HANDBAGS}
            selectedBagId={studioBag.id}
            onInspect3D={handleInspectInStudio}
            onAddToCart={(bag) => handleAddToCart(bag, 1)}
          />

          <ProductDetailStudio
            bags={HANDBAGS}
            selectedBag={studioBag}
            onSelectBag={setStudioBag}
            onAddToCart={handleAddToCart}
          />

          <AtelierStorySection />
        </main>

        <Footer />

        <CartDrawer
          isOpen={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
