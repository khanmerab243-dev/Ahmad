import { useEffect, useRef, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { PHOTO_SLOTS, type MusicMoodId, type PhotoSlotId } from './config/photos';
import { royalAudio } from './utils/royalAudio';
import { FireworksCanvas, fireworksBus } from './components/FireworksCanvas';
import { HeaderNav } from './components/HeaderNav';
import { FloatingMusicControl } from './components/FloatingMusicControl';
import { WelcomeSection } from './components/WelcomeSection';
import { GiftBoxesSection } from './components/GiftBoxesSection';
import { MemoriesSection } from './components/MemoriesSection';
import { CakeSection } from './components/CakeSection';
import { NewYearSection } from './components/NewYearSection';
import { SecretLetterSection } from './components/SecretLetterSection';

const STORAGE_KEY = 'mahmad_royal_birthday_2027_photos_v3';

function loadSavedOverrides(): Partial<Record<PhotoSlotId, string>> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

const SECTION_MOOD_MAP: Record<string, MusicMoodId> = {
  welcome: 'royal',
  gifts: 'royal',
  memories: 'emotional',
  cake: 'celebration',
  'new-year': 'celebration',
  letter: 'emotional',
};

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [volume, setVolume] = useState(() => royalAudio.getVolume());
  const [isMuted, setIsMuted] = useState(() => royalAudio.getIsMuted());
  const [activeMood, setActiveMood] = useState<MusicMoodId>('royal');
  const [autoSyncMood, setAutoSyncMood] = useState(true);
  const autoSyncRef = useRef(true);
  const [photoOverrides, setPhotoOverrides] = useState<Partial<Record<PhotoSlotId, string>>>(() =>
    loadSavedOverrides(),
  );
  const [lightboxSlot, setLightboxSlot] = useState<PhotoSlotId | null>(null);

  useEffect(() => {
    autoSyncRef.current = autoSyncMood;
  }, [autoSyncMood]);

  // Resolve each slot: local preview override takes precedence, otherwise src from config/photos.ts
  const resolvedPhotos = (Object.keys(PHOTO_SLOTS) as PhotoSlotId[]).reduce(
    (acc, key) => {
      acc[key] = photoOverrides[key] ?? PHOTO_SLOTS[key].src ?? null;
      return acc;
    },
    {} as Record<PhotoSlotId, string | null>,
  );

  // Sync local preview overrides safely to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(photoOverrides));
    } catch {
      // Ignore storage quota warnings on very large local preview photos
    }
  }, [photoOverrides]);

  // Show header nav smoothly when user scrolls past top hero or enters surprise
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.45) {
        setHasEntered(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smoothly crossfade background music mood as visitor scrolls through sections
  useEffect(() => {
    const sectionIds = Object.keys(SECTION_MOOD_MAP);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId: string | null = null;
        let bestRatio = 0;
        visibilityMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0.22 && autoSyncRef.current) {
          const nextMood = SECTION_MOOD_MAP[bestId];
          setActiveMood(nextMood);
          royalAudio.setMood(nextMood);
        }
      },
      {
        threshold: [0.1, 0.25, 0.45, 0.65],
        rootMargin: '-12% 0px -18% 0px',
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close lightbox with Escape
  useEffect(() => {
    if (!lightboxSlot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSlot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSlot]);

  const handleToggleMusic = () => {
    const nowPlaying = royalAudio.toggle();
    setIsPlayingMusic(nowPlaying);
    if (nowPlaying) {
      royalAudio.setMood(activeMood);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = royalAudio.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleChangeVolume = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
    royalAudio.setVolume(nextVol);
  };

  const handleSelectMood = (mood: MusicMoodId) => {
    setAutoSyncMood(false);
    setActiveMood(mood);
    royalAudio.setMood(mood);
    if (!royalAudio.getIsPlaying()) {
      const started = royalAudio.start(mood);
      setIsPlayingMusic(started);
    }
  };

  const handleToggleAutoSync = () => {
    setAutoSyncMood((prev) => !prev);
  };

  const handleEnterSurprise = () => {
    setHasEntered(true);
    // Start music only on explicit user gesture
    if (!royalAudio.getIsPlaying()) {
      const started = royalAudio.start('royal');
      setIsPlayingMusic(started);
      setActiveMood('royal');
    }
    fireworksBus.emit({ bursts: 5, confetti: false });
    royalAudio.playSparkleChime();
    const target = document.getElementById('gifts');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectLocalPhoto = (slotId: PhotoSlotId, dataUrl: string) => {
    setPhotoOverrides((prev) => ({ ...prev, [slotId]: dataUrl }));
  };

  const handleClearPhoto = (slotId: PhotoSlotId) => {
    setPhotoOverrides((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    if (lightboxSlot === slotId) {
      setLightboxSlot(null);
    }
  };

  const handleGiftOpen = (giftNumber: 1 | 2 | 3) => {
    if (giftNumber === 3) {
      fireworksBus.emit({ bursts: 6, confetti: true });
      royalAudio.playFireworkBurst();
    } else {
      fireworksBus.emit({ bursts: 2, confetti: false });
      royalAudio.playSparkleChime();
    }
  };

  const handleMakeWish = () => {
    if (autoSyncRef.current) {
      setActiveMood('celebration');
      royalAudio.setMood('celebration');
    }
    royalAudio.playCandleWhoosh();
    window.setTimeout(() => {
      fireworksBus.emit({ bursts: 8, confetti: true });
      royalAudio.playFireworkBurst();
    }, 620);
  };

  const handleLaunchNewYearFireworks = () => {
    if (autoSyncRef.current) {
      setActiveMood('celebration');
      royalAudio.setMood('celebration');
    }
    fireworksBus.emit({ bursts: 7, confetti: true });
    royalAudio.playFireworkBurst();
  };

  const handleOpenLetter = () => {
    if (autoSyncRef.current) {
      setActiveMood('emotional');
      royalAudio.setMood('emotional');
    }
    fireworksBus.emit({ bursts: 3, confetti: false });
    royalAudio.playSparkleChime();
  };

  const lightboxPhoto = lightboxSlot ? resolvedPhotos[lightboxSlot] : null;
  const lightboxMeta = lightboxSlot ? PHOTO_SLOTS[lightboxSlot] : null;

  return (
    <div className="relative min-h-screen w-full bg-[#0b0103] text-[#f9efe0]">
      {/* Global floating golden stardust, fireworks & confetti canvas */}
      <FireworksCanvas />

      {/* Minimal 3-zone header revealed after entering */}
      <HeaderNav
        visible={hasEntered}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />

      {/* Main vertical royal celebration journey */}
      <main className="relative z-10">
        <WelcomeSection
          hasEntered={hasEntered}
          isPlayingMusic={isPlayingMusic}
          portraitUrl={resolvedPhotos.welcomePortrait}
          onEnter={handleEnterSurprise}
          onToggleMusic={handleToggleMusic}
          onSelectLocalPhoto={handleSelectLocalPhoto}
          onClearPhoto={handleClearPhoto}
          onOpenLightbox={setLightboxSlot}
        />

        <GiftBoxesSection
          gift1Url={resolvedPhotos.gift1Photo}
          gift2Url={resolvedPhotos.gift2Photo}
          onSelectLocalPhoto={handleSelectLocalPhoto}
          onClearPhoto={handleClearPhoto}
          onOpenLightbox={setLightboxSlot}
          onGiftOpen={handleGiftOpen}
        />

        <MemoriesSection
          photos={resolvedPhotos}
          onSelectLocalPhoto={handleSelectLocalPhoto}
          onClearPhoto={handleClearPhoto}
          onOpenLightbox={setLightboxSlot}
        />

        <CakeSection onMakeWish={handleMakeWish} />

        <NewYearSection onLaunchFireworks={handleLaunchNewYearFireworks} />

        <SecretLetterSection onOpenLetter={handleOpenLetter} />
      </main>

      {/* Quiet Luxury Footer */}
      <footer className="relative z-10 border-t border-[#d8af52]/20 bg-[#0c0104] px-4 py-12 pb-24 text-center sm:px-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3">
          <p className="font-display text-sm tracking-[0.26em] text-royal-gold">
            Muhammad Ahmad Khan
          </p>
          <p className="font-body text-base italic text-[#dfc9a4]">
            Happy Birthday &amp; Happy New Year 2027 · Crafted with love by your sister
          </p>
          <Heart className="mt-1 h-4 w-4 fill-[#b9152f] text-[#f0475e]" />
        </div>
      </footer>

      {/* Floating royal music control (Play, Pause, Volume, Mute & Mood Switcher) */}
      <FloatingMusicControl
        visible={hasEntered}
        isPlaying={isPlayingMusic}
        isMuted={isMuted}
        volume={volume}
        activeMood={activeMood}
        autoSync={autoSyncMood}
        onTogglePlay={handleToggleMusic}
        onToggleMute={handleToggleMute}
        onChangeVolume={handleChangeVolume}
        onSelectMood={handleSelectMood}
        onToggleAutoSync={handleToggleAutoSync}
      />

      {/* Clean Fullscreen Royal Lightbox */}
      {lightboxSlot && lightboxPhoto && lightboxMeta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxMeta.title} photograph`}
          onClick={() => setLightboxSlot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090103]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxSlot(null)}
            aria-label="Close photograph viewer"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#d8af52]/60 bg-[#2a040c]/90 text-[#f6dc8c] transition hover:bg-[#4c0816]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="gold-frame-surface max-h-[88vh] max-w-3xl overflow-hidden rounded-sm p-[4px] shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
          >
            <div className="bg-[#160206] p-3 text-center">
              <img
                src={lightboxPhoto}
                alt={lightboxMeta.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto rounded-[1px] object-contain"
              />
              <p className="mt-3 font-display text-sm tracking-[0.2em] text-[#f6dc8c]">
                {lightboxMeta.title}
              </p>
              <p className="font-body text-sm italic text-[#dfc9a4]">
                {lightboxMeta.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
