import { useState } from 'react';
import { Gift, Sparkles, RotateCcw, Heart } from 'lucide-react';
import { GIFT_DETAILS, PHOTO_SLOTS, type PhotoSlotId } from '../config/photos';
import { RoyalPhotoFrame } from './RoyalPhotoFrame';

interface GiftBoxesSectionProps {
  gift1Url: string | null;
  gift2Url: string | null;
  onSelectLocalPhoto: (slotId: PhotoSlotId, dataUrl: string) => void;
  onClearPhoto: (slotId: PhotoSlotId) => void;
  onOpenLightbox: (slotId: PhotoSlotId) => void;
  onGiftOpen: (giftNumber: 1 | 2 | 3) => void;
}

type GiftKey = 'gift1' | 'gift2' | 'gift3';

interface FloatingPrayer {
  id: number;
  text: string;
}

interface VelvetGiftBoxProps {
  giftKey: GiftKey;
  label: string;
  title: string;
  isOpen: boolean;
  floatingPrayer: FloatingPrayer | null;
  onToggle: () => void;
}

function VelvetGiftBox({
  label,
  title,
  isOpen,
  floatingPrayer,
  onToggle,
}: VelvetGiftBoxProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? `Close ${title}` : `Open ${title}`}
      className="group relative flex w-full flex-col items-center focus-visible:outline-[#f6dc8c]"
    >
      {/* Glowing golden prayer ribbon rising out of the box when pressed */}
      {floatingPrayer && (
        <div
          key={floatingPrayer.id}
          aria-live="polite"
          className="animate-prayer-float pointer-events-none absolute -top-2 left-1/2 z-40 w-[180px] rounded-md border border-[#f6dc8c]/80 bg-[linear-gradient(160deg,#3d0611_0%,#1c0207_100%)] px-3 py-2 text-center shadow-[0_12px_32px_rgba(216,175,82,0.38)] sm:w-[230px] sm:px-4 sm:py-2.5"
        >
          <p className="font-display text-[9px] tracking-[0.22em] text-[#f6dc8c]">
            Dua for Ahmad
          </p>
          <p className="mt-1 font-body text-xs italic leading-snug text-[#fff4d8] sm:text-sm">
            “{floatingPrayer.text}”
          </p>
        </div>
      )}

      {/* Warm radiant floor reflection */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-10 h-12 w-24 rounded-full blur-xl transition-all duration-700 sm:bottom-12 sm:h-16 sm:w-44 sm:blur-2xl ${
          isOpen
            ? 'scale-125 bg-[#f6dc8c]/45'
            : 'bg-[#9b1228]/55 group-hover:scale-110 group-hover:bg-[#d8af52]/35'
        }`}
      />

      {/* Interactive 3D gift box stage (scales gracefully so all 3 stay in 1 row) */}
      <div className="perspective-1200 relative flex h-36 w-full max-w-[120px] items-end justify-center sm:h-52 sm:max-w-[190px] lg:h-60 lg:max-w-[224px]">
        <div className="preserve-3d relative flex h-60 w-56 shrink-0 origin-bottom scale-[0.52] items-end justify-center sm:scale-[0.82] lg:scale-100">
          {/* Golden light rays erupting from inside when opened */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-20 left-1/2 h-40 w-44 -translate-x-1/2 transition-all duration-700 ${
              isOpen ? 'animate-rays opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            style={{
              background:
                'conic-gradient(from 180deg at 50% 100%, transparent 0deg, rgba(255,244,204,0.08) 12deg, rgba(246,220,140,0.45) 28deg, rgba(255,244,204,0.05) 45deg, rgba(246,220,140,0.5) 60deg, transparent 78deg)',
              filter: 'blur(4px)',
            }}
          />

          {/* Box Lid + Gold Satin Bow */}
          <div
            className="preserve-3d absolute bottom-[130px] z-20 flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin: '50% 100%',
              transform: isOpen
                ? 'translateY(-48px) translateX(-10px) rotate(-24deg) scale(0.95)'
                : 'translateY(0px) rotate(0deg)',
            }}
          >
            {/* Sculpted Metallic Gold Bow */}
            <div className="relative z-20 -mb-2 flex items-end justify-center">
              <div className="h-9 w-12 -rotate-[24deg] rounded-full border-4 border-[#f8e29b] bg-gradient-to-br from-[#fff5cc] via-[#d8af52] to-[#875c14] shadow-[0_6px_14px_rgba(0,0,0,0.45)]" />
              <div className="z-10 -mx-3 mb-1 h-7 w-7 rounded-full border border-[#fff5cc]/70 bg-gradient-to-b from-[#fff2be] via-[#d8af52] to-[#8d6116] shadow-[0_4px_10px_rgba(0,0,0,0.5)]" />
              <div className="h-9 w-12 rotate-[24deg] rounded-full border-4 border-[#f8e29b] bg-gradient-to-bl from-[#fff5cc] via-[#d8af52] to-[#875c14] shadow-[0_6px_14px_rgba(0,0,0,0.45)]" />
            </div>

            {/* Lid box body */}
            <div className="relative h-9 w-52 overflow-hidden rounded-[3px] border border-[#f6dc8c]/35 bg-gradient-to-b from-[#b2132e] via-[#800c20] to-[#520614] shadow-[0_12px_26px_rgba(0,0,0,0.65)]">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-b from-white/15 to-transparent" />
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#9e7220] via-[#fae39f] to-[#9b6e1d] shadow-[inset_0_0_8px_rgba(255,250,224,0.45)]" />
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f2d178]/50" />
            </div>
          </div>

          {/* Lower Velvet Box Base */}
          <div
            className={`relative z-10 h-[134px] w-48 overflow-hidden rounded-b-[4px] border border-[#f6dc8c]/25 bg-gradient-to-br from-[#9e1028] via-[#6e081a] to-[#39030d] shadow-[0_24px_45px_rgba(0,0,0,0.75)] transition-transform duration-500 ${
              isOpen ? 'scale-[1.02]' : 'group-hover:scale-[1.03]'
            }`}
          >
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-14 transition-opacity duration-500 ${
                isOpen ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,248,214,0.95) 0%, rgba(246,220,140,0.5) 40%, transparent 100%)',
              }}
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/35 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-black/45 to-transparent" />
            <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#9e7220] via-[#fae39f] to-[#9b6e1d] shadow-[0_0_16px_rgba(0,0,0,0.35)]" />
            <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-b from-[#fae39f] via-[#d8af52] to-[#95691a] shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff5cc]/75 bg-gradient-to-br from-[#520816] to-[#230208] text-[#f6dc8c] shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
              {isOpen ? (
                <Sparkles className="h-4 w-4 text-[#fff4cc]" />
              ) : (
                <Gift className="h-4 w-4" strokeWidth={1.7} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Label beneath box */}
      <div className="mt-3 text-center sm:mt-5">
        <p className="font-display text-[10px] tracking-[0.2em] text-[#d8af52] sm:text-xs sm:tracking-[0.26em]">
          {label}
        </p>
        <h3 className="mt-1 font-display text-xs font-semibold leading-snug tracking-[0.04em] text-[#f9efe0] transition-colors group-hover:text-[#f6dc8c] sm:text-base lg:text-lg lg:tracking-[0.06em]">
          {title}
        </h3>
        <span className="mt-1.5 inline-block border-b border-[#d8af52]/40 pb-0.5 font-body text-xs italic text-[#e5cfa9] transition-colors group-hover:border-[#f6dc8c] group-hover:text-[#fff4cc] sm:mt-2 sm:text-sm">
          {isOpen ? 'Close' : 'Tap for prayers'}
        </span>
      </div>
    </button>
  );
}

function PrayerList({
  prayers,
  activeIndex,
  onNextPrayer,
}: {
  prayers: string[];
  activeIndex: number;
  onNextPrayer: () => void;
}) {
  const currentPrayer = prayers[activeIndex % prayers.length];

  return (
    <div className="mt-5 rounded-sm border border-[#d8af52]/35 bg-[#2a040c]/85 p-4 text-center">
      <div className="flex items-center justify-center gap-1.5 text-[#f6dc8c]">
        <Heart className="h-3.5 w-3.5 fill-[#dc2638] text-[#ff5a69]" />
        <span className="font-display text-[10px] tracking-[0.24em]">
          Prayer {((activeIndex % prayers.length) + 1)} of {prayers.length}
        </span>
      </div>
      <p
        key={activeIndex}
        className="animate-fade-rise mt-2.5 font-body text-[17px] italic leading-relaxed text-[#fff2d6]"
      >
        “{currentPrayer}”
      </p>
      <button
        type="button"
        onClick={onNextPrayer}
        className="mt-3.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#d8af52]/55 bg-[#440714] px-4 py-1 font-display text-[10px] tracking-[0.18em] text-[#f6dc8c] transition hover:border-[#f6dc8c] hover:bg-[#5c0b1c]"
      >
        <Sparkles className="h-3 w-3" />
        <span>Next Prayer</span>
      </button>
    </div>
  );
}

export function GiftBoxesSection({
  gift1Url,
  gift2Url,
  onSelectLocalPhoto,
  onClearPhoto,
  onOpenLightbox,
  onGiftOpen,
}: GiftBoxesSectionProps) {
  const [openGifts, setOpenGifts] = useState<Record<GiftKey, boolean>>({
    gift1: false,
    gift2: false,
    gift3: false,
  });
  const [prayerIndex, setPrayerIndex] = useState<Record<GiftKey, number>>({
    gift1: 0,
    gift2: 0,
    gift3: 0,
  });
  const [floatingPrayers, setFloatingPrayers] = useState<
    Record<GiftKey, FloatingPrayer | null>
  >({
    gift1: null,
    gift2: null,
    gift3: null,
  });

  const emitFloatingPrayer = (key: GiftKey, idx: number) => {
    const list = GIFT_DETAILS[key].prayers;
    const text = list[idx % list.length];
    const stamp = Date.now() + idx;
    setFloatingPrayers((prev) => ({ ...prev, [key]: { id: stamp, text } }));
    window.setTimeout(() => {
      setFloatingPrayers((prev) =>
        prev[key]?.id === stamp ? { ...prev, [key]: null } : prev,
      );
    }, 3700);
  };

  const toggleGift = (key: GiftKey, giftNum: 1 | 2 | 3) => {
    setOpenGifts((prev) => {
      const nextOpen = !prev[key];
      if (nextOpen) {
        onGiftOpen(giftNum);
        emitFloatingPrayer(key, prayerIndex[key]);
      } else {
        setFloatingPrayers((fp) => ({ ...fp, [key]: null }));
      }
      return { ...prev, [key]: nextOpen };
    });
  };

  const nextPrayerForGift = (key: GiftKey, giftNum: 1 | 2 | 3) => {
    const nextIdx = (prayerIndex[key] + 1) % GIFT_DETAILS[key].prayers.length;
    setPrayerIndex((prev) => ({ ...prev, [key]: nextIdx }));
    emitFloatingPrayer(key, nextIdx);
    onGiftOpen(giftNum === 3 ? 3 : 1);
  };

  const openAll = () => {
    const anyClosed = !openGifts.gift1 || !openGifts.gift2 || !openGifts.gift3;
    if (anyClosed) {
      setOpenGifts({ gift1: true, gift2: true, gift3: true });
      emitFloatingPrayer('gift1', prayerIndex.gift1);
      window.setTimeout(() => emitFloatingPrayer('gift2', prayerIndex.gift2), 280);
      window.setTimeout(() => emitFloatingPrayer('gift3', prayerIndex.gift3), 560);
      onGiftOpen(3);
    } else {
      setOpenGifts({ gift1: false, gift2: false, gift3: false });
      setFloatingPrayers({ gift1: null, gift2: null, gift3: null });
    }
  };

  const anyOpen = openGifts.gift1 || openGifts.gift2 || openGifts.gift3;

  return (
    <section
      id="gifts"
      className="relative overflow-hidden border-t border-[#d8af52]/15 bg-[radial-gradient(ellipse_at_50%_0%,#420712_0%,#1c0207_55%,#100104_100%)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs tracking-[0.3em] text-[#d8af52]">
            Chapter One · Three Treasures
          </p>
          <h2
            className="text-royal-gold mt-3 font-display font-bold tracking-[0.06em]"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', textWrap: 'balance' }}
          >
            Three Magical Gift Boxes
          </h2>
          <p className="mt-4 font-body text-lg leading-relaxed text-[#e6d0ac]">
            Tap any crimson velvet gift box to lift the lid and let heartfelt prayers rise
            out for Muhammad Ahmad Khan.
          </p>

          <button
            type="button"
            onClick={openAll}
            className="mt-6 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#d8af52]/45 bg-[#2e050d]/80 px-5 py-2 font-body text-sm tracking-wide text-[#f6dc8c] transition hover:border-[#f6dc8c] hover:bg-[#490816]"
          >
            {anyOpen && openGifts.gift1 && openGifts.gift2 && openGifts.gift3 ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Wrap All Gifts Again</span>
              </>
            ) : (
              <>
                <Gift className="h-3.5 w-3.5" />
                <span>Open All Three Gifts</span>
              </>
            )}
          </button>
        </div>

        {/* All 3 Gift Boxes aligned in ONE horizontal row on every screen size */}
        <div className="mt-20 grid grid-cols-3 items-start gap-2 sm:mt-24 sm:gap-6 lg:gap-8">
          <VelvetGiftBox
            giftKey="gift1"
            label={GIFT_DETAILS.gift1.number}
            title={GIFT_DETAILS.gift1.title}
            isOpen={openGifts.gift1}
            floatingPrayer={floatingPrayers.gift1}
            onToggle={() => toggleGift('gift1', 1)}
          />
          <VelvetGiftBox
            giftKey="gift2"
            label={GIFT_DETAILS.gift2.number}
            title={GIFT_DETAILS.gift2.title}
            isOpen={openGifts.gift2}
            floatingPrayer={floatingPrayers.gift2}
            onToggle={() => toggleGift('gift2', 2)}
          />
          <VelvetGiftBox
            giftKey="gift3"
            label={GIFT_DETAILS.gift3.number}
            title={GIFT_DETAILS.gift3.title}
            isOpen={openGifts.gift3}
            floatingPrayer={floatingPrayers.gift3}
            onToggle={() => toggleGift('gift3', 3)}
          />
        </div>

        {/* Opened surprise panels with photos, wishes & rotating prayers */}
        {anyOpen && (
          <div
            className={`mt-10 grid gap-6 ${
              [openGifts.gift1, openGifts.gift2, openGifts.gift3].filter(Boolean).length === 1
                ? 'mx-auto max-w-md grid-cols-1'
                : [openGifts.gift1, openGifts.gift2, openGifts.gift3].filter(Boolean).length === 2
                  ? 'mx-auto max-w-3xl grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {openGifts.gift1 && (
              <div className="animate-fade-rise velvet-panel w-full rounded-sm border border-[#d8af52]/40 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                <p className="mb-3 text-center font-display text-[11px] tracking-[0.26em] text-[#d8af52]">
                  {GIFT_DETAILS.gift1.number}
                </p>
                <RoyalPhotoFrame
                  slotId="gift1Photo"
                  title="Birthday Keepsake"
                  subtitle="Gift One Portrait"
                  imageUrl={gift1Url}
                  variant="portrait"
                  compact
                  objectPosition={PHOTO_SLOTS.gift1Photo.objectPosition}
                  onSelectLocalPhoto={onSelectLocalPhoto}
                  onClearPhoto={onClearPhoto}
                  onOpenLightbox={onOpenLightbox}
                  className="mx-auto max-w-[230px]"
                />
                <h4 className="mt-5 text-center font-display text-base font-semibold tracking-[0.1em] text-[#f6dc8c]">
                  Birthday Prayers for Ahmad
                </h4>
                <PrayerList
                  prayers={GIFT_DETAILS.gift1.prayers}
                  activeIndex={prayerIndex.gift1}
                  onNextPrayer={() => nextPrayerForGift('gift1', 1)}
                />
              </div>
            )}

            {openGifts.gift2 && (
              <div className="animate-fade-rise velvet-panel w-full rounded-sm border border-[#d8af52]/40 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                <p className="mb-3 text-center font-display text-[11px] tracking-[0.26em] text-[#d8af52]">
                  {GIFT_DETAILS.gift2.number}
                </p>
                <RoyalPhotoFrame
                  slotId="gift2Photo"
                  title="Sister’s Favorite"
                  subtitle="Gift Two Portrait"
                  imageUrl={gift2Url}
                  variant="portrait"
                  compact
                  objectPosition={PHOTO_SLOTS.gift2Photo.objectPosition}
                  onSelectLocalPhoto={onSelectLocalPhoto}
                  onClearPhoto={onClearPhoto}
                  onOpenLightbox={onOpenLightbox}
                  className="mx-auto max-w-[230px]"
                />
                <h4 className="mt-5 text-center font-display text-base font-semibold tracking-[0.1em] text-[#f6dc8c]">
                  A Sister’s Heartfelt Duas
                </h4>
                <PrayerList
                  prayers={GIFT_DETAILS.gift2.prayers}
                  activeIndex={prayerIndex.gift2}
                  onNextPrayer={() => nextPrayerForGift('gift2', 2)}
                />
              </div>
            )}

            {openGifts.gift3 && (
              <div className="animate-fade-rise velvet-panel relative w-full overflow-hidden rounded-sm border border-[#f6dc8c]/55 p-6 shadow-[0_18px_50px_rgba(216,175,82,0.18)]">
                <p className="mb-3 text-center font-display text-[11px] tracking-[0.26em] text-[#f2d178]">
                  {GIFT_DETAILS.gift3.number}
                </p>
                <div className="relative mx-auto overflow-hidden rounded-sm border border-[#d8af52]/45 bg-[#1b0206]">
                  <img
                    src="/assets/aistudio/image_944222f4.png"
                    alt="Glowing red velvet gift box with golden bow"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f0207]/75 via-transparent to-transparent"
                  />
                </div>
                <h4 className="mt-5 text-center font-display text-base font-semibold tracking-[0.1em] text-[#f6dc8c]">
                  Prayers for a Blessed 2027
                </h4>
                <PrayerList
                  prayers={GIFT_DETAILS.gift3.prayers}
                  activeIndex={prayerIndex.gift3}
                  onNextPrayer={() => nextPrayerForGift('gift3', 3)}
                />
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => onGiftOpen(3)}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#f6dc8c]/65 bg-[#4e0817] px-5 py-1.5 font-display text-xs tracking-[0.16em] text-[#fff4cc] transition hover:bg-[#6b0d20]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Launch Golden Fireworks</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
