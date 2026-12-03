import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import {
  COMPARISON_ROWS,
  INGREDIENTS,
  INGREDIENTS_IMAGE,
  LIFESTYLE_IMAGE,
} from '../data/hydrationData';
import { ResilientImage } from './ResilientImage';

export function IngredientsComparisonSection() {
  const [activeIngredientId, setActiveIngredientId] = useState<string>(INGREDIENTS[0].id);
  const activeIngredient =
    INGREDIENTS.find((item) => item.id === activeIngredientId) || INGREDIENTS[0];

  return (
    <>
      {/* Clean Ingredients & Daily Ritual */}
      <section
        id="ingredients"
        className="bg-white border-y border-[#E4E1D8] py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Lifestyle Morning Ritual Feature */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E4E1D8] bg-[#EFECE4] min-h-[280px]">
              <ResilientImage
                src={LIFESTYLE_IMAGE}
                alt="Woman pouring a HydraPulse electrolyte stick into a frosted reusable water bottle in a sunlit modern kitchen"
                className="w-full h-full object-cover"
                fallbackTitle="Morning Hydration Ritual"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
                Daily Ritual
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111D19] mb-4 text-balance">
                Formulated for Morning Clarity, Sweat Recovery, and Travel Days.
              </h2>
              <p className="text-sm sm:text-base text-[#475650] leading-relaxed mb-6">
                Drinking plain water alone often flushes minerals out faster when you are training,
                fasting, or flying. HydraPulse pairs sodium and potassium in an osmotic ratio that
                pulls water directly into cells within 15 minutes.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#E4E1D8]">
                <div>
                  <div className="font-mono text-lg font-semibold text-[#111D19] tabular-nums">
                    16–20 oz
                  </div>
                  <div className="text-xs text-[#54635D] mt-0.5">Recommended cold water mix</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-semibold text-[#111D19] tabular-nums">
                    5 kcal
                  </div>
                  <div className="text-xs text-[#54635D] mt-0.5">Intermittent fasting friendly</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Clean Ingredient Transparency Inspector */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-4">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
                  Clean Ingredients
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111D19] mb-3 text-balance">
                  Every Milligram Disclosed. Zero Proprietary Blends.
                </h2>
                <p className="text-sm text-[#475650] mb-6">
                  Select an active ingredient below to inspect its mineral form, North American
                  testing standard, and physiological role.
                </p>

                <div className="divide-y divide-[#E4E1D8] border-y border-[#E4E1D8]">
                  {INGREDIENTS.map((item) => {
                    const isActive = item.id === activeIngredientId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIngredientId(item.id)}
                        className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isActive ? 'bg-[#FAF9F6]' : 'hover:bg-[#FAF9F6]/60'
                        }`}
                      >
                        <div>
                          <div className="font-display font-semibold text-base text-[#111D19]">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#54635D] mt-0.5">{item.role}</div>
                        </div>
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                            isActive ? 'text-[#0B6B4F]' : 'text-[#475650]'
                          }`}
                        >
                          {item.dosage}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Ingredient Detail Readout */}
              <div className="mt-6 p-5 rounded-xl bg-[#FAF9F6] border border-[#E4E1D8]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-base text-[#111D19]">
                    {activeIngredient.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0B6B4F] tabular-nums">
                    {activeIngredient.dosage}
                  </span>
                </div>
                <p className="text-sm text-[#475650] leading-relaxed mb-3">
                  {activeIngredient.summary}
                </p>
                <div className="text-xs text-[#54635D]">
                  <span className="font-semibold text-[#111D19]">Source:</span>{' '}
                  {activeIngredient.source}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E4E1D8] bg-[#EFECE4] min-h-[320px]">
              <ResilientImage
                src={INGREDIENTS_IMAGE}
                alt="Overhead flatlay of Atlantic sea salt, fresh sliced citrus, magnesium crystals, and eucalyptus on pale limestone"
                className="w-full h-full object-cover"
                fallbackTitle="Raw Mineral Sourcing"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Formula Comparison Table */}
      <section
        id="compare"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
            Side-by-Side Breakdown
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#111D19] text-balance">
            Why Customers Switch From Sugary Sports Drinks
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-[#E4E1D8] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#E4E1D8] text-xs uppercase tracking-wider text-[#54635D]">
                <th className="py-4 px-6 font-semibold">Nutritional Metric</th>
                <th className="py-4 px-6 font-bold text-[#0B6B4F] bg-[#0B6B4F]/[0.04]">
                  HydraPulse Sticks
                </th>
                <th className="py-4 px-6 font-semibold">Typical Sports Drinks</th>
                <th className="py-4 px-6 font-semibold">Plain Filtered Water</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D8] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.metric}>
                  <td className="py-4 px-6 font-medium text-[#111D19]">{row.metric}</td>
                  <td className="py-4 px-6 font-semibold text-[#111D19] bg-[#0B6B4F]/[0.04] tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#0B6B4F] shrink-0" aria-hidden="true" />
                      <span>{row.hydraPulse}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#54635D] tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="w-3.5 h-3.5 text-[#9AA49F] shrink-0" aria-hidden="true" />
                      <span>{row.sportsDrink}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#54635D] tabular-nums">{row.plainWater}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
