import { useCallback, useEffect, useRef, useState } from "react";

const SECONDS = 3;
const PEAK = 0.12;

type Playing = { context: AudioContext; id: string };

/** Plays up to a few soft sine tones together for three seconds; a new sound replaces the last. */
export function useTonePair() {
  const current = useRef<Playing | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  const stop = useCallback(() => {
    const playing = current.current;
    current.current = null;
    setPlayingId(null);
    if (playing) void playing.context.close();
  }, []);

  useEffect(() => stop, [stop]);

  const play = useCallback(
    (id: string, frequencies: readonly number[]) => {
      stop();
      if (typeof AudioContext === "undefined") {
        setUnavailable(true);
        return;
      }
      const context = new AudioContext();
      const playing = { context, id };
      current.current = playing;
      setPlayingId(id);
      const start = context.currentTime + 0.02;
      const volume = context.createGain();
      volume.connect(context.destination);
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(PEAK, start + 0.05);
      volume.gain.setValueAtTime(PEAK, start + SECONDS - 0.2);
      volume.gain.linearRampToValueAtTime(0, start + SECONDS);
      frequencies.forEach((frequency, index) => {
        const tone = context.createOscillator();
        tone.frequency.value = frequency;
        tone.connect(volume);
        tone.start(start);
        tone.stop(start + SECONDS);
        if (index === 0) {
          tone.onended = () => {
            if (current.current === playing) stop();
          };
        }
      });
    },
    [stop]
  );

  return { play, stop, playingId, unavailable };
}
