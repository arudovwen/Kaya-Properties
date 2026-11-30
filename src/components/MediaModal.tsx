import { useState, useEffect } from 'react';
import { SafeImage } from './SafeImage';
import { PageRoute } from '../data/kayaData';

export interface MediaModalContent {
  title: string;
  subtitle: string;
  duration: string;
  image: string;
  highlights: string[];
  ctaLabel?: string;
  ctaRoute?: PageRoute;
}

interface MediaModalProps {
  content: MediaModalContent | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function MediaModal({ content, onClose, onNavigate }: MediaModalProps) {
  const [playing, setPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setPlaying(true);
    setActiveIndex(0);
  }, [content]);

  useEffect(() => {
    if (!content || !playing) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.highlights.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [content, playing]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-primary-container overflow-hidden">
          <SafeImage
            src={content.image}
            alt={content.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-black/25" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video briefing"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause briefing' : 'Play briefing'}
              className="pointer-events-auto w-16 h-16 rounded-full bg-surface-container-lowest/95 text-primary flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined material-symbols-filled text-[32px]">
                {playing ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>

          <div className="absolute bottom-4 left-5 right-5 text-on-primary space-y-2">
            <div className="flex items-center justify-between text-xs text-primary-fixed">
              <span className="font-semibold">{content.subtitle}</span>
              <span className="tabular-nums">{content.duration}</span>
            </div>
            <p className="font-serif text-lg sm:text-xl font-semibold text-white">
              {content.title}
            </p>
            <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-secondary-container transition-all duration-300"
                style={{
                  width: `${((activeIndex + 1) / content.highlights.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Key Briefing Chapters
            </span>
            <span className="text-xs text-on-surface-variant tabular-nums">
              {playing ? 'Playing chapter' : 'Paused'} {activeIndex + 1} of{' '}
              {content.highlights.length}
            </span>
          </div>

          <div className="space-y-2">
            {content.highlights.map((line, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setPlaying(true);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors flex items-start gap-3 ${
                  idx === activeIndex
                    ? 'bg-primary-fixed/60 text-primary font-medium'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5 text-primary">
                  {idx === activeIndex ? 'graphic_eq' : 'play_circle'}
                </span>
                <span>{line}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high text-sm font-semibold transition-colors"
            >
              Close Preview
            </button>
            {content.ctaLabel && content.ctaRoute && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(content.ctaRoute!);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold transition-colors"
              >
                <span>{content.ctaLabel}</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
