import { Crown, ChevronDown, Heart, Volume2, VolumeX } from 'lucide-react';
import { PHOTO_SLOTS, type PhotoSlotId } from '../config/photos';
import { RoyalPhotoFrame } from './RoyalPhotoFrame';

interface WelcomeSectionProps {
  hasEntered: boolean;
  isPlayingMusic: boolean;
  portraitUrl: string | null;
  onEnter: () => void;
  onToggleMusic: () => void;
  onSelectLocalPhoto: (slotId: PhotoSlotId, dataUrl: string) => void;
  onClearPhoto: (slotId: PhotoSlotId) => void;
  onOpenLightbox: (slotId: PhotoSlotId) => void;
}

export function WelcomeSection({
  hasEntered,
  isPlayingMusic,
  portraitUrl,
  onEnter,
  onToggleMusic,
  onSelectLocalPhoto,
  onClearPhoto,
  onOpenLightbox,
}: WelcomeSectionProps) {
  return (
    <section
      id="welcome"
      className="relative flex min-h-screen w-full items-center overflow-hidden px-4 py-14 sm:px-8 lg:px-12"
    >
      {/* Royal crimson fireworks & glitter backdrop (attached asset, zero humans) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/assets/aistudio/image_a7796f2a.png')`,
        }}
      />

      {/* Cinematic deep wine vignette scrim for crisp gold readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(54,4,13,0.48)_0%,rgba(22,2,6,0.78)_62%,rgba(11,1,3,0.96)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0e0104] via-[#0e0104]/75 to-transparent"
      />

      {/* Subtle corner royal border lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-sm border border-[#d8af52]/20 sm:inset-6"
      />

      {/* Quick music button visible before header slides in */}
      {!hasEntered && (
        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={isPlayingMusic}
          aria-label={isPlayingMusic ? 'Pause background music' : 'Play background music'}
          className="absolute right-6 top-6 z-30 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#d8af52]/50 bg-[#1a0207]/75 px-4 py-2 font-body text-sm text-[#f6dc8c] backdrop-blur-sm transition hover:border-[#f6dc8c] hover:bg-[#3a0510]/85 whitespace-nowrap shrink-0 sm:right-9 sm:top-9"
        >
          {isPlayingMusic ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          <span>{isPlayingMusic ? 'Pause Music' : 'Play Music'}</span>
        </button>
      )}

      {/* Main balanced royal split */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 pt-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Regal typography & primary button */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <div className="mb-5 flex items-center gap-3 text-[#f6dc8c]">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#d8af52]" />
            <Crown className="h-5 w-5" strokeWidth={1.6} />
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#d8af52] lg:hidden" />
            <span className="font-display text-xs tracking-[0.28em] text-[#f2d178] sm:text-sm">
              The Most Special Day
            </span>
          </div>

          <h1
            className="font-display text-royal-gold-shimmer font-bold leading-[1.08] tracking-[0.06em]"
            style={{
              fontSize: 'clamp(2.4rem, 5.4vw, 4.65rem)',
              textWrap: 'balance',
              filter: 'drop-shadow(0 8px 26px rgba(0, 0, 0, 0.72))',
            }}
          >
            Muhammad Ahmad Khan
          </h1>

          {/* Elegant gold divider with celebration lines */}
          <div className="my-6 flex w-full max-w-lg items-center gap-4">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d8af52]/80 to-[#d8af52]/80 lg:from-[#d8af52]/80" />
            <span className="h-2 w-2 rotate-45 border border-[#f6dc8c] bg-[#690b1d]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d8af52]/80 to-[#d8af52]/80" />
          </div>

          <div className="space-y-2">
            <p className="font-display text-xl font-semibold tracking-[0.2em] text-[#f9efe0] sm:text-2xl lg:text-[26px]">
              Happy Birthday
            </p>
            <p className="font-display text-lg font-medium tracking-[0.22em] text-[#f6dc8c] sm:text-xl lg:text-[22px]">
              Happy New Year 2027
            </p>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 font-body text-lg italic tracking-wide text-[#e8d2ad] sm:text-xl">
            <span>From His Loving Sister</span>
            <Heart className="h-4 w-4 fill-[#dc2638] text-[#ff5a69]" />
          </p>

          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <button
              type="button"
              onClick={onEnter}
              className="gold-button inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-9 py-3.5 font-display text-sm font-bold tracking-[0.2em] whitespace-nowrap shrink-0 sm:px-11 sm:text-[15px]"
            >
              <span>Enter My Surprise</span>
              <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Right: Reserved ornate golden portrait frame */}
        <div className="flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[365px]">
            {/* Warm golden halo behind portrait frame */}
            <div
              aria-hidden="true"
              className="animate-glow-pulse pointer-events-none absolute -inset-7 rounded-full bg-[radial-gradient(circle,rgba(216,175,82,0.28)_0%,rgba(148,18,40,0.18)_45%,transparent_72%)] blur-2xl"
            />
            <RoyalPhotoFrame
              slotId="welcomePortrait"
              title="Royal Portrait"
              subtitle="Muhammad Ahmad Khan"
              imageUrl={portraitUrl}
              variant="portrait"
              objectPosition={PHOTO_SLOTS.welcomePortrait.objectPosition}
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="relative z-10"
            />
            <p className="mt-4 text-center font-body text-sm italic text-[#e3caa0]/85">
              Muhammad Ahmad Khan · Royal Portrait
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
