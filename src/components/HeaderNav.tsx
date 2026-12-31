import { Volume2, VolumeX } from 'lucide-react';

interface HeaderNavProps {
  visible: boolean;
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: '#gifts', label: 'Gifts' },
  { href: '#memories', label: 'Memories' },
  { href: '#cake', label: 'Cake' },
  { href: '#new-year', label: '2027' },
  { href: '#letter', label: 'Letter' },
];

export function HeaderNav({ visible, isPlayingMusic, onToggleMusic }: HeaderNavProps) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-out ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="border-b border-[#d8af52]/20 bg-[#140105]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#welcome"
            className="font-display text-sm font-semibold tracking-[0.14em] text-royal-gold whitespace-nowrap shrink-0 sm:text-base"
          >
            Muhammad Ahmad Khan
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary celebration sections"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-body text-[15px] tracking-wide text-[#f0dec2]/85 transition-colors duration-200 hover:text-[#fff4cc] whitespace-nowrap shrink-0 after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#f6dc8c] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (Music toggle) */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isPlayingMusic}
            aria-label={isPlayingMusic ? 'Pause background music' : 'Play background music'}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#d8af52]/55 bg-[#2e050d]/85 px-4 py-1.5 font-body text-sm tracking-wide text-[#f6dc8c] transition-all duration-200 hover:border-[#f6dc8c] hover:bg-[#490816] whitespace-nowrap shrink-0"
          >
            {isPlayingMusic ? (
              <Volume2 className="h-4 w-4 text-[#f6dc8c]" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#d8af52]" />
            )}
            <span className="hidden sm:inline">
              {isPlayingMusic ? 'Pause Music' : 'Play Music'}
            </span>
            <span className="sm:hidden">{isPlayingMusic ? 'Pause' : 'Music'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
