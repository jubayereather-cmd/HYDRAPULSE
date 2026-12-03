import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGE } from '../data/hydrationData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBuildBundle: () => void;
}

export function HeroSection({ onBuildBundle }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-18">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#475650] mb-5">
            <span className="text-[#111D19] font-semibold tabular-nums">4.9 / 5 Rating</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">14,200+ US &amp; CA Customers</span>
            <span aria-hidden="true">·</span>
            <span>Third-Party Lab Tested</span>
          </div>

          <h1
            className="font-display font-bold tracking-tight text-[#111D19] leading-[1.08] mb-5 text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
          >
            Clean All-Day Hydration Without the Sugar Crash.
          </h1>

          <p className="text-base sm:text-lg text-[#475650] leading-relaxed max-w-xl mb-7">
            Daily electrolyte sticks formulated with unrefined Atlantic sea salt, potassium citrate,
            and magnesium malate for rapid cellular absorption after training, flights, or deep
            work.
          </p>

          <ul className="space-y-3 mb-8 text-sm sm:text-base text-[#1E2E28] font-medium">
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#0B6B4F] mt-1 shrink-0" aria-hidden="true" />
              <span>3x faster electrolyte uptake than plain water with 0 g added sugar</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#0B6B4F] mt-1 shrink-0" aria-hidden="true" />
              <span>Vegan, Non-GMO, Gluten-Free, and zero artificial dyes or fillers</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-[#0B6B4F] mt-1 shrink-0" aria-hidden="true" />
              <span>Ships within 24 hours from US &amp; Canadian fulfillment hubs</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onBuildBundle}
              className="inline-flex items-center gap-2 bg-[#0B6B4F] hover:bg-[#08553E] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6B4F]"
            >
              <span>Claim 20% Launch Bundle</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="#ingredients"
              className="text-sm font-semibold text-[#111D19] hover:text-[#0B6B4F] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Inspect Clean Formula
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#E4E1D8] bg-[#EFECE4] min-h-[340px] lg:min-h-[480px]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="HydraPulse single-serve electrolyte sticks next to a chilled glass of citrus mineral water on travertine stone"
              className="w-full h-full object-cover"
              fallbackTitle="HydraPulse Sticks"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6 flex flex-wrap items-end justify-between gap-2 text-white">
              <div>
                <p className="text-xs font-medium text-white/80">Single-Serve 16 oz Formula</p>
                <p className="font-display text-base font-semibold">
                  Clinical Mineral Ratio · 30 Sticks / Pouch
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-white/90">
                From $0.77 / serving
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column mineral specification strip below hero split */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E4E1D8] rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E4E1D8]">
        <div className="p-5 sm:p-6">
          <div className="font-mono text-2xl font-semibold text-[#111D19] tabular-nums">
            1,000 mg
          </div>
          <div className="text-xs font-medium text-[#54635D] mt-1">
            Sodium from Atlantic Sea Salt
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="font-mono text-2xl font-semibold text-[#111D19] tabular-nums">
            200 mg
          </div>
          <div className="text-xs font-medium text-[#54635D] mt-1">
            Bioavailable Potassium Citrate
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="font-mono text-2xl font-semibold text-[#111D19] tabular-nums">
            60 mg
          </div>
          <div className="text-xs font-medium text-[#54635D] mt-1">
            Chelated Magnesium Malate
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="font-mono text-2xl font-semibold text-[#0B6B4F] tabular-nums">0 g</div>
          <div className="text-xs font-medium text-[#54635D] mt-1">
            Added Sugar, Dyes, or Fillers
          </div>
        </div>
      </div>
    </section>
  );
}
