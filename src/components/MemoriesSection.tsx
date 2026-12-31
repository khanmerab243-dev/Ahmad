import { PHOTO_SLOTS, type PhotoSlotId } from '../config/photos';
import { RoyalPhotoFrame } from './RoyalPhotoFrame';

interface MemoriesSectionProps {
  photos: Record<PhotoSlotId, string | null>;
  onSelectLocalPhoto: (slotId: PhotoSlotId, dataUrl: string) => void;
  onClearPhoto: (slotId: PhotoSlotId) => void;
  onOpenLightbox: (slotId: PhotoSlotId) => void;
}

export function MemoriesSection({
  photos,
  onSelectLocalPhoto,
  onClearPhoto,
  onOpenLightbox,
}: MemoriesSectionProps) {
  const centerPhoto = photos.memory1 ?? '/assets/aistudio/image_0586a273.png';

  return (
    <section
      id="memories"
      className="relative overflow-hidden border-t border-[#d8af52]/15 bg-[radial-gradient(ellipse_at_50%_40%,#4c0815_0%,#1f0207_55%,#0e0104_100%)] px-3 py-24 sm:px-8 lg:px-12"
    >
      {/* Draped warm golden fairy lights arc across the top */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 w-full opacity-75 sm:h-40"
      >
        <path
          d="M-20,24 Q360,130 720,42 T1460,26"
          fill="none"
          stroke="rgba(216,175,82,0.45)"
          strokeWidth="1.5"
        />
        <path
          d="M-20,58 Q300,10 680,108 T1460,64"
          fill="none"
          stroke="rgba(216,175,82,0.28)"
          strokeWidth="1"
        />
        {[80, 190, 310, 440, 580, 720, 860, 1000, 1140, 1270, 1380].map((cx, i) => {
          const cy =
            i < 5
              ? 36 + Math.sin((i / 5) * Math.PI) * 52
              : i === 5
                ? 42
                : 36 + Math.sin(((i - 6) / 4) * Math.PI) * 34;
          return (
            <g key={cx}>
              <circle cx={cx} cy={cy} r="14" fill="rgba(246,220,140,0.16)" />
              <circle cx={cx} cy={cy} r="4.5" fill="#fff4cc" />
            </g>
          );
        })}
      </svg>

      {/* Soft ambient bokeh halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 top-1/3 h-64 w-64 rounded-full bg-[#b11732]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#d8af52]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs tracking-[0.3em] text-[#d8af52]">
            Chapter Two · Golden Gallery
          </p>
          <h2
            className="text-royal-gold mt-3 font-display font-bold tracking-[0.06em]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            Personal Memories
          </h2>
          <p className="mt-4 font-body text-lg leading-relaxed text-[#e6d0ac]">
            Five cherished golden frames celebrating Muhammad Ahmad Khan’s precious
            moments. Click any photograph to view it full screen.
          </p>
        </div>

        {/* ALWAYS 3-Column Collage: 2 pics Left | Dark Blue Centerpiece MID | 2 pics Right */}
        <div className="mt-14 grid grid-cols-12 items-center gap-2 sm:mt-16 sm:gap-5 lg:gap-6">
          {/* Left 2 angled photos */}
          <div className="col-span-3 flex flex-col items-end gap-3 sm:gap-7">
            <RoyalPhotoFrame
              slotId="memory2"
              title={PHOTO_SLOTS.memory2.title}
              subtitle={PHOTO_SLOTS.memory2.subtitle}
              imageUrl={photos.memory2}
              variant="polaroid"
              compact
              objectPosition={PHOTO_SLOTS.memory2.objectPosition}
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="w-full max-w-[235px] -rotate-3 transition-transform duration-300 hover:rotate-0 sm:-rotate-6"
            />
            <RoyalPhotoFrame
              slotId="memory3"
              title={PHOTO_SLOTS.memory3.title}
              subtitle={PHOTO_SLOTS.memory3.subtitle}
              imageUrl={photos.memory3}
              variant="polaroid"
              compact
              objectPosition={PHOTO_SLOTS.memory3.objectPosition}
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="w-full max-w-[225px] rotate-2 transition-transform duration-300 hover:rotate-0 sm:rotate-3"
            />
          </div>

          {/* EXACT MIDDLE: Grand Braided-Gold Circular Centerpiece — DARK BLUE SUIT */}
          <div className="relative col-span-6 flex flex-col items-center">
            <div
              aria-hidden="true"
              className="animate-glow-pulse pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(246,220,140,0.26)_0%,rgba(140,14,36,0.22)_50%,transparent_75%)] blur-2xl sm:inset-4"
            />
            <RoyalPhotoFrame
              slotId="memory1"
              title={PHOTO_SLOTS.memory1.title}
              subtitle={PHOTO_SLOTS.memory1.subtitle}
              imageUrl={centerPhoto}
              variant="circle"
              objectPosition="50% 42%"
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="relative z-10 w-full max-w-[220px] sm:max-w-[330px] lg:max-w-[390px]"
            />
            <p className="mt-4 text-center font-display text-[10px] tracking-[0.2em] text-[#f2d178]/90 sm:mt-5 sm:text-xs sm:tracking-[0.28em]">
              A Lifetime of Pride &amp; Brotherhood
            </p>
          </div>

          {/* Right 2 angled photos */}
          <div className="col-span-3 flex flex-col items-start gap-3 sm:gap-7">
            <RoyalPhotoFrame
              slotId="memory4"
              title={PHOTO_SLOTS.memory4.title}
              subtitle={PHOTO_SLOTS.memory4.subtitle}
              imageUrl={photos.memory4}
              variant="polaroid"
              compact
              objectPosition={PHOTO_SLOTS.memory4.objectPosition}
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="w-full max-w-[235px] rotate-3 transition-transform duration-300 hover:rotate-0 sm:rotate-6"
            />
            <RoyalPhotoFrame
              slotId="memory5"
              title={PHOTO_SLOTS.memory5.title}
              subtitle={PHOTO_SLOTS.memory5.subtitle}
              imageUrl={photos.memory5}
              variant="polaroid"
              compact
              objectPosition={PHOTO_SLOTS.memory5.objectPosition}
              onSelectLocalPhoto={onSelectLocalPhoto}
              onClearPhoto={onClearPhoto}
              onOpenLightbox={onOpenLightbox}
              className="w-full max-w-[225px] -rotate-2 transition-transform duration-300 hover:rotate-0 sm:-rotate-3"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
