import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FLAVORS, FlavorId } from '../data/hydrationData';
import { ResilientImage } from './ResilientImage';

interface FlavorsSectionProps {
  activeFlavorCounts: Record<FlavorId, number>;
  onSelectFlavor: (flavorId: FlavorId) => void;
}

type FilterCategory = 'All' | 'Citrus & Crisp' | 'Berry & Herbal';

export function FlavorsSection({ activeFlavorCounts, onSelectFlavor }: FlavorsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const gridFlavors = FLAVORS.filter((f) => f.featuredInGrid).filter((f) =>
    filter === 'All' ? true : f.category === filter
  );

  return (
    <section id="flavors" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-t border-[#E4E1D8]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
            Signature Blends
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111D19] text-balance">
            Three Botanical Flavors, Zero Artificial Aftertaste.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter hydration flavors"
          className="inline-flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg self-start sm:self-auto"
        >
          {(['All', 'Citrus & Crisp', 'Berry & Herbal'] as FilterCategory[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab
                  ? 'bg-white text-[#111D19] shadow-xs'
                  : 'text-[#54635D] hover:text-[#111D19]'
              }`}
            >
              {tab === 'All' ? 'All Flavors' : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {gridFlavors.map((flavor) => {
          const count = activeFlavorCounts[flavor.id] || 0;
          return (
            <article
              key={flavor.id}
              className="group bg-white rounded-2xl border border-[#E4E1D8] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full bg-[#EFECE4] overflow-hidden">
                <ResilientImage
                  src={flavor.image}
                  alt={`${flavor.name} electrolyte hydration sticks`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  fallbackTitle={flavor.name}
                  accentHex={flavor.accentHex}
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#54635D] mb-2">
                    <span className="uppercase tracking-wider font-semibold">{flavor.kicker}</span>
                    <span className="font-mono tabular-nums text-[#111D19]">30 Sticks</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#111D19] mb-2">
                    {flavor.name}
                  </h3>

                  <p className="text-sm text-[#475650] leading-relaxed mb-4">
                    {flavor.tastingNote}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFECE4] flex items-center justify-between gap-4">
                  <div className="text-xs text-[#54635D]">
                    <span className="font-semibold text-[#111D19] tabular-nums">$27.20</span>
                    <span aria-hidden="true"> · </span>
                    <span>Sub price</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectFlavor(flavor.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6B4F] ${
                      count > 0
                        ? 'bg-[#111D19] text-white hover:bg-[#1E2E28]'
                        : 'bg-[#F3F1EA] text-[#111D19] hover:bg-[#0B6B4F] hover:text-white'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{count > 0 ? `In Bundle (${count})` : 'Add to Bundle'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
