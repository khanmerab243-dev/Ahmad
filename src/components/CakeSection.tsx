import { useState } from 'react';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';

interface CakeSectionProps {
  onMakeWish: () => void;
}

const CANDLE_POSITIONS = [174, 200, 226, 250, 274, 300, 326];

export function CakeSection({ onMakeWish }: CakeSectionProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    CANDLE_POSITIONS.map(() => true),
  );
  const [wishMade, setWishMade] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [isBlowing, setIsBlowing] = useState(false);

  const anyLit = litCandles.some(Boolean);

  const handleMakeWish = () => {
    if (isBlowing || !anyLit) return;
    setIsBlowing(true);
    onMakeWish();

    // Extinguish candles gracefully one by one from center outward
    const order = [3, 2, 4, 1, 5, 0, 6];
    order.forEach((idx, step) => {
      window.setTimeout(() => {
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = false;
          return next;
        });
      }, step * 110);
    });

    window.setTimeout(() => {
      setShowSmoke(true);
      setWishMade(true);
      setIsBlowing(false);
    }, order.length * 110 + 80);
  };

  const handleRelight = () => {
    setShowSmoke(false);
    setWishMade(false);
    setLitCandles(CANDLE_POSITIONS.map(() => true));
  };

  return (
    <section
      id="cake"
      className="relative overflow-hidden border-t border-[#d8af52]/15 bg-[radial-gradient(ellipse_at_50%_45%,#3f0611_0%,#190206_58%,#0b0103_100%)] px-4 py-24 sm:px-8 lg:px-12"
    >
      {/* Ambient candlelit halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 blur-3xl ${
          anyLit
            ? 'bg-[radial-gradient(circle,rgba(255,212,115,0.24)_0%,rgba(190,26,48,0.18)_45%,transparent_72%)] opacity-100'
            : 'bg-[radial-gradient(circle,rgba(216,175,82,0.1)_0%,transparent_70%)] opacity-55'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="font-display text-xs tracking-[0.3em] text-[#d8af52]">
          Chapter Three · The Grand Centerpiece
        </p>
        <h2
          className="text-royal-gold mt-3 font-display font-bold tracking-[0.06em]"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', textWrap: 'balance' }}
        >
          Grand Royal Birthday Cake
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-lg leading-relaxed text-[#e6d0ac]">
          Close your eyes, make a heartfelt wish for 2027, and blow out the golden candles.
        </p>

        {/* Custom 3-tier luxury obsidian, crimson & metallic gold birthday cake */}
        <div className="relative mx-auto mt-10 flex max-w-[520px] flex-col items-center">
          <svg
            viewBox="0 0 500 540"
            className="h-auto w-full drop-shadow-[0_28px_55px_rgba(0,0,0,0.85)]"
            role="img"
            aria-label="Three-tier royal crimson, black, and gold birthday cake with glowing candles for Muhammad Ahmad Khan"
          >
            <defs>
              {/* Metallic Gold Gradient */}
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="28%" stopColor="#f0ca6b" />
                <stop offset="56%" stopColor="#c59432" />
                <stop offset="82%" stopColor="#f6dc8c" />
                <stop offset="100%" stopColor="#8d6116" />
              </linearGradient>

              <linearGradient id="goldVert" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff5cf" />
                <stop offset="45%" stopColor="#dfb454" />
                <stop offset="100%" stopColor="#8f6318" />
              </linearGradient>

              {/* Crimson Velvet Drip & Rose Gradient */}
              <linearGradient id="crimsonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5c0818" />
                <stop offset="35%" stopColor="#a9132d" />
                <stop offset="60%" stopColor="#7a0b1f" />
                <stop offset="100%" stopColor="#420510" />
              </linearGradient>

              <radialGradient id="roseGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#e6354d" />
                <stop offset="50%" stopColor="#9e0e25" />
                <stop offset="100%" stopColor="#4b0411" />
              </radialGradient>

              {/* Obsidian Velvet Fondant Tier Gradient */}
              <linearGradient id="tierBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0e090a" />
                <stop offset="24%" stopColor="#26181a" />
                <stop offset="50%" stopColor="#1c1113" />
                <stop offset="78%" stopColor="#110a0b" />
                <stop offset="100%" stopColor="#060404" />
              </linearGradient>

              {/* Flame Halo */}
              <radialGradient id="flameHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255,244,196,0.9)" />
                <stop offset="45%" stopColor="rgba(246,196,82,0.42)" />
                <stop offset="100%" stopColor="rgba(246,196,82,0)" />
              </radialGradient>
            </defs>

            {/* Golden Table Glow / Base Shadow */}
            <ellipse cx="250" cy="496" rx="196" ry="22" fill="rgba(0,0,0,0.65)" />
            <ellipse cx="250" cy="492" rx="170" ry="14" fill="rgba(216,175,82,0.16)" />

            {/* Ornate Golden Filigree Cake Stand */}
            <g>
              {/* Stand feet */}
              <path d="M108 486 Q104 498 118 498 L128 486 Z" fill="url(#goldVert)" />
              <path d="M392 486 Q396 498 382 498 L372 486 Z" fill="url(#goldVert)" />
              <path d="M242 492 L258 492 L254 502 L246 502 Z" fill="url(#goldVert)" />
              {/* Pedestal band */}
              <rect
                x="96"
                y="450"
                width="308"
                height="40"
                rx="6"
                fill="url(#goldGrad)"
                stroke="#6b470c"
                strokeWidth="1.5"
              />
              {/* Dark recessed filigree cutouts */}
              {Array.from({ length: 12 }).map((_, i) => {
                const x = 112 + i * 24;
                return (
                  <g key={x}>
                    <ellipse
                      cx={x + 8}
                      cy="470"
                      rx="6"
                      ry="11"
                      fill="#2c050c"
                      opacity="0.72"
                    />
                    <circle cx={x + 8} cy="470" r="2.2" fill="#f6dc8c" />
                  </g>
                );
              })}
              {/* Stand top rim */}
              <ellipse cx="250" cy="450" rx="164" ry="16" fill="url(#goldGrad)" />
              <ellipse cx="250" cy="448" rx="154" ry="12" fill="#21090d" />
            </g>

            {/* ================= BOTTOM TIER (Tier 1) ================= */}
            <g>
              <path
                d="M112 350 L112 442 Q250 462 388 442 L388 350 Z"
                fill="url(#tierBody)"
              />
              {/* Bottom gold pearl border */}
              {Array.from({ length: 24 }).map((_, i) => {
                const t = i / 23;
                const px = 116 + t * 268;
                const py = 441 + Math.sin(t * Math.PI) * 11;
                return <circle key={px} cx={px} cy={py} r="4.2" fill="url(#goldGrad)" />;
              })}

              {/* Left crimson ganache drip */}
              <path
                d="M112 350 L195 350 L195 376 C191 390 183 390 181 373 C177 402 167 406 164 380 C160 398 152 396 150 370 C145 415 133 418 130 384 C124 402 117 398 112 375 Z"
                fill="url(#crimsonGrad)"
              />
              {/* Right metallic gold ganache drip */}
              <path
                d="M308 350 L388 350 L388 378 C382 406 373 406 370 382 C366 420 355 422 352 384 C346 402 338 398 335 374 C330 395 320 392 318 370 C314 384 310 380 308 350 Z"
                fill="url(#goldVert)"
              />

              {/* Ornate Baroque Gold Filigree Emblem on Center */}
              <g fill="url(#goldGrad)" opacity="0.95">
                <path d="M250 378 C242 390 232 396 226 406 C236 406 244 401 250 392 C256 401 264 406 274 406 C268 396 258 390 250 378 Z" />
                <path d="M250 394 C244 408 230 412 216 410 C225 419 239 422 250 414 C261 422 275 419 284 410 C270 412 256 408 250 394 Z" />
                <path d="M250 414 L244 432 Q250 439 256 432 Z" />
                <circle cx="250" cy="370" r="3.5" />
                <circle cx="212" cy="402" r="2.8" />
                <circle cx="288" cy="402" r="2.8" />
              </g>

              {/* Gold macaron ornaments */}
              <g transform="translate(174 426) rotate(-14)">
                <ellipse cx="0" cy="0" rx="14" ry="8" fill="url(#goldGrad)" />
                <line x1="-13" y1="0" x2="13" y2="0" stroke="#8a5e14" strokeWidth="1.5" />
              </g>
              <g transform="translate(328 424) rotate(12)">
                <ellipse cx="0" cy="0" rx="14" ry="8" fill="url(#goldGrad)" />
                <line x1="-13" y1="0" x2="13" y2="0" stroke="#8a5e14" strokeWidth="1.5" />
              </g>

              {/* Tier top rim */}
              <ellipse cx="250" cy="350" rx="138" ry="15" fill="#2a1518" />
              <ellipse
                cx="250"
                cy="350"
                rx="138"
                ry="15"
                fill="none"
                stroke="url(#goldGrad)"
                strokeWidth="2.5"
              />
            </g>

            {/* ================= MIDDLE TIER (Tier 2) ================= */}
            <g>
              <path
                d="M144 252 L144 344 Q250 362 356 344 L356 252 Z"
                fill="url(#tierBody)"
              />
              {/* Bottom gold pearl trim */}
              {Array.from({ length: 19 }).map((_, i) => {
                const t = i / 18;
                const px = 148 + t * 204;
                const py = 343 + Math.sin(t * Math.PI) * 9;
                return <circle key={px} cx={px} cy={py} r="3.6" fill="url(#goldGrad)" />;
              })}

              {/* Crimson ganache drips wrapping Tier 2 */}
              <path
                d="M144 252 L356 252 L356 276 C350 296 341 294 339 273 C334 304 324 305 321 275 C315 288 308 286 305 268 C298 282 289 280 286 262 C276 276 267 272 263 259 C254 274 244 274 236 258 C227 276 218 274 214 260 C206 286 196 286 192 266 C185 304 175 305 172 276 C165 298 156 296 153 272 C148 284 146 280 144 252 Z"
                fill="url(#crimsonGrad)"
              />

              {/* Personalized Gold Script Text for Muhammad Ahmad Khan */}
              <text
                x="250"
                y="300"
                textAnchor="middle"
                fill="url(#goldGrad)"
                fontFamily="Cinzel, Georgia, serif"
                fontSize="14.5"
                fontWeight="700"
                letterSpacing="2.2"
              >
                HAPPY BIRTHDAY
              </text>
              <text
                x="250"
                y="324"
                textAnchor="middle"
                fill="url(#goldGrad)"
                fontFamily="Cormorant Garamond, Georgia, serif"
                fontStyle="italic"
                fontSize="24"
                fontWeight="700"
                letterSpacing="1"
              >
                Ahmad Khan
              </text>

              {/* Decorative gold leaf accents */}
              <circle cx="176" cy="316" r="3.5" fill="#d8af52" />
              <circle cx="324" cy="316" r="3.5" fill="#d8af52" />

              {/* Tier 2 top rim */}
              <ellipse cx="250" cy="252" rx="106" ry="13" fill="#291418" />
              <ellipse
                cx="250"
                cy="252"
                rx="106"
                ry="13"
                fill="none"
                stroke="url(#goldGrad)"
                strokeWidth="2"
              />
            </g>

            {/* ================= TOP TIER (Tier 3) ================= */}
            <g>
              <path
                d="M174 166 L174 248 Q250 264 326 248 L326 166 Z"
                fill="url(#tierBody)"
              />
              {/* Bottom gold pearls */}
              {Array.from({ length: 15 }).map((_, i) => {
                const t = i / 14;
                const px = 178 + t * 144;
                const py = 247 + Math.sin(t * Math.PI) * 8;
                return <circle key={px} cx={px} cy={py} r="3.1" fill="url(#goldGrad)" />;
              })}

              {/* Metallic Gold Drip crown over Tier 3 */}
              <path
                d="M174 166 L326 166 L326 190 C320 210 311 208 308 188 C303 220 294 220 291 190 C285 204 277 202 274 182 C266 226 256 228 252 190 C244 206 237 205 233 184 C226 218 216 218 213 188 C206 202 198 200 195 182 C188 208 180 206 174 186 Z"
                fill="url(#goldVert)"
              />

              {/* Tier 3 top surface */}
              <ellipse cx="250" cy="166" rx="76" ry="12" fill="#2c1619" />
              <ellipse
                cx="250"
                cy="166"
                rx="76"
                ry="12"
                fill="none"
                stroke="url(#goldGrad)"
                strokeWidth="2"
              />
            </g>

            {/* Crimson Velvet Roses & Gold Leaves on Cake Crown */}
            <g>
              {/* Gold botanical leaves */}
              <path d="M188 158 C172 142 168 128 176 122 C186 130 194 146 188 158 Z" fill="url(#goldGrad)" />
              <path d="M312 158 C328 142 332 128 324 122 C314 130 306 146 312 158 Z" fill="url(#goldGrad)" />
              <path d="M150 250 C134 236 132 224 140 220 C148 228 156 240 150 250 Z" fill="url(#goldGrad)" />
              <path d="M350 250 C366 236 368 224 360 220 C352 228 344 240 350 250 Z" fill="url(#goldGrad)" />

              {/* Left crown rose */}
              <g transform="translate(198 156)">
                <circle r="15" fill="url(#roseGrad)" />
                <path d="M-8 -4 C-3 -10 6 -8 8 -1 C5 7 -4 8 -8 2" fill="none" stroke="#ff6c7c" strokeWidth="1.4" opacity="0.7" />
              </g>
              {/* Right crown rose */}
              <g transform="translate(302 156)">
                <circle r="15" fill="url(#roseGrad)" />
                <path d="M-8 -4 C-3 -10 6 -8 8 -1 C5 7 -4 8 -8 2" fill="none" stroke="#ff6c7c" strokeWidth="1.4" opacity="0.7" />
              </g>
              {/* Side tier accents */}
              <g transform="translate(148 346)">
                <circle r="12" fill="url(#roseGrad)" />
              </g>
              <g transform="translate(352 346)">
                <circle r="12" fill="url(#roseGrad)" />
              </g>
            </g>

            {/* Golden "2027" Crown Topper */}
            <g>
              <path
                d="M228 60 L236 78 L250 54 L264 78 L272 60 L269 84 L231 84 Z"
                fill="url(#goldGrad)"
                stroke="#7a5112"
                strokeWidth="1"
              />
              <circle cx="250" cy="52" r="3" fill="#fff4c4" />
              <circle cx="228" cy="58" r="2.5" fill="#fff4c4" />
              <circle cx="272" cy="58" r="2.5" fill="#fff4c4" />
              <text
                x="250"
                y="104"
                textAnchor="middle"
                fill="url(#goldGrad)"
                fontFamily="Cinzel, Georgia, serif"
                fontSize="20"
                fontWeight="700"
                letterSpacing="3"
              >
                2027
              </text>
            </g>

            {/* ================= 7 INTERACTIVE GOLDEN CANDLES ================= */}
            {CANDLE_POSITIONS.map((cx, idx) => {
              const isCenter = idx === 3;
              const baseY = isCenter ? 161 : idx === 2 || idx === 4 ? 164 : 168;
              const height = isCenter ? 46 : idx % 2 === 0 ? 40 : 44;
              const topY = baseY - height;
              const isLit = litCandles[idx];

              return (
                <g key={cx}>
                  {/* Candle wax shaft */}
                  <rect
                    x={cx - 4.5}
                    y={topY}
                    width="9"
                    height={height}
                    rx="2"
                    fill="url(#goldGrad)"
                    stroke="#8d6116"
                    strokeWidth="0.6"
                  />
                  {/* Decorative spiral stripe */}
                  <line
                    x1={cx - 4}
                    y1={topY + 12}
                    x2={cx + 4}
                    y2={topY + 18}
                    stroke="#9e0e25"
                    strokeWidth="1.2"
                    opacity="0.7"
                  />
                  <line
                    x1={cx - 4}
                    y1={topY + 26}
                    x2={cx + 4}
                    y2={topY + 32}
                    stroke="#9e0e25"
                    strokeWidth="1.2"
                    opacity="0.7"
                  />
                  {/* Wick */}
                  <line
                    x1={cx}
                    y1={topY}
                    x2={cx}
                    y2={topY - 6}
                    stroke="#2d170b"
                    strokeWidth="1.4"
                  />

                  {/* Glowing flickering flame */}
                  {isLit && (
                    <g>
                      <circle cx={cx} cy={topY - 14} r="18" fill="url(#flameHalo)" />
                      <g
                        className="animate-flame"
                        style={{
                          transformOrigin: `${cx}px ${topY - 5}px`,
                          animationDelay: `${idx * 0.13}s`,
                        }}
                      >
                        <path
                          d={`M${cx} ${topY - 26} C${cx + 7} ${topY - 16} ${cx + 6} ${topY - 7} ${cx} ${topY - 5} C${cx - 6} ${topY - 7} ${cx - 7} ${topY - 16} ${cx} ${topY - 26} Z`}
                          fill="#ffab2e"
                        />
                        <path
                          d={`M${cx} ${topY - 19} C${cx + 3.5} ${topY - 13} ${cx + 3} ${topY - 8} ${cx} ${topY - 6} C${cx - 3} ${topY - 8} ${cx - 3.5} ${topY - 13} ${cx} ${topY - 19} Z`}
                          fill="#fff7cc"
                        />
                      </g>
                    </g>
                  )}

                  {/* Rising smoke wisps after blowing out */}
                  {!isLit && showSmoke && (
                    <g>
                      <circle
                        cx={cx}
                        cy={topY - 10}
                        r="4"
                        fill="#e8d8c0"
                        className="animate-smoke"
                        style={{ animationDelay: `${idx * 0.12}s` }}
                      />
                      <circle
                        cx={cx + 2}
                        cy={topY - 14}
                        r="3"
                        fill="#fff4e0"
                        className="animate-smoke"
                        style={{ animationDelay: `${idx * 0.12 + 0.35}s` }}
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Action Button & Wish Confirmation */}
        <div className="mt-8 flex flex-col items-center gap-4">
          {anyLit ? (
            <button
              type="button"
              onClick={handleMakeWish}
              disabled={isBlowing}
              className="gold-button inline-flex min-h-[52px] items-center gap-3 rounded-full px-10 py-3.5 font-display text-sm font-bold tracking-[0.2em] whitespace-nowrap disabled:opacity-75 sm:text-[15px]"
            >
              <Flame className="h-4 w-4" />
              <span>{isBlowing ? 'Blowing Out Candles...' : 'Make a Wish'}</span>
            </button>
          ) : (
            <div className="animate-fade-rise flex flex-col items-center gap-4">
              <div className="inline-flex items-center gap-2 text-[#f6dc8c]">
                <Sparkles className="h-5 w-5" />
                <p className="font-display text-lg font-semibold tracking-[0.14em] sm:text-xl">
                  Your Wish Is Sealed in the Stars
                </p>
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="max-w-lg font-body text-lg italic text-[#f0dec2]">
                May Allah accept every heartfelt prayer for your happiness, health, and
                success in 2027, Muhammad Ahmad Khan.
              </p>
              <button
                type="button"
                onClick={handleRelight}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#d8af52]/55 bg-[#2e050d]/85 px-6 py-2 font-body text-sm tracking-wide text-[#f6dc8c] transition hover:border-[#f6dc8c] hover:bg-[#490816]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Relight Candles</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
