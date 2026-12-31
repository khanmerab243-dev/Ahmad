import { useRef, type ChangeEvent } from 'react';
import { Crown, ImagePlus, Trash2 } from 'lucide-react';
import type { PhotoSlotId } from '../config/photos';

interface RoyalPhotoFrameProps {
  slotId: PhotoSlotId;
  title: string;
  subtitle?: string;
  imageUrl: string | null;
  variant?: 'portrait' | 'circle' | 'polaroid' | 'landscape';
  className?: string;
  onSelectLocalPhoto: (slotId: PhotoSlotId, dataUrl: string) => void;
  onClearPhoto: (slotId: PhotoSlotId) => void;
  onOpenLightbox?: (slotId: PhotoSlotId) => void;
  compact?: boolean;
  objectPosition?: string;
}

export function RoyalPhotoFrame({
  slotId,
  title,
  subtitle,
  imageUrl,
  variant = 'portrait',
  className = '',
  onSelectLocalPhoto,
  onClearPhoto,
  onOpenLightbox,
  compact = false,
  objectPosition = '50% 25%',
}: RoyalPhotoFrameProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelectLocalPhoto(slotId, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFrameClick = () => {
    if (imageUrl && onOpenLightbox) {
      onOpenLightbox(slotId);
    } else {
      triggerUpload();
    }
  };

  const isCircle = variant === 'circle';
  const isPolaroid = variant === 'polaroid';
  const isLandscape = variant === 'landscape';

  const aspectClass = isCircle
    ? 'aspect-square'
    : isLandscape
      ? 'aspect-[4/3]'
      : 'aspect-[3/4]';

  return (
    <div
      className={`group relative select-none ${className}`}
      data-photo-slot={slotId}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Upload photograph for ${title}`}
      />

      {/* Outer metallic frame */}
      <div
        className={`relative p-[3px] shadow-[0_22px_55px_rgba(0,0,0,0.72)] transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
          isCircle
            ? 'rounded-full braided-gold-ring p-[10px]'
            : isPolaroid
              ? 'rounded-sm gold-frame-surface p-[3px]'
              : 'rounded-sm gold-frame-surface'
        }`}
      >
        <div
          className={`relative overflow-hidden ${
            isCircle
              ? 'rounded-full bg-[#1a0207]'
              : isPolaroid
                ? 'rounded-[1px] bg-[#1e0308] p-1 pb-2 sm:p-2.5 sm:pb-4'
                : 'rounded-[1px] bg-[#1a0207] p-2'
          }`}
        >
          {/* Inner clickable photo surface */}
          <button
            type="button"
            onClick={handleFrameClick}
            aria-label={imageUrl ? `View ${title} photograph` : `Add photograph for ${title}`}
            className={`relative block w-full overflow-hidden text-center transition-colors duration-200 ${aspectClass} ${
              isCircle
                ? 'rounded-full border border-[#d8af52]/60'
                : 'rounded-[1px] border border-[#d8af52]/45'
            } ${
              imageUrl
                ? 'bg-[#120105]'
                : 'bg-[radial-gradient(circle_at_50%_30%,#520a18_0%,#240309_62%,#120104_100%)] hover:bg-[radial-gradient(circle_at_50%_30%,#680d1f_0%,#2b040b_62%,#140105_100%)]'
            }`}
          >
            {imageUrl ? (
              <>
                <img
                  src={imageUrl}
                  alt={title}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120104]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </>
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-5">
                {/* Delicate inner double-mat hairline */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-2.5 border border-[#d8af52]/25 ${
                    isCircle ? 'rounded-full' : 'rounded-[1px]'
                  }`}
                />

                {/* Corner filigree accents for rectangular frames */}
                {!isCircle && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1.5 top-1.5 h-3.5 w-3.5 border-l-2 border-t-2 border-[#f2d178]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-1.5 top-1.5 h-3.5 w-3.5 border-r-2 border-t-2 border-[#f2d178]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#f2d178]/70"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#f2d178]/70"
                    />
                  </>
                )}

                {/* Subtle royal emblem */}
                <div
                  className={`mb-2.5 flex items-center justify-center rounded-full border border-[#d8af52]/40 bg-[#2e050d]/80 text-[#f6dc8c] shadow-[0_0_24px_rgba(216,175,82,0.18)] ${
                    compact ? 'h-10 w-10' : 'h-14 w-14'
                  }`}
                >
                  <Crown className={compact ? 'h-4 w-4' : 'h-6 w-6'} strokeWidth={1.5} />
                </div>

                <p
                  className={`font-display tracking-[0.14em] text-[#f6dc8c] ${
                    compact ? 'text-[10px]' : 'text-xs'
                  }`}
                >
                  {title}
                </p>

                {subtitle && !compact && (
                  <p className="mt-1 font-body text-sm italic text-[#dfc9a4]/90">
                    {subtitle}
                  </p>
                )}

                <span
                  className={`mt-3 inline-flex items-center gap-1.5 border-b border-[#d8af52]/45 pb-0.5 font-body text-xs tracking-wide text-[#f2d178]/90 transition-colors group-hover:border-[#fff4cc] group-hover:text-[#fff4cc]`}
                >
                  <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Reserved Photo Frame</span>
                </span>
              </div>
            )}
          </button>

          {/* Polaroid bottom caption */}
          {isPolaroid && (
            <div className="mt-1.5 text-center sm:mt-2.5">
              <p className="font-display text-[8px] tracking-[0.08em] text-[#f6dc8c] sm:text-[11px] sm:tracking-[0.16em]">
                {title}
              </p>
              {subtitle && (
                <p className="hidden font-body text-xs italic text-[#dfc9a4]/80 sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {/* Replace / remove quick controls when a local photo is loaded */}
          {imageUrl && (
            <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerUpload();
                }}
                aria-label={`Replace ${title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d8af52]/60 bg-[#1c0207]/90 text-[#f6dc8c] transition hover:bg-[#3f0712]"
              >
                <ImagePlus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearPhoto(slotId);
                }}
                aria-label={`Remove ${title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d8af52]/60 bg-[#1c0207]/90 text-[#f6dc8c] transition hover:bg-[#6b0d1e]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
