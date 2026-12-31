import { useState } from 'react';
import { Pause, Play, SlidersHorizontal, Volume2, VolumeX, Music2, X } from 'lucide-react';
import { MUSIC_MOODS, type MusicMoodId } from '../config/photos';

interface FloatingMusicControlProps {
  visible: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activeMood: MusicMoodId;
  autoSync: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onChangeVolume: (value: number) => void;
  onSelectMood: (mood: MusicMoodId) => void;
  onToggleAutoSync: () => void;
}

const MOOD_ORDER: MusicMoodId[] = ['royal', 'emotional', 'celebration'];

export function FloatingMusicControl({
  visible,
  isPlaying,
  isMuted,
  volume,
  activeMood,
  autoSync,
  onTogglePlay,
  onToggleMute,
  onChangeVolume,
  onSelectMood,
  onToggleAutoSync,
}: FloatingMusicControlProps) {
  const [expanded, setExpanded] = useState(false);
  const current = MUSIC_MOODS[activeMood];

  if (!visible) return null;

  const displayVol = isMuted ? 0 : Math.round(volume * 100);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {/* Expandable volume & mood panel */}
      {expanded && (
        <div
          role="region"
          aria-label="Music mood and volume controls"
          className="animate-fade-rise w-[276px] rounded-lg border border-[#d8af52]/45 bg-[#190206]/95 p-4 text-[#f9efe0] shadow-[0_22px_55px_rgba(0,0,0,0.82)] backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#d8af52]/20 pb-2.5">
            <div className="flex items-center gap-2">
              <Music2 className="h-4 w-4 text-[#f6dc8c]" />
              <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#f6dc8c]">
                Royal Soundtrack
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close music controls"
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#dfc9a4] transition hover:bg-[#3e0712] hover:text-[#fff4cc]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Volume Slider */}
          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                className="inline-flex items-center gap-1.5 font-body text-sm text-[#e8d2ad] transition hover:text-[#fff4cc]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-[#d8af52]" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#f6dc8c]" />
                )}
                <span>{isMuted ? 'Muted' : 'Volume'}</span>
              </button>
              <span className="font-body text-sm tabular-nums text-[#f6dc8c]">
                {displayVol}%
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={displayVol}
              onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
              aria-label="Background music volume"
              className="royal-volume-slider w-full cursor-pointer"
            />
          </div>

          {/* Three Orchestral Moods */}
          <div className="mt-4 border-t border-[#d8af52]/20 pt-3">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-body text-xs tracking-wide text-[#dfc9a4]">
                Music Mood
              </span>
              <button
                type="button"
                onClick={onToggleAutoSync}
                aria-pressed={autoSync}
                className={`rounded-md px-2 py-0.5 font-body text-xs transition ${
                  autoSync
                    ? 'bg-[#d8af52]/25 text-[#fff4cc] border border-[#d8af52]/55'
                    : 'bg-transparent text-[#dfc9a4]/80 border border-[#d8af52]/20 hover:border-[#d8af52]/45'
                }`}
              >
                {autoSync ? 'Auto by section' : 'Manual'}
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              {MOOD_ORDER.map((moodId) => {
                const mood = MUSIC_MOODS[moodId];
                const isActive = activeMood === moodId;
                return (
                  <button
                    key={moodId}
                    type="button"
                    onClick={() => onSelectMood(moodId)}
                    aria-pressed={isActive}
                    className={`flex flex-col items-start rounded-md border px-3 py-2 text-left transition ${
                      isActive
                        ? 'border-[#f6dc8c]/70 bg-[#4b0816]/90 text-[#fff4cc]'
                        : 'border-[#d8af52]/20 bg-[#230309]/60 text-[#e6d0ac] hover:border-[#d8af52]/45 hover:bg-[#33050e]'
                    }`}
                  >
                    <span className="font-display text-[11px] font-semibold tracking-[0.14em]">
                      {mood.title}
                    </span>
                    <span className="font-body text-xs italic text-[#dfc9a4]/85">
                      {mood.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating Music Bar */}
      <div className="flex h-12 items-center gap-1 rounded-full border border-[#d8af52]/55 bg-[#1b0207]/90 px-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.78),0_0_20px_rgba(216,175,82,0.18)] backdrop-blur-md">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="gold-button flex h-9 w-9 items-center justify-center rounded-full shrink-0"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px] fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Open volume and music mood options"
          className="flex min-w-0 flex-col items-start px-2.5 text-left"
        >
          <span className="max-w-[132px] truncate font-display text-[10px] font-semibold tracking-[0.16em] text-[#f6dc8c]">
            {current.title}
          </span>
          <span className="font-body text-[12px] leading-tight text-[#dfc9a4]/85 whitespace-nowrap">
            {isPlaying ? (isMuted ? 'Muted' : `Vol ${displayVol}%`) : 'Music paused'}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#f2d178] transition hover:bg-[#3f0712] hover:text-[#fff4cc] shrink-0"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Toggle music settings"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#f2d178] transition hover:bg-[#3f0712] hover:text-[#fff4cc] shrink-0"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
