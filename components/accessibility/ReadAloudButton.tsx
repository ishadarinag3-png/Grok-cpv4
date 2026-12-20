'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarrationSegment } from '@/lib/bilingual-audio-parity';

/**
 * Phase 52 — Accessible local-only read-aloud control.
 * Uses ONLY the browser Web Speech API (window.speechSynthesis). Zero external TTS / network calls.
 */

export const READ_ALOUD_RATES = [0.85, 1.0, 1.15, 1.25] as const;

interface ReadAloudButtonProps {
  segments: NarrationSegment[];
  label?: string;
  defaultRate?: number;
  testId?: string;
}

type ReadAloudState = 'idle' | 'playing' | 'paused';

function speechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.speechSynthesis?.speak === 'function' &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function ReadAloudButton({
  segments,
  label = 'Read aloud',
  defaultRate = 1.0,
  testId = 'read-aloud',
}: ReadAloudButtonProps) {
  const [state, setState] = useState<ReadAloudState>('idle');
  const supported = useSyncExternalStore(
    () => () => {},
    speechSupported,
    () => true
  );
  const [rate, setRate] = useState<number>(defaultRate);
  const [status, setStatus] = useState<string>('Ready for local read-aloud.');
  const activeRef = useRef<boolean>(false);

  useEffect(() => {
    return () => {
      activeRef.current = false;
      if (speechSupported()) window.speechSynthesis.cancel();
    };
  }, []);

  // Stop playback if the script changes (e.g., language or item switch).
  useEffect(() => {
    if (speechSupported() && activeRef.current) {
      activeRef.current = false;
      window.speechSynthesis.cancel();
      setState('idle');
      setStatus('Read-aloud stopped because the selection changed.');
    }
  }, [segments]);

  const pickVoice = (lang: string): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices?.() ?? [];
    const exact = voices.find((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
    if (exact) return exact;
    const prefix = lang.split('-')[0].toLowerCase();
    return voices.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(prefix)) ?? null;
  };

  const handlePlay = useCallback(() => {
    if (!speechSupported()) {
      setStatus('Read-aloud unavailable: this browser does not support local speechSynthesis. The text remains readable on screen.');
      return;
    }
    if (state === 'paused') {
      window.speechSynthesis.resume();
      setState('playing');
      setStatus('Resumed local read-aloud.');
      return;
    }
    if (segments.length === 0) {
      setStatus('No narration script selected.');
      return;
    }
    window.speechSynthesis.cancel();
    activeRef.current = true;
    segments.forEach((segment, idx) => {
      const utterance = new SpeechSynthesisUtterance(segment.text);
      utterance.lang = segment.lang;
      utterance.rate = Math.min(1.5, Math.max(0.75, rate));
      const voice = pickVoice(segment.lang);
      if (voice) utterance.voice = voice;
      if (idx === segments.length - 1) {
        utterance.onend = () => {
          if (!activeRef.current) return;
          activeRef.current = false;
          setState('idle');
          setStatus('Local read-aloud finished.');
        };
      }
      utterance.onerror = () => {
        activeRef.current = false;
        setState('idle');
        setStatus('Local read-aloud could not play on this device. The text remains readable on screen.');
      };
      window.speechSynthesis.speak(utterance);
    });
    setState('playing');
    setStatus('Playing local read-aloud at ' + rate.toFixed(2) + 'x via browser speechSynthesis (no external TTS).');
  }, [rate, segments, state]);

  const handlePause = () => {
    if (!speechSupported() || state !== 'playing') return;
    window.speechSynthesis.pause();
    setState('paused');
    setStatus('Local read-aloud paused.');
  };

  const handleStop = () => {
    if (!speechSupported()) return;
    activeRef.current = false;
    window.speechSynthesis.cancel();
    setState('idle');
    setStatus('Local read-aloud stopped.');
  };

  const btn =
    'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div className="space-y-2 min-w-0" data-testid={testId}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label + ' controls (local browser speech only)'}>
        <button
          type="button"
          onClick={handlePlay}
          disabled={!supported}
          aria-label={state === 'paused' ? 'Resume ' + label : 'Play ' + label}
          data-testid={testId + '-play'}
          className={btn + ' border-[var(--accent-burgundy)] text-[var(--accent-burgundy)]'}
        >
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
          {state === 'paused' ? 'Resume' : 'Play'}
        </button>
        <button
          type="button"
          onClick={handlePause}
          disabled={!supported || state !== 'playing'}
          aria-label={'Pause ' + label}
          data-testid={testId + '-pause'}
          className={btn}
        >
          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          Pause
        </button>
        <button
          type="button"
          onClick={handleStop}
          disabled={!supported || state === 'idle'}
          aria-label={'Stop ' + label}
          data-testid={testId + '-stop'}
          className={btn}
        >
          <Square className="w-3.5 h-3.5" aria-hidden="true" />
          Stop
        </button>
        <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
          <Volume2 className="w-3.5 h-3.5 text-[var(--accent-burgundy)]" aria-hidden="true" />
          <span>Speed</span>
          <select
            value={String(rate)}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-label="Read-aloud speech rate"
            data-testid={testId + '-rate'}
            className="px-2 py-1 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
          >
            {READ_ALOUD_RATES.map((r) => (
              <option key={r} value={String(r)}>
                {r.toFixed(2)}x
              </option>
            ))}
          </select>
        </label>
      </div>
      {!supported && (
        <p className="text-xs text-[var(--accent-burgundy)]" data-testid={testId + '-fallback'}>
          Read-aloud is unavailable in this browser (local speechSynthesis not supported). Please read the text on screen.
        </p>
      )}
      <p aria-live="polite" className="text-[11px] text-[var(--ink-secondary)]" data-testid={testId + '-status'}>
        {status}
      </p>
    </div>
  );
}
