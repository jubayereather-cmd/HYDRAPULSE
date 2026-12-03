import { useState } from 'react';
import { BundleTier, BUNDLE_TIERS, FlavorId } from './data/hydrationData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FlavorsSection } from './components/FlavorsSection';
import { IngredientsComparisonSection } from './components/IngredientsComparisonSection';
import { BundleCheckoutSection } from './components/BundleCheckoutSection';
import { ReviewsAndFooter } from './components/ReviewsAndFooter';

export default function App() {
  const [selectedTierId, setSelectedTierId] = useState<BundleTier['id']>('2-pouches');
  const [flavorCounts, setFlavorCounts] = useState<Record<FlavorId, number>>({
    'yuzu-citrus': 1,
    'wild-berry': 0,
    'watermelon-salt': 1,
    'pure-unflavored': 0,
  });

  const scrollToCheckout = () => {
    const el = document.getElementById('checkout');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTierId = (newTierId: BundleTier['id']) => {
    setSelectedTierId(newTierId);
    const tier = BUNDLE_TIERS.find((t) => t.id === newTierId) || BUNDLE_TIERS[1];
    const targetTotal = tier.pouches;

    setFlavorCounts((prev) => {
      const currentTotal = Object.values(prev).reduce((a, b) => a + b, 0);
      if (currentTotal === targetTotal) return prev;

      const updated = { ...prev };
      if (currentTotal < targetTotal) {
        updated['yuzu-citrus'] += targetTotal - currentTotal;
        return updated;
      }

      // Reduce excess smoothly from the end
      let excess = currentTotal - targetTotal;
      const order: FlavorId[] = [
        'pure-unflavored',
        'wild-berry',
        'watermelon-salt',
        'yuzu-citrus',
      ];
      for (const id of order) {
        if (excess <= 0) break;
        const deduct = Math.min(updated[id], excess);
        updated[id] -= deduct;
        excess -= deduct;
      }
      return updated;
    });
  };

  const handleUpdateFlavorCount = (id: FlavorId, delta: number) => {
    const tier = BUNDLE_TIERS.find((t) => t.id === selectedTierId) || BUNDLE_TIERS[1];
    setFlavorCounts((prev) => {
      const currentTotal = Object.values(prev).reduce((a, b) => a + b, 0);
      if (delta > 0 && currentTotal >= tier.pouches) return prev;
      if (delta < 0 && prev[id] <= 0) return prev;
      return {
        ...prev,
        [id]: prev[id] + delta,
      };
    });
  };

  const handleApplyPreset = (preset: 'variety' | FlavorId) => {
    const tier = BUNDLE_TIERS.find((t) => t.id === selectedTierId) || BUNDLE_TIERS[1];
    const count = tier.pouches;
    if (preset === 'variety') {
      if (count === 1) {
        setFlavorCounts({
          'yuzu-citrus': 1,
          'wild-berry': 0,
          'watermelon-salt': 0,
          'pure-unflavored': 0,
        });
      } else if (count === 2) {
        setFlavorCounts({
          'yuzu-citrus': 1,
          'wild-berry': 0,
          'watermelon-salt': 1,
          'pure-unflavored': 0,
        });
      } else {
        setFlavorCounts({
          'yuzu-citrus': 1,
          'wild-berry': 1,
          'watermelon-salt': 1,
          'pure-unflavored': 0,
        });
      }
      return;
    }

    setFlavorCounts({
      'yuzu-citrus': preset === 'yuzu-citrus' ? count : 0,
      'wild-berry': preset === 'wild-berry' ? count : 0,
      'watermelon-salt': preset === 'watermelon-salt' ? count : 0,
      'pure-unflavored': preset === 'pure-unflavored' ? count : 0,
    });
  };

  const handleFlavorCardSelect = (flavorId: FlavorId) => {
    const tier = BUNDLE_TIERS.find((t) => t.id === selectedTierId) || BUNDLE_TIERS[1];
    setFlavorCounts((prev) => {
      if (prev[flavorId] > 0) return prev;
      const updated = { ...prev };
      const currentTotal = Object.values(updated).reduce((a, b) => a + b, 0);
      if (currentTotal < tier.pouches) {
        updated[flavorId] += 1;
        return updated;
      }
      // Swap one pouch from another flavor so clicking a flavor card immediately includes it
      const swapCandidate = (Object.keys(updated) as FlavorId[]).find(
        (key) => key !== flavorId && updated[key] > 0
      );
      if (swapCandidate) {
        updated[swapCandidate] -= 1;
        updated[flavorId] += 1;
      }
      return updated;
    });
    scrollToCheckout();
  };

  const totalSelectedPouches = Object.values(flavorCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111D19]">
      <Navbar selectedPouches={totalSelectedPouches} onOrderClick={scrollToCheckout} />
      <main>
        <HeroSection onBuildBundle={scrollToCheckout} />
        <FlavorsSection
          activeFlavorCounts={flavorCounts}
          onSelectFlavor={handleFlavorCardSelect}
        />
        <IngredientsComparisonSection />
        <BundleCheckoutSection
          selectedTierId={selectedTierId}
          onSelectTierId={handleSelectTierId}
          flavorCounts={flavorCounts}
          onUpdateFlavorCount={handleUpdateFlavorCount}
          onApplyPreset={handleApplyPreset}
        />
      </main>
      <ReviewsAndFooter />
    </div>
  );
}
