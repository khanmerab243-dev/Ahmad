import { useState } from 'react';
import { Heart, MailOpen, Mail } from 'lucide-react';
import { SISTER_LETTER_LINES } from '../config/photos';

interface SecretLetterSectionProps {
  onOpenLetter: () => void;
}

export function SecretLetterSection({ onOpenLetter }: SecretLetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpenLetter();
      }
      return next;
    });
  };

  return (
    <section
      id="letter"
      className="relative overflow-hidden border-t border-[#d8af52]/15 bg-[radial-gradient(ellipse_at_50%_20%,#450713_0%,#1c0207_58%,#0d0104_100%)] px-4 py-24 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-display text-xs tracking-[0.3em] text-[#d8af52]">
          Chapter Five · Sealed With Love
        </p>
        <h2
          className="text-royal-gold mt-3 font-display font-bold tracking-[0.06em]"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', textWrap: 'balance' }}
        >
          A Secret Letter for You
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-lg leading-relaxed text-[#e6d0ac]">
          Tap the golden wax seal to open this envelope and read a special note from your
          sister.
        </p>

        {/* Animated Red Velvet Envelope Stage */}
        <div className="relative mx-auto mt-14 flex max-w-[540px] flex-col items-center">
          {/* Parchment Letter sliding out smoothly above envelope */}
          <div
            className={`relative z-20 w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen
                ? 'mb-10 translate-y-0 opacity-100 scale-100'
                : 'pointer-events-none mb-0 translate-y-6 opacity-0 scale-95'
            }`}
            aria-hidden={!isOpen}
          >
            {isOpen && (
              <article className="relative rounded-sm border-2 border-[#d8af52]/70 bg-[linear-gradient(165deg,#fdf7e8_0%,#f5e9ce_55%,#ebd9b4_100%)] px-7 py-9 text-left text-[#2d0a10] shadow-[0_28px_65px_rgba(0,0,0,0.78),inset_0_0_32px_rgba(166,118,32,0.16)] sm:px-11 sm:py-12">
                {/* Inner decorative double hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[1px] border border-[#b5872b]/40"
                />

                <div className="mb-5 flex items-center justify-between border-b border-[#b5872b]/30 pb-3">
                  <span className="font-display text-[11px] tracking-[0.24em] text-[#7e1123]">
                    Personal Letter · 2027
                  </span>
                  <Heart className="h-4 w-4 fill-[#a3152c] text-[#a3152c]" />
                </div>

                <div className="space-y-4 font-body text-xl leading-[1.7] text-[#350811] sm:text-[22px]">
                  {SISTER_LETTER_LINES.map((line, index) => {
                    if (!line) return null;
                    const isGreeting = index === 0;
                    const isClosing = index >= SISTER_LETTER_LINES.length - 2;
                    return (
                      <p
                        key={index}
                        className={
                          isGreeting
                            ? 'font-display text-lg font-semibold tracking-[0.06em] text-[#6e0b1d] sm:text-xl'
                            : isClosing
                              ? 'italic font-semibold text-[#5a0918]'
                              : ''
                        }
                      >
                        {line}
                      </p>
                    );
                  })}
                </div>
              </article>
            )}
          </div>

          {/* 3D Royal Red Envelope */}
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Fold secret letter back into envelope' : 'Open secret letter envelope'}
            className="perspective-1200 group relative w-full max-w-[440px] focus-visible:outline-[#f6dc8c]"
          >
            {/* Floor shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-full bg-black/70 blur-xl"
            />

            <div className="relative aspect-[16/10] w-full overflow-visible rounded-[4px] border border-[#d8af52]/55 bg-gradient-to-br from-[#8f0e25] via-[#650819] to-[#3c040e] shadow-[0_24px_55px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1">
              {/* Inner gold trim border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-[2px] border border-[#f2d178]/35"
              />

              {/* Diagonal lower envelope fold seams (SVG) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 440 275"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polygon
                  points="0,0 220,148 0,275"
                  fill="rgba(70,5,17,0.42)"
                  stroke="rgba(216,175,82,0.3)"
                  strokeWidth="1"
                />
                <polygon
                  points="440,0 220,148 440,275"
                  fill="rgba(50,4,12,0.52)"
                  stroke="rgba(216,175,82,0.3)"
                  strokeWidth="1"
                />
                <polygon
                  points="0,275 220,136 440,275"
                  fill="rgba(105,10,27,0.55)"
                  stroke="rgba(246,220,140,0.4)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Top Hinged Envelope Flap */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[56%] origin-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
                  zIndex: isOpen ? 5 : 20,
                }}
              >
                <svg
                  viewBox="0 0 440 156"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]"
                >
                  <polygon
                    points="0,0 440,0 220,152"
                    fill="#7d0c20"
                    stroke="#d8af52"
                    strokeWidth="2"
                  />
                  <polygon
                    points="18,6 422,6 220,138"
                    fill="none"
                    stroke="rgba(246,220,140,0.38)"
                    strokeWidth="1"
                  />
                </svg>
              </div>

              {/* Embossed Gold & Crimson Wax Seal */}
              <div
                className={`absolute left-1/2 top-[53%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#fae39f] bg-[radial-gradient(circle_at_35%_30%,#f6dc8c_0%,#c6932f_45%,#6d4a0f_100%)] shadow-[0_6px_22px_rgba(0,0,0,0.65),0_0_24px_rgba(246,220,140,0.35)] transition-all duration-500 sm:h-[72px] sm:w-[72px] ${
                  isOpen
                    ? 'scale-75 opacity-0'
                    : 'group-hover:scale-105 group-hover:shadow-[0_8px_28px_rgba(246,220,140,0.55)]'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#5e3d0a]/55 sm:h-14 sm:w-14">
                  <span className="font-display text-xl font-bold text-[#2b050b] sm:text-2xl">
                    A
                  </span>
                </div>
              </div>
            </div>

            {/* Clean interactive caption below envelope */}
            <div className="mt-7 inline-flex items-center gap-2 border-b border-[#d8af52]/50 pb-1 font-display text-xs tracking-[0.22em] text-[#f6dc8c] transition group-hover:border-[#fff4cc] group-hover:text-[#fff4cc]">
              {isOpen ? (
                <>
                  <MailOpen className="h-4 w-4" />
                  <span>Fold Letter Back</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  <span>Tap to Open Envelope</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
