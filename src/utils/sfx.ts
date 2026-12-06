import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

export type SfxType = 'spark' | 'tick' | 'success' | 'zap' | 'zapCharged' | 'hover';

interface SoundContextValue {
  soundEnabled: boolean;
  audioUnlocked: boolean;
  toggleSound: () => void;
  playSfx: (type?: SfxType) => void;
}

const STORAGE_KEY = 'imposter_sound_enabled';

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: true,
  audioUnlocked: false,
  toggleSound: () => {},
  playSfx: () => {},
});

export const useSoundFx = () => useContext(SoundContext);

interface AmbientNodes {
  masterGain: GainNode;
  lfoOsc: OscillatorNode;
  oscs: OscillatorNode[];
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function synthesizeSound(ctx: AudioContext, type: SfxType, noiseBuffer: AudioBuffer | null) {
  const now = ctx.currentTime;

  if (type === 'hover') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.024);

    gain.gain.setValueAtTime(0.016, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.026);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
    return;
  }

  if (type === 'tick') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.045);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
    return;
  }

  if (type === 'zap' || type === 'zapCharged') {
    const charged = type === 'zapCharged';

    // 1. Crisp electric crackle burst (filtered noise)
    if (noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(charged ? 3200 : 2600, now);
      filter.Q.setValueAtTime(2.2, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(charged ? 0.06 : 0.035, now);
      nGain.gain.exponentialRampToValueAtTime(0.0008, now + (charged ? 0.075 : 0.05));

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.08);
    }

    // 2. Electric arc frequency snap
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(charged ? 1480 : 1080, now);
    osc.frequency.exponentialRampToValueAtTime(charged ? 180 : 240, now + (charged ? 0.075 : 0.052));

    gain.gain.setValueAtTime(charged ? 0.042 : 0.026, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (charged ? 0.08 : 0.055));

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
    return;
  }

  if (type === 'success') {
    const freqs = [587.33, 880, 1174.66];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + i * 0.05;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.055, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.17);
    });
    return;
  }

  // 'spark' — cyber-arcade activation sweep + harmonic fifth
  [523.25, 783.99].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.028;
    osc.type = idx === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq * 1.18, start);
    osc.frequency.exponentialRampToValueAtTime(freq, start + 0.08);

    gain.gain.setValueAtTime(0.048, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.14);
  });
}

function getInitialSoundPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundPref);
  const [audioUnlocked, setAudioUnlocked] = useState<boolean>(false);

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const ambientRef = useRef<AmbientNodes | null>(null);
  const lastHoverAtRef = useRef<number>(0);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
      noiseBufferRef.current = createNoiseBuffer(audioCtxRef.current, 0.09);
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        setAudioUnlocked(true);
      }).catch(() => {});
    } else if (ctx.state === 'running') {
      setAudioUnlocked(true);
    }
    return ctx;
  }, []);

  const ensureAmbient = useCallback((ctx: AudioContext) => {
    if (ambientRef.current) return ambientRef.current;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);
    filter.Q.setValueAtTime(0.9, ctx.currentTime);

    // Subtle slow breathing LFO on filter cutoff
    const lfoOsc = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfoOsc.type = 'sine';
    lfoOsc.frequency.setValueAtTime(0.09, ctx.currentTime);
    lfoGain.gain.setValueAtTime(90, ctx.currentTime);
    lfoOsc.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfoOsc.start();

    // Warm dark-navy cyber-arcade pad (A2 + E3 + subtle C4 shimmer)
    const voices: Array<{ freq: number; type: OscillatorType; level: number; detune: number }> = [
      { freq: 110, type: 'sine', level: 0.55, detune: -3 },
      { freq: 164.81, type: 'triangle', level: 0.25, detune: 4 },
      { freq: 261.63, type: 'sine', level: 0.14, detune: 0 },
    ];

    const oscs = voices.map((v) => {
      const osc = ctx.createOscillator();
      const vGain = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, ctx.currentTime);
      osc.detune.setValueAtTime(v.detune, ctx.currentTime);
      vGain.gain.setValueAtTime(v.level, ctx.currentTime);
      osc.connect(vGain);
      vGain.connect(filter);
      osc.start();
      return osc;
    });

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    ambientRef.current = { masterGain, lfoOsc, oscs };
    return ambientRef.current;
  }, []);

  const setAmbientVolume = useCallback(
    (ctx: AudioContext, targetGain: number, rampSeconds = 0.8) => {
      const ambient = ensureAmbient(ctx);
      const now = ctx.currentTime;
      ambient.masterGain.gain.cancelScheduledValues(now);
      ambient.masterGain.gain.setValueAtTime(
        Math.max(0.0001, ambient.masterGain.gain.value),
        now
      );
      ambient.masterGain.gain.exponentialRampToValueAtTime(
        Math.max(0.0001, targetGain),
        now + rampSeconds
      );
    },
    [ensureAmbient]
  );

  // Unlock audio cleanly on the user's first pointerdown/keydown anywhere
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleFirstGesture = () => {
      if (!soundEnabledRef.current) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const startAudio = () => {
        setAudioUnlocked(true);
        if (!document.hidden && soundEnabledRef.current) {
          setAmbientVolume(ctx, 0.026, 1.2);
        }
      };

      if (ctx.state === 'suspended') {
        ctx.resume().then(startAudio).catch(() => {});
      } else {
        startAudio();
      }
    };

    const handleVisibility = () => {
      const ctx = audioCtxRef.current;
      if (!ctx || !ambientRef.current) return;
      if (document.hidden || !soundEnabledRef.current) {
        setAmbientVolume(ctx, 0.0001, 0.25);
      } else if (ctx.state === 'running') {
        setAmbientVolume(ctx, 0.026, 0.8);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [ensureContext, setAmbientVolume]);

  // Sync ambient state when soundEnabled toggles
  useEffect(() => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (soundEnabled && ctx.state === 'running' && !document.hidden) {
      setAmbientVolume(ctx, 0.026, 0.8);
    } else if (!soundEnabled && ambientRef.current) {
      setAmbientVolume(ctx, 0.0001, 0.22);
    }
  }, [soundEnabled, setAmbientVolume]);

  const playSfx = useCallback(
    (type: SfxType = 'spark') => {
      if (!soundEnabledRef.current) return;

      if (type === 'hover') {
        const nowMs = performance.now();
        if (nowMs - lastHoverAtRef.current < 85) return;
        lastHoverAtRef.current = nowMs;
      }

      const ctx = ensureContext();
      if (!ctx) return;

      if (ctx.state === 'suspended') {
        ctx.resume().then(() => {
          setAudioUnlocked(true);
          if (soundEnabledRef.current && !document.hidden) {
            setAmbientVolume(ctx, 0.026, 1.0);
          }
          synthesizeSound(ctx, type, noiseBufferRef.current);
        }).catch(() => {});
      } else {
        synthesizeSound(ctx, type, noiseBufferRef.current);
      }
    },
    [ensureContext, setAmbientVolume]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEnabledRef.current = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore storage restrictions
      }

      const ctx = ensureContext();
      if (ctx) {
        if (next) {
          const playOnResume = () => {
            setAudioUnlocked(true);
            synthesizeSound(ctx, 'success', noiseBufferRef.current);
            setAmbientVolume(ctx, 0.026, 0.9);
          };
          if (ctx.state === 'suspended') {
            ctx.resume().then(playOnResume).catch(() => {});
          } else {
            playOnResume();
          }
        } else if (ambientRef.current) {
          setAmbientVolume(ctx, 0.0001, 0.18);
        }
      }

      return next;
    });
  }, [ensureContext, setAmbientVolume]);

  return React.createElement(
    SoundContext.Provider,
    { value: { soundEnabled, audioUnlocked, toggleSound, playSfx } },
    children
  );
};
