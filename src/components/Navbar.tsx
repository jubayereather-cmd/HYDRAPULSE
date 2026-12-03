import { useState } from 'react';
import { X } from 'lucide-react';

interface NavbarProps {
  selectedPouches: number;
  onOrderClick: () => void;
}

export function Navbar({ selectedPouches, onOrderClick }: NavbarProps) {
  const [showPromo, setShowPromo] = useState(true);

  return (
    <div className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4E1D8]">
      {showPromo && (
        <div className="bg-[#111D19] text-[#FAF9F6] text-xs py-2 px-4 flex items-center justify-center relative">
          <p className="text-center pr-6 truncate">
            Free US &amp; Canada Express Shipping on Orders $45+{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#7CA997]">
              ·
            </span>{' '}
            30-Day Empty-Pouch Guarantee
          </p>
          <button
            type="button"
            onClick={() => setShowPromo(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-[#A7B5AE] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-display text-xl font-bold tracking-tight text-[#111D19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6B4F]"
        >
          HydraPulse
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475650]"
        >
          <a
            href="#flavors"
            className="hover:text-[#111D19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Flavors
          </a>
          <a
            href="#ingredients"
            className="hover:text-[#111D19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ingredients
          </a>
          <a
            href="#compare"
            className="hover:text-[#111D19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Compare
          </a>
          <a
            href="#reviews"
            className="hover:text-[#111D19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOrderClick}
            className="bg-[#0B6B4F] hover:bg-[#08553E] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6B4F]"
          >
            Build Bundle ({selectedPouches})
          </button>
        </div>
      </header>
    </div>
  );
}
