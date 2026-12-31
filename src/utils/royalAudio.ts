import { MUSIC_MOODS, type MusicMoodId } from '../config/photos';

/**
 * Cinematic 3-mood orchestral Happy Birthday audio engine (Web Audio API).
 * Every mood performs a distinct, recognizable instrumental arrangement of the
 * classic Birthday melody with concert-hall reverb, gentle master compression
 * (no sudden loud spikes), and smooth equal-power crossfading between sections.
 *
 * Strictly initializes and plays only after an explicit user interaction.
 */

const MIDI_TO_HZ = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

interface NoteEvent {
  midi: number;
  start: number;
  dur: number;
  vel?: number;
}

interface ChordEvent {
  notes: number[];
  start: number;
  dur: number;
  vel?: number;
}

interface DrumEvent {
  midi: number;
  start: number;
  vel?: number;
}

interface MoodScore {
  loopSec: number;
  piano: NoteEvent[];
  strings: ChordEvent[];
  drums: DrumEvent[];
  bells: NoteEvent[];
}

/**
 * Helper to generate the unmistakable "Happy Birthday" melody in any key & tempo.
 * Intervals from tonic (root F=65, G=67, etc. — pickup starts on dominant -5):
 * Phrase 1: -5 -5 -3 -5  0 -1
 * Phrase 2: -5 -5 -3 -5  2  0
 * Phrase 3: -5 -5  7  4  0 -1 -3
 * Phrase 4:  5  5  4  0  2  0
 */
function buildBirthdayMelody(
  tonic: number,
  beat: number,
  offset: number,
  vel: number,
): NoteEvent[] {
  const b = (n: number) => offset + n * beat;
  return [
    // Phrase 1: Hap-py Birth-day to you
    { midi: tonic - 5, start: b(0.0), dur: beat * 0.72, vel: vel * 0.85 },
    { midi: tonic - 5, start: b(0.75), dur: beat * 0.35, vel: vel * 0.78 },
    { midi: tonic - 3, start: b(1.0), dur: beat * 1.05, vel: vel * 0.96 },
    { midi: tonic - 5, start: b(2.0), dur: beat * 1.05, vel: vel * 0.92 },
    { midi: tonic + 0, start: b(3.0), dur: beat * 1.05, vel: vel * 1.0 },
    { midi: tonic - 1, start: b(4.0), dur: beat * 2.0, vel: vel * 0.95 },

    // Phrase 2: Hap-py Birth-day to you
    { midi: tonic - 5, start: b(6.0), dur: beat * 0.72, vel: vel * 0.85 },
    { midi: tonic - 5, start: b(6.75), dur: beat * 0.35, vel: vel * 0.78 },
    { midi: tonic - 3, start: b(7.0), dur: beat * 1.05, vel: vel * 0.96 },
    { midi: tonic - 5, start: b(8.0), dur: beat * 1.05, vel: vel * 0.92 },
    { midi: tonic + 2, start: b(9.0), dur: beat * 1.05, vel: vel * 1.02 },
    { midi: tonic + 0, start: b(10.0), dur: beat * 2.0, vel: vel * 0.96 },

    // Phrase 3: Hap-py Birth-day dear Ah-mad
    { midi: tonic - 5, start: b(12.0), dur: beat * 0.72, vel: vel * 0.88 },
    { midi: tonic - 5, start: b(12.75), dur: beat * 0.35, vel: vel * 0.82 },
    { midi: tonic + 7, start: b(13.0), dur: beat * 1.08, vel: vel * 1.08 },
    { midi: tonic + 4, start: b(14.0), dur: beat * 1.05, vel: vel * 1.0 },
    { midi: tonic + 0, start: b(15.0), dur: beat * 1.05, vel: vel * 0.95 },
    { midi: tonic - 1, start: b(16.0), dur: beat * 1.05, vel: vel * 0.92 },
    { midi: tonic - 3, start: b(17.0), dur: beat * 1.85, vel: vel * 0.9 },

    // Phrase 4: Hap-py Birth-day to you
    { midi: tonic + 5, start: b(19.0), dur: beat * 0.72, vel: vel * 0.95 },
    { midi: tonic + 5, start: b(19.75), dur: beat * 0.35, vel: vel * 0.86 },
    { midi: tonic + 4, start: b(20.0), dur: beat * 1.05, vel: vel * 1.0 },
    { midi: tonic + 0, start: b(21.0), dur: beat * 1.05, vel: vel * 0.96 },
    { midi: tonic + 2, start: b(22.0), dur: beat * 1.05, vel: vel * 1.02 },
    { midi: tonic + 0, start: b(23.0), dur: beat * 2.5, vel: vel * 0.98 },
  ];
}

function buildBirthdayChords(tonic: number, beat: number, offset: number, vel: number): ChordEvent[] {
  // Harmonization relative to tonic - 12 (warm string bass register)
  const bass = tonic - 12;
  const b = (n: number) => offset + n * beat;
  return [
    // F (I)
    { notes: [bass + 0, bass + 4, bass + 7], start: b(0.5), dur: beat * 3.4, vel },
    // C (V)
    { notes: [bass - 5, bass - 1, bass + 2], start: b(3.8), dur: beat * 5.8, vel: vel * 0.95 },
    // F (I)
    { notes: [bass + 0, bass + 4, bass + 7], start: b(9.5), dur: beat * 3.2, vel },
    // F7 -> Bb (IV)
    { notes: [bass + 0, bass + 4, bass + 7, bass + 10], start: b(12.6), dur: beat * 2.9, vel: vel * 0.9 },
    { notes: [bass - 7, bass - 3, bass + 0], start: b(15.4), dur: beat * 3.9, vel: vel * 1.05 },
    // Dm -> C -> F resolution
    { notes: [bass + 0, bass + 4, bass + 7], start: b(19.2), dur: beat * 2.1, vel },
    { notes: [bass - 5, bass - 1, bass + 2], start: b(21.2), dur: beat * 1.8, vel: vel * 0.96 },
    { notes: [bass + 0, bass + 4, bass + 7], start: b(22.9), dur: beat * 3.4, vel: vel * 1.05 },
  ];
}

function buildAccompanimentArpeggio(
  tonic: number,
  beat: number,
  offset: number,
  vel: number,
): NoteEvent[] {
  const bass = tonic - 12;
  const b = (n: number) => offset + n * beat;
  const notes: NoteEvent[] = [];

  const groups: Array<{ start: number; chord: number[] }> = [
    { start: 1, chord: [0, 4, 7] },
    { start: 4, chord: [-5, -1, 7] },
    { start: 7, chord: [-5, -1, 7] },
    { start: 10, chord: [0, 4, 7] },
    { start: 13, chord: [0, 4, 10] },
    { start: 16, chord: [-7, -3, 5] },
    { start: 19, chord: [-7, -3, 5] },
    { start: 21, chord: [-5, -1, 7] },
    { start: 23, chord: [0, 4, 7] },
  ];

  for (const g of groups) {
    g.chord.forEach((interval, idx) => {
      notes.push({
        midi: bass + interval,
        start: b(g.start + idx * 0.55),
        dur: beat * 1.75,
        vel: vel * (idx === 0 ? 1.0 : 0.72),
      });
    });
  }
  return notes;
}

// 1. ROYAL WELCOME & GIFTS — Majestic Birthday Overture (F major, warm regal tempo)
const ROYAL_BEAT = 0.72;
const ROYAL_SCORE: MoodScore = {
  loopSec: 27 * ROYAL_BEAT,
  piano: [
    ...buildBirthdayMelody(65, ROYAL_BEAT, 0.25, 0.76),
    ...buildAccompanimentArpeggio(65, ROYAL_BEAT, 0.25, 0.42),
  ],
  strings: buildBirthdayChords(65, ROYAL_BEAT, 0.25, 0.85),
  drums: [
    // Soft noble timpani accents on key phrase downbeats
    { midi: 41, start: 0.25 + 1.0 * ROYAL_BEAT, vel: 0.52 },
    { midi: 36, start: 0.25 + 4.0 * ROYAL_BEAT, vel: 0.46 },
    { midi: 36, start: 0.25 + 7.0 * ROYAL_BEAT, vel: 0.42 },
    { midi: 41, start: 0.25 + 10.0 * ROYAL_BEAT, vel: 0.52 },
    { midi: 41, start: 0.25 + 13.0 * ROYAL_BEAT, vel: 0.58 },
    { midi: 34, start: 0.25 + 16.0 * ROYAL_BEAT, vel: 0.5 },
    { midi: 41, start: 0.25 + 19.0 * ROYAL_BEAT, vel: 0.46 },
    { midi: 36, start: 0.25 + 21.5 * ROYAL_BEAT, vel: 0.44 },
    { midi: 41, start: 0.25 + 23.0 * ROYAL_BEAT, vel: 0.56 },
  ],
  bells: [
    { midi: 77, start: 0.25 + 1.0 * ROYAL_BEAT, dur: 1.4, vel: 0.22 },
    { midi: 84, start: 0.25 + 13.0 * ROYAL_BEAT, dur: 1.6, vel: 0.26 },
    { midi: 77, start: 0.25 + 23.0 * ROYAL_BEAT, dur: 2.1, vel: 0.24 },
  ],
};

// 2. MEMORIES & SISTER'S LETTER — Emotional Birthday Piano Ballad (Eb major, gentle & heartfelt)
const EMOTIONAL_BEAT = 0.88;
const EMOTIONAL_SCORE: MoodScore = {
  loopSec: 27 * EMOTIONAL_BEAT,
  piano: [
    ...buildBirthdayMelody(63, EMOTIONAL_BEAT, 0.25, 0.64),
    ...buildAccompanimentArpeggio(63, EMOTIONAL_BEAT, 0.25, 0.36),
  ],
  strings: buildBirthdayChords(63, EMOTIONAL_BEAT, 0.25, 0.68),
  drums: [], // Pure emotional piano & gentle strings
  bells: [],
};

// 3. BIRTHDAY CAKE & NEW YEAR 2027 — Joyful Grand Birthday Celebration (G major, bright & uplifting)
const CELEB_BEAT = 0.6;
const CELEBRATION_SCORE: MoodScore = {
  loopSec: 27 * CELEB_BEAT,
  piano: [
    ...buildBirthdayMelody(67, CELEB_BEAT, 0.2, 0.82),
    ...buildAccompanimentArpeggio(67, CELEB_BEAT, 0.2, 0.46),
  ],
  strings: buildBirthdayChords(67, CELEB_BEAT, 0.2, 0.94),
  drums: [
    { midi: 43, start: 0.2 + 1.0 * CELEB_BEAT, vel: 0.56 },
    { midi: 43, start: 0.2 + 2.5 * CELEB_BEAT, vel: 0.34 },
    { midi: 38, start: 0.2 + 4.0 * CELEB_BEAT, vel: 0.5 },
    { midi: 38, start: 0.2 + 7.0 * CELEB_BEAT, vel: 0.5 },
    { midi: 43, start: 0.2 + 10.0 * CELEB_BEAT, vel: 0.56 },
    { midi: 43, start: 0.2 + 13.0 * CELEB_BEAT, vel: 0.62 },
    { midi: 36, start: 0.2 + 16.0 * CELEB_BEAT, vel: 0.54 },
    { midi: 43, start: 0.2 + 19.0 * CELEB_BEAT, vel: 0.5 },
    { midi: 38, start: 0.2 + 21.0 * CELEB_BEAT, vel: 0.48 },
    { midi: 43, start: 0.2 + 23.0 * CELEB_BEAT, vel: 0.62 },
  ],
  bells: [
    // Sparkling high birthday bells harmonizing the melody
    ...buildBirthdayMelody(79, CELEB_BEAT, 0.2, 0.24),
  ],
};

const SCORES: Record<MusicMoodId, MoodScore> = {
  royal: ROYAL_SCORE,
  emotional: EMOTIONAL_SCORE,
  celebration: CELEBRATION_SCORE,
};

function createHallImpulse(ctx: AudioContext, seconds = 2.5, decay = 2.7): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return buffer;
}

class RoyalCinematicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private moodBuses: Record<MusicMoodId, GainNode | null> = {
    royal: null,
    emotional: null,
    celebration: null,
  };
  private moodTimers: Record<MusicMoodId, number | null> = {
    royal: null,
    emotional: null,
    celebration: null,
  };
  private customAudios: Partial<Record<MusicMoodId, HTMLAudioElement>> = {};

  private isPlaying = false;
  private currentMood: MusicMoodId = 'royal';
  private userVolume = 0.62;
  private isMuted = false;

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();

      // Master compressor ensures smooth, comfortable volume with zero harsh peaks
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -16;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.03;
      this.compressor.release.value = 0.25;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Concert-hall reverb send
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = createHallImpulse(this.ctx, 2.5, 2.7);
      const reverbReturn = this.ctx.createGain();
      reverbReturn.gain.value = 0.32;

      this.reverbNode.connect(reverbReturn);
      reverbReturn.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      (['royal', 'emotional', 'celebration'] as MusicMoodId[]).forEach((mood) => {
        if (!this.ctx || !this.compressor || !this.reverbNode) return;
        const bus = this.ctx.createGain();
        bus.gain.value = mood === this.currentMood ? 1 : 0.0001;
        bus.connect(this.compressor);
        bus.connect(this.reverbNode);
        this.moodBuses[mood] = bus;
      });
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getEffectiveGain(): number {
    return this.isMuted ? 0.0001 : Math.max(0.0001, this.userVolume * 0.72);
  }

  private schedulePiano(bus: GainNode, note: NoteEvent, baseTime: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = baseTime + note.start;
    const freq = MIDI_TO_HZ(note.midi);
    const vel = note.vel ?? 0.65;

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1500 + vel * 950, t);
    filter.frequency.exponentialRampToValueAtTime(640, t + note.dur + 0.6);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.165 * vel, t + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.068 * vel, t + note.dur * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur + 0.85);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.0001, t);
    overGain.gain.linearRampToValueAtTime(0.058 * vel, t + 0.016);
    overGain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur * 0.5);

    osc1.connect(filter);
    osc2.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(bus);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + note.dur + 0.95);
    osc2.stop(t + note.dur + 0.65);
  }

  private scheduleStringChord(bus: GainNode, chord: ChordEvent, baseTime: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = baseTime + chord.start;
    const vel = chord.vel ?? 0.75;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(780, t);
    filter.frequency.linearRampToValueAtTime(1120, t + chord.dur * 0.45);
    filter.frequency.linearRampToValueAtTime(660, t + chord.dur);
    filter.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.036 * vel, t + 0.95);
    gain.gain.setValueAtTime(0.032 * vel, t + Math.max(1.0, chord.dur - 1.0));
    gain.gain.linearRampToValueAtTime(0.0001, t + chord.dur + 0.35);

    filter.connect(gain);
    gain.connect(bus);

    for (const midi of chord.notes) {
      const freq = MIDI_TO_HZ(midi);
      [-5, 5].forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, t);
        osc.detune.setValueAtTime(detune, t);
        osc.connect(filter);
        osc.start(t);
        osc.stop(t + chord.dur + 0.45);
      });
    }
  }

  private scheduleTimpani(bus: GainNode, drum: DrumEvent, baseTime: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = baseTime + drum.start;
    const vel = drum.vel ?? 0.45;
    const freq = MIDI_TO_HZ(drum.midi);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.18, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.2 * vel, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, t);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(bus);

    osc.start(t);
    osc.stop(t + 0.9);
  }

  private scheduleBell(bus: GainNode, note: NoteEvent, baseTime: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = baseTime + note.start;
    const vel = note.vel ?? 0.24;
    const freq = MIDI_TO_HZ(note.midi);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.11 * vel, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur + 0.5);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(t);
    osc.stop(t + note.dur + 0.6);
  }

  private scheduleMoodLoop(mood: MusicMoodId) {
    const ctx = this.ctx;
    const bus = this.moodBuses[mood];
    if (!ctx || !bus || !this.isPlaying) return;

    const score = SCORES[mood];
    const baseTime = ctx.currentTime + 0.08;

    score.strings.forEach((c) => this.scheduleStringChord(bus, c, baseTime));
    score.piano.forEach((n) => this.schedulePiano(bus, n, baseTime));
    score.drums.forEach((d) => this.scheduleTimpani(bus, d, baseTime));
    score.bells.forEach((b) => this.scheduleBell(bus, b, baseTime));
  }

  private startMoodLoop(mood: MusicMoodId) {
    if (this.moodTimers[mood] !== null) return;
    const customSrc = MUSIC_MOODS[mood].src;

    if (customSrc) {
      if (!this.customAudios[mood]) {
        const audio = new Audio(customSrc);
        audio.loop = true;
        audio.volume = 0;
        this.customAudios[mood] = audio;
      }
      const el = this.customAudios[mood]!;
      void el.play().catch(() => {});
      this.fadeCustomAudio(el, mood === this.currentMood ? this.getEffectiveGain() : 0, 1400);
      return;
    }

    this.scheduleMoodLoop(mood);
    this.moodTimers[mood] = window.setInterval(() => {
      if (this.isPlaying) {
        this.scheduleMoodLoop(mood);
      }
    }, SCORES[mood].loopSec * 1000);
  }

  private stopAllTimers() {
    (['royal', 'emotional', 'celebration'] as MusicMoodId[]).forEach((mood) => {
      const id = this.moodTimers[mood];
      if (id !== null) {
        window.clearInterval(id);
        this.moodTimers[mood] = null;
      }
      const el = this.customAudios[mood];
      if (el) {
        el.pause();
      }
    });
  }

  private fadeCustomAudio(el: HTMLAudioElement, targetVol: number, durationMs = 1500) {
    const startVol = el.volume;
    const steps = 20;
    const stepMs = durationMs / steps;
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      const ratio = Math.min(1, current / steps);
      el.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
      if (current >= steps) {
        window.clearInterval(timer);
      }
    }, stepMs);
  }

  public start(mood?: MusicMoodId): boolean {
    if (mood) {
      this.currentMood = mood;
    }
    if (this.isPlaying) return true;

    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return false;

    this.isPlaying = true;
    const now = ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.linearRampToValueAtTime(this.getEffectiveGain(), now + 1.5);

    (['royal', 'emotional', 'celebration'] as MusicMoodId[]).forEach((m) => {
      const bus = this.moodBuses[m];
      if (bus) {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(m === this.currentMood ? 1 : 0.0001, now);
      }
    });

    this.startMoodLoop(this.currentMood);
    return true;
  }

  public pause() {
    this.isPlaying = false;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.65);
    }
    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.stopAllTimers();
      }
    }, 680);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  public setMood(nextMood: MusicMoodId) {
    if (this.currentMood === nextMood) return;
    this.currentMood = nextMood;

    if (!this.isPlaying) return;
    const ctx = this.ensureGraph();
    if (!ctx) return;

    const now = ctx.currentTime;
    const fadeSec = 2.0;

    this.startMoodLoop(nextMood);

    (['royal', 'emotional', 'celebration'] as MusicMoodId[]).forEach((mood) => {
      const bus = this.moodBuses[mood];
      if (bus) {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
        bus.gain.linearRampToValueAtTime(mood === nextMood ? 1 : 0.0001, now + fadeSec);
      }
      const el = this.customAudios[mood];
      if (el) {
        this.fadeCustomAudio(el, mood === nextMood ? this.getEffectiveGain() : 0, fadeSec * 1000);
      }
    });

    window.setTimeout(() => {
      (['royal', 'emotional', 'celebration'] as MusicMoodId[]).forEach((mood) => {
        if (mood !== this.currentMood && this.moodTimers[mood] !== null) {
          window.clearInterval(this.moodTimers[mood]!);
          this.moodTimers[mood] = null;
        }
      });
    }, fadeSec * 1000 + 250);
  }

  public setVolume(value: number) {
    this.userVolume = Math.max(0, Math.min(1, value));
    if (this.userVolume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    this.applyMasterVolume(0.18);
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    this.applyMasterVolume(0.25);
    return this.isMuted;
  }

  private applyMasterVolume(fadeSec: number) {
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.getEffectiveGain(), now + fadeSec);
    }
    const activeEl = this.customAudios[this.currentMood];
    if (activeEl && this.isPlaying) {
      activeEl.volume = this.getEffectiveGain();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getMood(): MusicMoodId {
    return this.currentMood;
  }

  public getVolume(): number {
    return this.userVolume;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public playSparkleChime() {
    if (!this.isPlaying || this.isMuted) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.compressor) return;
    const bus = this.moodBuses[this.currentMood] ?? this.compressor;
    const now = ctx.currentTime;
    [77, 81, 84, 89].forEach((midi, idx) => {
      this.scheduleBell(bus as GainNode, { midi, start: idx * 0.085, dur: 0.9, vel: 0.34 }, now);
    });
  }

  public playCandleWhoosh() {
    if (!this.isPlaying || this.isMuted) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.compressor) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.38);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(860, now);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.34);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14 * this.userVolume, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    noise.start(now);
  }

  public playFireworkBurst() {
    if (!this.isPlaying || this.isMuted) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.compressor) return;
    const bus = this.moodBuses[this.currentMood] ?? this.compressor;
    const now = ctx.currentTime;

    this.scheduleTimpani(bus as GainNode, { midi: 43, start: 0, vel: 0.42 }, now);
    [79, 83, 86, 91].forEach((midi, i) => {
      this.scheduleBell(bus as GainNode, { midi, start: 0.1 + i * 0.075, dur: 0.75, vel: 0.28 }, now);
    });
  }
}

export const royalAudio = new RoyalCinematicAudioEngine();
