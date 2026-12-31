import { Sparkles } from 'lucide-react';

interface NewYearSectionProps {
  onLaunchFireworks: () => void;
}

export function NewYearSection({ onLaunchFireworks }: NewYearSectionProps) {
  return (
    <section
      id="new-year"
      className="relative flex min-h-[82vh] items-center overflow-hidden border-t border-[#d8af52]/20 px-4 py-28 sm:px-8 lg:px-12"
    >
      {/* Attached crimson fireworks glitter backdrop (zero humans) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/aistudio/image_a7796f2a.png')`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(44,4,11,0.45)_0%,rgba(16,1,5,0.82)_72%,rgba(10,1,3,0.96)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0b0103] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#100104] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="font-display text-xs tracking-[0.34em] text-[#f2d178] sm:text-sm">
          Chapter Four · A Brand New Horizon
        </p>

        {/* Monumental glowing golden 2027 */}
        <div className="relative my-4 select-none">
          <div
            aria-hidden="true"
            className="animate-glow-pulse pointer-events-none absolute inset-0 mx-auto h-full w-3/4 rounded-full bg-[radial-gradient(circle,rgba(246,220,140,0.28)_0%,rgba(186,20,44,0.18)_50%,transparent_75%)] blur-3xl"
          />
          <h2
            className="font-display text-royal-gold-shimmer relative font-extrabold leading-none tracking-[0.12em] tabular-nums"
            style={{
              fontSize: 'clamp(4.6rem, 15vw, 11rem)',
              filter: 'drop-shadow(0 14px 36px rgba(0, 0, 0, 0.85))',
            }}
          >
            2027
          </h2>
        </div>

        <h3
          className="font-display text-2xl font-semibold tracking-[0.18em] text-[#f9efe0] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          Happy New Year, Muhammad Ahmad Khan
        </h3>

        <div className="mx-auto my-7 flex max-w-md items-center gap-4">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d8af52]" />
          <span className="h-2 w-2 rotate-45 border border-[#f6dc8c] bg-[#690b1d]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d8af52]" />
        </div>

        <p className="mx-auto max-w-2xl font-body text-xl leading-relaxed text-[#f2e2c8] sm:text-[22px]">
          As the sky lights up with crimson and gold, I pray that every single month of
          2027 brings you limitless happiness, remarkable success, unwavering good health,
          and endless blessings. May every door you knock on open to something extraordinary.
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onLaunchFireworks}
            className="gold-button inline-flex min-h-[50px] items-center gap-3 rounded-full px-9 py-3 font-display text-sm font-bold tracking-[0.18em] whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4" />
            <span>Celebrate With Fireworks</span>
          </button>
        </div>
      </div>
    </section>
  );
}
